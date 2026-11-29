import type { ContenuDesCaptures } from "./contenu";
import { cormoran } from "./it-cormoran";

export const contenu: ContenuDesCaptures = {
  enseignante: "maestra Rossi",
  classe: "5ª B",
  eleves: ["Giulia", "Leonardo", "Sofia", "Tommaso", "Aurora", "Lorenzo", "Alice", "Mattia"],
  titre: "Il traghetto della nebbia",
  univers: "Un villaggio sulla riva di un lago che la nebbia non lascia mai. Le lanterne del molo tengono lontana la nebbia; stanotte si spengono, una dopo l’altra.",
  enjeu: "Lou deve trovare la prima lanterna prima dell’alba e riportare a casa suo padre.",
  heros: {
    nom: "Lou",
    description: "Lou ha dieci anni, è il figlio dell’ultimo traghettatore del villaggio. Conosce il canto delle lanterne, ma ha paura dell’acqua.\nPorta sempre con sé la piccola lanterna di suo padre.",
    idees: ["Ha un segreto: non sa nuotare", "Parla con la sua lanterna", "Al buio non si perde mai"],
  },
  personnage: { nom: "Piuma", description: "Il gufo messaggero, con le penne d’argento: mostra la strada senza dire una parola." },
  objets: [["Lanterna", "Illumina il buio"], ["Mappa", "Mostra i sentieri nascosti"]],
  action: "Segna la lanterna sulla tua scheda d’avventura.",
  regles: "Cominci con una lanterna e cinque punti di coraggio. Quando non ne hai più, torna al molo.",
  quai: {
    partie: "Il molo delle lanterne",
    chapitre: "L’ultimo traghetto",
    resume: "L’ultimo traghetto parte senza Lou, e le lanterne si spengono.",
    scenes: [
      {
        cle: "sirene",
        titre: "Molo — la sirena dell’ultimo traghetto",
        consigne: "Suona la sirena dell’ultimo traghetto. Lou corre sul molo, ma stasera c’è qualcosa di strano nelle lanterne.",
        liste: ["Descrivere il molo quando scende la notte.", "Mostrare che Lou ha fretta.", "Finire con il traghetto che si allontana."],
        texte: [
          "La sirena dell’ultimo traghetto suonò tre volte. Lou correva sul molo, con lo zaino che gli saltava sulla schiena. Scendeva la notte e, come ogni sera, la nebbia saliva dal lago.",
          "Ma stasera c’era qualcosa di strano: le lanterne del molo si spegnevano una dopo l’altra, e nessuno ci soffiava sopra. In fondo alla passerella, il traghetto si stava già allontanando.",
        ],
        choix: [["Correre verso la passerella", "passerelle"], ["Guardare le lanterne", "lanterne"]],
      },
      { cle: "passerelle", titre: "Passerella — il traghetto si allontana", consigne: "Lou salta troppo tardi: il traghetto è partito.", liste: ["Descrivere l’acqua nera.", "Dire che cosa prova Lou."], texte: ["Lou saltò, ma la passerella dondolava già nel vuoto. Si aggrappò al parapetto. Sotto di lui l’acqua era nera e silenziosa."], choix: [["Risalire sul molo", "lanterne"], ["Seguire il gufo", "carte"]] },
      {
        cle: "lanterne",
        titre: "Molo — la lanterna che lampeggia",
        consigne: "In fondo al molo una lanterna lampeggia ancora. Lou si avvicina.",
        liste: ["Descrivere la luce.", "Far diventare la nebbia sempre più fitta.", "Finire con la capanna."],
        texte: [
          "Lou si avvicinò alle lanterne. Erano tutte spente tranne una, proprio in fondo al molo, che lampeggiava come un minuscolo faro.",
          "Più avanzava, più la nebbia si infittiva intorno a lui. La lanterna continuava a lampeggiare: tre lampi corti, poi uno lungo. Sembrava un segnale. Illuminava una piccola capanna che Lou non aveva mai visto.",
        ],
        choix: [["Seguire il segnale", "carte"]],
      },
      {
        cle: "carte",
        titre: "Capanna — la mappa dimenticata",
        consigne: "Nella capanna Lou trova il berretto di suo padre, e una mappa.",
        liste: ["Descrivere l’odore della capanna.", "Dire come Lou riconosce il berretto."],
        texte: ["La porta della capanna cigolò. Dentro, tutto sapeva di legno bagnato e di cera. Sul tavolo Lou riconobbe il berretto di suo padre.", "Sotto il berretto c’era una mappa del lago, con una croce disegnata in rosso in mezzo alla nebbia."],
        choix: [["Aprire la mappa", "anime"], ["Uscire sul pontile", "barque"]],
      },
      { cle: "anime", titre: "Capanna — la mappa si anima", consigne: "Le linee della mappa cominciano a muoversi.", liste: ["Descrivere che cosa si muove.", "Scegliere una prima direzione."], texte: ["L’inchiostro della mappa cominciò a muoversi. La croce rossa scivolò piano verso la foresta sommersa."], choix: [["Seguire la croce", "sentier"]] },
      { cle: "barque", titre: "Molo — la barca senza rematore", consigne: "Una barca arriva al molo da sola.", liste: ["Descrivere la barca.", "Mostrare che Lou esita."], choix: [["Salire sulla barca", "sentier"]] },
    ],
  },
  foret: {
    partie: "La foresta sommersa",
    lisiere: {
      chapitre: "Il limitare del bosco",
      resume: "Due sentieri, un canto tra le felci: Lou entra nella foresta.",
      scenes: [
        { cle: "sentier", titre: "Limitare — le lanterne spente", consigne: "Lou sbarca al limitare della foresta. Dietro di lui si spegne l’ultima lanterna.", liste: ["Descrivere la foresta di notte."], texte: ["La barca toccò la riva senza un rumore. Dietro Lou si spense l’ultima lanterna del molo. Davanti a lui, due sentieri entravano tra gli alberi."], choix: [["Prendere il sentiero delle felci", "fougeres"], ["Prendere il sentiero di pietra", "souche"]] },
        { cle: "fougeres", titre: "Sentiero — il canto tra le felci", consigne: "Un canto si alza dalle felci.", liste: ["Descrivere il canto.", "Incuriosire il lettore."], texte: ["Un canto si alzò dalle felci, così dolce che Lou credette di sognare. Era il canto delle lanterne."], choix: [["Seguire il canto", "chouette"]] },
        { cle: "souche", titre: "Sentiero — il ceppo cavo", consigne: "Lou si nasconde in un ceppo cavo.", texte: ["Lou scivolò dentro il ceppo cavo. Sopra di lui passarono dei passi, lenti e pesanti."], choix: [["Aspettare", "chouette"]] },
        { cle: "chouette", titre: "Radura — il gufo messaggero", consigne: "Il gufo Piuma ha un messaggio.", texte: ["Il gufo teneva nel becco una lettera. Era la scrittura di suo padre."], choix: [["Leggere la lettera", "deuxchemins"]] },
        { cle: "deuxchemins", titre: "Radura — i due sentieri si ritrovano", consigne: "I due sentieri si ritrovano.", choix: [["Scendere al guado", "saules"]] },
      ],
    },
    gue: {
      chapitre: "Il guado dei salici",
      resume: "Le pietre del guado si muovono quando si canta.",
      scenes: [
        { cle: "saules", titre: "Guado — i salici addormentati", consigne: "I salici bloccano il guado.", texte: ["I salici si chinavano sul guado come se dormissero. I loro rami toccavano l’acqua e chiudevano il passaggio."], choix: [["Cantare", "pierres"]] },
        { cle: "pierres", titre: "Guado — le pietre che cantano", consigne: "Le pietre rispondono al canto.", choix: [["Attraversare", "enigme"]] },
        { cle: "reflet", titre: "Guado — il riflesso sbagliato", consigne: "Nell’acqua Lou vede qualcun altro.", choix: [["Attraversare", "enigme"]] },
      ],
    },
    pont: {
      chapitre: "Il ponte crollato",
      resume: "Quattro modi di attraversare, tre percorsi che si ritrovano.",
      scenes: [
        { cle: "enigme", titre: "Ponte — l’enigma del guardiano", consigne: "Il ponte è crollato. Il suo guardiano pone un enigma.", texte: ["Il ponte era crollato nella gola. Il suo guardiano, un airone di pietra, aprì un occhio."], choix: [["Rispondere all’enigma", "passage"], ["Saltare di pietra in pietra", "pierre"], ["Calarsi con la corda", "corde"], ["Cercare una barca", "bateau"]] },
        { cle: "passage", titre: "Ponte — l’airone si sposta", consigne: "L’airone lascia passare Lou.", choix: [["Raggiungere l’altra riva", "rive"]] },
        { cle: "pierre", titre: "Gola — le pietre scivolose", consigne: "Una delle pietre rotola.", choix: [["Andare avanti", "rive"]] },
        { cle: "corde", titre: "Gola — la vecchia corda", consigne: "La corda si sfilaccia.", choix: [["Tenersi forte", "rive"]] },
        { cle: "bateau", titre: "Insenatura — la barca tra le canne", consigne: "Una barca è nascosta tra le canne.", choix: [["Attraversare al buio", "sommet"]] },
        { cle: "rive", titre: "Altra riva — una luce sulla collina", consigne: "Lassù, sulla collina, una luce.", choix: [["Salire sulla collina", "sommet"]] },
        { cle: "sommet", titre: "Collina — la prima lanterna", consigne: "Lou ritrova suo padre, e la prima lanterna.", texte: ["In cima alla collina Lou trovò suo padre, seduto accanto alla grande lanterna. «Sapevo che avresti seguito il canto» disse."], fin: true },
      ],
    },
  },
  correction: {
    avant: [
      "La sirena dell’ultimo traghetto suonò tre volte. lou correva sul molo, con lo zaino che gli saltava sulla sciena. Scendeva la notte e, come ogni sera, la nebia saliva dal lago.",
      "Ma stasera c’era qualcosa di strano: le lanterne del molo si spenievano una dopo l’altra, e nessuno ci soffiava sopra. In fondo alla passerella il traghetto si stava gia allontanando.",
    ],
    apres: [
      "La sirena dell’ultimo traghetto suonò tre volte. Lou correva sul molo, con lo zaino che gli saltava sulla schiena. Scendeva la notte e, come ogni sera, la nebbia saliva dal lago.",
      "Ma stasera c’era qualcosa di strano: le lanterne del molo si spegnevano una dopo l’altra, e nessuno ci soffiava sopra. In fondo alla passerella, il traghetto si stava già allontanando.",
    ],
  },
  cormoran,
};
