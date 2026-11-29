import { CESURE_FRANCAISE, type Cesure, type Motifs } from "@/domaine/composition";
import type { LangueDuLivre } from "@/langues/livre/langues";

/**
 * Les motifs de césure d'une langue du livre (F16-AC13), lus au moment de composer : ceux d'une langue seulement.
 */
const MOTIFS: Partial<Record<LangueDuLivre, () => Promise<{ hyphenateSync: unknown }>>> = {
  "en-GB": () => import("hyphen/en-gb"),
  "en-US": () => import("hyphen/en-us"),
  de: () => import("hyphen/de"),
  es: () => import("hyphen/es"),
  it: () => import("hyphen/it"),
  pt: () => import("hyphen/pt"),
  nl: () => import("hyphen/nl"),
  pl: () => import("hyphen/pl"),
};

export async function cesureDe(langue: LangueDuLivre): Promise<Cesure> {
  if (langue === "fr") return CESURE_FRANCAISE;
  const lus = await MOTIFS[langue]?.();
  return { motifs: (lus?.hyphenateSync as Motifs | undefined) ?? null, majuscules: langue === "de" };
}
