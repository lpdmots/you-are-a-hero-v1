import { metier } from "./fr/metier";
import { composants } from "./fr/composants";
import { compte } from "./fr/compte";
import { colonne } from "./fr/colonne";
import { etoiles } from "./fr/etoiles";
import { entree } from "./fr/entree";
import { projets } from "./fr/projets";
import { projet } from "./fr/projet";
import { copie } from "./fr/copie";
import { blocs } from "./fr/blocs";
import { images } from "./fr/images";
import { chemins } from "./fr/chemins";
import { scene } from "./fr/scene";
import { livre } from "./fr/livre";
import { partage } from "./fr/partage";
import { lecture } from "./fr/lecture";
import { plan } from "./fr/plan";
import { preparation } from "./fr/preparation";
import { suivi } from "./fr/suivi";
import { fiches } from "./fr/fiches";
import { classes } from "./fr/classes";
import { eleves } from "./fr/eleves";
import { eleveScene } from "./fr/eleveScene";
import { affiche } from "./fr/affiche";
import { courriels } from "./fr/courriels";
import { bibliotheque } from "./fr/bibliotheque";
/**
 * Les textes de l'outil en français, langue source (F16.3). Chaque texte s'écrit ici d'abord, puis dans
 * `en.ts`, `de.ts`, `es.ts` et `it.ts`, qui ont le même type : un texte sans ses quatre traductions ne
 * compile pas (F16-AC37). Les pluriels s'écrivent en ICU (`{n, plural, one {# scène} other {# scènes}}`),
 * que `Intl.PluralRules` lit dans chaque langue.
 *
 * Lot 1 du plan (28 novembre 2026) : la page introuvable, l'incident, le choix de la langue et les
 * messages de la base. Les écrans de l'adulte arrivent au lot 2.
 */
export const fr = {
  site: {
    description: "Écrire un livre avec sa classe.",
  },
  commun: {
    retourAccueil: "Retour à l’accueil",
  },
  introuvable: {
    titre: "Cette page n’existe pas",
    aide: "L’adresse a peut-être changé, ou ce que vous cherchez n’est pas à vous.",
    retour: "Retour à l’accueil",
  },
  incident: {
    titre: "Quelque chose n’a pas marché",
    aide: "Rien n’est perdu. Réessayez ; si cela continue, vérifiez la connexion à internet.",
    reessayer: "Réessayer",
  },
  langues: {
    choisir: "Langue du site",
  },
  /**
   * Les messages que la base renvoie (F16-AC32). Le français est mot pour mot celui des migrations, qui ne
   * changent plus : la phrase reçue sert de code, et `messageDeLaBase` la rend dans la langue de l'écran.
   * Une nouvelle migration envoie directement le code (par exemple `scene_disparue`).
   */
  base: {
    aucun_eleve_sur_la_scene: "Aucun élève ne s'occupe de cette scène.",
    seul_chapitre_de_la_partie: "C'est le seul chapitre de sa partie : supprimez la partie.",
    chapitre_inexistant: "Ce chapitre n'existe pas.",
    chapitre_ou_partie_inexistant: "Ce chapitre ou cette partie n'existe pas.",
    choix_deja_relie: "Ce choix a déjà une destination : ouvrez la scène pour la changer.",
    choix_hors_de_la_scene: "Ce choix n'est plus dans la scène.",
    projet_inexistant: "Ce projet n'existe pas.",
    projet_disparu: "Ce projet n'existe plus.",
    retrait_definitif: "Ce retrait ne peut plus être annulé. Réinscrivez l'élève depuis « Inscrire des élèves ».",
    texte_plus_garde: "Ce texte n'est plus gardé à part.",
    texte_fige: "Ce texte ne peut plus être modifié.",
    texte_introuvable: "Ce texte ne peut plus être retrouvé.",
    plus_annulable: "Cela ne peut plus être annulé.",
    choix_non_ajoutes: "Ces choix ne peuvent pas être ajoutés.",
    ajout_impossible: "Cet ajout ne peut pas être fait.",
    encouragement_inexistant: "Cet encouragement n'existe pas.",
    eleve_hors_du_chapitre: "Cet élève n'est pas attribué au chapitre de cette scène.",
    eleve_hors_de_la_classe_du_projet: "Cet élève n'est pas inscrit dans la classe du projet.",
    eleve_plus_inscrit: "Cet élève n'est plus inscrit dans cette classe.",
    element_hors_corbeille: "Cet élément n'est pas dans la corbeille.",
    element_absent_ou_dans_la_corbeille: "Cet élément n'existe pas, ou il est déjà dans la corbeille.",
    element_garde_son_projet: "Cet élément ne change pas de projet.",
    etat_inexistant: "Cet état n'existe pas.",
    classe_absente_ou_terminee: "Cette classe n'existe pas, ou son année est terminée.",
    information_de_classe_fixe: "Cette information de la classe ne se change pas.",
    partie_inexistante: "Cette partie n'existe pas.",
    scene_trop_longue: "Cette scène est trop longue pour recevoir d'autres choix.",
    scene_sans_numero_fixe: "Cette scène n'a pas de numéro fixé.",
    scene_sans_texte: "Cette scène n'a pas encore de texte.",
    scene_hors_de_ton_chapitre: "Cette scène n'est pas dans ton chapitre.",
    scene_hors_du_chapitre: "Cette scène n'est plus dans le chapitre.",
    scene_inexistante: "Cette scène n'existe pas.",
    scene_disparue: "Cette scène n'existe plus.",
    fuseau_inconnu: "Ce fuseau horaire n'est pas connu.",
    version_disparue: "Cette version n'existe plus.",
    projet_personnel_vos_scenes: "Dans un projet personnel, toutes les scènes sont les vôtres.",
    projet_personnel_deux_etats: "Dans un projet personnel, une scène est « En cours » ou « Prête ».",
    classe_du_projet_fixee: "Des chapitres sont attribués : la classe de ce projet ne se change plus.",
    horaires_sans_plage: "Des horaires limités demandent au moins une plage.",
    annee_terminee_a_rouvrir: "L'année de cette classe est terminée : rouvrez-la pour la modifier.",
    ordre_pas_etabli: "L'ordre du livre n'est pas encore établi.",
    projet_modes_fixes: "L'organisation et le type de récit d'un projet ne se changent pas.",
    reference_et_auteur_fixes: "La référence d'une scène et son auteur ne se changent pas.",
    depart_numero_un: "Le départ du livre porte toujours le n° 1.",
    personne_sur_la_scene: "Personne ne s'occupe de cette scène : elle est « En cours », « Validé » ou « Prête ».",
    rangs_illisibles: "Rangs illisibles.",
    restaurer_la_partie: "Restaurez d'abord la partie de ce chapitre.",
    restaurer_le_chapitre: "Restaurez d'abord le chapitre de cette scène.",
    depart_du_recit_a_choix: "Seul un récit à choix a une scène de départ.",
    seule_classe_passee: "Seule une classe passée se supprime.",
    eleve_ne_cree_pas: "Tu ne peux pas créer de scène dans ce chapitre.",
    eleve_ne_deplace_pas: "Tu ne peux pas déplacer cette scène.",
    eleve_pas_maintenant: "Tu ne peux pas faire cela pour le moment.",
    eleve_ne_rend_pas: "Tu ne peux pas rendre cette scène.",
    eleve_ne_renomme_pas: "Tu ne peux pas renommer cette scène.",
    eleve_ne_supprime_pas: "Tu ne peux pas supprimer cette scène.",
    eleve_n_ecrit_pas: "Tu ne peux pas écrire dans cette scène.",
    projet_garde_son_enseignant: "Un projet garde son enseignant responsable.",
    projet_personnel_sans_encouragements: "Un projet personnel n'a pas d'encouragements.",
    classe_terminee_sans_projet: "Une classe dont l'année est terminée ne reçoit pas de projet.",
    classe_occupee: "Une classe qui a des élèves ou un projet ne se supprime pas.",
    partie_garde_un_chapitre: "Une partie garde au moins un chapitre : celui-ci est le seul de la sienne.",
    reference_jamais_redonnee: "Une référence de scène n'est jamais redonnée.",
    scene_garde_son_chapitre: "Une scène ne change pas de chapitre.",
    adulte_inconnu: "adulte inconnu",
    numero_entre_1_et_9999: "Écrivez un numéro entre 1 et 9999.",
    element_inconnu: "Élément inconnu.",
  },
  // Les écrans de l'adulte (lot 2 du plan, 28 novembre 2026), un fichier par espace dans ./fr/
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

/** Le type commun aux cinq langues : les mêmes clés, des textes. */
type Textes<T> = { [K in keyof T]: T[K] extends string ? string : Textes<T[K]> };
export type Catalogue = Textes<typeof fr>;
