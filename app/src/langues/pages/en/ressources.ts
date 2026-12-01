import type { PagesPubliques } from "../fr";

export const ressources: PagesPubliques["ressources"] = {
  titre: "Gamebook lessons and worksheets for a class writing project",
  grandTitre: "Resources for a class writing project",
  description: "Free printable lessons, worksheets, posters and a letter to families: the class discovers gamebooks, then writes its own interactive story.",
  chapeau:
    "Lessons, worksheets and posters for a creative writing project: the class discovers gamebooks, stories where the reader chooses, then writes its own. They are free to print, and work just as well for classes that don’t use Once Upon a Classroom.",
  usage: {
    avant: "Free to photocopy and share for your class, not to be sold, crediting Once Upon a Classroom (licence ",
    licence: "https://creativecommons.org/licenses/by-nc/4.0/deed.en",
    apres: "). Updated ",
    fin: ".",
  },
  altDragon: "Bouquin, the site’s dragon, unrolls a parchment where a path leads to a book",
  sommaire: "Contents",
  surCettePage: "On this page",
  tempsEnCours: (n: number) => `· stage ${n}`,
  apercu: (version: string) => `Preview: ${version}`,
  premierePage: (titre: string) => `First page: ${titre}`,
  telecharger: (titre: string) => `Download “${titre}”`,
  nouvelOnglet: " (PDF, new tab)",
  nouvelOngletLien: " (new tab)",
  papiers: { a4: "A4", letter: "US Letter" },
  avecLOutil: "With Once Upon a Classroom",
  lireLeLivre: "Read the book online",
  versions: {
    ouvrir: "Open the PDF",
    lettre: "Letter and consent slip",
    coupon: "Slip only",
    fiche: "Pupil’s sheet",
    corrige: "Answers",
    exemples: "Sample answers",
    aCompleter: "Fill-in-the-gaps version",
    complete: "Complete version",
    vierge: "Blank sheet",
    exempleRempli: "Filled-in example",
    obstacle: "“An obstacle” sheet",
    angleterre: "England (National Curriculum)",
    etatsUnis: "United States (Common Core)",
  },
  temps: {
    "mener-le-projet": { titre: "Running the project", phrase: "Two documents for the teacher, from the first day to the printed book." },
    "decouvrir-le-genre": {
      titre: "Discover the genre",
      phrase:
        "The letter to families goes out right at the start. Then you read gamebooks, find out how they work with the research sheet for the book you have read, and a lesson puts the findings in order.",
    },
    "preparer-l-histoire": { titre: "Prepare the story", phrase: "The class invents the world and the hero together; each pupil then plans their chapter." },
    "ecrire-et-relire": { titre: "Write and review", phrase: "Pupils write their scenes, reread and improve them, then test the paths, at their own pace." },
    "fabriquer-et-faire-vivre": {
      titre: "Make the book and bring it to its readers",
      phrase: "You lay out the book, print it, read it online and bring it to readers, in your class or another.",
    },
  },
  renvoi: { avant: "The guide explains how to ", lien: "illustrate, print and share the book", apres: "." },
  documents: {
    "deroule-du-projet": { titre: "Project outline", phrase: "The four stages and fourteen steps of the project, with what helps at each one.", format: "One sheet, double-sided" },
    programmes: {
      titre: "The gamebook and the curriculum",
      phrase: "What the project covers, set beside the official texts, quoted word for word: the National Curriculum in England, the Common Core in the United States.",
      format: "One double-sided sheet per country: A4 for England, US Letter for the United States",
    },
    "lettre-aux-familles": {
      titre: "Letter to families",
      phrase: "At the start of the project, the letter that presents it to families, with the consent slip at the bottom.",
      format: "One page; slip only, three per sheet",
    },
    "recherche-bouquin": {
      titre: "Research on “Bouquin Investigates”",
      phrase: "If the class reads this example book, online on the site, pupils play it, then find out how it is built: choices, clues, chance, endings.",
      format: "4 pages",
    },
    "recherche-passeurs": { titre: "Research on “The Mist Ferry”", phrase: "The same research on this other example book, a longer one, told in the past tense.", format: "4 pages" },
    "recherche-livre-jeu": {
      titre: "Research on any gamebook",
      phrase: "The same research on any other gamebook, from the class, the school or the site’s library.",
      format: "4 pages",
    },
    "lecon-1-livre-jeu": { titre: "Lesson 1 · What is a gamebook?", phrase: "Numbered scenes, paths and endings, the rules of the game, who tells the story and in which tense.", format: "3 pages" },
    "lecon-2-choix": { titre: "Lesson 2 · Choices", phrase: "Inventing choices that make the reader think, without giving away what happens next.", format: "3 pages" },
    "mon-chapitre": { titre: "My chapter", phrase: "Pupils plan what happens to the hero in their chapter, the obstacles, and what there is to gain or lose.", format: "Double-sided sheets" },
    "lecon-3-scene": {
      titre: "Lesson 3 · Writing a scene",
      phrase: "The four steps of a scene with choices, developing a text, staying true to the book, slipping in a clue, rereading.",
      format: "3 pages",
    },
    affiches: {
      titre: "Four posters for the classroom",
      phrase: "A gamebook scene, the paths, inventing choices, writing a scene: the lessons in large print, easy to read from a distance.",
      format: "4 posters, to enlarge if you can",
    },
    "sur-le-site": {
      titre: "I write on the site",
      phrase: "For pupils: opening the class, finding your scene, writing it, handing it in, improving it and testing your chapter.",
      format: "One sheet, double-sided, with the site’s screens",
    },
    "bon-de-precommande": {
      titre: "Pre-order form",
      phrase: "Once the book is ready and its price is known: families order it if they wish, with no obligation to buy.",
      format: "Two per sheet, landscape",
    },
  },
  sansLivres: {
    tempsDecouvrir:
      "The letter to families goes out right at the start. Then you read gamebooks, find out how they work with the research sheet, and a lesson puts the findings in order.",
    rechercheGenerale: "Pupils play a gamebook, from the class or the school library, then find out how it is built: choices, clues, rules, endings.",
  },
  programmes: {
    titre: "The curriculum, in brief",
    texte:
      "In England, pupils plan, draft, edit and proofread their narratives, then read them aloud; talk in which they build on one another’s ideas runs through every year. In the United States, the Common Core asks for narratives with clear event sequences, strengthened by planning, revising and editing, then published with others. The details, quoted word for word, are in the two sheets above.",
    textes:
      "England: National curriculum in England, English programmes of study, key stages 1 and 2 (updated 16 July 2014, in force in 2026–27). United States: Common Core State Standards for English Language Arts, K–5 (2010); states set their own standards, and some have revised and renamed theirs.",
  },
  fin: {
    titre: "And to write the book?",
    texte:
      "With Once Upon a Classroom, each pupil writes their scenes on the computer, the teacher reviews and links them, and the book is laid out for printing and for reading online.",
    compte: "Create an account",
    guide: "Read the guide",
    altDragon: "Bouquin asleep on a book",
  },
};
