/**
 * La page de l'auteur seul (F14-AC76), jamais mise en avant, limitée au livre-jeu ; mot-clé « créer un livre dont vous
 * êtes le héros », « histoire interactive » en appui.
 */
export const auteurSeul = {
  // Le titre d'onglet porte le mot-clé tel qu'il se cherche ; le grand titre le dit comme on le dirait
  titre: "Créer un livre dont vous êtes le héros, seul",
  grandTitre: "Créer seul son livre dont vous êtes le héros",
  description: "Écrivez seul votre livre dont vous êtes le héros, une histoire interactive à imprimer : l’outil tient les chemins, numérote les passages et compose le PDF.",
  chapeau: "Vous écrivez l’histoire ; l’application tient les chemins, numérote les passages et compose le livre à imprimer.",
  /** Le libellé du lien au pied des pages publiques */
  lien: "Écrire seul un livre-jeu",
  creerUnCompte: "Créer un compte",
  gravure: "Gravure à l’encre : le pont promenade d’un paquebot, la nuit, dans le brouillard, un pardessus abandonné sur une chaise longue",
  /** Les trois temps, du plan au livre, chacun avec sa capture */
  temps: [
    {
      titre: "Dessiner les chemins",
      phrase: "Dans « Chemins », chaque scène est une carte et chaque choix un onglet dessous : vous voyez où mène chaque chemin, et ce qui reste sans suite.",
      alt: "La vue « Chemins » d’un polar en mer : le départ sur le pont promenade et ses trois choix en onglets, qui mènent au commandant, aux poches du pardessus et à la cabine A-24.",
    },
    {
      titre: "Écrire les scènes",
      phrase: "Vous écrivez chaque scène et posez ses choix dans le texte. Objets, feuille d’aventure et jets de dé s’ajoutent si votre livre en a.",
      alt: "Une scène en cours d’écriture : le passager disparu, retrouvé sous la suie en tenue de chauffeur, puis deux choix, « Le conduire au commandant » et « Garder son secret », chacun avec son numéro.",
    },
    {
      titre: "Composer le livre",
      phrase: "L’application vérifie que chaque chemin mène quelque part, numérote les passages et compose le PDF au format A5. Un lien le donne aussi à lire en ligne.",
      alt: "Une double page du livre composé : les passages 1 à 4, leurs choix numérotés, une fin, et l’illustration à l’encre d’une cabine de paquebot en désordre.",
    },
  ],
  ia: {
    titre: "Avec l’aide de l’IA, si vous le voulez",
    aides: [
      { nom: "Proposer la suite", phrase: "Dans « Chemins », dites ce qui manque : l’IA dessine plusieurs scènes et leurs choix, en pointillé, et vous gardez ce qui vous plaît." },
      { nom: "Des idées de choix", phrase: "Pour une scène où vous ne savez pas quoi offrir au lecteur." },
      { nom: "Une première version", phrase: "D’une scène, d’après ce que vous voulez y raconter, à reprendre à votre main." },
      { nom: "Relire", phrase: "Orthographe et tournures ; chaque correction s’accepte ou se refuse." },
      { nom: "Illustrer", phrase: "Les scènes, les portraits des personnages et la couverture." },
    ],
    /** Ce que coûte l'IA, lu dans les réglages ; `achat` : « , puis 5 € les 100 », ou rien */
    etoiles: (offertes: number, achat: string) => `Chaque demande coûte quelques étoiles : ${offertes} offertes à l’inscription${achat}. Tout le reste marche sans elles.`,
    achat: (prix: string, etoiles: number) => `, puis ${prix} les ${etoiles}`,
  },
  commencer: {
    titre: "Pour commencer",
    texte: "En créant le projet, indiquez que vous écrivez seul, puis la sorte de récit : livre à choix ou histoire classique.",
    gratuitJusqua: (scenes: number, images: number) => `Gratuit jusqu’à ${scenes} scènes et ${images} images, sans carte bancaire.`,
    gratuit: "Gratuit, sans limite de scènes ni d’images, sans carte bancaire.",
    /** `lien` mène à l'accueil */
    classe: { avant: "Vous écrivez avec une classe\u00a0? ", lien: "L’accueil", apres: " présente le projet en classe." },
  },
  fin: { titre: "À vous d’écrire", guide: "Lire le guide", bibliotheque: "Feuilleter la bibliothèque" },
};
