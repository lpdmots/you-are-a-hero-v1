import type { Catalogue } from "../fr";

export const courriels: Catalogue["courriels"] = {
  bonjour: "Guten Tag!",
  signature: "{site} – {adresse}",
  sujet: "{objet} – {site}",
  signalement: {
    sujet: "Ihre Meldung ist eingegangen",
    texte: "Ihre Meldung zum Buch „{titre}“ (Grund: {motif}) ist eingegangen, vielen Dank. Das Team von {site} prüft sie und entscheidet, ob das Buch entfernt wird. Bei Rückfragen schreiben wir Ihnen an diese E-Mail-Adresse. Ihre Meldung wird nicht an die Klasse oder an diejenigen weitergegeben, die das Buch geschrieben haben.",
    lien: "Das Buch: {lien}",
  },
  motifs: {
    age: "Nicht altersgerecht",
    haine: "Hass oder Beleidigungen",
    "vie-privee": "Privatsphäre",
    droits: "Urheberrecht",
    autre: "Sonstiges",
  },
  retire: {
    sujet: "„{titre}“ ist nicht mehr in der Bibliothek",
    texte: "Wir haben Ihr Buch „{titre}“ aus der Bibliothek entfernt.",
    suite: "Ihr Projekt bleibt unverändert: Es wurde nichts gelöscht. Sie können das Buch überarbeiten und unter „Drucken und teilen“ erneut für die Bibliothek vorschlagen.",
  },
  publie: {
    sujet: "„{titre}“ ist in der Bibliothek",
    sujetMiseAJour: "„{titre}“ wurde in der Bibliothek aktualisiert",
    texte: "Ihr Buch „{titre}“ ist jetzt in der Bibliothek der Website veröffentlicht: Alle können es ohne Konto lesen.",
    miseAJour: "Ihre Aktualisierung von „{titre}“ ist veröffentlicht: Die Bibliothek zeigt jetzt die neue Fassung. Der Link bleibt derselbe.",
    adresse: "Der Link für die Familien: {lien}",
    retirer: "Sie können das Buch jederzeit unter „Drucken und teilen“ aus der Bibliothek nehmen.",
  },
  refuse: {
    sujet: "„{titre}“ wurde nicht veröffentlicht",
    sujetMiseAJour: "Die Aktualisierung von „{titre}“ wurde nicht veröffentlicht",
    texte: "Ihr Buch „{titre}“ wurde nicht in der Bibliothek der Website veröffentlicht.",
    miseAJour: "Die Aktualisierung von „{titre}“ wurde nicht veröffentlicht. Die Bibliothek zeigt weiterhin die vorherige Fassung.",
    suite: "Sie können das Buch überarbeiten und unter „Drucken und teilen“ erneut für die Bibliothek vorschlagen.",
  },
  motifsDeRefus: {
    contenu: "Der Inhalt ist nicht altersgerecht.",
    droits: "Eine Figur oder ein Text ist urheberrechtlich geschützt.",
    autre: "Sonstiges.",
  },
  leMotif: "Der Grund:",
  enSavoirPlus: "Wenn Sie Fragen haben, schreiben Sie an {contact}.",
  partageRetire: {
    sujet: "Ihr Buch „{titre}“ wird nicht mehr geteilt",
    texte: "Ihr Buch „{titre}“ wurde gemeldet, und wir haben das Teilen deshalb beendet: Der Link zum Lesen funktioniert nicht mehr, und Ihre Klassen können das Buch nicht mehr lesen.",
    suite: "Ihr Projekt bleibt unverändert: Es wurde nichts gelöscht.",
  },
  inactif: {
    sujet: "Ihr Konto wird in dreißig Tagen gelöscht",
    texte: "Sie haben sich seit fünf Jahren nicht mehr bei {site} angemeldet.",
    suite: "Wenn Sie sich in den nächsten dreißig Tagen nicht anmelden, wird Ihr Konto mit Ihren Projekten, Ihren Klassen und Ihren Bildern endgültig gelöscht; Ihre geteilten Bücher können dann nicht mehr gelesen werden.",
    garder: "Um Ihr Konto zu behalten, genügt eine Anmeldung:",
  },
  compte: {
    confirmation: {
      titre: "Bestätigen Sie Ihre E-Mail-Adresse",
      texte: "Bestätigen Sie Ihre E-Mail-Adresse, um Ihr Konto zu aktivieren.",
      bouton: "Meine Adresse bestätigen",
      note: "Dieser Link ist eine Stunde gültig und lässt sich auch auf dem Handy öffnen. Wenn Sie sich nicht registriert haben, ignorieren Sie diese E-Mail: Es wird kein Konto aktiviert.",
    },
    motDePasse: {
      titre: "Neues Passwort wählen",
      texte: "Für Ihr Konto wurde ein neues Passwort angefordert.",
      bouton: "Neues Passwort wählen",
      note: "Dieser Link ist eine Stunde gültig und funktioniert nur in dem Browser, in dem Sie ihn angefordert haben. Wenn Sie nichts angefordert haben, ignorieren Sie diese E-Mail: Ihr Passwort bleibt unverändert.",
    },
    adresse: {
      titre: "Bestätigen Sie die Änderung Ihrer E-Mail-Adresse",
      texte: "Für Ihr Konto wurde eine neue E-Mail-Adresse angegeben: {adresse}. Bitte bestätigen Sie diese Änderung.",
      bouton: "Änderung bestätigen",
      note: "Dieser Link ist eine Stunde gültig. Falls auch Ihre andere Adresse eine E-Mail erhalten hat, öffnen Sie auch deren Link: Die Änderung gilt, sobald beide bestätigt sind. Wenn Sie nichts angefordert haben, ignorieren Sie diese E-Mail: Ihre Adresse bleibt unverändert.",
    },
    existant: {
      titre: "Sie haben bereits ein Konto",
      texte: "Mit dieser E-Mail-Adresse sollte ein Konto angelegt werden, es gibt aber bereits eines. Melden Sie sich mit Ihrem Passwort oder über Google an. Falls Sie Ihr Passwort vergessen haben, können Sie ein neues wählen.",
      bouton: "Anmelden",
      oubli: "Neues Passwort wählen",
      note: "Wenn Sie das nicht waren, ignorieren Sie diese E-Mail: An Ihrem Konto ändert sich nichts.",
    },
    copier: "Falls die Schaltfläche nicht funktioniert, kopieren Sie diesen Link in die Adresszeile Ihres Browsers:",
    question: "Fragen:",
    pourquoi: "Sie erhalten diese E-Mail, weil diese Adresse bei {site} angegeben wurde.",
  },
};
