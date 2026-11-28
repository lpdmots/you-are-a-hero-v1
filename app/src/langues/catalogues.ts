import type { Langue } from "./langues";
import { de } from "./messages/de";
import { en } from "./messages/en";
import { es } from "./messages/es";
import { fr, type Catalogue } from "./messages/fr";
import { it } from "./messages/it";

/** Les textes de l'outil dans les cinq langues (F16.3) : le même catalogue, la même forme. */
export const CATALOGUES: Record<Langue, Catalogue> = { fr, en, de, es, it };

/**
 * Les parties du catalogue que lisent les composants du navigateur : elles seules partent avec la page,
 * le reste ne quittant pas le serveur. Un composant client qui traduit ajoute ici son espace.
 */
export const ESPACES_DU_NAVIGATEUR = ["commun", "incident"] as const satisfies readonly (keyof Catalogue)[];

export function textesDuNavigateur(langue: Langue): Pick<Catalogue, (typeof ESPACES_DU_NAVIGATEUR)[number]> {
  const catalogue = CATALOGUES[langue];
  return Object.fromEntries(ESPACES_DU_NAVIGATEUR.map((espace) => [espace, catalogue[espace]])) as Pick<Catalogue, (typeof ESPACES_DU_NAVIGATEUR)[number]>;
}
