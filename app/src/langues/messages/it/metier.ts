import type { Catalogue } from "../fr";

export const metier: Catalogue["metier"] = {
  etats: {
    cours: "In corso",
    reprendre: "Da rivedere",
    valider: "Da approvare",
    valide: "Approvata",
    prete: "Pronta",
    vide: "Testo vuoto",
  },
  lignesEtat: {
    coursVideSeul: "Il testo è ancora vuoto.",
    coursVide: "Gli alunni possono scrivere. Il testo è ancora vuoto.",
    coursSeul: "Il testo non è finito.",
    cours: "Gli alunni possono scrivere.",
    reprendre: "Gli alunni la rivedono, con la tua osservazione.",
    valider: "Tocca a te rileggerla. Gli alunni non possono più scrivere.",
    valideSeul: "Il testo è finito. Resta da completare la scena.",
    valide: "L’alunno ha finito. Tocca a te completare la scena.",
    prete: "Entra nel libro così com’è.",
  },
  messagesEtat: {
    coursEleves: "{nom} è di nuovo in corso. Gli alunni possono scriverci.",
    cours: "{nom} è di nuovo in corso.",
    validerEleves: "{nom} è da approvare. Gli alunni non possono più scriverci.",
    valider: "{nom} è da approvare.",
    reprendre: "Revisione chiesta per {nom}.",
    valide: "{nom} è approvata. Per cambiare stato: il timbro, in alto.",
    prete: "{nom} è pronta per il libro. Per cambiare stato: il timbro, in alto.",
  },
  defauts: {
    vide: "Il testo è vuoto.",
    niChoixNiFin: "Questa scena non ha né scelte né finale.",
    choixSansDestination: "Una scelta non ha destinazione.",
  },
  onglets: {
    preparation: "Preparazione",
    plan: "Parti e capitoli",
    suivi: "Monitoraggio",
    livre: "Libro",
  },
  organisation: {
    classe: "Progetto di classe",
    personnel: "Progetto personale",
  },
  recit: {
    choix: "Librogame",
    classique: "Storia classica",
  },
  categories: {
    effort: "Impegno",
    plume: "Bella penna",
    creativite: "Creatività",
  },
  degres: {
    d1: "Ortografia",
    d2: "Ortografia e grammatica",
    d3: "Frasi più chiare",
    d4: "Stile",
    d5: "Secondo la consegna",
  },
  ia: {
    pasDeReponse: "L’aiuto non ha risposto. Il testo non è cambiato.",
    pasDImage: "Non è stato possibile creare l’immagine. Non è cambiato nulla.",
    texteChange: "Il testo è cambiato dalla richiesta. Richiedere?",
    etoiles: "Non hai più stelle. Tutto il resto funziona.",
    absentes: "Gli aiuti IA non sono installati su questo sito. Tutto il resto funziona.",
    reste: "Ti restano {etoiles}.",
    plusAucune: "Non hai più stelle.",
    reconnecter: "Accedi di nuovo.",
  },
};
