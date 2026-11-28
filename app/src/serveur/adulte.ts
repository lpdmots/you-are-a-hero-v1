import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { lireReglagesIa, type ReglagesIa } from "@/domaine/aides-ia";
import { FUSEAU_PAR_DEFAUT } from "@/langues/formats";
import { langueOuSource, type Langue } from "@/langues/langues";
import { estPapier, type Papier } from "@/domaine/papier";
import { clientAdulte, clientService } from "./supabase";

export type Enseignant = {
  id: string;
  courriel: string | null;
  nomAffiche: string | null;
  dernierProjetId: string | null;
  aidesMasquees: string[];
  /** Réglages des aides IA, valables pour tous ses projets (F13) */
  reglagesIa: ReglagesIa;
  /** Son solde d'étoiles (F14) ; null pour le compte du porteur, qui n'en a pas */
  etoiles: number | null;
  /** Le compte du porteur : ni solde ni limite, et l'administration (F14) */
  createur: boolean;
  /** Sa langue (F16.1) : ses écrans et ses courriels */
  langue: Langue;
  /** Son papier (F16-AC17) ; null tant qu'il ne l'a pas choisi, le navigateur le propose alors */
  papier: Papier | null;
  /** Son fuseau (F16.6), pris de son navigateur : ses quotas du jour et du mois, ses dates */
  fuseau: string;
  supabase: SupabaseClient;
};

/** L'adulte connecté, ou null. Le jeton est vérifié, jamais seulement lu dans le cookie. */
export const enseignantCourant = cache(async (): Promise<Enseignant | null> => {
  const supabase = await clientAdulte();
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (error || !claims?.sub || claims.role !== "authenticated" || claims.is_anonymous) return null;
  const { data: ligne } = await supabase
    .from("enseignants")
    .select("id, nom_affiche, dernier_projet_id, aides_masquees, reglages_ia, etoiles, createur, vu_le, langue, papier, fuseau")
    .eq("id", claims.sub)
    .maybeSingle();
  if (!ligne) return null;
  // Le passage du jour, noté une fois : un compte actif n'est jamais pris pour inactif (F14-AC29)
  if (!ligne.vu_le || Date.parse(ligne.vu_le) < Date.now() - 86_400_000) {
    await clientService().from("enseignants").update({ vu_le: new Date().toISOString() }).eq("id", ligne.id);
  }
  return {
    id: ligne.id,
    courriel: typeof claims.email === "string" ? claims.email : null,
    nomAffiche: ligne.nom_affiche,
    dernierProjetId: ligne.dernier_projet_id,
    aidesMasquees: ligne.aides_masquees ?? [],
    reglagesIa: lireReglagesIa(ligne.reglages_ia),
    etoiles: ligne.createur ? null : ligne.etoiles,
    createur: ligne.createur === true,
    langue: langueOuSource(ligne.langue),
    papier: estPapier(ligne.papier) ? ligne.papier : null,
    fuseau: typeof ligne.fuseau === "string" && ligne.fuseau ? ligne.fuseau : FUSEAU_PAR_DEFAUT,
    supabase,
  };
});

/** Toute page et toute action de l'espace adulte commence ici (F01-AC28). */
export async function exigerEnseignant(): Promise<Enseignant> {
  const enseignant = await enseignantCourant();
  if (!enseignant) redirect("/entree");
  return enseignant;
}

/**
 * Le compte a-t-il déjà utilisé une aide IA ? Un appel réussi au journal (F14-AC70). Un journal
 * illisible vaut « oui » : l'invitation à la vidéo ne s'affiche jamais à tort.
 */
export async function aUtiliseUneAide(enseignant: Enseignant): Promise<boolean> {
  const { data, error } = await enseignant.supabase.from("appels_ia").select("id").eq("enseignant_id", enseignant.id).eq("issue", "reussi").limit(1);
  return !!error || !!data?.length;
}

/** Ce que lisent les élèves quand l'adulte n'a pas écrit de nom, dans la langue de la classe (F16.6). */
const ENSEIGNANT_SANS_NOM: Record<Langue, string> = {
  fr: "ton enseignant(e)",
  en: "your teacher",
  de: "deine Lehrkraft",
  es: "tu docente",
  it: "il tuo insegnante",
};

/** Nom que lisent les élèves (F01-AC13), dans la langue de leur classe. */
export const nomPourLesEleves = (nomAffiche: string | null | undefined, langue: Langue = "fr"): string =>
  nomAffiche?.trim() || ENSEIGNANT_SANS_NOM[langue];

/**
 * La session vient-elle du lien « Mot de passe oublié » ? Le mot de passe ne se choisit
 * que là : une session laissée ouverte sur un poste ne suffit pas à le changer.
 */
export async function sessionDeRecuperation(): Promise<boolean> {
  const supabase = await clientAdulte();
  const { data } = await supabase.auth.getClaims();
  const methodes = (data?.claims?.amr ?? []) as ({ method?: string } | string)[];
  return !!data?.claims?.sub && methodes.some((m) => (typeof m === "string" ? m : m.method) === "recovery");
}
