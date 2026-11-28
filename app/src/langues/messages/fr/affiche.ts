/** L'affiche de la classe et les étiquettes des élèves (F06-AC67, AC69, AC70, F16-AC04) : `page` dans la langue de l'adulte, `feuilles` dans celle de la classe. */
export const affiche = {
  /** Ce que lit l'adulte autour des feuilles, dans sa langue */
  page: {
    titre: "Imprimer",
    /** {nom} : le nom de la classe */
    retour: "Retour à {nom}",
    ceQuOnImprime: "Ce qu’on imprime",
    etiquettes: "Étiquettes des élèves",
    affiche: "Affiche de la classe",
    eleves: "Élèves",
    touteLaClasse: "Toute la classe",
    maison: "Avec l’identifiant et le mot de passe de la classe",
    maisonAide: "Pour travailler à la maison. Si le mot de passe change, ces étiquettes sont à réimprimer.",
    /** {n} étiquettes, {nf} feuilles ; jamais zéro (le texte `aucunEleve` le remplace) */
    compteEtiquettes: "<b>{n, plural, one {# étiquette} other {# étiquettes}}</b> sur {nf, plural, one {# feuille} other {# feuilles}}",
    aucunEleve: "Aucun élève inscrit : rien à imprimer.",
    /** Le bouton, quand aucun élève n'est inscrit */
    imprimer: "Imprimer",
    imprimerFeuilles: "Imprimer {nf, plural, one {# feuille} other {# feuilles}}",
    aDecouper: "À découper : chaque élève garde la sienne.",
    uneFeuille: "<b>1 feuille</b>, à afficher près des ordinateurs.",
    imprimerAffiche: "Imprimer l’affiche",
    afficheAide: "Elle porte le mot de passe de la classe, pas les codes des élèves.",
    /** Nom lu d'une feuille de l'aperçu : {i} son rang, {nf} le nombre de feuilles */
    feuilleEtiquettes: "Feuille d’étiquettes {i} sur {nf}",
    feuilleNumero: "Feuille {i} sur {nf}",
    apercuAffiche: "Aperçu de l’affiche de la classe",
  },
  /** Ce qui s'imprime sur l'affiche et les étiquettes, dans la langue de la classe ; l'élève est tutoyé */
  feuilles: {
    tonCode: "Ton code",
    identifiant: "Identifiant : <b>{identifiant}</b>",
    motDePasse: "Mot de passe : <b>{motDePasse}</b>",
    titre: "Pour ouvrir la classe",
    adresse: "Ouvre cette adresse",
    ecrisIdentifiant: "Écris l’identifiant de la classe",
    ecrisMotDePasse: "Écris le mot de passe de la classe",
    prenomEtCode: "Clique sur ton prénom, puis tape ton code",
    codeSurEtiquette: "Ton code est sur ton étiquette.",
    /** {enseignant} : le nom que l'adulte a écrit, ou « ton enseignant(e) » dans la langue de la classe */
    souci: "Un souci ? Demande à {enseignant}.",
  },
};
