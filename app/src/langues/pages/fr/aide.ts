import { PHRASE_DU_SUPPORT, type Question } from "@/domaine/textes-publics";

/** La page « Aide » (F14, « Support » et « Tutos vidéo » ; F14-AC33, AC36, AC62 à AC64). */
const questions: Question[] = [
  {
    question: "Comment commencer ?",
    reponse: "Créez un compte, puis votre premier projet : il s’ouvre sur sa préparation. La classe se crée quand les élèves commencent à écrire.",
  },
  // Les quatre suivantes répondent à ce que cherchent les enseignants (mots-clés du 28 octobre 2026, F14)
  {
    question: "Qu’est-ce qu’un livre dont vous êtes le héros ?",
    reponse: "Un livre-jeu : le récit est découpé en passages numérotés, et à la fin de chacun le lecteur choisit la suite (« Si tu ouvres la porte, rendez-vous au 12 »). Chaque lecture est une aventure différente. L’outil permet aussi d’écrire une histoire classique.",
    guide: "",
  },
  // Les deux sortes de récit (F14-AC74, 23 novembre 2026) : l'histoire classique ici, l'auteur seul plus bas
  {
    question: "Peut-on écrire une histoire classique avec sa classe ?",
    reponse: "Oui. En créant le projet, vous choisissez entre un récit à choix, le livre dont vous êtes le héros, et un récit classique : une histoire qui se lit du début à la fin, sans choix ni numéros de passage. La préparation, l’écriture des élèves, la relecture, le PDF et la lecture en ligne sont les mêmes. Ce choix ne se change pas ensuite.",
    exemple: true,
  },
  {
    question: "À partir de quel âge ?",
    reponse: "Les élèves écrivent dès 6 ans. Vous réglez pour chaque livre l’âge de ses lecteurs, que la bibliothèque affiche.",
    guide: "age",
  },
  {
    question: "Combien de temps dure un projet ?",
    reponse: "Un à trois mois d’écriture : un mois et demi environ, parfois trois, pour un premier livre d’environ 80 scènes ; trois mois pour un grand livre de 200 à 300 scènes, sans compter la préparation.",
    guide: "temps",
  },
  {
    question: "De quel matériel ai-je besoin ?",
    reponse: "D’un navigateur, sur les ordinateurs ou les tablettes de la classe : plusieurs élèves écrivent en même temps, chacun sur son poste, ou à tour de rôle sur un seul. Les leçons, les fiches et les affiches à imprimer sont sur la page Ressources.",
    ressources: true,
  },
  {
    question: "Où retrouver les codes des élèves ?",
    reponse: "Dans « Mes classes », en ouvrant la classe : chaque élève a son code, et l’affiche de la classe et les étiquettes s’impriment de là.",
  },
  {
    question: "Les élèves ont-ils besoin d’une adresse électronique ?",
    reponse: "Non. Vous ouvrez la classe sur un ordinateur avec son identifiant et son mot de passe ; chaque élève choisit son prénom et tape son code.",
  },
  {
    question: "Peut-on écrire seul, sans classe ?",
    reponse: "Oui. À « Qui écrit ? », en créant le projet, répondez « Moi » : vous écrivez vous-même toutes les scènes, sans élèves, pour un livre dont vous êtes le héros ou une histoire classique. Les étapes sont les mêmes, jusqu’au PDF et à la lecture en ligne.",
    seul: true,
  },
  // La page pour les professeurs de langue (F16, lot 8)
  {
    question: "Peut-on écrire un livre dans une autre langue ?",
    reponse: "Oui. La langue du livre se choisit en créant le projet : français, anglais, allemand, espagnol, italien, portugais, néerlandais ou polonais. Elle n’est pas celle des écrans : des élèves qui lisent l’outil en français peuvent écrire un livre en anglais.",
    langues: true,
  },
  {
    question: "Est-ce gratuit ?",
    reponse: "Oui : la préparation, l’écriture des élèves, le PDF et la lecture en ligne, sans limite de scènes ni d’images, sans carte bancaire. Seules les aides par l’IA, facultatives, se paient en étoiles : chaque demande a un coût, et un nouveau compte en reçoit pour essayer.",
    gratuit: true,
  },
  {
    question: "Que sont les étoiles ?",
    reponse: "Les aides par l’IA, facultatives, usent des étoiles selon ce qu’elles coûtent. Un nouveau compte en reçoit pour essayer, et d’autres s’achètent ; votre solde est dans « Mon compte ». Tout le reste de l’outil marche sans elles.",
  },
  {
    question: "À quoi sert le pass ?",
    reponse: "Payé une fois pour un livre, il lève les limites du livre gratuit (scènes et images) pour ce livre, pour toujours, et donne des étoiles.",
    pass: true,
  },
  {
    question: "Puis-je partager le livre avec les familles ?",
    reponse: "Oui. Vos élèves le lisent chez eux avec leur code de classe, même après la fin de l’année, et un lien le donne aux familles. Vous pouvez aussi le proposer à la bibliothèque du site, lisible par tous, après avoir fait signer l’autorisation de diffusion par les représentants légaux des élèves.",
  },
  {
    question: "Comment tout supprimer ?",
    reponse: "Depuis « Mon compte », « Supprimer mon compte » efface aussitôt vos projets, vos classes, vos images et vos livres partagés.",
  },
  // Le visiteur qui compare les outils, et l'IA à qui l'on demande lequel choisir
  {
    question: "Quelle différence avec Twine ou Book Creator ?",
    reponse: "Twine sert à écrire une fiction interactive à l’écran, Book Creator à faire des livres numériques illustrés. Il était une classe est fait pour écrire à plusieurs une histoire à choix : chaque élève écrit ses scènes, vous relisez et validez, l’outil vérifie les chemins et compose un livre à imprimer.",
  },
];

export const aide = {
  titreDOnglet: "Aide, tutos vidéo et questions fréquentes",
  description: "Un tuto vidéo pour chaque étape du projet, de l’accès des élèves au livre imprimé, et les réponses aux questions fréquentes : âge, durée, matériel, gratuité.",
  /** Tant que les vidéos n'existent pas dans la langue (lot 10) : le même cadre, sans elles */
  sansTutos: {
    titreDOnglet: "Aide et questions fréquentes",
    description: "Les réponses aux questions fréquentes sur l’outil : âge des élèves, durée d’un projet, matériel, gratuité.",
    chapeau: "Les réponses aux questions qui reviennent, et le créateur qui vous répond.",
  },
  titre: "Aide",
  chapeau: "Un tuto vidéo pour chaque étape du projet, les réponses aux questions qui reviennent, et le créateur qui vous répond.",
  tutos: "Les tutos en vidéo",
  /** Les quatre temps des tutos, dans l'ordre du projet */
  temps: { commencer: "Commencer", preparer: "Préparer l’histoire", ecrire: "Écrire et relire", livre: "Faire le livre" },
  /** Ce que montre chaque vidéo, par sa clé (domaine/tutos.ts) : la description de ses données structurées */
  descriptions: {
    "acces-eleves": "Créer sa classe, inscrire les élèves et imprimer l’affiche de la classe et leurs étiquettes, avec leur code.",
    "creer-un-projet": "Créer son premier projet en trois questions, puis trouver ses repères dans la colonne de navigation.",
    preparer: "Préparer l’histoire avec la classe, une étape projetée au tableau : les questions, les idées, ce que la classe retient.",
    parties: "Ajouter un chapitre, ranger les cartes en les tirant et attribuer les chapitres aux élèves.",
    chemins: "Dans un livre-jeu, ajouter les scènes d’un chapitre et les relier par leurs choix, dans la vue « Chemins ».",
    ecrire: "Donner une consigne et sa liste, puis voir l’élève prendre sa scène, l’écrire et la remettre.",
    relire: "Relire une scène remise, corriger sur place, demander une reprise ou valider le travail de l’élève.",
    "relire-livre": "Relire le livre tel qu’il sera imprimé et corriger une coquille dans la scène ouverte à côté de l’aperçu.",
    "verifier-chemins": "Dans un livre-jeu, vérifier le départ et les fins, relier un choix oublié et tester la lecture.",
    "mettre-en-page": "Choisir la police et la taille, les pages de début et de fin, et feuilleter l’aperçu du livre.",
    "imprimer-partager": "Créer le PDF définitif, partager le livre avec les élèves et les familles, et le proposer à la bibliothèque.",
    "aides-ia":
      "Une scène de livre-jeu suivie de sa consigne à son image : la dictée, la consigne formulée, les suites proposées, la correction et l’illustration, avec de vraies réponses de l’IA, pour dix étoiles.",
  } as Record<string, string>,
  tuto: (numero: number, titre: string) => `Tuto ${numero} · ${titre}`,
  phraseDeLaVideoIa: (etoiles: number) => `Une scène entière, de sa consigne à son image, avec de vraies réponses de l’IA. Le tout pour dix étoiles : ${etoiles} vous sont offertes à l’inscription.`,
  questionsFrequentes: "Questions fréquentes",
  questions,
  /** Les liens sous une réponse */
  liens: { guide: "Lire le guide", exemple: "Lire un exemple", seul: "Découvrir le livre-jeu en solo", ressources: "Voir les documents à imprimer", langues: "Écrire dans une autre langue" },
  plusLoin: "Pour aller plus loin",
  leGuide: "Le guide",
  leGuidePour: "Écrire un livre dont vous êtes le héros en classe, de la lecture à l’impression.",
  ressources: "Ressources",
  ressourcesPour: "Leçons, fiches et affiches à imprimer.",
  documents: "Documents pour l’école",
  lettre: "Lettre aux familles et autorisation",
  lettrePour: "À faire signer avant d’imprimer le livre ou de le proposer à la bibliothèque.",
  ecrire: "Écrire au créateur",
  support: PHRASE_DU_SUPPORT,
};
