import type { PagesPubliques } from "../fr";

const texte: PagesPubliques["guide"]["texte"] = {
  titre: "How to write a gamebook with your class",
  definition:
    "A gamebook is a story split into numbered scenes, in which the reader chooses what happens next: at the end of a scene, they turn to the number they have chosen. It is also called an interactive story or interactive fiction. Writing one with your class means inventing the adventure together, then sharing out the scenes to write, which the teacher links into a single book.",
  auteur: "By Nicolas Coussot, primary teacher from France, six years of gamebooks with his class.",
  avantDeCommencer:
    "This guide brings together what I have learnt from six years of gamebooks with my pupils, what worked and what didn’t. These are not rules: every class is different, and you will surely find other ways of doing things. Take what is useful to you. The lessons, sheets and posters to print are on the [Resources](/ressources) page. Most of it also holds for a classic story (→ histoire-classique).",
  enBref: [
    { chiffre: "1 to 3 months", texte: "of writing with the class: one or two half-terms (six to seven weeks each) for a first book, three months for a big one.", partie: 11 },
    { chiffre: "20 hrs", texte: "of work for you on a big book: preparing the plan and the prompts, reviewing, adding the illustrations; it isn’t all marking.", partie: 11 },
    { chiffre: "4 stages", texte: "to run the project: discover the genre, prepare the story, write and review, make the book.", partie: 11 },
    { chiffre: "80 scenes", texte: "for a first book, or about twenty obstacles: roughly one per pupil in an ordinary class.", partie: 6 },
    { chiffre: "€10", texte: "or so for a colour copy of a medium-length book with about thirty images, in 2026. Decide on the format early: the price climbs quickly.", partie: 12 },
  ],
  lectures: [
    "**A primary project in Scotland.** [Engaging writers using branching narrative](https://scottishbooktrust.com/articles/engage-reluctant-writers-using-branching-narrative) (Scottish Book Trust): a P6/7 class at Carstairs Primary (ages 9–12) writes in pairs, and the pairs’ pages come together in one story.",
    "**A project with older pupils.** [New Tools for Interactive Fiction and Engaged Writing](https://www.edutopia.org/blog/new-tools-interactive-fiction-engaged-writing-matthew-farber/) (Edutopia): Matthew Farber’s social studies class in the United States (ages 12–13) writes branching stories with Twine.",
    "**Other structures.** [Standard Patterns in Choice-Based Games](https://heterogenoustasks.wordpress.com/2015/01/26/standard-patterns-in-choice-based-games/) (Sam Kabo Ashwell): the main shapes a story with choices can take, beyond the three in “How many chapters, scenes and choices do you need?”.",
  ],
  fin: {
    titre: "The next page is yours",
    texte: "Leaf through a book written by another class first: that is often what makes a class decide to write its own.",
  },
  plusLoin: [
    { libelle: "Documents to print", adresse: "/ressources" },
    { libelle: "The library", adresse: "/bibliotheque" },
    { libelle: "Try Once Upon a Classroom", adresse: "/" },
  ],
  parties: [
    {
      numero: 1,
      titre: "Why write a gamebook with your class?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: null,
          texte: "A gamebook makes the whole class want to write, including pupils who find it hard: each one writes a few scenes of a shared adventure that other people are going to play, and at the end the class has a real book.",
        },
        {
          sorte: "paragraphe",
          tete: "It’s a book! A real one.",
          texte: "Many children think books are written by authors, not by them. But a class has strength in numbers. Everyone brings ideas and writes a few scenes. Put end to end, all these short texts become a complete story, far more ambitious than anything one pupil could have made alone. Pupils who struggle write willingly, and are as proud of it as the others. And at the end of the project, everyone holds a real book, with their name inside.",
        },
        {
          sorte: "classe",
          texte: "At first, our stories could only be played on screen. But the web address always got forgotten, and the story with it. I wanted to print them so that every pupil would go home with a book to keep, to show and to share.",
        },
        {
          sorte: "paragraphe",
          tete: "It’s a game!",
          texte: "Inventing secret paths, setting traps for readers, thinking up hard choices and surprising endings… Pupils create an adventure that others will play. And if a path leads nowhere, the reader is stuck, so pupils go back to their text without grumbling. Wanting to discover their classmates’ chapters is a good reason to carry on, lesson after lesson.",
        },
        {
          sorte: "classe",
          texte: "I know a project is working when:",
          elements: [
            "a writing lesson runs on for two hours and nobody asks to stop;",
            "every hand goes up when I offer to carry on in APC (small-group sessions that French schools run outside lesson time);",
            "the fastest finishers offer to help those who are struggling with their chapter, rather than thinking their own work is done;",
            "the following year, pupils proudly show their book to their new teachers.",
          ],
        },
        {
          sorte: "paragraphe",
          tete: "What about the curriculum?",
          texte: "In England, the [programmes of study for English](https://www.gov.uk/government/publications/national-curriculum-in-england-english-programmes-of-study/national-curriculum-in-england-english-programmes-of-study) ask key stage 2 pupils to plan, draft, edit and proofread their writing, and to judge how effective their own and others’ texts are. In narratives, they create settings, characters and plot (Years 3 and 4), then use dialogue to move the action on (Years 5 and 6). In every year, spoken language includes building on what others say. A gamebook brings all this together, and gives practice in:",
        },
        {
          sorte: "liste",
          elements: [
            "building a narrative and thinking ahead to the consequences of each choice;",
            "keeping characters, places and events consistent;",
            "vocabulary, sentence structure and spelling, through rewriting;",
            "working together, by comparing ideas to build a shared story.",
          ],
        },
      ],
    },
    {
      numero: 2,
      titre: "What age is it for?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: null,
          texte: "From age 6, with an adult scribing or scenes written in small groups; from age 8, each pupil writes their own scenes. It is less a question of age than of independence in writing. At every age, the class imagines the world, invents the story and decides on the choices; only the way of writing changes: with an adult scribing, in small groups or independently.",
        },
        {
          sorte: "liste",
          elements: [
            "**Years 2 and 3 · ages 6–8** — *Writing with an adult.* The class builds the framework of the story and you write it on the board; scenes are written in small groups, with your help, or each child fills a gap left in the framework, longer or shorter to suit them. The most independent write a few sentences alone, with a word bank for the story: characters, places, objects, useful words. A short adventure, with simple choices.",
            "**Years 4 to 6 · ages 8–11** — *Everyone writes their scenes.* Each pupil writes their own scenes, with more or less help. With a class that is used to it, the book can reach two or three hundred scenes, with objects, a score to keep and sometimes a dice (→ objets).",
            "**Secondary · ages 11–16** — *Building the paths too.* Pupils work out the branches of their chapter, arrange the endings and check that every path leads somewhere.",
          ],
        },
        {
          sorte: "paragraphe",
          tete: "A mixed-age class, a single book.",
          texte: "The most independent pupils write longer chapters or the trickier scenes, the others shorter scenes, with more help. Chapters don’t have to be the same length.",
        },
        {
          sorte: "paragraphe",
          tete: "One last piece of advice.",
          texte: "Whatever the age, a first book that works, with simple choices, is better than getting lost in a story that is too ambitious: the next one will go further.",
        },
      ],
    },
    {
      numero: 3,
      titre: "Where do you start?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Play together.",
          texte: "Read gamebooks aloud and let the class vote on every choice; play some of them again to explore other paths. For now, you play without analysing. Start with very simple books, then move on to richer rules, with objects, riddles or traps. In English, Usborne’s *Adventure Gamebooks*, for ages 9 and over, are of this second kind: they have puzzles and dice.",
        },
        {
          sorte: "paragraphe",
          tete: "Then take one apart.",
          texte: "In a separate lesson, go back to a simple book: where the paths split and meet, how the objects work, where the choices lead. Compare the kinds of choices you came across. Ask the class what they enjoyed and what they don’t want in their own book: this list will help them set their rules. [Research sheets and two lessons](/ressources#decouvrir-le-genre) go with this session.",
        },
        {
          sorte: "paragraphe",
          tete: "Show that it can be done.",
          texte: "A book written by another class is the proof: leaf through it together. If you don’t have one yet, the Once Upon a Classroom library has some to look at online.",
        },
        {
          sorte: "paragraphe",
          tete: "Plan the pace.",
          texte: "Two lessons a week are enough to keep the story going. Decide too how to catch up when pupils fall behind: sheets to finish at home, a small group at another time (→ temps).",
        },
        {
          sorte: "classe",
          texte: "I start with [*Ma première aventure*](https://ma-premiere-aventure.fr/) (Game Flow), then [*Tu es le héros*](https://www.editions-larousse.fr/livres-tu-es-le-heros/) (Larousse Jeunesse), which has more complex rules; both series are in French. We then study how they are built and the different kinds of choices. Books by my former classes serve as models too.",
        },
      ],
    },
    {
      numero: 4,
      titre: "How do you invent the story together?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Build the story in stages:",
          texte: "the world, the characters and the hero, their quest, then the main stages of the adventure. At each stage, pupils suggest ideas, you group them on the board, then the class discusses and votes if need be. It is up to you to decide when ideas don’t fit together. Keep the decisions on display throughout the project. The ideas left out can always be used again for a place, a character or an obstacle.",
        },
        {
          sorte: "paragraphe",
          tete: "Settle the stakes, not every solution.",
          texte: "Decide what the hero’s problem is and, roughly, how it will be solved. One question will then produce the obstacles: what could stop the hero from succeeding? Leave pupils free to imagine the encounters, the detours and the unexpected solutions. The very end can wait.",
        },
        {
          sorte: "paragraphe",
          tete: "Keep a few surprises.",
          texte: "Write some scenes yourself for pupils to discover later: a side quest, a secret, a twist. Even when they know the broad outline of the story, they will enjoy being surprised.",
        },
        {
          sorte: "classe",
          texte: "In “Électro Nick”, I was the only one who knew how to defeat the villain. In “Le labyrinthe oublié” (“The Forgotten Labyrinth”), I had written a side quest.",
        },
        {
          sorte: "paragraphe",
          tete: "Agree on shared rules.",
          texte: "One hero or several? Which person and which tense will you tell the story in? “You” and the present tense work well in primary; what matters is to keep to it throughout the book. Decide too how the reader can fail: bad endings don’t need violence, and getting lost, running out of time or going home empty-handed can be enough.",
        },
        {
          sorte: "paragraphe",
          tete: "Divide up the adventure, then hand out the chapters.",
          texte: "Decide together on the main parts and the chapters in each; every chapter is made up of scenes, the numbered sections of the book. Each pupil then picks a chapter, whether or not they came up with it, alone or in a pair, and becomes responsible for it: they think up its obstacles and how to get past them (→ repartir).",
        },
        {
          sorte: "paragraphe",
          tete: "And the first scene?",
          texte: "Imagine the opening situation together, then give it later to a confident writer, once the rest of the story has taken shape.",
        },
      ],
    },
    {
      numero: 5,
      titre: "How do you share out the writing?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "One pupil per chapter, if you can.",
          texte: "Each becomes responsible for their chapter and keeps its scenes secret, so that the book can still be discovered. If need be, two or three pupils share a chapter, each writing their own scenes.",
        },
        {
          sorte: "paragraphe",
          tete: "Fix the ways in and the ways out.",
          texte: "Decide together where the hero comes from and where they must end up. The pupil knows what has to join up, but is free to invent what happens in between.",
        },
        {
          sorte: "paragraphe",
          tete: "Prepare the obstacles and the choices.",
          texte: "Three obstacles are a good starting point, even if only two are kept. For each one, the pupil imagines several choices and their consequences. A list, a drawing or a diagram: they use the method that suits them (→ choix).",
        },
        {
          sorte: "paragraphe",
          tete: "One prompt and one checklist per scene.",
          texte: "The prompt sums up what must happen; the checklist helps the pupil check that the features you expect are there. The lesson [*Writing a scene*](/ressources#lecon-3-scene) shows them how to build it.",
        },
        {
          sorte: "exemple",
          titre: "The meeting in the forest.",
          texte: "Writing prompt: The hero meets a mysterious character who offers to help.",
          rappel: "I remembered to:",
          elements: ["Describe the character.", "Write a short dialogue.", "Show how the hero reacts."],
        },
        {
          sorte: "paragraphe",
          tete: "From draft to approval.",
          texte: "Every scene follows the same route:",
        },
        {
          sorte: "liste",
          elements: [
            "The pupil writes on paper and rereads with the checklist.",
            "You check the content and, if need be, ask for improvements.",
            "The pupil corrects the spelling with the usual classroom resources, then types up the text.",
            "The pupil hands in the scene. Later, you approve it, correct it or ask for improvements.",
          ],
          ordonnee: true,
        },
        {
          sorte: "paragraphe",
          tete: null,
          texte: "If you are short of computers, pupils take turns. Dictating to the computer can help to get some texts down and save time.",
        },
        {
          sorte: "paragraphe",
          tete: "Everyone at their own pace.",
          texte: "Once their scenes are written, pupils test the paths of their chapter. They can then write other scenes, describe their future illustrations or help a classmate. For those who need more time, cut the number of scenes, adapt the prompts or set up small-group sessions to support them in their writing.",
        },
        {
          sorte: "paragraphe",
          tete: "Keep an overview.",
          texte: "A tracking chart helps you see which scenes are being written, need checking or are approved.",
        },
        {
          sorte: "classe",
          texte: "I first kept track of the chapters in Excel, then on a Notion page that pupils could open.",
        },
        {
          sorte: "encart",
          texte: "In Once Upon a Classroom, Progress shows at a glance how far each scene has got, and which pupil is writing it. A scene that has been handed in opens for review in one click.",
        },
      ],
    },
    {
      numero: 6,
      titre: "How many chapters, scenes and choices do you need?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: null,
          texte: "For a first book, allow around 80 scenes, or about twenty obstacles of three or four scenes, each with two or three choices; a big book has 200 to 300.",
        },
        {
          sorte: "paragraphe",
          tete: "Beware of the tree.",
          texte: "If every choice opens two paths that never meet again, ten decisions in a row give 1,024 endings. This works for a very short story, but soon becomes unmanageable for a class book.",
        },
        {
          sorte: "paragraphe",
          tete: "Make the paths meet.",
          texte: "The simplest way is a chain of chapters in which the branches split and then meet again. To vary the adventures, three structures are especially useful:",
        },
        {
          sorte: "liste",
          elements: [
            "**Branches that meet:** several different paths lead to the same scene.",
            "**The crossroads:** the reader explores several directions and comes back to the same place before moving on.",
            "**The optional detour:** the reader can explore an extra scene, discover a secret or pick up an object before rejoining the main story.",
          ],
        },
        {
          sorte: "paragraphe",
          tete: null,
          texte: "These structures work at every scale: they link scenes inside a chapter, but also whole chapters to one another. You can combine them to build varied adventures without endlessly multiplying the paths.",
        },
        {
          sorte: "paragraphe",
          tete: "Count in obstacles.",
          texte: "An obstacle often takes up three or four scenes: the problem, the different choices and their consequences. Add the linking scenes, the encounters and the endings to estimate the size of the book. Not every scene needs to offer a choice: alternate stretches of reading and important decisions. For a first project, a short adventure that works is better than a book that is too ambitious.",
        },
        {
          sorte: "paragraphe",
          tete: "Leave room to grow.",
          texte: "The pupils’ ideas will naturally make the story grow. Avoid adding chapters once the plan is fixed, though: let the ones you have become richer instead. Keep a few scenes outside the chapters for the fastest writers too: introduction, epilogue, alternative ending or save point.",
        },
        {
          sorte: "paragraphe",
          tete: "Choose how the adventure ends.",
          texte: "The simplest way is to let every reader reach the end, with different endings depending on how well they did. You can also plan a few early defeats, especially at the start, when beginning again is easy: the reader sees that their decisions count. In a longer book, save points let them start again from a given scene, with the objects and points they had at that moment.",
        },
        {
          sorte: "classe",
          texte: "“Le labyrinthe oublié” has 13 chapters, 213 scenes and four endings depending on success, plus a secret one. “Électro Nick” has 19 chapters and 323 scenes, with save points and alternative chapters, such as the forest of giant mushrooms or the lake of acid. Each of these two books took about three months to write.",
        },
      ],
    },
    {
      numero: 7,
      titre: "How do you organise the choices?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: null,
          texte: "Start from each obstacle: the pupil imagines two or three ways of reacting and what happens with each one, giving the reader a reason to choose.",
        },
        {
          sorte: "paragraphe",
          tete: null,
          texte: "For pupils, this is the hardest stage: inventing interesting choices whose consequences stay logical. The reader shouldn’t just pick at random, but be able to think about the possibilities.",
        },
        {
          sorte: "paragraphe",
          tete: "Five ways to come up with choices.",
          texte: "Faced with an obstacle, pupils can use a few questions to find ideas (the lesson [*Choices*](/ressources#lecon-2-choix) and the sheet [*My chapter*](/ressources#mon-chapitre) use them too):",
        },
        {
          sorte: "liste",
          elements: [
            "**Explore** — *Where should I go?* Visit a mysterious cave or carry on along the path.",
            "**Try another way** — *How could I do it?* Climb a wall or persuade the guard to let you through.",
            "**Look and think** — *Which clue could help?* Study the symbols on a door or try to open it straight away.",
            "**Make a trade-off** — *What am I ready to give up?* Cross a dangerous area to fetch an object, or save time by avoiding it.",
            "**Choose an attitude** — *How should I react?* Help a stranger or carry on with your mission.",
          ],
        },
        {
          sorte: "paragraphe",
          tete: "Imagine the consequences.",
          texte: "For each obstacle, ask the pupil to find two or three ways of reacting, then to imagine what happens with each one. Have them say their ideas out loud: “If the hero does this, then…”. A choice can lead to success, uncover a clue, gain or lose something, but also bring about an unexpected meeting or a funny situation. Not every mistake needs to be punished.",
        },
        {
          sorte: "paragraphe",
          tete: "Give a reason to choose.",
          texte: "A clue in the text, an object found earlier or a warning from a character should let an attentive reader see some risks coming. Chance has its place too, but avoid defeats that nobody could have predicted.",
        },
        {
          sorte: "paragraphe",
          tete: "Riddles to solve.",
          texte: "They are hard to invent: look for ideas with the pupils, then help them build a riddle with clear clues and a logical answer. Don’t insist on fitting it perfectly into the story: a slightly artificial situation doesn’t matter if the riddle is fun to solve.",
        },
        {
          sorte: "paragraphe",
          tete: "Word the choices carefully.",
          texte: "Use short sentences, with a clear action and the same form throughout the book. Give enough information to decide, without giving away the consequence: “If you cross the old bridge in spite of its broken planks, turn to 12”, rather than “If you fall off the bridge, turn to 12”.",
        },
        {
          sorte: "classe",
          texte: "In “Électro Nick”, at the camp, readers must choose between exploring the place and getting a good night’s sleep. As outside Vortex’s laboratory, these are not choices between good and evil: each decision has its advantages, and it is up to the reader to weigh them up.",
        },
      ],
    },
    {
      numero: 8,
      titre: "How do you review the texts and keep the story consistent?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Keep one shared reference.",
          texte: "From the planning stage onwards, put together a reference sheet of the characters, places and objects, with their main features. Every pupil has a copy. You keep it up to date and agree to any new element pupils suggest: it prevents chapters from contradicting each other and objects from getting out of hand.",
        },
        {
          sorte: "paragraphe",
          tete: "Review the story first, then the language.",
          texte: "On the draft, check only the content: has the prompt been followed? Is the scene consistent? This may seem surprising, but there is no point in correcting the spelling of a text that may have to be rewritten. Once the content is right, the pupil corrects the language with the usual classroom resources, then types it up. You make the final check once it has been handed in.",
        },
        {
          sorte: "paragraphe",
          tete: "Ask for richer texts.",
          texte: "Some pupils, in a hurry to get to the next scene, write the bare minimum. Rather than asking for a longer text, ask them to develop one precise point: describe a place, add a dialogue, show a feeling… Their checklist helps them see what is missing.",
        },
        {
          sorte: "paragraphe",
          tete: "Match the improvements to the pupil.",
          texte: "Ask each one to correct what is within their reach. For harder mistakes, work with the pupil or step in directly (→ ia). Avoid too much back and forth: after one or two rounds, it is better to finish the text together. The aim is to help them progress, without discouraging them or wiping out their style.",
        },
        {
          sorte: "classe",
          texte: "During writing lessons everybody needs me, and the marking can soon pile up. To organise turns at my desk, I use clothes pegs with the pupils’ first names on them, which they clip one after the other on a line. I see two pupils at most; the others stay in their seats and can start a new scene while they wait their turn. This system, which I also use in other subjects, avoids queues and lets everyone carry on working.",
        },
        {
          sorte: "paragraphe",
          tete: "Check the joins.",
          texte: "Each pupil rereads their chapter, taking every possible path. They check how the scenes follow on, the choices and the consequences. For your part, check the joins between chapters: characters, objects and events must stay consistent, whichever way the reader goes.",
        },
        {
          sorte: "encart",
          texte: "In Once Upon a Classroom, pupils see, as they write, the end of the scene that leads to theirs and the start of the one that follows: the joins are made as the writing goes along. They then play their chapter to try all its paths.",
        },
      ],
    },
    {
      numero: 9,
      titre: "Do you need objects, skills or dice?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "For a first book, a single game mechanism is enough.",
          texte: "A willpower score, objects to collect or skills: choose a simple system. You can even begin with no extra rules at all, only choices. The dice can wait. In later projects, you can add richer rules if the story calls for them.",
        },
        {
          sorte: "paragraphe",
          tete: "Rules that come from the story.",
          texte: "Rather than abstract points, count what the story makes important: the oil in a lantern, the people rescued, time. The rule is easier to remember, and every loss or gain is part of the story.",
        },
        {
          sorte: "paragraphe",
          tete: "Rules that are easy to explain.",
          texte: "They are read at the start of the book, before the first scene, and appear at the top of the adventure sheet. If a rule takes a long explanation, make it simpler.",
        },
        {
          sorte: "paragraphe",
          tete: "Objects that do something.",
          texte: "Plan only a few objects, each with a use decided in advance: opening up a choice (“If you have the key, turn to 31”), avoiding a trap… An object that is picked up and never used is likely to disappoint. One amusing exception: the shop, where you can buy useless things and waste your money.",
        },
        {
          sorte: "paragraphe",
          tete: "Build your hero.",
          texte: "Offer six skills, for example; the reader picks two. Some choices depend on them: “If your hero is brave, you can…”. Make sure that each skill is useful at least once in the story.",
        },
        {
          sorte: "paragraphe",
          tete: "The dice, with a single rule.",
          texte: "For example, the number rolled added to a skill must reach a set total.",
        },
        {
          sorte: "paragraphe",
          tete: "Check that it all works.",
          texte: "An object or a score must not block the story by accident. Can the reader reach a door without having had the chance to find the key? Can they lose more points than they have? Plan for these situations and test the different routes.",
        },
        {
          sorte: "classe",
          texte: "For “Électro Nick”, my longest gamebook, I had planned a rather full adventure sheet: willpower points, bolts, rations, units of time, an inventory of objects and bonuses for dice rolls. Pupils had to take all of this into account in their chapters. Looking back, it was perhaps a bit much!",
        },
      ],
    },
    {
      numero: 10,
      titre: "How do you check that every path leads somewhere?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Everyone tests their chapter.",
          texte: "Once their chapter is written, pupils play it as a reader would, explore all the paths and correct what doesn’t work. They test only their own: they will discover the rest in the book.",
        },
        {
          sorte: "paragraphe",
          tete: "You play the whole book, several times.",
          texte: "You are the one who checks the joins between chapters, finds the dead ends and judges how hard the game is.",
        },
        {
          sorte: "paragraphe",
          tete: "Check the links.",
          texte: "Draw up a table, list the scenes, note where they lead, check every “turn to”… No, seriously, spare yourself that! Free tools like [Twine](https://twinery.org/) or [diagrams.net](https://app.diagrams.net/) let you see your story and find scenes far more easily. They take a little getting used to, but you won’t regret it!",
        },
        {
          sorte: "paragraphe",
          tete: "Put it right.",
          texte: "Wrong links and numbers are for you to fix; a text that doesn’t join up goes back to its author.",
        },
        {
          sorte: "paragraphe",
          tete: "Number at the very end.",
          texte: "While you write, use temporary labels to identify the scenes. Once the book is finished, first fix the numbers required by riddles or save points (if there are any). Then give out the others at random, mixing several chapters so that the scenes of one chapter don’t follow each other. Check every “turn to” one last time.",
        },
        {
          sorte: "classe",
          texte: "For my first gamebook, I checked all the links in a spreadsheet. It was frankly tedious, especially finding scenes and keeping up with their changes! It was this problem, along with keeping track of the class, that drove me to learn to program: I wanted to create a tool to manage it all more easily.",
        },
        {
          sorte: "encart",
          texte: "In Once Upon a Classroom, the path check automatically finds choices with no destination, scenes that nothing leads to and dead ends. And the tool does the numbering for you: it keeps the fixed numbers, spreads out the scenes of a chapter and shuffles the rest.",
        },
      ],
    },
    {
      numero: 11,
      titre: "How long does it take?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Two sizes.",
          texte: "A first book of around 80 scenes is written in one half-term (six to seven weeks), sometimes two. For a big book of 200 to 300 scenes, allow two half-terms of writing, plus time to discover gamebooks, prepare the story and make the book.",
        },
        {
          sorte: "paragraphe",
          tete: "Two one-hour lessons a week",
          texte: "make a good rhythm. Alternate writing on paper and typing up: many pupils like typing their text, and for some it is one more reason to finish their draft.",
        },
        {
          sorte: "paragraphe",
          tete: "The stages of a big book.",
          texte: "One possible timetable, to adapt to your pupils’ age and independence.",
        },
        {
          sorte: "tableau",
          entete: ["Stage", "Time"],
          rangs: [
            ["Discover gamebooks", "Half a term, at quiet times or story time"],
            ["Study how they work", "2 lessons"],
            ["Prepare the story", "2 lessons"],
            ["Prepare the chapters: obstacles, choices, consequences", "3 to 4 lessons"],
            ["Set up the scenes and the prompts (you)", "Some planning time set aside"],
            ["Write", "Two half-terms"],
            ["Review and test the book", "2 lessons"],
            ["Lay out, illustrate", "About a week"],
            ["Print and receive the books", "About ten days per order"],
          ],
        },
        {
          sorte: "paragraphe",
          tete: "Across the year.",
          texte: "Count back from delivery, in early July: the texts must be finished by the half-term break at the end of May.",
        },
        {
          sorte: "paragraphe",
          tete: "Your time.",
          texte: "Organising the chapters, preparing the scenes and writing the prompts is probably the most demanding stage. You may feel that you are spending a lot of time without seeing the book move forward. But once this work is done, the hardest part is behind you! Pupils can start writing, scene follows scene and the book takes shape before your eyes.",
        },
        {
          sorte: "classe",
          texte: "For a big gamebook, I count about twenty hours of my own work over the whole project. With Once Upon a Classroom, that time is roughly halved. I always try to prepare the scenes and prompts during a school holiday. I can then get on with it calmly, without keeping the pupils waiting between two stages.",
        },
      ],
    },
    {
      numero: 12,
      titre: "How do you illustrate, print and share the book?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Two ways to illustrate.",
          texte: "Pupils draw: each one illustrates their chapter, with a few shared instructions (size, materials, colours) to keep things consistent. Or you create the images with AI, from their descriptions (→ ia). Agree on one style and take care to keep the characters looking the same. The result can look very polished, but sometimes needs a few adjustments.",
        },
        {
          sorte: "paragraphe",
          tete: "The cover.",
          texte: "Make it yourself or design it with the pupils. Either way, take care over it.",
        },
        {
          sorte: "classe",
          texte: "I prefer illustrations created with AI, and I make the cover myself. I try to give pupils a book as close as possible to the ones they find in a bookshop. I also prefer a cover that represents everyone’s work rather than singling out one pupil’s drawing. This is a personal choice: children’s illustrations obviously have their place in a project like this one.",
        },
        {
          sorte: "paragraphe",
          tete: "Printing.",
          texte: "An online printer that prints single copies is all you need. Let families order the book in advance, with a choice of black-and-white or colour pages. Decide on the format early: the price climbs quickly. Here is what one copy cost in 2026, as a guide and excluding delivery:",
        },
        {
          sorte: "tableau",
          entete: ["Book", "Pages", "Images", "Black and white", "Colour"],
          rangs: [
            ["[“Les passeurs de brume”](/bibliotheque/les-passeurs-de-brume), an example book from the site, in French", "32", "10", "€4", "€5"],
            ["A medium-length book", "80", "30", "€6", "€10"],
            ["[“Le labyrinthe oublié”](/bibliotheque/le-labyrinthe-oublie)", "140", "85", "€8", "€17"],
            ["[“Électro Nick”](/bibliotheque/electro-nick), a very long book", "248", "152", "€12", "€29"],
          ],
        },
        {
          sorte: "paragraphe",
          tete: "A trial copy first.",
          texte: "Order one copy to check how it looks and correct the last mistakes before printing the rest. Allow about ten days for delivery, and time for the corrections. While you wait for the pupils’ books, you can read this copy together in class.",
        },
        {
          sorte: "paragraphe",
          tete: "A book everyone can have.",
          texte: "Buying it must stay optional. If the price is a problem, there are several solutions: choose black and white, ask the PTA or the school fund for help, borrow the class copy or read the book online. What matters is that every pupil can enjoy the result.",
        },
        {
          sorte: "paragraphe",
          tete: "Keep it alive.",
          texte: "Put a copy in the school library, read it to another class, let pupils discover the adventures their classmates have written.",
        },
        {
          sorte: "paragraphe",
          tete: "Permissions.",
          texte: "Pupils’ texts and drawings are protected by copyright. Before you print or share the book, get the written permission you need from the pupils and their families, saying how the book will be used: printing, private sharing or publishing online. The [letter to families](/ressources#lettre-aux-familles) has a permission slip: have it signed at the start of the year, and you will have everything you need when the book is ready.",
        },
        {
          sorte: "encart",
          texte: "In Once Upon a Classroom, the book is laid out automatically as a print-ready PDF. It can also be shared privately, with the pupils’ accounts or a link for families, or in the site’s public library, where other classes can read it.",
        },
      ],
    },
    {
      numero: 13,
      titre: "Where does AI fit in?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Help for the teacher.",
          texte: "Artificial intelligence can save time in preparing and finishing the book. The pupils imagine the story, write their texts and improve them: the book remains theirs.",
        },
        {
          sorte: "paragraphe",
          tete: "To prepare the story.",
          texte: "Ask it for ideas about worlds, characters, obstacles or choices. Sort through its suggestions: keep them, rework them or leave them out, depending on the story you are building with the class.",
        },
        {
          sorte: "paragraphe",
          tete: "To prepare the prompts.",
          texte: "From your idea for a scene, AI can suggest a writing prompt and its checklist.",
        },
        {
          sorte: "encart",
          texte: "In Once Upon a Classroom, dictate or type your idea: “Reword” tidies it up and prepares the checklist, which you then adjust. Pupils have no access to any AI tool.",
        },
        {
          sorte: "paragraphe",
          tete: "To finish the corrections.",
          texte: "Once the content is right and the pupil has corrected the text (→ relire), you can ask AI to deal with the remaining mistakes: spelling alone, or grammar too if need be.",
        },
        {
          sorte: "paragraphe",
          tete: "Preserve the pupil’s text.",
          texte: "Limit corrections to what is necessary, keeping their ideas and their way of telling the story. Read the suggestion before you keep it: a more elegant sentence isn’t always more faithful to their text.",
        },
        {
          sorte: "classe",
          texte: "Finding titles for scenes always takes me time: AI helps me a lot there. For choices, its suggestions are less subtle: I often have to rework them so that the consequences are interesting and consistent. But when I am stuck, it finds possibilities I hadn’t thought of.",
        },
      ],
    },
    {
      numero: 14,
      titre: "Six mistakes to avoid with your first gamebook",
      blocs: [
        {
          sorte: "liste",
          elements: [
            "**Underestimating the time.** I have had books arrive just before the holidays! Plan ahead for the trial copy and send the final order in mid-June (→ temps).",
            "**A game system that is too complicated.** I learnt this the hard way: difficult to manage and to balance. To begin with, a single mechanism is enough (→ objets).",
            "**Letting the book grow with every idea.** Once the plan is fixed, avoid adding chapters. New ideas can find their place in the chapters you already have (→ combien).",
            "**Punishing the reader at random.** A bad choice can have heavy consequences, but the reader must have a chance of seeing them coming (→ choix).",
            "**Numbering too soon.** Additions and changes quickly become a headache. Wait until all the scenes are in place (→ chemins).",
            "**Skimping on testing.** Each pupil explores the paths of their chapter. For your part, play the whole book several times before printing (→ chemins).",
          ],
        },
      ],
    },
    {
      numero: 15,
      titre: "What about a classic story?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "A story read from beginning to end.",
          texte: "With no choices and no numbers, the class writes a single narrative, which the reader follows in order. It is the most common project in schools, and often the simplest to begin with: there are no branches to build and no choices to find.",
        },
        {
          sorte: "paragraphe",
          tete: "What doesn’t change.",
          texte: "These parts of the guide also hold for a classic story: the pupils’ age (→ age), inventing the story (→ inventer), sharing out the writing (→ repartir), reviewing (→ relire), the time to allow (→ temps), illustrating and printing (→ illustrer) and where AI fits in (→ ia). You can skip the ones on scenes, choices, objects and paths.",
        },
        {
          sorte: "paragraphe",
          tete: "Joining the texts.",
          texte: "This is the main difficulty: each passage must pick up where the last one stops. So settle the whole story before writing. Each pupil then knows where their passage starts and where it must end.",
        },
        {
          sorte: "classe",
          texte: "My first book with pupils was a classic story, in CP-CE1 (ages 6–8), at the end of the year: a short story, written in a month. As they were young, I wrote the framework as they dictated it, with their ideas, leaving as many gaps as there were children, longer or shorter to suit each one. Everyone knew exactly what they had to write, and the joins took care of themselves. Seeing how keen the class was, I remembered the gamebooks of my childhood: the following year, we were writing our first gamebook.",
        },
        {
          sorte: "paragraphe",
          tete: "Which one should you choose?",
          texte: "For a first project, with young pupils or little time, the classic story is simpler. The gamebook adds a real difficulty, building consistent branches and finding interesting choices, but also the pleasure of play (→ pourquoi).",
        },
      ],
    },
  ],
};

export const guide: PagesPubliques["guide"] = {
  description: "A primary teacher’s method, in 15 questions, for writing a gamebook with your class: story, choices, paths, illustration and printing.",
  metier: "Primary teacher from France",
  sujets: ["Gamebook", "Interactive story", "Collaborative writing in class"],
  imageDePartage: "“Le labyrinthe oublié” open at its adventure sheet, beside “Électro Nick”: two gamebooks written by a class and printed.",
  texte,
  ancres: ["why", "age", "start", "invent", "share-out", "how-many", "choices", "review", "objects", "paths", "time", "illustrate-and-print", "ai", "mistakes", "classic-story"],
  reperes: {
    livre: "It’s a book! A real one.",
    montrez: "Show that it can be done.",
    decoupez: "Divide up the adventure",
    rejoindre: "Make the paths meet.",
    raison: "Give a reason to choose.",
    controlez: "Check the links.",
    annee: "Across the year.",
    de: "The dice",
  },
  voir: { avant: "(see ", ouvrant: "“", fermant: "”", apres: ")" },
  question: (n: number) => `question ${n}`,
  questionEtTitre: (n: number, titre: string) => `question ${n}: ${titre}`,
  misAJour: "Updated ",
  avantDeCommencer: "Before you start",
  enBref: "In short",
  sommaire: "Contents",
  dansMaClasse: "In my classroom",
  plusLoin: "Going further",
  outil: "Once Upon a Classroom, the tool",
  exemple: "Example",
  consigne: "Writing prompt",
  exempleDeConsigne: (titre: string) => `Example of a writing prompt: ${titre}`,
  couvertures: [
    { titre: "Électro Nick", note: "323 scenes", alt: "Cover of “Électro Nick”" },
    { titre: "Le labyrinthe oublié", note: "213 scenes", alt: "Cover of “Le labyrinthe oublié”" },
    { titre: "Bouquin mène l’enquête", note: "example book", alt: "Cover of “Bouquin mène l’enquête”" },
  ],
  couverturesEnFrancais: "These books are in French.",
  images: {
    photo: {
      alt: "“Le labyrinthe oublié” open at its adventure sheet and its first scene, “Électro Nick” beside it, a pencil and a dice.",
      legende: "“Le labyrinthe oublié”, open at its adventure sheet, and “Électro Nick”, both printed.",
    },
    feuille: {
      alt: "The adventure sheet of “Électro Nick”, in French: willpower, bolts, rations, units of time, dice bonuses, inventory.",
      legende: "The adventure sheet of “Électro Nick” (in French), a rich system for a long book.",
    },
    chemins: {
      alt: "The “Paths” view of a chapter: a riddle at a broken bridge and its four choices, each in a tab below the card; three paths meet on the far bank, the fourth goes by boat, and all meet again on the hill.",
      legende: "“The Broken Bridge”, a chapter of a sample story, “The Mist Ferry”: four ways to cross, three paths that meet.",
    },
    partie: {
      alt: "A part, “The Sunken Forest”, and its chapters, each with its image, its number of scenes and the pupils in charge of it.",
      legende: "In Once Upon a Classroom, a part and its chapters, each given to a few pupils.",
    },
    chapitre: {
      alt: "A chapter, “The Edge of the Wood”, and its scenes, each with its status and the pupil who is writing it.",
      legende: "Then a chapter and its scenes, each with the pupil who is writing it.",
    },
    suivi: { alt: "Progress for a chapter: each scene with its status (to approve, to improve, approved, ready, in progress) and the pupil who is writing it." },
    voisines: { alt: "A scene being written, with the end of the scene that leads to it above and the start of the one that follows below." },
    compose: { alt: "A double page of a sample story as the site laid it out for the printer: numbered sections, their pictures and their choices." },
  },
  schemas: {
    arbre: "The tree",
    aEviter: (forme: string) => `${forme}, to avoid`,
    fins: "… 1,024",
    branches: "Branches that meet",
    carrefour: "The crossroads",
    detour: "The optional detour",
  },
  parcours: {
    titre: "The route of a scene",
    papier: "On paper",
    ordinateur: "On the computer",
    vous: "You",
    eleve: "Pupil",
    etapes: ["The draft", "First read", "Typing up", "Approval"],
    aAmeliorer: "to develop",
    aReprendre: "to improve",
    siBesoin: (retour: string, etape: number) => `If needed, ${retour}: back to step ${etape}`,
    validee: "Approved",
  },
  choix: {
    titre: "Example of a choice and its consequences, from “Électro Nick”",
    source: "From “Électro Nick”",
    situation: "Outside Vortex’s laboratory",
    lecteurSait: "What the reader knows:",
    raison: "time is tracked on the adventure sheet.",
    entrer: "If you enter the laboratory, turn to 87.",
    poursuivre: "If you carry on along the path, turn to 142.",
    indicePrecieux: "a precious clue",
    indice: "the clue",
    temps: "time",
    gagne: "gained",
    perdu: "lost",
    morale: "Neither is the right choice: each comes at a price.",
  },
  annee: {
    titre: "The timeline of a big book, from November to delivery in early July",
    avecLaClasse: "With the class",
    classe: [
      { quand: "November–December", quoi: "Discover", precision: "autumn term" },
      { quand: "January–February", quoi: "Prepare", precision: "spring term" },
      { quand: "Feb half-term", quoi: "Scenes and prompts", precision: "you, alone" },
      { quand: "March to late May", quoi: "Write", precision: "spring and summer terms" },
    ],
    jusquALaLivraison: "Up to delivery",
    livraison: [
      { quand: "Late May", quoi: "Texts finished, layout" },
      { quand: "Early June", quoi: "Trial copy" },
      { quand: "Then", quoi: "Corrections" },
      { quand: "Mid-June", quoi: "Final order" },
      { quand: "Early July", quoi: "Books delivered" },
    ],
    marge: "About two weeks to spare before the summer holidays.",
  },
  de: {
    titre: "Example of a dice roll: agility 2, difficulty 5",
    epreuve: "A test of difficulty <b>5</b>, with agility <b>2</b>",
    auDe: (n: number) => `${n} on the dice`,
    competence: "agility <b>2</b>",
    reussi: "Passed",
    rate: "Failed",
  },
  formuler: {
    titre:
      "A scene’s “Writing prompt” card, before and after “Reword”. Before: “the hero has to convinse the gard to get in the castle”, with no checklist. After: a clear prompt that ends on the guard’s answer, and three items to tick: describe the guard, write the dialogue, show what the hero feels.",
    avant: "Before: your idea, dictated or typed",
    brouillon: "the hero has to convinse the gard to get in the castle",
    apres: "After “Reword”",
    consigne: "The hero reaches the castle gate. A guard blocks the way: the hero must persuade him to let them in. End the scene on the guard’s answer.",
    liste: ["Describe the guard.", "Write the dialogue between the hero and the guard.", "Show what the hero feels."],
    tete: "Writing prompt",
    facultative: "optional",
    dicter: "Dictate",
    bouton: "Reword",
    listeTitre: "Checklist",
    retirer: "Remove",
    vide: "No items yet.",
    ajouter: "Add an item",
  },
  nouvelOnglet: "(new tab)",
};
