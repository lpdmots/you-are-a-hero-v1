import type { PagesPubliques } from "../fr";

export const professeurs: PagesPubliques["professeurs"] = {
  titre: "Write a gamebook in French, Spanish or German with your class",
  grandTitre: "Write a gamebook in French with your class",
  description: "Your pupils write a gamebook in French, Spanish, German or Italian. Screens in English, the book in the language you teach. Free to start.",
  chapeau: "Or in Spanish, German or Italian: the book is written in the language you teach, the screens stay in English.",
  lien: "Write in a foreign language",
  creerUnCompte: "Create an account",
  specimens: "The same section, in four languages",
  pourquoi: {
    titre: "A good fit for language learning",
    points: [
      { nom: "Short texts", phrase: "A section is a few sentences long: even a beginner can write a whole one, and it has its place in the book." },
      { nom: "Structures that keep coming back", phrase: "“If” clauses, the present tense and the imperative return with every choice, until they feel natural." },
      { nom: "A real reason to reread", phrase: "To try every path, pupils read one another’s sections several times over, without being asked." },
      { nom: "Everyone at their own level", phrase: "A three-line encounter or a whole chapter: scenes don’t have to be the same length." },
    ],
  },
  outil: {
    titre: "What the app does",
    points: [
      { nom: "The book’s language", phrase: "You choose it when you create the project. The “turn to” lines, the adventure sheet and the ending are written in that language, and the PDF follows its punctuation and spacing rules." },
      { nom: "The class screens", phrase: "They stay in your pupils’ own language: a beginner always knows where to click." },
      { nom: "Reviewing", phrase: "You read each scene, leave a comment, ask for improvements or approve. You can see how far everyone has got." },
      { nom: "AI, if you want it", phrase: "For you alone: it words a prompt or corrects a scene in the book’s language. Your pupils have no access to it." },
    ],
    langues: "Eight languages for the book: French, English, German, Spanish, Italian, Portuguese, Dutch and Polish.",
  },
  niveaux: {
    titre: "By level",
    lignes: [
      { niveau: "A1", titre: "A short book, written together", phrase: "A situation in one or two sentences, two choices, vocabulary agreed beforehand: places, objects, animals." },
      { niveau: "A2", titre: "Everyone writes their own scenes", phrase: "Describing a place, writing a short dialogue, offering two or three choices in the present tense." },
      { niveau: "B1", titre: "One chapter per group", phrase: "Telling the story in the past, planting clues, imagining what follows from each choice." },
    ],
  },
  deroule: {
    titre: "A project, step by step",
    etapes: [
      { titre: "Play", phrase: "A short gamebook read aloud in the target language: the class votes on every choice." },
      { titre: "Prepare", phrase: "The world, the hero, the stakes, and the vocabulary of the story, on display throughout the project." },
      { titre: "Write", phrase: "Everyone writes their own scenes, on paper then on screen; you review, they improve." },
      { titre: "Share", phrase: "The book is printed, and a link opens it to another class or to your partner school, with no account." },
    ],
  },
  commencer: {
    titre: "Getting started",
    texte: "When you create the project, choose the book’s language. Everything else works as it does for a book in English.",
    guide: { avant: "The method, question by question, is in ", lien: "the guide", apres: "." },
  },
  fin: { titre: "Over to your pupils", aide: "See the help page", bibliotheque: "Browse the library" },
};
