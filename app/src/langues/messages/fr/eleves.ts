/**
 * L'espace des élèves (F06.3, F06.4, F07.3, F16.6) : l'entrée de la classe, le choix du profil, « Mon travail », l'en-tête, la veille du poste, la lecture et « Lire ». L'élève est tutoyé partout.
 *
 * Le nom de l'enseignant : `{prof}` (« Mme Laurent », ou « ton enseignant(e) » quand l'adulte n'a pas écrit de nom),
 * `{profMaj}` le même en tête de phrase, `{deProf}` le même précédé de « de » ou « d’ » (français seulement). Il porte
 * parfois un article (« la maestra Rossi », « deine Lehrkraft ») : ailleurs qu'en français, jamais de préposition qui
 * se contracte ou qui demande un autre cas (« con {prof} », et non « a {prof} » en italien).
 * L'heure de réouverture : `{quand}` (`aujourdhui`, `demain` ou `jour`), `{jour}` (« lundi »), `{heure}` (« 8 h 30 »).
 */
export const eleves = {
  /** « Classe CM1 de Mme Laurent » : l'en-tête et le choix du profil ; {nomDonne} (`oui` ou `non`) : l'adulte a écrit son nom */
  classe: "{nomDonne, select, oui {Classe {classe} {deProf}} other {Classe {classe}}}",
  entree: {
    titre: "Bienvenue dans ta classe",
    /** Ce que dit le dragon */
    parole: "— Te voilà ! J’ai hâte de lire la suite de l’histoire.",
    /** Pour l'adulte, suivi du numéro du passage */
    versEnseignant: "Si vous enseignez, rendez-vous au",
    affiche: "Regarde l’affiche de la classe.",
    identifiant: "Écris l’identifiant de la classe",
    motDePasse: "Écris le mot de passe de la classe",
    entrer: "Entrer",
    erreurs: {
      vide: "Écris l’identifiant et le mot de passe de la classe.",
      attente: "Trop d’essais. Attends {minutes, plural, one {une minute} =2 {deux minutes} other {# minutes}}, ou demande de l’aide.",
      faux: "Ce n’est pas le bon identifiant ou le bon mot de passe. Regarde bien l’affiche.",
    },
  },
  qui: {
    titre: "Qui utilise cet ordinateur ?",
    quitter: "Quitter la classe sur cet ordinateur",
    quitterTitre: "Quitter la classe ?",
    quitterAide: "Pour revenir, il faudra le mot de passe de la classe.",
    quitterOui: "Quitter",
    rester: "Rester",
    liste: "Élèves de la classe",
    personne: "Aucun élève n’est encore inscrit dans cette classe. Demande à {prof}.",
    code: "Ton code secret",
    cases: "Code à quatre chiffres",
    chiffre: "Chiffre {n}",
    entrer: "Entrer",
    pasMoi: "Ce n’est pas moi",
    cliquer: "Clique sur ton prénom.",
    erreurs: {
      attente: "Trop d’essais. Attends {minutes, plural, one {une minute} =2 {deux minutes} other {# minutes}}, ou demande à {prof}.",
      faux: "Ce n’est pas le bon code. Essaie encore, ou demande à {prof}.",
      inconnu: "Ton prénom n’est plus dans la liste. Demande à {prof}.",
    },
  },
  entete: {
    nav: "Espace élève",
    travail: "Mon travail",
    lire: "Lire",
    changer: "Changer d’élève",
  },
  travail: {
    titre: "Mon travail",
    bonjour: "Bonjour {prenom}",
    sansChapitre: "Tu n’as pas encore de chapitre.",
    vaDonner: "{profMaj} va t’en donner un.",
    tonChapitre: "Ton chapitre : <b>{chapitre}</b>, dans {partie}.",
    /** {chapitres} : leurs titres, séparés par des virgules */
    tesChapitres: "Tes chapitres : <b>{chapitres}</b>.",
    ouvertJusqua: "Aujourd’hui, le travail est ouvert jusqu’à <chiffres>{heure}</chiffres>.",
    fermeJusqua: "Le travail est fermé jusqu’à <chiffres>{quand, select, aujourdhui {{heure}} demain {demain, {heure}} other {{jour}, {heure}}}</chiffres>.",
    ferme: "Le travail est fermé pour le moment.",
    garde: "Ton texte est gardé à part. {profMaj} doit le regarder.",
    enregistre: "Ton texte a été enregistré. Tu le retrouveras à la prochaine séance.",
  },
  mesScenes: {
    titre: "Les scènes dont tu t’occupes",
    aucune: "Tu ne t’occupes encore d’aucune scène.",
    demande: "Demande à {prof} laquelle écrire.",
    tAttendent: "{n, plural, one {Une scène t’attend} other {# scènes t’attendent}} dans ton chapitre.",
    aPrendreIci: "{n, plural, one {1 scène n’est pas encore prise} other {# scènes ne sont pas encore prises}} dans ton chapitre",
    aPrendreDans: "{n, plural, one {1 scène n’est pas encore prise} other {# scènes ne sont pas encore prises}} dans {chapitre}",
    sansTitre: "sans titre",
    /** {bouton} : « Écrire », « Continuer »… ; {ref} : « S004 » */
    boutonAria: "{bouton} : {ref}",
    boutonAriaTitre: "{bouton} : {ref} — {titre}",
    voir: "Voir",
    voirAria: "Voir les scènes à prendre dans {chapitre}",
    choisir: "Choisir une scène",
    /** Ce que dit la ligne d'une scène, et son bouton (`clesDeLaScene`, `domaine/travail`) */
    scene: {
      phrases: {
        arrete: "Ton texte est gardé à part. {profMaj} doit le regarder avant que tu écrives ici.",
        reprendre: "{profMaj} te demande de reprendre ton texte.",
        valider: "{profMaj} relit ton texte.",
        valide: "Validé. Bravo !",
        prete: "Prête pour le livre. Bravo !",
        vide: "Tu peux préparer ton texte sur papier ou l’écrire ici.",
        cours: "Continue ton texte.",
      },
      boutons: {
        lireLaScene: "Lire la scène",
        reprendre: "Reprendre mon texte",
        lireMonTexte: "Lire mon texte",
        ecrire: "Écrire",
        continuer: "Continuer",
      },
    },
  },
  encouragements: {
    tiens: "Tes encouragements",
    classe: "Les encouragements de la classe",
    totaux: "Tes totaux",
    classement: "Ceux qui en ont le plus, dans la classe",
  },
  histoire: {
    toute: "Toute l’histoire",
    ouvrirAria: "Ouvrir {titre}",
    fermeAria: "{titre} : ce chapitre n’est pas le tien",
    tonChapitre: "Ton chapitre",
    ouvrir: "Ouvrir",
    lire: "Lire",
    fermer: "Fermer",
    pasLeTien: "Ce chapitre n’est pas le tien.",
  },
  recherche: {
    titre: "Rechercher une scène",
    aucune: "Aucune scène ne contient « {demande} ».",
    trouvees: "{n, plural, one {# scène trouvée} other {# scènes trouvées}}",
    effacer: "Effacer la recherche",
    sansTitre: "sans titre",
    ouvrir: "Ouvrir",
    ouvrirAria: "Ouvrir {ref}",
    ouvrirAriaTitre: "Ouvrir {ref} — {titre}",
  },
  /** La page « Lire » */
  lire: {
    titre: "Lire",
    finDAnnee: "L’année est finie : tu peux encore lire vos livres, ici ou chez toi.",
    /** {plusieurs} : `oui` quand la classe écrit plusieurs histoires */
    enCours: "{plusieurs, select, oui {Nos histoires en cours} other {Notre histoire en cours}}",
    rouvre: "La lecture à l’essai rouvre <chiffres>{quand, select, aujourdhui {{heure}} demain {demain, {heure}} other {{jour}, {heure}}}</chiffres>, avec le travail.",
    fermee: "La lecture à l’essai est fermée pour le moment, comme le travail.",
    pasFini: "Pas encore fini : lis-le à l’essai, pour voir si tout s’enchaîne.",
    lireALEssai: "Lire à l’essai",
    rien: "Tu n’as pas encore de chapitre : il n’y a rien à lire à l’essai pour l’instant.",
    livresDe: "Les livres {deProf}",
    question: "Quels livres trouve-t-on ici ?",
    bulle: "Des livres terminés que {prof} te propose. Ici, tu lis pour le plaisir : rien à écrire, rien à corriger.",
    aucunLivre: "Pas encore de livre. Quand {prof} en proposera un, il sera ici.",
    bibliotheque: "La bibliothèque",
    bibliothequeAide: "Des livres écrits par d’autres classes, choisis pour ton âge.",
    autresLangues: "Dans d’autres langues",
    /** {passages} est le nombre déjà écrit, {n} le même pour le pluriel */
    aChoix: "Livre à choix · {n, plural, other {{passages} passages}}",
    aChoixSeul: "Livre à choix",
    recit: "Récit · {n, plural, one {# chapitre} other {# chapitres}}",
    recitSeul: "Récit",
    /** {nombre} est le nombre déjà écrit, {n} le même pour le pluriel */
    coeurs: "{n, plural, one {{nombre} cœur} other {{nombre} cœurs}}",
    deTaClasse: "Écrit par ta classe",
    lire: "Lire",
  },
  /** « Par où commencer ? » de la lecture d'essai */
  depart: {
    retour: "Retour à Lire",
    fil: "Fil d’Ariane",
    titre: "Lire à l’essai",
    chapo: "<b>{titre}</b> : lis l’histoire comme un lecteur, en suivant les choix.",
    departTitre: "Depuis le départ du livre",
    departAide: "Tout le livre est ouvert : lis-le depuis sa première page.",
    commencerLivre: "Commencer le livre",
    /** {plusieurs} : `oui` quand l'élève a plusieurs chapitres */
    mesChapitres: "{plusieurs, select, oui {Depuis le début d’un de tes chapitres} other {Depuis le début de ton chapitre}}",
    commencerAria: "Commencer au début de {titre}",
    commencer: "Commencer au début",
    rien: "Tu n’as pas encore de chapitre : il n’y a rien à lire pour l’instant.",
    demande: "Demande à {prof} de t’en donner un.",
    retourTravail: "Retour à Mon travail",
    uneScene: "Depuis une scène",
    chercher: "Chercher une scène à lire",
    sansTitre: "Scène sans titre",
    lireDIci: "Lire d’ici",
    aucune: "Aucune scène à lire ne contient « {demande} ».",
  },
  /** Les lecteurs de l'élève (livre de la classe, livre de la bibliothèque) */
  lecteur: {
    titre: "Lire",
    essai: "Lire à l’essai",
    retour: "Retour à Lire",
  },
};
