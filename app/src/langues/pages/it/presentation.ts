import type { PagesPubliques } from "../fr";

/** Ce que les moteurs et les IA lisent du site, en italien (F14-AC48 ; F16.8). */
export const presentation: PagesPubliques["presentation"] = {
  description:
    "Applicazione web gratuita per scrivere un libro con la propria classe di scuola primaria: un librogame (una storia interattiva) o una storia classica, che si legge dall’inizio alla fine. Ogni alunno scrive le sue scene, l’applicazione guida l’insegnante a ogni tappa, e il libro si stampa in PDF e si legge online.",
  definition:
    "Un librogame, o libro-gioco, è un racconto diviso in paragrafi numerati: alla fine di ciascuno il lettore sceglie come proseguire e va al paragrafo indicato, così ogni lettura è un’avventura diversa. Si parla anche di storia interattiva, di racconto a bivi o di narrativa interattiva.",
  histoireClassique:
    "Lo strumento serve anche a scrivere una storia classica, che si legge dall’inizio alla fine, senza scelte né numeri di paragrafo: una fiaba, un racconto d’avventura, un romanzo. L’insegnante sceglie il tipo di storia creando il progetto; la preparazione, la scrittura degli alunni, la rilettura, il PDF e la lettura online sono gli stessi.",
  systeme: "Browser web",
  metierDuFondateur: "Maestro francese di scuola primaria",
  offres: {
    gratuit: "Gratis",
    pass: "Pass del libro",
    passDescription: (etoiles) => `Per un libro, pagato una volta sola: senza limiti di scene né di immagini, e ${etoiles} stelle.`,
    etoiles: (n) => `${n} stelle`,
    etoilesDescription: "Una ricarica di stelle per gli aiuti dell’IA.",
  },
  video: { nom: "Once Upon a Classroom in video", description: "La visita dello strumento, dalla preparazione in classe al libro stampato." },
  llms: {
    genre: "Librogame",
    classique: "Storia classica",
    pourQui: "Per chi",
    publics: [
      "Gli insegnanti di scuola primaria e la loro classe, in Italia e altrove: giovani autori dai 6 anni, con scrittura guidata o dettato all’adulto; l’età dei lettori si imposta per ogni libro.",
      "Anche un adulto da solo può scrivere il proprio libro, a scelte o classico, senza classe.",
    ],
    projet: "Come si svolge un progetto",
    etapes: [
      "Si prepara insieme, con la LIM, tappa dopo tappa: il mondo, gli eroi, la sfida, poi i capitoli e le scene.",
      "Ogni alunno scrive le sue scene, sul quaderno seguendo una scheda di scrittura con il suo nome o direttamente sullo schermo; l’insegnante segue i testi da scrivere, da rileggere o da rivedere, li fa rivedere e li approva.",
      "Il libro prende forma: l’applicazione compone il PDF da stampare e, per un librogame, verifica i percorsi e numera i paragrafi; l’insegnante rilegge e ritocca; gli alunni lo leggono online con il loro codice, e il libro può entrare nella biblioteca pubblica del sito.",
    ],
    deuxRecits:
      "Due tipi di storia, a scelta per ogni progetto: un librogame o una storia classica. Niente da installare; bastano pochi computer; l’insegnante apre la classe, e ogni alunno entra con il suo nome e il suo codice, senza indirizzo email. Gli alunni non hanno accesso a nessuna IA.",
    cout: "Quanto costa",
    gratuitJusqua: (o) => `Gratis per un libro fino a ${o.scenesGratuites} scene e ${o.imagesGratuites} immagini, senza carta di credito.`,
    pass: (o, prix) => `Pass del libro: ${prix(o.prixDuPass)} per libro, pagato una volta sola; toglie questi limiti per quel libro e dà ${o.etoilesDuPass} stelle.`,
    gratuit: "Gratis, senza limiti di scene né di immagini, senza carta di credito: la preparazione, la scrittura degli alunni, il PDF e la lettura online. Offerto ai colleghi finché le spese di hosting restano sostenibili.",
    etoilesVendues: (o, prix) =>
      `Gli aiuti dell’IA, facoltativi e solo per l’insegnante, hanno un costo a ogni richiesta e si pagano in stelle: ${o.etoilesOffertes} in regalo all’iscrizione, ${prix(o.prixDeLaRecharge)} per altre ${o.etoilesDeLaRecharge}. Nessun abbonamento.`,
    etoiles: (o) => `Gli aiuti dell’IA, facoltativi e solo per l’insegnante, si pagano in stelle, di cui ${o.etoilesOffertes} in regalo all’iscrizione.`,
    quiLeFait: "Chi lo fa",
    auteur: (editeur, contact) =>
      `Ideato da Nicolas Coussot, maestro francese di scuola primaria: prima una storia classica con la sua classe, poi sei anni di librogame, con strumenti che ha migliorato fino a questo. Pubblicato da ${editeur}. Contatto: ${contact}.`,
    pages: "Pagine",
    accueil: ["Pagina iniziale", "lo strumento, i due tipi di storia, un progetto in tre fasi, due libri scritti da una classe, i prezzi."],
    bibliotheque: ["La biblioteca", "librogame e storie classiche scritti da classi con lo strumento, da leggere online gratis e senza account; per ora in francese."],
    aide: ["Aiuto", "un video tutorial di circa un minuto per ogni fase del progetto, un video di due minuti e mezzo sugli aiuti dell’IA, le domande frequenti (età degli alunni, durata di un progetto, attrezzatura, prezzi) e i modelli da scaricare."],
    ressources: "lezioni, schede di ricerca, cartelloni e lettera alle famiglie da stampare, gratuiti, ordinati per fase del progetto, con i legami con le Indicazioni nazionali.",
    guide: "il metodo di un maestro di scuola primaria, in quindici domande, dalla lettura di librogame alla stampa; con i suoi numeri reali (sei anni di libri, due libri di 213 e 323 scene).",
    auteurSeul: "per un adulto che scrive da solo il suo librogame, senza classe; i percorsi, la scrittura delle scene, il PDF da stampare.",
    professeurs: "per gli insegnanti di lingue: la lingua del libro, quella delle schermate, che cosa scrive ogni livello.",
    confidentialite: ["Privacy", "i dati conservati, l’IA, la misurazione delle visite."],
    conditions: "Condizioni d’uso",
    mentions: "Note legali",
    autresLangues: "Nelle altre lingue",
    documents: "Documenti da stampare",
    documentsTexte: { avant: "Gratuiti, in PDF, con licenza Creative Commons BY-NC 4.0; presentati nella pagina ", lien: "Risorse", apres: "." },
  },
};
