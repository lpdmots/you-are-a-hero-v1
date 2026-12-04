import { EDITEUR, type Document, type Modele } from "@/domaine/textes-publics";
import type { PagesPubliques } from "../fr";

/**
 * Les textes juridiques et les modèles en allemand (F16.9 ; F16, lot 8) : une traduction fidèle, sous le droit
 * français ; la version française fait foi. Les valeurs de l'éditeur viennent de `EDITEUR`.
 */
const HERAUSGEBER = `${EDITEUR.nom.split(",")[0]}, Einzelunternehmer (entrepreneur individuel)`;
const UMSATZSTEUER = `Es fällt keine Umsatzsteuer an, nach französischem Recht (${EDITEUR.tva})`;
const KONTAKT = "contact@onceuponaclassroom.com";
const WEBSITE = "onceuponaclassroom.com";
const ANTWORT = "Once Upon a Classroom ist das Werk eines Lehrers, der selbst eine Klasse hat: Eine Antwort kann ein paar Tage dauern.";
const STAND = "21. Oktober 2026";

const conditions: Document = {
  titre: "Nutzungsbedingungen",
  chapeau: "Was Sie von Once Upon a Classroom erwarten können und was von Ihnen erwartet wird.",
  misAJour: "8. November 2026",
  misAJourSiLivrePayant: "4. Dezember 2026",
  misAJourSiMarchand: "29. November 2026",
  sections: [
    {
      titre: "Der Dienst",
      paragraphes: [
        "Once Upon a Classroom ist eine Web-App, um allein oder mit einer Klasse ein Buch zu schreiben: die Geschichte vorbereiten, die Schülerinnen und Schüler schreiben lassen, die Texte prüfen, das Buch gestalten, drucken und teilen.",
        `Sie wird herausgegeben und verkauft von ${HERAUSGEBER}, ${EDITEUR.adresse}, SIRET ${EDITEUR.siret}; die Kontaktdaten stehen im Impressum.`,
      ],
      siLivreGratuit: [
        "Die App ist kostenlos, mit beliebig vielen Szenen und Bildern. Optionale Hilfen durch künstliche Intelligenz werden mit Sternen genutzt: Ein neues Konto bekommt welche zum Ausprobieren, weitere können Sie kaufen.",
        "Der Herausgeber kann später für neue Bücher ein optionales Bezahlangebot hinzufügen.",
      ],
      siLivrePayant: [
        "Die App ist bis zu 40 Szenen und 10 Bildern pro Buch kostenlos. Ein Buchpass, einmal für ein Buch bezahlt, hebt diese Grenzen für dieses Buch auf und enthält Sterne. Optionale Hilfen durch künstliche Intelligenz werden mit Sternen genutzt: Ein neues Konto bekommt welche zum Ausprobieren, weitere können Sie kaufen.",
      ],
    },
    {
      titre: "Ihr Konto",
      paragraphes: [
        "Das Konto gehört einer erwachsenen Person, die unterrichtet oder schreibt. Das Passwort behalten Sie für sich; was mit Ihrem Konto geschieht, gilt als Ihr Handeln.",
        "Die Schülerinnen und Schüler haben kein Konto: Sie gehen in die Klasse, die Sie an einem Computer öffnen, mit einem Code, den Sie ihnen geben.",
      ],
    },
    {
      titre: "Was Sie einstellen",
      paragraphes: [
        "Texte, Bilder und Bücher gehören weiter ihren Urhebern. Sie geben dem Herausgeber nur das Recht, sie für Sie zu speichern, anzuzeigen und als Buch zu gestalten, solange Ihr Konto besteht.",
        "Sie sind verantwortlich für das, was Sie und Ihre Schülerinnen und Schüler einstellen. Bevor Sie ein Buch für die Bibliothek der Website vorschlagen, lassen Sie die Einwilligung zur Veröffentlichung von den Sorgeberechtigten unterschreiben: Eine Vorlage finden Sie in der Hilfe.",
      ],
    },
    {
      titre: "Was verboten ist",
      paragraphes: [
        "– rechtswidrige, hasserfüllte, gewalttätige oder pornografische Inhalte sowie solche, die die Privatsphäre oder die Rechte anderer verletzen;",
        "– sensible Daten über Schülerinnen und Schüler (Gesundheit, Religion, familiäre Verhältnisse …): Die App braucht sie nicht;",
        "– jeder Versuch, in das Konto oder die Klasse anderer einzudringen oder den Dienst zu stören.",
      ],
    },
    {
      titre: "Ein Buch melden und entfernen",
      paragraphes: [
        "Ein Buch der Bibliothek melden Sie über „Dieses Buch melden“ in der Buchvorstellung: der Grund, der Abschnitt, falls bekannt, eine Nachricht und eine Adresse für die Antwort. Wer meldet, erhält eine Eingangsbestätigung; das Buch bleibt veröffentlicht, bis der Herausgeber entschieden hat.",
        `Für ein anderes geteiltes Buch schreiben Sie an ${KONTAKT}, mit dem Link zum Buch.`,
        "Der Herausgeber kann ein gemeldetes Buch entfernen: Es ist dann nicht mehr lesbar, und wer es geteilt oder vorgeschlagen hat, erhält den Grund per E-Mail. Das Projekt ändert sich nicht.",
      ],
    },
    {
      titre: "Die Bibliothek der Website",
      paragraphes: [
        "Ein fertiges Buch kann für die Bibliothek der Website vorgeschlagen werden, in der alle es ohne Konto lesen können. Der Herausgeber liest es vor der Veröffentlichung, mit Hilfe einer künstlichen Intelligenz; er kann es mit Begründung ablehnen.",
        "Wenn Sie ein Buch vorschlagen, erlauben Sie dem Herausgeber, es öffentlich und kostenlos anzuzeigen, solange es in der Bibliothek ist. Sie versichern, dass Ihnen die schriftliche Einwilligung der Sorgeberechtigten jedes Kindes vorliegt, von dem ein Text oder eine Zeichnung darin steht, oder, bei Ihrem eigenen Buch, dass Sie es verfasst haben und die Rechte an seinen Bildern besitzen.",
        "Sie können es jederzeit aus der Bibliothek nehmen; der Herausgeber kann es auch und sagt Ihnen, warum.",
      ],
    },
    {
      titre: "Die Hilfen durch künstliche Intelligenz",
      paragraphes: [
        "Die Hilfen schlagen vor; Sie entscheiden. Was sie schreiben, kann falsch sein: Lesen Sie es, bevor Sie es übernehmen. Unter „Mein Konto“ lassen sie sich alle ausschalten.",
        "Was sie erhalten, geht an ihre Anbieter Anthropic und OpenAI in den USA; nie der Vorname oder Nachname eines Kindes. Die Liste steht auf der Seite „Datenschutz“. Jede Hilfe verbraucht Sterne, je nachdem, was sie kostet; eine Hilfe, die scheitert, verbraucht keine.",
        "Ein von der KI erstelltes Bild, das keine Figur zeigt, sondern einen Ort oder eine Kulisse, kann in die Bilderbibliothek kommen, aus der jede angemeldete Lehrkraft es für ihre Projekte wählen kann. Der Herausgeber prüft jedes Bild, bevor er es veröffentlicht. Unter „Mein Konto“ können Sie das ablehnen. Ein veröffentlichtes Bild bleibt in der Bibliothek, auch wenn Sie Ihr Konto löschen; schreiben Sie dem Entwickler, um es entfernen zu lassen.",
      ],
    },
    {
      titre: "Die Zahlung",
      paragraphes: [
        `Die Preise sind in Euro angegeben. ${UMSATZSTEUER}.`,
        "Die Zahlung erfolgt per Karte auf der Zahlungsseite von Stripe; der Herausgeber sieht die Kartennummer nie. Zu jeder Zahlung wird eine Rechnung gesendet.",
        "Der Pass und die Sterne sind sofort verfügbar: Mit der Zahlung verlangen Sie diesen sofortigen Zugang und verzichten auf Ihr Widerrufsrecht; das bestätigen Sie auf der Zahlungsseite.",
        "Der Pass gilt für das Buch, für das er gekauft wird, solange das Konto besteht; er läuft nicht ab und verlängert sich nicht.",
      ],
      siMarchand: [
        "In manchen Ländern außerhalb der Europäischen Union erfolgt der Verkauf durch Link, einen Dienst von Stripe, nach dessen eigenen Bedingungen: Link kümmert sich um die Steuer des Landes, sendet die Rechnung und kann den Preis in Ihrer Währung anzeigen. Die Zahlungsseite weist darauf hin.",
      ],
    },
    {
      titre: "Verfügbarkeit",
      paragraphes: [
        "Der Herausgeber tut sein Bestes, damit die App funktioniert und nichts verloren geht: Datenbank und Bilder werden jede Nacht gesichert. Er kann nicht versprechen, dass es nie eine Störung gibt. Drucken oder speichern Sie das PDF Ihrer fertigen Bücher.",
      ],
    },
    {
      titre: "Löschen",
      paragraphes: [
        "Sie können Ihr Konto jederzeit unter „Mein Konto“ löschen: Alles, was es enthält, wird sofort gelöscht, und seine geteilten Bücher sind nicht mehr lesbar.",
        "Ein Konto, bei dem sich fünf Jahre lang niemand angemeldet hat, erhält eine E-Mail; erfolgt in den folgenden dreißig Tagen keine Anmeldung, wird es ebenso gelöscht.",
      ],
    },
    {
      titre: "Anwendbares Recht und Kontakt",
      paragraphes: [
        "Diese Bedingungen unterliegen französischem Recht. Sie können sich ändern; das Datum der Aktualisierung steht oben auf dieser Seite.",
        `Bei Fragen: ${KONTAKT}. ${ANTWORT}`,
      ],
    },
  ],
};

const confidentialite: Document = {
  titre: "Datenschutz",
  chapeau: "Was gespeichert wird, wo und wie lange, was an die KI geht und wie Sie alles löschen.",
  misAJour: "29. November 2026",
  sections: [
    {
      titre: "Wer macht was",
      paragraphes: [
        `Die Website wird herausgegeben von ${HERAUSGEBER} (${KONTAKT}).`,
        "Wenn eine Lehrkraft die App mit ihrer Klasse nutzt, ist die Schule oder die Behörde, der sie untersteht, für die Daten der Schülerinnen und Schüler verantwortlich; der Herausgeber handelt in ihrem Auftrag, als Auftragsverarbeiter. Eine Vorlage für einen Vertrag zur Auftragsverarbeitung steht in der Hilfe zum Herunterladen, für Schulen, die ihn verlangen.",
      ],
    },
    {
      titre: "Was gespeichert wird",
      paragraphes: [
        "– für Erwachsene: die E-Mail-Adresse, der Name, den die Schüler sehen, die Einstellungen;",
        "– für eine Klasse: ihr Name und ihr Schuljahr, der Vorname jedes Kindes und, falls angegeben, der Nachname; die Codes der Schüler und das Passwort der Klasse, verschlüsselt;",
        "– die Geschichten: Texte, Schreibaufträge, Anmerkungen der Lehrkraft, importierte oder erstellte Bilder, erstellte und geteilte Bücher;",
        "– ein Protokoll der Anfragen an die KI-Hilfen, ohne ihren Inhalt: das Datum, die Hilfe, ihre Kosten;",
        "– ein Protokoll der Diktate: Datum und Dauer, weder die Aufnahme noch der erkannte Text;",
        "– bei einem Kauf: was gekauft wurde, der Betrag, das Datum und das Land; die Zahlung selbst erfolgt bei Stripe, das die Kartendaten speichert;",
        "– bei der Meldung eines Buchs der Bibliothek: der Grund, die Nachricht und die E-Mail-Adresse, um antworten zu können.",
      ],
    },
    {
      titre: "Wo",
      paragraphes: [
        "– Vercel (die Website und die Besucherstatistik) und Supabase (die Datenbank und die Bilder), in Europa, in Paris;",
        "– Amazon Web Services, in Paris: die nächtliche Sicherung und der Versand der E-Mails;",
        "– Anthropic und OpenAI, in den USA: die KI-Hilfen, nur wenn die erwachsene Person eine anfordert;",
        "– ElevenLabs, in den USA: das Diktat, nur wenn die erwachsene Person diktiert; die Aufnahme wird zum Umwandeln in Text übertragen, und die App speichert sie nicht;",
        "– Stripe: die Zahlung, nur bei einem Kauf.",
      ],
      siMarchand: ["– Link, ein Dienst von Stripe: der Verkauf und die Rechnung, in manchen Ländern außerhalb der Europäischen Union."],
    },
    {
      titre: "Was an die KI geht",
      paragraphes: [
        "Nur wenn die erwachsene Person eine Hilfe anfordert, und nur, was diese braucht:",
        "– die Korrektur: die Absätze der Szene, ihr Schreibauftrag, die Namen der Figuren und Gegenstände der Geschichte;",
        "– der Schreibauftrag, die Ideen für Entscheidungen, die Vorbereitung, die Teile und Kapitel, die Titel: was die erwachsene Person zur Vorbereitung geschrieben hat, und die Titel und Schreibaufträge der Szenen;",
        "– das Schreiben einer leeren Szene: ihr Schreibauftrag, ihr Titel und das Ende der Szenen, die zu ihr führen;",
        "– die Bilder: die Bildidee, der Text der Szene, der gewählte Stil, die Beschreibung und das Porträt der Figuren;",
        "– der Umschlag: was er zeigt, der Stil, die Porträts der genannten Figuren und die Texte, die die erwachsene Person dafür ankreuzt, auch die Zeile der Klasse, falls angekreuzt;",
        "– die Bilderbibliothek: das Vorschaubild eines vom Herausgeber angenommenen Bildes, um Stichwörter zu finden;",
        "– die Bibliothek der Bücher: die Vorstellung eines vorgeschlagenen Buchs, nach der Vorbereitung und seinem Anfang; dann, für den Herausgeber, das ganze vorgeschlagene Buch, seine Texte und Bilder, mit dem Umschlag und den dafür gewünschten Texten, ohne die Autorenseite und ohne die Zeile der Titelseite.",
        "Nie übertragen werden: Vorname oder Nachname eines Kindes, die Klasse, die Schule, der Name der erwachsenen Person (außer was sie für ihren Umschlag ankreuzt), die Anmerkungen, das Lob, die Codes. Die Schülerinnen und Schüler haben keinen Zugang zu einer KI-Hilfe.",
        "Der Text einer Szene, der zur Korrektur gesendet wird, kann den Vornamen eines Mitschülers enthalten, wenn das Kind ihn in seine Geschichte geschrieben hat: Die Lehrkraft sieht das, bevor sie die Hilfe anfordert.",
        "Diese Anbieter nutzen das so Erhaltene nach ihren Nutzungsbedingungen für die API nicht, um ihre Modelle zu trainieren, und speichern es nur so lange, wie es zur Missbrauchskontrolle nötig ist.",
      ],
    },
    {
      titre: "Wie lange",
      paragraphes: [
        "Alles wird gespeichert, solange das Konto besteht, und nichts löscht sich von selbst, außer ein Konto, bei dem sich fünf Jahre lang niemand angemeldet hat: Es erhält eine E-Mail und wird dreißig Tage später gelöscht, wenn inzwischen keine Anmeldung erfolgt.",
        "Die nächtlichen Sicherungen werden neunzig Tage aufbewahrt und löschen sich dann von selbst.",
      ],
    },
    {
      titre: "Besucherstatistik, ohne Werbung",
      paragraphes: [
        "Auf der Startseite, in der Bibliothek, in der Hilfe, auf diesen Textseiten und auf den Anmeldeseiten der Erwachsenen zählt Vercel die aufgerufenen Seiten und die Ladezeit, ohne Cookie und ohne jemanden von einem Tag zum nächsten wiederzuerkennen. Gezählt werden auch, ohne Namen und Adresse, die angelegten Konten und Projekte sowie die Käufe.",
        "Im Schülerbereich, im Arbeitsbereich der Erwachsenen und in den online gelesenen Büchern wird nichts gemessen. Keine Werbung, kein Verkauf von Daten.",
      ],
    },
    {
      titre: "Cookies",
      paragraphes: [
        "Die Website setzt nur notwendige Cookies, ohne um Zustimmung zu bitten:",
        "– die Anmeldung der erwachsenen Person;",
        "– am Computer einer Klasse: die geöffnete Klasse und die Zahl der falschen Codes, die das Raten verhindert;",
        "– die schon gesehenen Hilfeseiten.",
        "Der Browser merkt sich außerdem, ohne Cookie und ohne etwas zu senden, wie weit jemand gelesen hat, und einige Anzeigeeinstellungen.",
        "Damit in der Bibliothek jede Person einem Buch nur ein Herz geben und es wieder zurücknehmen kann, speichert ihr Browser eine zufällige Kennung, die nichts über sie verrät; die Website behält davon nur einen Fingerabdruck, zusammen mit dem der Netzwerkadresse, der nur dazu dient, die Herzen derselben Adresse pro Tag zu begrenzen.",
      ],
    },
    {
      titre: "Löschen und Ihre Rechte",
      paragraphes: [
        "Erwachsene löschen eine Szene oder ein Kapitel (Papierkorb, dann „Endgültig löschen“), eine frühere Klasse und ihre Schüler oder ihr ganzes Konto direkt in der App, ohne jemanden fragen zu müssen.",
        `Um Ihre Rechte auf Auskunft, Berichtigung oder Löschung auszuüben, oder bei Fragen: ${KONTAKT}. Sie können sich auch an die französische Datenschutzbehörde CNIL (cnil.fr) oder an die Datenschutzbehörde Ihres Landes wenden.`,
      ],
    },
  ],
};

const mentions: Document = {
  titre: "Impressum",
  chapeau: "Wer diese Website herausgibt und wer sie hostet.",
  misAJour: STAND,
  sections: [
    {
      titre: "Herausgeber",
      paragraphes: [
        `Die Website ${WEBSITE} (französische Fassung: ${EDITEUR.site}) wird herausgegeben von ${HERAUSGEBER}, der auch für den Inhalt verantwortlich ist.`,
        `Adresse: ${EDITEUR.adresse}. SIRET: ${EDITEUR.siret}. ${UMSATZSTEUER}.`,
        `Kontakt: ${KONTAKT}, Telefon ${EDITEUR.telephone}.`,
      ],
    },
    {
      titre: "Hosting",
      paragraphes: [
        "Die Website wird gehostet von Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA (vercel.com), in der Region Paris.",
        "Die Datenbank und die Bilder werden gehostet von Supabase Inc. (supabase.com), in der Region Paris.",
      ],
    },
    {
      titre: "Marken und Nachweise",
      paragraphes: ["Die Ansicht „Wege“ verwendet die Bibliothek React Flow (reactflow.dev), unter der MIT-Lizenz."],
    },
  ],
};

const modeles: Modele[] = [
  {
    cle: "information-des-familles",
    nom: "Information für die Eltern",
    pour: "Zu Beginn des Projekts an die Eltern: was die App ist, was gespeichert wird, was an die KI geht.",
    document: {
      titre: "Information für die Eltern",
      chapeau: "Die Klasse schreibt ein Buch mit der App Once Upon a Classroom",
      misAJour: STAND,
      sections: [
        {
          titre: "Die App",
          paragraphes: [
            "Once Upon a Classroom ist eine Website, auf der die Klasse gemeinsam ein Buch schreibt: Die Lehrkraft bereitet die Geschichte vor, jedes Kind schreibt Szenen, die Texte werden geprüft, dann wird das Buch gedruckt und, mit Ihrer Einwilligung, geteilt.",
            "Die Kinder haben kein Konto und keine E-Mail-Adresse: Sie gehen in die Klasse, die an einem Computer der Schule geöffnet ist, wählen ihren Vornamen und tippen einen vierstelligen Code ein.",
          ],
        },
        {
          titre: "Was gespeichert wird",
          paragraphes: [
            "Der Vorname Ihres Kindes (und der Nachname, falls die Lehrkraft ihn angibt, um zwei gleiche Vornamen zu unterscheiden), sein verschlüsselter Code und die Texte, die es schreibt. Sonst nichts: weder Geburtsdatum noch Adresse noch Foto.",
            "Die Daten liegen in Europa, in Paris. Sie werden gespeichert, solange die Lehrkraft die Klasse behält; sie kann sie jederzeit löschen.",
          ],
        },
        {
          titre: "Künstliche Intelligenz",
          paragraphes: [
            "Die Lehrkraft kann sich von einer künstlichen Intelligenz helfen lassen, zum Beispiel, um einen Text zu korrigieren oder ein Bild vorzuschlagen. Die Kinder benutzen sie nicht. Was an sie gesendet wird, enthält nie den Vornamen oder Nachnamen eines Kindes.",
          ],
        },
        {
          titre: "Ihre Rechte",
          paragraphes: [
            `Bei Fragen, oder wenn Sie die Daten Ihres Kindes einsehen oder löschen lassen möchten, wenden Sie sich an die Lehrkraft oder an die Schule. Alle Einzelheiten stehen auf der Seite „Datenschutz“ der Website ${WEBSITE}.`,
          ],
        },
      ],
    },
  },
  {
    cle: "contrat-de-sous-traitance",
    nom: "Vertrag zur Auftragsverarbeitung (Vorlage)",
    pour: "Für die Schule oder Schulbehörde, die ihn verlangt: die Pflichten des Herausgebers bei den Daten der Schülerinnen und Schüler.",
    document: {
      titre: "Vertrag zur Verarbeitung personenbezogener Daten im Auftrag (Vorlage)",
      chapeau: "Artikel 28 der Datenschutz-Grundverordnung (DSGVO)",
      misAJour: STAND,
      sections: [
        {
          titre: "Die Parteien",
          paragraphes: [
            "Der Verantwortliche: ……………………………………………… (die Schule oder die Behörde, der sie untersteht), vertreten durch ………………………………, im Folgenden „der Verantwortliche“.",
            `Der Auftragsverarbeiter: ${HERAUSGEBER}, ${EDITEUR.adresse}, SIRET ${EDITEUR.siret}, Herausgeber der Website ${WEBSITE}, ${KONTAKT}, im Folgenden „der Herausgeber“.`,
          ],
        },
        {
          titre: "Gegenstand",
          paragraphes: [
            "Der Herausgeber stellt die App Once Upon a Classroom bereit, mit der eine Lehrkraft ihre Klasse ein Buch schreiben lässt. Er verarbeitet im Auftrag des Verantwortlichen die Daten der Schülerinnen und Schüler, die die Lehrkraft dort eingibt, nur für die Dauer der Nutzung.",
          ],
        },
        {
          titre: "Daten und betroffene Personen",
          paragraphes: [
            "Schülerinnen und Schüler: Vorname, Nachname (optional), verschlüsselter Zugangscode, geschriebene Texte. Lehrkraft: E-Mail-Adresse, angezeigter Name. Es werden keine sensiblen Daten verlangt.",
          ],
        },
        {
          titre: "Die Pflichten des Herausgebers",
          paragraphes: [
            "– die Daten nur zu verarbeiten, um die App bereitzustellen, auf Weisung der Lehrkraft;",
            "– die Daten vertraulich zu behandeln; Zugang hat nur der Herausgeber, für die Wartung;",
            "– sie in Europa, in Paris, zu hosten (Supabase, Vercel, Amazon Web Services); an die KI-Hilfen (Anthropic, OpenAI, in den USA), auf Anforderung der Lehrkraft, weder Vornamen noch Nachnamen eines Kindes zu senden; an das Diktat (ElevenLabs, in den USA) nur die Aufnahme zu senden, die beim Diktieren der Lehrkraft entsteht, ohne sie zu speichern;",
            "– die Zugänge zu schützen: verschlüsselte Codes und Passwörter, verschlüsselte Verbindungen, Sicherung jede Nacht, neunzig Tage aufbewahrt;",
            "– den Verantwortlichen bei der Beantwortung von Anträgen betroffener Personen zu unterstützen;",
            "– den Verantwortlichen unverzüglich über jede ihm bekannt gewordene Datenschutzverletzung zu informieren;",
            "– die Daten am Ende der Nutzung zu löschen: Die Lehrkraft löscht sie selbst in der App, oder der Herausgeber tut es auf Anfrage;",
            "– dem Verantwortlichen die Informationen bereitzustellen, die zum Nachweis dieser Pflichten nötig sind.",
          ],
        },
        {
          titre: "Weitere Auftragsverarbeiter",
          paragraphes: [
            "Vercel (Hosting der Website), Supabase (Datenbank und Bilder), Amazon Web Services (Sicherungen und E-Mails), Anthropic und OpenAI (KI-Hilfen, auf Anforderung), ElevenLabs (Diktat der Lehrkraft, auf Anforderung), Stripe (Zahlung, ohne Daten der Schülerinnen und Schüler). Der Herausgeber informiert den Verantwortlichen über jede Änderung.",
          ],
        },
        {
          titre: "Unterschriften",
          paragraphes: ["Ort: ……………………, Datum: ……………………", "Für den Verantwortlichen:                              Für den Herausgeber:"],
        },
      ],
    },
  },
];

export const juridique: PagesPubliques["juridique"] = {
  conditions,
  confidentialite,
  mentions,
  modeles,
  faitFoi: { avant: "Dies ist eine Übersetzung; maßgeblich ist ", lien: "die französische Fassung", apres: "." },
  telecharger: "Vorlage herunterladen",
  telechargerAide: "Eine Datei zum Ausfüllen, die sich in Word oder LibreOffice öffnet.",
  retourAide: "Zurück zur Hilfe",
};
