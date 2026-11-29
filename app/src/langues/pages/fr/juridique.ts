import { CONDITIONS, CONFIDENTIALITE, MENTIONS_LEGALES, MODELES } from "@/domaine/textes-publics";

/**
 * Les textes juridiques et les modèles à télécharger (F14, « Textes juridiques » ; F16.9). Le français fait foi : ses
 * textes sont dans `domaine/textes-publics.ts`, et chaque traduction le dit.
 */
export const juridique = {
  conditions: CONDITIONS,
  confidentialite: CONFIDENTIALITE,
  mentions: MENTIONS_LEGALES,
  modeles: MODELES,
  /** Sous le chapeau d'une traduction : la version française fait foi (F16.9) ; `lien` y mène. Vide en français */
  faitFoi: { avant: "", lien: "", apres: "" },
  telecharger: "Télécharger le modèle",
  telechargerAide: "Un fichier qui s’ouvre dans Word ou LibreOffice, pour le compléter.",
  retourAide: "Retour à l’aide",
};
