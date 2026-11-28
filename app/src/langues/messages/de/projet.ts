import type { Catalogue } from "../fr";

export const projet: Catalogue["projet"] = {
  titreDeLOnglet: "{onglet} — {titre}",
  titreParDefaut: "Projekt",
  reglages: "Projekteinstellungen",
  cree: "„{titre}“ ist angelegt. Beginnen Sie mit der Vorbereitung.",
  creeSansImage: "„{titre}“ ist angelegt, aber sein Bild konnte nicht importiert werden. Wählen Sie es in den Projekteinstellungen.",
  numeroDePassage: "Nr. {numero} · {reference}",
  moment: "{jour}, {heure} Uhr",
  etatDu: "Stand: {moment}",
  rappel: {
    textes: "{n, plural, one {# Text beiseitegelegt:} other {# Texte beiseitegelegt:}}",
    et: "und",
  },
  classe: {
    titre: "Klasse des Projekts",
    legende: "Klasse",
    choisir: "Diese Klasse wählen",
    fermer: "Schließen",
    eleves: "{n, plural, =0 {keine Schüler angemeldet} one {# Schüler} other {# Schüler}}",
    aucunAcces: "Die Wahl der Klasse gibt den Schülern noch keinen Zugang. Sie beginnen, wenn Sie ihnen ein Kapitel zuweisen.",
    aucuneClasse: "Sie haben noch keine Klasse.",
    creer: "Meine Klasse anlegen",
    choisie: "„{titre}“ ist jetzt das Projekt von {nom}. Die Schüler beginnen, wenn Sie ihnen ein Kapitel zuweisen.",
    laClasse: "Ihrer Klasse",
  },
};
