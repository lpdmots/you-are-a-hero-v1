/** Le cadre commun des pages d'un projet (F06.5) : titre de l'onglet, ligne de titre, messages d'arrivée, classe du projet. */
export const projet = {
  /** Le titre de l'onglet du navigateur : « Suivi — Les passeurs de brume » */
  titreDeLOnglet: "{onglet} — {titre}",
  titreParDefaut: "Projet",
  reglages: "Réglages du projet",
  /** {titre} est le titre du projet */
  cree: "« {titre} » est créé. Commencez par la préparation.",
  creeSansImage: "« {titre} » est créé, mais son image n’a pas pu être importée. Choisissez-la depuis les réglages du projet.",
  /** Le nom d'une scène dans le Livre : « n° 12 · S004 » */
  numeroDePassage: "n° {numero} · {reference}",
  /** Le moment d'une version : {jour} est « 6 octobre », {heure} « 10 h 42 » */
  moment: "{jour}, {heure}",
  /** Le moment d'un PDF du livre : « état du 6 octobre, 10 h 42 » */
  etatDu: "état du {moment}",
  /** Le rappel des textes gardés à part, au Suivi (F08-AC11) */
  rappel: {
    textes: "{n, plural, one {# texte gardé à part :} other {# textes gardés à part :}}",
    /** Entre les deux dernières scènes nommées : « S004 La forêt et S012 Le pont » */
    et: "et",
  },
  /** Le choix de la classe d'un projet, depuis ses réglages (F01-AC24) */
  classe: {
    titre: "Classe du projet",
    legende: "Classe",
    choisir: "Choisir cette classe",
    fermer: "Fermer",
    /** Sous le nom de la classe, après son année */
    eleves: "{n, plural, =0 {aucun élève inscrit} one {# élève} other {# élèves}}",
    aucunAcces: "Choisir la classe ne donne encore aucun accès aux élèves. Ils commencent quand vous leur attribuez un chapitre.",
    aucuneClasse: "Vous n’avez pas encore de classe.",
    creer: "Créer ma classe",
    /** {titre} est le projet, {nom} le nom de la classe */
    choisie: "« {titre} » est le projet de {nom}. Les élèves commencent quand vous leur attribuez un chapitre.",
    laClasse: "la classe",
  },
};
