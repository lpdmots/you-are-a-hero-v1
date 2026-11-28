import type { Catalogue } from "../fr";

export const metier: Catalogue["metier"] = {
  etats: {
    cours: "In Arbeit",
    reprendre: "Zu überarbeiten",
    valider: "Zu prüfen",
    valide: "Freigegeben",
    prete: "Druckfertig",
    vide: "Noch leer",
  },
  lignesEtat: {
    coursVideSeul: "Der Text ist noch leer.",
    coursVide: "Die Schülerinnen und Schüler können schreiben. Der Text ist noch leer.",
    coursSeul: "Der Text ist noch nicht fertig.",
    cours: "Die Schülerinnen und Schüler können schreiben.",
    reprendre: "Die Schüler überarbeiten den Text nach Ihrer Anmerkung.",
    valider: "Jetzt lesen Sie. Die Schülerinnen und Schüler können nicht mehr schreiben.",
    valideSeul: "Der Text ist fertig. Die Szene muss noch druckfertig werden.",
    valide: "Der Schüler ist fertig. Jetzt machen Sie die Szene druckfertig.",
    prete: "Kommt so ins Buch.",
  },
  messagesEtat: {
    coursEleves: "{nom} ist wieder in Arbeit. Die Schülerinnen und Schüler können darin schreiben.",
    cours: "{nom} ist wieder in Arbeit.",
    validerEleves: "{nom} ist zu prüfen. Die Schülerinnen und Schüler können nicht mehr darin schreiben.",
    valider: "{nom} ist zu prüfen.",
    reprendre: "Überarbeitung für {nom} angefordert.",
    valide: "{nom} ist freigegeben. Zum Ändern des Status: der Stempel, oben.",
    prete: "{nom} ist druckfertig. Zum Ändern des Status: der Stempel, oben.",
  },
  defauts: {
    vide: "Der Text ist leer.",
    niChoixNiFin: "Diese Szene hat weder Entscheidungen noch ein Ende.",
    choixSansDestination: "Eine Entscheidung führt nirgendwohin.",
  },
  onglets: {
    preparation: "Vorbereitung",
    plan: "Teile und Kapitel",
    suivi: "Überblick",
    livre: "Buch",
  },
  organisation: {
    classe: "Klassenprojekt",
    personnel: "Eigenes Projekt",
  },
  recit: {
    choix: "Spielbuch",
    classique: "Klassische Geschichte",
  },
  categories: {
    effort: "Fleiß",
    plume: "Schöne Sprache",
    creativite: "Kreativität",
  },
  degres: {
    d1: "Rechtschreibung",
    d2: "Rechtschreibung und Grammatik",
    d3: "Klarere Sätze",
    d4: "Stil",
    d5: "Nach dem Schreibauftrag",
  },
  ia: {
    pasDeReponse: "Die Hilfe hat nicht geantwortet. Der Text ist unverändert.",
    pasDImage: "Das Bild konnte nicht erstellt werden. Nichts hat sich geändert.",
    texteChange: "Der Text hat sich seit der Anfrage geändert. Erneut anfragen?",
    etoiles: "Sie haben keine Sterne mehr. Alles andere funktioniert weiter.",
    absentes: "Die KI-Hilfen sind auf dieser Website nicht eingerichtet. Alles andere funktioniert weiter.",
    reste: "Sie haben noch {etoiles}.",
    plusAucune: "Sie haben keine Sterne mehr.",
    reconnecter: "Bitte melden Sie sich erneut an.",
  },
};
