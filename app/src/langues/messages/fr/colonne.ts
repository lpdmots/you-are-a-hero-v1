/**
 * La colonne de navigation de l'adulte (F06.5), l'invitation à la vidéo des aides (F14-AC70) et les tutos
 * vidéo (F14, « Tutos vidéo »). Les vidéos elles-mêmes restent en français jusqu'au lot 10.
 */
export const colonne = {
  /** {etoiles} est déjà écrit « 30 ✦ » */
  solde: "<b>{etoiles}</b> pour les aides",
  menu: "Menu",
  espaceAdulte: "Espace adulte",
  projetEnCours: "Projet en cours : {titre}",
  sansClasse: "Sans classe",
  sections: "Sections du projet",
  aValider: "{n, plural, one {# scène à valider} other {# scènes à valider}}",
  /** Lu après le nombre posé sur « Suivi » */
  aValiderCache: "à valider",
  lireALEssai: "Lire à l’essai",
  reglages: "Réglages du projet",
  mesProjets: "Mes projets",
  mesClasses: "Mes classes",
  monCompte: "Mon compte",
  votreCompte: "Votre compte : {nom}",
  administration: "Administration",
  seDeconnecter: "Se déconnecter",
  fermer: "Fermer",
  deplierColonne: "Déplier la colonne",
  replierColonne: "Replier la colonne",
  deplier: "Déplier",
  replier: "Replier",
  invitation: {
    note: "À revoir dans « Mon compte »",
    /** {duree} est déjà écrite (« 2 min 33 ») */
    titre: "{titre} · vidéo de {duree}",
    /** {etoiles} est déjà écrit « 30 ✦ » */
    pourEssayer: "· {etoiles} pour essayer",
    nePlusAfficherCetteVideo: "Ne plus afficher cette vidéo",
    nePlusAfficher: "Ne plus afficher",
  },
  tutos: {
    /** Les titres des tutos (domaine/tutos.ts), par leur clé en camelCase */
    titres: {
      accesEleves: "Donner l’accès aux élèves",
      creerUnProjet: "Créer un projet",
      preparer: "Préparer son histoire",
      parties: "Parties et chapitres",
      chemins: "Construire les chemins",
      ecrire: "Faire écrire la classe",
      relire: "Relire et valider",
      relireLivre: "Relire le livre",
      verifierChemins: "Vérifier les chemins",
      mettreEnPage: "Mettre en page",
      imprimerPartager: "Imprimer et partager",
      aidesIa: "Gagner du temps avec l’IA",
    },
    tuto: "Tuto",
    video: "Vidéo",
    fenetreTuto: "Tuto : {titre}",
    fenetreVideo: "Vidéo : {titre}",
    suivant: "Tuto suivant : {titre}",
    fermer: "Fermer",
    avecIa: "Avec l’IA",
    voirEnVideo: "Voir en vidéo",
    voirLeTuto: "Voir le tuto",
    /** {duree} est déjà écrite (« 1 min 22 ») */
    leTuto: "Le tuto : {titre}, {duree}",
    /** « 1 min 22 » ({s} a déjà ses deux chiffres), « 1 min », « 45 s » */
    dureeMinutes: "{m} min {s}",
    dureeMinutesRondes: "{m} min",
    dureeSecondes: "{s} s",
  },
};
