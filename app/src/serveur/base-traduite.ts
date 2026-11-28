import "server-only";
import { getLocale } from "next-intl/server";
import { messageDeLaBase } from "@/langues/base";
import { langueOuSource } from "@/langues/langues";

/** Le refus de la base, dans la langue de la page qui l'a demandé (F16-AC32). */
export async function phraseDeLaBase(message: string): Promise<string> {
  return messageDeLaBase(message, langueOuSource(await getLocale()));
}
