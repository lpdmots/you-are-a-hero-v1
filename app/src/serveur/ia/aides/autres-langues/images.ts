import type { Cadrage } from "@/domaine/illustration";
import { assembler, bloc } from "../../aide";
import { exemplesDe, herosSansNomDe } from "../../langues";
import { langueDe } from "../contexte";
import type { EntreeDescription, EntreeFiche, EntreePersonnages } from "../images";
import { langueDesImages } from "../images";
import { blocCarnet, blocChapitre, blocPlan, nomDe, presentation, reglesCommunes } from "./contexte";

/**
 * Les aides des images, hors du français (F16.5). Les cartes des personnages sont dans la langue du
 * livre ; la fiche visuelle et la description d'une image, qui font le prompt montré et copiable,
 * dans celle de l'adulte.
 */

export const personnages = {
  systeme: (e: EntreePersonnages): string => {
    const l = langueDe(e.histoire);
    const x = exemplesDe(l);
    return assembler(
      reglesCommunes(e.histoire),
      `You spot the important characters of a story from what its preparation keeps, to make cards of them.
For each one: “nom” (the name used most), “autres_noms” (the other ways of referring to them in the story: “${x.autresNoms[0]}”, “${x.autresNoms[1]}”), “description” in a few words taken from the preparation, “heros” true for the character the reader follows or plays.
- Several heroes only if the preparation keeps several (at the reader's choice, as a group…); their description says what each one can do, if the preparation says so.
- Only the characters that the preparation or the plan name or describe; invent none and add nothing to their description.
- A single card per character: the hero has theirs under their name; do not create a separate card for “the hero” or for the reader. Only if the hero has no name at all, their card is called “${herosSansNomDe(l)}”.
- Do not repeat the characters who already have their card, under their name or one of their other names.`,
    );
  },
  message: (e: EntreePersonnages): string => assembler(
    presentation(e.histoire),
    bloc("characters_kept", e.carnet.personnages),
    bloc("world", e.carnet.univers), bloc("what_is_at_stake", e.carnet.enjeu),
    bloc("ideas_kept", e.idees),
    e.plan ? blocPlan(e.plan) : "",
    bloc("existing_cards", e.connus.map((p) => `${[p.nom, ...p.autresNoms].join(", ")}${p.heros ? " (hero)" : ""}${p.description.trim() ? `: ${p.description.trim()}` : ""}`)),
    `Spot the characters, with their cards in ${nomDe(langueDe(e.histoire))}.`,
  ),
};

export const ficheVisuelle = {
  systeme: (e: EntreeFiche): string => assembler(
    reglesCommunes(e.histoire, langueDesImages(e)),
    e.sorte === "personnage"
      ? `You write the visual sheet of a character: a description of their appearance, repeated word for word in each picture so that they stay the same from one picture to the next.
In this order, when it applies: apparent age, build, face, hair or fur or feathers, clothes and their colours, favourite object. Leave out without saying so what does not apply (an owl has no clothes).
A favourite object or an accessory only if the description or the world gives one: do not invent any.`
      : "You write the visual sheet of an object: a description of its appearance (shape, size, material, colours, distinctive details), repeated word for word in each picture so that it stays the same.",
    `- Start from the adult's description: keep all it says, specify what it leaves open, simply and consistently with the world. Without a description, imagine a simple appearance, from its name, the world and what the preparation keeps of it.
- Concrete and visible features; no emotion, no story, no drawing style.
- At most seventy words, in simple sentences.`,
  ),
  message: (e: EntreeFiche): string => assembler(
    presentation(e.histoire),
    bloc("world", e.univers),
    e.sorte === "personnage" ? bloc("characters_kept", e.retenu) : "",
    bloc(e.sorte === "personnage" ? "character" : "object", `${e.nom}: ${e.description}`),
    bloc("current_sheet", e.ficheActuelle),
    `${e.ficheActuelle?.trim() ? "Take up the current sheet: keep what it says, specify and complete it" : "Write the visual sheet"}, in ${nomDe(langueDesImages(e))}.`,
  ),
};

const CADRAGES: Record<Cadrage, string> = {
  "pleine-page": "full-page illustration, portrait format", "3:2": "horizontal illustration, 3:2 format", "16:9": "horizontal banner, 16:9 format", carre: "square illustration",
};

export const descriptionImage = {
  systeme: (e: EntreeDescription): string => {
    const nom = nomDe(langueDesImages(e));
    return assembler(
      reglesCommunes(e.histoire, langueDesImages(e)),
      e.pour === "couverture"
        ? `You describe the cover illustration of a book, in ${nom}, as one would ask an illustrator for it: what one sees, where, the light, the atmosphere, the composition.
- A picture that makes readers want to open the book, drawn from its world and what is at stake, revealing nothing of the end.
- Without a given idea, choose yourself the most telling place or moment of the story, from what you are told.
${e.textes?.length ? "- The cover will carry these texts, which the application will add word for word: say only where to place them (at the top, on the sky…), in a calm area of the picture, without copying them or inventing others." : "- Leave the top of the picture calm enough for the title."}`
        : `You describe the picture to create for a scene of the book, in ${nom}, as one would ask an illustrator for it: what one sees, where, the light, the atmosphere, the composition.
- A picture shows only one moment: choose the most telling moment of the scene, or the one the given idea describes. Without a text or an idea, start from the title and the writing prompt of the scene, and from the chapter.
- The characters and objects retained appear; name them, objects in ${nom}, without describing their appearance again, which the application will add.`,
      `- ${e.herosAbsent ? "The hero is NOT shown: neither their face nor their body. At most their hands, neutral (no jewellery, no distinctive sleeve, no marked skin colour), when they act on an object." : "The hero is shown, like a character that is retained."}
- ${e.pour === "couverture" && e.textes?.length ? "No other text, letter or number in the picture." : "No text, letter or number in the picture."} No drawing style: the application will add it.
- At most eighty words.`,
    );
  },
  message: (e: EntreeDescription): string => assembler(
    presentation(e.histoire),
    blocChapitre(e.chapitre),
    bloc("world", e.univers), bloc("what_is_at_stake", e.enjeu),
    e.carnet ? blocCarnet(e.carnet) : "",
    e.plan ? blocPlan(e.plan) : "",
    e.scene?.titre ? bloc("scene_title", e.scene.titre) : "",
    e.scene?.consigne ? bloc("writing_prompt", e.scene.consigne) : "",
    e.paragraphes.length ? bloc("text_of_the_scene", e.paragraphes.join("\n")) : "",
    bloc("idea", e.idee),
    bloc("retained", e.badges.map((b) => b.nom)),
    e.textes?.length ? bloc("texts_of_the_cover", e.textes) : "",
    bloc("framing", e.cadrage === "couverture" ? "cover, front face in portrait format" : CADRAGES[e.cadrage]),
    `${e.pour === "couverture" ? "Describe the cover illustration" : "Describe the picture"}, in ${nomDe(langueDesImages(e))}.`,
  ),
};
