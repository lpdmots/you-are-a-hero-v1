import type { ContenuDesCaptures } from "./contenu";
import { cormoran } from "./es-cormoran";

export const contenu: ContenuDesCaptures = {
  enseignante: "maestra López",
  classe: "5.º B",
  eleves: ["Lucía", "Hugo", "Martina", "Mateo", "Sofía", "Daniel", "Valeria", "Pablo"],
  titre: "El barco de la niebla",
  univers: "Un pueblo a orillas de un lago del que la niebla nunca se va. Los faroles del muelle mantienen la niebla a raya; esta noche se apagan, uno tras otro.",
  enjeu: "Lou tiene que encontrar el primer farol antes del amanecer y traer a su padre de vuelta a casa.",
  heros: {
    nom: "Lou",
    description: "Lou tiene diez años y es hijo del último barquero del pueblo. Conoce el canto de los faroles, pero le da miedo el agua.\nSiempre lleva consigo el farolillo de su padre.",
    idees: ["Tiene un secreto: no sabe nadar", "Habla con su farol", "Nunca se pierde en la oscuridad"],
  },
  personnage: { nom: "Pluma", description: "La lechuza mensajera, de plumas plateadas: enseña el camino sin decir ni una palabra." },
  objets: [["Farol", "Ilumina la oscuridad"], ["Mapa", "Muestra los caminos escondidos"]],
  action: "Marca el farol en tu hoja de aventura.",
  regles: "Empiezas con un farol y cinco puntos de valor. Cuando no te quede ninguno, vuelve al muelle.",
  quai: {
    partie: "El muelle de los faroles",
    chapitre: "El último barco",
    resume: "El último barco se va sin Lou y los faroles se apagan.",
    scenes: [
      {
        cle: "sirene",
        titre: "Muelle — la sirena del último barco",
        consigne: "Suena la sirena del último barco. Lou corre por el muelle, pero esta noche algo raro pasa con los faroles.",
        liste: ["Describir el muelle al anochecer.", "Mostrar que Lou tiene prisa.", "Terminar con el barco que se aleja."],
        texte: [
          "La sirena del último barco sonó tres veces. Lou corrió por el muelle, con la mochila dándole saltos en la espalda. Caía la noche y, como todas las tardes, la niebla subía del lago.",
          "Pero aquella noche algo raro pasaba: los faroles del muelle se apagaban uno a uno y nadie los soplaba. Al final de la pasarela, el barco ya se alejaba.",
        ],
        choix: [["Correr hasta la pasarela", "passerelle"], ["Mirar los faroles", "lanterne"]],
      },
      { cle: "passerelle", titre: "Pasarela — el barco se aleja", consigne: "Lou salta demasiado tarde: el barco se ha ido.", liste: ["Describir el agua negra.", "Decir lo que siente Lou."], texte: ["Lou saltó, pero la pasarela ya se balanceaba en el vacío. Se agarró a la barandilla. Debajo de él, el agua estaba negra y en silencio."], choix: [["Volver a subir al muelle", "lanterne"], ["Seguir a la lechuza", "carte"]] },
      {
        cle: "lanterne",
        titre: "Muelle — el farol que parpadea",
        consigne: "Un farol parpadea todavía al final del muelle. Lou se acerca.",
        liste: ["Describir la luz.", "Hacer que la niebla sea cada vez más espesa.", "Terminar con la cabaña."],
        texte: [
          "Lou se acercó a los faroles. Estaban todos apagados menos uno, al final del todo, que parpadeaba como un faro muy pequeño.",
          "Cuanto más avanzaba, más espesa se volvía la niebla a su alrededor. El farol seguía parpadeando: tres destellos cortos y uno largo. Parecía una señal. Iluminaba una cabaña que Lou no había visto nunca.",
        ],
        choix: [["Seguir la señal", "carte"]],
      },
      {
        cle: "carte",
        titre: "Cabaña del barquero — el mapa olvidado",
        consigne: "En la cabaña, Lou encuentra la gorra de su padre y un mapa.",
        liste: ["Describir el olor de la cabaña.", "Decir cómo reconoce Lou la gorra."],
        texte: ["La puerta de la cabaña chirrió. Dentro, todo olía a madera mojada y a cera de vela. Encima de la mesa, Lou reconoció la gorra de su padre.", "Debajo de la gorra había un mapa del lago, con una cruz dibujada con tinta roja en medio de la niebla."],
        choix: [["Desplegar el mapa", "anime"], ["Salir al embarcadero", "barque"]],
      },
      { cle: "anime", titre: "Cabaña — el mapa cobra vida", consigne: "Las líneas del mapa empiezan a moverse.", liste: ["Describir lo que se mueve.", "Elegir una primera dirección."], texte: ["La tinta del mapa empezó a moverse. La cruz roja se deslizó despacio hacia el bosque hundido."], choix: [["Seguir la cruz", "sentier"]] },
      { cle: "barque", titre: "Muelle — la barca sin remero", consigne: "Una barca llega sola al muelle.", liste: ["Describir la barca.", "Mostrar que Lou duda."], choix: [["Subir a la barca", "sentier"]] },
    ],
  },
  foret: {
    partie: "El bosque hundido",
    lisiere: {
      chapitre: "La linde del bosque",
      resume: "Dos caminos, un canto entre los helechos: Lou entra en el bosque.",
      scenes: [
        { cle: "sentier", titre: "Linde — los faroles se apagan", consigne: "Lou desembarca en la linde del bosque. Detrás de él se apaga el último farol.", liste: ["Describir el bosque de noche."], texte: ["La barca tocó la orilla sin hacer ruido. Detrás de Lou, el último farol del muelle se apagó. Delante de él, dos senderos se metían entre los árboles."], choix: [["Tomar el sendero de los helechos", "fougeres"], ["Tomar el sendero de piedra", "souche"]] },
        { cle: "fougeres", titre: "Sendero — el canto de los helechos", consigne: "De los helechos sale un canto.", liste: ["Describir el canto.", "Dar curiosidad al lector."], texte: ["De los helechos salió un canto, tan suave que Lou creyó que soñaba. Era el canto de los faroles."], choix: [["Seguir el canto", "chouette"]] },
        { cle: "souche", titre: "Sendero — el tocón hueco", consigne: "Lou se esconde en un tocón hueco.", texte: ["Lou se metió en el tocón hueco. Por encima de él pasaron unos pasos lentos y pesados."], choix: [["Esperar", "chouette"]] },
        { cle: "chouette", titre: "Claro — la lechuza mensajera", consigne: "Pluma, la lechuza, trae un mensaje.", texte: ["La lechuza llevaba una carta en el pico. Lou conocía esa letra: era la de su padre."], choix: [["Leer la carta", "deuxchemins"]] },
        { cle: "deuxchemins", titre: "Claro — los dos caminos se juntan", consigne: "Los dos caminos se vuelven a juntar.", choix: [["Bajar al vado", "saules"]] },
      ],
    },
    gue: {
      chapitre: "El vado de los sauces",
      resume: "Las piedras del vado se mueven cuando alguien canta.",
      scenes: [
        { cle: "saules", titre: "Vado — los sauces dormidos", consigne: "Los sauces cierran el paso del vado.", texte: ["Los sauces se inclinaban sobre el vado como si durmieran. Sus ramas tocaban el agua y cerraban el paso."], choix: [["Cantar", "pierres"]] },
        { cle: "pierres", titre: "Vado — las piedras que cantan", consigne: "Las piedras contestan al canto.", choix: [["Cruzar", "enigme"]] },
        { cle: "reflet", titre: "Vado — el reflejo equivocado", consigne: "En el agua, Lou ve a otra persona.", choix: [["Cruzar", "enigme"]] },
      ],
    },
    pont: {
      chapitre: "El puente hundido",
      resume: "Cuatro maneras de cruzar, tres caminos que se juntan.",
      scenes: [
        { cle: "enigme", titre: "Puente — el enigma del guardián", consigne: "El puente se ha hundido. Su guardián plantea un enigma.", texte: ["El puente se había hundido en el barranco. Su guardián, una garza de piedra, abrió un ojo."], choix: [["Resolver el enigma", "passage"], ["Saltar de piedra en piedra", "pierre"], ["Bajar por la cuerda", "corde"], ["Buscar una barca", "bateau"]] },
        { cle: "passage", titre: "Puente — la garza se aparta", consigne: "La garza deja pasar a Lou.", choix: [["Caminar hasta la otra orilla", "rive"]] },
        { cle: "pierre", titre: "Barranco — las piedras resbaladizas", consigne: "Una de las piedras rueda.", choix: [["Seguir adelante", "rive"]] },
        { cle: "corde", titre: "Barranco — la cuerda vieja", consigne: "La cuerda se deshilacha.", choix: [["Agarrarse fuerte", "rive"]] },
        { cle: "bateau", titre: "Arroyo — la barca entre los juncos", consigne: "Hay una barca escondida entre los juncos.", choix: [["Cruzar a oscuras", "sommet"]] },
        { cle: "rive", titre: "Otra orilla — una luz en la colina", consigne: "En lo alto de la colina, una luz.", choix: [["Subir a la colina", "sommet"]] },
        { cle: "sommet", titre: "Colina — el primer farol", consigne: "Lou encuentra a su padre y el primer farol.", texte: ["En lo alto de la colina, Lou encontró a su padre sentado junto al gran farol. «Sabía que seguirías el canto», le dijo."], fin: true },
      ],
    },
  },
  correction: {
    avant: [
      "La sirena del último barco sonó tres veces. Lou corrio por el muelle, con la mochila dandole saltos en la espalda, caía la noche y, como todas las tardes, la niebla suvía del lago.",
      "Pero aquella noche algo raro pasaba: los faroles del muelle se apagaban uno a uno y nadie los soplava. Al final de la pasarela el barco ya se alejaba.",
    ],
    apres: [
      "La sirena del último barco sonó tres veces. Lou corrió por el muelle, con la mochila dándole saltos en la espalda. Caía la noche y, como todas las tardes, la niebla subía del lago.",
      "Pero aquella noche algo raro pasaba: los faroles del muelle se apagaban uno a uno y nadie los soplaba. Al final de la pasarela, el barco ya se alejaba.",
    ],
  },
  cormoran,
};
