import type { PagesPubliques } from "../fr";

/** Le guide en italien (F14-AC52, AC53 ; F16, lot 8) : son texte, adapté à l'école italienne, et ce qui l'entoure. */
export const guide: PagesPubliques["guide"] = {
  description: "Il metodo di un maestro di scuola primaria, in 15 domande, per scrivere un librogame in classe: storia, scelte, percorsi, stampa.",
  metier: "Maestro francese di scuola primaria",
  sujets: ["Librogame", "Libro-gioco", "Scrittura collaborativa in classe"],
  imageDePartage: "«Le labyrinthe oublié» aperto sulla sua scheda d’avventura, accanto a «Électro Nick»: due librogame scritti da una classe e stampati.",
  texte: {
    titre: "Come scrivere un librogame in classe",
    definition:
      "Un librogame, o libro-gioco, è un racconto diviso in scene numerate in cui il lettore sceglie come proseguire: alla fine di una scena va al numero della sua scelta. Si parla anche di storia interattiva o di racconto a bivi. Scriverlo con la classe significa inventare insieme l’avventura, poi dividersi la scrittura delle scene, che l’insegnante collega in un solo libro.",
    auteur: "Di Nicolas Coussot, maestro francese di scuola primaria, sei anni di librogame con la sua classe.",
    avantDeCommencer:
      "Questa guida raccoglie quello che ho imparato in sei anni di librogame con i miei alunni: quello che è riuscito e quello che ho sbagliato. Non sono regole: ogni classe è diversa, e troverai di certo altri modi di procedere. Prendi quello che ti serve. Le lezioni, le schede e i cartelloni da stampare sono nella pagina [Risorse](/ressources). La maggior parte delle domande vale anche per una storia classica (→ histoire-classique).",
    enBref: [
      { chiffre: "1-3 mesi", texte: "di scrittura con la classe: da sei a quattordici settimane per un primo libro, tre mesi per un libro lungo.", partie: 11 },
      { chiffre: "20 ore", texte: "di lavoro per te su un libro lungo: preparare la struttura del libro e le consegne, rileggere, aggiungere le illustrazioni; non solo correggere testi.", partie: 11 },
      { chiffre: "4 fasi", texte: "per portare avanti il progetto: scoprire il genere, preparare la storia, scrivere e rileggere, realizzare il libro.", partie: 11 },
      { chiffre: "80 scene", texte: "per un primo libro, cioè una ventina di ostacoli: più o meno uno per alunno.", partie: 6 },
      { chiffre: "10 €", texte: "circa per una copia a colori di un libro di media lunghezza, con una trentina di immagini (nel 2026). Decidi prima il formato: il prezzo sale in fretta.", partie: 12 },
    ],
    lectures: [
      "**Un progetto vissuto in classe.** [Scrivere un libro-gioco in classe](https://italianoascuola.unibo.it/article/view/14873): Linda De Siena racconta, sulla rivista «Italiano a scuola», un’esperienza di scrittura collaborativa alla secondaria di primo grado.",
      "**Un laboratorio pronto.** [La storia si fa con i se](https://it.pearson.com/content/dam/region-core/italy/pearson-italy/pdf/italiano/ITALY%20-%20AREE%20DISCIPLINARI%20-%20ITALIANO%20-%20Folio.net%20-%20Anno1n1%20-%20PDF%20-%20la%20storia%20si%20fa%20con%20i%20se.pdf) (Jacopo Ciravegna, Pearson): un racconto a bivi scritto in gruppo, dallo schema ad albero alla revisione; pensato per la secondaria, si adatta a una quinta.",
      "**Storie a bivi sullo schermo.** [Progetto GaLe](https://progettogale.it/): percorsi per la primaria e la secondaria, e un manuale per creare storie-gioco con Twine.",
      "**Scrivere in tanti.** [Redigere un testo a 40 mani](https://www.focusjunior.it/focus-scuola/scrivere-un-testo-40-mani/) (Focus Junior): i vantaggi della scrittura collettiva, e attività da provare, utili anche per una storia classica.",
    ],
    fin: {
      titre: "Il seguito lo scrivi tu",
      texte: "Prima sfoglia con la classe qualche libro già fatto: spesso è quello che la convince a scrivere il suo.",
    },
    plusLoin: [
      { libelle: "I documenti da stampare", adresse: "/ressources" },
      { libelle: "La biblioteca", adresse: "/bibliotheque" },
      { libelle: "Prova Once Upon a Classroom", adresse: "/" },
    ],
    parties: [
      {
        numero: 1,
        titre: "Perché scrivere un librogame con la classe?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: null,
            texte:
              "Scrivere un librogame fa venire voglia di scrivere a tutta la classe, alunni in difficoltà compresi: ciascuno scrive qualche scena di un’avventura comune, alla quale altri giocheranno, e alla fine la classe ha un vero libro.",
          },
          {
            sorte: "paragraphe",
            tete: "È un libro! Uno vero.",
            texte:
              "Per molti bambini scrivere un libro è una cosa da scrittori. Ma la classe ha il vantaggio del numero. Ciascuno porta le sue idee e scrive qualche scena. Messi uno dopo l’altro, tutti questi piccoli testi diventano una storia completa, ben più ambiziosa di quella che un alunno avrebbe potuto creare da solo. Gli alunni in difficoltà scrivono volentieri e ne sono fieri quanto gli altri. E alla fine del progetto ciascuno tiene in mano un vero libro, con il suo nome dentro.",
          },
          {
            sorte: "classe",
            texte:
              "All’inizio le nostre storie si giocavano solo sullo schermo. Ma l’indirizzo finiva dimenticato, e la storia con lui. Così ho voluto stamparle, perché ogni alunno tornasse a casa con un libro da tenere, da mostrare e da condividere.",
          },
          {
            sorte: "paragraphe",
            tete: "È un gioco!",
            texte:
              "Inventare passaggi segreti, tendere trappole ai lettori, immaginare scelte difficili e finali a sorpresa… Gli alunni creano un’avventura in cui altri giocheranno. E se un percorso non porta da nessuna parte, il lettore resta bloccato: si rimette mano al testo senza protestare. La voglia di scoprire i capitoli dei compagni dà una buona ragione per andare avanti, una lezione dopo l’altra.",
          },
          {
            sorte: "classe",
            texte: "So che un progetto funziona quando:",
            elements: [
              "si scrive per due ore di fila senza che nessuno chieda di smettere;",
              "si alzano tutte le mani quando propongo di continuare nelle APC (in Francia, ore di aiuto in piccoli gruppi, fuori dall’orario di classe);",
              "i più veloci offrono il loro aiuto a chi fatica a finire il capitolo, invece di considerare chiuso il loro lavoro;",
              "l’anno dopo, alcuni alunni mostrano con orgoglio il loro libro ai nuovi insegnanti.",
            ],
          },
          {
            sorte: "paragraphe",
            tete: "E le Indicazioni nazionali?",
            texte:
              "Nell’anno 2026/2027 le classi dalla seconda alla quinta seguono ancora le [Indicazioni del 2012](https://www.mim.gov.it/documents/20182/51310/DM+254_2012.pdf): entro la fine della primaria l’alunno raccoglie le idee e pianifica la traccia di un racconto, scrive racconti e testi creativi a partire da modelli, rielabora testi anche con la videoscrittura e realizza testi collettivi su esperienze scolastiche e argomenti di studio. Le [nuove Indicazioni](https://www.mim.gov.it/documents/20182/10554370/curricolo_web.pdf/) (decreto 221 del 2025), che partono dalla classe prima, chiedono al termine della quinta di rivedere e correggere i propri testi e di saper collaborare a testi scritti a più mani. Un librogame allena queste capacità dentro una storia, e fa lavorare su:",
          },
          {
            sorte: "liste",
            elements: [
              "la costruzione del racconto e le conseguenze di ogni scelta, da prevedere prima;",
              "la coerenza tra personaggi, luoghi ed eventi;",
              "il lessico, la sintassi e l’ortografia, attraverso la riscrittura;",
              "la cooperazione, nel confronto tra le idee per costruire una storia comune.",
            ],
          },
        ],
      },
      {
        numero: 2,
        titre: "Da che età?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: null,
            texte:
              "Dai 6 anni, in prima, con l’adulto che scrive sotto dettatura o con scene scritte in piccoli gruppi; dagli 8 anni, in terza, ogni alunno scrive le proprie scene. Non è tanto questione di età quanto di autonomia nella scrittura. A tutti i livelli la classe immagina il mondo, inventa la storia e decide le scelte; cambia solo il modo di scrivere: dettato all’adulto, piccoli gruppi o scrittura autonoma.",
          },
          {
            sorte: "liste",
            elements: [
              "**Classi 1ª e 2ª · 6-8 anni** — *Scrivere con l’adulto.* La classe costruisce il canovaccio della storia, tu scrivi alla lavagna; le scene si scrivono in piccoli gruppi, con il tuo aiuto, oppure ciascuno riempie uno spazio lasciato nel canovaccio, più o meno grande in base al suo livello. I più autonomi scrivono qualche frase da soli, con un glossario della storia: personaggi, luoghi, oggetti, parole utili. Un’avventura breve, con scelte semplici.",
              "**Classi 3ª-5ª · 8-11 anni** — *Ciascuno scrive le sue scene.* Ogni alunno scrive le proprie scene, con più o meno aiuto a seconda dell’autonomia. Con una classe abituata, il libro può arrivare a due o trecento scene, con oggetti, punti da contare, a volte un dado (→ objets).",
              "**Secondaria di primo grado · 11-14 anni** — *Costruire anche i percorsi.* Gli alunni immaginano i bivi del loro capitolo, organizzano i finali e verificano che tutti i percorsi portino da qualche parte.",
            ],
          },
          {
            sorte: "paragraphe",
            tete: "Una pluriclasse, un solo libro.",
            texte:
              "I più autonomi scrivono capitoli più lunghi o le scene delicate, gli altri scene più brevi, con più aiuto. I capitoli non devono essere tutti della stessa lunghezza.",
          },
          {
            sorte: "paragraphe",
            tete: "Un ultimo consiglio.",
            texte: "A qualsiasi età, è meglio portare a termine un primo libro con scelte semplici che perdersi in una storia troppo ambiziosa: con il prossimo oserete di più.",
          },
        ],
      },
      {
        numero: 3,
        titre: "Da dove cominciare?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Giocate insieme.",
            texte:
              "Leggi qualche librogame ad alta voce e a ogni scelta fai votare la classe; rigiocatene alcuni per esplorare altre strade. Per ora si gioca senza analizzare. Parti da libri molto semplici, poi passa a regole più ricche, con oggetti, enigmi o trappole. In Italia, per esempio, *Librogame Basket – Tutti a canestro!* di Luca Tebaldi (Edizioni EL) si rivolge a lettori dagli 8 anni.",
          },
          {
            sorte: "paragraphe",
            tete: "Poi smontate il meccanismo.",
            texte:
              "In un’altra lezione, riprendete un libro semplice: dove i percorsi si separano e si ricongiungono, come funzionano gli oggetti, dove portano le scelte. Confrontate i tipi di scelte incontrati. Chiedi alla classe che cosa le è piaciuto e che cosa non vuole nel suo libro: questo elenco le servirà per fissare le sue regole. Una [scheda di ricerca e due lezioni da stampare](/ressources#decouvrir-le-genre) accompagnano questo lavoro.",
          },
          {
            sorte: "paragraphe",
            tete: "Mostra che è possibile.",
            texte:
              "Un libro scritto da un’altra classe ne è la prova: sfogliatelo insieme. Se non ne hai ancora uno, la biblioteca di Once Upon a Classroom ne propone da vedere online, per ora in francese.",
          },
          {
            sorte: "paragraphe",
            tete: "Decidi il ritmo.",
            texte: "Due lezioni a settimana mantengono il filo della storia. Decidi anche come recuperare i ritardi: fogli da finire a casa, momenti in piccolo gruppo (→ temps).",
          },
          {
            sorte: "classe",
            texte:
              "Comincio con [*Ma première aventure*](https://ma-premiere-aventure.fr/) («La mia prima avventura», Game Flow), poi [*Tu es le héros*](https://www.editions-larousse.fr/livres-tu-es-le-heros/) («Sei tu l’eroe», Larousse Jeunesse), dalle regole più complesse: sono libri francesi. Poi studiamo come sono costruiti e i diversi tipi di scelte. Anche i libri delle mie classi precedenti fanno da modello.",
          },
        ],
      },
      {
        numero: 4,
        titre: "Come inventare insieme la storia?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Costruite la storia a tappe:",
            texte:
              "il mondo, i personaggi e l’eroe, la sua missione, poi le grandi tappe dell’avventura. A ogni tappa gli alunni propongono le loro idee, tu le raggruppi alla lavagna, poi la classe discute e, se serve, vota. Sei tu a decidere quando due idee non stanno insieme. Tieni le decisioni appese in aula per tutto il progetto. Le idee scartate potranno sempre servire per inventare un luogo, un personaggio o un ostacolo.",
          },
          {
            sorte: "paragraphe",
            tete: "Fissa la sfida, non tutte le soluzioni.",
            texte:
              "Decidete il problema dell’eroe e, a grandi linee, il modo di risolverlo. Poi una domanda farà nascere gli ostacoli: che cosa potrebbe impedirgli di riuscire? Lascia agli alunni la libertà di immaginare gli incontri, le deviazioni e le soluzioni inattese. Il finale vero e proprio può aspettare.",
          },
          {
            sorte: "paragraphe",
            tete: "Tieni qualche sorpresa.",
            texte:
              "Scrivi tu alcune scene che gli alunni scopriranno più tardi: una missione secondaria, un segreto, un colpo di scena. Anche conoscendo la storia a grandi linee, avranno il piacere di farsi sorprendere.",
          },
          {
            sorte: "classe",
            texte:
              "In «Électro Nick» ero l’unico a sapere come sconfiggere il cattivo. In «Le labyrinthe oublié» («Il labirinto dimenticato») avevo scritto una missione secondaria.",
          },
          {
            sorte: "paragraphe",
            tete: "Decidete le regole comuni.",
            texte:
              "Un eroe o più di uno? In quale persona e in quale tempo raccontare? Il «tu» e il presente funzionano bene alla primaria; l’importante è mantenerli in tutto il libro. Decidete anche come si può fallire: per un brutto finale non serve la violenza, basta perdersi, non fare in tempo o tornare a mani vuote.",
          },
          {
            sorte: "paragraphe",
            tete: "Dividete l’avventura, poi affida i capitoli.",
            texte:
              "Definite insieme le grandi parti e i capitoli che le compongono; ogni capitolo è fatto di scene, i paragrafi numerati del libro. Ogni alunno sceglie poi un capitolo, che l’abbia proposto lui o no, da solo o in coppia, e ne diventa responsabile: ne immagina gli ostacoli e il modo di superarli (→ repartir).",
          },
          {
            sorte: "paragraphe",
            tete: "E la prima scena?",
            texte: "Immaginate insieme la situazione di partenza, poi affidane la scrittura più tardi a un alunno che scrive bene, quando il resto della storia ha preso forma.",
          },
        ],
      },
      {
        numero: 5,
        titre: "Come dividere la scrittura tra gli alunni?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Un alunno per capitolo, se possibile.",
            texte:
              "Ciascuno diventa responsabile del suo capitolo e tiene segrete le sue scene, per non rovinare la scoperta del libro. Se serve, due o tre alunni si dividono un capitolo, e ciascuno scrive le proprie scene.",
          },
          {
            sorte: "paragraphe",
            tete: "Fissate le entrate e le uscite.",
            texte:
              "Definite insieme da dove arriva l’eroe e da dove deve ripartire. L’alunno conosce le informazioni necessarie ai passaggi da un capitolo all’altro, ma resta libero di inventare che cosa succede in mezzo.",
          },
          {
            sorte: "paragraphe",
            tete: "Preparate gli ostacoli e le scelte.",
            texte:
              "Tre ostacoli sono un buon punto di partenza, anche se poi se ne tengono solo due. Per ciascuno l’alunno immagina più scelte e le loro conseguenze. Elenco, disegno o schema: sceglie il metodo che gli va meglio (→ choix).",
          },
          {
            sorte: "paragraphe",
            tete: "Una consegna e una lista di controllo per ogni scena.",
            texte: "La consegna riassume che cosa deve succedere; la lista aiuta l’alunno a controllare gli elementi di scrittura richiesti. La lezione [*Scrivere una scena*](/ressources#lecon-3-scene) gli mostra come costruirla.",
          },
          {
            sorte: "exemple",
            titre: "L’incontro nella foresta.",
            texte: "Consegna: L’eroe incontra un personaggio misterioso che gli offre il suo aiuto.",
            rappel: "Ho pensato a:",
            elements: ["Descrivere il personaggio.", "Scrivere un breve dialogo.", "Mostrare la reazione dell’eroe."],
          },
          {
            sorte: "paragraphe",
            tete: "Dalla bozza all’approvazione.",
            texte: "Ogni scena segue lo stesso percorso:",
          },
          {
            sorte: "liste",
            elements: [
              "L’alunno scrive su carta e si rilegge con la sua lista di controllo.",
              "Tu controlli il contenuto e, se serve, chiedi dei miglioramenti.",
              "L’alunno corregge l’ortografia con i suoi strumenti, poi copia il testo al computer.",
              "L’alunno invia la scena. Poi tu la approvi, la correggi o chiedi una revisione.",
            ],
            ordonnee: true,
          },
          {
            sorte: "paragraphe",
            tete: null,
            texte: "Se i computer sono pochi, gli alunni si danno il cambio. La dettatura vocale può aiutare a trascrivere alcuni testi e a risparmiare tempo.",
          },
          {
            sorte: "paragraphe",
            tete: "A ciascuno il suo ritmo.",
            texte:
              "Scritte le sue scene, l’alunno prova i percorsi del suo capitolo. Poi può scrivere altre scene, descrivere le sue future illustrazioni o aiutare un compagno. Per chi procede più piano, riduci il numero di scene, adatta le consegne o prevedi momenti in piccolo gruppo per accompagnarlo nella scrittura.",
          },
          {
            sorte: "paragraphe",
            tete: "Tieni uno sguardo d’insieme.",
            texte: "Una tabella di monitoraggio aiuta a vedere le scene che si stanno scrivendo, da correggere o da approvare.",
          },
          {
            sorte: "classe",
            texte: "All’inizio seguivo i capitoli su Excel, poi su una pagina Notion accessibile agli alunni.",
          },
          {
            sorte: "encart",
            texte: "In Once Upon a Classroom, il Monitoraggio mostra a colpo d’occhio a che punto è ogni scena, e quale alunno se ne occupa. Una scena inviata si rilegge con un clic.",
          },
        ],
      },
      {
        numero: 6,
        titre: "Quanti capitoli, quante scene e quante scelte?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: null,
            texte:
              "Per un primo libro calcola circa 80 scene, cioè una ventina di ostacoli di tre o quattro scene, ciascuno con due o tre scelte; un libro lungo ne ha da 200 a 300.",
          },
          {
            sorte: "paragraphe",
            tete: "Attenzione all’albero.",
            texte:
              "Se ogni scelta apre due percorsi che non si ricongiungono mai, dieci decisioni di seguito danno 1024 finali. Questa struttura funziona per una storia molto breve, ma diventa presto ingestibile per un libro di classe.",
          },
          {
            sorte: "paragraphe",
            tete: "Fai ricongiungere i percorsi.",
            texte:
              "La cosa più semplice è mettere in fila dei capitoli in cui i rami si separano e poi si ritrovano. Per variare le avventure, tre strutture sono particolarmente utili:",
          },
          {
            sorte: "liste",
            elements: [
              "**I rami che si ricongiungono:** più percorsi diversi portano a una stessa scena.",
              "**Il crocevia:** il lettore esplora più direzioni e torna nello stesso punto prima di proseguire.",
              "**La deviazione facoltativa:** il lettore può esplorare una scena in più, scoprire un segreto o recuperare un oggetto prima di ritrovare la storia principale.",
            ],
          },
          {
            sorte: "paragraphe",
            tete: null,
            texte:
              "Queste strutture funzionano a tutti i livelli: collegano scene dentro un capitolo, ma anche interi capitoli tra loro. Puoi combinarle per costruire avventure varie senza moltiplicare i percorsi all’infinito.",
          },
          {
            sorte: "paragraphe",
            tete: "Conta per ostacoli.",
            texte:
              "Un ostacolo occupa spesso tre o quattro scene: il problema, le diverse scelte e le loro conseguenze. Aggiungi le scene di passaggio, gli incontri e i finali per stimare la lunghezza del libro. Non tutte le scene devono proporre una scelta: alterna momenti di lettura e decisioni importanti. Per un primo progetto, meglio un’avventura breve che funziona che un libro troppo ambizioso.",
          },
          {
            sorte: "paragraphe",
            tete: "Metti in conto che crescerà.",
            texte:
              "Le idee degli alunni faranno crescere la storia da sole. Evita però di moltiplicare i capitoli una volta decisa la struttura: lascia piuttosto che si arricchiscano quelli che ci sono. Tieni anche qualche scena fuori dai capitoli per i più veloci: introduzione, epilogo, finale alternativo o punto di salvataggio.",
          },
          {
            sorte: "paragraphe",
            tete: "Scegli come finisce l’avventura.",
            texte:
              "La cosa più semplice è lasciare che tutti i lettori arrivino in fondo, con finali diversi a seconda di quello che hanno ottenuto. Puoi anche prevedere qualche sconfitta anticipata, soprattutto all’inizio, quando ricominciare è facile: il lettore vede che le sue decisioni contano. In un libro più lungo, dei punti di salvataggio permettono di ripartire da una certa scena, con gli oggetti e i punti che si avevano in quel momento.",
          },
          {
            sorte: "classe",
            texte:
              "«Le labyrinthe oublié» ha 13 capitoli, 213 scene e quattro finali a seconda del risultato, più un finale segreto. «Électro Nick» ha 19 capitoli e 323 scene, con salvataggi e capitoli alternativi, come la foresta dei funghi giganti o il lago d’acido. Questi due libri hanno richiesto circa tre mesi di scrittura.",
          },
        ],
      },
      {
        numero: 7,
        titre: "Come organizzare le scelte?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: null,
            texte: "Parti da ogni ostacolo: l’alunno immagina due o tre modi di reagire e che cosa succede con ciascuno, lasciando al lettore un motivo per scegliere.",
          },
          {
            sorte: "paragraphe",
            tete: null,
            texte:
              "Per gli alunni è la tappa più difficile: inventare scelte interessanti, con conseguenze che restino logiche. Il lettore non deve scegliere a caso, ma poter riflettere sulle diverse possibilità.",
          },
          {
            sorte: "paragraphe",
            tete: "Cinque spunti per immaginare le scelte.",
            texte: "Davanti a un ostacolo, gli alunni possono aiutarsi con qualche domanda per trovare idee (le riprendono la lezione [*Le scelte*](/ressources#lecon-2-choix) e la scheda [*Il mio capitolo*](/ressources#mon-chapitre)):",
          },
          {
            sorte: "liste",
            elements: [
              "**Esplorare** — *Dove andare?* Visitare una grotta misteriosa o proseguire per la propria strada.",
              "**Cambiare metodo** — *Come agire?* Scalare un muro o convincere la guardia a farti passare.",
              "**Osservare e riflettere** — *Quale indizio usare?* Esaminare i simboli di una porta o provare ad aprirla subito.",
              "**Trovare un compromesso** — *Che cosa sacrificare per ottenere altro?* Attraversare una zona pericolosa per recuperare un oggetto o guadagnare tempo evitandola.",
              "**Scegliere un atteggiamento** — *Come reagire?* Aiutare uno sconosciuto o continuare la missione.",
            ],
          },
          {
            sorte: "paragraphe",
            tete: "Immaginate le conseguenze.",
            texte:
              "Per ogni ostacolo chiedi all’alunno di trovare due o tre modi di reagire, poi di immaginare che cosa succede con ciascuno. Fagli dire le sue idee ad alta voce: «Se l’eroe fa questo, allora…». Una scelta può permettere di riuscire, di scoprire un indizio, di guadagnare o perdere una risorsa, ma anche provocare un incontro inatteso o una situazione comica. Non tutti gli errori vanno puniti.",
          },
          {
            sorte: "paragraphe",
            tete: "Dai un motivo per scegliere.",
            texte:
              "Un indizio nel testo, un oggetto trovato prima o l’avvertimento di un personaggio devono permettere al lettore attento di prevedere certi rischi. Anche il caso ha il suo posto, ma evita le sconfitte impossibili da prevedere.",
          },
          {
            sorte: "paragraphe",
            tete: "Enigmi da risolvere.",
            texte:
              "Sono difficili da inventare: cerca qualche idea con gli alunni, poi aiutali a costruire un enigma con indizi chiari e una soluzione logica. Non cercare a tutti i costi di inserirlo alla perfezione nella storia: una situazione un po’ artificiale non disturba, se l’enigma è divertente da risolvere.",
          },
          {
            sorte: "paragraphe",
            tete: "Cura la formulazione delle scelte.",
            texte:
              "Usate frasi brevi, con un’azione chiara e una forma coerente in tutto il libro. Date informazioni sufficienti per decidere, senza svelare la conseguenza: «Se attraversi il vecchio ponte nonostante le assi rovinate, vai al 12», piuttosto che «Se cadi dal ponte, vai al 12».",
          },
          {
            sorte: "classe",
            texte:
              "In «Électro Nick», al campo degli schiavi, i lettori devono scegliere tra esplorare il posto o godersi una buona notte di sonno. Come davanti al laboratorio di Vortex, non sono scelte tra il bene e il male: ogni decisione ha i suoi vantaggi, e tocca al lettore pesare i pro e i contro.",
          },
        ],
      },
      {
        numero: 8,
        titre: "Come rileggere e mantenere la coerenza?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Tenete un riferimento comune.",
            texte:
              "Già durante la preparazione, fate una scheda di riferimento dei personaggi, dei luoghi e degli oggetti, con le loro caratteristiche essenziali. Ogni alunno ne ha una copia. Tu tieni la scheda aggiornata e approvi i nuovi elementi proposti: evita le contraddizioni tra i capitoli e la moltiplicazione incontrollata degli oggetti.",
          },
          {
            sorte: "paragraphe",
            tete: "Rileggi prima la storia, poi la lingua.",
            texte:
              "Sulla bozza controlla solo il contenuto: la consegna è rispettata? La scena è coerente? Può sorprendere, ma è inutile correggere l’ortografia di un testo che forse andrà riscritto. Una volta approvato il contenuto, l’alunno corregge la lingua con i suoi strumenti, poi copia il testo al computer. Tu fai l’ultimo controllo dopo che l’ha inviato.",
          },
          {
            sorte: "paragraphe",
            tete: "Fai arricchire i testi.",
            texte:
              "Alcuni alunni, impazienti di passare alla scena dopo, scrivono il minimo indispensabile. Piuttosto che pretendere un testo più lungo, chiedi di sviluppare un punto preciso: descrivere un luogo, aggiungere un dialogo, mostrare un’emozione… La lista di controllo li aiuta a vedere che cosa manca.",
          },
          {
            sorte: "paragraphe",
            tete: "Adatta le revisioni.",
            texte:
              "Chiedi a ciascuno di correggere quello che è alla sua portata. Per gli errori più difficili, accompagna l’alunno o intervieni tu (→ ia). Evita di moltiplicare gli andirivieni: dopo una o due revisioni, meglio finire il testo insieme. Lo scopo è farlo migliorare, senza scoraggiarlo né cancellare il suo stile.",
          },
          {
            sorte: "classe",
            texte:
              "Durante le lezioni di scrittura mi chiamano di continuo, e le correzioni si accumulano in fretta. Per organizzare i passaggi alla mia cattedra uso delle mollette con i nomi degli alunni, che loro appendono una dopo l’altra su un filo. Ricevo al massimo due alunni; gli altri restano al loro posto e possono cominciare una nuova scena mentre aspettano il turno. Questo sistema, che uso anche nelle altre materie, evita le file e permette a ciascuno di continuare a lavorare.",
          },
          {
            sorte: "paragraphe",
            tete: "Controllate i raccordi.",
            texte:
              "Ogni alunno rilegge il suo capitolo seguendo tutti i percorsi possibili. Controlla i passaggi da una scena all’altra, le scelte e le conseguenze. Tu, invece, verifica i passaggi tra i capitoli: i personaggi, gli oggetti e gli eventi devono restare coerenti, qualunque sia la strada del lettore.",
          },
          {
            sorte: "encart",
            texte:
              "In Once Upon a Classroom, mentre scrive, l’alunno vede la fine della scena che porta alla sua e l’inizio di quella che segue: i raccordi si fanno via via che si scrive. Poi gioca il suo capitolo per provarne tutti i percorsi.",
          },
        ],
      },
      {
        numero: 9,
        titre: "Servono oggetti, abilità o un dado?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Per un primo libro basta un solo meccanismo di gioco.",
            texte:
              "Dei punti di volontà, oggetti da raccogliere o abilità: scegli un sistema semplice. Puoi anche cominciare senza nessuna regola in più, con le sole scelte. Il dado può aspettare. Nei progetti successivi potrai arricchire le regole, se la storia lo giustifica.",
          },
          {
            sorte: "paragraphe",
            tete: "Regole che nascono dalla storia.",
            texte:
              "Invece di punti astratti, contate quello che la storia rende importante: l’olio di una lanterna, le persone salvate, il tempo. La regola si ricorda meglio, e ogni perdita o guadagno si racconta.",
          },
          {
            sorte: "paragraphe",
            tete: "Regole facili da spiegare.",
            texte: "Si leggono all’inizio del libro, prima della prima scena, e stanno in cima alla scheda d’avventura. Se per capire una regola servono lunghe spiegazioni, semplificala.",
          },
          {
            sorte: "paragraphe",
            tete: "Oggetti che servono.",
            texte:
              "Prevedete pochi oggetti, ciascuno con un’utilità decisa prima: aprire una scelta («Se hai la chiave, vai al 31»), evitare una trappola… Un oggetto raccolto che non serve mai rischia di deludere. Un’eccezione divertente: il negozio, dove si possono comprare cose inutili e sprecare i propri soldi.",
          },
          {
            sorte: "paragraphe",
            tete: "Costruire il proprio eroe.",
            texte:
              "Proponi per esempio sei abilità; il lettore ne sceglie due. Alcune scelte dipendono da queste: «Se il tuo eroe è coraggioso, puoi…». Fai in modo che ogni abilità serva almeno una volta nella storia.",
          },
          {
            sorte: "paragraphe",
            tete: "Il dado, con una sola regola.",
            texte: "Per esempio, il risultato del dado sommato a un’abilità deve raggiungere un numero fissato.",
          },
          {
            sorte: "paragraphe",
            tete: "Verificare che tutto funzioni.",
            texte:
              "Un oggetto o dei punti non devono bloccare la storia per sbaglio. Si può arrivare davanti a una porta senza aver avuto la possibilità di trovare la chiave? Si possono perdere più punti di quanti se ne hanno? Prevedi queste situazioni e prova i diversi percorsi.",
          },
          {
            sorte: "classe",
            texte:
              "Per «Électro Nick», il mio librogame più lungo, avevo previsto una scheda d’avventura piuttosto completa: punti di volontà, bulloni, razioni, unità di tempo, un inventario di oggetti e bonus ai lanci di dado. Nei loro capitoli gli alunni dovevano tenere conto di tutto. Col senno di poi, forse era un po’ troppo!",
          },
        ],
      },
      {
        numero: 10,
        titre: "Come verificare che tutti i percorsi portino da qualche parte?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Ciascuno prova il suo capitolo.",
            texte:
              "Finito il suo capitolo, l’alunno lo gioca come un lettore, esplora tutti i percorsi e corregge quello che non funziona. Prova solo il suo: il resto lo scoprirà nel libro.",
          },
          {
            sorte: "paragraphe",
            tete: "Tu giochi il libro intero, più volte.",
            texte: "Sei tu a verificare i raccordi tra i capitoli, a trovare i vicoli ciechi e a valutare la difficoltà del gioco.",
          },
          {
            sorte: "paragraphe",
            tete: "Controlla i collegamenti.",
            texte:
              "Fai una tabella, elenca le scene, annota dove portano, verifica ogni rimando… No, sul serio, risparmiatelo! Strumenti gratuiti come [Twine](https://twinery.org/) o [diagrams.net](https://app.diagrams.net/) permettono di vedere la storia e di ritrovare le scene molto più facilmente. Ci vuole un po’ di tempo per prenderci la mano, ma non te ne pentirai!",
          },
          {
            sorte: "paragraphe",
            tete: "Ripara.",
            texte: "Gli errori di collegamento e di numerazione li sistemi tu; un testo che non si raccorda torna al suo autore.",
          },
          {
            sorte: "paragraphe",
            tete: "Numera proprio alla fine.",
            texte:
              "Mentre si scrive, usate dei riferimenti provvisori per riconoscere le scene. Finito il libro, fissa prima i numeri imposti dagli enigmi o dai salvataggi (se ce ne sono). Poi assegna gli altri a caso, mescolando più capitoli, in modo che le scene di uno stesso capitolo non si seguano. Verifica un’ultima volta tutti i rimandi.",
          },
          {
            sorte: "classe",
            texte:
              "Per il mio primo librogame verificavo tutti i collegamenti in un foglio di calcolo. Era davvero noioso, soprattutto ritrovare le scene e seguirne le modifiche! È stato proprio questo problema, insieme al monitoraggio della classe, a spingermi a imparare a programmare: volevo creare uno strumento per gestire tutto più facilmente.",
          },
          {
            sorte: "encart",
            texte:
              "In Once Upon a Classroom, la verifica dei percorsi trova da sola le scelte senza destinazione, le scene irraggiungibili e quelle senza seguito. E lo strumento numera al posto tuo: conserva i numeri fissati, distanzia le scene di uno stesso capitolo e sorteggia il resto.",
          },
        ],
      },
      {
        numero: 11,
        titre: "Quanto tempo ci vuole?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Due formati.",
            texte:
              "Un primo libro di circa 80 scene si scrive in sei o sette settimane, a volte il doppio. Per un libro lungo, di 200-300 scene, calcola tre mesi di scrittura, ai quali si aggiungono la scoperta dei librogame, la preparazione della storia e la realizzazione del libro.",
          },
          {
            sorte: "paragraphe",
            tete: "Due lezioni di un’ora a settimana",
            texte:
              "sono un buon ritmo. Alterna la bozza su carta e la bella copia: a molti alunni piace scrivere il proprio testo al computer, e per alcuni è un motivo in più per finire la bozza.",
          },
          {
            sorte: "paragraphe",
            tete: "Le tappe di un libro lungo.",
            texte: "Un calendario possibile, da adattare all’età e all’autonomia degli alunni.",
          },
          {
            sorte: "tableau",
            entete: ["Tappa", "Durata"],
            rangs: [
              ["Scoprire dei librogame", "Sei o sette settimane, nei momenti tranquilli o di lettura ad alta voce"],
              ["Studiare come funzionano", "2 lezioni"],
              ["Preparare la storia", "2 lezioni"],
              ["Preparare i capitoli: ostacoli, scelte, conseguenze", "3-4 lezioni"],
              ["Predisporre le scene e le consegne (tu)", "Un tempo di preparazione dedicato"],
              ["Scrivere", "Circa tre mesi"],
              ["Rileggere e provare il libro", "2 lezioni"],
              ["Impaginare, illustrare", "Circa una settimana"],
              ["Stampare e ricevere i libri", "Una decina di giorni per ordine"],
            ],
          },
          {
            sorte: "paragraphe",
            tete: "Durante l’anno.",
            texte:
              "Conta a ritroso dalla fine delle lezioni, nella prima metà di giugno a seconda della regione: per avere i libri a fine maggio, i testi devono essere finiti a metà aprile.",
          },
          {
            sorte: "paragraphe",
            tete: "Il tuo tempo.",
            texte:
              "Organizzare i capitoli, preparare le scene e scrivere le consegne è forse la tappa più impegnativa. Si può avere l’impressione di passarci molto tempo senza che il libro vada avanti. Ma una volta finita, il più è fatto! Gli alunni possono buttarsi nella scrittura, le scene si susseguono e il libro prende forma a vista d’occhio.",
          },
          {
            sorte: "classe",
            texte:
              "Per un librogame lungo calcolo una ventina di ore di lavoro personale sull’intero progetto. Con Once Upon a Classroom questo tempo è più o meno dimezzato. Cerco sempre di far coincidere la preparazione delle scene e delle consegne con le vacanze scolastiche. Così posso dedicarmici con calma, senza far aspettare gli alunni tra una tappa e l’altra.",
          },
        ],
      },
      {
        numero: 12,
        titre: "Come illustrare, stampare e condividere il libro?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Due modi di illustrare.",
            texte:
              "Gli alunni disegnano: ciascuno illustra il suo capitolo, con qualche indicazione comune (formato, materiale, colori) per mantenere un’unità. Oppure crei le immagini con un’IA, a partire dalle loro descrizioni (→ ia). Definisci uno stile comune e fai attenzione a conservare l’aspetto dei personaggi. Il risultato può essere molto curato, ma a volte richiede qualche ritocco.",
          },
          {
            sorte: "paragraphe",
            tete: "La copertina.",
            texte: "Falla tu o pensatela insieme agli alunni. In ogni caso, curala.",
          },
          {
            sorte: "classe",
            texte:
              "Preferisco le illustrazioni create con un’IA, e la copertina la faccio io. Cerco di dare agli alunni un libro il più possibile simile a quelli che trovano in libreria. Preferisco anche una copertina che rappresenti il lavoro di tutti, piuttosto che mettere in primo piano il disegno di un solo alunno. È una scelta personale: i disegni dei bambini hanno naturalmente il loro posto in un progetto come questo.",
          },
          {
            sorte: "paragraphe",
            tete: "Stampare.",
            texte:
              "Basta una tipografia online che stampa anche una sola copia. Proponi il libro in prenotazione alle famiglie, con la scelta tra interno in bianco e nero e interno a colori. Decidi prima il formato: il prezzo sale in fretta. Ecco quanto costava una copia nel 2026, a titolo indicativo e senza le spese di spedizione:",
          },
          {
            sorte: "tableau",
            entete: ["Libro", "Pagine", "Immagini", "Bianco e nero", "Colore"],
            rangs: [
              ["[«Les passeurs de brume»](/bibliotheque/les-passeurs-de-brume), libro d’esempio del sito, in francese", "32", "10", "4 €", "5 €"],
              ["Un libro di media lunghezza", "80", "30", "6 €", "10 €"],
              ["[«Le labyrinthe oublié»](/bibliotheque/le-labyrinthe-oublie)", "140", "85", "8 €", "17 €"],
              ["[«Électro Nick»](/bibliotheque/electro-nick), un libro molto lungo", "248", "152", "12 €", "29 €"],
            ],
          },
          {
            sorte: "paragraphe",
            tete: "Prima una copia di prova.",
            texte:
              "Ordinane una per vedere il risultato e correggere gli ultimi errori prima della stampa generale. Prevedi una decina di giorni per la spedizione e il tempo delle correzioni. Mentre aspettate i libri degli alunni, potrete leggere insieme questa copia in classe.",
          },
          {
            sorte: "paragraphe",
            tete: "Un libro per tutti.",
            texte:
              "L’acquisto deve restare facoltativo. Se il prezzo è un ostacolo, ci sono più soluzioni: scegliere il bianco e nero, chiedere un contributo alla scuola o al comitato dei genitori, prendere in prestito la copia della classe o leggere il libro online. L’importante è che ogni alunno possa godersi il suo lavoro.",
          },
          {
            sorte: "paragraphe",
            tete: "Fallo vivere.",
            texte: "Tieni una copia nella biblioteca della scuola, organizza una lettura in un’altra classe, lascia che gli alunni scoprano le avventure scritte dai compagni.",
          },
          {
            sorte: "paragraphe",
            tete: "Le autorizzazioni.",
            texte:
              "I testi e i disegni degli alunni sono protetti dal diritto d’autore. Prima di stampare o di diffondere il libro, chiedi le autorizzazioni scritte necessarie agli alunni e alle loro famiglie, precisando gli usi previsti: stampa, condivisione privata o pubblicazione online. La [lettera alle famiglie](/ressources#lettre-aux-familles) contiene l’autorizzazione da ritagliare: falla firmare già a inizio anno, e il giorno in cui il libro sarà pronto non mancherà niente.",
          },
          {
            sorte: "encart",
            texte:
              "In Once Upon a Classroom, il libro si compone da solo in un PDF pronto per la tipografia. Si condivide anche in privato, con gli account degli alunni o un link per le famiglie, oppure nella biblioteca pubblica del sito, dove lo leggeranno altre classi.",
          },
        ],
      },
      {
        numero: 13,
        titre: "Che ruolo dare all’IA?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Un aiuto per l’insegnante.",
            texte:
              "L’intelligenza artificiale può far risparmiare tempo nella preparazione e nella rifinitura del libro. Gli alunni immaginano la storia, scrivono e rivedono i loro testi: il libro resta il loro.",
          },
          {
            sorte: "paragraphe",
            tete: "Per preparare la storia.",
            texte: "Chiedile spunti per il mondo, i personaggi, gli ostacoli o le scelte. Fai una selezione delle sue proposte: tieni, ritocca o scarta in base alla storia che costruisci con la classe.",
          },
          {
            sorte: "paragraphe",
            tete: "Per preparare le consegne.",
            texte: "A partire dalla tua idea di una scena, l’IA può proporre una consegna e la sua lista di controllo.",
          },
          {
            sorte: "encart",
            texte:
              "In Once Upon a Classroom, detta o scrivi la tua idea: «Riformula» la mette in bella copia e prepara la lista di controllo, che poi ritocchi. Gli alunni, invece, non hanno accesso a nessun aiuto dell’IA.",
          },
          {
            sorte: "paragraphe",
            tete: "Per finire le correzioni.",
            texte:
              "Una volta approvato il contenuto e corretto il testo dall’alunno (→ relire), puoi chiedere all’IA di correggere gli errori rimasti: la sola ortografia, oppure anche la grammatica, a seconda dei bisogni.",
          },
          {
            sorte: "paragraphe",
            tete: "Rispettare il testo dell’alunno.",
            texte:
              "Limita le correzioni a quello che serve, conservando le sue idee e il suo modo di raccontare. Rileggi la proposta prima di tenerla: una frase più elegante non è per forza più fedele al suo testo.",
          },
          {
            sorte: "classe",
            texte:
              "Trovare i titoli delle scene mi prende sempre tempo: l’IA mi aiuta molto. Per le scelte le sue proposte sono meno riuscite: spesso devo rielaborarle perché le conseguenze siano interessanti e coerenti. Ma quando sono bloccato, trova possibilità a cui non avevo pensato.",
          },
        ],
      },
      {
        numero: 14,
        titre: "Sei errori da evitare per il tuo primo librogame",
        blocs: [
          {
            sorte: "liste",
            elements: [
              "**Sottovalutare il tempo.** Mi è già capitato di ricevere i libri appena prima delle vacanze estive! Gioca d’anticipo con la copia di prova e invia l’ordine definitivo verso il 10 maggio (→ temps).",
              "**Un sistema di gioco troppo complicato.** Ci sono passato: difficile da gestire e da equilibrare. Per cominciare basta un solo meccanismo (→ objets).",
              "**Lasciare che il libro cresca a ogni idea.** Una volta fissata la struttura, evita di aggiungere capitoli. Le nuove idee possono trovare posto nei capitoli che ci sono già (→ combien).",
              "**Punire il lettore a caso.** Una scelta sbagliata può avere conseguenze pesanti, ma il lettore deve avere la possibilità di prevederle (→ choix).",
              "**Numerare troppo presto.** Le aggiunte e le modifiche diventano presto un rompicapo. Aspetta che tutte le scene siano al loro posto (→ chemins).",
              "**Trascurare le prove.** Ogni alunno esplora i percorsi del suo capitolo. Tu, invece, gioca il libro intero più volte prima della stampa (→ chemins).",
            ],
          },
        ],
      },
      {
        numero: 15,
        titre: "E per una storia classica?",
        blocs: [
          {
            sorte: "paragraphe",
            tete: "Una storia che si legge dall’inizio alla fine.",
            texte:
              "Senza scelte né numeri, la classe scrive un solo racconto, che il lettore segue in ordine. È il progetto più comune a scuola, e spesso il più semplice per cominciare: non ci sono né un albero da costruire né scelte da trovare.",
          },
          {
            sorte: "paragraphe",
            tete: "Che cosa non cambia.",
            texte:
              "Queste parti della guida valgono anche per una storia classica: l’età degli alunni (→ age), l’invenzione della storia (→ inventer), la divisione della scrittura (→ repartir), la rilettura (→ relire), il tempo da prevedere (→ temps), l’illustrazione e la stampa (→ illustrer) e il ruolo dell’IA (→ ia). Quelle su scene, scelte, oggetti e percorsi non la riguardano.",
          },
          {
            sorte: "paragraphe",
            tete: "Il raccordo tra i testi.",
            texte:
              "È la difficoltà principale: ogni parte deve riprendere da dove si ferma la precedente. Fissate quindi tutta la storia prima di scrivere. Così ogni alunno sa da dove comincia il suo pezzo e dove deve arrivare.",
          },
          {
            sorte: "classe",
            texte:
              "Il mio primo libro con degli alunni era una storia classica, in CP-CE1 (6-8 anni), a fine anno: una storia breve, scritta in un mese. Siccome erano piccoli, ho scritto il canovaccio sotto la loro dettatura, con le loro idee, lasciando tanti spazi vuoti quanti erano i bambini, più o meno grandi in base al livello di ciascuno. Ognuno sapeva esattamente che cosa doveva scrivere, e i raccordi venivano da sé. Davanti all’entusiasmo della classe mi sono ricordato dei librogame della mia infanzia: l’anno dopo abbiamo scritto il nostro primo.",
          },
          {
            sorte: "paragraphe",
            tete: "Quale scegliere?",
            texte:
              "Per un primo progetto, con alunni piccoli o poco tempo, la storia classica è più semplice. Il librogame aggiunge una vera difficoltà, costruire un albero coerente e trovare scelte interessanti, ma anche il piacere del gioco (→ pourquoi).",
          },
        ],
      },
    ],
  },
  ancres: ["perche", "eta", "cominciare", "inventare", "dividere", "quante-scene", "scelte", "rileggere", "oggetti", "percorsi", "tempo", "illustrare", "ia", "errori", "storia-classica"],
  reperes: {
    livre: "È un libro! Uno vero.",
    montrez: "Mostra che è possibile.",
    decoupez: "Dividete l’avventura",
    rejoindre: "Fai ricongiungere i percorsi.",
    raison: "Dai un motivo per scegliere.",
    controlez: "Controlla i collegamenti.",
    annee: "Durante l’anno.",
    de: "Il dado",
  },
  voir: { avant: "(vedi ", ouvrant: "«", fermant: "»", apres: ")" },
  question: (n) => `domanda ${n}`,
  questionEtTitre: (n, titre) => `domanda ${n}: ${titre}`,
  misAJour: "Aggiornato il ",
  avantDeCommencer: "Prima di cominciare",
  enBref: "In breve",
  sommaire: "Sommario",
  dansMaClasse: "Nella mia classe",
  plusLoin: "Per approfondire",
  outil: "Lo strumento Once Upon a Classroom",
  exemple: "Esempio",
  consigne: "Consegna",
  exempleDeConsigne: (titre) => `Esempio di consegna: ${titre}`,
  couvertures: [
    { titre: "Électro Nick", note: "323 scene", alt: "Copertina di «Électro Nick»" },
    { titre: "Le labyrinthe oublié", note: "213 scene", alt: "Copertina di «Le labyrinthe oublié»" },
    { titre: "Bouquin mène l’enquête", note: "libro d’esempio", alt: "Copertina di «Bouquin mène l’enquête»" },
  ],
  couverturesEnFrancais: "Questi libri sono in francese.",
  images: {
    photo: {
      alt: "«Le labyrinthe oublié» aperto sulla scheda d’avventura e sulla prima scena, accanto a «Électro Nick», con una matita e un dado.",
      legende: "«Le labyrinthe oublié», aperto sulla sua scheda d’avventura, e «Électro Nick», stampati.",
    },
    feuille: {
      alt: "La scheda d’avventura di «Électro Nick», in francese: volontà, bulloni, razioni, unità di tempo, bonus ai lanci, inventario.",
      legende: "La scheda d’avventura di «Électro Nick» (in francese), un sistema ricco per un libro lungo.",
    },
    chemins: {
      alt: "La vista «Percorsi» di un capitolo: un enigma davanti a un ponte crollato e le sue quattro scelte, ciascuna in una linguetta sotto la scheda; tre percorsi si ricongiungono sulla riva, il quarto passa per una barca, e tutti portano alla scena finale.",
      legende: "Un ponte crollato, quattro modi di attraversare: tre percorsi che si ricongiungono, e una barca.",
    },
    partie: {
      alt: "Una parte, «La foresta sommersa», e i suoi capitoli, ciascuno con la sua immagine, il numero di scene e gli alunni a cui è affidato.",
      legende: "In Once Upon a Classroom, una parte e i suoi capitoli, ciascuno affidato ad alcuni alunni.",
    },
    chapitre: {
      alt: "Un capitolo, «Il limitare del bosco», e le sue scene, ciascuna con il suo stato e l’alunno che se ne occupa.",
      legende: "Poi un capitolo e le sue scene, ciascuna con l’alunno che se ne occupa.",
    },
    suivi: { alt: "Il Monitoraggio di un capitolo: ogni scena con il suo stato (da approvare, da rivedere, approvata, pronta, in corso) e l’alunno che se ne occupa." },
    voisines: { alt: "Una scena in corso di scrittura, con sopra la fine della scena che vi porta e sotto l’inizio di quella che segue." },
    compose: { alt: "Una doppia pagina di un libro composto dal sito per la tipografia: i paragrafi numerati, un’azione di gioco e le scelte." },
  },
  schemas: {
    arbre: "L’albero",
    aEviter: (forme) => `${forme}, da evitare`,
    fins: "… 1024",
    branches: "I rami che si ricongiungono",
    carrefour: "Il crocevia",
    detour: "La deviazione facoltativa",
  },
  parcours: {
    titre: "Il percorso di una scena",
    papier: "Su carta",
    ordinateur: "Al computer",
    vous: "Tu",
    eleve: "L’alunno",
    etapes: ["La bozza", "La tua lettura", "La bella copia", "L’approvazione"],
    aAmeliorer: "da migliorare",
    aReprendre: "da rivedere",
    siBesoin: (retour, etape) => `Se serve, ${retour}: si torna alla tappa ${etape}`,
    validee: "Approvata",
  },
  choix: {
    titre: "Esempio di una scelta e delle sue conseguenze, da «Électro Nick»",
    source: "Da «Électro Nick»",
    situation: "Davanti al laboratorio di Vortex",
    lecteurSait: "Che cosa sa il lettore:",
    raison: "il tempo è contato sulla sua scheda d’avventura.",
    entrer: "Se entri nel laboratorio, vai all’87.",
    poursuivre: "Se prosegui per la tua strada, vai al 142.",
    indicePrecieux: "un indizio prezioso",
    indice: "l’indizio",
    temps: "tempo",
    gagne: "guadagnato",
    perdu: "perso",
    morale: "Nessuna delle due è la scelta giusta: ciascuna ha il suo prezzo.",
  },
  annee: {
    titre: "Il calendario di un libro lungo, da ottobre all’arrivo dei libri a fine maggio",
    avecLaClasse: "Con la classe",
    classe: [
      { quand: "Ottobre-novembre", quoi: "Scoprire", precision: "sei o sette settimane" },
      { quand: "Novembre-dicembre", quoi: "Preparare", precision: "quattro settimane" },
      { quand: "Vacanze di Natale", quoi: "Le scene e le consegne", precision: "lavoro tuo" },
      { quand: "Da gennaio a metà aprile", quoi: "Scrivere", precision: "circa tre mesi" },
    ],
    jusquALaLivraison: "Fino all’arrivo dei libri",
    livraison: [
      { quand: "Metà aprile", quoi: "Testi finiti, impaginazione" },
      { quand: "Fine aprile", quoi: "Copia di prova" },
      { quand: "Poi", quoi: "Correzioni" },
      { quand: "Verso il 10 maggio", quoi: "Ordine definitivo" },
      { quand: "Fine maggio", quoi: "Arrivo dei libri" },
    ],
    marge: "Una decina di giorni di margine prima della fine delle lezioni.",
  },
  de: {
    titre: "Esempio di lancio di dado: 2 di agilità, difficoltà 5",
    epreuve: "Prova di difficoltà <b>5</b>, con <b>2</b> di agilità",
    auDe: (n) => `${n} con il dado`,
    competence: "<b>2</b> agilità",
    reussi: "Riuscita",
    rate: "Fallita",
  },
  formuler: {
    titre:
      "La scheda «Consegna» di una scena, prima e dopo «Riformula». Prima: «l eroe deve convincere la guardia per entrare nel castelo», senza lista di controllo. Dopo: una consegna chiara che finisce con la risposta della guardia, e tre voci da spuntare: descrivere la guardia, scrivere il dialogo, mostrare che cosa prova l’eroe.",
    avant: "Prima: la tua idea, dettata o scritta",
    brouillon: "l eroe deve convincere la guardia per entrare nel castelo",
    apres: "Dopo «Riformula»",
    consigne: "L’eroe arriva davanti alla porta del castello. Una guardia gli sbarra la strada: deve convincerla a lasciarlo entrare. Finisci la scena con la risposta della guardia.",
    liste: ["Descrivere la guardia.", "Scrivere il dialogo tra l’eroe e la guardia.", "Mostrare che cosa prova l’eroe."],
    tete: "Consegna",
    facultative: "facoltativa",
    dicter: "Detta",
    bouton: "Riformula",
    listeTitre: "Lista di controllo",
    retirer: "Rimuovi",
    vide: "Ancora nessuna voce.",
    ajouter: "Aggiungi una voce",
  },
  nouvelOnglet: "(nuova scheda)",
};
