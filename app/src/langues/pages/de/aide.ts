import type { PagesPubliques } from "../fr";

/** La page « Aide » en allemand (F16, lot 8). */
export const aide: PagesPubliques["aide"] = {
  titreDOnglet: "Hilfe, Video-Tutorials und häufige Fragen",
  description: "Ein Video-Tutorial zu jedem Schritt, vom Zugang der Schüler bis zum gedruckten Buch, und Antworten auf häufige Fragen: Alter, Dauer, Geräte, Kosten.",
  sansTutos: {
    titreDOnglet: "Hilfe und häufige Fragen",
    description: "Antworten auf häufige Fragen zur App: Alter der Kinder, Dauer eines Projekts, Geräte, Kosten.",
    chapeau: "Antworten auf häufige Fragen. Auf alles andere antwortet Ihnen der Entwickler.",
  },
  titre: "Hilfe",
  chapeau: "Ein Video-Tutorial zu jedem Schritt des Projekts, Antworten auf häufige Fragen. Auf alles andere antwortet Ihnen der Entwickler.",
  tutos: "Die Video-Tutorials",
  temps: { commencer: "Loslegen", preparer: "Die Geschichte vorbereiten", ecrire: "Schreiben und lesen", livre: "Das Buch machen" },
  descriptions: {
    "acces-eleves": "Eine Klasse anlegen, die Schüler eintragen, das Klassenplakat und die Kärtchen mit ihren Codes drucken.",
    "creer-un-projet": "Mit drei Fragen das erste Projekt anlegen und sich in der Seitenleiste zurechtfinden.",
    preparer: "Die Geschichte mit der Klasse vorbereiten, ein Schritt an die Tafel projiziert: die Fragen, die Ideen, was die Klasse festhält.",
    parties: "Ein Kapitel hinzufügen, die Karten durch Ziehen ordnen und die Kapitel den Schülern zuweisen.",
    chemins: "In einem Spielbuch die Szenen eines Kapitels hinzufügen und in der Ansicht „Wege“ durch Entscheidungen verbinden.",
    ecrire: "Einen Schreibauftrag und seine Checkliste geben, dann sehen, wie ein Kind seine Szene nimmt, schreibt und abgibt.",
    relire: "Eine abgegebene Szene lesen, direkt korrigieren, eine Überarbeitung verlangen oder die Arbeit freigeben.",
    "relire-livre": "Das Buch so lesen, wie es gedruckt wird, und einen Tippfehler in der Szene neben der Vorschau korrigieren.",
    "verifier-chemins": "In einem Spielbuch Anfang und Enden prüfen, eine vergessene Entscheidung verbinden und probelesen.",
    "mettre-en-page": "Schrift und Größe wählen, Anfangs- und Schlussseiten einrichten und in der Vorschau blättern.",
    "imprimer-partager": "Das endgültige PDF erstellen, das Buch mit Schülern und Familien teilen und für die Bibliothek vorschlagen.",
    "aides-ia":
      "Eine Szene eines Spielbuchs vom Schreibauftrag bis zum Bild: Diktat, formulierter Auftrag, vorgeschlagene Fortsetzungen, Korrektur und Illustration, mit echten Antworten der KI, für zehn Sterne.",
  },
  tuto: (numero, titre) => `Tutorial ${numero} · ${titre}`,
  phraseDeLaVideoIa: (etoiles) => `Eine ganze Szene, vom Schreibauftrag bis zum Bild, mit echten Antworten der KI. Alles zusammen für zehn Sterne: ${etoiles} bekommen Sie beim Anlegen des Kontos geschenkt.`,
  questionsFrequentes: "Häufige Fragen",
  questions: [
    {
      question: "Wie fange ich an?",
      reponse: "Legen Sie ein Konto an, dann Ihr erstes Projekt: Es öffnet sich bei der Vorbereitung. Die Klasse legen Sie an, wenn die Kinder zu schreiben beginnen.",
    },
    {
      question: "Was ist ein Spielbuch?",
      reponse: "Eine Geschichte in nummerierten Abschnitten: Am Ende jedes Abschnitts entscheidet der Leser, wie es weitergeht („Wenn du die Tür öffnest, lies weiter bei 12“). So wird jedes Lesen ein neues Abenteuer. Mit der App schreiben Sie auch klassische Geschichten.",
      guide: "",
    },
    {
      question: "Kann die Klasse auch eine klassische Geschichte schreiben?",
      reponse: "Ja. Beim Anlegen des Projekts wählen Sie: eine Geschichte mit Entscheidungen, also ein Spielbuch, oder eine klassische Geschichte, die man von Anfang bis Ende liest, ohne Entscheidungen und ohne Nummern. Vorbereiten, Schreiben, Prüfen und Freigeben, PDF und Online-Lesen: Alles andere läuft gleich. Diese Wahl lässt sich später nicht ändern.",
      exemple: true,
    },
    {
      question: "Ab welchem Alter?",
      reponse: "Kinder schreiben ab 6 Jahren mit. Für jedes Buch stellen Sie das Alter der Leser ein; die Bibliothek zeigt es an.",
      guide: "age",
    },
    {
      question: "Wie lange dauert ein Projekt?",
      reponse: "Ein bis drei Monate Schreibzeit: etwa anderthalb Monate, manchmal drei, für ein erstes Buch mit rund 80 Szenen; drei Monate für ein großes Buch mit 200 bis 300 Szenen, die Vorbereitung nicht mitgerechnet.",
      guide: "temps",
    },
    {
      question: "Welche Geräte brauche ich?",
      reponse: "Einen Browser, auf den Computern oder Tablets der Klasse: Mehrere Kinder schreiben gleichzeitig, jedes an seinem Gerät, oder nacheinander an einem einzigen. Merkblätter, Arbeitsblätter und Plakate zum Drucken finden Sie auf der Seite „Material“.",
      ressources: true,
    },
    {
      question: "Wo finde ich die Codes der Schüler?",
      reponse: "Unter „Meine Klassen“, wenn Sie die Klasse öffnen: Jedes Kind hat seinen Code, und von dort drucken Sie das Klassenplakat und die Kärtchen.",
    },
    {
      question: "Brauchen die Schüler eine E-Mail-Adresse?",
      reponse: "Nein. Als Lehrkraft öffnen Sie die Klasse an einem Computer mit Benutzername und Passwort der Klasse; jedes Kind wählt seinen Vornamen und tippt seinen Code ein.",
    },
    {
      question: "Kann ich allein schreiben, ohne Klasse?",
      reponse: "Ja. Antworten Sie beim Anlegen des Projekts auf „Wer schreibt?“ mit „Ich“: Sie schreiben alle Szenen selbst, ohne Schüler, für ein Spielbuch oder eine klassische Geschichte. Die Schritte sind dieselben, bis zum PDF und zum Online-Lesen.",
      seul: true,
    },
    {
      question: "Kann man ein Buch in einer anderen Sprache schreiben?",
      reponse: "Ja. Die Sprache des Buches wählen Sie beim Anlegen des Projekts: Französisch, Englisch, Deutsch, Spanisch, Italienisch, Portugiesisch, Niederländisch oder Polnisch. Die Sprache der App ändert sich dadurch nicht: Kinder, die sie auf Deutsch benutzen, können ein Buch auf Englisch schreiben.",
      langues: true,
    },
    {
      question: "Ist das kostenlos?",
      reponse: "Ja: Vorbereitung, Schreiben der Kinder, PDF und Online-Lesen, mit beliebig vielen Szenen und Bildern, ohne Kreditkarte. Nur die optionalen KI-Hilfen werden mit Sternen bezahlt: Jede Anfrage kostet Geld, und ein neues Konto bekommt Sterne zum Ausprobieren.",
      gratuit: true,
    },
    {
      question: "Was sind die Sterne?",
      reponse: "Die optionalen KI-Hilfen verbrauchen Sterne, je nachdem, was sie kosten. Ein neues Konto bekommt welche zum Ausprobieren, weitere können Sie kaufen; Ihr Guthaben steht unter „Mein Konto“. Alles andere funktioniert ohne Sterne.",
    },
    {
      question: "Wozu dient der Buchpass?",
      reponse: "Einmal für ein Buch bezahlt, hebt er für dieses Buch die Grenzen des kostenlosen Buchs (Szenen und Bilder) für immer auf, und Sie bekommen Sterne dazu.",
      pass: true,
    },
    {
      question: "Kann ich das Buch mit den Familien teilen?",
      reponse: "Ja. Die Kinder lesen es zu Hause mit ihrem Klassenzugang, auch nach dem Ende des Schuljahrs, und ein Link bringt es zu den Familien. Sie können es auch für die Bibliothek der Website vorschlagen, in der alle lesen können, sobald die Sorgeberechtigten der Kinder die Einwilligung unterschrieben haben.",
    },
    {
      question: "Wie lösche ich alles?",
      reponse: "Unter „Mein Konto“ löscht „Mein Konto löschen“ sofort Ihre Projekte, Ihre Klassen, Ihre Bilder und Ihre geteilten Bücher.",
    },
    {
      question: "Was ist der Unterschied zu Twine oder Book Creator?",
      reponse: "Mit Twine schreibt man interaktive Geschichten für den Bildschirm, mit Book Creator macht man illustrierte digitale Bücher. Once Upon a Classroom ist dafür gemacht, gemeinsam eine Geschichte mit Entscheidungen zu schreiben: Jedes Kind schreibt seine Szenen, Sie lesen und geben frei, die App prüft die Wege und erstellt ein druckfertiges Buch.",
    },
  ],
  liens: { guide: "Leitfaden lesen", exemple: "Ein Beispiel lesen", seul: "Allein ein Spielbuch schreiben", ressources: "Material zum Drucken ansehen", langues: "In einer anderen Sprache schreiben" },
  plusLoin: "Zum Weiterlesen",
  leGuide: "Der Leitfaden",
  leGuidePour: "Ein Spielbuch mit der Klasse schreiben, vom Lesen bis zum Druck.",
  ressources: "Material",
  ressourcesPour: "Merkblätter, Arbeitsblätter und Plakate zum Drucken.",
  documents: "Unterlagen für die Schule",
  lettre: "Elternbrief mit Einwilligung",
  lettrePour: "Zum Unterschreiben, bevor das Buch gedruckt oder für die Bibliothek vorgeschlagen wird.",
  ecrire: "Dem Entwickler schreiben",
  support: "Once Upon a Classroom ist das Werk eines Lehrers, der selbst eine Klasse hat: Eine Antwort kann ein paar Tage dauern.",
};
