"use server";

import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";
import { pageDuSite } from "@/domaine/offre";
import { EDITEUR } from "@/domaine/textes-publics";
import { adresseRepere } from "@/domaine/visuels";
import { exigerEnseignant } from "@/serveur/adulte";
import { siteDeLaRequete } from "@/serveur/langues";
import { offreActuelle } from "@/serveur/offre";
import { estUuid } from "@/serveur/recit";
import { SEAU } from "@/serveur/images";
import { ouvrirLePaiement, paiementInstalle } from "@/serveur/stripe";
import { clientService } from "@/serveur/supabase";
import { voieDeLAchat, type PaysDemande } from "@/serveur/vente";

/**
 * Acheter (F14-AC18, AC19) : le pass d'un projet ou une recharge d'étoiles, par Stripe Checkout.
 * Rien ne se vend « Paiement ouvert » éteint, ni au porteur ; le pass, seulement « Livre payant »
 * allumé. Le prix vient des réglages de
 * l'application (F14-AC21). `retour` : la page d'où l'on part, où ramène un abandon (F14-AC20) ; on
 * revient sur le site d'où l'on est parti, dont le témoin de connexion vaut seul (F16.2).
 *
 * `pays` : celui que l'acheteur vient de dire, quand la réponse le lui a demandé (F16-AC30). Là où le pass ne se
 * vend pas, le livre n'est jamais bloqué sans issue : il passe sans limite, sans rien payer, et la réponse ramène à
 * la page (F14-AC79).
 */
export type ReponseDAchat = { ok: true; adresse: string } | { ok: false; erreur: string } | { ok: false; demande: PaysDemande };

// Les refus, dans la langue de la page (`etoiles.paiement`) ; ce qui part chez Stripe (libellé, description,
// renonciation), dans la langue du compte, celle de la page de paiement (F16-AC29).

/**
 * L'image du projet sur la page de Stripe, qui doit pouvoir la lire : l'image importée, par un
 * lien du stockage valable un jour (le temps d'une session de paiement), si le stockage est en
 * https ; sinon le visuel de l'application, lu au site public (en local aussi, où Stripe ne
 * voit pas l'ordinateur).
 */
async function imageDuProjet(
  e: Awaited<ReturnType<typeof exigerEnseignant>>,
  projet: { id: string; image_id: string | null; visuel_choisi: string | null; visuel_defaut: string | null },
  site: string,
): Promise<string> {
  if (projet.image_id) {
    const { data: image } = await e.supabase.from("images").select("chemin").eq("id", projet.image_id).maybeSingle();
    const { data: lien } = image ? await clientService().storage.from(SEAU).createSignedUrl(image.chemin, 24 * 3600) : { data: null };
    if (lien?.signedUrl.startsWith("https://")) return lien.signedUrl;
  }
  const visuel = adresseRepere({ imageId: null, visuelChoisi: projet.visuel_choisi, visuelDefaut: projet.visuel_defaut }, projet.id, true);
  return `${site.startsWith("https://") ? site : `https://${EDITEUR.site}`}${visuel}`;
}

export async function acheterLePass(projetId: string, retour?: string, pays?: string): Promise<ReponseDAchat> {
  const e = await exigerEnseignant();
  const t = await getTranslations("etoiles.paiement");
  if (!estUuid(projetId)) return { ok: false, erreur: t("projetInconnu") };
  const [offre, { data: projet }, { data: pass }] = await Promise.all([
    offreActuelle(e.langue),
    e.supabase.from("projets").select("id, titre, image_id, visuel_choisi, visuel_defaut").eq("id", projetId).maybeSingle(),
    e.supabase.from("passes").select("projet_id").eq("projet_id", projetId).maybeSingle(),
  ]);
  if (!projet) return { ok: false, erreur: t("projetInconnu") };
  if (!offre.livrePayant || e.createur || !paiementInstalle()) return { ok: false, erreur: t("ferme") };
  if (pass) return { ok: false, erreur: t("dejaPass") };
  const vente = await voieDeLAchat(e.langue, offre, pays);
  if ("demande" in vente) return { ok: false, demande: vente.demande };
  if ("refus" in vente) {
    const { error } = await clientService().from("projets").update({ sans_limite: true }).eq("id", projet.id);
    return error ? { ok: false, erreur: t("pasDansCePays") } : { ok: true, adresse: pageDuSite(retour, `/projet/${projetId}/plan`) };
  }
  const site = siteDeLaRequete((await headers()).get("host"));
  const ta = await getTranslations({ locale: e.langue, namespace: "etoiles.paiement" });
  const adresse = await ouvrirLePaiement({
    achat: "pass", projetId, enseignantId: e.id, courriel: e.courriel, montant: offre.prixDuPass,
    langue: e.langue, renonciation: ta("renonciation"), ...vente,
    libelle: ta("pass", { titre: String(projet.titre).slice(0, 120) }),
    description: ta("passDetail", { n: offre.etoilesDuPass }),
    image: await imageDuProjet(e, projet, site),
    merci: `${site}/paiement/merci`,
    abandon: `${site}${pageDuSite(retour, `/projet/${projetId}/plan`)}`,
  });
  return adresse ? { ok: true, adresse } : { ok: false, erreur: t("pasOuvert") };
}

/** La recharge à proposer quand une aide est refusée faute d'étoiles (F14-AC38) ; null si rien ne se vend. */
export async function offreDeRecharge(): Promise<{ prix: number; etoiles: number } | null> {
  const e = await exigerEnseignant();
  const offre = await offreActuelle(e.langue);
  if (!offre.paiementOuvert || e.createur || !paiementInstalle()) return null;
  return { prix: offre.prixDeLaRecharge, etoiles: offre.etoilesDeLaRecharge };
}

export async function acheterUneRecharge(retour?: string, pays?: string): Promise<ReponseDAchat> {
  const e = await exigerEnseignant();
  const [offre, t] = await Promise.all([offreActuelle(e.langue), getTranslations("etoiles.paiement")]);
  if (!offre.paiementOuvert || e.createur || !paiementInstalle()) return { ok: false, erreur: t("ferme") };
  const vente = await voieDeLAchat(e.langue, offre, pays);
  if ("demande" in vente) return { ok: false, demande: vente.demande };
  if ("refus" in vente) return { ok: false, erreur: t("pasDansCePays") };
  const site = siteDeLaRequete((await headers()).get("host"));
  const ta = await getTranslations({ locale: e.langue, namespace: "etoiles.paiement" });
  // Payée, elle ramène où l'on était, avec son merci (F14-AC38, AC44) ; abandonnée, là aussi
  const page = pageDuSite(retour, "/compte");
  const adresse = await ouvrirLePaiement({
    achat: "recharge", enseignantId: e.id, courriel: e.courriel, montant: offre.prixDeLaRecharge,
    langue: e.langue, renonciation: ta("renonciation"), ...vente,
    libelle: ta("recharge", { n: offre.etoilesDeLaRecharge }),
    description: ta("rechargeDetail", { n: offre.etoilesDeLaRecharge }),
    merci: `${site}/paiement/merci?retour=${encodeURIComponent(page)}`,
    abandon: `${site}${page}`,
  });
  return adresse ? { ok: true, adresse } : { ok: false, erreur: t("pasOuvert") };
}
