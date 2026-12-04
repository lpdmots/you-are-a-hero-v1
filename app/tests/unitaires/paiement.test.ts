import { afterEach, describe, expect, it, vi } from "vitest";
import { createTranslator } from "next-intl";
import { COUVERTS_PAR_LE_MARCHAND, FRANCE_ET_MONACO, PAYS, UNION_EUROPEENNE, codeDePays, demanderLePays, venteDirecte, voieAVerifier, voieDeLaVente } from "@/domaine/pays-de-vente";
import { CATALOGUES } from "@/langues/catalogues";
import { LANGUES, type Langue } from "@/langues/langues";
import { siteDeLaRequete } from "@/serveur/langues";
import { voieDeLAchat } from "@/serveur/vente";
import { CODES_DE_TAXE, RENONCIATION, avisVerifie, lireLaSession, parametresDeLaSession, signerUnAvis } from "@/serveur/stripe";

const requete = vi.hoisted(() => ({ pays: null as string | null }));
vi.mock("next/headers", () => ({ headers: async () => new Headers(requete.pays ? { "x-vercel-ip-country": requete.pays } : {}) }));

const commande = {
  achat: "pass" as const, projetId: "11111111-1111-4111-8111-111111111111", enseignantId: "22222222-2222-4222-8222-222222222222",
  courriel: "m.bernard@exemple.test", langue: "fr" as Langue, renonciation: RENONCIATION, voie: "direct" as "direct" | "marchand", montant: 2000, libelle: "Pass du livre « Le marais »",
  merci: "https://iletaituneclasse.com/paiement/merci", abandon: "https://iletaituneclasse.com/projet/x/chapitre/y",
};

describe("Stripe Checkout (F14)", () => {
  it("F14-AC18 — la session exige la case de renonciation, produit la facture, sans abonnement, les moyens de paiement laissés au tableau de bord de Stripe", () => {
    const p = parametresDeLaSession(commande);
    expect(p.mode).toBe("payment");
    expect(Object.keys(p).some((k) => k.startsWith("payment_method_types"))).toBe(false);
    expect(p["consent_collection[terms_of_service]"]).toBe("required");
    expect(p["custom_text[terms_of_service_acceptance][message]"]).toBe(RENONCIATION);
    expect(RENONCIATION).toBe("Je demande l’accès immédiat et renonce à mon droit de rétractation.");
    expect(p["invoice_creation[enabled]"]).toBe("true");
    expect(p["metadata[projet]"]).toBe(commande.projetId);
    expect(p.success_url).toBe("https://iletaituneclasse.com/paiement/merci?session={CHECKOUT_SESSION_ID}");
  });

  it("F14-AC18 — la page de Stripe rappelle ce que l'achat donne, avec l'image du projet si Stripe peut la lire", () => {
    const p = parametresDeLaSession({ ...commande, description: "Scènes et images sans limite", image: "https://iletaituneclasse.com/illustrations/defaut-montagne.jpg" });
    expect(p["line_items[0][price_data][product_data][description]"]).toBe("Scènes et images sans limite");
    expect(p["line_items[0][price_data][product_data][images][0]"]).toBe("https://iletaituneclasse.com/illustrations/defaut-montagne.jpg");
    const local = parametresDeLaSession({ ...commande, image: "http://127.0.0.1:54321/storage/v1/object/sign/images/x.jpg" });
    expect(Object.keys(local).some((k) => k.includes("[images]"))).toBe(false);
  });

  it("F14-AC20 — un abandon ramène où l'on était", () => {
    expect(parametresDeLaSession(commande).cancel_url).toBe(commande.abandon);
  });

  it("F14-AC21 — le prix de la session est celui des réglages", () => {
    expect(parametresDeLaSession({ ...commande, montant: 2500 })["line_items[0][price_data][unit_amount]"]).toBe("2500");
  });

  it("F14-AC19 — seul un avis signé du secret du site est lu, et pas un vieil avis rejoué", () => {
    const corps = JSON.stringify({ type: "checkout.session.completed", data: { object: { id: "cs_test_1", payment_status: "paid", amount_total: 500, metadata: { achat: "recharge", enseignant: "e" } } } });
    expect(avisVerifie(corps, signerUnAvis(corps, "whsec_a"), "whsec_a")?.type).toBe("checkout.session.completed");
    expect(avisVerifie(corps, signerUnAvis(corps, "whsec_b"), "whsec_a")).toBeNull();
    expect(avisVerifie(corps + " ", signerUnAvis(corps, "whsec_a"), "whsec_a")).toBeNull();
    expect(avisVerifie(corps, signerUnAvis(corps, "whsec_a", Math.floor(Date.now() / 1000) - 3600), "whsec_a")).toBeNull();
    expect(avisVerifie(corps, null, "whsec_a")).toBeNull();
    expect(lireLaSession(JSON.parse(corps).data.object)).toEqual({ id: "cs_test_1", payee: true, montant: 500, achat: "recharge", enseignant: "e", projet: null, voie: "direct", langue: null, pays: null, paysDeclare: null, taxe: 0 });
  });
});

/** Ce que l'application envoie à Stripe pour une recharge, dans une langue (`acheterUneRecharge`). */
function recharge(langue: Langue, voie: "direct" | "marchand" = "direct", paysDeclare: string | null = null): Record<string, string> {
  const t = createTranslator({ locale: langue, messages: CATALOGUES[langue], namespace: "etoiles.paiement", timeZone: "Europe/Paris" });
  return parametresDeLaSession({
    achat: "recharge", enseignantId: commande.enseignantId, courriel: commande.courriel, montant: 500, langue, voie, paysDeclare,
    renonciation: t("renonciation"), libelle: t("recharge", { n: 100 }), description: t("rechargeDetail", { n: 100 }),
    merci: "https://iletaituneclasse.com/paiement/merci?retour=%2Fcompte", abandon: "https://iletaituneclasse.com/compte",
  });
}

describe("Paiement dans chaque langue (F16-AC29)", () => {
  it("F16-AC29 — en français, rien ne change : les paramètres d'une recharge et d'un pass sont ceux d'avant les langues, un à un", () => {
    expect(recharge("fr")).toEqual({
      mode: "payment", locale: "fr",
      "line_items[0][quantity]": "1", "line_items[0][price_data][currency]": "eur", "line_items[0][price_data][unit_amount]": "500",
      "line_items[0][price_data][product_data][name]": "Recharge de 100 étoiles pour les aides IA",
      "line_items[0][price_data][product_data][description]": "100 étoiles ✦ ajoutées à votre compte, pour les aides IA de tous vos projets.",
      customer_email: "m.bernard@exemple.test", client_reference_id: commande.enseignantId,
      "metadata[achat]": "recharge", "metadata[enseignant]": commande.enseignantId,
      "invoice_creation[enabled]": "true", "consent_collection[terms_of_service]": "required",
      "custom_text[terms_of_service_acceptance][message]": "Je demande l’accès immédiat et renonce à mon droit de rétractation.",
      success_url: "https://iletaituneclasse.com/paiement/merci?retour=%2Fcompte&session={CHECKOUT_SESSION_ID}", cancel_url: "https://iletaituneclasse.com/compte",
    });
    const t = createTranslator({ locale: "fr", messages: CATALOGUES.fr, namespace: "etoiles.paiement", timeZone: "Europe/Paris" });
    expect(t("pass", { titre: "L’île {d'or}" })).toBe("Pass du livre « L’île {d'or} »");
    expect(t("passDetail", { n: 1400 })).toBe("Scènes et images sans limite pour ce livre, et 1400 étoiles ✦ pour les aides IA. Payé une fois.");
    expect(parametresDeLaSession(commande)).toEqual({
      mode: "payment", locale: "fr",
      "line_items[0][quantity]": "1", "line_items[0][price_data][currency]": "eur", "line_items[0][price_data][unit_amount]": "2000",
      "line_items[0][price_data][product_data][name]": "Pass du livre « Le marais »",
      customer_email: "m.bernard@exemple.test", client_reference_id: commande.enseignantId,
      "metadata[achat]": "pass", "metadata[enseignant]": commande.enseignantId, "metadata[projet]": commande.projetId,
      "invoice_creation[enabled]": "true", "consent_collection[terms_of_service]": "required",
      "custom_text[terms_of_service_acceptance][message]": RENONCIATION,
      success_url: "https://iletaituneclasse.com/paiement/merci?session={CHECKOUT_SESSION_ID}", cancel_url: commande.abandon,
    });
  });

  it.each(LANGUES)("F16-AC29 — en %s : la page, le libellé et la renonciation dans la langue de l'adulte, 5 € en euros, jamais convertis", (langue) => {
    const p = recharge(langue);
    const t = CATALOGUES[langue].etoiles.paiement;
    expect(p.locale).toBe({ fr: "fr", en: "en-GB", de: "de", es: "es", it: "it" }[langue]);
    expect(p["custom_text[terms_of_service_acceptance][message]"]).toBe(t.renonciation);
    expect(p["line_items[0][price_data][currency]"]).toBe("eur");
    expect(p["line_items[0][price_data][unit_amount]"]).toBe("500");
    expect(p["line_items[0][price_data][product_data][name]"]).toContain("100");
    if (langue === "fr") return;
    expect(p["adaptive_pricing[enabled]"]).toBe("false");
    for (const cle of ["renonciation", "recharge", "rechargeDetail", "pass", "passDetail", "pasDansCePays"] as const) expect(t[cle]).not.toBe(CATALOGUES.fr.etoiles.paiement[cle]);
    expect(Object.values(p).join(" ")).not.toMatch(/étoile|aides IA|Recharge de/);
  });

  it("F16-AC29 — Frau Becker : « 100 Sterne », et une renonciation en allemand", () => {
    const p = recharge("de");
    expect(p["line_items[0][price_data][product_data][name]"]).toBe("100 Sterne für die KI-Hilfen aufladen");
    expect(p["custom_text[terms_of_service_acceptance][message]"]).toBe("Ich verlange den sofortigen Zugang und verzichte auf mein Widerrufsrecht.");
  });
});

describe("Le retour d'un paiement (F16.2, renvoyé du lot 6)", () => {
  afterEach(() => vi.unstubAllEnvs());
  it("on revient sur le site d'où l'achat est parti ; le site français garde la sienne, langues ouvertes ou non", () => {
    vi.stubEnv("ADRESSE_SITE", "https://iletaituneclasse.com");
    for (const ouvertes of ["", "1"]) {
      vi.stubEnv("LANGUES_OUVERTES", ouvertes);
      expect(siteDeLaRequete("iletaituneclasse.com")).toBe("https://iletaituneclasse.com");
    }
    expect(siteDeLaRequete("onceuponaclassroom.com")).toBe("https://onceuponaclassroom.com");
  });
});

describe("Hors de l'Union, le marchand officiel (F16-AC30)", () => {
  const FERME = { marchand: false, langues: false };
  const LANGUES_SEULES = { marchand: false, langues: true };
  const OUVERT = { marchand: true, langues: true };

  it("F16-AC30 — tant que ni le marchand ni les langues ne sont ouverts, toute vente est directe et aucun pays ne se demande", () => {
    for (const langue of LANGUES) for (const pays of PAYS) expect(voieDeLaVente(pays, FERME, langue)).toBe("direct");
    for (const langue of LANGUES) expect(demanderLePays(langue, "GB", FERME)).toBe(false);
  });

  it("F16-AC30 — un acheteur de l'Union ou de France ne passe jamais par le marchand ; ailleurs, un compte d'une autre langue que le français, jamais par la vente directe", () => {
    expect(UNION_EUROPEENNE).toHaveLength(27);
    for (const o of [LANGUES_SEULES, OUVERT, { marchand: true, langues: false }]) {
      for (const langue of LANGUES) for (const pays of [...UNION_EUROPEENNE, ...FRANCE_ET_MONACO, "AX"]) expect(voieDeLaVente(pays, o, langue)).toBe("direct");
      for (const langue of LANGUES.filter((l) => l !== "fr")) for (const pays of PAYS.filter((p) => !venteDirecte(p))) expect(voieDeLaVente(pays, o, langue)).not.toBe("direct");
    }
    expect(COUVERTS_PAR_LE_MARCHAND.filter(venteDirecte)).toEqual([]);
    expect(COUVERTS_PAR_LE_MARCHAND.filter((p) => !PAYS.includes(p))).toEqual([]);
  });

  it("F16-AC30 — Mrs Hughes au Royaume-Uni : le marchand ; éteint, refusée ; un pays qu'il ne couvre pas, refusé", () => {
    expect(voieDeLaVente("GB", OUVERT, "en")).toBe("marchand");
    expect(voieDeLaVente("GB", LANGUES_SEULES, "en")).toBe("refus");
    for (const langue of ["en", "de", "es", "it"]) for (const pays of ["CL", "CO", "BR", "AR", "RU", "MA", "SN"]) expect(voieDeLaVente(pays, OUVERT, langue)).toBe("refus");
  });

  it("F16-AC30 — un compte français au Maroc ou au Sénégal achète en direct, sans question ; en Suisse ou au Canada, par le marchand ; le marchand éteint, en direct partout", () => {
    for (const pays of ["MA", "SN", "CL", "BR"]) {
      expect(voieDeLaVente(pays, OUVERT, "fr")).toBe("direct");
      expect(demanderLePays("fr", pays, OUVERT)).toBe(false);
    }
    for (const pays of ["CH", "CA", "GB"]) expect(voieDeLaVente(pays, OUVERT, "fr")).toBe("marchand");
    for (const pays of PAYS) {
      expect(voieDeLaVente(pays, OUVERT, "fr")).not.toBe("refus");
      expect(voieDeLaVente(pays, LANGUES_SEULES, "fr")).toBe("direct");
      expect(demanderLePays("fr", pays, LANGUES_SEULES)).toBe(false);
    }
  });

  it("F16-AC30 — le réseau propose, l'acheteur confirme ; un compte français dans l'Union n'est pas interrogé", () => {
    for (const pays of ["FR", "BE", "RE", "NC", null]) expect(demanderLePays("fr", pays, OUVERT)).toBe(false);
    for (const pays of ["GB", "CH", "CA"]) expect(demanderLePays("fr", pays, OUVERT)).toBe(true);
    for (const langue of ["en", "de", "es", "it"]) for (const pays of ["DE", "GB", "ES", null]) expect(demanderLePays(langue, pays, OUVERT)).toBe(true);
    expect([codeDePays("gb"), codeDePays("XX"), codeDePays("T1"), codeDePays(null), codeDePays("<b>")]).toEqual(["GB", null, null, null, null]);
  });

  it("F16-AC30 — la session du marchand : taxe comprise dans les 5 €, code de taxe admis, rien de ce que Managed Payments refuse", () => {
    const p = recharge("en", "marchand", "GB");
    expect(p["managed_payments[enabled]"]).toBe("true");
    expect(p["line_items[0][price_data][tax_behavior]"]).toBe("inclusive");
    expect(p["line_items[0][price_data][product_data][tax_code]"]).toBe(CODES_DE_TAXE.recharge);
    expect([p["line_items[0][price_data][unit_amount]"], p["line_items[0][price_data][currency]"]]).toEqual(["500", "eur"]);
    expect([p["metadata[voie]"], p["metadata[pays]"]]).toEqual(["marchand", "GB"]);
    expect(Object.keys(p).filter((k) => /^(invoice_creation|adaptive_pricing|automatic_tax|payment_method|consent_collection|custom_text|tax_id)/.test(k))).toEqual([]);
    expect(recharge("de", "direct", "DE")["managed_payments[enabled]"]).toBeUndefined();
  });

  it("F14-AC79 — le pass part chez le marchand avec la catégorie de taxe SaaS, les étoiles avec celle des aides IA", () => {
    const pass = parametresDeLaSession({ ...commande, langue: "en", voie: "marchand", paysDeclare: "GB" });
    expect(pass["line_items[0][price_data][product_data][tax_code]"]).toBe("txcd_10103000");
    expect(recharge("en", "marchand", "GB")["line_items[0][price_data][product_data][tax_code]"]).toBe("txcd_10105001");
  });

  it("F16-AC30 — l'avis d'une vente du marchand : montant en euros, taxe retenue, pays lu ; un pays contraire à la voie se voit", () => {
    const lue = lireLaSession({
      id: "cs_test_2", payment_status: "paid", currency: "eur", amount_total: 500, total_details: { amount_tax: 83 }, managed_payments: { enabled: true },
      presentment_details: { presentment_amount: 437, presentment_currency: "gbp" }, customer_details: { address: { country: "GB" } },
      metadata: { achat: "recharge", enseignant: "e", voie: "marchand", pays: "GB" },
      locale: "en-GB",
    });
    expect(lue).toEqual({ id: "cs_test_2", payee: true, montant: 500, achat: "recharge", enseignant: "e", projet: null, voie: "marchand", langue: "en", pays: "GB", paysDeclare: "GB", taxe: 83 });
    expect(voieAVerifier("marchand", "GB", "en", OUVERT)).toBe(false);
    expect(voieAVerifier("marchand", "FR", "en", OUVERT)).toBe(true);
    expect(voieAVerifier("direct", "GB", "en", OUVERT)).toBe(true);
    expect(voieAVerifier("direct", "GB", "en", LANGUES_SEULES)).toBe(true);
    expect(voieAVerifier("direct", "DE", "en", OUVERT)).toBe(false);
    expect(voieAVerifier("direct", null, "en", OUVERT)).toBe(false);
    expect(voieAVerifier("direct", "GB", "en", FERME)).toBe(false);
  });

  it("F16-AC30 — la vente directe d'un compte français hors de ce que le marchand couvre n'est pas à vérifier ; sa langue se lit dans la session", () => {
    expect(lireLaSession({ id: "cs_test_3", payment_status: "paid", amount_total: 500, locale: "fr", customer_details: { address: { country: "MA" } }, metadata: { achat: "recharge", enseignant: "e" } })).toMatchObject({ voie: "direct", langue: "fr", pays: "MA", paysDeclare: null });
    expect(lireLaSession({ id: "cs_test_4" })?.langue).toBeNull();
    for (const pays of ["MA", "SN"]) {
      expect(voieAVerifier("direct", pays, "fr", OUVERT)).toBe(false);
      for (const langue of ["en", null]) expect(voieAVerifier("direct", pays, langue, OUVERT)).toBe(true);
    }
    // Réseau français ou pays déclaré français, carte suisse : le marchand ouvert, cela contredit ; éteint, non
    expect(voieAVerifier("direct", "CH", "fr", OUVERT)).toBe(true);
    expect(voieAVerifier("direct", "CH", "fr", LANGUES_SEULES)).toBe(false);
  });

  it("F16-AC30 — l'achat : en français dans l'Union, aucune question et rien de déclaré ; ailleurs, le pays du réseau est proposé et celui de l'acheteur décide", async () => {
    vi.stubEnv("LANGUES_OUVERTES", "1");
    const ouvert = { marchandHorsUnion: true };
    requete.pays = "FR";
    expect(await voieDeLAchat("fr", ouvert)).toEqual({ voie: "direct", paysDeclare: null });
    expect(await voieDeLAchat("de", ouvert)).toEqual({ demande: { propose: "FR", marchand: true } });
    // Une enseignante britannique en vacances en Espagne, un Français en voyage à Londres
    requete.pays = "ES";
    expect(await voieDeLAchat("en", ouvert, "GB")).toEqual({ voie: "marchand", paysDeclare: "GB" });
    requete.pays = "GB";
    expect(await voieDeLAchat("fr", ouvert)).toEqual({ demande: { propose: "GB", marchand: true } });
    expect(await voieDeLAchat("fr", ouvert, "FR")).toEqual({ voie: "direct", paysDeclare: "FR" });
    expect(await voieDeLAchat("en", { marchandHorsUnion: false }, "GB")).toEqual({ refus: true });
    // Le serveur décide d'après la langue du compte : le Maroc vend en direct au seul compte français, sans question
    expect(await voieDeLAchat("fr", ouvert, "MA")).toEqual({ voie: "direct", paysDeclare: "MA" });
    for (const langue of ["en", "de", "es", "it"]) expect(await voieDeLAchat(langue, ouvert, "MA")).toEqual({ refus: true });
    expect(await voieDeLAchat("fr", ouvert, "CH")).toEqual({ voie: "marchand", paysDeclare: "CH" });
    expect(await voieDeLAchat("fr", { marchandHorsUnion: false })).toEqual({ voie: "direct", paysDeclare: null });
    requete.pays = "MA";
    expect(await voieDeLAchat("fr", ouvert)).toEqual({ voie: "direct", paysDeclare: null });
    expect(await voieDeLAchat("en", ouvert)).toEqual({ demande: { propose: "MA", marchand: true } });
    requete.pays = "GB";
    // Langues et marchand fermés : comme avant, d'où que ce soit
    vi.stubEnv("LANGUES_OUVERTES", "");
    expect(await voieDeLAchat("fr", { marchandHorsUnion: false })).toEqual({ voie: "direct", paysDeclare: null });
    vi.unstubAllEnvs();
  });
});
