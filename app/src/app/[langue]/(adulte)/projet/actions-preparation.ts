"use server";

import { getTranslations } from "next-intl/server";
import { revaliderPartout } from "@/langues/revalider";
import {
  estConstruction, estFormuleRenvoi, estRubrique, ETATS_PISTE, feuillePropre, ORIENTATION_MAX, orientationsPropres, type Construction, type EtatPiste, type Feuille,
  type Origine, type RubriqueTexte, signeDe,
} from "@/domaine/preparation";
import { exigerEnseignant } from "@/serveur/adulte";
import { estUuid } from "@/serveur/recit";

/**
 * Commandes du carnet de préparation (F02) et de ses rubriques du jeu et des phrases de
 * choix (F04.2, F05, F11.5). L'adulte seul écrit la préparation : la base ne donne aucun
 * droit sur ces tables à un poste d'élève.
 */

type Echec = { ok: false; erreur: string };
type Fait<T = object> = ({ ok: true } & T) | Echec;
const echec = (erreur: string): Echec => ({ ok: false, erreur });
const ligne = (texte: unknown, max: number): string => String(texte ?? "").trim().replace(/\s+/g, " ").slice(0, max);
const texteLong = (texte: unknown, max: number): string => String(texte ?? "").replace(/\r\n/g, "\n").slice(0, max);
const rafraichir = (projetId: string) => {
  revaliderPartout(`/projet/${projetId}`, "layout");
  revaliderPartout(`/atelier/${projetId}`, "layout");
};


/** « Nous retenons… » : le texte d'une rubrique, enregistré sans rien exiger des autres (F02-AC07). */
export async function ecrireRubrique(projetId: string, rubrique: RubriqueTexte, texte: string): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId) || !["univers", "personnages", "enjeu"].includes(rubrique)) return echec(t("rubrique"));
  const { data, error } = await e.supabase.from("preparations").update({ [rubrique]: texteLong(texte, 6000) }).eq("projet_id", projetId).select("projet_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true };
}

const origineDe = (o: unknown): Origine => (o === "ia" ? "ia" : "main");

/**
 * Une idée évoquée par la classe, notée par l'enseignant, ou ajoutée par l'IA (F13-AC19) :
 * « à discuter » tant qu'elle n'est ni retenue ni écartée.
 */
export async function ajouterPiste(
  projetId: string, rubrique: string, texte: string, origine: Origine = "main", personnageId: string | null = null,
): Promise<Fait<{ id: string }>> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  const propre = ligne(texte, 200);
  if (!estUuid(projetId) || !estRubrique(rubrique) || (personnageId !== null && !estUuid(personnageId))) return echec(t("rubrique"));
  if (!propre) return echec(t("ideeAEcrire"));
  // Dans l'étape Personnages, l'idée appartient au héros de l'onglet (F10.2, 18 octobre 2026)
  const { data, error } = await e.supabase
    .from("pistes")
    .insert({ projet_id: projetId, enseignant_id: e.id, rubrique, texte: propre, origine: origineDe(origine), personnage_id: rubrique === "personnages" ? personnageId : null })
    .select("id")
    .single();
  if (error || !data) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true, id: data.id };
}

/** Le statut d'une piste : retenue, à discuter, écartée. Une piste écartée reste dans le carnet (F02-AC17). */
export async function changerPiste(pisteId: string, etat: EtatPiste): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(pisteId) || !(ETATS_PISTE as readonly string[]).includes(etat)) return echec(t("piste"));
  const { data, error } = await e.supabase.from("pistes").update({ etat }).eq("id", pisteId).select("projet_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(data[0].projet_id);
  return { ok: true };
}

export async function supprimerPiste(pisteId: string): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(pisteId)) return echec(t("piste"));
  const { data, error } = await e.supabase.from("pistes").delete().eq("id", pisteId).select("projet_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(data[0].projet_id);
  return { ok: true };
}

/** Une question pour la classe, ajoutée après les relances d'une étape, à la main ou par l'IA (F02, F13.4). */
export async function ajouterQuestion(
  projetId: string, etape: string, texte: string, origine: Origine = "main", personnageId: string | null = null,
): Promise<Fait<{ id: string }>> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  const propre = ligne(texte, 200);
  if (!estUuid(projetId) || !estRubrique(etape) || (personnageId !== null && !estUuid(personnageId))) return echec(t("etape"));
  if (!propre) return echec(t("questionAEcrire"));
  const { data, error } = await e.supabase
    .from("questions")
    .insert({ projet_id: projetId, enseignant_id: e.id, etape, texte: propre, origine: origineDe(origine), personnage_id: etape === "personnages" ? personnageId : null })
    .select("id")
    .single();
  if (error || !data) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true, id: data.id };
}

export async function supprimerQuestion(questionId: string): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(questionId)) return echec(t("question"));
  const { data, error } = await e.supabase.from("questions").delete().eq("id", questionId).select("projet_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(data[0].projet_id);
  return { ok: true };
}

/** « Orienter l'IA » pour une étape : gardée avec la préparation, relue par les demandes suivantes (F13). */
export async function orienterLIa(projetId: string, etape: string, texte: string): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId) || !estRubrique(etape)) return echec(t("etape"));
  const { data: actuelle, error: lecture } = await e.supabase.from("preparations").select("orientations").eq("projet_id", projetId).maybeSingle();
  if (lecture || !actuelle) return echec(t("nonEnregistre"));
  const orientations = { ...orientationsPropres(actuelle.orientations), [etape]: ligne(texte, ORIENTATION_MAX) };
  const { data, error } = await e.supabase.from("preparations").update({ orientations: orientationsPropres(orientations) }).eq("projet_id", projetId).select("projet_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  return { ok: true };
}

/** Un objet de l'histoire : son nom, tel qu'il s'écrit dans une phrase, et sa description (F04.2). */
export async function enregistrerObjet(projetId: string, objetId: string | null, nom: string, description: string): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  const nomPropre = ligne(nom, 60);
  if (!estUuid(projetId) || (objetId !== null && !estUuid(objetId))) return echec(t("objet"));
  if (!nomPropre) return echec(t("nomDeLObjet"));
  const valeurs = { nom: nomPropre, description: ligne(description, 120) };
  const { data, error } = objetId
    ? await e.supabase.from("objets").update(valeurs).eq("id", objetId).eq("projet_id", projetId).select("id")
    : await e.supabase.from("objets").insert({ ...valeurs, projet_id: projetId, enseignant_id: e.id }).select("id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true };
}

export async function supprimerObjet(projetId: string, objetId: string): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId) || !estUuid(objetId)) return echec(t("objet"));
  const { error } = await e.supabase.from("objets").delete().eq("id", objetId).eq("projet_id", projetId);
  if (error) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true };
}

/** Une formule d'action : une demande au lecteur qui revient souvent, et le signe qui la précède (F04.2). */
export async function enregistrerFormule(projetId: string, formuleId: string | null, texte: string, signe: string = "crayon"): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  const propre = ligne(texte, 140);
  if (!estUuid(projetId) || (formuleId !== null && !estUuid(formuleId))) return echec(t("formule"));
  if (!propre) return echec(t("formuleAEcrire"));
  const { data, error } = formuleId
    ? await e.supabase.from("formules").update({ texte: propre, signe: signeDe({ signe }) }).eq("id", formuleId).eq("projet_id", projetId).select("id")
    : await e.supabase.from("formules").insert({ texte: propre, signe: signeDe({ signe }), projet_id: projetId, enseignant_id: e.id }).select("id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true };
}

export async function supprimerFormule(projetId: string, formuleId: string): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId) || !estUuid(formuleId)) return echec(t("formule"));
  const { error } = await e.supabase.from("formules").delete().eq("id", formuleId).eq("projet_id", projetId);
  if (error) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true };
}

/** La feuille d'aventure du lecteur, ses sections et son dé ; les règles du jeu (F04.2). */
export async function reglerJeu(projetId: string, valeurs: { feuille?: Feuille; regles?: string }): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId)) return echec(t("projet"));
  const maj: Record<string, unknown> = {};
  if (valeurs.feuille !== undefined) maj.feuille = feuillePropre(valeurs.feuille);
  if (valeurs.regles !== undefined) maj.regles = texteLong(valeurs.regles, 6000);
  if (Object.keys(maj).length === 0) return { ok: true };
  const { data, error } = await e.supabase.from("preparations").update(maj).eq("projet_id", projetId).select("projet_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true };
}

/** Phrases de choix : formule de renvoi, constructions proposées, marque de fin (F05, F11.5). */
export async function reglerPhrases(projetId: string, valeurs: { formuleRenvoi?: string; constructions?: string[]; marqueFin?: string }): Promise<Fait> {
  const e = await exigerEnseignant();
  const t = await getTranslations("preparation.erreurs");
  if (!estUuid(projetId)) return echec(t("projet"));
  const maj: Record<string, unknown> = {};
  if (valeurs.formuleRenvoi !== undefined) {
    if (!estFormuleRenvoi(valeurs.formuleRenvoi)) return echec(t("formule"));
    maj.formule_renvoi = valeurs.formuleRenvoi;
  }
  if (valeurs.constructions !== undefined) {
    const choisies = [...new Set(valeurs.constructions.filter(estConstruction))] as Construction[];
    // La première construction reste toujours disponible (F05)
    maj.constructions = choisies.includes("neutre") ? choisies : ["neutre", ...choisies];
  }
  if (valeurs.marqueFin !== undefined) maj.marque_fin = ligne(valeurs.marqueFin, 40);
  if (Object.keys(maj).length === 0) return { ok: true };
  const { data, error } = await e.supabase.from("preparations").update(maj).eq("projet_id", projetId).select("projet_id");
  if (error || !data?.length) return echec(t("nonEnregistre"));
  rafraichir(projetId);
  return { ok: true };
}
