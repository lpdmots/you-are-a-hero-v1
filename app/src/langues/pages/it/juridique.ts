import { EDITEUR, type Document, type Modele } from "@/domaine/textes-publics";
import type { PagesPubliques } from "../fr";

/**
 * Les textes juridiques et les modèles à télécharger, en italien (F14, « Textes juridiques » ; F16.9) : une traduction
 * sous le droit français, dont la version française fait foi.
 */
const CONTACT = "contact@onceuponaclassroom.com";
const SITE = "onceuponaclassroom.com";
/** Le nom de l'éditeur sans sa qualité, qui s'explique en italien */
const NOM = EDITEUR.nom.split(",")[0];
const QUI = `${NOM}, imprenditore individuale (${EDITEUR.nom.split(", ")[1]})`;
const IVA = `IVA non applicabile secondo la legge francese (${EDITEUR.tva})`;
const MAJ = "21 ottobre 2026";

const SUPPORT = "Once Upon a Classroom è fatto da un insegnante che ha la sua classe: la risposta può richiedere qualche giorno.";

const conditions: Document = {
  titre: "Condizioni d’uso",
  chapeau: "Che cosa puoi aspettarti da Once Upon a Classroom, e che cosa lo strumento si aspetta da te.",
  misAJour: "8 novembre 2026",
  misAJourSiLivrePayant: "4 dicembre 2026",
  misAJourSiMarchand: "29 novembre 2026",
  sections: [
    {
      titre: "Il servizio",
      paragraphes: [
        "Once Upon a Classroom è uno strumento online per scrivere un libro, da soli o con la propria classe: preparare la storia, far scrivere gli alunni, rileggere, comporre il libro, stamparlo e condividerlo.",
        `È pubblicato e venduto da ${QUI}, ${EDITEUR.adresse}, SIRET (numero d’impresa francese) ${EDITEUR.siret}; i suoi recapiti sono nelle note legali.`,
      ],
      siLivreGratuit: [
        "Lo strumento è gratuito, senza limiti di scene né di immagini. Gli aiuti dell’intelligenza artificiale, facoltativi, si usano con delle stelle: un nuovo account ne riceve alcune per provare, e si possono acquistare ricariche di stelle.",
        "In seguito l’editore potrà aggiungere una formula a pagamento, facoltativa, per i nuovi libri.",
      ],
      siLivrePayant: [
        "Lo strumento è gratuito fino a 40 scene e 10 immagini per libro. Un pass, pagato una sola volta per un libro, toglie questi limiti per quel libro e comprende delle stelle. Gli aiuti dell’intelligenza artificiale, facoltativi, si usano con delle stelle: un nuovo account ne riceve alcune per provare, e si possono acquistare ricariche di stelle.",
      ],
    },
    {
      titre: "Il tuo account",
      paragraphes: [
        "L’account è di un adulto, insegnante o autore. Tieni la password per te; quello che si fa con il tuo account si considera fatto da te.",
        "Gli alunni non hanno un account: entrano nella classe che apri su un computer, con un codice che dai loro.",
      ],
    },
    {
      titre: "I tuoi contenuti",
      paragraphes: [
        "I testi, le immagini e i libri restano dei loro autori. Dai all’editore soltanto il diritto di conservarli, di mostrarli e di comporli per te, finché esiste il tuo account.",
        "Sei responsabile di quello che tu e i tuoi alunni pubblicate o conservate con lo strumento. Prima di proporre un libro alla biblioteca del sito, fai firmare l’autorizzazione alla diffusione ai rappresentanti legali degli alunni: un modello è fornito nella pagina Aiuto.",
      ],
    },
    {
      titre: "Che cosa è vietato",
      paragraphes: [
        "– contenuti illeciti, d’odio, violenti o pornografici, o che ledono la vita privata o i diritti altrui;",
        "– dati sensibili sugli alunni (salute, religione, situazione familiare…): lo strumento non ne ha bisogno;",
        "– ogni tentativo di entrare nell’account o nella classe di un altro, o di disturbare il servizio.",
      ],
    },
    {
      titre: "Segnalare un libro e ritirarlo",
      paragraphes: [
        "Un libro della biblioteca si segnala con «Segnala questo libro», nella sua presentazione: il motivo, il punto se è noto, un messaggio e un indirizzo per la risposta. Chi scrive riceve una conferma; il libro resta pubblicato fino alla decisione dell’editore.",
        `Per un altro libro condiviso, scrivi a ${CONTACT}, con il suo link.`,
        "L’editore può ritirare un libro segnalato: non si legge più, e l’adulto che l’ha condiviso o proposto ne riceve il motivo via email. Il suo progetto non cambia.",
      ],
    },
    {
      titre: "La biblioteca del sito",
      paragraphes: [
        "Un libro finito può essere proposto alla biblioteca del sito, dove tutti lo leggono, senza account. L’editore lo rilegge prima di pubblicarlo, con l’aiuto di un’intelligenza artificiale; può rifiutarlo, dicendo perché.",
        "Proponendo un libro, permetti all’editore di mostrarlo pubblicamente e gratuitamente finché è nella biblioteca. Dichiari di avere l’autorizzazione scritta dei rappresentanti legali di ogni alunno di cui vi compare un testo o un disegno o, per un libro tuo, di esserne l’autore e di avere i diritti sulle sue immagini.",
        "Puoi toglierlo dalla biblioteca in qualsiasi momento; anche l’editore, dicendoti perché.",
      ],
    },
    {
      titre: "Gli aiuti dell’intelligenza artificiale",
      paragraphes: [
        "Gli aiuti propongono; tu decidi. Quello che scrivono può essere sbagliato: rileggi prima di tenerlo. Si spengono tutti da «Il mio account».",
        "Quello che ricevono viene inviato ai loro fornitori, Anthropic e OpenAI, negli Stati Uniti; mai il nome né il cognome di un alunno. L’elenco è nella pagina «Privacy». Ogni aiuto consuma stelle in base al suo costo; un aiuto non riuscito non ne consuma.",
        "Un’immagine creata dall’IA che non mostra nessun personaggio, un luogo o un ambiente, può entrare nella biblioteca di immagini, dove ogni insegnante iscritto può sceglierla per i suoi progetti. L’editore rivede ogni immagine prima di pubblicarla. Puoi rifiutarlo da «Il mio account». Un’immagine pubblicata resta nella biblioteca, anche se elimini il tuo account; scrivi al creatore del sito per farla togliere.",
      ],
    },
    {
      titre: "Il pagamento",
      paragraphes: [
        `I prezzi sono in euro, senza IVA: ${IVA}.`,
        "Si paga con carta, sulla pagina di pagamento di Stripe; l’editore non vede mai il numero della carta. A ogni pagamento viene inviata una fattura.",
        "Il pass e le stelle danno un accesso immediato: pagando, chiedi questo accesso immediato e rinunci al tuo diritto di recesso, come la pagina di pagamento ti fa confermare.",
        "Il pass vale per il libro per cui è acquistato, finché esiste l’account; non scade e non si rinnova.",
      ],
      siMarchand: [
        "In alcuni paesi fuori dall’Unione europea, la vendita è fatta da Link, un servizio di Stripe, secondo le sue condizioni: si occupa delle tasse del paese, invia la fattura e può mostrare il prezzo nella tua valuta. La pagina di pagamento lo dice.",
      ],
    },
    {
      titre: "Disponibilità",
      paragraphes: [
        "L’editore fa del suo meglio perché lo strumento funzioni e niente vada perso: il database e le immagini vengono salvati ogni notte. Non può promettere che non ci sarà mai un guasto. Stampa o salva il PDF dei tuoi libri finiti.",
      ],
    },
    {
      titre: "Eliminare",
      paragraphes: [
        "Puoi eliminare il tuo account in qualsiasi momento da «Il mio account»: tutto il suo contenuto viene cancellato subito, e i suoi libri condivisi non si leggono più.",
        "Un account a cui nessuno accede da cinque anni riceve un’email; senza accesso entro trenta giorni, viene eliminato allo stesso modo.",
      ],
    },
    {
      titre: "Legge applicabile e contatto",
      paragraphes: [
        "Queste condizioni sono soggette alla legge francese. Possono cambiare; la data di aggiornamento è in cima a questa pagina.",
        `Per qualsiasi domanda: ${CONTACT}. ${SUPPORT}`,
      ],
    },
  ],
};

/** Ce qui part à l'IA, aide par aide (F13, « Ce qui est transmis »). */
const TRANSMIS = [
  "– la correzione: i capoversi della scena, la sua consegna, i nomi dei personaggi e degli oggetti della storia;",
  "– la consegna, le idee per le scelte, la preparazione, le parti e i capitoli, i titoli: quello che l’adulto ha scritto per preparare la storia, e i titoli e le consegne delle scene;",
  "– la scrittura di una scena vuota: la sua consegna, il suo titolo e la fine delle scene che vi portano;",
  "– le immagini: l’idea di illustrazione, il testo della scena, lo stile scelto, la descrizione e il ritratto dei personaggi;",
  "– la copertina: che cosa mostra, lo stile, i ritratti dei personaggi nominati, e i testi che l’adulto spunta per scriverceli sopra, riga della classe compresa se la spunta;",
  "– la biblioteca di immagini: la miniatura di un’immagine accettata dall’editore, per ricavarne le parole chiave;",
  "– la biblioteca dei libri: la presentazione di un libro proposto, a partire dalla preparazione e dal suo inizio; poi, per l’editore, il libro proposto per intero, testi e immagini, copertina compresa con i testi richiesti per essa, senza la pagina degli autori né la riga del frontespizio.",
];

const confidentialite: Document = {
  titre: "Privacy",
  chapeau: "Che cosa viene conservato, dove, per quanto tempo, che cosa viene inviato all’IA, e come eliminare tutto.",
  misAJour: "29 novembre 2026",
  sections: [
    {
      titre: "Chi fa che cosa",
      paragraphes: [
        `Il sito è pubblicato da ${QUI} (${CONTACT}).`,
        "Quando un insegnante usa lo strumento con la sua classe, il titolare del trattamento dei dati degli alunni è la scuola o l’autorità da cui dipende; l’editore agisce per suo conto, come responsabile del trattamento. Nell’aiuto si scarica un contratto tipo, per la scuola che lo chiede.",
      ],
    },
    {
      titre: "Che cosa viene conservato",
      paragraphes: [
        "– per l’adulto: il suo indirizzo email, il nome che mostra agli alunni, le sue impostazioni;",
        "– per una classe: il suo nome e il suo anno, il nome di ogni alunno e, se viene indicato, il cognome; i codici degli alunni e la password della classe, cifrati;",
        "– le storie: testi, consegne, osservazioni dell’insegnante, immagini importate o create, libri composti e condivisi;",
        "– un registro delle richieste agli aiuti IA, senza il loro contenuto: la data, l’aiuto, il suo costo;",
        "– un registro delle dettature: la data e la durata di ciascuna, né l’audio né il testo ascoltato;",
        "– per un acquisto: che cosa è stato acquistato, l’importo, la data e il paese dell’acquirente; il pagamento si fa su Stripe, che conserva i dati della carta;",
        "– per una segnalazione di un libro della biblioteca: il motivo, il messaggio e l’indirizzo email di chi la invia, per rispondergli.",
      ],
    },
    {
      titre: "Dove",
      paragraphes: [
        "– Vercel (il sito e la misurazione delle visite) e Supabase (il database e le immagini), in Europa, a Parigi;",
        "– Amazon Web Services, a Parigi: il backup di ogni notte e l’invio delle email;",
        "– Anthropic e OpenAI, negli Stati Uniti: gli aiuti IA, solo quando l’adulto ne chiede uno;",
        "– ElevenLabs, negli Stati Uniti: la dettatura, solo quando l’adulto detta; l’audio viene inviato per essere trascritto, e lo strumento non lo conserva;",
        "– Stripe: il pagamento, solo quando l’adulto acquista.",
      ],
      siMarchand: ["– Link, un servizio di Stripe: la vendita e la sua fattura, in alcuni paesi fuori dall’Unione europea."],
    },
    {
      titre: "Che cosa viene inviato all’IA",
      paragraphes: [
        "Solo quando l’adulto chiede un aiuto, e solo quello che serve:",
        ...TRANSMIS,
        "Non vengono mai inviati: il nome o il cognome di un alunno, la classe, la scuola, il nome dell’adulto (salvo quello che spunta per la sua copertina), le osservazioni, gli incoraggiamenti, i codici. Gli alunni non hanno accesso a nessun aiuto IA.",
        "Il testo di una scena inviato per la correzione può contenere il nome di un compagno, se l’alunno l’ha scritto nella sua storia: l’insegnante lo vede prima di chiedere l’aiuto.",
        "Questi fornitori non usano quello che ricevono così per addestrare i loro modelli, secondo le loro condizioni d’uso dell’API, e lo conservano solo per il tempo necessario a controllare gli abusi.",
      ],
    },
    {
      titre: "Per quanto tempo",
      paragraphes: [
        "Tutto è conservato finché esiste l’account, e niente si cancella da solo, salvo un account a cui nessuno accede da cinque anni: riceve un’email, poi viene eliminato trenta giorni dopo, se nel frattempo nessuno accede.",
        "I backup notturni sono conservati novanta giorni, poi si cancellano da soli.",
      ],
    },
    {
      titre: "Misurazione delle visite, senza pubblicità",
      paragraphes: [
        "Sulla pagina iniziale, la biblioteca, l’aiuto, questi testi e le pagine di accesso dell’adulto, Vercel conta le pagine viste e la velocità di visualizzazione, senza cookie e senza riconoscere un visitatore da un giorno all’altro. Conta anche, senza nome né indirizzo, gli account e i progetti creati, e gli acquisti.",
        "Niente viene misurato nello spazio degli alunni, nello strumento dell’adulto né nei libri letti online. Nessuna pubblicità, nessuna rivendita di dati.",
      ],
    },
    {
      titre: "I cookie",
      paragraphes: [
        "Il sito usa solo cookie necessari, senza chiedere il consenso:",
        "– l’accesso dell’adulto;",
        "– sul computer di una classe, la classe aperta, e il conteggio dei codici sbagliati, che blocca i tentativi a caso;",
        "– le schermate di aiuto già viste.",
        "Il browser conserva anche, senza cookie e senza inviare nulla, a che punto è arrivato un lettore e alcune impostazioni di visualizzazione.",
        "Nella biblioteca, perché un lettore dia un solo cuore a un libro e possa toglierlo, il suo browser conserva un identificativo estratto a caso, che non dice nulla di lui; il sito ne conserva solo un’impronta, insieme a quella dell’indirizzo di rete, che serve soltanto a limitare i cuori di uno stesso indirizzo nella giornata.",
      ],
    },
    {
      titre: "Eliminazione e diritti",
      paragraphes: [
        "L’adulto elimina una scena o un capitolo (cestino, poi «Elimina definitivamente»), una classe passata e i suoi alunni, o tutto il suo account, dallo strumento, senza chiedere niente a nessuno.",
        `Per esercitare i tuoi diritti di accesso, di rettifica o di cancellazione, o per qualsiasi domanda: ${CONTACT}. Puoi anche rivolgerti all’autorità francese per la protezione dei dati, la CNIL (cnil.fr), o all’autorità del tuo paese.`,
      ],
    },
  ],
};

const mentions: Document = {
  titre: "Note legali",
  chapeau: "Chi pubblica questo sito, e chi lo ospita.",
  misAJour: MAJ,
  sections: [
    {
      titre: "Edizione",
      paragraphes: [
        `Il sito ${SITE} (in francese «Il était une classe», ${EDITEUR.site}) è pubblicato da ${QUI}, che ne è il direttore responsabile.`,
        `Indirizzo: ${EDITEUR.adresse}. SIRET (numero d’impresa francese): ${EDITEUR.siret}. ${IVA}.`,
        `Contatto: ${CONTACT}, telefono ${EDITEUR.telephone}.`,
      ],
    },
    {
      titre: "Hosting",
      paragraphes: [
        "Il sito è ospitato da Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, Stati Uniti (vercel.com), nella sua regione di Parigi.",
        "Il database e le immagini sono ospitati da Supabase Inc. (supabase.com), nella sua regione di Parigi.",
      ],
    },
    {
      titre: "Marchi e licenze",
      paragraphes: ["La vista «Percorsi» usa la libreria React Flow (reactflow.dev), con licenza MIT."],
    },
  ],
};

const modeles: Modele[] = [
  {
    cle: "information-des-familles",
    nom: "Informazioni per le famiglie",
    pour: "Da dare alle famiglie all’inizio del progetto: che cos’è lo strumento, che cosa viene conservato, che cosa viene inviato all’IA.",
    document: {
      titre: "Informazioni per le famiglie",
      chapeau: "La classe scrive un libro con lo strumento Once Upon a Classroom",
      misAJour: MAJ,
      sections: [
        {
          titre: "Lo strumento",
          paragraphes: [
            "Once Upon a Classroom è un sito dove la classe scrive insieme un libro: l’insegnante prepara la storia, ogni alunno scrive delle scene, la classe rilegge, poi il libro viene stampato e, con il vostro accordo, condiviso.",
            "Gli alunni non hanno un account né un indirizzo email: entrano nella classe aperta su un computer della scuola, scegliendo il proprio nome e digitando un codice di quattro cifre.",
          ],
        },
        {
          titre: "Che cosa viene conservato",
          paragraphes: [
            "Il nome di vostro figlio o di vostra figlia (e il cognome, se l’insegnante lo indica per distinguere due nomi uguali), il suo codice cifrato e i testi che scrive. Nient’altro: né data di nascita, né indirizzo, né foto.",
            "I dati sono ospitati in Europa, a Parigi. Sono conservati finché l’insegnante conserva la classe; l’insegnante può eliminarli in qualsiasi momento.",
          ],
        },
        {
          titre: "L’intelligenza artificiale",
          paragraphes: [
            "L’insegnante può farsi aiutare da un’intelligenza artificiale, per esempio per correggere un testo o proporre un’illustrazione. Gli alunni non la usano. Quello che le viene inviato non contiene mai il nome né il cognome di un alunno.",
          ],
        },
        {
          titre: "I vostri diritti",
          paragraphes: [
            `Per qualsiasi domanda, o per chiedere l’accesso ai dati di vostro figlio o di vostra figlia o la loro cancellazione, rivolgetevi all’insegnante o alla scuola. La pagina «Privacy» del sito ${SITE} spiega tutto nel dettaglio.`,
          ],
        },
      ],
    },
  },
  {
    cle: "contrat-de-sous-traitance",
    nom: "Contratto tipo sul trattamento dei dati",
    pour: "Per la scuola o l’autorità che lo chiede: gli impegni dell’editore sui dati degli alunni.",
    document: {
      titre: "Contratto sul trattamento dei dati personali (modello)",
      chapeau: "Articolo 28 del Regolamento generale sulla protezione dei dati",
      misAJour: MAJ,
      sections: [
        {
          titre: "Le parti",
          paragraphes: [
            "Il titolare del trattamento: ……………………………………………… (la scuola o l’autorità da cui dipende), rappresentato da ………………………………, di seguito «il titolare».",
            `Il responsabile del trattamento: ${QUI}, ${EDITEUR.adresse}, SIRET ${EDITEUR.siret}, editore del sito ${SITE}, ${CONTACT}, di seguito «l’editore».`,
          ],
        },
        {
          titre: "Oggetto",
          paragraphes: [
            "L’editore fornisce lo strumento Once Upon a Classroom, che permette a un insegnante di far scrivere un libro alla sua classe. Tratta per conto del titolare i dati degli alunni che l’insegnante vi inserisce, per la sola durata dell’uso.",
          ],
        },
        {
          titre: "I dati e le persone",
          paragraphes: [
            "Alunni: nome, cognome facoltativo, codice di accesso cifrato, testi scritti. Insegnante: indirizzo email, nome mostrato. Nessun dato sensibile viene richiesto.",
          ],
        },
        {
          titre: "Gli impegni dell’editore",
          paragraphes: [
            "– trattare i dati solo per fornire lo strumento, su istruzione dell’insegnante;",
            "– mantenere la riservatezza dei dati; solo l’editore vi ha accesso, per la manutenzione;",
            "– ospitarli in Europa, a Parigi (Supabase, Vercel, Amazon Web Services); non inviare agli aiuti IA (Anthropic, OpenAI, negli Stati Uniti), su richiesta dell’insegnante, nessun nome né cognome di alunno; inviare alla dettatura (ElevenLabs, negli Stati Uniti) solo l’audio che l’insegnante registra quando detta, senza conservarlo;",
            "– proteggere gli accessi: codici e password cifrati, connessioni cifrate, backup ogni notte, conservato novanta giorni;",
            "– aiutare il titolare a rispondere alle richieste di esercizio dei diritti;",
            "– avvisare il titolare senza ingiustificato ritardo di ogni violazione dei dati di cui viene a conoscenza;",
            "– cancellare i dati alla fine dell’uso: l’insegnante li elimina da sé dallo strumento, oppure lo fa l’editore su richiesta;",
            "– tenere a disposizione del titolare le informazioni necessarie per dimostrare il rispetto di questi obblighi.",
          ],
        },
        {
          titre: "Altri responsabili del trattamento",
          paragraphes: [
            "Vercel (hosting del sito), Supabase (database e immagini), Amazon Web Services (backup ed email), Anthropic e OpenAI (aiuti IA, su richiesta), ElevenLabs (dettatura dell’insegnante, su richiesta), Stripe (pagamento, senza dati di alunni). L’editore informa il titolare di ogni cambiamento.",
          ],
        },
        {
          titre: "Firme",
          paragraphes: ["Fatto a ……………………, il ……………………", "Per il titolare:                              Per l’editore:"],
        },
      ],
    },
  },
];

export const juridique: PagesPubliques["juridique"] = {
  conditions,
  confidentialite,
  mentions,
  modeles,
  faitFoi: { avant: "Questa è una traduzione; fa fede ", lien: "la versione francese", apres: "." },
  telecharger: "Scarica il modello",
  telechargerAide: "Un file che si apre in Word o LibreOffice, per completarlo.",
  retourAide: "Torna all’aiuto",
};
