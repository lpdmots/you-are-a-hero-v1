import type { PagesPubliques } from "../fr";

const questions: PagesPubliques["aide"]["questions"] = [
  {
    question: "How do I get started?",
    reponse: "Create an account, then your first project: it opens at Preparation. Add your class when pupils are ready to write.",
  },
  {
    question: "What is a gamebook?",
    reponse: "A story split into numbered sections. At the end of each one, the reader chooses what happens next (“If you open the door, turn to 12”), so every reading is a different adventure. You can also write a classic story with the tool.",
    guide: "",
  },
  {
    question: "Can we write a classic story as a class?",
    reponse: "Yes. When you create the project, you choose between a story with choices, the gamebook, and a classic one: a story read from beginning to end, with no choices and no section numbers. The preparation, the pupils’ writing, the review, the PDF and online reading are the same. This choice can’t be changed later.",
    exemple: true,
  },
  {
    question: "What age is it for?",
    reponse: "Pupils can write from age 6. For each book, you choose the readers’ age, which is shown in the library.",
    guide: "age",
  },
  {
    question: "How long does a project take?",
    reponse: "One to three months of writing: about six weeks, sometimes three months, for a first book of around 80 scenes; three months for a big book of 200 to 300 scenes, not counting the preparation.",
    guide: "temps",
  },
  {
    question: "What equipment do I need?",
    reponse: "A web browser, on the classroom computers or tablets: several pupils write at the same time, each on their own screen, or take turns on a single one. Lessons, sheets and posters to print are on the Resources page.",
    ressources: true,
  },
  {
    question: "Where do I find the pupils’ codes?",
    reponse: "In “My classes”, when you open the class: each pupil has a code, and you can print the class poster and the pupils’ labels from there.",
  },
  {
    question: "Do pupils need an email address?",
    reponse: "No. You open the class on a computer with its username and password; each pupil chooses their first name and types their code.",
  },
  {
    question: "Can I write alone, without a class?",
    reponse: "Yes. When you create the project, answer “Me” to “Who is writing?”: you write all the scenes yourself, without pupils, for a gamebook or a classic story. The steps are the same, right up to the PDF and online reading.",
    seul: true,
  },
  {
    question: "Can we write a book in another language?",
    reponse: "Yes. You choose the book’s language when you create the project: French, English, German, Spanish, Italian, Portuguese, Dutch or Polish. It is separate from the language of the screens: pupils who use the tool in English can write a book in French.",
    langues: true,
  },
  {
    question: "Is it free?",
    reponse: "Yes: the preparation, the pupils’ writing, the PDF and online reading, with no limit on scenes or images, and no bank card needed. Only the optional AI tools are paid for, in stars: each request has a cost, and a new account comes with some to try them.",
    gratuit: true,
  },
  {
    question: "What are stars?",
    reponse: "The optional AI tools use up stars, depending on what they cost. A new account comes with some to try them, and you can buy more; your balance is in “My account”. Everything else works without them.",
  },
  {
    question: "What is the book pass for?",
    reponse: "Paid once for one book, it lifts the limits of the free book (scenes and images) for that book, for ever, and comes with stars.",
    pass: true,
  },
  {
    question: "Can I share the book with families?",
    reponse: "Yes. Your pupils read it at home with their class code, even after the end of the year, and you can send families a link. You can also offer it to the site’s library, where anyone can read it, once the pupils’ parents or guardians have given their written permission.",
  },
  {
    question: "How do I delete everything?",
    reponse: "In “My account”, “Delete my account” erases your projects, your classes, your images and your shared books straight away.",
  },
  {
    question: "How is it different from Twine or Book Creator?",
    reponse: "Twine is for writing interactive fiction to play on screen, Book Creator for making illustrated digital books. Once Upon a Classroom is made for writing a story with choices together: each pupil writes their scenes, you review and approve, and the tool checks the paths and makes a book to print.",
  },
];

export const aide: PagesPubliques["aide"] = {
  titreDOnglet: "Help, video tutorials and frequently asked questions",
  description: "A video tutorial for every step of the project, from giving pupils access to the printed book, and answers about age, time, equipment and cost.",
  sansTutos: {
    titreDOnglet: "Help and frequently asked questions",
    description: "Answers to the most frequent questions about the tool: the pupils’ age, how long a project takes, equipment, what it costs.",
    chapeau: "Answers to the questions that come up most, and a creator who replies.",
  },
  titre: "Help",
  chapeau: "A video tutorial for every step of the project, answers to the questions that come up most, and a creator who replies.",
  tutos: "Video tutorials",
  temps: { commencer: "Getting started", preparer: "Preparing the story", ecrire: "Writing and reviewing", livre: "Making the book" },
  descriptions: {
    "acces-eleves": "Create your class, add the pupils and print the class poster and their labels, with their code.",
    "creer-un-projet": "Create your first project in three questions, then find your way around the sidebar.",
    preparer: "Prepare the story with the class, one step at a time on the board: the questions, the ideas, what the class keeps.",
    parties: "Add a chapter, arrange the cards by dragging them and assign the chapters to pupils.",
    chemins: "In a gamebook, add the scenes of a chapter and link them through their choices, in the “Paths” view.",
    ecrire: "Give a prompt and its checklist, then watch a pupil take their scene, write it and hand it in.",
    relire: "Review a scene that has been handed in, correct it on the spot, ask for improvements or approve the pupil’s work.",
    "relire-livre": "Proofread the book as it will be printed and fix a typo in the scene opened beside the preview.",
    "verifier-chemins": "In a gamebook, check the opening scene and the endings, link a forgotten choice and do a test read.",
    "mettre-en-page": "Choose the font and its size, the opening and closing pages, and leaf through the preview of the book.",
    "imprimer-partager": "Create the final PDF, share the book with pupils and families, and offer it to the library.",
    "aides-ia":
      "One gamebook scene from its prompt to its picture: dictation, the prompt put into words, suggested next steps, correction and illustration, with real answers from the AI, for ten stars.",
  },
  tuto: (numero: number, titre: string) => `Tutorial ${numero} · ${titre}`,
  phraseDeLaVideoIa: (etoiles: number) => `A whole scene, from its prompt to its picture, with real answers from the AI. All for ten stars: you get ${etoiles} free when you sign up.`,
  questionsFrequentes: "Frequently asked questions",
  questions,
  liens: { guide: "Read the guide", exemple: "Read an example", seul: "See how to write a gamebook alone", ressources: "See the documents to print", langues: "Writing in another language" },
  plusLoin: "Going further",
  leGuide: "The guide",
  leGuidePour: "Writing a gamebook in class, from reading your first ones to printing your own.",
  ressources: "Resources",
  ressourcesPour: "Lessons, sheets and posters to print.",
  documents: "Documents for the school",
  lettre: "Letter to families and consent slip",
  lettrePour: "To be signed before you print the book or offer it to the library.",
  ecrire: "Write to the creator",
  support: "Once Upon a Classroom is made by a teacher with a class of his own: a reply may take a few days.",
};
