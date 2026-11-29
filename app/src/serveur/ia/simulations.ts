import { langueDeLOutil, type LangueDuLivre } from "@/langues/livre/langues";
import type { Langue } from "@/langues/langues";
import type { Ensemble, ChapitrePropose } from "./aides/plan";

/**
 * Les réponses simulées des aides (IA_SIMULEE), dans chaque langue de l'outil (F16.5) : plausibles,
 * toujours les mêmes, pour les essais automatiques, qui n'appellent jamais un fournisseur. Le
 * français est celui d'avant les langues ; un livre du second rang reçoit l'anglais.
 */
export type Simulation = {
  fautes: Record<string, string>;
  phrase: string;
  recit: { heros: string; suite: string; vent: string };
  consigne: { scene: string; raconte: string; liste: [string, string]; note: string };
  idee: string;
  intention: string;
  nouvelleScene: string;
  titres: [string, string, string];
  pistes: [string, string];
  questions: string[];
  idees: string[];
  rienRetenu: string;
  ensembles: Ensemble[];
  chapitres: ChapitrePropose[];
  resume: { lieu: string; suite: string };
  personnages: { nom: string; autres_noms: string[]; description: string; heros: boolean }[];
  fiche: { personnage: string; objet: string };
  description: { lumiere: string; couverture: string; scene: string };
  presentation: string;
  bloc: { raconte: string; debut: string; chemin: string; prendre: string; aller: string; rejoindre: string; imagine: string; imaginePrendre: string; question: string; reponses: [string, string]; suite: string; reste: (fait: string, reste: string) => string };
};

const ENSEMBLES = (lignes: [string, string, string][]): Ensemble[] => lignes.map(([partie, chapitre, resume]) => ({ partie, chapitre, resume }));
const CHAPITRES = (lignes: [string, string][]): ChapitrePropose[] => lignes.map(([titre, resume]) => ({ titre, resume }));

/** Douze ensembles et sept chapitres, comme en français : une seconde demande rend ceux qu'elle n'a pas vus. */
export const SIMULATIONS: Record<Exclude<Langue, "fr">, Simulation> = {
  en: {
    fautes: { becuase: "because", runned: "ran", lanturn: "lantern", dont: "don't" },
    phrase: "The mist slid softly over the water.",
    recit: { heros: "Lou walked on.", suite: "The mist slid softly over the water. Lou held his breath.", vent: "The wind made the reeds shiver." },
    consigne: { scene: "the scene", raconte: "Tell what happens.", liste: ["Describe the place.", "Show how your hero feels."], note: "what to bring out: the place, the emotion." },
    idee: "Idea", intention: "The reader discovers a new place.", nouvelleScene: "New scene",
    titres: ["The Misty Bridge", "The Trembling Lantern", "Meeting on the Bridge"],
    pistes: ["Say what you see when you arrive.", "Show how your hero feels."],
    questions: ["What makes him different from the others?", "What does he do when he is very scared?", "Who matters most to him?", "What object does he always carry?", "What can't he do yet?", "What if his best friend were hiding a secret?"],
    idees: ["He talks to owls", "A star-shaped scar on his hand", "His sister follows him in secret", "He keeps his grandfather's lantern", "He is afraid of the dark but tells no one", "A fox has been with him since the harbour"],
    rienRetenu: "Nothing has been kept yet.",
    ensembles: ENSEMBLES([
      ["The Firefly Marsh", "The Boat without Oars", "A marsh of black water under the mist, where fireflies float between the reeds."],
      ["The Watchman's Tower", "The Creaking Stairs", "A ruined stone tower on a bare hill, its twisted wooden stairs climbing to the grey sky."],
      ["The Drowned Village", "The Bells under the Water", "A half-drowned village in a calm bay; only roofs and a silent belfry rise from the green water."],
      ["The Whispering Forest", "The Messenger Trees", "A forest of tall beeches with silver leaves, where the wind sounds like voices."],
      ["The Vine Bridge", "The Crossing", "A bridge of vines over a deep ravine, in golden late afternoon light."],
      ["The Cave of Echoes", "Voices from Long Ago", "A great cave with damp walls, lit by blue crystals shining in the dark."],
      ["The Floating Market", "The Map Seller", "Colourful rafts tied with ropes on a lake, covered with stalls, baskets and lanterns."],
      ["The Windy Hills", "The Lost Kite", "Hills of tall grass swept by the wind, under an immense sky of fast clouds."],
      ["The Dark Lighthouse", "The Lamp to Light", "A red and white lighthouse, dark, at the end of a rocky pier beaten by waves."],
      ["Back to the Harbour", "Those Who Wait", "The small village harbour at dusk, its wooden quays, moored boats and lit lanterns."],
      ["The Island of Birds", "The Giant Nest", "A rocky island covered with sea birds, with a huge nest of branches at its top."],
      ["The Valley of Clocks", "Time Stands Still", "A peaceful valley dotted with clocks of all sizes, in the grass and on the roofs."],
    ]),
    chapitres: CHAPITRES([
      ["The Willow Ford", "A shallow ford on a clear river, lined with willows whose branches touch the water."],
      ["The Fisherman's Hut", "A hut of grey planks by the water, surrounded by drying nets."],
      ["The Lantern Path", "A forest path lined with paper lanterns hanging from the branches at nightfall."],
      ["The Round Clearing", "A perfectly round clearing in the forest, its mossy ground bathed in light."],
      ["The Talking Stream", "A stream winding between mossy stones, under a cover of ferns."],
      ["The Door in the Hill", "A green hill with a small round wooden door, half hidden by the grass."],
      ["The Night Camp", "A camp under the stars, a fire crackling at the foot of great pines."],
    ]),
    resume: { lieu: "A damp undergrowth where the mist softens every colour.", suite: "The mist softens every colour there." },
    personnages: [
      { nom: "Lou", autres_noms: ["the boy"], description: "The ferryman's son, ten years old, afraid of water.", heros: true },
      { nom: "Maël", autres_noms: ["the ferryman", "old Maël"], description: "Lou's father, lost in the mist.", heros: false },
      { nom: "Twig", autres_noms: ["the owl"], description: "An owl that guides Lou at night.", heros: false },
    ],
    fiche: { personnage: "About ten years old, small and quick. Round face, rosy cheeks, hazel eyes. Tousled brown hair. Mustard yellow raincoat over a navy jumper, green boots. Carries a small copper lantern.", objet: "object of tarnished copper, as big as a hand, rounded handle, slightly blue glass." },
    description: { lumiere: "in the light of the end of the day.", couverture: "A lake drowned in mist at sunrise, an empty boat moored to a jetty, a lit lantern at its bow.", scene: "A quay in the mist, in the evening, lit by a lantern." },
    presentation: "By the river, the mist no longer lifts. You follow the old ferryman and his lantern to the other bank, where no one dares to go.",
    bloc: { raconte: "Tell about", debut: "The Beginning", chemin: "Path", prendre: "Take path", aller: "Go to", rejoindre: "Join", imagine: "The Bramble Path", imaginePrendre: "Take the bramble path", question: "Where does path {n} lead, and what happens there?", reponses: ["A woodcutter's hut", "A ravine"], suite: "What Comes Next", reste: (f, r) => `I built ${f}. Left: ${r}.` },
  },
  de: {
    fautes: { fligen: "fliegen", gehte: "ging", Laterme: "Laterne", "der hund": "der Hund" },
    phrase: "Der Nebel glitt leise über das Wasser.",
    recit: { heros: "Lou ging weiter.", suite: "Der Nebel glitt leise über das Wasser. Lou hielt den Atem an.", vent: "Der Wind ließ das Schilf zittern." },
    consigne: { scene: "die Szene", raconte: "Erzähle, was geschieht.", liste: ["Den Ort beschreiben.", "Zeigen, was dein Held fühlt."], note: "spürbar machen: den Ort, das Gefühl." },
    idee: "Idee", intention: "Der Leser entdeckt einen neuen Ort.", nouvelleScene: "Neue Szene",
    titres: ["Die Nebelbrücke", "Die zitternde Laterne", "Begegnung auf der Brücke"],
    pistes: ["Schreib, was du bei der Ankunft siehst.", "Zeig, was dein Held fühlt."],
    questions: ["Was macht ihn anders als die anderen?", "Was tut er, wenn er große Angst hat?", "Wer ist ihm am wichtigsten?", "Welchen Gegenstand trägt er immer bei sich?", "Was kann er noch nicht?", "Und wenn sein bester Freund ein Geheimnis hätte?"],
    idees: ["Er spricht mit den Eulen", "Eine sternförmige Narbe auf der Hand", "Seine Schwester folgt ihm heimlich", "Er bewahrt die Laterne seines Großvaters auf", "Er fürchtet sich im Dunkeln, sagt es aber niemandem", "Ein Fuchs begleitet ihn seit dem Hafen"],
    rienRetenu: "Noch ist nichts festgehalten.",
    ensembles: ENSEMBLES([
      ["Das Moor der Glühwürmchen", "Das Boot ohne Ruder", "Ein Moor mit schwarzem Wasser unter dem Nebel, wo Glühwürmchen zwischen dem Schilf schweben."],
      ["Der Turm des Wächters", "Die knarrende Treppe", "Ein verfallener Steinturm auf einem kahlen Hügel, dessen krumme Holztreppe in den grauen Himmel steigt."],
      ["Das versunkene Dorf", "Die Glocken unter Wasser", "Ein halb versunkenes Dorf in einer stillen Bucht; nur Dächer und ein stummer Kirchturm ragen aus dem grünen Wasser."],
      ["Der flüsternde Wald", "Die Botenbäume", "Ein Wald aus hohen Buchen mit silbernen Blättern, in dem der Wind wie Stimmen klingt."],
      ["Die Lianenbrücke", "Die Überquerung", "Eine Brücke aus Lianen über einer tiefen Schlucht, im goldenen Licht des späten Nachmittags."],
      ["Die Höhle der Echos", "Die Stimmen von einst", "Eine große Höhle mit feuchten Wänden, erhellt von blauen Kristallen, die im Dunkeln leuchten."],
      ["Der schwimmende Markt", "Der Kartenhändler", "Bunte Flöße, mit Seilen verbunden, auf einem See, voller Stände, Körbe und Laternen."],
      ["Die Hügel des Windes", "Der verlorene Drachen", "Hügel mit hohem Gras, vom Wind gefegt, unter einem weiten Himmel mit schnellen Wolken."],
      ["Der erloschene Leuchtturm", "Die Lampe anzünden", "Ein rot-weißer Leuchtturm, erloschen, am Ende einer Felsenmole, an die die Wellen schlagen."],
      ["Die Rückkehr in den Hafen", "Die Wartenden", "Der kleine Dorfhafen am Abend mit seinen Holzstegen, Booten und leuchtenden Laternen."],
      ["Die Insel der Vögel", "Das Riesennest", "Eine felsige Insel voller Seevögel, auf deren Gipfel ein riesiges Nest aus Ästen liegt."],
      ["Das Tal der Uhren", "Die stehende Zeit", "Ein friedliches Tal mit Uhren jeder Größe, im Gras und auf den Dächern."],
    ]),
    chapitres: CHAPITRES([
      ["Die Weidenfurt", "Eine flache Furt in einem klaren Fluss, gesäumt von Weiden, deren Zweige das Wasser berühren."],
      ["Die Fischerhütte", "Eine Hütte aus grauen Brettern am Wasser, umgeben von trocknenden Netzen."],
      ["Der Laternenweg", "Ein Waldpfad mit Papierlaternen an den Zweigen, bei einbrechender Nacht."],
      ["Die runde Lichtung", "Eine kreisrunde Lichtung mitten im Wald, ihr Moosboden in Licht getaucht."],
      ["Der sprechende Bach", "Ein Bach, der sich unter Farnen zwischen moosigen Steinen windet."],
      ["Die Tür im Hügel", "Ein grüner Hügel mit einer kleinen runden Holztür, halb im Gras versteckt."],
      ["Das Nachtlager", "Ein Lager unter den Sternen, ein knisterndes Feuer am Fuß großer Kiefern."],
    ]),
    resume: { lieu: "Ein feuchtes Unterholz, in dem der Nebel alle Farben mildert.", suite: "Der Nebel mildert dort alle Farben." },
    personnages: [
      { nom: "Lou", autres_noms: ["der Junge"], description: "Sohn des Fährmanns, zehn Jahre alt, hat Angst vor Wasser.", heros: true },
      { nom: "Maël", autres_noms: ["der Fährmann", "der alte Maël"], description: "Lous Vater, im Nebel verschwunden.", heros: false },
      { nom: "Zweiglein", autres_noms: ["die Eule"], description: "Eine Eule, die Lou nachts führt.", heros: false },
    ],
    fiche: { personnage: "Etwa zehn Jahre alt, klein und flink. Rundes Gesicht, rosige Wangen, haselnussbraune Augen. Zerzauste braune Haare. Senfgelbe Regenjacke über einem dunkelblauen Pullover, grüne Stiefel. Trägt eine kleine Kupferlaterne.", objet: "Gegenstand aus angelaufenem Kupfer, handgroß, mit rundem Griff und leicht bläulichem Glas." },
    description: { lumiere: "im Licht des späten Tages.", couverture: "Ein See im Nebel bei Sonnenaufgang, ein leeres Boot an einem Steg, eine brennende Laterne am Bug.", scene: "Ein Kai im Nebel am Abend, von einer Laterne beleuchtet." },
    presentation: "Am Fluss lichtet sich der Nebel nicht mehr. Du folgst dem alten Fährmann und seiner Laterne ans andere Ufer, wohin sich niemand wagt.",
    bloc: { raconte: "Erzähle von", debut: "Der Anfang", chemin: "Weg", prendre: "Den Weg nehmen:", aller: "Gehen zu", rejoindre: "Gehen zu", imagine: "Der Dornenweg", imaginePrendre: "Den Dornenweg nehmen", question: "Wohin führt der Weg {n}, und was geschieht dort?", reponses: ["Eine Holzfällerhütte", "Eine Schlucht"], suite: "Wie es weitergeht", reste: (f, r) => `Ich habe gebaut: ${f}. Es bleibt: ${r}.` },
  },
  es: {
    fautes: { aser: "hacer", arbol: "árbol", salio: "salió", "los ojos negro": "los ojos negros" },
    phrase: "La niebla se deslizaba suavemente sobre el agua.",
    recit: { heros: "Lou avanzaba.", suite: "La niebla se deslizaba suavemente sobre el agua. Lou contenía la respiración.", vent: "El viento hacía temblar los juncos." },
    consigne: { scene: "la escena", raconte: "Cuenta lo que pasa.", liste: ["Describir el lugar.", "Mostrar lo que siente tu héroe."], note: "que se note: el lugar, la emoción." },
    idee: "Idea", intention: "El lector descubre un lugar nuevo.", nouvelleScene: "Escena nueva",
    titres: ["El puente de niebla", "El farol que tiembla", "Encuentro en el puente"],
    pistes: ["Di lo que ves al llegar.", "Muestra lo que siente tu héroe."],
    questions: ["¿Qué lo hace diferente de los demás?", "¿Qué hace cuando tiene mucho miedo?", "¿Quién es más importante para él?", "¿Qué objeto lleva siempre consigo?", "¿Qué no sabe hacer todavía?", "¿Y si su mejor amigo escondiera un secreto?"],
    idees: ["Habla con las lechuzas", "Una cicatriz en forma de estrella en la mano", "Su hermana lo sigue a escondidas", "Guarda el farol de su abuelo", "Le da miedo la oscuridad, pero no se lo dice a nadie", "Un zorro lo acompaña desde el puerto"],
    rienRetenu: "Todavía no se ha guardado nada.",
    ensembles: ENSEMBLES([
      ["El pantano de las luciérnagas", "La barca sin remos", "Un pantano de agua negra bajo la niebla, donde flotan luciérnagas entre los juncos."],
      ["La torre del vigía", "La escalera que cruje", "Una torre de piedra en ruinas sobre una colina desnuda, con una escalera torcida que sube al cielo gris."],
      ["El pueblo hundido", "Las campanas bajo el agua", "Un pueblo medio hundido en una bahía tranquila; solo asoman tejados y un campanario mudo."],
      ["El bosque que susurra", "Los árboles mensajeros", "Un bosque de hayas altas de hojas plateadas, donde el viento suena como voces."],
      ["El puente de lianas", "La travesía", "Un puente de lianas sobre un barranco profundo, con la luz dorada de la tarde."],
      ["La cueva de los ecos", "Las voces de antes", "Una gran cueva de paredes húmedas, iluminada por cristales azules."],
      ["El mercado flotante", "El vendedor de mapas", "Balsas de colores unidas con cuerdas en un lago, llenas de puestos, cestas y faroles."],
      ["Las colinas del viento", "La cometa perdida", "Colinas de hierba alta barridas por el viento, bajo un cielo inmenso de nubes rápidas."],
      ["El faro apagado", "La lámpara por encender", "Un faro rojo y blanco, apagado, al final de un muelle de rocas."],
      ["La vuelta al puerto", "Los que esperan", "El pequeño puerto al anochecer, con sus muelles de madera y sus faroles encendidos."],
      ["La isla de los pájaros", "El nido gigante", "Una isla rocosa cubierta de aves marinas, con un nido inmenso en la cima."],
      ["El valle de los relojes", "El tiempo detenido", "Un valle tranquilo sembrado de relojes de todos los tamaños."],
    ]),
    chapitres: CHAPITRES([
      ["El vado de los sauces", "Un vado poco profundo en un río claro, entre sauces que rozan el agua."],
      ["La cabaña del pescador", "Una cabaña de tablas grises junto al agua, rodeada de redes que se secan."],
      ["El camino de los faroles", "Un sendero del bosque con faroles de papel colgados de las ramas, al caer la noche."],
      ["El claro redondo", "Un claro redondo en medio del bosque, con suelo de musgo bañado de luz."],
      ["El arroyo que habla", "Un arroyo que serpentea entre piedras con musgo, bajo los helechos."],
      ["La puerta en la colina", "Una colina verde con una puertecita redonda de madera, medio escondida por la hierba."],
      ["El campamento de noche", "Un campamento bajo las estrellas, con un fuego al pie de grandes pinos."],
    ]),
    resume: { lieu: "Un sotobosque húmedo donde la niebla suaviza todos los colores.", suite: "Allí la niebla suaviza todos los colores." },
    personnages: [
      { nom: "Lou", autres_noms: ["el niño"], description: "Hijo del barquero, diez años, le da miedo el agua.", heros: true },
      { nom: "Maël", autres_noms: ["el barquero", "el viejo Maël"], description: "El padre de Lou, perdido en la niebla.", heros: false },
      { nom: "Ramita", autres_noms: ["la lechuza"], description: "Una lechuza que guía a Lou de noche.", heros: false },
    ],
    fiche: { personnage: "Unos diez años, pequeño y ágil. Cara redonda, mejillas sonrosadas, ojos color avellana. Pelo castaño alborotado. Impermeable amarillo mostaza sobre un jersey azul marino, botas verdes. Lleva un farolito de cobre.", objet: "objeto de cobre envejecido, del tamaño de una mano, asa redondeada, cristal algo azulado." },
    description: { lumiere: "con la luz del final del día.", couverture: "Un lago cubierto de niebla al amanecer, una barca vacía amarrada a un muelle, un farol encendido en la proa.", scene: "Un muelle en la niebla, al anochecer, iluminado por un farol." },
    presentation: "A orillas del río, la niebla ya no se levanta. Sigues al viejo barquero y su farol hasta la otra orilla, adonde nadie se atreve a ir.",
    bloc: { raconte: "Cuenta", debut: "El comienzo", chemin: "Camino", prendre: "Tomar el camino", aller: "Ir hacia", rejoindre: "Llegar a", imagine: "El camino de las zarzas", imaginePrendre: "Tomar el camino de las zarzas", question: "¿Adónde lleva el camino {n} y qué pasa allí?", reponses: ["Una cabaña de leñador", "Un barranco"], suite: "La continuación", reste: (f, r) => `He construido ${f}. Queda: ${r}.` },
  },
  it: {
    fautes: { aqua: "acqua", perche: "perché", piu: "più", "un amica": "un'amica" },
    phrase: "La nebbia scivolava piano sull'acqua.",
    recit: { heros: "Lou andava avanti.", suite: "La nebbia scivolava piano sull'acqua. Lou tratteneva il respiro.", vent: "Il vento faceva tremare le canne." },
    consigne: { scene: "la scena", raconte: "Racconta che cosa succede.", liste: ["Descrivere il luogo.", "Mostrare che cosa prova il tuo eroe."], note: "da far sentire: il luogo, l'emozione." },
    idee: "Idea", intention: "Il lettore scopre un luogo nuovo.", nouvelleScene: "Nuova scena",
    titres: ["Il ponte di nebbia", "La lanterna che trema", "Incontro sul ponte"],
    pistes: ["Scrivi che cosa vedi quando arrivi.", "Mostra che cosa prova il tuo eroe."],
    questions: ["Che cosa lo rende diverso dagli altri?", "Che cosa fa quando ha molta paura?", "Chi conta di più per lui?", "Quale oggetto porta sempre con sé?", "Che cosa non sa ancora fare?", "E se il suo migliore amico nascondesse un segreto?"],
    idees: ["Parla con le civette", "Una cicatrice a forma di stella sulla mano", "Sua sorella lo segue di nascosto", "Conserva la lanterna di suo nonno", "Ha paura del buio ma non lo dice a nessuno", "Una volpe lo accompagna fin dal porto"],
    rienRetenu: "Non è ancora stato scelto nulla.",
    ensembles: ENSEMBLES([
      ["La palude delle lucciole", "La barca senza remi", "Una palude di acqua nera sotto la nebbia, dove le lucciole volano tra le canne."],
      ["La torre della vedetta", "La scala che scricchiola", "Una torre di pietra in rovina su una collina spoglia, con una scala storta che sale verso il cielo grigio."],
      ["Il villaggio sommerso", "Le campane sott'acqua", "Un villaggio mezzo sommerso in una baia calma; spuntano solo i tetti e un campanile muto."],
      ["La foresta che sussurra", "Gli alberi messaggeri", "Una foresta di alti faggi dalle foglie d'argento, dove il vento sembra fatto di voci."],
      ["Il ponte di liane", "La traversata", "Un ponte di liane sopra un burrone profondo, nella luce dorata del tardo pomeriggio."],
      ["La grotta degli echi", "Le voci di un tempo", "Una grande grotta dalle pareti umide, illuminata da cristalli azzurri."],
      ["Il mercato galleggiante", "Il venditore di mappe", "Zattere colorate legate con le corde su un lago, piene di banchi, cesti e lanterne."],
      ["Le colline del vento", "L'aquilone perduto", "Colline di erba alta spazzate dal vento, sotto un cielo immenso di nuvole veloci."],
      ["Il faro spento", "La lampada da accendere", "Un faro bianco e rosso, spento, in fondo a un molo di scogli battuto dalle onde."],
      ["Il ritorno al porto", "Quelli che aspettano", "Il piccolo porto la sera, con i moli di legno, le barche e le lanterne accese."],
      ["L'isola degli uccelli", "Il nido gigante", "Un'isola rocciosa piena di uccelli marini, con un nido immenso in cima."],
      ["La valle degli orologi", "Il tempo fermo", "Una valle tranquilla piena di orologi di ogni misura, nell'erba e sui tetti."],
    ]),
    chapitres: CHAPITRES([
      ["Il guado dei salici", "Un guado basso su un fiume limpido, tra salici che sfiorano l'acqua."],
      ["La capanna del pescatore", "Una capanna di assi grigie vicino all'acqua, circondata da reti stese ad asciugare."],
      ["Il sentiero delle lanterne", "Un sentiero nel bosco con lanterne di carta appese ai rami, al calare della notte."],
      ["La radura rotonda", "Una radura rotonda in mezzo al bosco, con il suolo di muschio immerso nella luce."],
      ["Il ruscello che parla", "Un ruscello che serpeggia tra pietre coperte di muschio, sotto le felci."],
      ["La porta nella collina", "Una collina verde con una porticina rotonda di legno, mezza nascosta dall'erba."],
      ["L'accampamento di notte", "Un accampamento sotto le stelle, un fuoco ai piedi di grandi pini."],
    ]),
    resume: { lieu: "Un sottobosco umido dove la nebbia addolcisce tutti i colori.", suite: "Lì la nebbia addolcisce tutti i colori." },
    personnages: [
      { nom: "Lou", autres_noms: ["il ragazzo"], description: "Figlio del traghettatore, dieci anni, ha paura dell'acqua.", heros: true },
      { nom: "Maël", autres_noms: ["il traghettatore", "il vecchio Maël"], description: "Il padre di Lou, perso nella nebbia.", heros: false },
      { nom: "Rametto", autres_noms: ["la civetta"], description: "Una civetta che guida Lou di notte.", heros: false },
    ],
    fiche: { personnage: "Circa dieci anni, piccolo e svelto. Viso rotondo, guance rosse, occhi nocciola. Capelli castani arruffati. Impermeabile giallo senape su un maglione blu, stivali verdi. Porta una piccola lanterna di rame.", objet: "oggetto di rame ossidato, grande come una mano, manico arrotondato, vetro leggermente azzurro." },
    description: { lumiere: "nella luce di fine giornata.", couverture: "Un lago immerso nella nebbia all'alba, una barca vuota legata a un pontile, una lanterna accesa a prua.", scene: "Un molo nella nebbia, la sera, illuminato da una lanterna." },
    presentation: "Lungo il fiume la nebbia non si alza più. Segui il vecchio traghettatore e la sua lanterna verso l'altra riva, dove nessuno osa andare.",
    bloc: { raconte: "Racconta", debut: "L'inizio", chemin: "Sentiero", prendre: "Prendere il sentiero", aller: "Andare verso", rejoindre: "Raggiungere", imagine: "Il sentiero dei rovi", imaginePrendre: "Prendere il sentiero dei rovi", question: "Dove porta il sentiero {n} e che cosa succede lì?", reponses: ["Una capanna di boscaiolo", "Un burrone"], suite: "Il seguito", reste: (f, r) => `Ho costruito ${f}. Resta: ${r}.` },
  },
};

/** La simulation d'une langue : la sienne, ou l'anglais au second rang ; rien en français, que chaque aide garde. */
export const simulationEn = (l: LangueDuLivre): Simulation | null => {
  if (l === "fr") return null;
  const outil = langueDeLOutil(l);
  return SIMULATIONS[outil && outil !== "fr" ? outil : "en"];
};
