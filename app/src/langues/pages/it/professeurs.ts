import type { PagesPubliques } from "../fr";

/** La page pour les professeurs de langue, en italien (F16.8 ; F16, lot 8) : écrire un livre-jeu en anglais, en français… */
export const professeurs: PagesPubliques["professeurs"] = {
  titre: "Scrivere un librogame in inglese con la classe",
  grandTitre: "Scrivere un librogame in inglese con la classe",
  description: "I tuoi alunni scrivono un librogame in inglese, francese, spagnolo o tedesco. Schermate in italiano, libro nella lingua che insegni. Gratis per iniziare.",
  chapeau: "Oppure in francese, in spagnolo, in tedesco: il libro si scrive nella lingua che insegni, le schermate restano in italiano.",
  lien: "Scrivere in una lingua straniera",
  creerUnCompte: "Crea un account",
  specimens: "Lo stesso paragrafo in quattro lingue",
  pourquoi: {
    titre: "Una forma adatta a chi impara una lingua",
    points: [
      { nom: "Testi brevi", phrase: "Un paragrafo sta in poche frasi: anche un principiante ne scrive uno intero, e nel libro conta come gli altri." },
      { nom: "Strutture che ritornano", phrase: "Il periodo ipotetico, il presente e l’imperativo tornano a ogni scelta, finché vengono spontanei." },
      { nom: "Un vero motivo per rileggere", phrase: "Per provare tutti i percorsi si rileggono i paragrafi degli altri, più volte, senza che nessuno lo chieda." },
      { nom: "Ciascuno al suo livello", phrase: "Un incontro di tre righe o un capitolo intero: le scene non devono essere tutte della stessa lunghezza." },
    ],
  },
  outil: {
    titre: "Che cosa fa l’applicazione",
    points: [
      { nom: "La lingua del libro", phrase: "Si sceglie quando si crea il progetto. I rimandi, la scheda d’avventura e il finale si scrivono in quella lingua, e il PDF ne segue la tipografia." },
      { nom: "Le schermate della classe", phrase: "Restano nella lingua dei tuoi alunni: anche un principiante sa sempre dove cliccare." },
      { nom: "La rilettura", phrase: "Rileggi ogni scena, lasci un’osservazione, chiedi una revisione o approvi. Vedi a che punto è ciascuno." },
      { nom: "L’IA, se vuoi", phrase: "Solo per te: formula una consegna o corregge una scena nella lingua del libro. I tuoi alunni non ci hanno accesso." },
    ],
    langues: "Otto lingue per il libro: francese, inglese, tedesco, spagnolo, italiano, portoghese, olandese e polacco.",
  },
  niveaux: {
    titre: "Livello per livello",
    lignes: [
      { niveau: "A1", titre: "Un libro breve, scritto insieme", phrase: "Una situazione in una o due frasi, due scelte, un lessico fissato in anticipo: i luoghi, gli oggetti, gli animali." },
      { niveau: "A2", titre: "A ciascuno le sue scene", phrase: "Descrivere un luogo, scrivere un breve dialogo, proporre due o tre scelte al presente." },
      { niveau: "B1", titre: "Un capitolo per gruppo", phrase: "Raccontare al passato, seminare indizi, immaginare le conseguenze di ogni scelta." },
    ],
  },
  deroule: {
    titre: "Un progetto, passo dopo passo",
    etapes: [
      { titre: "Giocare", phrase: "Un librogame breve letto ad alta voce, nella lingua studiata: a ogni scelta la classe vota." },
      { titre: "Preparare", phrase: "Il mondo, l’eroe, la sfida e il lessico della storia, appeso in aula per tutto il progetto." },
      { titre: "Scrivere", phrase: "A ciascuno le sue scene, prima su carta e poi al computer; tu rileggi, l’alunno rivede." },
      { titre: "Far leggere", phrase: "Il libro si stampa, e un link lo apre a un’altra classe o ai vostri corrispondenti, senza account." },
    ],
  },
  commencer: {
    titre: "Per cominciare",
    texte: "Quando crei il progetto, scegli la lingua del libro. Il resto funziona come per un libro in italiano.",
    guide: { avant: "Il metodo, domanda per domanda, è nella ", lien: "guida", apres: "." },
  },
  fin: { titre: "Ora tocca ai tuoi alunni", aide: "Vai all’aiuto", bibliotheque: "Sfoglia la biblioteca" },
};
