import type { Catalogue } from "../fr";

export const projet: Catalogue["projet"] = {
  titreDeLOnglet: "{onglet} — {titre}",
  titreParDefaut: "Project",
  reglages: "Project settings",
  cree: "“{titre}” has been created. Start with the preparation.",
  creeSansImage: "“{titre}” has been created, but its image could not be imported. Choose one from the project settings.",
  numeroDePassage: "No. {numero} · {reference}",
  moment: "{jour}, {heure}",
  etatDu: "as of {moment}",
  rappel: {
    textes: "{n, plural, one {# text kept aside:} other {# texts kept aside:}}",
    et: "and",
  },
  classe: {
    titre: "Project class",
    legende: "Class",
    choisir: "Choose this class",
    fermer: "Close",
    eleves: "{n, plural, =0 {no pupils enrolled} one {# pupil} other {# pupils}}",
    aucunAcces: "Choosing the class doesn’t give the pupils any access yet. They start when you assign them a chapter.",
    aucuneClasse: "You don’t have a class yet.",
    creer: "Create my class",
    choisie: "“{titre}” is the project of {nom}. The pupils start when you assign them a chapter.",
    laClasse: "the class",
  },
};
