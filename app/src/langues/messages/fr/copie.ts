/**
 * La copie, la page où l'on écrit le récit d'une scène (F04, F05.2, F08), que l'adulte et les élèves partagent.
 * Ce qui s'adresse à l'élève est tutoyé ; ce qui vaut pour les deux choisit sa forme par `{qui, select, adulte {…}
 * other {…}}` (`qui` vaut « adulte » ou « eleve »). Les phrases de choix automatiques et les
 * renvois (« Rendez-vous au 12 », « Suite ») sont au livre (lot 4).
 */
export const copie = {
  /** Ce que dit la copie tant qu'elle est vide, pour l'adulte */
  invite: "Écrivez ici.",
  /** La mise en forme : le nom du bouton et la lettre qu'il porte */
  marques: {
    gras: "Gras",
    italique: "Italique",
    souligne: "Souligné",
    lettreGras: "G",
    lettreItalique: "I",
    lettreSouligne: "S",
  },
  outils: {
    barre: "Outils de la copie",
    placer: "Placez le curseur dans un paragraphe de récit",
    proteger: "Protéger",
    retirerProtection: "Retirer la protection",
    inserer: "Insérer",
    /** Au pied de la liste « Insérer » : <kbd> entoure la barre oblique */
    astuce: "ou tapez <kbd>/</kbd> dans le texte",
    commandes: "Commandes",
    entree: "Entrée",
    idees: "Idées de choix",
    ideesAide: "Demander à l’IA des idées de choix pour la fin de la scène",
  },
  /** Ce que « / » et « Insérer » proposent : le nom de la commande, puis ce qu'elle fait */
  commandes: {
    choix: "Choix",
    choixAide: "Une phrase qui mène à une autre scène",
    action: "Action de jeu",
    actionAide: "Ce que le lecteur fait sur sa feuille d’aventure",
    objet: "Objet",
    objetAide: "Un nom de la liste des objets de l’histoire",
    personnage: "Personnage",
    personnageAide: "Un nom de la liste des personnages",
    image: "Image",
    imageAide: "Dans le texte, ou sur la ligne",
    note: "Note",
    noteAide: "Pour vous seul, jamais imprimée",
  },
  voisines: {
    case: "Scènes voisines",
    reglage: "{qui, select, adulte {Ce réglage vaut pour toutes vos scènes} other {Ce réglage vaut pour toutes tes scènes}}",
    affichees: "{qui, select, adulte {Les scènes voisines s’affichent, dans toutes vos scènes.} other {Les scènes voisines s’affichent, dans toutes tes scènes.}}",
    masquees:
      "{qui, select, adulte {Les scènes voisines ne s’affichent plus, dans aucune de vos scènes. Vous pouvez recocher la case.} other {Les scènes voisines ne s’affichent plus, dans aucune de tes scènes. Tu peux recocher la case.}}",
    avant: "Juste avant",
    apres: "Juste après",
    /** {titre} est « Juste avant » ou « Juste après » ; {n} vaut 2 ou plus */
    onglets: "{titre} : {n} scènes",
    sansTitre: "scène sans titre",
    autreChapitre: "Autre chapitre",
    lienCache: "lien caché",
    siLeLecteur: "si le lecteur choisit « {libelle} »",
    ouvrir: "Ouvrir",
    /** {nom} est « S004 La forêt » */
    ouvrirLaquelle: "Ouvrir {nom}",
    ouvrirLaScene: "Ouvrir la scène",
  },
  /** Ce que la copie vient de faire, dit sous le texte ; {nom} est la scène, « S004 « La forêt » » */
  messages: {
    annuler: "Annuler",
    fermer: "Fermer ce message",
    laScene: "La scène",
    /** La même, au milieu d'une phrase (« vers la scène ») */
    laSceneMin: "la scène",
    imageCollee: "L’image n’a pas été collée : une image s’ajoute avec le bouton « Image ».",
    choixSupprimes: "{n, plural, one {# choix supprimé. La scène où il menait est toujours là.} other {# choix supprimés. Les scènes où ils menaient sont toujours là.}}",
    renvoisRetires: "{n, plural, one {# renvoi retiré. La scène où il menait est toujours là.} other {# renvois retirés. Les scènes où ils menaient sont toujours là.}}",
    actionsSupprimees: "{n, plural, one {# action de jeu supprimée.} other {# actions de jeu supprimées.}}",
    imagesSupprimees: "{n, plural, one {# image supprimée. Elle reste parmi les images du projet.} other {# images supprimées. Elles restent parmi les images du projet.}}",
    choixDeplaces: "{n, plural, one {# choix déplacé.} other {# choix déplacés.}}",
    choixCopies: "{n, plural, one {# choix copié.} other {# choix copiés.}}",
    phrasesEcartees:
      "{n, plural, one {La phrase de choix n’a pas été collée : {qui, select, adulte {vous ne pouvez} other {tu ne peux}} pas créer ce choix ici.} other {# phrases de choix n’ont pas été collées : {qui, select, adulte {vous ne pouvez} other {tu ne peux}} pas créer ces choix ici.}}",
    actionsEcartees:
      "{n, plural, one {L’action de jeu n’a pas été collée : {qui, select, adulte {vous ne pouvez} other {tu ne peux}} pas en écrire ici.} other {# actions de jeu n’ont pas été collées : {qui, select, adulte {vous ne pouvez} other {tu ne peux}} pas en écrire ici.}}",
    imagesEcartees:
      "{n, plural, one {L’image n’a pas été collée : {qui, select, adulte {une image se pose avec le bouton « Image »} other {tu ne peux pas ajouter d’image ici}}.} other {# images n’ont pas été collées : {qui, select, adulte {une image se pose avec le bouton « Image »} other {tu ne peux pas ajouter d’image ici}}.}}",
    sceneCreee: "{qui, select, adulte {{nom} est créée. Vous restez dans cette scène.} other {{nom} est créée. Tu restes dans cette scène.}}",
    sceneCreeeAilleurs: "{qui, select, adulte {{nom} est créée dans un autre chapitre. Vous restez dans cette scène.} other {{nom} est créée dans un autre chapitre. Tu restes dans cette scène.}}",
    suiteSansDestination: "La suite est ajoutée, sans destination : elle bloquera le PDF définitif tant qu’elle n’en a pas.",
    choixSansDestination: "Le choix est ajouté, sans destination : il bloquera le PDF définitif tant qu’il n’en a pas.",
    suiteAjoutee: "La suite est ajoutée.",
    choixAjoute: "Le choix est ajouté.",
    autreChoix: "Ajouter un autre choix",
    /** {erreur} est la phrase du refus */
    ideesRefusees: "Les idées n’ont pas été ajoutées : {erreur}",
    ideesAjoutees: "{n, plural, one {# choix ajouté} other {# choix ajoutés}} à la fin de la scène.",
    /** {titres} : les titres des scènes créées, chacun écrit par « titreCree », séparés par des virgules */
    ideesAjouteesAvecScenes: "{n, plural, one {# choix ajouté} other {# choix ajoutés}} à la fin de la scène, et {k, plural, one {# scène créée} other {# scènes créées}} dans le chapitre : {titres}.",
    titreCree: "« {titre} »",
    sansTitre: "sans titre",
    ideesRetireesAvecScenes: "Les choix et les scènes créées sont retirés. Les idées restent à cocher.",
    ideesRetirees: "Les choix sont retirés. Les idées restent à cocher.",
    /** {numero} est le numéro du passage */
    lienCreeNumero: "Le lien caché est créé, vers {nom}, n° {numero}. Il ne s’imprime pas : l’énigme s’écrit dans le texte.",
    lienCree: "Le lien caché est créé, vers {nom}. Il ne s’imprime pas : l’énigme s’écrit dans le texte.",
    /** {numero} est le numéro du passage, ou « … » */
    choixCache: "Le choix est caché : c’est maintenant un lien caché, hors du récit. {nom} garde le n° {numero}.",
    lienDevenuChoix: "Le lien caché est devenu une phrase de choix, à la fin du texte.",
    lienRetireFixe: "Lien caché retiré. {nom} garde le n° {numero} fixé.",
    lienRetire: "Lien caché retiré.",
    liberer: "Libérer le numéro",
    libere: "{nom} n’a plus de numéro fixé.",
    pasLibere: "Le numéro n’a pas pu être libéré.",
    choixRetire: "Choix retiré. La scène {nom} reste dans le chapitre.",
    supprimerLaScene: "Supprimer aussi la scène",
    sceneSupprimee: "{nom} est supprimée.",
    scenePasSupprimee: "La scène n’a pas pu être supprimée.",
  },
  /** Les blocs du texte : ce qui se lit dans la marge et sur les blocs, jamais imprimé */
  blocs: {
    numeroAVenir: "numéro à venir",
    sansDestination: "Sans destination",
    autreChapitre: "autre chapitre",
    /** {nomChapitre} est le nom du chapitre où mène le choix */
    autreChapitreNomme: "autre chapitre · {nomChapitre}",
    nouveauChoix: "Nouveau choix",
    nouvelleAction: "Nouvelle action de jeu",
    ecrireAuDessus: "Écrire au-dessus",
    paragrapheAuDessus: "Écrire un paragraphe au-dessus",
    /** {nom} est le nom que l'enseignant affiche aux élèves, « M. Dupont » */
    preparePar: "Préparé par {nom}",
    prepareParEnseignant: "Préparé par ton enseignant(e)",
    paragrapheProtege: "Paragraphe protégé : les élèves écrivent autour",
    actionPreparee: "Action de jeu préparée : tu écris autour",
    choixPrepare: "Choix préparé : tu écris autour",
    tirer: "Tirer pour déplacer",
    aDeplacer: "élément à déplacer",
    deplacerAction: "Déplacer cette action de jeu",
    deplacerImage: "Déplacer cette image",
    deplacerNote: "Déplacer cette note",
    deplacerChoix: "Déplacer cette phrase de choix",
    actionDeJeu: "Action de jeu",
    protegee: "protégée",
    formules: "Formules…",
    supprimer: "Supprimer",
    reglerImage: "Régler cette image",
    pleinePage: "pleine page dans le livre",
    /** {alt} est ce que montre l'image */
    reglerSymbole: "Régler l’image {alt}",
    reglerSymboleSansNom: "Régler l’image sur la ligne",
    note: "Note · pour vous seul, jamais imprimée",
    reglerChoix: "Régler ce choix",
    /** <b> entoure le numéro */
    enigme: "Ton énigme doit conduire au numéro <b>{numero}</b>",
    enigmeSansNumero: "Ton énigme doit conduire à un passage qui n’a pas encore de numéro.",
    lienCache: "Lien caché",
    sceneSupprimee: "scène supprimée",
    numeroDepart: "n° 1 · départ du livre",
    numeroFixe: "n° {numero} fixé",
    numeroNonFixe: "n° {numero}, non fixé",
    texteVide: "Ce texte est vide.",
  },
  /** Les liens cachés (F05.1) : sous le texte, et leur fiche */
  liaisons: {
    horsRecit: "Hors du récit",
    horsRecitTitre: "Hors du récit · jamais imprimé",
    regler: "Régler ce lien",
    /** {nom} est la scène où mène le lien */
    titreNomme: "Lien caché · {nom}",
    titre: "Lien caché",
    fermer: "Fermer la fiche",
    aide: "Le lecteur trouve lui-même où poursuivre : rien ne s’imprime ici. L’énigme s’écrit dans le texte.",
    numeroTitre: "Le numéro que doit donner l’énigme",
    depart: "{nom} est le départ du livre : il porte toujours le n° 1.",
    fixe: "{nom} porte le n° {numero}, fixé : le passage le garde, même si d’autres changent de place.",
    nonFixe: "{nom} porte le n° {numero}. Il n’est plus fixé : il peut changer.",
    horsDuLivre: "{nom} n’a pas de numéro : elle est hors du livre.",
    fixerCeluiCi: "Fixer le n° {numero}",
    autreNumero: "Un autre numéro",
    fixer: "Fixer ce numéro",
    supprimee: "Ce lien caché mène à une scène supprimée. Retirez-le, ou restaurez la scène depuis la corbeille du projet.",
    proposer: "Proposer comme choix",
    proposerAide: "Une phrase de choix remplace alors le lien caché, à la fin du texte.",
    libelle: "Ce que fait le lecteur",
    exemple: "Par exemple : Déchiffrer les symboles",
    retirer: "Retirer ce lien caché",
  },
  /** Un choix nommé dans un message (`leChoixTraduit`, `supprimeDitTraduit`, `nomDuChoixTraduit` de domaine/copie) */
  choix: {
    leChoix: "Le choix « {libelle} »",
    suite: "Suite",
    laSuite: "La suite",
    supprime: "Le choix « {libelle} » est supprimé.",
    suiteSupprimee: "La suite est supprimée.",
    lienCache: "Lien caché",
  },
  /**
   * Un texte gardé à part, selon son auteur (`nomDeTexteTraduit`, F08.1) : {jour} est « mardi 6 octobre »,
   * {heure} « 10 h 42 » ; {dePrenom} est « de Bilal » ou « d’Inès », {prenom} le prénom seul
   */
  textesGardes: {
    ancienTitre: "Ancien texte de la scène",
    ancienSous: "gardé à part {jour}",
    ancienMention: "tel qu’il était à {heure}",
    ancienEnPhrase: "l’ancien texte de la scène",
    eleveTitre: "Texte {dePrenom}",
    eleveSous: "gardé à part {jour}",
    eleveMention: "tel que {prenom} l’a écrit à {heure}",
    eleveEnPhrase: "le texte {dePrenom}",
    inconnuTitre: "Texte d’un élève",
    inconnuSous: "gardé à part {jour}",
    inconnuMention: "tel qu’il a été écrit à {heure}",
    inconnuEnPhrase: "le texte de cet élève",
    correctionsTitre: "Vos corrections",
    correctionsSous: "gardées à part {jour}",
    correctionsMention: "telles que vous les avez écrites à {heure}",
    correctionsEnPhrase: "vos corrections",
    votreTitre: "Votre texte",
    votreSous: "gardé à part {jour}",
    votreMention: "tel que vous l’avez écrit à {heure}",
    votreEnPhrase: "votre texte",
  },
  /** L'enregistrement d'un champ (`useEnregistrement`) */
  enregistrement: {
    echec: "Cela n’a pas pu être enregistré.",
  },
  /** Les refus des actions sur les textes d'une scène (actions-texte.ts) */
  actions: {
    limiteScenes: "La scène n’a pas été ajoutée : le livre gratuit est complet.",
    limiteImages: "L’image n’a pas été posée : le livre gratuit est complet.",
    sceneDisparue: "Cette scène n’existe plus.",
    texteChange: "Le texte a changé entre-temps : rien n’a été annulé.",
    plusGarde: "Ce texte n’est plus gardé à part.",
    pasFait: "Cela n’a pas pu être fait. Réessayez.",
    introuvable: "Ce texte ne peut plus être retrouvé.",
    pasMis: "Le texte n’a pas pu être mis dans la scène. Réessayez.",
    versionDisparue: "Cette version n’existe plus.",
    chapitreInconnu: "Ce chapitre n’existe pas.",
    pasCreee: "La scène n’a pas pu être créée. Réessayez.",
    numeroInvalide: "Écrivez un numéro entre 1 et 9999.",
    pasFixe: "Le numéro n’a pas pu être fixé. Réessayez.",
    /** {numero} est le numéro voulu, {nom} la scène qui le porte, « S004 « La forêt » » */
    numeroPris: "Le n° {numero} est déjà celui de {nom}.",
    departUn: "Le départ du livre porte toujours le n° 1.",
    projetInconnu: "Projet inconnu.",
    pasLibere: "Le numéro n’a pas pu être libéré. Réessayez.",
  },
};
