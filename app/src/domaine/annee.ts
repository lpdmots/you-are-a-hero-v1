/**
 * Année scolaire d'une classe (F01.1, F16.6) : « 2026-2027 » se garde par son année de début ; là où la rentrée
 * a lieu en février ou en mars, l'année scolaire est une année civile (« 2027 »). Elle est proposée d'après la
 * date et le fuseau de la classe, et se corrige.
 */
import { FUSEAU_PAR_DEFAUT } from "@/langues/formats";
import { anneeCivileDuFuseau } from "./fuseaux";

/** L'année et le mois (0 = janvier) d'un instant, à l'horloge d'un fuseau. */
function anneeEtMois(instant: Date, fuseau: string): { annee: number; mois: number } {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: fuseau, year: "numeric", month: "numeric" }).formatToParts(instant);
  const valeur = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { annee: valeur("year"), mois: valeur("month") - 1 };
}

/**
 * Année de début proposée. De septembre à août, la rentrée se prépare dès juillet ; sur une année civile, dès
 * novembre (F16-AC25 : une classe de Santiago créée en février 2027 est de « 2027 »).
 */
export function anneeProposee(aujourdhui: Date, fuseau: string = FUSEAU_PAR_DEFAUT): number {
  const { annee, mois } = anneeEtMois(aujourdhui, fuseau);
  if (anneeCivileDuFuseau(fuseau)) return mois >= 10 ? annee + 1 : annee;
  return mois >= 6 ? annee : annee - 1;
}

/** « 2026-2027 », ou « 2027 » pour une année civile. */
export const libelleAnnee = (debut: number, civile = false): string => (civile ? `${debut}` : `${debut}-${debut + 1}`);

/** Les deux années offertes à la création : celle proposée et la suivante. */
export const anneesOffertes = (aujourdhui: Date, fuseau: string = FUSEAU_PAR_DEFAUT): number[] => {
  const debut = anneeProposee(aujourdhui, fuseau);
  return [debut, debut + 1];
};
