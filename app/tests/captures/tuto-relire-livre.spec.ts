import { test, type Locator, type Page } from "@playwright/test";
import { aller, sql, supprimerComptes } from "../parcours/outils";
import { COQUILLE, CORRIGE, HISTOIRE_A_RELIRE } from "./histoire-des-tutos";
import { type Boite, dossierDesCaptures, ECRAN, ecrireBoites, L, L_dans, remplacerAdresse } from "./langue-des-tutos";
import { adulteDuLivre, apercuPret, boiteDuMot, colonneDuProjet, commencePar, semerLeLivre, suivreLApercu } from "./livre-des-tutos";

/**
 * Les vrais écrans du tuto « Relire le livre » (V1/video/tuto-relire-livre/SCRIPT.md), joués sur la
 * base locale : npx playwright test --config playwright.local.config.ts tuto-relire-livre
 *
 * Même méthode que tuto-relire.spec.ts : chaque écran en PNG (1440 × 810, densité 2) et
 * boites.json / boites.js, la place de ce que la vidéo vise. Ce n'est pas un test.
 * Dans une autre langue : LANGUE=de devant la commande (F16, lot 10) ; l'histoire est dans
 * histoire-des-tutos.ts, le livre semé et la place d'un mot dans l'aperçu dans livre-des-tutos.ts.
 * La suite du tuto 7 : toutes les scènes de « Le secret de la forêt bleue » sont validées, chacune
 * avec son image. Mme Laurent déclare « La carte qui brille » prête pour le livre ; les autres le
 * sont déjà (saut du temps). Au Livre, « Relire » : les trois premières tâches sont faites, elle lit
 * l'aperçu, corrige une coquille dans la scène ouverte à côté, puis déclare « J'ai relu le livre ».
 * Inventé pour la vidéo, sur un compte d'essai supprimé à la fin ; les images viennent de
 * V1/video/tuto-relire-livre/images/ (créées par outils/image-ia.mts). Les aides de l'IA sont éteintes.
 */
const dossier = dossierDesCaptures("tuto-relire-livre");
const LARGEUR = 1440;
const HAUTEUR = 810;

const boites: Record<string, Record<string, Boite>> = {};
let n = 0;

async function boite(cible: Locator): Promise<Boite | null> {
  if (!(await cible.count())) return null;
  const b = await cible.first().boundingBox({ timeout: 3000 }).catch(() => null);
  if (!b) return null;
  return { x: Math.round(b.x), y: Math.round(b.y), l: Math.round(b.width), h: Math.round(b.height) };
}

/** Nettoie l'écran : badge du serveur de développement, messages, adresse locale. */
async function nettoyer(page: Page): Promise<void> {
  await page.evaluate(() => document.querySelectorAll<HTMLElement>(".message").forEach((m) => (m.style.visibility = "hidden")));
  await remplacerAdresse(page);
}

/**
 * Un écran, et la place des éléments que la vidéo désigne. survol : la souris reste sur cet
 * élément ; tenue : la souris reste où elle est. mots : la place de mots dans un élément ;
 * autres : des places déjà mesurées (un mot de l'aperçu).
 */
async function capturer(
  page: Page, nom: string, cibles: Record<string, Locator> = {}, survol?: Locator | "tenue", mots: Record<string, [string, string]> = {},
  autres: Record<string, Boite> = {},
): Promise<void> {
  n += 1;
  const cle = `${String(n).padStart(2, "0")}-${nom}`;
  if (survol === "tenue") {
    // rien
  } else if (survol) await survol.hover();
  else await page.mouse.move(LARGEUR - 1, HAUTEUR - 1);
  await page.waitForTimeout(700);
  await nettoyer(page);
  const places: Record<string, Boite> = {};
  for (const [quoi, cible] of Object.entries(cibles)) {
    const b = await boite(cible);
    if (b) places[quoi] = b;
  }
  for (const [quoi, [sel, mot]] of Object.entries(mots)) {
    const b = await boiteDuMot(page, sel, mot);
    if (b) places[quoi] = b;
  }
  Object.assign(places, autres);
  places._fenetre = { x: 0, y: await page.evaluate(() => window.scrollY), l: LARGEUR, h: HAUTEUR };
  boites[cle] = places;
  await page.screenshot({ path: `${dossier}/${cle}.png` });
}

test.use(ECRAN);
test.afterAll(async () => {
  await supprimerComptes();
});

test("Relire le livre : les écrans du tuto", async ({ page }) => {
  test.setTimeout(600_000);
  const { compte, base } = await adulteDuLivre(page);
  // l'image du premier passage, moins large : sa coquille reste dans l'aperçu, sans défiler
  const { projet, ids } = await semerLeLivre(base, compte, HISTOIRE_A_RELIRE, { etat: "valide", largeur: (cle) => (cle === "fete" ? 65 : 100) });
  const livreCompose = suivreLApercu(page);

  const colonne = colonneDuProjet(page);
  const livre = colonne.getByRole("link", { name: commencePar("Livre") });

  // 2 — La scène validée de Sacha, son image en place : « Prête pour le livre »
  const carte = ids.get("carte")!;
  await aller(page, `/projet/${projet}/scene/${carte}`);
  await page.locator("html[data-pret]").waitFor();
  const copie = page.locator('.copie__texte[contenteditable="true"]');
  await copie.waitFor();
  await page.waitForTimeout(2000);
  const fiche = page.locator(".carnet-fiche--decision");
  const lieux = () => ({
    colonne, livre, copie, fiche,
    image: copie.locator("img").first(),
    tampon: page.locator("summary.tampon--menu").first(),
    prete: fiche.getByRole("button", { name: L("Prête pour le livre") }),
    fait: fiche.locator(".decision__fait"),
  });
  await capturer(page, "scene", lieux());
  await capturer(page, "survol-prete", lieux(), lieux().prete);
  await lieux().prete.click();
  await fiche.locator(".decision__fait").waitFor();
  await page.waitForTimeout(1200);
  await capturer(page, "prete", lieux());

  // Saut du temps : toutes les autres scènes sont prêtes
  await sql("update scenes set etat = 'prete' where projet_id = $1", [projet]);

  // 3 — « Livre », puis « Relire » : quatre tâches, les trois premières faites
  await capturer(page, "survol-livre", lieux(), livre);
  await livre.click();
  await page.waitForURL(/\/livre/);
  await page.locator("html[data-pret]").waitFor();
  await apercuPret(page);
  await page.waitForTimeout(2500);
  const etapes = page.getByRole("navigation", { name: L("Étapes du livre") });
  const relire = etapes.getByRole("link").filter({ hasText: L_dans("Relire") });
  const tache = (nom: RegExp) => page.locator(".fil__b").filter({ hasText: nom }).first();
  const lieuxL = () => ({
    colonne, livre, etapes, relire,
    chemins: etapes.getByRole("link").filter({ hasText: L_dans("Vérifier les chemins") }),
    ficheRelire: page.locator(".carnet-fiche--decision.controles"),
    taches: page.locator(".fil-taches"),
    ecrire: tache(L_dans("Ce qui reste à écrire")),
    graves: tache(L_dans("Erreurs graves")),
    confirmer: tache(L_dans("À confirmer")),
    lire: tache(L_dans("Lire et corriger")),
    panneau: page.locator(".tache-panneau"),
    ok: page.locator(".tache-panneau .tache__ok").first(),
    continuer: page.getByRole("button", { name: L("Continuer") }),
    aide: page.locator(".tache-panneau .tache__aide").first(),
    declarer: page.getByRole("button", { name: L("J’ai relu le livre") }),
    suite: page.locator(".controles__suite"),
    apercu: page.locator(".apercu"),
    pages: page.locator(".apercu__pages"),
    page1: page.locator(".apercu__page").first(),
    etat: page.locator(".apercu__etat"),
  });
  await capturer(page, "livre", lieuxL());
  await capturer(page, "survol-relire", lieuxL(), relire);
  await relire.click();
  await page.waitForTimeout(1500);
  await capturer(page, "relire", lieuxL());
  await capturer(page, "survol-ecrire", lieuxL(), lieuxL().ecrire);
  await lieuxL().ecrire.click();
  await capturer(page, "ecrire", lieuxL());
  for (const nom of ["graves", "confirmer", "lire"]) {
    await capturer(page, `survol-continuer-${nom}`, lieuxL(), lieuxL().continuer);
    await lieuxL().continuer.click();
    await capturer(page, nom, lieuxL());
  }

  // 4 — L'aperçu ; la coquille du premier passage ; un clic l'ouvre à côté ; « branches » corrigé sur place
  const premier = ids.get("fete")!;
  const coquilleLivre = await livreCompose.mot(COQUILLE, { scene: premier });
  await capturer(page, "apercu", lieuxL(), undefined, {}, { coquilleLivre });
  // la coquille, au premier paragraphe du passage
  const clic = { x: coquilleLivre.x + coquilleLivre.l / 2, y: coquilleLivre.y + coquilleLivre.h * 0.55 };
  await page.mouse.move(clic.x, clic.y);
  await capturer(page, "survol-passage", lieuxL(), "tenue");
  await page.mouse.click(clic.x, clic.y);
  const copieA = page.locator('.a-cote .copie__texte[contenteditable="true"]');
  await copieA.waitFor({ timeout: 30_000 });
  await page.waitForTimeout(2500);
  const lieuxA = () => ({
    ...lieuxL(),
    aCote: page.locator(".a-cote"),
    tete: page.locator(".a-cote__tete"),
    copie: copieA,
    fermer: page.locator(".a-cote__fermer"),
    choisie: page.locator(".apercu__choisie").first(),
  });
  const SEL = '.a-cote .copie__texte[contenteditable="true"]';
  await capturer(page, "a-cote", lieuxA(), undefined, { coquille: [SEL, COQUILLE] });
  const b = await boiteDuMot(page, SEL, COQUILLE);
  if (!b) throw new Error("coquille introuvable");
  await page.mouse.move(b.x + b.l / 2, b.y + b.h / 2);
  await capturer(page, "survol-coquille", lieuxA(), "tenue", { coquille: [SEL, COQUILLE] });
  await page.mouse.dblclick(b.x + b.l / 2, b.y + b.h / 2);
  await page.waitForTimeout(300);
  await capturer(page, "coquille-choisie", lieuxA(), "tenue", { coquille: [SEL, COQUILLE] });
  for (const [i, lettre] of [...CORRIGE].entries()) {
    await page.keyboard.type(lettre);
    const nom = i === CORRIGE.length - 1 ? "corrige" : `corrige-${i + 1}`;
    await capturer(page, nom, lieuxA(), "tenue", { corrige: [SEL, CORRIGE.slice(0, i + 1)] });
  }
  // enregistré, puis l'aperçu se recompose
  await page.waitForTimeout(3500);
  await capturer(page, "corrige-enregistre", lieuxA(), undefined, { corrige: [SEL, CORRIGE] });
  await page.waitForTimeout(6000);
  await apercuPret(page);
  await page.waitForTimeout(2000);
  const corrigeLivre = await livreCompose.mot(CORRIGE, { scene: premier });
  await capturer(page, "apercu-corrige", lieuxA(), undefined, { corrige: [SEL, CORRIGE] }, { corrigeLivre });

  // 5 — « Fermer », puis « J'ai relu le livre »
  await capturer(page, "survol-fermer", lieuxA(), lieuxA().fermer);
  await lieuxA().fermer.click();
  await page.locator(".fil-taches").waitFor();
  await page.waitForTimeout(2500);
  await capturer(page, "fiche-revenue", lieuxL());
  await capturer(page, "survol-declarer", lieuxL(), lieuxL().declarer);
  await lieuxL().declarer.click();
  await page.locator(".tache-panneau").getByText(L_dans("Livre relu.")).waitFor();
  await page.waitForTimeout(2000);
  await capturer(page, "relu", lieuxL());

  // 6 — « Étape suivante : Vérifier les chemins »
  await capturer(page, "survol-suite", lieuxL(), lieuxL().suite);

  ecrireBoites(dossier, "tuto-relire-livre.spec.ts", boites);
});
