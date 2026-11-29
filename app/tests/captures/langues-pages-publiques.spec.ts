import { mkdirSync } from "node:fs";
import { test, type Page } from "@playwright/test";
import { cheminDansLaLangue } from "@/langues/adresses";
import type { Langue } from "@/langues/langues";
import { motsFrancaisTrouves, texteDeLaPage } from "@/langues/reperes";
import { aller } from "../parcours/outils";

/**
 * Les pages publiques rendues dans chaque langue (F16, lot 8), pour la relecture indépendante par un enseignant du pays.
 * Contre le serveur local déjà lancé :
 *   LANGUE=de npx playwright test --config playwright.local.config.ts langues-pages-publiques
 * Une page longue se découpe en écrans. À la fin, les mots français repères lus sur chaque page (F16-AC38), titres des
 * livres français et passages en français (`lang="fr"`) mis à part, et les liens qui sortent de la langue.
 */
const LANGUES_A_VOIR = (process.env.LANGUE?.split(",") ?? ["en", "de", "es", "it"]) as Exclude<Langue, "fr">[];
const SITE = "http://onceuponaclassroom.localhost:4840";
const PAGES: [string, string, number][] = [
  ["/", "accueil", 1500], ["/aide", "aide", 1500], ["/guide/ecrire-un-livre-dont-vous-etes-le-heros", "guide", 1500], ["/creer-un-livre-dont-vous-etes-le-heros", "auteur-seul", 1500],
  ["/livre-jeu-en-langue-etrangere", "professeurs", 1500], ["/bibliotheque", "bibliotheque", 1200], ["/ressources", "ressources", 1200], ["/conditions", "conditions", 1700],
  ["/confidentialite", "confidentialite", 1700], ["/mentions-legales", "mentions", 1200], ["/modeles/information-des-familles", "modele-familles", 1400], ["/modeles/contrat-de-sous-traitance", "modele-contrat", 1700],
];
const NOMS = /Électro Nick|Le labyrinthe oublié|Bouquin mène l’enquête|Ma première aventure|Tu es le héros|Il était une classe|Le hérisson[^.”“»]*|Les passeurs de brume|code général des impôts|\S+\.(?:com|fr)\S*/g;

async function enEcrans(page: Page, dossier: string, nom: string, hauteur: number): Promise<void> {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const largeur = page.viewportSize()!.width;
  let n = 0;
  for (let y = 0; y < total; y += hauteur) {
    n += 1;
    await page.screenshot({ path: `${dossier}/${nom}-${String(n).padStart(2, "0")}.png`, fullPage: true, clip: { x: 0, y, width: largeur, height: Math.min(hauteur, total - y) } });
  }
}

for (const langue of LANGUES_A_VOIR) {
  test(`Pages publiques en ${langue}`, async ({ page }) => {
    test.setTimeout(900_000);
    const dossier = `test-results/captures/publiques/${langue}`;
    mkdirSync(dossier, { recursive: true });
    const oublis: string[] = [];
    const casse: string[] = [];
    page.on("pageerror", (e) => casse.push(`${page.url()} : ${e.message.slice(0, 140)}`));
    const ouvrir = async (adresse: string) => {
      await aller(page, `${SITE}${adresse}`);
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; } details > * { display: revert; }" });
      // Les questions de l'« Aide » s'ouvrent toutes ; les images à chargement différé se chargent
      await page.evaluate(async () => {
        for (const d of document.querySelectorAll("details")) d.open = true;
        for (const i of document.querySelectorAll("img")) i.loading = "eager";
        await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((f) => { i.onload = i.onerror = f; setTimeout(f, 8000); }))));
      });
      await page.waitForTimeout(600);
    };
    const lire = async (nom: string) => {
      const html = await page.evaluate(() => {
        const copie = document.body.cloneNode(true) as HTMLElement;
        // Un passage en français se dit comme tel (`lang`, `hreflang`) : il n'est pas oublié
        for (const e of copie.querySelectorAll("[lang=fr], [hreflang=fr], script, style")) e.remove();
        return copie.outerHTML;
      });
      const mots = motsFrancaisTrouves(texteDeLaPage(html).replace(NOMS, " "));
      if (mots.length) oublis.push(`${nom} : ${mots.join(", ")}`);
      const liens = await page.locator("main a[href^='/'], header a[href^='/'], footer a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
      const prefixe = langue === "en" ? "" : `/${langue}`;
      const dehors = [...new Set(liens.filter((h) => !(h === prefixe || h.startsWith(`${prefixe}/`) || (langue === "en" && h === "/"))))];
      if (dehors.length) oublis.push(`${nom}, liens hors de la langue : ${dehors.join(" ")}`);
      const coupees = await page.evaluate(() => Math.max(...[...document.querySelectorAll("header, main, footer")].map((e) => e.getBoundingClientRect().right)) - document.documentElement.clientWidth);
      if (coupees > 1) oublis.push(`${nom} : la page déborde de ${coupees} points en largeur`);
      const absentes = await page.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.currentSrc.slice(-90)));
      if (absentes.length) oublis.push(`${nom} : images absentes ${absentes.join(" ")}`);
    };
    for (const [interne, nom, h] of PAGES) {
      await page.setViewportSize({ width: 1366, height: 900 });
      await ouvrir(cheminDansLaLangue(langue, interne));
      await lire(nom);
      await enEcrans(page, dossier, nom, h);
    }
    // Sur téléphone : les pages de premier rang
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [interne, nom] of [["/", "accueil"], ["/aide", "aide"], ["/livre-jeu-en-langue-etrangere", "professeurs"], ["/creer-un-livre-dont-vous-etes-le-heros", "auteur-seul"], ["/guide/ecrire-un-livre-dont-vous-etes-le-heros", "guide"]] as const) {
      await ouvrir(cheminDansLaLangue(langue, interne));
      await lire(`${nom} (téléphone)`);
      if (nom !== "guide") await enEcrans(page, dossier, `tel-${nom}`, 2600);
    }
    // Un livre et son signalement, les liens qui ne mènent plus à rien, la page introuvable
    await page.setViewportSize({ width: 1366, height: 900 });
    await ouvrir(cheminDansLaLangue(langue, "/bibliotheque"));
    const livre = page.locator("main ul a").first();
    if (await livre.isVisible().catch(() => false)) {
      await livre.click();
      const signaler = page.locator("aside[role=dialog] button.lien").last();
      await signaler.click();
      await page.locator("aside[role=dialog] button[type=submit]").click();
      await page.locator("aside[role=dialog] [role=alert]").waitFor();
      await page.screenshot({ path: `${dossier}/fiche-signaler.png` });
    }
    for (const [adresse, nom] of [[cheminDansLaLangue(langue, "/bibliotheque/livre-absent"), "absent-bibliotheque"], [cheminDansLaLangue(langue, "/lire/bibliotheque/livre-absent"), "absent-lecteur"], [cheminDansLaLangue(langue, "/lire/CODE-FAUX"), "absent-lien"], [`${langue === "en" ? "" : `/${langue}`}/nowhere`, "introuvable"]] as const) {
      await ouvrir(adresse);
      await lire(nom);
      await page.screenshot({ path: `${dossier}/${nom}.png` });
    }
    console.log(`${langue} : ${oublis.length ? `\n  ${oublis.join("\n  ")}` : "aucun mot français oublié, aucun lien hors de la langue"}${casse.length ? `\n  erreurs : ${[...new Set(casse)].join("\n  ")}` : ""}`);
  });
}
