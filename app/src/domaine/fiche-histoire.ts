/**
 * La fiche de l'histoire à imprimer (F02.1, décidée par le porteur le 18 novembre 2026, revue le
 * 19) : ce que la Préparation retient, dans un ordre fixe, pour que chaque élève ait sous les yeux
 * les mêmes noms d'un chapitre à l'autre. Rien n'est inventé : une rubrique vide n'apparaît pas,
 * aucun texte n'est résumé ni réécrit, et il n'y a pas d'IA. Les parties y sont toutes, avec leur
 * image et leur description (19 novembre 2026), sans leurs chapitres. Ne s'y trouvent pas les
 * questions, les idées, les formules d'action, les règles du jeu, la fiche visuelle des images ni les
 * scènes.
 */
import type { Organisation, Recit } from "./projets";
import { HEROS_SANS_NOM, type Feuille, type Preparation } from "./preparation";
import type { Partie } from "./recit";

/** Une partie de l'aventure : son titre, sa description si elle en a une, son image de repérage (F10.1) */
export type PartieDeFiche = { id: string; titre: string; description: string; repere?: Repere };
type Repere = { imageId: string | null; visuelChoisi: string | null; visuelDefaut: string | null };

export type PersonnageDeFiche = { id: string; nom: string; autresNoms: string[]; description: string; portraitId: string | null };

export type RubriqueDeFiche =
  | { sorte: "univers" | "enjeu" | "ecriture"; titre: string; texte: string }
  | { sorte: "heros" | "autres"; titre: string; personnages: PersonnageDeFiche[] }
  /** Le texte retenu de l'étape « Personnages », quand aucune carte de héros ne le porte */
  | { sorte: "personnages"; titre: string; texte: string }
  | { sorte: "parties"; titre: string; parties: PartieDeFiche[] }
  | { sorte: "objets"; titre: string; objets: { id: string; nom: string; description: string; imageId: string | null }[] }
  | { sorte: "feuille"; titre: string; lignes: string[] };

export type SorteDeRubrique = RubriqueDeFiche["sorte"];

/**
 * Les rubriques qu'on coche ou décoche sous « Réglages » (19 novembre 2026) : une case par rubrique,
 * jamais par élément. Le texte retenu des personnages, faute de carte de héros, est la case du héros.
 */
export const CASES_DE_LA_FICHE = ["univers", "enjeu", "heros", "autres", "parties", "objets", "ecriture", "feuille"] as const;
export type CaseDeFiche = (typeof CASES_DE_LA_FICHE)[number];
export const caseDe = (sorte: SorteDeRubrique): CaseDeFiche => (sorte === "personnages" ? "heros" : sorte);

/** Les rubriques décochées gardées avec le projet, relues sans confiance : connues, sans doublon. */
export const casesMasquees = (brut: unknown): CaseDeFiche[] =>
  Array.isArray(brut) ? CASES_DE_LA_FICHE.filter((c) => brut.includes(c)) : [];

/** Les rubriques que la fiche montre : celles de la Préparation, moins les décochées. */
export const rubriquesMontrees = (fiche: Pick<FicheDeLHistoire, "rubriques">, masquees: readonly CaseDeFiche[]): RubriqueDeFiche[] =>
  fiche.rubriques.filter((r) => !masquees.includes(caseDe(r.sorte)));

export type FicheDeLHistoire = {
  titre: string;
  rubriques: RubriqueDeFiche[];
  /** Rien de retenu : la fiche le dit en une phrase */
  vide: string | null;
};

export type ProjetDeLaFiche = { titre: string; organisation: Organisation; recit: Recit; consigneEcriture: string };

const plein = (t: string | null | undefined): string => (t ?? "").replace(/\r\n/g, "\n").trim();

/**
 * Un texte de `preparation.fiche.rubriques` dans la langue de l'adulte (F16, lot 2), que le serveur passe :
 * le domaine reste sans catalogue ; sans lui, le français d'origine. En méthode, pour qu'un `t` de next-intl
 * s'y passe tel quel.
 */
export type TraduireFiche = { traduire(cle: string, valeurs?: Record<string, string | number>): string }["traduire"];

/** Les titres et les phrases de la fiche en français, la langue source. */
const FRANCAIS: Record<string, string> = {
  univers: "L’univers",
  enjeu: "L’enjeu",
  leHeros: "Le héros",
  lesHeros: "Les héros",
  personnages: "Les personnages",
  autres: "Les autres personnages",
  parties: "Les parties de l’aventure",
  objets: "Les objets",
  ecritureClasse: "Notre façon d’écrire",
  ecritureSeul: "Ma façon d’écrire",
  feuille: "La feuille d’aventure",
  unDe: "Un dé",
  deuxDes: "Deux dés",
  videClasse: "Cette fiche se remplit avec ce que la classe retient dans la Préparation.",
  videSeul: "Cette fiche se remplit avec ce que vous retenez dans la Préparation.",
};
const enFrancais: TraduireFiche = (cle, valeurs) => (cle === "compteur" ? `${valeurs?.nom} : ${valeurs?.depart} au départ` : FRANCAIS[cle]);

/**
 * Ce que la feuille d'aventure demande au lecteur, en lignes : « Volonté : 5 au départ »,
 * « Inventaire », « Deux dés ». Seulement si elle est imprimée dans le livre (F04.2).
 */
export function lignesDeLaFeuille(feuille: Feuille, t: TraduireFiche = enFrancais): string[] {
  if (!feuille.on) return [];
  const lignes = feuille.sections.flatMap((s): string[] => {
    if (s.type === "compteurs") {
      const compteurs = s.compteurs.filter((c) => c.nom.trim()).map((c) => t("compteur", { nom: c.nom.trim(), depart: String(c.depart) }));
      return s.titre.trim() && compteurs.length ? [`${s.titre.trim()} — ${compteurs.join(" · ")}`] : compteurs;
    }
    return s.titre.trim() ? [s.titre.trim()] : [];
  });
  if (feuille.des === 1) lignes.push(t("unDe"));
  if (feuille.des === 2) lignes.push(t("deuxDes"));
  return lignes;
}

/**
 * La fiche, dans l'ordre de F02.1 ; les parties dans l'ordre du livre. En récit classique, sans
 * feuille d'aventure (F02-AC26).
 */
export function composerLaFiche(
  projet: ProjetDeLaFiche, p: Preparation,
  parties: readonly (Pick<Partie, "id" | "titre" | "description"> & Partial<Pick<Partie, "imageId" | "visuelChoisi" | "visuelDefaut">>)[] = [],
  /** Les titres dans la langue de l'adulte (F16, lot 2) ; le contenu écrit ne se traduit pas */
  t: TraduireFiche = enFrancais,
): FicheDeLHistoire {
  const deClasse = projet.organisation === "classe";
  const r: RubriqueDeFiche[] = [];
  const texte = (sorte: "univers" | "enjeu" | "ecriture", titre: string, valeur: string) => {
    if (plein(valeur)) r.push({ sorte, titre, texte: plein(valeur) });
  };
  const versFiche = (c: Preparation["personnagesDeLHistoire"][number]): PersonnageDeFiche => ({
    id: c.id, nom: c.nom.trim(), autresNoms: c.autresNoms, description: plein(c.description), portraitId: c.portraitId,
  });
  // Une carte de héros encore vide (« Le héros », sans texte ni portrait) n'apprend rien à l'élève
  const parle = (c: PersonnageDeFiche) => c.description !== "" || c.portraitId !== null || c.autresNoms.length > 0 || c.nom !== HEROS_SANS_NOM;

  texte("univers", t("univers"), p.univers);
  texte("enjeu", t("enjeu"), p.enjeu);

  const heros = p.personnagesDeLHistoire.filter((c) => c.heros).map(versFiche).filter(parle);
  if (heros.length) r.push({ sorte: "heros", titre: heros.length > 1 ? t("lesHeros") : t("leHeros"), personnages: heros });
  else if (plein(p.personnages)) r.push({ sorte: "personnages", titre: t("personnages"), texte: plein(p.personnages) });

  const autres = p.personnagesDeLHistoire.filter((c) => !c.heros).map(versFiche).filter((c) => c.nom !== "");
  if (autres.length) r.push({ sorte: "autres", titre: t("autres"), personnages: autres });

  // Toutes les parties, dans l'ordre du livre, avec leur image ; sans leurs chapitres (porteur, 19 novembre 2026)
  const lesParties = parties.filter((x) => x.titre.trim()).map((x): PartieDeFiche => ({
    id: x.id, titre: x.titre.trim(), description: plein(x.description),
    repere: x.imageId !== undefined || x.visuelChoisi !== undefined || x.visuelDefaut !== undefined
      ? { imageId: x.imageId ?? null, visuelChoisi: x.visuelChoisi ?? null, visuelDefaut: x.visuelDefaut ?? null }
      : undefined,
  }));
  if (lesParties.length) r.push({ sorte: "parties", titre: t("parties"), parties: lesParties });

  const objets = p.objets.filter((o) => o.nom.trim()).map((o) => ({ id: o.id, nom: o.nom.trim(), description: plein(o.description), imageId: o.imageId ?? null }));
  if (objets.length) r.push({ sorte: "objets", titre: t("objets"), objets });

  texte("ecriture", deClasse ? t("ecritureClasse") : t("ecritureSeul"), projet.consigneEcriture);
  if (projet.recit === "choix") {
    const feuille = lignesDeLaFeuille(p.feuille, t);
    if (feuille.length) r.push({ sorte: "feuille", titre: t("feuille"), lignes: feuille });
  }

  return {
    titre: projet.titre.trim(),
    rubriques: r,
    vide: r.length
      ? null
      : deClasse
        ? t("videClasse")
        : t("videSeul"),
  };
}

/** Un A4 recto verso au plus (F02.1). */
export const PAGES_DE_LA_FICHE = 2;
/** La hauteur utile d'une page A4, marges de l'impression ôtées (14 mm en haut et en bas) */
export const HAUTEUR_UTILE_MM = 297 - 2 * 14;

/**
 * Un morceau de la fiche mesuré à l'écran, à la largeur de l'impression, en millimètres depuis le
 * haut du contenu : un portrait, un lieu ou un objet ne se coupe pas d'une page à l'autre ; un
 * paragraphe, si ; un titre de rubrique ne reste pas seul au bas d'une page.
 */
/** Une ligne de texte de la fiche, à peu près : ce qu'il faut sous un titre pour qu'il reste en bas de page */
const LIGNE_MM = 6;

export type MorceauMesure = { haut: number; bas: number; sorte: "insecable" | "texte" | "titre" };

/**
 * Les coupures de page de la fiche, comme l'impression les fera : au bas de la hauteur utile, ou
 * plus haut pour ne pas couper un élément insécable ni laisser un titre seul. Un élément plus haut
 * qu'une page se coupe. Rend la position de chaque coupure ; il y a une page de plus que de coupures.
 */
export function paginer(morceaux: readonly MorceauMesure[], hauteurPage = HAUTEUR_UTILE_MM): number[] {
  const fin = morceaux.reduce((m, x) => Math.max(m, x.bas), 0);
  const coupures: number[] = [];
  let debut = 0;
  while (fin > debut + hauteurPage + 0.5 && coupures.length < 40) {
    const limite = debut + hauteurPage;
    let coupure = limite;
    for (let change = true; change; ) {
      change = false;
      for (const m of morceaux) {
        if (m.haut <= debut + 0.5) continue;
        // Plus haut qu'une page, il se coupe de toute façon : il ne repousse rien
        const coupe = m.haut < coupure - 0.1 && m.bas > coupure + 0.1 && m.bas - m.haut < hauteurPage;
        // Un titre sous lequel tient moins d'une ligne de ce qui le suit part avec lui à la page suivante
        const seul = m.sorte === "titre" && m.haut < coupure && !morceaux.some((x) => x.sorte !== "titre" && x.haut >= m.bas - 0.5 && x.haut + LIGNE_MM <= coupure);
        if ((coupe && m.sorte !== "texte") || seul) {
          coupure = m.haut;
          change = true;
        }
      }
    }
    if (coupure <= debut + 1) coupure = limite;
    coupures.push(coupure);
    debut = coupure;
  }
  return coupures;
}

/** Au-delà d'un recto verso, un message le dit, sans rien couper, et nomme la rubrique la plus longue (F02-AC23). */
export const messageDeLongueur = (pages: number, plusLongue?: string | null): string | null =>
  pages > PAGES_DE_LA_FICHE
    ? `La fiche fait ${pages} pages : plus qu’un recto verso. Rien n’est coupé ; pour qu’elle tienne, raccourcissez un texte dans la Préparation${plusLongue ? ` (la rubrique la plus longue : « ${plusLongue} »)` : ""}.`
    : null;
