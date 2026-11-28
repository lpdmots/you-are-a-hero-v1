/**
 * Les pages de présentation du livre (F11.4, gabarits décidés le 15 octobre 2026) : page de
 * titre, page des auteurs, « Comment lire ce livre », feuille d'aventure, page de fin. Chacune est
 * un modèle dont l'adulte modifie les textes avec la mise en forme légère de F04.1, ou une image
 * pleine page, à l'intérieur des marges. L'ordre est fixe ; seule la page des auteurs va au
 * début ou à la fin.
 */

import { LANGUES_DU_LIVRE, type LangueDuLivre } from "@/langues/livre/langues";
import { avecLAdulte, ligneDeLaClasse, textesDuLivre } from "@/langues/livre/textes";
import type { Lettres } from "./copie";

/** Un texte court à mise en forme légère : des paragraphes de lettres (gras, italique, souligné). */
export type TexteLeger = Lettres[][];

export type FormePage = "modele" | "image";

export type PageDeTitre = {
  forme: FormePage;
  /** L'image de la forme « image pleine page » */
  imageId: string | null;
  sousTitre: string;
  /** « La classe de CM1-CM2 de Mme Laurent », ou le nom de l'auteur en mode personnel */
  ligne: string;
  annee: string;
  /** Une image facultative entre le titre et la ligne, sur la moitié de la page au plus */
  illustration: string | null;
};

export type PageDesAuteurs = {
  presente: boolean;
  forme: FormePage;
  imageId: string | null;
  place: "debut" | "fin";
  introduction: string;
  /** Les prénoms, un par ligne, imprimés par ordre alphabétique */
  noms: string[];
  conclusion: string;
};

export type CommentLire = {
  presente: boolean;
  forme: FormePage;
  imageId: string | null;
  texte: TexteLeger;
  /** Le paragraphe des énigmes : rien = selon le livre, présent s'il contient une liaison cachée (F11-AC107) */
  enigmes: boolean | null;
};

export type PageSimple = { presente: boolean; forme: FormePage; imageId: string | null; texte: TexteLeger };

export type PagesDuLivre = {
  titre: PageDeTitre;
  auteurs: PageDesAuteurs;
  /** Récit à choix seulement */
  commentLire: CommentLire;
  /** La forme de la feuille d'aventure imprimée ; ses sections sont dans la préparation (F04.2) */
  feuille: { forme: FormePage; imageId: string | null };
  fin: PageSimple;
};

const paragraphe = (text: string): Lettres[] => [{ text }];

/** « Comment lire ce livre », dans la langue du livre (F16-AC14) et à sa façon de dire « tu » ou « vous » (F11-AC118). */
export function texteCommentLire(auVous: boolean, langue: LangueDuLivre = "fr"): TexteLeger {
  const t = textesDuLivre(langue).commentLire;
  return ((auVous && t.vous) || t.tu).map(paragraphe);
}
export const texteDesEnigmes = (langue: LangueDuLivre = "fr"): string => textesDuLivre(langue).commentLire.enigmes;
export function texteDes(auVous: boolean, langue: LangueDuLivre = "fr"): string {
  const t = textesDuLivre(langue).commentLire;
  return (auVous && t.desVous) || t.desTu;
}

/** L'année scolaire d'une classe : « 2026-2027 », ou « 2027 » là où elle est civile (F16.6). */
export const anneeScolaire = (anneeDebut: number, civile = false): string => (civile ? `${anneeDebut}` : `${anneeDebut}-${anneeDebut + 1}`);

/**
 * Les pages proposées à la première mise en page : en mode classe, la page des auteurs reprend
 * les prénoms seuls des élèves (F11-AC28) ; en mode personnel, elle n'est pas ajoutée d'office.
 */
export type EntreeDesPages = {
  /** La langue du livre (F16) : le français, si elle n'est pas dite */
  langue?: LangueDuLivre;
  aChoix: boolean;
  deClasse: boolean;
  /** « Mme Laurent » ; l'auteur en mode personnel */
  adulte: string;
  classe: { nom: string; anneeDebut: number; anneeCivile?: boolean } | null;
  prenoms: string[];
  annee: number;
  /** Un livre écrit au « vous » : « Comment lire ce livre » s'adresse au lecteur de la même façon (F11-AC118) */
  auVous?: boolean;
};

export function pagesParDefaut(o: EntreeDesPages): PagesDuLivre {
  const langue = o.langue ?? "fr";
  const t = textesDuLivre(langue);
  return {
    titre: {
      forme: "modele", imageId: null, sousTitre: "",
      ligne: o.deClasse && o.classe ? ligneDeLaClasse(langue, o.classe.nom, o.adulte) : o.adulte,
      annee: anneeScolaire(o.classe?.anneeDebut ?? o.annee, o.classe?.anneeCivile),
      illustration: null,
    },
    auteurs: {
      presente: o.deClasse, forme: "modele", imageId: null, place: "debut",
      introduction: t.auteurs.introduction, noms: [...o.prenoms], conclusion: o.adulte.trim() ? avecLAdulte(langue, o.adulte.trim()) : "",
    },
    commentLire: { presente: o.aChoix, forme: "modele", imageId: null, texte: texteCommentLire(o.auVous ?? false, langue), enigmes: null },
    feuille: { forme: "modele", imageId: null },
    fin: { presente: false, forme: "modele", imageId: null, texte: [paragraphe(t.fin)] },
  };
}

/** Les prénoms de la page des auteurs, par ordre alphabétique, sans tenir compte des accents. */
export const nomsTries = (noms: string[], langue: LangueDuLivre = "fr"): string[] =>
  noms.map((n) => n.trim()).filter(Boolean).sort((a, b) => a.localeCompare(b, langue, { sensitivity: "base" }));

/** Deux ou trois colonnes selon le nombre de prénoms (F11-AC105). */
export const colonnesDesNoms = (n: number): 1 | 2 | 3 => (n <= 6 ? 1 : n <= 16 ? 2 : 3);

/** Le texte d'un paragraphe léger, sans sa mise en forme. */
export const texteSimple = (t: TexteLeger): string => t.map((p) => p.map((l) => l.text).join("")).join("\n");

const texte = (v: unknown, max: number, defaut: string): string => (typeof v === "string" ? v.slice(0, max) : defaut);
const forme = (v: unknown): FormePage => (v === "image" ? "image" : "modele");
const image = (v: unknown): string | null => (typeof v === "string" && /^[0-9a-f-]{36}$/.test(v) ? v : null);
const presente = (v: unknown, defaut: boolean): boolean => (typeof v === "boolean" ? v : defaut);

/** Un texte léger lu dans la base : des paragraphes de lettres, sans rien d'autre que le gras, l'italique et le souligné. */
export function texteLegerPropre(v: unknown, defaut: TexteLeger): TexteLeger {
  if (!Array.isArray(v)) return defaut;
  return v.slice(0, 40).map((p) =>
    (Array.isArray(p) ? p : []).slice(0, 200).flatMap((l): Lettres[] =>
      l && typeof l === "object" && typeof (l as Lettres).text === "string"
        ? [{ text: (l as Lettres).text.slice(0, 4000), ...((l as Lettres).bold ? { bold: true as const } : {}), ...((l as Lettres).italic ? { italic: true as const } : {}), ...((l as Lettres).underline ? { underline: true as const } : {}) }]
        : [],
    ),
  );
}

/**
 * Un texte de départ gardé sans retouche suit le livre : sa façon de dire « tu » ou « vous » (F11-AC118), et sa langue
 * (F16.4) ; un texte retouché par l'adulte reste le sien.
 */
const texteDeDepart = (garde: TexteLeger, defaut: TexteLeger): TexteLeger =>
  LANGUES_DU_LIVRE.some((l) => [false, true].some((v) => texteSimple(texteCommentLire(v, l)) === texteSimple(garde))) ? defaut : garde;
/** Le même suivi pour une ligne : celle d'une autre langue, laissée telle quelle, devient celle de la langue du livre. */
const ligneDeDepart = (garde: string, defaut: string, dans: (l: LangueDuLivre) => string): string => (LANGUES_DU_LIVRE.some((l) => dans(l) === garde) ? defaut : garde);

/**
 * Les pages lues dans la base, complétées par celles proposées : ce qui manque prend la valeur par défaut. `entree` :
 * ce qui a fait ces valeurs, pour reconnaître celles d'une autre langue que l'adulte n'a pas retouchées.
 */
export function pagesPropres(brut: unknown, defaut: PagesDuLivre, entree?: EntreeDesPages): PagesDuLivre {
  const r = (brut && typeof brut === "object" ? brut : {}) as Record<string, Record<string, unknown> | undefined>;
  const t = r.titre ?? {};
  const a = r.auteurs ?? {};
  const c = r.commentLire ?? {};
  const f = r.feuille ?? {};
  const fin = r.fin ?? {};
  // La page de fin ne suit la langue que tant qu'elle n'est pas dans le livre : « The End » se choisit aussi en français
  const texteFin = texteLegerPropre(fin.texte, defaut.fin.texte);
  const classe = entree?.deClasse ? entree.classe : null;
  const adulte = entree?.adulte.trim() ?? "";
  return {
    titre: {
      forme: forme(t.forme), imageId: image(t.imageId), sousTitre: texte(t.sousTitre, 200, defaut.titre.sousTitre), ligne: ligneDeDepart(texte(t.ligne, 200, defaut.titre.ligne), defaut.titre.ligne, (l) => (classe ? ligneDeLaClasse(l, classe.nom, entree!.adulte) : defaut.titre.ligne)),
      annee: texte(t.annee, 40, defaut.titre.annee), illustration: image(t.illustration),
    },
    auteurs: {
      presente: presente(a.presente, defaut.auteurs.presente), forme: forme(a.forme), imageId: image(a.imageId), place: a.place === "fin" ? "fin" : "debut",
      introduction: ligneDeDepart(texte(a.introduction, 200, defaut.auteurs.introduction), defaut.auteurs.introduction, (l) => textesDuLivre(l).auteurs.introduction),
      noms: Array.isArray(a.noms) ? a.noms.filter((n): n is string => typeof n === "string").map((n) => n.slice(0, 80)).slice(0, 200) : defaut.auteurs.noms,
      conclusion: ligneDeDepart(texte(a.conclusion, 200, defaut.auteurs.conclusion), defaut.auteurs.conclusion, (l) => (adulte ? avecLAdulte(l, adulte) : defaut.auteurs.conclusion)),
    },
    commentLire: {
      presente: presente(c.presente, defaut.commentLire.presente), forme: forme(c.forme), imageId: image(c.imageId),
      texte: texteDeDepart(texteLegerPropre(c.texte, defaut.commentLire.texte), defaut.commentLire.texte), enigmes: typeof c.enigmes === "boolean" ? c.enigmes : null,
    },
    feuille: { forme: forme(f.forme), imageId: image(f.imageId) },
    fin: { presente: presente(fin.presente, defaut.fin.presente), forme: forme(fin.forme), imageId: image(fin.imageId), texte: presente(fin.presente, defaut.fin.presente) || !LANGUES_DU_LIVRE.some((l) => textesDuLivre(l).fin === texteSimple(texteFin)) ? texteFin : defaut.fin.texte },
  };
}

/** Les images des pages de présentation, que les contrôles vérifient (F11.4, « Contrôles »). */
export function imagesDesPages(p: PagesDuLivre, o: { aChoix: boolean; feuille: boolean }): { page: string; image: string }[] {
  const liste: { page: string; image: string }[] = [];
  const ajouter = (page: string, forme: FormePage, id: string | null, oui = true) => {
    if (oui && forme === "image" && id) liste.push({ page, image: id });
  };
  ajouter("Page de titre", p.titre.forme, p.titre.imageId);
  if (p.titre.forme === "modele" && p.titre.illustration) liste.push({ page: "Page de titre", image: p.titre.illustration });
  ajouter("Page des auteurs", p.auteurs.forme, p.auteurs.imageId, p.auteurs.presente);
  ajouter("Comment lire ce livre", p.commentLire.forme, p.commentLire.imageId, o.aChoix && p.commentLire.presente);
  ajouter("Feuille d’aventure", p.feuille.forme, p.feuille.imageId, o.aChoix && o.feuille);
  ajouter("Page de fin", p.fin.forme, p.fin.imageId, p.fin.presente);
  return liste;
}
