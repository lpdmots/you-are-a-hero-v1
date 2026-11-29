import { BLOC, type Proposition } from "@/domaine/bloc-de-scenes";
import { assembler, bloc } from "../../aide";
import { exemplesDe, phraseDeSuite } from "../../langues";
import { langueDe, type Histoire } from "../contexte";
import type { EntreeBloc, SceneDuChapitre } from "../bloc-de-scenes";
import type { EntreeChapitres, EntreePlan, EntreeResume } from "../plan";
import type { EntreeEtape, EtatIdee } from "../preparation";
import { ETAPES, blocCarnet, blocChapitre, blocPlan, eleve, nomDe, presentation, reglesCommunes } from "./contexte";

/** Les aides du récit (bloc de scènes, plan, Préparation), hors du français (F16.5). */

const enLangue = (h: Histoire) => `in ${nomDe(langueDe(h))}`;

// ——— Bloc de scènes (F13.7) ———

function consignesVoulues(e: EntreeBloc): string {
  if (!e.reglages.consignes) return "Write no writing prompt: leave “consigne” empty and “liste” empty for each scene, and “consigne_origine” empty.";
  const x = exemplesDe(langueDe(e.histoire));
  return e.histoire.mode === "classe"
    ? `For each new scene, a writing prompt for a ${eleve(e.histoire)} who will write it alone:
- “consigne”: one or two sentences that speak directly to the pupil, with the vocabulary of a pupil of this age; they set the scene and say what has to be told;
- “liste”: two to four items that the pupil will tick when reading their text again, each one a short writing action ${x.formeDeLaListe}, with a capital and a full stop (“${x.liste[0]}”), 70 characters at most.
The prompt does not decide what happens next in the pupil's place and does not write the scene; neither it nor the list asks for choices, for a question put to the reader or for an ending.`
    : `For each new scene, a note of intent for the adult who writes their book, one or two lines without addressing anyone (“${x.note}”), in “consigne”; “liste” stays empty.`;
}

const CE_QUI_MANQUE = `If the request does not say all that is needed for a scene it announces (where a path leads, what happens there), imagine it yourself, consistently with the preparation and the chapter, and set “inventee” (scene) or “invente” (choice) to true for what you imagined.

Also prepare, in “questions”, what is needed to refine your proposal if the adult is not satisfied with it: at most ${BLOC.questions} short questions, each on a point where you had to choose or imagine (what happens in a scene, the atmosphere of a path, where a path that is announced without being described leads). For each one, in “reponses”, two or three ready-made answers, short (a few words), which are real alternatives, including the one you retained. A question only serves to clarify what is requested: it never proposes one more scene, path or continuation (never “Where does the path lead?” for a path whose continuation the request says nothing about). Force nothing: if there is nothing useful to ask, the list stays empty.`;

const AFFINER = `When the message contains a current proposal, the adult is refining: start from this proposal, as they edited it, and change only what their precision and their answers ask for. Keep word for word the titles, labels, prompts and lists they do not touch, and the keys N1, N2… of the scenes that remain. A scene you change changes as a whole: its title, its prompt and its list must all correspond to it, keeping nothing of what it was (a list that still speaks of the former scene is an error); so does the label of the choice that leads to it. A precision may ask for one more scene or path, or one less: follow it, within the limits of the block. What comes from their precision or answers is not imagined: “inventee” or “invente” goes back to false for what they thus decided. Do not ask again a question they have answered.`;

const ligneDeScene = (s: SceneDuChapitre): string => {
  const choix = s.choix.length ? `; its choices: ${s.choix.map((c) => `${c.libelle ? `“${c.libelle}”` : "next"} → ${c.vers}`).join(", ")}` : "";
  return `${s.ref} “${s.titre}”${s.consigne ? ` — writing prompt: ${s.consigne.replace(/\s*\n\s*/g, " ")}` : ""}${choix}`;
};

function enClair(p: Proposition, e: EntreeBloc): string {
  const refDe = new Map(e.scenes.map((s) => [s.id, s.ref]));
  const nom = (id: string) => refDe.get(id) ?? id;
  return [
    ...p.scenes.map((s) => `${s.cle} “${s.titre}”${s.consigne ? ` — writing prompt: ${s.consigne.replace(/\s*\n\s*/g, " ")}` : ""}${s.liste.length ? `; list: ${s.liste.join(" ")}` : ""}`),
    ...p.choix.map((c) => `${c.libelle ? `choice “${c.libelle}”` : "next (empty label)"}: ${nom(c.de)} → ${nom(c.vers)}`),
  ].join("\n");
}

export const blocDeScenes = {
  systeme: (e: EntreeBloc): string => {
    const l = langueDe(e.histoire);
    const x = exemplesDe(l);
    return assembler(
      reglesCommunes(e.histoire),
      `You build a piece of the plan of a gamebook chapter, following an adult's request: scenes linked by choices. The adult will look at your proposal, drawn on the diagram of the chapter, before adding it.

Understand the request as a colleague would say it (it may be written in another language than the book):
- “three paths: the trail, the stream, the cave” from a scene: three new scenes and three choices that start from this scene;
- “a scene in the forest with three choices”: one new scene, the forest, reached by a choice from the scene of origin, and its three destinations, that is four scenes and four choices;
- “two paths that meet”: two scenes that both lead to the same third one.

Do what is requested, no more:
- add no scene and no choice that the request does not announce; three described paths give their three scenes, without what follows each of them;
- a choice starts from the scene of origin or from a new scene, never from another existing scene;
- a choice leads to an existing scene of the chapter only if the request says so (“the cave joins The Old Bridge”, “goes back to the edge of the wood”); it points to it by its reference, without recreating it;
- you neither change nor delete anything that exists.

A request that is too broad is trimmed: at most ${BLOC.scenes} new scenes, on at most ${BLOC.niveaux} levels below the scene of origin. Beyond that, build only the first part, in the order of the request, and say in “reste”, in one sentence that starts with what you built, what you leave (“I built the arrival in the forest and its three paths. Left: the camp and the river.”). Otherwise “reste” is empty.

Identifiers:
- the new scenes have a key “N1”, “N2”… in the order the reader meets them;
- “de” and “vers” of a choice are the key of a new scene or the reference of a scene of the chapter (“S012”);
${e.origine ? `- the scene of origin is ${e.origine.ref}.` : "- the chapter is still empty: the first new scene, N1, is its beginning; no choice leads to it."}

Texts:
- “titre”: two to seven words, in the form of the titles of the chapter, without revealing what follows;
- “libelle”: what the reader does, ${x.formeDuLibelle}, in a few words (“${x.libelles[2]}”);
- a continuation: when a scene leads to a single other one, with nothing for the reader to decide, leave “libelle” empty rather than inventing an action (“Continue”, “Go on”); the sentence will read “${phraseDeSuite(l)}”. A scene that offers a real decision has choices, each with its label;
- you do not write the scenes: the text belongs to the pupils.`,
      consignesVoulues(e),
      e.reglages.consignes && e.origine && !e.origine.consigne
        ? "The scene of origin has no writing prompt: propose one in “consigne_origine”, in the same form. Otherwise leave it empty."
        : "Leave “consigne_origine” empty.",
      CE_QUI_MANQUE,
      AFFINER,
    );
  },
  message: (e: EntreeBloc): string => assembler(
    presentation(e.histoire),
    blocCarnet(e.carnet),
    blocChapitre(e.chapitre),
    bloc("scenes_of_the_chapter", e.scenes.map(ligneDeScene)),
    e.origine
      ? bloc("scene_of_origin", [
        `${e.origine.ref} “${e.origine.titre}”`,
        e.origine.consigne ? `Writing prompt: ${e.origine.consigne}` : "Writing prompt: none.",
        e.origine.paragraphes.length ? `Text:\n${e.origine.paragraphes.join("\n")}` : "Text: not written yet.",
      ].join("\n"))
      : "",
    e.actuelle ? bloc("current_proposal", enClair(e.actuelle, e)) : "",
    bloc("answers_of_the_adult", e.reponses.map((r) => `Question: ${r.question}\nAnswer: ${r.reponse}`)),
    e.precision ? bloc("precision_of_the_adult", e.precision) : "",
    bloc("request", e.demande),
    `${e.actuelle
      ? "Refine the current proposal following the adult's precision and answers"
      : e.origine ? `Build the block that starts from ${e.origine.ref}` : "Build the beginning of the chapter"}, with all its texts ${enLangue(e.histoire)}.`,
  ),
};

// ——— Plan (F13.5) ———

const reglesDuPlan = (h: Histoire): string => {
  const x = exemplesDe(langueDe(h));
  return `- The plan serves to organise the writing: a part gathers chapters; a chapter is a place or a moment of the adventure that a few pupils will write together.
- Short titles (two to six words), evocative, without revealing the end, without a label (“${x.titre}”, not “${x.titreEtiquete}”); capitals as ${nomDe(langueDe(h))} uses them in a title.
- A summary describes the place of the chapter and its atmosphere, in one or two short sentences (forty words at most): what one sees, the light, what makes it recognisable. It first serves to make the picture of the chapter.
- No plot in a summary: no event, no encounter, no clue, no choice to make; the pupils will invent them scene after scene. No character acts in it.
- Take the preparation and the existing plan into account: no duplicate, no contradiction, a logical continuation.
- Repeat no title already proposed. If a direction is given, follow it.`;
};

const contexteDuPlan = (e: EntreePlan): string[] => [presentation(e.histoire), blocCarnet(e.carnet), blocPlan(e.plan)];

export const parties = {
  systeme: (e: EntreePlan): string => assembler(
    reglesCommunes(e.histoire),
    "You propose ten new parts for the plan of the book, ranked from the most useful to the least useful for the rest of the plan. Each proposal includes the title of the part (“partie”), the title of its first chapter (“chapitre”) and the summary of this chapter (“resume”).",
    reglesDuPlan(e.histoire),
  ),
  message: (e: EntreePlan): string => assembler(...contexteDuPlan(e), bloc("already_proposed", e.dejaMontres), bloc("direction", e.orientation), `Propose ten parts, ${enLangue(e.histoire)}.`),
};

export const chapitres = {
  systeme: (e: EntreeChapitres): string => assembler(
    reglesCommunes(e.histoire),
    "You propose six new chapters for a part of the plan, each with its title and its summary, ranked from the most useful to the least useful for this part.",
    reglesDuPlan(e.histoire),
  ),
  message: (e: EntreeChapitres): string => assembler(
    ...contexteDuPlan(e), bloc("part", e.partie), bloc("already_proposed", e.dejaMontres), bloc("direction", e.orientation),
    `Propose six chapters for the part “${e.partie}”, ${enLangue(e.histoire)}.`,
  ),
};

export const resume = {
  systeme: (e: EntreeResume): string => assembler(
    reglesCommunes(e.histoire),
    `You propose the summary of a chapter: one or two short sentences (forty words at most) that describe the place of the chapter and its atmosphere — what one sees, the light, what makes it recognisable. It first serves to create the picture of the chapter.
- No plot: no event, no encounter, no clue, no choice to make; the pupils will invent them scene after scene. No character acts in it.
- Start from the current summary if there is one: keep the place it describes, remove what narrates.
- Rely on the title, the scenes already planned and the place of the chapter in the plan to know where we are.
- No title, no list.`,
  ),
  message: (e: EntreeResume): string => assembler(
    presentation(e.histoire), blocCarnet(e.carnet), blocPlan(e.plan),
    bloc("chapter", `${e.chapitre} (part “${e.partie}”)`), bloc("current_summary", e.resumeActuel),
    bloc("scenes_of_the_chapter", e.scenes.map((s) => `${s.titre}${s.consigne ? ` — ${s.consigne.replace(/\n/g, " ")}` : ""}`)),
    `Propose the summary of this chapter, ${enLangue(e.histoire)}.`,
  ),
};

// ——— Préparation (F13.4) ———

const ETATS: Record<EtatIdee, string> = { retenue: "kept", discuter: "to discuss", ecartee: "set aside" };

const contexteDeLEtape = (e: EntreeEtape): string => assembler(
  presentation(e.histoire),
  blocCarnet(e.carnet, e.etape),
  e.etape === "etapes" ? blocPlan(e.plan) : "",
  bloc("step", `${ETAPES[e.etape]} — “${e.question}”`),
  e.heros ? bloc("hero_of_this_page", `This page is about ${e.heros}, one of the heroes, and no one else: questions, ideas and the text that is kept are about them.`) : "",
  bloc("questions_already_asked", e.questions),
  bloc("ideas_noted", e.idees.map((i) => `${i.texte} (${ETATS[i.etat]})`)),
  bloc("what_we_keep", e.retenu),
  bloc("direction", e.orientation),
);

const qui = (h: Histoire) => (h.mode === "classe"
  ? "the class, during a workshop where the teacher projects the page and notes what the pupils say"
  : "the author, who prepares their story alone");

export const questions = {
  systeme: (e: EntreeEtape): string => assembler(
    reglesCommunes(e.histoire),
    `You propose six questions that help ${qui(e.histoire)} to make progress on a step of the preparation of the story.
- ${e.histoire.mode === "classe" ? "Questions that a teacher asks aloud to the class: short, open, in children's words." : "Questions put to the author, short and open, in the form of address a polite website uses with an adult."}
- Each one moves forward what is not decided yet; never ask what the kept text or a kept idea already says.
- Take the other steps into account to stay consistent with the story.
- Vary: a concrete detail, a consequence, an emotion, a “what if…”.
- Do not repeat the questions already asked. If a direction is given, follow it.`,
  ),
  message: (e: EntreeEtape): string => assembler(contexteDeLEtape(e), `Propose six questions, from the most useful to the least useful, ${enLangue(e.histoire)}.`),
};

export const idees = {
  systeme: (e: EntreeEtape): string => assembler(
    reglesCommunes(e.histoire),
    `You propose six ideas for a step of the preparation of the story, that ${qui(e.histoire)} will discuss before keeping some or setting some aside.
- One idea per line, in one short and concrete sentence (“${exemplesDe(langueDe(e.histoire)).idee}”), without a number.
- Varied ideas, compatible with what is already kept in this step and in the others; none contradicts a kept idea.
- Repeat neither the ideas already noted, kept, to discuss or set aside, nor what the kept text already says.
- Ideas that a child of this age can make their own and extend. If a direction is given, follow it.`,
  ),
  message: (e: EntreeEtape): string => assembler(contexteDeLEtape(e), `Propose six ideas, from the most promising to the least promising, ${enLangue(e.histoire)}.`),
};

export const retenons = {
  systeme: (e: EntreeEtape): string => assembler(
    reglesCommunes(e.histoire),
    `You write the “What we keep” text of a step of the preparation: what ${e.histoire.mode === "classe" ? "the class has decided" : "the author has decided"}, which will serve as a memory throughout the writing.
- Start from the text already kept, if there is one: keep all it says, in its own words as far as possible, and add the kept ideas.
- Use only the kept ideas; ignore the ideas to discuss and the ideas set aside. Invent nothing else.
- A few short and clear sentences, or one line per character or place when the step lends itself to it; no title and no bullet list.
- Stay consistent with the other steps.`,
  ),
  message: (e: EntreeEtape): string => assembler(contexteDeLEtape(e), `Write the “What we keep” text of this step, ${enLangue(e.histoire)}.`),
};
