import { mkdirSync } from "node:fs";
import { test, type Page } from "@playwright/test";
import { ADRESSES_DES_EXEMPLES } from "@/domaine/livres-d-exemple";
import { adresseDansLaLangue } from "@/langues/adresses";
import type { Langue } from "@/langues/langues";
import { aller } from "../parcours/outils";

/**
 * La bibliothèque de chaque langue et ses livres d'exemple (F16-AC35, AC46, lot 11) : le rayon, « Autres langues », un
 * tiroir, le lecteur, le passage 27 de l'accueil, « Lire un exemple ». Contre le serveur local déjà lancé, les livres
 * publiés (`npm run livres:traduits -- --charger --publier --accueil`) ; aucune aide n'est demandée.
 *   LANGUE=de npx playwright test --config playwright.local.config.ts langues-bibliotheque
 */
const LANGUES = (process.env.LANGUE?.split(",") ?? ["fr", "en", "de", "es", "it"]) as Langue[];
const SITES = { fr: "http://localhost:4840", langues: "http://onceuponaclassroom.localhost:4840" };

async function pret(page: Page) {
  await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
  await page.evaluate(async () => {
    for (const i of document.querySelectorAll("img")) i.loading = "eager";
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((f) => { i.onload = i.onerror = f; setTimeout(f, 8000); }))));
  });
  await page.waitForTimeout(500);
}

for (const langue of LANGUES) {
  test(`Bibliothèque en ${langue}`, async ({ page }) => {
    test.setTimeout(600_000);
    const dossier = `test-results/captures/bibliotheque/${langue}`;
    mkdirSync(dossier, { recursive: true });
    const vers = (interne: string) => adresseDansLaLangue(langue, interne, SITES);
    for (const [largeur, hauteur, sorte] of [[1366, 900, "ordinateur"], [390, 844, "telephone"]] as const) {
      await page.setViewportSize({ width: largeur, height: hauteur });
      const voir = async (interne: string, nom: string, entiere = false) => {
        await aller(page, vers(interne));
        await pret(page);
        const deborde = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        if (deborde) console.log(`${langue} ${nom} ${sorte} : déborde`);
        await page.screenshot({ path: `${dossier}/${nom}-${sorte}.png`, fullPage: entiere });
      };
      await voir("/bibliotheque", "rayon");
      await voir("/bibliotheque?langue=autres", "autres");
      await voir(`/bibliotheque/${ADRESSES_DES_EXEMPLES[langue].dragon}`, "tiroir");
      await voir(`/bibliotheque/${ADRESSES_DES_EXEMPLES[langue === "fr" ? "de" : "fr"].herisson}`, "tiroir-autre");
      for (const l of ["passeurs", "dragon", "herisson"] as const) {
        if (langue === "fr" && l === "passeurs") continue;
        await voir(`/lire/bibliotheque/${ADRESSES_DES_EXEMPLES[langue][l]}`, `lire-${l}`);
      }
      await aller(page, vers("/"));
      await pret(page);
      const passage = page.locator("section", { has: page.locator("#p27") });
      if (await passage.count()) await passage.first().screenshot({ path: `${dossier}/accueil-27-${sorte}.png` });
    }
  });
}
