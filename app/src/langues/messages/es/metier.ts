import type { Catalogue } from "../fr";

export const metier: Catalogue["metier"] = {
  etats: {
    cours: "En curso",
    reprendre: "Por retocar",
    valider: "Por validar",
    valide: "Validada",
    prete: "Lista",
    vide: "Texto vacío",
  },
  lignesEtat: {
    coursVideSeul: "El texto todavía está vacío.",
    coursVide: "Los alumnos pueden escribir. El texto todavía está vacío.",
    coursSeul: "El texto no está terminado.",
    cours: "Los alumnos pueden escribir.",
    reprendre: "Los alumnos la retocan con tu comentario.",
    valider: "Te toca leerla. Los alumnos ya no pueden escribir.",
    valideSeul: "El texto está terminado. Falta terminar la escena.",
    valide: "El alumno ha terminado. Te toca terminar la escena.",
    prete: "Entra en el libro tal como está.",
  },
  messagesEtat: {
    coursEleves: "{nom} vuelve a estar en curso. Los alumnos pueden escribir en ella.",
    cours: "{nom} vuelve a estar en curso.",
    validerEleves: "{nom} está por validar. Los alumnos ya no pueden escribir en ella.",
    valider: "{nom} está por validar.",
    reprendre: "{nom} está por retocar.",
    valide: "{nom} está validada. Para cambiar su estado: el botón de arriba.",
    prete: "{nom} está lista para el libro. Para cambiar su estado: el botón de arriba.",
  },
  defauts: {
    vide: "El texto está vacío.",
    niChoixNiFin: "Esta escena no tiene ni opciones ni final.",
    choixSansDestination: "Una opción no tiene destino.",
  },
  onglets: {
    preparation: "Preparación",
    plan: "Partes y capítulos",
    suivi: "Seguimiento",
    livre: "Libro",
  },
  organisation: {
    classe: "Proyecto de clase",
    personnel: "Proyecto personal",
  },
  recit: {
    choix: "Librojuego",
    classique: "Historia clásica",
  },
  categories: {
    effort: "Esfuerzo",
    plume: "Buena pluma",
    creativite: "Creatividad",
  },
  degres: {
    d1: "Ortografía",
    d2: "Ortografía y gramática",
    d3: "Frases más claras",
    d4: "Estilo",
    d5: "Según la consigna",
  },
  ia: {
    pasDeReponse: "La ayuda no ha respondido. El texto no ha cambiado.",
    pasDImage: "No se ha podido crear la imagen. No ha cambiado nada.",
    texteChange: "El texto ha cambiado desde la petición. ¿Volver a pedir?",
    etoiles: "Ya no te quedan estrellas. Todo lo demás sigue funcionando.",
    absentes: "Las ayudas de IA no están instaladas en este sitio. Todo lo demás sigue funcionando.",
    reste: "Te quedan {etoiles}.",
    plusAucune: "Ya no te quedan estrellas.",
    reconnecter: "Vuelve a iniciar sesión.",
  },
};
