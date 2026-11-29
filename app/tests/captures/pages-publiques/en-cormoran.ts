import type { ContenuDesCaptures } from "./contenu";

/** « La dernière traversée du Cormoran » (`scripts/exemples/cormoran.ts`) en anglais, pour les captures de la page de l'auteur seul. */
export const cormoran: ContenuDesCaptures["cormoran"] = {
  titre: "The Last Crossing of the Cormorant",
  partie: "The Crossing",
  chapitre: "The Night of 14 October",
  scenes: [
    {
      cle: "1",
      titre: "Promenade deck — the overcoat",
      consigne: "The steward wakes you: Varenne has vanished. His overcoat is waiting on a deckchair, in the fog.",
      texte: [
        "Three sharp knocks at your door. It is past two in the morning when Morel, the first-class steward, drags you from sleep, cap in hand and grey in the face. “It’s Mr Varenne, Doctor, from A-24. We can’t find him.”",
        "You pull on your jacket over your pyjamas and follow him to the promenade deck. The fog has swallowed the Atlantic; the ceiling lamps light nothing but their own haloes. On a deckchair, a herringbone overcoat is waiting for its owner, soaked through, laid out with strange care.",
        "“He was in the card room until midnight,” murmurs Morel. “After that, nobody saw him.” The rail is streaming wet. If a man went over it, the sea has already washed away the question.",
      ],
      choix: [["Examine the overcoat", "2"], ["Go down to cabin A-24", "3"], ["Wake the captain", "4"]],
    },
    {
      cle: "2",
      titre: "Promenade deck — the pockets",
      consigne: "A chip, a note signed R., and a smear of engine oil on the sleeve.",
      texte: [
        "You turn the overcoat over under the lamp. The wool is heavy with water, but the lining is almost dry: it hasn’t been out in the drizzle for long. In the inside pocket, a hundred-franc chip from the card room, and a note folded in four: “Tonight, or I talk. R.”",
        "On the right sleeve, a black, greasy smear that smells of hot oil. It is not a promenade-deck smell. It belongs to the decks that first-class passengers never see.",
      ],
      choix: [["Go down to cabin A-24", "3"], ["Follow the smell to the engine room", "6"]],
    },
    {
      cle: "3",
      titre: "Cabin A-24 — the mess",
      consigne: "The cabin has been turned upside down, but the glass hasn’t spilt. The watch stopped at twelve minutes past one.",
      texte: [
        "Morel unlocks the door with his pass key. The cabin has been ransacked: the suitcase gapes on the bed, the drawers of the writing desk hang open, letters litter the carpet like dead leaves. On the bedside table, a half-full glass of whisky hasn’t spilt a drop.",
        "Beside it, Varenne’s pocket watch lies open, stopped at twelve minutes past one. “Looks as if he put up a fight,” whispers Morel. You are not so sure: a man who fights knocks over his glass.",
      ],
      choix: [["Gather up the letters", "5"], ["Knock at the next cabin, Mrs Ostrowska’s", "7"], ["Go down to the engine room", "6"]],
    },
    {
      cle: "4",
      titre: "Bridge — the captain",
      consigne: "Le Gall gives you until dawn.",
      texte: [
        "Captain Le Gall receives you in his dressing gown, a cup of cold coffee in his hand. He listens without interrupting, then sets the cup down carefully.",
        "“A passenger overboard, Doctor, is one line in the log and three days of telegrams. A murdered passenger is the Company on the front page of every paper in New York. You have until dawn to tell me which. After that, I shall write whatever suits me.”",
      ],
      choix: [["Go back and examine the overcoat", "2"], ["Go down to cabin A-24", "3"]],
    },
    {
      cle: "5",
      titre: "Cabin A-24 — the letters",
      consigne: "The debts, the notes from R., and the receipt for a stoker’s overalls.",
      texte: [
        "You gather up the letters one by one. Reminders from a bank, polite, then less polite. A bill from a club in the Rue Royale, demanding forty thousand francs. And three notes in the same slanting hand, signed with a single initial: R.",
        "The last is dated yesterday: “You promised to settle before New York. I am not a patient man.” Under the pile, a receipt from a tailor in Le Havre for something that has no business in a first-class trunk: a pair of stoker’s overalls, size 48.",
      ],
      choix: [["Look for R. in the card room", "8"], ["Go down to the engine room", "6"]],
    },
    {
      cle: "6",
      titre: "Engine room — the man with his back turned",
      consigne: "There are several ways of getting here. A stoker, his back turned, slips away towards the catwalks; a gentleman in evening dress came down at about one.",
      texte: [
        "Six iron ladders lead down to the engine room. Here there is neither night nor fog: the connecting rods rise and fall with a steady roar, and the heat glues your shirt to your back.",
        "A stoker, his cap pulled low, stands by a lantern with his back to you. The engineer on watch shrugs. “A gentleman in evening dress came down about one. Lost, he said. I sent him back up. Well, I think I did.” When you turn round, the stoker has gone, up the ladder to the catwalks.",
      ],
      choix: [["Search the coal bunker", "9"], ["Climb up to the catwalks", "10"]],
    },
    {
      cle: "7",
      titre: "Corridor — Mrs Ostrowska",
      consigne: "Voices at about one, a first name: Raymond. Then a sound of drawers.",
      texte: [
        "Mrs Ostrowska opens her door the width of a safety chain. She wasn’t asleep: one doesn’t sleep, she says, next to a man who has been pacing up and down since Le Havre.",
        "“At about one o’clock there were voices. A man went into his cabin; he called him Raymond. Then nothing, and after that the noise of drawers, for a long time. Like someone searching. Or someone who wants people to think he has been searching.” She shuts the door without waiting for your answer.",
      ],
      choix: [["Look for Raymond in the card room", "8"], ["Go down to the engine room", "6"]],
    },
    {
      cle: "8",
      titre: "Card room — Raymond",
      consigne: "Raymond denies nothing: a dead man pays nobody back. He mentions lifeboat number seven.",
      texte: [
        "The card room has been closed since midnight, but a lamp still burns above the baccarat table. Raymond Delorme is counting chips in his waistcoat, a dead cigarette between his lips. He denies nothing: Varenne owes him a fortune, and yes, he did call at A-24 at about one.",
        "“To pay me, Doctor, he has to be alive. A dead man pays nobody back. He swore he’d have the money in New York, and he was smiling, which worried me.” He stubs out the cigarette. “Go and have a look at lifeboat number seven. I found it loose on my way back up.”",
      ],
      choix: [["Go to lifeboat number seven", "11"], ["Go down to the engine room", "6"]],
    },
    {
      cle: "9",
      titre: "Coal bunker — the door",
      consigne: "Varenne’s evening clothes under the coal, then the door slams shut. The end.",
      texte: [
        "The coal bunker is a black cave where the air burns your throat. You move forward by the light of a borrowed lamp, and your foot strikes something soft: a set of evening clothes, rolled into a ball and buried under the coal.",
        "Behind you, the steel door slams. The latch turns from the outside. You bang, you shout, but the din of the engines drowns everything. Nobody will open it until morning, when the stokers come back to fill their shovels. By dawn, Captain Le Gall will have written whatever suits him.",
      ],
      fin: true,
    },
    {
      cle: "10",
      titre: "Catwalks — the stoker",
      consigne: "The stoker is Varenne. He admits that he staged it all.",
      texte: [
        "You climb to the highest catwalk, above the cylinders. The man in the cap is there, leaning on the rail, and this time he can’t turn his back on you. Under the soot, you recognise Édouard Varenne’s trim moustache.",
        "He doesn’t try to lie for long. Ruined and threatened, he staged his own disappearance: the overcoat on deck, the ransacked cabin, the watch stopped so that people would think he had fallen overboard. A stoker, paid with his last ring, is lending him his bunk. “In New York, Doctor, I go ashore with the crew, and Édouard Varenne no longer exists. What will you do?”",
      ],
      choix: [["Take him to the captain", "12"], ["Keep his secret", "13"]],
    },
    {
      cle: "11",
      titre: "Lifeboat number seven — black marks",
      consigne: "A loose lifeboat, empty; black footprints going down.",
      texte: [
        "Lifeboat number seven hangs a little crooked in its davits. A strap has been undone, then hastily fastened again. Nobody inside. On the deck, black footprints, almost washed away by the drizzle, lead to a service hatch.",
        "They don’t go towards the sea. They go down.",
      ],
      choix: [["Follow the footprints to the engine room", "6"]],
    },
    {
      cle: "12",
      titre: "Bridge — dawn",
      consigne: "Varenne before the captain. The end.",
      texte: [
        "Day is breaking over a pewter sea when you push Varenne, in his stoker’s overalls, into the captain’s cabin. Le Gall looks at him for a long time, then turns to you. “A passenger found, Doctor. Now that is a line I like to write in a log.”",
        "Varenne will go ashore in New York under his own name, with his debts, and Raymond will be waiting on the quay. You go back to bed at last. Outside, the fog is lifting.",
      ],
      fin: true,
    },
    {
      cle: "13",
      titre: "Catwalks — the secret",
      consigne: "You keep the secret. The end.",
      texte: [
        "You go back down without a word. At dawn, you tell the captain what he hopes to hear: a drunken man, a slippery rail, a night without witnesses. Le Gall writes the line and thanks you.",
        "Six days later, in New York, one stoker more walks down the crew gangway, his cap pulled low. You don’t watch him go. But for a long time, whenever you cross the promenade deck, your eyes will look for a herringbone overcoat.",
      ],
      fin: true,
    },
  ],
};
