/**
 * Le format du papier de l'adulte (F16-AC17) : les feuilles que l'application imprime pour la classe
 * (fiches de rédaction, affiche, étiquettes, ressources) ; le PDF du livre garde le sien. Choisi dans
 * « Mon compte » ; tant qu'il ne l'est pas, celui du navigateur.
 */
export const PAPIERS = ["a4", "letter"] as const;
export type Papier = (typeof PAPIERS)[number];

export const estPapier = (v: unknown): v is Papier => typeof v === "string" && (PAPIERS as readonly string[]).includes(v);

/** Les pays où le papier courant est le Letter : l'Amérique du Nord et une partie de l'Amérique latine, les Philippines. */
const PAYS_DU_LETTER = new Set(["US", "CA", "MX", "PH", "CL", "CO", "VE", "PR", "GT", "CR", "PA", "DO", "SV", "NI", "HN"]);

/** Le format que propose le navigateur, d'après sa première langue réglée (« en-US » → Letter, « fr-CA » → Letter, « en-GB » → A4). */
export function papierDuNavigateur(langues: readonly string[]): Papier {
  const region = langues[0]?.split(/[-_]/)[1]?.toUpperCase();
  return region && PAYS_DU_LETTER.has(region) ? "letter" : "a4";
}

/** Les dimensions de chaque papier, en millimètres. */
export const DIMENSIONS_DU_PAPIER: Record<Papier, { largeur: number; hauteur: number }> = {
  a4: { largeur: 210, hauteur: 297 },
  letter: { largeur: 215.9, hauteur: 279.4 },
};
