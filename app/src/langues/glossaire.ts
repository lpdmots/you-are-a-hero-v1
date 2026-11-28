import type { Langue } from "./langues";

/**
 * Le glossaire (F16.3, F16-AC36), tiré de V1/CONTEXT.md : chaque terme du métier a son mot dans chaque
 * langue, commun aux traductions des écrans, aux prompts de l'IA et aux tests. Écrit par Claude le
 * 28 novembre 2026, à reprendre ici, et seulement ici, quand un mot change.
 *
 * - `formes` : les formes que prend le mot dans chaque langue (singulier, pluriel, genres, cas), en
 *   minuscules ; la première est celle qu'on emploie par défaut.
 * - `refuses` : les mots qu'un écran ne doit jamais employer à sa place (« Punkte » pour les étoiles).
 * - `strict` : un texte français qui emploie le terme le garde dans sa traduction (un test le vérifie).
 */
export type Terme = {
  /** Le terme de CONTEXT.md */
  nom: string;
  formes: Record<Langue, readonly string[]>;
  refuses?: Partial<Record<Langue, readonly string[]>>;
  strict?: boolean;
};

export const GLOSSAIRE: readonly Terme[] = [
  {
    nom: "Scène",
    strict: true,
    formes: { fr: ["scène", "scènes"], en: ["scene", "scenes"], de: ["szene", "szenen"], es: ["escena", "escenas"], it: ["scena", "scene"] },
  },
  {
    // Le passage imprimé, numéroté, du livre : « section » en anglais, « paragrafo » des librogame italiens
    nom: "Passage",
    formes: { fr: ["passage", "passages"], en: ["section", "sections"], de: ["abschnitt", "abschnitte", "abschnitts"], es: ["sección", "secciones"], it: ["paragrafo", "paragrafi"] },
  },
  {
    nom: "Chapitre",
    strict: true,
    formes: { fr: ["chapitre", "chapitres"], en: ["chapter", "chapters"], de: ["kapitel", "kapitels"], es: ["capítulo", "capítulos"], it: ["capitolo", "capitoli"] },
  },
  {
    nom: "Partie",
    strict: true,
    formes: { fr: ["partie", "parties"], en: ["part", "parts"], de: ["teil", "teile", "teils"], es: ["parte", "partes"], it: ["parte", "parti"] },
  },
  {
    nom: "Choix",
    strict: true,
    formes: { fr: ["choix"], en: ["choice", "choices"], de: ["entscheidung", "entscheidungen"], es: ["opción", "opciones"], it: ["scelta", "scelte"] },
  },
  {
    nom: "Phrase de choix",
    formes: { fr: ["phrase de choix", "phrases de choix"], en: ["choice sentence", "choice sentences"], de: ["entscheidungssatz", "entscheidungssätze"], es: ["frase de opción", "frases de opción"], it: ["frase di scelta", "frasi di scelta"] },
  },
  {
    nom: "Renvoi",
    formes: { fr: ["renvoi", "renvois"], en: ["turn-to", "turn-tos"], de: ["verweis", "verweise"], es: ["remisión", "remisiones"], it: ["rimando", "rimandi"] },
  },
  {
    nom: "Suite",
    formes: { fr: ["suite"], en: ["next"], de: ["weiter"], es: ["continuación"], it: ["seguito"] },
  },
  {
    nom: "Feuille d'aventure",
    formes: { fr: ["feuille d'aventure", "feuilles d'aventure"], en: ["adventure sheet", "adventure sheets"], de: ["abenteuerblatt", "abenteuerblätter"], es: ["hoja de aventura", "hojas de aventura"], it: ["scheda d'avventura", "schede d'avventura"] },
  },
  {
    nom: "Action de jeu",
    formes: { fr: ["action de jeu", "actions de jeu"], en: ["game action", "game actions"], de: ["spielaktion", "spielaktionen"], es: ["acción de juego", "acciones de juego"], it: ["azione di gioco", "azioni di gioco"] },
  },
  {
    nom: "Livre-jeu",
    formes: { fr: ["livre dont vous êtes le héros", "livre-jeu", "livres-jeux"], en: ["gamebook", "gamebooks"], de: ["spielbuch", "spielbücher"], es: ["librojuego", "librojuegos"], it: ["librogame"] },
    // Des marques (F16.8) : jamais à la place du mot
    refuses: { en: ["choose your own adventure"], es: ["elige tu propia aventura"] },
  },
  {
    nom: "Histoire classique",
    formes: { fr: ["histoire classique", "histoires classiques"], en: ["classic story", "classic stories"], de: ["klassische geschichte", "klassische geschichten"], es: ["historia clásica", "historias clásicas"], it: ["storia classica", "storie classiche"] },
  },
  {
    nom: "Projet",
    strict: true,
    formes: { fr: ["projet", "projets"], en: ["project", "projects"], de: ["projekt", "projekte", "projekts"], es: ["proyecto", "proyectos"], it: ["progetto", "progetti"] },
  },
  {
    nom: "Classe",
    strict: true,
    formes: { fr: ["classe", "classes"], en: ["class", "classes"], de: ["klasse", "klassen"], es: ["clase", "clases"], it: ["classe", "classi"] },
  },
  {
    // L'élève : « pupil » en anglais britannique de l'école primaire
    nom: "Élève",
    strict: true,
    formes: {
      fr: ["élève", "élèves"],
      en: ["pupil", "pupils"],
      de: ["schüler", "schülerin", "schülerinnen", "schülern", "schülers"],
      es: ["alumno", "alumna", "alumnos", "alumnas"],
      it: ["alunno", "alunna", "alunni", "alunne"],
    },
    refuses: { en: ["student", "students"] },
  },
  {
    nom: "Enseignant",
    formes: { fr: ["enseignant", "enseignante", "enseignants"], en: ["teacher", "teachers"], de: ["lehrkraft", "lehrkräfte", "lehrer", "lehrerin"], es: ["docente", "docentes", "maestro", "maestra"], it: ["insegnante", "insegnanti"] },
  },
  {
    nom: "Consigne d'écriture",
    formes: { fr: ["consigne", "consignes"], en: ["writing prompt", "writing prompts", "prompt"], de: ["schreibauftrag", "schreibaufträge"], es: ["consigna", "consignas"], it: ["consegna", "consegne"] },
  },
  {
    nom: "Liste de vérification",
    formes: { fr: ["liste de vérification"], en: ["checklist"], de: ["checkliste"], es: ["lista de comprobación"], it: ["lista di controllo"] },
  },
  {
    nom: "Fiche de rédaction",
    formes: { fr: ["fiche de rédaction", "fiches de rédaction"], en: ["writing sheet", "writing sheets"], de: ["schreibblatt", "schreibblätter"], es: ["ficha de escritura", "fichas de escritura"], it: ["scheda di scrittura", "schede di scrittura"] },
  },
  {
    nom: "Affiche de la classe",
    formes: { fr: ["affiche"], en: ["poster"], de: ["plakat", "klassenplakat"], es: ["cartel"], it: ["poster", "locandina"] },
  },
  {
    nom: "Remarque",
    formes: { fr: ["remarque", "remarques"], en: ["comment", "comments"], de: ["anmerkung", "anmerkungen"], es: ["comentario", "comentarios"], it: ["osservazione", "osservazioni"] },
  },
  {
    nom: "Encouragement",
    formes: { fr: ["encouragement", "encouragements"], en: ["encouragement", "encouragements"], de: ["lob"], es: ["ánimo", "ánimos"], it: ["incoraggiamento", "incoraggiamenti"] },
  },
  {
    nom: "Suivi du travail",
    formes: { fr: ["suivi"], en: ["progress"], de: ["überblick"], es: ["seguimiento"], it: ["monitoraggio"] },
  },
  {
    nom: "Corbeille du projet",
    formes: { fr: ["corbeille"], en: ["bin"], de: ["papierkorb"], es: ["papelera"], it: ["cestino"] },
    refuses: { en: ["trash"] },
  },
  {
    nom: "Chemins",
    formes: { fr: ["chemins"], en: ["paths"], de: ["wege"], es: ["caminos"], it: ["percorsi"] },
  },
  {
    nom: "Préparation du récit",
    formes: { fr: ["préparation"], en: ["preparation"], de: ["vorbereitung"], es: ["preparación"], it: ["preparazione"] },
  },
  {
    nom: "Aperçu du livre",
    formes: { fr: ["aperçu"], en: ["preview"], de: ["vorschau"], es: ["vista previa"], it: ["anteprima"] },
  },
  {
    nom: "Bibliothèque",
    formes: { fr: ["bibliothèque"], en: ["library"], de: ["bibliothek"], es: ["biblioteca"], it: ["biblioteca"] },
  },
  {
    // Le signe de l'IA se dit « étoile » (22 novembre 2026), jamais « étincelles » ni « crédits » (F16-AC36)
    nom: "Étoile",
    strict: true,
    formes: { fr: ["étoile", "étoiles"], en: ["star", "stars"], de: ["stern", "sterne", "sternen"], es: ["estrella", "estrellas"], it: ["stella", "stelle"] },
    // Le mot entier seulement : « Lebenspunkte » d'une feuille d'aventure n'est pas « Punkte »
    refuses: {
      fr: ["crédit", "crédits", "étincelle", "étincelles"],
      en: ["credit", "credits", "token", "tokens", "sparkles"],
      de: ["punkte", "credits", "token", "funken"],
      es: ["crédito", "créditos", "chispas"],
      it: ["crediti", "gettoni", "scintille"],
    },
  },
  {
    nom: "Héros",
    formes: { fr: ["héros"], en: ["hero", "heroes"], de: ["held", "helden", "heldin"], es: ["héroe", "héroes", "heroína"], it: ["eroe", "eroi", "eroina"] },
  },
  {
    nom: "Dé",
    formes: { fr: ["dé", "dés"], en: ["die", "dice"], de: ["würfel"], es: ["dado", "dados"], it: ["dado", "dadi"] },
  },
  // Les états de la scène (F07.1), tels que les tampons les écrivent
  { nom: "En cours", formes: { fr: ["en cours"], en: ["in progress"], de: ["in arbeit"], es: ["en curso"], it: ["in corso"] } },
  { nom: "À valider", formes: { fr: ["à valider"], en: ["to approve"], de: ["zu prüfen"], es: ["por validar"], it: ["da convalidare"] } },
  { nom: "À reprendre", formes: { fr: ["à reprendre"], en: ["to revise"], de: ["zu überarbeiten"], es: ["por revisar"], it: ["da rivedere"] } },
  { nom: "Validé", formes: { fr: ["validé", "validée", "validées"], en: ["approved"], de: ["freigegeben"], es: ["validada", "validadas"], it: ["convalidata", "convalidate"] } },
  { nom: "Prête", formes: { fr: ["prête", "prêtes"], en: ["ready"], de: ["fertig"], es: ["lista", "listas"], it: ["pronta", "pronte"] } },
  { nom: "Texte vide", formes: { fr: ["texte vide"], en: ["empty text"], de: ["leerer text"], es: ["texto vacío"], it: ["testo vuoto"] } },
  {
    nom: "Étiquette de l'élève",
    formes: { fr: ["étiquette", "étiquettes"], en: ["label", "labels"], de: ["kärtchen"], es: ["etiqueta", "etiquetas"], it: ["etichetta", "etichette"] },
  },
];

/**
 * Le tutoiement, fixé par langue (F16.3) : l'élève est tutoyé partout ; l'adulte est vouvoyé en français
 * et en allemand (*Sie*), tutoyé en espagnol et en italien, comme dans les outils scolaires de ces pays,
 * l'espagnol sans *vosotros*. L'anglais n'a qu'une forme.
 */
export const TUTOIEMENT: Record<"eleve" | "adulte", Record<Langue, "tu" | "vous" | "sans">> = {
  eleve: { fr: "tu", en: "sans", de: "tu", es: "tu", it: "tu" },
  adulte: { fr: "vous", en: "sans", de: "vous", es: "tu", it: "tu" },
};

const echapper = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Le mot (ou l'expression) paraît-il dans le texte, entier, sans tenir compte des majuscules ? */
export function contientLeMot(texte: string, mot: string): boolean {
  const apostrophes = echapper(mot.toLowerCase()).replace(/'/g, "['’]");
  return new RegExp(`(?<![\\p{L}\\p{N}])${apostrophes}(?![\\p{L}\\p{N}])`, "iu").test(texte.toLowerCase());
}
