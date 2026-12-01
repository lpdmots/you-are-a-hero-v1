import "server-only";
import { createHash } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Enseignant } from "./adulte";
import { empreinteDuPoste } from "./poste";
import { estUuid } from "./recit";
import { clientService } from "./supabase";
import {
  ciblesDe, controlerTexte, enMots, estAuto, estChoix, estLiaison, estRenvoi, horsRetouches, nettoyerTexte, renvoisDe,
  type BlocPose, type Choix, type ChoixRelie, type Droits, type DuPlan, type Enregistrement, type Liaison, type Motif, type Retouche, type SceneDuPlan, type Texte,
} from "@/domaine/copie";
import { melangeInitial, numeroter, type Numeros, type PlanNumerote } from "@/domaine/numeros";
import type { Voisines } from "@/composants/copie/contexte";
import { estEtat } from "@/domaine/etats";

/**
 * Le texte d'une scène : ce qu'on en lit et comment il s'enregistre (F08.1, F08.2). Le
 * navigateur n'écrit jamais dans la base : le serveur nettoie ce qu'il reçoit, puis la
 * base compare les versions et écrit, d'un seul tenant.
 */

/** Copie de récupération : à l'écran, « texte gardé à part ». */
export type CopieGardee = {
  id: string;
  /** « refus » : née d'un enregistrement refusé ; « ancien » : sortie de la scène par un échange */
  sorte: "refus" | "ancien";
  /** L'élève dont c'est le texte ; personne pour l'adulte et pour un ancien texte */
  eleveId: string | null;
  gardeLe: string;
  texte: Texte;
};

export type TexteDeScene = { texte: Texte; version: number; copies: CopieGardee[] };

/**
 * Ce que le plan a retouché à l'insu de la page (F08-AC44) : des phrases de choix et des liens cachés,
 * que la page pose, retire ou remplace.
 */
const duPlan = (r: { ajoute?: unknown; retire?: unknown; relie?: unknown; pose?: unknown }): DuPlan | undefined => {
  const ajoute = (nettoyerTexte(Array.isArray(r.ajoute) ? r.ajoute : []) ?? []).filter((b): b is Choix | Liaison => estChoix(b) || estLiaison(b));
  const retire = Array.isArray(r.retire) ? r.retire.filter((id): id is string => typeof id === "string" && estUuid(id)) : [];
  // Les choix que le plan a reliés (F03-AC67) : la page pose leur destination, à leur place
  const relie = (Array.isArray(r.relie) ? r.relie : []).flatMap((x: unknown): ChoixRelie[] => {
    const { id, cible } = (x ?? {}) as { id?: unknown; cible?: unknown };
    return typeof id === "string" && estUuid(id) && (cible === null || (typeof cible === "string" && estUuid(cible))) ? [{ id, cible }] : [];
  });
  // Les phrases que le plan a posées (F03-AC75) : la page met chacune à la place de la sienne
  const pose = (Array.isArray(r.pose) ? r.pose : []).flatMap((x: unknown): BlocPose[] => {
    const { bloc, apres, avant } = (x ?? {}) as { bloc?: unknown; apres?: unknown; avant?: unknown };
    const [phrase] = (nettoyerTexte([bloc]) ?? []).filter(estChoix);
    const voisin = (v: unknown): string | null => (typeof v === "string" && estUuid(v) ? v : null);
    return phrase ? [{ bloc: phrase, apres: voisin(apres), avant: voisin(avant) }] : [];
  });
  if (!ajoute.length && !retire.length && !relie.length && !pose.length) return undefined;
  return { ajoute, retire, ...(relie.length ? { relie } : {}), ...(pose.length ? { pose } : {}) };
};

const resultat = (data: unknown): Enregistrement => {
  const r = (data ?? {}) as { etat?: string; version?: number; motif?: Motif; dernier?: boolean; ajoute?: unknown; retire?: unknown; relie?: unknown; pose?: unknown };
  if (r.etat === "enregistre" && typeof r.version === "number") {
    const plan = duPlan(r);
    return plan ? { etat: "enregistre", version: r.version, dernier: r.dernier, duPlan: plan } : { etat: "enregistre", version: r.version, dernier: r.dernier };
  }
  if (r.etat === "garde") return { etat: "garde", motif: r.motif ?? "conflit", version: r.version, dernier: r.dernier };
  if (r.etat === "ferme") return { etat: "ferme" };
  return { etat: "refuse", motif: r.motif, version: r.version, dernier: r.dernier };
};

/** Le texte d'une scène de l'adulte, avec ce qui est gardé à part pour elle (F08-AC06). */
export async function texteDeScene(e: Enseignant, sceneId: string): Promise<TexteDeScene | null> {
  if (!estUuid(sceneId)) return null;
  const [scene, copies] = await Promise.all([
    e.supabase.from("scenes").select("texte, version").eq("id", sceneId).maybeSingle(),
    e.supabase
      .from("copies_recuperation")
      .select("id, sorte, eleve_id, garde_le, texte")
      .eq("scene_id", sceneId)
      .is("retire_le", null)
      .order("garde_le"),
  ]);
  if (scene.error || copies.error) throw new Error(`Texte de la scène illisible : ${(scene.error ?? copies.error)!.message}`);
  if (!scene.data) return null;
  return {
    texte: (scene.data.texte ?? []) as Texte,
    version: scene.data.version as number,
    copies: ((copies.data ?? []) as { id: string; sorte: "refus" | "ancien"; eleve_id: string | null; garde_le: string; texte: Texte }[]).map((c) => ({
      id: c.id, sorte: c.sorte, eleveId: c.eleve_id, gardeLe: c.garde_le, texte: c.texte,
    })),
  };
}

/** Une identité tirée d'une autre, toujours la même pour une scène donnée : le texte ne change pas d'un enregistrement à l'autre. */
const identiteDerivee = (id: string, sceneId: string): string => {
  const h = createHash("sha256").update(`${sceneId}:${id}`).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
};

/**
 * Un même choix ne figure jamais dans deux scènes (F05.2). Coupé ici, collé ailleurs, puis
 * le couper annulé : le choix revenu porte une identité déjà prise par l'autre scène. Il
 * devient alors un autre choix, de même contenu.
 */
export async function sansIdentitePrise(base: SupabaseClient, sceneId: string, texte: Texte): Promise<Texte> {
  const ids = texte.flatMap((b) => renvoisDe(b).map((r) => r.id));
  if (ids.length === 0) return texte;
  const { data, error } = await base.from("liens").select("renvoi_id").in("renvoi_id", ids).neq("scene_id", sceneId);
  if (error) throw new Error(`Enregistrement impossible : ${error.message}`);
  const prises = new Set(((data ?? []) as { renvoi_id: string }[]).map((l) => l.renvoi_id));
  if (prises.size === 0) return texte;
  return texte.map((b) => {
    if (b.type !== "choix") return b;
    if (estAuto(b)) return prises.has(b.id) ? { ...b, id: identiteDerivee(b.id, sceneId) } : b;
    return { ...b, children: b.children.map((x) => (estRenvoi(x) && prises.has(x.id) ? { ...x, id: identiteDerivee(x.id, sceneId) } : x)) };
  });
}

/** L'adulte enregistre le texte d'une de ses scènes. */
export async function enregistrerPourAdulte(e: Enseignant, sceneId: string, version: number, brut: unknown): Promise<Enregistrement> {
  const propre = nettoyerTexte(brut);
  if (!estUuid(sceneId) || !Number.isInteger(version) || !propre) return { etat: "refuse", motif: "controle" };
  let texte = await sansIdentitePrise(e.supabase, sceneId, propre);
  let { data, error } = await e.supabase.rpc("enregistrer_texte", { p_scene: sceneId, p_version: version, p_texte: texte });
  // Une image de plus que le livre gratuit n'en permet, venue d'un collage : le texte s'enregistre
  // sans elle, plutôt que de rester en attente (F14-AC14). La copie ne l'ouvre pas d'elle-même.
  if (error?.code === "LIM02") {
    const { data: avant } = await e.supabase.from("scenes").select("texte").eq("id", sceneId).maybeSingle();
    texte = sansNouvellesImages(texte, (avant?.texte as Texte | null) ?? []);
    ({ data, error } = await e.supabase.rpc("enregistrer_texte", { p_scene: sceneId, p_version: version, p_texte: texte }));
  }
  if (error) throw new Error(`Enregistrement impossible : ${error.message}`);
  const fait = resultat(data);
  // Un premier renvoi vient d'être enregistré : son numéro doit s'afficher, l'ordre du livre s'établit (F05-AC34)
  if (fait.etat === "enregistre" && ciblesDe(texte).length) await assurerOrdreDeLaScene(e.supabase, sceneId);
  return nommerLesScenesDuPlan(e.supabase, fait, null);
}

/**
 * Les choix venus du plan mènent à des scènes que la page ouverte ne connaît pas toujours :
 * la réponse les nomme. `chapitreId` : pour un élève, seulement celles du chapitre où il écrit,
 * les seules qu'un geste du plan relie et qu'il peut lire.
 */
async function nommerLesScenesDuPlan(base: SupabaseClient, fait: Enregistrement, chapitreId: string | null): Promise<Enregistrement> {
  if (fait.etat !== "enregistre" || !fait.duPlan) return fait;
  const cibles = [...new Set([
    ...ciblesDe(fait.duPlan.ajoute), ...ciblesDe((fait.duPlan.pose ?? []).map((p) => p.bloc)), ...(fait.duPlan.relie ?? []).flatMap((r) => (r.cible ? [r.cible] : [])),
  ])];
  if (cibles.length === 0) return fait;
  let demande = base.from("scenes").select("id, reference, titre, chapitre_id").in("id", cibles).is("supprime_le", null);
  if (chapitreId) demande = demande.eq("chapitre_id", chapitreId);
  const { data } = await demande;
  const scenes: SceneDuPlan[] = ((data ?? []) as { id: string; reference: number; titre: string | null; chapitre_id: string }[]).map((s) => ({
    id: s.id, reference: s.reference, titre: s.titre, chapitreId: s.chapitre_id,
  }));
  return { ...fait, duPlan: { ...fait.duPlan, scenes } };
}

/**
 * Ajout venu du plan (F08.1, F08-AC44) : depuis « Chemins », l'adulte pose des phrases de choix
 * à la fin du texte d'une scène, en retire, ou en met une à la place de celle qui porte son identité
 * (`pose`, F03-AC72 à AC75), sans l'ouvrir ; un lien caché s'ajoute et se retire de même. La base note
 * la retouche : celui qui écrit la scène au même moment n'est pas arrêté, son enregistrement suivant
 * la reprend. Rend la version de la scène ; la base refuse en français ce qui n'est pas permis.
 */
export async function retoucherDepuisLePlan(
  e: Enseignant, sceneId: string,
  { ajoute = [], retire = [], pose = [] }: {
    ajoute?: (Choix | Liaison)[]; retire?: string[];
    /** `present` : la phrase doit encore être dans la scène — on la modifie ; sans lui, elle y revient si elle n'y est plus */
    pose?: (BlocPose & { present?: boolean })[];
  },
): Promise<{ ok: true; version: number } | { ok: false; erreur: { code?: string; message: string } | null }> {
  if (!estUuid(sceneId) || !retire.every(estUuid)) return { ok: false, erreur: null };
  // Les blocs posés passent par le même nettoyage que ceux d'une copie : la page qui écrit la
  // scène les renverra à l'identique
  const blocs = (nettoyerTexte(ajoute) ?? []).filter((b) => estChoix(b) || estLiaison(b));
  const phrases = (nettoyerTexte(pose.map((p) => p.bloc)) ?? []).filter(estChoix);
  if (blocs.length !== ajoute.length || phrases.length !== pose.length) return { ok: false, erreur: null };
  const voisin = (v: string | null): string | null => (v && estUuid(v) ? v : null);
  const { data, error } = await e.supabase.rpc("retoucher_depuis_le_plan", {
    p_scene: sceneId, p_ajoute: blocs, p_retire: retire,
    p_pose: pose.map((p, i) => ({ bloc: phrases[i], apres: voisin(p.apres), avant: voisin(p.avant), ...(p.present ? { present: true } : {}) })),
  });
  if (error) return { ok: false, erreur: error };
  // Un premier renvoi vient d'être posé : l'ordre du livre s'établit, comme pour un choix écrit dans la scène (F05-AC34)
  if (ciblesDe([...blocs, ...phrases]).length) await assurerOrdreDeLaScene(e.supabase, sceneId);
  return { ok: true, version: (data as { version: number }).version };
}

/** Le texte sans les images qu'il pose et que l'ancien ne posait pas, en bloc ou sur la ligne. */
function sansNouvellesImages(texte: Texte, avant: Texte): Texte {
  const deja = new Set<string>();
  const relever = (n: unknown) => {
    if (!n || typeof n !== "object") return;
    const o = n as { type?: string; image?: string; children?: unknown[] };
    if ((o.type === "image" || o.type === "image-ligne") && o.image) deja.add(o.image);
    o.children?.forEach(relever);
  };
  avant.forEach(relever);
  const garder = (n: unknown): boolean => {
    const o = n as { type?: string; image?: string };
    return !((o?.type === "image" || o?.type === "image-ligne") && !deja.has(o.image ?? ""));
  };
  const nettoyer = (n: unknown): unknown => {
    const o = n as { children?: unknown[] };
    if (!o || typeof o !== "object" || !Array.isArray(o.children)) return n;
    const enfants = o.children.filter(garder).map(nettoyer);
    return { ...o, children: enfants.length ? enfants : [{ text: "" }] };
  };
  return texte.filter(garder).map(nettoyer) as Texte;
}

/**
 * Un élève enregistre le texte d'une scène qu'il a ouverte pour écrire. Le poste est
 * reconnu par son cookie, même si l'accès vient de se fermer : le dernier enregistrement
 * est accepté une fois (F06-AC29).
 */
export async function enregistrerPourEleve(ecritureId: string, version: number, brut: unknown): Promise<Enregistrement> {
  const jeton = await empreinteDuPoste();
  if (!jeton || !estUuid(ecritureId) || !Number.isInteger(version)) return { etat: "ferme" };
  const service = clientService();
  const { data: ouverte, error: illisible } = await service.rpc("ecriture_lire", { p_ecriture: ecritureId, p_jeton_hash: jeton });
  if (illisible) throw new Error(`Enregistrement impossible : ${illisible.message}`);
  if (!ouverte) return { etat: "ferme" };
  const propre = nettoyerTexte(brut);
  // Un texte que l'application ne reconnaît pas n'entre pas dans la scène ; rien ne s'en garde
  if (!propre) return { etat: "refuse", motif: "controle" };
  const texte = await sansIdentitePrise(service, (ouverte as { scene: string }).scene, propre);
  // Ce que l'élève a le droit de changer se contrôle ici, sur le texte enregistré : choix,
  // raccords, blocs préparés (F05-AC32, F06-AC13). Un texte refusé est gardé à part (F08.2).
  const o = ouverte as {
    scene: string; chapitre: string; texte: Texte; profil: "propositions" | "organisation" | null; scenes_du_chapitre: string[]; images_vues: string[] | null;
    retouches?: Retouche[] | null;
  };
  const droits: Droits = { role: "eleve", profil: o.profil ?? "propositions", scenesDuChapitre: new Set(o.scenes_du_chapitre ?? []) };
  // Ce que le plan a retouché à l'insu de la page n'est pas le fait de l'élève : hors du contrôle (F08-AC44)
  const compare = horsRetouches(vuParUnEleve(o.texte ?? []), texte, o.retouches ?? [], version);
  const refus = controlerTexte(compare.avant, compare.apres, droits, o.images_vues ?? []);
  const { data, error } = await service.rpc("ecriture_enregistrer", {
    p_ecriture: ecritureId, p_jeton_hash: jeton, p_version: version, p_texte: texte, p_refus: refus ? "controle" : null,
  });
  if (error) throw new Error(`Enregistrement impossible : ${error.message}`);
  const fait = resultat(data);
  if (fait.etat === "enregistre" && ciblesDe(texte).length) await assurerOrdreDeLaScene(service, o.scene);
  return nommerLesScenesDuPlan(service, fait, o.chapitre);
}

/** Le texte tel qu'un élève le reçoit : sans les notes de l'enseignant, que la base ne lui envoie pas. */
export const vuParUnEleve = (texte: Texte): Texte => texte.filter((b) => (b as { type: string }).type !== "note");

// ——— Ordre du livre et numéros (F11.5) ———

type LigneOrdre = { id: string; chapitre_id: string; hors_livre: boolean; rang: number; rang_livre: number | null; numero_fixe: number | null; cree_le: string };

/** La structure que lit la numérotation, pour l'adulte ou pour le serveur. */
export async function structure(base: SupabaseClient, projetId: string): Promise<{ plan: PlanNumerote; etabli: boolean; aChoix: boolean } | null> {
  const [projet, parties, chapitres, scenes] = await Promise.all([
    base.from("projets").select("recit, depart_scene_id, ordre_etabli_le").eq("id", projetId).maybeSingle(),
    base.from("parties").select("id, rang, cree_le, groupe_avec_precedente, ouverture_scene_id").eq("projet_id", projetId).is("supprime_le", null),
    base.from("chapitres").select("id, partie_id, rang, cree_le, hors_livre").eq("projet_id", projetId).is("supprime_le", null),
    base.from("scenes").select("id, chapitre_id, hors_livre, rang, rang_livre, numero_fixe, cree_le").eq("projet_id", projetId).is("supprime_le", null),
  ]);
  const erreur = projet.error ?? parties.error ?? chapitres.error ?? scenes.error;
  if (erreur) throw new Error(`Ordre du livre illisible : ${erreur.message}`);
  if (!projet.data) return null;
  const parRang = <T extends { rang: number; cree_le: string }>(a: T, b: T) => a.rang - b.rang || a.cree_le.localeCompare(b.cree_le);
  const lesScenes = ((scenes.data ?? []) as LigneOrdre[]).sort(parRang);
  const lesChapitres = ((chapitres.data ?? []) as { id: string; partie_id: string; rang: number; cree_le: string; hors_livre: boolean }[]).sort(parRang);
  const lesParties = ((parties.data ?? []) as { id: string; rang: number; cree_le: string; groupe_avec_precedente: boolean; ouverture_scene_id: string | null }[]).sort(parRang);
  return {
    etabli: projet.data.ordre_etabli_le !== null,
    aChoix: projet.data.recit === "choix",
    plan: {
      departSceneId: projet.data.depart_scene_id as string | null,
      parties: lesParties.map((p) => ({
        id: p.id, groupeAvecPrecedente: p.groupe_avec_precedente, ouvertureSceneId: p.ouverture_scene_id,
        chapitres: lesChapitres.filter((c) => c.partie_id === p.id).map((c) => ({
          horsLivre: c.hors_livre,
          scenes: lesScenes.filter((s) => s.chapitre_id === c.id).map((s) => ({ id: s.id, horsLivre: s.hors_livre, rangLivre: s.rang_livre, numeroFixe: s.numero_fixe })),
        })),
      })),
    },
  };
}

/**
 * Établit l'ordre du livre s'il ne l'est pas encore : les scènes de chaque partie sont
 * mélangées, une fois, puis l'ordre est gardé (F11-AC16, AC19). Les destinations d'un même
 * choix ne sont pas mises côte à côte, autant que possible.
 */
export async function assurerOrdre(base: SupabaseClient, projetId: string): Promise<void> {
  const lu = await structure(base, projetId);
  if (!lu || lu.etabli || !lu.aChoix) return;
  const { data: liens } = await base.from("liens").select("scene_id, cible_id").eq("projet_id", projetId);
  const parOrigine = new Map<string, string[]>();
  for (const l of (liens ?? []) as { scene_id: string; cible_id: string | null }[]) {
    if (l.cible_id) parOrigine.set(l.scene_id, [...(parOrigine.get(l.scene_id) ?? []), l.cible_id]);
  }
  const rangs = melangeInitial(lu.plan, [...parOrigine.values()]);
  const { error } = await base.rpc("etablir_ordre", { p_projet: projetId, p_rangs: Object.fromEntries(rangs) });
  if (error) throw new Error(`L'ordre du livre n'a pas pu être établi : ${error.message}`);
}

async function assurerOrdreDeLaScene(base: SupabaseClient, sceneId: string): Promise<void> {
  const { data } = await base.from("scenes").select("projet_id").eq("id", sceneId).maybeSingle();
  if (data?.projet_id) await assurerOrdre(base, data.projet_id as string);
}

/** Les numéros du livre, relus dans la base. */
export async function numerosDuProjet(base: SupabaseClient, projetId: string): Promise<Numeros | null> {
  const lu = await structure(base, projetId);
  return lu?.aChoix ? numeroter(lu.plan) : null;
}

/**
 * Les scènes voisines d'une scène (F04.3), pour l'adulte comme pour le poste d'un élève :
 * la base ne rend de chacune que ce que la personne peut lire.
 */
export async function voisinesDe(base: SupabaseClient, sceneId: string): Promise<Voisines> {
  const { data, error } = await base.rpc("voisines_de_la_scene", { p_scene: sceneId });
  if (error) throw new Error(`Scènes voisines illisibles : ${error.message}`);
  const voisines: Voisines = { avant: [], apres: [] };
  type Ligne = {
    sens: "avant" | "apres"; scene_id: string; reference: number | null; titre: string | null; chapitre: string; lisible: boolean; vide: boolean; cache: boolean;
    libelle: string; extrait: unknown; phrase: unknown; suite: boolean;
  };
  const lignes = (data ?? []) as Ligne[];
  const lisibles = lignes.filter((l) => l.lisible).map((l) => l.scene_id);
  const { data: etats } = lisibles.length ? await base.from("scenes").select("id, etat").in("id", lisibles) : { data: [] };
  const etatDe = new Map(((etats ?? []) as { id: string; etat: string }[]).map((s) => [s.id, s.etat]));
  for (const l of lignes) {
    const etat = etatDe.get(l.scene_id);
    const [extrait] = l.extrait ? (nettoyerTexte([l.extrait]) ?? []) : [];
    const [phrase] = l.phrase ? (nettoyerTexte([l.phrase]) ?? []) : [];
    voisines[l.sens === "avant" ? "avant" : "apres"].push({
      id: l.scene_id, reference: l.reference, titre: l.titre, chapitre: l.chapitre, lisible: l.lisible, vide: l.vide, etat: estEtat(etat) ? etat : "cours", cache: l.cache, libelle: l.libelle ?? "",
      extrait: extrait?.type === "p" ? extrait : null, phrase: phrase?.type === "choix" ? phrase : null, suite: !!l.suite,
    });
  }
  return voisines;
}

export type Trouvee = { id: string; extrait: string };

/**
 * Recherche d'une destination dans les textes du projet (F05-AC01) : les scènes dont le
 * texte contient tous les mots, avec le passage trouvé. Les notes de l'adulte en font partie.
 */
export async function chercherDansLesTextes(e: Enseignant, projetId: string, demande: string): Promise<Trouvee[]> {
  if (!estUuid(projetId)) return [];
  const sansAccent = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const mots = sansAccent(demande).split(/\s+/).filter(Boolean).slice(0, 8);
  if (mots.length === 0) return [];
  const { data, error } = await e.supabase.from("scenes").select("id, texte").eq("projet_id", projetId).is("supprime_le", null);
  if (error) throw new Error(`Recherche impossible : ${error.message}`);
  return ((data ?? []) as { id: string; texte: Texte }[]).flatMap((s) => {
    const clair = enMots(s.texte ?? []).replace(/\s+/g, " ");
    const cle = sansAccent(clair);
    if (!mots.every((m) => cle.includes(m))) return [];
    // L'extrait se coupe entre deux mots, jamais dedans
    let ou = Math.max(0, cle.indexOf(mots[0]) - 40);
    while (ou > 0 && clair[ou - 1] !== " ") ou -= 1;
    let fin = Math.min(clair.length, ou + 140);
    while (fin < clair.length && fin > ou + 100 && clair[fin] !== " ") fin -= 1;
    return [{ id: s.id, extrait: `${ou > 0 ? "… " : ""}${clair.slice(ou, fin).trim()}${fin < clair.length ? " …" : ""}` }];
  });
}

export type VersionPrecedente = {
  id: string;
  /** « avant » : gardée avant les modifications d'une personne ; « remplace » : sortie de la scène par un échange */
  sorte: "avant" | "remplace";
  eleveId: string | null;
  deLAdulte: boolean;
  jour: string;
  creeLe: string;
  texte: Texte;
};

/** Les versions précédentes d'une scène, les plus récentes d'abord (F08-AC40). L'adulte seul les lit. */
export async function versionsPrecedentes(e: Enseignant, sceneId: string): Promise<VersionPrecedente[]> {
  if (!estUuid(sceneId)) return [];
  const { data, error } = await e.supabase
    .from("versions_precedentes")
    .select("id, sorte, eleve_id, de_l_adulte, jour, cree_le, texte")
    .eq("scene_id", sceneId)
    .order("cree_le", { ascending: false });
  if (error) throw new Error(`Versions précédentes illisibles : ${error.message}`);
  return ((data ?? []) as { id: string; sorte: "avant" | "remplace"; eleve_id: string | null; de_l_adulte: boolean; jour: string; cree_le: string; texte: Texte }[]).map(
    (v) => ({ id: v.id, sorte: v.sorte, eleveId: v.eleve_id, deLAdulte: v.de_l_adulte, jour: v.jour, creeLe: v.cree_le, texte: v.texte }),
  );
}

export type RappelTextes = {
  sceneId: string; reference: number; titre: string | null; nombre: number;
  /** Le premier texte gardé à part de la scène : la ligne de rappel ouvre la scène sur son onglet */
  copieId: string;
};

/** Les scènes du plan où un texte est gardé à part : la ligne de rappel du Suivi (F08-AC11). */
export async function textesGardesDuProjet(e: Enseignant, projetId: string): Promise<RappelTextes[]> {
  if (!estUuid(projetId)) return [];
  const { data, error } = await e.supabase
    .from("copies_recuperation")
    .select("id, scene_id")
    .eq("projet_id", projetId)
    .is("retire_le", null)
    .order("garde_le");
  if (error) throw new Error(`Textes gardés à part illisibles : ${error.message}`);
  const nombres = new Map<string, number>();
  const premier = new Map<string, string>();
  for (const c of (data ?? []) as { id: string; scene_id: string }[]) {
    nombres.set(c.scene_id, (nombres.get(c.scene_id) ?? 0) + 1);
    if (!premier.has(c.scene_id)) premier.set(c.scene_id, c.id);
  }
  if (nombres.size === 0) return [];
  const { data: scenes, error: illisible } = await e.supabase
    .from("scenes")
    .select("id, reference, titre, supprime_le, chapitres(supprime_le, parties(supprime_le))")
    .in("id", [...nombres.keys()]);
  if (illisible) throw new Error(`Textes gardés à part illisibles : ${illisible.message}`);
  type Ligne = { id: string; reference: number; titre: string | null; supprime_le: string | null; chapitres: unknown };
  const unSeul = <T,>(v: T | T[] | null | undefined): T | null => (Array.isArray(v) ? (v[0] ?? null) : (v ?? null));
  return ((scenes ?? []) as Ligne[])
    .filter((s) => {
      // Une scène dans la corbeille garde son texte à part, qui revient avec elle (F08-AC36)
      const chapitre = unSeul(s.chapitres as { supprime_le: string | null; parties: unknown } | null);
      const partie = unSeul(chapitre?.parties as { supprime_le: string | null } | null);
      return !s.supprime_le && !chapitre?.supprime_le && !partie?.supprime_le;
    })
    .sort((a, b) => a.reference - b.reference)
    .map((s) => ({ sceneId: s.id, reference: s.reference, titre: s.titre, nombre: nombres.get(s.id) ?? 1, copieId: premier.get(s.id)! }));
}
