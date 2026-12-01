import type { Langue } from "@/langues/langues";

/**
 * Les tutos vidéo de l'« Aide » (F14, « Tutos vidéo », F14-AC62 à AC67) : un geste chacun, rangés par
 * étape du projet, servis par le site (`public/tutos/`, sans lecteur YouTube). La page « Aide » les
 * montre tous, par temps du projet ; un écran d'aide de l'application montre le tuto de son étape.
 *
 * Un tuto s'ajoute ici quand son rendu est validé par le porteur : `tuto-<cle>.mp4`, `.vtt` et `.webp`
 * copiés de `V1/video/rendus/` dans `public/tutos/` (skill `tutos-de-l-aide`, « Poser sur le site »).
 */

/** Les écrans de l'application qui montrent un tuto (F14-AC65) */
export type EcranDuTuto =
  | "classes"
  | "projets-vide"
  | "preparation"
  | "plan"
  | "suivi"
  | "livre-relire"
  | "livre-chemins"
  | "livre-page"
  | "livre-sortie";

/** Les quatre temps de la page « Aide », dans l'ordre du projet */
export const TEMPS_DES_TUTOS = [
  { cle: "commencer", titre: "Commencer" },
  { cle: "preparer", titre: "Préparer l’histoire" },
  { cle: "ecrire", titre: "Écrire et relire" },
  { cle: "livre", titre: "Faire le livre" },
] as const;

export type Tuto = {
  cle: string;
  titre: string;
  /** Ce que montre le tuto, en une phrase : la description de ses données structurées */
  description: string;
  /** Durée du rendu, en secondes entières */
  secondes: number;
  temps: (typeof TEMPS_DES_TUTOS)[number]["cle"];
  /** Récit à choix seulement : mention sur la page, absent des projets en récit classique */
  aChoix?: boolean;
  /** En classe seulement : absent des écrans d'un projet personnel */
  deClasse?: boolean;
  ecran: EcranDuTuto;
  /** Posé sur le site (rendu validé et fichiers copiés) ; un tuto non posé ne paraît nulle part */
  pose: boolean;
};

/** Date de mise en ligne des tutos (données structurées) */
export const TUTOS_POSES_LE = "2026-11-21";

export const TUTOS: Tuto[] = [
  { cle: "acces-eleves", titre: "Donner l’accès aux élèves", description: "Créer sa classe, inscrire les élèves et imprimer l’affiche de la classe et leurs étiquettes, avec leur code.", secondes: 82, temps: "commencer", ecran: "classes", pose: true },
  { cle: "creer-un-projet", titre: "Créer un projet", description: "Créer son premier projet en trois questions, puis trouver ses repères dans la colonne de navigation.", secondes: 80, temps: "commencer", ecran: "projets-vide", pose: true },
  { cle: "preparer", titre: "Préparer son histoire", description: "Préparer l’histoire avec la classe, une étape projetée au tableau : les questions, les idées, ce que la classe retient.", secondes: 76, temps: "preparer", ecran: "preparation", pose: true },
  { cle: "parties", titre: "Parties et chapitres", description: "Ajouter un chapitre, ranger les cartes en les tirant et attribuer les chapitres aux élèves.", secondes: 86, temps: "preparer", ecran: "plan", pose: true },
  { cle: "chemins", titre: "Construire les chemins", description: "Dans un livre-jeu, ajouter les scènes d’un chapitre et les relier par leurs choix, dans la vue « Chemins ».", secondes: 77, temps: "preparer", aChoix: true, ecran: "plan", pose: true },
  { cle: "ecrire", titre: "Faire écrire la classe", description: "Donner une consigne et sa liste, puis voir l’élève prendre sa scène, l’écrire et la remettre.", secondes: 76, temps: "ecrire", deClasse: true, ecran: "suivi", pose: true },
  { cle: "relire", titre: "Relire et valider", description: "Relire une scène remise, corriger sur place, demander une reprise ou valider le travail de l’élève.", secondes: 73, temps: "ecrire", deClasse: true, ecran: "suivi", pose: true },
  { cle: "relire-livre", titre: "Relire le livre", description: "Relire le livre tel qu’il sera imprimé et corriger une coquille dans la scène ouverte à côté de l’aperçu.", secondes: 72, temps: "livre", ecran: "livre-relire", pose: true },
  { cle: "verifier-chemins", titre: "Vérifier les chemins", description: "Dans un livre-jeu, vérifier le départ et les fins, relier un choix oublié et tester la lecture.", secondes: 73, temps: "livre", aChoix: true, ecran: "livre-chemins", pose: true },
  { cle: "mettre-en-page", titre: "Mettre en page", description: "Choisir la police et la taille, les pages de début et de fin, et feuilleter l’aperçu du livre.", secondes: 74, temps: "livre", ecran: "livre-page", pose: true },
  { cle: "imprimer-partager", titre: "Imprimer et partager", description: "Créer le PDF définitif, partager le livre avec les élèves et les familles, et le proposer à la bibliothèque.", secondes: 70, temps: "livre", ecran: "livre-sortie", pose: true },
];

/** Les tutos posés, dans l'ordre de la série */
export const TUTOS_POSES = TUTOS.filter((t) => t.pose);

/**
 * Une vidéo hors série : servie comme un tuto, jouée par le même lecteur, sans numéro ni temps du
 * projet ni écran d'aide. Ses fichiers n'ont pas le préfixe « tuto- » (`public/tutos/<cle>.mp4`).
 */
export type HorsSerie = Pick<Tuto, "cle" | "titre" | "description" | "secondes" | "pose"> & {
  horsSerie: true;
  /** Date de pose sur le site (données structurées, plan du site) */
  poseeLe: string;
};

/**
 * « Gagner du temps avec l'IA » (F14, « Vidéo des aides de l'IA », F14-AC68 à AC72) : une scène suivie
 * de sa consigne à son image, avec de vraies réponses de l'IA. Sur la page « Aide », dans « Mon
 * compte », en lien sous l'aparté de l'accueil, et en invitation dans la colonne de l'adulte.
 */
export const VIDEO_IA: HorsSerie = {
  cle: "aides-ia",
  titre: "Gagner du temps avec l’IA",
  description: "Une scène de livre-jeu suivie de sa consigne à son image : la dictée, la consigne formulée, les suites proposées, la correction et l’illustration, avec de vraies réponses de l’IA, pour dix étoiles.",
  secondes: 153,
  horsSerie: true,
  pose: true,
  poseeLe: "2026-11-22",
};

/** Les vidéos hors série posées */
export const HORS_SERIE_POSEES: HorsSerie[] = [VIDEO_IA].filter((v) => v.pose);

/** Ce que joue le lecteur : un tuto de la série ou une vidéo hors série */
export type VideoDeLAide = Tuto | HorsSerie;

/** Une vidéo posée dans une autre langue : sa durée, propre à sa voix, et le jour de sa pose (données structurées) */
type Pose = { secondes: number; poseeLe: string };
/** Les vidéos d'une langue posées le même jour, avec leurs durées */
const poseesLe = (poseeLe: string, durees: Record<string, number>): Record<string, Pose> =>
  Object.fromEntries(Object.entries(durees).map(([cle, secondes]) => [cle, { secondes, poseeLe }]));
/**
 * Les langues qui ont leurs vidéos (F16, lots 8 et 10) : ni une page publique ni un écran de l'application ne montre une
 * vidéo d'une autre langue. Une vidéo se pose en écrivant ici sa clé, sa durée et son jour, et ses fichiers dans
 * `public/tutos/<langue>/` ; tout la montre alors dans cette langue.
 */
const POSEES: Record<Exclude<Langue, "fr">, Readonly<Record<string, Pose>>> = {
  en: poseesLe("2026-12-01", { "acces-eleves": 78, "creer-un-projet": 81, preparer: 75, parties: 82, chemins: 78, ecrire: 75, relire: 72, "relire-livre": 70, "verifier-chemins": 73, "mettre-en-page": 70, "imprimer-partager": 67, "aides-ia": 159 }),
  de: poseesLe("2026-12-01", { "acces-eleves": 81, "creer-un-projet": 81, preparer: 73, parties: 83, chemins: 78, ecrire: 75, relire: 73, "relire-livre": 75, "verifier-chemins": 74, "mettre-en-page": 71, "imprimer-partager": 68, "aides-ia": 160 }),
  es: poseesLe("2026-12-01", { "acces-eleves": 81, "creer-un-projet": 83, preparer: 75, parties: 84, chemins: 79, ecrire: 78, relire: 73, "relire-livre": 76, "verifier-chemins": 74, "mettre-en-page": 72, "imprimer-partager": 69, "aides-ia": 160 }),
  it: poseesLe("2026-12-01", { "acces-eleves": 81, "creer-un-projet": 79, preparer: 73, parties: 83, chemins: 78, ecrire: 76, relire: 71, "relire-livre": 72, "verifier-chemins": 75, "mettre-en-page": 70, "imprimer-partager": 69, "aides-ia": 159 }),
};

/** La vidéo telle qu'elle est posée dans cette langue, avec sa durée ; null si elle ne l'est pas (F16-AC42) */
export function enLangue<V extends VideoDeLAide>(v: V, langue: Langue): V | null {
  if (!v.pose) return null;
  if (langue === "fr") return v;
  const ici = POSEES[langue][v.cle];
  return ici ? { ...v, secondes: ici.secondes, ...("horsSerie" in v ? { poseeLe: ici.poseeLe } : {}) } : null;
}
/** Le jour où une vidéo est posée dans une langue */
export const poseeLeDe = (v: VideoDeLAide, langue: Langue): string =>
  langue === "fr" ? ("horsSerie" in v ? v.poseeLe : TUTOS_POSES_LE) : (POSEES[langue][v.cle]?.poseeLe ?? TUTOS_POSES_LE);

const dansLaLangue = <V extends VideoDeLAide>(videos: V[], langue: Langue): V[] => videos.map((v) => enLangue(v, langue)).filter((v): v is V => v !== null);
export const tutosPosesEn = (langue: Langue): Tuto[] => dansLaLangue(TUTOS_POSES, langue);
export const horsSeriePosees = (langue: Langue): HorsSerie[] => dansLaLangue(HORS_SERIE_POSEES, langue);
/** Toutes les vidéos de l'« Aide » d'une langue, dans l'ordre de la page */
export const videosPosees = (langue: Langue): VideoDeLAide[] => [...tutosPosesEn(langue), ...horsSeriePosees(langue)];

const prefixe = (t: VideoDeLAide) => ("horsSerie" in t ? "" : "tuto-");
const dossier = (langue: Langue) => (langue === "fr" ? "/tutos/" : `/tutos/${langue}/`);

/** La dernière mise à jour des vidéos de l'« Aide » d'une langue (plan du site) */
export const aideMiseAJourLe = (langue: Langue): string => videosPosees(langue).map((v) => poseeLeDe(v, langue)).sort().at(-1) ?? TUTOS_POSES_LE;
export const AIDE_MISE_A_JOUR_LE = aideMiseAJourLe("fr");

/** Le numéro d'un tuto dans la série (1 à 11), le même partout ; 0 pour une vidéo hors série */
export const numeroDe = (t: VideoDeLAide): number => TUTOS.findIndex((x) => x.cle === t.cle) + 1;

/** Le tuto posé qui suit, dans l'ordre de la série (les tutos passent du serveur au client : par la clé) */
export const tutoSuivant = (t: VideoDeLAide): Tuto | null => {
  const rang = TUTOS_POSES.findIndex((x) => x.cle === t.cle);
  return rang < 0 ? null : (TUTOS_POSES[rang + 1] ?? null);
};

export const videoDe = (t: VideoDeLAide, langue: Langue = "fr") => `${dossier(langue)}${prefixe(t)}${t.cle}.mp4`;
export const sousTitresDe = (t: VideoDeLAide, langue: Langue = "fr") => `${dossier(langue)}${prefixe(t)}${t.cle}.vtt`;
export const afficheDe = (t: VideoDeLAide, langue: Langue = "fr") => `${dossier(langue)}${prefixe(t)}${t.cle}.webp`;

/**
 * La clé du titre d'un tuto ou d'une vidéo hors série dans les textes des écrans (`colonne.tutos.titres`) :
 * sa clé en camelCase (« acces-eleves » → « accesEleves »). Le titre français de ce fichier reste celui des
 * pages publiques et des données structurées.
 */
export const cleDuTitre = (t: Pick<VideoDeLAide, "cle">): string => t.cle.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

/** Les minutes et les secondes d'une vidéo, pour l'écrire dans la langue de l'écran (« 1 min 22 ») */
export const dureeEnParts = (t: VideoDeLAide): { minutes: number; secondes: number } => ({ minutes: Math.floor(t.secondes / 60), secondes: t.secondes % 60 });

/** « 1 min 22 » */
export const dureeLisible = (t: VideoDeLAide): string => {
  const m = Math.floor(t.secondes / 60);
  const s = t.secondes % 60;
  return m ? `${m} min${s ? ` ${String(s).padStart(2, "0")}` : ""}` : `${s} s`;
};

/** « PT1M22S », pour les données structurées */
export const dureeIso = (t: VideoDeLAide): string => `PT${Math.floor(t.secondes / 60)}M${t.secondes % 60}S`;

/**
 * Les tutos qu'un écran de l'application montre (F14-AC65) : ceux de son étape, posés, sans ceux
 * d'un récit à choix dans un récit classique, ni ceux de la classe dans un projet personnel.
 */
export function tutosDeLEcran(ecran: EcranDuTuto, projet: { aChoix: boolean; deClasse: boolean } = { aChoix: true, deClasse: true }): Tuto[] {
  return TUTOS_POSES.filter((t) => t.ecran === ecran && (!t.aChoix || projet.aChoix) && (!t.deClasse || projet.deClasse));
}

/** « Ne plus afficher » de l'invitation à la vidéo de l'IA : sa clé dans les aides masquées du compte */
export const CLE_INVITATION_IA = "video-ia";

/**
 * L'invitation à la vidéo de l'IA, dans la colonne de l'adulte (F14-AC70) : pour l'enseignant qui a un
 * projet et n'a encore utilisé aucune aide. Jamais pour le compte du créateur, ni quand les aides sont
 * éteintes, ni après « Ne plus afficher » ; elle s'en va d'elle-même à la première aide utilisée.
 */
export function invitationALaVideoIa(compte: {
  createur: boolean;
  /** « Proposer les aides IA », dans « Mon compte » */
  aidesProposees: boolean;
  aidesMasquees: string[];
  aUnProjet: boolean;
  /** Un appel réussi au journal des aides */
  aideUtilisee: boolean;
  /** La langue de ses écrans : la vidéo n'invite que dans la sienne (F16-AC42) */
  langue?: Langue;
}): boolean {
  return enLangue(VIDEO_IA, compte.langue ?? "fr") !== null && !compte.createur && compte.aidesProposees && compte.aUnProjet && !compte.aideUtilisee && !compte.aidesMasquees.includes(CLE_INVITATION_IA);
}
