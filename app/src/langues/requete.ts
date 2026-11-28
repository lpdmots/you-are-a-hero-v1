import { getRequestConfig } from "next-intl/server";
import { CATALOGUES } from "./catalogues";
import { FUSEAU_PAR_DEFAUT } from "./formats";
import { langueOuSource } from "./langues";

/**
 * La langue de chaque requête (F16), pour `next-intl` : celle du segment `[langue]` que le proxy pose, lue
 * par `setRequestLocale` dans les pages gardées en cache, ou par l'en-tête que le proxy pose aussi. Le fuseau
 * est celui du site : une page dynamique passe celui de la classe ou du compte à chaque date (F16.6).
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const langue = langueOuSource(await requestLocale);
  return { locale: langue, messages: CATALOGUES[langue], timeZone: FUSEAU_PAR_DEFAUT };
});
