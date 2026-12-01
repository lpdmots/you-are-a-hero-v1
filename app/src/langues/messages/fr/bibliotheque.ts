/**
 * La bibliothèque publique et ses fiches (F15 ; F16, lot 8), « Signaler ce livre », et ce que dit un lien qui ne mène
 * plus à un livre. Ce qui s'adresse au lecteur, souvent un enfant, est tutoyé.
 */
export const bibliotheque = {
  onglet: "Histoires dont vous êtes le héros à lire en ligne",
  description: "Des histoires dont vous êtes le héros et des récits écrits par des classes de l’école élémentaire : des livres-jeux pour les enfants, à lire en ligne gratuitement, sans compte.",
  titre: "La bibliothèque",
  /** {site} : le nom du site */
  chapeau: "Des histoires dont vous êtes le héros et des récits, écrits par des classes avec {site}. À lire en ligne, gratuitement, sans compte.",
  indisponible: "La bibliothèque est momentanément indisponible. Revenez dans quelques minutes.",
  bientot: "Les premiers livres arrivent bientôt.",
  voirLesAutresLangues: "Voir les livres dans d’autres langues",
  aucun: "Aucun livre ne correspond.",
  aucunDuTout: "Aucun livre ne correspond",
  voirTous: "Voir tous les livres",
  /** {titre} et {contenu} : « Le labyrinthe oublié », « 8 à 10 ans · Livre-jeu » */
  carte: "« {titre} », {contenu}",
  coeurs: "{n, plural, one {# cœur} other {# cœurs}}",
  ages: { "6-8": "6 à 8 ans", "8-10": "8 à 10 ans", "10-12": "10 à 12 ans", "12-15": "12 à 15 ans", adultes: "Adultes" },
  types: { choix: "Livre-jeu", classique: "Histoire classique" },
  typesAuPluriel: { choix: "Livres-jeux", classique: "Histoires classiques" },
  recherche: {
    chercher: "Chercher un livre",
    exemple: "Chercher un titre ou un mot…",
    age: "Âge des lecteurs",
    tousLesAges: "Tous les âges",
    type: "Type de récit",
    tousLesTypes: "Tous les types",
    /** Le rayon de la langue de la page, ou les livres des autres (F16-AC35) */
    langue: "Langue des livres",
    dansLaLangue: "Livres en français",
    autresLangues: "Autres langues",
    trier: "Trier",
    recents: "Les plus récents",
    aimes: "Les plus aimés",
    total: "{total, plural, one {# livre} other {# livres}}",
    trouves: "{trouves, plural, one {# livre} other {# livres}} sur {total}",
  },
  fiche: {
    fermer: "Fermer",
    langue: "Langue",
    lecteurs: "Lecteurs",
    type: "Type",
    /** {passages} : 0 pour un livre sans passages connus */
    livreJeu: "Livre-jeu : tu choisis la suite{passages, plural, =0 {} one { (# passage)} other { (# passages)}}",
    classique: "Histoire classique, qui se lit du début à la fin",
    lire: "Lire le livre",
    /** {titre} : le livre */
    couverture: "Couverture de « {titre} »",
  },
  signaler: {
    lien: "Signaler ce livre",
    /** {site} : le nom du site */
    envoye: "Merci. Votre signalement est envoyé à l’équipe d’{site} ; un accusé de réception part à votre adresse.",
    aide: "Il reste publié jusqu’à la décision de l’équipe d’{site}, qui peut vous répondre. La classe ne reçoit pas votre signalement.",
    pourquoi: "Pourquoi ?",
    motifs: {
      age: "Inadapté à l’âge des lecteurs",
      haine: "Haine ou insultes",
      viePrivee: "Vie privée",
      droits: "Droits d’auteur",
      autre: "Autre",
    },
    passage: "Numéro du passage (facultatif)",
    probleme: "Ce qui pose problème",
    adresse: "Votre adresse électronique, pour la réponse",
    instant: "Un instant…",
    envoyer: "Envoyer le signalement",
    annuler: "Annuler",
    refus: {
      motif: "Choisissez un motif.",
      message: "Dites en quelques mots ce qui pose problème.",
      courriel: "Écrivez une adresse électronique, pour que l’éditeur puisse vous répondre.",
      /** {contact} : l'adresse de contact */
      trop: "Trop de signalements depuis cette connexion. Écrivez à {contact}.",
      echec: "Le signalement n’a pas pu être envoyé. Réessayez dans un moment.",
    },
  },
  /** Un lien qui ne mène plus à un livre : rien n'est dit du livre (F12-AC10, F15-AC09) */
  absent: {
    plusDansLaBibliotheque: "Ce livre n’est plus dans la bibliothèque.",
    ongletPlusDansLaBibliotheque: "Ce livre n’est plus dans la bibliothèque",
    voirLesAutres: "Voir les autres livres",
    plusPartage: "Ce livre n’est plus partagé.",
    ongletPlusPartage: "Ce livre n’est plus partagé",
    demandezLeNouveau: "Si quelqu’un vous a donné ce lien, demandez-lui le nouveau.",
    indisponible: "Le livre est momentanément indisponible.",
    ongletIndisponible: "Livre momentanément indisponible",
    reessayer: "Réessayer dans quelques minutes",
  },
  /** Le lieu d'où vient le lecteur, nommé par « Retour à la bibliothèque » */
  nom: "Bibliothèque",
};
