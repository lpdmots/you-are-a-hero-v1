import type { Langue } from "./langues";
import { de } from "./messages/de";
import { en } from "./messages/en";
import { es } from "./messages/es";
import { fr, type Catalogue } from "./messages/fr";
import { it } from "./messages/it";

/** Les textes de l'outil dans les cinq langues (F16.3) : le même catalogue, la même forme. */
export const CATALOGUES: Record<Langue, Catalogue> = { fr, en, de, es, it };

export type Espace = keyof Catalogue;

/**
 * Les parties du catalogue que lisent les composants du navigateur : elles seules partent avec la page,
 * le reste ne quittant pas le serveur. Les pages publiques, gardées en cache et légères, n'emportent que
 * celles-ci, et les textes des composants communs qu'elles affichent (dont les tutos, rangés dans `colonne`).
 */
export const ESPACES_DU_NAVIGATEUR = ["commun", "incident", "composants", "metier", "colonne"] as const satisfies readonly Espace[];

/** Le lecteur public (lien des familles, bibliothèque) : ses seuls textes, la page reste légère. */
export const ESPACES_DU_LECTEUR = [...ESPACES_DU_NAVIGATEUR, "lecture", "bibliotheque"] as const satisfies readonly Espace[];

/** La bibliothèque publique (lot 8) : sa recherche, ses fiches et « Signaler ce livre ». */
export const ESPACES_DE_LA_BIBLIOTHEQUE = [...ESPACES_DU_NAVIGATEUR, "bibliotheque"] as const satisfies readonly Espace[];

/**
 * Les écrans de l'application (lot 2 du plan, 28 novembre 2026) : l'adulte, et ce que les élèves partagent
 * avec lui (la copie, « Chemins », la lecture). Ils partent tous avec les pages de l'application, une seule
 * fois par visite : la colonne de l'adulte ne se recharge pas d'une page à l'autre.
 */
export const ESPACES_DES_ECRANS = [
  ...ESPACES_DU_NAVIGATEUR,
  "base",
  "compte",
  "etoiles",
  "entree",
  "projets",
  "projet",
  "copie",
  "blocs",
  "images",
  "chemins",
  "scene",
  "livre",
  "partage",
  "lecture",
  "plan",
  "preparation",
  "suivi",
  "fiches",
  "classes",
  "affiche",
] as const satisfies readonly Espace[];

/**
 * Les pages des élèves (lot 3 du plan, 28 novembre 2026) : les écrans de l'application, qu'elles partagent avec
 * l'adulte (copie, « Chemins », lecture), et les leurs, dans la langue de la classe.
 */
export const ESPACES_DES_ELEVES = [...ESPACES_DES_ECRANS, "eleves", "eleveScene"] as const satisfies readonly Espace[];

export function textesDuNavigateur<E extends Espace>(langue: Langue, espaces: readonly E[] = ESPACES_DU_NAVIGATEUR as unknown as readonly E[]): Pick<Catalogue, E> {
  const catalogue = CATALOGUES[langue];
  return Object.fromEntries(espaces.map((espace) => [espace, catalogue[espace]])) as Pick<Catalogue, E>;
}
