import { ANCRES } from "@/domaine/guide-ancres";
import { TEXTE_DU_GUIDE } from "@/domaine/texte-du-guide";

/**
 * Le guide (F14-AC52, AC53 ; F16, lot 8) : son texte (écrit en français par `npm run guide:texte`), et tout ce qui
 * l'entoure à l'écran — sommaire, schémas, textes des images, encadrés.
 */
export const guide = {
  /** 150 signes : Google coupe une description vers 155 (audit du 7 novembre 2026) */
  description: "La méthode d’un professeur des écoles, en 15 questions, pour écrire un livre dont vous êtes le héros en classe : histoire, choix, chemins, impression.",
  /** Le métier de l'auteur et les sujets du guide, pour les données structurées */
  metier: "Professeur des écoles",
  sujets: ["Livre dont vous êtes le héros", "Livre-jeu", "Écriture collaborative en classe"],
  imageDePartage: "« Le labyrinthe oublié » ouvert sur sa feuille d’aventure, à côté d’« Électro Nick » : deux livres-jeux écrits par une classe et imprimés.",
  texte: TEXTE_DU_GUIDE,
  /** L'ancre de chaque question, courte et stable, dans l'ordre */
  ancres: ANCRES as readonly string[],
  /** Le début des paragraphes sous lesquels se posent les images et les schémas */
  reperes: {
    livre: "C’est un livre ! Un vrai.",
    montrez: "Montrez que c’est possible.",
    decoupez: "Découpez l’aventure",
    rejoindre: "Faites se rejoindre les chemins.",
    raison: "Donnez une raison de choisir.",
    controlez: "Contrôlez les liens.",
    annee: "Dans l’année.",
    de: "Le dé",
  },
  /** Le renvoi vers une autre question : « (voir « Titre ? ») », et le numéro cerclé */
  voir: { avant: "(voir ", ouvrant: "« ", fermant: " »", apres: ")" },
  question: (n: number) => `question ${n}`,
  questionEtTitre: (n: number, titre: string) => `question ${n} : ${titre}`,
  misAJour: "Mis à jour le ",
  avantDeCommencer: "Avant de commencer",
  enBref: "En bref",
  sommaire: "Sommaire",
  dansMaClasse: "Dans ma classe",
  plusLoin: "Pour aller plus loin",
  outil: "L’outil Il était une classe",
  exemple: "Exemple",
  consigne: "Consigne",
  exempleDeConsigne: (titre: string) => `Exemple de consigne : ${titre}`,
  couvertures: [
    { titre: "Électro Nick", note: "323 scènes", alt: "Couverture d’« Électro Nick »" },
    { titre: "Le labyrinthe oublié", note: "213 scènes", alt: "Couverture du « Labyrinthe oublié »" },
    { titre: "Bouquin mène l’enquête", note: "livre d’exemple", alt: "Couverture de « Bouquin mène l’enquête »" },
  ],
  /** Sous les couvertures, dans une langue dont les livres d'exemple n'existent pas encore ; vide en français */
  couverturesEnFrancais: "",
  images: {
    photo: {
      alt: "« Le labyrinthe oublié » ouvert sur sa feuille d’aventure et sa première scène, « Électro Nick » à côté, un crayon et un dé.",
      legende: "« Le labyrinthe oublié », ouvert sur sa feuille d’aventure, et « Électro Nick », imprimés.",
    },
    feuille: {
      alt: "La feuille d’aventure d’« Électro Nick » : volonté, boulons, rations, unités de temps, bonus aux jets, inventaire.",
      legende: "La feuille d’aventure d’« Électro Nick », un système riche pour un long livre.",
    },
    chemins: {
      alt: "La vue « Chemins » d’un chapitre : une énigme devant un pont effondré et ses quatre choix, chacun en onglet sous la carte ; trois chemins se rejoignent sur la rive, le quatrième passe par une barque, et tous mènent au chapitre suivant.",
      legende: "« Le pont effondré », un chapitre du livre d’exemple « Les passeurs de brume » : quatre façons de traverser, trois chemins qui se rejoignent.",
    },
    partie: {
      alt: "Une partie et ses chapitres, chacun avec son image, son nombre de scènes et les élèves à qui il est confié.",
      legende: "Dans Il était une classe, une partie et ses chapitres, chacun confié à quelques élèves.",
    },
    chapitre: {
      alt: "Un chapitre et ses scènes, chacune avec son état et l’élève qui s’en occupe.",
      legende: "Puis un chapitre et ses scènes, chacune avec l’élève qui s’en occupe.",
    },
    suivi: { alt: "Le Suivi d’un chapitre : chaque scène avec son état (à valider, à reprendre, validée, prête, en cours) et l’élève qui s’en occupe." },
    voisines: { alt: "Une scène en cours d’écriture, avec au-dessus la fin de la scène qui y mène et au-dessous le début de celle qui suit." },
    compose: { alt: "Une double page d’« Électro Nick » telle que le site l’a composée pour l’imprimeur : les passages 74 à 77, leurs illustrations, une action de jeu et les choix." },
  },
  schemas: {
    arbre: "L’arbre",
    aEviter: (forme: string) => `${forme}, à éviter`,
    fins: "… 1 024",
    branches: "Les branches qui se rejoignent",
    carrefour: "Le carrefour",
    detour: "Le détour facultatif",
  },
  parcours: {
    titre: "Le parcours d’une scène",
    papier: "Sur papier",
    ordinateur: "À l’ordinateur",
    vous: "Vous",
    eleve: "L’élève",
    /** Les quatre étapes, dans l'ordre */
    etapes: ["Le brouillon", "Votre lecture", "La recopie", "La validation"],
    aAmeliorer: "à améliorer",
    aReprendre: "à reprendre",
    siBesoin: (retour: string, etape: number) => `Si besoin, ${retour} : retour à l’étape ${etape}`,
    validee: "Validée",
  },
  choix: {
    titre: "Exemple d’un choix et de ses conséquences, d’après « Électro Nick »",
    source: "D’après « Électro Nick »",
    situation: "Devant le laboratoire de Vortex",
    lecteurSait: "Ce que le lecteur sait :",
    raison: "le temps est compté sur sa feuille d’aventure.",
    entrer: "Si tu entres dans le laboratoire, va au 87.",
    poursuivre: "Si tu poursuis ta route, va au 142.",
    indicePrecieux: "un indice précieux",
    indice: "l’indice",
    temps: "du temps",
    gagne: "gagné",
    perdu: "perdu",
    morale: "Aucun des deux n’est le bon choix : chacun a son prix.",
  },
  annee: {
    titre: "Le calendrier d’un grand livre, de novembre à la livraison mi-juin",
    avecLaClasse: "Avec la classe",
    /** Quatre temps avec la classe ; le troisième est à l'adulte seul */
    classe: [
      { quand: "Novembre-décembre", quoi: "Découvrir", precision: "période 2" },
      { quand: "Janvier-février", quoi: "Préparer", precision: "période 3" },
      { quand: "Vacances d’hiver", quoi: "Les scènes et les consignes", precision: "vous, seul" },
      { quand: "Mars à début mai", quoi: "Écrire", precision: "périodes 4 et 5" },
    ],
    jusquALaLivraison: "Jusqu’à la livraison",
    /** Cinq temps jusqu'à la livraison, le dernier fait */
    livraison: [
      { quand: "Début mai", quoi: "Textes terminés, mise en page" },
      { quand: "Mi-mai", quoi: "Exemplaire d’essai" },
      { quand: "Ensuite", quoi: "Corrections" },
      { quand: "Fin mai", quoi: "Commande définitive" },
      { quand: "Mi-juin", quoi: "Réception des livres" },
    ],
    marge: "Une quinzaine de jours de marge avant les vacances.",
  },
  de: {
    titre: "Exemple de jet de dé : 2 d’agilité, difficulté 5",
    /** Les nombres entre balises sont en gras : `<b>5</b>` */
    epreuve: "Épreuve de difficulté <b>5</b>, avec <b>2</b> d’agilité",
    auDe: (n: number) => `${n} au dé`,
    competence: "<b>2</b> agilité",
    reussi: "Réussi",
    rate: "Raté",
  },
  formuler: {
    titre:
      "La fiche « Consigne » d’une scène, avant et après « Formuler ». Avant : « le heros doit convaincre le garde pour rentrer dans le chateau », sans liste de vérification. Après : une consigne claire qui se termine sur la réponse du garde, et trois éléments à cocher : décrire le garde, écrire le dialogue, montrer ce que ressent le héros.",
    avant: "Avant : votre idée, dictée ou tapée",
    /** Écrite vite, avec les fautes d'une saisie */
    brouillon: "le heros doit convaincre le garde pour rentrer dans le chateau",
    apres: "Après « Formuler »",
    consigne: "Le héros arrive devant la porte du château. Un garde lui barre la route : il doit le convaincre de le laisser entrer. Termine la scène sur la réponse du garde.",
    liste: ["Décrire le garde.", "Écrire le dialogue entre le héros et le garde.", "Montrer ce que ressent le héros."],
    tete: "Consigne",
    facultative: "facultative",
    dicter: "Dicter",
    bouton: "Formuler",
    listeTitre: "Liste de vérification",
    retirer: "Retirer",
    vide: "Aucun élément pour l’instant.",
    ajouter: "Ajouter un élément",
  },
  nouvelOnglet: "(nouvel onglet)",
};
