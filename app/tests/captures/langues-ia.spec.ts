import { randomBytes, randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";
import { aller, baseDe, connecter, masquerAides, retenirCompte, semerPartie, semerProjet, service, supprimerComptes } from "../parcours/outils";
import type { Langue } from "@/langues/langues";
import type { LangueDuLivre } from "@/langues/livre/langues";

/**
 * Les aides et le micro dans la langue du livre (F16, lot 5) : les ✦ et la dictée d'une scène, là où ils
 * se montrent. Contre le serveur local déjà lancé ; aucun bouton ✦ n'est cliqué :
 *   npx playwright test --config playwright.local.config.ts langues-ia
 */
const DOSSIER = resolve(__dirname, "../../test-results/captures/langues-ia");
const CAS: { ecran: Langue; livre: LangueDuLivre; micro: boolean }[] = [
  { ecran: "fr", livre: "fr", micro: true },
  { ecran: "de", livre: "de", micro: true },
  { ecran: "fr", livre: "ca", micro: true },
  { ecran: "fr", livre: "br", micro: false },
];

test.afterEach(async () => {
  await supprimerComptes();
});

for (const { ecran, livre, micro } of CAS) {
  test(`écrans en ${ecran}, livre en ${livre}`, async ({ page }) => {
    mkdirSync(DOSSIER, { recursive: true });
    const courriel = `parcours-${randomUUID()}@exemple.test`;
    const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
    const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, user_metadata: { langue: ecran } });
    if (error || !data.user) throw new Error(error?.message);
    await retenirCompte(courriel);
    const compte = { id: data.user.id, courriel, motDePasse };
    const base = await baseDe(compte);
    await masquerAides(base, compte);
    const projet = await semerProjet(base, compte, "personnel", "choix", "La lanterne");
    await base.from("projets").update({ langue: livre }).eq("id", projet);
    const { chapitres } = await semerPartie(base, projet, "Le lac", [{ titre: "Le ponton", scenes: ["La cloche"] }]);
    await connecter(page, compte);
    await page.waitForURL(/\/projet/, { timeout: 60_000 });

    await aller(page, `/projet/${projet}/scene/${chapitres[0].scenes[0]}`);
    await expect(page.locator(".copie").first()).toBeVisible();
    expect(await page.locator("[data-dictee]").count() > 0, "le micro").toBe(micro);
    expect(await page.locator(".btn--ia").count(), "les ✦").toBeGreaterThan(0);
    await page.screenshot({ path: `${DOSSIER}/scene-${ecran}-${livre}.png` });

    await aller(page, `/projet/${projet}/preparation`);
    await page.waitForTimeout(800);
    expect(await page.locator("[data-dictee]").count() > 0, "le micro").toBe(micro);
    await page.screenshot({ path: `${DOSSIER}/preparation-${ecran}-${livre}.png` });
  });
}
