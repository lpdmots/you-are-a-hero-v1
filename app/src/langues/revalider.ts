import "server-only";
import { revalidatePath } from "next/cache";
import { LANGUES } from "./langues";

/**
 * `revalidatePath` pour un chemin de l'application, dans toutes les langues (F16) : en interne, chaque page
 * vit sous le segment `[langue]` que pose le proxy (`/fr/projet/…`, `/de/projet/…`). Un motif (`/projet/[id]`)
 * vise le segment lui-même ; un chemin écrit en entier vise chacune des cinq langues. `revalidatePath("/",
 * "layout")`, qui vide tout, s'écrit tel quel.
 */
export function revaliderPartout(chemin: string, type?: "page" | "layout"): void {
  const suite = chemin === "/" ? "" : chemin;
  if (suite.includes("[")) {
    revalidatePath(`/[langue]${suite}`, type ?? "page");
    return;
  }
  for (const langue of LANGUES) revalidatePath(`/${langue}${suite}`, type);
}
