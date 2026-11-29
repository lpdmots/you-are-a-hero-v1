import { createHmac } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fr } from "@/langues/messages/fr";
import { LANGUES, NOM_DU_SITE } from "@/langues/langues";
import { GABARITS, SORTES, courrielsDeLaDemande, gabarit, signatureValable, type DemandeDEnvoi } from "@/serveur/courriels-du-compte";
import { motifDuRefus } from "@/serveur/courriels-du-site";
import { entreeDuCompte, pageDuRetour, retourDuCompte } from "@/serveur/langues";
import { aiguiller } from "@/langues/adresses";
import { MOTIFS_DE_REFUS } from "@/serveur/relecture-des-livres";
import { MOTIFS_DE_SIGNALEMENT } from "@/serveur/signalements";
import { POST } from "@/app/courriels/compte/route";

/** Les courriels dans la langue du compte (F16.9, F16-AC31, lot 6 du plan des langues). */

const envois = vi.hoisted(() => ({ recus: [] as Record<string, string>[], echec: false }));
vi.mock("nodemailer", () => ({
  createTransport: () => ({
    sendMail: async (m: Record<string, string>) => {
      if (envois.echec) throw new Error("serveur muet");
      envois.recus.push(m);
    },
  }),
}));

const avant = { ...process.env };
beforeEach(() => {
  Object.assign(process.env, { NEXT_PUBLIC_SUPABASE_URL: "https://projet.supabase.co", ADRESSE_SITE: "https://iletaituneclasse.com", LANGUES_OUVERTES: "1", SMTP_HOTE: "127.0.0.1", COURRIEL_EXPEDITEUR_LANGUES: "Once Upon a Classroom <no-reply@onceuponaclassroom.com>" });
  envois.recus.length = 0;
  envois.echec = false;
});
afterEach(() => {
  process.env = { ...avant };
});

const racine = resolve(__dirname, "../..");
const config = readFileSync(resolve(racine, "supabase/config.toml"), "utf8");
/** Le gabarit tel que Supabase le rend à un compte français : chaque choix réduit à sa dernière branche. */
const enFrancais = (g: string) => g.replace(/^\{\{ \$l := [^}]+\}\}/, "").replace(/\{\{ if [^}]*\}\}(?:(?!\{\{ end \}\})[\s\S])*?\{\{ else \}\}((?:(?!\{\{ end \}\})[\s\S])*?)\{\{ end \}\}/g, "$1");

describe("F16-AC31 — Les gabarits de Supabase", () => {
  it.each(SORTES)("le fichier et le sujet de « %s » sont ceux que `npm run courriels:gabarits` écrit", (sorte) => {
    const { fichier, cle } = GABARITS[sorte];
    const { sujet, html } = gabarit(sorte);
    expect(readFileSync(resolve(racine, "supabase/templates", fichier), "utf8")).toBe(html);
    expect(config).toContain(`[auth.email.template.${cle}]\nsubject = '${sujet}'\n`);
    // Une chaîne littérale de TOML n'a pas d'apostrophe droite
    expect(sujet).not.toContain("'");
  });

  it.each(SORTES)("en français, « %s » est celui de son empreinte, au caractère près", (sorte) => {
    const chemin = resolve(__dirname, "empreintes/gabarits-francais", GABARITS[sorte].fichier);
    if (process.env.ECRIRE_EMPREINTES) writeFileSync(chemin, enFrancais(gabarit(sorte).html));
    const ancien = readFileSync(chemin, "utf8");
    expect(enFrancais(gabarit(sorte).html)).toBe(ancien);
  });

  it("chaque gabarit nomme les cinq langues, et le français par défaut", () => {
    for (const sorte of SORTES) for (const l of LANGUES.filter((x) => x !== "fr")) expect(gabarit(sorte).html).toContain(`eq $l "${l}"`);
  });
});

describe("F16-AC31 — Les textes", () => {
  it("les motifs d'un signalement et les phrases prêtes d'un refus sont ceux de l'administration, en français", () => {
    expect(fr.courriels.motifs).toEqual(MOTIFS_DE_SIGNALEMENT);
    expect(Object.values(fr.courriels.motifsDeRefus)).toEqual([...MOTIFS_DE_REFUS]);
  });

  it("une phrase prête du refus se lit dans la langue du compte ; un motif écrit à la main reste tel quel", () => {
    expect(motifDuRefus("de", MOTIFS_DE_REFUS[0])).toBe("Der Inhalt ist nicht altersgerecht.");
    expect(motifDuRefus("fr", MOTIFS_DE_REFUS[0])).toBe(MOTIFS_DE_REFUS[0]);
    expect(motifDuRefus("de", "Page 4.")).toBe("Page 4.");
  });
});

describe("F16-AC31 — Les adresses de retour", () => {
  it("sur le site français, elles sont celles d'avant", () => {
    expect(retourDuCompte("iletaituneclasse.com", "fr", "/entree/confirmer")).toBe("https://iletaituneclasse.com/entree/confirmer");
    expect(entreeDuCompte("iletaituneclasse.com", "fr")).toBe("https://iletaituneclasse.com/entree");
    expect(pageDuRetour("iletaituneclasse.com", "https://iletaituneclasse.com", "fr", "/entree?refus=lien").href).toBe("https://iletaituneclasse.com/entree?refus=lien");
  });

  it("depuis onceuponaclassroom.com, le lien y revient, dans sa langue, connexion par Google comprise", () => {
    const hote = "onceuponaclassroom.com";
    expect(retourDuCompte(hote, "de", "/entree/confirmer")).toBe("https://onceuponaclassroom.com/entree/confirmer?langue=de");
    expect(retourDuCompte(hote, "en", "/entree/confirmer")).toBe("https://onceuponaclassroom.com/entree/confirmer?langue=en");
    expect(pageDuRetour(hote, "http://interne", "de", "/entree?refus=lien").href).toBe("https://onceuponaclassroom.com/de/anmelden?refus=lien");
    expect(pageDuRetour(hote, "http://interne", "es", "/entree/nouveau-mot-de-passe").href).toBe("https://onceuponaclassroom.com/es/nueva-contrasena");
    expect(pageDuRetour(hote, "http://interne", "it", "/").href).toBe("https://onceuponaclassroom.com/it");
    expect(pageDuRetour(hote, "http://interne", "fr", "/compte?message=adresse").href).toBe("https://onceuponaclassroom.com/compte?message=adresse");
  });

  it("« Vous avez déjà un compte » : l'entrée et « /oubli » mènent aux pages de la langue", () => {
    for (const [langue, entree, oubli] of [["en", "/sign-in", "/forgot-password"], ["de", "/de/anmelden", "/de/passwort-vergessen"], ["es", "/es/entrar", "/es/contrasena-olvidada"], ["it", "/it/accedi", "/it/password-dimenticata"]] as const) {
      const lien = new URL(entreeDuCompte("onceuponaclassroom.com", langue));
      expect(aiguiller(lien.host, lien.pathname)).toEqual({ renvoi: entree });
      expect(aiguiller(lien.host, `${lien.pathname}/oubli`)).toEqual({ renvoi: oubli });
    }
  });

  it("en local, le domaine des langues garde le port du serveur", () => {
    delete process.env.ADRESSE_SITE;
    expect(retourDuCompte("onceuponaclassroom.localhost:4840", "de", "/entree/confirmer")).toBe("http://onceuponaclassroom.localhost:4840/entree/confirmer?langue=de");
  });
});

// ——— Le hook d'envoi ———

const SECRET = `v1,whsec_${Buffer.from("un secret d'essai, rien de plus").toString("base64")}`;
function signee(demande: unknown, o: { secret?: string; instant?: number } = {}): Request {
  const corps = JSON.stringify(demande);
  const instant = String(Math.floor((o.instant ?? Date.now()) / 1000));
  const cle = Buffer.from((o.secret ?? SECRET).replace("v1,whsec_", ""), "base64");
  const signature = createHmac("sha256", cle).update(`msg_1.${instant}.${corps}`).digest("base64");
  return new Request("https://iletaituneclasse.com/courriels/compte", { method: "POST", body: corps, headers: { "webhook-id": "msg_1", "webhook-timestamp": instant, "webhook-signature": `v1,${signature}` } });
}
const demande = (type: string, langue: unknown, plus: Partial<DemandeDEnvoi["email_data"]> = {}, adresses: Partial<DemandeDEnvoi["user"]> = {}): DemandeDEnvoi => ({
  user: { email: "frau.becker@exemple.test", user_metadata: { langue }, ...adresses },
  email_data: { token_hash: "pkce_abc", token_hash_new: "", redirect_to: "https://onceuponaclassroom.com/entree/confirmer?langue=de", email_action_type: type, ...plus },
});

describe("F16-AC31 — Le hook d'envoi", () => {
  beforeEach(() => void (process.env.SECRET_COURRIELS_DU_COMPTE = SECRET));

  it("étant donné un compte en espagnol, lorsqu'il demande un nouveau mot de passe, alors le courriel est en espagnol et part du domaine d'envoi de onceuponaclassroom.com", async () => {
    const r = await POST(signee(demande("recovery", "es", { redirect_to: "https://onceuponaclassroom.com/entree/confirmer?langue=es" })));
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual({});
    expect(envois.recus).toHaveLength(1);
    expect(envois.recus[0]).toMatchObject({ from: "Once Upon a Classroom <no-reply@onceuponaclassroom.com>", replyTo: "contact@onceuponaclassroom.com", to: "frau.becker@exemple.test", subject: "Elige una contraseña nueva — Once Upon a Classroom" });
    expect(envois.recus[0].html).toContain("https://projet.supabase.co/auth/v1/verify?token=pkce_abc&amp;type=recovery&amp;redirect_to=https%3A%2F%2Fonceuponaclassroom.com%2Fentree%2Fconfirmer%3Flangue%3Des");
  });

  it("un compte français garde son expéditeur, sans adresse de réponse, et le courriel d'avant", async () => {
    await POST(signee(demande("signup", "fr", { redirect_to: "https://iletaituneclasse.com/entree/confirmer" })));
    expect(envois.recus[0]).toMatchObject({ from: "Il était une classe <ne-pas-repondre@iletaituneclasse.com>", subject: "Confirmer votre adresse — Il était une classe" });
    expect(envois.recus[0]).not.toHaveProperty("replyTo");
    const ancien = readFileSync(resolve(__dirname, "empreintes/gabarits-francais/confirmation.html"), "utf8");
    expect(envois.recus[0].html).toBe(ancien.replaceAll("{{ .RedirectTo }}", "https://iletaituneclasse.com/entree/confirmer").replaceAll("{{ .TokenHash }}", "pkce_abc"));
  });

  it("changement d'adresse : les deux adresses confirment, chacune avec son jeton, croisés chez Supabase", () => {
    const courriels = courrielsDeLaDemande(demande("email_change", "de", { token_hash: "pour-la-nouvelle", token_hash_new: "pour-l-actuelle" }, { new_email: "becker@neu.test" }))!;
    expect(courriels.map((c) => c.a)).toEqual(["frau.becker@exemple.test", "becker@neu.test"]);
    expect(courriels[0].html).toContain("token=pour-l-actuelle&amp;type=email_change");
    expect(courriels[1].html).toContain("token=pour-la-nouvelle&amp;type=email_change");
    for (const c of courriels) expect(c.html).toContain("Für Ihr Konto wurde eine neue E-Mail-Adresse angegeben: becker@neu.test.");
    // Une seule confirmation quand Supabase n'en demande qu'une
    expect(courrielsDeLaDemande(demande("email_change", "de", {}, { new_email: "becker@neu.test" }))!.map((c) => c.a)).toEqual(["becker@neu.test"]);
  });

  it("« Vous avez déjà un compte » : les liens de la langue du compte", () => {
    const [c] = courrielsDeLaDemande(demande("magiclink", "it", { redirect_to: "https://iletaituneclasse.com/entree" }))!;
    expect(c.html).toContain('href="https://onceuponaclassroom.com/it/accedi"');
    expect(c.html).toContain('href="https://onceuponaclassroom.com/it/password-dimenticata"');
    expect(c.html).toContain(NOM_DU_SITE.it);
  });

  it("une adresse piégée ne glisse rien dans le courriel", () => {
    const [c] = courrielsDeLaDemande(demande("email_change", "en", {}, { new_email: '"><script>x</script>@exemple.test' }))!;
    expect(c.html).not.toContain("<script>");
  });

  it("sans secret, mal signée, périmée ou inconnue, la demande ne fait rien partir ; un envoi manqué se dit", async () => {
    expect((await POST(signee(demande("signup", "de"), { secret: `v1,whsec_${Buffer.from("un autre").toString("base64")}` }))).status).toBe(401);
    expect((await POST(signee(demande("signup", "de"), { instant: Date.now() - 10 * 60_000 }))).status).toBe(401);
    expect((await POST(signee(demande("invite", "de")))).status).toBe(422);
    expect((await POST(new Request("https://x.test", { method: "POST", body: "{}" }))).status).toBe(401);
    delete process.env.SECRET_COURRIELS_DU_COMPTE;
    expect((await POST(signee(demande("signup", "de")))).status).toBe(401);
    process.env.SECRET_COURRIELS_DU_COMPTE = SECRET;
    expect(envois.recus).toEqual([]);
    envois.echec = true;
    const muet = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await POST(signee(demande("signup", "de")))).status).toBe(500);
    muet.mockRestore();
  });

  it("deux secrets pendant un changement : l'un ou l'autre vaut", () => {
    const r = signee(demande("signup", "de"));
    const corps = JSON.stringify(demande("signup", "de"));
    expect(signatureValable(corps, r.headers, `v1,whsec_${Buffer.from("ancien").toString("base64")}|${SECRET}`)).toBe(true);
  });
});
