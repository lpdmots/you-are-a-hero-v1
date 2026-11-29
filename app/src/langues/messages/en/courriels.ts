import type { Catalogue } from "../fr";

export const courriels: Catalogue["courriels"] = {
  bonjour: "Hello,",
  signature: "{site} — {adresse}",
  sujet: "{objet} — {site}",
  signalement: {
    sujet: "We have received your report",
    texte: "Thank you for your report about the book “{titre}” (reason: {motif}). The {site} team will read it and decide whether the book should be removed; we may write to you at this address. Your report will not be passed on to the class or the author of the book.",
    lien: "The book: {lien}",
  },
  motifs: {
    age: "Unsuitable for the readers’ age",
    haine: "Hatred or insults",
    "vie-privee": "Privacy",
    droits: "Copyright",
    autre: "Other",
  },
  retire: {
    sujet: "“{titre}” is no longer in the library",
    texte: "We have removed “{titre}” from the library.",
    suite: "Your project has not changed: nothing has been deleted. You can make changes to the book, then offer it to the library again from “Print and share”.",
  },
  publie: {
    sujet: "“{titre}” is in the library",
    sujetMiseAJour: "The update to “{titre}” has been published",
    texte: "“{titre}” has been published in the site’s library: anyone can read it, with no account needed.",
    miseAJour: "The update to “{titre}” has been published. The library now shows the new version, at the same address.",
    adresse: "The link to share with families: {lien}",
    retirer: "You can remove the book from the library at any time, from “Print and share”.",
  },
  refuse: {
    sujet: "“{titre}” has not been published",
    sujetMiseAJour: "The update to “{titre}” has not been published",
    texte: "“{titre}” has not been published in the site’s library.",
    miseAJour: "The update to “{titre}” has not been published. The library still shows the previous version.",
    suite: "You can make changes to the book, then offer it to the library again from “Print and share”.",
  },
  motifsDeRefus: {
    contenu: "Content unsuitable for the readers’ age.",
    droits: "A character or a text protected by copyright.",
    autre: "Other.",
  },
  leMotif: "The reason:",
  enSavoirPlus: "If you have any questions, write to {contact}.",
  partageRetire: {
    sujet: "Your book “{titre}” is no longer shared",
    texte: "Following a report, we have stopped sharing “{titre}”: its reading link no longer works, and your classes cannot read the book online.",
    suite: "Your project has not changed: nothing has been deleted.",
  },
  inactif: {
    sujet: "Your account will be deleted in thirty days",
    texte: "You have not signed in to your {site} account for five years.",
    suite: "If you do not sign in within thirty days, your account will be deleted for good, along with your projects, your classes and your images; your shared books will no longer be available to read.",
    garder: "To keep your account, just sign in once:",
  },
  compte: {
    confirmation: {
      titre: "Confirm your email address",
      texte: "To finish creating your account, please confirm your email address.",
      bouton: "Confirm my address",
      note: "This link is valid for one hour and also works on a phone. If you did not create an account, you can ignore this email: no account will be created.",
    },
    motDePasse: {
      titre: "Choose a new password",
      texte: "You asked to set a new password.",
      bouton: "Choose a new password",
      note: "This link is valid for one hour, in the browser you requested it from. If you did not request it, you can ignore this email: your password will not change.",
    },
    adresse: {
      titre: "Confirm your change of email address",
      texte: "You asked to use {adresse} for your account. Please confirm this change.",
      bouton: "Confirm the change",
      note: "This link is valid for one hour. If an email has also been sent to your other address, open its link too: the change is made once both are confirmed. If you did not request this, you can ignore this email: your address will not change.",
    },
    existant: {
      titre: "You already have an account",
      texte: "Someone tried to create an account with this email address, but there already is one. Sign in with your password or with Google; if you have forgotten your password, choose a new one.",
      bouton: "Sign in",
      oubli: "Choose a new password",
      note: "If this was not you, you can ignore this email: nothing has changed in your account.",
    },
    copier: "If the button does not work, copy this link into your browser:",
    question: "Any questions?",
    pourquoi: "You are receiving this email because this address was entered on {site}.",
  },
};
