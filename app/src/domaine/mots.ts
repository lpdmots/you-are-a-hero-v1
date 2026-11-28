import type { Langue } from "@/langues/langues";

/**
 * Mots du mot de passe de classe (F06.4, F16.6) : simples, sans accent, sans cédille ni ß, et
 * sans mot qui se confonde avec un autre à l'oreille ou à l'écriture. Une liste par langue de classe,
 * écrite par Claude le 28 novembre 2026 : l'élève tape des mots de sa langue (F16-AC26).
 */
export const MOTS = [
  "tigre", "nuage", "lune", "soleil", "renard", "castor", "panda", "lapin", "mouton", "canard",
  "hibou", "poule", "cheval", "tortue", "dauphin", "baleine", "requin", "girafe", "souris", "pirate",
  "robot", "bateau", "avion", "train", "ballon", "tambour", "guitare", "piano", "livre", "cahier",
  "crayon", "stylo", "gomme", "table", "chaise", "lampe", "porte", "jardin", "arbre", "fleur",
  "feuille", "branche", "racine", "montagne", "colline", "plage", "sable", "vague", "volcan", "neige",
  "pluie", "orage", "brume", "lanterne", "bougie", "moulin", "phare", "cabane", "maison", "village",
  "chemin", "route", "pierre", "caillou", "carte", "boussole", "corde", "panier", "pomme", "poire",
  "cerise", "fraise", "citron", "banane", "orange", "tomate", "carotte", "salade", "fromage", "biscuit",
  "chocolat", "miel", "dragon", "licorne", "sorcier", "chevalier", "lutin", "clown", "cirque", "drapeau",
  "cloche", "violon", "trompette", "plume", "oiseau", "pigeon", "corbeau", "papillon", "abeille", "fourmi",
  "escargot", "grenouille", "poisson", "crabe", "pieuvre", "loup", "biche", "marmotte", "aigle", "faucon",
  "mouette", "pingouin", "koala", "singe", "lion", "chameau", "crocodile", "serpent", "blaireau", "taupe",
] as const;

/** Les mots de chaque langue de classe ; le français garde sa liste d'origine. */
export const MOTS_PAR_LANGUE: Record<Langue, readonly string[]> = {
  fr: MOTS,
  en: [
    "tiger", "cloud", "moon", "sun", "fox", "beaver", "panda", "rabbit", "sheep", "duck",
    "owl", "hen", "horse", "turtle", "dolphin", "whale", "shark", "giraffe", "mouse", "pirate",
    "robot", "boat", "plane", "train", "balloon", "drum", "guitar", "piano", "book", "pencil",
    "table", "chair", "lamp", "door", "garden", "tree", "flower", "leaf", "branch", "mountain",
    "hill", "beach", "sand", "wave", "volcano", "snow", "rain", "storm", "lantern", "candle",
    "mill", "lighthouse", "cabin", "house", "village", "road", "stone", "pebble", "map", "compass",
    "rope", "basket", "apple", "pear", "cherry", "lemon", "banana", "orange", "tomato", "carrot",
    "cheese", "biscuit", "honey", "dragon", "unicorn", "wizard", "knight", "elf", "clown", "circus",
    "flag", "bell", "violin", "trumpet", "feather", "bird", "pigeon", "crow", "butterfly", "bee",
    "ant", "snail", "frog", "fish", "crab", "octopus", "wolf", "deer", "eagle", "falcon",
    "seagull", "penguin", "koala", "monkey", "lion", "camel", "crocodile", "snake", "badger", "mole",
    "parrot", "zebra", "rocket", "castle", "island", "kite",
  ],
  de: [
    "tiger", "wolke", "mond", "sonne", "fuchs", "biber", "panda", "hase", "schaf", "ente",
    "eule", "huhn", "pferd", "delfin", "wal", "hai", "giraffe", "maus", "pirat", "roboter",
    "boot", "flugzeug", "zug", "ballon", "trommel", "gitarre", "klavier", "buch", "heft", "stift",
    "tisch", "stuhl", "lampe", "garten", "baum", "blume", "blatt", "ast", "berg", "strand",
    "sand", "welle", "vulkan", "schnee", "regen", "gewitter", "laterne", "kerze", "leuchtturm", "dorf",
    "weg", "stein", "karte", "kompass", "seil", "korb", "apfel", "birne", "kirsche", "zitrone",
    "banane", "tomate", "karotte", "salat", "keks", "honig", "drache", "einhorn", "zauberer", "ritter",
    "elfe", "clown", "zirkus", "fahne", "glocke", "geige", "trompete", "feder", "vogel", "taube",
    "rabe", "biene", "ameise", "schnecke", "frosch", "fisch", "krabbe", "krake", "hirsch", "adler",
    "falke", "pinguin", "koala", "affe", "kamel", "krokodil", "schlange", "dachs", "papagei", "zebra",
    "rakete", "burg", "insel", "pinsel", "kuchen", "wurm", "igel",
  ],
  es: [
    "tigre", "nube", "luna", "sol", "zorro", "castor", "panda", "conejo", "oveja", "pato",
    "gallina", "caballo", "tortuga", "ballena", "jirafa", "pirata", "robot", "barco", "tren", "globo",
    "tambor", "guitarra", "piano", "libro", "cuaderno", "mesa", "silla", "puerta", "flor", "hoja",
    "rama", "colina", "playa", "arena", "ola", "nieve", "lluvia", "tormenta", "linterna", "vela",
    "molino", "faro", "casa", "pueblo", "camino", "piedra", "mapa", "cuerda", "cesta", "manzana",
    "pera", "cereza", "naranja", "tomate", "zanahoria", "queso", "galleta", "miel", "unicornio", "mago",
    "caballero", "duende", "payaso", "circo", "bandera", "campana", "trompeta", "pluma", "paloma", "cuervo",
    "mariposa", "abeja", "hormiga", "caracol", "rana", "pez", "cangrejo", "pulpo", "lobo", "ciervo",
    "gaviota", "koala", "mono", "camello", "cocodrilo", "serpiente", "loro", "cebra", "cohete", "castillo",
    "isla", "gato", "perro", "oso", "fresa", "uva", "coco", "barca", "nave", "estrella",
    "bosque", "selva", "cometa",
  ],
  it: [
    "tigre", "nuvola", "luna", "sole", "volpe", "castoro", "panda", "coniglio", "pecora", "anatra",
    "gufo", "gallina", "cavallo", "tartaruga", "delfino", "balena", "squalo", "giraffa", "topo", "pirata",
    "robot", "barca", "aereo", "treno", "pallone", "tamburo", "chitarra", "piano", "libro", "quaderno",
    "matita", "tavolo", "sedia", "lampada", "porta", "giardino", "albero", "fiore", "foglia", "ramo",
    "montagna", "collina", "spiaggia", "sabbia", "onda", "vulcano", "neve", "pioggia", "tempesta", "lanterna",
    "candela", "mulino", "faro", "capanna", "casa", "villaggio", "strada", "pietra", "sasso", "mappa",
    "bussola", "corda", "cesto", "mela", "pera", "ciliegia", "limone", "banana", "arancia", "pomodoro",
    "carota", "formaggio", "biscotto", "miele", "drago", "unicorno", "mago", "cavaliere", "folletto", "pagliaccio",
    "circo", "bandiera", "campana", "violino", "tromba", "piuma", "uccello", "piccione", "corvo", "farfalla",
    "ape", "formica", "lumaca", "rana", "pesce", "granchio", "polpo", "lupo", "cervo", "aquila",
    "falco", "gabbiano", "pinguino", "koala", "scimmia", "leone", "cammello", "serpente", "pappagallo", "zebra",
    "razzo", "castello", "isola", "gatto", "cane", "orso", "fragola",
  ],
};
