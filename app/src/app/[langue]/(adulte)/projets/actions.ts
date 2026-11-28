"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { estLangueDuLivre, langueProposee } from "@/langues/livre/langues";
import { estOnglet } from "@/domaine/projets";
import { estVisuel, tirerVisuel } from "@/domaine/visuels";
import { exigerEnseignant } from "@/serveur/adulte";
import { mesurer } from "@/serveur/mesure";
import { supprimerLeProjet } from "@/serveur/suppression";
import { phraseDeLaBase } from "@/serveur/base-traduite";

export type CreationProjet = {
  organisation: "classe" | "personnel"; recit: "choix" | "classique"; titre: string; /** La langue du livre (F16-AC08) */ langue?: string; classeId: string | null;
  /** Le visuel que la carte montrait pendant la création, et celui que l'adulte a retenu lui-même (F10-AC21) */
  visuelDefaut?: string; visuelChoisi?: string | null;
  /** Une image attend d'être importée : la page de création s'en charge, puis ouvre le projet */
  avecImage?: boolean;
};

/**
 * Créer un projet (F01, 6 octobre 2026) : rien n'existe avant cette confirmation
 * (F01-AC17). Le projet s'ouvre sur sa Préparation et devient le dernier projet ouvert.
 */
export async function creerProjet(demande: CreationProjet): Promise<{ erreur: string } | { id: string }> {
  const enseignant = await exigerEnseignant();
  const t = await getTranslations("projets.erreurs");
  const titre = demande.titre.trim().replace(/\s+/g, " ");
  if (!titre) return { erreur: t("titreVide") };
  if (titre.length > 120) return { erreur: t("titreLong") };
  if (!["classe", "personnel"].includes(demande.organisation) || !["choix", "classique"].includes(demande.recit)) {
    return { erreur: t("deuxQuestions") };
  }
  const id = randomUUID();
  const { data, error } = await enseignant.supabase
    .from("projets")
    .insert({
      id,
      enseignant_id: enseignant.id,
      organisation: demande.organisation,
      recit: demande.recit,
      // À défaut, celle de l'adulte : la langue des écrans, britannique pour l'anglais
      langue: estLangueDuLivre(demande.langue) ? demande.langue : langueProposee(enseignant.langue),
      titre,
      classe_id: demande.organisation === "classe" ? demande.classeId : null,
      visuel_defaut: estVisuel(demande.visuelDefaut) ? demande.visuelDefaut : tirerVisuel(id),
      visuel_choisi: estVisuel(demande.visuelChoisi) ? demande.visuelChoisi : null,
    })
    .select("id")
    .single();
  if (error || !data) return { erreur: t("pasCree") };
  await enseignant.supabase.from("enseignants").update({ dernier_projet_id: data.id }).eq("id", enseignant.id);
  await mesurer({ evenement: "projet_cree", organisation: demande.organisation }, enseignant.id, enseignant.createur);
  revalidatePath("/", "layout");
  if (demande.avecImage) return { id: data.id };
  redirect(`/projet/${data.id}/preparation?message=cree`);
}

/**
 * Choisir ou changer la classe d'un projet de classe (F01-AC08, F01-AC24). Seules les
 * classes en cours sont proposées ; la base refuse une classe dont l'année est terminée.
 */
export async function choisirClasseDuProjet(projetId: string, classeId: string): Promise<{ erreur?: string }> {
  const enseignant = await exigerEnseignant();
  const { data, error } = await enseignant.supabase
    .from("projets")
    .update({ classe_id: classeId })
    .eq("id", projetId)
    .eq("organisation", "classe")
    .select("id");
  // La base dit pourquoi : des chapitres sont déjà attribués (F01-AC24)
  if (error?.code === "P0001") return { erreur: await phraseDeLaBase(error.message) };
  if (error || !data?.length) return { erreur: (await getTranslations("projets.erreurs"))("classePasChoisie") };
  revalidatePath("/", "layout");
  return {};
}

/**
 * Le dernier projet ouvert et son dernier onglet, tenus par le compte et non par le
 * navigateur (F06-AC53). La base ne laisse noter qu'un projet à soi.
 */
export async function noterProjetOuvert(projetId: string, onglet: string): Promise<void> {
  const enseignant = await exigerEnseignant();
  if (!/^[0-9a-f-]{36}$/i.test(projetId) || !estOnglet(onglet)) return;
  // La date d'ouverture range « Mes projets » (F06-AC103)
  const { data } = await enseignant.supabase.from("projets").update({ dernier_onglet: onglet, ouvert_le: new Date().toISOString() }).eq("id", projetId).select("id");
  if (!data?.length) return;
  if (enseignant.dernierProjetId !== projetId) {
    await enseignant.supabase.from("enseignants").update({ dernier_projet_id: projetId }).eq("id", enseignant.id);
  }
}

/** Le titre retapé, comparé sans les espaces en trop, la casse ni la forme de l'apostrophe. */
const memeTitre = (a: string, b: string): boolean => {
  const n = (t: string) => t.normalize("NFC").replace(/[’ʼ]/g, "'").trim().replace(/\s+/g, " ").toLocaleLowerCase("fr");
  return n(a) === n(b);
};

/**
 * « Supprimer le projet » (F14-AC42), depuis ses réglages, confirmé par le titre retapé : le projet
 * et tout ce qu'il contient s'effacent aussitôt, sans corbeille ; son lien de lecture ne mène plus
 * qu'à la page neutre ; son pass disparaît avec lui, sa vente reste. Un titre mal tapé n'efface rien.
 */
export async function supprimerProjet(projetId: string, titre: string): Promise<{ ok: false; erreur: string } | void> {
  const enseignant = await exigerEnseignant();
  const t = await getTranslations("projets.erreurs");
  // Lu avec les droits de l'adulte : le projet d'un autre n'existe pas pour lui
  const { data: projet } = await enseignant.supabase.from("projets").select("id, titre").eq("id", projetId).maybeSingle();
  if (!projet) return { ok: false, erreur: t("nExistePlus") };
  if (!memeTitre(titre, projet.titre as string)) return { ok: false, erreur: t("pasLeTitre") };
  try {
    await supprimerLeProjet(enseignant.id, projetId);
  } catch (erreur) {
    console.error(erreur);
    return { ok: false, erreur: t("pasSupprime") };
  }
  revalidatePath("/", "layout");
  redirect("/projets?projet=supprime");
}
