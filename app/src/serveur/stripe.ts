import "server-only";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { codeDePays, voieAVerifier, type Voie } from "@/domaine/pays-de-vente";
import { languesOuvertes } from "@/langues/adresses";
import { LANGUES, type Langue } from "@/langues/langues";
import { fr } from "@/langues/messages/fr";
import { mesurer } from "./mesure";
import { offreActuelle } from "./offre";
import { clientService } from "./supabase";

/**
 * Stripe Checkout (F14, « Paiement ») : deux achats uniques, par carte, sans abonnement. On parle à
 * l'API de Stripe directement, sans sa bibliothèque : trois appels suffisent (créer une session,
 * la relire, vérifier un avis signé).
 *
 * La page de paiement est celle de Stripe : elle exige la case de renonciation au droit de
 * rétractation (F14-AC18) et produit la facture. Un paiement reçu s'inscrit une seule fois, qu'il
 * arrive par l'avis de Stripe ou par la page de remerciement, qui relit la session (F14-AC19).
 *
 * Deux voies (F16.7) : la vente directe, de la micro-entreprise, et, hors de l'Union, celle du marchand
 * officiel, Stripe Managed Payments, qui tient sa page, sa facture et la taxe du pays. La page est dans la
 * langue de l'adulte (F16-AC29), le prix celui des réglages, en euros.
 *
 * Pendant les essais automatiques, `STRIPE_SIMULE=1` remplace Stripe : aucune session n'est
 * créée chez lui, la dernière demande se garde pour être vérifiée, et la page de paiement simulée
 * renvoie à l'adresse de retour, ou d'abandon. Aucun essai n'appelle Stripe.
 */

/** Le texte de renonciation, en français ; dans chaque langue, `etoiles.paiement.renonciation`. */
export const RENONCIATION: string = fr.etoiles.paiement.renonciation;

/** La langue de la page de Stripe : l'anglais britannique et l'espagnol d'Espagne, comme nos écrans. */
export const LANGUES_DE_STRIPE: Record<Langue, string> = { fr: "fr", en: "en-GB", de: "de", es: "es", it: "it" };

/** Managed Payments demande cette version de l'API, ou une plus récente que « 2025-03-31.basil ». */
const VERSION_DU_MARCHAND = "2026-04-22.dahlia";
/**
 * Les codes de taxe, admis par Managed Payments : les étoiles sont des aides IA en ligne, à usage personnel ; le
 * pass, un logiciel en ligne (SaaS) à usage personnel, qui lève les limites d'un livre (F14-AC79).
 */
export const CODES_DE_TAXE = { recharge: "txcd_10105001", pass: "txcd_10103000" } as const;

export type Achat = { achat: "pass"; projetId: string } | { achat: "recharge" };
export type Commande = Achat & {
  enseignantId: string;
  courriel: string | null;
  /** La langue de l'adulte, et le texte de renonciation dans cette langue */
  langue: Langue;
  renonciation: string;
  /** Par où passe la vente ; le pays que l'acheteur a déclaré, s'il a été demandé */
  voie: Voie;
  paysDeclare?: string | null;
  /** En centimes d'euro, lu dans les réglages de l'application */
  montant: number;
  libelle: string;
  /** Ce que l'achat donne, écrit sous le libellé sur la page de Stripe */
  description?: string;
  /** L'image du projet : une adresse https que Stripe peut lire, sinon rien */
  image?: string | null;
  /** Après le paiement, et après un abandon : les deux sur ce site */
  merci: string;
  abandon: string;
};

const simule = () => process.env.STRIPE_SIMULE === "1";
// Les sessions simulées, partagées entre les pages et les adresses du serveur d'essai
const memoire = globalThis as { __sessionsSimulees?: Map<string, Record<string, string>>; __derniereSession?: string };
const sessions = () => (memoire.__sessionsSimulees ??= new Map());
/** La dernière session demandée en simulation, telle qu'elle serait partie chez Stripe. */
export const derniereSessionSimulee = (): Record<string, string> | null => (memoire.__derniereSession ? (sessions().get(memoire.__derniereSession) ?? null) : null);
/** Une session simulée, par son identifiant ; null hors simulation. */
export const sessionSimulee = (id: string): Record<string, string> | null => (simule() ? (sessions().get(id) ?? null) : null);
export const estSimule = simule;

function cle(): string | null {
  return process.env.STRIPE_CLE_SECRETE || null;
}

/** Le paiement est-il installé sur ce site ? Sans clé, aucun achat ne se propose. */
export const paiementInstalle = (): boolean => simule() || Boolean(cle());

/**
 * Les paramètres de la session, à la façon des formulaires que l'API de Stripe reçoit. Ceux d'une vente directe en
 * français sont, un à un, ceux d'avant les langues (un test le vérifie).
 */
export function parametresDeLaSession(c: Commande): Record<string, string> {
  const marchand = c.voie === "marchand";
  return {
    mode: "payment",
    locale: LANGUES_DE_STRIPE[c.langue],
    // Les moyens de paiement se règlent dans le tableau de bord de Stripe (la carte seule) :
    // son API refuse désormais `payment_method_types` pour une session de paiement.
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][unit_amount]": String(c.montant),
    "line_items[0][price_data][product_data][name]": c.libelle,
    ...(c.description ? { "line_items[0][price_data][product_data][description]": c.description } : {}),
    ...(c.image?.startsWith("https://") ? { "line_items[0][price_data][product_data][images][0]": c.image } : {}),
    ...(c.courriel ? { customer_email: c.courriel } : {}),
    client_reference_id: c.enseignantId,
    "metadata[achat]": c.achat,
    "metadata[enseignant]": c.enseignantId,
    ...(c.achat === "pass" ? { "metadata[projet]": c.projetId } : {}),
    ...(c.paysDeclare ? { "metadata[pays]": c.paysDeclare } : {}),
    ...(marchand
      ? {
          // Le marchand tient la facture, les moyens de paiement et les consentements de sa page : ces
          // paramètres lui sont refusés. La taxe du pays est comprise dans le prix, qui ne change pas.
          "managed_payments[enabled]": "true",
          "line_items[0][price_data][tax_behavior]": "inclusive",
          "line_items[0][price_data][product_data][tax_code]": CODES_DE_TAXE[c.achat],
          "metadata[voie]": "marchand",
        }
      : {
          // La facture, envoyée par Stripe à chaque paiement
          "invoice_creation[enabled]": "true",
          // La case obligatoire de renonciation au droit de rétractation (F14-AC18)
          "consent_collection[terms_of_service]": "required",
          "custom_text[terms_of_service_acceptance][message]": c.renonciation,
          // Le prix en euros partout dans l'Union, jamais converti (F16-AC29)
          ...(c.langue === "fr" ? {} : { "adaptive_pricing[enabled]": "false" }),
        }),
    success_url: `${c.merci}${c.merci.includes("?") ? "&" : "?"}session={CHECKOUT_SESSION_ID}`,
    cancel_url: c.abandon,
  };
}

/** Ouvre une session de paiement et rend son adresse chez Stripe ; null si elle n'a pas pu s'ouvrir. */
export async function ouvrirLePaiement(c: Commande): Promise<string | null> {
  const parametres = parametresDeLaSession(c);
  if (simule()) {
    const session = `cs_simule_${randomUUID().replace(/-/g, "")}`;
    sessions().set(session, parametres);
    memoire.__derniereSession = session;
    return `/paiement/simulation?session=${session}`;
  }
  const secrete = cle();
  if (!secrete) return null;
  const reponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${secrete}`, "Content-Type": "application/x-www-form-urlencoded", ...(c.voie === "marchand" ? { "Stripe-Version": VERSION_DU_MARCHAND } : {}) },
    body: new URLSearchParams(parametres),
  });
  if (!reponse.ok) {
    const erreur = ((await reponse.json().catch(() => null)) as { error?: { param?: string; message?: string } } | null)?.error;
    console.error(`Stripe : session refusée (${reponse.status}${erreur?.param ? `, ${erreur.param}` : ""}) ${erreur?.message ?? ""}`.trim());
    return null;
  }
  const json = (await reponse.json()) as { url?: string };
  return json.url ?? null;
}

/** Une session telle que Stripe la décrit : ce qui sert à inscrire le paiement. */
export type SessionPayee = {
  id: string; payee: boolean;
  /** En centimes d'euro, taxe comprise : même payée dans une autre monnaie, la session garde la sienne, l'euro */
  montant: number;
  achat: string | null; enseignant: string | null; projet: string | null;
  voie?: Voie;
  /** La langue du compte à l'achat, celle de la page de Stripe ; null si la session ne la dit pas */
  langue?: Langue | null;
  /** Le pays que Stripe a lu au paiement, et celui que l'acheteur avait déclaré */
  pays?: string | null;
  paysDeclare?: string | null;
  /** La taxe que le marchand retient et reverse, comprise dans le montant */
  taxe?: number;
};

export function lireLaSession(objet: unknown): SessionPayee | null {
  const o = objet as {
    id?: unknown; locale?: unknown; payment_status?: unknown; amount_total?: unknown; metadata?: Record<string, unknown>;
    managed_payments?: { enabled?: unknown } | null; customer_details?: { address?: { country?: unknown } | null } | null; total_details?: { amount_tax?: unknown } | null;
  } | null;
  if (!o || typeof o.id !== "string") return null;
  const m = o.metadata ?? {};
  const voie: Voie = o.managed_payments?.enabled === true || m.voie === "marchand" ? "marchand" : "direct";
  const taxe = o.total_details?.amount_tax;
  return {
    id: o.id,
    payee: o.payment_status === "paid",
    montant: typeof o.amount_total === "number" ? o.amount_total : 0,
    achat: typeof m.achat === "string" ? m.achat : null,
    enseignant: typeof m.enseignant === "string" ? m.enseignant : null,
    projet: typeof m.projet === "string" ? m.projet : null,
    voie,
    langue: LANGUES.find((l) => LANGUES_DE_STRIPE[l] === o.locale) ?? null,
    pays: codeDePays(o.customer_details?.address?.country),
    paysDeclare: codeDePays(m.pays),
    taxe: voie === "marchand" && typeof taxe === "number" && taxe > 0 ? taxe : 0,
  };
}

/** Relit une session chez Stripe, depuis la page de remerciement. */
export async function relireLaSession(id: string): Promise<SessionPayee | null> {
  const secrete = cle();
  if (!secrete || !/^cs_[A-Za-z0-9_]+$/.test(id)) return null;
  const reponse = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, { headers: { Authorization: `Bearer ${secrete}` } });
  return reponse.ok ? lireLaSession(await reponse.json()) : null;
}

/**
 * Vérifie la signature d'un avis de Stripe (en-tête « Stripe-Signature » : « t=…,v1=… »), sur le
 * corps tel qu'il est arrivé, et rend l'événement ; null s'il n'est pas de Stripe ou trop vieux.
 */
export function avisVerifie(corps: string, signature: string | null, secret: string | undefined, maintenant = Date.now()): { type: string; data: { object: unknown } } | null {
  if (!signature || !secret) return null;
  const parties = Object.fromEntries(signature.split(",").map((p) => p.split("=", 2) as [string, string]));
  const t = Number(parties.t);
  const v1 = signature.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!Number.isFinite(t) || !v1.length || Math.abs(maintenant / 1000 - t) > 300) return null;
  const attendu = createHmac("sha256", secret).update(`${t}.${corps}`).digest();
  const bon = v1.some((s) => {
    const recu = Buffer.from(s, "hex");
    return recu.length === attendu.length && timingSafeEqual(recu, attendu);
  });
  if (!bon) return null;
  try {
    return JSON.parse(corps);
  } catch {
    return null;
  }
}

/** Signe un avis comme Stripe le ferait : pour les essais seulement. */
export function signerUnAvis(corps: string, secret: string, t = Math.floor(Date.now() / 1000)): string {
  return `t=${t},v1=${createHmac("sha256", secret).update(`${t}.${corps}`).digest("hex")}`;
}

/**
 * Inscrit un paiement reçu et donne ce qu'il achète, une seule fois (F14-AC19). Une session non
 * payée, ou qui ne dit pas ce qu'elle achète, n'inscrit rien.
 */
export async function inscrireLePaiement(s: SessionPayee): Promise<boolean> {
  if (!s.payee || !s.enseignant || (s.achat !== "pass" && s.achat !== "recharge") || (s.achat === "pass" && !s.projet) || s.montant <= 0) return false;
  const voie = s.voie ?? "direct";
  // Jugée maintenant, d'après ce qui est ouvert : sans pays lu, il n'y a rien à juger (F16-AC30)
  const aVerifier = s.pays
    ? voieAVerifier(voie, s.pays, s.langue ?? null, { marchand: (await offreActuelle("fr")).marchandHorsUnion, langues: languesOuvertes() })
    : false;
  const { data, error } = await clientService().rpc("enregistrer_paiement", {
    p_session: s.id, p_enseignant: s.enseignant, p_achat: s.achat, p_projet: s.projet, p_montant: s.montant,
    p_voie: voie, p_pays: s.pays ?? null, p_pays_declare: s.paysDeclare ?? null, p_taxe: s.taxe ?? 0, p_a_verifier: aVerifier,
  });
  if (error) throw new Error(`Paiement : ${error.message}`);
  // Un paiement inscrit pour la première fois, par l'avis de Stripe ou par la page de remerciement, compte une fois (F14-AC50)
  if (data === true) {
    const euros = s.montant / 100;
    await mesurer(s.achat === "pass" ? { evenement: "pass_achete", euros } : { evenement: "recharge_achetee", euros }, s.enseignant);
  }
  return data === true;
}
