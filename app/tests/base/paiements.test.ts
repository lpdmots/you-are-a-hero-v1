import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { reglerLeMarchand, tableau } from "@/serveur/administration";
import { inscrireLePaiement, relireLaSession, signerUnAvis } from "@/serveur/stripe";
import { POST } from "@/app/[langue]/paiement/avis/route";
import { creerEnseignant, creerProjet, nettoyer, service, sql, type Adulte } from "./outils";

/**
 * Étape 9, lot 5 : un paiement reçu s'inscrit une seule fois et donne ce qu'il achète
 * (F14-AC18, AC19), contre la vraie base locale. Stripe n'est jamais appelé.
 */

let bernard: Adulte;
beforeAll(async () => {
  bernard = await creerEnseignant("M. Bernard");
});
afterAll(async () => {
  await sql("delete from public.paiements where enseignant_id = $1", [bernard.id]);
  await nettoyer();
});

const solde = async () => (await sql<{ etoiles: number }>("select etoiles from public.enseignants where id = $1", [bernard.id]))[0].etoiles;
const session = () => `cs_test_${crypto.randomUUID().replace(/-/g, "")}`;

describe("Paiements reçus (F14-AC18, AC19)", () => {
  it("F14-AC18 — le pass payé : le projet a son pass et le compte ses étoiles ; la vente est inscrite", async () => {
    const projet = (await creerProjet(bernard, "personnel", "choix", "Le marais")).id;
    const avant = await solde();
    const id = session();
    expect(await inscrireLePaiement({ id, payee: true, montant: 2000, achat: "pass", enseignant: bernard.id, projet })).toBe(true);
    expect((await sql("select origine from public.passes where projet_id = $1", [projet]))).toEqual([{ origine: "achat" }]);
    expect(await solde()).toBe(avant + 400);
    expect((await sql("select achat, montant from public.paiements where session = $1", [id]))).toEqual([{ achat: "pass", montant: 2000 }]);
    // L'adulte lit ses achats, sans pouvoir en écrire
    expect((await bernard.base.from("paiements").select("session")).data).toHaveLength(1);
    expect((await bernard.base.from("paiements").insert({ session: session(), enseignant_id: bernard.id, achat: "recharge", montant: 1 })).error).not.toBeNull();
  });

  it("F14-AC19 — une recharge reçue deux fois ne donne ses étoiles qu'une fois ; une session non payée ne donne rien", async () => {
    const avant = await solde();
    const id = session();
    const recue = { id, payee: true, montant: 500, achat: "recharge", enseignant: bernard.id, projet: null };
    const [a, b] = await Promise.all([inscrireLePaiement(recue), inscrireLePaiement(recue)]);
    expect([a, b].filter(Boolean)).toHaveLength(1);
    expect(await inscrireLePaiement(recue)).toBe(false);
    expect(await solde()).toBe(avant + 100);
    expect(await inscrireLePaiement({ ...recue, id: session(), payee: false })).toBe(false);
    expect(await solde()).toBe(avant + 100);
  });
});

describe("Les deux voies d'une vente (F16-AC30)", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("F16-AC30 — une recharge vendue par le marchand, reçue par l'avis de Stripe : les étoiles, une fois, et la vente avec sa voie, son pays et sa taxe", async () => {
    vi.stubEnv("STRIPE_SECRET_AVIS", "whsec_essai_local");
    const avant = await solde();
    const id = session();
    const corps = JSON.stringify({
      type: "checkout.session.completed",
      data: { object: { id, payment_status: "paid", currency: "eur", amount_total: 500, total_details: { amount_tax: 83 }, managed_payments: { enabled: true }, customer_details: { address: { country: "GB" } }, metadata: { achat: "recharge", enseignant: bernard.id, voie: "marchand", pays: "GB" } } },
    });
    const avis = () => POST(new Request("https://iletaituneclasse.com/paiement/avis", { method: "POST", body: corps, headers: { "stripe-signature": signerUnAvis(corps, "whsec_essai_local") } }));
    expect((await avis()).status).toBe(200);
    expect((await avis()).status).toBe(200);
    expect(await solde()).toBe(avant + 100);
    expect(await sql("select voie, pays, pays_declare, taxe, montant from public.paiements where session = $1", [id])).toEqual([{ voie: "marchand", pays: "GB", pays_declare: "GB", taxe: 83, montant: 500 }]);
    // L'adulte lit la sienne, sans pouvoir la changer
    expect((await bernard.base.from("paiements").update({ voie: "direct" }).eq("session", id).select("session")).data ?? []).toEqual([]);
  });

  it("F16-AC30 — le code déjà en ligne, qui ne donne que cinq valeurs, inscrit toujours : une vente directe, sans pays", async () => {
    const id = session();
    expect((await service().rpc("enregistrer_paiement", { p_session: id, p_enseignant: bernard.id, p_achat: "recharge", p_projet: null, p_montant: 500 })).data).toBe(true);
    expect(await sql("select voie, pays, pays_declare, taxe from public.paiements where session = $1", [id])).toEqual([{ voie: "direct", pays: null, pays_declare: null, taxe: 0 }]);
    // Ni l'adulte ni un inconnu ne l'appellent
    expect((await bernard.base.rpc("enregistrer_paiement", { p_session: session(), p_enseignant: bernard.id, p_achat: "recharge", p_projet: null, p_montant: 500 })).error).not.toBeNull();
  });

  it("F16-AC30 — l'administration : le chiffre encaissé par les deux voies, la taxe du marchand, l'Union hors de France, et les ventes à vérifier", async () => {
    vi.stubEnv("LANGUES_OUVERTES", "1");
    const avant = await tableau();
    const vente = (voie: "direct" | "marchand", pays: string, taxe = 0) => ({ id: session(), payee: true, montant: 500, achat: "recharge", enseignant: bernard.id, projet: null, voie, langue: "en" as "en" | "fr", pays, paysDeclare: pays, taxe });
    const contredite = { ...vente("direct", "GB"), paysDeclare: "FR" };
    for (const v of [vente("direct", "FR"), vente("direct", "DE"), vente("marchand", "GB", 83), contredite]) await inscrireLePaiement(v);
    const apres = await tableau();
    expect(apres.ventes.montant - avant.ventes.montant).toBe(2000);
    expect(apres.ventes.marchand - avant.ventes.marchand).toBe(500);
    expect(apres.ventes.taxe - avant.ventes.taxe).toBe(83);
    expect(apres.ventesDansLUnion - avant.ventesDansLUnion).toBe(500);
    expect(apres.aVerifier.filter((v) => !avant.aVerifier.some((a) => a.session === v.session))).toEqual([expect.objectContaining({ session: contredite.id, voie: "direct", pays: "GB", declare: "FR" })]);
    // Langues et marchand fermés, rien ne distingue les pays
    vi.stubEnv("LANGUES_OUVERTES", "");
    await reglerLeMarchand(false);
    const fermee = { ...vente("direct", "GB"), paysDeclare: null };
    await inscrireLePaiement(fermee);
    expect(await sql("select a_verifier from public.paiements where session = $1", [fermee.id])).toEqual([{ a_verifier: false }]);
  });

  it("F16-AC30 — un compte français au Maroc : vente directe, ni à vérifier, ni comptée dans l'Union ; la marque tient à ce qui était ouvert à l'achat", async () => {
    vi.stubEnv("LANGUES_OUVERTES", "1");
    vi.stubEnv("STRIPE_SECRET_AVIS", "whsec_essai_local");
    try {
      await reglerLeMarchand(false);
      const avant = await tableau();
      const recevoir = async (locale: string, country: string) => {
        const id = session();
        const corps = JSON.stringify({ type: "checkout.session.completed", data: { object: { id, locale, payment_status: "paid", amount_total: 500, customer_details: { address: { country } }, metadata: { achat: "recharge", enseignant: bernard.id } } } });
        expect((await POST(new Request("https://iletaituneclasse.com/paiement/avis", { method: "POST", body: corps, headers: { "stripe-signature": signerUnAvis(corps, "whsec_essai_local") } }))).status).toBe(200);
        return id;
      };
      const suisseEteint = await recevoir("fr", "CH");
      await reglerLeMarchand(true);
      const maroc = await recevoir("fr", "MA");
      const suisse = await recevoir("fr", "CH");
      const anglaise = await recevoir("en-GB", "MA");
      const apres = await tableau();
      expect(apres.ventes.montant - avant.ventes.montant).toBe(2000);
      expect(apres.ventesDansLUnion).toBe(avant.ventesDansLUnion);
      expect(await sql("select voie, pays from public.paiements where session = $1", [maroc])).toEqual([{ voie: "direct", pays: "MA" }]);
      const marquees = apres.aVerifier.map((v) => v.session);
      expect([suisseEteint, maroc, suisse, anglaise].map((id) => marquees.includes(id))).toEqual([false, false, true, true]);
    } finally {
      await reglerLeMarchand(false);
    }
  });

  it("F16-AC30 — l'interrupteur « Ventes hors de l'Union » est éteint au départ, et se règle par le service seul", async () => {
    expect((await sql("select column_default from information_schema.columns where table_schema = 'public' and table_name = 'reglages_application' and column_name = 'marchand_hors_union'"))).toEqual([{ column_default: "false" }]);
    expect((await bernard.base.from("reglages_application").update({ marchand_hors_union: true }).eq("id", true).select("id")).data ?? []).toEqual([]);
  });

  it("F16-AC30 — sans clé, rien ne se relit chez Stripe", async () => {
    vi.stubEnv("STRIPE_CLE_SECRETE", "");
    expect(await relireLaSession("cs_test_abc")).toBeNull();
  });
});
