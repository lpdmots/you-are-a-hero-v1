import type { Catalogue } from "../fr";

export const metier: Catalogue["metier"] = {
  etats: {
    cours: "In progress",
    reprendre: "To improve",
    valider: "To approve",
    valide: "Approved",
    prete: "Ready",
    vide: "Not started",
  },
  lignesEtat: {
    coursVideSeul: "The text is still empty.",
    coursVide: "Pupils can write. The text is still empty.",
    coursSeul: "The text isn’t finished.",
    cours: "Pupils can write.",
    reprendre: "Pupils are improving their text, with your comment.",
    valider: "Your turn to read it. Pupils can no longer write.",
    valideSeul: "The text is finished. The scene still needs finishing.",
    valide: "The pupil has finished. Add your finishing touches to the scene.",
    prete: "It goes into the book as it is.",
  },
  messagesEtat: {
    coursEleves: "{nom} is in progress again. Pupils can write in it.",
    cours: "{nom} is in progress again.",
    validerEleves: "{nom} is to approve. Pupils can no longer write in it.",
    valider: "{nom} is to approve.",
    reprendre: "Improvements requested for {nom}.",
    valide: "{nom} is approved. To change its status: the stamp, at the top.",
    prete: "{nom} is ready for the book. To change its status: the stamp, at the top.",
  },
  defauts: {
    vide: "The text is empty.",
    niChoixNiFin: "This scene has no choices and no ending.",
    choixSansDestination: "A choice has no destination.",
  },
  onglets: {
    preparation: "Preparation",
    plan: "Parts and chapters",
    suivi: "Progress",
    livre: "Book",
  },
  organisation: {
    classe: "Class project",
    personnel: "Personal project",
  },
  recit: {
    choix: "Gamebook",
    classique: "Classic story",
  },
  categories: {
    effort: "Effort",
    plume: "Great writing",
    creativite: "Creativity",
  },
  degres: {
    d1: "Spelling",
    d2: "Spelling and grammar",
    d3: "Clearer sentences",
    d4: "Style",
    d5: "Following the prompt",
  },
  ia: {
    pasDeReponse: "The AI didn’t respond. The text hasn’t changed.",
    pasDImage: "The image couldn’t be created. Nothing has changed.",
    texteChange: "The text has changed since the request. Ask again?",
    etoiles: "You have no stars left. Everything else still works.",
    absentes: "The AI tools aren’t installed on this site. Everything else still works.",
    reste: "You have {etoiles} left.",
    plusAucune: "You have no stars left.",
    reconnecter: "Please sign in again.",
  },
};
