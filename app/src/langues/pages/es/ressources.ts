import type { PagesPubliques } from "../fr";

export const ressources: PagesPubliques["ressources"] = {
  titre: "Librojuego en clase: fichas para imprimir y proyecto de escritura",
  grandTitre: "Recursos para un proyecto de escritura en clase",
  description:
    "Lecciones, fichas, carteles y carta a las familias para imprimir: un proyecto de escritura, o situación de aprendizaje, con librojuegos. Gratis.",
  chapeau:
    "Las lecciones, las fichas y los carteles de un proyecto de expresión escrita: la clase descubre el librojuego y después escribe el suyo. Los documentos son para imprimir y sirven también a las clases que no usan Once Upon a Classroom.",
  usage: {
    avant: "Se pueden fotocopiar y compartir libremente para la clase, sin venderlos y citando Once Upon a Classroom (licencia ",
    licence: "https://creativecommons.org/licenses/by-nc/4.0/deed.es",
    apres: "). Actualizado el ",
    fin: ".",
  },
  altDragon: "Bouquin, el dragón del sitio, despliega un pergamino en el que un camino lleva a un libro",
  sommaire: "Índice",
  surCettePage: "En esta página",
  tempsEnCours: (n: number) => `· fase ${n}`,
  apercu: (version: string) => `Vista previa: ${version}`,
  premierePage: (titre: string) => `Primera página: ${titre}`,
  telecharger: (titre: string) => `Descargar «${titre}»`,
  nouvelOnglet: " (PDF, pestaña nueva)",
  nouvelOngletLien: " (pestaña nueva)",
  papiers: { a4: "A4", letter: "Tamaño carta" },
  avecLOutil: "Con Once Upon a Classroom",
  lireLeLivre: "Leer el libro en línea",
  versions: {
    ouvrir: "Abrir el PDF",
    lettre: "Carta y autorización",
    coupon: "Solo la autorización",
    fiche: "Ficha del alumno",
    corrige: "Respuestas",
    exemples: "Ejemplos de respuestas",
    aCompleter: "Versión para completar",
    complete: "Versión completa",
    vierge: "Hoja en blanco",
    exempleRempli: "Ejemplo completado",
    obstacle: "Hoja «Un obstáculo»",
    angleterre: "",
    etatsUnis: "",
  },
  temps: {
    "mener-le-projet": { titre: "Para llevar el proyecto", phrase: "Dos documentos para el docente, del primer día al libro impreso." },
    "decouvrir-le-genre": {
      titre: "Descubrir el género",
      phrase: "La carta a las familias sale al principio. Después se leen librojuegos, se busca cómo funcionan con la ficha de investigación del libro leído, y una lección ordena lo encontrado.",
    },
    "preparer-l-histoire": { titre: "Preparar la historia", phrase: "Entre todos se inventan el mundo y el héroe; después, cada alumno prepara su capítulo." },
    "ecrire-et-relire": { titre: "Escribir y revisar", phrase: "Cada uno escribe sus escenas, las relee y las retoca, y después prueba los caminos, a su ritmo." },
    "fabriquer-et-faire-vivre": { titre: "Hacer el libro y darle vida", phrase: "Se maqueta el libro, se imprime, se lee en línea y se comparte con la clase o con otra." },
  },
  renvoi: { avant: "La guía explica cómo ", lien: "ilustrar, imprimir y compartir el libro", apres: "." },
  documents: {
    "deroule-du-projet": { titre: "El desarrollo del proyecto", phrase: "Las cuatro fases y las catorce etapas del proyecto, con lo que sirve en cada una.", format: "Una hoja a doble cara" },
    programmes: {
      titre: "El librojuego y el currículo",
      phrase: "Lo que se trabaja en el proyecto, junto al currículo de Lengua Castellana y Literatura en España, citado palabra por palabra.",
      format: "A4 a doble cara: segundo y tercer ciclo; primer ciclo y 1.º y 2.º de ESO",
    },
    "lettre-aux-familles": { titre: "Carta a las familias", phrase: "Al principio del proyecto, la carta que lo presenta a las familias, con la autorización para recortar al pie.", format: "Una página; solo la autorización, tres por hoja" },
    "recherche-bouquin": {
      titre: "Investigación sobre «Bouquin investiga»",
      phrase: "Si la clase lee este libro de ejemplo, en línea en el sitio, el alumno lo juega y después busca cómo está construido: opciones, pistas, azar, finales.",
      format: "4 páginas",
    },
    "recherche-passeurs": { titre: "Investigación sobre «El barco de la niebla»", phrase: "La misma investigación para este otro libro de ejemplo, más largo, contado en pasado.", format: "4 páginas" },
    "recherche-livre-jeu": {
      titre: "Investigación para cualquier librojuego",
      phrase: "La misma investigación para cualquier otro librojuego, de la clase, de la escuela o de la biblioteca del sitio.",
      format: "4 páginas",
    },
    "lecon-1-livre-jeu": { titre: "Lección 1 · El librojuego", phrase: "Las escenas numeradas, los caminos y los finales, las reglas del juego, quién cuenta y en qué tiempo.", format: "3 páginas" },
    "lecon-2-choix": { titre: "Lección 2 · Las opciones", phrase: "Inventar opciones que hagan pensar al lector, sin revelar la continuación.", format: "3 páginas" },
    "mon-chapitre": { titre: "Mi capítulo", phrase: "El alumno prepara lo que le pasa al héroe en su capítulo, sus obstáculos y lo que puede ganar o perder.", format: "Hojas a doble cara" },
    "lecon-3-scene": { titre: "Lección 3 · Escribir una escena", phrase: "Los cuatro momentos de una escena con opciones, ampliar el texto, ser fiel al libro, dejar una pista, releerse.", format: "3 páginas" },
    affiches: { titre: "Cuatro carteles para la clase", phrase: "Una escena de librojuego, los caminos, inventar opciones, escribir una escena: las lecciones en grande, para leer de lejos.", format: "4 carteles, para ampliar al doble" },
    "sur-le-site": { titre: "Escribo en el sitio", phrase: "Para el alumno: entrar en la clase, encontrar su escena, escribirla, entregarla, retocarla y probar su capítulo.", format: "Una hoja a doble cara, con las pantallas del sitio" },
    "bon-de-precommande": { titre: "Hoja de reserva", phrase: "Cuando el libro está listo y se conoce su precio: las familias lo encargan si quieren; la compra es voluntaria.", format: "Media hoja, dos por hoja apaisada" },
  },
  sansLivres: {
    tempsDecouvrir: "La carta a las familias sale al principio. Después se leen librojuegos, se busca cómo funcionan con una ficha de investigación, y una lección ordena lo encontrado.",
    rechercheGenerale: "El alumno juega un librojuego, de la clase o de la biblioteca de la escuela, y después busca cómo está construido: opciones, pistas, reglas, finales.",
  },
  programmes: {
    titre: "El currículo, en pocas palabras",
    texte:
      "En segundo y tercer ciclo, textos de intención literaria, individuales o colectivos, que se planifican, se revisan y se mejoran, los propios y los ajenos. En primer ciclo, la escucha y la lectura de textos literarios, y después una escritura acompañada, primero de toda la clase y luego de cada cual. El detalle, citado palabra por palabra, está en la hoja de arriba; cada comunidad autónoma concreta estas enseñanzas mínimas en su propio currículo.",
    textes:
      "Educación Primaria: Real Decreto 157/2022, de 1 de marzo, BOE núm. 52, de 2 de marzo de 2022 (BOE-A-2022-3296). ESO: Real Decreto 217/2022, de 29 de marzo, BOE núm. 76, de 30 de marzo de 2022 (BOE-A-2022-4975).",
  },
  fin: {
    titre: "¿Y para escribir el libro?",
    texte:
      "Con Once Upon a Classroom, cada alumno escribe sus escenas en línea, tú las lees y las enlazas, y el libro se maqueta para la impresión y la lectura en línea.",
    compte: "Crear una cuenta",
    guide: "Leer la guía",
    altDragon: "Bouquin dormido sobre un libro",
  },
};
