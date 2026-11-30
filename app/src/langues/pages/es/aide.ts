import type { Question } from "@/domaine/textes-publics";
import type { PagesPubliques } from "../fr";

const questions: Question[] = [
  {
    question: "¿Cómo se empieza?",
    reponse: "Crea una cuenta y luego tu primer proyecto: se abre en la Preparación. La clase se crea cuando los alumnos empiezan a escribir.",
  },
  {
    question: "¿Qué es un librojuego?",
    reponse: "Un relato dividido en secciones numeradas: al final de cada una, el lector elige cómo sigue («Si abres la puerta, ve al 12»). Cada lectura es una aventura distinta. La herramienta también permite escribir una historia clásica.",
    guide: "",
  },
  {
    question: "¿Se puede escribir una historia clásica con la clase?",
    reponse: "Sí. Al crear el proyecto, eliges entre una historia con opciones, el librojuego, y una historia clásica, que se lee de principio a fin, sin opciones ni números de sección. La preparación, la escritura de los alumnos, la revisión, el PDF y la lectura en línea son iguales. Esta elección no se puede cambiar después.",
    exemple: true,
  },
  {
    question: "¿A partir de qué edad?",
    reponse: "Los alumnos escriben desde los 6 años. Para cada libro indicas la edad de sus lectores, que aparece en la biblioteca.",
    guide: "age",
  },
  {
    question: "¿Cuánto dura un proyecto?",
    reponse: "De uno a tres meses de escritura: un mes y medio más o menos, a veces tres, para un primer libro de unas 80 escenas; tres meses para un libro grande de 200 a 300 escenas, sin contar la preparación.",
    guide: "temps",
  },
  {
    question: "¿Qué material necesito?",
    reponse: "Un navegador, en los ordenadores o las tabletas de la clase: varios alumnos escriben a la vez, cada uno en su equipo, o por turnos en uno solo. Las lecciones, las fichas y los carteles para imprimir están en la página Recursos.",
    ressources: true,
  },
  {
    question: "¿Dónde encuentro los códigos de los alumnos?",
    reponse: "En «Mis clases», al abrir la clase: cada alumno tiene su código, y desde ahí se imprimen el cartel de la clase y las etiquetas.",
  },
  {
    question: "¿Necesitan los alumnos un correo electrónico?",
    reponse: "No. Tú abres la clase en un ordenador con su usuario y su contraseña; cada alumno elige su nombre y escribe su código.",
  },
  {
    question: "¿Puedo escribir por mi cuenta, sin clase?",
    reponse: "Sí. En «¿Quién escribe?», al crear el proyecto, responde «Yo»: escribes tú todas las escenas, sin alumnos, para un librojuego o una historia clásica. Las etapas son las mismas, hasta el PDF y la lectura en línea.",
    seul: true,
  },
  {
    question: "¿Se puede escribir un libro en otro idioma?",
    reponse: "Sí. El idioma del libro se elige al crear el proyecto: español, inglés, francés, alemán, italiano, portugués, neerlandés o polaco. No es el de las pantallas: unos alumnos que usan la herramienta en español pueden escribir un libro en inglés.",
    langues: true,
  },
  {
    question: "¿Es gratis?",
    reponse: "Sí: la preparación, la escritura de los alumnos, el PDF y la lectura en línea, sin límite de escenas ni de imágenes, sin tarjeta bancaria. Solo las ayudas de IA, opcionales, se pagan con estrellas: cada petición tiene un coste, y una cuenta nueva recibe algunas para probar.",
    gratuit: true,
  },
  {
    question: "¿Qué son las estrellas?",
    reponse: "Las ayudas de IA, opcionales, gastan estrellas según lo que cuestan. Una cuenta nueva recibe algunas para probar, y se pueden comprar más; tu saldo está en «Mi cuenta». Todo lo demás funciona sin ellas.",
  },
  {
    question: "¿Para qué sirve el pase?",
    reponse: "Se paga una sola vez por un libro: quita para siempre los límites del libro gratuito (escenas e imágenes) y da estrellas.",
    pass: true,
  },
  {
    question: "¿Puedo compartir el libro con las familias?",
    reponse: "Sí. Tus alumnos lo leen en casa con su código de clase, incluso cuando acaba el curso, y las familias lo leen con un enlace. También puedes proponerlo a la biblioteca del sitio, donde cualquiera puede leerlo, después de pedir a los representantes legales de los alumnos que firmen una autorización de difusión.",
  },
  {
    question: "¿Cómo lo elimino todo?",
    reponse: "Desde «Mi cuenta», «Eliminar mi cuenta» borra al momento tus proyectos, tus clases, tus imágenes y tus libros compartidos.",
  },
  {
    question: "¿En qué se diferencia de Twine o de Book Creator?",
    reponse: "Twine sirve para escribir ficción interactiva en pantalla; Book Creator, para hacer libros digitales ilustrados. Once Upon a Classroom está hecho para escribir entre varios una historia con opciones: cada alumno escribe sus escenas, tú lees y validas, y la herramienta comprueba los caminos y compone un libro para imprimir.",
  },
];

export const aide: PagesPubliques["aide"] = {
  titreDOnglet: "Ayuda, tutoriales en vídeo y preguntas frecuentes",
  description: "Un tutorial en vídeo para cada etapa, del acceso de los alumnos al libro impreso, y respuestas a las preguntas frecuentes: edad, duración, precio.",
  sansTutos: {
    titreDOnglet: "Ayuda y preguntas frecuentes",
    description: "Respuestas a las preguntas frecuentes sobre la herramienta: edad de los alumnos, duración de un proyecto, material, precio.",
    chapeau: "Las respuestas a las preguntas más habituales, y un creador que te contesta.",
  },
  titre: "Ayuda",
  chapeau: "Un tutorial en vídeo para cada etapa del proyecto, las respuestas a las preguntas más habituales y un creador que te contesta.",
  tutos: "Los tutoriales en vídeo",
  temps: { commencer: "Empezar", preparer: "Preparar la historia", ecrire: "Escribir y revisar", livre: "Hacer el libro" },
  descriptions: {
    "acces-eleves": "Crear tu clase, inscribir a los alumnos e imprimir el cartel de la clase y sus etiquetas, con su código.",
    "creer-un-projet": "Crear tu primer proyecto con tres preguntas y orientarte en el menú.",
    preparer: "Preparar la historia con la clase, con una etapa proyectada en la pizarra: las preguntas, las ideas, lo que la clase decide.",
    parties: "Añadir un capítulo, ordenar las tarjetas arrastrándolas y asignar los capítulos a los alumnos.",
    chemins: "En un librojuego, añadir las escenas de un capítulo y enlazarlas con sus opciones, en la vista «Caminos».",
    ecrire: "Dar una consigna y su lista, y ver después cómo el alumno se encarga de su escena, la escribe y la entrega.",
    relire: "Leer una escena entregada, corregirla ahí mismo, devolverla para retocar o validar el trabajo del alumno.",
    "relire-livre": "Releer el libro tal como se imprimirá y corregir una errata en la escena abierta junto a la vista previa.",
    "verifier-chemins": "En un librojuego, comprobar el inicio y los finales, enlazar una opción olvidada y probar la lectura.",
    "mettre-en-page": "Elegir la letra y el tamaño, las páginas del principio y del final, y hojear la vista previa del libro.",
    "imprimer-partager": "Crear el PDF definitivo, compartir el libro con los alumnos y las familias, y proponerlo a la biblioteca.",
    "aides-ia":
      "Una escena de librojuego seguida de su consigna a su imagen: el dictado, la consigna redactada, las continuaciones propuestas, la corrección y la ilustración, con respuestas reales de la IA, por diez estrellas.",
  },
  tuto: (numero: number, titre: string) => `Tutorial ${numero} · ${titre}`,
  phraseDeLaVideoIa: (etoiles: number) => `Una escena entera, de su consigna a su imagen, con respuestas reales de la IA. Todo por diez estrellas: al crear tu cuenta recibes ${etoiles} de regalo.`,
  questionsFrequentes: "Preguntas frecuentes",
  questions,
  liens: { guide: "Leer la guía", exemple: "Leer un ejemplo", seul: "Escribir un librojuego por tu cuenta", ressources: "Ver los documentos para imprimir", langues: "Escribir en otro idioma" },
  plusLoin: "Para saber más",
  leGuide: "La guía",
  leGuidePour: "Escribir un librojuego en clase, de la lectura a la impresión.",
  ressources: "Recursos",
  ressourcesPour: "Lecciones, fichas y carteles para imprimir.",
  documents: "Documentos para el colegio",
  lettre: "Carta a las familias y autorización",
  lettrePour: "Para firmar antes de imprimir el libro o de proponerlo a la biblioteca.",
  ecrire: "Escribir al creador",
  support: "Once Upon a Classroom lo hace un maestro que tiene su propia clase: la respuesta puede tardar unos días.",
};
