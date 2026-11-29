import type { ContenuDesCaptures } from "./contenu";
import { cormoran } from "./de-cormoran";

export const contenu: ContenuDesCaptures = {
  enseignante: "Frau Becker",
  classe: "Klasse 4b",
  eleves: ["Emma", "Paul", "Mila", "Jonas", "Lina", "Elias", "Clara", "Ben"],
  titre: "Die Nebelfähre",
  univers: "Ein Dorf am Ufer eines Sees, den der Nebel nie verlässt. Die Laternen am Kai halten den Nebel fern; heute Nacht erlöschen sie, eine nach der anderen.",
  enjeu: "Lou muss vor dem Morgen die erste Laterne finden und seinen Vater nach Hause bringen.",
  heros: {
    nom: "Lou",
    description: "Lou ist zehn, der Sohn des letzten Fährmanns im Dorf. Er kennt das Lied der Laternen, aber er hat Angst vor dem Wasser.\nEr trägt immer die kleine Laterne seines Vaters bei sich.",
    idees: ["Er hat ein Geheimnis: Er kann nicht schwimmen", "Er spricht mit seiner Laterne", "Im Dunkeln verirrt er sich nie"],
  },
  personnage: { nom: "Feder", description: "Die Boteneule mit den silbernen Federn: Sie zeigt ohne ein Wort den Weg." },
  objets: [["die Laterne", "Erhellt die Dunkelheit"], ["die Karte", "Zeigt die verborgenen Wege"]],
  action: "Kreuze die Laterne auf deinem Abenteuerblatt an.",
  regles: "Du beginnst mit einer Laterne und fünf Mutherzen. Wenn du keins mehr hast, geh zum Kai zurück.",
  quai: {
    partie: "Der Laternenkai",
    chapitre: "Die letzte Fähre",
    resume: "Die letzte Fähre fährt ohne Lou ab, und die Laternen erlöschen.",
    scenes: [
      {
        cle: "sirene",
        titre: "Kai — das Horn der letzten Fähre",
        consigne: "Das Horn der letzten Fähre ertönt. Lou rennt den Kai entlang, aber heute stimmt etwas nicht mit den Laternen.",
        liste: ["Den Kai am Abend beschreiben.", "Zeigen, dass Lou es eilig hat.", "Mit der Fähre enden, die ablegt."],
        texte: [
          "Das Horn der letzten Fähre ertönte dreimal. Lou rannte den Kai entlang, und seine Tasche schlug ihm auf den Rücken. Es wurde dunkel, und wie jeden Abend stieg der Nebel aus dem See.",
          "Aber heute stimmte etwas nicht: Die Laternen am Kai erloschen eine nach der anderen, und niemand pustete sie aus. Am Ende des Stegs legte die Fähre schon ab.",
        ],
        choix: [["Zum Steg rennen", "passerelle"], ["Die Laternen ansehen", "lanterne"]],
      },
      { cle: "passerelle", titre: "Steg — die Fähre legt ab", consigne: "Lou springt zu spät: Die Fähre ist weg.", liste: ["Das schwarze Wasser beschreiben.", "Sagen, was Lou fühlt."], texte: ["Lou sprang, aber der Steg schwebte schon über dem Nichts. Er hielt sich am Geländer fest. Unter ihm war das Wasser schwarz und still."], choix: [["Auf den Kai zurückklettern", "lanterne"], ["Der Eule folgen", "carte"]] },
      {
        cle: "lanterne",
        titre: "Kai — die blinkende Laterne",
        consigne: "Am Ende des Kais blinkt noch eine Laterne. Lou geht näher.",
        liste: ["Das Licht beschreiben.", "Den Nebel immer dichter werden lassen.", "Mit der Hütte enden."],
        texte: [
          "Lou ging zu den Laternen. Alle waren aus, bis auf eine ganz am Ende des Kais, die wie ein winziger Leuchtturm blinkte.",
          "Je weiter er ging, desto dichter wurde der Nebel um ihn. Die Laterne blinkte weiter: dreimal kurz, einmal lang. Es sah aus wie ein Zeichen. Sie beleuchtete eine kleine Hütte, die Lou noch nie gesehen hatte.",
        ],
        choix: [["Dem Licht folgen", "carte"]],
      },
      {
        cle: "carte",
        titre: "Hütte des Fährmanns — die vergessene Karte",
        consigne: "In der Hütte findet Lou die Mütze seines Vaters und eine Karte.",
        liste: ["Den Geruch in der Hütte beschreiben.", "Sagen, woran Lou die Mütze erkennt."],
        texte: ["Die Tür der Hütte knarrte. Drinnen roch alles nach nassem Holz und Kerzenwachs. Auf dem Tisch erkannte Lou die Mütze seines Vaters.", "Unter der Mütze lag eine Karte des Sees, mit einem roten Kreuz mitten im Nebel."],
        choix: [["Die Karte auffalten", "anime"], ["Auf den Anleger hinausgehen", "barque"]],
      },
      { cle: "anime", titre: "Hütte — die Karte wird lebendig", consigne: "Die Linien auf der Karte fangen an, sich zu bewegen.", liste: ["Beschreiben, was sich bewegt.", "Eine erste Richtung wählen."], texte: ["Die Tinte auf der Karte begann sich zu bewegen. Das rote Kreuz glitt langsam auf den versunkenen Wald zu."], choix: [["Dem Kreuz folgen", "sentier"]] },
      { cle: "barque", titre: "Kai — das Boot ohne Ruderer", consigne: "Ein Boot kommt von allein an den Kai.", liste: ["Das Boot beschreiben.", "Zeigen, dass Lou zögert."], choix: [["In das Boot steigen", "sentier"]] },
    ],
  },
  foret: {
    partie: "Der versunkene Wald",
    lisiere: {
      chapitre: "Der Waldrand",
      resume: "Zwei Pfade, ein Lied im Farn: Lou betritt den Wald.",
      scenes: [
        { cle: "sentier", titre: "Waldrand — die Laternen erlöschen", consigne: "Lou kommt am Waldrand an. Hinter ihm erlischt die letzte Laterne.", liste: ["Den Wald bei Nacht beschreiben."], texte: ["Das Boot berührte lautlos das Ufer. Hinter Lou erlosch die letzte Laterne am Kai. Vor ihm führten zwei Pfade zwischen die Bäume."], choix: [["Den Farnpfad nehmen", "fougeres"], ["Den Steinpfad nehmen", "souche"]] },
        { cle: "fougeres", titre: "Pfad — das Lied im Farn", consigne: "Aus dem Farn erklingt ein Lied.", liste: ["Das Lied beschreiben.", "Die Leser neugierig machen."], texte: ["Aus dem Farn erklang ein Lied, so leise, dass Lou zu träumen glaubte. Es war das Lied der Laternen."], choix: [["Dem Lied folgen", "chouette"]] },
        { cle: "souche", titre: "Pfad — der hohle Baumstumpf", consigne: "Lou versteckt sich in einem hohlen Baumstumpf.", texte: ["Lou schlüpfte in den hohlen Baumstumpf. Über ihm gingen Schritte vorbei, langsam und schwer."], choix: [["Abwarten", "chouette"]] },
        { cle: "chouette", titre: "Lichtung — die Boteneule", consigne: "Die Eule Feder hat eine Botschaft.", texte: ["Die Eule hielt einen Brief im Schnabel. Es war die Schrift seines Vaters."], choix: [["Den Brief lesen", "deuxchemins"]] },
        { cle: "deuxchemins", titre: "Lichtung — die Pfade treffen sich", consigne: "Die beiden Pfade treffen sich wieder.", choix: [["Zur Furt hinuntergehen", "saules"]] },
      ],
    },
    gue: {
      chapitre: "Die Weidenfurt",
      resume: "Die Steine der Furt bewegen sich, wenn man singt.",
      scenes: [
        { cle: "saules", titre: "Furt — die schlafenden Weiden", consigne: "Die Weiden versperren die Furt.", texte: ["Die Weiden beugten sich wie Schlafende über die Furt. Ihre Zweige berührten das Wasser und versperrten den Weg."], choix: [["Singen", "pierres"]] },
        { cle: "pierres", titre: "Furt — die singenden Steine", consigne: "Die Steine antworten auf das Lied.", choix: [["Hinübergehen", "enigme"]] },
        { cle: "reflet", titre: "Furt — das falsche Spiegelbild", consigne: "Im Wasser sieht Lou jemand anderen.", choix: [["Hinübergehen", "enigme"]] },
      ],
    },
    pont: {
      chapitre: "Die eingestürzte Brücke",
      resume: "Vier Wege hinüber, drei davon treffen sich wieder.",
      scenes: [
        { cle: "enigme", titre: "Brücke — das Rätsel des Wächters", consigne: "Die Brücke ist eingestürzt. Ihr Wächter stellt ein Rätsel.", texte: ["Die Brücke war in die Schlucht gestürzt. Ihr Wächter, ein Reiher aus Stein, öffnete ein Auge."], choix: [["Das Rätsel lösen", "passage"], ["Von Stein zu Stein springen", "pierre"], ["Am Seil hinunterklettern", "corde"], ["Nach einem Boot suchen", "bateau"]] },
        { cle: "passage", titre: "Brücke — der Reiher tritt zur Seite", consigne: "Der Reiher lässt Lou vorbei.", choix: [["Zum anderen Ufer gehen", "rive"]] },
        { cle: "pierre", titre: "Schlucht — die rutschigen Steine", consigne: "Einer der Steine rollt.", choix: [["Trotzdem weitergehen", "rive"]] },
        { cle: "corde", titre: "Schlucht — das alte Seil", consigne: "Das Seil reißt langsam.", choix: [["Sich festhalten", "rive"]] },
        { cle: "bateau", titre: "Bucht — das Boot im Schilf", consigne: "Im Schilf ist ein Boot versteckt.", choix: [["Im Dunkeln hinüberfahren", "sommet"]] },
        { cle: "rive", titre: "Anderes Ufer — ein Licht am Hügel", consigne: "Oben auf dem Hügel, ein Licht.", choix: [["Den Hügel hinaufsteigen", "sommet"]] },
        { cle: "sommet", titre: "Hügel — die erste Laterne", consigne: "Lou findet seinen Vater und die erste Laterne.", texte: ["Oben auf dem Hügel saß sein Vater neben der großen Laterne. „Ich wusste, dass du dem Lied folgst“, sagte er."], fin: true },
      ],
    },
  },
  correction: {
    avant: [
      "Das Horn der letzten Fehre ertönte dreimal. Lou rante den Kai entlang und seine Tasche schlug ihm auf den rücken. Es wurde dunkel, und wie jeden abend stieg der Nebel aus dem See.",
      "Aber heute stimmte etwas nicht: Die Laternen am Kai erloschen eine nach der anderen, und niemant pustete sie aus. Am Ende des Stegs legte die Fähre schohn ab.",
    ],
    apres: [
      "Das Horn der letzten Fähre ertönte dreimal. Lou rannte den Kai entlang, und seine Tasche schlug ihm auf den Rücken. Es wurde dunkel, und wie jeden Abend stieg der Nebel aus dem See.",
      "Aber heute stimmte etwas nicht: Die Laternen am Kai erloschen eine nach der anderen, und niemand pustete sie aus. Am Ende des Stegs legte die Fähre schon ab.",
    ],
  },
  cormoran,
};
