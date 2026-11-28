import { heureEnMots as heure, jourCourt as court, jourEnMots as jour } from "@/langues/formats";
import type { Langue } from "@/langues/langues";

/**
 * Dates dites en mots, à l'heure de Paris, la même sur le serveur et dans le navigateur. La langue est le
 * français par défaut ; les écrans traduits la passent (F16, `src/langues/formats.ts`).
 */

/** « mardi 6 octobre », « jeudi 1er octobre ». */
export const jourEnMots = (date: string, langue: Langue = "fr"): string => jour(langue, date);

/** « 10 h 42 », « 9 h 05 ». */
export const heureEnMots = (date: string, langue: Langue = "fr"): string => heure(langue, date);

/** « 29 septembre », « 1er octobre » : le jour sans son nom, pour un onglet. */
export const jourCourt = (date: string, langue: Langue = "fr"): string => court(langue, date);
