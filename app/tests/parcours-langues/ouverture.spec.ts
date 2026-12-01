import { randomBytes } from "node:crypto";
import { expect, test, type APIRequestContext } from "@playwright/test";
import { ADRESSES_PUBLIQUES, cheminDansLaLangue } from "@/langues/adresses";
import { LANGUES, type Langue } from "@/langues/langues";
import { adresseDEssai, aller, baseDe, masquerAides, retenirCompte, service, supprimerComptes } from "../parcours/outils";

/**
 * Langues ouvertes, les deux domaines (F16, lot 12) : le site français intact, celui des langues sous ses adresses
 * traduites, et un compte de chaque langue qui entre par l'un et par l'autre. Les mêmes pages, langues fermées, sont celles
 * que joue la suite française.
 */
const FRANCAIS = "http://localhost:3100";
const LANGUES_SITE = "http://onceuponaclassroom.localhost:3100";
const site = (l: Langue) => (l === "fr" ? FRANCAIS : LANGUES_SITE);
/** Les pages que tout visiteur ouvre : les modèles ont une page par document, leur racine n'en est pas une */
const PAGES = ["/", ...ADRESSES_PUBLIQUES.map((a) => a.interne).filter((p) => p !== "/modeles" && !p.startsWith("/entree/nouveau"))];

test.afterEach(async () => {
  await supprimerComptes();
});

const lire = async (request: APIRequestContext, adresse: string) => {
  const r = await request.get(adresse, { maxRedirects: 0 });
  return { statut: r.status(), vers: r.headers().location ?? "", html: await r.text() };
};
const langueDe = (html: string) => /<html[^>]*\slang="([a-z]+)"/.exec(html)?.[1];
const soeursDe = (html: string) => Object.fromEntries([...html.matchAll(/<link[^>]*rel="alternate"[^>]*hrefLang="([^"]+)"[^>]*href="([^"]+)"/gi)].map((m) => [m[1], m[2]]));

for (const langue of LANGUES)
  test(`F16-AC04, AC05, AC06 — les pages publiques en ${langue}, à leurs adresses, désignent leurs sœurs`, async ({ request }) => {
    test.setTimeout(120_000);
    for (const interne of PAGES) {
      const chemin = cheminDansLaLangue(langue, interne);
      // Un navigateur réglé dans une autre langue ne change rien (F16-AC06)
      const { statut, html } = await lire(request, `${site(langue)}${chemin}`);
      expect(statut, chemin).toBe(200);
      expect(langueDe(html), chemin).toBe(langue);
      // Les entrées ne sont pas dans les moteurs : elles n'ont pas de sœurs à dire
      if (interne.startsWith("/entree") || interne === "/classe" || interne.startsWith("/modeles")) continue;
      const soeurs = soeursDe(html);
      expect(Object.keys(soeurs).sort(), chemin).toEqual(["de", "en", "es", "fr", "it", "x-default"]);
      expect(soeurs["x-default"], chemin).toBe(soeurs.en);
      for (const l of LANGUES) expect(new URL(soeurs[l]).pathname, `${chemin} → ${l}`).toBe(cheminDansLaLangue(l, interne));
      expect(html, `le choix de la langue au pied de ${chemin}`).toContain("Italiano");
    }
  });

test("F16-AC04, AC07 — les adresses des autres : introuvables chez le voisin, renvoyées à leurs mots sur le domaine des langues", async ({ request }) => {
  for (const chemin of ["/de", "/es/ayuda", "/help", "/library", "/de/klasse", "/sign-up"]) expect((await lire(request, `${FRANCAIS}${chemin}`)).statut, chemin).toBe(404);
  for (const [chemin, vers] of [["/aide", "/help"], ["/de/aide", "/de/hilfe"], ["/de/projets", "/projets"], ["/it/classes", "/classes"]]) {
    const r = await lire(request, `${LANGUES_SITE}${chemin}`);
    expect([307, 308], chemin).toContain(r.statut);
    expect(new URL(r.vers, LANGUES_SITE).pathname, chemin).toBe(vers);
  }
  expect((await lire(request, `${LANGUES_SITE}/de/nirgendwo`)).statut).toBe(404);
});

test("F16.8 — robots, plan du site et llms.txt : ceux de chaque domaine", async ({ request }) => {
  const plan = await lire(request, `${LANGUES_SITE}/sitemap.xml`);
  expect(plan.html).toContain("/de/hilfe");
  expect(plan.html).not.toMatch(/<loc>[^<]*\/aide<\/loc>/);
  const planFrancais = await lire(request, `${FRANCAIS}/sitemap.xml`);
  expect(planFrancais.html).toMatch(/<loc>[^<]*\/aide<\/loc>/);
  expect(planFrancais.html).not.toMatch(/<loc>[^<]*\/de\/hilfe<\/loc>/);
  expect((await lire(request, `${LANGUES_SITE}/robots.txt`)).html).toContain("/de/hilfe");
  expect((await lire(request, `${LANGUES_SITE}/llms.txt`)).html).toContain("Once Upon a Classroom");
  expect((await lire(request, `${LANGUES_SITE}/de/llms.txt`)).statut).toBe(200);
  expect((await lire(request, `${FRANCAIS}/llms.txt`)).html).toContain("Il était une classe");
});

for (const langue of LANGUES)
  test(`F16-AC07 — un compte en ${langue} entre par l'un et l'autre domaine, ses écrans restent dans sa langue`, async ({ browser }) => {
    test.setTimeout(120_000);
    const courriel = adresseDEssai();
    const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
    const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, user_metadata: { langue } });
    expect(error).toBeNull();
    await retenirCompte(courriel);
    const compte = { id: data.user!.id, courriel, motDePasse };
    await masquerAides(await baseDe(compte), compte);
    for (const [origine, entree, langueDeLEntree] of [[FRANCAIS, "/entree", "fr"], [LANGUES_SITE, cheminDansLaLangue(langue === "fr" ? "en" : langue, "/entree"), langue === "fr" ? "en" : langue]] as const) {
      const contexte = await browser.newContext({ locale: "fr-FR" });
      const page = await contexte.newPage();
      await aller(page, `${origine}${entree}`);
      await expect(page.locator("html")).toHaveAttribute("lang", langueDeLEntree);
      await page.locator('input[type="email"]').fill(courriel);
      await page.locator('input[type="password"]').fill(motDePasse);
      await page.locator('form button[type="submit"]').first().click();
      await page.waitForURL(`${origine}/projets`);
      await expect(page.locator("html")).toHaveAttribute("lang", langue);
      await aller(page, `${origine}/compte`);
      await expect(page.locator("html")).toHaveAttribute("lang", langue);
      await contexte.close();
    }
  });
