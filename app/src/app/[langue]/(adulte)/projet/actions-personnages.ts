"use server";

import { getTranslations } from "next-intl/server";
import { revaliderPartout } from "@/langues/revalider";
import { DESCRIPTION_MAX, FICHE_MAX, ligne, lireAutresNoms, NOM_MAX, paragraphes } from "@/domaine/personnages";
import { langueDuLivre } from "@/langues/livre/langues";
import { herosSansNom } from "@/domaine/preparation";
import { exigerEnseignant } from "@/serveur/adulte";
import { jeterLesPropositions, type SorteDeCarte } from "@/serveur/personnages";
import { estUuid } from "@/serveur/recit";

/**
 * Les cartes des personnages de l'histoire, et les fiches et images de référence des objets
 * (F10.2, F02, F04.2). L'adulte seul les écrit : la base ne donne aucun droit sur ces tables à un
 * poste d'élève, qui ne reçoit que les noms, pour `/personnage`.
 */

type Echec = { ok: false; erreur: string };
type Fait<T = object> = ({ ok: true } & T) | Echec;
const echec = (erreur: string): Echec => ({ ok: false, erreur });
const rafraichir = (projetId: string) => {
  revaliderPartout(`/projet/${projetId}`, "layout");
  revaliderPartout(`/atelier/${projetId}`, "layout");
};

export type CarteSaisie = { nom: string; autresNoms?: string | string[]; heros?: boolean; description?: string; fiche?: string };

function valeursDe(c: CarteSaisie): { nom: string; autres_noms: string[]; heros: boolean; description: string; fiche: string } | null {
  const nom = ligne(c?.nom, NOM_MAX);
  if (!nom) return null;
  return {
    nom,
    autres_noms: lireAutresNoms(c.autresNoms ?? "", nom),
    heros: c.heros === true,
    description: paragraphes(c.description, DESCRIPTION_MAX),
    fiche: paragraphes(c.fiche, FICHE_MAX),
  };
}

/**
 * Ajoute des cartes à la fin de la liste : une écrite à la main, ou celles que l'adulte coche
 * parmi les personnages repérés par l'IA (F10.2, sans rien créer d'office).
 */
export async function ajouterDesPersonnages(projetId: string, cartes: CarteSaisie[]): Promise<Fait<{ ids: string[] }>> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId) || !Array.isArray(cartes) || !cartes.length || cartes.length > 20) return echec(t("projet"));
  const valeurs = cartes.map(valeursDe);
  if (valeurs.some((v) => !v)) return echec(t("nomAChaque"));
  const { data: derniere } = await e.supabase.from("personnages").select("rang").eq("projet_id", projetId).order("rang", { ascending: false }).limit(1);
  const depart = ((derniere?.[0]?.rang as number | undefined) ?? -1) + 1;
  const { data, error } = await e.supabase
    .from("personnages")
    .insert(valeurs.map((v, i) => ({ ...v!, rang: depart + i, projet_id: projetId, enseignant_id: e.id })))
    .select("id, rang");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true, ids: [...data].sort((a, b) => (a.rang as number) - (b.rang as number)).map((d) => d.id as string) };
}

/**
 * Le héros d'un onglet qui n'en a pas encore (F10.2, 18 octobre 2026) : le premier héros du
 * projet, sinon une carte « Le héros », dans la langue du livre, créée au premier mot écrit dans l'étape.
 */
export async function premierHeros(projetId: string): Promise<Fait<{ id: string }>> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId)) return echec(t("projet"));
  const { data: deja } = await e.supabase.from("personnages").select("id").eq("projet_id", projetId).eq("heros", true).order("rang").order("cree_le").limit(1);
  if (deja?.length) return { ok: true, id: deja[0].id as string };
  // Le texte retenu commun et les idées de l'étape, écrits avant toute carte, vont à ce héros,
  // comme la migration l'a fait pour les projets existants
  const [{ data: prep }, { data: projet }] = await Promise.all([
    e.supabase.from("preparations").select("personnages").eq("projet_id", projetId).maybeSingle(),
    e.supabase.from("projets").select("langue").eq("id", projetId).maybeSingle(),
  ]);
  const fait = await ajouterDesPersonnages(projetId, [{ nom: herosSansNom(langueDuLivre(projet?.langue)), heros: true, description: (prep?.personnages as string | undefined) ?? "" }]);
  if (!fait.ok) return fait;
  const id = fait.ids[0];
  await Promise.all([
    e.supabase.from("pistes").update({ personnage_id: id }).eq("projet_id", projetId).eq("rubrique", "personnages").is("personnage_id", null),
    e.supabase.from("questions").update({ personnage_id: id }).eq("projet_id", projetId).eq("etape", "personnages").is("personnage_id", null),
    e.supabase.from("preparations").update({ personnages: "" }).eq("projet_id", projetId),
  ]);
  rafraichir(projetId);
  return { ok: true, id };
}

/** Le nom, les autres noms, la marque « héros », la description ou la fiche visuelle d'une carte. */
export async function reglerPersonnage(personnageId: string, valeurs: Partial<CarteSaisie>): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(personnageId)) return echec(t("personnage"));
  const maj: Record<string, unknown> = {};
  if (valeurs.nom !== undefined) {
    const nom = ligne(valeurs.nom, NOM_MAX);
    if (!nom) return echec(t("nomDuPersonnage"));
    maj.nom = nom;
  }
  if (valeurs.autresNoms !== undefined) maj.autres_noms = lireAutresNoms(valeurs.autresNoms, typeof maj.nom === "string" ? maj.nom : "");
  if (valeurs.heros !== undefined) maj.heros = valeurs.heros === true;
  if (valeurs.description !== undefined) maj.description = paragraphes(valeurs.description, DESCRIPTION_MAX);
  if (valeurs.fiche !== undefined) maj.fiche = paragraphes(valeurs.fiche, FICHE_MAX);
  if (!Object.keys(maj).length) return { ok: true };
  const { data, error } = await e.supabase.from("personnages").update(maj).eq("id", personnageId).select("projet_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(data[0].projet_id as string);
  return { ok: true };
}

type Piece = Record<string, unknown>;
/** Une carte supprimée, avec ses questions et ses idées de l'étape Personnages, pour « Annuler » */
export type CarteSupprimee = CarteSaisie & { id: string; rang: number; portraitId: string | null; pieces?: { questions: Piece[]; pistes: Piece[] } };

/**
 * Supprime des cartes, et rend ce qu'il faut pour « Annuler » : la même carte revient à sa place,
 * avec son portrait. Le portrait reste parmi les images du projet.
 */
export async function supprimerDesPersonnages(projetId: string, ids: string[]): Promise<Fait<{ cartes: CarteSupprimee[] }>> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId) || !Array.isArray(ids) || !ids.length || ids.some((i) => !estUuid(i))) return echec(t("personnage"));
  // Les questions et les idées d'un héros partent avec lui : elles reviennent avec « Annuler »
  const [questions, pistes] = await Promise.all([
    e.supabase.from("questions").select("*").in("personnage_id", ids),
    e.supabase.from("pistes").select("*").in("personnage_id", ids),
  ]);
  const { data, error } = await e.supabase
    .from("personnages")
    .delete()
    .eq("projet_id", projetId)
    .in("id", ids)
    .select("id, nom, autres_noms, heros, description, fiche, rang, portrait_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return {
    ok: true,
    cartes: data.map((c) => ({
      id: c.id as string, nom: c.nom as string, autresNoms: (c.autres_noms as string[]) ?? [], heros: c.heros as boolean, description: c.description as string,
      fiche: c.fiche as string, rang: c.rang as number, portraitId: (c.portrait_id as string | null) ?? null,
      pieces: {
        questions: (questions.data ?? []).filter((q) => q.personnage_id === c.id),
        pistes: (pistes.data ?? []).filter((p) => p.personnage_id === c.id),
      },
    })),
  };
}

/** « Annuler » une suppression : les cartes reviennent à leur rang, avec leur portrait. */
export async function remettreDesPersonnages(projetId: string, cartes: CarteSupprimee[]): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId) || !Array.isArray(cartes) || !cartes.length || cartes.length > 20) return echec(t("projet"));
  const lignes = cartes.map((c) => {
    const v = valeursDe(c);
    return v
      ? { ...v, ...(estUuid(c.id) ? { id: c.id } : {}), rang: Number.isInteger(c.rang) ? c.rang : 0, portrait_id: estUuid(c.portraitId) ? c.portraitId : null, projet_id: projetId, enseignant_id: e.id }
      : null;
  });
  if (lignes.some((l) => !l)) return echec(t("nonEnregistre"));
  const { error } = await e.supabase.from("personnages").insert(lignes.flatMap((l) => (l ? [l] : [])));
  if (error) return echec(t("nonEnregistre"));
  // Ses questions et ses idées reviennent telles quelles, dans le même projet (la base le vérifie)
  const pieces = (table: "questions" | "pistes") =>
    cartes.flatMap((c) => (Array.isArray(c.pieces?.[table]) ? c.pieces[table] : [])).map((p) => ({ ...p, projet_id: projetId, enseignant_id: e.id }));
  for (const table of ["questions", "pistes"] as const) {
    const lot = pieces(table);
    if (lot.length) await e.supabase.from(table).insert(lot);
  }
  rafraichir(projetId);
  return { ok: true };
}

/** La fiche visuelle d'un objet de l'histoire (F10.2), reprise mot pour mot dans ses images. */
export async function reglerFicheDeLObjet(objetId: string, fiche: string): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(objetId)) return echec(t("objet"));
  const { data, error } = await e.supabase.from("objets").update({ fiche: paragraphes(fiche, FICHE_MAX) }).eq("id", objetId).select("projet_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(data[0].projet_id as string);
  return { ok: true };
}

/**
 * Garde l'image créée que l'adulte a choisie comme portrait de référence, ou comme image de
 * référence d'un objet ; la page l'a déposée parmi les images du projet. Les autres propositions
 * sont effacées : une image écartée n'est pas conservée (F10.1). `null` retire le portrait, sans
 * effacer l'image du projet.
 */
export async function poserLaReference(sorte: SorteDeCarte, id: string, imageId: string | null, propositions: string[] = []): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(id) || (imageId !== null && !estUuid(imageId))) return echec(t("image"));
  const table = sorte === "personnage" ? "personnages" : sorte === "objet" ? "objets" : null;
  if (!table) return echec(t("image"));
  const { data, error } = await e.supabase
    .from(table)
    .update(sorte === "personnage" ? { portrait_id: imageId } : { image_id: imageId })
    .eq("id", id)
    .select("projet_id");
  // La base refuse une image d'un autre projet
  if (error || !data?.length) return echec(t("imageNonGardee"));
  const projetId = data[0].projet_id as string;
  await jeterLesPropositions(e, projetId, Array.isArray(propositions) ? propositions : []).catch(() => undefined);
  rafraichir(projetId);
  return { ok: true };
}

/** « Laisser » des images créées : elles sont effacées sans rien changer à la carte. */
export async function laisserLesPropositions(projetId: string, propositions: string[]): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId) || !Array.isArray(propositions)) return echec(t("projet"));
  await jeterLesPropositions(e, projetId, propositions).catch(() => undefined);
  return { ok: true };
}
