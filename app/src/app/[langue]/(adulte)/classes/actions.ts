"use server";

import { contenuDuLivre } from "@/serveur/livre/contenu";
import { randomInt, randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import { revaliderPartout } from "@/langues/revalider";
import { autreIdentifiant, codePropose, codeValide, formerIdentifiant, identifiantValide, motDePasseDeLaListe, motDePassePropose } from "@/domaine/acces";
import { anneeCivileDuFuseau, fuseauValide } from "@/domaine/fuseaux";
import { estLangue, type Langue } from "@/langues/langues";
import { memePrenom, prenomEnDouble, type Personne } from "@/domaine/eleves";
import { plageValide, type Plage } from "@/domaine/horaires";
import { exigerEnseignant, type Enseignant } from "@/serveur/adulte";
import { chiffrer, dechiffrer } from "@/serveur/chiffrement";
import { classeDe } from "@/serveur/lectures";
import { phraseDeLaBase } from "@/serveur/base-traduite";

/**
 * Commandes de « Mes classes » (F01.1, F06.4). Chacune revérifie qui demande ; la base
 * refuse de son côté ce qui touche la classe d'un autre ou une classe terminée.
 */

// champ : la case que l'erreur concerne, quand ce n'est pas la première du formulaire
type Echec = { ok: false; erreur: string; champ?: "identifiant" };
type Fait<T = object> = ({ ok: true } & T) | Echec;
const echec = (erreur: string, champ?: "identifiant"): Echec => ({ ok: false, erreur, champ });
const tirer = (n: number): number => randomInt(n);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const propre = (texte: string): string => texte.trim().replace(/\s+/g, " ");

async function classeEnCours(enseignant: Enseignant, classeId: string) {
  const classe = UUID.test(classeId) ? await classeDe(enseignant, classeId) : null;
  return classe?.enCours ? classe : null;
}

// Toute la mise en page se relit : la colonne de navigation porte le nom de la classe du projet en cours (F06.5)
const rafraichir = () => revalidatePath("/", "layout");

// Les refus, dans la langue de la page
const refus = () => getTranslations("classes.erreurs");
type Refus = Awaited<ReturnType<typeof refus>>;
const dejaPris = (t: Refus, identifiant: string, langue: Langue) =>
  echec(t("dejaPris", { identifiant, autre: autreIdentifiant(identifiant, tirer, langue) }), "identifiant");

/**
 * Une classe, c'est un nom et une année. Son identifiant est celui que l'enseignant a
 * gardé ou écrit (F06-AC85) : unique entre tous les enseignants, la base le dit. Son
 * mot de passe est proposé, en mots de sa langue (F16-AC26). Sa langue est proposée dans celle de
 * l'adulte, son fuseau d'après son navigateur (F16-AC23, AC24) ; son année est civile là où le fuseau
 * le veut (F16-AC25). Sans eux, la langue de l'adulte et l'heure de son compte.
 */
export async function creerClasse(
  nom: string, anneeDebut: number, identifiant: string, langue?: string, fuseau?: string,
): Promise<Fait<{ id: string }>> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  const nomPropre = propre(nom).slice(0, 60);
  if (!nomPropre) return echec(t("nomManquant"));
  if (!Number.isInteger(anneeDebut) || anneeDebut < 2000 || anneeDebut > 2100) return echec(t("annee"));
  const choisi = formerIdentifiant(String(identifiant ?? ""));
  if (!identifiantValide(choisi)) return echec(t("identifiantMalForme"), "identifiant");
  const laLangue: Langue = estLangue(langue) ? langue : enseignant.langue;
  const leFuseau = fuseauValide(fuseau) ? fuseau : enseignant.fuseau;

  const id = randomUUID();
  const { error } = await enseignant.supabase.rpc("creer_classe", {
    p_id: id, p_nom: nomPropre, p_annee_debut: anneeDebut, p_identifiant: choisi,
    p_mot_de_passe_chiffre: chiffrer(motDePassePropose(tirer, laLangue), { sorte: "classe", id }),
    p_langue: laLangue, p_fuseau: leFuseau, p_annee_civile: anneeCivileDuFuseau(leFuseau),
  });
  if (error) return error.code === "23505" ? dejaPris(t, choisi, laLangue) : echec(t("pasCreee"));
  rafraichir();
  return { ok: true, id };
}

/**
 * Le nom de la classe, et son identifiant si l'enseignant en donne un autre (F06-AC84,
 * F06-AC85). Le mot de passe et les codes ne changent pas, et les postes où la classe
 * est ouverte le restent.
 */
export async function renommerClasse(classeId: string, nom: string, identifiant?: string): Promise<Fait<{ identifiant: string | null }>> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  const nomPropre = propre(nom).slice(0, 60);
  if (!nomPropre) return echec(t("nomManquant"));
  const classe = await classeEnCours(enseignant, classeId);
  if (!classe) return echec(t("neSeModifiePlus"));

  const choisi = identifiant === undefined ? classe.identifiant : formerIdentifiant(String(identifiant));
  if (choisi === classe.identifiant) {
    const { error } = await enseignant.supabase.from("classes").update({ nom: nomPropre }).eq("id", classeId);
    if (error) return echec(t("nomPasChange"));
    rafraichir();
    return { ok: true, identifiant: null };
  }
  if (!identifiantValide(choisi)) return echec(t("identifiantMalForme"), "identifiant");
  const { error } = await enseignant.supabase.from("classes").update({ nom: nomPropre, identifiant: choisi }).eq("id", classeId);
  if (error) return error.code === "23505" ? dejaPris(t, choisi, classe.langue) : echec(t("nomEtIdentifiant"));
  rafraichir();
  return { ok: true, identifiant: choisi };
}

/**
 * La langue et le fuseau d'une classe en cours (F16.6) : ses écrans d'élèves passent à la nouvelle langue à la
 * page suivante, ses horaires et sa fermeture de la nuit suivent le nouveau fuseau. Son année ne change pas.
 */
export async function reglerLangueEtFuseau(classeId: string, langue: string, fuseau: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!estLangue(langue) || !fuseauValide(fuseau)) return echec(t("langueEtFuseau"));
  if (!(await classeEnCours(enseignant, classeId))) return echec(t("neSeModifiePlus"));
  const { error } = await enseignant.supabase.from("classes").update({ langue, fuseau }).eq("id", classeId);
  if (error) return echec(t("langueEtFuseau"));
  rafraichir();
  return { ok: true };
}

/** Une classe sans élève ni projet se supprime ; les autres se terminent (F01.1). */
export async function supprimerClasse(classeId: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!UUID.test(classeId)) return echec(t("classeInconnue"));
  const { data, error } = await enseignant.supabase.from("classes").delete().eq("id", classeId).select("id");
  if (error || !data?.length) return echec(t("pasSupprimable"));
  rafraichir();
  return { ok: true };
}

/**
 * Supprimer une classe passée (F14-AC27) : profils, codes et inscriptions de ses élèves
 * s'effacent ; leurs textes restent, signés du prénom. Avant, la page des auteurs de chaque
 * projet de la classe est figée telle qu'elle est : le livre ne change pas.
 */
export async function supprimerClassePassee(classeId: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!UUID.test(classeId)) return echec(t("classeInconnue"));
  const { data: projets } = await enseignant.supabase.from("projets").select("id, pages_du_livre").eq("classe_id", classeId);
  for (const p of projets ?? []) {
    const contenu = await contenuDuLivre(enseignant, p.id as string);
    if (!contenu) continue;
    const { error } = await enseignant.supabase.from("projets").update({ pages_du_livre: contenu.pages }).eq("id", p.id);
    if (error) return echec(t("pasSupprimee"));
  }
  const { error } = await enseignant.supabase.rpc("supprimer_la_classe", { p_classe: classeId });
  if (error) return echec(error.code === "P0001" ? await phraseDeLaBase(error.message) : t("pasSupprimee"));
  rafraichir();
  return { ok: true };
}

/** « Terminer l'année » : l'accès de classe n'ouvre plus que « Lire », rien n'est supprimé (F01-AC18, révisé par F15-AC16). */
export async function terminerAnnee(classeId: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!UUID.test(classeId)) return echec(t("classeInconnue"));
  const { data, error } = await enseignant.supabase
    .from("classes")
    .update({ terminee_le: new Date().toISOString() })
    .eq("id", classeId)
    .is("terminee_le", null)
    .select("id");
  if (error || !data?.length) return echec(t("pasTerminee"));
  rafraichir();
  return { ok: true };
}

/** « Rouvrir la classe » : mêmes informations de classe, mêmes codes (F01-AC19). */
export async function rouvrirClasse(classeId: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!UUID.test(classeId)) return echec(t("classeInconnue"));
  const { data, error } = await enseignant.supabase.from("classes").update({ terminee_le: null }).eq("id", classeId).select("id");
  if (error || !data?.length) return echec(t("pasRouverte"));
  rafraichir();
  return { ok: true };
}

/** Le mot de passe de la classe, relu à la demande (F06-AC67, F06-AC71). */
export async function voirMotDePasse(classeId: string): Promise<Fait<{ motDePasse: string }>> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!UUID.test(classeId)) return echec(t("classeInconnue"));
  const { data } = await enseignant.supabase.from("classes_secrets").select("mot_de_passe_chiffre").eq("classe_id", classeId).maybeSingle();
  if (!data) return echec(t("motDePasseIntrouvable"));
  return { ok: true, motDePasse: dechiffrer(data.mot_de_passe_chiffre, { sorte: "classe", id: classeId }) };
}

/** Un nouveau mot de passe, proposé avant d'être confirmé, en mots de la langue de la classe (F16-AC26). */
export async function proposerMotDePasse(classeId?: string): Promise<string> {
  const enseignant = await exigerEnseignant();
  const classe = classeId && UUID.test(classeId) ? await classeDe(enseignant, classeId) : null;
  return motDePassePropose(tirer, classe?.langue ?? enseignant.langue);
}

/**
 * Remplacer le mot de passe (F06-AC68). La base ferme alors les postes où la classe
 * était ouverte (F06-AC77) ; les codes des élèves ne changent pas.
 */
export async function changerMotDePasse(classeId: string, nouveau: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  const classe = await classeEnCours(enseignant, classeId);
  if (!classe) return echec(t("neSeModifiePlus"));
  // Le mot de passe se vérifie contre la liste de sa classe (F16.6)
  if (!motDePasseDeLaListe(nouveau, classe.langue)) return echec(t("motDePasseForme"));
  const { data, error } = await enseignant.supabase
    .from("classes_secrets")
    .update({ mot_de_passe_chiffre: chiffrer(nouveau, { sorte: "classe", id: classeId }) })
    .eq("classe_id", classeId)
    .select("classe_id");
  if (error || !data?.length) return echec(t("motDePassePasChange"));
  rafraichir();
  return { ok: true };
}

/** Tous les codes de la classe : « Afficher les codes » (F06-AC71). */
export async function voirCodes(classeId: string): Promise<Fait<{ codes: Record<string, string> }>> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  // Une classe passée garde « Lire » : ses codes se relisent, sans se changer (F01-AC26, 27 novembre 2026)
  const classe = UUID.test(classeId) ? await classeDe(enseignant, classeId) : null;
  if (!classe) return echec(t("classeInconnue"));
  const ids = classe.eleves.map((e) => e.id);
  if (!ids.length) return { ok: true, codes: {} };
  const { data, error } = await enseignant.supabase.from("eleves_secrets").select("eleve_id, code_chiffre").in("eleve_id", ids);
  if (error) return echec(t("codesPasLus"));
  const codes: Record<string, string> = {};
  for (const s of data ?? []) codes[s.eleve_id] = dechiffrer(s.code_chiffre, { sorte: "code", id: s.eleve_id });
  return { ok: true, codes };
}

/** Le code d'un seul élève : sa fiche ne montre pas ceux des autres (F06-AC69, F06-AC71). */
export async function voirCode(classeId: string, eleveId: string): Promise<Fait<{ code: string }>> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  const classe = UUID.test(classeId) ? await classeDe(enseignant, classeId) : null;
  if (!classe?.eleves.some((e) => e.id === eleveId)) return echec(t("eleveInconnu"));
  const { data } = await enseignant.supabase.from("eleves_secrets").select("code_chiffre").eq("eleve_id", eleveId).maybeSingle();
  if (!data) return echec(t("codeIntrouvable"));
  return { ok: true, code: dechiffrer(data.code_chiffre, { sorte: "code", id: eleveId }) };
}

export async function proposerCode(): Promise<string> {
  await exigerEnseignant();
  return codePropose(tirer);
}

/**
 * Remplacer le code d'un élève (F06-AC24) : le nouveau vaut à sa prochaine
 * identification, sans couper sa séance en cours (F06-AC79).
 */
export async function changerCode(classeId: string, eleveId: string, code: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!codeValide(code)) return echec(t("quatreChiffres"));
  const classe = await classeEnCours(enseignant, classeId);
  if (!classe?.eleves.some((e) => e.id === eleveId)) return echec(t("eleveInconnu"));
  const { data, error } = await enseignant.supabase
    .from("eleves_secrets")
    .update({ code_chiffre: chiffrer(code, { sorte: "code", id: eleveId }) })
    .eq("eleve_id", eleveId)
    .select("eleve_id");
  if (error || !data?.length) return echec(t("codePasChange"));
  return { ok: true };
}

/** Prénom obligatoire, nom facultatif (F01.1). */
export async function modifierEleve(classeId: string, eleveId: string, prenom: string, nom: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  const prenomPropre = propre(prenom).slice(0, 40);
  const nomPropre = propre(nom).slice(0, 60);
  if (!prenomPropre) return echec(t("prenomManquant"));
  const classe = await classeEnCours(enseignant, classeId);
  if (!classe?.eleves.some((e) => e.id === eleveId)) return echec(t("eleveInconnu"));
  // Deux fois le même prénom dans la classe : le nom, ou son initiale, les distingue (F01-AC21)
  const autres = classe.eleves.filter((e) => e.id !== eleveId);
  if (!nomPropre && autres.some((a) => memePrenom(a, { prenom: prenomPropre, nom: null }))) {
    return echec(t("memePrenom", { prenom: prenomPropre }));
  }
  const { error } = await enseignant.supabase.from("eleves").update({ prenom: prenomPropre, nom: nomPropre || null }).eq("id", eleveId);
  if (error) return echec(t("nomPasChange"));
  rafraichir();
  return { ok: true };
}

/**
 * « Retirer de la classe » : fin de l'inscription (F01.1). L'élève ne figure plus au
 * choix des prénoms et son poste revient à ce choix (F06-AC78). Il perd ses chapitres dans
 * les projets de la classe ; ce qu'il écrivait encore redevient « En cours », « Pas encore
 * prise », ce qu'il a remis ou fini garde son prénom (F01-AC22, AC25).
 */
export async function retirerEleve(classeId: string, inscriptionId: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!UUID.test(inscriptionId)) return echec(t("eleveInconnu"));
  const { error } = await enseignant.supabase.rpc("retirer_eleve", { p_inscription: inscriptionId });
  if (error) return echec(error.code === "P0001" ? await phraseDeLaBase(error.message) : t("pasRetire"));
  rafraichir();
  revaliderPartout("/projet/[id]", "layout");
  return { ok: true };
}

/** « Annuler », juste après un retrait : l'élève retrouve ses chapitres, et les scènes qu'il écrivait si elles sont restées libres. */
export async function annulerRetrait(classeId: string, inscriptionId: string): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!UUID.test(inscriptionId)) return echec(t("eleveInconnu"));
  const { error } = await enseignant.supabase.rpc("annuler_retrait", { p_inscription: inscriptionId });
  if (error) return echec(error.code === "P0001" ? await phraseDeLaBase(error.message) : t("retraitPasAnnule"));
  rafraichir();
  revaliderPartout("/projet/[id]", "layout");
  return { ok: true };
}

/** Horaires : des jours cochés et une plage, d'autres pouvant s'ajouter (F06-AC27, F06-AC72). */
export async function reglerHoraires(classeId: string, limites: boolean, plages: Plage[]): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!UUID.test(classeId)) return echec(t("classeInconnue"));
  if (limites && (!plages.length || !plages.every(plageValide))) {
    return echec(t("plage"));
  }
  const { error } = await enseignant.supabase.rpc("regler_horaires", {
    p_classe: classeId,
    p_limites: limites,
    p_plages: limites ? plages.map((p) => ({ jours: [...p.jours].sort((a, b) => a - b), de: p.de, a: p.a })) : [],
  });
  if (error) return echec(t("horairesPasEnregistres"));
  rafraichir();
  return { ok: true };
}

/**
 * Inscription en lot (F01-AC10 à AC12) : les profils connus cochés sont réinscrits
 * avec leur code, les nouveaux reçoivent un profil et un code proposé. Rien n'est
 * créé avant cette confirmation (F01-AC11).
 */
export async function inscrireEleves(
  classeId: string,
  connus: string[],
  nouveaux: Personne[],
  nomsDonnes: { id: string; nom: string }[] = [],
): Promise<Fait<{ nombre: number }>> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  const classe = await classeEnCours(enseignant, classeId);
  if (!classe) return echec(t("classeFermee"));
  if (!connus.every((id) => UUID.test(id))) return echec(t("listeIllisible"));
  if (connus.length + nouveaux.length === 0) return echec(t("aucunAInscrire"));
  if (connus.length + nouveaux.length > 200) return echec(t("tropLongue"));

  const lignes = nouveaux.map((n) => ({ prenom: propre(n.prenom).slice(0, 40), nom: propre(n.nom ?? "").slice(0, 60) }));
  if (lignes.some((l) => !l.prenom)) return echec(t("chaquePrenom"));

  // Deux fois le même prénom : sans nom pour les distinguer, on n'inscrit pas (F01-AC21).
  // La règle vaut pour les nouveaux comme pour les profils connus que l'on réinscrit.
  const { data: profils } = connus.length
    ? await enseignant.supabase.from("eleves").select("id, prenom, nom").in("id", connus)
    : { data: [] as { id: string; prenom: string; nom: string | null }[] };
  const donnes = new Map(nomsDonnes.filter((n) => connus.includes(n.id)).map((n) => [n.id, propre(n.nom).slice(0, 60)]));
  const reinscrits = (profils ?? []).map((p) => ({ id: p.id, prenom: p.prenom, nom: p.nom ?? (donnes.get(p.id) || null) }));
  const double = prenomEnDouble(classe.eleves, [...reinscrits, ...lignes.map((l) => ({ prenom: l.prenom, nom: l.nom || null }))]);
  if (double) return echec(t("deuxPrenoms", { prenom: double }));

  // Le nom donné pendant la vérification à un profil qui n'en avait pas est gardé avec lui
  for (const p of profils ?? []) {
    const nom = donnes.get(p.id);
    if (!p.nom && nom) {
      const { error } = await enseignant.supabase.from("eleves").update({ nom }).eq("id", p.id).is("nom", null);
      if (error) return echec(t("pasInscrits"));
    }
  }

  const depart = classe.eleves.length + connus.length;
  const { data, error } = await enseignant.supabase.rpc("inscrire_eleves", {
    p_classe: classeId,
    p_connus: connus,
    p_nouveaux: lignes.map((l, i) => {
      const id = randomUUID();
      return { id, prenom: l.prenom, nom: l.nom || null, couleur: (depart + i) % 10, code_chiffre: chiffrer(codePropose(tirer), { sorte: "code", id }) };
    }),
  });
  if (error) return echec(t("rienCree"));
  rafraichir();
  return { ok: true, nombre: typeof data === "number" ? data : connus.length + lignes.length };
}

/** La bibliothèque dans « Lire » (F15-AC20) : l'enseignant l'éteint ou la rallume, classe terminée comprise. */
export async function reglerBibliotheque(classeId: string, oui: boolean): Promise<Fait> {
  const [enseignant, t] = await Promise.all([exigerEnseignant(), refus()]);
  if (!UUID.test(classeId) || typeof oui !== "boolean") return echec(t("introuvable"));
  const { data, error } = await enseignant.supabase.from("classes").update({ bibliotheque_dans_lire: oui }).eq("id", classeId).select("id");
  if (error || !data?.length) return echec(t("reglagePasEnregistre"));
  revaliderPartout(`/classes/${classeId}`);
  return { ok: true };
}
