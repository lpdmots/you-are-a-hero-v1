import { CATALOGUES } from "./catalogues";
import type { Langue } from "./langues";
import { fr, type Catalogue } from "./messages/fr";

/**
 * Les messages de la base dans la langue de l'écran (F16-AC32). La base écrit ses refus pour la personne
 * (codes P0001 à P0003) : en français dans les migrations déjà appliquées, qui ne se modifient pas, et par
 * leur code dans les suivantes. Les deux se reconnaissent ici : la phrase française mène à son code, le code
 * à sa phrase dans chaque langue.
 */
export type CodeDeLaBase = keyof Catalogue["base"];

const PAR_PHRASE = new Map<string, CodeDeLaBase>(Object.entries(fr.base).map(([code, phrase]) => [phrase, code as CodeDeLaBase]));

/** Les codes que la base envoie et que l'application lit à part, sans les montrer (limites gratuites, F14-AC13). */
export const CODES_LUS_A_PART = ["limite_scenes", "limite_images"] as const;

/** Le code d'un message de la base : sa phrase française ou son code ; null pour un message inconnu. */
export function codeDuMessage(message: string): CodeDeLaBase | null {
  if (Object.hasOwn(fr.base, message)) return message as CodeDeLaBase;
  return PAR_PHRASE.get(message) ?? null;
}

/** La phrase d'un message de la base dans une langue ; un message inconnu reste tel quel. */
export function messageDeLaBase(message: string, langue: Langue): string {
  const code = codeDuMessage(message);
  return code ? CATALOGUES[langue].base[code] : message;
}
