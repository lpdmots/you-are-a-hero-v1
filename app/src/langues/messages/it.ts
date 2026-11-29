import type { Catalogue } from "./fr";
import { metier } from "./it/metier";
import { composants } from "./it/composants";
import { compte } from "./it/compte";
import { colonne } from "./it/colonne";
import { etoiles } from "./it/etoiles";
import { entree } from "./it/entree";
import { projets } from "./it/projets";
import { projet } from "./it/projet";
import { copie } from "./it/copie";
import { blocs } from "./it/blocs";
import { images } from "./it/images";
import { chemins } from "./it/chemins";
import { scene } from "./it/scene";
import { livre } from "./it/livre";
import { partage } from "./it/partage";
import { lecture } from "./it/lecture";
import { plan } from "./it/plan";
import { preparation } from "./it/preparation";
import { suivi } from "./it/suivi";
import { fiches } from "./it/fiches";
import { classes } from "./it/classes";
import { eleves } from "./it/eleves";
import { eleveScene } from "./it/eleveScene";
import { affiche } from "./it/affiche";
import { courriels } from "./it/courriels";
import { bibliotheque } from "./it/bibliotheque";

/** Les textes de l'outil en italien (F16.3), traduits par Claude d'après `fr.ts` : l'adulte et l'élève tutoyés. */
export const it: Catalogue = {
  site: {
    description: "Scrivere un libro con la propria classe.",
  },
  commun: {
    retourAccueil: "Torna alla pagina iniziale",
  },
  introuvable: {
    titre: "Questa pagina non esiste",
    aide: "Forse l’indirizzo è cambiato, oppure non hai accesso a questa pagina.",
    retour: "Torna alla pagina iniziale",
  },
  incident: {
    titre: "Qualcosa non ha funzionato",
    aide: "Non si è perso nulla. Riprova; se continua, controlla la connessione a internet.",
    reessayer: "Riprova",
  },
  langues: {
    choisir: "Lingua del sito",
  },
  base: {
    aucun_eleve_sur_la_scene: "Nessun alunno si occupa di questa scena.",
    seul_chapitre_de_la_partie: "È l’unico capitolo della sua parte: elimina la parte.",
    chapitre_inexistant: "Questo capitolo non esiste.",
    chapitre_ou_partie_inexistant: "Questo capitolo o questa parte non esiste.",
    choix_deja_relie: "Questa scelta ha già una destinazione: apri la scena per cambiarla.",
    choix_hors_de_la_scene: "Questa scelta non è più nella scena.",
    projet_inexistant: "Questo progetto non esiste.",
    projet_disparu: "Questo progetto non esiste più.",
    retrait_definitif: "Questa rimozione non si può più annullare. Iscrivi di nuovo l’alunno da «Iscrivere alunni».",
    texte_plus_garde: "Questo testo non è più conservato a parte.",
    texte_fige: "Questo testo non si può più modificare.",
    texte_introuvable: "Questo testo non si può più ritrovare.",
    plus_annulable: "Non si può più annullare.",
    choix_non_ajoutes: "Queste scelte non si possono aggiungere.",
    ajout_impossible: "Non si può aggiungere.",
    encouragement_inexistant: "Questo incoraggiamento non esiste.",
    eleve_hors_du_chapitre: "Questo alunno non è assegnato al capitolo di questa scena.",
    eleve_hors_de_la_classe_du_projet: "Questo alunno non è iscritto nella classe del progetto.",
    eleve_plus_inscrit: "Questo alunno non è più iscritto in questa classe.",
    element_hors_corbeille: "Questo elemento non è nel cestino.",
    element_absent_ou_dans_la_corbeille: "Questo elemento non esiste, oppure è già nel cestino.",
    element_garde_son_projet: "Un elemento non cambia progetto.",
    etat_inexistant: "Questo stato non esiste.",
    classe_absente_ou_terminee: "Questa classe non esiste, oppure il suo anno è terminato.",
    information_de_classe_fixe: "Questa informazione della classe non si può cambiare.",
    partie_inexistante: "Questa parte non esiste.",
    scene_trop_longue: "Questa scena è troppo lunga per ricevere altre scelte.",
    scene_sans_numero_fixe: "Questa scena non ha un numero fisso.",
    scene_sans_texte: "Questa scena non ha ancora un testo.",
    scene_hors_de_ton_chapitre: "Questa scena non è nel tuo capitolo.",
    scene_hors_du_chapitre: "Questa scena non è più nel capitolo.",
    scene_inexistante: "Questa scena non esiste.",
    scene_disparue: "Questa scena non esiste più.",
    fuseau_inconnu: "Questo fuso orario non è riconosciuto.",
    version_disparue: "Questa versione non esiste più.",
    projet_personnel_vos_scenes: "In un progetto personale, tutte le scene sono tue.",
    projet_personnel_deux_etats: "In un progetto personale, una scena è «In corso» o «Pronta».",
    classe_du_projet_fixee: "Ci sono capitoli assegnati: la classe di questo progetto non si può più cambiare.",
    horaires_sans_plage: "Un orario limitato richiede almeno una fascia.",
    annee_terminee_a_rouvrir: "L’anno di questa classe è terminato: riaprila per modificarla.",
    ordre_pas_etabli: "L’ordine del libro non è ancora stabilito.",
    projet_modes_fixes: "L’organizzazione e il tipo di racconto di un progetto non si possono cambiare.",
    reference_et_auteur_fixes: "Il riferimento di una scena e il suo autore non si possono cambiare.",
    depart_numero_un: "L’inizio del libro porta sempre il n. 1.",
    personne_sur_la_scene: "Nessuno si occupa di questa scena: è «In corso», «Approvata» o «Pronta».",
    rangs_illisibles: "Posizioni illeggibili.",
    restaurer_la_partie: "Ripristina prima la parte di questo capitolo.",
    restaurer_le_chapitre: "Ripristina prima il capitolo di questa scena.",
    depart_du_recit_a_choix: "Solo un librogame ha una scena iniziale.",
    seule_classe_passee: "Si può eliminare solo una classe passata.",
    eleve_ne_cree_pas: "Non puoi creare una scena in questo capitolo.",
    eleve_ne_deplace_pas: "Non puoi spostare questa scena.",
    eleve_pas_maintenant: "Non puoi farlo in questo momento.",
    eleve_ne_rend_pas: "Non puoi restituire questa scena.",
    eleve_ne_renomme_pas: "Non puoi rinominare questa scena.",
    eleve_ne_supprime_pas: "Non puoi eliminare questa scena.",
    eleve_n_ecrit_pas: "Non puoi scrivere in questa scena.",
    projet_garde_son_enseignant: "Un progetto mantiene il suo insegnante responsabile.",
    projet_personnel_sans_encouragements: "Un progetto personale non ha incoraggiamenti.",
    classe_terminee_sans_projet: "Una classe il cui anno è terminato non riceve progetti.",
    classe_occupee: "Una classe che ha alunni o un progetto non si può eliminare.",
    partie_garde_un_chapitre: "Una parte mantiene almeno un capitolo: questo è l’unico della sua.",
    reference_jamais_redonnee: "Il riferimento di una scena non viene mai riassegnato.",
    scene_garde_son_chapitre: "Una scena non cambia capitolo.",
    adulte_inconnu: "adulto sconosciuto",
    numero_entre_1_et_9999: "Scrivi un numero tra 1 e 9999.",
    element_inconnu: "Elemento sconosciuto.",
  },
  // Les écrans de l'adulte (lot 2 du plan, 28 novembre 2026), un fichier par espace dans ./it/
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
