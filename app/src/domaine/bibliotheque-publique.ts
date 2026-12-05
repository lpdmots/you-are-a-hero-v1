import { langueDeLOutil, type LangueDuLivre } from "@/langues/livre/langues";
import type { Langue } from "@/langues/langues";
import { AGES, NOMS_DES_AGES, type AgeDesLecteurs } from "./aides-ia";

/**
 * La page `/bibliotheque` (F15, « Liste, tri, filtres »), sans base : ce que la liste demande —
 * le tri, les filtres d'âge et de type, la recherche dans le titre et la présentation — et la carte
 * d'un livre publié.
 */

export type Tri = "recents" | "aimes";
export type TypeDeRecit = "choix" | "classique";

/** `autres` : les livres des autres langues, à la place du rayon de la langue de la page (F16-AC35) */
export type Demande = { tri: Tri; age: AgeDesLecteurs | null; type: TypeDeRecit | null; q: string; autres?: boolean };

/**
 * Ce que l'adresse demande, relu sans confiance : une valeur inconnue vaut « tous ».
 * `rayon`, et non `langue` : chez Vercel, la réécriture vers `/[langue]/bibliotheque` pose `langue=fr` dans la demande,
 * qui écrasait `?langue=autres` (rayon « Autres langues » sans effet en ligne, vu le 5 décembre 2026 ; `next start` le gardait).
 */
export function demandeDepuis(p: { tri?: string; age?: string; type?: string; q?: string; rayon?: string }): Demande {
  return {
    tri: p.tri === "aimes" ? "aimes" : "recents",
    age: (AGES as readonly string[]).includes(p.age ?? "") ? (p.age as AgeDesLecteurs) : null,
    type: p.type === "choix" || p.type === "classique" ? p.type : null,
    q: (p.q ?? "").replace(/\s+/g, " ").trim().slice(0, 80),
    ...(p.rayon === "autres" ? { autres: true } : {}),
  };
}

/** L'adresse d'une demande : seulement ce qui diffère du défaut, pour une adresse courte. */
export function chercheEnAdresse(d: Demande): string {
  const p = new URLSearchParams();
  if (d.q) p.set("q", d.q);
  if (d.age) p.set("age", d.age);
  if (d.type) p.set("type", d.type);
  if (d.tri !== "recents") p.set("tri", d.tri);
  if (d.autres) p.set("rayon", "autres");
  const s = p.toString();
  return s ? `?${s}` : "";
}

export type LivrePublie = {
  adresse: string;
  titre: string;
  sousTitre: string;
  /** La ligne de la page de titre, telle que la version la montre : « CM1 de l'école Jean-Moulin, 2026 » */
  ligne: string;
  presentation: string;
  age: AgeDesLecteurs;
  aChoix: boolean;
  passages: number;
  /** L'image de la page de titre : pleine page, ou illustration sous le titre */
  image: { id: string; pleinePage: boolean; ratio: number } | null;
  publieLe: string;
  coeurs: number;
  /** La langue du livre, celle de son rayon (F16.8) */
  langue: LangueDuLivre;
  /** L'adresse de la couverture de la version publiée (F11-AC114), qui tient lieu de page de titre */
  couverture?: string | null;
  /** L'identité de la couverture : l'aperçu de partage de l'adresse du livre la sert en entier */
  couvertureId?: string | null;
};

/**
 * Le nombre de cœurs ne se montre qu'à partir de ce seuil (F15-AC13) : en dessous, le cœur seul,
 * qu'on donne comme les autres. Un « 1 » donne l'impression d'une bibliothèque où personne ne passe.
 * Le tri « Les plus aimés » et l'administration gardent le vrai nombre.
 */
export const SEUIL_DES_COEURS = 5;
export const coeursMontres = (n: number): boolean => n >= SEUIL_DES_COEURS;

/**
 * Les deux sortes de récit, comme les nomment les pages publiques (F14, « Pages publiques pour les deux sortes
 * de récit ») : « histoire classique », jamais « récit » seul ni « roman » (F14-AC77).
 */
export const NOM_DU_TYPE: Record<TypeDeRecit, string> = { choix: "Livre-jeu", classique: "Histoire classique" };
/** Au pluriel, dans le filtre de la bibliothèque */
export const NOM_DES_TYPES: Record<TypeDeRecit, string> = { choix: "Livres-jeux", classique: "Histoires classiques" };
export const nomDeLAge = (a: AgeDesLecteurs): string => NOMS_DES_AGES[a];

/** Sans accents ni majuscules, dans toute langue : « reve » trouve « rêve », « strasse » trouve « Straße ». */
const simple = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/ß/g, "ss");

/**
 * Le rayon de la langue de la page (F16.8) : les livres écrits dans cette langue, l'anglais des deux variantes compris.
 * Un livre d'une langue que le site ne parle pas est toujours des « Autres langues ».
 */
export const duRayon = (l: Pick<LivrePublie, "langue">, page: Langue): boolean => langueDeLOutil(l.langue) === page;
/** Les livres que la page montre : le rayon de sa langue, ou ceux des autres quand on le demande (F16-AC35). */
export const livresDuRayon = <T extends Pick<LivrePublie, "langue">>(livres: readonly T[], page: Langue, autres = false): T[] => livres.filter((l) => duRayon(l, page) !== autres);
/** Le nom de la langue d'un livre, dit dans la langue de la page : « Allemand », « German » ; l'anglais sans sa variante. */
export function nomDeLaLangueDuLivre(livre: LangueDuLivre, balise: string): string {
  const nom = new Intl.DisplayNames([balise], { type: "language" }).of(livre.split("-")[0]) ?? livre;
  return nom.charAt(0).toLocaleUpperCase(balise) + nom.slice(1);
}

/**
 * Les livres de la liste (F15-AC11) : filtrés par âge et par type, puis par les mots cherchés, tous
 * présents dans le titre ou la présentation ; les plus récents d'abord, ou les plus aimés, à égalité
 * les plus récents.
 */
export function livresDeLaListe(livres: readonly LivrePublie[], d: Demande): LivrePublie[] {
  const mots = simple(d.q).split(/[^\p{L}\p{N}]+/u).filter((m) => m.length > 1);
  return livres
    .filter((l) => (!d.age || l.age === d.age) && (!d.type || (d.type === "choix") === l.aChoix))
    .filter((l) => {
      if (!mots.length) return true;
      const texte = simple(`${l.titre} ${l.sousTitre} ${l.presentation}`);
      return mots.every((m) => texte.includes(m));
    })
    .sort((a, b) => (d.tri === "aimes" ? b.coeurs - a.coeurs : 0) || b.publieLe.localeCompare(a.publieLe));
}
