import { BALISES, type Langue } from "./langues";

/**
 * Dates, nombres, pluriels et listes dans chaque langue, par `Intl` (F16.3) : la forme du pays, sans rien
 * écrire à la main. Le fuseau est celui de qui lit (F16.6), la classe pour un élève, le compte pour l'adulte, que
 * chaque appel passe ; l'heure du site, seule écrite ici, vaut pour les pages publiques et l'administration, et
 * quand personne ne dit la sienne.
 */
export const FUSEAU_PAR_DEFAUT = "Europe/Paris";

// Un jour sans heure (« 2026-10-06 ») n'a pas de fuseau : il se lit à midi UTC, en UTC, et ne change jamais de date
const sansHeure = (date: string | Date): boolean => typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date);
const instant = (date: string | Date): Date => (date instanceof Date ? date : new Date(sansHeure(date) ? `${date}T12:00:00Z` : date));

const formats = new Map<string, Intl.DateTimeFormat>();
function formatDeDate(langue: Langue, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const cle = `${langue}|${JSON.stringify(options)}`;
  let f = formats.get(cle);
  if (!f) {
    f = new Intl.DateTimeFormat(BALISES[langue], options);
    formats.set(cle, f);
  }
  return f;
}

/** Une date dans la langue, avec les options d'`Intl.DateTimeFormat` ; le fuseau de Paris si aucun n'est dit. */
export function formaterDate(langue: Langue, date: string | Date, options: Intl.DateTimeFormatOptions, fuseau = FUSEAU_PAR_DEFAUT): string {
  const texte = formatDeDate(langue, { timeZone: sansHeure(date) ? "UTC" : fuseau, ...options }).format(instant(date));
  // Le premier du mois s'écrit « 1er » en français
  return langue === "fr" && options.day === "numeric" && options.month === "long" ? texte.replace(/(^| )1 (?=\p{L})/u, "$11er ") : texte;
}

/** « mardi 6 octobre », « jeudi 1er octobre » ; « Tuesday 6 October », « Dienstag, 6. Oktober »… */
export function jourEnMots(langue: Langue, date: string | Date, fuseau = FUSEAU_PAR_DEFAUT): string {
  const texte = formaterDate(langue, date, { weekday: "long", day: "numeric", month: "long" }, fuseau);
  // « el viernes 27 de noviembre » : sans la virgule d'Intl, fautive après l'article
  return langue === "es" ? texte.replace(", ", " ") : texte;
}

/** « 29 septembre », « 1er octobre » : le jour sans son nom. */
export function jourCourt(langue: Langue, date: string | Date, fuseau = FUSEAU_PAR_DEFAUT): string {
  return formaterDate(langue, date, { day: "numeric", month: "long" }, fuseau);
}

/** « 10 h 42 » en français, l'heure du pays ailleurs (« 10:42 »). */
export function heureEnMots(langue: Langue, date: string | Date, fuseau = FUSEAU_PAR_DEFAUT): string {
  const parts = formatDeDate(langue, { timeZone: fuseau, hour: "numeric", minute: "2-digit", hour12: false }).formatToParts(instant(date));
  const heure = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
  if (langue === "fr") return `${heure} h ${minute}`;
  return `${String(heure).padStart(2, "0")}:${minute}`;
}

/** Un nombre dans la langue (« 1 234,5 » en français, « 1,234.5 » en anglais). */
export function formaterNombre(langue: Langue, n: number, options: Intl.NumberFormatOptions = {}): string {
  return new Intl.NumberFormat(BALISES[langue], options).format(n);
}

/**
 * Le pluriel d'une langue, par `Intl.PluralRules` : la forme qui convient à `n` parmi celles que donne la
 * langue (`one`, `other`, et `zero`, `few`, `many` là où elles existent). Les textes du catalogue s'écrivent
 * en ICU (`{n, plural, one {# scène} other {# scènes}}`), que `next-intl` lit de la même façon.
 */
export function pluriel(langue: Langue, n: number, formes: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }): string {
  const forme = formes[new Intl.PluralRules(BALISES[langue]).select(n)] ?? formes.other;
  return forme.replace(/#/g, formaterNombre(langue, n));
}

/** « Alice, Bastien et Chloé » ; « Alice, Bastien and Chloé » (sans virgule d'Oxford en anglais britannique). */
export function formaterListe(langue: Langue, elements: readonly string[]): string {
  return new Intl.ListFormat(BALISES[langue], { style: "long", type: "conjunction" }).format(elements);
}
