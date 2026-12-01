import type { Langue } from "@/langues/langues";

/**
 * Les trois livres d'exemple du site, écrits dans chaque langue (F16.8, lot 11) : leur adresse dans la bibliothèque,
 * tirée de leur titre à la publication. Une adresse ne change plus une fois publiée ; le test
 * `livres-traduits.test.ts` la compare au titre du livre. « Électro Nick », livre de sa classe, n'en est pas.
 */
export const LIVRES_D_EXEMPLE = ["passeurs", "dragon", "herisson"] as const;
export type LivreDExemple = (typeof LIVRES_D_EXEMPLE)[number];

export const ADRESSES_DES_EXEMPLES: Record<Langue, Record<LivreDExemple, string>> = {
  fr: { passeurs: "les-passeurs-de-brume", dragon: "bouquin-mene-l-enquete", herisson: "le-herisson-qui-voulait-voir-la-mer" },
  en: { passeurs: "the-mist-ferry", dragon: "bouquin-investigates", herisson: "the-hedgehog-who-wanted-to-see-the-sea" },
  de: { passeurs: "die-nebelfahre", dragon: "bouquin-ermittelt", herisson: "der-igel-der-das-meer-sehen-wollte" },
  es: { passeurs: "el-barco-de-la-niebla", dragon: "bouquin-investiga", herisson: "el-erizo-que-queria-ver-el-mar" },
  it: { passeurs: "il-traghetto-della-nebbia", dragon: "bouquin-indaga", herisson: "il-riccio-che-voleva-vedere-il-mare" },
};

/** Le livre d'exemple de cette adresse, dans cette langue. */
export const exempleDeLAdresse = (langue: Langue, adresse: string): LivreDExemple | null => LIVRES_D_EXEMPLE.find((l) => ADRESSES_DES_EXEMPLES[langue][l] === adresse) ?? null;
