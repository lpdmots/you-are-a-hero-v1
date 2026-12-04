import type { PagesPubliques } from "../fr";

export const professeurs: PagesPubliques["professeurs"] = {
  titre: "Escribir un librojuego en inglés con tu clase",
  grandTitre: "Escribir un librojuego en inglés con tu clase",
  description: "Tus alumnos escriben un librojuego en inglés, francés, alemán o italiano. Pantallas en español, libro en el idioma que enseñas. Gratis para empezar.",
  chapeau: "O en francés, en alemán, en italiano: el libro se escribe en el idioma que enseñas y las pantallas siguen en español.",
  lien: "Escribir en otro idioma",
  creerUnCompte: "Crear una cuenta",
  specimens: "La misma sección, en cuatro idiomas",
  pourquoi: {
    titre: "Un buen formato para aprender un idioma",
    points: [
      { nom: "Textos cortos", phrase: "Una sección ocupa unas pocas frases: hasta un principiante escribe una entera, y tiene su sitio en el libro." },
      { nom: "Estructuras que se repiten", phrase: "Las condicionales, el presente y el imperativo aparecen en cada opción, hasta que salen solos." },
      { nom: "Una buena razón para releer", phrase: "Para probar todos los caminos, se releen las secciones de los demás, varias veces, sin que nadie lo pida." },
      { nom: "Cada uno a su nivel", phrase: "Un encuentro de tres líneas o un capítulo entero: las escenas no tienen por qué ser igual de largas." },
    ],
  },
  outil: {
    titre: "Lo que hace la aplicación",
    points: [
      { nom: "El idioma del libro", phrase: "Se elige al crear el proyecto. Las remisiones, la hoja de aventura y el final se escriben en ese idioma, y el PDF sigue su tipografía." },
      { nom: "Las pantallas de la clase", phrase: "Conservan el idioma de tus alumnos: un principiante siempre sabe dónde hacer clic." },
      { nom: "Tu lectura", phrase: "Lees cada escena, dejas un comentario, la devuelves para retocar o la validas. Ves por dónde va cada uno." },
      { nom: "La IA, si quieres", phrase: "Solo para ti: redacta una consigna o corrige una escena en el idioma del libro. Tus alumnos no tienen acceso." },
    ],
    langues: "Ocho idiomas para el libro: español, inglés, francés, alemán, italiano, portugués, neerlandés y polaco.",
  },
  niveaux: {
    titre: "Según el nivel",
    lignes: [
      { niveau: "A1", titre: "Un libro corto, escrito entre todos", phrase: "Una situación en una o dos frases, dos opciones, un vocabulario fijado de antemano: los lugares, los objetos, los animales." },
      { niveau: "A2", titre: "Cada uno, sus escenas", phrase: "Describir un lugar, escribir un diálogo breve, proponer dos o tres opciones en presente." },
      { niveau: "B1", titre: "Un capítulo por grupo", phrase: "Contar en pasado, dejar pistas, imaginar las consecuencias de cada opción." },
    ],
  },
  deroule: {
    titre: "Un proyecto, paso a paso",
    etapes: [
      { titre: "Jugar", phrase: "Un librojuego corto leído en voz alta, en ese idioma: la clase vota cada decisión." },
      { titre: "Preparar", phrase: "El mundo, el héroe, el reto, y el vocabulario de la historia, a la vista durante todo el proyecto." },
      { titre: "Escribir", phrase: "Cada uno sus escenas, en papel y luego en la pantalla; tú lees, él retoca." },
      { titre: "Compartir", phrase: "El libro se imprime y, con un enlace, lo lee otra clase o los alumnos de un intercambio, sin cuenta." },
    ],
  },
  commencer: {
    titre: "Para empezar",
    texte: "Al crear el proyecto, elige el idioma del libro. Lo demás es igual que para un libro en español.",
    guide: { avant: "El método, pregunta por pregunta, está en ", lien: "la guía", apres: "." },
  },
  fin: { titre: "Les toca escribir a tus alumnos", aide: "Ver la ayuda", bibliotheque: "Hojear la biblioteca" },
};
