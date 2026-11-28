import { souder } from "../souder";
import { nomApresLeMot } from "@/domaine/acces";
import { LANGUES_DU_LIVRE, langueDeLOutil, type LangueDuLivre } from "./langues";

/**
 * Les textes que l'application pose dans un livre, dans sa langue (F16.4, F16-AC14, AC15) : marque de fin, pages de
 * présentation, feuille d'aventure, noms de départ, et « Comment lire ce livre » du lecteur en ligne. L'adulte
 * modifie les siens comme avant. Écrits par Claude le 28 novembre 2026 ; le français est celui d'avant les langues,
 * au caractère près. Les mots du métier sont ceux du glossaire (« section », « Abschnitt », « sección »,
 * « paragrafo »…).
 */
export type TextesDuLivre = {
  /** La marque de fin d'un livre où l'adulte n'en a pas choisi */
  fin: string;
  /** La carte du héros qui n'a pas encore de nom */
  leHeros: string;
  commentLire: { titre: string; tu: string[]; /** Absent : la langue n'a qu'une forme */ vous?: string[]; enigmes: string; desTu: string; desVous?: string };
  regles: string;
  /** La feuille d'aventure imprimée : son titre, et la valeur de départ d'un compteur */
  feuille: { titre: string; depart: string };
  sections: { inventaire: string; compteurs: string; compteur: string; notes: string };
  auteurs: { introduction: string; avec: string };
  classe: string;
  chapitre: string;
  /** « Comment lire ce livre » à l'écran ; {parcours} et {maFeuille} : les boutons, tels que l'écran les nomme */
  lecteur: { traite: string; choisir: string; revenir: string; enigme: string; feuille: string; fins: string };
};

const TEXTES: Record<LangueDuLivre, TextesDuLivre> = {
  fr: {
    fin: "Fin",
    leHeros: "Le héros",
    commentLire: {
      titre: "Comment lire ce livre",
      tu: [
        "Ce livre ne se lit pas d’une page à l’autre. Chaque passage porte un numéro.",
        "À la fin d’un passage, tu choisis ce que fait le héros : le numéro indiqué te dit où continuer ta lecture. Si tu arrives à une fin, tu peux recommencer et essayer un autre chemin.",
      ],
      vous: [
        "Ce livre ne se lit pas d’une page à l’autre. Chaque passage porte un numéro.",
        "À la fin d’un passage, vous choisissez ce que fait le héros : le numéro indiqué vous dit où continuer votre lecture. Si vous arrivez à une fin, vous pouvez recommencer et essayer un autre chemin.",
      ],
      enigmes: "Parfois, aucun numéro n’est donné : il faut le trouver en résolvant une énigme.",
      desTu: "Pas de dé sous la main ? Ouvre le livre au hasard : la face imprimée en bas de la page de droite remplace le lancer.",
      desVous: "Pas de dé sous la main ? Ouvrez le livre au hasard : la face imprimée en bas de la page de droite remplace le lancer.",
    },
    regles: "Règles du jeu",
    feuille: { titre: "Feuille d’aventure", depart: "départ {n}" },
    sections: { inventaire: "Inventaire", compteurs: "Compteurs", compteur: "Volonté", notes: "Notes" },
    auteurs: { introduction: "Ce livre a été écrit par", avec: "avec {nom}" },
    classe: "La classe de {classe} de {adulte}",
    chapitre: "Chapitre {n}",
    lecteur: {
      traite: "Ce livre ne se lit pas d’une traite : c’est toi qui choisis le chemin du héros.",
      choisir: "À la fin de chaque passage, choisis ce que tu veux faire : touche ta phrase, et tu arrives au passage qui porte son numéro.",
      revenir: "Tu peux revenir en arrière quand tu veux : « {parcours} » garde la liste des passages que tu as lus.",
      enigme: "Parfois, un passage cache une énigme : trouve le bon numéro et écris-le dans la case pour continuer.",
      feuille: "Ta feuille d’aventure s’ouvre avec « {maFeuille} » : c’est toi qui la remplis, comme au crayon. Rien n’y est vérifié.",
      fins: "Certaines fins sont heureuses, d’autres non : tu peux toujours recommencer et essayer un autre chemin.",
    },
  },
  "en-GB": {
    fin: "The End",
    leHeros: "The hero",
    commentLire: {
      titre: "How to read this book",
      tu: [
        "This book isn’t read from one page to the next. Each section has a number.",
        "At the end of a section, you choose what the hero does: the number given tells you where to carry on reading. If you reach an ending, you can start again and try another path.",
      ],
      enigmes: "Sometimes no number is given: you have to find it by solving a puzzle.",
      desTu: "No dice to hand? Open the book at random and use the dice face printed at the bottom of the right-hand page instead of rolling.",
    },
    regles: "Rules of the game",
    feuille: { titre: "Adventure sheet", depart: "starts at {n}" },
    sections: { inventaire: "Inventory", compteurs: "Counters", compteur: "Willpower", notes: "Notes" },
    auteurs: { introduction: "This book was written by", avec: "with {nom}" },
    classe: "{adulte}’s class, {classe}",
    chapitre: "Chapter {n}",
    lecteur: {
      traite: "This book isn’t read straight through: you choose the hero’s path.",
      choisir: "At the end of each section, choose what you want to do: tap your choice, and you’ll go to the section with that number.",
      revenir: "You can go back whenever you like: ‘{parcours}’ keeps the list of the sections you have read.",
      enigme: "Sometimes a section hides a puzzle: find the right number and type it in the box to carry on.",
      feuille: "Open your adventure sheet with ‘{maFeuille}’: you fill it in yourself, as you would in pencil. Nothing on it is checked.",
      fins: "Some endings are happy, others aren’t: you can always start again and try another path.",
    },
  },
  "en-US": {
    fin: "The End",
    leHeros: "The hero",
    commentLire: {
      titre: "How to read this book",
      tu: [
        "This book isn’t read from one page to the next. Each section has a number.",
        "At the end of a section, you choose what the hero does: the number given tells you where to keep reading. If you reach an ending, you can start again and try another path.",
      ],
      enigmes: "Sometimes no number is given: you have to find it by solving a puzzle.",
      desTu: "No dice handy? Open the book at random and use the die face printed at the bottom of the right-hand page instead of rolling.",
    },
    regles: "Rules of the game",
    feuille: { titre: "Adventure sheet", depart: "starts at {n}" },
    sections: { inventaire: "Inventory", compteurs: "Counters", compteur: "Willpower", notes: "Notes" },
    auteurs: { introduction: "This book was written by", avec: "with {nom}" },
    classe: "{adulte}’s class, {classe}",
    chapitre: "Chapter {n}",
    lecteur: {
      traite: "This book isn’t read straight through: you choose the hero’s path.",
      choisir: "At the end of each section, choose what you want to do: tap your choice, and you’ll go to the section with that number.",
      revenir: "You can go back whenever you like: “{parcours}” keeps the list of the sections you have read.",
      enigme: "Sometimes a section hides a puzzle: find the right number and type it in the box to keep going.",
      feuille: "Open your adventure sheet with “{maFeuille}”: you fill it in yourself, as you would in pencil. Nothing on it is checked.",
      fins: "Some endings are happy, others aren’t: you can always start again and try another path.",
    },
  },
  de: {
    fin: "Ende",
    leHeros: "Der Held",
    commentLire: {
      titre: "So liest man dieses Buch",
      tu: [
        "Dieses Buch liest man nicht Seite für Seite. Jeder Abschnitt hat eine Nummer.",
        "Am Ende eines Abschnitts entscheidest du, was der Held tut: Die angegebene Nummer sagt dir, wo du weiterliest. Wenn du ein Ende erreichst, kannst du von vorn beginnen und einen anderen Weg ausprobieren.",
      ],
      vous: [
        "Dieses Buch liest man nicht Seite für Seite. Jeder Abschnitt hat eine Nummer.",
        "Am Ende eines Abschnitts entscheiden Sie, was der Held tut: Die angegebene Nummer sagt Ihnen, wo Sie weiterlesen. Wenn Sie ein Ende erreichen, können Sie von vorn beginnen und einen anderen Weg ausprobieren.",
      ],
      enigmes: "Manchmal ist keine Nummer angegeben: Sie ergibt sich aus einem Rätsel.",
      desTu: "Kein Würfel zur Hand? Schlag das Buch irgendwo auf: Die Augenzahl unten auf der rechten Seite ersetzt den Wurf.",
      desVous: "Kein Würfel zur Hand? Schlagen Sie das Buch irgendwo auf: Die Augenzahl unten auf der rechten Seite ersetzt den Wurf.",
    },
    regles: "Spielregeln",
    feuille: { titre: "Abenteuerblatt", depart: "Startwert: {n}" },
    sections: { inventaire: "Inventar", compteurs: "Werte", compteur: "Willenskraft", notes: "Notizen" },
    auteurs: { introduction: "Dieses Buch haben geschrieben:", avec: "mit {nom}" },
    classe: "Die Klasse {classe} von {adulte}",
    chapitre: "Kapitel {n}",
    lecteur: {
      traite: "Dieses Buch liest man nicht von vorn bis hinten: Du entscheidest, welchen Weg der Held nimmt.",
      choisir: "Am Ende jedes Abschnitts wählst du, was du tun willst: Tippe auf deinen Satz, und du kommst zu dem Abschnitt mit dieser Nummer.",
      revenir: "Du kannst jederzeit zurückgehen: „{parcours}“ zeigt die Liste der Abschnitte, die du gelesen hast.",
      enigme: "Manchmal versteckt ein Abschnitt ein Rätsel: Finde die richtige Nummer und schreib sie in das Feld, um weiterzulesen.",
      feuille: "Dein Abenteuerblatt öffnet sich mit „{maFeuille}“: Du füllst es selbst aus, wie mit dem Bleistift. Nichts darauf wird geprüft.",
      fins: "Manche Wege gehen gut aus, andere nicht: Du kannst jederzeit von vorn beginnen und einen anderen Weg ausprobieren.",
    },
  },
  es: {
    fin: "Fin",
    leHeros: "El héroe",
    commentLire: {
      titre: "Cómo leer este libro",
      tu: [
        "Este libro no se lee de una página a la siguiente. Cada sección lleva un número.",
        "Al final de una sección, eliges lo que hace el héroe: el número indicado te dice dónde seguir leyendo. Si llegas a un final, puedes volver a empezar y probar otro camino.",
      ],
      vous: [
        "Este libro no se lee de una página a la siguiente. Cada sección lleva un número.",
        "Al final de una sección, usted elige lo que hace el héroe: el número indicado le dice dónde seguir leyendo. Si llega a un final, puede volver a empezar y probar otro camino.",
      ],
      enigmes: "A veces no se da ningún número: hay que encontrarlo resolviendo un enigma.",
      desTu: "¿No tienes un dado a mano? Abre el libro al azar: la cara impresa al pie de la página derecha sustituye a la tirada.",
      desVous: "¿No tiene un dado a mano? Abra el libro al azar: la cara impresa al pie de la página derecha sustituye a la tirada.",
    },
    regles: "Reglas del juego",
    feuille: { titre: "Hoja de aventura", depart: "al empezar: {n}" },
    sections: { inventaire: "Inventario", compteurs: "Contadores", compteur: "Voluntad", notes: "Notas" },
    auteurs: { introduction: "Este libro lo han escrito", avec: "con {nom}" },
    classe: "La clase de {classe} de {adulte}",
    chapitre: "Capítulo {n}",
    lecteur: {
      traite: "Este libro no se lee de principio a fin: eres tú quien elige el camino del héroe.",
      choisir: "Al final de cada sección, elige lo que quieres hacer: toca la frase y llegarás a la sección que lleva su número.",
      revenir: "Puedes volver atrás cuando quieras: «{parcours}» guarda la lista de las secciones que has leído.",
      enigme: "A veces una sección esconde un enigma: encuentra el número correcto y escríbelo en la casilla para seguir.",
      feuille: "Tu hoja de aventura se abre con «{maFeuille}»: la rellenas tú, como con lápiz. No se comprueba nada.",
      fins: "Algunos finales son felices y otros no: siempre puedes volver a empezar y probar otro camino.",
    },
  },
  it: {
    fin: "Fine",
    leHeros: "L’eroe",
    commentLire: {
      titre: "Come leggere questo libro",
      tu: [
        "Questo libro non si legge una pagina dopo l’altra. Ogni paragrafo ha un numero.",
        "Alla fine di un paragrafo, scegli che cosa fa l’eroe: il numero indicato ti dice dove continuare a leggere. Se arrivi a un finale, puoi ricominciare e provare un’altra strada.",
      ],
      vous: [
        "Questo libro non si legge una pagina dopo l’altra. Ogni paragrafo ha un numero.",
        "Alla fine di un paragrafo, Lei sceglie che cosa fa l’eroe: il numero indicato Le dice dove continuare a leggere. Se arriva a un finale, può ricominciare e provare un’altra strada.",
      ],
      enigmes: "A volte non è indicato nessun numero: bisogna trovarlo risolvendo un enigma.",
      desTu: "Nessun dado a portata di mano? Apri il libro a caso: la faccia stampata in fondo alla pagina di destra sostituisce il lancio.",
      desVous: "Nessun dado a portata di mano? Apra il libro a caso: la faccia stampata in fondo alla pagina di destra sostituisce il lancio.",
    },
    regles: "Regole del gioco",
    feuille: { titre: "Scheda d’avventura", depart: "all’inizio: {n}" },
    sections: { inventaire: "Inventario", compteurs: "Contatori", compteur: "Volontà", notes: "Note" },
    auteurs: { introduction: "Questo libro è stato scritto da", avec: "con {nom}" },
    classe: "La classe {classe} di {adulte}",
    chapitre: "Capitolo {n}",
    lecteur: {
      traite: "Questo libro non si legge tutto di fila: sei tu a scegliere la strada dell’eroe.",
      choisir: "Alla fine di ogni paragrafo, scegli cosa vuoi fare: tocca la frase che hai scelto, e arrivi al paragrafo che ha il suo numero.",
      revenir: "Puoi tornare indietro quando vuoi: «{parcours}» tiene l’elenco dei paragrafi che hai letto.",
      enigme: "A volte un paragrafo nasconde un enigma: trova il numero giusto e scrivilo nella casella per andare avanti.",
      feuille: "La tua scheda d’avventura si apre con «{maFeuille}»: la compili tu, come con la matita. Niente viene controllato.",
      fins: "Alcuni finali sono felici, altri no: puoi sempre ricominciare e provare un’altra strada.",
    },
  },
  pt: {
    fin: "Fim",
    leHeros: "O herói",
    commentLire: {
      titre: "Como ler este livro",
      tu: [
        "Este livro não se lê de uma página para a outra. Cada secção tem um número.",
        "No fim de uma secção, escolhes o que o herói faz: o número indicado diz-te onde continuar a ler. Se chegares a um final, podes recomeçar e experimentar outro caminho.",
      ],
      vous: [
        "Este livro não se lê de uma página para a outra. Cada secção tem um número.",
        "No fim de uma secção, escolha o que o herói faz: o número indicado diz-lhe onde continuar a ler. Se chegar a um final, pode recomeçar e experimentar outro caminho.",
      ],
      enigmes: "Às vezes, não é dado nenhum número: é preciso encontrá-lo resolvendo um enigma.",
      desTu: "Não tens um dado à mão? Abre o livro ao acaso: a face impressa no fundo da página da direita substitui o lançamento.",
      desVous: "Não tem um dado à mão? Abra o livro ao acaso: a face impressa no fundo da página da direita substitui o lançamento.",
    },
    regles: "Regras do jogo",
    feuille: { titre: "Folha de aventura", depart: "início: {n}" },
    sections: { inventaire: "Inventário", compteurs: "Contadores", compteur: "Vontade", notes: "Notas" },
    auteurs: { introduction: "Este livro foi escrito por", avec: "com {nom}" },
    classe: "A turma {classe}, com {adulte}",
    chapitre: "Capítulo {n}",
    lecteur: {
      traite: "Este livro não se lê de uma assentada: és tu que escolhes o caminho do herói.",
      choisir: "No fim de cada secção, escolhe o que queres fazer: toca na tua frase e chegas à secção que tem o seu número.",
      revenir: "Podes voltar atrás quando quiseres: «{parcours}» tene a lista das secções que leste.",
      enigme: "Às vezes, uma secção esconde um enigma: encontra o número certo e escreve-o na caixa para continuar.",
      feuille: "A tua folha de aventura abre-se com «{maFeuille}»: és tu que a preenches, como a lápis. Nada nela é verificado.",
      fins: "Alguns finais são felizes, outros não: podes sempre recomeçar e experimentar outro caminho.",
    },
  },
  nl: {
    fin: "Einde",
    leHeros: "De held",
    commentLire: {
      titre: "Zo werkt dit boek",
      tu: [
        "Dit boek lees je niet van de ene bladzijde naar de volgende. Elk stuk heeft een nummer.",
        "Aan het eind van een stuk kies je wat de held doet: het nummer dat erbij staat, zegt waar je verder leest. Kom je bij een einde, dan kun je opnieuw beginnen en een andere weg proberen.",
      ],
      vous: [
        "Dit boek leest u niet van de ene bladzijde naar de volgende. Elk stuk heeft een nummer.",
        "Aan het eind van een stuk kiest u wat de held doet: het nummer dat erbij staat, zegt waar u verder leest. Komt u bij een einde, dan kunt u opnieuw beginnen en een andere weg proberen.",
      ],
      enigmes: "Soms staat er geen nummer: dat is te vinden door een raadsel op te lossen.",
      desTu: "Geen dobbelsteen bij de hand? Sla het boek zomaar ergens open: de ogen onderaan de rechterbladzijde vervangen de worp.",
      desVous: "Geen dobbelsteen bij de hand? Slaat u het boek zomaar ergens open: de ogen onderaan de rechterbladzijde vervangen de worp.",
    },
    regles: "Spelregels",
    feuille: { titre: "Avonturenblad", depart: "begin: {n}" },
    sections: { inventaire: "Inventaris", compteurs: "Tellers", compteur: "Wilskracht", notes: "Aantekeningen" },
    auteurs: { introduction: "Dit boek is geschreven door", avec: "met {nom}" },
    classe: "{classe}, de klas van {adulte}",
    chapitre: "Hoofdstuk {n}",
    lecteur: {
      traite: "Dit boek lees je niet van begin tot eind: jij kiest de weg van de held.",
      choisir: "Aan het eind van elk stuk kies je wat je wilt doen: tik op je zin en je komt bij het stuk met het nummer dat erbij staat.",
      revenir: "Je kunt altijd terug: ‘{parcours}’ bewaart de lijst van de stukken die je hebt gelezen.",
      enigme: "Soms verbergt een stuk een raadsel: vind het juiste nummer en schrijf het in het vakje om verder te gaan.",
      feuille: "Je avonturenblad open je met ‘{maFeuille}’: je vult het zelf in, net als met een potlood. Er wordt niets nagekeken.",
      fins: "Soms loopt het goed af, soms niet: je kunt altijd opnieuw beginnen en een andere weg proberen.",
    },
  },
  pl: {
    fin: "Koniec",
    leHeros: "Bohater",
    commentLire: {
      titre: "Jak czytać tę książkę",
      tu: [
        "Tej książki nie czyta się strona po stronie. Każdy fragment ma swój numer.",
        "Na końcu fragmentu wybierasz, co zrobi bohater: podany numer mówi, gdzie czytać dalej. Jeśli dotrzesz do zakończenia, możesz zacząć od nowa i spróbować innej drogi.",
      ],
      vous: [
        "Tej książki nie czyta się strona po stronie. Każdy fragment ma swój numer.",
        "Na końcu fragmentu wybieracie, co zrobi bohater: podany numer mówi, gdzie czytać dalej. Jeśli dotrzecie do zakończenia, możecie zacząć od nowa i spróbować innej drogi.",
      ],
      enigmes: "Czasem nie ma żadnego numeru: trzeba go znaleźć, rozwiązując zagadkę.",
      desTu: "Nie masz pod ręką kostki? Otwórz książkę na chybił trafił: oczka wydrukowane na dole prawej strony zastąpią rzut.",
      desVous: "Nie macie pod ręką kostki? Otwórzcie książkę na chybił trafił: oczka wydrukowane na dole prawej strony zastąpią rzut.",
    },
    regles: "Zasady gry",
    feuille: { titre: "Karta przygody", depart: "na początku: {n}" },
    sections: { inventaire: "Ekwipunek", compteurs: "Liczniki", compteur: "Siła woli", notes: "Notatki" },
    auteurs: { introduction: "Autorzy tej książki:", avec: "opieka: {nom}" },
    classe: "{classe} – {adulte}",
    chapitre: "Rozdział {n}",
    lecteur: {
      traite: "Tej książki nie czyta się jednym ciągiem: to ty wybierasz drogę bohatera.",
      choisir: "Na końcu każdego fragmentu wybierz, co chcesz zrobić: dotknij swojego zdania, a trafisz do fragmentu o tym numerze.",
      revenir: "Możesz wrócić, kiedy chcesz: „{parcours}” przechowuje listę przeczytanych fragmentów.",
      enigme: "Czasem fragment kryje zagadkę: znajdź właściwy numer i wpisz go w okienko, żeby czytać dalej.",
      feuille: "Twoja karta przygody otwiera się przyciskiem „{maFeuille}”: wypełniasz ją samodzielnie, jak ołówkiem. Nic nie jest sprawdzane.",
      fins: "Niektóre zakończenia są szczęśliwe, inne nie: zawsze możesz zacząć od nowa i spróbować innej drogi.",
    },
  },
  ca: {
    fin: "Fi",
    leHeros: "L’heroi",
    commentLire: {
      titre: "Com llegir aquest llibre",
      tu: [
        "Aquest llibre no es llegeix d’una pàgina a la següent. Cada secció porta un número.",
        "Al final d’una secció, tries què fa l’heroi: el número indicat et diu on has de continuar llegint. Si arribes a un final, pots tornar a començar i provar un altre camí.",
      ],
      vous: [
        "Aquest llibre no es llegeix d’una pàgina a la següent. Cada secció porta un número.",
        "Al final d’una secció, trieu què fa l’heroi: el número indicat us diu on heu de continuar llegint. Si arribeu a un final, podeu tornar a començar i provar un altre camí.",
      ],
      enigmes: "De vegades no hi ha cap número: cal trobar-lo resolent un enigma.",
      desTu: "No tens cap dau a mà? Obre el llibre a l’atzar: la cara impresa al peu de la pàgina de la dreta substitueix la tirada.",
      desVous: "No teniu cap dau a mà? Obriu el llibre a l’atzar: la cara impresa al peu de la pàgina de la dreta substitueix la tirada.",
    },
    regles: "Regles del joc",
    feuille: { titre: "Full d’aventura", depart: "al començament: {n}" },
    sections: { inventaire: "Inventari", compteurs: "Comptadors", compteur: "Voluntat", notes: "Notes" },
    auteurs: { introduction: "Aquest llibre l’han escrit", avec: "amb {nom}" },
    classe: "La classe de {classe}, amb {adulte}",
    chapitre: "Capítol {n}",
    lecteur: {
      traite: "Aquest llibre no es llegeix d’una tirada: ets tu qui tria el camí de l’heroi.",
      choisir: "Al final de cada secció, tria què vols fer: toca la teva frase i arribaràs a la secció que porta el seu número.",
      revenir: "Pots tornar enrere quan vulguis: «{parcours}» guarda la llista de les seccions que has llegit.",
      enigme: "De vegades, una secció amaga un enigma: troba el número correcte i escriu-lo a la casella per continuar.",
      feuille: "El teu full d’aventura s’obre amb «{maFeuille}»: l’omples tu, com amb llapis. No s’hi comprova res.",
      fins: "Alguns finals són feliços i d’altres no: sempre pots tornar a començar i provar un altre camí.",
    },
  },
  br: {
    fin: "Dibenn",
    leHeros: "An haroz",
    commentLire: {
      titre: "Penaos lenn al levr-mañ",
      tu: [
        "Al levr-mañ ne vez ket lennet pajenn goude pajenn. Un niverenn zo gant pep pennad.",
        "E dibenn ur pennad e tibabez ar pezh a ra an haroz: an niverenn verket a lavar dit pelec’h kenderc’hel da lenn. Mar degouezhez gant un dibenn e c’hallez adkregiñ ha klask un hent all.",
      ],
      vous: [
        "Al levr-mañ ne vez ket lennet pajenn goude pajenn. Un niverenn zo gant pep pennad.",
        "E dibenn ur pennad e tibabit ar pezh a ra an haroz: an niverenn verket a lavar deoc’h pelec’h kenderc’hel da lenn. Mar degouezhit gant un dibenn e c’hallit adkregiñ ha klask un hent all.",
      ],
      enigmes: "A-wechoù n’eus niverenn ebet: ret eo he c’havout en ur ziskoulmañ un divinadell.",
      desTu: "Diñs ebet ganit? Digor al levr dre zegouezh: an tu moullet e traoñ ar bajenn zehou a ra evit an taol diñs.",
      desVous: "Diñs ebet ganeoc’h? Digorit al levr dre zegouezh: an tu moullet e traoñ ar bajenn zehou a ra evit an taol diñs.",
    },
    regles: "Reolennoù ar c’hoari",
    feuille: { titre: "Follenn avantur", depart: "er penn-kentañ: {n}" },
    sections: { inventaire: "Sac’h", compteurs: "Konterioù", compteur: "Youl", notes: "Notennoù" },
    auteurs: { introduction: "Skrivet eo bet al levr-mañ gant", avec: "asambles gant {nom}" },
    classe: "Klas {classe}, gant {adulte}",
    chapitre: "Chabistr {n}",
    lecteur: {
      traite: "Al levr-mañ ne vez ket lennet penn-da-benn: te eo a zibab hent an haroz.",
      choisir: "E dibenn pep pennad, dibab ar pezh a fell dit ober: pouez war da frazenn ha degouezhout a ri gant ar pennad en deus he niverenn.",
      revenir: "Gallout a rez distreiñ pa gari: «{parcours}» a vir roll ar pennadoù az peus lennet.",
      enigme: "A-wechoù e vez kuzhet un divinadell en ur pennad: kav an niverenn vat ha skriv anezhi er garrezenn evit kenderc’hel.",
      feuille: "Da follenn avantur a zigor gant «{maFeuille}»: te eo a leugn anezhi, evel gant ur c’hreion. Ne vez gwiriet netra.",
      fins: "Laouen eo dibennoù zo, re all n’int ket: gallout a rez bepred adkregiñ ha klask un hent all.",
    },
  },
  oc: {
    fin: "Fin",
    leHeros: "L’eròi",
    commentLire: {
      titre: "Cossí legir aqueste libre",
      tu: [
        "Aqueste libre se legís pas d’una pagina a l’autra. Cada passatge pòrta un numèro.",
        "A la fin d’un passatge, causisses çò que fa l’eròi: lo numèro indicat te ditz ont contunhar ta lectura. S’arribas a una fin, pòdes tornar començar e ensajar un autre camin.",
      ],
      vous: [
        "Aqueste libre se legís pas d’una pagina a l’autra. Cada passatge pòrta un numèro.",
        "A la fin d’un passatge, causissètz çò que fa l’eròi: lo numèro indicat vos ditz ont contunhar vòstra lectura. S’arribatz a una fin, podètz tornar començar e ensajar un autre camin.",
      ],
      enigmes: "De còps, i a pas cap de numèro: lo cal trobar en resolvent una devinalha.",
      desTu: "As pas cap de dat a portada de man? Dobrís lo libre a l’azard: la fàcia imprimida al pè de la pagina de drecha remplaça lo lançament.",
      desVous: "Avètz pas cap de dat a portada de man? Dobrissètz lo libre a l’azard: la fàcia imprimida al pè de la pagina de drecha remplaça lo lançament.",
    },
    regles: "Règlas del jòc",
    feuille: { titre: "Fuèlh d’aventura", depart: "a la debuta: {n}" },
    sections: { inventaire: "Inventari", compteurs: "Comptadors", compteur: "Volontat", notes: "Nòtas" },
    auteurs: { introduction: "Aqueste libre es estat escrich per", avec: "amb {nom}" },
    classe: "La classa de {classe}, amb {adulte}",
    chapitre: "Capítol {n}",
    lecteur: {
      traite: "Aqueste libre se legís pas d’una tirada: es tu que causisses lo camin de l’eròi.",
      choisir: "A la fin de cada passatge, causís çò que vòls far: toca ta frasa, e arribas al passatge que pòrta son numèro.",
      revenir: "Pòdes tornar en arrièr quand vòls: «{parcours}» garda la tièra dels passatges qu’as legits.",
      enigme: "De còps, un passatge amaga una devinalha: tròba lo bon numèro e escriu-lo dins la casèla per contunhar.",
      feuille: "Ton fuèlh d’aventura se dobrís amb «{maFeuille}»: es tu que l’emplenas, coma al gredon. I se verifica pas res.",
      fins: "D’unas fins son urosas, d’autras non: pòdes totjorn tornar començar e ensajar un autre camin.",
    },
  },
  eu: {
    fin: "Amaiera",
    leHeros: "Heroia",
    commentLire: {
      titre: "Nola irakurri liburu hau",
      tu: [
        "Liburu hau ez da orrialdez orrialde irakurtzen. Atal bakoitzak zenbaki bat du.",
        "Atal baten amaieran, zuk aukeratzen duzu zer egingo duen heroiak: adierazitako zenbakiak esaten dizu non jarraitu irakurtzen. Amaiera batera iristen bazara, berriro hasi eta beste bide bat proba dezakezu.",
      ],
      enigmes: "Batzuetan ez da zenbakirik ematen: asmakizun bat asmatuz aurkitu behar da.",
      desTu: "Ez duzu dadorik eskura? Ireki liburua edozein tokitan: eskuineko orrialdearen behealdean inprimatutako aurpegiak jaurtiketa ordezkatzen du.",
    },
    regles: "Jokoaren arauak",
    feuille: { titre: "Abentura-orria", depart: "hasieran: {n}" },
    sections: { inventaire: "Inbentarioa", compteurs: "Kontagailuak", compteur: "Borondatea", notes: "Oharrak" },
    auteurs: { introduction: "Liburu honen egileak", avec: "irakaslea: {nom}" },
    classe: "{classe} – {adulte}",
    chapitre: "{n}. kapitulua",
    lecteur: {
      traite: "Liburu hau ez da hasieratik amaierara jarraian irakurtzen: zuk aukeratzen duzu heroiaren bidea.",
      choisir: "Atal bakoitzaren amaieran, aukeratu zer egin nahi duzun: ukitu zure esaldia, eta haren zenbakia duen atalera iritsiko zara.",
      revenir: "Nahi duzunean atzera egin dezakezu: «{parcours}» botoiak irakurri dituzun atalen zerrenda gordetzen du.",
      enigme: "Batzuetan atal batek asmakizun bat ezkutatzen du: aurkitu zenbaki egokia eta idatzi laukian jarraitzeko.",
      feuille: "Zure abentura-orria «{maFeuille}» sakatuta irekitzen da: zuk betetzen duzu, arkatzez bezala. Ez da ezer egiaztatzen.",
      fins: "Amaiera batzuk zoriontsuak dira, beste batzuk ez: nahi duzunean berriro hasi eta beste bide bat proba dezakezu.",
    },
  },
  co: {
    fin: "Fine",
    leHeros: "L’eroe",
    commentLire: {
      titre: "Cumu leghje stu libru",
      tu: [
        "Stu libru ùn si leghje micca da una pagina à l’altra. Ogni passaghju hà un numeru.",
        "À a fine di un passaghju, scegli ciò chì face l’eroe: u numeru indicatu ti dice induve cuntinuà a to lettura. S’è tù ghjunghji à una fine, poi ricumincià è pruvà un’altra strada.",
      ],
      vous: [
        "Stu libru ùn si leghje micca da una pagina à l’altra. Ogni passaghju hà un numeru.",
        "À a fine di un passaghju, sceglite ciò chì face l’eroe: u numeru indicatu vi dice induve cuntinuà a vostra lettura. S’è vo ghjunghjite à una fine, pudete ricumincià è pruvà un’altra strada.",
      ],
      enigmes: "Qualchì volta ùn ci hè nisun numeru: ci vole à truvallu sciugliendu un induvinellu.",
      desTu: "Ùn ai micca un dadu sottumanu? Apri u libru à casu: a faccia stampata in fondu à a pagina di diritta rimpiazza u lanciu.",
      desVous: "Ùn avete micca un dadu sottumanu? Aprite u libru à casu: a faccia stampata in fondu à a pagina di diritta rimpiazza u lanciu.",
    },
    regles: "Regule di u ghjocu",
    feuille: { titre: "Fogliu d’avventura", depart: "à u principiu: {n}" },
    sections: { inventaire: "Inventariu", compteurs: "Cuntatori", compteur: "Vulintà", notes: "Note" },
    auteurs: { introduction: "Stu libru hè statu scrittu da", avec: "cù {nom}" },
    classe: "A classa {classe}, cù {adulte}",
    chapitre: "Capitulu {n}",
    lecteur: {
      traite: "Stu libru ùn si leghje micca d’un fiatu: sì tù chì scegli a strada di l’eroe.",
      choisir: "À a fine di ogni passaghju, scegli ciò chì tù voli fà: tocca a to frasa, è ghjunghji à u passaghju chì porta u so numeru.",
      revenir: "Poi vultà in daretu quandu tù voli: «{parcours}» tene a lista di i passaghji chì tù ai lettu.",
      enigme: "Qualchì volta, un passaghju piatta un induvinellu: trova u numeru ghjustu è scrivilu in a casella per cuntinuà.",
      feuille: "U to fogliu d’avventura s’apre cù «{maFeuille}»: sì tù chì u riempi, cum’è cù u lapis. Nunda ùn hè verificatu.",
      fins: "Certe fine sò felice, altre nò: poi sempre ricumincià è pruvà un’altra strada.",
    },
  },
};

export const textesDuLivre = (langue: LangueDuLivre): TextesDuLivre => TEXTES[langue];

/** Remplace les variables d'un texte du livre : `{nom}`, `{n}`… */
export const remplir = (texte: string, valeurs: Record<string, string | number>): string =>
  texte.replace(/\{(\w+)\}/g, (tout, cle: string) => (cle in valeurs ? String(valeurs[cle]) : tout));

/**
 * La ligne de la classe sur la page de titre : « La classe de CM1-CM2 de Mme Laurent », « Die Klasse 4a von Frau
 * Becker », « La classe 4ª B della maestra Rossi ».
 */
export function ligneDeLaClasse(langue: LangueDuLivre, classe: string, adulte: string): string {
  const outil = langueDeLOutil(langue);
  const ligne = remplir(TEXTES[langue].classe, { classe: outil ? nomApresLeMot(classe, outil) : classe, adulte });
  return outil ? souder(outil, ligne) : ligne;
}

/** « avec Mme Laurent », sous les prénoms de la page des auteurs. */
export const avecLAdulte = (langue: LangueDuLivre, nom: string): string => {
  const outil = langueDeLOutil(langue);
  const ligne = remplir(TEXTES[langue].auteurs.avec, { nom });
  return outil ? souder(outil, ligne) : ligne;
};

/** La marque de fin d'un livre : celle que l'adulte a choisie, sinon celle de la langue du livre (F16-AC14). */
export const marqueFinOuDefaut = (marque: string | null | undefined, langue: LangueDuLivre): string => marque?.trim() || TEXTES[langue].fin;

/** Les noms de départ du héros, dans toutes les langues : celle du livre a pu changer depuis qu'il fut posé. */
export const HEROS_SANS_NOM_PARTOUT: ReadonlySet<string> = new Set(LANGUES_DU_LIVRE.map((l) => TEXTES[l].leHeros));
