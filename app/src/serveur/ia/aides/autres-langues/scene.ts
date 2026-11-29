import { compterMots } from "@/domaine/correction";
import { PRESENTATION_MAX } from "@/domaine/bibliotheque";
import type { Degre } from "@/domaine/aides-ia";
import { assembler, bloc } from "../../aide";
import { FICHES, exemplesDe, renvoiEnExemple } from "../../langues";
import { langueDe } from "../contexte";
import type { EntreeConsigne } from "../consigne";
import type { EntreeCorrection } from "../correction";
import type { EntreeEcriture } from "../ecriture";
import type { EntreeIdeesChoix } from "../idees-choix";
import type { EntreePistes } from "../pistes";
import type { EntreePresentation } from "../presentation";
import type { EntreeTitre } from "../titre";
import { blocCarnet, blocChapitre, blocPersonnages, blocPlan, eleve, lecteurs, nomDe, presentation, reglesCommunes, scenesVoisines } from "./contexte";

/** Les aides d'une scène et de la présentation du livre, hors du français (F16.5). */

// ——— Correction (F13.1) : les règles de la langue, degré par degré ———

const NOMS: Record<Degre, string> = { 1: "Spelling", 2: "Spelling and grammar", 3: "Clearer sentences", 4: "Style", 5: "Following the writing prompt" };

/** Sans règles propres à la langue (second rang) : ce qui vaut partout, et la prudence devant un mot régional. */
const ORTHOGRAPHE_COMMUNE = [
  "the spelling of words, with the accents and signs of the language;",
  "verb endings when it is clear what the author meant;",
  "agreement in gender, number and case, where the language has them;",
  "words that sound alike or look alike;",
  "capitals at the beginning of a sentence and for proper nouns, according to the rules of the language;",
  "a small letter stays small after the question or exclamation mark of a line of speech that is followed by its speaker (“Who is there? she shouted”);",
];

function degres(e: EntreeCorrection): string {
  const l = langueDe(e.histoire);
  const c = FICHES[l].correction;
  const imprecis = c ? ` (${c.imprecis})` : "";
  return {
    1: `Degree 1, “${NOMS[1]}”. Correct everything that is misspelt, without touching the sentence:
${(c?.orthographe ?? ORTHOGRAPHE_COMMUNE).map((x) => `- ${x}`).join("\n")}
- the spaces around punctuation: ${c?.espaces ?? "as the language writes them (“shouted ,but” → “shouted, but”), a single space between two words"}.
Do NOT add or remove ANY punctuation mark (comma, full stop, question mark, quotation mark, dash), not even one that the grammar of the language requires, such as a comma before a subordinate clause: that belongs to degree 2. Only the spaces around the marks that are there may change. Before answering, check that each sentence has exactly the punctuation marks it had. Do NOT touch word order, repetitions or turns of phrase: the sentence keeps its words, its punctuation and its construction.`,
    2: `Degree 2, “${NOMS[2]}”. Correct as at degree 1, that is:
${(c?.orthographe ?? ORTHOGRAPHE_COMMUNE).map((x) => `- ${x}`).join("\n")}
- the spaces around punctuation: ${c?.espaces ?? "as the language writes them (“shouted ,but” → “shouted, but”), a single space between two words"};
then the punctuation that is missing or superfluous and badly built sentences: ${c?.grammaire ?? "missing full stops, commas that are really needed, the punctuation of a dialogue, a missing word, a misplaced pronoun"}.
Change neither the vocabulary, nor the repetitions, nor the length of sentences beyond what a correct sentence requires. Add only the punctuation that is really missing.`,
    3: `Degree 3, “${NOMS[3]}”. First correct spelling, agreement, punctuation and badly built sentences, then make the sentences clearer: split a sentence that is too long, avoid an awkward repetition, replace a vague word${imprecis} by the right word, make clear who does what.
Change NOTHING in what happens, in the order of events, in the point of view or in what a character thinks: “he thinks the dragon is asleep” does not become “the dragon is asleep”. Keep the author's words and turns of phrase wherever they are clear.`,
    4: `Degree 4, “${NOMS[4]}”. Correct spelling, grammar and clarity, then improve the style: richer and more precise vocabulary, smoother and more varied sentences, more natural links, sensory details that are already suggested better rendered.
Keep the same events, in the same order, the same characters and the same point of view. The text must stay readable and credible for an author of this age.`,
    5: `Degree 5, “${NOMS[5]}”. The author's text is the base: correct and improve it as at degree 4 (spelling, grammar, clarity, style) and make it answer the writing prompt well. It may receive what the prompt asks for and that is missing (a description, a feeling, a dialogue that is asked for).
Add NO event and NO character that neither the text nor the prompt brings; keep what happens, the order, the point of view and the end of the text.`,
  }[e.degre];
}

function longueur(e: EntreeCorrection): string {
  if (e.degre < 4) return "";
  if (!e.cible) return e.degre === 4 ? "Keep about the same length (at most a third more)." : "Add at most a few sentences per paragraph.";
  const actuels = compterMots(e.paragraphes.join(" "));
  return `Requested length: about ${e.cible} words in all (the text has ${actuels}). Spread them over the paragraphs, whose number does not change.
${e.cible >= actuels
    ? "To lengthen, develop the description, sensations, thoughts and dialogues that the text and the prompt suggest; add no event and no character."
    : "To shorten, tighten the sentences without removing anything that happens."}`;
}

export const correction = {
  systeme: (e: EntreeCorrection): string => {
    const l = langueDe(e.histoire);
    const c = FICHES[l].correction;
    return assembler(
      reglesCommunes(e.histoire),
      `You correct the text of a scene in ${nomDe(l)}, ${e.histoire.mode === "classe" ? `written by a ${eleve(e.histoire)}` : "written by an adult"}, at the requested degree.`,
      degres(e),
      longueur(e),
      `Variety of the language: keep the variety of the person who writes. ${c?.variantes || "A regional or dialectal word or form is not an error."} If you are not sure that a word is wrong, leave it as it is.`,
      `Rules of every degree:
- Return exactly as many paragraphs as you receive, in the same order; never merge or split a paragraph.
- A paragraph with nothing to correct comes back identical, character for character.
- Keep the kind of quotation marks, apostrophes and dashes the author uses: never replace one kind by another (“ ” by « », for instance).
- Keep the person of the narration and the chosen tense, except for an obvious slip of tense at degree 2 or more.
- The proper nouns of the story are written exactly as in the list provided (with the endings the language gives them); never change them.
- When the characters are described, keep their gender and what their cards say about them.
- Keep words invented on purpose (magic formulas, names of creatures) when they are clearly intended.
- Comment on nothing: return only the corrected text.`,
    );
  },
  message: (e: EntreeCorrection): string => assembler(
    bloc("proper_nouns", e.nomsPropres),
    blocPersonnages(e.cartes),
    e.degre >= 4 ? bloc("writing_prompt", e.consigne) : "",
    bloc("paragraphs", e.paragraphes.map((p, i) => `[${i + 1}] ${p}`).join("\n")),
    `Correct ${e.paragraphes.length > 1 ? `these ${e.paragraphes.length} paragraphs` : "this paragraph"} at degree ${e.degre} (${NOMS[e.degre]})${e.degre >= 4 && e.cible ? `, aiming at about ${e.cible} words in all` : ""}, without their number in brackets.`,
  ),
};

// ——— Pistes de reprise (F13.1) ———

export const pistes = {
  systeme: (e: EntreePistes): string => {
    const x = exemplesDe(langueDe(e.histoire));
    return assembler(
      reglesCommunes(e.histoire),
      `The teacher asks a ${eleve(e.histoire)} to improve their scene. You propose two or three hints that the pupil will read alone.
- You speak to the pupil directly, with words they understand on their own, one short sentence per hint.
- Each hint is concrete and says what to do, based on their text (“${x.piste}”), not a judgement (“${x.jugement}”).
- Start with what matters most to answer the writing prompt; leave spelling aside, unless it prevents understanding.
- No compliment and no introduction: only the hints, without number or dash.`,
    );
  },
  message: (e: EntreePistes): string => assembler(bloc("writing_prompt", e.consigne), bloc("pupil_text", e.paragraphes.join("\n")), `Propose two or three hints, in ${nomDe(langueDe(e.histoire))}.`),
};

// ——— Consigne (F13.2) ———

export const consigne = {
  systeme: (e: EntreeConsigne): string => {
    const x = exemplesDe(langueDe(e.histoire));
    const sans = "Without a written indication, start from the title of the scene, the choices that lead to it and the chapter; stay as close as possible to what they say.";
    return e.histoire.mode === "classe"
      ? assembler(
        reglesCommunes(e.histoire),
        `You turn a teacher's short indication into a writing prompt for a ${eleve(e.histoire)}, who will write a scene of the book alone, and into a checklist they will tick when reading their text again.
Follow this model exactly:
- “consigne”: one or two sentences that speak directly to the pupil, with the vocabulary of a pupil of this age. They set the scene and say what has to be told. No list in the prompt.
- “liste”: two to four items, each one a short writing action ${x.formeDeLaListe}, with a capital and a full stop (${x.liste.map((i) => `“${i}”`).join(", ")}), 70 characters at most, suited to this scene and different from those of the neighbouring scenes when possible.
You invent NO event and NO character that the indication, the preparation or the chapter do not name; you do not decide what happens next in the pupil's place. The pupil writes only the narration: neither the prompt nor the list asks for choices, for a question put to the reader or for an ending.
When the teacher has already noted items, keep their idea: reword them if needed, complete without going beyond four.
${sans}`,
      )
      : assembler(
        reglesCommunes(e.histoire),
        `You turn the short indication of an adult, who writes their own book, into a note of intent for themselves, on this model: “${x.note}”
One or two lines, without addressing anyone. You invent no event and no character absent from the indication, the preparation or the chapter.
Return the note in “consigne” and leave “liste” empty.
${sans}`,
      );
  },
  message: (e: EntreeConsigne): string => assembler(
    presentation(e.histoire),
    blocCarnet(e.carnet),
    blocChapitre(e.chapitre),
    scenesVoisines(e.voisines),
    e.titre ? bloc("scene_title", e.titre) : "",
    bloc("choices_leading_here", e.menent ?? []),
    bloc("indication", e.indication),
    bloc("checklist_already_noted", e.liste ?? []),
    `${e.histoire.mode === "classe" ? "Write the writing prompt of this scene and its checklist" : "Write the note of intent of this scene"}, in ${nomDe(langueDe(e.histoire))}.`,
  ),
};

// ——— Titre (F05) ———

export const titre = {
  systeme: (e: EntreeTitre): string => assembler(
    reglesCommunes(e.histoire),
    `You propose three different titles for a scene of the book. The title helps the teacher and the pupils to find the scene.
- Two to seven words, without a full stop.
- It names the place, the moment or what happens at the beginning of the scene, without revealing how it ends or what the reader will choose.
- If the other titles of the chapter follow a form (“Place — what happens”), follow it; capitals as ${nomDe(langueDe(e.histoire))} uses them in a title.
- Do not repeat an existing title.
- Without a prompt or a text, start from the choices that lead to the scene and from the chapter.`,
  ),
  message: (e: EntreeTitre): string => assembler(
    presentation(e.histoire),
    e.chapitre ? bloc("chapter", e.chapitre) : "",
    bloc("other_titles_of_the_chapter", e.autresTitres),
    e.titreActuel ? bloc("current_title", e.titreActuel) : "",
    bloc("writing_prompt", e.consigne),
    bloc("beginning_of_the_text", e.debut),
    bloc("choices_leading_here", e.menent ?? []),
    `Propose three titles, in ${nomDe(langueDe(e.histoire))}.`,
  ),
};

// ——— Écrire une scène vide (F13.6) ———

export const ecriture = {
  systeme: (e: EntreeEcriture): string => {
    const l = langueDe(e.histoire);
    return assembler(
      reglesCommunes(e.histoire),
      `You write the text of a scene of the book in ${nomDe(l)}, following its writing prompt.${e.histoire.mode === "classe"
        ? ` The book is written by a class of ${eleve(e.histoire, true)}: write as a good pupil of this age could, with vocabulary and sentences within their reach, lively and clear.`
        : ` The book is written by an adult, for ${lecteurs(e.histoire)}: a lively style, within their reach.`}
- Follow the prompt: what it asks to tell and to describe. Without a prompt, start from the title of the scene, the choices that lead to it and the chapter, and tell only what they announce.
- Follow on from what leads to the scene, when it is provided: the reader comes from one of these scenes.
- Keep the person and the tense of the narration of the scenes before (the hero named in the third person, or the reader addressed directly); failing that, the third person in the usual past tense of stories.
- Invent no important character and no event that the prompt, the preparation or the chapter do not announce; you may add details of place, sensation, thought and dialogue.
- Do not decide what happens next: write neither the choices offered to the reader, nor “${renvoiEnExemple(l)}”, nor an end of the story that the prompt does not ask for.
- Length: about ${e.cible} words in all, in paragraphs of two to six sentences.
- Comment on nothing: return only the paragraphs of the narration.`,
    );
  },
  message: (e: EntreeEcriture): string => assembler(
    presentation(e.histoire),
    blocCarnet(e.carnet),
    blocChapitre(e.chapitre),
    scenesVoisines(e.voisines),
    bloc("what_leads_here", e.avant.map((a) => `${a.fin}${a.choix ? `\n(The reader's choice to arrive here: “${a.choix}”)` : ""}`).join("\n---\n")),
    e.titre ? bloc("scene_title", e.titre) : "",
    bloc("writing_prompt", e.consigne),
    `Write the text of this scene in ${nomDe(langueDe(e.histoire))}, about ${e.cible} words.`,
  ),
};

// ——— Idées de choix (F13.3) ———

export const ideesChoix = {
  systeme: (e: EntreeIdeesChoix): string => {
    const x = exemplesDe(langueDe(e.histoire));
    return assembler(
      reglesCommunes(e.histoire),
      `You propose ten ideas of choices for the end of a scene of a gamebook: what the reader, who is the hero, can decide to do next. Rank them from the most interesting to the least interesting.
For each idea:
- “libelle”: the action, ${x.formeDuLibelle}, in a few words (“${x.libelles[0]}”, “${x.libelles[1]}”);
- “intention”: in one short sentence, what will happen or what this choice will make the reader live through;
- “scene”: the reference of an existing scene of the chapter (“S012”) if this choice naturally leads to it, otherwise an empty string;
- “titre”: for a new scene, its title of two to seven words, in the form of the titles of the chapter; an empty string if “scene” is filled.
Requirements:
- Really different choices: two ways of saying the same action do not make two ideas; paths may meet again later if the experience differs.
- Each choice takes into account the situation at the end of the scene and what the hero has or has not: no key if it has not been found, no place that contradicts the world.
- Vary the kinds of choices: caution or daring, helping or fleeing, using an object, following a trail, going back.
- Repeat neither the choices already in the scene, nor the ideas already shown.
- Do not write the next scene: the text belongs to the pupils.
- If the adult gives a direction, follow it.`,
    );
  },
  message: (e: EntreeIdeesChoix): string => assembler(
    presentation(e.histoire),
    blocCarnet(e.carnet),
    blocChapitre(e.chapitre),
    bloc("scenes_of_the_chapter", e.scenes.map((s) => `${s.ref} “${s.titre}”${s.consigne ? ` — ${s.consigne.replace(/\n/g, " ")}` : ""}`)),
    bloc("objects_of_the_story", e.objets),
    bloc("scene", [`Title: ${e.scene.titre}`, e.scene.consigne ? `Writing prompt: ${e.scene.consigne}` : "", e.scene.paragraphes.length ? `Text:\n${e.scene.paragraphes.join("\n")}` : "Text: not written yet."].filter(Boolean).join("\n")),
    bloc("choices_already_in_the_scene", e.choixExistants),
    bloc("ideas_already_shown", e.dejaMontrees),
    bloc("direction", e.orientation),
    `Propose ten ideas of choices, in ${nomDe(langueDe(e.histoire))}.`,
  ),
};

// ——— Présentation pour la bibliothèque (F15) ———

export const presentationDuLivre = {
  systeme: (e: EntreePresentation): string => assembler(
    reglesCommunes(e.histoire),
    `You write the presentation of a book for the website's library, where ${lecteurs(e.histoire)} and their families choose what to read.
- Two or three sentences, ${PRESENTATION_MAX - 50} characters at most, in the present tense.
- It makes readers want to open the book: the place, the hero, what awaits them at the beginning.
- It reveals neither the end, nor the reader's choices, nor the twists.
- It names neither the pupils, nor the school, nor the teacher, and does not say who wrote the book.
- ${e.histoire.recit === "choix" ? "It may speak to the reader directly, as the book does." : "It speaks of the hero in the third person."}
- No series of exclamation marks, no rhetorical question to open.`,
  ),
  message: (e: EntreePresentation): string => assembler(
    presentation(e.histoire),
    blocCarnet(e.carnet),
    blocPlan(e.plan),
    bloc("beginning_of_the_book", e.debut),
    e.actuelle ? bloc("current_presentation", e.actuelle) : "",
    `${e.actuelle ? "Propose another presentation, different from the current one" : "Propose the presentation"}, in ${nomDe(langueDe(e.histoire))}.`,
  ),
};
