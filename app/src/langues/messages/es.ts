import type { Catalogue } from "./fr";
import { metier } from "./es/metier";
import { composants } from "./es/composants";
import { compte } from "./es/compte";
import { colonne } from "./es/colonne";
import { etoiles } from "./es/etoiles";
import { entree } from "./es/entree";
import { projets } from "./es/projets";
import { projet } from "./es/projet";
import { copie } from "./es/copie";
import { blocs } from "./es/blocs";
import { images } from "./es/images";
import { chemins } from "./es/chemins";
import { scene } from "./es/scene";
import { livre } from "./es/livre";
import { partage } from "./es/partage";
import { lecture } from "./es/lecture";
import { plan } from "./es/plan";
import { preparation } from "./es/preparation";
import { suivi } from "./es/suivi";
import { fiches } from "./es/fiches";
import { classes } from "./es/classes";
import { eleves } from "./es/eleves";
import { eleveScene } from "./es/eleveScene";
import { affiche } from "./es/affiche";
import { courriels } from "./es/courriels";
import { bibliotheque } from "./es/bibliotheque";

/**
 * Les textes de l'outil en espagnol d'Espagne (F16.3), traduits par Claude d'après `fr.ts` : l'adulte et
 * l'élève tutoyés (*tú*), sans *vosotros*.
 */
export const es: Catalogue = {
  site: {
    description: "Escribir un libro con tu clase.",
  },
  commun: {
    retourAccueil: "Volver al inicio",
  },
  introuvable: {
    titre: "Esta página no existe",
    aide: "Puede que la dirección haya cambiado, o que no tengas acceso a esta página.",
    retour: "Volver al inicio",
  },
  incident: {
    titre: "Algo no ha funcionado",
    aide: "No se ha perdido nada. Vuelve a intentarlo; si sigue pasando, comprueba la conexión a internet.",
    reessayer: "Volver a intentarlo",
  },
  langues: {
    choisir: "Idioma del sitio",
  },
  base: {
    aucun_eleve_sur_la_scene: "Ningún alumno escribe esta escena.",
    seul_chapitre_de_la_partie: "Es el único capítulo de su parte: elimina la parte.",
    chapitre_inexistant: "Este capítulo no existe.",
    chapitre_ou_partie_inexistant: "Este capítulo o esta parte no existe.",
    choix_deja_relie: "Esta opción ya tiene un destino: abre la escena para cambiarlo.",
    choix_hors_de_la_scene: "Esta opción ya no está en la escena.",
    projet_inexistant: "Este proyecto no existe.",
    projet_disparu: "Este proyecto ya no existe.",
    retrait_definitif: "Esta baja ya no se puede deshacer. Vuelve a inscribir al alumno desde «Inscribir alumnos».",
    texte_plus_garde: "Este texto ya no se guarda aparte.",
    texte_fige: "Este texto ya no se puede modificar.",
    texte_introuvable: "Este texto ya no se puede recuperar.",
    plus_annulable: "Esto ya no se puede deshacer.",
    choix_non_ajoutes: "Estas opciones no se pueden añadir.",
    ajout_impossible: "Esto no se puede añadir.",
    encouragement_inexistant: "Este sello no existe.",
    eleve_hors_du_chapitre: "Este alumno no está asignado al capítulo de esta escena.",
    eleve_hors_de_la_classe_du_projet: "Este alumno no está inscrito en la clase del proyecto.",
    eleve_plus_inscrit: "Este alumno ya no está inscrito en esta clase.",
    element_hors_corbeille: "Este elemento no está en la papelera.",
    element_absent_ou_dans_la_corbeille: "Este elemento no existe o ya está en la papelera.",
    element_garde_son_projet: "Un elemento no cambia de proyecto.",
    etat_inexistant: "Este estado no existe.",
    classe_absente_ou_terminee: "Esta clase no existe o su curso ha terminado.",
    information_de_classe_fixe: "Este dato de la clase no se puede cambiar.",
    partie_inexistante: "Esta parte no existe.",
    scene_trop_longue: "Esta escena es demasiado larga para recibir más opciones.",
    scene_sans_numero_fixe: "Esta escena no tiene un número fijo.",
    scene_sans_texte: "Esta escena todavía no tiene texto.",
    scene_hors_de_ton_chapitre: "Esta escena no está en tu capítulo.",
    scene_hors_du_chapitre: "Esta escena ya no está en el capítulo.",
    scene_inexistante: "Esta escena no existe.",
    scene_disparue: "Esta escena ya no existe.",
    fuseau_inconnu: "Esta zona horaria no se reconoce.",
    version_disparue: "Esta versión ya no existe.",
    projet_personnel_vos_scenes: "En un proyecto personal, todas las escenas son tuyas.",
    projet_personnel_deux_etats: "En un proyecto personal, una escena está «En curso» o «Lista».",
    classe_du_projet_fixee: "Hay capítulos asignados: la clase de este proyecto ya no se puede cambiar.",
    horaires_sans_plage: "Un horario limitado necesita al menos una franja.",
    annee_terminee_a_rouvrir: "El curso de esta clase ha terminado: vuelve a abrirla para modificarla.",
    ordre_pas_etabli: "El orden del libro todavía no está establecido.",
    projet_modes_fixes: "La organización y el tipo de relato de un proyecto no se pueden cambiar.",
    reference_et_auteur_fixes: "La referencia de una escena y su autor no se pueden cambiar.",
    depart_numero_un: "El inicio del libro siempre lleva el n.º 1.",
    personne_sur_la_scene: "Nadie se ocupa de esta escena: está «En curso», «Validada» o «Lista».",
    rangs_illisibles: "Posiciones ilegibles.",
    restaurer_la_partie: "Restaura primero la parte de este capítulo.",
    restaurer_le_chapitre: "Restaura primero el capítulo de esta escena.",
    depart_du_recit_a_choix: "Solo un librojuego tiene una escena de inicio.",
    seule_classe_passee: "Solo se puede eliminar una clase pasada.",
    eleve_ne_cree_pas: "No puedes crear una escena en este capítulo.",
    eleve_ne_deplace_pas: "No puedes mover esta escena.",
    eleve_pas_maintenant: "No puedes hacer eso ahora mismo.",
    eleve_ne_rend_pas: "No puedes devolver esta escena.",
    eleve_ne_renomme_pas: "No puedes cambiar el nombre de esta escena.",
    eleve_ne_supprime_pas: "No puedes eliminar esta escena.",
    eleve_n_ecrit_pas: "No puedes escribir en esta escena.",
    projet_garde_son_enseignant: "Un proyecto conserva a su docente responsable.",
    projet_personnel_sans_encouragements: "Un proyecto personal no tiene sellos.",
    classe_terminee_sans_projet: "Una clase cuyo curso ha terminado no recibe proyectos.",
    classe_occupee: "Una clase que tiene alumnos o un proyecto no se puede eliminar.",
    partie_garde_un_chapitre: "Una parte conserva al menos un capítulo: este es el único de la suya.",
    reference_jamais_redonnee: "La referencia de una escena nunca se vuelve a asignar.",
    scene_garde_son_chapitre: "Una escena no cambia de capítulo.",
    adulte_inconnu: "adulto desconocido",
    numero_entre_1_et_9999: "Escribe un número entre 1 y 9999.",
    element_inconnu: "Elemento desconocido.",
  },
  // Les écrans de l'adulte (lot 2 du plan, 28 novembre 2026), un fichier par espace dans ./es/
  metier,
  composants,
  compte,
  colonne,
  etoiles,
  entree,
  projets,
  projet,
  copie,
  blocs,
  images,
  chemins,
  scene,
  livre,
  partage,
  lecture,
  plan,
  preparation,
  suivi,
  fiches,
  classes,
  eleves,
  eleveScene,
  affiche,
  courriels,
  bibliotheque,
};
