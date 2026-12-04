"use server";

import { revalidatePath } from "next/cache";
import type { Langue } from "@/langues/langues";
import { revaliderPartout } from "@/langues/revalider";
import { redirect } from "next/navigation";
import { choisirPourLAccueil, echangerLesLivres } from "@/serveur/accueil";
import { LANGUES_DES_MOTS, accepterLImage, changerLesMots, refuserLImage, retirerDeLaBibliotheque } from "@/serveur/bibliotheque";
import { estUuid } from "@/serveur/recit";
import { exigerLePorteur, offrirDesEtoiles, offrirUnPass, partageDuLien, reglerLeLivrePayant, reglerLeLivrePayantHorsDuFrancais, reglerLeMarchand, reglerLePaiement, retirerLePartage } from "@/serveur/administration";

/**
 * Les gestes de l'administration (F14-AC22 à AC25). Chacun revérifie que c'est le porteur : un
 * autre compte reçoit la réponse d'une page qui n'existe pas, comme pour les pages.
 */

export async function basculerLePaiement(ouvert: boolean): Promise<void> {
  await exigerLePorteur();
  await reglerLePaiement(ouvert);
  revalidatePath("/", "layout");
}

export async function basculerLeLivrePayant(payant: boolean): Promise<void> {
  await exigerLePorteur();
  await reglerLeLivrePayant(payant);
  revalidatePath("/", "layout");
}

export async function basculerLeLivrePayantHorsDuFrancais(payant: boolean): Promise<void> {
  await exigerLePorteur();
  await reglerLeLivrePayantHorsDuFrancais(payant);
  revalidatePath("/", "layout");
}

export async function basculerLeMarchand(ouvert: boolean): Promise<void> {
  await exigerLePorteur();
  await reglerLeMarchand(ouvert);
  revalidatePath("/", "layout");
}

export async function offrirEtoiles(compteId: string, formulaire: FormData): Promise<void> {
  await exigerLePorteur();
  if (!estUuid(compteId)) return;
  const nombre = Number(formulaire.get("nombre"));
  const ok = await offrirDesEtoiles(compteId, nombre, String(formulaire.get("note") ?? ""));
  revaliderPartout(`/admin/compte/${compteId}`);
  redirect(`/admin/compte/${compteId}?fait=${ok ? "etoiles" : "refus"}`);
}

export async function offrirPass(compteId: string, formulaire: FormData): Promise<void> {
  await exigerLePorteur();
  const projet = String(formulaire.get("projet") ?? "");
  if (!estUuid(compteId) || !estUuid(projet)) return;
  const ok = await offrirUnPass(projet);
  revaliderPartout(`/admin/compte/${compteId}`);
  redirect(`/admin/compte/${compteId}?fait=${ok ? "pass" : "refus"}`);
}

export async function chercherLePartage(formulaire: FormData): Promise<void> {
  await exigerLePorteur();
  const lien = String(formulaire.get("lien") ?? "").trim().slice(0, 300);
  const trouve = await partageDuLien(lien);
  redirect(trouve ? `/admin?partage=${trouve.code}` : `/admin?partage=introuvable`);
}

export async function retirerPartage(projetId: string, retour: string): Promise<void> {
  await exigerLePorteur();
  if (!estUuid(projetId)) return;
  const r = await retirerLePartage(projetId);
  revaliderPartout("/admin", "layout");
  const ici = retour.startsWith("/admin") ? retour.split("?")[0] : "/admin";
  redirect(`${ici}?fait=${r.ok ? (r.courriel ? "retire" : "retire-sans-courriel") : "refus"}`);
}

// ——— La bibliothèque d'images (F10.1, 21 octobre 2026) ———

export async function accepterPourLaBibliotheque(imageId: string): Promise<void> {
  const porteur = await exigerLePorteur();
  const r = await accepterLImage(porteur, imageId);
  revaliderPartout("/admin", "layout");
  redirect(`/admin/bibliotheque?fait=${r.ok ? (r.sansMots ? "acceptee-sans-mots" : "acceptee") : "refus"}`);
}

export async function refuserPourLaBibliotheque(imageId: string): Promise<void> {
  await exigerLePorteur();
  const ok = await refuserLImage(imageId);
  revaliderPartout("/admin", "layout");
  redirect(`/admin/bibliotheque?fait=${ok ? "refusee" : "refus"}`);
}

export async function retirerDeLaBibliothequeAdmin(id: string): Promise<void> {
  await exigerLePorteur();
  const ok = await retirerDeLaBibliotheque(id);
  revaliderPartout("/admin", "layout");
  redirect(`/admin/bibliotheque?fait=${ok ? "retiree" : "refus"}`);
}

export async function changerLesMotsAdmin(id: string, formulaire: FormData): Promise<void> {
  await exigerLePorteur();
  const ok = await changerLesMots(id, Object.fromEntries(LANGUES_DES_MOTS.map((l) => [l, String(formulaire.get(`mots-${l}`) ?? "")])) as Record<Langue, string>);
  revaliderPartout("/admin/bibliotheque");
  redirect(`/admin/bibliotheque?fait=${ok ? "mots" : "refus"}`);
}

// ——— Les livres de l'accueil (F14-AC40, 23 octobre 2026 ; parmi les livres de la bibliothèque, F15-AC19) ———

export async function choisirPourLAccueilAdmin(projet: string, oui: boolean): Promise<void> {
  await exigerLePorteur();
  const r = await choisirPourLAccueil(projet, oui);
  revalidatePath("/", "layout");
  redirect(`/admin?fait=${r === "fait" ? (oui ? "accueil-pose" : "accueil-retire") : r === "plein" ? "accueil-plein" : "refus"}#adm-accueil`);
}

export async function echangerLesLivresAdmin(langue: Langue): Promise<void> {
  await exigerLePorteur();
  const ok = await echangerLesLivres(langue);
  revalidatePath("/", "layout");
  redirect(`/admin?fait=${ok ? "accueil-ordre" : "refus"}#adm-accueil`);
}
