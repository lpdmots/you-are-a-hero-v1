import "server-only";
import { createTranslator } from "use-intl/core";
import { CATALOGUES, type Espace } from "./catalogues";
import { FUSEAU_PAR_DEFAUT } from "./formats";
import type { Langue } from "./langues";

/**
 * Les textes dans une langue dite, côté serveur, là où la requête n'en porte pas (F16, lot 2) : les adresses
 * sans page (`/ia/…`, `/livre/…`), qui connaissent l'adulte et sa langue sans passer par le proxy. Ailleurs
 * (pages, actions serveur), `getTranslations` de `next-intl/server` lit la langue de la page.
 *
 * Ce fichier ne part jamais dans le navigateur : il emporte les cinq catalogues.
 */
export function traducteur<E extends Espace>(langue: Langue, espace: E) {
  return createTranslator({ locale: langue, messages: CATALOGUES[langue], namespace: espace, timeZone: FUSEAU_PAR_DEFAUT });
}
