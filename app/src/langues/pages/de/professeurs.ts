import type { PagesPubliques } from "../fr";

/** La page pour les professeurs de langue, en allemand (F16.8 ; F16, lot 8) : l'anglais d'abord, la langue la plus enseignée en Allemagne. */
export const professeurs: PagesPubliques["professeurs"] = {
  titre: "Mit der Klasse ein Spielbuch auf Englisch schreiben",
  grandTitre: "Mit der Klasse ein Spielbuch auf Englisch schreiben",
  description: "Ihre Klasse schreibt ein Spielbuch auf Englisch, Französisch, Spanisch oder Italienisch. App auf Deutsch, Buch in der Fremdsprache. Kostenlos starten.",
  chapeau: "Oder auf Französisch, Spanisch oder Italienisch: Das Buch entsteht in der Sprache, die Sie unterrichten, die App selbst bleibt auf Deutsch.",
  lien: "In einer Fremdsprache schreiben",
  creerUnCompte: "Konto anlegen",
  specimens: "Derselbe Abschnitt in vier Sprachen",
  pourquoi: {
    titre: "Eine Form, die zum Fremdsprachenlernen passt",
    points: [
      { nom: "Kurze Texte", phrase: "Ein Abschnitt hat nur wenige Sätze: Schon im ersten Lernjahr schreiben alle einen vollständigen Abschnitt, der im Buch seinen Platz hat." },
      { nom: "Wiederkehrende Wendungen", phrase: "Bedingungssätze, Präsens und Imperativ kommen bei jeder Entscheidung wieder vor, bis sie sitzen." },
      { nom: "Ein echter Grund zu lesen", phrase: "Um alle Wege auszuprobieren, liest man die Texte der anderen mehrmals, ganz freiwillig." },
      { nom: "Alle auf ihrem Niveau", phrase: "Eine Begegnung in drei Zeilen oder ein ganzes Kapitel: Die Szenen müssen nicht gleich lang sein." },
    ],
  },
  outil: {
    titre: "Was die App macht",
    points: [
      { nom: "Die Sprache des Buches", phrase: "Sie wählen sie beim Anlegen des Projekts. Verweise, Abenteuerblatt und Schluss stehen in dieser Sprache, und das PDF folgt ihrer Typografie." },
      { nom: "Die Sprache der App", phrase: "Sie bleibt die Sprache Ihrer Schüler: Auch Anfänger wissen immer, wo sie klicken müssen." },
      { nom: "Lesen und Rückmeldung geben", phrase: "Sie lesen jede Szene, schreiben eine Anmerkung, lassen überarbeiten oder geben frei. Sie sehen, wie weit jeder Text ist." },
      { nom: "Die KI, wenn Sie möchten", phrase: "Nur für Sie: Sie formuliert einen Schreibauftrag oder korrigiert eine Szene in der Sprache des Buches. Ihre Schüler haben keinen Zugang dazu." },
    ],
    langues: "Acht Sprachen für das Buch: Französisch, Englisch, Deutsch, Spanisch, Italienisch, Portugiesisch, Niederländisch und Polnisch.",
  },
  niveaux: {
    titre: "Je nach Niveau",
    lignes: [
      { niveau: "A1", titre: "Ein kurzes Buch, gemeinsam geschrieben", phrase: "Eine Situation in ein oder zwei Sätzen, zwei Entscheidungen, ein vorher festgelegter Wortschatz: Orte, Gegenstände, Tiere." },
      { niveau: "A2", titre: "Alle schreiben eigene Szenen", phrase: "Einen Ort beschreiben, einen kurzen Dialog schreiben, zwei oder drei Entscheidungen im Präsens formulieren." },
      { niveau: "B1", titre: "Ein Kapitel pro Gruppe", phrase: "In der Vergangenheit erzählen, Hinweise einstreuen, sich die Folgen jeder Entscheidung ausdenken." },
    ],
  },
  deroule: {
    titre: "Ein Projekt, Schritt für Schritt",
    etapes: [
      { titre: "Spielen", phrase: "Ein kurzes Spielbuch in der Fremdsprache vorlesen: Die Klasse stimmt bei jeder Entscheidung ab." },
      { titre: "Vorbereiten", phrase: "Welt, Held, Ziel und der Wortschatz der Geschichte, der während des ganzen Projekts an der Wand hängt." },
      { titre: "Schreiben", phrase: "Alle ihre Szenen, auf Papier, dann am Bildschirm; Sie lesen, die Klasse überarbeitet." },
      { titre: "Lesen lassen", phrase: "Das Buch wird gedruckt, und per Link liest es eine andere Klasse oder Ihre Partnerklasse, ohne Konto." },
    ],
  },
  commencer: {
    titre: "So fangen Sie an",
    texte: "Wählen Sie beim Anlegen des Projekts die Sprache des Buches. Alles Weitere läuft wie bei einem deutschen Buch.",
    guide: { avant: "Die Methode, Frage für Frage, steht im ", lien: "Leitfaden", apres: "." },
  },
  fin: { titre: "Jetzt sind Ihre Schüler dran", aide: "Zur Hilfe", bibliotheque: "In der Bibliothek stöbern" },
};
