import { accueil } from "./fr/accueil";
import { aide } from "./fr/aide";
import { auteurSeul } from "./fr/auteurSeul";
import { cadre } from "./fr/cadre";
import { guide } from "./fr/guide";
import { juridique } from "./fr/juridique";
import { presentation } from "./fr/presentation";
import { professeurs } from "./fr/professeurs";
import { ressources } from "./fr/ressources";

/** Les textes des pages publiques en français, langue source (F16, lot 8). */
export const fr = { cadre, accueil, aide, guide, auteurSeul, professeurs, ressources, juridique, presentation };

/**
 * Le type commun aux cinq langues : les mêmes clés, et pour un groupe à clés les mêmes noms ; un texte, un nombre, une
 * liste de la même sorte, une phrase à valeurs (`(n) => …`) gardent la leur. Un texte sans ses quatre traductions ne
 * compile pas (F16-AC37).
 */
type Elargi<T> = T extends (...args: infer A) => string
  ? (...args: A) => string
  : T extends string
    ? string
    : T extends readonly [infer A, infer B]
      ? readonly [Elargi<A>, Elargi<B>]
      : T extends readonly (infer U)[]
        ? readonly Elargi<U>[]
        : T extends object
          ? { [K in keyof T]: Elargi<T[K]> }
          : T;

type Francais = typeof fr;
/** Les formes propres (le texte du guide, les textes juridiques) gardent leur type, commun aux langues. */
export type PagesPubliques = {
  cadre: Elargi<Francais["cadre"]>;
  accueil: Elargi<Francais["accueil"]>;
  aide: Omit<Elargi<Francais["aide"]>, "questions"> & { questions: Francais["aide"]["questions"] };
  guide: Omit<Elargi<Francais["guide"]>, "texte"> & { texte: Francais["guide"]["texte"] };
  auteurSeul: Elargi<Francais["auteurSeul"]>;
  professeurs: Elargi<Francais["professeurs"]>;
  ressources: Elargi<Francais["ressources"]>;
  juridique: Francais["juridique"];
  presentation: Elargi<Francais["presentation"]>;
};
