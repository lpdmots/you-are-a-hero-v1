import type { Catalogue } from "./fr";
import { metier } from "./en/metier";
import { composants } from "./en/composants";
import { compte } from "./en/compte";
import { colonne } from "./en/colonne";
import { etoiles } from "./en/etoiles";
import { entree } from "./en/entree";
import { projets } from "./en/projets";
import { projet } from "./en/projet";
import { copie } from "./en/copie";
import { blocs } from "./en/blocs";
import { images } from "./en/images";
import { chemins } from "./en/chemins";
import { scene } from "./en/scene";
import { livre } from "./en/livre";
import { partage } from "./en/partage";
import { lecture } from "./en/lecture";
import { plan } from "./en/plan";
import { preparation } from "./en/preparation";
import { suivi } from "./en/suivi";
import { fiches } from "./en/fiches";
import { classes } from "./en/classes";
import { eleves } from "./en/eleves";
import { eleveScene } from "./en/eleveScene";
import { affiche } from "./en/affiche";
import { courriels } from "./en/courriels";
import { bibliotheque } from "./en/bibliotheque";

/** Les textes de l'outil en anglais britannique (F16.3), traduits par Claude d'après `fr.ts`. */
export const en: Catalogue = {
  site: {
    description: "Write a book with your class.",
  },
  commun: {
    retourAccueil: "Back to the home page",
  },
  introuvable: {
    titre: "This page doesn’t exist",
    aide: "The address may have changed, or you don’t have access to it.",
    retour: "Back to the home page",
  },
  incident: {
    titre: "Something went wrong",
    aide: "Nothing is lost. Try again; if it keeps happening, check your internet connection.",
    reessayer: "Try again",
  },
  langues: {
    choisir: "Site language",
  },
  base: {
    aucun_eleve_sur_la_scene: "No pupil is working on this scene.",
    seul_chapitre_de_la_partie: "This is the only chapter in its part: delete the part instead.",
    chapitre_inexistant: "This chapter doesn’t exist.",
    chapitre_ou_partie_inexistant: "This chapter or part doesn’t exist.",
    choix_deja_relie: "This choice already has a destination: open the scene to change it.",
    choix_hors_de_la_scene: "This choice is no longer in the scene.",
    projet_inexistant: "This project doesn’t exist.",
    projet_disparu: "This project no longer exists.",
    retrait_definitif: "This removal can no longer be undone. Enrol the pupil again from ‘Enrol pupils’.",
    texte_plus_garde: "This text is no longer kept aside.",
    texte_fige: "This text can no longer be changed.",
    texte_introuvable: "This text can no longer be found.",
    plus_annulable: "This can no longer be undone.",
    choix_non_ajoutes: "These choices can’t be added.",
    ajout_impossible: "This can’t be added.",
    encouragement_inexistant: "This encouragement doesn’t exist.",
    eleve_hors_du_chapitre: "This pupil isn’t assigned to this scene’s chapter.",
    eleve_hors_de_la_classe_du_projet: "This pupil isn’t enrolled in the project’s class.",
    eleve_plus_inscrit: "This pupil is no longer enrolled in this class.",
    element_hors_corbeille: "This item isn’t in the bin.",
    element_absent_ou_dans_la_corbeille: "This item doesn’t exist, or it’s already in the bin.",
    element_garde_son_projet: "An item doesn’t move to another project.",
    etat_inexistant: "This status doesn’t exist.",
    classe_absente_ou_terminee: "This class doesn’t exist, or its year has ended.",
    information_de_classe_fixe: "This class detail can’t be changed.",
    partie_inexistante: "This part doesn’t exist.",
    scene_trop_longue: "This scene is too long to take any more choices.",
    scene_sans_numero_fixe: "This scene has no fixed number.",
    scene_sans_texte: "This scene has no text yet.",
    scene_hors_de_ton_chapitre: "This scene isn’t in your chapter.",
    scene_hors_du_chapitre: "This scene is no longer in the chapter.",
    scene_inexistante: "This scene doesn’t exist.",
    scene_disparue: "This scene no longer exists.",
    fuseau_inconnu: "This time zone isn't recognised.",
    version_disparue: "This version no longer exists.",
    projet_personnel_vos_scenes: "In a personal project, all the scenes are yours.",
    projet_personnel_deux_etats: "In a personal project, a scene is ‘In progress’ or ‘Ready’.",
    classe_du_projet_fixee: "Chapters have been assigned: this project’s class can no longer change.",
    horaires_sans_plage: "Limited hours need at least one time slot.",
    annee_terminee_a_rouvrir: "This class’s year has ended: reopen it to make changes.",
    ordre_pas_etabli: "The order of the book hasn’t been set yet.",
    projet_modes_fixes: "A project’s organisation and type of story can’t be changed.",
    reference_et_auteur_fixes: "A scene’s reference and its author can’t be changed.",
    depart_numero_un: "The opening scene is always section 1.",
    personne_sur_la_scene: "Nobody is working on this scene: it is ‘In progress’, ‘Approved’ or ‘Ready’.",
    rangs_illisibles: "Unreadable positions.",
    restaurer_la_partie: "Restore this chapter’s part first.",
    restaurer_le_chapitre: "Restore this scene’s chapter first.",
    depart_du_recit_a_choix: "Only a gamebook has a starting scene.",
    seule_classe_passee: "Only a past class can be deleted.",
    eleve_ne_cree_pas: "You can’t create a scene in this chapter.",
    eleve_ne_deplace_pas: "You can’t move this scene.",
    eleve_pas_maintenant: "You can’t do that right now.",
    eleve_ne_rend_pas: "You can’t hand back this scene.",
    eleve_ne_renomme_pas: "You can’t rename this scene.",
    eleve_ne_supprime_pas: "You can’t delete this scene.",
    eleve_n_ecrit_pas: "You can’t write in this scene.",
    projet_garde_son_enseignant: "A project keeps its lead teacher.",
    projet_personnel_sans_encouragements: "A personal project has no encouragements.",
    classe_terminee_sans_projet: "A class whose year has ended can’t take a project.",
    classe_occupee: "A class that has pupils or a project can’t be deleted.",
    partie_garde_un_chapitre: "A part keeps at least one chapter: this is the only one in its part.",
    reference_jamais_redonnee: "A scene reference is never given out again.",
    scene_garde_son_chapitre: "A scene doesn’t move to another chapter.",
    adulte_inconnu: "unknown adult",
    numero_entre_1_et_9999: "Write a number between 1 and 9999.",
    element_inconnu: "Unknown item.",
  },
  // Les écrans de l'adulte (lot 2 du plan, 28 novembre 2026), un fichier par espace dans ./en/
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
