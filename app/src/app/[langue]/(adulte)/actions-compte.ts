"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { aUnMotDePasse } from "@/serveur/compte";
import { env } from "@/serveur/env";
import { siteDeLaRequete } from "@/serveur/langues";
import { clientService } from "@/serveur/supabase";
import { supprimerLeCompte } from "@/serveur/suppression";
import { lireReglagesIa, type ReglagesIa } from "@/domaine/aides-ia";
import { estLangue } from "@/langues/langues";
import { fuseauValide } from "@/domaine/fuseaux";
import { estPapier } from "@/domaine/papier";
import { enseignantCourant, exigerEnseignant } from "@/serveur/adulte";

/** Le solde d'étoiles du moment, relu à l'ouverture du menu du nom (F14-AC07) ; null pour le porteur. */
export async function monSolde(): Promise<number | null> {
  return (await enseignantCourant())?.etoiles ?? null;
}

/** Nom sous lequel les élèves voient l'adulte (F01-AC13, F01-AC30). */
export async function enregistrerNomAffiche(nom: string): Promise<void> {
  const enseignant = await exigerEnseignant();
  const propre = nom.trim().replace(/\s+/g, " ").slice(0, 60);
  const { error } = await enseignant.supabase
    .from("enseignants")
    .update({ nom_affiche: propre || null })
    .eq("id", enseignant.id);
  if (error) throw new Error(error.message);
  revalidatePath("/", "layout");
}

/**
 * La langue de l'adulte (F16-AC02), choisie dans « Mon compte » : ses écrans et ses courriels suivants, ses
 * projets inchangés. La base la recopie dans ses métadonnées ; le jeton renouvelé la porte aussitôt, et le
 * proxy rend ses pages dans cette langue (F16-AC07).
 */
export async function choisirLaLangue(langue: string): Promise<{ ok: boolean }> {
  const enseignant = await exigerEnseignant();
  if (!estLangue(langue)) return { ok: false };
  const { error } = await enseignant.supabase.from("enseignants").update({ langue }).eq("id", enseignant.id);
  if (error) return { ok: false };
  await enseignant.supabase.auth.refreshSession();
  revalidatePath("/", "layout");
  return { ok: true };
}

/**
 * Le format du papier (F16-AC17), choisi dans « Mon compte » : les feuilles que l'application imprime pour la
 * classe ; le PDF du livre garde le sien.
 */
export async function choisirLePapier(papier: string): Promise<{ ok: boolean }> {
  const enseignant = await exigerEnseignant();
  if (!estPapier(papier)) return { ok: false };
  const { error } = await enseignant.supabase.from("enseignants").update({ papier }).eq("id", enseignant.id);
  if (error) return { ok: false };
  revalidatePath("/", "layout");
  return { ok: true };
}

/** « Ne plus afficher » d'un écran d'aide, tenu par le compte et non par le navigateur. */
export async function reglerAide(cle: string, masquee: boolean): Promise<void> {
  const enseignant = await exigerEnseignant();
  if (!/^[a-z-]{1,30}$/.test(cle)) return;
  const autres = enseignant.aidesMasquees.filter((c) => c !== cle);
  const { error } = await enseignant.supabase
    .from("enseignants")
    .update({ aides_masquees: masquee ? [...autres, cle] : autres })
    .eq("id", enseignant.id);
  if (error) throw new Error(error.message);
  revalidatePath("/", "layout");
}

/** Les réglages des aides IA, pour tous les projets du compte (F13). Relus sans confiance. */
export async function reglerAidesIa(reglages: Partial<ReglagesIa>): Promise<void> {
  const enseignant = await exigerEnseignant();
  const { error } = await enseignant.supabase
    .from("enseignants")
    .update({ reglages_ia: lireReglagesIa({ ...enseignant.reglagesIa, ...reglages }) })
    .eq("id", enseignant.id);
  if (error) throw new Error(error.message);
  revalidatePath("/", "layout");
}

/**
 * « Supprimer mon compte » (F14-AC26), confirmé par l'adresse retapée : projets, classes, élèves,
 * images et partages s'effacent aussitôt, et le compte ne s'ouvre plus. Une adresse mal tapée
 * n'efface rien. Le compte du porteur ne se supprime pas d'ici.
 */
export async function supprimerMonCompte(adresse: string): Promise<{ ok: false; erreur: string } | void> {
  const enseignant = await exigerEnseignant();
  const t = await getTranslations("compte.erreurs");
  if (enseignant.createur) return { ok: false, erreur: t("porteur") };
  if (!enseignant.courriel || adresse.trim().toLowerCase() !== enseignant.courriel.toLowerCase()) {
    return { ok: false, erreur: t("pasLAdresse") };
  }
  try {
    await supprimerLeCompte(enseignant.id);
  } catch (erreur) {
    console.error(erreur);
    return { ok: false, erreur: t("suppressionRatee") };
  }
  await enseignant.supabase.auth.signOut({ scope: "local" });
  redirect("/entree?compte=supprime");
}

export type Reponse = { ok: true } | { ok: false; erreur: string };

/**
 * Changer d'adresse (F01, 21 octobre 2026) : un lien part vers la nouvelle adresse, et un autre
 * vers l'actuelle quand Supabase demande les deux confirmations ; l'adresse ne change qu'une
 * fois les liens ouverts. Jusque-là, on entre avec l'ancienne.
 */
export async function changerAdresse(nouvelle: string): Promise<Reponse> {
  const enseignant = await exigerEnseignant();
  const t = await getTranslations("compte.erreurs");
  const adresse = nouvelle.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adresse)) return { ok: false, erreur: t("adresseAEcrire") };
  if (adresse.toLowerCase() === (enseignant.courriel ?? "").toLowerCase()) return { ok: false, erreur: t("dejaVotreAdresse") };
  const site = siteDeLaRequete((await headers()).get("host"));
  const { error } = await enseignant.supabase.auth.updateUser({ email: adresse }, { emailRedirectTo: `${site}/entree/confirmer/adresse` });
  if (!error) return { ok: true };
  if (error.status === 429) return { ok: false, erreur: t("tropDeDemandes") };
  if (error.code === "email_exists") return { ok: false, erreur: t("adresseDejaPrise") };
  return { ok: false, erreur: t("lienParti") };
}

/**
 * Changer de mot de passe (F01, 21 octobre 2026) : l'actuel d'abord, vérifié sans toucher à la
 * session de ce poste ; un compte ouvert par Google, sans mot de passe, en choisit un.
 */
export async function changerMotDePasse(actuel: string, nouveau: string): Promise<Reponse> {
  const enseignant = await exigerEnseignant();
  const t = await getTranslations("compte.erreurs");
  if (nouveau.length < 8) return { ok: false, erreur: t("huitCaracteres") };
  const { data } = await enseignant.supabase.auth.getUser();
  if (aUnMotDePasse(data.user)) {
    if (!actuel) return { ok: false, erreur: t("actuelAEcrire") };
    const verification = createClient(env.supabaseUrl, env.clePubliable, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await verification.auth.signInWithPassword({ email: enseignant.courriel ?? "", password: actuel });
    if (error) return { ok: false, erreur: error.status === 429 ? t("tropDEssais") : t("pasLeMotDePasse") };
    await verification.auth.signOut({ scope: "local" });
  }
  const { error } = await enseignant.supabase.auth.updateUser({ password: nouveau });
  if (!error) {
    if (!aUnMotDePasse(data.user)) await clientService().auth.admin.updateUserById(enseignant.id, { app_metadata: { mot_de_passe: true } });
    return { ok: true };
  }
  if (error.code === "same_password") return { ok: false, erreur: t("dejaVotreMotDePasse") };
  if (error.code === "weak_password") return { ok: false, erreur: t("refuse") };
  if (error.code === "reauthentication_needed") return { ok: false, erreur: t("reconnexion") };
  return { ok: false, erreur: t("pasChange") };
}

/**
 * Le fuseau du compte (F16.6, F16-AC28), pris du navigateur de l'adulte sans rien lui demander : ses quotas du
 * jour et du mois, et les dates qu'il lit. La base refuse un fuseau qu'elle ne connaît pas ; l'ancien reste alors.
 */
export async function noterLeFuseau(fuseau: string): Promise<void> {
  const enseignant = await exigerEnseignant();
  if (!fuseauValide(fuseau) || fuseau === enseignant.fuseau) return;
  await enseignant.supabase.from("enseignants").update({ fuseau }).eq("id", enseignant.id);
}
