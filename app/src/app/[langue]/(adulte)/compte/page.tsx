import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { exigerEnseignant } from "@/serveur/adulte";
import { aUnMotDePasse } from "@/serveur/compte";
import { offreActuelle } from "@/serveur/offre";
import { paiementInstalle } from "@/serveur/stripe";
import { enEuros } from "@/domaine/offre";
import { MonCompte } from "./MonCompte";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("compte"))("titre") };
}

const MESSAGES = { adresse: "adresse", "adresse-une": "adresseUne", "adresse-refusee": "adresseRefusee" } as const;
const estMessage = (m: string): m is keyof typeof MESSAGES => Object.hasOwn(MESSAGES, m);

/** « Mon compte » : une page depuis le 21 octobre 2026, le volet ne tenant plus tant de réglages (F01-AC30, F13, F14). */
export default async function PageMonCompte({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const enseignant = await exigerEnseignant();
  const [offre, { message }, { data }, t] = await Promise.all([offreActuelle(enseignant.langue), searchParams, enseignant.supabase.auth.getUser(), getTranslations("compte")]);
  // « Recharger » : « Paiement ouvert » allumé, le paiement installé, hors porteur (F14-AC19)
  const recharge =
    offre.paiementOuvert && !enseignant.createur && paiementInstalle()
      ? t("recharger", { prix: enEuros(offre.prixDeLaRecharge, enseignant.langue), etoiles: offre.etoilesDeLaRecharge })
      : null;
  return (
    <MonCompte
      nomAffiche={enseignant.nomAffiche}
      courriel={enseignant.courriel}
      reglagesIa={enseignant.reglagesIa}
      etoiles={enseignant.etoiles}
      recharge={recharge}
      porteur={enseignant.createur}
      motDePasse={aUnMotDePasse(data.user)}
      adresseEnAttente={data.user?.new_email ?? null}
      // Au retour d'un lien de changement d'adresse ; le merci d'une recharge est un dialogue (F14-AC44)
      message={message && estMessage(message) ? t(`messages.${MESSAGES[message]}`) : undefined}
      langue={enseignant.langue}
      papier={enseignant.papier}
    />
  );
}
