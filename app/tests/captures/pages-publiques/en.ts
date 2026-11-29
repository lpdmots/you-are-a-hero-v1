import type { ContenuDesCaptures } from "./contenu";
import { cormoran } from "./en-cormoran";

export const contenu: ContenuDesCaptures = {
  enseignante: "Mrs Hughes",
  classe: "Year 5 Oak",
  eleves: ["Amelia", "Adam", "Isla", "Oliver", "Freya", "Noah", "Ava", "George"],
  titre: "The Mist Ferry",
  univers: "A village on the edge of a lake that the mist never leaves. The lanterns on the quay keep the mist away; tonight they are going out, one by one.",
  enjeu: "Lou must find the first lantern before dawn and bring his father home.",
  heros: {
    nom: "Lou",
    description: "Lou is ten, the son of the last ferryman in the village. He knows the song of the lanterns, but he is afraid of water.\nHe always carries his father’s little lantern.",
    idees: ["He has a secret: he cannot swim", "He talks to his lantern", "He is never lost in the dark"],
  },
  personnage: { nom: "Plume", description: "The messenger owl, with silver feathers: she shows the way without a word." },
  objets: [["Lantern", "Lights up the dark"], ["Map", "Shows the hidden paths"]],
  action: "Tick the lantern on your adventure sheet.",
  regles: "You start with a lantern and five points of courage. When you have none left, go back to the quay.",
  quai: {
    partie: "The Lantern Quay",
    chapitre: "The Last Ferry",
    resume: "The last ferry leaves without Lou, and the lanterns go out.",
    scenes: [
      {
        cle: "sirene",
        titre: "Quay — the last ferry’s horn",
        consigne: "The horn of the last ferry sounds. Lou runs along the quay, but tonight something is wrong with the lanterns.",
        liste: ["Describe the quay at nightfall.", "Show that Lou is in a hurry.", "End on the ferry moving away."],
        texte: [
          "The horn of the last ferry sounded three times. Lou ran along the quay, his bag bouncing on his back. Night was falling and, as it did every evening, the mist was rising from the lake.",
          "But tonight something was wrong: the lanterns on the quay were going out one by one, and nobody was blowing on them. At the end of the gangway, the ferry was already moving away.",
        ],
        choix: [["Run to the gangway", "passerelle"], ["Look at the lanterns", "lanterne"]],
      },
      { cle: "passerelle", titre: "Gangway — the ferry moves away", consigne: "Lou jumps too late: the ferry has gone.", liste: ["Describe the black water.", "Say what Lou feels."], texte: ["Lou jumped, but the gangway was already swinging over nothing. He grabbed the rail. Below him the water was black and silent."], choix: [["Climb back onto the quay", "lanterne"], ["Follow the owl", "carte"]] },
      {
        cle: "lanterne",
        titre: "Quay — the blinking lantern",
        consigne: "One lantern is still blinking at the end of the quay. Lou goes closer.",
        liste: ["Describe the light.", "Make the mist thicker and thicker.", "End on the hut."],
        texte: [
          "Lou walked up to the lanterns. They were all out except one, right at the end of the quay, blinking like a tiny lighthouse.",
          "The further he went, the thicker the mist grew around him. The lantern was still blinking: three short flashes, then a long one. It looked like a signal. It was lighting up a little hut that Lou had never seen before.",
        ],
        choix: [["Follow it", "carte"]],
      },
      {
        cle: "carte",
        titre: "Ferryman’s hut — the forgotten map",
        consigne: "In the hut, Lou finds his father’s cap, and a map.",
        liste: ["Describe the smell of the hut.", "Say how Lou recognises the cap."],
        texte: ["The door of the hut creaked. Inside, everything smelt of wet wood and candle wax. On the table, Lou recognised his father’s cap.", "Under the cap there was a map of the lake, with a cross drawn in red ink in the middle of the mist."],
        choix: [["Unfold the map", "anime"], ["Go out to the jetty", "barque"]],
      },
      { cle: "anime", titre: "Hut — the map comes alive", consigne: "The lines on the map start to move.", liste: ["Describe what moves.", "Choose a first direction."], texte: ["The ink on the map began to move. The red cross slid slowly towards the sunken forest."], choix: [["Follow the cross", "sentier"]] },
      { cle: "barque", titre: "Quay — the boat without an oarsman", consigne: "A boat comes to the quay on its own.", liste: ["Describe the boat.", "Show that Lou hesitates."], choix: [["Step into the boat", "sentier"]] },
    ],
  },
  foret: {
    partie: "The Sunken Forest",
    lisiere: {
      chapitre: "The Edge of the Wood",
      resume: "Two paths, one song in the ferns: Lou enters the forest.",
      scenes: [
        { cle: "sentier", titre: "Edge of the wood — the lanterns go out", consigne: "Lou lands at the edge of the forest. Behind him, the last lantern goes out.", liste: ["Describe the forest at night."], texte: ["The boat touched the shore without a sound. Behind Lou, the last lantern on the quay went out. In front of him, two paths went into the trees."], choix: [["Take the fern path", "fougeres"], ["Take the stone path", "souche"]] },
        { cle: "fougeres", titre: "Path — the song in the ferns", consigne: "A song rises from the ferns.", liste: ["Describe the song.", "Make the reader curious."], texte: ["A song rose from the ferns, so soft that Lou thought he was dreaming. It was the song of the lanterns."], choix: [["Follow the song", "chouette"]] },
        { cle: "souche", titre: "Path — the hollow stump", consigne: "Lou hides in a hollow stump.", texte: ["Lou slipped into the hollow stump. Footsteps passed above him, slow and heavy."], choix: [["Wait", "chouette"]] },
        { cle: "chouette", titre: "Clearing — the messenger owl", consigne: "Plume the owl has a message.", texte: ["The owl was holding a letter in her beak. It was written in his father’s hand."], choix: [["Read the letter", "deuxchemins"]] },
        { cle: "deuxchemins", titre: "Clearing — the two paths meet", consigne: "The two paths meet again.", choix: [["Go down to the ford", "saules"]] },
      ],
    },
    gue: {
      chapitre: "Willow Ford",
      resume: "The stones of the ford move when you sing.",
      scenes: [
        { cle: "saules", titre: "Ford — the sleeping willows", consigne: "The willows block the ford.", texte: ["The willows leaned over the ford like sleepers. Their branches touched the water and closed the way."], choix: [["Sing", "pierres"]] },
        { cle: "pierres", titre: "Ford — the singing stones", consigne: "The stones answer the song.", choix: [["Cross", "enigme"]] },
        { cle: "reflet", titre: "Ford — the wrong reflection", consigne: "In the water, Lou sees someone else.", choix: [["Cross", "enigme"]] },
      ],
    },
    pont: {
      chapitre: "The Broken Bridge",
      resume: "Four ways of crossing, three paths that meet.",
      scenes: [
        { cle: "enigme", titre: "Bridge — the keeper’s riddle", consigne: "The bridge has fallen. Its keeper asks a riddle.", texte: ["The bridge had fallen into the gorge. Its keeper, a stone heron, opened one eye."], choix: [["Answer the riddle", "passage"], ["Jump from stone to stone", "pierre"], ["Climb down the rope", "corde"], ["Look for a boat", "bateau"]] },
        { cle: "passage", titre: "Bridge — the heron stands aside", consigne: "The heron lets Lou pass.", choix: [["Walk to the far bank", "rive"]] },
        { cle: "pierre", titre: "Gorge — the slippery stones", consigne: "One of the stones rolls.", choix: [["Keep going", "rive"]] },
        { cle: "corde", titre: "Gorge — the old rope", consigne: "The rope is fraying.", choix: [["Hold on", "rive"]] },
        { cle: "bateau", titre: "Creek — the boat in the reeds", consigne: "A boat is hidden in the reeds.", choix: [["Cross in the dark", "sommet"]] },
        { cle: "rive", titre: "Far bank — a light on the hill", consigne: "Up on the hill, a light.", choix: [["Climb the hill", "sommet"]] },
        { cle: "sommet", titre: "Hill — the first lantern", consigne: "Lou finds his father, and the first lantern.", texte: ["At the top of the hill, Lou found his father sitting by the great lantern. “I knew you would follow the song,” he said."], fin: true },
      ],
    },
  },
  correction: {
    avant: [
      "The horn of the last ferry sownded three times. Lou ran along the quay, his bag bounceing on his back, night was falling and, as it did every evening, the mist was rising from the lake.",
      "But tonight something was rong: the lanterns on the quay were going out one by one, and nobody was blowing on them. At the end of the gangway the ferry was allready moving away.",
    ],
    apres: [
      "The horn of the last ferry sounded three times. Lou ran along the quay, his bag bouncing on his back. Night was falling and, as it did every evening, the mist was rising from the lake.",
      "But tonight something was wrong: the lanterns on the quay were going out one by one, and nobody was blowing on them. At the end of the gangway, the ferry was already moving away.",
    ],
  },
  cormoran,
};
