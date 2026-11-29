import type { ContenuDesCaptures } from "./contenu";

/** « La última travesía del Cormorán », traduction de scripts/exemples/cormoran.ts : au présent, le lecteur vouvoyé (usted). */
export const cormoran: ContenuDesCaptures["cormoran"] = {
  titre: "La última travesía del Cormorán",
  partie: "La travesía",
  chapitre: "La noche del 14 de octubre",
  scenes: [
    {
      cle: "1",
      titre: "Cubierta de paseo — el abrigo",
      consigne: "El camarero le despierta: Varenne ha desaparecido. Su abrigo espera en una tumbona de cubierta, entre la niebla.",
      texte: [
        "Tres golpes secos en su puerta. Son más de las dos cuando Morel, el camarero de primera, le arranca del sueño, con la gorra en la mano y la cara gris. «Doctor, es el señor Varenne, del A-24. No lo encontramos».",
        "Se pone la chaqueta encima del pijama y lo sigue hasta la cubierta de paseo. La niebla se ha tragado el Atlántico; las lámparas del techo ya solo alumbran su propio halo. En una tumbona, un abrigo de espiga espera a su dueño, empapado, colocado con un esmero extraño.",
        "«Estuvo en el salón de juego hasta medianoche —murmura Morel—. Después, nadie lo ha visto». La borda chorrea. Si un hombre ha saltado por ella, el mar ya ha borrado la pregunta.",
      ],
      choix: [["Examinar el abrigo", "2"], ["Bajar al camarote A-24", "3"], ["Despertar al comandante", "4"]],
    },
    {
      cle: "2",
      titre: "Cubierta de paseo — los bolsillos",
      consigne: "Una ficha, una nota firmada R. y un rastro de aceite de máquina en la manga.",
      texte: [
        "Da la vuelta al abrigo bajo la lámpara. La lana pesa, cargada de agua, pero el forro está casi seco: no ha pasado mucho tiempo bajo la llovizna. En el bolsillo interior, una ficha de cien francos del salón de juego y una nota doblada en cuatro: «Esta noche, o hablo. R.».",
        "En la manga derecha, un rastro negro y grasiento que huele a aceite caliente. No es un olor de cubierta de paseo. Es el de los pisos que los pasajeros de primera no ven nunca.",
      ],
      choix: [["Bajar al camarote A-24", "3"], ["Seguir el olor hasta las máquinas", "6"]],
    },
    {
      cle: "3",
      titre: "Camarote A-24 — el desorden",
      consigne: "El camarote está revuelto, pero el vaso no se ha derramado. El reloj, parado a la una y doce.",
      texte: [
        "Morel abre la puerta con su llave maestra. El camarote está patas arriba: la maleta bosteza sobre la cama, los cajones del escritorio cuelgan, las cartas cubren la alfombra como hojas muertas. En la mesilla de noche, un vaso de whisky a medio llenar no ha derramado ni una gota.",
        "Al lado, el reloj de bolsillo de Varenne está abierto, parado a la una y doce. «Se diría que se ha peleado», susurra Morel. Usted no está tan seguro: un hombre que se pelea tira su vaso.",
      ],
      choix: [["Recoger las cartas", "5"], ["Llamar a la puerta de la vecina, la señora Ostrowska", "7"], ["Bajar a las máquinas", "6"]],
    },
    {
      cle: "4",
      titre: "Puente de mando — el comandante",
      consigne: "Le Gall le da de plazo hasta el amanecer.",
      texte: [
        "El comandante Le Gall le recibe en bata, con una taza de café frío en la mano. Escucha sin interrumpirle y luego deja la taza con cuidado.",
        "«Un pasajero en el mar, doctor, es una línea en el cuaderno de bitácora y tres días de telegramas. Un pasajero asesinado es la Compañía en la portada de los periódicos de Nueva York. Tiene hasta el amanecer para decirme cuál de los dos. Después, escribiré lo que me convenga».",
      ],
      choix: [["Volver a examinar el abrigo", "2"], ["Bajar al camarote A-24", "3"]],
    },
    {
      cle: "5",
      titre: "Camarote A-24 — las cartas",
      consigne: "Las deudas, las notas de R. y el recibo de un mono de fogonero.",
      texte: [
        "Recoge las cartas una a una. Avisos de bancos, corteses, luego menos corteses. La cuenta de un círculo de la calle Royale que reclama cuarenta mil francos. Y tres notas con la misma letra inclinada, firmadas con una sola inicial: R.",
        "La última es de ayer: «Me prometió pagar antes de Nueva York. No soy un hombre paciente». Debajo del montón, el recibo de un sastre de El Havre por una prenda que no pinta nada en un baúl de primera clase: un mono de fogonero, talla 48.",
      ],
      choix: [["Buscar a R. en el salón de juego", "8"], ["Bajar a las máquinas", "6"]],
    },
    {
      cle: "6",
      titre: "Sala de máquinas — el hombre de espaldas",
      consigne: "Se llega aquí de varias maneras. Un fogonero de espaldas que se escabulle hacia las pasarelas; un señor de frac que bajó hacia la una.",
      texte: [
        "Hay que bajar seis escalas de hierro para llegar a la sala de máquinas. Aquí no hay ni noche ni niebla: las bielas suben y caen con un estruendo regular, y el calor pega la camisa a la espalda.",
        "Un fogonero, con la gorra calada, le da la espalda cerca de un farol. El maquinista de guardia se encoge de hombros: «Un señor de frac bajó hacia la una. Que se había perdido, dijo. Lo mandé para arriba. Bueno, eso creo». Cuando usted se vuelve, el fogonero ha desaparecido por la escala de las pasarelas.",
      ],
      choix: [["Registrar la carbonera", "9"], ["Subir a las pasarelas", "10"]],
    },
    {
      cle: "7",
      titre: "Pasillo — la señora Ostrowska",
      consigne: "Voces hacia la una, un nombre: Raymond. Después, un ruido de cajones.",
      texte: [
        "La señora Ostrowska abre la puerta lo que da de sí la cadena. No dormía: no se puede dormir, dice, al lado de un hombre que no para de andar de un lado a otro desde El Havre.",
        "«Hacia la una hubo voces. Un hombre entró en su camarote; él lo llamó Raymond. Luego, nada más, y después ese ruido de cajones, mucho rato. Como alguien que busca. O que quiere que se crea que ha buscado». Cierra sin esperar su respuesta.",
      ],
      choix: [["Buscar a Raymond en el salón de juego", "8"], ["Bajar a las máquinas", "6"]],
    },
    {
      cle: "8",
      titre: "Salón de juego — Raymond",
      consigne: "Raymond no niega nada: un muerto no paga a nadie. Señala el bote número siete.",
      texte: [
        "El salón de juego está cerrado desde medianoche, pero aún arde una lámpara sobre la mesa de bacará. Raymond Delorme cuenta fichas, en chaleco, con un cigarrillo apagado en los labios. No niega nada: Varenne le debe una fortuna y, sí, pasó por el A-24 hacia la una.",
        "«Para pagarme, doctor, hay que estar vivo. Un muerto no paga a nadie. Me juró que tendría el dinero en Nueva York, y sonreía, cosa que me inquietó». Aplasta el cigarrillo. «Vaya a ver el bote número siete. Al subir, lo encontré suelto».",
      ],
      choix: [["Ir al bote número siete", "11"], ["Bajar a las máquinas", "6"]],
    },
    {
      cle: "9",
      titre: "Carbonera — la puerta",
      consigne: "El frac de Varenne bajo el carbón y, después, la puerta que se cierra. Fin.",
      texte: [
        "La carbonera es una caverna negra donde el aire quema la garganta. Avanza a la luz de una lámpara prestada y su pie tropieza con algo blando: un traje de etiqueta, hecho una bola, enterrado bajo el carbón.",
        "A su espalda, la puerta de acero se cierra de golpe. El cerrojo gira desde fuera. Golpea, grita, pero el estrépito de las máquinas lo tapa todo. No le abrirán hasta la mañana, cuando los fogoneros vuelvan a llenar sus palas. Al amanecer, el comandante Le Gall habrá escrito lo que le conviene.",
      ],
      fin: true,
    },
    {
      cle: "10",
      titre: "Pasarelas — el fogonero",
      consigne: "El fogonero es Varenne. Confiesa su puesta en escena.",
      texte: [
        "Trepa hasta la pasarela más alta, por encima de los cilindros. El hombre de la gorra está ahí, apoyado en la barandilla, y esta vez ya no puede darle la espalda. Bajo el hollín, reconoce el bigote recortado de Édouard Varenne.",
        "No intenta mentir mucho tiempo. Arruinado, amenazado, ha montado su propia desaparición: el abrigo en la cubierta, el camarote revuelto, el reloj parado para que lo crean caído al mar. Un fogonero, pagado con su último anillo, le presta la litera. «En Nueva York, doctor, bajo con la tripulación, y Édouard Varenne deja de existir. ¿Qué decide usted?».",
      ],
      choix: [["Llevarlo ante el comandante", "12"], ["Guardar su secreto", "13"]],
    },
    {
      cle: "11",
      titre: "Bote número siete — huellas negras",
      consigne: "Un bote suelto, vacío; huellas de suelas negras que bajan.",
      texte: [
        "El bote número siete cuelga un poco torcido de sus pescantes. Una correa se ha soltado y luego se ha vuelto a atar deprisa. Dentro, nadie. En la cubierta, huellas de suelas negras, casi borradas por la llovizna, llevan hacia una escotilla de servicio.",
        "No van hacia el mar. Bajan.",
      ],
      choix: [["Seguir las huellas hasta las máquinas", "6"]],
    },
    {
      cle: "12",
      titre: "Puente de mando — el amanecer",
      consigne: "Varenne ante el comandante. Fin.",
      texte: [
        "Amanece sobre un mar de estaño cuando usted empuja a Varenne, vestido de fogonero, al camarote del comandante. Le Gall lo mira largo rato y luego se vuelve hacia usted. «Un pasajero encontrado, doctor. Esa sí es una línea que me gusta escribir en un cuaderno de bitácora».",
        "Varenne desembarcará en Nueva York con su nombre y con sus deudas, y Raymond lo esperará en el muelle. Usted vuelve por fin a dormir. Fuera, la niebla se levanta.",
      ],
      fin: true,
    },
    {
      cle: "13",
      titre: "Pasarelas — el secreto",
      consigne: "Usted guarda el secreto. Fin.",
      texte: [
        "Baja sin decir palabra. Al amanecer, le cuenta al comandante lo que espera oír: un hombre borracho, una borda resbaladiza, una noche sin testigos. Le Gall escribe la línea y le da las gracias.",
        "Seis días después, en Nueva York, un fogonero de más baja por la pasarela de la tripulación, con la gorra calada. Usted no lo mira marcharse. Pero durante mucho tiempo, al cruzar la cubierta de paseo, buscará con los ojos un abrigo de espiga.",
      ],
      fin: true,
    },
  ],
};
