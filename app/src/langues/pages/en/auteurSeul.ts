import type { PagesPubliques } from "../fr";

export const auteurSeul: PagesPubliques["auteurSeul"] = {
  titre: "Write your own gamebook: create an interactive story",
  grandTitre: "Write your own gamebook",
  description: "Write your own gamebook, an interactive story to print: the tool keeps track of the paths, numbers the sections and makes the PDF.",
  chapeau: "You write the story; the app keeps track of the paths, numbers the sections and makes the book to print.",
  lien: "Write a gamebook on your own",
  creerUnCompte: "Create an account",
  gravure: "Ink engraving: the promenade deck of an ocean liner at night, in the fog, an overcoat left on a deckchair",
  temps: [
    {
      titre: "Draw the paths",
      phrase: "In “Paths”, each scene is a card and each choice a tab below it: you see where every path leads, and what still goes nowhere.",
      alt: "The “Paths” view of a mystery at sea: the opening scene on the promenade deck and its three choices in tabs, which lead to the captain, the pockets of the overcoat and cabin A-24.",
    },
    {
      titre: "Write the scenes",
      phrase: "You write each scene and place its choices in the text. Objects, an adventure sheet and dice rolls can be added if your book needs them.",
      alt: "A scene being written: the missing passenger, found under the soot dressed as a stoker, then two choices, “Take him to the captain” and “Keep his secret”, each with its number.",
    },
    {
      titre: "Make the book",
      phrase: "The app checks that every path leads somewhere, numbers the sections and makes the PDF in A5. A link also lets people read it online.",
      alt: "A double page of the finished book: sections 1 to 4, their numbered choices, and the ink illustration of a ransacked cabin on a liner.",
    },
  ],
  ia: {
    titre: "With help from AI, if you want it",
    aides: [
      { nom: "Suggesting what comes next", phrase: "In “Paths”, say what is missing: the AI sketches several scenes and their choices in dashed lines, and you keep what you like." },
      { nom: "Ideas for choices", phrase: "For a scene where you don’t know what to offer the reader." },
      { nom: "A first draft", phrase: "A scene drafted from your idea of what happens in it, for you to rework in your own voice." },
      { nom: "Proofreading", phrase: "Spelling and phrasing; you accept or reject each correction." },
      { nom: "Illustrating", phrase: "The scenes, the characters’ portraits and the cover." },
    ],
    etoiles: (offertes: number, achat: string) => `Each request costs a few stars: ${offertes} are free when you sign up${achat}. Everything else works without them.`,
    achat: (prix: string, etoiles: number) => `, then ${prix} for ${etoiles}`,
  },
  commencer: {
    titre: "Getting started",
    texte: "When you create the project, say that you are writing alone, then choose the kind of story: a book with choices or a classic story.",
    gratuitJusqua: (scenes: number, images: number) => `Free up to ${scenes} scenes and ${images} images, no bank card needed.`,
    gratuit: "Free, with no limit on scenes or images, no bank card needed.",
    classe: { avant: "Are you writing with a class? ", lien: "The home page", apres: " shows what a class project looks like." },
  },
  fin: { titre: "Over to you", guide: "Read the guide", bibliotheque: "Browse the library" },
};
