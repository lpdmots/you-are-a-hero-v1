import type { PagesPubliques } from "../fr";

/** La page de l'auteur seul en allemand (F14-AC76 ; F16, lot 8) : mot-clé « eigenes Spielbuch schreiben ». */
export const auteurSeul: PagesPubliques["auteurSeul"] = {
  titre: "Ein eigenes Spielbuch schreiben, ganz allein",
  grandTitre: "Ein eigenes Spielbuch schreiben",
  description: "Schreiben Sie allein Ihr Spielbuch, eine interaktive Geschichte zum Drucken: Die App verwaltet die Wege, nummeriert die Abschnitte, erstellt das PDF.",
  chapeau: "Sie schreiben die Geschichte; die App verwaltet die Wege, nummeriert die Abschnitte und macht daraus ein druckfertiges Buch.",
  lien: "Allein ein Spielbuch schreiben",
  creerUnCompte: "Konto anlegen",
  gravure: "Tuschezeichnung: das Promenadendeck eines Ozeandampfers bei Nacht und Nebel, ein Mantel liegt verlassen auf einem Liegestuhl",
  temps: [
    {
      titre: "Die Wege zeichnen",
      phrase: "Unter „Wege“ ist jede Szene eine Karte und jede Entscheidung ein Reiter darunter: Sie sehen, wohin jeder Weg führt und wo noch eine Fortsetzung fehlt.",
      alt: "Die Ansicht „Wege“ eines Krimis auf See: der Anfang auf dem Promenadendeck und seine drei Entscheidungen als Reiter, die zum Kapitän, zu den Taschen des Mantels und zur Kabine A-24 führen.",
    },
    {
      titre: "Die Szenen schreiben",
      phrase: "Sie schreiben jede Szene und setzen ihre Entscheidungen in den Text. Gegenstände, Abenteuerblatt und Würfel kommen dazu, wenn Ihr Buch sie braucht.",
      alt: "Eine Szene beim Schreiben: der verschwundene Passagier, unter dem Ruß eines Heizers wiedergefunden, dann zwei Entscheidungen, ihn zum Kapitän zu bringen oder sein Geheimnis zu wahren, jede mit ihrer Nummer.",
    },
    {
      titre: "Das Buch fertigstellen",
      phrase: "Die App prüft, ob jeder Weg irgendwohin führt, nummeriert die Abschnitte und erstellt das PDF im Format A5. Über einen Link lässt es sich auch online lesen.",
      alt: "Eine Doppelseite des gesetzten Buchs: die Abschnitte 1 bis 4, ihre nummerierten Entscheidungen und die Tuschezeichnung einer verwüsteten Schiffskabine.",
    },
  ],
  ia: {
    titre: "Mit Hilfe der KI, wenn Sie möchten",
    aides: [
      { nom: "Fortsetzungen vorschlagen", phrase: "Sagen Sie unter „Wege“, was fehlt: Die KI zeichnet mehrere Szenen und ihre Entscheidungen gestrichelt ein, und Sie behalten, was Ihnen gefällt." },
      { nom: "Ideen für Entscheidungen", phrase: "Wenn Sie nicht wissen, wie es nach einer Szene weitergehen könnte." },
      { nom: "Eine erste Fassung", phrase: "Sie sagen, was in der Szene geschieht, die KI entwirft den Text, Sie überarbeiten ihn." },
      { nom: "Korrektur lesen", phrase: "Rechtschreibung und Formulierungen; jede Korrektur übernehmen Sie oder lehnen sie ab." },
      { nom: "Illustrieren", phrase: "Die Szenen, die Porträts der Figuren und den Umschlag." },
    ],
    etoiles: (offertes, achat) => `Jede Anfrage kostet ein paar Sterne: ${offertes} bekommen Sie beim Anlegen des Kontos geschenkt${achat}. Alles andere funktioniert ohne Sterne.`,
    achat: (prix, etoiles) => `, weitere kosten ${prix} für ${etoiles}`,
  },
  commencer: {
    titre: "So fangen Sie an",
    texte: "Geben Sie beim Anlegen des Projekts an, dass Sie allein schreiben, und wählen Sie die Art der Geschichte: mit Entscheidungen oder klassisch.",
    gratuitJusqua: (scenes, images) => `Kostenlos bis ${scenes} Szenen und ${images} Bilder, ohne Kreditkarte.`,
    gratuit: "Kostenlos, mit beliebig vielen Szenen und Bildern, ohne Kreditkarte.",
    classe: { avant: "Sie schreiben mit einer Klasse? ", lien: "Die Startseite", apres: " stellt das Klassenprojekt vor." },
  },
  fin: { titre: "Jetzt sind Sie dran", guide: "Leitfaden lesen", bibliotheque: "In der Bibliothek stöbern" },
};
