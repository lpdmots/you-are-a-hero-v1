import type { Langue } from "../langues";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr, type PagesPubliques } from "./fr";
import { it } from "./it";

/**
 * Les textes des pages publiques dans les cinq langues (F16.3, F16, lot 8) : un dossier par langue, un fichier par
 * page. Côté serveur seulement : les composants du navigateur reçoivent leurs mots de leur page, les cinq langues ne
 * partent jamais ensemble. Le contexte qui se dit en nombres (la bibliothèque) est dans le catalogue `bibliotheque`.
 */
export const PAGES: Record<Langue, PagesPubliques> = { fr, en, de, es, it };
export type { PagesPubliques };
