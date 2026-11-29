import type { ContenuDesCaptures } from "./contenu";

export const cormoran: ContenuDesCaptures["cormoran"] = {
  titre: "L’ultima traversata del Cormorano",
  partie: "La traversata",
  chapitre: "La notte del 14 ottobre",
  scenes: [
    {
      cle: "1",
      titre: "Ponte passeggiata — il cappotto",
      consigne: "Lo steward ti sveglia: Varenne è scomparso. Il suo cappotto aspetta su una sedia a sdraio del ponte, nella nebbia.",
      texte: [
        "Tre colpi secchi alla tua porta. Sono le due passate quando Morel, lo steward della prima classe, ti strappa al sonno, il berretto in mano e il viso grigio. «Dottore, si tratta del signor Varenne, della A-24. Non si trova più.»",
        "Infili la giacca sopra il pigiama e lo segui fino al ponte passeggiata. La nebbia ha inghiottito l’Atlantico; le lampade del soffitto non illuminano più che il proprio alone. Su una sedia a sdraio un cappotto spigato aspetta il suo proprietario, fradicio, posato con una cura strana.",
        "«È rimasto nella sala da gioco fino a mezzanotte» mormora Morel. «Dopo, nessuno l’ha più visto.» Il parapetto gronda. Se un uomo l’ha scavalcato, il mare ha già cancellato la domanda.",
      ],
      choix: [["Esaminare il cappotto", "2"], ["Scendere alla cabina A-24", "3"], ["Svegliare il comandante", "4"]],
    },
    {
      cle: "2",
      titre: "Ponte passeggiata — le tasche",
      consigne: "Un gettone, un biglietto firmato R., e una striscia di olio da macchina sulla manica.",
      texte: [
        "Rivolti il cappotto sotto la lampada. La lana è pesante d’acqua, ma la fodera è quasi asciutta: non è rimasto a lungo sotto la pioggerella. Nella tasca interna, un gettone da cento franchi della sala da gioco e un biglietto piegato in quattro: «Stasera, o parlo. R.»",
        "Sulla manica destra una striscia nera, grassa, che sa di olio caldo. Non è un odore da ponte passeggiata. È quello dei piani che i passeggeri di prima classe non vedono mai.",
      ],
      choix: [["Scendere alla cabina A-24", "3"], ["Seguire l’odore fino alle macchine", "6"]],
    },
    {
      cle: "3",
      titre: "Cabina A-24 — il disordine",
      consigne: "La cabina è a soqquadro, ma il bicchiere non si è rovesciato. L’orologio fermo all’una e dodici.",
      texte: [
        "Morel apre la porta con il suo passe-partout. La cabina è stata messa a soqquadro: la valigia è spalancata sul letto, i cassetti dello scrittoio pendono, delle lettere coprono il tappeto come foglie morte. Sul comodino, un bicchiere di whisky mezzo pieno non ha versato una goccia.",
        "Accanto, l’orologio da taschino di Varenne è aperto, fermo all’una e dodici. «Si direbbe che abbia lottato» sussurra Morel. Tu non ne sei così sicuro: un uomo che lotta rovescia il suo bicchiere.",
      ],
      choix: [["Raccogliere le lettere", "5"], ["Bussare dalla vicina, la signora Ostrowska", "7"], ["Scendere alle macchine", "6"]],
    },
    {
      cle: "4",
      titre: "Plancia — il comandante",
      consigne: "Le Gall ti dà tempo fino all’alba.",
      texte: [
        "Il comandante Le Gall ti riceve in vestaglia, una tazza di caffè freddo in mano. Ascolta senza interromperti, poi posa la tazza con cautela.",
        "«Un passeggero in mare, dottore, è una riga sul giornale di bordo e tre giorni di telegrammi. Un passeggero assassinato è la Compagnia sulla prima pagina dei giornali di New York. Ha tempo fino all’alba per dirmi quale dei due. Poi scriverò quello che mi conviene.»",
      ],
      choix: [["Tornare a esaminare il cappotto", "2"], ["Scendere alla cabina A-24", "3"]],
    },
    {
      cle: "5",
      titre: "Cabina A-24 — le lettere",
      consigne: "I debiti, i biglietti di R., e la ricevuta di una tuta da fuochista.",
      texte: [
        "Raccogli le lettere una a una. Solleciti di banca, cortesi, poi meno cortesi. Il conto di un circolo di rue Royale che reclama quarantamila franchi. E tre biglietti con la stessa scrittura inclinata, firmati con una sola iniziale: R.",
        "L’ultimo è di ieri: «Mi ha promesso di saldare prima di New York. Non sono un uomo paziente.» Sotto la pila, la ricevuta di un sarto di Le Havre, per un articolo che non c’entra niente in un baule di prima classe: una tuta da fuochista, taglia 48.",
      ],
      choix: [["Cercare R. nella sala da gioco", "8"], ["Scendere alle macchine", "6"]],
    },
    {
      cle: "6",
      titre: "Sala macchine — l’uomo di spalle",
      consigne: "Qui si arriva in più modi. Un fuochista di spalle, che se la svigna verso le passerelle; un signore in abito da sera sceso verso l’una.",
      texte: [
        "Bisogna scendere sei scale di ferro per raggiungere la sala macchine. Qui non ci sono né notte né nebbia: le bielle salgono e ricadono in un fragore regolare, e il calore ti incolla la camicia alla schiena.",
        "Un fuochista, il berretto calcato, ti volta le spalle vicino a una lanterna. Il macchinista di guardia alza le spalle: «Un signore in abito da sera è sceso verso l’una. Perso, ha detto. L’ho rimandato di sopra. Almeno, credo.» Quando ti giri, il fuochista è sparito su per la scala delle passerelle.",
      ],
      choix: [["Frugare nel deposito del carbone", "9"], ["Salire sulle passerelle", "10"]],
    },
    {
      cle: "7",
      titre: "Corridoio — la signora Ostrowska",
      consigne: "Delle voci verso l’una, un nome: Raymond. Poi un rumore di cassetti.",
      texte: [
        "La signora Ostrowska apre la porta quanto permette la catena di sicurezza. Non dormiva: non si dorme, dice, accanto a un uomo che cammina avanti e indietro da Le Havre.",
        "«Verso l’una ci sono state delle voci. Un uomo è entrato da lui; lui l’ha chiamato Raymond. Poi più niente, e dopo quel rumore di cassetti, a lungo. Come qualcuno che cerca. O che vuole far credere di aver cercato.» Richiude senza aspettare la tua risposta.",
      ],
      choix: [["Cercare Raymond nella sala da gioco", "8"], ["Scendere alle macchine", "6"]],
    },
    {
      cle: "8",
      titre: "Sala da gioco — Raymond",
      consigne: "Raymond non nega niente: un morto non rimborsa nessuno. Segnala la scialuppa numero sette.",
      texte: [
        "La sala da gioco è chiusa da mezzanotte, ma sopra il tavolo del baccarà brucia ancora una lampada. Raymond Delorme conta i gettoni, in gilet, una sigaretta spenta tra le labbra. Non nega niente: Varenne gli deve una fortuna, e verso l’una è passato davvero dalla A-24.",
        "«Per pagarmi, dottore, bisogna essere vivi. Un morto non rimborsa nessuno. Mi ha giurato che a New York avrebbe avuto il denaro, e sorrideva, il che mi ha preoccupato.» Schiaccia la sigaretta. «Vada a vedere la scialuppa numero sette. Risalendo l’ho trovata allentata.»",
      ],
      choix: [["Andare alla scialuppa numero sette", "11"], ["Scendere alle macchine", "6"]],
    },
    {
      cle: "9",
      titre: "Deposito del carbone — la porta",
      consigne: "L’abito di Varenne sotto il carbone, poi la porta che si richiude. Fine.",
      texte: [
        "Il deposito del carbone è una caverna nera dove l’aria brucia la gola. Avanzi alla luce di una lampada presa in prestito, e il tuo piede urta qualcosa di molle: un abito da sera, appallottolato, sepolto sotto il carbone.",
        "Dietro di te la porta d’acciaio sbatte. Il chiavistello gira dall’esterno. Bussi, gridi, ma il frastuono delle macchine copre tutto. Ti apriranno solo al mattino, quando i fuochisti torneranno a riempire le pale. All’alba il comandante Le Gall avrà scritto quello che gli conviene.",
      ],
      fin: true,
    },
    {
      cle: "10",
      titre: "Passerelle — il fuochista",
      consigne: "Il fuochista è Varenne. Confessa la sua messinscena.",
      texte: [
        "Ti arrampichi fino alla passerella più alta, sopra i cilindri. L’uomo con il berretto è lì, appoggiato alla ringhiera, e stavolta non può più voltarti le spalle. Sotto la fuliggine riconosci i baffi curati di Édouard Varenne.",
        "Non cerca di mentire a lungo. Rovinato, minacciato, ha inscenato la propria scomparsa: il cappotto sul ponte, la cabina a soqquadro, l’orologio fermo perché lo si credesse caduto in mare. Un fuochista, pagato con il suo ultimo anello, gli presta la cuccetta. «A New York, dottore, scendo con l’equipaggio, ed Édouard Varenne non esiste più. Che cosa decide?»",
      ],
      choix: [["Condurlo dal comandante", "12"], ["Mantenere il suo segreto", "13"]],
    },
    {
      cle: "11",
      titre: "Scialuppa numero sette — tracce nere",
      consigne: "Una scialuppa allentata, vuota; tracce di suole nere che scendono.",
      texte: [
        "La scialuppa numero sette pende un po’ storta dalle sue gru. Una cinghia è stata slacciata, poi riallacciata in fretta. Dentro, nessuno. Sul ponte, impronte di suole nere, quasi cancellate dalla pioggerella, portano verso un boccaporto di servizio.",
        "Non vanno verso il mare. Scendono.",
      ],
      choix: [["Seguire le tracce fino alle macchine", "6"]],
    },
    {
      cle: "12",
      titre: "Plancia — l’alba",
      consigne: "Varenne davanti al comandante. Fine.",
      texte: [
        "Il giorno si leva su un mare di stagno quando spingi Varenne, in tuta da fuochista, nella cabina del comandante. Le Gall lo guarda a lungo, poi si volta verso di te. «Un passeggero ritrovato, dottore. Ecco una riga che mi piace scrivere su un giornale di bordo.»",
        "Varenne sbarcherà a New York con il suo nome e i suoi debiti, e Raymond lo aspetterà sulla banchina. Tu torni finalmente a dormire. Fuori, la nebbia si alza.",
      ],
      fin: true,
    },
    {
      cle: "13",
      titre: "Passerelle — il segreto",
      consigne: "Mantieni il segreto. Fine.",
      texte: [
        "Ridiscendi senza una parola. All’alba dici al comandante quello che spera di sentire: un uomo ubriaco, un parapetto scivoloso, una notte senza testimoni. Le Gall scrive la riga e ti ringrazia.",
        "Sei giorni dopo, a New York, un fuochista in più scende la passerella dell’equipaggio, il berretto basso. Non lo guardi andare via. Ma a lungo, attraversando il ponte passeggiata, cercherai con gli occhi un cappotto spigato.",
      ],
      fin: true,
    },
  ],
};
