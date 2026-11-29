import "server-only";
import { adresseDansLaLangue, languesOuvertes } from "@/langues/adresses";
import { NOM_DU_SITE, langueOuSource, type Langue } from "@/langues/langues";
import { traducteur } from "@/langues/serveur";
import { contactDe, envoyer } from "./courriel";
import { adresseDuSite } from "./env";
import { lesDeuxSites } from "./langues";
import { clientService } from "./supabase";

/**
 * Les courriels que le site écrit lui-même, dans la langue du compte qui les reçoit (F16.9, F16-AC31), avec
 * des liens vers son domaine et sa langue. Leurs textes sont dans le catalogue, espace `courriels`.
 */

/** Un lien d'un courriel : sur le domaine et dans les mots de cette langue, une fois les langues ouvertes. */
export function lienDuSite(langue: Langue, interne = ""): string {
  if (langue === "fr" || !languesOuvertes()) return `${adresseDuSite()}${interne}`;
  return adresseDansLaLangue(langue, interne || "/", lesDeuxSites()).replace(/\/$/, "");
}

/** L'adresse et la langue d'un compte. */
export async function destinataire(enseignantId: string): Promise<{ a: string | null; langue: Langue }> {
  const base = clientService();
  const [{ data: compte }, { data: ligne }] = await Promise.all([
    base.auth.admin.getUserById(enseignantId),
    base.from("enseignants").select("langue").eq("id", enseignantId).maybeSingle(),
  ]);
  return { a: compte.user?.email ?? null, langue: langueOuSource(ligne?.langue) };
}

/** Les outils d'un courriel dans une langue : ses textes, son sujet, sa salutation et sa signature. */
function redaction(langue: Langue) {
  const t = traducteur(langue, "courriels");
  const site = NOM_DU_SITE[langue];
  return {
    t,
    site,
    sujet: (objet: string) => t("sujet", { objet, site }),
    signature: t("signature", { site, adresse: lienDuSite(langue) }),
    contact: contactDe(langue),
  };
}

const lignes = (...l: string[]) => l.join("\n");
/** Un paragraphe à part, hors du français, qui garde ses courriels d'avant le lot (relecture des traductions). */
const aere = (langue: Langue): string[] => (langue === "fr" ? [] : [""]);

export type MotifDeSignalement = "age" | "haine" | "vie-privee" | "droits" | "autre";

/** L'accusé de réception d'un signalement (F15-AC14), dans la langue de la page d'où il part. */
export function courrielDuSignalement(a: string, langue: Langue, s: { titre: string; motif: MotifDeSignalement; adresse: string }): Promise<boolean> {
  const { t, site, sujet, signature } = redaction(langue);
  return envoyer({
    a, langue,
    sujet: sujet(t("signalement.sujet")),
    texte: lignes(
      t("bonjour"), "",
      t("signalement.texte", { titre: s.titre, motif: t(`motifs.${s.motif}`), site }), "",
      t("signalement.lien", { lien: lienDuSite(langue, `/bibliotheque/${s.adresse}`) }), "",
      signature,
    ),
  });
}

/** Le livre retiré de la bibliothèque par le porteur, avec son motif (F15-AC10). */
export function courrielDuRetrait(a: string, langue: Langue, titre: string, motif: string): Promise<boolean> {
  const { t, sujet, signature, contact } = redaction(langue);
  return envoyer({
    a, langue,
    sujet: sujet(t("retire.sujet", { titre })),
    texte: lignes(t("bonjour"), "", t("retire.texte", { titre }), "", t("leMotif"), motif, "", t("retire.suite"), "", t("enSavoirPlus", { contact }), "", signature),
  });
}

/** Le livre, ou sa mise à jour, est publié (F15-AC04). */
export function courrielDeLaPublication(a: string, langue: Langue, l: { titre: string; adresse: string; miseAJour: boolean }): Promise<boolean> {
  const { t, sujet, signature } = redaction(langue);
  const { titre } = l;
  return envoyer({
    a, langue,
    sujet: sujet(t(l.miseAJour ? "publie.sujetMiseAJour" : "publie.sujet", { titre })),
    texte: lignes(
      t("bonjour"), "",
      t(l.miseAJour ? "publie.miseAJour" : "publie.texte", { titre }), "",
      t("publie.adresse", { lien: lienDuSite(langue, `/bibliotheque/${l.adresse}`) }), "",
      t("publie.retirer"), "",
      signature,
    ),
  });
}

const CLES_DU_REFUS = ["contenu", "droits", "autre"] as const;

/** Une phrase prête du refus se lit dans la langue du compte ; un motif écrit à la main reste dans les mots du porteur. */
export function motifDuRefus(langue: Langue, motif: string): string {
  const enFrancais = traducteur("fr", "courriels");
  const cle = CLES_DU_REFUS.find((c) => enFrancais(`motifsDeRefus.${c}`) === motif);
  return cle ? traducteur(langue, "courriels")(`motifsDeRefus.${cle}`) : motif;
}

/** Le livre, ou sa mise à jour, n'est pas publié, avec le motif (F15-AC05). */
export function courrielDuRefus(a: string, langue: Langue, l: { titre: string; motif: string; miseAJour: boolean }): Promise<boolean> {
  const { t, sujet, signature } = redaction(langue);
  const { titre } = l;
  return envoyer({
    a, langue,
    sujet: sujet(t(l.miseAJour ? "refuse.sujetMiseAJour" : "refuse.sujet", { titre })),
    texte: lignes(t("bonjour"), "", t(l.miseAJour ? "refuse.miseAJour" : "refuse.texte", { titre }), "", t("leMotif"), motifDuRefus(langue, l.motif), "", t("refuse.suite"), "", signature),
  });
}

/** Le partage signalé, retiré par le porteur (F14-AC25). */
export function courrielDuPartageRetire(a: string, langue: Langue, titre: string): Promise<boolean> {
  const { t, sujet, signature, contact } = redaction(langue);
  return envoyer({
    a, langue,
    sujet: sujet(t("partageRetire.sujet", { titre })),
    texte: lignes(t("bonjour"), "", t("partageRetire.texte", { titre }), ...aere(langue), t("partageRetire.suite"), "", t("enSavoirPlus", { contact }), "", signature),
  });
}

/** Le compte inactif, qui sera supprimé dans trente jours (F14-AC29). */
export function courrielDuCompteInactif(a: string, langue: Langue): Promise<boolean> {
  const { t, site, sujet, signature } = redaction(langue);
  return envoyer({
    a, langue,
    sujet: sujet(t("inactif.sujet")),
    texte: lignes(t("bonjour"), "", t("inactif.texte", { site }), ...aere(langue), t("inactif.suite"), ...aere(langue), t("inactif.garder"), lienDuSite(langue, "/entree"), "", langue === "fr" ? site : signature),
  });
}
