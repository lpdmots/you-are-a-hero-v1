"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { sessionDeRecuperation } from "@/serveur/adulte";
import { cheminDansLaLangue, languesOuvertes } from "@/langues/adresses";
import { langueOuSource } from "@/langues/langues";
import { entreeDuCompte, retourDuCompte } from "@/serveur/langues";
import { clientAdulte } from "@/serveur/supabase";

// adresse : ce qui était écrit, rendu au formulaire après un refus pour ne pas le retaper
// nonConfirmee : le compte existe mais son adresse attend la confirmation (F14-AC01)
export type EtatFormulaire = { erreur?: string; fait?: boolean; adresse?: string; nonConfirmee?: boolean };

/** Entrée de l'enseignant (F01-AC27) : la phrase ne dit pas lequel des deux est faux. */
export async function seConnecter(_avant: EtatFormulaire, formulaire: FormData): Promise<EtatFormulaire> {
  const adresse = String(formulaire.get("email") ?? "").trim();
  const motDePasse = String(formulaire.get("password") ?? "");
  const t = await getTranslations("entree.erreurs");
  if (!adresse || !motDePasse) return { erreur: t("ecrireTout") };
  const supabase = await clientAdulte();
  const { error } = await supabase.auth.signInWithPassword({ email: adresse, password: motDePasse });
  if (error) {
    if (error.status === 429) return { erreur: t("tropDEssais"), adresse };
    // Le bon mot de passe, mais l'adresse pas encore confirmée : seul son titulaire l'apprend
    if (error.code === "email_not_confirmed") {
      return { erreur: t("nonConfirmee"), adresse, nonConfirmee: true };
    }
    return { erreur: t("mauvais"), adresse };
  }
  redirect("/");
}

/** Le retour d'une confirmation, sans langue : le gabarit y ajoute le jeton, et la langue du compte (F16-AC31). */
const confirmation = (hote: string | null) => retourDuCompte(hote, "fr", "/entree/confirmer");

/**
 * Créer un compte par adresse (F14-AC01) : un courriel de confirmation part, et le compte
 * ne s'ouvre qu'avec son lien. Une adresse qui a déjà un compte reçoit un autre courriel,
 * qui propose d'entrer ou de choisir un nouveau mot de passe ; l'écran dit la même chose
 * dans les deux cas, et rien n'apprend à un inconnu que l'adresse existe (F14-AC04).
 */
export async function sInscrire(_avant: EtatFormulaire, formulaire: FormData): Promise<EtatFormulaire> {
  const adresse = String(formulaire.get("email") ?? "").trim();
  const motDePasse = String(formulaire.get("password") ?? "");
  const t = await getTranslations("entree.erreurs");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adresse)) return { erreur: t("adresse"), adresse };
  if (motDePasse.length < 8) return { erreur: t("huit"), adresse };
  const supabase = await clientAdulte();
  const hote = (await headers()).get("host");
  const langue = langueOuSource(await getLocale());
  // La langue de l'adresse où l'on s'inscrit devient celle du compte (F16-AC01) : la base la reprend des métadonnées
  const { data, error } = await supabase.auth.signUp({
    email: adresse,
    password: motDePasse,
    options: { emailRedirectTo: confirmation(hote), data: { langue } },
  });
  // Une adresse qui a déjà un compte : Supabase le dit (ou rend un compte sans identité) et
  // n'écrit rien ; le courriel « Vous avez déjà un compte » part par son lien magique, dont le
  // modèle ne contient aucun lien de connexion
  const dejaPrise = error?.code === "user_already_exists" || (!error && (data.user?.identities ?? []).length === 0);
  if (dejaPrise) {
    await supabase.auth.signInWithOtp({ email: adresse, options: { shouldCreateUser: false, emailRedirectTo: entreeDuCompte(hote, langue) } });
  } else if (error) {
    if (error.status === 429) return { erreur: t("tropDEssais"), adresse };
    if (error.code === "weak_password") return { erreur: t("refuse"), adresse };
    return { erreur: t("pasCree"), adresse };
  }
  return { fait: true, adresse };
}

/** « Renvoyer le courriel » de confirmation, depuis l'entrée ou l'inscription. */
export async function renvoyerConfirmation(_avant: EtatFormulaire, formulaire: FormData): Promise<EtatFormulaire> {
  const adresse = String(formulaire.get("email") ?? "").trim();
  const t = await getTranslations("entree.erreurs");
  if (!adresse.includes("@")) return { erreur: t("adresse") };
  const supabase = await clientAdulte();
  const { error } = await supabase.auth.resend({ type: "signup", email: adresse, options: { emailRedirectTo: confirmation((await headers()).get("host")) } });
  if (error?.status === 429) return { erreur: t("dejaParti"), adresse };
  return { fait: true, adresse };
}

/** « Mot de passe oublié » (F01-AC29) : la même phrase, que l'adresse soit connue ou non. */
export async function demanderNouveauMotDePasse(_avant: EtatFormulaire, formulaire: FormData): Promise<EtatFormulaire> {
  const adresse = String(formulaire.get("email") ?? "").trim();
  if (!adresse.includes("@")) return { erreur: (await getTranslations("entree.erreurs"))("adresse") };
  const supabase = await clientAdulte();
  await supabase.auth.resetPasswordForEmail(adresse, { redirectTo: retourDuCompte((await headers()).get("host"), langueOuSource(await getLocale()), "/entree/confirmer") });
  return { fait: true };
}

/** Le nouveau mot de passe, choisi après le lien reçu par courriel. */
export async function choisirMotDePasse(_avant: EtatFormulaire, formulaire: FormData): Promise<EtatFormulaire> {
  const motDePasse = String(formulaire.get("password") ?? "");
  const t = await getTranslations("entree.erreurs");
  if (motDePasse.length < 8) return { erreur: t("huit") };
  if (!(await sessionDeRecuperation())) return { erreur: t("lienPerime") };
  const supabase = await clientAdulte();
  const { error } = await supabase.auth.updateUser({ password: motDePasse });
  if (error) {
    return { erreur: t(error.code === "same_password" ? "different" : "refuse") };
  }
  redirect("/");
}

/**
 * « Continuer avec Google » (F01-AC31, F14-AC02) : l'adulte choisit son compte chez Google,
 * puis revient par /entree/confirmer. Le compte de même adresse s'ouvre ; sans compte, il
 * se crée.
 */
export async function entrerAvecGoogle(): Promise<void> {
  const supabase = await clientAdulte();
  // Un compte que Google crée prend la langue de la page d'où l'on vient (F16-AC01), au retour
  const retour = retourDuCompte((await headers()).get("host"), langueOuSource(await getLocale()), "/entree/confirmer");
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    // Sur un ordinateur partagé, Google demande toujours quel compte utiliser
    options: { redirectTo: retour, queryParams: { prompt: "select_account" } },
  });
  redirect(error || !data.url ? "/entree?refus=echec" : data.url);
}

export async function seDeconnecter(): Promise<void> {
  const supabase = await clientAdulte();
  await supabase.auth.signOut({ scope: "local" });
  // On quitte l'outil pour sa page d'accueil, d'où « Se connecter » ramène à l'entrée (22 octobre 2026), dans la langue
  // du compte : `/de` pour un compte allemand, et non l'accueil anglais du domaine des langues (4 décembre 2026)
  redirect(languesOuvertes() ? cheminDansLaLangue(langueOuSource(await getLocale()), "/") : "/");
}
