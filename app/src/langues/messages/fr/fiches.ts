/**
 * Les fiches de rédaction (F07.4) : la page qui les prépare, puis la feuille imprimée, qui s'adresse à
 * l'élève (tutoyé). {deEleve} est « de Bastien » ou « d’Alice », pour le français seul : les autres
 * langues prennent {eleve}.
 */
export const fiches = {
  titre: "Fiches de rédaction",
  filDAriane: "Fil d’Ariane",
  retour: "Retour au Suivi",
  intro: "Choisissez les scènes à travailler sur papier.",
  question: "Que change l’impression des fiches ?",
  reponse: "Une scène sans consigne n’est pas imprimée. Imprimer ne remet aucun texte et ne donne aucun accès aux élèves.",
  /** Pourquoi une scène ne se choisit pas, après son titre */
  pourquoi: {
    sansConsigne: "sans consigne : pas imprimée",
    enseignant: "à votre nom : pas de fiche",
    rienAEcrire: "plus rien à écrire",
  },
  /** Les scènes d'un chapitre qui ne se choisissent pas, repliées sous une ligne */
  hors: {
    sansConsigne: "{n, plural, one {# scène sans consigne : pas imprimée} other {# scènes sans consigne : pas imprimées}}",
    enseignant: "{n, plural, one {# scène} other {# scènes}} à votre nom : pas de fiche",
    rienAEcrire: "{n, plural, one {# scène} other {# scènes}} où il ne reste rien à écrire",
    /** Des raisons mêlées : toujours plus d'une scène */
    melees: "{n} scènes sans fiche",
  },
  /** Ce qui s'ajoute d'un geste à la sélection, après « Ajouter : » */
  sortes: {
    cours: "en cours",
    vides: "les textes vides",
    reprendre: "à reprendre",
  },
  sansTitre: "sans titre",
  sEnOccupe: "{eleve} s’en occupe",
  proposee: "Proposée à {eleve}",
  proposeeVh: "proposée à {eleve}",
  toutesLesScenesDe: "Toutes les scènes de {nom}",
  /** Les scènes cochées d'un chapitre : « 2 sur 5 » */
  surTotal: "{n} sur {total}",
  /** Le nom d'une scène dans un message : « S004 « La forêt » » */
  nomScene: "{ref} « {titre} »",
  unEleve: "un élève",
  versChapitre: "Passer par chapitre",
  repartir: "{n, plural, one {La répartir} other {Les répartir}} entre les élèves du chapitre",
  nePasRepartir: "Ne pas répartir",
  /** Le message de demande, avant de donner les scènes (F07-AC59) */
  demande: {
    une: "{eleve} s’occupe de {scene} ?",
    plusieurs: "Les élèves proposés s’occupent de ces {n} scènes ?",
    uneSuite: "Elle sera à son nom, comme les scènes déjà prises. Vous pourrez encore changer d’élève.",
    plusieursSuite: "Elles seront à leur nom, comme les scènes déjà prises. Vous pourrez encore changer d’élève.",
    repartir: "Répartir et imprimer",
    annuler: "Annuler",
  },
  /** Après « Répartir et imprimer » et « Annuler la répartition » */
  messages: {
    dejaPrises: "{n, plural, one {# scène venait d’être prise : elle reste} other {# scènes venaient d’être prises : elles restent}} à l’élève qui s’en occupe.",
    rendues: "{n, plural, one {# scène est de nouveau} other {# scènes sont de nouveau}} « Pas encore prise ».",
    gardees: "{n, plural, one {# a été prise} other {# ont été prises}} entre-temps par un autre élève.",
  },
  /** La note des scènes sans élève, dans les réglages */
  note: {
    une: "{scene} est proposée à {eleve} : elle sera à son nom à l’impression.",
    reparties: "{n} scènes sans élève sont réparties entre les élèves de leur chapitre : elles seront à leur nom à l’impression.",
    proposees: "{n} scènes sans élève sont proposées : elles seront à leur nom à l’impression.",
    reste: "{n, plural, one {# reste} other {# restent}} sans élève, sur aucune feuille.",
    restePlafond: "{n, plural, one {# reste} other {# restent}} sans élève, sur aucune feuille : chaque élève du chapitre a déjà {plafond, plural, one {# scène} other {# scènes}} à écrire.",
    aucunePlafond: "Aucune scène n’a pu être répartie : chaque élève du chapitre a déjà {plafond, plural, one {# scène} other {# scènes}} à écrire.",
    aucune: "Aucune scène n’a pu être répartie.",
    sansEleve: "{n} des {total} scènes choisies {n, plural, one {n’a} other {n’ont}} pas d’élève : sur aucune feuille.",
  },
  /** Ce que la barre dit des scènes sans élève, et qui ouvre les réglages */
  mention: {
    proposees: "{n, plural, one {# proposée} other {# proposées}}",
    sansEleve: "{n, plural, one {# sans élève, pas imprimée} other {# sans élève, pas imprimées}}",
  },
  rien: {
    sansEleve: "Aucune scène choisie n’a encore d’élève : rien à imprimer par élève.",
    pourEleve: "Rien à imprimer pour {eleve}.",
    rienAEcrire: "Rien à écrire ni à reprendre dans les scènes listées. Cochez des scènes dans la liste.",
    aucuneChoisie: "Aucune scène choisie. Cochez des scènes dans la liste.",
  },
  liste: {
    titre: "Les scènes",
    titreDe: "Les scènes {deEleve}",
    toutLeLivre: "Toutes les scènes du livre",
    toutesSes: "Toutes ses scènes",
    toutes: "Toutes les scènes",
    cochees: "{n, plural, one {# cochée} other {# cochées}} sur {total}",
    ajouter: "Ajouter :",
    aucuneScene: "{eleve} ne s’occupe d’aucune scène.",
    aucunChapitre: "{eleve} n’a aucun chapitre.",
    tousLesEleves: "Tous les élèves",
    sansScene: "Ce projet n’a pas encore de scène.",
  },
  reglages: {
    titre: "Les feuilles",
    bouton: "Réglages des feuilles",
    uneFeuille: "Une feuille",
    parChapitre: "par chapitre",
    parEleve: "par élève",
    pour: "Pour",
    eleve: "Élève",
    tousLesEleves: "Tous les élèves",
    suite: "À la suite, à découper",
    sansEleve: "Scènes sans élève",
    /** « Au plus [4] scènes à écrire par élève » : le nombre est une case entre les deux textes */
    auPlus: "Au plus",
    aEcrire: "{n, plural, one {scène} other {scènes}} à écrire par élève",
    auPlusNom: "Nombre de scènes à écrire par élève, au plus",
    question: "Que compte ce nombre ?",
    reponse1: "Ce qu’il reste à écrire à l’élève dans tout le projet, scènes déjà à son nom comprises. Un élève qui en a déjà autant ne reçoit rien de plus.",
    reponse2: "Il sert quand vous répartissez les scènes ou complétez un élève. Videz la case pour ne fixer aucun nombre.",
    completer: "Compléter jusqu’à {n, plural, one {# scène} other {# scènes}} :",
    ouCompleter: "ou compléter jusqu’à {n, plural, one {# scène} other {# scènes}} :",
    eleveNom: "{eleve} : {n, plural, one {# scène} other {# scènes}} à écrire",
    eleveNomPlus: "{eleve} : {n, plural, one {# scène} other {# scènes}} à écrire, {recu, plural, one {# de plus proposée} other {# de plus proposées}}",
    plusDeLibre: "Plus de scène libre cochée.",
  },
  /** Le nombre de scènes et de feuilles, dans la barre */
  decompte: {
    aucune: "Aucune feuille",
    feuilles: "{scenes, plural, one {# scène} other {# scènes}} sur {feuilles, plural, one {# feuille} other {# feuilles}}",
    /** À la suite : toujours plus d'une part */
    aDecouper: "{scenes, plural, one {# scène} other {# scènes}} en {feuilles} parties à découper",
  },
  imprimer: "Imprimer",
  imprimerALaSuite: "Imprimer à la suite",
  imprimerN: "Imprimer {n, plural, one {# feuille} other {# feuilles}}",
  reparties: "{n, plural, one {# scène répartie} other {# scènes réparties}}.",
  annulerRepartition: "Annuler la répartition",
  tantQue: "tant que vous restez sur cette page",
  precedente: "Feuille précédente",
  suivante: "Feuille suivante",
  apercuSuite: "Aperçu des fiches à la suite, à découper",
  apercuEleve: "Aperçu de la feuille de {eleve}",
  apercuChapitre: "Aperçu de la feuille du chapitre {nom}",
  piedSuite: "Fiches de rédaction · à recopier dans l’application",
  pied: "Fiche de rédaction · à recopier dans l’application",
  /** La feuille imprimée : elle s'adresse à l'élève */
  feuille: {
    decouper: "à découper",
    prenom: "Prénom :",
    /** {reference} : « S004 » */
    mode: "Sur ton cahier, recopie le repère de la scène ({reference}), puis écris ton texte.",
    dejaEcrit: "Déjà écrit",
    aReprendre: "À reprendre",
    sansRemarque: "Reprise demandée, sans remarque écrite.",
    /** {phrases} : les phrases des choix, séparées par « · » */
    choix: "À la fin, le lecteur pourra : {phrases}",
  },
  erreurs: {
    partage: "Ce partage n’a pas pu être lu.",
    repartir: "Les scènes n’ont pas pu être réparties. Réessayez.",
    repartition: "Cette répartition n’a pas pu être lue.",
    annuler: "La répartition n’a pas pu être annulée. Réessayez.",
  },
};
