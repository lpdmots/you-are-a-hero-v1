import "server-only";
import { headers } from "next/headers";
import type { Offre } from "@/domaine/offre";
import { codeDePays, demanderLePays, lePaysCompte, voieDeLaVente, type Voie } from "@/domaine/pays-de-vente";
import { languesOuvertes } from "@/langues/adresses";

/** Ce que l'achat attend encore : le pays de l'acheteur, celui du réseau proposé. */
export type PaysDemande = { propose: string | null; marchand: boolean };
export type VoieDeLAchat = { voie: Voie; paysDeclare: string | null } | { demande: PaysDemande } | { refus: true };

/**
 * Par où passe un achat (F16-AC30). L'adresse réseau, que Vercel donne, ne fait que proposer un pays ; l'acheteur le
 * confirme. Un compte français que son réseau place là où sa vente est directe n'est pas interrogé.
 */
export async function voieDeLAchat(langue: string, offre: Pick<Offre, "marchandHorsUnion">, declare?: unknown): Promise<VoieDeLAchat> {
  const ouverture = { marchand: offre.marchandHorsUnion, langues: languesOuvertes() };
  if (!lePaysCompte(ouverture)) return { voie: "direct", paysDeclare: null };
  const pays = codeDePays(declare);
  if (pays) {
    const voie = voieDeLaVente(pays, ouverture, langue);
    return voie === "refus" ? { refus: true } : { voie, paysDeclare: pays };
  }
  const reseau = codeDePays((await headers()).get("x-vercel-ip-country"));
  return demanderLePays(langue, reseau, ouverture) ? { demande: { propose: reseau, marchand: ouverture.marchand } } : { voie: "direct", paysDeclare: null };
}
