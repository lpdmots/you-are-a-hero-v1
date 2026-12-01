/**
 * Ce que la bibliothèque dit de chaque livre d'exemple, dans sa langue (F15 : 400 caractères au plus, sans la fin ni le
 * coupable), et ce qui sert à créer sa couverture (F11.4). Écrits avec les livres traduits (F16.8, lot 11).
 */
import type { LivreDExemple } from "@/domaine/livres-d-exemple";
import type { Langue } from "@/langues/langues";

export const PRESENTATIONS_DES_EXEMPLES: Record<Exclude<Langue, "fr">, Record<LivreDExemple, string>> = {
  en: {
    passeurs: "On the night of the full moon, the lanterns of the Land of a Thousand Lakes grow dim: something has happened to Lou’s father. With his little lantern and a few flasks of moon oil, Lou sets off into the mist. Which path will you take, when every drop counts? A gamebook adventure for ages 8 to 10.",
    dragon: "Every evening, when the school is empty, Bouquin, the little class dragon, secretly reads the teacher’s book. But tonight, the book has gone! Pasha the cat, Chatter the magpie or Miette the mouse: who took it? Follow the clues, choose the right path… and hurry, before it’s too late! A gamebook for ages 6 to 8.",
    herisson: "Pip, a little hedgehog, finds a seashell in the forest. Inside, he hears the sea singing, and he makes up his mind to go and see it. Everyone tells him it’s much too far for his little legs… but Pip is stubborn. A classic story in six chapters, for ages 6 and 7.",
  },
  de: {
    passeurs: "In einer Vollmondnacht werden im Land der Tausend Seen alle Laternen schwächer: Lous Vater muss etwas zugestoßen sein. Mit seiner kleinen Laterne und ein paar Fläschchen Mondöl bricht Lou in den Nebel auf. Welchen Weg nimmst du, wenn jeder Tropfen zählt? Ein Abenteuer-Spielbuch für 8 bis 10 Jahre.",
    dragon: "Jeden Abend, wenn die Schule leer ist, liest Bouquin, der kleine Klassendrache, heimlich im Buch der Lehrerin. Doch heute Abend ist das Buch weg! Pascha der Kater, Quassel die Elster oder Miette die Maus: Wer hat es genommen? Folge den Spuren, wähl den richtigen Weg … und beeil dich! Ein Spielbuch für 6 bis 8 Jahre.",
    herisson: "Strubbel, ein kleiner Igel, findet im Wald eine Muschel. Darin hört er das Meer singen und will es unbedingt sehen. Viel zu weit für seine kurzen Beine, sagen alle … aber Strubbel ist stur. Eine klassische Geschichte in sechs Kapiteln, für 6 und 7 Jahre.",
  },
  es: {
    passeurs: "Una noche de luna llena, los faroles del País de los Mil Lagos se van apagando: algo le ha pasado al padre de Lou. Con su pequeño farol y unas reservas de aceite de luna, Lou se adentra en la niebla. ¿Qué camino tomarás, si cada gota cuenta? Un librojuego de aventuras de 8 a 10 años.",
    dragon: "Cada tarde, cuando la escuela se queda vacía, Bouquin, el pequeño dragón de la clase, lee a escondidas el libro de la maestra. Pero hoy… ¡el libro ha desaparecido! Pachá el gato, Cháchara la urraca o la ratoncita Miette: ¿quién lo tiene? Sigue las pistas, elige bien y date prisa. Un librojuego de 6 a 8 años.",
    herisson: "Pepín, un erizo pequeño, encuentra una caracola en el bosque. Dentro oye cantar al mar y decide ir a verlo. Le dicen que está demasiado lejos para sus patitas… pero Pepín es testarudo. Una historia clásica en seis capítulos, para 6 y 7 años.",
  },
  it: {
    passeurs: "In una notte di luna piena, le lanterne del paese dei Mille Laghi si fanno sempre più fioche: al padre di Lou è successo qualcosa. Con la sua piccola lanterna e qualche riserva di olio di luna, Lou si avventura nella nebbia. Quale strada prenderai, se ogni goccia conta? Un librogame d’avventura dagli 8 ai 10 anni.",
    dragon: "Ogni sera, quando la scuola è vuota, Bouquin, il draghetto della classe, legge di nascosto il libro della maestra. Ma stasera il libro è sparito! Pascià il gatto, Ciarla la gazza o Miette la topolina: chi l’ha preso? Segui gli indizi, scegli la strada giusta… e fai presto! Un librogame dai 6 agli 8 anni.",
    herisson: "Puntino, un piccolo riccio, trova una conchiglia nel bosco. Dentro sente cantare il mare e decide di andare a vederlo. Gli dicono che è troppo lontano per le sue zampette… ma Puntino è cocciuto. Una storia classica in sei capitoli, per i 6 e 7 anni.",
  },
};

/**
 * La couverture de chaque livre : sa description, dans la langue du compte (le prompt l'est aussi), avec les noms des
 * personnages de la langue pour que leurs portraits partent en référence ; `ligne` : « Once Upon a Classroom » sous le
 * titre, comme sur la française ; `reference` : la scène dont l'image sert de portrait au héros qui n'en a pas.
 * Rien qui dévoile la fin, ni Miette ni ses traces sur celle de l'enquête.
 */
export const COUVERTURES: Record<LivreDExemple, { ligne: boolean; reference?: number; description: (textes: Record<string, string>) => string }> = {
  passeurs: {
    ligne: true,
    description: (t) =>
      `Au centre, ${t["personnage1.nom"]}, dix ans, de dos ou de trois quarts, debout à l'avant d'une petite barque, tient sa petite lanterne dont la flamme dorée chasse la brume en un halo rond. Un sac en toile sur l'épaule. ${t["personnage3.nom"]}, la chouette aux plumes argentées, vole en direction de la tour. Autour, un lac immense, des îles sombres, et au loin une haute tour de pierre, éclairée par une lueur faible, sous une grande pleine lune. Quelques feux follets pâles dansent au bord de la brume, sans approcher. Ambiance mystérieuse et chaleureuse. Le titre se place en haut, sur le ciel calme et dégagé.`,
  },
  dragon: {
    ligne: false,
    description: (t) =>
      `La nuit, dans une salle de classe vide, ${t["personnage1.nom"]}, le petit dragon bleu canard au ventre crème, debout sur le bureau, se penche et regarde à travers une grande loupe qui agrandit son œil. Une lampe de bureau éclaire le bois, où l'on voit la trace rectangulaire, plus claire, d'un livre qui n'est plus là. Pot à crayons, pile de livres, plante verte ; derrière, le tableau, la fenêtre au crépuscule violet et la porte entrouverte sur un couloir bleu sombre. Aucun autre personnage, aucune trace de pas. Ambiance d'enquête drôle et douce, couleurs vives et chaudes. Le titre se place en haut, sur le mur sombre et dégagé.`,
  },
  herisson: {
    ligne: false,
    reference: 4,
    description: (t) =>
      `${t["personnage1.nom"]}, un petit hérisson rond au museau pointu, aux piquants brun doré, l'air décidé, marche d'un bon pas vers la droite sur un chemin de colline, un coquillage en spirale rose et blanc attaché sur le dos par un brin d'herbe. Derrière lui, la lisière d'une forêt ; devant, une vallée de prés et de bosquets où serpente une rivière, sous un grand ciel bleu du matin et un soleil bas. On ne voit pas la mer. Aucun autre animal. Couleurs franches et lumineuses, illustration d'album pour les petits. Le titre se place en haut, sur le ciel bleu dégagé.`,
  },
};
