import type { PagesPubliques } from "../fr";

const texte: PagesPubliques["guide"]["texte"] = {
  titre: "Cómo escribir un librojuego con tu clase",
  definition:
    "Un librojuego es un relato dividido en escenas numeradas en el que el lector elige cómo sigue: al final de una escena, pasa al número que ha elegido. También se habla de historia interactiva o de ficción interactiva. Escribirlo con tu clase es inventar la aventura entre todos y repartirse después la escritura de las escenas, que el docente enlaza en un solo libro.",
  auteur: "Por Nicolas Coussot, maestro francés de Primaria, seis años de librojuegos con su clase.",
  avantDeCommencer:
    "Esta guía reúne lo que he aprendido en seis años de librojuegos con mis alumnos, con mis aciertos y mis errores. No son reglas: cada clase es distinta, y seguro que encontrarás otras maneras de hacerlo. Quédate con lo que te sirva. Las lecciones, las fichas y los carteles para imprimir están en la página [Recursos](/ressources). La mayoría de las partes valen también para una historia clásica (→ histoire-classique).",
  enBref: [
    { chiffre: "1 a 3 meses", texte: "de escritura con la clase: de seis semanas a tres meses para un primer libro, tres meses para uno grande.", partie: 11 },
    { chiffre: "20 h", texte: "de trabajo para ti en un libro grande: preparar el plan y las consignas, leer, añadir las ilustraciones; no es solo corregir textos.", partie: 11 },
    { chiffre: "4 fases", texte: "para llevar el proyecto: descubrir el género, preparar la historia, escribir y revisar, hacer el libro.", partie: 11 },
    { chiffre: "80 escenas", texte: "para un primer libro, es decir, unos veinte obstáculos: más o menos uno por alumno.", partie: 6 },
    { chiffre: "10 €", texte: "aproximadamente por ejemplar en color de un libro mediano, con unas treinta imágenes. Decide el formato de antemano: el precio sube rápido.", partie: 12 },
  ],
  lectures: [
    "**Escribir con Twine en clase.** [Elige tu propia historia interactiva](https://campamentonorte.com/elige-tu-propia-aventura/) (Campamento Norte): para docentes de idiomas, cómo convertir a los alumnos en autores de una historia interactiva, con un tutorial en vídeo y una historia de ejemplo.",
    "**Un tutorial corto de Twine.** [Tutorial de Twine](https://www.educa.jcyl.es/crol/es/recursos-educativos/tutorial-twine) (Portal de Educación de la Junta de Castilla y León): tres páginas para descargar, en español.",
    "**El oficio de escribir un librojuego.** [Cómo hacer un librojuego](https://guiondevideojuegos.com/diseno/narrativo/como-hacer-un-librojuego/) (Guion de videojuegos): una guía pensada para adultos, de la idea a la maquetación, que empieza por el plan.",
  ],
  fin: {
    titre: "Te toca continuar la historia",
    texte: "Hojea primero los libros de otras clases: muchas veces es lo que anima a una clase a escribir el suyo.",
  },
  plusLoin: [
    { libelle: "Los documentos para imprimir", adresse: "/ressources" },
    { libelle: "La biblioteca", adresse: "/bibliotheque" },
    { libelle: "Probar Once Upon a Classroom", adresse: "/" },
  ],
  parties: [
    {
      numero: 1,
      titre: "¿Por qué escribir un librojuego con tu clase?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: null,
          texte: "Escribir un librojuego da ganas de escribir a toda la clase, también a los alumnos con dificultades: cada uno escribe unas escenas de una aventura común, a la que otros van a jugar, y al final la clase tiene un libro de verdad.",
        },
        {
          sorte: "paragraphe",
          tete: "¡Es un libro! De verdad.",
          texte: "Para muchos niños, escribir un libro es cosa de escritores. Pero una clase tiene una ventaja: son muchos. Cada uno aporta sus ideas y escribe unas cuantas escenas. Uno tras otro, todos esos textos pequeños se convierten en una historia completa, mucho más ambiciosa que la que un alumno habría podido crear solo. Los alumnos con dificultades escriben con ganas y están tan orgullosos como los demás. Y al acabar el proyecto, cada uno tiene en las manos un libro auténtico, con su nombre dentro.",
        },
        {
          sorte: "classe",
          texte: "Al principio, nuestras historias solo se jugaban en pantalla. Pero la dirección web acababa olvidándose, y la historia con ella. Quise imprimirlas para que cada alumno se llevara un libro que guardar, enseñar y compartir.",
        },
        {
          sorte: "paragraphe",
          tete: "¡Es un juego!",
          texte: "Inventar caminos secretos, tender trampas a los lectores, imaginar decisiones difíciles y finales sorprendentes… Los alumnos crean una aventura a la que otros van a jugar. Y si un camino no lleva a ninguna parte, el lector se queda atascado: entonces se retoca el texto sin protestar. Las ganas de descubrir los capítulos de los compañeros son una buena razón para seguir con el proyecto, sesión tras sesión.",
        },
        {
          sorte: "classe",
          texte: "Sé que un proyecto funciona cuando:",
          elements: [
            "una sesión de escritura se alarga dos horas sin que nadie pida parar;",
            "se levantan todas las manos cuando propongo seguir en APC (en Francia, sesiones de apoyo fuera del horario de clase);",
            "los más rápidos se ofrecen a ayudar a quienes no consiguen acabar su capítulo, en lugar de dar por terminado su trabajo;",
            "al curso siguiente, algunos alumnos enseñan orgullosos su libro a sus nuevos maestros.",
          ],
        },
        {
          sorte: "paragraphe",
          tete: "¿Y el currículo?",
          texte: "En España, el [Real Decreto 157/2022](https://www.boe.es/eli/es/rd/2022/03/01/157/con), que fija las enseñanzas mínimas de Primaria, incluye en Lengua Castellana y Literatura las estrategias, individuales o en grupo, para planificar, escribir, revisar y autocorregir un texto, y la creación de textos con intención literaria, individuales o colectivos, a partir de modelos. Pide también dedicar un tiempo del horario a proyectos significativos para el alumnado. Tu comunidad autónoma concreta estas enseñanzas. Un librojuego reúne todo eso y permite trabajar:",
        },
        {
          sorte: "liste",
          elements: [
            "la construcción del relato y la anticipación de las consecuencias de cada opción;",
            "la coherencia entre los personajes, los lugares y los acontecimientos;",
            "el vocabulario, la sintaxis y la ortografía, a través de la reescritura;",
            "la cooperación, al contrastar ideas para construir una historia común.",
          ],
        },
      ],
    },
    {
      numero: 2,
      titre: "¿A partir de qué edad?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: null,
          texte: "Desde los 6 años, en 1.º de Primaria, dictando al adulto o redactando las escenas en grupos pequeños; a partir de los 8, en 3.º, cada alumno escribe sus propias escenas. No es tanto una cuestión de edad como de autonomía al escribir. En todos los cursos, la clase imagina el mundo, inventa la historia y decide las opciones; solo cambia la manera de redactar: dictado al adulto, grupos pequeños o escritura autónoma.",
        },
        {
          sorte: "liste",
          elements: [
            "**1.º y 2.º · 6-8 años** — *Escribir con el adulto.* La clase construye el esqueleto de la historia y tú lo escribes en la pizarra; las escenas se redactan en grupos pequeños, con tu ayuda, o cada uno rellena un hueco de ese texto, más o menos grande según su nivel. Los más autónomos escriben solos unas frases, con un glosario de la historia: personajes, lugares, objetos, palabras útiles. Una aventura corta, con opciones sencillas.",
            "**3.º a 6.º · 8-12 años** — *Cada uno escribe sus escenas.* Cada alumno redacta sus propias escenas, con más o menos ayuda según su autonomía. Con una clase acostumbrada, el libro puede llegar a doscientas o trescientas escenas, con objetos, un marcador, a veces un dado (→ objets).",
            "**ESO · 12-16 años** — *Construir también los caminos.* Los alumnos imaginan las bifurcaciones de su capítulo, organizan los finales y comprueban que todos los caminos llevan a alguna parte.",
          ],
        },
        {
          sorte: "paragraphe",
          tete: "Una clase con varios niveles, un solo libro.",
          texte: "Los más autónomos escriben capítulos más largos o las escenas delicadas; los demás, escenas más cortas, con más ayuda. Los capítulos no tienen por qué ser igual de largos.",
        },
        {
          sorte: "paragraphe",
          tete: "Un último consejo.",
          texte: "Sea cual sea la edad, más vale acabar bien un primer libro de opciones sencillas que perderse en una historia demasiado ambiciosa: el siguiente llegará más lejos.",
        },
      ],
    },
    {
      numero: 3,
      titre: "¿Por dónde empezar?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Juega con la clase.",
          texte: "Lee librojuegos en voz alta y deja que la clase vote cada decisión; vuelve a jugar algunos para explorar otros caminos. Por ahora se juega sin analizar. Empieza por libros muy sencillos y pasa luego a reglas más ricas, con objetos, enigmas o trampas. En español existe, por ejemplo, la colección *Tú decides la aventura* (Hidra), para lectores de 7 a 12 años.",
        },
        {
          sorte: "paragraphe",
          tete: "Después, desmonta el mecanismo.",
          texte: "En una sesión aparte, retoma un libro sencillo: dónde se separan y se juntan los caminos, cómo funcionan los objetos, adónde llevan las opciones. Compara los tipos de opciones que han salido. Pregunta a la clase qué le ha gustado y qué no quiere en su libro: esa lista le servirá para fijar sus reglas. Unas [fichas de investigación y dos lecciones](/ressources#decouvrir-le-genre) acompañan esta sesión.",
        },
        {
          sorte: "paragraphe",
          tete: "Demuestra que se puede.",
          texte: "Un libro escrito por otra clase lo prueba: hojéalo con tus alumnos. Si todavía no tienes ninguno, en la biblioteca de Once Upon a Classroom hay varios para ver en línea, de momento en francés.",
        },
        {
          sorte: "paragraphe",
          tete: "Planifica el ritmo.",
          texte: "Dos sesiones por semana bastan para no perder el hilo de la historia. Decide también cómo ponerse al día: fichas para acabar en casa, sesiones de apoyo (→ temps).",
        },
        {
          sorte: "classe",
          texte: "Empiezo por [*Ma première aventure*](https://ma-premiere-aventure.fr/) (Game Flow), y sigo con [*Tu es le héros*](https://www.editions-larousse.fr/livres-tu-es-le-heros/) (Larousse Jeunesse), de reglas más complejas; los dos son franceses. Después estudiamos cómo están construidos y los distintos tipos de opciones. Los libros de mis antiguas clases sirven también de modelo.",
        },
      ],
    },
    {
      numero: 4,
      titre: "¿Cómo inventar la historia entre todos?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Construye la historia por etapas:",
          texte: "el mundo, los personajes y el héroe, su misión y, después, las grandes etapas de la aventura. En cada etapa, los alumnos proponen sus ideas, tú las agrupas en la pizarra, y la clase debate y vota si hace falta. Cuando las ideas no son compatibles, decides tú. Deja las decisiones a la vista durante todo el proyecto. Las ideas descartadas siempre podrán servir para inventar un lugar, un personaje o un obstáculo.",
        },
        {
          sorte: "paragraphe",
          tete: "Fija el reto, no todas las soluciones.",
          texte: "Decide cuál es el problema del héroe y, a grandes rasgos, cómo se resuelve. De una pregunta saldrán después los obstáculos: ¿qué podría impedirle conseguirlo? Deja a los alumnos la libertad de imaginar los encuentros, los rodeos y las soluciones inesperadas. El desenlace exacto puede esperar.",
        },
        {
          sorte: "paragraphe",
          tete: "Guárdate alguna sorpresa.",
          texte: "Escribe tú algunas escenas que los alumnos descubrirán más tarde: una misión secundaria, un secreto, un giro. Aunque conozcan la historia a grandes rasgos, disfrutarán con la sorpresa.",
        },
        {
          sorte: "classe",
          texte: "En «Électro Nick», yo era el único que sabía cómo vencer al malo. En «Le labyrinthe oublié» («El laberinto olvidado»), había escrito una misión secundaria.",
        },
        {
          sorte: "paragraphe",
          tete: "Decide las reglas comunes.",
          texte: "¿Un héroe o varios? ¿En qué persona y en qué tiempo se cuenta? El «tú» y el presente funcionan bien en Primaria; lo esencial es mantenerlos en todo el libro. Decide también cómo se puede fracasar: para un mal final no hace falta violencia; basta con perderse, quedarse sin tiempo o volver con las manos vacías.",
        },
        {
          sorte: "paragraphe",
          tete: "Divide la aventura y reparte los capítulos.",
          texte: "Define con la clase las grandes partes y los capítulos que las forman; cada capítulo se compone de escenas, las secciones numeradas del libro. Cada alumno elige luego un capítulo, lo haya propuesto él o no, solo o en pareja, y se hace responsable de él: imagina sus obstáculos y la manera de superarlos (→ repartir).",
        },
        {
          sorte: "paragraphe",
          tete: "¿Y la primera escena?",
          texte: "Imagina con la clase la situación de partida y encarga su redacción más tarde a un alumno que escriba con soltura, cuando el resto de la historia haya tomado forma.",
        },
      ],
    },
    {
      numero: 5,
      titre: "¿Cómo repartir la escritura entre los alumnos?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Un alumno por capítulo, si se puede.",
          texte: "Cada uno es responsable de su capítulo y guarda en secreto sus escenas, para que el libro siga siendo una sorpresa. Si hace falta, dos o tres alumnos se reparten un capítulo y cada uno redacta sus propias escenas.",
        },
        {
          sorte: "paragraphe",
          tete: "Fija las entradas y las salidas.",
          texte: "Define con la clase de dónde llega el héroe y hacia dónde debe salir. El alumno conoce lo necesario para las transiciones, pero es libre de inventar lo que pasa entre medias.",
        },
        {
          sorte: "paragraphe",
          tete: "Prepara los obstáculos y las opciones.",
          texte: "Tres obstáculos son un buen punto de partida, aunque al final queden dos. Para cada uno, el alumno imagina varias opciones y sus consecuencias. Lista, dibujo o esquema: elige el método que le vaya mejor (→ choix).",
        },
        {
          sorte: "paragraphe",
          tete: "Una consigna y una lista de comprobación por escena.",
          texte: "La consigna resume lo que debe pasar; la lista ayuda al alumno a comprobar los elementos que se esperan en su texto. La lección [*Escribir una escena*](/ressources#lecon-3-scene) le enseña a construirla.",
        },
        {
          sorte: "exemple",
          titre: "El encuentro en el bosque.",
          texte: "Consigna: El héroe se encuentra con un personaje misterioso que le ofrece su ayuda.",
          rappel: "Me he acordado de:",
          elements: ["Describir al personaje.", "Escribir un diálogo corto.", "Mostrar la reacción del héroe."],
        },
        {
          sorte: "paragraphe",
          tete: "Del borrador a la validación.",
          texte: "Cada escena sigue el mismo recorrido:",
        },
        {
          sorte: "liste",
          elements: [
            "El alumno escribe en papel y relee su texto con la lista de comprobación.",
            "Tú miras el contenido y, si hace falta, pides mejoras.",
            "El alumno corrige la ortografía con sus herramientas y pasa el texto al ordenador.",
            "Entrega su escena. Más tarde, tú la validas, la corriges o la devuelves para retocar.",
          ],
          ordonnee: true,
        },
        {
          sorte: "paragraphe",
          tete: null,
          texte: "Si faltan ordenadores, los alumnos se turnan. El dictado por voz puede ayudar a transcribir algunos textos y ahorrar tiempo.",
        },
        {
          sorte: "paragraphe",
          tete: "Cada uno a su ritmo.",
          texte: "Una vez escritas sus escenas, el alumno prueba los caminos de su capítulo. Después puede escribir otras escenas, describir sus futuras ilustraciones o ayudar a un compañero. Para quienes van más despacio, reduce el número de escenas, adapta las consignas o propón sesiones de apoyo para acompañarlos al escribir.",
        },
        {
          sorte: "paragraphe",
          tete: "Mantén una visión de conjunto.",
          texte: "Una tabla de seguimiento ayuda a ver qué escenas se están escribiendo y cuáles hay que corregir o validar.",
        },
        {
          sorte: "classe",
          texte: "Al principio seguía los capítulos en Excel; después, en una página de Notion que los alumnos podían consultar.",
        },
        {
          sorte: "encart",
          texte: "En Once Upon a Classroom, el Seguimiento muestra de un vistazo por dónde va cada escena y qué alumno se encarga de ella. Una escena entregada se lee con un clic.",
        },
      ],
    },
    {
      numero: 6,
      titre: "¿Cuántos capítulos, escenas y opciones hacen falta?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: null,
          texte: "Para un primer libro, calcula unas 80 escenas, es decir, unos veinte obstáculos de tres o cuatro escenas, cada uno con dos o tres opciones; un libro grande tiene de 200 a 300.",
        },
        {
          sorte: "paragraphe",
          tete: "Cuidado con el árbol.",
          texte: "Si cada opción abre dos caminos que nunca se juntan, diez decisiones seguidas dan 1024 finales. Esta estructura funciona para una historia muy corta, pero enseguida se vuelve inmanejable para un libro de clase.",
        },
        {
          sorte: "paragraphe",
          tete: "Haz que los caminos se junten.",
          texte: "Lo más sencillo es encadenar capítulos en los que las ramas se separan y luego se vuelven a encontrar. Para variar las aventuras, hay tres estructuras muy útiles:",
        },
        {
          sorte: "liste",
          elements: [
            "**Las ramas que se juntan:** varios caminos distintos llevan a una misma escena.",
            "**El cruce:** el lector explora varias direcciones y vuelve al mismo lugar antes de seguir.",
            "**El rodeo opcional:** el lector puede explorar una escena más, descubrir un secreto o conseguir un objeto antes de volver a la historia principal.",
          ],
        },
        {
          sorte: "paragraphe",
          tete: null,
          texte: "Estas estructuras sirven a cualquier escala: enlazan escenas dentro de un capítulo, pero también capítulos enteros entre sí. Puedes combinarlas para construir aventuras variadas sin multiplicar los caminos hasta el infinito.",
        },
        {
          sorte: "paragraphe",
          tete: "Cuenta por obstáculos.",
          texte: "Un obstáculo suele ocupar tres o cuatro escenas: el problema, las distintas opciones y sus consecuencias. Suma las escenas de transición, los encuentros y los finales para calcular el tamaño del libro. No todas las escenas tienen que ofrecer una opción: alterna los momentos de lectura y las decisiones importantes. Para un primer proyecto, más vale una aventura corta que funcione que un libro demasiado ambicioso.",
        },
        {
          sorte: "paragraphe",
          tete: "Cuenta con que crecerá.",
          texte: "Las ideas de los alumnos harán crecer la historia de forma natural. Aun así, evita añadir capítulos una vez hecho el plan: deja más bien que se enriquezcan los que ya existen. Guarda también algunas escenas fuera de los capítulos para los más rápidos: introducción, epílogo, final alternativo o punto de guardado.",
        },
        {
          sorte: "paragraphe",
          tete: "Elige cómo termina la aventura.",
          texte: "Lo más sencillo es dejar que todos los lectores lleguen al final, con finales distintos según lo que hayan conseguido. También puedes prever algunas derrotas tempranas, sobre todo al principio, cuando es fácil volver a empezar: el lector ve que sus decisiones cuentan. En un libro más largo, los puntos de guardado permiten volver a una escena determinada, con los objetos y los puntos que se tenían en ese momento.",
        },
        {
          sorte: "classe",
          texte: "«Le labyrinthe oublié» tiene 13 capítulos, 213 escenas y cuatro finales según cómo haya ido, más un final secreto. «Électro Nick» tiene 19 capítulos y 323 escenas, con puntos de guardado y capítulos alternativos, como el bosque de setas gigantes o el lago de ácido. Cada uno de estos dos libros llevó unos tres meses de escritura.",
        },
      ],
    },
    {
      numero: 7,
      titre: "¿Cómo organizar las opciones?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: null,
          texte: "Parte de cada obstáculo: el alumno imagina dos o tres maneras de reaccionar y qué pasa con cada una, y le da al lector una razón para elegir.",
        },
        {
          sorte: "paragraphe",
          tete: null,
          texte: "Para los alumnos, es la etapa más difícil: inventar opciones interesantes, con consecuencias que sigan siendo lógicas. El lector no debe elegir al azar, sino poder pensar en las distintas posibilidades.",
        },
        {
          sorte: "paragraphe",
          tete: "Cinco ideas para imaginar opciones.",
          texte: "Ante un obstáculo, los alumnos pueden apoyarse en unas cuantas preguntas para encontrar ideas (las retoman la lección [*Las opciones*](/ressources#lecon-2-choix) y la ficha [*Mi capítulo*](/ressources#mon-chapitre)):",
        },
        {
          sorte: "liste",
          elements: [
            "**Explorar** — *¿Adónde ir?* Visitar una cueva misteriosa o seguir el camino.",
            "**Cambiar de método** — *¿Cómo actuar?* Escalar un muro o convencer al guardia de que te deje pasar.",
            "**Observar y pensar** — *¿Qué pista usar?* Examinar los símbolos de una puerta o intentar abrirla sin más.",
            "**Renunciar a algo** — *¿Qué sacrificar para conseguir otra cosa?* Cruzar una zona peligrosa para recuperar un objeto o ganar tiempo evitándola.",
            "**Adoptar una actitud** — *¿Cómo reaccionar?* Ayudar a un desconocido o seguir con la misión.",
          ],
        },
        {
          sorte: "paragraphe",
          tete: "Imagina las consecuencias.",
          texte: "Para cada obstáculo, pide al alumno que encuentre dos o tres maneras de reaccionar y que imagine qué pasa con cada una. Haz que diga sus ideas en voz alta: «Si el héroe hace esto, entonces…». Una opción puede llevar al éxito, revelar una pista, hacer ganar o perder algo, pero también provocar un encuentro inesperado o una situación divertida. No todos los errores tienen que castigarse.",
        },
        {
          sorte: "paragraphe",
          tete: "Da una razón para elegir.",
          texte: "Una pista en el texto, un objeto encontrado antes o el aviso de un personaje deben permitir que el lector atento prevea ciertos riesgos. El azar también tiene su sitio, pero evita las derrotas imposibles de prever.",
        },
        {
          sorte: "paragraphe",
          tete: "Enigmas para resolver.",
          texte: "Son difíciles de inventar: busca ideas con los alumnos y ayúdalos a construir un enigma con pistas claras y una solución lógica. No te empeñes en que encaje a la perfección en la historia: una situación algo artificial no molesta si el enigma es divertido de resolver.",
        },
        {
          sorte: "paragraphe",
          tete: "Cuida cómo se redactan las opciones.",
          texte: "Usa frases cortas, con una acción clara y la misma forma en todo el libro. Da información suficiente para decidir, sin desvelar la consecuencia: «Si cruzas el viejo puente a pesar de sus tablas rotas, ve al 12», mejor que «Si te caes del puente, ve al 12».",
        },
        {
          sorte: "classe",
          texte: "En «Électro Nick», en el campamento de los esclavos, los lectores tienen que elegir entre explorar el lugar y aprovechar para dormir bien toda la noche. Igual que ante el laboratorio de Vortex, no se elige entre el bien y el mal: cada decisión tiene sus ventajas, y es el lector quien sopesa los pros y los contras.",
        },
      ],
    },
    {
      numero: 8,
      titre: "¿Cómo revisar y mantener la coherencia?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Ten una referencia común.",
          texte: "Desde la preparación, haz una ficha de referencia de los personajes, los lugares y los objetos, con sus rasgos esenciales. Cada alumno tiene una copia. Tú la mantienes al día y das el visto bueno a los elementos nuevos: así se evitan las contradicciones entre capítulos y que los objetos se multipliquen sin control.",
        },
        {
          sorte: "paragraphe",
          tete: "Revisa primero la historia y después la lengua.",
          texte: "En el borrador, mira solo el contenido: ¿se respeta la consigna?, ¿es coherente la escena? Puede sorprender, pero no sirve de nada corregir la ortografía de un texto que quizá haya que reescribir. Una vez validado el contenido, el alumno corrige la lengua con sus herramientas y pasa el texto al ordenador. Tú haces la última comprobación cuando lo entrega.",
        },
        {
          sorte: "paragraphe",
          tete: "Ayuda a enriquecer los textos.",
          texte: "Algunos alumnos, con prisa por pasar a la escena siguiente, escriben lo mínimo. En lugar de exigir un texto más largo, pídeles que desarrollen un punto concreto: describir un lugar, añadir un diálogo, mostrar una emoción… Su lista de comprobación los ayuda a ver lo que falta.",
        },
        {
          sorte: "paragraphe",
          tete: "Adapta los retoques.",
          texte: "Pide a cada uno que corrija lo que está a su alcance. Con los errores más difíciles, acompaña al alumno o corrige tú (→ ia). Evita que el texto vaya y venga muchas veces: después de uno o dos retoques, es mejor terminarlo con él. Se trata de que progrese, sin desanimarlo ni borrar su estilo.",
        },
        {
          sorte: "classe",
          texte: "Durante las sesiones de escritura me llaman de todas partes y las correcciones se acumulan enseguida. Para organizar los turnos en mi mesa, uso pinzas de la ropa con los nombres de los alumnos, que ellos cuelgan una tras otra en una cuerda. Atiendo a dos alumnos como mucho; los demás se quedan en su sitio y pueden empezar otra escena mientras esperan. Este sistema, que uso también en las otras materias, evita las colas y permite que todos sigan trabajando.",
        },
        {
          sorte: "paragraphe",
          tete: "Comprueba los enlaces entre textos.",
          texte: "Cada alumno relee su capítulo siguiendo todos los caminos posibles. Comprueba cómo se encadenan las escenas, las opciones y las consecuencias. Por tu parte, comprueba las transiciones entre capítulos: los personajes, los objetos y los acontecimientos deben seguir siendo coherentes, sea cual sea el recorrido del lector.",
        },
        {
          sorte: "encart",
          texte: "En Once Upon a Classroom, mientras escribe, el alumno ve el final de la escena que lleva a la suya y el comienzo de la que sigue: los enlaces se cuidan sobre la marcha. Después juega su capítulo para probar todos los caminos.",
        },
      ],
    },
    {
      numero: 9,
      titre: "¿Hacen falta objetos, habilidades o un dado?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Para un primer libro, basta un solo mecanismo de juego.",
          texte: "Un marcador de voluntad, objetos que reunir o habilidades: elige un sistema sencillo. Puedes incluso empezar sin ninguna regla más, solo con opciones. El dado puede esperar. En los proyectos siguientes podrás enriquecer las reglas si la historia lo justifica.",
        },
        {
          sorte: "paragraphe",
          tete: "Reglas que salen de la historia.",
          texte: "En lugar de puntos abstractos, cuenta lo que importa en la historia: el aceite de un farol, las personas salvadas, el tiempo. La regla se recuerda mejor, y cada pérdida o cada ganancia se puede narrar.",
        },
        {
          sorte: "paragraphe",
          tete: "Reglas fáciles de explicar.",
          texte: "Se leen al principio del libro, antes de la primera escena, y figuran al comienzo de la hoja de aventura. Si una regla necesita largas explicaciones para entenderse, simplifícala.",
        },
        {
          sorte: "paragraphe",
          tete: "Objetos que sirven.",
          texte: "Prevé pocos objetos, cada uno con una utilidad definida de antemano: dar acceso a una opción («Si tienes la llave, ve al 31»), evitar una trampa… Un objeto que se recoge y nunca sirve puede decepcionar. Una excepción divertida: la tienda, donde se pueden comprar cosas inútiles y malgastar el dinero.",
        },
        {
          sorte: "paragraphe",
          tete: "Cada lector, su héroe.",
          texte: "Propón, por ejemplo, seis habilidades; el lector elige dos. Algunas opciones dependen de ellas: «Si tu héroe es valiente, puedes…». Procura que cada habilidad sirva al menos una vez en la historia.",
        },
        {
          sorte: "paragraphe",
          tete: "El dado, con una sola regla.",
          texte: "Por ejemplo, el resultado del dado sumado a una habilidad debe alcanzar un número fijado.",
        },
        {
          sorte: "paragraphe",
          tete: "Comprobar que todo funciona.",
          texte: "Un objeto o un marcador no debe bloquear la historia por descuido. ¿Se puede llegar a una puerta sin haber tenido ocasión de encontrar la llave? ¿Se pueden perder más puntos de los que se tienen? Prevé estas situaciones y prueba los distintos recorridos.",
        },
        {
          sorte: "classe",
          texte: "Para «Électro Nick», mi librojuego más largo, había previsto una hoja de aventura bastante completa: puntos de voluntad, tuercas, raciones, unidades de tiempo, un inventario de objetos y bonificaciones a las tiradas de dado. Los alumnos tenían que tener en cuenta todo eso en sus capítulos. Visto ahora, ¡quizá era demasiado!",
        },
      ],
    },
    {
      numero: 10,
      titre: "¿Cómo comprobar que todos los caminos llevan a alguna parte?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Cada uno prueba su capítulo.",
          texte: "Una vez escrito su capítulo, el alumno lo juega como si fuera un lector, explora todos los caminos y corrige lo que no funciona. Solo prueba el suyo: el resto lo descubrirá en el libro.",
        },
        {
          sorte: "paragraphe",
          tete: "Tú pruebas el libro entero, varias veces.",
          texte: "Eres tú quien comprueba las transiciones entre capítulos, detecta los bloqueos y valora la dificultad del juego.",
        },
        {
          sorte: "paragraphe",
          tete: "Revisa los enlaces.",
          texte: "Haz una tabla, apunta las escenas, anota sus destinos, comprueba cada remisión… No, en serio, ¡ahórratelo! Herramientas gratuitas como [Twine](https://twinery.org/) o [diagrams.net](https://app.diagrams.net/) permiten ver tu historia en un esquema y encontrar las escenas con mucha más facilidad. Hace falta un poco de tiempo para acostumbrarse, ¡pero no te arrepentirás!",
        },
        {
          sorte: "paragraphe",
          tete: "Corrige.",
          texte: "De los errores de enlaces y de números te encargas tú; un texto que no encaja vuelve a su autor.",
        },
        {
          sorte: "paragraphe",
          tete: "Numera al final del todo.",
          texte: "Mientras se escribe, usa referencias provisionales para identificar las escenas. Cuando el libro esté terminado, fija primero los números que imponen los enigmas o los puntos de guardado (si los hay). Reparte después los demás al azar, mezclando varios capítulos para que las escenas de un mismo capítulo no vayan seguidas. Comprueba una última vez todas las remisiones.",
        },
        {
          sorte: "classe",
          texte: "Para mi primer librojuego, comprobaba todos los enlaces en una hoja de cálculo. Era francamente pesado, ¡sobre todo encontrar las escenas y seguir sus cambios! De hecho, fue este problema, junto con el seguimiento de la clase, lo que me empujó a aprender a programar: quería crear una herramienta para llevarlo todo con más facilidad.",
        },
        {
          sorte: "encart",
          texte: "En Once Upon a Classroom, la comprobación de los caminos señala por sí sola las opciones sin destino, las escenas a las que no se llega y las que no tienen continuación. Y la herramienta numera por ti: conserva los números fijos, aleja las escenas de un mismo capítulo y sortea el resto.",
        },
      ],
    },
    {
      numero: 11,
      titre: "¿Cuánto tiempo hace falta?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Dos formatos.",
          texte: "Un primer libro de unas 80 escenas se escribe en seis o siete semanas, a veces el doble. Para un libro grande de 200 a 300 escenas, calcula de doce a catorce semanas de escritura, a las que se suman el tiempo de descubrir librojuegos, de preparar la historia y de hacer el libro.",
        },
        {
          sorte: "paragraphe",
          tete: "Dos sesiones de una hora por semana",
          texte: "son un buen ritmo. Alterna la escritura en papel y el paso al ordenador: a muchos alumnos les gusta teclear su texto y, para algunos, es un motivo más para acabar el borrador.",
        },
        {
          sorte: "paragraphe",
          tete: "Las etapas de un libro grande.",
          texte: "Un calendario posible, que puedes adaptar a la edad y la autonomía de los alumnos.",
        },
        {
          sorte: "tableau",
          entete: ["Etapa", "Duración"],
          rangs: [
            ["Descubrir librojuegos", "Seis o siete semanas, en los momentos tranquilos o de lectura en voz alta"],
            ["Estudiar cómo funcionan", "2 sesiones"],
            ["Preparar la historia", "2 sesiones"],
            ["Preparar los capítulos: obstáculos, opciones, consecuencias", "De 3 a 4 sesiones"],
            ["Preparar las escenas y las consignas (tú)", "Un tiempo de preparación aparte"],
            ["Escribir", "De doce a catorce semanas"],
            ["Revisar y probar el libro", "2 sesiones"],
            ["Maquetar, ilustrar", "Una semana más o menos"],
            ["Imprimir y recibir los libros", "Unos diez días por pedido"],
          ],
        },
        {
          sorte: "paragraphe",
          tete: "Durante el curso.",
          texte: "Cuenta hacia atrás desde la entrega, a principios de junio: los textos deben estar terminados a finales de abril.",
        },
        {
          sorte: "paragraphe",
          tete: "Tu tiempo.",
          texte: "Organizar los capítulos, preparar las escenas y redactar las consignas es sin duda la etapa más exigente. Puede dar la impresión de que se pasa mucho tiempo sin que el libro avance. Pero una vez hecho ese trabajo, ¡lo más duro ya ha pasado! Los alumnos pueden lanzarse a escribir, las escenas se suceden y el libro toma forma a ojos vistas.",
        },
        {
          sorte: "classe",
          texte: "Para un librojuego grande, calculo unas veinte horas de trabajo personal en todo el proyecto. Con Once Upon a Classroom, ese tiempo se reduce más o menos a la mitad. Siempre intento que la preparación de las escenas y las consignas coincida con unas vacaciones escolares. Así puedo dedicarme a ella con calma, sin hacer esperar a los alumnos entre dos etapas.",
        },
      ],
    },
    {
      numero: 12,
      titre: "¿Cómo ilustrar, imprimir y compartir el libro?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Dos maneras de ilustrar.",
          texte: "Los alumnos dibujan: cada uno ilustra su capítulo, con algunas consignas comunes (formato, material, colores) para mantener una unidad. O creas tú las imágenes con una IA, a partir de sus descripciones (→ ia). Define un estilo común y procura conservar el aspecto de los personajes. El resultado puede quedar muy cuidado, pero a veces requiere algunos ajustes.",
        },
        {
          sorte: "paragraphe",
          tete: "La portada.",
          texte: "Hazla tú o diséñala con los alumnos. En cualquier caso, cuídala.",
        },
        {
          sorte: "classe",
          texte: "Yo prefiero las ilustraciones creadas con una IA, y la portada la hago yo mismo. Busco dar a los alumnos un libro lo más parecido posible a los que encuentran en las librerías. También prefiero una portada que represente el trabajo de todos en lugar de destacar el dibujo de un solo alumno. Es una elección personal: los dibujos de los niños tienen, por supuesto, su sitio en un proyecto como este.",
        },
        {
          sorte: "paragraphe",
          tete: "Imprimir.",
          texte: "Basta con una imprenta en línea que imprima pocos ejemplares. Ofrece el libro en preventa a las familias, con un interior en blanco y negro o en color, a elegir. Decide el formato de antemano: el precio sube rápido. Precio de un ejemplar en 2026, a título orientativo y sin gastos de envío:",
        },
        {
          sorte: "tableau",
          entete: ["Libro", "Páginas", "Imágenes", "Blanco y negro", "Color"],
          rangs: [
            ["[«Les passeurs de brume»](/bibliotheque/les-passeurs-de-brume), libro de ejemplo del sitio, en francés", "32", "10", "4 €", "5 €"],
            ["Un libro mediano", "80", "30", "6 €", "10 €"],
            ["[«Le labyrinthe oublié»](/bibliotheque/le-labyrinthe-oublie)", "140", "85", "8 €", "17 €"],
            ["[«Électro Nick»](/bibliotheque/electro-nick), un libro muy largo", "248", "152", "12 €", "29 €"],
          ],
        },
        {
          sorte: "paragraphe",
          tete: "Primero, un ejemplar de prueba.",
          texte: "Encarga uno para ver cómo queda y corregir los últimos errores antes de imprimir los demás. Calcula unos diez días de envío, más el tiempo de las correcciones. Mientras llegan los libros de los alumnos, podrás leer ese ejemplar con ellos en clase.",
        },
        {
          sorte: "paragraphe",
          tete: "Un libro al alcance de todos.",
          texte: "La compra tiene que ser voluntaria. Si el precio es un obstáculo, hay varias soluciones: elegir el blanco y negro, pedir ayuda al AMPA o al colegio, llevarse prestado el ejemplar de la clase o leer el libro en línea. Lo esencial es que cada alumno pueda disfrutar de su trabajo.",
        },
        {
          sorte: "paragraphe",
          tete: "Dale vida.",
          texte: "Guarda un ejemplar en la biblioteca del colegio, organiza una lectura en otra clase, deja que los alumnos descubran las aventuras escritas por sus compañeros.",
        },
        {
          sorte: "paragraphe",
          tete: "Las autorizaciones.",
          texte: "Los textos y los dibujos de los alumnos están protegidos por los derechos de autor. Antes de imprimir o difundir el libro, recoge las autorizaciones escritas necesarias de los alumnos y de sus familias, indicando los usos previstos: impresión, lectura en privado o publicación en línea. La [carta a las familias](/ressources#lettre-aux-familles) lleva una autorización para recortar: pídela firmada a principio de curso y no faltará nada el día en que el libro esté listo.",
        },
        {
          sorte: "encart",
          texte: "En Once Upon a Classroom, el libro se compone solo en un PDF listo para la imprenta. También se comparte en privado, con las cuentas de los alumnos o con un enlace para las familias, o en la biblioteca pública del sitio, donde lo leerán otras clases.",
        },
      ],
    },
    {
      numero: 13,
      titre: "¿Qué lugar dar a la IA?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Una ayuda para el docente.",
          texte: "La inteligencia artificial puede ahorrarte tiempo en la preparación y en el acabado del libro. Los alumnos imaginan la historia, escriben y retocan sus textos: el libro sigue siendo suyo.",
        },
        {
          sorte: "paragraphe",
          tete: "Para preparar la historia.",
          texte: "Pídele ideas de mundos, de personajes, de obstáculos o de opciones. Filtra sus propuestas: conserva, retoca o descarta según la historia que estás construyendo con la clase.",
        },
        {
          sorte: "paragraphe",
          tete: "Para preparar las consignas.",
          texte: "A partir de tu idea de una escena, la IA puede proponer una consigna y su lista de comprobación.",
        },
        {
          sorte: "encart",
          texte: "En Once Upon a Classroom, dicta o escribe tu idea: «Redactar» la pasa a limpio y prepara la lista de comprobación, que tú retocas. Los alumnos no tienen acceso a ninguna ayuda de IA.",
        },
        {
          sorte: "paragraphe",
          tete: "Para terminar las correcciones.",
          texte: "Una vez validado el contenido y corregido el texto por el alumno (→ relire), puedes pedir a la IA que se ocupe de los errores que quedan: solo la ortografía, o también la gramática si hace falta.",
        },
        {
          sorte: "paragraphe",
          tete: "Respetar el texto del alumno.",
          texte: "Limita las correcciones a lo necesario, conservando sus ideas y su manera de contar. Lee la propuesta antes de aceptarla: una frase más elegante no siempre es más fiel a su texto.",
        },
        {
          sorte: "classe",
          texte: "Encontrar títulos para las escenas siempre me lleva tiempo: en eso la IA me ayuda mucho. Para las opciones, sus propuestas son menos finas: a menudo tengo que trabajarlas para que las consecuencias sean interesantes y coherentes. Pero cuando me quedo en blanco, encuentra posibilidades en las que no había pensado.",
        },
      ],
    },
    {
      numero: 14,
      titre: "Seis errores que conviene evitar en tu primer librojuego",
      blocs: [
        {
          sorte: "liste",
          elements: [
            "**Calcular mal el tiempo.** ¡Alguna vez he recibido los libros justo antes de las vacaciones! Prevé el ejemplar de prueba y envía el pedido definitivo a mediados de mayo (→ temps).",
            "**Un sistema de juego demasiado complicado.** Lo sé por experiencia: cuesta manejarlo y equilibrarlo. Para empezar, basta un solo mecanismo (→ objets).",
            "**Dejar que el libro engorde con cada idea.** Una vez fijado el plan, evita añadir capítulos. Las ideas nuevas pueden encontrar su sitio en los capítulos que ya existen (→ combien).",
            "**Castigar al lector al azar.** Una mala decisión puede tener consecuencias graves, pero el lector debe tener una oportunidad de preverlas (→ choix).",
            "**Numerar demasiado pronto.** Cualquier añadido o cambio se convierte enseguida en un quebradero de cabeza. Espera a que todas las escenas estén en su sitio (→ chemins).",
            "**Descuidar las pruebas.** Cada alumno explora los caminos de su capítulo. Por tu parte, prueba el libro entero varias veces antes de imprimirlo (→ chemins).",
          ],
        },
      ],
    },
    {
      numero: 15,
      titre: "¿Y para una historia clásica?",
      blocs: [
        {
          sorte: "paragraphe",
          tete: "Una historia que se lee de principio a fin.",
          texte: "Sin opciones ni números, la clase escribe un solo relato, que el lector sigue en orden. Es el proyecto más habitual en el colegio, y a menudo el más sencillo para empezar: no hay árbol que construir ni opciones que encontrar.",
        },
        {
          sorte: "paragraphe",
          tete: "Lo que no cambia.",
          texte: "Estas partes de la guía valen también para una historia clásica: la edad de los alumnos (→ age), la invención de la historia (→ inventer), el reparto de la escritura (→ repartir), la revisión (→ relire), el tiempo necesario (→ temps), la ilustración y la impresión (→ illustrer) y el lugar de la IA (→ ia). Las que tratan de las escenas, las opciones, los objetos y los caminos no le afectan.",
        },
        {
          sorte: "paragraphe",
          tete: "El enlace entre los textos.",
          texte: "Es la principal dificultad: cada fragmento debe empezar donde termina el anterior. Por eso, fija toda la historia antes de escribir. Así cada alumno sabe de dónde sale su fragmento y adónde tiene que llegar.",
        },
        {
          sorte: "classe",
          texte: "Mi primer libro con alumnos fue una historia clásica, con una clase de 6 a 8 años (CP-CE1 en Francia), a final de curso: una historia corta, escrita en un mes. Como eran pequeños, escribí la base del texto a su dictado, con sus ideas, y dejé en ella tantos huecos como niños, más o menos grandes según el nivel de cada uno. Cada uno sabía exactamente qué tenía que escribir, y los textos enlazaban solos. Al ver el entusiasmo de la clase, me acordé de los librojuegos de mi infancia: al curso siguiente escribimos nuestro primer librojuego.",
        },
        {
          sorte: "paragraphe",
          tete: "¿Cuál elegir?",
          texte: "Para un primer proyecto, con alumnos pequeños o con poco tiempo, la historia clásica es más sencilla. El librojuego añade una dificultad real, construir un árbol coherente y encontrar opciones interesantes, pero también el placer del juego (→ pourquoi).",
        },
      ],
    },
  ],
};

export const guide: PagesPubliques["guide"] = {
  description: "El método de un maestro de Primaria, en 15 preguntas, para escribir un librojuego con tu clase: historia, opciones, caminos, impresión.",
  metier: "Maestro francés de Primaria",
  sujets: ["Librojuego", "Historia interactiva", "Escritura colaborativa en clase"],
  imageDePartage: "«Le labyrinthe oublié» abierto por su hoja de aventura, junto a «Électro Nick»: dos librojuegos en francés escritos por una clase e impresos.",
  texte,
  ancres: ["por-que", "edad", "empezar", "inventar", "repartir", "cuantas-escenas", "opciones", "revisar", "objetos", "caminos", "tiempo", "ilustrar", "ia", "errores", "historia-clasica"],
  reperes: {
    livre: "¡Es un libro! De verdad.",
    montrez: "Demuestra que se puede.",
    decoupez: "Divide la aventura",
    rejoindre: "Haz que los caminos se junten.",
    raison: "Da una razón para elegir.",
    controlez: "Revisa los enlaces.",
    annee: "Durante el curso.",
    de: "El dado",
  },
  voir: { avant: "(ver ", ouvrant: "«", fermant: "»", apres: ")" },
  question: (n: number) => `pregunta ${n}`,
  questionEtTitre: (n: number, titre: string) => `pregunta ${n}: ${titre}`,
  misAJour: "Actualizado el ",
  avantDeCommencer: "Antes de empezar",
  enBref: "En resumen",
  sommaire: "Índice",
  dansMaClasse: "En mi clase",
  plusLoin: "Para saber más",
  outil: "La herramienta Once Upon a Classroom",
  exemple: "Ejemplo",
  consigne: "Consigna",
  exempleDeConsigne: (titre: string) => `Ejemplo de consigna: ${titre}`,
  couvertures: [
    { titre: "Électro Nick", note: "323 escenas", alt: "Portada de «Électro Nick»" },
    { titre: "Le labyrinthe oublié", note: "213 escenas", alt: "Portada de «Le labyrinthe oublié»" },
    { titre: "Bouquin mène l’enquête", note: "libro de ejemplo", alt: "Portada de «Bouquin mène l’enquête»" },
  ],
  couverturesEnFrancais: "Estos tres libros están en francés.",
  images: {
    photo: {
      alt: "«Le labyrinthe oublié» abierto por su hoja de aventura y su primera escena, «Électro Nick» al lado, un lápiz y un dado.",
      legende: "«Le labyrinthe oublié», abierto por su hoja de aventura, y «Électro Nick», impresos en francés.",
    },
    feuille: {
      alt: "La hoja de aventura de «Électro Nick», en francés: voluntad, tuercas, raciones, unidades de tiempo, bonificaciones a las tiradas, inventario.",
      legende: "La hoja de aventura de «Électro Nick» (en francés), un sistema rico para un libro largo.",
    },
    chemins: {
      alt: "La vista «Caminos» de un capítulo: un enigma ante un puente hundido y sus cuatro opciones, cada una en una pestaña bajo la tarjeta; tres caminos se juntan en la otra orilla, el cuarto pasa por una barca, y todos llevan al final.",
      legende: "Un puente hundido, cuatro maneras de cruzar: tres caminos se juntan en la otra orilla.",
    },
    partie: {
      alt: "Una parte y sus capítulos, cada uno con su imagen, su número de escenas y los alumnos a los que se ha asignado.",
      legende: "En Once Upon a Classroom, una parte, «El bosque hundido», y sus capítulos, cada uno asignado a unos alumnos.",
    },
    chapitre: {
      alt: "Un capítulo y sus escenas, cada una con su estado y el alumno que se encarga de ella.",
      legende: "Después, un capítulo, «La linde del bosque», y sus escenas, cada una con el alumno que se encarga de ella.",
    },
    suivi: { alt: "El Seguimiento de un capítulo: cada escena con su estado (por validar, por retocar, validada, lista, en curso) y el alumno que se encarga de ella." },
    voisines: { alt: "Una escena a medio escribir, con el final de la escena que lleva a ella encima y el comienzo de la que sigue debajo." },
    compose: { alt: "Una doble página de «El barco de la niebla» tal como el sitio la ha compuesto para la imprenta: las secciones numeradas y sus opciones." },
  },
  schemas: {
    arbre: "El árbol",
    aEviter: (forme: string) => `${forme}, mejor evitarlo`,
    fins: "… 1024",
    branches: "Las ramas que se juntan",
    carrefour: "El cruce",
    detour: "El rodeo opcional",
  },
  parcours: {
    titre: "El recorrido de una escena",
    papier: "En papel",
    ordinateur: "En el ordenador",
    vous: "Tú",
    eleve: "El alumno",
    etapes: ["El borrador", "Tu lectura", "Pasar a limpio", "La validación"],
    aAmeliorer: "por mejorar",
    aReprendre: "por retocar",
    siBesoin: (retour: string, etape: number) => `Si hace falta, ${retour}: vuelta al paso ${etape}`,
    validee: "Validada",
  },
  choix: {
    titre: "Ejemplo de una opción y sus consecuencias, a partir de «Électro Nick»",
    source: "A partir de «Électro Nick»",
    situation: "Ante el laboratorio de Vortex",
    lecteurSait: "Lo que sabe el lector:",
    raison: "el tiempo está contado en su hoja de aventura.",
    entrer: "Si entras en el laboratorio, ve al 87.",
    poursuivre: "Si sigues tu camino, ve al 142.",
    indicePrecieux: "una pista valiosa",
    indice: "la pista",
    temps: "tiempo",
    gagne: "ganado",
    perdu: "perdido",
    morale: "Ninguna de las dos es la opción buena: cada una tiene su precio.",
  },
  annee: {
    titre: "El calendario de un libro grande, de octubre a la entrega, a principios de junio",
    avecLaClasse: "Con la clase",
    classe: [
      { quand: "Octubre-noviembre", quoi: "Descubrir", precision: "primer trimestre" },
      { quand: "Noviembre-diciembre", quoi: "Preparar", precision: "primer trimestre" },
      { quand: "Vacaciones de Navidad", quoi: "Las escenas y las consignas", precision: "tú, a solas" },
      { quand: "Mediados de enero a abril", quoi: "Escribir", precision: "segundo y tercer trimestre" },
    ],
    jusquALaLivraison: "Hasta la entrega",
    livraison: [
      { quand: "Finales de abril", quoi: "Textos terminados, maquetación" },
      { quand: "Principios de mayo", quoi: "Ejemplar de prueba" },
      { quand: "Después", quoi: "Correcciones" },
      { quand: "Mediados de mayo", quoi: "Pedido definitivo" },
      { quand: "Principios de junio", quoi: "Llegan los libros" },
    ],
    marge: "Unas dos semanas de margen antes de las vacaciones.",
  },
  de: {
    titre: "Ejemplo de tirada de dado: 2 de agilidad, dificultad 5",
    epreuve: "Prueba de dificultad <b>5</b>, con <b>2</b> de agilidad",
    auDe: (n: number) => `${n} en el dado`,
    competence: "<b>2</b> agilidad",
    reussi: "Superada",
    rate: "No superada",
  },
  formuler: {
    titre:
      "La ficha «Consigna» de una escena, antes y después de «Redactar». Antes: «el heroe tiene que convencer al guardia para entrar al castillo», sin lista de comprobación. Después: una consigna clara que termina con la respuesta del guardia, y tres elementos para marcar: describir al guardia, escribir el diálogo, mostrar lo que siente el héroe.",
    avant: "Antes: tu idea, dictada o tecleada",
    brouillon: "el heroe tiene que convencer al guardia para entrar al castillo",
    apres: "Después de «Redactar»",
    consigne: "El héroe llega ante la puerta del castillo. Un guardia le cierra el paso: tiene que convencerlo de que le deje entrar. Termina la escena con la respuesta del guardia.",
    liste: ["Describir al guardia.", "Escribir el diálogo entre el héroe y el guardia.", "Mostrar lo que siente el héroe."],
    tete: "Consigna",
    facultative: "opcional",
    dicter: "Dictar",
    bouton: "Redactar",
    listeTitre: "Lista de comprobación",
    retirer: "Quitar",
    vide: "Aún no hay elementos.",
    ajouter: "Añadir un elemento",
  },
  nouvelOnglet: "(pestaña nueva)",
};
