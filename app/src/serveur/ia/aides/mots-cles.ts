import { assembler, chaine, champs, liste, objet, textes, type DefinitionAide } from "../aide";
import type { Langue } from "@/langues/langues";
import type { Piece } from "../fournisseurs";

/**
 * Les mots-clés d'une image de la bibliothèque (F10.1, 21 octobre 2026), lus dans l'image
 * elle-même, dans les cinq langues de l'outil (F16.5) : ce qu'elle montre, pour la retrouver par un
 * filtre (« forêt », « Wald »). Rien d'autre ne part que la vignette : ni le texte de la scène, ni le
 * résumé, ni un nom. Le porteur les demande en acceptant l'image, et les retouche ensuite.
 */
export type EntreeMotsCles = { image: Piece };
export type MotsCles = Record<Langue, string[]>;

/** Les champs de la réponse, un par langue : le français et l'anglais gardent leurs noms d'avant les langues. */
const CHAMPS: Record<Langue, string> = { fr: "mots", en: "motsEn", de: "motsDe", es: "motsEs", it: "motsIt" };
const LANGUES_DES_MOTS = Object.keys(CHAMPS) as Langue[];

/** Des mots courts, en minuscules (l'allemand garde ses majuscules), sans doublon : « forêt », « coucher de soleil ». */
const propres = (v: unknown, langue: Langue): string[] | null => {
  const l = textes(v, 40)?.map((m) => (langue === "de" ? m : m.toLocaleLowerCase(langue)).replace(/[.;,]+$/, "").trim()).filter(Boolean);
  return l ? [...new Set(l)].slice(0, 12) : null;
};

export const motsCles: DefinitionAide<EntreeMotsCles, MotsCles> = {
  aide: "mots-cles",
  sortieMax: 900,
  systeme: () =>
    assembler(
      "Tu ranges des illustrations de livres pour enfants dans une bibliothèque d'images, où des enseignants de plusieurs pays les cherchent par un mot.",
      `Tu regardes l'image et tu donnes de six à dix mots-clés, d'abord en français, puis les mêmes en anglais, en allemand, en espagnol et en italien.
- Ce qu'on voit : le lieu (forêt, port, château), les éléments marquants (rivière, pont, lanterne), le moment ou la saison (nuit, hiver), l'ambiance (brume, mystérieux).
- Des noms communs ou de courtes expressions, au singulier, en minuscules ; en allemand, les noms gardent leur majuscule.
- Dans chaque langue, le mot qu'un enseignant taperait, pas un mot à mot ; l'espagnol sans mot régional.
- Jamais de nom propre, de personnage nommé, de marque, ni le style de dessin.`,
    ),
  message: () => "Donne les mots-clés de cette image.",
  pieces: (e) => [e.image],
  schema: { nom: "mots_cles", schema: objet(Object.fromEntries(LANGUES_DES_MOTS.map((l) => [CHAMPS[l], liste(chaine)]))) },
  // Le français fait la réponse ; une autre langue qui manque reste vide et se complète à la main
  lire: (json) => {
    const c = champs(json);
    const lus = Object.fromEntries(LANGUES_DES_MOTS.map((l) => [l, propres(c?.[CHAMPS[l]], l) ?? []])) as MotsCles;
    return lus.fr.length && lus.en.length ? lus : null;
  },
  simuler: () => ({
    mots: ["forêt", "rivière", "brume", "matin"], motsEn: ["forest", "river", "mist", "morning"], motsDe: ["Wald", "Fluss", "Nebel", "Morgen"],
    motsEs: ["bosque", "río", "niebla", "mañana"], motsIt: ["bosco", "fiume", "nebbia", "mattina"],
  }),
};

/**
 * Les mots-clés d'une image déjà acceptée, en allemand, en espagnol et en italien (F16.5) : traduits des
 * mots français et anglais que le porteur a relus, sans relire l'image. Seule la commande
 * `npm run bibliotheque:mots` s'en sert, pour compléter la bibliothèque d'avant les langues.
 */
export type EntreeTraduction = { fr: string[]; en: string[] };
export type MotsTraduits = Pick<MotsCles, "de" | "es" | "it">;

export const traductionDesMots: DefinitionAide<EntreeTraduction, MotsTraduits> = {
  aide: "mots-cles",
  sortieMax: 600,
  systeme: () =>
    assembler(
      "Tu traduis les mots-clés d'une illustration, par lesquels des enseignants la cherchent dans une bibliothèque d'images, en allemand, en espagnol et en italien.",
      `- Un mot par mot-clé, dans le même ordre, le mot qu'un enseignant taperait ; l'anglais lève les ambiguïtés du français.
- Au singulier, en minuscules ; en allemand, les noms gardent leur majuscule ; l'espagnol sans mot régional.`,
    ),
  message: (e) => assembler(`Mots-clés en français : ${e.fr.join(", ")}`, e.en.length ? `Les mêmes en anglais : ${e.en.join(", ")}` : "", "Traduis-les."),
  schema: { nom: "mots_traduits", schema: objet({ motsDe: liste(chaine), motsEs: liste(chaine), motsIt: liste(chaine) }) },
  lire: (json) => {
    const c = champs(json);
    const lus = { de: propres(c?.motsDe, "de"), es: propres(c?.motsEs, "es"), it: propres(c?.motsIt, "it") };
    return lus.de?.length && lus.es?.length && lus.it?.length ? (lus as MotsTraduits) : null;
  },
  simuler: () => ({ motsDe: ["Wald"], motsEs: ["bosque"], motsIt: ["bosco"] }),
};
