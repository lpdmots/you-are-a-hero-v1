/** La page d'un chapitre et la copie d'une scène côté élève (F05, F06.3, F07.2, F07.3, F16.6), et leurs commandes. L'élève est tutoyé partout. */
export const eleveScene = {
  /**
   * Les mots de plusieurs écrans. {prof} est le nom de l'enseignant que lisent les élèves (« Mme Laurent », ou
   * « ton enseignant(e) » quand l'adulte n'a pas écrit de nom), mis en majuscule en tête de phrase.
   *
   * `{nomDonne, select, other {}}`, vide en français : l'écran passe `{nomDonne}` (`oui` ou `non` : l'adulte a-t-il
   * écrit un nom ?), dont l'allemand et l'italien ont besoin (« von Frau Becker », « von deiner Lehrkraft »). De même
   * `{n, select, other {}}`, le nombre de scènes, pour « I’ll write it » ou « them ».
   */
  commun: {
    filAriane: "Fil d’Ariane",
    retourTravail: "Retour à Mon travail",
    annuler: "Annuler",
    /** Défaire ce que l'élève vient de faire de « qui s'en occupe » */
    defaire: "Annuler",
    tuTenOccupes: "Tu t’en occupes",
    arret: "Ton texte est gardé à part. {prof} doit le regarder avant que tu écrives ici.",
  },
  /** La page d'un chapitre (`chapitre/[id]`) ; {ref} est la référence d'une scène, « S004 » */
  chapitre: {
    titrePage: "Mon chapitre",
    /** Qui écrit la scène, sur sa carte de « Chemins », et l'élève lui-même parmi ceux du chapitre */
    toi: "Toi",
    ajoutee: "{ref} est ajoutée à la fin du chapitre.",
    supprimee: "{ref} est supprimée.",
    placeeAvant: "{ref} est placée avant {autre}.",
    placeeFin: "{ref} est placée à la fin du chapitre.",
    /** Ce que fera l'élève en ouvrant la scène */
    ouvrir: {
      lire: "Lire",
      reprendre: "Reprendre",
      ecrire: "Écrire",
      continuer: "Continuer",
    },
    /** {action} est « Lire », « Écrire »… */
    ouvrirScene: "{action} {ref}",
    ouvrirSceneTitre: "{action} {ref} — {titre}",
    /** {refs} : « S004, S007 » */
    prises: "Tu t’occupes maintenant de {refs}.",
    /** {liste} : « S004 (Alice), S007 (Bilal) » */
    aLaPlace: "À la place de : {liste}. Les textes ne changent pas.",
    changees: "{refs} {n, plural, one {vient de changer : elle n’est pas à toi} other {viennent de changer : elles ne sont pas à toi}}.",
    choisir: "Choisir {ref} pour m’en occuper",
    autresCommandes: "Autres commandes de la scène {ref}",
    changerTitre: "Changer le titre",
    donnerTitre: "Donner un titre",
    supprimer: "Supprimer",
    titreScene: "Titre de la scène",
    enregistrer: "Enregistrer",
    sansTitre: "sans titre",
    /** {nom} : le prénom d'un camarade, ou le nom de l'enseignant */
    sEnOccupe: "{nom} s’en occupe",
    meta: "{partie} · {n, plural, =0 {aucune scène} one {# scène} other {# scènes}}",
    elevesDuChapitre: "Élèves du chapitre",
    ouSePasse: "Où se passe ce chapitre",
    vue: "Vue du chapitre",
    chemins: "Chemins",
    scenes: "Scènes",
    ajouterScene: "Ajouter une scène",
    pasLeTien: "Ce chapitre n’est pas le tien : tu peux le lire, pas l’écrire.",
    videOrganise: "Ce chapitre n’a pas encore de scène. Ajoute la première.",
    videProf: "Ce chapitre n’a pas encore de scène. {prof} va en ajouter.",
    /** Le nom d'une scène introuvable, pour le lecteur d'écran pendant un déplacement */
    laScene: "la scène",
    selection: "Sélection",
    compte: "<b>{n}</b> {n, plural, one {scène} other {scènes}} : {refs}",
    dejaPrise: "{ref} : {nom} s’en occupe",
    /** {n} : le nombre de camarades qui s'en occupent déjà */
    parle: "{n, plural, one {Parle-lui} other {Parle-leur}} d’abord, ou à {prof}.",
    seulementLibres: "Seulement les libres",
    jeMenOccupe: "Je m’en occupe{n, select, other {}}",
    supprimerTitre: "Supprimer {ref} ?",
    supprimerScene: "Supprimer la scène",
    pasRetrouver: "Tu ne pourras pas la retrouver toi-même.",
    profRemettra: "{prof} pourra la remettre.",
  },
  /** La page d'une scène (`scene/[id]`) */
  scene: {
    titrePage: "Ma scène",
    caseNonEnregistree: "La case n’a pas pu être enregistrée. Réessaie.",
    /** {deNom} est déjà élidé : « d’Inès », « de Bilal » */
    aLaPlaceDe: "Tu t’occupes maintenant de cette scène, à la place {deNom}.",
    peutEcrire: "Tu peux de nouveau écrire.",
    peutEtreModifie: "Ce texte peut de nouveau être modifié.",
    vientDeChanger: "Cette scène vient de changer : regarde qui s’en occupe maintenant.",
    pasEncoreEnregistre: "Ton texte n’est pas encore enregistré : réessaie dans un instant.",
    /** Pourquoi la scène se lit sans s'écrire */
    lecture: {
      arrete: "Tu ne peux pas écrire ici pour l’instant",
      enseignant: "Tu peux lire, pas écrire : {prof} s’en occupe",
      valider: "Tu ne peux plus écrire : {prof} relit",
      valide: "Tu ne peux plus écrire : c’est validé",
      autre: "Tu peux lire, pas écrire",
    },
    libelleTexte: "Ton texte, scène {ref}",
    invite: "Écris ici.",
    tonTexteCorrige: "Ton texte, avec les corrections de {prof}{nomDonne, select, other {}}",
    tonTexte: "Ton texte",
    /** Le pied de la copie : l'enregistrement, la remise et les incidents (F07.1, F08.1) */
    pied: {
      sceneChangee: "Cette scène a changé pendant que tu écrivais : tu ne peux plus y écrire. Ce que tu venais d’écrire est gardé. Appelle {prof}.",
      conflit: "Quelqu’un d’autre a écrit dans cette scène en même temps que toi. Ton texte est gardé. Arrête d’écrire et appelle {prof}.",
      pasRemis: "Ton texte n’est pas remis : il n’est pas encore enregistré. Ne ferme pas cette page et appelle {prof}.",
      pasEnregistre: "Ton texte n’est pas encore enregistré. Tu peux continuer, mais ne ferme pas cette page.",
      derniere: "Enregistrement de ta dernière phrase…",
      ecrisDabord: "Écris d’abord ton texte.",
      caYEst: "Ça y est, ton texte est enregistré.",
      enregistre: "Enregistré",
      enregistrement: "Enregistrement…",
      remettreQuandMeme: "Remettre quand même",
      remettre: "Remettre à {prof}{nomDonne, select, other {}}",
    },
    /** {dePrenom} est déjà élidé : « d’Inès », « de Bilal » */
    texteDe: "Le texte {dePrenom}",
    texteDeLaScene: "Le texte de la scène",
    libelleLu: "Texte de la scène {ref}",
    relitTon: "{prof} relit ton texte.",
    relitCe: "{prof} relit ce texte.",
    /** À la suite de « Mme Laurent relit ce texte. » ; {nom} est le camarade qui l'a remis */
    remisPar: "C’est {nom} qui l’a remis.",
    modifierMon: "Modifier encore mon texte",
    modifierCe: "Modifier encore ce texte",
    validePar: "Validé par {prof}{nomDonne, select, other {}}",
    validePrete: "Validé par {prof}, prêt pour le livre{nomDonne, select, other {}}",
    pourChanger: "Pour changer quelque chose, demande à {prof}.{nomDonne, select, other {}}",
    /** {titre} : le titre du chapitre */
    retourA: "Retour à {titre}",
    sansTitre: "Scène sans titre",
    menuQui: "Tu t’en occupes. Changer",
    neMenOccupePlus: "Je ne m’en occupe plus",
    resteDans: "Ton texte reste dans la scène.",
    remis: "<b>C’est remis !</b> Tu ne peux plus écrire dedans pendant que {prof} le relit.",
    pris: "<b>Tu t’occupes maintenant de cette scène</b>.",
    /** {deNom} est déjà élidé : « d’Inès », « de Bilal » */
    prisALaPlace: "<b>Tu t’occupes maintenant de cette scène</b>, à la place {deNom}.",
    rendu: "<b>Tu ne t’occupes plus de cette scène.</b> Ton texte reste dedans.",
    /** {nom} : le camarade qui s'occupe de la scène */
    camaradePrendre: "{nom} s’occupe de cette scène. Tu peux la lire. Pour écrire dedans, parle-lui d’abord, ou à {prof}.",
    mOccuper: "M’occuper de cette scène",
    camarade: "{nom} s’occupe de cette scène. Tu peux la lire.",
    enseignant: "{prof} s’occupe de cette scène. Tu peux la lire.",
    sectionTexte: "Texte de la scène",
    consigne: "La consigne",
    encourage: "{prof} t’encourage",
    sansConsigne: "Pas de consigne écrite. Suis celle que {prof} t’a donnée.",
  },
  /** La remarque de l'enseignant (F07.3) ; {jour} « mardi 6 octobre », {heure} « 10 h 42 » */
  remarque: {
    enGrand: "{prof} te demande de reprendre ton texte",
    sansRemarqueGrand: "Pas de remarque écrite. Si tu ne sais pas quoi changer, demande à {prof}.{nomDonne, select, other {}}",
    jaiLu: "J’ai lu, j’écris",
    sansRemarque: "Reprise demandée, sans remarque écrite.",
    /** {prenom} : le camarade à qui la reprise est signalée */
    pour: "{jour} · pour {prenom}",
    pourCamarade: "Tu peux lire cette remarque ; c’est {prenom} qui s’occupe de la reprise.",
    hesites: "Si tu hésites, demande une explication en classe.",
    voirMon: "Voir mon texte du {jour}",
    masquerMon: "Masquer mon texte du {jour}",
    /** {dePrenom} est déjà élidé : « d’Inès », « de Bilal » */
    voirDe: "Voir le texte {dePrenom} du {jour}",
    masquerDe: "Masquer le texte {dePrenom} du {jour}",
    remisLe: "Remis le {jour}, {heure}",
    remisParLe: "Remis par {nom} le {jour}, {heure}",
    texteRemisLe: "Texte remis le {jour}",
    titre: "Remarque de {prof}{nomDonne, select, other {}}",
  },
  /** « Mon idée d'image » (F10.2) */
  idee: {
    titre: "Mon idée d’image",
    ecrite: "écrite",
    aide: "Décris l’image que tu imagines pour cette scène : le lieu, ce qu’on voit, la lumière.",
    exemple: "Une grotte pleine de cristaux bleus qui brillent dans le noir",
    enregistrement: "Enregistrement…",
    enregistree: "Enregistrée.",
    erreur: "Ton idée n’a pas été enregistrée. Réessaie.",
  },
  /** Les refus des commandes de l'élève (`travail/actions.ts`) */
  actions: {
    refus: "Tu ne peux pas faire cela dans ce chapitre.",
    /** Le livre a atteint sa taille gratuite : l'élève ne voit ni le pass ni son prix (`LIMITE_POUR_L_ELEVE`) */
    limite: "Le livre a atteint sa taille pour l’instant. Demande à ton enseignant(e).",
  },
};
