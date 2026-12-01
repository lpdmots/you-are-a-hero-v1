import type { PagesPubliques } from "../fr";

/** Ce que les moteurs et les IA lisent du site, en allemand (F14-AC48 ; F16.8). */
export const presentation: PagesPubliques["presentation"] = {
  description:
    "Kostenlose Web-App, um mit einer Grundschulklasse ein Buch zu schreiben: ein Spielbuch (eine interaktive Geschichte mit Entscheidungen) oder eine klassische Geschichte, die man von Anfang bis Ende liest. Jedes Kind schreibt seine Szenen, die App begleitet die Lehrkraft bei jedem Schritt, und das Buch wird als PDF gedruckt und online gelesen.",
  definition:
    "Ein Spielbuch ist eine Geschichte in nummerierten Abschnitten: Am Ende jedes Abschnitts entscheidet der Leser, wie es weitergeht, und liest beim angegebenen Abschnitt weiter, sodass jedes Lesen ein neues Abenteuer wird. Man spricht auch von einer interaktiven Geschichte oder einem Entscheidungsbuch.",
  histoireClassique:
    "Mit der App schreibt man auch klassische Geschichten, die von Anfang bis Ende gelesen werden, ohne Entscheidungen und ohne Nummern: ein Märchen, eine Abenteuergeschichte, einen Roman. Die Lehrkraft wählt die Art der Geschichte beim Anlegen des Projekts; Vorbereiten, Schreiben, Prüfen, PDF und Online-Lesen laufen gleich.",
  systeme: "Webbrowser",
  metierDuFondateur: "Französischer Grundschullehrer",
  offres: {
    gratuit: "Kostenlos",
    pass: "Buchpass",
    passDescription: (etoiles) => `Pro Buch, einmal bezahlt: beliebig viele Szenen und Bilder, dazu ${etoiles} Sterne.`,
    etoiles: (n) => `${n} Sterne`,
    etoilesDescription: "Eine Aufladung mit Sternen für die KI-Hilfen.",
  },
  video: { nom: "Once Upon a Classroom im Video", description: "Ein Rundgang durch die App, von der Vorbereitung mit der Klasse bis zum gedruckten Buch." },
  llms: {
    genre: "Spielbuch",
    classique: "Klassische Geschichte",
    pourQui: "Für wen",
    publics: [
      "Grundschullehrkräfte und ihre Klassen, auf Deutsch: Kinder ab 6 Jahren, mit Begleitung oder indem sie erzählen und die Lehrkraft aufschreibt; das Alter der Leser wird für jedes Buch eingestellt.",
      "Auch Erwachsene allein können ihr eigenes Buch schreiben, mit Entscheidungen oder klassisch, ohne Klasse.",
    ],
    projet: "Wie ein Projekt abläuft",
    etapes: [
      "Gemeinsame Vorbereitung, an die Tafel projiziert, Schritt für Schritt: die Welt, die Helden, das Ziel, dann die Kapitel und Szenen.",
      "Jedes Kind schreibt seine Szenen, im Heft nach einem Arbeitsblatt mit seinem Namen oder gleich am Bildschirm; die Lehrkraft sieht, welche Texte zu schreiben, zu prüfen oder zu überarbeiten sind, lässt überarbeiten und gibt frei.",
      "Das Buch nimmt Form an: Die App erstellt das PDF zum Drucken, prüft bei einem Spielbuch die Wege und nummeriert die Abschnitte; die Lehrkraft liest Korrektur und passt an; die Kinder lesen das Buch online mit ihrem Code, und es kann in die öffentliche Bibliothek der Website kommen.",
    ],
    deuxRecits:
      "Zwei Arten von Geschichten, für jedes Projekt zur Wahl: ein Spielbuch oder eine klassische Geschichte. Nichts zu installieren; wenige Geräte genügen; die Lehrkraft öffnet die Klasse, und jedes Kind meldet sich mit Vornamen und Code an, ohne E-Mail-Adresse. Die Kinder haben keinen Zugang zu einer KI.",
    cout: "Was es kostet",
    gratuitJusqua: (o) => `Kostenlos für ein Buch mit bis zu ${o.scenesGratuites} Szenen und ${o.imagesGratuites} Bildern, ohne Kreditkarte.`,
    pass: (o, prix) => `Buchpass: ${prix(o.prixDuPass)} pro Buch, einmal bezahlt; er hebt diese Grenzen für dieses Buch auf und bringt ${o.etoilesDuPass} Sterne.`,
    gratuit: "Kostenlos, mit beliebig vielen Szenen und Bildern, ohne Kreditkarte: Vorbereitung, Schreiben der Kinder, PDF und Online-Lesen. Ein Angebot unter Kollegen, solange die Serverkosten tragbar bleiben.",
    etoilesVendues: (o, prix) =>
      `Die KI-Hilfen sind optional und nur für die Lehrkraft; jede Anfrage kostet Geld und wird mit Sternen bezahlt: ${o.etoilesOffertes} geschenkt beim Anlegen des Kontos, ${prix(o.prixDeLaRecharge)} für ${o.etoilesDeLaRecharge} weitere. Kein Abonnement.`,
    etoiles: (o) => `Die KI-Hilfen sind optional und nur für die Lehrkraft; sie werden mit Sternen bezahlt, davon ${o.etoilesOffertes} geschenkt beim Anlegen des Kontos.`,
    quiLeFait: "Wer es macht",
    auteur: (editeur, contact) =>
      `Entwickelt von Nicolas Coussot, französischem Grundschullehrer: zuerst eine klassische Geschichte mit seiner Klasse, dann sechs Jahre Spielbücher, mit Werkzeugen, die er bis zu dieser App weiterentwickelt hat. Herausgegeben von ${editeur}. Kontakt: ${contact}.`,
    pages: "Seiten",
    accueil: ["Startseite", "die App, die beiden Arten von Geschichten, ein Projekt in drei Phasen, Bücher aus einer Klasse, die Preise."],
    bibliotheque: ["Die Bibliothek", "Spielbücher und Geschichten, von Klassen mit der App geschrieben, kostenlos online zu lesen, ohne Konto; vorerst auf Französisch."],
    aide: ["Hilfe", "ein Video-Tutorial von etwa einer Minute zu jedem Schritt des Projekts, ein Video von zweieinhalb Minuten über die KI-Hilfen, häufige Fragen (Alter der Kinder, Dauer eines Projekts, Geräte, Preise) und Vorlagen zum Herunterladen."],
    ressources: "Merkblätter, Erkundungsblätter, Plakate und Elternbrief zum Drucken, kostenlos, nach den Phasen des Projekts geordnet, mit den Bezügen zum Lehrplan.",
    guide: "die Methode eines Grundschullehrers in fünfzehn Fragen, vom Lesen von Spielbüchern bis zum Druck; mit seinen echten Zahlen (sechs Jahre Bücher, zwei Bücher mit 213 und 323 Szenen).",
    auteurSeul: "für Erwachsene, die ihr Spielbuch allein schreiben, ohne Klasse; die Wege, das Schreiben der Szenen, das PDF zum Drucken.",
    professeurs: "für Fremdsprachenlehrkräfte: die Sprache des Buches, die der Oberfläche, was jedes Niveau schreibt.",
    confidentialite: ["Datenschutz", "die gespeicherten Daten, die KI, die Besucherstatistik."],
    conditions: "Nutzungsbedingungen",
    mentions: "Impressum",
    autresLangues: "In den anderen Sprachen",
    documents: "Dokumente zum Drucken",
    documentsTexte: { avant: "Kostenlos, als PDF, unter der Lizenz Creative Commons BY-NC 4.0; vorgestellt auf der Seite ", lien: "Material", apres: "." },
  },
};
