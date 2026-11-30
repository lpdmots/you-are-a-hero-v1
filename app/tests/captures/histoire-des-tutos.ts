import type { Langue } from "@/langues/langues";
import { selon } from "./langue-des-tutos";

/**
 * L'histoire inventée que filment les tutos 2 à 11 et la vidéo des aides de l'IA (« Le secret de la forêt bleue »),
 * dans la langue de LANGUE (F16, lot 10) : le français est celui des scripts d'origine, au caractère près ; les
 * quatre autres langues sont rédigées, comme par une classe de 9-10 ans du pays relue par son enseignant.
 *
 * La structure (clés, visuels, images, élèves, destinations des choix) est écrite une fois, dans PLAN ; les textes,
 * une fois par langue, dans RECITS. Les prénoms français des élèves servent de clés : eleve("Sacha").
 *
 * Les quatre scripts du Livre (tutos 8 à 11) racontaient la même histoire à trois différences près, données en
 * options de `histoire()` et en exports nommés :
 *   HISTOIRE_A_RELIRE    tuto 8      la coquille au premier passage ; ni énigme ni « passage secret »
 *   HISTOIRE_A_VERIFIER  tuto 9      pas de coquille ; l'énigme et « Le passage secret » ; « Suivre le hibou » sans destination
 *   HISTOIRE             tutos 10-11 la même, « Suivre le hibou » relié
 */

/**
 * Les espaces insécables du français : les scripts du Livre (tutos 8 à 11) et le tuto 6 en ont devant « ! », « ? » et « : » ;
 * ceux des tutos 2 à 5 et 7 et la vidéo des aides ont des espaces ordinaires, gardées telles quelles par `ordinaire`
 * (sans effet dans les autres langues, qui n'ont pas d'insécables).
 */
export const ordinaire = (texte: string): string => texte.replace(/\u00a0/g, " ");

// ——— La classe ———
export const TITRE_DE_L_HISTOIRE = selon({ fr: "Le secret de la forêt bleue", en: "The Secret of the Blue Forest", de: "Das Geheimnis des blauen Waldes", es: "El secreto del bosque azul", it: "Il segreto della foresta blu" });
export const HEROS = selon({ fr: "Timéo", en: "Theo", de: "Timo", es: "Teo", it: "Teo" });
export const PIC = selon({ fr: "Pic", en: "Pip", de: "Pip", es: "Pico", it: "Pico" });
export const GRAND_MERE = selon({ fr: "Grand-mère Ama", en: "Grandma Ama", de: "Großmutter Ama", es: "La abuela Ama", it: "Nonna Ama" });
export const PROF = selon({ fr: "Mme Laurent", en: "Mrs Hughes", de: "Frau Becker", es: "Marta López", it: "Maestra Rossi" });
/** L'adresse qui remplace celle du compte d'essai dans le menu du nom (aides-ia) ; hors du français, un domaine réservé aux exemples */
export const ADRESSE_DE_LA_PROF = selon({ fr: "c.laurent@ecole-tilleuls.fr", en: "c.hughes@willow.example", de: "c.becker@schule.example", es: "m.lopez@colegio.example", it: "c.rossi@scuola.example" });
export const CLASSE = selon({ fr: "CM2 des Tilleuls", en: "Year 6 Willow", de: "Klasse 4b", es: "5.º B", it: "5ª B" });

const ELEVES_FR = [
  "Inès", "Mathis", "Léna", "Noah", "Jade", "Adam", "Louise", "Sacha", "Chloé", "Yanis", "Emma", "Rayan",
  "Lina", "Hugo", "Manon", "Ilyes", "Rose", "Tom", "Zoé", "Nolan", "Anna", "Elio", "Maëlys", "Gabin",
] as const;
export type PrenomFrancais = (typeof ELEVES_FR)[number];
/** Les vingt-quatre élèves, les mêmes que ceux du tuto 1 (tuto-acces-eleves.spec.ts) ; l'ordre du français est la clé */
export const ELEVES: string[] = selon<string[]>({
  fr: [...ELEVES_FR],
  en: [
    "Isla", "Oliver", "Freya", "Noah", "Amelia", "Harry", "Ava", "George", "Grace", "Arthur", "Ivy", "Leo",
    "Poppy", "Jack", "Sophie", "Zain", "Rosie", "Tom", "Evie", "Dylan", "Anna", "Theo", "Maya", "Finn",
  ],
  de: [
    "Ida", "Jonas", "Lena", "Noah", "Emma", "Ben", "Mia", "Paul", "Hannah", "Elias", "Lina", "Emir",
    "Clara", "Felix", "Marie", "Yusuf", "Rosa", "Tom", "Greta", "Moritz", "Anna", "Theo", "Leyla", "Finn",
  ],
  es: [
    "Inés", "Mateo", "Lucía", "Noa", "Hugo", "Daniela", "Adam", "Carla", "Leo", "Vera", "Emma", "Nico",
    "Rayan", "Julia", "Pablo", "Manuela", "Iker", "Rosa", "Bruno", "Zoe", "Marcos", "Ana", "Elio", "Alba",
  ],
  it: [
    "Ines", "Matteo", "Giulia", "Noah", "Sofia", "Adam", "Aurora", "Leonardo", "Chiara", "Tommaso", "Emma", "Rayan",
    "Alice", "Lorenzo", "Ginevra", "Pietro", "Viola", "Tommy", "Zoe", "Nicolò", "Anna", "Elio", "Marta", "Gabriele",
  ],
});
/** L'élève de la langue au rang de ce prénom français */
export const eleve = (francais: PrenomFrancais): string => ELEVES[ELEVES_FR.indexOf(francais)];

// ——— La structure, commune à toutes les langues ———
export type Scene = { cle: string; titre: string; eleve: string; image?: string; texte: string[]; choix?: [string, string | null][]; fin?: true };
export type Chapitre = { titre: string; visuel: string; eleves: string[]; scenes: Scene[] };
export type Partie = { titre: string; visuel: string; chapitres: Chapitre[] };
/** L'histoire du tuto 8 : chaque scène a son image, chaque choix sa destination */
export type SceneReliee = Omit<Scene, "image" | "choix"> & { image: string; choix?: [string, string][] };
export type PartieReliee = Omit<Partie, "chapitres"> & { chapitres: (Omit<Chapitre, "scenes"> & { scenes: SceneReliee[] })[] };

type ClePartie = "village" | "foret" | "coeur";
type CleChapitre = "fete" | "coffre" | "sentier" | "riviere" | "grottes" | "pierre" | "gardien";
type CleScene =
  | "fete" | "conte" | "grenier" | "carte" | "pic" | "cuisine" | "oree" | "yeux" | "pont" | "reflet"
  | "grotte" | "cristaux" | "secret" | "arbre" | "gardien" | "retour" | "perdu";

type SceneDuPlan = { cle: CleScene; eleve: PrenomFrancais; vers: CleScene[]; image: boolean };
const PLAN: { cle: ClePartie; visuel: string; chapitres: { cle: CleChapitre; visuel: string; eleves: PrenomFrancais[]; scenes: SceneDuPlan[] }[] }[] = [
  {
    cle: "village", visuel: "jardin", chapitres: [
      {
        cle: "fete", visuel: "etang", eleves: ["Mathis", "Adam", "Louise"], scenes: [
          { cle: "fete", eleve: "Mathis", vers: ["conte", "grenier"], image: true },
          { cle: "conte", eleve: "Adam", vers: ["grenier"], image: true },
        ],
      },
      {
        cle: "coffre", visuel: "village", eleves: ["Sacha", "Léna", "Yanis"], scenes: [
          { cle: "grenier", eleve: "Léna", vers: ["carte", "pic", "cuisine"], image: true },
          { cle: "carte", eleve: "Sacha", vers: ["oree"], image: true },
          { cle: "pic", eleve: "Yanis", vers: ["carte"], image: true },
          { cle: "cuisine", eleve: "Yanis", vers: ["grenier"], image: true },
        ],
      },
    ],
  },
  {
    cle: "foret", visuel: "foret", chapitres: [
      {
        cle: "sentier", visuel: "foret", eleves: ["Jade", "Rayan", "Lina"], scenes: [
          { cle: "oree", eleve: "Jade", vers: ["yeux", "pont"], image: true },
          { cle: "yeux", eleve: "Rayan", vers: ["grotte"], image: true },
        ],
      },
      {
        cle: "riviere", visuel: "riviere", eleves: ["Chloé", "Emma", "Hugo", "Inès"], scenes: [
          { cle: "pont", eleve: "Chloé", vers: ["reflet"], image: true },
          { cle: "reflet", eleve: "Emma", vers: ["grotte"], image: true },
        ],
      },
      {
        cle: "grottes", visuel: "grotte", eleves: ["Noah", "Manon", "Ilyes"], scenes: [
          { cle: "grotte", eleve: "Noah", vers: ["cristaux"], image: true },
          { cle: "cristaux", eleve: "Manon", vers: ["arbre"], image: true },
          { cle: "secret", eleve: "Ilyes", vers: ["arbre"], image: false },
        ],
      },
    ],
  },
  {
    cle: "coeur", visuel: "temple", chapitres: [
      {
        cle: "pierre", visuel: "temple", eleves: ["Rose", "Tom", "Zoé", "Nolan"], scenes: [
          { cle: "arbre", eleve: "Rose", vers: ["gardien"], image: true },
        ],
      },
      {
        cle: "gardien", visuel: "montagne", eleves: ["Anna", "Elio", "Maëlys", "Gabin"], scenes: [
          { cle: "gardien", eleve: "Anna", vers: ["retour", "perdu"], image: true },
          { cle: "retour", eleve: "Elio", vers: [], image: true },
          { cle: "perdu", eleve: "Maëlys", vers: [], image: true },
        ],
      },
    ],
  },
];

// ——— Les textes de l'histoire, par langue ———
type Recit = {
  parties: Record<ClePartie, string>;
  chapitres: Record<CleChapitre, string>;
  /** choix : le libellé de chaque destination de PLAN, dans le même ordre ; enigme : le paragraphe ajouté aux tutos 9 à 11 */
  scenes: Record<CleScene, { titre: string; texte: string[]; choix?: string[]; enigme?: string }>;
};

const RECITS: Record<Langue, Recit> = {
  fr: {
    parties: { village: "Le village des racines", foret: "La forêt de la nuit", coeur: "Le cœur de la forêt" },
    chapitres: {
      fete: "La fête des lucioles", coffre: "Le vieux coffre", sentier: "Le sentier interdit", riviere: "La rivière aux reflets",
      grottes: "Les grottes chantantes", pierre: "La pierre de lune", gardien: "Le gardien de la pierre",
    },
    scenes: {
      fete: {
        titre: "La fête au village", texte: [
          "Ce soir, tout le village des racines fête les lucioles. Des lanternes pendent aux branches et les enfants dansent autour du grand feu.",
          "Timéo lève les yeux. Les feuilles de l’arbre géant, d’habitude si bleues, sont devenues grises par endroits. Sur son épaule, Pic l’écureuil frissonne.",
          "« Ce n’est pas normal, murmure Pic. La forêt perd sa couleur\u00a0! »",
        ], choix: ["Aller voir la grand-mère Ama", "Monter au grenier"],
      },
      conte: {
        titre: "Le conte de la grand-mère", texte: [
          "Grand-mère Ama est assise près du feu, une couverture sur les genoux. Elle sourit en voyant Timéo arriver.",
          "« Autrefois, une pierre de lune brillait au cœur de la forêt. C’est elle qui rendait les arbres bleus. Un soir, elle a disparu. Ton grand-père avait une carte pour la retrouver. Elle doit être encore dans son vieux coffre, au grenier. »",
        ], choix: ["Monter au grenier"],
      },
      grenier: {
        titre: "Le grenier de Timéo", texte: [
          "Timéo grimpa l’échelle du grenier, sa lampe à la main. Pic le suivait, perché sur son épaule.",
          "Il y avait de la poussière partout, des malles, un vieux fauteuil et, dans un coin, un grand coffre en bois fermé par une boucle de cuivre.",
        ], choix: ["Ouvrir le coffre", "Appeler Pic à l’aide", "Redescendre sans bruit"],
      },
      carte: {
        titre: "La carte qui brille", texte: [
          "Timéo souleva le couvercle du vieux coffre. Il grinça si fort que Pic sursauta.",
          "Au fond, sous une vieille couverture, une carte brillait dans le noir.",
          "Timéo avait un peu peur, mais il la déplia doucement. Un chemin bleu s’allumait sur le papier\u00a0!",
          "Le chemin traversait la forêt jusqu’à la rivière aux reflets. Au bout, une petite lune dessinée brillait plus fort que tout le reste.",
        ], choix: ["Suivre le chemin bleu"],
      },
      pic: {
        titre: "Pic l’écureuil", texte: [
          "Pic arriva en courant, la queue toute gonflée.",
          "« Timéo\u00a0! Ne descends pas sans moi, je connais ce coffre\u00a0! »",
          "Pic sauta sur le coffre et tira la boucle de cuivre avec ses petites pattes. Le couvercle s’ouvrit dans un long grincement.",
        ], choix: ["Ouvrir le coffre avec Pic"],
      },
      cuisine: {
        titre: "La cuisine endormie", texte: [
          "Timéo redescendit l’échelle sur la pointe des pieds. Dans la cuisine endormie, l’horloge faisait tic-tac et le chat ronflait près du poêle.",
          "Sur la table, quelqu’un avait laissé une lanterne allumée et un petit mot\u00a0: « Le coffre t’attend. »",
        ], choix: ["Remonter au grenier"],
      },
      oree: {
        titre: "L’orée de la forêt", texte: [
          "Au bout du village commence la forêt de la nuit. Là, les arbres sont si hauts qu’on ne voit plus le ciel.",
          "Sur la carte, le chemin bleu se sépare en deux\u00a0: un sentier interdit qui monte vers les collines, et un chemin qui longe la rivière.",
        ], choix: ["Prendre le sentier interdit", "Longer la rivière"],
      },
      yeux: {
        titre: "Les yeux dans le noir", texte: [
          "Le sentier est étroit et plein de racines. Soudain, deux grands yeux jaunes s’allument au-dessus de Timéo.",
          "C’est un vieux hibou. « Personne ne passe par ici depuis cent ans, dit-il. Mais si tu cherches la pierre de lune, suis-moi. »",
        ], choix: ["Suivre le hibou"],
      },
      pont: {
        titre: "Le pont de lianes", texte: [
          "La rivière brille comme un miroir sous la lune. Un pont de lianes se balance d’une rive à l’autre.",
          "Pic se cramponne au col de Timéo. « On traverse\u00a0? Je n’aime pas l’eau, moi\u00a0! »",
        ], choix: ["Traverser le pont"],
      },
      reflet: {
        titre: "Le reflet qui parle", texte: [
          "Au milieu du pont, Timéo se penche. Dans l’eau, son reflet ne bouge pas comme lui\u00a0: il lui fait signe\u00a0!",
          "« La pierre de lune est gardée sous la montagne, chuchote le reflet. Passe par les grottes qui chantent. »",
        ], choix: ["Aller vers les grottes"],
      },
      grotte: {
        titre: "L’entrée des grottes", texte: [
          "Au pied de la montagne, une grotte s’ouvre comme une grande bouche. De l’intérieur sort une musique douce, comme des voix qui fredonnent.",
          "Timéo hésite. Pic, lui, a déjà les oreilles dressées.",
        ], choix: ["Écouter le chant"],
      },
      cristaux: {
        titre: "La grotte aux cristaux", texte: [
          "Les murs de la grotte sont couverts de cristaux bleus. Quand le vent passe entre eux, ils chantent.",
          "Au fond, un escalier de pierre monte vers une lumière pâle. Timéo serre sa carte\u00a0: il est tout près du but.",
        ], choix: ["Monter l’escalier"],
        enigme: "Sur la dernière marche, des lettres brillent\u00a0: «\u00a0Compte les cristaux qui chantent, et tu trouveras le numéro du passage secret.\u00a0»",
      },
      secret: {
        titre: "Le passage secret", texte: [
          "Bravo, tu as compté juste\u00a0! Derrière le plus gros cristal, une porte s’ouvre sur un couloir tout bleu.",
          "Au bout du couloir, Timéo découvre un raccourci\u00a0: un escalier en colimaçon qui monte droit vers le cœur de la forêt.",
        ], choix: ["Grimper l’escalier en colimaçon"],
      },
      arbre: {
        titre: "Le cœur de la forêt", texte: [
          "L’escalier débouche au cœur de la forêt, devant un arbre immense. Entre ses racines, une petite pierre ronde brille faiblement.",
          "« La pierre de lune\u00a0! » s’écrie Pic. Mais une grande ombre se dresse devant eux.",
        ], choix: ["Avancer vers la pierre"],
      },
      gardien: {
        titre: "Le gardien de la pierre", texte: [
          "C’est un cerf aux bois couverts de mousse et d’étoiles. Ses yeux sont doux, mais sa voix est grave.",
          "« Seul celui qui connaît le secret de la forêt peut emporter la pierre. Dis-moi\u00a0: qu’est-ce qui rend la forêt bleue\u00a0? »",
        ], choix: ["Répondre\u00a0: la lumière de la lune", "S’enfuir en courant"],
      },
      retour: {
        titre: "Le retour au village", texte: [
          "Le cerf incline la tête. « Tu as bien écouté la forêt. » Il pousse doucement la pierre vers Timéo.",
          "Quand Timéo revient au village, la pierre dans les mains, les arbres redeviennent bleus un à un. Toute la nuit, les lucioles dansent autour de lui.",
        ],
      },
      perdu: {
        titre: "Perdu dans la nuit", texte: [
          "Timéo court sans se retourner. Quand il s’arrête enfin, il ne reconnaît plus rien\u00a0: les arbres sont gris, la carte s’est éteinte.",
          "Pic se blottit contre lui. « Il faudra revenir, Timéo. La forêt nous attend encore. »",
        ],
      },
    },
  },
  en: {
    parties: { village: "The village of roots", foret: "The forest of night", coeur: "The heart of the forest" },
    chapitres: {
      fete: "The firefly festival", coffre: "The old chest", sentier: "The forbidden path", riviere: "The shimmering river",
      grottes: "The singing caves", pierre: "The moonstone", gardien: "The guardian of the stone",
    },
    scenes: {
      fete: {
        titre: "The village festival", texte: [
          "Tonight, the whole village of roots is celebrating the fireflies: children dance around the big fire and lanterns hang from the branches.",
          "Theo looks up. The leaves of the giant tree, which are usually so blue, have turned grey in places. On his shoulder, Pip the squirrel shivers.",
          "“This isn’t right,” whispers Pip. “The forest is losing its colour!”",
        ], choix: ["Go and see Grandma Ama", "Climb up to the attic"],
      },
      conte: {
        titre: "Grandma’s tale", texte: [
          "Grandma Ama is sitting by the fire with a blanket over her knees. She smiles when she sees Theo coming.",
          "“Long ago, a moonstone shone in the heart of the forest. It was the stone that made the trees blue. One evening, it disappeared. Your grandfather had a map to find it. It must still be in his old chest, up in the attic.”",
        ], choix: ["Climb up to the attic"],
      },
      grenier: {
        titre: "Theo’s attic", texte: [
          "Theo climbed the ladder to the attic, his lamp in his hand. Pip came too, perched on his shoulder.",
          "There was dust everywhere, there were trunks, an old armchair and, in one corner, a big wooden chest fastened with a copper buckle.",
        ], choix: ["Open the chest", "Call Pip for help", "Creep back down"],
      },
      carte: {
        titre: "The glowing map", texte: [
          "Theo lifted the lid of the old chest. It creaked so loudly that Pip jumped.",
          "At the bottom, underneath an old blanket, a map glowed in the dark.",
          "Theo was a little scared, but he unfolded it gently. A blue path was lighting up on the paper!",
          "The path ran through the forest to the shimmering river. At the far end, a little drawing of a moon shone brighter than all the rest.",
        ], choix: ["Follow the blue path"],
      },
      pic: {
        titre: "Pip the squirrel", texte: [
          "Pip came running, with his tail all puffed up.",
          "“Theo! Don’t go back down without me, I know that chest!”",
          "Pip jumped onto the chest and pulled at the copper buckle with his tiny paws. The lid opened with a long, slow creak.",
        ], choix: ["Open the chest with Pip"],
      },
      cuisine: {
        titre: "The sleeping kitchen", texte: [
          "Theo went back down the ladder on tiptoe. In the sleeping kitchen, the clock was ticking and the cat was snoring next to the stove.",
          "On the table, someone had left a lit lantern and a little note: “The chest is waiting for you.”",
        ], choix: ["Climb back up to the attic"],
      },
      oree: {
        titre: "The edge of the forest", texte: [
          "At the end of the village, the forest of night begins. The trees are so tall that you can’t see the sky.",
          "On the map, the blue path splits in two: a forbidden path that climbs towards the hills, and a track that follows the river.",
        ], choix: ["Take the forbidden path", "Follow the river"],
      },
      yeux: {
        titre: "Eyes in the dark", texte: [
          "The path is narrow and full of roots. Suddenly, two big yellow eyes light up just above Theo’s head.",
          "It’s an old owl. “No one has come this way for a hundred years,” he says. “But if you’re looking for the moonstone, follow me.”",
        ], choix: ["Follow the owl"],
      },
      pont: {
        titre: "The bridge of vines", texte: [
          "The river shines like a mirror under the moon. A bridge of vines sways from one bank to the other.",
          "Pip clings to Theo’s collar. “Are we going across? But I don’t like water!”",
        ], choix: ["Cross the bridge"],
      },
      reflet: {
        titre: "The talking reflection", texte: [
          "Halfway across the bridge, Theo leans over. His reflection in the water isn’t moving like him: it’s waving!",
          "“The moonstone is guarded under the mountain,” whispers the reflection. “Go through the caves that sing.”",
        ], choix: ["Head for the caves"],
      },
      grotte: {
        titre: "The entrance to the caves", texte: [
          "At the foot of the mountain, a cave opens up like a huge mouth. From deep inside comes some gentle music, like voices humming together.",
          "Theo stops and waits. Pip already has his ears pricked up.",
        ], choix: ["Listen to the song"],
      },
      cristaux: {
        titre: "The crystal cave", texte: [
          "The walls of the cave are covered in blue crystals. When the wind blows between them, they sing.",
          "At the back, a stone staircase climbs towards a pale light. Theo clutches his map: he is nearly there.",
        ], choix: ["Climb the stairs"],
        enigme: "On the last step, some letters are glowing: “Count the crystals that sing, and you will find the number of the secret passage.”",
      },
      secret: {
        titre: "The secret passage", texte: [
          "Well done, you counted right! Behind the biggest crystal, a door opens onto a corridor that is all blue.",
          "At the end of the corridor, Theo finds a short cut: a spiral staircase that climbs straight up to the heart of the forest.",
        ], choix: ["Climb the spiral staircase"],
      },
      arbre: {
        titre: "The heart of the forest", texte: [
          "The stairs come out in the heart of the forest, in front of an enormous tree. Between its roots, a small round stone glows faintly.",
          "“The moonstone!” cries Pip. But a great big shadow rises up in front of them.",
        ], choix: ["Walk towards the stone"],
      },
      gardien: {
        titre: "The guardian of the stone", texte: [
          "It’s a stag with antlers covered in moss and stars. His eyes are gentle, but his voice is very deep.",
          "“Only someone who knows the secret of the forest may take the stone. So tell me: what is it that makes the forest blue?”",
        ], choix: ["Answer “the light of the moon”", "Run away"],
      },
      retour: {
        titre: "Back to the village", texte: [
          "The stag bows his head. “You have listened well to the forest.” He gently pushes the stone to Theo.",
          "When Theo gets back to the village with the stone in his hands, the trees turn blue again one by one. All night long, the fireflies dance around him.",
        ],
      },
      perdu: {
        titre: "Lost in the night", texte: [
          "Theo runs without looking back. When he finally stops, he doesn’t recognise anything: the trees are grey, the map has gone dark.",
          "Pip snuggles up to him. “We’ll have to come back, Theo. The forest is still waiting.”",
        ],
      },
    },
  },
  de: {
    parties: { village: "Das Wurzeldorf", foret: "Der Wald der Nacht", coeur: "Das Herz des Waldes" },
    chapitres: {
      fete: "Das Fest der Glühwürmchen", coffre: "Die alte Truhe", sentier: "Der verbotene Pfad", riviere: "Der glitzernde Fluss",
      grottes: "Die singenden Höhlen", pierre: "Der Mondstein", gardien: "Der Hüter des Steins",
    },
    scenes: {
      fete: {
        titre: "Das Dorffest", texte: [
          "Heute Abend feiert das ganze Wurzeldorf die Glühwürmchen: Die Kinder tanzen um das große Feuer, und überall hängen bunte Laternen.",
          "Timo blickt nach oben. Die Blätter des riesigen Baumes, sonst so blau, sind an manchen Stellen grau. Auf seiner Schulter zittert Pip, das Eichhörnchen.",
          "„Das ist nicht normal“, flüstert Pip. „Der Wald verliert seine Farbe!“",
        ], choix: ["Zu Großmutter Ama gehen", "Auf den Dachboden steigen"],
      },
      conte: {
        titre: "Großmutters Geschichte", texte: [
          "Großmutter Ama sitzt am Feuer und hat eine Decke auf den Knien. Sie lächelt, als sie Timo kommen sieht.",
          "„Früher leuchtete mitten im Wald ein Mondstein. Durch ihn waren die Bäume blau. Eines Abends war er verschwunden. Dein Großvater hatte eine Karte, um ihn zu finden. Sie muss noch in seiner alten Truhe auf dem Dachboden liegen.“",
        ], choix: ["Auf den Dachboden steigen"],
      },
      grenier: {
        titre: "Timos Dachboden", texte: [
          "Timo kletterte die Leiter zum Dachboden hinauf, die Lampe in der Hand. Pip saß auf seiner Schulter.",
          "Überall lag Staub. Da standen Koffer, ein alter Sessel und in einer Ecke eine große Holztruhe, verschlossen mit einer Schnalle aus Kupfer.",
        ], choix: ["Die Truhe öffnen", "Pip zu Hilfe rufen", "Leise wieder hinuntersteigen"],
      },
      carte: {
        titre: "Die leuchtende Karte", texte: [
          "Timo hob den Deckel der alten Truhe. Er quietschte so laut, dass Pip erschrak.",
          "Ganz unten, unter einer alten Decke, leuchtete eine Karte im Dunkeln.",
          "Timo hatte etwas Angst, aber er faltete sie vorsichtig auf. Auf dem Papier leuchtete ein blauer Weg!",
          "Der Weg führte durch den Wald bis zum glitzernden Fluss. Am Ende leuchtete ein kleiner gezeichneter Mond heller als alles andere.",
        ], choix: ["Dem blauen Weg folgen"],
      },
      pic: {
        titre: "Pip, das Eichhörnchen", texte: [
          "Pip kam angerannt, den Schwanz ganz buschig.",
          "„Timo! Geh nicht ohne mich hinunter, ich kenne die Truhe!“",
          "Pip sprang auf die Truhe und zog mit seinen kleinen Pfoten an der Schnalle. Der Deckel öffnete sich mit einem langen Quietschen.",
        ], choix: ["Die Truhe mit Pip öffnen"],
      },
      cuisine: {
        titre: "Die schlafende Küche", texte: [
          "Timo stieg auf Zehenspitzen die Leiter wieder hinunter. In der schlafenden Küche tickte die Uhr, und die Katze schnarchte neben dem Ofen.",
          "Auf dem Tisch standen eine brennende Laterne und ein kleiner Zettel: „Die Truhe wartet auf dich.“",
        ], choix: ["Wieder auf den Dachboden steigen"],
      },
      oree: {
        titre: "Der Waldrand", texte: [
          "Am Ende des Dorfes beginnt der Wald der Nacht. Dort sind die Bäume so hoch, dass man keinen Himmel mehr sieht.",
          "Auf der Karte teilt sich der blaue Weg: Ein verbotener Pfad steigt zu den Hügeln hinauf, und ein anderer Weg geht am Fluss entlang.",
        ], choix: ["Den verbotenen Pfad nehmen", "Am Fluss entlanggehen"],
      },
      yeux: {
        titre: "Augen im Dunkeln", texte: [
          "Der Pfad ist schmal und voller Wurzeln. Plötzlich leuchten über Timo zwei große gelbe Augen auf.",
          "Es ist eine alte Eule. „Seit hundert Jahren kommt hier keiner vorbei“, sagt sie. „Aber wenn du den Mondstein suchst, folge mir.“",
        ], choix: ["Der Eule folgen"],
      },
      pont: {
        titre: "Die Brücke aus Lianen", texte: [
          "Der Fluss glänzt unter dem Mond wie ein Spiegel. Eine Brücke aus Lianen schwankt von Ufer zu Ufer.",
          "Pip klammert sich an Timos Kragen. „Gehen wir rüber? Ich mag doch kein Wasser!“",
        ], choix: ["Über die Brücke gehen"],
      },
      reflet: {
        titre: "Das sprechende Spiegelbild", texte: [
          "Mitten auf der Brücke beugt Timo sich vor. Sein Spiegelbild im Wasser bewegt sich nicht wie er: Es winkt!",
          "„Der Mondstein wird unter dem Berg bewacht“, flüstert das Spiegelbild. „Geh durch die Höhlen, die singen.“",
        ], choix: ["Zu den Höhlen gehen"],
      },
      grotte: {
        titre: "Der Eingang der Höhlen", texte: [
          "Am Fuß des Berges öffnet sich eine Höhle wie ein großer Mund. Von drinnen kommt eine sanfte Musik, als würden Stimmen leise summen.",
          "Timo zögert. Aber Pip hat schon die Ohren gespitzt.",
        ], choix: ["Dem Gesang lauschen"],
      },
      cristaux: {
        titre: "Die Kristallhöhle", texte: [
          "Die Wände der Höhle sind voller blauer Kristalle. Wenn der Wind zwischen ihnen weht, singen sie.",
          "Hinten führt eine Steintreppe hinauf zu einem blassen Licht. Timo hält seine Karte fest: Er ist fast da.",
        ], choix: ["Die Treppe hinaufsteigen"],
        enigme: "Auf der letzten Stufe leuchten Buchstaben: „Zähle die Kristalle, die singen, dann findest du die Nummer des Geheimgangs.“",
      },
      secret: {
        titre: "Der Geheimgang", texte: [
          "Bravo, du hast richtig gezählt! Hinter dem größten Kristall öffnet sich eine Tür zu einem blauen Gang.",
          "Am Ende des Gangs entdeckt Timo eine Abkürzung: eine Wendeltreppe, die direkt hinauf ins Herz des Waldes führt.",
        ], choix: ["Die Wendeltreppe hinaufklettern"],
      },
      arbre: {
        titre: "Das Herz des Waldes", texte: [
          "Die Treppe endet im Herzen des Waldes, vor einem riesigen Baum. Zwischen seinen Wurzeln leuchtet schwach ein kleiner runder Stein.",
          "„Der Mondstein!“, ruft Pip. Doch da erhebt sich vor ihnen ein großer Schatten.",
        ], choix: ["Auf den Stein zugehen"],
      },
      gardien: {
        titre: "Der Hüter des Steins", texte: [
          "Es ist ein Hirsch, sein Geweih ist voller Moos und Sterne. Seine Augen sind sanft, seine Stimme ist tief.",
          "„Nur wer das Geheimnis des Waldes kennt, darf den Stein mitnehmen. Sag mir: Wodurch wird der Wald eigentlich blau?“",
        ], choix: ["„Das Mondlicht“ antworten", "Schnell davonlaufen"],
      },
      retour: {
        titre: "Die Rückkehr ins Dorf", texte: [
          "Der Hirsch neigt den Kopf. „Du hast dem Wald gut zugehört.“ Sanft schiebt er den Stein zu Timo hin.",
          "Als Timo mit dem Stein in den Händen ins Dorf kommt, werden die Bäume einer nach dem anderen wieder blau. Die ganze Nacht tanzen die Glühwürmchen um ihn.",
        ],
      },
      perdu: {
        titre: "Verirrt in der Nacht", texte: [
          "Timo rennt, ohne sich umzudrehen. Als er endlich anhält, erkennt er nichts wieder: Die Bäume sind grau, die Karte ist erloschen.",
          "Pip kuschelt sich an ihn. „Wir müssen wiederkommen, Timo. Der Wald wartet noch auf uns.“",
        ],
      },
    },
  },
  es: {
    parties: { village: "El pueblo de las raíces", foret: "El bosque de la noche", coeur: "El corazón del bosque" },
    chapitres: {
      fete: "La fiesta de las luciérnagas", coffre: "El viejo cofre", sentier: "El sendero prohibido", riviere: "El río de los reflejos",
      grottes: "Las grutas cantarinas", pierre: "La piedra de luna", gardien: "El guardián de la piedra",
    },
    scenes: {
      fete: {
        titre: "La fiesta del pueblo", texte: [
          "Esta noche, todo el pueblo de las raíces celebra las luciérnagas: hay farolillos en todas las ramas y los niños bailan junto a la hoguera.",
          "Teo levanta la vista. Las hojas del árbol gigante, siempre tan azules, se han vuelto grises en algunas partes. Sobre su hombro, la ardilla Pico tiembla.",
          "«Esto no es normal», murmura Pico. «¡El bosque pierde su color!»",
        ], choix: ["Ir a ver a la abuela Ama", "Subir al desván"],
      },
      conte: {
        titre: "El cuento de la abuela", texte: [
          "La abuela Ama está sentada junto al fuego, con una manta sobre las rodillas. Sonríe al ver llegar a Teo.",
          "«Hace mucho tiempo, una piedra de luna brillaba en el corazón del bosque. Gracias a ella, los árboles eran azules. Una noche desapareció. Tu abuelo tenía un mapa para encontrarla. Debe de estar todavía en su viejo cofre, en el desván».",
        ], choix: ["Subir al desván"],
      },
      grenier: {
        titre: "El desván de Teo", texte: [
          "Teo subió por la escalera del desván con su lámpara en la mano. Pico iba con él, sobre su hombro.",
          "Había polvo por todas partes, baúles, un viejo sillón y, en un rincón, un gran cofre de madera cerrado con una hebilla de cobre.",
        ], choix: ["Abrir el cofre", "Pedir ayuda a Pico", "Bajar sin hacer ruido"],
      },
      carte: {
        titre: "El mapa que brilla", texte: [
          "Teo levantó la tapa del viejo cofre. Chirrió tan fuerte que Pico dio un salto.",
          "En el fondo, bajo una manta vieja, un mapa brillaba en la oscuridad.",
          "Teo tenía un poco de miedo, pero lo desplegó despacio. ¡Un camino azul se encendía en el papel!",
          "El camino cruzaba el bosque hasta el río de los reflejos. Al final, una pequeña luna dibujada brillaba más fuerte que todo lo demás.",
        ], choix: ["Seguir el camino azul"],
      },
      pic: {
        titre: "La ardilla Pico", texte: [
          "Pico llegó corriendo, con la cola toda hinchada.",
          "«¡Teo! ¡No bajes sin mí, que conozco muy bien ese cofre!»",
          "Pico saltó sobre el cofre y tiró de la hebilla de cobre con sus patitas. La tapa se abrió con un largo y lento chirrido.",
        ], choix: ["Abrir el cofre con Pico"],
      },
      cuisine: {
        titre: "La cocina dormida", texte: [
          "Teo volvió a bajar la escalera de puntillas. En la cocina dormida, el reloj hacía tictac y el gato roncaba muy cerca de la estufa.",
          "Sobre la mesa, alguien había dejado un farol encendido y una notita: «El cofre te está esperando».",
        ], choix: ["Volver a subir al desván"],
      },
      oree: {
        titre: "El borde del bosque", texte: [
          "Al final del pueblo empieza el bosque de la noche. Allí los árboles son tan altos que ya no se ve el cielo.",
          "En el mapa, el camino azul se divide en dos: un sendero prohibido que sube hacia las colinas y un camino que va junto al río.",
        ], choix: ["Tomar el sendero prohibido", "Ir junto al río"],
      },
      yeux: {
        titre: "Unos ojos en la oscuridad", texte: [
          "El sendero es estrecho y con muchas raíces. De pronto, dos grandes ojos amarillos se encienden sobre Teo.",
          "Es un viejo búho. «Nadie ha pasado por aquí desde hace cien años», dice. «Pero si buscas la piedra de luna, sígueme».",
        ], choix: ["Seguir al búho"],
      },
      pont: {
        titre: "El puente de lianas", texte: [
          "El río brilla como un espejo bajo la luna. Un puente de lianas se balancea de una orilla a la otra.",
          "Pico se agarra al cuello de Teo. «¿Cruzamos? ¡A mí no me gusta nada el agua!»",
        ], choix: ["Cruzar el puente"],
      },
      reflet: {
        titre: "El reflejo que habla", texte: [
          "En medio del puente, Teo se asoma. En el agua, su reflejo no se mueve como él: ¡le está haciendo señas!",
          "«La piedra de luna está guardada bajo la montaña», susurra el reflejo. «Pasa por las grutas que cantan».",
        ], choix: ["Ir hacia las grutas"],
      },
      grotte: {
        titre: "La entrada de las grutas", texte: [
          "Al pie de la montaña, una gruta se abre como una gran boca. De su interior sale una música suave, como unas voces que tararean.",
          "Teo duda. Pico, en cambio, ya levanta las orejas.",
        ], choix: ["Escuchar el canto"],
      },
      cristaux: {
        titre: "La gruta de los cristales", texte: [
          "Las paredes de la gruta están cubiertas de cristales azules. Cuando el viento pasa entre ellos, cantan.",
          "Al fondo, una escalera de piedra sube hacia una luz pálida. Teo aprieta su mapa: ya casi ha llegado.",
        ], choix: ["Subir la escalera"],
        enigme: "En el último escalón brillan unas letras: «Cuenta los cristales que cantan y encontrarás el número del pasadizo secreto».",
      },
      secret: {
        titre: "El pasadizo secreto", texte: [
          "¡Bravo, has contado bien! Detrás del cristal más grande, una puerta se abre a un pasillo todo azul.",
          "Al final del pasillo, Teo descubre un atajo: una escalera de caracol que sube directa al corazón del bosque.",
        ], choix: ["Subir la escalera de caracol"],
      },
      arbre: {
        titre: "El corazón del bosque", texte: [
          "La escalera llega al corazón del bosque, ante un árbol inmenso. Entre sus raíces, una piedrecita redonda brilla débilmente.",
          "«¡La piedra de luna!», exclama Pico. Pero una gran sombra se alza ante ellos.",
        ], choix: ["Avanzar hacia la piedra"],
      },
      gardien: {
        titre: "El guardián de la piedra", texte: [
          "Es un ciervo con los cuernos llenos de musgo y de estrellas. Sus ojos son dulces, pero su voz es grave.",
          "«Solo quien conoce el secreto del bosque puede llevarse la piedra. Dime: ¿qué es lo que vuelve azul el bosque?»",
        ], choix: ["Responder «la luz de la luna»", "Huir corriendo"],
      },
      retour: {
        titre: "La vuelta al pueblo", texte: [
          "El ciervo inclina la cabeza. «Has escuchado bien al bosque». Empuja despacio la piedra hacia Teo.",
          "Cuando Teo vuelve al pueblo con la piedra en las manos, los árboles se ponen azules uno a uno. Toda la noche, las luciérnagas bailan a su alrededor.",
        ],
      },
      perdu: {
        titre: "Perdido en la noche", texte: [
          "Teo corre sin mirar atrás. Cuando por fin se detiene, ya no reconoce nada: los árboles están grises, el mapa se ha apagado.",
          "Pico se acurruca contra él. «Habrá que volver, Teo. El bosque todavía nos espera».",
        ],
      },
    },
  },
  it: {
    parties: { village: "Il villaggio delle radici", foret: "La foresta della notte", coeur: "Il cuore della foresta" },
    chapitres: {
      fete: "La festa delle lucciole", coffre: "Il vecchio baule", sentier: "Il sentiero proibito", riviere: "Il fiume dei riflessi",
      grottes: "Le grotte che cantano", pierre: "La pietra di luna", gardien: "Il guardiano della pietra",
    },
    scenes: {
      fete: {
        titre: "La festa al villaggio", texte: [
          "Stasera è la festa delle lucciole: nel villaggio delle radici le lanterne pendono dai rami e i bambini ballano intorno al grande fuoco.",
          "Teo alza gli occhi. Le foglie dell’albero gigante, di solito così blu, in alcuni punti sono diventate grigie. Sulla sua spalla, Pico lo scoiattolo trema.",
          "«Non è normale», mormora Pico. «La foresta perde il suo colore!»",
        ], choix: ["Andare da nonna Ama", "Salire in soffitta"],
      },
      conte: {
        titre: "Il racconto della nonna", texte: [
          "Nonna Ama è seduta vicino al fuoco, con una coperta sulle ginocchia. Sorride quando vede arrivare Teo.",
          "«Tanto tempo fa, una pietra di luna brillava nel cuore della foresta. Era lei a rendere blu gli alberi. Una sera è sparita. Tuo nonno aveva una mappa per ritrovarla. Dev’essere ancora nel suo vecchio baule, in soffitta».",
        ], choix: ["Salire in soffitta"],
      },
      grenier: {
        titre: "La soffitta di Teo", texte: [
          "Teo salì la scala della soffitta con la lampada in mano. Pico era con lui, seduto sulla sua spalla.",
          "C’era polvere dappertutto, c’erano vecchie valigie, una poltrona e, in un angolo, un grande baule di legno chiuso da una fibbia di rame.",
        ], choix: ["Aprire il baule", "Chiamare Pico in aiuto", "Scendere senza far rumore"],
      },
      carte: {
        titre: "La mappa che brilla", texte: [
          "Teo sollevò il coperchio del vecchio baule. Cigolò così forte che Pico saltò.",
          "In fondo, sotto una vecchia coperta, una mappa brillava nel buio.",
          "Teo aveva un po’ paura, ma la aprì piano piano. Un sentiero blu si accendeva sulla carta!",
          "Il sentiero attraversava la foresta fino al fiume dei riflessi. In fondo, una piccola luna disegnata brillava più forte di tutto il resto.",
        ], choix: ["Seguire il sentiero blu"],
      },
      pic: {
        titre: "Pico lo scoiattolo", texte: [
          "Pico arrivò di corsa, con la coda tutta gonfia.",
          "«Teo! Non scendere senza di me, io conosco quel baule!»",
          "Pico saltò sul baule e tirò la fibbia di rame con le sue zampette. Il coperchio si aprì con un cigolio lungo lungo.",
        ], choix: ["Aprire il baule con Pico"],
      },
      cuisine: {
        titre: "La cucina addormentata", texte: [
          "Teo ridiscese la scala in punta di piedi. Nella cucina addormentata l’orologio faceva tic tac e il gatto russava vicino alla stufa.",
          "Sul tavolo qualcuno aveva lasciato una lanterna accesa e un bigliettino: «Il baule ti aspetta».",
        ], choix: ["Risalire in soffitta"],
      },
      oree: {
        titre: "Ai margini della foresta", texte: [
          "In fondo al villaggio comincia la foresta della notte. Là gli alberi sono così alti che non si vede il cielo.",
          "Sulla mappa la strada blu si divide in due: un sentiero proibito che sale verso le colline e una stradina che costeggia il fiume.",
        ], choix: ["Prendere il sentiero proibito", "Seguire il fiume"],
      },
      yeux: {
        titre: "Gli occhi nel buio", texte: [
          "Il sentiero è stretto e pieno di radici. All’improvviso, due grandi occhi gialli si accendono sopra Teo.",
          "È un vecchio gufo. «Da cento anni nessuno passa più di qui», dice. «Ma se cerchi la pietra di luna, vieni con me».",
        ], choix: ["Seguire il gufo"],
      },
      pont: {
        titre: "Il ponte di liane", texte: [
          "Il fiume brilla come uno specchio sotto la luna. Un ponte di liane dondola da una riva all’altra.",
          "Pico si aggrappa al colletto di Teo. «Attraversiamo? A me l’acqua non piace!»",
        ], choix: ["Attraversare il ponte"],
      },
      reflet: {
        titre: "Il riflesso che parla", texte: [
          "In mezzo al ponte Teo si sporge. Nell’acqua il suo riflesso non si muove come lui: gli sta facendo un segno!",
          "«La pietra di luna è custodita sotto la montagna», sussurra il riflesso. «Passa per le grotte che cantano».",
        ], choix: ["Andare verso le grotte"],
      },
      grotte: {
        titre: "L’ingresso delle grotte", texte: [
          "Ai piedi della montagna una grotta si apre come una grande bocca. Da dentro esce una musica dolce, come di voci che canticchiano.",
          "Teo esita. Pico, invece, ha già le orecchie dritte.",
        ], choix: ["Ascoltare il canto"],
      },
      cristaux: {
        titre: "La grotta dei cristalli", texte: [
          "Le pareti della grotta sono coperte di cristalli blu. Quando il vento ci passa in mezzo, cantano.",
          "In fondo, una scala di pietra sale verso una luce pallida. Teo stringe la sua mappa: è quasi arrivato.",
        ], choix: ["Salire la scala"],
        enigme: "Sull’ultimo gradino brillano delle lettere: «Conta i cristalli che cantano e troverai il numero del passaggio segreto».",
      },
      secret: {
        titre: "Il passaggio segreto", texte: [
          "Bravo, hai contato bene! Dietro il cristallo più grande, una porta si apre su un corridoio tutto blu.",
          "In fondo al corridoio Teo scopre una scorciatoia: una scala a chiocciola che sale dritta al cuore della foresta.",
        ], choix: ["Salire la scala a chiocciola"],
      },
      arbre: {
        titre: "Il cuore della foresta", texte: [
          "La scala sbuca nel cuore della foresta, davanti a un albero immenso. Tra le sue radici, una piccola pietra rotonda brilla debolmente.",
          "«La pietra di luna!», esclama Pico. Ma una grande ombra si alza davanti a loro.",
        ], choix: ["Avvicinarsi alla pietra"],
      },
      gardien: {
        titre: "Il guardiano della pietra", texte: [
          "È un cervo con le corna coperte di muschio e di stelle. I suoi occhi sono dolci, ma la voce è profonda.",
          "«Solo chi conosce il segreto della foresta può portare via la pietra. Dimmi: che cosa rende così blu la foresta?»",
        ], choix: ["Rispondere «la luce della luna»", "Scappare di corsa"],
      },
      retour: {
        titre: "Il ritorno al villaggio", texte: [
          "Il cervo china la testa. «Hai ascoltato bene la foresta», dice. Poi spinge piano la pietra verso Teo.",
          "Quando Teo torna al villaggio con la pietra tra le mani, gli alberi ridiventano blu uno a uno. Per tutta la notte le lucciole ballano intorno a lui.",
        ],
      },
      perdu: {
        titre: "Perso nella notte", texte: [
          "Teo corre senza voltarsi. Quando finalmente si ferma, non riconosce più niente: gli alberi sono grigi, la mappa si è spenta.",
          "Pico si stringe a lui. «Bisognerà tornare, Teo. La foresta ci sta ancora aspettando».",
        ],
      },
    },
  },
};
const RECIT = selon(RECITS);

const titresDe = <C extends string>(o: Record<C, { titre: string }>) => Object.fromEntries(Object.entries<{ titre: string }>(o).map(([c, s]) => [c, s.titre])) as Record<C, string>;
/** Les titres, par clé : PARTIES.village, CHAPITRES.coffre, SCENES.carte */
export const PARTIES = RECIT.parties;
export const CHAPITRES = RECIT.chapitres;
export const SCENES = titresDe(RECIT.scenes);
/** Les paragraphes de chaque scène (sans coquille ni énigme), et les libellés de ses choix */
export const TEXTES = Object.fromEntries(Object.entries(RECIT.scenes).map(([c, s]) => [c, s.texte])) as Record<CleScene, string[]>;
export const CHOIX = Object.fromEntries(Object.entries(RECIT.scenes).map(([c, s]) => [c, s.choix ?? []])) as Record<CleScene, string[]>;
/** Les élèves de chaque chapitre ; ceux de « La rivière aux reflets » dans l'ordre des coches du tuto 4 */
export const ATTRIBUTIONS = Object.fromEntries(PLAN.flatMap((p) => p.chapitres.map((c) => [c.cle, c.eleves.map(eleve)]))) as Record<CleChapitre, string[]>;
/** Le visuel proposé de chaque chapitre, le même dans toutes les langues */
export const VISUELS = Object.fromEntries(PLAN.flatMap((p) => p.chapitres.map((c) => [c.cle, c.visuel]))) as Record<CleChapitre, string>;

// ——— Le livre (tutos 8 à 11) ———
/**
 * La coquille que l'enseignante corrige dans l'aperçu (tuto 8) : une lettre oubliée, au premier paragraphe du premier
 * passage (dans sa première phrase, hors du français). Mesuré hors de l'application, à la largeur de la copie et de l'aperçu
 * des captures françaises : le mot ne finit pas une ligne dans l'aperçu, et la correction ne déplace aucune ligne dans la copie,
 * même pendant la frappe (le mot raccourci d'une lettre à toutes) : il est dans la dernière ligne de son paragraphe, ou suivi d'un mot long.
 */
export const COQUILLE = selon({ fr: "brances", en: "brances", de: "Latenen", es: "oguera", it: "luciole" });
export const CORRIGE = selon({ fr: "branches", en: "branches", de: "Laternen", es: "hoguera", it: "lucciole" });
/** Le choix oublié par Rayan, qui ne mène nulle part (tuto 9) ; il se relie à SCENES.grotte, cherchée par RECHERCHE_DES_GROTTES */
export const OUBLIE = CHOIX.yeux[0];
export const RECHERCHE_DES_GROTTES = selon({ fr: "grottes", en: "caves", de: "Höhlen", es: "grutas", it: "grotte" });

export type Variante = {
  /** La coquille au premier passage (tuto 8) */
  coquille?: boolean;
  /** « Le passage secret » et l'énigme qui y mène (tutos 9 à 11) */
  passageSecret?: boolean;
  /** « Suivre le hibou » sans destination (tuto 9) */
  choixOublie?: boolean;
};

/** L'histoire entière, dans la langue de la capture */
export function histoire({ coquille = false, passageSecret = true, choixOublie = false }: Variante = {}): Partie[] {
  const scene = (s: SceneDuPlan): Scene => {
    const { titre, texte, choix = [], enigme } = RECIT.scenes[s.cle];
    const paragraphes = [
      ...texte.map((t, i) => (coquille && s.cle === "fete" && i === 0 ? t.replace(CORRIGE, COQUILLE) : t)),
      ...(passageSecret && enigme ? [enigme] : []),
    ];
    return {
      cle: s.cle, titre, eleve: eleve(s.eleve),
      ...(s.image ? { image: s.cle } : {}),
      texte: paragraphes,
      ...(s.vers.length ? { choix: s.vers.map((vers, i): [string, string | null] => [choix[i], choixOublie && s.cle === "yeux" ? null : vers]) } : { fin: true as const }),
    };
  };
  return PLAN.map((p) => ({
    titre: RECIT.parties[p.cle], visuel: p.visuel,
    chapitres: p.chapitres.map((c) => ({
      titre: RECIT.chapitres[c.cle], visuel: c.visuel, eleves: c.eleves.map(eleve),
      scenes: c.scenes.filter((s) => passageSecret || s.cle !== "secret").map(scene),
    })),
  }));
}
/** Tutos 10 et 11 */
export const HISTOIRE: Partie[] = histoire();
/** Tuto 9 */
export const HISTOIRE_A_VERIFIER: Partie[] = histoire({ choixOublie: true });
/** Tuto 8 */
export const HISTOIRE_A_RELIRE = histoire({ coquille: true, passageSecret: false }) as PartieReliee[];

/** La présentation du livre pour la bibliothèque, tapée dans la vidéo (tuto 11) */
export const PRESENTATION = selon({
  fr: "Une nuit, la forêt perd sa couleur bleue. Avec Pic l’écureuil, Timéo part retrouver la pierre de lune. À toi de choisir son chemin !",
  en: "One night, the forest loses its blue colour. With Pip the squirrel, Theo sets off to find the moonstone. It’s up to you to choose his path!",
  de: "Eines Nachts verliert der Wald sein Blau. Mit dem Eichhörnchen Pip sucht Timo den Mondstein. Und du entscheidest, welchen Weg er geht!",
  es: "Una noche, el bosque pierde su color azul. Con la ardilla Pico, Teo sale a buscar la piedra de luna. ¡Tú eliges su camino!",
  it: "Una notte la foresta perde il suo colore blu. Con Pico lo scoiattolo, Teo va a cercare la pietra di luna. Scegli tu la sua strada!",
});

// ——— La Préparation (tuto 3, reprise par tous les suivants) ———
export const UNIVERS = selon({
  fr: "Une immense forêt dont les arbres deviennent bleus la nuit. Au cœur de la forêt, un village caché sous les racines d’un arbre géant.",
  en: "A vast forest whose trees turn blue at night. In the heart of the forest, a village hidden under the roots of a giant tree.",
  de: "Ein riesiger Wald, dessen Bäume nachts blau werden. Mitten im Wald liegt ein Dorf, versteckt unter den Wurzeln eines Riesenbaums.",
  es: "Un inmenso bosque cuyos árboles se vuelven azules de noche. En el corazón del bosque, un pueblo escondido bajo las raíces de un árbol gigante.",
  it: "Un’immensa foresta dove di notte gli alberi diventano blu. Nel cuore della foresta, un villaggio nascosto sotto le radici di un albero gigante.",
});
export const ENJEU = selon({
  fr: "Retrouver la pierre de lune avant la fin de l’hiver. Sans elle, la forêt perdra sa couleur bleue et le village sera découvert.",
  en: "Find the moonstone before winter ends. Without it, the forest will lose its blue colour and the village will be discovered.",
  de: "Den Mondstein finden, bevor der Winter zu Ende geht. Ohne ihn verliert der Wald sein Blau, und das Dorf wird entdeckt.",
  es: "Encontrar la piedra de luna antes de que acabe el invierno. Sin ella, el bosque perderá su color azul y descubrirán el pueblo.",
  it: "Ritrovare la pietra di luna prima che finisca l’inverno. Senza di lei, la foresta perderà il suo blu e il villaggio sarà scoperto.",
});
export const DESCRIPTION_DU_HEROS = selon({
  fr: "Timéo, 10 ans, vit au village des racines. Curieux et courageux, mais il a peur du noir. Son ami : Pic, un écureuil qui parle.",
  en: "Theo, aged 10, lives in the village of roots. Curious and brave, but he’s afraid of the dark. His friend: Pip, a talking squirrel.",
  de: "Timo, 10 Jahre, lebt im Wurzeldorf. Neugierig und mutig, aber er hat Angst im Dunkeln. Sein Freund: Pip, ein sprechendes Eichhörnchen.",
  es: "Teo, 10 años, vive en el pueblo de las raíces. Curioso y valiente, pero le da miedo la oscuridad. Su amigo: Pico, una ardilla que habla.",
  it: "Teo, 10 anni, vive nel villaggio delle radici. Curioso e coraggioso, ma ha paura del buio. Il suo amico: Pico, uno scoiattolo che parla.",
});
/** Le début de la description du héros et de l'enjeu : ce que le tuto 3 attend à l'écran */
export const DEBUT_DU_HEROS = selon({ fr: "Timéo, 10 ans", en: "Theo, aged 10", de: "Timo, 10 Jahre", es: "Teo, 10 años", it: "Teo, 10 anni" });
export const DEBUT_DE_L_ENJEU = selon({ fr: "Retrouver la pierre de lune", en: "Find the moonstone", de: "Den Mondstein finden", es: "Encontrar la piedra de luna", it: "Ritrovare la pietra di luna" });

/** Les idées de la classe pour l'Univers, dans l'ordre où l'enseignant les note (les deux premières retenues, la dernière écartée) */
export const IDEES = selon({
  fr: [
    "Une forêt où les arbres deviennent bleus la nuit", "Un village caché sous les racines d’un arbre géant",
    "Il y a très longtemps, sans électricité", "Les animaux de la forêt savent parler", "Une ville avec des voitures volantes",
  ],
  en: ["A forest where the trees turn blue at night", "A village hidden under the roots of a giant tree", "A very long time ago, with no electricity", "The animals in the forest can talk", "A city with flying cars"],
  de: ["Ein Wald, in dem die Bäume nachts blau werden", "Ein Dorf unter den Wurzeln eines Riesenbaums", "Vor sehr langer Zeit, ganz ohne Strom", "Die Tiere im Wald können sprechen", "Eine Stadt mit fliegenden Autos"],
  es: ["Un bosque donde los árboles son azules de noche", "Un pueblo escondido bajo las raíces de un árbol gigante", "Hace mucho tiempo, sin electricidad", "Los animales del bosque saben hablar", "Una ciudad con coches voladores"],
  it: ["Una foresta dove di notte gli alberi diventano blu", "Un villaggio sotto le radici di un albero gigante", "Tanto tempo fa, senza elettricità", "Gli animali della foresta sanno parlare", "Una città con le macchine volanti"],
});
/** « Nous retenons… », pour l'Univers */
export const RETENONS = selon({
  fr: "Une immense forêt dont les arbres deviennent bleus la nuit. Au cœur de la forêt, un village caché sous les racines d’un arbre géant. La règle : ne jamais quitter le sentier après le coucher du soleil.",
  en: "A vast forest whose trees turn blue at night. In the heart of the forest, a village hidden under the roots of a giant tree. There is one rule: you must never leave the path after the sun has gone down.",
  de: "Ein riesiger Wald, dessen Bäume nachts blau werden. Mitten im Wald liegt ein Dorf, versteckt unter den Wurzeln eines Riesenbaums. Die Regel: nach Sonnenuntergang nie den Pfad verlassen.",
  es: "Un inmenso bosque cuyos árboles se vuelven azules de noche. En el corazón del bosque, un pueblo escondido bajo las raíces de un árbol gigante. La regla: no salir nunca del sendero después de la puesta de sol.",
  it: "Un’immensa foresta dove di notte gli alberi diventano blu. Nel cuore della foresta, un villaggio nascosto sotto le radici di un albero gigante. La regola: non lasciare mai il sentiero dopo il tramonto del sole.",
});
/**
 * Le premier mot qui ne tient plus sur la troisième ligne du champ « Nous retenons… » (tuto 3, « retenons-agrandi ») : mesuré
 * en français ; dans les autres langues, le mot au même endroit du texte, à vérifier sur la capture.
 */
export const RETENONS_MOT_DE_LA_LIGNE_4 = selon({ fr: "après", en: "after", de: "verlassen", es: "después", it: "dopo" });

export type EtatDePiste = "retenue" | "discuter" | "ecartee";
/** Les idées des autres étapes, semées au saut du temps (tuto 3) */
export const PISTES = selon<Record<"personnages" | "enjeu" | "etapes", [string, EtatDePiste][]>>({
  fr: {
    personnages: [["Un garçon de 10 ans, Timéo", "retenue"], ["Il a peur du noir", "retenue"], ["Un écureuil qui parle l’accompagne", "retenue"], ["Il a une sœur jumelle", "discuter"]],
    enjeu: [["La pierre de lune a disparu", "retenue"], ["Si la forêt perd sa couleur, le village sera découvert", "retenue"], ["Un sorcier veut la pierre", "discuter"]],
    etapes: [["Timéo trouve une carte dans un vieux coffre", "retenue"], ["Deux chemins : la rivière ou les grottes", "retenue"], ["Plusieurs fins possibles", "discuter"]],
  },
  en: {
    personnages: [["A 10-year-old boy, Theo", "retenue"], ["He’s afraid of the dark", "retenue"], ["A talking squirrel goes with him", "retenue"], ["He has a twin sister", "discuter"]],
    enjeu: [["The moonstone has disappeared", "retenue"], ["If the forest loses its colour, the village will be found", "retenue"], ["A wizard wants the stone", "discuter"]],
    etapes: [["Theo finds a map in an old chest", "retenue"], ["Two paths: the river or the caves", "retenue"], ["Several possible endings", "discuter"]],
  },
  de: {
    personnages: [["Ein Junge, 10 Jahre alt: Timo", "retenue"], ["Er hat Angst im Dunkeln", "retenue"], ["Ein sprechendes Eichhörnchen begleitet ihn", "retenue"], ["Er hat eine Zwillingsschwester", "discuter"]],
    enjeu: [["Der Mondstein ist verschwunden", "retenue"], ["Verliert der Wald seine Farbe, wird das Dorf entdeckt", "retenue"], ["Ein Zauberer will den Stein haben", "discuter"]],
    etapes: [["Timo findet eine Karte in einer alten Truhe", "retenue"], ["Zwei Wege: der Fluss oder die Höhlen", "retenue"], ["Mehrere Enden sind möglich", "discuter"]],
  },
  es: {
    personnages: [["Un niño de 10 años, Teo", "retenue"], ["Le da miedo la oscuridad", "retenue"], ["Lo acompaña una ardilla que habla", "retenue"], ["Tiene una hermana gemela", "discuter"]],
    enjeu: [["La piedra de luna ha desaparecido", "retenue"], ["Si el bosque pierde su color, descubrirán el pueblo", "retenue"], ["Un brujo quiere la piedra", "discuter"]],
    etapes: [["Teo encuentra un mapa en un viejo cofre", "retenue"], ["Dos caminos: el río o las grutas", "retenue"], ["Varios finales posibles", "discuter"]],
  },
  it: {
    personnages: [["Un bambino di 10 anni, Teo", "retenue"], ["Ha paura del buio", "retenue"], ["Lo accompagna uno scoiattolo che parla", "retenue"], ["Ha una sorella gemella", "discuter"]],
    enjeu: [["La pietra di luna è sparita", "retenue"], ["Se la foresta perde il colore, il villaggio sarà scoperto", "retenue"], ["Uno stregone vuole la pietra", "discuter"]],
    etapes: [["Teo trova una mappa in un vecchio baule", "retenue"], ["Due strade: il fiume o le grotte", "retenue"], ["Più finali possibili", "discuter"]],
  },
});
/** La description des deux premières parties (tuto 3) */
export const DESCRIPTIONS_DES_PARTIES = selon({
  fr: { village: "Des maisons creusées dans les racines, éclairées par des lucioles.", foret: "Des arbres bleus, des sentiers qui bougent, des bruits étranges." },
  en: { village: "Houses carved out of the roots and lit up by fireflies.", foret: "Blue trees, paths that keep moving and strange noises." },
  de: { village: "In die Wurzeln gegrabene Häuser, von Glühwürmchen erhellt.", foret: "Blaue Bäume, Pfade, die sich bewegen, seltsame Geräusche." },
  es: { village: "Casas excavadas en las raíces e iluminadas por luciérnagas.", foret: "Árboles azules, senderos que se mueven, ruidos extraños." },
  it: { village: "Case scavate nelle radici e illuminate dalle lucciole.", foret: "Alberi blu, sentieri che si muovono, rumori strani." },
});

// ——— Parties et chapitres (tuto 4) ———
/** Le résumé de « La rivière aux reflets », tapé en deux fois devant la caméra */
export const RESUME_DE_LA_RIVIERE = selon<[string, string]>({
  fr: ["Une rivière qui brille sous la lune.", " Ses reflets montrent des chemins qui n’existent pas."],
  en: ["A river that shines in the moonlight.", " Its reflections show paths that don’t exist."],
  de: ["Ein Fluss, der im Mondlicht glitzert.", " Er spiegelt Wege, die es gar nicht gibt."],
  es: ["Un río que brilla a la luz de la luna.", " Sus reflejos muestran caminos que no existen."],
  it: ["Un fiume che brilla sotto la luna.", " I suoi riflessi mostrano strade che non esistono."],
});
/** Ce qui se tape dans « Chercher un visuel » ; le bouton à cliquer est L("Rivière") */
export const VISUEL_CHERCHE = selon({ fr: "rivière", en: "river", de: "Fluss", es: "río", it: "fiume" });

// ——— Le chapitre « Le vieux coffre » (tutos 5 à 7, aides-ia) ———
/** Ses quatre scènes, dans l'ordre */
export const SCENES_DU_COFFRE = [SCENES.grenier, SCENES.carte, SCENES.pic, SCENES.cuisine];
/** Les chemins construits au tuto 5 : deux choix filmés, un pendant le saut du temps, et le lien tiré */
export const CHOIX_DU_GRENIER = [
  { action: CHOIX.grenier[0], titre: SCENES.carte },
  { action: CHOIX.grenier[1], titre: SCENES.pic },
];
export const CHOIX_DU_SAUT = { action: CHOIX.grenier[2], titre: SCENES.cuisine };
export const LIEN_DE_PIC = { de: SCENES.pic, vers: SCENES.carte, action: CHOIX.pic[0] };

/** La consigne de « La carte qui brille », ligne après ligne (tuto 6) ; d'une traite, CONSIGNES.carte */
export const CONSIGNE = selon<string[]>({
  fr: ["Timéo ouvre le vieux coffre du grenier.", " Raconte ce qu’il trouve au fond\u00a0: une carte qui brille dans le noir.", " Que montre-t-elle\u00a0?"],
  en: ["Theo opens the old chest in the attic.", " Tell us what he finds at the bottom: a map glowing in the dark.", " What does it show?"],
  de: ["Timo öffnet die alte Truhe auf dem Dachboden.", " Erzähle, was er ganz unten findet: eine Karte, die im Dunkeln leuchtet.", " Was zeigt sie?"],
  es: ["Teo abre el viejo cofre del desván.", " Cuenta lo que encuentra en el fondo: un mapa que brilla en la oscuridad.", " ¿Qué muestra?"],
  it: ["Teo apre il vecchio baule in soffitta.", " Racconta che cosa trova in fondo: una mappa che brilla nel buio.", " Che cosa mostra?"],
});
type SceneDuCoffre = "grenier" | "carte" | "pic" | "cuisine";
/** Les consignes des quatre scènes du coffre, par clé (tuto 6) */
export const CONSIGNES: Record<SceneDuCoffre, string> = {
  carte: CONSIGNE.join(""),
  ...selon({
    fr: {
      grenier: "Timéo monte au grenier avec Pic. Décris le grenier\u00a0: la poussière, les vieux objets, et le coffre dans un coin.",
      pic: "Timéo appelle Pic. L’écureuil arrive en courant\u00a0: que dit-il à Timéo\u00a0?",
      cuisine: "Timéo redescend sans faire de bruit. Raconte la cuisine endormie, la nuit.",
    },
    en: {
      grenier: "Theo goes up to the attic with Pip. Describe the attic: the dust, the old things, and the chest in a corner.",
      pic: "Theo calls Pip. The squirrel comes running: what does he say to Theo?",
      cuisine: "Theo goes back down without a sound. Describe the sleeping kitchen at night.",
    },
    de: {
      grenier: "Timo steigt mit Pip auf den Dachboden. Beschreibe ihn: den Staub, die alten Sachen und die Truhe in einer Ecke.",
      pic: "Timo ruft Pip. Das Eichhörnchen kommt angerannt: Was sagt es zu Timo?",
      cuisine: "Timo steigt leise wieder hinunter. Erzähle von der schlafenden Küche bei Nacht.",
    },
    es: {
      grenier: "Teo sube al desván con Pico. Describe el desván: el polvo, los objetos viejos y el cofre en un rincón.",
      pic: "Teo llama a Pico. La ardilla llega corriendo: ¿qué le dice a Teo?",
      cuisine: "Teo vuelve a bajar sin hacer ruido. Describe la cocina dormida, de noche.",
    },
    it: {
      grenier: "Teo sale in soffitta con Pico. Descrivi la soffitta: la polvere, gli oggetti vecchi e il baule in un angolo.",
      pic: "Teo chiama Pico. Lo scoiattolo arriva di corsa: che cosa dice a Teo?",
      cuisine: "Teo ridiscende senza far rumore. Racconta la cucina addormentata, di notte.",
    },
  }),
};
/** Les mêmes, aux espaces ordinaires (tuto 7, aides-ia) */
export const CONSIGNES_SEMEES = Object.fromEntries(Object.entries(CONSIGNES).map(([c, texte]) => [c, ordinaire(texte)])) as Record<SceneDuCoffre, string>;
/** La liste de vérification de « La carte qui brille » */
export const LISTE = selon<string[]>({
  fr: ["décrire le coffre et la carte", "dire ce que ressent Timéo", "les majuscules et les points"],
  en: ["describe the chest and the map", "say how Theo feels", "capital letters and full stops"],
  de: ["die Truhe und die Karte beschreiben", "sagen, was Timo fühlt", "Großschreibung und Punkte"],
  es: ["describir el cofre y el mapa", "decir lo que siente Teo", "las mayúsculas y los puntos"],
  it: ["descrivere il baule e la mappa", "dire che cosa prova Teo", "le maiuscole e i punti"],
});

/** Le texte que Sacha écrit devant la caméra (tuto 6) : celui du livre, le deuxième paragraphe à part, sans le quatrième */
export const TEXTE_ECRIT_PAR_SACHA = [
  TEXTES.carte[0],
  selon({
    fr: "Au fond, sous une couverture pleine de poussière, une carte brillait dans le noir.",
    en: "At the bottom, under a blanket covered in dust, a map glowed in the dark.",
    de: "Ganz unten, unter einer Decke voller Staub, leuchtete eine Karte im Dunkeln.",
    es: "En el fondo, bajo una manta llena de polvo, un mapa brillaba en la oscuridad.",
    it: "In fondo, sotto una coperta piena di polvere, una mappa brillava nel buio.",
  }),
  TEXTES.carte[2],
];
/** Tuto 7 : la faute d'élève que l'enseignante corrige dans le texte remis (une faute courante dans la langue) */
export const FAUTE_DE_SACHA = selon({ fr: "brillé", en: "glowd", de: "läuchtete", es: "brillava", it: "brilava" });
export const FAUTE_CORRIGEE = selon({ fr: "brillait", en: "glowed", de: "leuchtete", es: "brillaba", it: "brillava" });
/** Le texte corrigé de Sacha, ses quatre paragraphes (aides-ia) */
export const TEXTE_DE_SACHA = TEXTES.carte.map(ordinaire);
/** Le texte remis par Sacha (tuto 7), avec sa faute */
export const TEXTE_REMIS_PAR_SACHA = [TEXTE_DE_SACHA[0], TEXTE_DE_SACHA[1].replace(FAUTE_CORRIGEE, FAUTE_DE_SACHA), TEXTE_DE_SACHA[2]];
/** Ce que Sacha ajoute après la remarque, et ses premiers mots (la place du paragraphe à l'écran) */
export const AJOUT_DE_SACHA = TEXTES.carte[3];
export const DEBUT_DE_L_AJOUT = selon({ fr: "Le chemin traversait", en: "The path ran", de: "Der Weg führte", es: "El camino cruzaba", it: "Il sentiero attraversava" });
/** La remarque, en deux morceaux (le champ passe à la ligne de lui-même) ; la place de la coupe est à vérifier sur la capture */
export const REMARQUE = selon<[string, string]>({
  fr: ["Bravo pour ton début ! Raconte aussi ce que montre", " la carte : où mène le chemin bleu ?"],
  en: ["Well done, a great start! Tell us what the map", " shows too: where does the blue path lead?"],
  de: ["Ein toller Anfang! Erzähle auch, was die Karte", " zeigt: Wohin führt der blaue Weg?"],
  es: ["¡Muy buen comienzo! Cuenta también qué muestra", " el mapa: ¿adónde lleva el camino azul?"],
  it: ["Ottimo inizio! Racconta anche che cosa mostra", " la mappa: dove porta il sentiero blu?"],
});
/** Tuto 7 : la scène de Yanis, la suivante à valider, et celle que Léna écrit encore */
export const TEXTE_DE_YANIS = TEXTES.pic.slice(0, 2).map(ordinaire);
export const TEXTE_DE_LENA = TEXTES.grenier.slice(0, 1);

// ——— Les aides de l'IA (aides-ia) ———
export const SCENE_DE_LA_RIVIERE = selon({ fr: "Au bord de la rivière", en: "On the river bank", de: "Am Flussufer", es: "A la orilla del río", it: "In riva al fiume" });
/** La phrase dictée, approximative exprès (SCRIPT.md) ; tapée si la dictée ne se capture pas */
export const DICTEE = selon({
  fr: "Timéo et Pic arrivent à la rivière. Ils veulent traverser. Ça se passe la nuit.",
  en: "Theo and Pip get to the river. They want to cross it. It all happens at night.",
  de: "Timo und Pip kommen an den Fluss. Sie wollen rüber. Das Ganze spielt nachts.",
  es: "Teo y Pico llegan al río. Quieren cruzar al otro lado. Todo pasa de noche.",
  it: "Teo e Pico arrivano al fiume. Vogliono attraversarlo. Succede tutto di notte.",
});
export const DEMANDE = selon({ fr: "Ajoute trois choix.", en: "Add three choices.", de: "Füge drei Entscheidungen hinzu.", es: "Añade tres opciones.", it: "Aggiungi tre scelte." });
/** « Vous pouvez l'ajuster » : un verbe de la consigne proposée remplacé par un autre, selon ce que l'IA a écrit (le premier trouvé) */
export const RETOUCHES = selon<[string, string][]>({
  fr: [["explique", "imagine"], ["Explique", "Imagine"], ["dis", "imagine"], ["Dis", "Imagine"], ["raconte", "imagine"], ["Raconte", "Imagine"], ["passe", "produit"]],
  en: [["explain", "imagine"], ["Explain", "Imagine"], ["describe", "imagine"], ["Describe", "Imagine"], ["Write(?= what| how)", "Imagine"], ["Say(?= what| how)", "Imagine"], ["Tell(?= what| how)", "Imagine"], ["see", "notice"], ["happens", "follows"], ["want", "hope"]],
  de: [["erkläre", "überlege"], ["Erkläre", "Überlege"], ["passiert", "geschieht"], ["beschreibe", "erzähle"], ["Beschreibe", "Schildere"], ["Erzähle(?=,? was|,? wie)", "Schildere"], ["erzähle(?=,? was|,? wie)", "schildere"], ["Erzähl(?=,? was|,? wie)", "Schildere"], ["sehen", "entdecken"], ["wollen", "möchten"]],
  es: [["explica", "imagina"], ["Explica", "Imagina"], ["cuenta", "imagina"], ["Cuenta", "Imagina"], ["describe", "imagina"], ["Describe", "Imagina"], ["pasa", "ocurre"], ["Cuéntanos", "Imagina"], ["Descríbenos", "Imagina"], ["ven", "descubren"], ["cruzar", "atravesar"]],
  it: [["spiega", "immagina"], ["Spiega", "Immagina"], ["racconta", "immagina"], ["Racconta", "Immagina"], ["descrivi", "immagina"], ["Descrivi", "Immagina"], ["succede", "accade"], ["Raccontaci", "Immagina"], ["Descrivici", "Immagina"], ["vedono", "scoprono"], ["vogliono", "desiderano"]],
});
/** Le texte d'Inès, inventé, avec ses fautes d'orthographe (sept, huit avec « si il » en français) ; phrase après phrase */
export const TEXTE_D_INES = selon<string[]>({
  fr: [
    "Timéo et Pic arrive au bord de la rivière.",
    " L’eau brille comme si il y avait des étoile dedans.",
    " Pic a peur de tombé, il s’acroche au pull de Timéo.",
    " De l’autre coté, on voit le chemin bleu qui continu entre les arbres.",
    " Timéo cherche un moyen de traversé.",
  ],
  en: [
    "Theo and Pip arive at the edge of the river.",
    " The water sparkels as if it was full of stars.",
    " Pip is scared of faling, so he holds on tite to Theo’s jumper.",
    " On the other side, you can see the blue path that gos on betwen the trees.",
    " Theo looks for a way to get acros.",
  ],
  de: [
    "Timo und Pip komen an das Ufer vom Fluss.",
    " Das Waser glänzt, als wären Sterne darin.",
    " Pip hat Angst zu falen, er hält sich an Timos Puli fest.",
    " Auf der anderen Seite siet man den blauen Weg, der zwichen den Bäumen weitergeht.",
    " Timo überlegt, wie sie rüber könen.",
  ],
  es: [
    "Teo y Pico yegan a la orilla del río.",
    " El agua brilla como si ubiera estrellas dentro.",
    " Pico tiene miedo de caerse y se agara al jersey de Teo.",
    " Al otro lado se be el camino azul, que sige entre los arboles.",
    " Teo no sabe cómo ba a cruzar.",
  ],
  it: [
    "Teo e Pico arivano in riva al fiume.",
    " L’acqua brilla come se dentro ci fossero le stele.",
    " Pico a paura di cadere e si agrappa alla maglia di Teo.",
    " Dal’altra parte si vede il sentiero blu che continua tra gli alberi.",
    " Teo cerca un modo per atraversare, ma cè tanta acqua.",
  ],
});
/** Ses premiers mots, pour vérifier que la frappe entre dans la copie */
export const DEBUT_DU_TEXTE_D_INES = selon({ fr: "Timéo et Pic arrive", en: "Theo and Pip arive", de: "Timo und Pip komen", es: "Teo y Pico yegan", it: "Teo e Pico arivano" });
/** En IA simulée, la correction ne connaît que quelques fautes de chaque langue : cette phrase de plus, pour la mise au point seulement */
export const PHRASE_POUR_L_IA_SIMULEE = selon({
  fr: " Soudin, la grote ouvri ses pied.", en: " He runned with his lanturn becuase he was late.", de: " Er gehte mit der Laterme, die Vögel fligen.",
  es: " Salio del arbol, sabe aser fuego.", it: " Beve aqua perche fa caldo, di piu.",
});
/** Le changement refusé puis rétabli devant la caméra : le premier qui touche ceci, sinon le dernier */
export const CHANGEMENT_REFUSE = selon({ fr: /si il|s[’']il/, en: /tite|tight/, de: /Puli|Pulli/, es: /«ba»/, it: /cè|c[’']è/ });
/** Les deux personnages, leur fiche visuelle et leur portrait (video/aides-ia/portraits/<cle>) */
export const PERSONNAGES = selon<{ cle: "timeo" | "pic"; nom: string; autres_noms: string[]; heros: boolean; description: string; fiche: string }[]>({
  fr: [
    {
      cle: "timeo", nom: "Timéo", autres_noms: [], heros: true,
      description: "Timéo, 10 ans, vit au village des racines. Curieux et courageux, mais il a peur du noir.",
      fiche: "Garçon de dix ans, cheveux bruns en bataille, yeux noisette, taches de rousseur. Pull vert sapin un peu trop grand, pantalon brun, bottines. Un petit sac à dos rouge sur le dos, une petite lanterne à la main.",
    },
    {
      cle: "pic", nom: "Pic", autres_noms: ["l’écureuil"], heros: false,
      description: "Pic, un écureuil qui parle, l’ami de Timéo. Bavard, prudent, toujours perché sur son épaule.",
      fiche: "Petit écureuil roux au ventre crème, grande queue touffue, oreilles à pinceaux, yeux noirs brillants. Un foulard bleu noué autour du cou.",
    },
  ],
  en: [
    {
      cle: "timeo", nom: "Theo", autres_noms: [], heros: true,
      description: "Theo, aged 10, lives in the village of roots. Curious and brave, but he’s afraid of the dark.",
      fiche: "Ten-year-old boy, tousled brown hair, hazel eyes, freckles. Fir-green jumper, a little too big, brown trousers, ankle boots. A small red rucksack on his back, a small lantern in his hand.",
    },
    {
      cle: "pic", nom: "Pip", autres_noms: ["the squirrel"], heros: false,
      description: "Pip, a talking squirrel, is Theo’s friend. Chatty, careful, always perched on his shoulder.",
      fiche: "Small red squirrel with a cream belly, big bushy tail, tufted ears, shiny black eyes. A blue scarf tied around his neck.",
    },
  ],
  de: [
    {
      cle: "timeo", nom: "Timo", autres_noms: [], heros: true,
      description: "Timo, 10 Jahre, lebt im Wurzeldorf. Neugierig und mutig, aber er hat Angst im Dunkeln.",
      fiche: "Zehnjähriger Junge, zerzaustes braunes Haar, haselnussbraune Augen, Sommersprossen. Tannengrüner, etwas zu großer Pulli, braune Hose, Stiefeletten. Ein kleiner roter Rucksack auf dem Rücken, eine kleine Laterne in der Hand.",
    },
    {
      cle: "pic", nom: "Pip", autres_noms: ["das Eichhörnchen"], heros: false,
      description: "Pip, ein sprechendes Eichhörnchen, Timos Freund. Er redet viel, ist vorsichtig und sitzt immer auf Timos Schulter.",
      fiche: "Kleines rotes Eichhörnchen mit cremefarbenem Bauch, großer buschiger Schwanz, Pinselohren, glänzende schwarze Augen. Ein blaues Tuch um den Hals geknotet.",
    },
  ],
  es: [
    {
      cle: "timeo", nom: "Teo", autres_noms: [], heros: true,
      description: "Teo, 10 años, vive en el pueblo de las raíces. Curioso y valiente, pero le da miedo la oscuridad.",
      fiche: "Niño de diez años, pelo castaño revuelto, ojos color avellana, pecas. Jersey verde abeto un poco grande, pantalón marrón, botines. Una pequeña mochila roja a la espalda, un pequeño farol en la mano.",
    },
    {
      cle: "pic", nom: "Pico", autres_noms: ["la ardilla"], heros: false,
      description: "Pico, una ardilla que habla, es amigo de Teo. Charlatán, prudente, siempre sobre su hombro.",
      fiche: "Pequeña ardilla roja de vientre color crema, cola grande y tupida, orejas con penachos, ojos negros brillantes. Un pañuelo azul anudado al cuello.",
    },
  ],
  it: [
    {
      cle: "timeo", nom: "Teo", autres_noms: [], heros: true,
      description: "Teo, 10 anni, vive nel villaggio delle radici. Curioso e coraggioso, ma ha paura del buio.",
      fiche: "Bambino di dieci anni, capelli castani spettinati, occhi nocciola, lentiggini. Maglione verde abete un po’ troppo grande, pantaloni marroni, stivaletti. Un piccolo zaino rosso sulle spalle, una piccola lanterna in mano.",
    },
    {
      cle: "pic", nom: "Pico", autres_noms: ["lo scoiattolo"], heros: false,
      description: "Pico, uno scoiattolo che parla, è l’amico di Teo. Chiacchierone, prudente, sempre sulla sua spalla.",
      fiche: "Piccolo scoiattolo rosso con la pancia color crema, grande coda folta, orecchie a pennello, occhi neri lucenti. Un fazzoletto blu annodato al collo.",
    },
  ],
});
