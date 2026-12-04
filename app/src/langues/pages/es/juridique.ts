import { EDITEUR, type Document, type Modele } from "@/domaine/textes-publics";
import type { PagesPubliques } from "../fr";

const EDITOR = EDITEUR.nom.replace("entrepreneur individuel", "empresario individual (entrepreneur individuel)");
const DIRECCION = EDITEUR.adresse.replace("France", "Francia");
const IVA = `IVA no aplicable (${EDITEUR.tva})`;
const CONTACTO = "contact@onceuponaclassroom.com";
const SITIO = "onceuponaclassroom.com";
const FECHA = "21 de octubre de 2026";

const CONDICIONES: Document = {
  titre: "Condiciones de uso",
  chapeau: "Lo que puedes esperar de Once Upon a Classroom y lo que la herramienta espera de ti.",
  misAJour: "8 de noviembre de 2026",
  misAJourSiLivrePayant: "4 de diciembre de 2026",
  misAJourSiMarchand: "29 de noviembre de 2026",
  sections: [
    {
      titre: "El servicio",
      paragraphes: [
        "Once Upon a Classroom es una herramienta en línea para escribir un libro, por tu cuenta o con tu clase: preparar la historia, organizar la escritura de los alumnos, revisar, componer el libro, imprimirlo y compartirlo.",
        `La edita y la vende ${EDITOR}, ${DIRECCION}, SIRET ${EDITEUR.siret}; sus datos de contacto están en el aviso legal.`,
      ],
      siLivreGratuit: [
        "La herramienta es gratis, sin límite de escenas ni de imágenes. Las ayudas de inteligencia artificial, opcionales, se usan con estrellas: una cuenta nueva recibe algunas para probar, y se pueden comprar recargas de estrellas.",
        "Más adelante, el editor podrá añadir una opción de pago voluntaria para los libros nuevos.",
      ],
      siLivrePayant: [
        "La herramienta es gratis hasta 40 escenas y 10 imágenes por libro. Un pase, que se paga una sola vez por un libro, levanta estos límites para ese libro e incluye estrellas. Las ayudas de inteligencia artificial, opcionales, se usan con estrellas: una cuenta nueva recibe algunas para probar, y se pueden comprar recargas de estrellas.",
      ],
    },
    {
      titre: "Tu cuenta",
      paragraphes: [
        "La cuenta es de un adulto, docente o autor. No compartas tu contraseña; lo que se hace con tu cuenta se considera hecho por ti.",
        "Los alumnos no tienen cuenta: entran en la clase que abres en un ordenador, con un código que les das.",
      ],
    },
    {
      titre: "Tus contenidos",
      paragraphes: [
        "Los textos, las imágenes y los libros siguen siendo de sus autores. Solo das al editor el derecho de guardarlos, mostrarlos y componerlos para ti, mientras exista tu cuenta.",
        "Eres responsable de lo que añades y de lo que añaden tus alumnos. Antes de proponer un libro a la biblioteca del sitio, pide a los representantes legales de los alumnos que firmen la autorización de difusión: hay un modelo en la ayuda.",
      ],
    },
    {
      titre: "Lo que está prohibido",
      paragraphes: [
        "– un contenido ilícito, de odio, violento o pornográfico, o que atente contra la vida privada o los derechos de otras personas;",
        "– los datos sensibles sobre los alumnos (salud, religión, situación familiar…): la herramienta no los necesita;",
        "– cualquier intento de entrar en la cuenta o la clase de otra persona, o de interferir en el servicio.",
      ],
    },
    {
      titre: "Denunciar un libro y retirarlo",
      paragraphes: [
        "Un libro de la biblioteca se denuncia con «Denunciar este libro», en su ficha: el motivo, la sección si se conoce, un mensaje y una dirección para la respuesta. Quien lo envía recibe un acuse de recibo; el libro sigue publicado hasta que decida el editor.",
        `Para otro libro compartido, escribe a ${CONTACTO}, con su enlace.`,
        "El editor puede retirar un libro denunciado: deja de poder leerse, y el adulto que lo compartió o lo propuso recibe el motivo por correo. Su proyecto no cambia.",
      ],
    },
    {
      titre: "La biblioteca del sitio",
      paragraphes: [
        "Un libro terminado se puede proponer a la biblioteca del sitio, donde cualquiera lo lee, sin cuenta. El editor lo revisa antes de publicarlo, con ayuda de una inteligencia artificial; puede rechazarlo explicando por qué.",
        "Al proponer un libro, permites al editor mostrarlo públicamente y gratis mientras esté en la biblioteca. Declaras tener la autorización escrita de los representantes legales de cada alumno cuyo texto o dibujo aparece en él o, si el libro es tuyo, ser su autor y tener los derechos de sus imágenes.",
        "Puedes retirarlo de la biblioteca en cualquier momento; el editor también, explicándote por qué.",
      ],
    },
    {
      titre: "Las ayudas de inteligencia artificial",
      paragraphes: [
        "Las ayudas proponen; tú decides. Lo que escriben puede tener errores: léelo antes de conservarlo. Se apagan todas desde «Mi cuenta».",
        "Lo que reciben va a sus proveedores, Anthropic y OpenAI, en Estados Unidos; nunca el nombre ni los apellidos de un alumno. La lista está en la página «Privacidad». Cada ayuda gasta estrellas según lo que cuesta; si una ayuda falla, no gasta ninguna.",
        "Una imagen creada por la IA que no muestra ningún personaje, sino un lugar o un decorado, puede entrar en la biblioteca de imágenes, donde cualquier docente inscrito puede elegirla para sus proyectos. El editor revisa cada imagen antes de publicarla. Puedes negarte desde «Mi cuenta». Una imagen publicada permanece en la biblioteca, aunque elimines tu cuenta; escribe al creador para retirarla.",
      ],
    },
    {
      titre: "El pago",
      paragraphes: [
        `Los precios están en euros, sin IVA: ${IVA}.`,
        "El pago se hace con tarjeta, en la página de pago de Stripe; el editor nunca ve el número de la tarjeta. Con cada pago se envía una factura.",
        "El pase y las estrellas dan acceso inmediato: al pagar, pides ese acceso inmediato y renuncias a tu derecho de desistimiento, lo que la página de pago te hace confirmar.",
        "El pase vale para el libro para el que se compra, mientras exista la cuenta; no caduca ni se renueva.",
      ],
      siMarchand: [
        "En algunos países fuera de la Unión Europea, la venta la hace Link, un servicio de Stripe, con sus propias condiciones: se encarga del impuesto del país, envía la factura y puede mostrar el precio en tu moneda. La página de pago lo indica.",
      ],
    },
    {
      titre: "Disponibilidad",
      paragraphes: [
        "El editor hace lo posible para que la herramienta funcione y no se pierda nada: cada noche se hace una copia de seguridad de la base de datos y de las imágenes. No puede prometer que nunca habrá una avería. Imprime o guarda el PDF de tus libros terminados.",
      ],
    },
    {
      titre: "Eliminar",
      paragraphes: [
        "Puedes eliminar tu cuenta en cualquier momento desde «Mi cuenta»: todo lo que contiene se borra al momento, y sus libros compartidos dejan de poder leerse.",
        "Una cuenta en la que nadie ha entrado en cinco años recibe un correo; si nadie entra en los treinta días siguientes, se elimina del mismo modo.",
      ],
    },
    {
      titre: "Derecho aplicable y contacto",
      paragraphes: [
        "Estas condiciones se rigen por el derecho francés. Pueden cambiar; la fecha de actualización está al principio de esta página.",
        `Para cualquier pregunta: ${CONTACTO}. Once Upon a Classroom lo hace un maestro que tiene su propia clase: la respuesta puede tardar unos días.`,
      ],
    },
  ],
};

const ENVIADO = [
  "– la corrección: los párrafos de la escena, su consigna, los nombres de los personajes y de los objetos de la historia;",
  "– la consigna, las ideas para las opciones, la preparación, las partes y los capítulos, los títulos: lo que el adulto ha escrito para preparar la historia, y los títulos y consignas de las escenas;",
  "– la escritura de una escena vacía: su consigna, su título y el final de las escenas que llevan a ella;",
  "– las imágenes: la idea de ilustración, el texto de la escena, el estilo elegido, la descripción y el retrato de los personajes;",
  "– la portada: lo que muestra, el estilo, los retratos de los personajes nombrados y los textos que el adulto marca para escribirlos en ella, incluida la línea de la clase si la marca;",
  "– la biblioteca de imágenes: la miniatura de una imagen aceptada por el editor, para sacar de ella las palabras clave;",
  "– la biblioteca de libros: la presentación de un libro propuesto, a partir de la preparación y de su comienzo; después, para el editor, el libro propuesto entero, sus textos y sus imágenes, incluida la portada con los textos pedidos para ella, sin la página de los autores ni la línea de la portadilla.",
];

const PRIVACIDAD: Document = {
  titre: "Privacidad",
  chapeau: "Qué se guarda, dónde, durante cuánto tiempo, qué se envía a la IA y cómo eliminarlo todo.",
  misAJour: "29 de noviembre de 2026",
  sections: [
    {
      titre: "Quién hace qué",
      paragraphes: [
        `El sitio lo edita ${EDITOR} (${CONTACTO}).`,
        "Cuando un docente usa la herramienta con su clase, el responsable de los datos de sus alumnos es el colegio o la autoridad de la que depende; el editor actúa en su nombre, como encargado del tratamiento. En la ayuda se puede descargar un contrato tipo de encargo del tratamiento, para el colegio que lo pida.",
      ],
    },
    {
      titre: "Qué se guarda",
      paragraphes: [
        "– del adulto: su correo electrónico, el nombre que muestra a los alumnos, sus ajustes;",
        "– de una clase: su nombre y su curso, el nombre de cada alumno y, si se dan, sus apellidos; los códigos de los alumnos y la contraseña de la clase, cifrados;",
        "– las historias: textos, consignas, comentarios del docente, imágenes importadas o creadas, libros compuestos y compartidos;",
        "– un registro de las llamadas a las ayudas de IA, sin su contenido: la fecha, la ayuda, su coste;",
        "– un registro de los dictados: la fecha y la duración de cada uno, ni el sonido ni el texto oído;",
        "– de una compra: qué se compró, su importe, su fecha y el país del comprador; el pago en sí se hace en Stripe, que guarda los datos de la tarjeta;",
        "– de una denuncia de un libro de la biblioteca: el motivo, el mensaje y el correo electrónico de quien la envía, para responderle.",
      ],
    },
    {
      titre: "Dónde",
      paragraphes: [
        "– Vercel (el sitio y la medición de audiencia) y Supabase (la base de datos y las imágenes), en Europa, en París;",
        "– Amazon Web Services, en París: la copia de seguridad de cada noche y el envío de los correos;",
        "– Anthropic y OpenAI, en Estados Unidos: las ayudas de IA, solo cuando el adulto pide una;",
        "– ElevenLabs, en Estados Unidos: el dictado, solo cuando el adulto dicta; el sonido se envía para transcribirlo, y la herramienta no lo guarda;",
        "– Stripe: el pago, solo cuando el adulto compra.",
      ],
      siMarchand: ["– Link, un servicio de Stripe: la venta y su factura, en algunos países fuera de la Unión Europea."],
    },
    {
      titre: "Qué se envía a la IA",
      paragraphes: [
        "Solo cuando el adulto pide una ayuda, y solo lo que esta necesita:",
        ...ENVIADO,
        "Nunca se envían el nombre ni los apellidos de un alumno, la clase, el colegio, el nombre del adulto (salvo lo que marca para su portada), los comentarios, los sellos, los códigos. Los alumnos no tienen acceso a ninguna ayuda de IA.",
        "El texto de una escena enviado a corregir puede contener el nombre de un compañero, si el alumno lo ha escrito en su historia: el docente lo ve antes de pedir la ayuda.",
        "Estos proveedores no usan lo que reciben así para entrenar sus modelos, según sus condiciones de uso de la API, y solo lo guardan el tiempo necesario para detectar abusos.",
      ],
    },
    {
      titre: "Durante cuánto tiempo",
      paragraphes: [
        "Todo se guarda mientras exista la cuenta, y nada se borra solo, salvo una cuenta en la que nadie ha entrado en cinco años: recibe un correo y se elimina treinta días más tarde, si nadie entra mientras tanto.",
        "Las copias de seguridad de la noche se guardan noventa días y después se borran solas.",
      ],
    },
    {
      titre: "Medición de audiencia, sin publicidad",
      paragraphes: [
        "En la página de inicio, la biblioteca, la ayuda, estos textos y las páginas de entrada del adulto, Vercel cuenta las páginas vistas y la velocidad de carga, sin cookies y sin reconocer a un visitante de un día para otro. También cuenta, sin nombre ni dirección, las cuentas y los proyectos creados, y las compras.",
        "No se mide nada en el espacio de los alumnos, en la herramienta del adulto ni en los libros leídos en línea. Ninguna publicidad, ninguna venta de datos.",
      ],
    },
    {
      titre: "Las cookies",
      paragraphes: [
        "El sitio solo usa cookies necesarias, sin pedir consentimiento:",
        "– la sesión del adulto;",
        "– en el ordenador de una clase, la clase abierta y el número de códigos equivocados, que bloquea los intentos al azar;",
        "– las pantallas de ayuda ya vistas.",
        "El navegador guarda también, sin cookies y sin enviar nada, por dónde va un lector y algunos ajustes de visualización.",
        "En la biblioteca, para que un lector dé un solo corazón a un libro y pueda retirarlo, su navegador guarda un identificador aleatorio, que no dice nada de él; el sitio solo conserva una huella, junto con la de la dirección de red, que sirve únicamente para limitar los corazones de una misma dirección al día.",
      ],
    },
    {
      titre: "Eliminar y tus derechos",
      paragraphes: [
        "El adulto elimina una escena o un capítulo (papelera y luego «Eliminar para siempre»), una clase de un curso pasado y sus alumnos, o toda su cuenta, desde la herramienta, sin pedir nada a nadie.",
        `Para ejercer tus derechos de acceso, rectificación o supresión, o para cualquier pregunta: ${CONTACTO}. También puedes dirigirte a la CNIL, la autoridad francesa de protección de datos (cnil.fr), o a la autoridad de tu país.`,
      ],
    },
  ],
};

const AVISO_LEGAL: Document = {
  titre: "Aviso legal",
  chapeau: "Quién edita este sitio y quién lo aloja.",
  misAJour: FECHA,
  sections: [
    {
      titre: "Edición",
      paragraphes: [
        `El sitio ${SITIO} (en francés, ${EDITEUR.site}) lo edita ${EDITOR}, que es su director de publicación.`,
        `Dirección: ${DIRECCION}. SIRET (registro francés de empresas): ${EDITEUR.siret}. ${IVA}.`,
        `Contacto: ${CONTACTO}, teléfono ${EDITEUR.telephone}.`,
      ],
    },
    {
      titre: "Alojamiento",
      paragraphes: [
        "El sitio lo aloja Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, Estados Unidos (vercel.com), en su región de París.",
        "La base de datos y las imágenes las aloja Supabase Inc. (supabase.com), en su región de París.",
      ],
    },
    {
      titre: "Marcas y licencias",
      paragraphes: ["La vista «Caminos» usa la biblioteca React Flow (reactflow.dev), con licencia MIT."],
    },
  ],
};

const MODELOS: Modele[] = [
  {
    cle: "information-des-familles",
    nom: "Información para las familias",
    pour: "Para dar a las familias al empezar el proyecto: qué es la herramienta, qué se guarda, qué se envía a la IA.",
    document: {
      titre: "Información para las familias",
      chapeau: "La clase escribe un libro con la herramienta Once Upon a Classroom",
      misAJour: FECHA,
      sections: [
        {
          titre: "La herramienta",
          paragraphes: [
            "Once Upon a Classroom es un sitio donde la clase escribe un libro entre todos: el maestro o la maestra prepara la historia, cada alumno escribe algunas escenas, la clase las revisa y después el libro se imprime y, con su consentimiento, se comparte.",
            "Los alumnos no tienen cuenta ni correo electrónico: entran en la clase abierta en un ordenador del colegio, eligiendo su nombre y escribiendo un código de cuatro cifras.",
          ],
        },
        {
          titre: "Qué se guarda",
          paragraphes: [
            "El nombre de su hijo o hija (y sus apellidos, si el maestro o la maestra los indica para distinguir dos nombres iguales), su código cifrado y los textos que escribe. Nada más: ni fecha de nacimiento, ni dirección, ni foto.",
            "Los datos se alojan en Europa, en París. Se guardan mientras el maestro o la maestra conserve la clase, y puede eliminarlos en cualquier momento.",
          ],
        },
        {
          titre: "La inteligencia artificial",
          paragraphes: [
            "El maestro o la maestra puede ayudarse de una inteligencia artificial, por ejemplo para corregir un texto o proponer una ilustración. Los alumnos no la usan. Lo que se le envía no contiene nunca el nombre ni los apellidos de un alumno.",
          ],
        },
        {
          titre: "Sus derechos",
          paragraphes: [
            `Para cualquier pregunta, o para pedir el acceso a los datos de su hijo o hija o su supresión, diríjanse al maestro o la maestra o al colegio. La página «Privacidad» del sitio ${SITIO} lo explica todo en detalle.`,
          ],
        },
      ],
    },
  },
  {
    cle: "contrat-de-sous-traitance",
    nom: "Contrato tipo de encargo del tratamiento",
    pour: "Para el colegio o la administración que lo pida: los compromisos del editor sobre los datos de los alumnos.",
    document: {
      titre: "Contrato de encargo del tratamiento de datos personales (modelo)",
      chapeau: "Artículo 28 del Reglamento General de Protección de Datos",
      misAJour: FECHA,
      sections: [
        {
          titre: "Las partes",
          paragraphes: [
            "El responsable del tratamiento: ……………………………………………… (el colegio o la autoridad de la que depende), representado por ………………………………, en adelante «el responsable».",
            `El encargado del tratamiento: ${EDITOR}, ${DIRECCION}, SIRET ${EDITEUR.siret}, editor del sitio ${SITIO}, ${CONTACTO}, en adelante «el editor».`,
          ],
        },
        {
          titre: "Objeto",
          paragraphes: [
            "El editor proporciona la herramienta Once Upon a Classroom, que permite a un docente escribir un libro con su clase. Trata por cuenta del responsable los datos de los alumnos que el docente introduce en ella, solo mientras dura su uso.",
          ],
        },
        {
          titre: "Los datos y las personas",
          paragraphes: [
            "Alumnos: nombre, apellidos opcionales, código de acceso cifrado, textos escritos. Docente: correo electrónico, nombre mostrado. No se pide ningún dato sensible.",
          ],
        },
        {
          titre: "Los compromisos del editor",
          paragraphes: [
            "– tratar los datos solo para proporcionar la herramienta, siguiendo las instrucciones del docente;",
            "– mantener la confidencialidad de los datos; solo el editor tiene acceso a ellos, para el mantenimiento;",
            "– alojarlos en Europa, en París (Supabase, Vercel, Amazon Web Services); no enviar a las ayudas de IA (Anthropic, OpenAI, en Estados Unidos), a petición del docente, ningún nombre ni apellido de alumno; enviar al dictado (ElevenLabs, en Estados Unidos) únicamente el sonido que el docente graba cuando dicta, sin guardarlo;",
            "– proteger los accesos: códigos y contraseñas cifrados, conexiones cifradas, copia de seguridad cada noche, guardada noventa días;",
            "– ayudar al responsable a responder a las solicitudes de ejercicio de derechos;",
            "– avisar al responsable sin dilación indebida de cualquier violación de datos de la que tenga conocimiento;",
            "– borrar los datos al final del uso: el docente los elimina desde la herramienta, o el editor lo hace si se le pide;",
            "– tener a disposición del responsable la información necesaria para demostrar el cumplimiento de estas obligaciones.",
          ],
        },
        {
          titre: "Subencargados",
          paragraphes: [
            "Vercel (alojamiento del sitio), Supabase (base de datos e imágenes), Amazon Web Services (copias de seguridad y correos), Anthropic y OpenAI (ayudas de IA, a petición), ElevenLabs (dictado del docente, a petición), Stripe (pago, sin datos de alumnos). El editor informa al responsable de cualquier cambio.",
          ],
        },
        {
          titre: "Firmas",
          paragraphes: ["En ……………………, a ……………………", "Por el responsable:                              Por el editor:"],
        },
      ],
    },
  },
];

export const juridique: PagesPubliques["juridique"] = {
  conditions: CONDICIONES,
  confidentialite: PRIVACIDAD,
  mentions: AVISO_LEGAL,
  modeles: MODELOS,
  faitFoi: { avant: "Esto es una traducción; prevalece ", lien: "la versión francesa", apres: "." },
  telecharger: "Descargar el modelo",
  telechargerAide: "Un archivo que se abre en Word o LibreOffice, para completarlo.",
  retourAide: "Volver a la ayuda",
};
