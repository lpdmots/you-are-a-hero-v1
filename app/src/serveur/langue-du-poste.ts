import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ENTETE_DU_CHEMIN } from "@/langues/adresses";
import { etatDuPoste, type EtatPoste } from "./poste";

/**
 * Le poste de cette page d'élève, dont la langue est bien celle de sa classe (F16.1) : sinon la page se
 * redemande par `/langue-du-poste`, qui remet le témoin à jour. Se lit dans les mises en page seules, jamais dans
 * une action, qui ne doit pas déplacer l'élève pendant qu'il écrit.
 */
export async function posteDansSaLangue(langueDeLaPage: string): Promise<EtatPoste | null> {
  const poste = await etatDuPoste();
  if (!poste || poste.langue === langueDeLaPage) return poste;
  const chemin = (await headers()).get(ENTETE_DU_CHEMIN) ?? "";
  // L'entrée des élèves garde la langue de son adresse (F16-AC04) : seules les pages d'une classe ouverte la suivent
  if (/^\/(?:travail|classe\/qui)(?:[/?]|$)/.test(chemin)) redirect(`/langue-du-poste?vers=${encodeURIComponent(chemin)}`);
  return poste;
}
