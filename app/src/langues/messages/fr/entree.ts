/** Se connecter, créer un compte, le mot de passe oublié (F01-AC27 à AC31, F14-AC01 à AC04). */
export const entree = {
  /** Les phrases des choix d'une entrée, suivies du numéro du passage (« … rendez-vous au 3 ») */
  connexion: {
    titre: "Se connecter",
    supprime: "Votre compte est supprimé, avec tout ce qu’il contenait.",
    versInscription: "Pour créer un compte, rendez-vous au",
    versEleves: "Si vous êtes élève, rendez-vous au",
  },
  inscription: {
    titre: "Créer un compte",
    versConnexion: "Si vous avez déjà un compte, rendez-vous au",
  },
  oubli: {
    titre: "Mot de passe oublié",
    perime: "Ce lien n’est plus valable. Demandez-en un nouveau, et ouvrez-le sur cet ordinateur.",
    aide: "Écrivez votre adresse : vous recevrez un lien pour choisir un nouveau mot de passe.",
    versConnexion: "Pour revenir à la connexion, rendez-vous au",
  },
  nouveau: {
    titre: "Nouveau mot de passe",
    aide: "Huit caractères au moins. L’ancien ne marchera plus.",
  },
  formulaire: {
    adresse: "Adresse électronique",
    motDePasse: "Mot de passe",
    oubli: "Mot de passe oublié ?",
    entrer: "Entrer",
    ou: "ou",
    google: "Continuer avec Google",
    refusEchec: "La connexion n’a pas abouti. Réessayez.",
    refusLien: "Ce lien n’est plus valable. Si vous l’avez déjà ouvert, entrez avec votre mot de passe.",
    renvoye: "Un nouveau courriel vient de partir.",
    renvoyer: "Renvoyer le courriel",
    motDePasseNeuf: "Mot de passe, huit caractères au moins",
    creer: "Créer mon compte",
    conditions: "En créant un compte, vous acceptez les <conditions>conditions d’utilisation</conditions> et la <confidentialite>politique de confidentialité</confidentialite>.",
    /** {adresse} est l'adresse écrite */
    envoye: "Un courriel vient de partir vers <strong>{adresse}</strong>. Ouvrez son lien pour entrer.",
    rienRecu: "Rien reçu ? Regardez dans les indésirables, puis :",
    oubliEnvoye: "Si cette adresse a un compte, un courriel vient de partir. Ouvrez son lien sur cet ordinateur.",
    recevoir: "Recevoir le lien",
    nouveauMotDePasse: "Nouveau mot de passe",
    enregistrer: "Enregistrer ce mot de passe",
  },
  /** Les refus des actions de l'entrée */
  erreurs: {
    ecrireTout: "Écrivez votre adresse et votre mot de passe.",
    tropDEssais: "Trop d’essais. Attendez quelques minutes.",
    nonConfirmee: "Votre adresse n’est pas encore confirmée : ouvrez le lien du courriel reçu.",
    mauvais: "L’adresse ou le mot de passe n’est pas le bon.",
    adresse: "Écrivez votre adresse électronique.",
    huit: "Choisissez un mot de passe d’au moins huit caractères.",
    refuse: "Ce mot de passe n’a pas été accepté. Essayez-en un autre.",
    pasCree: "Le compte n’a pas pu être créé. Réessayez.",
    dejaParti: "Un courriel vient déjà de partir. Attendez une minute.",
    lienPerime: "Ce lien n’est plus valable. Demandez-en un nouveau.",
    different: "Choisissez un mot de passe différent de l’ancien.",
  },
};
