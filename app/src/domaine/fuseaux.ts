/**
 * Fuseaux horaires des classes et des comptes (F16.6). L'heure de la classe sert aux horaires, à la fermeture
 * de la nuit et aux dates que lisent les élèves ; l'heure du compte, aux quotas et aux dates de l'adulte.
 * Le fuseau se propose d'après le navigateur de l'adulte et se change.
 */
import type { Langue } from "@/langues/langues";

/**
 * Les fuseaux offerts dans le choix, du plus proche des cinq langues au plus lointain : l'Europe, puis les
 * Amériques, l'Océanie, l'Afrique et l'outre-mer français. Celui du navigateur s'y ajoute s'il n'y est pas.
 */
export const FUSEAUX_OFFERTS: readonly string[] = [
  "Europe/Paris", "Europe/Brussels", "Europe/Luxembourg", "Europe/Zurich", "Europe/Monaco", "Europe/London", "Europe/Dublin",
  "Europe/Berlin", "Europe/Vienna", "Europe/Madrid", "Atlantic/Canary", "Europe/Lisbon", "Europe/Rome", "Europe/Amsterdam",
  "Europe/Warsaw", "Europe/Athens", "Europe/Bucharest", "Europe/Helsinki", "Europe/Stockholm",
  "America/Montreal", "America/Toronto", "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles",
  "America/Mexico_City", "America/Bogota", "America/Lima", "America/Caracas", "America/Santiago", "America/Argentina/Buenos_Aires",
  "America/Montevideo", "America/Sao_Paulo", "America/Guadeloupe", "America/Martinique", "America/Cayenne", "America/Miquelon",
  "Australia/Sydney", "Australia/Melbourne", "Australia/Brisbane", "Australia/Perth", "Pacific/Auckland",
  "Africa/Casablanca", "Africa/Algiers", "Africa/Tunis", "Africa/Dakar", "Africa/Abidjan", "Africa/Johannesburg",
  "Indian/Reunion", "Indian/Mayotte", "Pacific/Noumea", "Pacific/Tahiti", "Pacific/Wallis",
];

/** Un fuseau qu'`Intl` connaît, donc la base aussi (« Europe/London ») ; un nom inventé ne l'est pas. */
export function fuseauValide(fuseau: unknown): fuseau is string {
  if (typeof fuseau !== "string" || !/^[A-Za-z][A-Za-z0-9_+\-/]{1,60}$/.test(fuseau)) return false;
  try {
    new Intl.DateTimeFormat("en-GB", { timeZone: fuseau });
    return true;
  } catch {
    return false;
  }
}

/** Le fuseau du navigateur, ou null s'il n'en dit pas de valable. */
export const fuseauDuNavigateur = (): string | null => {
  const f = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return fuseauValide(f) ? f : null;
};

/** Les fuseaux du choix, celui de la classe ou du navigateur compris en tête s'il n'y est pas. */
export const fuseauxDuChoix = (actuel: string): readonly string[] => (FUSEAUX_OFFERTS.includes(actuel) ? FUSEAUX_OFFERTS : [actuel, ...FUSEAUX_OFFERTS]);

/** Les villes dont le nom change d'une langue à l'autre ; les autres gardent celui du fuseau. */
const VILLES: Record<string, Partial<Record<Langue, string>>> = {
  "Europe/Paris": { it: "Parigi", es: "París" },
  "Europe/Brussels": { fr: "Bruxelles", de: "Brüssel", es: "Bruselas", it: "Bruxelles" },
  "Europe/Luxembourg": { de: "Luxemburg", es: "Luxemburgo", it: "Lussemburgo" },
  "Europe/Zurich": { de: "Zürich", es: "Zúrich", it: "Zurigo" },
  "Europe/London": { fr: "Londres", es: "Londres", it: "Londra" },
  "Europe/Dublin": { es: "Dublín", it: "Dublino" },
  "Europe/Berlin": { es: "Berlín", it: "Berlino" },
  "Europe/Vienna": { fr: "Vienne", de: "Wien", es: "Viena" },
  "Atlantic/Canary": { fr: "Canaries", en: "Canary Islands", de: "Kanarische Inseln", es: "Canarias", it: "Canarie" },
  "Europe/Lisbon": { fr: "Lisbonne", de: "Lissabon", es: "Lisboa", it: "Lisbona" },
  "Europe/Rome": { de: "Rom", es: "Roma", it: "Roma" },
  "Europe/Amsterdam": { es: "Ámsterdam" },
  "Europe/Warsaw": { fr: "Varsovie", de: "Warschau", es: "Varsovia", it: "Varsavia" },
  "Europe/Athens": { fr: "Athènes", de: "Athen", es: "Atenas", it: "Atene" },
  "Europe/Bucharest": { fr: "Bucarest", de: "Bukarest", es: "Bucarest", it: "Bucarest" },
  "Europe/Stockholm": { es: "Estocolmo", it: "Stoccolma" },
  "America/Montreal": { fr: "Montréal" },
  "America/New_York": { es: "Nueva York" },
  "America/Mexico_City": { fr: "Mexico", de: "Mexiko-Stadt", es: "Ciudad de México", it: "Città del Messico" },
  "America/Bogota": { fr: "Bogota", es: "Bogotá", it: "Bogotà" },
  "America/Sao_Paulo": { fr: "São Paulo", en: "São Paulo", de: "São Paulo", es: "São Paulo", it: "San Paolo" },
  "America/Miquelon": { fr: "Saint-Pierre-et-Miquelon" },
  "Africa/Algiers": { fr: "Alger", de: "Algier", es: "Argel", it: "Algeri" },
  "Africa/Tunis": { es: "Túnez", it: "Tunisi" },
  "Africa/Abidjan": { es: "Abiyán" },
  "Africa/Johannesburg": { es: "Johannesburgo" },
  "Indian/Reunion": { fr: "La Réunion", en: "Réunion", de: "Réunion", es: "Reunión", it: "Riunione" },
  "Pacific/Noumea": { fr: "Nouméa", en: "Nouméa", de: "Nouméa", es: "Numea", it: "Numea" },
};

/** « Paris », « New York », « Roma » : la ville du fuseau, dans la langue de l'écran, telle qu'on la reconnaît dans un choix. */
export const villeDuFuseau = (fuseau: string, langue: Langue = "fr"): string =>
  VILLES[fuseau]?.[langue] ?? (fuseau.split("/").pop() ?? fuseau).replace(/_/g, " ");

/** « UTC+1 », « UTC−3 » : le décalage du fuseau à cet instant, pour départager deux villes. */
export function decalageDuFuseau(fuseau: string, instant: Date = new Date()): string {
  const nom = new Intl.DateTimeFormat("en-GB", { timeZone: fuseau, timeZoneName: "shortOffset" }).formatToParts(instant).find((p) => p.type === "timeZoneName")?.value;
  return (nom ?? "GMT").replace(/^GMT/, "UTC").replace("-", "−").replace(/^UTC$/, "UTC+0");
}

/**
 * L'année scolaire est-elle une année civile dans ce fuseau (F16.6, F16-AC25) ? Oui là où la rentrée a lieu en
 * février ou en mars : l'Australie, la Nouvelle-Zélande, l'Amérique du Sud, l'Afrique australe, la
 * Nouvelle-Calédonie. La Réunion, Mayotte et la Polynésie gardent le calendrier français, de septembre à août,
 * bien qu'au sud de l'équateur.
 */
const FUSEAUX_A_ANNEE_CIVILE =
  /^(?:Australia\/|Antarctica\/|Pacific\/(?:Auckland|Chatham|Noumea|Fiji)$|America\/(?:Argentina\/|Buenos_Aires$|Santiago$|Punta_Arenas$|Montevideo$|Asuncion$|La_Paz$|Lima$|Sao_Paulo$|Bahia$|Fortaleza$|Recife$|Belem$|Maceio$|Manaus$|Cuiaba$|Campo_Grande$|Porto_Velho$|Boa_Vista$|Rio_Branco$|Araguaina$|Santarem$|Noronha$)|Africa\/(?:Johannesburg|Maputo|Windhoek|Gaborone|Maseru|Mbabane|Harare|Lusaka)$)/;

export const anneeCivileDuFuseau = (fuseau: string): boolean => FUSEAUX_A_ANNEE_CIVILE.test(fuseau);

/**
 * La cursive scolaire du pays de la classe (F16.4, F16-AC16) : celle des fiches, des étiquettes et de
 * l'affiche. Une classe en anglais aux Amériques écrit en Playwrite US Trad, ailleurs en Playwrite GB J ; à
 * défaut, Playwrite FR Trad, celle de l'identité du site.
 */
export type Cursive = "fr-trad" | "de-grund" | "es" | "it-trad" | "gb-j" | "us-trad";

export function cursiveDeLaClasse(langue: Langue, fuseau: string): Cursive {
  if (langue === "de") return "de-grund";
  if (langue === "es") return "es";
  if (langue === "it") return "it-trad";
  if (langue === "en") return fuseau.startsWith("America/") ? "us-trad" : "gb-j";
  return "fr-trad";
}

/** Le nom de chaque cursive, tel que Google Fonts le donne. */
export const NOMS_DES_CURSIVES: Record<Cursive, string> = {
  "fr-trad": "Playwrite FR Trad",
  "de-grund": "Playwrite DE Grund",
  es: "Playwrite ES",
  "it-trad": "Playwrite IT Trad",
  "gb-j": "Playwrite GB J",
  "us-trad": "Playwrite US Trad",
};
