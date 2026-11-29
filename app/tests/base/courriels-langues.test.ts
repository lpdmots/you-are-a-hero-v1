import { randomUUID } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GLOSSAIRE, contientLeMot } from "@/langues/glossaire";
import { LANGUES, NOM_DU_SITE, type Langue } from "@/langues/langues";
import { motsFrancaisTrouves } from "@/langues/reperes";
import { GABARITS, courrielDuCompte, type Sorte } from "@/serveur/courriels-du-compte";
import { courrielDuSignalement } from "@/serveur/courriels-du-site";
import { TITRE_DIFFICILE, tousLesCourriels, type Envoi } from "./courriels";
import { creerEnseignant, inconnu, nettoyer, retenir, service, sql } from "./outils";

/**
 * Les courriels dans la langue du compte (F16.9, F16-AC31, lot 6) : ceux du site, pris à la sortie du serveur
 * d'envoi ; ceux du compte, écrits par la base locale d'après ses gabarits et lus dans sa boîte.
 */

const recus = vi.hoisted(() => [] as unknown[]);
vi.mock("nodemailer", () => ({ createTransport: () => ({ sendMail: async (m: unknown) => void recus.push(m) }) }));
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-forwarded-for": `198.51.100.1-${randomUUID()}` }) }));
const parti = () => recus.splice(0) as Envoi[];

const AUTRES = LANGUES.filter((l) => l !== "fr");
const DOMAINE: Record<Langue, string> = {
  fr: "https://iletaituneclasse.com", en: "https://onceuponaclassroom.com", de: "https://onceuponaclassroom.com/de", es: "https://onceuponaclassroom.com/es", it: "https://onceuponaclassroom.com/it",
};
const avant = { ...process.env };
beforeEach(() => {
  process.env.SMTP_HOTE = "127.0.0.1";
});
afterEach(() => {
  process.env = { ...avant };
});
afterAll(nettoyer);

const motsRefuses = (langue: Langue, texte: string) => GLOSSAIRE.flatMap((t) => t.refuses?.[langue] ?? []).filter((mot) => contientLeMot(texte, mot));
const ouvrir = () => {
  process.env.LANGUES_OUVERTES = "1";
  process.env.ADRESSE_SITE = "https://iletaituneclasse.com";
  process.env.COURRIEL_EXPEDITEUR_LANGUES = "Once Upon a Classroom <no-reply@onceuponaclassroom.com>";
};

describe("F16-AC31 — Les courriels du site", () => {
  it("en français, chacun est celui de son empreinte, au caractère près, expéditeur compris", async () => {
    const chemin = resolve(__dirname, "../unitaires/empreintes/courriels-francais.json");
    const courriels = { simple: await tousLesCourriels("fr", parti), difficile: await tousLesCourriels("fr", parti, TITRE_DIFFICILE) };
    if (process.env.ECRIRE_EMPREINTES) writeFileSync(chemin, `${JSON.stringify(courriels, null, 1)}\n`);
    expect(courriels).toEqual(JSON.parse(readFileSync(chemin, "utf8")));
  });

  it.each(AUTRES)("étant donné un compte en %s, alors chaque courriel est dans sa langue, part du domaine d'envoi des langues et mène à son site", async (langue) => {
    ouvrir();
    const courriels = await tousLesCourriels(langue, parti);
    expect(Object.keys(courriels)).toHaveLength(9);
    for (const [nom, c] of Object.entries(courriels)) {
      if (nom === "avis à l'éditeur") {
        // Le porteur lit le sien en français, avec la langue où répondre
        expect(c).toMatchObject({ from: "Il était une classe <ne-pas-repondre@iletaituneclasse.com>", to: "contact@iletaituneclasse.com" });
        expect(c.text).toContain("\nLangue : ");
        continue;
      }
      expect(c.from, nom).toBe("Once Upon a Classroom <no-reply@onceuponaclassroom.com>");
      expect(c.replyTo, nom).toBe("contact@onceuponaclassroom.com");
      expect(c.subject, nom).toMatch(/Once Upon a Classroom$/);
      // Le titre et le motif du porteur, écrits par lui, restent dans ses mots
      const ecrit = `${c.subject}\n${c.text}`.replaceAll("La lanterne du passeur", "…").replace("Le passage 17 se moque d’une enseignante réelle.", "…").replace("Le passage 4 nomme une vraie personne.", "…");
      expect(motsFrancaisTrouves(ecrit.replace(/https?:\S+/g, " ")), `${nom} : ${ecrit}`).toEqual([]);
      expect(motsRefuses(langue, ecrit), nom).toEqual([]);
      expect(ecrit, nom).not.toContain("iletaituneclasse");
      for (const lien of ecrit.match(/https?:\/\/\S+/g) ?? []) expect(lien.startsWith(DOMAINE[langue]), `${nom} : ${lien}`).toBe(true);
    }
    const mot = { en: "library", de: "bibliothek", es: "biblioteca", it: "biblioteca" }[langue as "en"];
    expect(courriels["livre publié"].text).toContain(`${DOMAINE[langue]}/${mot}/livre`);
    expect(courriels["compte inactif"].text).toContain(`${DOMAINE[langue]}/${{ en: "sign-in", de: "anmelden", es: "entrar", it: "accedi" }[langue as "en"]}`);
  }, 30000);

  it("tant que l'expéditeur des langues n'est pas réglé, rien ne change : l'expéditeur français, sans adresse de réponse", async () => {
    ouvrir();
    delete process.env.COURRIEL_EXPEDITEUR_LANGUES;
    await courrielDuSignalement("parent@exemple.test", "de", { titre: "Der Leuchtturm", motif: "age", adresse: "der-leuchtturm" });
    const [c] = parti();
    expect(c.from).toBe("Il était une classe <ne-pas-repondre@iletaituneclasse.com>");
    expect(c).not.toHaveProperty("replyTo");
  });

  it("tant que les langues ne sont pas ouvertes, les liens restent ceux du site français", async () => {
    process.env.ADRESSE_SITE = "https://iletaituneclasse.com";
    delete process.env.LANGUES_OUVERTES;
    await courrielDuSignalement("parent@exemple.test", "de", { titre: "Der Leuchtturm", motif: "age", adresse: "der-leuchtturm" });
    expect(parti()[0].text).toContain("https://iletaituneclasse.com/bibliotheque/der-leuchtturm");
  });
});

// ——— Les courriels du compte, écrits par la base locale ———

type Recu = { sujet: string; html: string };
const lu = (t: string) => t.replace(/&#43;/g, "+").replace(/&amp;/g, "&").replace(/&#39;/g, "'");

async function boite(a: string): Promise<Recu> {
  const url = process.env.COURRIER_LOCAL_URL!;
  for (let essai = 0; essai < 40; essai += 1) {
    const liste = await (await fetch(`${url}/api/v1/search?query=${encodeURIComponent(`to:${a}`)}`)).json();
    const trouve = liste.messages?.[0];
    if (trouve) {
      const m = await (await fetch(`${url}/api/v1/message/${trouve.ID}`)).json();
      return { sujet: m.Subject, html: m.HTML.replace(/\r\n/g, "\n") };
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`Aucun courriel pour ${a}`);
}
const vider = async (a: string) => void (await fetch(`${process.env.COURRIER_LOCAL_URL}/api/v1/search?query=${encodeURIComponent(`to:${a}`)}`, { method: "DELETE" }));

const SITE = "http://onceuponaclassroom.localhost:4840";
const retour = (langue: Langue) => (langue === "fr" ? "http://localhost:4840" : SITE);

/** Fait écrire par la base locale l'un des quatre courriels à un compte de cette langue. */
async function ecrire(sorte: Sorte, langue: unknown, adresseDuRetour: string): Promise<Recu & { adresse: string }> {
  if (sorte === "confirmation") {
    const adresse = `essai-${randomUUID()}@exemple.test`;
    const { data, error } = await inconnu().auth.signUp({ email: adresse, password: "un-mot-de-passe-long", options: { data: langue === undefined ? {} : { langue }, emailRedirectTo: adresseDuRetour } });
    if (error) throw new Error(error.message);
    retenir(data.user!.id);
    return { ...(await boite(adresse)), adresse };
  }
  const a = await creerEnseignant();
  const { error } = await service().auth.admin.updateUserById(a.id, { user_metadata: { langue: langue ?? null } });
  if (error) throw new Error(error.message);
  if (sorte === "adresse") {
    const nouvelle = `essai-${randomUUID()}@exemple.test`;
    const r = await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_CLE_PUBLIABLE!, { auth: { persistSession: false } });
    await r.auth.signInWithPassword({ email: a.courriel, password: a.motDePasse });
    const { error: refus } = await r.auth.updateUser({ email: nouvelle }, { emailRedirectTo: adresseDuRetour });
    if (refus) throw new Error(refus.message);
    return { ...(await boite(nouvelle)), adresse: nouvelle };
  }
  const { error: refus } = sorte === "motDePasse"
    ? await inconnu().auth.resetPasswordForEmail(a.courriel, { redirectTo: adresseDuRetour })
    : await inconnu().auth.signInWithOtp({ email: a.courriel, options: { shouldCreateUser: false, emailRedirectTo: adresseDuRetour } });
  if (refus) throw new Error(refus.message);
  return { ...(await boite(a.courriel)), adresse: a.courriel };
}

/** L'adresse de retour que l'application passe pour chaque courriel (F16-AC31). */
const retourDe = (sorte: Sorte, langue: Langue): string => {
  const suite = langue === "fr" ? "" : `?langue=${langue}`;
  if (sorte === "confirmation") return `${retour(langue)}/entree/confirmer`;
  if (sorte === "motDePasse") return `${retour(langue)}/entree/confirmer${suite}`;
  if (sorte === "adresse") return `${retour(langue)}/entree/confirmer/adresse`;
  return `${retour(langue)}${langue === "fr" || langue === "en" ? "" : `/${langue}`}/entree`;
};

const ancien = (sorte: Sorte) => readFileSync(resolve(__dirname, "../unitaires/empreintes/gabarits-francais", GABARITS[sorte].fichier), "utf8");
const SUJETS_FRANCAIS: Record<Sorte, string> = {
  confirmation: "Confirmer votre adresse — Il était une classe",
  motDePasse: "Choisir un nouveau mot de passe — Il était une classe",
  adresse: "Confirmer votre nouvelle adresse — Il était une classe",
  existant: "Vous avez déjà un compte — Il était une classe",
};
/** Le lien du bouton, tel que la base l'a écrit. */
const lienDuBouton = (html: string) => lu(/<a href="([^"]+)" style="display:inline-block;background/.exec(html)![1]);

describe.each(["confirmation", "motDePasse", "adresse", "existant"] as const)("F16-AC31 — Le courriel du compte « %s », écrit par Supabase", (sorte) => {
  it("en français, sujet et contenu sont ceux de leurs empreintes, au caractère près ; un compte sans langue, ou d'une langue inconnue, lit le français", async () => {
    for (const langue of ["fr", undefined, "klingon", 12]) {
      const c = await ecrire(sorte, langue, retourDe(sorte, "fr"));
      const lien = lienDuBouton(c.html);
      const attendu = ancien(sorte)
        .replaceAll("{{ .ConfirmationURL }}", lien).replaceAll("{{ .RedirectTo }}?token_hash={{ .TokenHash }}&amp;type=email", lien)
        .replaceAll("{{ .RedirectTo }}", lien).replaceAll("{{ .NewEmail }}", c.adresse);
      expect(lu(c.html).trim(), String(langue)).toBe(lu(attendu).trim());
      expect(c.sujet).toBe(SUJETS_FRANCAIS[sorte]);
      await vider(c.adresse);
    }
  }, 30000);

  it.each(AUTRES)("étant donné un compte en %s, alors sujet et contenu sont dans sa langue, et le lien revient sur son site", async (langue) => {
    const c = await ecrire(sorte, langue, retourDe(sorte, langue));
    expect(c.sujet).toContain(NOM_DU_SITE[langue]);
    expect(c.html).toContain(`<html lang="${langue}">`);
    const ecrit = `${c.sujet}\n${c.html.replace(/<[^>]+>/g, " ").replace(/https?:\S+/g, " ").replaceAll(c.adresse, " ")}`;
    expect(motsFrancaisTrouves(ecrit), ecrit).toEqual([]);
    expect(motsRefuses(langue, ecrit)).toEqual([]);
    expect(c.html).not.toContain("iletaituneclasse");
    expect(c.html).toContain("mailto:contact@onceuponaclassroom.com");
    const lien = lienDuBouton(c.html);
    if (sorte === "confirmation") expect(lien).toMatch(new RegExp(`^${SITE}/entree/confirmer\\?token_hash=[^&]+&type=email&langue=${langue}$`));
    else if (sorte === "existant") expect(lien).toBe(retourDe(sorte, langue));
    else expect(new URL(lien).searchParams.get("redirect_to")).toBe(retourDe(sorte, langue));
    // Le hook d'envoi écrit le même courriel
    const oubli = sorte === "existant" ? `${lien}/oubli` : undefined;
    const duHook = courrielDuCompte(sorte, langue, { lien, ...(oubli ? { oubli } : {}), ...(sorte === "adresse" ? { adresse: c.adresse } : {}) });
    expect(duHook.sujet).toBe(c.sujet);
    expect(lu(duHook.html).trim()).toBe(lu(c.html).trim());
  }, 30000);
});

describe("F16-AC02 — Les courriels suivent la langue choisie", () => {
  it("étant donné le compte de Frau Becker, lorsqu'elle choisit l'italien, alors son courriel suivant est en italien", async () => {
    const becker = await creerEnseignant("Frau Becker");
    await sql("update public.enseignants set langue = 'de' where id = $1", [becker.id]);
    await becker.base.from("enseignants").update({ langue: "it" }).eq("id", becker.id);
    await inconnu().auth.resetPasswordForEmail(becker.courriel, { redirectTo: `${SITE}/entree/confirmer?langue=it` });
    expect((await boite(becker.courriel)).sujet).toBe("Scegli una nuova password — Once Upon a Classroom");
  });
});
