import { getRequestConfig } from "next-intl/server";
import { CATALOGUES } from "./catalogues";
import { langueOuSource } from "./langues";

/**
 * La langue de chaque requête (F16), pour `next-intl` : celle du segment `[langue]` que le proxy pose, lue
 * par `setRequestLocale` dans les pages gardées en cache, ou par l'en-tête que le proxy pose aussi. Le fuseau
 * reste celui de Paris jusqu'au lot de la classe (F16.6), qui le prend de la classe et du compte.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const langue = langueOuSource(await requestLocale);
  return { locale: langue, messages: CATALOGUES[langue], timeZone: "Europe/Paris" };
});
