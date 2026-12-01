import type { Question } from "@/domaine/textes-publics";
import type { PagesPubliques } from "../fr";

/** La page « Aide » en italien (F14, « Support » ; F16, lot 8). */
const questions: Question[] = [
  {
    question: "Come si comincia?",
    reponse: "Crea un account, poi il tuo primo progetto: si apre sulla preparazione. La classe la crei quando gli alunni cominciano a scrivere.",
  },
  {
    question: "Che cos’è un librogame?",
    reponse: "Un libro in cui il lettore decide la strada dell’eroe: il racconto è diviso in paragrafi numerati, e alla fine di ciascuno il lettore sceglie come proseguire («Se apri la porta, vai al 12»). Ogni lettura è un’avventura diversa. Lo strumento permette anche di scrivere una storia classica.",
    guide: "",
  },
  {
    question: "Si può scrivere una storia classica con la classe?",
    reponse: "Sì. Creando il progetto scegli tra una storia a scelte, il librogame, e una storia classica, che si legge dall’inizio alla fine, senza scelte né numeri di paragrafo. La preparazione, la scrittura degli alunni, la rilettura, il PDF e la lettura online sono gli stessi. Questa scelta poi non si può più cambiare.",
    exemple: true,
  },
  {
    question: "Da che età?",
    reponse: "Gli alunni scrivono dai 6 anni. Per ogni libro indichi l’età dei lettori, visibile nella biblioteca.",
    guide: "age",
  },
  {
    question: "Quanto dura un progetto?",
    reponse: "Da uno a tre mesi di scrittura: circa un mese e mezzo, a volte tre, per un primo libro di circa 80 scene; tre mesi per un libro lungo, di 200-300 scene, senza contare la preparazione.",
    guide: "temps",
  },
  {
    question: "Che cosa serve in classe?",
    reponse: "Un browser, sui computer o sui tablet della classe: più alunni scrivono nello stesso momento, ciascuno alla sua postazione, oppure a turno su un solo computer. Le lezioni, le schede e i cartelloni da stampare sono nella pagina Risorse.",
    ressources: true,
  },
  {
    question: "Dove trovo i codici degli alunni?",
    reponse: "In «Le mie classi», apri la classe: ogni alunno ha il suo codice, e da lì stampi il poster della classe e le etichette.",
  },
  {
    question: "Gli alunni hanno bisogno di un indirizzo email?",
    reponse: "No. Apri la classe su un computer con il suo nome utente e la sua password; ogni alunno sceglie il suo nome e digita il suo codice.",
  },
  {
    question: "Si può scrivere da soli, senza classe?",
    reponse: "Sì. Quando crei il progetto, alla domanda «Chi scrive?» rispondi «Io»: scrivi tu tutte le scene, senza alunni, per un librogame o una storia classica. Le tappe sono le stesse, fino al PDF e alla lettura online.",
    seul: true,
  },
  {
    question: "Si può scrivere un libro in un’altra lingua?",
    reponse: "Sì. La lingua del libro si sceglie quando si crea il progetto: francese, inglese, tedesco, spagnolo, italiano, portoghese, olandese o polacco. Non dipende da quella delle schermate: alunni che usano lo strumento in italiano possono scrivere un libro in inglese.",
    langues: true,
  },
  {
    question: "È gratis?",
    reponse: "Sì: la preparazione, la scrittura degli alunni, il PDF e la lettura online, senza limiti di scene né di immagini, senza carta di credito. Solo gli aiuti dell’IA, facoltativi, si pagano con le stelle: ogni richiesta ha un costo, e un nuovo account ne riceve alcune per provare.",
    gratuit: true,
  },
  {
    question: "Che cosa sono le stelle?",
    reponse: "Gli aiuti dell’IA, facoltativi, consumano stelle in base al loro costo. Un nuovo account ne riceve alcune per provare, e altre si possono acquistare; il tuo saldo è in «Il mio account». Tutto il resto dello strumento funziona senza.",
  },
  {
    question: "A che cosa serve il pass?",
    reponse: "Pagato una volta per un libro, toglie per sempre i limiti del libro gratuito (scene e immagini) e dà delle stelle.",
    pass: true,
  },
  {
    question: "Posso condividere il libro con le famiglie?",
    reponse: "Sì. I tuoi alunni lo leggono a casa con il loro codice, anche dopo la fine dell’anno, e un link lo apre alle famiglie. Puoi anche proporlo alla biblioteca del sito, dove tutti possono leggerlo, dopo aver fatto firmare l’autorizzazione alla diffusione ai genitori o a chi ne fa le veci.",
  },
  {
    question: "Come si elimina tutto?",
    reponse: "In «Il mio account», «Elimina il mio account» cancella subito i tuoi progetti, le tue classi, le tue immagini e i tuoi libri condivisi.",
  },
  {
    question: "Che differenza c’è con Twine o Book Creator?",
    reponse: "Twine serve a scrivere storie interattive da leggere sullo schermo, Book Creator a fare libri digitali illustrati. Once Upon a Classroom è fatto per scrivere a più mani una storia a scelte: ogni alunno scrive le sue scene, tu rileggi e approvi, lo strumento verifica i percorsi e compone un libro da stampare.",
  },
];

export const aide: PagesPubliques["aide"] = {
  titreDOnglet: "Aiuto, video tutorial e domande frequenti",
  description: "Un video tutorial per ogni tappa del progetto, dall’accesso degli alunni al libro stampato, e le risposte alle domande frequenti: età, durata, costi.",
  sansTutos: {
    titreDOnglet: "Aiuto e domande frequenti",
    description: "Le risposte alle domande frequenti sullo strumento: età degli alunni, durata di un progetto, attrezzatura, che cosa è gratis.",
    chapeau: "Le risposte alle domande più frequenti, e il creatore del sito risponde alle altre.",
  },
  titre: "Aiuto",
  chapeau: "Un video tutorial per ogni tappa del progetto, le risposte alle domande più frequenti, e il creatore del sito risponde alle altre.",
  tutos: "I video tutorial",
  temps: { commencer: "Cominciare", preparer: "Preparare la storia", ecrire: "Scrivere e rileggere", livre: "Fare il libro" },
  descriptions: {
    "acces-eleves": "Creare la classe, iscrivere gli alunni e stampare il poster della classe e le etichette, con il loro codice.",
    "creer-un-projet": "Creare il primo progetto in tre domande, poi orientarsi nella colonna di navigazione.",
    preparer: "Preparare la storia con la classe, una tappa alla volta sulla LIM: le domande, le idee, quello che la classe tiene.",
    parties: "Aggiungere un capitolo, riordinare le schede trascinandole e assegnare i capitoli agli alunni.",
    chemins: "In un librogame, aggiungere le scene di un capitolo e collegarle con le loro scelte, nella vista «Percorsi».",
    ecrire: "Dare una consegna e la sua lista, poi vedere l’alunno prendere la sua scena, scriverla e inviarla.",
    relire: "Rileggere una scena inviata, correggere sul posto, chiedere una revisione o approvare il lavoro dell’alunno.",
    "relire-livre": "Rileggere il libro come sarà stampato e correggere un refuso nella scena aperta accanto all’anteprima.",
    "verifier-chemins": "In un librogame, verificare l’inizio e i finali, collegare una scelta dimenticata e fare la lettura di prova.",
    "mettre-en-page": "Scegliere il carattere e la sua grandezza, le pagine di apertura e di chiusura, e sfogliare l’anteprima del libro.",
    "imprimer-partager": "Creare il PDF definitivo, condividere il libro con gli alunni e le famiglie, e proporlo alla biblioteca.",
    "aides-ia":
      "Una scena di librogame seguita dalla consegna all’immagine: la dettatura, la consegna formulata, i seguiti proposti, la correzione e l’illustrazione, con vere risposte dell’IA, per dieci stelle.",
  },
  tuto: (numero, titre) => `Tutorial ${numero} · ${titre}`,
  phraseDeLaVideoIa: (etoiles) => `Una scena intera, dalla consegna all’immagine, con vere risposte dell’IA. Il tutto per dieci stelle: ${etoiles} sono in regalo all’iscrizione.`,
  questionsFrequentes: "Domande frequenti",
  questions,
  liens: { guide: "Leggi la guida", exemple: "Leggi un esempio", seul: "Scrivere un librogame da soli", ressources: "Vedi i documenti da stampare", langues: "Scrivere in un’altra lingua" },
  plusLoin: "Per approfondire",
  leGuide: "La guida",
  leGuidePour: "Scrivere un librogame in classe, dalla lettura alla stampa.",
  ressources: "Risorse",
  ressourcesPour: "Lezioni, schede e cartelloni da stampare.",
  documents: "Documenti per la scuola",
  lettre: "Lettera alle famiglie e autorizzazione",
  lettrePour: "Da far firmare prima di stampare il libro o di proporlo alla biblioteca.",
  ecrire: "Scrivi al creatore del sito",
  support: "Once Upon a Classroom è fatto da un insegnante che ha la sua classe: la risposta può richiedere qualche giorno.",
};
