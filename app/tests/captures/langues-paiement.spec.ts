import { randomBytes, randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { aller, connecter, retenirCompte, service, sql, supprimerComptes } from "../parcours/outils";
import { CATALOGUES } from "@/langues/catalogues";
import { LANGUES, type Langue } from "@/langues/langues";

/**
 * Un achat d'étoiles dans chaque langue (F16, lot 7), Stripe simulé : l'application compilée, langues ouvertes,
 * jamais le serveur 4840, dont la clé de Stripe n'est pas connue.
 *   LANGUES_OUVERTES=1 npm run captures -- langues-paiement
 * Le pays du réseau est celui que Vercel donnerait (`x-vercel-ip-country`).
 */
const DOSSIER = resolve(__dirname, "../../test-results/captures/langues-paiement");
const SITE = { fr: "http://localhost:3100", autres: "http://onceuponaclassroom.localhost:3100" };

let avant: { p: boolean; l: boolean; m: boolean };
test.beforeAll(async () => {
  mkdirSync(DOSSIER, { recursive: true });
  [avant] = await sql<{ p: boolean; l: boolean; m: boolean }>("select paiement_ouvert as p, livre_payant as l, marchand_hors_union as m from public.reglages_application");
});
test.beforeEach(async () => {
  await sql("update public.reglages_application set paiement_ouvert = true, livre_payant = false, marchand_hors_union = true");
});
test.afterEach(async () => {
  await sql("update public.reglages_application set paiement_ouvert = $1, livre_payant = $2, marchand_hors_union = $3", [avant.p, avant.l, avant.m]);
  await sql("delete from public.paiements where enseignant_id in (select id from auth.users where email like 'parcours-%@exemple.test')");
  await supprimerComptes();
});

async function compteEn(langue: Langue): Promise<{ id: string; courriel: string; motDePasse: string }> {
  const courriel = `parcours-${randomUUID()}@exemple.test`;
  const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
  const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, user_metadata: { langue } });
  if (error || !data.user) throw new Error(error?.message);
  await retenirCompte(courriel);
  await sql("update public.enseignants set createur = false where id = $1", [data.user.id]);
  return { id: data.user.id, courriel, motDePasse };
}

const capturer = async (page: Page, nom: string) => {
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${DOSSIER}/${nom}.png` });
};

/** Se connecter sur le site de la langue, depuis ce pays, et ouvrir « Mon compte ». */
async function ouvrirMonCompte(page: Page, langue: Langue, pays: string): Promise<void> {
  const compte = await compteEn(langue);
  const site = langue === "fr" ? SITE.fr : SITE.autres;
  await page.setExtraHTTPHeaders({ "x-vercel-ip-country": pays });
  const entree = { fr: "/entree", en: "/sign-in", de: "/de/anmelden", es: "/es/entrar", it: "/it/accedi" }[langue];
  await aller(page, `${site}${entree}`);
  if (page.url().includes("404")) throw new Error(page.url());
  await page.locator('input[type="email"]').fill(compte.courriel);
  await page.locator('input[type="password"]').fill(compte.motDePasse);
  await page.locator('form button[type="submit"]').first().click();
  await page.waitForURL(/\/projets?/, { timeout: 60_000 });
  await aller(page, `${site}/compte`);
}

const PAYS: Record<Langue, string> = { fr: "FR", en: "IE", de: "DE", es: "ES", it: "IT" };
for (const langue of LANGUES) {
  test(`F16-AC29 — achat en ${langue}, dans l'Union`, async ({ page }) => {
    test.setTimeout(180_000);
    const t = CATALOGUES[langue].etoiles;
    await ouvrirMonCompte(page, langue, PAYS[langue]);
    await capturer(page, `${langue}-1-mon-compte`);
    await page.getByRole("button", { name: /100/ }).click();
    if (langue !== "fr") {
      const dialogue = page.getByRole("alertdialog");
      await expect(dialogue.getByRole("heading", { name: t.pays.titre })).toBeVisible();
      await expect(dialogue.getByRole("combobox")).toHaveValue(PAYS[langue]);
      await capturer(page, `${langue}-2-pays`);
      await dialogue.getByRole("button", { name: t.pays.continuer }).click();
    }
    await expect(page).toHaveURL(/\/paiement\/simulation\?session=cs_simule_/);
    await expect(page.getByText(t.paiement.renonciation)).toBeVisible();
    await capturer(page, `${langue}-3-paiement`);
    await page.getByLabel(t.paiement.renonciation).check();
    await page.getByRole("button", { name: t.simulation.payer, exact: true }).click();
    await expect(page.getByRole("alertdialog").getByRole("heading", { name: t.merciRecharge.titre })).toBeVisible();
    expect(new URL(page.url()).origin).toBe(langue === "fr" ? SITE.fr : SITE.autres);
    await capturer(page, `${langue}-4-merci`);
  });
}

test("F16-AC30 — Mrs Hughes au Royaume-Uni : refus, puis le marchand ; Français en voyage ; administration", async ({ page }) => {
  test.setTimeout(180_000);
  const t = CATALOGUES.en.etoiles;
  await ouvrirMonCompte(page, "en", "GB");
  // La recharge proposée quand une aide est refusée faute d'étoiles : le pays prend sa place
  await page.evaluate(() => void window.dispatchEvent(new Event("plus-d-etoiles")));
  const dialogue = page.getByRole("alertdialog");
  await capturer(page, "gb-1-plus-d-etoiles");
  await dialogue.locator(".btn--primaire").click();
  await expect(dialogue.getByText(t.pays.marchand)).toBeVisible();
  await capturer(page, "gb-2-marchand");
  await dialogue.getByRole("combobox").selectOption("CL");
  await expect(dialogue.getByText(t.pays.refus)).toBeVisible();
  await expect(dialogue.locator(".btn--primaire")).toBeDisabled();
  await capturer(page, "gb-3-refus");
  await dialogue.getByRole("combobox").selectOption("GB");
  await dialogue.locator(".btn--primaire").click();
  await expect(page.getByText(t.simulation.marchand)).toBeVisible();
  await capturer(page, "gb-4-paiement");
  await page.getByRole("button", { name: t.simulation.payer, exact: true }).click();
  await expect(page.getByRole("alertdialog").getByRole("heading", { name: t.merciRecharge.titre })).toBeVisible();
  const [vente] = await sql("select voie, pays from public.paiements order by recu_le desc limit 1");
  expect(vente).toEqual({ voie: "marchand", pays: "GB" });
  await sql("update public.paiements set taxe = 83 where voie = 'marchand'");

  // Le marchand éteint, le Royaume-Uni est refusé
  await sql("update public.reglages_application set marchand_hors_union = false");
  await aller(page, `${SITE.autres}/compte`);
  await page.getByRole("button", { name: /100/ }).click();
  await expect(page.getByRole("alertdialog").getByText(t.pays.refus)).toBeVisible();

  // Un compte français à Genève se voit demander son pays ; en français, rien de plus
  await sql("update public.reglages_application set marchand_hors_union = true");
  await page.context().clearCookies();
  await ouvrirMonCompte(page, "fr", "CH");
  await page.getByRole("button", { name: /100/ }).click();
  await expect(page.getByRole("alertdialog").getByText(CATALOGUES.fr.etoiles.pays.marchand)).toBeVisible();
  await capturer(page, "fr-suisse");

  // Au Maroc, que le marchand ne couvre pas, il achète en direct, sans question
  await page.context().clearCookies();
  await ouvrirMonCompte(page, "fr", "MA");
  await page.getByRole("button", { name: /100/ }).click();
  await page.waitForURL(/\/paiement\/simulation/);
  await expect(page.getByText(CATALOGUES.fr.etoiles.simulation.marchand)).toBeHidden();
  await capturer(page, "fr-maroc");

  // L'administration : le marchand, la taxe, l'Union hors de France, une vente à vérifier
  await sql("insert into public.paiements (session, enseignant_id, achat, montant, voie, pays, pays_declare, a_verifier) select 'cs_test_capture_' || n, e.id, 'recharge', 500, 'direct', p, d, n = 2 from (values (1, 'DE', 'DE'), (2, 'GB', 'FR')) v(n, p, d), (select id from auth.users where email like 'parcours-%@exemple.test' limit 1) e");
  await page.context().clearCookies();
  const admin = await compteEn("fr");
  await sql("update public.enseignants set createur = true where id = $1", [admin.id]);
  await connecter(page, admin);
  await page.waitForURL(/\/projets?/, { timeout: 60_000 });
  await aller(page, "/admin");
  await expect(page.getByText("Ventes hors de l’Union")).toBeVisible();
  await capturer(page, "administration");
});
