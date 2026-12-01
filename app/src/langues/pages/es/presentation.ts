import type { Offre } from "@/domaine/offre";
import type { PagesPubliques } from "../fr";

export const presentation: PagesPubliques["presentation"] = {
  description:
    "Aplicación web gratuita para escribir un libro con tu clase de Primaria: un librojuego (una historia interactiva con opciones) o una historia clásica, que se lee de principio a fin. Cada alumno escribe sus escenas, la aplicación guía al docente en cada etapa, y el libro se imprime en PDF y se lee en línea.",
  definition:
    "Un librojuego es un relato dividido en secciones numeradas: al final de cada una, el lector elige cómo sigue y pasa a la sección indicada, de modo que cada lectura es una aventura distinta. También se habla de historia interactiva o de ficción interactiva.",
  histoireClassique:
    "La herramienta sirve también para escribir una historia clásica, que se lee de principio a fin, sin opciones ni números de sección: un cuento, un relato de aventuras, una novela. El docente elige el tipo de historia al crear el proyecto; la preparación, la escritura de los alumnos, la revisión, el PDF y la lectura en línea son iguales.",
  systeme: "Navegador web",
  metierDuFondateur: "Maestro francés de Primaria",
  offres: {
    gratuit: "Gratis",
    pass: "Pase del libro",
    passDescription: (etoiles: number) => `Por libro, con un solo pago: sin límite de escenas ni de imágenes, y ${etoiles} estrellas.`,
    etoiles: (n: number) => `${n} estrellas`,
    etoilesDescription: "Una recarga de estrellas para las ayudas de IA.",
  },
  video: { nom: "Once Upon a Classroom en vídeo", description: "Una visita a la herramienta, de la preparación en clase al libro impreso." },
  llms: {
    genre: "Librojuego",
    classique: "Historia clásica",
    pourQui: "Para quién",
    publics: [
      "Docentes de Primaria y su clase, con la aplicación en español: jóvenes autores desde los 6 años, escribiendo con ayuda o dictando al adulto; la edad de los lectores se ajusta para cada libro.",
      "Un adulto también puede escribir por su cuenta su propio libro, con opciones o clásico, sin clase.",
    ],
    projet: "Cómo es un proyecto",
    etapes: [
      "Se prepara entre todos, proyectado en la pizarra, etapa por etapa: el mundo, los héroes, el reto, y después los capítulos y las escenas.",
      "Cada alumno escribe sus escenas, en su cuaderno con una ficha de escritura con su nombre o directamente en la pantalla; el docente sigue los textos por escribir, leer o retocar, pide retoques y valida.",
      "El libro toma forma: la aplicación compone el PDF para imprimir y, en un librojuego, comprueba los caminos y numera las secciones; el docente revisa y ajusta; los alumnos lo leen en línea con su código, y puede entrar en la biblioteca pública del sitio.",
    ],
    deuxRecits:
      "Dos tipos de historia, a elegir para cada proyecto: un librojuego o una historia clásica. Nada que instalar; bastan unos pocos ordenadores; el docente abre la clase y cada alumno entra con su nombre y su código, sin correo electrónico. Los alumnos no tienen acceso a ninguna IA.",
    cout: "Cuánto cuesta",
    gratuitJusqua: (o: Offre) => `Gratis para un libro de hasta ${o.scenesGratuites} escenas y ${o.imagesGratuites} imágenes, sin tarjeta bancaria.`,
    pass: (o: Offre, prix: (centimes: number) => string) => `Pase del libro: ${prix(o.prixDuPass)} por libro, con un solo pago; quita estos límites para ese libro y da ${o.etoilesDuPass} estrellas.`,
    gratuit: "Gratis, sin límite de escenas ni de imágenes, sin tarjeta bancaria: la preparación, la escritura de los alumnos, el PDF y la lectura en línea. Un regalo para los compañeros mientras los gastos de alojamiento sean asumibles.",
    etoilesVendues: (o: Offre, prix: (centimes: number) => string) =>
      `Las ayudas de IA, opcionales y solo para el docente, tienen un coste en cada petición y se pagan con estrellas: ${o.etoilesOffertes} de regalo al crear la cuenta, ${prix(o.prixDeLaRecharge)} por ${o.etoilesDeLaRecharge} más. Sin suscripción.`,
    etoiles: (o: Offre) => `Las ayudas de IA, opcionales y solo para el docente, se pagan con estrellas, ${o.etoilesOffertes} de regalo al crear la cuenta.`,
    quiLeFait: "Quién lo hace",
    auteur: (editeur: string, contact: string) =>
      `Creado por Nicolas Coussot, maestro francés de Primaria: primero una historia clásica con su clase, después seis años de librojuegos, con herramientas que ha ido mejorando hasta esta. Editado por ${editeur}. Contacto: ${contact}.`,
    pages: "Páginas",
    accueil: ["Inicio", "la herramienta, los dos tipos de historia, un proyecto en tres pasos, libros de clase, los precios."],
    bibliotheque: ["La biblioteca", "librojuegos e historias clásicas escritos por clases con la herramienta, para leer en línea gratis, sin cuenta; de momento, en francés."],
    aide: ["Ayuda", "un tutorial en vídeo de alrededor de un minuto para cada etapa del proyecto, un vídeo de dos minutos y medio sobre las ayudas de la IA, las preguntas frecuentes (edad de los alumnos, duración de un proyecto, material, precio) y los modelos para descargar."],
    ressources: "lecciones, fichas de investigación, carteles y carta a las familias para imprimir, gratis, ordenados por momento del proyecto, con la relación con el currículo.",
    guide: "el método de un maestro de Primaria, en quince preguntas, de la lectura de librojuegos a la impresión; con sus cifras reales (seis años de libros, dos libros de 213 y 323 escenas).",
    auteurSeul: "para un adulto que escribe por su cuenta su librojuego, sin clase; los caminos, la escritura de las escenas, el PDF para imprimir.",
    professeurs: "para docentes de idiomas: el idioma del libro, el de las pantallas, lo que escribe cada nivel.",
    confidentialite: ["Privacidad", "los datos que se guardan, la IA, la medición de audiencia."],
    conditions: "Condiciones de uso",
    mentions: "Aviso legal",
    autresLangues: "En los otros idiomas",
    documents: "Documentos para imprimir",
    documentsTexte: { avant: "Gratis, en PDF, con licencia Creative Commons BY-NC 4.0; presentados en la página ", lien: "Recursos", apres: "." },
  },
};
