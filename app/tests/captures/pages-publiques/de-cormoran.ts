import type { ContenuDesCaptures } from "./contenu";

/** « La dernière traversée du Cormoran » en allemand, au présent et à la forme de politesse. */
export const cormoran: ContenuDesCaptures["cormoran"] = {
  titre: "Die letzte Überfahrt der Cormoran",
  partie: "Die Überfahrt",
  chapitre: "Die Nacht zum 14. Oktober",
  scenes: [
    {
      cle: "1",
      titre: "Promenadendeck — der Mantel",
      consigne: "Der Steward weckt Sie: Varenne ist verschwunden. Sein Mantel liegt im Nebel auf einem Liegestuhl an Deck.",
      texte: [
        "Drei kurze Schläge an Ihrer Tür. Es ist zwei Uhr vorbei, als Morel, der Steward der ersten Klasse, Sie aus dem Schlaf holt, die Mütze in der Hand, das Gesicht grau. „Herr Doktor, es geht um Herrn Varenne aus der A-24. Er ist nicht mehr zu finden.“",
        "Sie ziehen die Jacke über den Schlafanzug und folgen ihm auf das Promenadendeck. Der Nebel hat den Atlantik verschluckt; die Deckenlampen beleuchten nur noch ihren eigenen Lichthof. Auf einem Liegestuhl wartet ein Mantel mit Fischgrätmuster auf seinen Besitzer, durchnässt und mit seltsamer Sorgfalt hingelegt.",
        "„Bis Mitternacht war er im Spielsalon“, murmelt Morel. „Danach hat ihn niemand mehr gesehen.“ Die Reling trieft. Wenn hier jemand hinübergegangen ist, hat das Meer die Frage schon ausgelöscht.",
      ],
      choix: [["Den Mantel untersuchen", "2"], ["Zur Kabine A-24 hinuntergehen", "3"], ["Den Kapitän wecken", "4"]],
    },
    {
      cle: "2",
      titre: "Promenadendeck — die Taschen",
      consigne: "Ein Jeton, ein Zettel mit der Unterschrift R. und ein Streifen Maschinenöl am Ärmel.",
      texte: [
        "Sie wenden den Mantel unter der Lampe. Die Wolle ist schwer vom Wasser, aber das Futter ist fast trocken: Lange hat er nicht im Nieselregen gelegen. In der Innentasche stecken ein Jeton über hundert Franc aus dem Spielsalon und ein vierfach gefalteter Zettel: „Heute Abend, oder ich rede. R.“",
        "Am rechten Ärmel ein schwarzer, fettiger Streifen, der nach heißem Öl riecht. So riecht es nicht auf einem Promenadendeck. So riecht es in den Decks, die die Passagiere der ersten Klasse nie zu sehen bekommen.",
      ],
      choix: [["Zur Kabine A-24 hinuntergehen", "3"], ["Dem Geruch zu den Maschinen folgen", "6"]],
    },
    {
      cle: "3",
      titre: "Kabine A-24 — die Unordnung",
      consigne: "Die Kabine ist durchwühlt, aber das Glas ist nicht umgefallen. Die Uhr ist um zwölf nach eins stehen geblieben.",
      texte: [
        "Morel schließt mit seinem Hauptschlüssel auf. Die Kabine ist durchwühlt: Auf dem Bett klafft der Koffer, die Schubladen des Sekretärs hängen heraus, Briefe bedecken den Teppich wie welkes Laub. Auf dem Nachttisch steht ein halb volles Glas Whisky, aus dem kein Tropfen verschüttet ist.",
        "Daneben liegt Varennes Taschenuhr, offen, um zwölf nach eins stehen geblieben. „Sieht aus, als hätte er gekämpft“, haucht Morel. Sie sind sich nicht so sicher: Wer kämpft, stößt sein Glas um.",
      ],
      choix: [["Die Briefe aufheben", "5"], ["Bei der Nachbarin Frau Ostrowska klopfen", "7"], ["In den Maschinenraum hinuntersteigen", "6"]],
    },
    {
      cle: "4",
      titre: "Brücke — der Kapitän",
      consigne: "Le Gall gibt Ihnen Zeit bis zum Morgengrauen.",
      texte: [
        "Kapitän Le Gall empfängt Sie im Morgenmantel, eine Tasse kalten Kaffee in der Hand. Er hört zu, ohne Sie zu unterbrechen, und stellt die Tasse dann behutsam ab.",
        "„Ein Passagier über Bord, Herr Doktor, das ist eine Zeile im Logbuch und drei Tage Telegramme. Ein ermordeter Passagier, das ist die Reederei auf den Titelseiten von New York. Sie haben bis zum Morgengrauen, um mir zu sagen, was von beidem es ist. Danach schreibe ich, was mir passt.“",
      ],
      choix: [["Zurückgehen und den Mantel untersuchen", "2"], ["Zur Kabine A-24 hinuntergehen", "3"]],
    },
    {
      cle: "5",
      titre: "Kabine A-24 — die Briefe",
      consigne: "Die Schulden, die Zettel von R. und die Quittung für einen Heizeranzug.",
      texte: [
        "Sie heben die Briefe einzeln auf. Mahnungen der Bank, höflich, dann weniger höflich. Die Rechnung eines Klubs in der Rue Royale, der vierzigtausend Franc verlangt. Und drei Zettel in derselben schrägen Schrift, mit nur einem Buchstaben unterzeichnet: R.",
        "Der letzte ist von gestern: „Sie haben mir versprochen, vor New York zu zahlen. Ich bin kein geduldiger Mann.“ Ganz unten liegt die Quittung eines Schneiders aus Le Havre, für ein Stück, das in einem Koffer der ersten Klasse nichts zu suchen hat: ein Arbeitsanzug für Heizer, Größe 48.",
      ],
      choix: [["Im Spielsalon nach R. suchen", "8"], ["In den Maschinenraum hinuntersteigen", "6"]],
    },
    {
      cle: "6",
      titre: "Maschinenraum — der Mann von hinten",
      consigne: "Hierher führen mehrere Wege. Ein Heizer, von hinten zu sehen, der zu den Laufstegen verschwindet; ein Herr im Frack, der gegen eins heruntergekommen ist.",
      texte: [
        "Sechs Eisenleitern führen hinunter in den Maschinenraum. Hier gibt es weder Nacht noch Nebel: Die Pleuelstangen heben und senken sich mit gleichmäßigem Getöse, und die Hitze klebt Ihnen das Hemd an den Rücken.",
        "Neben einer Laterne dreht Ihnen ein Heizer den Rücken zu, die Mütze tief im Gesicht. Der wachhabende Maschinist zuckt die Schultern: „Gegen eins ist ein Herr im Frack heruntergekommen. Verirrt, hat er gesagt. Ich hab ihn wieder hinaufgeschickt. Glaube ich jedenfalls.“ Als Sie sich umdrehen, ist der Heizer über die Leiter zu den Laufstegen verschwunden.",
      ],
      choix: [["Den Kohlenbunker durchsuchen", "9"], ["Auf die Laufstege steigen", "10"]],
    },
    {
      cle: "7",
      titre: "Gang — Frau Ostrowska",
      consigne: "Stimmen gegen eins, ein Vorname: Raymond. Dann das Geräusch von Schubladen.",
      texte: [
        "Frau Ostrowska öffnet die Tür nur so weit, wie die Sicherheitskette es erlaubt. Sie hat nicht geschlafen: Neben einem Mann, der seit Le Havre auf und ab geht, schläft man nicht, sagt sie.",
        "„Gegen eins waren Stimmen zu hören. Ein Mann ist zu ihm hineingegangen; er hat ihn Raymond genannt. Dann nichts mehr, und danach dieses Geräusch von Schubladen, lange. Wie jemand, der sucht. Oder der will, dass man glaubt, er habe gesucht.“ Sie schließt die Tür, ohne Ihre Antwort abzuwarten.",
      ],
      choix: [["Im Spielsalon nach Raymond suchen", "8"], ["In den Maschinenraum hinuntersteigen", "6"]],
    },
    {
      cle: "8",
      titre: "Spielsalon — Raymond",
      consigne: "Raymond leugnet nichts: Ein Toter zahlt niemandem etwas zurück. Er weist Sie auf Rettungsboot sieben hin.",
      texte: [
        "Der Spielsalon ist seit Mitternacht geschlossen, aber über dem Baccarattisch brennt noch eine Lampe. Raymond Delorme zählt Jetons, in Weste, eine kalte Zigarette zwischen den Lippen. Er leugnet nichts: Varenne schuldet ihm ein Vermögen, und gegen eins war er tatsächlich in der A-24.",
        "„Um mich zu bezahlen, Herr Doktor, muss man am Leben sein. Ein Toter zahlt niemandem etwas zurück. Er hat mir geschworen, in New York hätte er das Geld, und er hat dabei gelächelt, das hat mich beunruhigt.“ Er drückt die Zigarette aus. „Sehen Sie sich doch Rettungsboot sieben an. Als ich wieder hinaufkam, war es losgemacht.“",
      ],
      choix: [["Zu Rettungsboot sieben gehen", "11"], ["In den Maschinenraum hinuntersteigen", "6"]],
    },
    {
      cle: "9",
      titre: "Kohlenbunker — die Tür",
      consigne: "Varennes Frack unter der Kohle, dann fällt die Tür zu. Ende.",
      texte: [
        "Der Kohlenbunker ist eine schwarze Höhle, in der die Luft im Hals brennt. Sie tasten sich im Schein einer geliehenen Lampe voran, und Ihr Fuß stößt an etwas Weiches: ein Abendanzug, zusammengeknüllt, unter der Kohle vergraben.",
        "Hinter Ihnen schlägt die Stahltür zu. Der Riegel dreht sich von außen. Sie klopfen, Sie rufen, aber der Lärm der Maschinen übertönt alles. Man wird Ihnen erst am Morgen öffnen, wenn die Heizer zurückkommen, um ihre Schaufeln zu füllen. Im Morgengrauen wird Kapitän Le Gall geschrieben haben, was ihm passt.",
      ],
      fin: true,
    },
    {
      cle: "10",
      titre: "Laufstege — der Heizer",
      consigne: "Der Heizer ist Varenne. Er gesteht seine Inszenierung.",
      texte: [
        "Sie klettern auf den obersten Laufsteg, über die Zylinder. Der Mann mit der Mütze steht dort, ans Geländer gelehnt, und diesmal kann er Ihnen nicht mehr den Rücken zudrehen. Unter dem Ruß erkennen Sie den gestutzten Schnurrbart von Édouard Varenne.",
        "Er versucht nicht lange zu lügen. Ruiniert und bedroht, hat er sein Verschwinden selbst inszeniert: den Mantel an Deck, die durchwühlte Kabine, die angehaltene Uhr, damit man ihn für über Bord gefallen hält. Ein Heizer, mit Varennes letztem Ring bezahlt, überlässt ihm seine Koje. „In New York, Herr Doktor, gehe ich mit der Mannschaft von Bord, und Édouard Varenne gibt es nicht mehr. Wie entscheiden Sie sich?“",
      ],
      choix: [["Ihn zum Kapitän bringen", "12"], ["Sein Geheimnis wahren", "13"]],
    },
    {
      cle: "11",
      titre: "Rettungsboot sieben — schwarze Spuren",
      consigne: "Ein losgemachtes, leeres Boot; schwarze Sohlenabdrücke, die nach unten führen.",
      texte: [
        "Rettungsboot sieben hängt ein wenig schief in seinen Davits. Ein Gurt wurde gelöst und hastig wieder befestigt. Niemand darin. An Deck führen schwarze Sohlenabdrücke, vom Nieselregen fast verwischt, zu einer Luke für die Mannschaft.",
        "Sie führen nicht zum Meer. Sie führen nach unten.",
      ],
      choix: [["Den Spuren zu den Maschinen folgen", "6"]],
    },
    {
      cle: "12",
      titre: "Brücke — das Morgengrauen",
      consigne: "Varenne vor dem Kapitän. Ende.",
      texte: [
        "Über einer See aus Zinn wird es Tag, als Sie Varenne, im Heizeranzug, in die Kajüte des Kapitäns schieben. Le Gall sieht ihn lange an und wendet sich dann an Sie. „Ein wiedergefundener Passagier, Herr Doktor. Das ist eine Zeile, die ich gern in ein Logbuch schreibe.“",
        "Varenne wird in New York unter seinem Namen von Bord gehen, mit seinen Schulden, und Raymond wird am Kai auf ihn warten. Sie gehen endlich wieder schlafen. Draußen lichtet sich der Nebel.",
      ],
      fin: true,
    },
    {
      cle: "13",
      titre: "Laufstege — das Geheimnis",
      consigne: "Sie wahren das Geheimnis. Ende.",
      texte: [
        "Sie steigen ohne ein Wort wieder hinunter. Im Morgengrauen sagen Sie dem Kapitän, was er zu hören hofft: ein betrunkener Mann, eine rutschige Reling, eine Nacht ohne Zeugen. Le Gall schreibt die Zeile und dankt Ihnen.",
        "Sechs Tage später, in New York, geht ein Heizer mehr über den Steg der Mannschaft an Land, die Mütze tief im Gesicht. Sie sehen ihm nicht nach. Aber noch lange werden Sie, wenn Sie über das Promenadendeck gehen, nach einem Mantel mit Fischgrätmuster Ausschau halten.",
      ],
      fin: true,
    },
  ],
};
