import type { PagesPubliques } from "../fr";

/** La page de l'auteur seul, en italien (F14-AC76 ; F16, lot 8). */
export const auteurSeul: PagesPubliques["auteurSeul"] = {
  titre: "Creare un librogame da soli: scrivere, collegare, stampare",
  grandTitre: "Creare un librogame da soli",
  description: "Scrivi da solo il tuo librogame, una storia interattiva da stampare: l’applicazione segue i percorsi, numera i paragrafi e compone il PDF.",
  chapeau: "Tu scrivi la storia; l’applicazione segue i percorsi, numera i paragrafi e compone il libro da stampare.",
  lien: "Scrivere un librogame da soli",
  creerUnCompte: "Crea un account",
  gravure: "Incisione a inchiostro: il ponte passeggiata di un transatlantico, di notte, nella nebbia, con un cappotto abbandonato su una sedia a sdraio",
  temps: [
    {
      titre: "Disegnare i percorsi",
      phrase: "In «Percorsi» ogni scena è una scheda e ogni scelta una linguetta sotto la scheda: vedi dove porta ogni strada e che cosa è ancora senza seguito.",
      alt: "La vista «Percorsi» di un giallo in mare: l’inizio sul ponte passeggiata e le sue tre scelte, in linguette, che portano al comandante, alle tasche del cappotto e alla cabina A-24.",
    },
    {
      titre: "Scrivere le scene",
      phrase: "Scrivi ogni scena e metti le sue scelte nel testo. Oggetti, scheda d’avventura e lanci di dado si aggiungono, se il tuo libro li prevede.",
      alt: "Una scena in corso di scrittura: il passeggero scomparso, ritrovato sotto la fuliggine in tuta da fuochista, poi due scelte, «Condurlo dal comandante» e «Mantenere il suo segreto», ciascuna con il suo numero.",
    },
    {
      titre: "Comporre il libro",
      phrase: "L’applicazione verifica che ogni percorso porti da qualche parte, numera i paragrafi e compone il PDF in formato A5. Un link permette anche di leggerlo online.",
      alt: "Una doppia pagina del libro composto: i paragrafi da 1 a 4, le loro scelte numerate, un finale e l’illustrazione a inchiostro di una cabina di transatlantico in disordine.",
    },
  ],
  ia: {
    titre: "Con l’aiuto dell’IA, se vuoi",
    aides: [
      { nom: "Proporre il seguito", phrase: "In «Percorsi», di’ che cosa manca: l’IA disegna più scene con le loro scelte, a tratteggio, e tu tieni quello che ti piace." },
      { nom: "Idee per le scelte", phrase: "Per una scena in cui non sai che cosa offrire al lettore." },
      { nom: "Una prima versione", phrase: "Di una scena, a partire da quello che vuoi raccontare, da rielaborare poi a modo tuo." },
      { nom: "Rileggere", phrase: "Ortografia e giri di frase; ogni correzione si accetta o si rifiuta." },
      { nom: "Illustrare", phrase: "Le scene, i ritratti dei personaggi e la copertina." },
    ],
    etoiles: (offertes, achat) => `Ogni richiesta costa qualche stella: ${offertes} in regalo all’iscrizione${achat}. Tutto il resto funziona senza.`,
    achat: (prix, etoiles) => `, poi ${prix} per altre ${etoiles}`,
  },
  commencer: {
    titre: "Per cominciare",
    texte: "Quando crei il progetto, indica che scrivi per conto tuo, poi il tipo di storia: librogame o storia classica.",
    gratuitJusqua: (scenes, images) => `Gratis fino a ${scenes} scene e ${images} immagini, senza carta di credito.`,
    gratuit: "Gratis, senza limiti di scene né di immagini, senza carta di credito.",
    classe: { avant: "Scrivi con una classe? ", lien: "La pagina iniziale", apres: " presenta il progetto in classe." },
  },
  fin: { titre: "Ora tocca a te", guide: "Leggi la guida", bibliotheque: "Sfoglia la biblioteca" },
};
