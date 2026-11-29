import type { Offre } from "@/domaine/offre";

/**
 * Ce que les moteurs et les IA lisent du site (F14-AC48 ; F16.8) : les phrases de `llms.txt` et des données structurées.
 * Les prix et les adresses sont posés par `domaine/presentation.ts`.
 */
export const presentation = {
  description:
    "Application web gratuite pour écrire un livre avec sa classe d’école élémentaire : un livre dont vous êtes le héros (un livre-jeu, une histoire interactive à choix) ou une histoire classique, qui se lit du début à la fin. Chaque élève écrit ses scènes, l’application guide l’enseignant à chaque étape, et le livre s’imprime en PDF et se lit en ligne.",
  /** La définition du genre, en une phrase qu'un moteur ou une IA peut citer telle quelle. */
  definition:
    "Un livre dont vous êtes le héros, ou livre-jeu, est un récit découpé en passages numérotés : à la fin de chacun, le lecteur choisit la suite et se rend au passage indiqué, si bien que chaque lecture est une aventure différente. On parle aussi d’histoire interactive ou de fiction interactive.",
  /** L'autre sorte de récit, dite pour un moteur ou une IA (F14-AC75) */
  histoireClassique:
    "L’outil sert aussi à écrire une histoire classique, qui se lit du début à la fin, sans choix ni numéros de passage : un conte, un récit d’aventure, un roman. L’enseignant choisit la sorte de récit en créant le projet ; la préparation, l’écriture des élèves, la relecture, le PDF et la lecture en ligne sont les mêmes.",
  systeme: "Navigateur web",
  metierDuFondateur: "Professeur des écoles",
  offres: {
    gratuit: "Gratuit",
    pass: "Pass du livre",
    passDescription: (etoiles: number) => `Par livre, payé une fois : sans limite de scènes ni d’images, et ${etoiles} étoiles.`,
    etoiles: (n: number) => `${n} étoiles`,
    etoilesDescription: "Une recharge d’étoiles pour les aides de l’IA.",
  },
  video: { nom: "Il était une classe en vidéo", description: "La visite de l’outil, de la préparation en classe au livre imprimé." },
  /** `llms.txt`, partie par partie ; `prix` écrit un montant, `auteur` et `contact` sont ceux de l'éditeur */
  llms: {
    genre: "Livre dont vous êtes le héros",
    classique: "Histoire classique",
    pourQui: "Pour qui",
    publics: [
      "Les enseignants d’école élémentaire et leur classe, en français : de jeunes auteurs dès 6 ans, en écriture accompagnée ou sous la dictée à l’adulte ; l’âge des lecteurs se règle pour chaque livre.",
      "Un adulte seul peut aussi écrire son propre livre, à choix ou classique, sans classe.",
    ],
    projet: "Comment se passe un projet",
    etapes: [
      "On prépare ensemble, projeté au tableau, étape par étape : le monde, les héros, l’enjeu, puis les chapitres et les scènes.",
      "Chaque élève écrit ses scènes, sur son cahier d’après une fiche de rédaction nominative ou directement à l’écran ; l’enseignant suit les textes à écrire, relire ou reprendre, fait retravailler et valide.",
      "Le livre prend forme : l’application compose le PDF à imprimer et, pour un livre-jeu, vérifie les chemins et numérote les passages ; l’enseignant relit et ajuste ; les élèves le lisent en ligne avec leur code, et il peut entrer dans la bibliothèque publique du site.",
    ],
    deuxRecits:
      "Deux sortes de récit, au choix pour chaque projet : un livre dont vous êtes le héros ou une histoire classique. Rien à installer ; quelques postes suffisent ; l’enseignant ouvre la classe, et chaque élève entre avec son prénom et son code, sans adresse électronique. Les élèves n’ont accès à aucune IA.",
    cout: "Ce que cela coûte",
    gratuitJusqua: (o: Offre) => `Gratuit pour un livre jusqu’à ${o.scenesGratuites} scènes et ${o.imagesGratuites} images, sans carte bancaire.`,
    pass: (o: Offre, prix: (centimes: number) => string) => `Pass du livre : ${prix(o.prixDuPass)} par livre, payé une fois ; il lève ces limites pour ce livre et donne ${o.etoilesDuPass} étoiles.`,
    gratuit: "Gratuit, sans limite de scènes ni d’images, sans carte bancaire : la préparation, l’écriture des élèves, le PDF et la lecture en ligne. Offert aux collègues tant que les frais d’hébergement restent supportables.",
    etoilesVendues: (o: Offre, prix: (centimes: number) => string) =>
      `Les aides de l’IA, facultatives et pour l’enseignant seulement, ont un coût à chaque demande et se paient en étoiles : ${o.etoilesOffertes} offertes à l’inscription, ${prix(o.prixDeLaRecharge)} les ${o.etoilesDeLaRecharge} de plus. Pas d’abonnement.`,
    etoiles: (o: Offre) => `Les aides de l’IA, facultatives et pour l’enseignant seulement, se paient en étoiles, dont ${o.etoilesOffertes} offertes à l’inscription.`,
    quiLeFait: "Qui le fait",
    auteur: (editeur: string, contact: string) =>
      `Conçu par Nicolas Coussot, professeur des écoles : d’abord une histoire classique avec sa classe, puis six ans de livres-jeux, avec des outils qu’il a fait évoluer jusqu’à celui-ci. Édité par ${editeur}. Contact : ${contact}.`,
    pages: "Pages",
    /** Chaque page : son nom, et ce qu'elle donne */
    accueil: ["Accueil", "l’outil, les deux sortes de récit, un projet en trois temps, deux livres à feuilleter, les prix."],
    bibliotheque: ["La bibliothèque", "des histoires dont vous êtes le héros et des récits écrits par des classes avec l’outil, à lire en ligne gratuitement, sans compte."],
    aide: ["Aide", "un tuto vidéo d’environ une minute pour chaque étape du projet, une vidéo de deux minutes et demie sur les aides de l’IA, les questions fréquentes (âge des élèves, durée d’un projet, matériel, prix), les modèles à télécharger."],
    ressources: "leçons, fiches de recherche, affiches et lettre aux familles à imprimer, gratuites, rangées par moment du projet, avec les liens aux programmes de français.",
    guide: "la méthode d’un professeur des écoles, en quinze questions, de la lecture de livres-jeux à l’impression ; avec ses chiffres réels (six ans de livres, deux livres de 213 et 323 scènes).",
    auteurSeul: "pour un adulte qui écrit seul son livre-jeu, sans classe ; les chemins, l’écriture des scènes, le PDF à imprimer.",
    professeurs: "pour les professeurs de langue : la langue du livre, celle des écrans, ce que chaque niveau écrit.",
    confidentialite: ["Confidentialité", "les données gardées, l’IA, la mesure d’audience."],
    conditions: "Conditions d’utilisation",
    mentions: "Mentions légales",
    autresLangues: "Dans les autres langues",
    documents: "Documents à imprimer",
    documentsTexte: { avant: "Gratuits, en PDF, sous licence Creative Commons BY-NC 4.0 ; présentés sur la page ", lien: "Ressources", apres: "." },
  },
};
