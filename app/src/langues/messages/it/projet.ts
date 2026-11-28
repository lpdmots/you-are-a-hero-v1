import type { Catalogue } from "../fr";

export const projet: Catalogue["projet"] = {
  titreDeLOnglet: "{onglet} — {titre}",
  titreParDefaut: "Progetto",
  reglages: "Impostazioni del progetto",
  cree: "«{titre}» è stato creato. Comincia dalla preparazione.",
  creeSansImage: "«{titre}» è stato creato, ma non è stato possibile importare la sua immagine. Sceglila dalle impostazioni del progetto.",
  numeroDePassage: "n. {numero} · {reference}",
  moment: "{jour}, {heure}",
  etatDu: "versione del {moment}",
  rappel: {
    textes: "{n, plural, one {# testo messo da parte:} other {# testi messi da parte:}}",
    et: "e",
  },
  classe: {
    titre: "Classe del progetto",
    legende: "Classe",
    choisir: "Scegli questa classe",
    fermer: "Chiudi",
    eleves: "{n, plural, =0 {nessun alunno iscritto} one {# alunno} other {# alunni}}",
    aucunAcces: "Scegliere la classe non dà ancora alcun accesso agli alunni. Cominciano quando assegni loro un capitolo.",
    aucuneClasse: "Non hai ancora una classe.",
    creer: "Crea la mia classe",
    choisie: "«{titre}» è il progetto di {nom}. Gli alunni cominciano quando assegni loro un capitolo.",
    laClasse: "la classe",
  },
};
