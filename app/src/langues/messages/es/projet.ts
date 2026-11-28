import type { Catalogue } from "../fr";

export const projet: Catalogue["projet"] = {
  titreDeLOnglet: "{onglet} — {titre}",
  titreParDefaut: "Proyecto",
  reglages: "Ajustes del proyecto",
  cree: "«{titre}» está creado. Empieza por la preparación.",
  creeSansImage: "«{titre}» está creado, pero su imagen no se ha podido importar. Elígela desde los ajustes del proyecto.",
  numeroDePassage: "n.º {numero} · {reference}",
  moment: "{jour}, {heure}",
  etatDu: "versión del {moment}",
  rappel: {
    textes: "{n, plural, one {# texto guardado aparte:} other {# textos guardados aparte:}}",
    et: "y",
  },
  classe: {
    titre: "Clase del proyecto",
    legende: "Clase",
    choisir: "Elegir esta clase",
    fermer: "Cerrar",
    eleves: "{n, plural, =0 {ningún alumno inscrito} one {# alumno} other {# alumnos}}",
    aucunAcces: "Elegir la clase todavía no da ningún acceso a los alumnos. Empiezan cuando les asignas un capítulo.",
    aucuneClasse: "Todavía no tienes ninguna clase.",
    creer: "Crear mi clase",
    choisie: "«{titre}» es el proyecto de {nom}. Los alumnos empiezan cuando les asignas un capítulo.",
    laClasse: "la clase",
  },
};
