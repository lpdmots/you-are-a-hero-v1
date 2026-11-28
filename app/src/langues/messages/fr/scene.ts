/**
 * La page d'une scène, pour l'adulte (F04, F07, F08, F11.1, F13) : son en-tête, sa copie, la fiche de
 * décision, la relecture, les remises, les encouragements, la correction et « ✦ Écrire », les aides du titre
 * et de la consigne, le numéro fixé, les versions précédentes ; et les tampons d'état et d'encouragement que
 * les écrans des élèves partagent.
 */
export const scene = {
  /** Repris par la correction, « ✦ Écrire », les versions précédentes et la page */
  pasEnregistre: "Vos dernières corrections ne sont pas encore enregistrées : réessayez dans un instant.",
  aideMuette: "L’aide n’a pas répondu. Le texte n’a pas changé.",
  changeEntreTemps: "Le texte a changé entre-temps : rien n’a été annulé.",
  laisser: "Laisser",
  redemander: "Redemander",
  annuler: "Annuler",
  fermer: "Fermer",
  mettreDansLaScene: "Mettre ce texte dans la scène",
  seModifie: "La proposition se modifie sur place.",
  nombreDeMots: "Nombre de mots approximatif",
  /** {mots} est déjà écrit (« 150 ») */
  environMots: "≈ {mots} mots",
  /** « Titre de scène — Titre du projet », faute de mieux */
  titrePage: "Scène",

  /** Le tampon qui change l'état (`EtatScene`) */
  etat: {
    /** {nom} : « S016 » ; {etat} : le nom du tampon, « À valider » */
    libelle: "État de {nom} : {etat}. Changer l’état",
    titre: "État de la scène",
  },

  /** Les tampons d'encouragement et le classement (`composants/Encouragements`), que les élèves lisent aussi */
  tampons: {
    /** {liste} : les catégories reçues, « Effort, Fine plume » */
    recus: "{n, plural, one {Encouragement : {liste}} other {Encouragements : {liste}}}",
    /** {categorie} : « Effort » */
    classement: "Classement, {categorie}",
    /** Le total de l'élève qui regarde, en tête de colonne */
    toi: "toi",
  },

  /** La page de la scène (`PageScene`) */
  page: {
    imagePosee: "L’image demandée est posée dans la scène.",
    unEleve: "Un élève",
    /** {ref} : « S004 » */
    toutAnnule: "{ref} a retrouvé le texte qu’elle avait à l’ouverture.",
    etatAttend: "Vos corrections ne sont pas encore enregistrées : l’état changera ensuite.",
    suspendueTexteCorrige: "Validation suspendue : le texte a changé pendant que vous le corrigiez. Relisez-le avant de choisir l’état.",
    /** {etat} : le nouvel état, « À valider » */
    suspendueEtat: "Validation suspendue : la scène est maintenant « {etat} » depuis votre lecture. Relisez le texte avant de choisir l’état.",
    suspendueTexte: "Validation suspendue : le texte a changé depuis votre lecture. Relisez le texte avant de choisir l’état.",
    /** {ref} : « S004 » ; {prenom} : l'élève qui n'est plus dans le chapitre */
    sansEleve: "{ref} est de nouveau en cours, sans élève : {prenom} n’est plus dans ce chapitre.",
    repriseDemandee: "Reprise demandée.",
    repriseDemandeePour: "Reprise demandée : {qui} la retrouvera dans « Mon travail ».",
    repriseRemarque: "Les élèves du chapitre peuvent lire la remarque.",
    /**
     * Après « Mettre ce texte dans la scène » (F08.1) ; {prenom} : « Bilal » ; {dePrenom} : « de Bilal », « d’Inès »
     * en français, le prénom seul dans les autres langues (de même pour {deQui})
     */
    remis: {
      ancien: "L’ancien texte est de nouveau le texte de la scène.",
      ancienGarde: "L’ancien texte est de nouveau le texte de la scène. Celui qu’il remplace est gardé à part.",
      eleve: "Le texte {dePrenom} est maintenant le texte de la scène.",
      unEleve: "Le texte de cet élève est maintenant le texte de la scène.",
      corrections: "Vos corrections sont maintenant le texte de la scène.",
      votre: "Votre texte est maintenant le texte de la scène.",
      garde: "L’ancien est gardé à part.",
      gardeArrete: "L’ancien est gardé à part, et {prenom} peut de nouveau écrire.",
      arrete: "{prenom} peut de nouveau écrire.",
    },
    /** Après « Ne plus garder ce texte » */
    retire: {
      ancien: "L’ancien texte de la scène n’est plus gardé.",
      eleve: "Le texte {dePrenom} n’est plus gardé : {prenom} peut de nouveau écrire dans cette scène.",
      unEleve: "Le texte de cet élève n’est plus gardé.",
      corrections: "Vos corrections ne sont plus gardées.",
      votre: "Votre texte n’est plus gardé.",
    },
    /** La fiche de décision, quand la page montre un autre texte que celui de la scène ; {sous} : « gardé à part mardi 6 octobre » */
    lisez: {
      ancien: "Vous lisez l’ancien texte de la scène, {sous}.",
      eleve: "Vous lisez le texte {dePrenom}, {sous}.",
      unEleve: "Vous lisez le texte de cet élève, {sous}.",
      corrections: "Vous lisez vos corrections, {sous}.",
      votre: "Vous lisez votre texte, {sous}.",
      /** {quand} : « 29 septembre », ou « 29 septembre, 10 h 42 » */
      remise: "Vous lisez le texte remis le {quand}.",
      correction: "Gardez ou laissez la correction proposée : l’état se choisira ensuite.",
      ecriture: "Gardez ou laissez le texte proposé : l’état se choisira ensuite.",
    },
    voirCorrections: "Voir vos corrections",
    voirTexte: "Voir ce texte",
    voirAncien: "Voir l’ancien texte",
    textesDeLaScene: "Textes de la scène",
    texteDeLaScene: "Texte de la scène",
    ongletsQuestion: "Que montrent ces onglets ?",
    ongletsCorrigez: "Vous corrigez le texte de la scène.",
    ongletsEcrivez: "Vous écrivez dans le texte de la scène.",
    ongletsRemis: "Ce que l’élève a remis reste conservé tel quel, dans son onglet.",
    ongletsGarde: "Un texte gardé à part attend votre décision dans le sien.",
    /** {nom} : l'élève ; {jour} : « mardi 6 octobre » ; {heure} : « 10 h 42 » */
    remisPar: "Remis par {nom} · {jour}, {heure} · conservé tel quel",
    texteRemisLe: "Texte remis le {jour}",
    /** {mention} : « tel que Bilal l’a écrit à 10 h 42 » */
    enLecture: "En lecture · {mention}",
    queFaire: "Que faire de ce texte ?",
    commandesQuestion: "Que font ces deux commandes ?",
    commandesNePlus: "« Ne plus garder ce texte » l’efface : le texte de la scène ne change pas.",
    commandesMettre: "« Mettre ce texte dans la scène » échange les deux : le texte de la scène est gardé à part à son tour.",
    commandesCopier: "Vous pouvez aussi copier un passage ici et le coller dans la scène.",
    nePlusGarder: "Ne plus garder ce texte",
    /** {ref} : « S004 » */
    autresCommandes: "Autres commandes de la scène {ref}",
    retirerDepart: "Retirer le départ du livre",
    depart: "Départ du livre",
    retirerFin: "Retirer le repère de fin",
    fin: "Fin de l’histoire",
    numeroLibere: "{ref} n’a plus de numéro fixé : le passage prend place à la suite des autres.",
    libererNumero: "Libérer le numéro",
    fixerNumero: "Fixer son numéro…",
    lireAlEssai: "Lire à l’essai d’ici",
    versions: "Versions précédentes",
    reintegrer: "Réintégrer dans le livre",
    exclure: "Exclure du livre",
    supprimer: "Supprimer",
    conflitClasse: "Quelqu’un a modifié cette scène pendant que vous la corrigiez. Vos corrections sont gardées à part ; la scène montre le texte à jour.",
    conflitPersonnel: "Vous avez modifié cette scène dans une autre fenêtre. Ce que vous veniez d’écrire ici est gardé à part ; la scène montre le texte à jour.",
    tantQue: "tant que vous restez sur cette page",
    /** Un seul texte gardé à part */
    gardeAncien: "L’ancien texte de la scène est gardé à part.",
    gardeArrete: "Un texte {dePrenom} est gardé à part : tant qu’il attend, {prenom} ne peut pas écrire dans cette scène.",
    gardeUnEleve: "Le texte d’un élève est gardé à part.",
    /** {jour} : « mardi 6 octobre » */
    gardeCorrections: "Vos corrections du {jour} sont gardées à part.",
    gardeVotre: "Votre texte du {jour} est gardé à part.",
    /** Plusieurs textes gardés à part ; {noms} : « Bilal et Inès » */
    gardesPlusieurs: "{n} textes sont gardés à part.",
    gardesArretes: "{n} textes sont gardés à part : tant qu’ils attendent, {noms} {nombre, plural, one {ne peut} other {ne peuvent}} pas écrire dans cette scène.",
    imageEnCreation: "Image en création…",
    imageAttend: "Image posée. Une autre proposition attend.",
    laVoir: "La voir",
    echec: "Vos dernières corrections ne sont pas encore enregistrées. Nouvel essai dans 10 s : gardez cette page ouverte.",
    reessayer: "Réessayer maintenant",
    enregistre: "Enregistré",
    pasEncore: "Pas encore enregistré",
    toutAnnuler: "Tout annuler",
    revenir: "Revenir au texte de l’ouverture ?",
    garder: "Garder",
    /** {ref} : « S004 » */
    libelleCopie: "Texte de la scène {ref}",
    correctionsEnregistrees: "Vos corrections sont enregistrées.",
    suivante: "Suivante à valider : {ref}",
    plusAValider: "Plus de scène à valider.",
    plusAValiderListe: "Plus de scène à valider dans cette liste.",
    versionRemise: "Ce texte est maintenant le texte de la scène. Celui qu’il remplace est dans les versions précédentes.",
    /** {numero} est déjà écrit (« 12 ») */
    numeroGarde: "{ref} garde le n° {numero}.",
    sansTitre: "Sans titre",
    horsDuLivre: "hors du livre",
    pageDeLaScene: "Consigne, remises et relecture : <lien>page de la scène</lien>",
    fil: "Fil d’Ariane",
    retourLecture: "Retour à la lecture d’essai",
    retourLivre: "Retour au Livre",
    retourFinir: "Retour aux scènes à finir",
    retourSuivi: "Retour au Suivi",
    /** {titre} : le titre du chapitre */
    retourChapitre: "Retour à {titre}",
    titre: "Titre de la scène",
    numeroFixe: "n° {numero} fixé",
    enregistrement: "Enregistrement…",
    pasPuEnregistrer: "Cela n’a pas pu être enregistré.",
    consigne: "Consigne",
    facultative: "facultative",
    sansConsigne: "sans consigne",
    consigneExempleIa: "Ce que la scène doit raconter, même en quelques mots.",
    consigneExemple: "Ce que la scène doit raconter.",
    consigneClasse: "Les élèves du chapitre la lisent dans la scène.",
    consignePersonnel: "Un rappel de ce que la scène doit raconter.",
  },

  /** La fiche de décision, la reprise, la remarque et les remises (`Relecture`) */
  relecture: {
    pretePourLivre: "Prête pour le livre",
    nonEnregistre: "Vos corrections ne sont pas enregistrées. L’état se choisira ensuite.",
    revenirChoisir: "Pour choisir l’état, revenez au texte de la scène.",
    revenirDecider: "Pour décider de l’état, revenez au texte de la scène.",
    texteDeLaScene: "Texte de la scène",
    quandMeme: "La déclarer prête quand même ?",
    declarer: "Déclarer prête",
    pasMaintenant: "Pas maintenant",
    prete: "Prête pour le livre.",
    retouches: "Vos retouches gardent cet état.",
    finiChoix: "Le texte est fini. Quand l’image et les choix vous conviennent aussi :",
    finiSans: "Le texte est fini. Quand l’image vous convient aussi :",
    encoreVide: "Le texte est encore vide.",
    quandChoix: "Quand le texte, l’image et les choix vous conviennent :",
    quandSans: "Quand le texte et l’image vous conviennent :",
    /** {par} : le prénom, ou « un élève » ; {jour} : « mardi 6 octobre » */
    remisPar: "Remis par <b>{par}</b> le {jour}.",
    unEleve: "un élève",
    attendRelecture: "Cette scène attend votre relecture.",
    validerQuestion: "Que change « Valider » ?",
    validerReponse: "Vous pouvez d’abord corriger le texte vous-même. Une fois validée, la scène est finie pour l’élève : il ne l’écrit plus. Il vous restera à la déclarer prête pour le livre.",
    valider: "Valider le travail élève",
    demanderReprise: "Demander une reprise…",
    /** {deQui} : « de Bilal », « d’Inès » */
    attenteDe: "En attente d’une nouvelle remise {deQui}.",
    attenteDes: "En attente d’une nouvelle remise des élèves.",
    /** {qui} : le prénom, ou « l’élève » */
    valideChoix: "Validé : {qui} a fini. Quand le texte, l’image et les choix vous conviennent :",
    valideSans: "Validé : {qui} a fini. Quand le texte et l’image vous conviennent :",
    lEleve: "l’élève",
    videEcrire: "Le texte est vide. Vous pouvez l’écrire ou le corriger vous-même.",
    pasRemis: "{qui} n’a pas encore remis ce texte. Vous pouvez l’écrire ou le corriger vous-même.",
    pasRemisEleve: "L’élève n’a pas encore remis ce texte. Vous pouvez l’écrire ou le corriger vous-même.",
    pourLeLivre: "Pour le livre",
    votreRelecture: "Votre relecture",
    remarque: "Remarque",
    remarquePour: "Remarque pour {qui}",
    remarqueAide: "facultative · lisible par les élèves du chapitre",
    pistesTitre: "Demander à l’IA des pistes de reprise",
    pistesEnCours: "Pistes…",
    pistes: "Proposer des pistes",
    demanderLaReprise: "Demander la reprise",
    votreRemarque: "Votre remarque",
    votreRemarquePour: "Votre remarque pour {qui}",
    sansRemarqueEcrite: "Reprise demandée, sans remarque écrite.",
    /** {quand} : « 29 septembre », ou « 29 septembre, 10 h 42 » quand deux remises sont du même jour */
    remisLe: "Remis le {quand}",
    remises: "Remises",
    sansRemarque: "Reprise demandée, sans remarque.",
  },

  /** L'aide à la correction (`Correction`) */
  correction: {
    rien: "Rien à corriger au degré {degre}.",
    gardes: "{n, plural, one {# changement gardé.} other {# changements gardés.}}",
    propositionMise: "La proposition est maintenant le texte de la scène.",
    retrouve: "La scène a retrouvé son texte d’avant la correction.",
    demander: "Demander à l’IA une correction",
    corriger: "Corriger",
    corrigerSelection: "Corriger la sélection",
    enCours: "Correction…",
    /** {nom} : « Orthographe » ; {longueur} : « ×1,5 », « ≈ 300 mots » */
    libelle: "Degré de correction : {degre}, {nom}",
    libelleLongueur: "Degré de correction : {degre}, {nom}, longueur {longueur}",
    degreNom: "Degré {degre} · {nom}",
    degre: "Degré {degre}",
    degreLongueur: "Degré {degre} · {longueur}",
    degres: "Degré de correction",
    parDefaut: " · par défaut",
    /** Ce que fait chaque degré, dans la liste des degrés */
    roles: {
      d1: "Les mots mal écrits, les terminaisons, les accords, les espaces et les majuscules ; la phrase ne change pas.",
      d2: "Le degré 1, plus la ponctuation qui manque et les tournures mal construites.",
      d3: "Répétitions, phrases trop longues, mots imprécis ; rien ne change à ce qui se passe.",
      d4: "Vocabulaire plus riche, phrases plus fluides ; mêmes événements.",
      d5: "Le texte s'améliore pour bien répondre à la consigne, sans événement ni personnage nouveau.",
    },
    /** {total} est déjà écrit */
    compte: "{n, plural, one {# changement} other {# changements}} sur {total}.",
    cliquez: "Cliquez un changement pour le refuser ou le rétablir.",
    garder: "Garder les changements",
    /** {avant} et {apres} sont déjà écrits */
    mots: "{avant} → {apres} mots.",
    /** {degre} : 2 ; {nom} : « Orthographe et grammaire » */
    enTete: "Correction proposée · Degré {degre} · {nom}",
    longueurProposition: "Longueur de la proposition",
    longueur: "Longueur",
    /** {mots} est déjà écrit */
    environ: "Environ {mots} mots",
    commeTexte: "{mots} mots, comme le texte",
    commeSelection: "{mots} mots, comme la sélection",
    memeLongueur: "Même longueur",
    /** {facteur} est déjà écrit (« 1,5 ») */
    facteur: "×{facteur}",
    ouEnviron: "ou environ",
    exemple: "ex. 100",
    motsUnite: "mots",
    selectionActuelle: "· sélection actuelle : {mots}",
    texteActuel: "· texte actuel : {mots}",
    dansLeTexte: "Correction proposée, dans le texte de la scène",
    /** {apres}, {avant} : les mots du changement */
    ajouter: "ajouter « {apres} »",
    retirer: "retirer « {avant} »",
    devient: "« {avant} » devient « {apres} »",
    /** {n} : le numéro du changement ; {nom} : « ajouter « grotte » » */
    refuse: "Changement {n} : {nom}. Refusé.",
    garde: "Changement {n} : {nom}. Gardé.",
    retablir: "Refusé. Cliquer pour le rétablir.",
    refuser: "Cliquer pour refuser ce changement.",
    consigne: "Consigne",
    comparer: "Textes à comparer",
    texteActuelTitre: "Texte actuel",
    proposition: "Proposition",
    telQuIlEst: "Texte de la scène, tel qu’il est",
    modifiable: "Proposition, modifiable",
    paragraphe: "Paragraphe proposé",
  },

  /** « ✦ Écrire » (`Ecriture`) */
  ecriture: {
    aVous: "Le texte est dans la scène. Vous vous en occupez maintenant.",
    dansLaScene: "Le texte est dans la scène.",
    vide: "La scène est de nouveau vide.",
    retire: "Le texte écrit est retiré ; le reste de la scène est inchangé.",
    demander: "Demander à l’IA d’écrire la scène, d’après sa consigne s’il y en a une",
    enCours: "Écriture…",
    ecrire: "Écrire",
    /** {mots} est déjà écrit */
    longueur: "Longueur : environ {mots} mots",
    environ: "Environ",
    motsUnite: "mots",
    /** {eleve} : le prénom de l'élève */
    sOccupe: "{eleve} s’occupe de cette scène",
    quandMeme: "Écrire quand même",
    attribuee: "Si vous gardez le texte écrit par l’IA, la scène vous sera attribuée.",
    nEcriraPlus: "{eleve} ne l’écrira plus.",
    propose: "Texte proposé · environ {mots} mots",
    modifiable: "Texte proposé, modifiable",
    ecrits: "{mots} mots.",
    aLaPlace: "En la gardant, vous vous occupez de la scène à la place de {eleve}.",
  },

  /** Le ✦ du titre et « ✦ Formuler » (`AidesDeScene`) */
  aides: {
    pasEnregistre: "Vos dernières modifications ne sont pas encore enregistrées : réessayez dans un instant.",
    dejaPosee: "Cette image est déjà posée dans la scène.",
    titreChange: "Titre changé.",
    proposerTitres: "Proposer des titres",
    demanderTitres: "Demander à l’IA des titres",
    titresProposes: "Titres proposés",
    cliquez: "cliquez pour l’utiliser",
    autresTitres: "D’autres titres",
    consigneEtListe: "Consigne et liste remplacées.",
    consigneRemplacee: "Consigne remplacée.",
    formulerClasse: "Demander à l’IA de formuler la consigne d’après vos mots",
    formulerPersonnel: "Demander à l’IA une note d’intention d’après vos mots",
    formuler: "Formuler",
    proposeesClasse: "Consigne et liste proposées",
    proposee: "Consigne proposée",
    modifiable: "modifiable",
    listeProposee: "Liste proposée",
    elementPropose: "Élément proposé",
    utiliser: "Utiliser",
  },

  /** « Encouragements pour Bilal » (`Encouragements`, la fiche de la scène) */
  encouragements: {
    sansEleve: "Aucun élève ne s’occupe de cette scène.",
    enseignant: "Aucun élève ne s’occupe de cette scène : elle est à votre nom.",
    texteVide: "Pas encore de texte à encourager.",
    titre: "Encouragements",
    titrePour: "Encouragements pour {nom}",
    deja: "Encouragements déjà donnés sur cette scène",
    /** {categorie} : « Effort » ; {nom} : l'élève d'avant */
    pour: "{categorie}, pour {nom}",
  },

  /** « Fixer son numéro… » (`FicheNumero`) */
  numero: {
    /** {nom} : « S004 » */
    titre: "Fixer le numéro de {nom}",
    fermer: "Fermer la fiche",
    instant: "Un instant…",
    /** {numero} est déjà écrit */
    porte: "Ce passage porte le n° {numero}.",
    sansNumero: "Ce passage n’a pas encore de numéro : il est hors du livre.",
    garde: "Fixé, il le gardera, même si d’autres passages changent de place.",
    garderCe: "Garder ce numéro",
    autre: "Ou un autre numéro",
    fixer: "Fixer ce numéro",
    /** {voulu} est déjà écrit */
    tropGrand: "Le livre ne compte que {total, plural, one {# passage} other {# passages}} pour l’instant. Le numéro sera fixé ; il faudra que le livre atteigne {voulu} passages avant le PDF définitif.",
  },

  /** « Versions précédentes » (`VersionsPrecedentes`) ; {jour} : « mardi 6 octobre » ; {heure} : « 10 h 42 » */
  versions: {
    remplace: "Texte remplacé {jour} à {heure}",
    personnel: "Avant les modifications du {jour}",
    adulte: "Avant vos modifications, {jour}",
    /** {dePrenom} : « de Bilal », « d’Inès » */
    eleve: "Avant les modifications {dePrenom}, {jour}",
    unEleve: "Avant les modifications d’un élève, {jour}",
    titre: "Versions précédentes",
    sous: "Le texte tel qu’il était avant d’être modifié, une fois par personne et par jour.",
    chargement: "Chargement…",
    aucune: "Aucune version précédente pour cette scène. Il s’en garde une dès qu’un texte déjà écrit est modifié.",
  },

  /** Les refus des actions et du serveur */
  erreurs: {
    existePlus: "Cette scène n’existe plus.",
    etatPasChange: "L’état n’a pas pu être changé. Réessayez.",
    encouragementInconnu: "Cet encouragement n’existe pas.",
    encouragementRate: "L’encouragement n’a pas pu être enregistré. Réessayez.",
    reglageIllisible: "Ce réglage n’a pas pu être lu.",
    reglageRate: "Le réglage n’a pas pu être enregistré. Réessayez.",
    selectionSansRecit: "La sélection ne touche aucun paragraphe de récit.",
    texteVide: "Le texte est vide.",
    pasMis: "Ce texte n’a pas pu être mis dans la scène.",
    dejaEcrite: "La scène a déjà un texte.",
  },
};
