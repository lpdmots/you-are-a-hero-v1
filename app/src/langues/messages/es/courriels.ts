import type { Catalogue } from "../fr";

export const courriels: Catalogue["courriels"] = {
  bonjour: "Hola:",
  signature: "{site} — {adresse}",
  sujet: "{objet} — {site}",
  signalement: {
    sujet: "Hemos recibido tu aviso",
    texte: "Gracias por tu aviso sobre el libro «{titre}» (motivo: {motif}). El equipo de {site} lo leerá y decidirá si hay que retirar el libro; si necesitamos más información, te escribiremos a este correo. Tu aviso no se enviará a la clase ni a quien haya escrito el libro.",
    lien: "Enlace al libro: {lien}",
  },
  motifs: {
    age: "No adecuado para la edad de los lectores",
    haine: "Odio o insultos",
    "vie-privee": "Privacidad",
    droits: "Derechos de autor",
    autre: "Otro",
  },
  retire: {
    sujet: "«{titre}» ya no está en la biblioteca",
    texte: "Hemos retirado «{titre}» de la biblioteca.",
    suite: "Tu proyecto sigue igual: no se ha borrado nada. Puedes corregir el libro y volver a proponerlo para la biblioteca desde «Imprimir y compartir».",
  },
  publie: {
    sujet: "«{titre}» ya está en la biblioteca",
    sujetMiseAJour: "La actualización de «{titre}» ya está publicada",
    texte: "«{titre}» está publicado en la biblioteca del sitio: cualquier persona puede leerlo sin tener una cuenta.",
    miseAJour: "La nueva versión de «{titre}» ya está publicada: la biblioteca la muestra en la misma dirección de siempre.",
    adresse: "Enlace para compartir con las familias: {lien}",
    retirer: "Puedes retirar el libro de la biblioteca en cualquier momento, desde «Imprimir y compartir».",
  },
  refuse: {
    sujet: "«{titre}» no se ha publicado",
    sujetMiseAJour: "La actualización de «{titre}» no se ha publicado",
    texte: "«{titre}» no se ha publicado en la biblioteca del sitio.",
    miseAJour: "La actualización de «{titre}» no se ha publicado. La biblioteca sigue mostrando la versión anterior.",
    suite: "Puedes corregir el libro y volver a proponerlo para la biblioteca desde «Imprimir y compartir».",
  },
  motifsDeRefus: {
    contenu: "Contenido inadecuado para la edad de los lectores.",
    droits: "Un personaje o un texto protegido por derechos de autor.",
    autre: "Otro.",
  },
  leMotif: "Motivo:",
  enSavoirPlus: "Si tienes alguna pregunta, escribe a {contact}.",
  partageRetire: {
    sujet: "Hemos dejado de compartir «{titre}»",
    texte: "Hemos recibido un aviso sobre «{titre}» y hemos dejado de compartirlo: el enlace de lectura no funciona y tus clases no pueden leerlo.",
    suite: "Tu proyecto sigue igual: no se ha borrado nada.",
  },
  inactif: {
    sujet: "Tu cuenta se eliminará dentro de treinta días",
    texte: "No has entrado en tu cuenta de {site} desde hace cinco años.",
    suite: "Si no entras en los próximos treinta días, tu cuenta se eliminará definitivamente, junto con tus proyectos, tus clases y tus imágenes; tus libros compartidos dejarán de poder leerse.",
    garder: "Para conservar tu cuenta, basta con que entres una vez:",
  },
  compte: {
    confirmation: {
      titre: "Confirma tu correo electrónico",
      texte: "Para crear tu cuenta, confirma tu correo electrónico.",
      bouton: "Confirmar mi correo",
      note: "Este enlace es válido durante una hora y puedes abrirlo también en el teléfono. Si no has creado ninguna cuenta, ignora este mensaje: no se creará ninguna.",
    },
    motDePasse: {
      titre: "Elige una contraseña nueva",
      texte: "Has solicitado una contraseña nueva.",
      bouton: "Elegir una contraseña nueva",
      note: "Este enlace es válido durante una hora, en el navegador desde el que lo has solicitado. Si no has solicitado nada, ignora este mensaje: tu contraseña no cambiará.",
    },
    adresse: {
      titre: "Confirma el cambio de correo electrónico",
      texte: "Has solicitado que tu cuenta use la dirección {adresse}. Confirma el cambio.",
      bouton: "Confirmar el cambio",
      note: "Este enlace es válido durante una hora. Si también ha llegado un mensaje a tu otra dirección, abre su enlace: el cambio se hace cuando las dos lo han confirmado. Si no has solicitado nada, ignora este mensaje: tu dirección no cambiará.",
    },
    existant: {
      titre: "Ya tienes una cuenta",
      texte: "Se ha intentado crear una cuenta con este correo electrónico, pero ya existe una. Entra con tu contraseña o con Google; si has olvidado la contraseña, elige una nueva.",
      bouton: "Entrar",
      oubli: "Elegir una contraseña nueva",
      note: "Si no has sido tú, ignora este mensaje: tu cuenta no ha cambiado.",
    },
    copier: "Si el botón no funciona, copia este enlace y pégalo en tu navegador:",
    question: "¿Alguna pregunta?",
    pourquoi: "Recibes este mensaje porque este correo electrónico se ha indicado en {site}.",
  },
};
