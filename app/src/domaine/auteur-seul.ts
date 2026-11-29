import { auteurSeul as T } from "@/langues/pages/fr/auteurSeul";
import { enEuros, type Offre } from "./offre";

/**
 * La page de l'auteur seul (F14, « Pages publiques pour les deux sortes de récit », cinquième part, F14-AC76) :
 * quelqu'un qui écrit seul un livre dont vous êtes le héros, sans classe. Décidé par le porteur le
 * 24 novembre 2026 : jamais mise en avant (un lien au pied du site, dans « Commencer », et un sous la question
 * de l'« Aide » qui la pose), limitée au livre-jeu. Ses textes, dans chaque langue, sont dans
 * `langues/pages/<langue>/auteurSeul.ts` (F16, lot 8) ; ici, sa forme et ses images.
 */

export const ADRESSE_DE_L_AUTEUR_SEUL = "/creer-un-livre-dont-vous-etes-le-heros";
export const DATE_DE_L_AUTEUR_SEUL = "2026-11-24";

export const TITRE_DE_L_AUTEUR_SEUL = T.titre;
export const GRAND_TITRE_DE_L_AUTEUR_SEUL = T.grandTitre;
export const DESCRIPTION_DE_L_AUTEUR_SEUL = T.description;
export const CHAPEAU_DE_L_AUTEUR_SEUL = T.chapeau;
export const LIEN_DE_L_AUTEUR_SEUL = T.lien;

export type ImageDeLAuteurSeul = {
  src: string;
  largeur: number;
  hauteur: number;
  /** Une capture recadrée pour le téléphone, quand l'autre y serait illisible */
  telephone?: { src: string; largeur: number; hauteur: number };
  alt: string;
};

/**
 * Les captures des trois temps, du plan au livre. Elles montrent « La dernière traversée du Cormoran »,
 * un livre-jeu pour adultes écrit pour cette page (`scripts/exemples/cormoran.ts`, images à l'encre du porteur), à la
 * place des livres de classe, jugés « un peu bébé » pour ce public (24 novembre 2026). Refaites par
 * `npx playwright test --config playwright.local.config.ts auteur-seul`, puis converties en webp.
 */
const IMAGES = ADRESSE_DE_L_AUTEUR_SEUL;
export const IMAGES_DE_L_AUTEUR_SEUL: readonly Omit<ImageDeLAuteurSeul, "alt">[] = [
  { src: `${IMAGES}/chemins.webp`, largeur: 1440, hauteur: 984, telephone: { src: `${IMAGES}/chemins-telephone.webp`, largeur: 830, hauteur: 340 } },
  { src: `${IMAGES}/copie.webp`, largeur: 1486, hauteur: 942, telephone: { src: `${IMAGES}/copie-telephone.webp`, largeur: 686, hauteur: 1158 } },
  { src: `${IMAGES}/livre.webp`, largeur: 1600, hauteur: 1133, telephone: { src: `${IMAGES}/livre-telephone.webp`, largeur: 800, hauteur: 1133 } },
];

/** Les trois temps en français, du plan au livre, chacun avec sa capture */
export const TEMPS_DE_L_AUTEUR_SEUL: readonly { titre: string; phrase: string; image: ImageDeLAuteurSeul }[] = T.temps.map((t, i) => ({
  titre: t.titre,
  phrase: t.phrase,
  image: { ...IMAGES_DE_L_AUTEUR_SEUL[i], alt: t.alt },
}));

/**
 * Pour commencer : ce qu'on dit à l'outil en créant le projet, en une phrase, sans détailler les écrans (relecture
 * du porteur, 24 novembre 2026). La seule mention de l'histoire classique sur la page, qui reste au livre-jeu ; sans
 * « pensé d'abord pour la classe », retiré à sa demande (« cela fait second choix »).
 */
export const POUR_COMMENCER = T.commencer.texte;

type TextesDuPrix = { commencer: Pick<typeof T.commencer, "gratuitJusqua" | "gratuit">; ia: Pick<typeof T.ia, "etoiles" | "achat"> };

/** Ce que cela coûte, lu dans les réglages comme sur l'« Aide » ; l'IA a sa partie à elle */
export function prixPourLAuteurSeul(offre: Offre, t: TextesDuPrix = T): string {
  return offre.livrePayant ? t.commencer.gratuitJusqua(offre.scenesGratuites, offre.imagesGratuites) : t.commencer.gratuit;
}

/**
 * L'IA, un peu en avant (demandé par le porteur le 24 novembre 2026 : elle peut intéresser qui veut écrire son
 * histoire avec de l'aide). Les aides que l'adulte a dans un projet personnel (F13), dites par ce qu'elles font.
 */
export const TITRE_DE_L_IA = T.ia.titre;
export const AIDES_DE_L_IA: readonly { nom: string; phrase: string }[] = T.ia.aides;

/** Ce que coûte l'IA, lu dans les réglages ; `prix` : la recharge, écrite dans la langue de la page */
export function etoilesPourLAuteurSeul(offre: Offre, t: TextesDuPrix = T, prix: string = enEuros(offre.prixDeLaRecharge)): string {
  return t.ia.etoiles(offre.etoilesOffertes, offre.paiementOuvert ? t.ia.achat(prix, offre.etoilesDeLaRecharge) : "");
}
