import type { PagesPubliques } from "../fr";

/** La page « Ressources » en italien (F14, « Page « Ressources » » ; F16, lot 9) ; mots-clés : « librogame in classe », « schede da stampare », « progetto di scrittura ». */
export const ressources: PagesPubliques["ressources"] = {
  titre: "Librogame in classe: progetto di scrittura e schede da stampare",
  grandTitre: "Risorse per un progetto di scrittura in classe",
  description:
    "Lezioni, schede di ricerca, cartelloni e lettera alle famiglie da stampare, gratis, per scrivere un librogame con la classe.",
  chapeau:
    "Le lezioni, le schede e i cartelloni di un progetto di scrittura: la classe scopre il librogame, poi scrive il suo. I documenti sono da stampare e servono anche alle classi che non usano Once Upon a Classroom.",
  usage: {
    avant: "Si possono fotocopiare e condividere liberamente per la classe, senza venderli, citando Once Upon a Classroom (licenza ",
    licence: "https://creativecommons.org/licenses/by-nc/4.0/deed.it",
    apres: "). Aggiornati il ",
    fin: ".",
  },
  altDragon: "Bouquin, il drago del sito, srotola una pergamena in cui una strada porta a un libro",
  sommaire: "Sommario",
  surCettePage: "In questa pagina",
  tempsEnCours: (n) => `· fase ${n}`,
  apercu: (version) => `Anteprima: ${version}`,
  premierePage: (titre) => `Prima pagina: ${titre}`,
  telecharger: (titre) => `Scarica «${titre}»`,
  nouvelOnglet: " (PDF, nuova scheda)",
  nouvelOngletLien: " (nuova scheda)",
  papiers: { a4: "", letter: "" },
  avecLOutil: "Con Once Upon a Classroom",
  lireLeLivre: "Leggi il libro online",
  versions: {
    ouvrir: "Apri il PDF",
    lettre: "Lettera e autorizzazione",
    coupon: "Solo l’autorizzazione",
    fiche: "Scheda dell’alunno",
    corrige: "Soluzioni",
    exemples: "Esempi di risposte",
    aCompleter: "Versione da completare",
    complete: "Versione completa",
    vierge: "Foglio vuoto",
    exempleRempli: "Esempio compilato",
    obstacle: "Foglio «Un ostacolo»",
    angleterre: "",
    etatsUnis: "",
  },
  temps: {
    "mener-le-projet": { titre: "Per guidare il progetto", phrase: "Due documenti per l’insegnante, dal primo giorno al libro stampato." },
    "decouvrir-le-genre": {
      titre: "Scoprire il genere",
      phrase: "La lettera alle famiglie parte subito. Poi si leggono librogame, si cerca come funzionano con la scheda di ricerca del libro letto, e una lezione mette in ordine quello che si è trovato.",
    },
    "preparer-l-histoire": { titre: "Preparare la storia", phrase: "La classe inventa insieme il mondo e l’eroe; poi ogni alunno prepara il suo capitolo." },
    "ecrire-et-relire": { titre: "Scrivere e rileggere", phrase: "Ciascuno scrive le sue scene, le rilegge e le rivede, poi prova i percorsi, al suo ritmo." },
    "fabriquer-et-faire-vivre": { titre: "Fare il libro e farlo vivere", phrase: "Il libro si impagina, si stampa, si legge online e si fa leggere, alla propria classe o a un’altra." },
  },
  renvoi: { avant: "La guida spiega come ", lien: "illustrare, stampare e condividere il libro", apres: "." },
  documents: {
    "deroule-du-projet": { titre: "Lo svolgimento del progetto", phrase: "Le quattro fasi e le quattordici tappe del progetto, con quello che serve a ciascuna.", format: "A4 fronte-retro" },
    programmes: {
      titre: "Il librogame e le Indicazioni nazionali",
      phrase: "Che cosa fa esercitare il progetto, accanto ai testi ufficiali citati alla lettera: le Indicazioni 2012 dalla seconda alla quinta, le Indicazioni 2025 per le classi prime.",
      format: "A4 fronte-retro",
    },
    "lettre-aux-familles": {
      titre: "Lettera alle famiglie",
      phrase: "All’inizio del progetto, la lettera che lo presenta alle famiglie, con l’autorizzazione da ritagliare in fondo.",
      format: "A4, una pagina; sola autorizzazione, tre per foglio",
    },
    "recherche-bouquin": {
      titre: "Ricerca su «Bouquin indaga»",
      phrase: "Se la classe legge questo libro d’esempio, online sul sito, l’alunno ci gioca, poi cerca com’è costruito: scelte, indizi, caso, finali.",
      format: "4 pagine A4",
    },
    "recherche-passeurs": { titre: "Ricerca su «Il traghetto della nebbia»", phrase: "La stessa ricerca per quest’altro libro d’esempio, più lungo, raccontato al passato.", format: "4 pagine A4" },
    "recherche-livre-jeu": {
      titre: "Ricerca per qualsiasi librogame",
      phrase: "La stessa ricerca per qualsiasi altro librogame, della classe, della scuola o della biblioteca del sito.",
      format: "4 pagine A4",
    },
    "lecon-1-livre-jeu": { titre: "Lezione 1 · Il librogame", phrase: "Le scene numerate, i percorsi e i finali, le regole del gioco, chi racconta e in quale tempo.", format: "3 pagine A4" },
    "lecon-2-choix": { titre: "Lezione 2 · Le scelte", phrase: "Inventare scelte che fanno riflettere il lettore, senza svelare il seguito.", format: "3 pagine A4" },
    "mon-chapitre": { titre: "Il mio capitolo", phrase: "L’alunno prepara che cosa succede all’eroe nel suo capitolo, i suoi ostacoli e che cosa può guadagnare o perdere.", format: "Fogli A4 fronte-retro" },
    "lecon-3-scene": { titre: "Lezione 3 · Scrivere una scena", phrase: "I quattro momenti di una scena a scelte, arricchire il testo, restare fedeli al libro, inserire un indizio, rileggersi.", format: "3 pagine A4" },
    affiches: { titre: "Quattro cartelloni per la classe", phrase: "Una scena di librogame, i percorsi, inventare delle scelte, scrivere la propria scena: le lezioni in grande, leggibili da lontano.", format: "4 cartelloni A4, da ingrandire in A3" },
    "sur-le-site": { titre: "Scrivo sul sito", phrase: "Per l’alunno: entrare nella classe, trovare la propria scena, scriverla, inviarla, rivederla e provare il proprio capitolo.", format: "A4 fronte-retro, con le schermate del sito" },
    "bon-de-precommande": { titre: "Modulo di prenotazione", phrase: "Quando il libro è pronto e se ne conosce il prezzo: le famiglie lo ordinano se vogliono, l’acquisto resta facoltativo.", format: "A5, due per foglio A4 in orizzontale" },
  },
  sansLivres: {
    tempsDecouvrir: "La lettera alle famiglie parte subito. Poi si leggono librogame, si cerca come funzionano con la scheda di ricerca, e una lezione mette in ordine quello che si è trovato.",
    rechercheGenerale: "Per qualsiasi librogame, della classe o della scuola: l’alunno ci gioca, poi ne studia percorsi, scelte, regole e finali.",
  },
  programmes: {
    titre: "Le Indicazioni nazionali, in breve",
    texte:
      "Dalla seconda alla quinta, le Indicazioni del 2012: racconti pianificati, testi creativi e collettivi, riletti e corretti. Nelle classi prime della primaria e della secondaria, quelle del 2025: raccontare una storia immaginaria, leggere testi lunghi, scrivere e rivedere, anche a più mani. Il dettaglio, citato alla lettera, è nel foglio qui sopra.",
    textes:
      "Classi dalla seconda alla quinta primaria: decreto 16 novembre 2012, n. 254, Gazzetta Ufficiale n. 30 del 5 febbraio 2013. Classi prime, primaria e secondaria di primo grado: decreto 9 dicembre 2025, n. 221, Gazzetta Ufficiale n. 21 del 27 gennaio 2026.",
  },
  fin: {
    titre: "E per scrivere il libro?",
    texte:
      "Con Once Upon a Classroom ogni alunno scrive le sue scene al computer, l’insegnante le rilegge e le collega, e il libro si impagina per la stampa e la lettura online.",
    compte: "Crea un account",
    guide: "Leggi la guida",
    altDragon: "Bouquin addormentato su un libro",
  },
};
