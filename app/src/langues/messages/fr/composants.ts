/**
 * Les composants communs à tous les écrans (F16, lot 2) : ils se montrent aussi sur les pages publiques et
 * chez les élèves. Ce qui s'adresse à l'élève ou au lecteur est tutoyé (le cœur, la liste « J'ai pensé à »).
 */
export const composants = {
  annuler: "Annuler",
  /** Défaire un geste déjà fait, depuis un message (« Undo ») ; `annuler` renonce à un formulaire (« Cancel ») */
  defaire: "Annuler",
  fermer: "Fermer",
  enregistrement: "Enregistrement…",
  enregistre: "Enregistré",
  /** Une image qu'un clic agrandit (`Agrandissable`) */
  agrandir: {
    /** {nom} est le nom de l'image : « Image de La lisière » */
    voir: "Voir {nom} en grand",
    voirTitre: "Voir en grand",
    telecharger: "Télécharger l’image",
    telechargerTitre: "Télécharger",
    /** Le nom du fichier téléchargé, quand l'image n'en a pas d'autre */
    fichier: "Image.jpg",
  },
  /** La bulle de la petite partie ✦ d'un bouton double */
  demanderIa: "Demander à l’IA",
  /** Le cœur d'un livre de la bibliothèque, que donne un lecteur (tutoyé) */
  coeur: {
    question: "Ce livre t’a plu ?",
    donner: "Donner un cœur à ce livre",
    retirer: "Retirer mon cœur",
  },
  /** L'écran d'aide à l'ouverture d'une page de l'adulte */
  aide: {
    commencer: "Commencer",
    fermer: "Fermer l’aide",
    nePlusAfficher: "Ne plus afficher",
  },
  /** La barre d'un texte court à mise en forme légère (`EditeurLeger`) */
  miseEnForme: {
    /** {libelle} est le nom du champ : « Mise en forme : Dédicace » */
    outils: "Mise en forme : {libelle}",
    /** « Gras (Ctrl+B) » : {touche} est la lettre du raccourci, la même dans toutes les langues */
    raccourci: "{nom} (Ctrl+{touche})",
    gras: "Gras",
    italique: "Italique",
    souligne: "Souligné",
    /** La lettre écrite sur chaque bouton, celle des traitements de texte du pays */
    signeGras: "G",
    signeItalique: "I",
    signeSouligne: "S",
  },
  /** Le texte des illustrations des écrans d'entrée, pour qui ne les voit pas */
  entree: {
    enseignant: "Le dragon de la classe ouvre un livre géant comme une porte, sur un paysage de conte",
    inscription: "Le dragon, ravi, devant un livre neuf aux pages blanches ; la souris en grignote un coin",
    eleves: "Le dragon attend sur le banc, sous les porte-manteaux de la classe ; la souris sort d'un cartable",
  },
  /** Le signe d'une action de jeu ou d'une formule (F04.2) */
  signes: {
    libelle: "Signe devant l’action",
    crayon: "Crayon : à noter sur la feuille",
    de: "Dé : à lancer",
    sac: "Sac : un objet à prendre ou à rayer",
    coeur: "Cœur : des points gagnés ou perdus",
  },
  /** Le glisser-déposer (`Tirer`) : ce que dit le lecteur d'écran ; {nom} et {cible} sont des noms d'éléments */
  tirer: {
    consignes: "Pour déplacer, appuyez sur Espace, puis sur les flèches, et de nouveau sur Espace pour poser. Échap annule.",
    saisi: "{nom} est saisi.",
    auDessus: "{nom} est au-dessus de {cible}.",
    auDessusDeRien: "{nom} n’est au-dessus de rien.",
    pose: "{nom} est posé.",
    remis: "{nom} est remis à sa place.",
    annule: "Déplacement annulé : {nom} est remis à sa place.",
    titre: "Tirer pour déplacer",
    deplacer: "Déplacer {nom}",
    role: "élément à déplacer",
  },
  /** La dictée de l'adulte (F07.4) */
  dictee: {
    dicter: "Dicter",
    arreter: "Arrêter la dictée (Échap pour annuler)",
    transcription: "Transcription en cours",
    transcriptionCourte: "Transcription…",
    /** Les refus, mot pour mot ceux de `MESSAGES_DICTEE` */
    refus: {
      absente: "La dictée n'est pas installée sur ce site.",
      plafond: "Vous avez dicté trois heures ce mois-ci : la dictée revient le 1er du mois.",
      echec: "La dictée n'a pas répondu. Le texte n'a pas changé.",
      rien: "Rien n'a été entendu. Parlez plus près du micro.",
      tropLong: "L'enregistrement est trop long pour être transcrit.",
      micro: "Le micro n'est pas autorisé pour ce site. Autorisez-le dans le navigateur, puis réessayez.",
      sansMicro: "Ce navigateur n'enregistre pas le son. Essayez Chrome, Edge, Firefox ou Safari.",
      placer: "Placez le curseur dans un paragraphe du récit, puis dictez.",
    },
  },
  /** La liste de vérification sous la consigne (F13.2, F07.2) */
  verification: {
    /** Ce que l'adulte lit au-dessus de la liste (`TITRE_ADULTE`) */
    titreAdulte: "Liste de vérification",
    /** Ce que l'élève lit au-dessus de ses cases (`TITRE_ELEVE`) */
    titreEleve: "J'ai pensé à :",
    element: "Élément de la liste",
    coche: "Coché",
    /** {qui} est le prénom de l'élève */
    cochePar: "Coché par {qui}",
    pasEncore: "Pas encore coché",
    nouvel: "Nouvel élément",
    /** {texte} est l'élément, ou « élément vide » */
    retirer: "Retirer « {texte} »",
    elementVide: "élément vide",
    retirerTitre: "Retirer",
    aucun: "Aucun élément pour l’instant.",
    ajouter: "Ajouter un élément",
    /** Le rappel à la remise, chez l'élève (`rappelARemettre`) */
    rappel: "Tu n'as pas coché {n, plural, =1 {une case} other {# cases}} de « J'ai pensé à ».",
    /** « 3 sur 4 cochés », la consigne repliée chez l'adulte (`decompteDesCoches`) */
    decompte: "{coches, plural, one {# sur {total} coché} other {# sur {total} cochés}}",
  },
};
