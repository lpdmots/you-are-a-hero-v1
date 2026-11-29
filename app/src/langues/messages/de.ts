import type { Catalogue } from "./fr";
import { metier } from "./de/metier";
import { composants } from "./de/composants";
import { compte } from "./de/compte";
import { colonne } from "./de/colonne";
import { etoiles } from "./de/etoiles";
import { entree } from "./de/entree";
import { projets } from "./de/projets";
import { projet } from "./de/projet";
import { copie } from "./de/copie";
import { blocs } from "./de/blocs";
import { images } from "./de/images";
import { chemins } from "./de/chemins";
import { scene } from "./de/scene";
import { livre } from "./de/livre";
import { partage } from "./de/partage";
import { lecture } from "./de/lecture";
import { plan } from "./de/plan";
import { preparation } from "./de/preparation";
import { suivi } from "./de/suivi";
import { fiches } from "./de/fiches";
import { classes } from "./de/classes";
import { eleves } from "./de/eleves";
import { eleveScene } from "./de/eleveScene";
import { affiche } from "./de/affiche";
import { courriels } from "./de/courriels";
import { bibliotheque } from "./de/bibliotheque";

/**
 * Les textes de l'outil en allemand (F16.3), traduits par Claude d'après `fr.ts` : l'adulte vouvoyé
 * (*Sie*), l'élève tutoyé (*du*).
 */
export const de: Catalogue = {
  site: {
    description: "Ein Buch mit der eigenen Klasse schreiben.",
  },
  commun: {
    retourAccueil: "Zur Startseite",
  },
  introuvable: {
    titre: "Diese Seite gibt es nicht",
    aide: "Vielleicht hat sich die Adresse geändert, oder Sie haben keinen Zugriff darauf.",
    retour: "Zur Startseite",
  },
  incident: {
    titre: "Etwas hat nicht geklappt",
    aide: "Nichts ist verloren. Versuchen Sie es noch einmal; wenn es so bleibt, prüfen Sie die Internetverbindung.",
    reessayer: "Noch einmal versuchen",
  },
  langues: {
    choisir: "Sprache der Website",
  },
  base: {
    aucun_eleve_sur_la_scene: "Kein Schüler und keine Schülerin schreibt diese Szene.",
    seul_chapitre_de_la_partie: "Das ist das einzige Kapitel dieses Teils: Löschen Sie den Teil.",
    chapitre_inexistant: "Dieses Kapitel gibt es nicht.",
    chapitre_ou_partie_inexistant: "Dieses Kapitel oder dieser Teil existiert nicht.",
    choix_deja_relie: "Diese Entscheidung führt schon zu einer Szene: Öffnen Sie die Szene, um das zu ändern.",
    choix_hors_de_la_scene: "Diese Entscheidung steht nicht mehr in der Szene.",
    projet_inexistant: "Dieses Projekt gibt es nicht.",
    projet_disparu: "Dieses Projekt gibt es nicht mehr.",
    retrait_definitif: "Das Entfernen lässt sich nicht mehr rückgängig machen. Tragen Sie den Schüler oder die Schülerin über „Schüler eintragen“ wieder ein.",
    texte_plus_garde: "Dieser Text wird nicht mehr gesondert aufbewahrt.",
    texte_fige: "Dieser Text lässt sich nicht mehr ändern.",
    texte_introuvable: "Dieser Text ist nicht mehr auffindbar.",
    plus_annulable: "Das lässt sich nicht mehr rückgängig machen.",
    choix_non_ajoutes: "Diese Entscheidungen können nicht hinzugefügt werden.",
    ajout_impossible: "Das kann nicht hinzugefügt werden.",
    encouragement_inexistant: "Dieses Lob gibt es nicht.",
    eleve_hors_du_chapitre: "Dieser Schüler ist dem Kapitel dieser Szene nicht zugeordnet.",
    eleve_hors_de_la_classe_du_projet: "Dieser Schüler ist nicht in der Klasse des Projekts eingetragen.",
    eleve_plus_inscrit: "Dieser Schüler ist nicht mehr in dieser Klasse eingetragen.",
    element_hors_corbeille: "Dieses Element liegt nicht im Papierkorb.",
    element_absent_ou_dans_la_corbeille: "Dieses Element gibt es nicht, oder es liegt schon im Papierkorb.",
    element_garde_son_projet: "Ein Element wechselt nicht das Projekt.",
    etat_inexistant: "Diesen Status gibt es nicht.",
    classe_absente_ou_terminee: "Diese Klasse gibt es nicht, oder ihr Schuljahr ist beendet.",
    information_de_classe_fixe: "Diese Angabe der Klasse lässt sich nicht ändern.",
    partie_inexistante: "Diesen Teil gibt es nicht.",
    scene_trop_longue: "Diese Szene ist zu lang für weitere Entscheidungen.",
    scene_sans_numero_fixe: "Diese Szene hat keine feste Nummer.",
    scene_sans_texte: "Diese Szene hat noch keinen Text.",
    scene_hors_de_ton_chapitre: "Diese Szene ist nicht in deinem Kapitel.",
    scene_hors_du_chapitre: "Diese Szene ist nicht mehr im Kapitel.",
    scene_inexistante: "Diese Szene gibt es nicht.",
    scene_disparue: "Diese Szene gibt es nicht mehr.",
    fuseau_inconnu: "Diese Zeitzone ist nicht bekannt.",
    version_disparue: "Diese Version gibt es nicht mehr.",
    projet_personnel_vos_scenes: "In einem persönlichen Projekt sind alle Szenen Ihre eigenen.",
    projet_personnel_deux_etats: "In einem persönlichen Projekt ist eine Szene „In Arbeit“ oder „Druckfertig“.",
    classe_du_projet_fixee: "Kapitel sind zugeordnet: Die Klasse dieses Projekts lässt sich nicht mehr ändern.",
    horaires_sans_plage: "Eingeschränkte Zeiten brauchen mindestens einen Zeitraum.",
    annee_terminee_a_rouvrir: "Das Schuljahr dieser Klasse ist beendet: Öffnen Sie sie wieder, um sie zu ändern.",
    ordre_pas_etabli: "Die Reihenfolge des Buches steht noch nicht fest.",
    projet_modes_fixes: "Organisation und Art der Geschichte eines Projekts lassen sich nicht ändern.",
    reference_et_auteur_fixes: "Nummer und Autor einer Szene lassen sich nicht ändern.",
    depart_numero_un: "Die Anfangsszene des Buchs trägt immer die Nummer 1.",
    personne_sur_la_scene: "Noch niemand schreibt diese Szene: Sie ist „In Arbeit“, „Freigegeben“ oder „Druckfertig“.",
    rangs_illisibles: "Unlesbare Positionen.",
    restaurer_la_partie: "Stellen Sie zuerst den Teil dieses Kapitels wieder her.",
    restaurer_le_chapitre: "Stellen Sie zuerst das Kapitel dieser Szene wieder her.",
    depart_du_recit_a_choix: "Nur ein Spielbuch hat eine Szene, mit der es beginnt.",
    seule_classe_passee: "Nur eine vergangene Klasse lässt sich löschen.",
    eleve_ne_cree_pas: "Du kannst in diesem Kapitel keine Szene anlegen.",
    eleve_ne_deplace_pas: "Du kannst diese Szene nicht verschieben.",
    eleve_pas_maintenant: "Das kannst du gerade nicht machen.",
    eleve_ne_rend_pas: "Du kannst diese Szene nicht zurückgeben.",
    eleve_ne_renomme_pas: "Du kannst diese Szene nicht umbenennen.",
    eleve_ne_supprime_pas: "Du kannst diese Szene nicht löschen.",
    eleve_n_ecrit_pas: "Du kannst in dieser Szene nicht schreiben.",
    projet_garde_son_enseignant: "Ein Projekt behält seine verantwortliche Lehrkraft.",
    projet_personnel_sans_encouragements: "Ein persönliches Projekt hat kein Lob.",
    classe_terminee_sans_projet: "Eine Klasse mit beendetem Schuljahr bekommt kein Projekt.",
    classe_occupee: "Eine Klasse mit Schülern oder einem Projekt lässt sich nicht löschen.",
    partie_garde_un_chapitre: "Ein Teil behält mindestens ein Kapitel: Dieses ist das einzige seines Teils.",
    reference_jamais_redonnee: "Die Nummer einer Szene wird nie wieder vergeben.",
    scene_garde_son_chapitre: "Eine Szene wechselt nicht das Kapitel.",
    adulte_inconnu: "unbekannter Erwachsener",
    numero_entre_1_et_9999: "Geben Sie eine Nummer zwischen 1 und 9999 ein.",
    element_inconnu: "Unbekanntes Element.",
  },
  // Les écrans de l'adulte (lot 2 du plan, 28 novembre 2026), un fichier par espace dans ./de/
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
