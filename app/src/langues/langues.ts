/**
 * Les langues de l'outil (F16.1) : elles font les écrans, les courriels, l'aide et les pages publiques.
 * Le français est la langue source : chaque texte s'écrit d'abord en français, puis dans les quatre
 * autres (F16.3), et la vérification courante refuse un texte qui manque dans l'une d'elles (F16-AC37).
 * L'anglais des écrans est britannique, l'espagnol celui d'Espagne, l'allemand celui d'Allemagne.
 */
export const LANGUES = ["fr", "en", "de", "es", "it"] as const;
export type Langue = (typeof LANGUES)[number];

export const LANGUE_SOURCE: Langue = "fr";

export const estLangue = (valeur: unknown): valeur is Langue => typeof valeur === "string" && (LANGUES as readonly string[]).includes(valeur);

/** Une langue lue ailleurs (métadonnées du compte, en-tête, colonne) : le français si elle n'est pas connue. */
export const langueOuSource = (valeur: unknown): Langue => (estLangue(valeur) ? valeur : LANGUE_SOURCE);

/** Le nom de chaque langue dans sa propre langue : c'est ainsi qu'on la reconnaît dans un choix. */
export const NOMS_DES_LANGUES: Record<Langue, string> = {
  fr: "Français",
  en: "English",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
};

/** La balise BCP 47 de chaque langue des écrans, pour `Intl` et `hreflang` (F16.3, variantes des écrans). */
export const BALISES: Record<Langue, string> = {
  fr: "fr-FR",
  en: "en-GB",
  de: "de-DE",
  es: "es-ES",
  it: "it-IT",
};

/**
 * Le nom du site (F14, F16.2) : « Il était une classe » en français, « Once Upon a Classroom » dans toutes
 * les autres langues, confirmé par le porteur le 28 novembre 2026.
 */
export const NOM_DU_SITE: Record<Langue, string> = {
  fr: "Il était une classe",
  en: "Once Upon a Classroom",
  de: "Once Upon a Classroom",
  es: "Once Upon a Classroom",
  it: "Once Upon a Classroom",
};
