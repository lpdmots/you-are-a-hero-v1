import { BALISES, type Langue } from "@/langues/langues";
/**
 * L'offre (F14) : l'outil gratuit, les aides IA payantes en étoiles, vendues en recharges dès que
 * « Paiement ouvert » est allumé ; « Livre payant », en plus, met deux limites aux projets sans pass
 * ni marque « sans limite » et vend le pass (décidé par le porteur le 8 novembre 2026). Les valeurs viennent des réglages de
 * l'application (`reglages_application`), en un seul endroit (F14-AC21) ; ce fichier ne fait que
 * les lire et les dire.
 */

export type Offre = {
  /** La vente : les recharges d'étoiles */
  paiementOuvert: boolean;
  /**
   * Le livre payant ici, dans la langue où l'offre est lue (page publique ou compte) : limites gratuites et pass,
   * seulement avec la vente ouverte ; « Livre payant » partout, ou « Livre payant hors du français » hors du
   * français (F14-AC79).
   */
  livrePayant: boolean;
  /** Le second interrupteur, tel quel, pour l'administration */
  livrePayantHorsDuFrancais: boolean;
  /** Les ventes hors de l'Union, par le marchand officiel (F16-AC30) */
  marchandHorsUnion: boolean;
  scenesGratuites: number;
  imagesGratuites: number;
  /** En centimes d'euro */
  prixDuPass: number;
  etoilesDuPass: number;
  prixDeLaRecharge: number;
  etoilesDeLaRecharge: number;
  etoilesOffertes: number;
};

/** Où en est un projet au regard des limites gratuites (F14-AC13, AC14). */
export type Limites = {
  /** Les limites valent pour ce projet : livre payant, sans pass ni marque « sans limite », hors porteur */
  limite: boolean;
  pass: boolean;
  /** Le jour où le pass a été reçu */
  passLe: string | null;
  scenes: number;
  scenesGratuites: number;
  images: number;
  imagesGratuites: number;
};

export type Limite = "scenes" | "images";

/** Ce que la base répond à une création refusée par une limite (codes de la migration `limites_et_pass`). */
export const CODES_DES_LIMITES: Record<string, Limite> = { LIM01: "scenes", LIM02: "images" };

/**
 * L'offre lue dans les réglages, pour une langue : celle de la page publique, ou celle du compte de l'adulte. Le
 * livre n'est payant qu'avec la vente ouverte ; hors du français, « Livre payant hors du français » suffit.
 */
export function lireOffre(o: Record<string, unknown> | null | undefined, langue: Langue = "fr"): Offre {
  const n = (v: unknown, defaut: number) => (typeof v === "number" && Number.isFinite(v) ? v : defaut);
  const horsDuFrancais = o?.livre_payant_hors_du_francais === true;
  return {
    paiementOuvert: o?.paiement_ouvert === true,
    livrePayant: o?.paiement_ouvert === true && (o?.livre_payant === true || (horsDuFrancais && langue !== "fr")),
    livrePayantHorsDuFrancais: horsDuFrancais,
    marchandHorsUnion: o?.marchand_hors_union === true,
    scenesGratuites: n(o?.scenes_gratuites, 40),
    imagesGratuites: n(o?.images_gratuites, 10),
    prixDuPass: n(o?.prix_du_pass, 2000),
    etoilesDuPass: n(o?.etoiles_du_pass, 400),
    prixDeLaRecharge: n(o?.prix_de_la_recharge, 500),
    etoilesDeLaRecharge: n(o?.etoiles_de_la_recharge, 100),
    etoilesOffertes: n(o?.etoiles_offertes, 30),
  };
}

/** Une page de ce site, et rien d'autre : un retour de paiement n'envoie jamais ailleurs. */
export const pageDuSite = (chemin: unknown, parDefaut: string): string =>
  typeof chemin === "string" && /^\/(?!\/)[^\s\\]{0,300}$/.test(chemin) ? chemin : parDefaut;

/** La page de retour, avec `cle=valeur` ajouté à ses paramètres. */
export function avecParametre(page: string, cle: string, valeur: string): string {
  const [chemin, recherche = ""] = page.split("?");
  const p = new URLSearchParams(recherche);
  p.set(cle, valeur);
  return `${chemin}?${p.toString()}`;
}

/** « 20 € », « 4,50 € » : un prix en centimes, dit en euros. */
export function enEuros(centimes: number, langue: Langue = "fr"): string {
  const euros = centimes / 100;
  // Hors du français, la forme du pays (« €5 », « 5 € », « 5,50 € ») ; le français garde la sienne
  if (langue !== "fr") return new Intl.NumberFormat(BALISES[langue], { style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(euros) ? 0 : 2 }).format(euros);
  // Une espace insécable : le prix ne se coupe pas en fin de ligne
  return `${Number.isInteger(euros) ? euros : euros.toFixed(2).replace(".", ",")}\u00a0€`;
}

/** La phrase d'une création refusée, pour l'adulte : le dialogue du pass dit la suite (F14-AC13, AC14). */
export function messageDeLaLimite(limite: Limite, offre: Pick<Offre, "scenesGratuites" | "imagesGratuites">): string {
  return limite === "scenes"
    ? `Ce livre a ses ${offre.scenesGratuites} scènes gratuites.`
    : `Ce livre a ses ${offre.imagesGratuites} images gratuites.`;
}

/** La même, pour un élève : il ne voit ni le pass ni son prix. */
export const LIMITE_POUR_L_ELEVE = "Le livre a atteint sa taille pour l’instant. Demande à ton enseignant(e).";

/** « 38 scènes sur 40 » quand la limite vaut ; sinon le seul nombre. */
export function scenesSurLaLimite(nombre: number, limites: Pick<Limites, "limite" | "scenesGratuites"> | null): string {
  const mot = nombre > 1 ? "scènes" : "scène";
  return limites?.limite ? `${nombre} ${mot} sur ${limites.scenesGratuites}` : `${nombre} ${mot}`;
}

/**
 * Les images posées dans un texte de scène, chaque pose comptée, hors des notes de l'enseignant :
 * le même compte que la base (`prive.poses_d_images`).
 */
export function posesDImages(blocs: readonly unknown[]): number {
  const compter = (n: unknown): number => {
    if (!n || typeof n !== "object") return 0;
    const o = n as { type?: unknown; children?: unknown };
    const ici = o.type === "image" || o.type === "image-ligne" ? 1 : 0;
    return ici + (Array.isArray(o.children) ? o.children.reduce((t: number, c) => t + compter(c), 0) : 0);
  };
  return blocs.reduce((t: number, b) => t + ((b as { type?: unknown })?.type === "note" ? 0 : compter(b)), 0);
}
