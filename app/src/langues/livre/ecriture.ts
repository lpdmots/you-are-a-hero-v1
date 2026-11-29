import type { Construction, FormuleRenvoi } from "@/domaine/preparation";
import type { LangueDuLivre } from "./langues";

/**
 * Comment s'écrit une phrase de choix dans chaque langue du livre (F16.4, F16-AC08, AC10, AC11, AC15) : la façon
 * d'annoncer le numéro, les formes de phrase, l'ajout d'une destination, l'accord devant le numéro et les guillemets.
 * Écrit par Claude le 28 novembre 2026 ; le français est celui d'avant les langues, au caractère près.
 *
 * La préparation garde les mêmes clés dans toutes les langues (`rends`, `va`, `rendez`, `allez`, `fleche`) : passer
 * un livre d'une langue à l'autre garde sa façon d'annoncer. Les deux dernières sont celles du « vous » ; une langue
 * qui ne distingue pas (l'anglais) ne les propose pas et les lit comme les deux premières.
 */
export type Annonce = { avant: string };

export type Ecriture = {
  /** Les façons d'annoncer un numéro que la langue propose, dans l'ordre ; la flèche est commune à toutes */
  annonces: Partial<Record<Exclude<FormuleRenvoi, "fleche">, Annonce>>;
  /** Les formes de phrase ; une forme absente ne se compose pas dans cette langue, et ne s'y propose pas */
  formes: Partial<Record<Construction, string>>;
  /** Ce que le « vous » change à ces formes (« Si vous voulez… ») */
  formesAuVous?: Partial<Record<Construction, string>>;
  /** Une destination de plus après un numéro : « ou », et sa forme complète après une annonce (F05-AC66) */
  ou: string;
  ouApres: { motif: RegExp; lien: string }[];
  guillemets: [string, string];
  /** Le libellé au milieu d'une phrase ; à défaut, sa première lettre en minuscule */
  enMilieu?: (libelle: string) => string;
  /**
   * Le libellé peut-il se glisser dans « Si tu veux… », « Pour… », « … ? » ? Faux pour « Öffne die Tür », à l'impératif : la
   * phrase prend alors la forme simple. Absent : toujours.
   */
  seGlisse?: (libelle: string) => boolean;
  /** Le texte qui précède un numéro, accordé à ce numéro : « all’11 », « al 12 » (F16-AC10) */
  accord?: (avant: string, numero: string) => string;
  /** Ce que fait le lecteur, en exemple, dans la préparation et dans la phrase en attente */
  exemples: { reglages: string; attente: string; /** Une fin d'histoire, au-dessus de la marque de fin */ fin: string; /** Le texte des cartes de police et d'alignement */ page: string };
};

const mot = (t: string, rang: number): string => t.trim().split(/\s+/).at(rang) ?? "";
/** La première lettre en minuscule : pour toutes les langues sauf l'allemand, qui garde celle des noms. */
const premiereMinuscule = (t: string, langue: string): string => t.charAt(0).toLocaleLowerCase(langue) + t.slice(1);

// ——— L'allemand garde la majuscule d'un nom en tête de libellé (« Feuer machen »), pas celle d'un autre mot ———
const PETITS_MOTS_ALLEMANDS = new Set(
  ("der die das den dem des ein eine einen einem einer eines kein keine keinen mein meine meinen meinem meiner dein deine deinen deinem deiner sein seine seinen ihr ihre ihren " +
    "dich dir sich ihn ihm sie es alle alles beide mit zu zum zur in ins im auf an am ans aus bei beim nach von vom vor über unter durch gegen um für ohne hinter neben zwischen entlang " +
    "nicht noch doch schnell langsam leise laut vorsichtig heimlich sofort weiter zurück wieder allein erst lieber trotzdem einfach genau ganz nur dort hier hinein hinaus hinauf hinunter " +
    "links rechts geradeaus oben unten etwas nichts jemanden diesen diese dieses diesem mehr zuerst").split(" "),
);
function enMilieuAllemand(t: string): string {
  const premier = mot(t, 0).replace(/[,.;:!?]+$/, "");
  const verbe = t.trim().split(/\s+/).length === 1 || /^(?:und|oder)$/.test(mot(t, 1));
  return PETITS_MOTS_ALLEMANDS.has(premier.toLocaleLowerCase("de")) || (verbe && /n$/.test(premier)) ? premiereMinuscule(t, "de") : t;
}

/** Les nombres qu'on lit en commençant par une voyelle : 1 (« uno »), 8 et 80 à 89, 11, leurs centaines et leurs milliers. */
const nombre = (numero: string): number | null => (/^\d+$/.test(numero) ? Number(numero) : null);
const initialeVoyelleItalienne = (n: number): boolean => n === 1 || n === 8 || n === 11 || (n >= 80 && n <= 89) || (n >= 800 && n <= 899) || (n >= 8000 && n <= 8999) || (n >= 11000 && n <= 11999);

/** « al 11 » → « all’11 », et « all’12 » → « al 12 » : l'élision suit le numéro, même dans une phrase écrite à la main. */
function accordItalien(avant: string, numero: string): string {
  const n = nombre(numero);
  if (n === null) return avant;
  return initialeVoyelleItalienne(n)
    ? avant.replace(/(^|[^\p{L}])(a|da|de|ne|su)l\s+$/iu, "$1$2ll’").replace(/(^|[^\p{L}])il\s+$/iu, "$1l’")
    : avant.replace(/(^|[^\p{L}])(a|da|de|ne|su)ll['’]\s*$/iu, "$1$2l ").replace(/(^|[^\p{L}])l['’]\s*$/u, "$1il ");
}

/** Espagnol : « o » devient « u » devant ocho et once (« → 22 u 8 »). */
function accordEspagnol(avant: string, numero: string): string {
  const n = nombre(numero);
  if (n === null) return avant;
  return n === 8 || n === 11 || (n >= 80 && n <= 89) || (n >= 800 && n <= 899) || (n >= 8000 && n <= 8999) || (n >= 11000 && n <= 11999)
    ? avant.replace(/(^|\s)o\s+$/u, "$1u ")
    : avant.replace(/(^|\s)u\s+$/u, "$1o ");
}

/** L'infinitif en tête, une négation mise à part : ce qui se glisse dans « Si tu veux… ». */
const NEGATIONS = /^(?:no|non|não|nie|nunca|mai)$/i;
const infinitifEnTete = (motif: RegExp) => (t: string) => motif.test(mot(t, NEGATIONS.test(mot(t, 0)) ? 1 : 0));
/** L'infinitif en fin de groupe, comme en allemand et en néerlandais. */
const infinitifEnFin = (t: string) => /n$/i.test(mot(t, -1).replace(/[.!?…»“”"']+$/, ""));

export const ECRITURES: Record<LangueDuLivre, Ecriture> = {
  fr: {
    annonces: {
      rends: { avant: "rends-toi au " },
      va: { avant: "va au " },
      rendez: { avant: "rendez-vous au " },
      allez: { avant: "allez au " },
    },
    formes: { neutre: "{L} : {r}.", pour: "Pour {l}, {r}.", si: "Si tu veux {l}, {r}.", question: "{L} ? {R}." },
    formesAuVous: { si: "Si vous voulez {l}, {r}." },
    ou: " ou ",
    ouApres: [{ motif: /(^|\s)au\s*$/i, lien: " ou au " }],
    guillemets: ["« ", " »"],
    exemples: { reglages: "Suivre la lumière", attente: "Traverser le pont", fin: "La brume se lève. Lou et son père rentrent au port.", page: "Plus il avançait, plus la brume s’épaississait autour de lui. La lanterne clignotait toujours." },
  },
  "en-GB": {
    annonces: { rends: { avant: "turn to " }, va: { avant: "go to " } },
    formes: { neutre: "{L}: {r}.", pour: "To {l}, {r}.", si: "If you want to {l}, {r}.", question: "{L}? {R}." },
    ou: " or ",
    ouApres: [{ motif: /(^|\s)turn to\s*$/i, lien: " or turn to " }, { motif: /(^|\s)go to\s*$/i, lien: " or go to " }],
    guillemets: ["‘", "’"],
    exemples: { reglages: "Follow the light", attente: "Cross the bridge", fin: "The mist lifts. Lou and his father head back to the harbour.", page: "The further he went, the thicker the mist grew around him. The lantern was still flickering." },
  },
  "en-US": {
    annonces: { rends: { avant: "turn to " }, va: { avant: "go to " } },
    formes: { neutre: "{L}: {r}.", pour: "To {l}, {r}.", si: "If you want to {l}, {r}.", question: "{L}? {R}." },
    ou: " or ",
    ouApres: [{ motif: /(^|\s)turn to\s*$/i, lien: " or turn to " }, { motif: /(^|\s)go to\s*$/i, lien: " or go to " }],
    guillemets: ["“", "”"],
    exemples: { reglages: "Follow the light", attente: "Cross the bridge", fin: "The mist lifts. Lou and his father head back to the harbor.", page: "The farther he went, the thicker the mist grew around him. The lantern was still flickering." },
  },
  de: {
    annonces: {
      rends: { avant: "lies weiter bei " },
      va: { avant: "geh zu " },
      rendez: { avant: "lesen Sie weiter bei " },
      allez: { avant: "gehen Sie zu " },
    },
    // Après le deux-points, une phrase entière prend la majuscule
    formes: { neutre: "{L}: {R}.", pour: "Du willst {l}? {R}.", si: "Wenn du {l} willst, {r}.", question: "Willst du {l}? {R}." },
    formesAuVous: { pour: "Sie wollen {l}? {R}.", si: "Wenn Sie {l} wollen, {r}.", question: "Wollen Sie {l}? {R}." },
    ou: " oder ",
    ouApres: [{ motif: /(^|\s)bei\s*$/i, lien: " oder bei " }, { motif: /(^|\s)zu\s*$/i, lien: " oder zu " }],
    guillemets: ["„", "“"],
    enMilieu: enMilieuAllemand,
    seGlisse: infinitifEnFin,
    exemples: { reglages: "Dem Licht folgen", attente: "Über die Brücke gehen", fin: "Der Nebel lichtet sich. Lou und sein Vater kehren in den Hafen zurück.", page: "Je weiter er ging, desto dichter wurde der Nebel um ihn. Die Laterne flackerte noch immer." },
  },
  es: {
    annonces: { rends: { avant: "ve al " }, va: { avant: "pasa al " }, rendez: { avant: "vaya al " }, allez: { avant: "pase al " } },
    formes: { neutre: "{L}: {r}.", pour: "Para {l}, {r}.", si: "Si quieres {l}, {r}.", question: "¿Quieres {l}? {R}." },
    formesAuVous: { si: "Si quiere {l}, {r}.", question: "¿Quiere {l}? {R}." },
    ou: " o ",
    ouApres: [{ motif: /(^|\s)al\s*$/i, lien: " o al " }],
    guillemets: ["«", "»"],
    seGlisse: infinitifEnTete(/(?:[aeií]r)(?:se|me|te|lo|la|los|las|le|les|selo|sela)?$/i),
    accord: accordEspagnol,
    exemples: { reglages: "Seguir la luz", attente: "Cruzar el puente", fin: "La niebla se levanta. Lou y su padre vuelven al puerto.", page: "Cuanto más avanzaba, más espesa se volvía la niebla a su alrededor. El farol seguía parpadeando." },
  },
  it: {
    annonces: { rends: { avant: "vai al " }, va: { avant: "passa al " }, rendez: { avant: "vada al " }, allez: { avant: "passi al " } },
    formes: { neutre: "{L}: {r}.", pour: "Per {l}, {r}.", si: "Se vuoi {l}, {r}.", question: "Vuoi {l}? {R}." },
    formesAuVous: { si: "Se vuole {l}, {r}.", question: "Vuole {l}? {R}." },
    ou: " o ",
    ouApres: [{ motif: /(^|\s)al(?:\s*|l['’]\s*)$/i, lien: " o al " }],
    guillemets: ["«", "»"],
    seGlisse: infinitifEnTete(/(?:[aeio]re|rre|[aeio]r(?:si|mi|ti|ci|vi|lo|la|li|le|ne|gli|sene|glielo))$/i),
    accord: accordItalien,
    exemples: { reglages: "Seguire la luce", attente: "Attraversare il ponte", fin: "La nebbia si alza. Lou e suo padre tornano al porto.", page: "Più avanzava, più la nebbia si infittiva intorno a lui. La lanterna continuava a tremolare." },
  },
  pt: {
    annonces: { rends: { avant: "vai para o " }, va: { avant: "segue para o " }, rendez: { avant: "vá para o " }, allez: { avant: "siga para o " } },
    formes: { neutre: "{L}: {r}.", pour: "Para {l}, {r}.", si: "Se quiseres {l}, {r}.", question: "Queres {l}? {R}." },
    formesAuVous: { si: "Se quiser {l}, {r}.", question: "Quer {l}? {R}." },
    ou: " ou ",
    ouApres: [{ motif: /(^|\s)para o\s*$/i, lien: " ou para o " }],
    guillemets: ["«", "»"],
    seGlisse: infinitifEnTete(/[aeiô]r(?:-\p{L}+)*$/iu),
    exemples: { reglages: "Seguir a luz", attente: "Atravessar a ponte", fin: "A névoa levanta-se. O Lou e o pai regressam ao porto.", page: "Quanto mais avançava, mais densa se tornava a névoa à sua volta. A lanterna continuava a piscar." },
  },
  nl: {
    annonces: { rends: { avant: "ga naar " }, va: { avant: "lees verder bij " }, rendez: { avant: "gaat u naar " }, allez: { avant: "leest u verder bij " } },
    formes: { neutre: "{L}: {r}.", pour: "Wil je {l}? {R}.", si: "Als je {l} wilt, {r}.", question: "{L}? {R}." },
    formesAuVous: { pour: "Wilt u {l}? {R}.", si: "Als u {l} wilt, {r}." },
    ou: " of ",
    ouApres: [{ motif: /(^|\s)naar\s*$/i, lien: " of naar " }, { motif: /(^|\s)bij\s*$/i, lien: " of bij " }],
    guillemets: ["‘", "’"],
    seGlisse: infinitifEnFin,
    exemples: { reglages: "Het licht volgen", attente: "De brug oversteken", fin: "De mist trekt op. Lou en zijn vader varen terug naar de haven.", page: "Hoe verder hij liep, hoe dichter de mist om hem heen werd. De lantaarn flakkerde nog steeds." },
  },
  pl: {
    annonces: {
      rends: { avant: "idź do fragmentu " }, va: { avant: "przejdź do fragmentu " }, rendez: { avant: "idźcie do fragmentu " }, allez: { avant: "przejdźcie do fragmentu " },
    },
    formes: { neutre: "{L}: {r}.", pour: "Aby {l}, {r}.", si: "Jeśli chcesz {l}, {r}.", question: "{L}? {R}." },
    formesAuVous: { si: "Jeśli chcecie {l}, {r}." },
    ou: " lub ",
    ouApres: [{ motif: /(^|\s)do fragmentu\s*$/i, lien: " lub do fragmentu " }, { motif: /(^|\s)do\s*$/i, lien: " lub do " }],
    guillemets: ["„", "”"],
    seGlisse: infinitifEnTete(/(?:ć|c)$/i),
    exemples: { reglages: "Pójść za światłem", attente: "Przejść przez most", fin: "Mgła się podnosi. Lou i jego ojciec wracają do portu.", page: "Im dalej szedł, tym gęstsza stawała się wokół niego mgła. Latarnia wciąż migotała." },
  },
};

const FLECHE: Annonce = { avant: "→ " };
/** La façon d'annoncer, dans cette langue : le « vous » d'une langue qui n'en a pas se lit comme le « tu ». */
export function annonceDe(langue: LangueDuLivre, formule: FormuleRenvoi): Annonce {
  if (formule === "fleche") return FLECHE;
  const { annonces } = ECRITURES[langue];
  return annonces[formule] ?? annonces[formule === "allez" || formule === "va" ? "va" : "rends"]!;
}

/** Les façons d'annoncer un numéro que la langue propose, la flèche en dernier. */
export const formulesDe = (langue: LangueDuLivre): FormuleRenvoi[] => [...(Object.keys(ECRITURES[langue].annonces) as FormuleRenvoi[]), "fleche"];

/** Celle que l'écran montre choisie : la formule du livre, ou celle qu'elle vaut dans une langue sans « vous ». */
export const formuleProposee = (langue: LangueDuLivre, formule: FormuleRenvoi): FormuleRenvoi =>
  formulesDe(langue).includes(formule) ? formule : formule === "allez" ? "va" : "rends";

/** « « rends-toi au 12 » », „lies weiter bei 12“ : une façon d'annoncer, nommée par son exemple, entre les guillemets de la langue du livre. */
export function nomDeLAnnonce(langue: LangueDuLivre, formule: FormuleRenvoi): string {
  const { avant } = annonceDe(langue, formule);
  const [ouvrant, fermant] = ECRITURES[langue].guillemets;
  return `${ouvrant}${avant}12${fermant}`;
}

/** Le texte qui précède un numéro, accordé à lui dans la langue du livre (F16-AC10) ; inchangé ailleurs. */
export const accorderAuNumero = (langue: LangueDuLivre, avant: string, numero: string): string => ECRITURES[langue].accord?.(avant, numero) ?? avant;

/** Ce qui joint une destination de plus à la précédente, d'après le texte qui précède celle-ci (F05-AC66, F16-AC11). */
export const lienVersUneDestinationDePlus = (langue: LangueDuLivre, avant: string): string => {
  const e = ECRITURES[langue];
  return e.ouApres.find((x) => x.motif.test(avant))?.lien ?? e.ou;
};

/** Une première lettre en majuscule ou en minuscule, selon la langue du livre. */
export const enTete = (langue: LangueDuLivre, t: string): string => (langue === "nl" && /^ij/.test(t) ? `IJ${t.slice(2)}` : t.charAt(0).toLocaleUpperCase(langue) + t.slice(1));
export const enMilieu = (langue: LangueDuLivre, t: string): string => ECRITURES[langue].enMilieu?.(t) ?? premiereMinuscule(t, langue);
