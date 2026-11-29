/**
 * Les courriels (F16.9, F16-AC31), lot 6 du plan des langues : ceux que le site écrit lui-même, en texte simple,
 * et ceux du compte (confirmation, mot de passe, adresse, compte existant), que Supabase envoie par ses gabarits
 * (`supabase/templates/`, écrits par `npm run courriels:gabarits`) ou que l'application envoie par le hook
 * d'envoi. Le français est tenu au caractère près par des empreintes : un texte
 * retouché exprès les refait (`ECRIRE_EMPREINTES=1`, tests `courriels` unitaires et contre la base).
 *
 * Le nom du site ({site}) ne s'écrit pas ici : « Il était une classe », « Once Upon a Classroom » ailleurs.
 */
export const courriels = {
  bonjour: "Bonjour,",
  signature: "{site} — {adresse}",
  /** Le sujet suivi du nom du site */
  sujet: "{objet} — {site}",
  signalement: {
    sujet: "Votre signalement est reçu",
    texte: "Votre signalement du livre « {titre} » ({motif}) est bien reçu. L’équipe d’{site} le lit et décide s’il faut retirer le livre ; elle peut vous écrire à cette adresse. La classe ou l’auteur du livre ne reçoit pas votre signalement.",
    lien: "Le livre : {lien}",
  },
  /** Les motifs d'un signalement, tels que le formulaire les propose */
  motifs: {
    age: "Inadapté à l’âge des lecteurs",
    haine: "Haine ou insultes",
    "vie-privee": "Vie privée",
    droits: "Droits d’auteur",
    autre: "Autre",
  },
  retire: {
    sujet: "« {titre} » n’est plus dans la bibliothèque",
    texte: "L’éditeur du site a retiré « {titre} » de la bibliothèque.",
    suite: "Votre projet n’a pas changé : rien n’est effacé. Vous pouvez corriger le livre, puis le proposer de nouveau depuis « Imprimer et partager ».",
  },
  publie: {
    sujet: "« {titre} » est dans la bibliothèque",
    sujetMiseAJour: "La mise à jour de « {titre} » est publiée",
    texte: "« {titre} » est publié dans la bibliothèque du site : tout le monde peut le lire, sans compte.",
    miseAJour: "La mise à jour de « {titre} » est publiée : la bibliothèque montre désormais la nouvelle version, à la même adresse.",
    adresse: "Son adresse, à donner aux familles : {lien}",
    retirer: "Vous pouvez le retirer de la bibliothèque à tout moment, depuis « Imprimer et partager ».",
  },
  refuse: {
    sujet: "« {titre} » n’est pas publié",
    sujetMiseAJour: "La mise à jour de « {titre} » n’est pas publiée",
    texte: "« {titre} » n'est pas publié dans la bibliothèque du site.",
    miseAJour: "La mise à jour de « {titre} » n'est pas publiée. La bibliothèque montre toujours la version précédente.",
    suite: "Vous pouvez corriger le livre, puis le proposer de nouveau depuis « Imprimer et partager ».",
  },
  /** Les phrases prêtes d'un refus, dans l'ordre de l'administration ; un motif écrit à la main reste tel quel */
  motifsDeRefus: {
    contenu: "Contenu inadapté à l’âge des lecteurs.",
    droits: "Un personnage ou un texte protégé par le droit d’auteur.",
    autre: "Autre.",
  },
  leMotif: "Le motif :",
  enSavoirPlus: "Pour en savoir plus, répondez à {contact}.",
  partageRetire: {
    sujet: "Votre livre « {titre} » n’est plus partagé",
    texte: "Le livre « {titre} » a été signalé, et son partage est retiré : son lien de lecture ne mène plus au livre, et vos classes ne le lisent plus.",
    suite: "Votre projet n'a pas changé : rien n'est effacé.",
  },
  inactif: {
    sujet: "Votre compte sera supprimé dans trente jours",
    texte: "Personne ne s'est connecté à votre compte {site} depuis cinq ans.",
    suite: "Sans connexion d'ici trente jours, il sera supprimé avec vos projets, vos classes et vos images ; vos livres partagés ne seront plus lisibles.",
    garder: "Pour le garder, il suffit d'entrer une fois :",
  },
  compte: {
    confirmation: {
      titre: "Confirmer votre adresse",
      texte: "Pour ouvrir votre compte, confirmez votre adresse.",
      bouton: "Confirmer mon adresse",
      note: "Ce lien vaut une heure, et s’ouvre aussi sur un téléphone. Si vous n’avez pas créé de compte, ignorez ce courriel : rien ne sera ouvert.",
    },
    motDePasse: {
      titre: "Choisir un nouveau mot de passe",
      texte: "Vous avez demandé à choisir un nouveau mot de passe.",
      bouton: "Choisir un nouveau mot de passe",
      note: "Ce lien vaut une heure, sur l’ordinateur d’où vous l’avez demandé. Si vous n’avez rien demandé, ignorez ce courriel : votre mot de passe ne change pas.",
    },
    adresse: {
      titre: "Confirmer votre nouvelle adresse",
      texte: "Pour que votre compte utilise désormais l’adresse {adresse}, confirmez-la.",
      bouton: "Confirmer cette adresse",
      note: "Ce lien vaut une heure. Si un courriel est aussi parvenu à votre autre adresse, ouvrez aussi son lien : le changement se fait une fois les deux confirmées. Si vous n’avez rien demandé, ignorez ce courriel : votre adresse ne change pas.",
    },
    existant: {
      titre: "Vous avez déjà un compte",
      texte: "Quelqu’un a voulu créer un compte avec cette adresse, qui en a déjà un. Entrez avec votre mot de passe ou par Google ; si vous l’avez oublié, choisissez-en un nouveau.",
      bouton: "Entrer",
      oubli: "Choisir un nouveau mot de passe",
      note: "Si ce n’était pas vous, ignorez ce courriel : rien ne change dans votre compte.",
    },
    copier: "Si le bouton ne s’ouvre pas, copiez ce lien dans votre navigateur :",
    question: "Une question :",
    pourquoi: "Vous recevez ce courriel parce que cette adresse a été donnée sur {site}.",
  },
};
