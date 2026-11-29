import { GLOSSAIRE } from "@/langues/glossaire";
import { ECRITURES, annonceDe, enTete } from "@/langues/livre/ecriture";
import { langueDeLOutil, type LangueDuLivre } from "@/langues/livre/langues";
import { textesDuLivre } from "@/langues/livre/textes";
import type { Langue } from "@/langues/langues";

/**
 * Ce que les aides de l'IA savent de chaque langue (F16.5) : comment elle s'écrit, ses exemples, ses
 * règles de correction, ce qui se reconnaît dans une réponse.
 *
 * Le français a ses prompts d'avant les langues, dans chaque aide. Toutes les autres langues partagent
 * une seule rédaction, en anglais (`aides/autres-langues/`), que complètent les règles et les
 * exemples d'ici : une langue ne demande ainsi qu'une fiche, et un prompt retouché ne se retouche
 * qu'une fois. Les cinq langues de l'outil ont leurs règles de correction ; les huit autres s'écrivent
 * sans règles propres, l'essai du lot 5 ayant dit où les aides se montrent (F16-AC21).
 */

/** Le français, langue d'un projet dont rien n'est dit. */
export const LANGUE_DES_AIDES: LangueDuLivre = "fr";

/** La langue du livre qui vaut une langue de l'adulte : celle de ses prompts d'image (F16.5). */
export const langueDeLAdulte = (l: Langue): LangueDuLivre => (l === "en" ? "en-GB" : l);

export type ExemplesDeLangue = {
  /** Des éléments de la liste de vérification, et la forme de leur verbe */
  liste: readonly [string, string, string];
  formeDeLaListe: string;
  /** La note d'intention d'un adulte qui écrit seul */
  note: string;
  /** Une piste de reprise, et le jugement qu'elle n'est pas */
  piste: string;
  jugement: string;
  /** Des libellés de choix, et la forme de leur verbe */
  libelles: readonly [string, string, string];
  formeDuLibelle: string;
  /** Une idée de la préparation */
  idee: string;
  /** Un titre de partie, et le même avec l'étiquette qu'il ne faut pas */
  titre: string;
  titreEtiquete: string;
  autresNoms: readonly [string, string];
};

export type CorrectionDeLangue = {
  /** Degré 1 : les fautes propres à la langue, avec leurs exemples */
  orthographe: readonly string[];
  /** Les signes et les espaces, degré 1 : les espaces seulement */
  espaces: string;
  /** Degré 2 : ponctuation et tournures */
  grammaire: string;
  /** Des variantes qui ne sont pas des fautes */
  variantes: string;
  /** Degré 3 : les mots imprécis des élèves */
  imprecis: string;
};

export type FicheDeLangue = {
  /** Le nom donné au modèle */
  nom: string;
  /** L'orthographe, la ponctuation et la variante de ce que l'aide écrit */
  ecriture: string;
  /** Comment le récit et les consignes s'adressent au lecteur et à l'élève */
  adresse: string;
  exemples: ExemplesDeLangue | null;
  correction: CorrectionDeLangue | null;
  /** Les mots qui désignent le lecteur : jamais le nom d'un personnage */
  lecteur: readonly string[];
};

const EXEMPLES_ANGLAIS: ExemplesDeLangue = {
  liste: ["Describe the guard.", "Write the dialogue between Lou and the ferryman.", "Show how Lou feels."],
  formeDeLaListe: "starting with a verb in the base form",
  note: "Meeting the ferryman; what to bring out: his lantern, his voice, Lou's fear.",
  piste: "Say how Lou feels when the boat rocks",
  jugement: "Your text is too short",
  libelles: ["Follow the owl", "Light the spare lantern", "Take the path through the ferns"],
  formeDuLibelle: "with a verb in the base form",
  idee: "The owl only speaks to children",
  titre: "The Marsh",
  titreEtiquete: "Part: The Marsh",
  autresNoms: ["the ferryman", "old Maël"],
};

const CORRECTION_ANGLAISE: CorrectionDeLangue = {
  orthographe: [
    "spelling of words (“becuase” → “because”, “thay” → “they”);",
    "verb endings and irregular past forms when it is clear what the author meant (“he runned” → “he ran”, “she walk home yesterday” → “she walked home yesterday”);",
    "agreement and plurals (“the lantern are” → “the lanterns are”, “he go” → “he goes”, “two box” → “two boxes”);",
    "homophones and look-alikes (their/there/they're, your/you're, its/it's, to/too/two, of/have in “could of”, then/than, where/were, quiet/quite);",
    "apostrophes inside words: contractions and possessives (“dont” → “don't”, “the dragons eye” → “the dragon's eye”);",
    "capitals: the pronoun “I”, the first word of a sentence, proper nouns, days and months;",
  ],
  espaces: "no space before a comma, full stop, colon, semicolon, question mark or exclamation mark, one space after it; no space just inside quotation marks; a single space between two words",
  grammaire: "missing full stops and question marks, commas that separate run-on sentences or items in a list, quotation marks and commas of a dialogue, a missing word, a misplaced pronoun, a tense that slips by mistake inside a sentence",
  variantes: "",
  imprecis: "“thing”, “stuff”, “got”, “nice”, “and then” repeated",
};

/** Une langue du second rang : sans exemples ni règles propres, sa variante et sa ponctuation laissées au modèle. */
const second = (nom: string, adresse: string, lecteur: readonly string[], ecriture = ""): FicheDeLangue => ({
  nom,
  ecriture: `Follow the standard spelling and punctuation of ${nom.split(" (")[0]}, with its own quotation marks (${ECRITURES_GUILLEMETS[nom.split(" (")[0]] ?? "its usual ones"}); natural sentences that a native teacher would write, never a word-for-word translation.${ecriture ? ` ${ecriture}` : ""}`,
  adresse,
  exemples: null,
  correction: null,
  lecteur,
});

const paire = (l: LangueDuLivre) => ECRITURES[l].guillemets.map((g) => g.trim()).join(" ");
const ECRITURES_GUILLEMETS: Record<string, string> = {
  Portuguese: paire("pt"), Dutch: paire("nl"), Polish: paire("pl"), Catalan: paire("ca"), Breton: paire("br"), Occitan: paire("oc"), Basque: paire("eu"), Corsican: paire("co"),
};

export const FICHES: Record<LangueDuLivre, FicheDeLangue> = {
  // Ce que l'aide écrit en français pour un adulte francophone dont le livre est dans une autre langue
  fr: {
    nom: "French",
    ecriture: "Correct, simple and natural sentences, with a space before “: ; ! ?” and quotation marks « ».",
    adresse: "The reader is addressed as “tu”.",
    exemples: null,
    correction: null,
    lecteur: ["tu", "toi", "le lecteur"],
  },
  "en-GB": {
    nom: "British English",
    ecriture: "British spelling and vocabulary (colour, grey, travelled, torch, Mum), single quotation marks ‘ ’ for speech, no space before punctuation.",
    adresse: "The reader and the pupil are both “you”.",
    exemples: EXEMPLES_ANGLAIS,
    correction: {
      ...CORRECTION_ANGLAISE,
      variantes: "British spelling and vocabulary are right here: “colour”, “grey”, “travelled”, “realise”, “torch”, “Mum” are never changed. A mix of varieties is not an error to hunt for: change an American spelling (“color”) to the British one, but never a word for another word.",
    },
    lecteur: ["you", "the reader"],
  },
  "en-US": {
    nom: "American English",
    ecriture: "American spelling and vocabulary (color, gray, traveled, flashlight, Mom), double quotation marks “ ” for speech, no space before punctuation.",
    adresse: "The reader and the student are both “you”.",
    exemples: EXEMPLES_ANGLAIS,
    correction: {
      ...CORRECTION_ANGLAISE,
      variantes: "American spelling and vocabulary are right here: “color”, “gray”, “traveled”, “realize”, “flashlight”, “Mom” are never changed. A mix of varieties is not an error to hunt for: change a British spelling (“colour”) to the American one, but never a word for another word.",
    },
    lecteur: ["you", "the reader"],
  },
  de: {
    nom: "German (Germany)",
    ecriture: "Current German spelling, every noun with a capital, ß where it belongs, quotation marks „ “, no space before punctuation. Idiomatic German, never English or French turns of phrase.",
    adresse: "The reader and the pupil are addressed as „du“ (small letter); no gendered slash or star forms in a text for children, prefer neutral wording.",
    exemples: {
      liste: ["Den Wächter beschreiben.", "Das Gespräch zwischen Lou und dem Fährmann schreiben.", "Zeigen, was Lou fühlt."],
      formeDeLaListe: "with its verb in the infinitive, at the end or at the beginning as German requires",
      note: "Die Begegnung mit dem Fährmann; spürbar machen: seine Laterne, seine Stimme, Lous Angst.",
      piste: "Schreib, was Lou fühlt, als das Boot schwankt",
      jugement: "Dein Text ist zu kurz",
      libelles: ["Der Eule folgen", "Die Ersatzlaterne anzünden", "Den Farnweg nehmen"],
      formeDuLibelle: "with its verb in the infinitive, at the end",
      idee: "Die Eule spricht nur mit Kindern",
      titre: "Das Moor",
      titreEtiquete: "Teil: Das Moor",
      autresNoms: ["der Fährmann", "der alte Maël"],
    },
    correction: {
      orthographe: [
        "spelling of words, with umlauts, ß/ss, ie/i/ih, doubled consonants and silent h („fligen“ → „fliegen“, „kommt“ for „komt“, „Füße“ for „Füse“);",
        "capitals: every noun and every nominalised verb or adjective („der hund“ → „der Hund“, „beim laufen“ → „beim Laufen“), the first word of a sentence; verbs, adjectives and „du“ in small letters;",
        "verb endings and strong past forms when it is clear what the author meant („er gehte“ → „er ging“, „er schlaft“ → „er schläft“);",
        "cases, genders and agreement („mit den Hund“ → „mit dem Hund“, „ein Lampe“ → „eine Lampe“, „der schwarze Wassers“ → „das schwarze Wasser“);",
        "look-alikes: das/dass, seid/seit, wider/wieder, ihn/in, ihm/im, den/denn, man/Mann, war/wahr, viel/fiel, Tod/tot;",
        "words written together or apart („auf ein mal“ → „auf einmal“, „Haus Tür“ → „Haustür“);",
      ],
      espaces: "no space before a comma, full stop, colon, semicolon, question mark or exclamation mark, one space after it; no space just inside „ “; a single space between two words",
      grammaire: "missing full stops, commas before subordinate clauses (weil, dass, als, wenn, relative clauses) and between main clauses, colon and quotation marks „ “ of a dialogue, the place of the verb, a missing word",
      variantes: "Regional standard words are not errors: „Jänner“, „Sessel“, „heuer“, „Samstag/Sonnabend“, and the Swiss „ss“ when the whole text uses it, stay. Never replace a word that is right by a word you like better.",
      imprecis: "„Ding“, „Sachen“, „machen“, „dann“ and „und dann“ repeated, „sagte“ repeated, „es gab“",
    },
    lecteur: ["du", "dich", "dir", "sie", "ihr", "der leser", "die leserin"],
  },
  es: {
    nom: "Spanish",
    ecriture: "A Spanish that any Spanish-speaking country reads without difficulty, with its accents, opening ¿ and ¡, a dash (—) for dialogue lines and « » for quotations, no space before punctuation. Keep the variety the project's own texts use (voseo, “computadora”, “carro”, “ustedes”); without one, plain Spanish without regional words.",
    adresse: "The reader and the pupil are addressed as “tú” (or “vos” if the project's texts do); several people are “ustedes”, never “vosotros”.",
    exemples: {
      liste: ["Describir al guardia.", "Escribir el diálogo entre Lou y el barquero.", "Mostrar lo que siente Lou."],
      formeDeLaListe: "starting with a verb in the infinitive",
      note: "El encuentro con el barquero; que se note: su farol, su voz, el miedo de Lou.",
      piste: "Di lo que siente Lou cuando se mueve la barca",
      jugement: "Tu texto es demasiado corto",
      libelles: ["Seguir a la lechuza", "Encender el farol de repuesto", "Tomar el sendero de los helechos"],
      formeDuLibelle: "starting with a verb in the infinitive",
      idee: "La lechuza solo habla con los niños",
      titre: "El pantano",
      titreEtiquete: "Parte: El pantano",
      autresNoms: ["el barquero", "el viejo Maël"],
    },
    correction: {
      orthographe: [
        "spelling of words: b/v, g/j, c/s/z, ll/y, h, qu/k, r/rr, m before p and b (“aser” → “hacer”, “yave” → “llave”, “tanbién” → “también”);",
        "written accents and the dieresis (“arbol” → “árbol”, “salio” → “salió”, “verguenza” → “vergüenza”), and the accent that tells two words apart (el/él, tu/tú, mi/mí, si/sí, mas/más, se/sé, que/qué, como/cómo);",
        "verb endings and irregular forms when it is clear what the author meant (“rompido” → “roto”, “andó” → “anduvo”, “llegastes” → “llegaste”);",
        "agreement in gender and number (“la agua fría” → “el agua fría”, “los ojos negro” → “los ojos negros”);",
        "look-alikes: haber/a ver, hay/ahí/ay, haya/allá/halla, hecho/echo, porque/por qué/porqué, sino/si no, vaya/valla;",
        "capitals at the beginning of a sentence and for proper nouns;",
      ],
      espaces: "no space before a comma, full stop, colon, semicolon or closing ? !, one space after it; no space after ¿ ¡ or inside « »; a single space between two words; an opening ¿ or ¡ that is missing is NOT added at degree 1",
      grammaire: "the opening ¿ and ¡ that are missing, missing full stops, commas of an enumeration or around a name that is called, the dashes of a dialogue, a missing word, a misplaced pronoun, “habían muchos” → “había muchos”",
      variantes: "Every variety of Spanish is right: “computadora”, “celular”, “carro”, “papa”, “jugo”, “agarrar”, “acá”, voseo with its verbs (“vos tenés”, “vení”), “ustedes” for several children, the simple past where Spain uses the perfect. None of them is ever changed into the Spanish of Spain, nor the other way round.",
      imprecis: "“cosa”, “hacer”, “había” and “y entonces” repeated",
    },
    lecteur: ["tú", "tu", "ti", "vos", "usted", "ustedes", "el lector", "la lectora"],
  },
  it: {
    nom: "Italian",
    ecriture: "Current standard Italian with its accents (è/é, perché, più, È in capitals), apostrophes without a space after them, « » for speech, no space before punctuation.",
    adresse: "The reader and the pupil are addressed as “tu”.",
    exemples: {
      liste: ["Descrivere la guardia.", "Scrivere il dialogo tra Lou e il traghettatore.", "Mostrare che cosa prova Lou."],
      formeDeLaListe: "starting with a verb in the infinitive",
      note: "L'incontro con il traghettatore; da far sentire: la sua lanterna, la sua voce, la paura di Lou.",
      piste: "Scrivi che cosa prova Lou quando la barca si muove",
      jugement: "Il tuo testo è troppo corto",
      libelles: ["Seguire la civetta", "Accendere la lanterna di riserva", "Prendere il sentiero delle felci"],
      formeDuLibelle: "starting with a verb in the infinitive",
      idee: "La civetta parla solo con i bambini",
      titre: "La palude",
      titreEtiquete: "Parte: La palude",
      autresNoms: ["il traghettatore", "il vecchio Maël"],
    },
    correction: {
      orthographe: [
        "spelling of words: double consonants, cu/qu/cqu, gn/ni, gli/li, ce/cie, sce/scie, h after c and g (“aqua” → “acqua”, “pultroppo” → “purtroppo”, “galina” → “gallina”);",
        "accents and apostrophes (“perche” → “perché”, “piu” → “più”, “un amica” → “un'amica”, “un'amico” → “un amico”, “l acqua” → “l'acqua”, “qual'è” → “qual è”, “pò” → “po'”);",
        "verb endings and irregular forms when it is clear what the author meant (“lui corrì” → “lui corse”, “hanno corruto” → “hanno corso”, “vadi” → “vada”);",
        "agreement in gender and number, articles included (“il zaino” → “lo zaino”, “i occhi neri” → “gli occhi neri”, “le stelle luminose” for “le stelle luminosi”);",
        "look-alikes: a/ha, o/ho, ai/hai, anno/hanno, e/è, c'è/ce, c'era/cera, lo/l'ho, la/là, si/sì, ne/né, se/sé;",
        "capitals at the beginning of a sentence and for proper nouns;",
      ],
      espaces: "no space before a comma, full stop, colon, semicolon, question mark or exclamation mark, one space after it; no space after an apostrophe nor just inside « »; a single space between two words",
      grammaire: "missing full stops, commas of an enumeration, colon and « » of a dialogue, “a me mi piace”, “gli” for “le” when a girl is meant, a missing word, the subjunctive only where its absence is an error in writing",
      variantes: "Regional and family words are not errors: “mamma/mammina”, “babbo/papà”, “anguria/cocomero”, the passato remoto or the passato prossimo, whichever the author chose, stay. Never replace a word that is right by a word you like better.",
      imprecis: "“cosa”, “fare”, “c'era” and “e poi” repeated",
    },
    lecteur: ["tu", "te", "ti", "voi", "il lettore", "la lettrice"],
  },
  pt: second("Portuguese", "The reader and the pupil are addressed as the project's texts do; without one, as “tu”.", ["tu", "ti", "você", "vocês", "o leitor", "a leitora"], "Keep the variety the project's own texts use (Portugal or Brazil, “tu” or “você”); without one, European Portuguese."),
  nl: second("Dutch", "The reader and the pupil are addressed as “je”.", ["jij", "je", "jou", "jullie", "u", "de lezer"]),
  pl: second("Polish", "The reader and the pupil are addressed as “ty” forms.", ["ty", "ciebie", "tobie", "czytelnik", "czytelniczka"]),
  ca: second("Catalan", "The reader and the pupil are addressed as “tu”.", ["tu", "vosaltres", "el lector", "la lectora"], "Keep the variety the project's own texts use (central, Valencian, Balearic); without one, central Catalan."),
  br: second("Breton", "The reader and the pupil are addressed as “te”, unless the project's texts say “c’hwi”.", ["te", "c’hwi", "c'hwi", "al lenner", "al lennerez"], "Unified spelling (peurunvan), with its initial mutations."),
  oc: second("Occitan", "The reader and the pupil are addressed as “tu”.", ["tu", "vos", "vosautres", "lo lector"], "Keep the dialect the project's own texts use; without one, Lengadocian in the classical spelling."),
  eu: second("Basque", "The reader and the pupil are addressed as “zu”.", ["zu", "hi", "zuek", "irakurlea"], "Unified Basque (batua)."),
  co: second("Corsican", "The reader and the pupil are addressed as “tù”.", ["tù", "tu", "voi", "u lettore"], "Keep the variety the project's own texts use; without one, a spelling any Corsican reader accepts."),
};

/** Les exemples d'une langue : les siens, ou ceux de l'anglais, dits tels, pour une langue du second rang. */
export const exemplesDe = (l: LangueDuLivre): ExemplesDeLangue => FICHES[l].exemples ?? EXEMPLES_ANGLAIS;

/** « turn to 12 », « lies weiter bei 12 » : la formule que le récit ne doit pas écrire. */
export function renvoiEnExemple(l: LangueDuLivre, numero = "12"): string {
  const a = annonceDe(l, "rends");
  return `${a.avant}${numero}${a.apres ?? ""}`;
}
export const phraseDeSuite = (l: LangueDuLivre): string => `${enTete(l, renvoiEnExemple(l))}.`;

const echapper = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]");

/**
 * Une phrase de choix recopiée dans le récit, dans la langue du livre : ses façons d'annoncer suivies
 * d'un numéro qui ferme la phrase (« go to 12. », mais pas « go to 12 houses »), ou la flèche.
 */
export function contientUnRenvoi(texte: string, l: LangueDuLivre): boolean {
  // Le français garde la reconnaissance d'avant les langues
  if (l === "fr") return /rends-toi au|va au (n°|numéro|\d)/i.test(texte);
  const formules = Object.values(ECRITURES[l].annonces).map((a) => `${echapper(a.avant.trim())}\\s*\\d+${a.apres ? echapper(a.apres) : "\\s*(?:[.!,;:»”’\"]|$)"}`);
  return new RegExp(`(?:${[...formules, "→\\s*\\d+"].join("|")})`, "iu").test(texte);
}

/** Les mots « partie » et « chapitre », que certains modèles recopient devant un titre. */
const ETIQUETTES: Partial<Record<LangueDuLivre, readonly string[]>> = {
  pt: ["parte", "capítulo"], nl: ["deel", "hoofdstuk"], pl: ["część", "rozdział"], ca: ["part", "capítol"], br: ["lodenn", "pennad"], oc: ["partida", "capítol"], eu: ["zatia", "kapitulua", "atala"], co: ["parte", "capitulu"],
};
function etiquettesDe(l: LangueDuLivre): readonly string[] {
  const outil = langueDeLOutil(l);
  return outil ? ["Partie", "Chapitre"].flatMap((nom) => GLOSSAIRE.find((t) => t.nom === nom)!.formes[outil]) : (ETIQUETTES[l] ?? []);
}

/** « Teil 3: Das Moor » → « Das Moor ». */
export function sansEtiquette(t: string | null, l: LangueDuLivre): string | null {
  if (!t) return null;
  const mots = l === "fr" ? "partie|chapitre" : [...etiquettesDe(l), "part", "chapter"].map(echapper).join("|");
  return t.replace(new RegExp(`^(${mots})\\s*\\d*\\s*[:.—–-]\\s*`, "iu"), "").trim() || null;
}

/** « tu », « du », « the reader » : le lecteur, jamais un personnage. */
export const estLeLecteur = (nom: string, l: LangueDuLivre): boolean => FICHES[l].lecteur.includes(nom.trim().toLocaleLowerCase(l));

/** Le héros encore sans nom, tel que le livre l'écrit (« Der Held »). */
export const herosSansNomDe = (l: LangueDuLivre): string => textesDuLivre(l).leHeros;

/** Ce qui se met à la place d'un titre qui manque, dans un message au modèle. */
export const sansTitre = (l: LangueDuLivre | undefined): string => ((l ?? LANGUE_DES_AIDES) === "fr" ? "Sans titre" : "(untitled)");

/**
 * Les langues où l'essai du lot 5 a jugé les aides mauvaises (F16-AC21) : aucun bouton ✦ dans un projet
 * de cette langue, et le serveur refuse la demande. Le reste de l'outil fonctionne.
 */
export { LANGUES_SANS_AIDES, aidesOuvertes } from "@/langues/livre/langues";
