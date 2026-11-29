import type { PagesPubliques } from "../fr";

export const auteurSeul: PagesPubliques["auteurSeul"] = {
  titre: "Crear un librojuego por tu cuenta",
  grandTitre: "Crea tu propio librojuego",
  description: "Escribe por tu cuenta un librojuego, una historia interactiva para imprimir: la herramienta ordena los caminos, numera las secciones y compone el PDF.",
  chapeau: "Tú escribes la historia; la aplicación ordena los caminos, numera las secciones y compone el libro para imprimir.",
  lien: "Un librojuego por tu cuenta",
  creerUnCompte: "Crear una cuenta",
  gravure: "Grabado a tinta: la cubierta de paseo de un transatlántico, de noche, entre la niebla, con un abrigo abandonado en una tumbona",
  temps: [
    {
      titre: "Dibujar los caminos",
      phrase: "En «Caminos», cada escena es una tarjeta y cada opción, una pestaña debajo: ves adónde lleva cada camino y qué se queda sin continuación.",
      alt: "La vista «Caminos» de una novela policiaca en el mar: el inicio en la cubierta de paseo y sus tres opciones en pestañas, que llevan al comandante, a los bolsillos del abrigo y al camarote A-24.",
    },
    {
      titre: "Escribir las escenas",
      phrase: "Escribes cada escena y colocas sus opciones en el texto. Si tu libro los lleva, añades objetos, hoja de aventura y tiradas de dado.",
      alt: "Una escena a medio escribir: el pasajero desaparecido, reconocido bajo el hollín y vestido de fogonero, y luego dos opciones, «Llevarlo ante el comandante» y «Guardar su secreto», cada una con su número.",
    },
    {
      titre: "Componer el libro",
      phrase: "La aplicación comprueba que cada camino lleva a alguna parte, numera las secciones y compone el PDF en formato A5. Con un enlace también se lee en línea.",
      alt: "Una doble página del libro compuesto: las secciones 1 a 4, sus opciones numeradas, un final y la ilustración a tinta de un camarote de transatlántico en desorden.",
    },
  ],
  ia: {
    titre: "Con la ayuda de la IA, si quieres",
    aides: [
      { nom: "Proponer cómo sigue", phrase: "En «Caminos», di qué falta: la IA dibuja varias escenas y sus opciones, con línea de puntos, y tú te quedas con lo que te guste." },
      { nom: "Ideas para las opciones", phrase: "Para una escena en la que no sabes qué ofrecer al lector." },
      { nom: "Una primera versión", phrase: "De una escena, según lo que quieras contar en ella, para retocarla a tu manera." },
      { nom: "Corregir", phrase: "Ortografía y expresión; cada corrección se acepta o se rechaza." },
      { nom: "Ilustrar", phrase: "Las escenas, los retratos de los personajes y la portada." },
    ],
    etoiles: (offertes: number, achat: string) => `Cada petición cuesta unas estrellas: ${offertes} de regalo al crear la cuenta${achat}. Todo lo demás funciona sin ellas.`,
    achat: (prix: string, etoiles: number) => `, y después ${prix} por ${etoiles}`,
  },
  commencer: {
    titre: "Para empezar",
    texte: "Al crear el proyecto, indica que escribes por tu cuenta y, después, el tipo de historia: con opciones o clásica.",
    gratuitJusqua: (scenes: number, images: number) => `Gratis hasta ${scenes} escenas y ${images} imágenes, sin tarjeta bancaria.`,
    gratuit: "Gratis, sin límite de escenas ni de imágenes, sin tarjeta bancaria.",
    classe: { avant: "¿Escribes con una clase? ", lien: "La página de inicio", apres: " presenta el proyecto en clase." },
  },
  fin: { titre: "Te toca escribir", guide: "Leer la guía", bibliotheque: "Hojear la biblioteca" },
};
