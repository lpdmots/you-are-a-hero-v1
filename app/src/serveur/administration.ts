import "server-only";
import { notFound } from "next/navigation";
import { enseignantCourant, type Enseignant } from "./adulte";
import { courrielDuPartageRetire, destinataire } from "./courriels-du-site";
import { venteAilleursDansLUnion, type Voie } from "@/domaine/pays-de-vente";
import { offreActuelle } from "./offre";
import { clientService } from "./supabase";
import { FUSEAU_PAR_DEFAUT } from "@/langues/formats";

/**
 * Les pages d'administration du porteur (F14, F14-AC22 à AC25). Tout commence par
 * `exigerLePorteur` : un autre compte, connecté ou non, reçoit la même réponse qu'une page qui
 * n'existe pas. Les lectures et les gestes passent ensuite par la clé de service.
 */

export async function exigerLePorteur(): Promise<Enseignant> {
  const e = await enseignantCourant();
  if (!e?.createur) notFound();
  return e;
}

export type CompteAdministre = {
  id: string; courriel: string; inscritLe: string; connecteLe: string | null; confirme: boolean;
  etoiles: number; createur: boolean; projets: number; pass: number;
};

/** Le premier instant du mois, heure de Paris. */
function debutDuMois(maintenant = new Date()): string {
  const paris = new Intl.DateTimeFormat("en-CA", { timeZone: FUSEAU_PAR_DEFAUT, year: "numeric", month: "2-digit" }).format(maintenant);
  const [annee, mois] = paris.split("-").map(Number);
  // Minuit à Paris le premier du mois : une heure ou deux avant, en temps universel
  const utc = new Date(Date.UTC(annee, mois - 1, 1));
  const decalage = new Date(utc.toLocaleString("en-US", { timeZone: FUSEAU_PAR_DEFAUT })).getTime() - new Date(utc.toLocaleString("en-US", { timeZone: "UTC" })).getTime();
  return new Date(utc.getTime() - decalage).toISOString();
}

export type Tableau = {
  comptes: CompteAdministre[];
  /** La dépense d'IA du mois, en dollars facturés, et en euros au taux des réglages */
  depenseUsd: number;
  depenseEuros: number;
  appels: number;
  /** Les ventes du mois ; `marchand`, celles du marchand officiel, et la taxe qu'il retient dessus (F16-AC30) */
  ventes: { nombre: number; montant: number; pass: number; recharges: number; marchand: number; taxe: number };
  /** Les ventes directes de l'année dans l'Union hors de France, en centimes : 10 000 € au plus (F16.7) */
  ventesDansLUnion: number;
  /** Les ventes dont le pays lu par Stripe contredisait la voie à l'achat, les plus récentes d'abord */
  aVerifier: { session: string; le: string; montant: number; voie: Voie; pays: string; declare: string | null }[];
  /** « Ventes hors de l'Union », par le marchand officiel */
  marchandHorsUnion: boolean;
  paiementOuvert: boolean;
  /** Tel que réglé, même vente fermée, où il ne vaut rien */
  livrePayant: boolean;
  /** « Livre payant hors du français » (F14-AC79), tel quel */
  livrePayantHorsDuFrancais: boolean;
};

/** Au-delà, les ventes dans l'Union hors de France suivent les règles de chaque pays (F16.7) : en centimes d'euro. */
export const SEUIL_DE_L_UNION = 1_000_000;

/** Le premier instant de l'année, heure de Paris : le mois de janvier de la même horloge. */
const debutDeLAnnee = (): string => {
  const annee = new Intl.DateTimeFormat("en-CA", { timeZone: FUSEAU_PAR_DEFAUT, year: "numeric" }).format(new Date());
  return debutDuMois(new Date(`${annee}-01-15T12:00:00Z`));
};

/** Le tableau de l'administration (F14-AC23). */
export async function tableau(): Promise<Tableau> {
  const base = clientService();
  const debut = debutDuMois();
  const [{ data: comptes }, { data: appels }, { data: ventes }, offre, { data: reglages }, { data: venduesCetteAnnee }, { data: contredites }] = await Promise.all([
    base.rpc("comptes_pour_l_administration"),
    base.from("appels_ia").select("cout_usd").gte("commence_le", debut),
    base.from("paiements").select("achat, montant, voie, taxe").gte("recu_le", debut),
    offreActuelle("fr", base),
    base.from("reglages_application").select("euros_par_dollar, livre_payant").single(),
    base.from("paiements").select("montant, pays, pays_declare").eq("voie", "direct").gte("recu_le", debutDeLAnnee()),
    base.from("paiements").select("session, recu_le, montant, voie, pays, pays_declare").eq("a_verifier", true).order("recu_le", { ascending: false }).limit(20),
  ]);
  const depenseUsd = (appels ?? []).reduce((t, a) => t + Number(a.cout_usd ?? 0), 0);
  const v = ventes ?? [];
  return {
    comptes: ((comptes ?? []) as Record<string, unknown>[]).map((c) => ({
      id: c.id as string, courriel: c.courriel as string, inscritLe: c.inscrit_le as string, connecteLe: (c.connecte_le as string | null) ?? null,
      confirme: c.confirme === true, etoiles: Number(c.etoiles ?? 0), createur: c.createur === true, projets: Number(c.projets ?? 0), pass: Number(c.pass ?? 0),
    })),
    depenseUsd,
    depenseEuros: depenseUsd * Number(reglages?.euros_par_dollar ?? 0.87),
    appels: (appels ?? []).length,
    ventes: {
      nombre: v.length,
      montant: v.reduce((t, p) => t + Number(p.montant), 0),
      pass: v.filter((p) => p.achat === "pass").length,
      recharges: v.filter((p) => p.achat === "recharge").length,
      marchand: v.filter((p) => p.voie === "marchand").reduce((t, p) => t + Number(p.montant), 0),
      taxe: v.reduce((t, p) => t + Number(p.taxe ?? 0), 0),
    },
    ventesDansLUnion: (venduesCetteAnnee ?? []).reduce((t, p) => {
      const pays = (p.pays ?? p.pays_declare) as string | null;
      return pays && venteAilleursDansLUnion(pays) ? t + Number(p.montant) : t;
    }, 0),
    aVerifier: (contredites ?? []).map((p) => ({ session: p.session as string, le: p.recu_le as string, montant: Number(p.montant), voie: p.voie as Voie, pays: p.pays as string, declare: (p.pays_declare as string | null) ?? null })),
    marchandHorsUnion: offre.marchandHorsUnion,
    paiementOuvert: offre.paiementOuvert,
    livrePayant: reglages?.livre_payant === true,
    livrePayantHorsDuFrancais: offre.livrePayantHorsDuFrancais,
  };
}

export type FicheDuCompte = {
  compte: CompteAdministre;
  projets: { id: string; titre: string; pass: { le: string; origine: string } | null; partage: { code: string; lien: boolean } | null }[];
  mouvements: { quand: string; nombre: number; motif: string; note: string | null }[];
};

/** Un compte, ses projets, ses partages et l'histoire de ses étoiles. */
export async function ficheDuCompte(id: string): Promise<FicheDuCompte | null> {
  const base = clientService();
  const { data: comptes } = await base.rpc("comptes_pour_l_administration");
  const ligne = ((comptes ?? []) as Record<string, unknown>[]).find((c) => c.id === id);
  if (!ligne) return null;
  const [{ data: projets }, { data: passes }, { data: partages }, { data: mouvements }] = await Promise.all([
    base.from("projets").select("id, titre").eq("enseignant_id", id).order("cree_le"),
    base.from("passes").select("projet_id, obtenu_le, origine").eq("enseignant_id", id),
    base.from("partages").select("projet_id, code, par_lien, version").eq("enseignant_id", id),
    base.from("mouvements_etoiles").select("quand, nombre, motif, note").eq("enseignant_id", id).order("quand", { ascending: false }).limit(100),
  ]);
  return {
    compte: {
      id, courriel: ligne.courriel as string, inscritLe: ligne.inscrit_le as string, connecteLe: (ligne.connecte_le as string | null) ?? null,
      confirme: ligne.confirme === true, etoiles: Number(ligne.etoiles ?? 0), createur: ligne.createur === true, projets: Number(ligne.projets ?? 0), pass: Number(ligne.pass ?? 0),
    },
    projets: (projets ?? []).map((p) => {
      const pass = (passes ?? []).find((x) => x.projet_id === p.id);
      const partage = (partages ?? []).find((x) => x.projet_id === p.id && x.version);
      return {
        id: p.id as string, titre: p.titre as string,
        pass: pass ? { le: pass.obtenu_le as string, origine: pass.origine as string } : null,
        partage: partage ? { code: partage.code as string, lien: partage.par_lien === true } : null,
      };
    }),
    mouvements: (mouvements ?? []).map((m) => ({ quand: m.quand as string, nombre: m.nombre as number, motif: m.motif as string, note: (m.note as string | null) ?? null })),
  };
}

/** Offrir des étoiles à un compte (F14-AC24) : un mouvement « cadeau », daté, comme les autres. */
export async function offrirDesEtoiles(id: string, nombre: number, note: string): Promise<boolean> {
  if (!Number.isInteger(nombre) || nombre < 1 || nombre > 10000) return false;
  const { error } = await clientService().from("mouvements_etoiles").insert({ enseignant_id: id, nombre, motif: "cadeau", note: note.trim().slice(0, 200) || null });
  return !error;
}

/** Offrir le pass d'un projet (F14-AC24) : inscrit « cadeau », avec ses étoiles. */
export async function offrirUnPass(projetId: string): Promise<boolean> {
  const { data, error } = await clientService().rpc("donner_le_pass", { p_projet: projetId, p_origine: "cadeau" });
  return !error && data === true;
}

/** Le code d'un lien de lecture, depuis le lien collé tel quel ou le seul code. */
export function codeDuLien(texte: string): string | null {
  const m = texte.trim().toLowerCase().match(/(?:\/lire\/)?([abcdefghjkmnpqrstuvwxyz23456789]{10})\/?(?:[?#].*)?$/);
  return m ? m[1] : null;
}

async function titreDuProjet(id: string): Promise<string> {
  const { data } = await clientService().from("projets").select("titre").eq("id", id).maybeSingle();
  return (data?.titre as string | undefined) ?? "Livre";
}

export type PartageTrouve = { projetId: string; titre: string; code: string; enseignantId: string; courriel: string | null };

/** Le livre derrière un lien signalé, s'il est encore partagé. */
export async function partageDuLien(texte: string): Promise<PartageTrouve | null> {
  const code = codeDuLien(texte);
  if (!code) return null;
  const base = clientService();
  const { data } = await base.from("partages").select("projet_id, code, enseignant_id, version").eq("code", code).maybeSingle();
  if (!data?.version) return null;
  const [{ data: compte }, titre] = await Promise.all([base.auth.admin.getUserById(data.enseignant_id as string), titreDuProjet(data.projet_id as string)]);
  return { projetId: data.projet_id as string, code, enseignantId: data.enseignant_id as string, titre, courriel: compte.user?.email ?? null };
}

/**
 * Retirer un partage signalé (F14-AC25) : les deux canaux se coupent et la version s'efface, le
 * lien mène à la page neutre ; le projet ne change pas ; l'adulte en est averti par courriel ; le
 * geste reste inscrit.
 */
export async function retirerLePartage(projetId: string): Promise<{ ok: boolean; courriel: boolean }> {
  const base = clientService();
  const { data: partage } = await base.from("partages").select("code, enseignant_id, version").eq("projet_id", projetId).maybeSingle();
  if (!partage?.version) return { ok: false, courriel: false };
  const { error } = await base.from("partages").update({ version: null, par_lien: false, aux_classes: false, modifie_le: new Date().toISOString() }).eq("projet_id", projetId);
  if (error) return { ok: false, courriel: false };
  const titre = await titreDuProjet(projetId);
  await base.from("partages_retires").insert({ projet_id: projetId, enseignant_id: partage.enseignant_id, titre: titre.slice(0, 200), code: partage.code });
  const { a, langue } = await destinataire(partage.enseignant_id as string);
  const courriel = a ? await courrielDuPartageRetire(a, langue, titre) : false;
  return { ok: true, courriel };
}

/** « Paiement ouvert » : l'interrupteur des limites et de la vente (F14). */
export async function reglerLePaiement(ouvert: boolean): Promise<boolean> {
  const { error } = await clientService().from("reglages_application").update({ paiement_ouvert: ouvert }).eq("id", true);
  return !error;
}

/**
 * « Livre payant » (8 novembre 2026) : allumé, les projets créés ensuite ont les limites gratuites
 * et le pass se vend ; ceux nés pendant que le livre était gratuit restent sans limite (F14-AC54).
 */
export async function reglerLeLivrePayant(payant: boolean): Promise<boolean> {
  const { error } = await clientService().from("reglages_application").update({ livre_payant: payant }).eq("id", true);
  return !error;
}

/**
 * « Livre payant hors du français » (4 décembre 2026) : allumé, les projets que créent ensuite les comptes d'une
 * autre langue ont les limites gratuites et le pass ; ceux des comptes français restent sans limite (F14-AC79).
 */
export async function reglerLeLivrePayantHorsDuFrancais(payant: boolean): Promise<boolean> {
  const { error } = await clientService().from("reglages_application").update({ livre_payant_hors_du_francais: payant }).eq("id", true);
  return !error;
}

/**
 * « Ventes hors de l'Union » (F16-AC30) : allumé, elles passent par le marchand officiel. À n'allumer qu'une fois
 * Managed Payments ouvert chez Stripe : sans lui, la page de paiement ne s'ouvre pas pour ces acheteurs.
 */
export async function reglerLeMarchand(ouvert: boolean): Promise<boolean> {
  const { error } = await clientService().from("reglages_application").update({ marchand_hors_union: ouvert }).eq("id", true);
  return !error;
}
