import type { Cadrage, Style } from "@/domaine/illustration";
import type { Langue } from "./langues";

/**
 * Les textes des prompts d'image dans chaque langue de l'outil (F16.5) : l'adulte les lit, les copie
 * et les retouche dans la sienne. Le français est dans `domaine/illustration.ts`, au caractère près
 * d'avant les langues ; ici, les quatre autres, écrites par Claude le 29 novembre 2026. Une fiche
 * visuelle et une description s'y reprennent mot pour mot, quelle que soit leur langue.
 */
export type TextesDesPrompts = {
  styles: Record<Exclude<Style, "autre">, string>;
  regles: string;
  apparence: (t: string) => string;
  style: (t: string) => string;
  portrait: { tete: (nom: string) => string; cadre: string };
  objet: { tete: (nom: string) => string; cadre: string };
  cadrages: Record<Cadrage, string>;
  retenu: (nom: string, fiche: string, reference: number | null) => string;
  retenus: string;
  references: string;
  herosAbsent: string;
  scene: { tete: (cadrage: string) => string; montre: (d: string) => string };
  detouree: { tete: string; sujet: (d: string) => string; heros: string; autour: string; rappel: string };
  reperage: { tete: Record<"projet" | "partie" | "chapitre", string>; sujet: Record<"projet" | "partie" | "chapitre", (titre: string, resume: string) => string>; univers: (u: string) => string };
  couverture: {
    tete: (format: string) => string; teteTitree: (titre: string, format: string) => string; montre: (d: string) => string; format: (page: string, fonds: number, face: string) => string;
    ecrire: string; texte: (t: string) => string; rien: string; place: string;
  };
};

export const TEXTES_DES_PROMPTS: Record<Exclude<Langue, "fr">, TextesDesPrompts> = {
  en: {
    styles: {
      lumineuse: "digital children's book illustration, clean and smooth, in a modern cartoon manner: simple rounded shapes, clean outlines, large flat areas of vivid colour with soft gradients, few details, no fine texture, foliage and grass simplified into large masses, clouds simplified into soft shapes; by day or by night, in mist or at dusk, colours stay vivid and readable, never blocked blacks; no aged effect, no print texture, no detailed painterly rendering",
      aquarelle: "soft watercolour, light transparent colours, edges that melt into each other, visible paper grain",
      crayons: "coloured pencil drawing, visible strokes and light hatching, vivid but soft colours, on white paper",
      photo: "photorealistic image, like a photograph taken on location, natural light, faithful colours, sharp materials and details, slight depth of field",
      volume: "3D animated film rendering, soft rounded shapes, characters with large expressive eyes, smooth and slightly glossy materials, vivid colours, cinematic lighting with soft shadows",
      bd: "clear-line comic art, clean and even black outlines, flat vivid colours without gradients, precise and readable settings",
      pixel: "pixel art, small clearly visible square pixels, limited and vivid palette, clean outlines, like a retro video game",
      encre: "black ink drawing on white paper, precise hatching and line work, without any colour or grey wash, for a book printed in black",
    },
    regles: "No text, no letter, no number, no signature in the picture. Picture for a children's book.",
    apparence: (t) => `Appearance: ${t}`,
    style: (t) => `Style: ${t}.`,
    portrait: { tete: (n) => `Reference portrait of a character from an illustrated book: ${n}.`, cadre: "The character alone, full length, standing, facing or three-quarter view, looking at the reader, on a very light plain background, without setting or other character." },
    objet: { tete: (n) => `Reference picture of an object from an illustrated book: ${n}.`, cadre: "The object alone, whole, centred, three-quarter view, on a very light plain background, without setting, hand or character." },
    cadrages: { "pleine-page": "full-page illustration, portrait format", "3:2": "horizontal illustration, 3:2 format", "16:9": "horizontal banner, 16:9 format", carre: "square illustration" },
    retenu: (nom, fiche, r) => `- ${nom}${fiche ? `: ${fiche}` : ""}${r !== null ? ` (reference picture ${r})` : ""}`,
    retenus: "Characters and objects, to be drawn as they are described:",
    references: "The attached reference pictures give the appearance of these characters and objects: keep their appearance, not their pose or background.",
    herosAbsent: "The hero, played by the reader, is not shown: neither their face nor their body. At most their hands, neutral, and only if the scene shows their gesture: no jewellery, no distinctive sleeve, no marked skin colour.",
    scene: { tete: (c) => `Illustration of a scene from a children's book, ${c}.`, montre: (d) => `What the picture shows: ${d}` },
    detouree: {
      tete: "Cut-out illustration for a children's book: a single isolated subject, whole and centred, on a fully transparent background.",
      sujet: (d) => `Subject, taken from this idea: ${d} If the idea describes a place or a scene, keep only one element of it, the most telling one (a character, an animal or an object), without the place around it.`,
      heros: "The hero is never shown, nor their hands.", autour: "Without a hand or character around it, unless it is itself a character.",
      rappel: "Reminder: fully transparent background; no setting, no ground, no sky, no cast shadow.",
    },
    reperage: {
      tete: {
        projet: "Landmark picture of a story for children, horizontal illustration: a place and its atmosphere, seen from quite far, with no character in the foreground.",
        partie: "Landmark picture of a part of a book for children, horizontal illustration: a place and its atmosphere, seen from quite far, with no character in the foreground.",
        chapitre: "Landmark picture of a chapter of a book for children, horizontal illustration: a place and its atmosphere, seen from quite far, with no character in the foreground.",
      },
      sujet: {
        projet: (t, r) => `Story “${t}”${r ? `: ${r}` : "."}`, partie: (t, r) => `Part “${t}”${r ? `: ${r}` : "."}`, chapitre: (t, r) => `Chapter “${t}”${r ? `: ${r}` : "."}`,
      },
      univers: (u) => `World of the story: ${u}`,
    },
    couverture: {
      tete: (f) => `Cover illustration of a children's book: front face in portrait format, ${f}.`,
      teteTitree: (t, f) => `Cover illustration of a children's book, “${t}”: front face in portrait format, ${f}.`,
      montre: (d) => `What the cover shows: ${d}`,
      format: (p, fonds, face) => `A5 (${p} mm), with ${fonds} mm of bleed: ${face} mm`,
      ecrire: "Write on the cover, in large and clearly readable letters, exactly these texts, changing nothing in their spelling, accents or punctuation:",
      texte: (t) => `- “${t}”`,
      rien: "Write no other text: no letter, number or signature besides these. The title dominates; the other texts are smaller. Keep a margin of 1 cm around the texts, which the printer may trim. Picture for a children's book.",
      place: "Leave room at the top for the title, which the printer will add.",
    },
  },
  de: {
    styles: {
      lumineuse: "digitale Kinderbuchillustration, klar und glatt, wie ein moderner Zeichentrickfilm: einfache, runde Formen, klare Konturen, große Flächen in kräftigen Farben mit weichen Verläufen, wenige Details, keine feine Struktur, Laub und Gras zu großen Massen vereinfacht, Wolken zu weichen Formen vereinfacht; bei Tag wie bei Nacht, im Nebel oder in der Dämmerung bleiben die Farben kräftig und lesbar, nie zugelaufenes Schwarz; ohne Alterungseffekt, ohne Druckstruktur, ohne detaillierte Malerei",
      aquarelle: "sanftes Aquarell, durchscheinende und leichte Farben, ineinander verlaufende Ränder, sichtbare Papierstruktur",
      crayons: "Buntstiftzeichnung, sichtbare Striche und leichte Schraffuren, kräftige, aber sanfte Farben, auf weißem Papier",
      photo: "fotorealistisches Bild, wie eine vor Ort aufgenommene Fotografie, natürliches Licht, naturgetreue Farben, scharfe Materialien und Details, leichte Tiefenunschärfe",
      volume: "3D-Darstellung wie im Animationsfilm, runde, weiche Formen, Figuren mit großen, ausdrucksvollen Augen, glatte, leicht glänzende Materialien, kräftige Farben, filmische Beleuchtung mit weichen Schatten",
      bd: "Comic im klaren Strich (Ligne claire), klare, gleichmäßige schwarze Konturen, kräftige Farbflächen ohne Verlauf, genaue und lesbare Hintergründe",
      pixel: "Pixel-Art, kleine, gut sichtbare quadratische Pixel, begrenzte, kräftige Farbpalette, klare Konturen, wie ein Retro-Videospiel",
      encre: "Zeichnung mit schwarzer Tinte auf weißem Papier, genaue Schraffuren und Linien, ohne jede Farbe und ohne Grautöne, für ein schwarz gedrucktes Buch",
    },
    regles: "Kein Text, kein Buchstabe, keine Ziffer, keine Signatur im Bild. Bild für ein Kinderbuch.",
    apparence: (t) => `Aussehen: ${t}`,
    style: (t) => `Stil: ${t}.`,
    portrait: { tete: (n) => `Referenzporträt einer Figur aus einem illustrierten Buch: ${n}.`, cadre: "Nur die Figur, in ganzer Größe, stehend, von vorn oder im Dreiviertelprofil, mit Blick zum Leser, vor einem sehr hellen, einfarbigen Hintergrund, ohne Kulisse und ohne andere Figur." },
    objet: { tete: (n) => `Referenzbild eines Gegenstands aus einem illustrierten Buch: ${n}.`, cadre: "Nur der Gegenstand, vollständig, mittig, in Dreiviertelansicht, vor einem sehr hellen, einfarbigen Hintergrund, ohne Kulisse, Hand oder Figur." },
    cadrages: { "pleine-page": "ganzseitige Illustration im Hochformat", "3:2": "Illustration im Querformat 3:2", "16:9": "Streifen im Querformat 16:9", carre: "quadratische Illustration" },
    retenu: (nom, fiche, r) => `- ${nom}${fiche ? `: ${fiche}` : ""}${r !== null ? ` (Referenzbild ${r})` : ""}`,
    retenus: "Figuren und Gegenstände, genau wie beschrieben zu zeichnen:",
    references: "Die beigefügten Referenzbilder zeigen das Aussehen dieser Figuren und Gegenstände: ihr Aussehen übernehmen, nicht ihre Haltung und nicht ihren Hintergrund.",
    herosAbsent: "Der Held, in dessen Rolle der Leser schlüpft, wird nicht gezeigt: weder sein Gesicht noch sein Körper. Höchstens seine Hände, neutral, und nur, wenn die Szene seine Geste zeigt: ohne Schmuck, ohne auffälligen Ärmel, ohne ausgeprägte Hautfarbe.",
    scene: { tete: (c) => `Illustration einer Szene aus einem Kinderbuch, ${c}.`, montre: (d) => `Was das Bild zeigt: ${d}` },
    detouree: {
      tete: "Freigestellte Illustration für ein Kinderbuch: ein einziges, einzelnes Motiv, vollständig und mittig, auf vollständig transparentem Hintergrund.",
      sujet: (d) => `Motiv nach dieser Idee: ${d} Beschreibt die Idee einen Ort oder eine Szene, nur ein einziges Element daraus nehmen, das aussagekräftigste (eine Figur, ein Tier oder einen Gegenstand), ohne den Ort darum herum.`,
      heros: "Der Held wird nie gezeigt, auch nicht seine Hände.", autour: "Ohne Hand oder Figur daneben, es sei denn, das Motiv ist selbst eine Figur.",
      rappel: "Zur Erinnerung: vollständig transparenter Hintergrund; keine Kulisse, kein Boden, kein Himmel, kein Schlagschatten.",
    },
    reperage: {
      tete: {
        projet: "Leitbild einer Geschichte für Kinder, Illustration im Querformat: ein Ort und seine Stimmung, aus einiger Entfernung gesehen, ohne Figur im Vordergrund.",
        partie: "Leitbild eines Buchteils für Kinder, Illustration im Querformat: ein Ort und seine Stimmung, aus einiger Entfernung gesehen, ohne Figur im Vordergrund.",
        chapitre: "Leitbild eines Buchkapitels für Kinder, Illustration im Querformat: ein Ort und seine Stimmung, aus einiger Entfernung gesehen, ohne Figur im Vordergrund.",
      },
      sujet: {
        projet: (t, r) => `Geschichte „${t}“${r ? `: ${r}` : "."}`, partie: (t, r) => `Teil „${t}“${r ? `: ${r}` : "."}`, chapitre: (t, r) => `Kapitel „${t}“${r ? `: ${r}` : "."}`,
      },
      univers: (u) => `Welt der Geschichte: ${u}`,
    },
    couverture: {
      tete: (f) => `Titelbild eines Kinderbuchs: Vorderseite im Hochformat, ${f}.`,
      teteTitree: (t, f) => `Titelbild eines Kinderbuchs, „${t}“: Vorderseite im Hochformat, ${f}.`,
      montre: (d) => `Was das Titelbild zeigt: ${d}`,
      format: (p, fonds, face) => `A5 (${p} mm), mit ${fonds} mm Beschnitt: ${face} mm`,
      ecrire: "Auf das Titelbild in großen, gut lesbaren Buchstaben genau diese Texte schreiben, ohne etwas an Rechtschreibung, Umlauten oder Zeichensetzung zu ändern:",
      texte: (t) => `- „${t}“`,
      rien: "Keinen anderen Text schreiben: außer diesen keine Buchstaben, keine Ziffern, keine Signatur. Der Titel dominiert; die anderen Texte sind kleiner. Um die Texte einen Rand von 1 cm lassen, den die Druckerei beschneiden kann. Bild für ein Kinderbuch.",
      place: "Oben Platz für den Titel lassen, den die Druckerei hinzufügt.",
    },
  },
  es: {
    styles: {
      lumineuse: "ilustración digital de libro infantil, nítida y lisa, al estilo de un dibujo animado moderno: formas sencillas y redondeadas, contornos nítidos, grandes zonas de colores vivos con degradados suaves, pocos detalles, sin textura fina, follaje y hierba simplificados en grandes masas, nubes simplificadas en formas mullidas; de día o de noche, en la niebla o al anochecer, los colores siguen vivos y legibles, nunca negros empastados; sin efecto envejecido, sin textura de impresión, sin acabado de pintura detallada",
      aquarelle: "acuarela suave, colores transparentes y ligeros, bordes que se funden, grano del papel visible",
      crayons: "dibujo con lápices de colores, trazos visibles y sombreado ligero, colores vivos pero suaves, sobre papel blanco",
      photo: "imagen fotorrealista, como una fotografía tomada en el lugar, luz natural, colores fieles, materiales y detalles nítidos, ligera profundidad de campo",
      volume: "imagen en volumen de película de animación, formas redondas y suaves, personajes de ojos grandes y expresivos, materiales lisos y algo brillantes, colores vivos, iluminación de cine con sombras suaves",
      bd: "cómic de línea clara, contornos negros nítidos y regulares, colores planos y vivos sin degradado, decorados precisos y legibles",
      pixel: "pixel art, pequeños píxeles cuadrados bien visibles, paleta limitada y viva, contornos nítidos, como un videojuego retro",
      encre: "dibujo con tinta negra sobre papel blanco, sombreado y trazo precisos, sin ningún color ni aguada gris, para un libro impreso en negro",
    },
    regles: "Ningún texto, ninguna letra, ningún número, ninguna firma en la imagen. Imagen para un libro infantil.",
    apparence: (t) => `Aspecto: ${t}`,
    style: (t) => `Estilo: ${t}.`,
    portrait: { tete: (n) => `Retrato de referencia de un personaje de un libro ilustrado: ${n}.`, cadre: "Solo el personaje, entero, de pie, de frente o de tres cuartos, mirando al lector, sobre un fondo liso muy claro, sin decorado ni otro personaje." },
    objet: { tete: (n) => `Imagen de referencia de un objeto de un libro ilustrado: ${n}.`, cadre: "Solo el objeto, entero, centrado, visto de tres cuartos, sobre un fondo liso muy claro, sin decorado ni mano ni personaje." },
    cadrages: { "pleine-page": "ilustración a página completa, en vertical", "3:2": "ilustración horizontal, formato 3:2", "16:9": "banda horizontal, formato 16:9", carre: "ilustración cuadrada" },
    retenu: (nom, fiche, r) => `- ${nom}${fiche ? `: ${fiche}` : ""}${r !== null ? ` (imagen de referencia ${r})` : ""}`,
    retenus: "Personajes y objetos, que se dibujan tal como se describen:",
    references: "Las imágenes de referencia adjuntas dan el aspecto de estos personajes y objetos: conservar su aspecto, no su postura ni su fondo.",
    herosAbsent: "El héroe, que encarna el lector, no aparece: ni su cara ni su cuerpo. Como mucho sus manos, neutras, y solo si la escena muestra su gesto: sin joyas, sin manga distintiva, sin color de piel marcado.",
    scene: { tete: (c) => `Ilustración de una escena de un libro infantil, ${c}.`, montre: (d) => `Lo que muestra la imagen: ${d}` },
    detouree: {
      tete: "Ilustración recortada para un libro infantil: un solo motivo aislado, entero y centrado, sobre un fondo totalmente transparente.",
      sujet: (d) => `Motivo, sacado de esta idea: ${d} Si la idea describe un lugar o una escena, conservar un solo elemento, el más expresivo (un personaje, un animal o un objeto), sin el lugar alrededor.`,
      heros: "El héroe nunca aparece, ni sus manos.", autour: "Sin mano ni personaje alrededor, salvo que el motivo sea un personaje.",
      rappel: "Recordatorio: fondo totalmente transparente; sin decorado, sin suelo, sin cielo, sin sombra proyectada.",
    },
    reperage: {
      tete: {
        projet: "Imagen de referencia de una historia infantil, ilustración horizontal: un lugar y su ambiente, vistos desde bastante lejos, sin personaje en primer plano.",
        partie: "Imagen de referencia de una parte de un libro infantil, ilustración horizontal: un lugar y su ambiente, vistos desde bastante lejos, sin personaje en primer plano.",
        chapitre: "Imagen de referencia de un capítulo de un libro infantil, ilustración horizontal: un lugar y su ambiente, vistos desde bastante lejos, sin personaje en primer plano.",
      },
      sujet: {
        projet: (t, r) => `Historia «${t}»${r ? `: ${r}` : "."}`, partie: (t, r) => `Parte «${t}»${r ? `: ${r}` : "."}`, chapitre: (t, r) => `Capítulo «${t}»${r ? `: ${r}` : "."}`,
      },
      univers: (u) => `Mundo de la historia: ${u}`,
    },
    couverture: {
      tete: (f) => `Ilustración de portada de un libro infantil: cara delantera en vertical, ${f}.`,
      teteTitree: (t, f) => `Ilustración de portada de un libro infantil, «${t}»: cara delantera en vertical, ${f}.`,
      montre: (d) => `Lo que muestra la portada: ${d}`,
      format: (p, fonds, face) => `A5 (${p} mm), con ${fonds} mm de sangrado: ${face} mm`,
      ecrire: "Escribir en la portada, con letras grandes y bien legibles, exactamente estos textos, sin cambiar nada en su ortografía, sus tildes ni su puntuación:",
      texte: (t) => `- «${t}»`,
      rien: "No escribir ningún otro texto: ni letras, ni números, ni firma aparte de estos. El título domina; los demás textos son más pequeños. Dejar un margen de 1 cm alrededor de los textos, que la imprenta puede recortar. Imagen para un libro infantil.",
      place: "Dejar sitio arriba para el título, que añadirá la imprenta.",
    },
  },
  it: {
    styles: {
      lumineuse: "illustrazione digitale per libri per ragazzi, nitida e liscia, come un cartone animato moderno: forme semplici e arrotondate, contorni netti, grandi campiture di colori vivaci con sfumature morbide, pochi dettagli, nessuna trama fine, fogliame ed erba semplificati in grandi masse, nuvole semplificate in forme soffici; di giorno come di notte, nella nebbia o al crepuscolo, i colori restano vivaci e leggibili, mai neri impastati; senza effetto invecchiato, senza trama di stampa, senza resa pittorica dettagliata",
      aquarelle: "acquerello delicato, colori trasparenti e leggeri, bordi che si fondono, grana della carta visibile",
      crayons: "disegno a matite colorate, tratti visibili e tratteggio leggero, colori vivaci ma morbidi, su carta bianca",
      photo: "immagine fotorealistica, come una fotografia scattata sul posto, luce naturale, colori fedeli, materiali e dettagli nitidi, leggera profondità di campo",
      volume: "resa in volume da film d'animazione, forme tonde e morbide, personaggi con grandi occhi espressivi, materiali lisci e leggermente lucidi, colori vivaci, illuminazione da cinema con ombre morbide",
      bd: "fumetto in linea chiara, contorni neri netti e regolari, campiture di colori vivaci senza sfumature, ambienti precisi e leggibili",
      pixel: "pixel art, piccoli pixel quadrati ben visibili, tavolozza limitata e vivace, contorni netti, come un videogioco rétro",
      encre: "disegno a inchiostro nero su carta bianca, tratteggio e segno precisi, senza alcun colore né grigi acquerellati, per un libro stampato in nero",
    },
    regles: "Nessun testo, nessuna lettera, nessun numero, nessuna firma nell'immagine. Immagine per un libro per bambini.",
    apparence: (t) => `Aspetto: ${t}`,
    style: (t) => `Stile: ${t}.`,
    portrait: { tete: (n) => `Ritratto di riferimento di un personaggio di un libro illustrato: ${n}.`, cadre: "Solo il personaggio, a figura intera, in piedi, di fronte o di tre quarti, lo sguardo verso il lettore, su uno sfondo unito molto chiaro, senza ambiente né altri personaggi." },
    objet: { tete: (n) => `Immagine di riferimento di un oggetto di un libro illustrato: ${n}.`, cadre: "Solo l'oggetto, intero, al centro, visto di tre quarti, su uno sfondo unito molto chiaro, senza ambiente né mani né personaggi." },
    cadrages: { "pleine-page": "illustrazione a tutta pagina, in verticale", "3:2": "illustrazione orizzontale, formato 3:2", "16:9": "striscia orizzontale, formato 16:9", carre: "illustrazione quadrata" },
    retenu: (nom, fiche, r) => `- ${nom}${fiche ? `: ${fiche}` : ""}${r !== null ? ` (immagine di riferimento ${r})` : ""}`,
    retenus: "Personaggi e oggetti, da disegnare come sono descritti:",
    references: "Le immagini di riferimento allegate danno l'aspetto di questi personaggi e oggetti: mantenere il loro aspetto, non la posa né lo sfondo.",
    herosAbsent: "L'eroe, impersonato dal lettore, non è rappresentato: né il viso né il corpo. Al massimo le sue mani, neutre, e solo se la scena mostra il suo gesto: senza gioielli, senza maniche particolari, senza un colore di pelle marcato.",
    scene: { tete: (c) => `Illustrazione di una scena di un libro per bambini, ${c}.`, montre: (d) => `Che cosa mostra l'immagine: ${d}` },
    detouree: {
      tete: "Illustrazione scontornata per un libro per bambini: un solo soggetto isolato, intero e al centro, su uno sfondo completamente trasparente.",
      sujet: (d) => `Soggetto, tratto da questa idea: ${d} Se l'idea descrive un luogo o una scena, tenerne un solo elemento, il più significativo (un personaggio, un animale o un oggetto), senza il luogo intorno.`,
      heros: "L'eroe non è mai rappresentato, nemmeno le sue mani.", autour: "Senza mani né personaggi intorno, a meno che il soggetto sia esso stesso un personaggio.",
      rappel: "Promemoria: sfondo completamente trasparente; nessun ambiente, nessun terreno, nessun cielo, nessuna ombra portata.",
    },
    reperage: {
      tete: {
        projet: "Immagine guida di una storia per bambini, illustrazione orizzontale: un luogo e la sua atmosfera, visti da abbastanza lontano, senza personaggi in primo piano.",
        partie: "Immagine guida di una parte di un libro per bambini, illustrazione orizzontale: un luogo e la sua atmosfera, visti da abbastanza lontano, senza personaggi in primo piano.",
        chapitre: "Immagine guida di un capitolo di un libro per bambini, illustrazione orizzontale: un luogo e la sua atmosfera, visti da abbastanza lontano, senza personaggi in primo piano.",
      },
      sujet: {
        projet: (t, r) => `Storia «${t}»${r ? `: ${r}` : "."}`, partie: (t, r) => `Parte «${t}»${r ? `: ${r}` : "."}`, chapitre: (t, r) => `Capitolo «${t}»${r ? `: ${r}` : "."}`,
      },
      univers: (u) => `Mondo della storia: ${u}`,
    },
    couverture: {
      tete: (f) => `Illustrazione di copertina di un libro per bambini: fronte in verticale, ${f}.`,
      teteTitree: (t, f) => `Illustrazione di copertina di un libro per bambini, «${t}»: fronte in verticale, ${f}.`,
      montre: (d) => `Che cosa mostra la copertina: ${d}`,
      format: (p, fonds, face) => `A5 (${p} mm), con ${fonds} mm di abbondanza: ${face} mm`,
      ecrire: "Scrivere sulla copertina, in lettere grandi e ben leggibili, esattamente questi testi, senza cambiare nulla nell'ortografia, negli accenti e nella punteggiatura:",
      texte: (t) => `- «${t}»`,
      rien: "Non scrivere nessun altro testo: né lettere, né numeri, né firma oltre a questi. Il titolo domina; gli altri testi sono più piccoli. Lasciare un margine di 1 cm attorno ai testi, che la tipografia può rifilare. Immagine per un libro per bambini.",
      place: "Lasciare spazio in alto per il titolo, che la tipografia aggiungerà.",
    },
  },
};

// ——— Les mêmes assemblages qu'en français (`domaine/illustration.ts`), dans la langue de l'adulte ———

export type LangueDesPrompts = Exclude<Langue, "fr">;
type Dessin = { style: Style; autre: string };
type Retenu = { nom: string; fiche: string; reference: boolean };
type Reference = { nom: string; description: string; fiche: string };

const lignes = (...l: (string | false | null | undefined)[]): string => l.filter(Boolean).join("\n");
const ligne = (t: string): string => t.replace(/\s+/g, " ").trim();
const coupe = (t: string, max: number): string => {
  const propre = ligne(t);
  if (propre.length <= max) return propre;
  const fin = propre.slice(0, max).lastIndexOf(" ");
  return `${propre.slice(0, fin > max * 0.6 ? fin : max)}…`;
};
const styleEn = (l: LangueDesPrompts, s: Dessin): string => {
  const t = TEXTES_DES_PROMPTS[l];
  return t.style(s.style === "autre" ? ligne(s.autre) || t.styles.lumineuse : t.styles[s.style]);
};
const retenusEn = (l: LangueDesPrompts, retenus: readonly Retenu[]): string[] => {
  const t = TEXTES_DES_PROMPTS[l];
  let n = 0;
  const noms = retenus.map((r) => t.retenu(r.nom.trim(), r.fiche.trim(), r.reference ? ++n : null));
  return [noms.length ? `${t.retenus}\n${noms.join("\n")}` : "", n ? t.references : ""];
};

export function referenceEn(l: LangueDesPrompts, sorte: "portrait" | "objet", p: Reference, s: Dessin): string {
  const t = TEXTES_DES_PROMPTS[l];
  const apparence = p.fiche.trim() || p.description.trim();
  return lignes(t[sorte].tete(p.nom.trim()), apparence && t.apparence(apparence), t[sorte].cadre, styleEn(l, s), t.regles);
}

export function sceneEn(
  l: LangueDesPrompts,
  d: { description: string; cadrage: Cadrage; retenus: readonly Retenu[]; herosAbsent: boolean; detouree?: boolean },
  s: Dessin,
): string {
  const t = TEXTES_DES_PROMPTS[l];
  const description = ligne(d.description);
  if (d.detouree) {
    return lignes(
      t.detouree.tete, description && t.detouree.sujet(description), ...retenusEn(l, d.retenus), d.herosAbsent && t.detouree.heros,
      t.detouree.autour, styleEn(l, s), t.regles, t.detouree.rappel,
    );
  }
  return lignes(
    t.scene.tete(t.cadrages[d.cadrage]), description && t.scene.montre(description), ...retenusEn(l, d.retenus), d.herosAbsent && t.herosAbsent, styleEn(l, s), t.regles,
  );
}

export function reperageEn(l: LangueDesPrompts, r: { sorte: "projet" | "partie" | "chapitre"; titre: string; resume: string; univers?: string }, s: Dessin): string {
  const t = TEXTES_DES_PROMPTS[l];
  return lignes(
    t.reperage.tete[r.sorte], t.reperage.sujet[r.sorte](r.titre.trim(), r.resume.trim() && coupe(r.resume, 900)),
    r.univers?.trim() && t.reperage.univers(coupe(r.univers, 600)), styleEn(l, s), t.regles,
  );
}

export function couvertureEn(
  l: LangueDesPrompts,
  c: { titre: string; description: string; textes: readonly string[]; retenus?: readonly Retenu[]; herosAbsent: boolean; format: string },
  s: Dessin,
): string {
  const t = TEXTES_DES_PROMPTS[l];
  const textes = c.textes.map(ligne).filter(Boolean);
  return lignes(
    textes.length ? t.couverture.tete(c.format) : t.couverture.teteTitree(c.titre.trim(), c.format),
    c.description.trim() && t.couverture.montre(ligne(c.description)),
    ...retenusEn(l, c.retenus ?? []), c.herosAbsent && t.herosAbsent, styleEn(l, s),
    textes.length ? `${t.couverture.ecrire}\n${textes.map((x) => t.couverture.texte(x)).join("\n")}\n${t.couverture.rien}` : `${t.couverture.place} ${t.regles}`,
  );
}
