import type { Offre } from "@/domaine/offre";
import type { PagesPubliques } from "../fr";

export const presentation: PagesPubliques["presentation"] = {
  description:
    "A free web app for writing a book with a primary class: a gamebook (an interactive story with choices) or a classic story, read from beginning to end. Each pupil writes their scenes, the app guides the teacher at every step, and the book can be printed as a PDF and read online.",
  definition:
    "A gamebook is a story split into numbered sections: at the end of each one, the reader chooses what happens next and turns to the section indicated, so that every reading is a different adventure. It is also called an interactive story or interactive fiction.",
  histoireClassique:
    "The tool can also be used to write a classic story, read from beginning to end, with no choices and no section numbers: a tale, an adventure, a novel. The teacher chooses the kind of story when creating the project; the preparation, the pupils’ writing, the review, the PDF and online reading are the same.",
  systeme: "Web browser",
  metierDuFondateur: "Primary teacher from France",
  offres: {
    gratuit: "Free",
    pass: "Book pass",
    passDescription: (etoiles: number) => `Per book, paid once: no limit on scenes or images, and ${etoiles} stars.`,
    etoiles: (n: number) => `${n} stars`,
    etoilesDescription: "A top-up of stars for the AI tools.",
  },
  video: { nom: "Once Upon a Classroom on video", description: "A tour of the tool, from preparing the story in class to the printed book." },
  llms: {
    genre: "Gamebook",
    classique: "Classic story",
    pourQui: "Who it is for",
    publics: [
      "Primary teachers and their class: young authors from age 6, with support or with an adult scribing; the readers’ age is set for each book.",
      "An adult can also write their own book alone, with choices or classic, without a class.",
    ],
    projet: "How a project works",
    etapes: [
      "The class prepares together, step by step on the board: the world, the heroes, the stakes, then the chapters and the scenes.",
      "Each pupil writes their scenes, in their exercise book from a writing sheet with their name on it or straight on screen; the teacher keeps track of the texts to write, review or improve, asks for improvements and approves.",
      "The book takes shape: the app makes the PDF to print and, for a gamebook, checks the paths and numbers the sections; the teacher proofreads and adjusts; pupils read it online with their code, and it can join the site’s public library.",
    ],
    deuxRecits:
      "Two kinds of story, chosen for each project: a gamebook or a classic story. Nothing to install; a few computers are enough; the teacher opens the class, and each pupil signs in with their first name and code, without an email address. Pupils have no access to any AI.",
    cout: "What it costs",
    gratuitJusqua: (o: Offre) => `Free for a book of up to ${o.scenesGratuites} scenes and ${o.imagesGratuites} images, no bank card needed.`,
    pass: (o: Offre, prix: (centimes: number) => string) => `Book pass: ${prix(o.prixDuPass)} per book, paid once; it lifts these limits for that book and gives ${o.etoilesDuPass} stars.`,
    gratuit: "Free, with no limit on scenes or images, no bank card needed: the preparation, the pupils’ writing, the PDF and online reading. Free to fellow teachers as long as the hosting costs stay manageable.",
    etoilesVendues: (o: Offre, prix: (centimes: number) => string) =>
      `The AI tools, optional and for the teacher only, have a cost with each request and are paid for in stars: ${o.etoilesOffertes} free when you sign up, ${prix(o.prixDeLaRecharge)} for ${o.etoilesDeLaRecharge} more. No subscription.`,
    etoiles: (o: Offre) => `The AI tools, optional and for the teacher only, are paid for in stars, ${o.etoilesOffertes} of which are free when you sign up.`,
    quiLeFait: "Who makes it",
    auteur: (editeur: string, contact: string) =>
      `Designed by Nicolas Coussot, a primary teacher from France: first a classic story with his class, then six years of gamebooks, with tools he kept improving until they became this one. Published by ${editeur}. Contact: ${contact}.`,
    pages: "Pages",
    accueil: ["Home", "the tool, the two kinds of story, a project in three stages, two printed books, prices."],
    bibliotheque: ["The library", "gamebooks and classic stories written by classes with the tool, free to read online, no account needed; in French for now."],
    aide: ["Help", "a video tutorial of about a minute for every step of the project, a video of two and a half minutes about the AI tools, frequently asked questions (the pupils’ age, how long a project takes, equipment, prices) and templates to download."],
    ressources: "lessons, research sheets, posters and a letter to families to print, free, arranged by stage of the project, with links to the curriculum.",
    guide: "a primary teacher’s method, in fifteen questions, from reading gamebooks to printing one; with his real figures (six years of books, two books of 213 and 323 scenes).",
    auteurSeul: "for an adult writing a gamebook alone, without a class; the paths, writing the scenes, the PDF to print.",
    professeurs: "for language teachers: the book’s language, the language of the screens, what each level writes.",
    confidentialite: ["Privacy", "the data kept, the AI, website statistics."],
    conditions: "Terms of use",
    mentions: "Legal notice",
    autresLangues: "In other languages",
    documents: "Documents to print",
    documentsTexte: { avant: "Free, as PDFs, under a Creative Commons BY-NC 4.0 licence; presented on the page ", lien: "Resources", apres: "." },
  },
};
