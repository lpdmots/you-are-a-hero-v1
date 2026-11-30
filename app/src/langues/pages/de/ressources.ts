import type { PagesPubliques } from "../fr";

/** La page « Ressources » en allemand (F14, F16, lot 9) : mêmes titres que les documents à imprimer. */
export const ressources: PagesPubliques["ressources"] = {
  titre: "Spielbuch im Deutschunterricht: Arbeitsblätter zum Ausdrucken",
  grandTitre: "Material für ein Schreibprojekt mit der Klasse",
  description: "Merkblätter, Arbeitsblätter, Plakate und Elternbrief zum Ausdrucken: kreatives Schreiben, die Klasse schreibt ihr eigenes Spielbuch. Kostenlos.",
  chapeau:
    "Die Merkblätter, Arbeitsblätter und Plakate zu einem Schreibprojekt im Deutschunterricht: Die Klasse lernt Spielbücher kennen und schreibt dann ihr eigenes. Alles ist zum Ausdrucken und hilft auch Klassen, die Once Upon a Classroom nicht nutzen.",
  usage: {
    avant: "Frei zum Kopieren und Weitergeben für den Unterricht, nicht zum Verkauf, mit Nennung von Once Upon a Classroom (Lizenz ",
    licence: "https://creativecommons.org/licenses/by-nc/4.0/deed.de",
    apres: "). Aktualisiert am ",
    fin: ".",
  },
  altDragon: "Bouquin, der Drache der Website, entrollt ein Pergament, auf dem ein Weg zu einem Buch führt",
  sommaire: "Inhalt",
  surCettePage: "Auf dieser Seite",
  tempsEnCours: (n: number) => `· Phase ${n}`,
  apercu: (version: string) => `Vorschau: ${version}`,
  premierePage: (titre: string) => `Erste Seite: ${titre}`,
  telecharger: (titre: string) => `„${titre}“ herunterladen`,
  nouvelOnglet: " (PDF, neuer Tab)",
  nouvelOngletLien: " (neuer Tab)",
  papiers: { a4: "", letter: "" },
  avecLOutil: "Mit Once Upon a Classroom",
  lireLeLivre: "Das Buch online lesen",
  versions: {
    ouvrir: "PDF öffnen",
    lettre: "Brief mit Einwilligung",
    coupon: "Nur die Einwilligung",
    fiche: "Blatt für die Kinder",
    corrige: "Lösungen",
    exemples: "Beispielantworten",
    aCompleter: "Zum Ausfüllen",
    complete: "Vollständig",
    vierge: "Leeres Blatt",
    exempleRempli: "Ausgefülltes Beispiel",
    obstacle: "Blatt „Ein Hindernis“",
    angleterre: "",
    etatsUnis: "",
  },
  temps: {
    "mener-le-projet": { titre: "Das Projekt leiten", phrase: "Zwei Dokumente für die Lehrkraft, vom ersten Tag bis zum gedruckten Buch." },
    "decouvrir-le-genre": {
      titre: "Das Genre entdecken",
      phrase: "Der Elternbrief wird gleich zu Beginn verteilt. Dann lesen Sie Spielbücher, untersuchen mit dem Erkundungsblatt zum gelesenen Buch, wie sie gebaut sind, und ein Merkblatt ordnet, was die Klasse gefunden hat.",
    },
    "preparer-l-histoire": { titre: "Die Geschichte vorbereiten", phrase: "Die Klasse erfindet gemeinsam die Welt und den Helden; dann bereitet jedes Kind sein Kapitel vor." },
    "ecrire-et-relire": { titre: "Schreiben und überarbeiten", phrase: "Alle schreiben ihre Szenen, prüfen und überarbeiten sie und testen dann die Wege, jedes Kind in seinem Tempo." },
    "fabriquer-et-faire-vivre": { titre: "Das Buch machen und lesen lassen", phrase: "Sie gestalten das Buch, drucken es, lesen es online und geben es weiter, in Ihrer Klasse oder in einer anderen." },
  },
  renvoi: { avant: "Im Leitfaden steht, wie Sie ", lien: "das Buch illustrieren, drucken und teilen", apres: "." },
  documents: {
    "deroule-du-projet": { titre: "Der Projektablauf", phrase: "Die vier Phasen und vierzehn Schritte des Projekts, mit dem, was bei jedem hilft.", format: "A4, doppelseitig" },
    programmes: {
      titre: "Das Spielbuch und der Lehrplan",
      phrase: "Was das Projekt übt, neben den amtlichen Texten zum Fach Deutsch in der Grundschule, wörtlich zitiert.",
      format: "A4, doppelseitig",
    },
    "lettre-aux-familles": { titre: "Elternbrief", phrase: "Zu Beginn des Projekts: der Brief, der es den Familien vorstellt, mit der Einwilligung zum Abtrennen.", format: "A4, eine Seite; nur die Einwilligung: drei pro Blatt" },
    "recherche-bouquin": {
      titre: "Erkundung zu „Bouquin ermittelt“",
      phrase: "Wenn die Klasse dieses Beispielbuch online auf der Website liest: Das Kind spielt es und untersucht dann, wie es gebaut ist: Entscheidungen, Hinweise, Zufall, Enden.",
      format: "4 Seiten A4",
    },
    "recherche-passeurs": { titre: "Erkundung zu „Die Nebelfähre“", phrase: "Dieselbe Erkundung zu diesem anderen Beispielbuch, das länger ist und in der Vergangenheit erzählt wird.", format: "4 Seiten A4" },
    "recherche-livre-jeu": {
      titre: "Erkundung für jedes Spielbuch",
      phrase: "Dieselbe Erkundung für jedes andere Spielbuch, aus der Klasse, aus der Schule oder aus der Bibliothek der Website.",
      format: "4 Seiten A4",
    },
    "lecon-1-livre-jeu": { titre: "Merkblatt 1 · Das Spielbuch: Du entscheidest", phrase: "Die nummerierten Szenen, die Wege und die Enden, die Spielregeln, wer erzählt und in welcher Zeitform.", format: "3 Seiten A4" },
    "lecon-2-choix": { titre: "Merkblatt 2 · Die Entscheidungen", phrase: "Entscheidungen erfinden, die den Leser zum Nachdenken bringen, ohne zu verraten, wie es weitergeht.", format: "3 Seiten A4" },
    "mon-chapitre": { titre: "Mein Kapitel", phrase: "Das Kind bereitet vor, was der Held in seinem Kapitel erlebt, welche Hindernisse es gibt und was er gewinnen oder verlieren kann.", format: "A4, doppelseitig" },
    "lecon-3-scene": { titre: "Merkblatt 3 · Eine Szene schreiben", phrase: "Die vier Momente einer Szene mit Entscheidungen, den Text ausbauen, dem Buch treu bleiben, einen Hinweis verstecken, den Text prüfen.", format: "3 Seiten A4" },
    affiches: { titre: "Vier Plakate für die Klasse", phrase: "Eine Szene im Spielbuch, die Wege, Entscheidungen erfinden, eine Szene schreiben: die Merkblätter in groß, von Weitem lesbar.", format: "4 Plakate A4, auf A3 zu vergrößern" },
    "sur-le-site": { titre: "Ich schreibe auf der Website", phrase: "Für die Kinder: die Klasse öffnen, die eigene Szene finden, schreiben, abgeben, überarbeiten und das Kapitel testen.", format: "A4, doppelseitig, mit den Bildschirmen der Website" },
    "bon-de-precommande": { titre: "Bestellschein", phrase: "Wenn das Buch fertig ist und sein Preis feststeht: Die Familien bestellen es, wenn sie möchten; der Kauf ist freiwillig.", format: "A5, zwei pro A4-Blatt im Querformat" },
  },
  sansLivres: {
    tempsDecouvrir: "Der Elternbrief wird gleich zu Beginn verteilt. Dann lesen Sie Spielbücher, untersuchen mit dem Erkundungsblatt, wie sie gebaut sind, und ein Merkblatt ordnet, was die Klasse gefunden hat.",
    rechercheGenerale: "Das Kind spielt ein Spielbuch, aus der Klasse, aus der Schule oder aus der Bücherei, und untersucht dann, wie es gebaut ist: Wege, Entscheidungen, Regeln, Enden.",
  },
  programmes: {
    titre: "Der Lehrplan in Kürze",
    texte:
      "Die Bildungsstandards erwarten, dass Kinder Texte planen, formulieren und überarbeiten, einzelne Schritte gemeinsam gehen, Rückmeldungen einarbeiten und für bekannte Leser schreiben. Ein Spielbuch verbindet das mit dem Lesen, dem Gespräch in der Klasse und dem Vorlesen. Die Einzelheiten stehen im Wortlaut auf dem Blatt oben.",
    textes:
      "Bildungsstandards Deutsch, Primarbereich: Beschluss der Kultusministerkonferenz vom 15.10.2004, i.d.F. vom 23.06.2022. Dazu Auszüge aus den Lehrplänen von Bayern, Nordrhein-Westfalen, Baden-Württemberg, Niedersachsen sowie Berlin und Brandenburg.",
  },
  fin: {
    titre: "Und um das Buch zu schreiben?",
    texte: "Mit Once Upon a Classroom schreibt jedes Kind seine Szenen am Computer, die Lehrkraft liest und verbindet sie, und das Buch wird für den Druck und das Online-Lesen gestaltet.",
    compte: "Konto anlegen",
    guide: "Leitfaden lesen",
    altDragon: "Bouquin schläft auf einem Buch",
  },
};
