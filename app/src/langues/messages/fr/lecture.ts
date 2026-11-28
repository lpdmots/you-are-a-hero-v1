/**
 * La lecture (F09.1, F12.1) : la lecture d'essai de l'adulte, la lecture de l'élève et le lecteur en ligne,
 * que lisent aussi les familles par le lien. Ce qui s'adresse au lecteur, souvent un enfant, est tutoyé.
 * Le texte du livre, ses renvois et sa marque de fin ne sont pas ici.
 */
export const lecture = {
  /** Les commandes communes à la lecture d'essai et au lecteur en ligne */
  commun: {
    quitter: "Quitter",
    maFeuille: "Ma feuille",
    reglesDuJeu: "Règles du jeu",
    feuilleDAventure: "Feuille d’aventure",
    ranger: "Ranger",
    recommencer: "Recommencer",
    recommencerAuDebut: "Recommencer au début",
    repriseAuDebut: "La lecture reprend au début.",
    precedent: "Revenir au passage précédent",
    passage: "Passage",
    parcours: "Parcours",
    suiteADecouvrir: "Suite à découvrir",
    /** {numero} : le numéro du passage, ou rien */
    numeroDuPassage: "Passage {numero}",
    ouverture: "Ouverture de la lecture…",
  },
  /** La lecture d'essai de l'adulte (F09.1) */
  essai: {
    titre: "Lecture d’essai",
    aideQuestion: "Que lit-on ici ?",
    aideTexte: "Le texte des scènes tel qu’il est écrit aujourd’hui, validé ou non. Lire ne change l’état d’aucune scène.",
    horsDuLivre: "Hors du livre",
    ouvrirLaScene: "Ouvrir la scène",
    parOuCommencer: "Par où commencer ?",
    chapo: "Suivez les choix comme un lecteur. La lecture ne change l’état d’aucune scène.",
    depuisLeDepart: "Depuis le départ",
    depuisLeDebut: "Depuis le début",
    commencerAuDepart: "Commencer au départ",
    commencerAuDebut: "Commencer au début",
    sansDepart: "Le livre n’a pas encore de départ.",
    depuisUneScene: "Depuis une scène",
    rechercher: "Rechercher une scène",
    aucune: "Aucune scène ne correspond.",
  },
  /** La lecture passage après passage (lecture d'essai, lecture de l'élève) */
  lecture: {
    compte: "Parcours · {n, plural, one {# passage} other {# passages}}",
    sansTexte: "Cette scène n’a pas encore de texte.",
    sceneSuivante: "Scène suivante",
    sortie: "La suite se trouve dans un chapitre que tu découvriras plus tard.",
  },
  /** La feuille d'aventure et le dé (F04.2) */
  feuille: {
    /** {n} : la face tirée, de 1 à 6 */
    face: "Face {n}",
    pasLance: "Dé pas encore lancé",
    compteur: "Compteur",
    liste: "Liste",
    notes: "Notes",
    lancerLesDes: "Lancer les dés",
    lancerLeDe: "Lancer le dé",
    /** Le bouton du dé, une fois lancé : {a} et {b} les faces, {total} leur somme */
    relancerDeux: "{a} et {b} : {total}. Relancer",
    relancerUn: "Tu as fait {a}. Relancer",
    auDepart: "au départ : {n}",
    /** {nom} : le nom du compteur (« Volonté ») */
    retirerUnPoint: "Retirer un point : {nom}",
    ajouterUnPoint: "Ajouter un point : {nom}",
    de: "Dé",
    des: "Dés",
    pasEncoreLance: "Le dé n’a pas encore été lancé.",
    enTout: "{a} et {b} : {total} en tout",
    tuAsFait: "Tu as fait {a}",
    aide: "Le dé ne décide de rien : lis la règle dans le passage, puis choisis toi-même.",
    /** {nom} : un objet de la liste (« Corde ») */
    rayerNom: "Rayer {nom}",
    rayer: "Rayer",
    raye: "{nom} rayé.",
    remettre: "Remettre",
    /** {titre} : le titre de la liste (« Inventaire ») */
    ecrireDans: "{titre}, écrire",
    ecrire: "Écrire…",
    ajouterA: "Ajouter à {titre}",
  },
  /** Un passage : ses phrases de choix, son énigme, ses actions de jeu */
  passage: {
    pasEncoreDeSuite: "pas encore de suite",
    sceneSupprimee: "scène supprimée",
    aRelier: "à relier",
    dejaLu: "déjà lu",
    dejaLuEntre: "(déjà lu)",
    /** {numero} : le numéro du passage où mène le choix */
    allerAu: "Aller au {numero}",
    enigme: "Énigme",
    numeroTrouve: "Numéro trouvé",
    yAller: "Y aller",
    pasCeNumero: "Ce n’est pas ce numéro.",
    passer: "Passer l’énigme",
    numero: "n° {numero}",
    rangerLaFeuille: "Ranger ma feuille d’aventure",
    ouvrirLaFeuille: "Ouvrir ma feuille d’aventure",
    choix: "Choix",
    /** {nom} : l'objet que nomme l'action (« Corde ») */
    noteLeRayer: "{nom} est noté dans ton inventaire. Le rayer",
    noter: "Noter {nom} dans ton inventaire",
    rayer: "Rayer {nom} de ton inventaire",
    rayeLeRemettre: "{nom} est rayé de ton inventaire. Le remettre",
  },
  /** Le lecteur en ligne (F12.1) : par le lien, depuis « Lire », ou prévisualisé par l'adulte */
  enLigne: {
    allerAuPassage: "Aller au passage n°",
    yAller: "Y aller",
    /** {numero} : le numéro tapé */
    absent: "Il n’y a pas de passage {numero} dans ce livre.",
    lesAuteurs: "Les auteurs",
    auteursDuLivre: "Les auteurs du livre",
    pageDeFin: "Page de fin",
    pageDeFinDuLivre: "Page de fin du livre",
    comment: {
      titre: "Comment lire ce livre",
      traite: "Ce livre ne se lit pas d’une traite : c’est toi qui choisis le chemin du héros.",
      choisir: "À la fin de chaque passage, choisis ce que tu veux faire : touche ta phrase, et tu arrives au passage qui porte son numéro.",
      revenir: "Tu peux revenir en arrière quand tu veux : « Parcours » garde la liste des passages que tu as lus.",
      enigme: "Parfois, un passage cache une énigme : trouve le bon numéro et écris-le dans la case pour continuer.",
      feuille: "Ta feuille d’aventure s’ouvre avec « Ma feuille » : c’est toi qui la remplis, comme au crayon. Rien n’y est vérifié.",
      fins: "Certaines fins sont heureuses, d’autres non : tu peux toujours recommencer et essayer un autre chemin.",
    },
    /** {site} : le nom du site dans la langue de la page */
    ecritAvec: "Écrit avec {site}",
    accueilDuSite: "{site}, accueil du site",
    vide: "Ce livre n’a pas encore de passage à lire.",
    continuerAuPassage: "Continuer au passage {numero}",
    continuerAuChapitre: "Continuer au chapitre {numero}",
    chapitre: "Chapitre {numero}",
    chapitreEtTitre: "Chapitre {numero} · {titre}",
    chapitreSeul: "Chapitre",
    /** {nom} : où l'on revient, en minuscules (« bibliothèque ») */
    retourA: "Retour à la {nom}",
    pageDeTitre: "Revenir à la page de titre",
    outils: "Outils de lecture",
    commentLire: "Comment lire",
    sommaire: "Sommaire",
    passagesLus: "Passages lus",
    misAJour: "Le livre a été mis à jour : la lecture reprend au début.",
    commencer: "Commencer la lecture",
    allerAUnPassage: "Aller à un passage",
    reprendreAuPassage: "Reprendre au passage {numero}",
    premierePage: "Retour à la première page",
    chapitrePrecedent: "Chapitre précédent",
    chapitreSuivant: "Chapitre suivant",
    relire: "Relire depuis le début",
  },
};
