import type { Langue } from "./langues";

/**
 * Les prépositions soudées à l'article, en italien et en espagnol (F16, lot 3) : le nom de l'enseignant en porte
 * souvent un (« la maestra Rossi », « el maestro Pérez »), et « a la maestra » s'écrit « alla maestra », « a el
 * maestro », « al maestro ». Pour un texte qui pose une préposition devant ce nom ; les autres langues restent
 * telles quelles.
 */
const ITALIEN: Record<string, Record<string, string>> = {
  a: { il: "al", lo: "allo", la: "alla", l: "all’" },
  di: { il: "del", lo: "dello", la: "della", l: "dell’" },
  da: { il: "dal", lo: "dallo", la: "dalla", l: "dall’" },
};

export function souder(langue: Langue, texte: string): string {
  if (langue === "it") {
    return texte
      .replace(/(^|\s)(a|di|da) (il|lo|la) (?=\S)/gi, (_, avant: string, p: string, article: string) => `${avant}${ITALIEN[p.toLowerCase()][article.toLowerCase()]} `)
      .replace(/(^|\s)(a|di|da) l['’](?=\S)/gi, (_, avant: string, p: string) => `${avant}${ITALIEN[p.toLowerCase()].l}`);
  }
  if (langue === "es") return texte.replace(/(^|\s)(a|de) [Ee]l (?=\S)/g, (_, avant: string, p: string) => `${avant}${p === "a" ? "al" : "del"} `);
  return texte;
}
