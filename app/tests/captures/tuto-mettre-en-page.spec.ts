import { writeFileSync } from "node:fs";
import { test, type Locator, type Page } from "@playwright/test";
import { aller, supprimerComptes } from "../parcours/outils";
import { ELEVES, HISTOIRE } from "./histoire-des-tutos";
import { type Boite, dossierDesCaptures, ECRAN, ecrireBoites, L, L_dans, LANGUE, remplacerAdresse } from "./langue-des-tutos";
import { adulteDuLivre, apercuPret, colonneDuProjet, commencePar, deposer, semerLeLivre } from "./livre-des-tutos";

/**
 * Les vrais écrans du tuto « Mettre en page » (V1/video/tuto-mettre-en-page/SCRIPT.md), joués
 * sur la base locale : npx playwright test --config playwright.local.config.ts tuto-mettre-en-page
 *
 * Même méthode que tuto-verifier-chemins.spec.ts : chaque écran en PNG (1440 × 810, densité 2) et
 * boites.json / boites.js, la place de ce que la vidéo vise. Ce n'est pas un test.
 * La suite du tuto 9 : « Le secret de la forêt bleue » est relu, ses chemins vérifiés (le choix de
 * Rayan relié, « Le passage secret » gardé par « C'est voulu »). On ouvre « Mettre en page » : la
 * taille du texte, le livre en petit qui suit, les pages de début et de fin (la page des auteurs et
 * ses prénoms), l'aperçu en double page, puis « La mise en page me convient ». L'ordre des passages
 * n'est pas décidé : aucun doute ne grise la déclaration. Inventé pour la vidéo, sur un compte
 * d'essai supprimé à la fin ; les images viennent de V1/video/tuto-relire-livre/images/. Les aides
 * de l'IA sont éteintes. Dans une autre langue : LANGUE=de devant la commande (F16, lot 10) ;
 * l'histoire est dans histoire-des-tutos.ts, le livre semé dans livre-des-tutos.ts.
 */
const dossier = dossierDesCaptures("tuto-mettre-en-page");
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
 * élément ; tenue : la souris reste où elle est. autres : des places déjà mesurées.
 */
async function capturer(
  page: Page, nom: string, cibles: Record<string, Locator> = {}, survol?: Locator | "tenue", autres: Record<string, Boite> = {},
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
  Object.assign(places, autres);
  places._fenetre = { x: 0, y: await page.evaluate(() => window.scrollY), l: LARGEUR, h: HAUTEUR };
  boites[cle] = places;
  await page.screenshot({ path: `${dossier}/${cle}.png` });
}

/**
 * Une page entière, de son haut jusqu'à `hauteur` points (la vidéo la fait défiler sous ce qui reste
 * collé en haut) ; les boîtes sont en points de la page. La fenêtre revient ensuite là où elle était.
 */
async function capturerPage(page: Page, nom: string, hauteur: number, cibles: Record<string, Locator> = {}, cacher: string[] = []): Promise<void> {
  n += 1;
  const cle = `${String(n).padStart(2, "0")}-${nom}`;
  const avant = await page.evaluate(() => window.scrollY);
  await page.mouse.move(LARGEUR - 1, HAUTEUR - 1);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(900);
  await nettoyer(page);
  const places: Record<string, Boite> = {};
  for (const [quoi, cible] of Object.entries(cibles)) {
    const b = await boite(cible);
    if (b) places[quoi] = b;
  }
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const h = Math.min(hauteur, total);
  places._fenetre = { x: 0, y: 0, l: LARGEUR, h };
  boites[cle] = places;
  // ce qui reste collé en haut de la fenêtre est retiré de la page entière : la vidéo le pose par-dessus
  await page.evaluate((sels) => sels.forEach((s) => document.querySelectorAll<HTMLElement>(s).forEach((e) => (e.style.visibility = "hidden"))), cacher);
  await page.screenshot({ path: `${dossier}/${cle}.png`, fullPage: true, clip: { x: 0, y: 0, width: LARGEUR, height: h } });
  await page.evaluate((sels) => sels.forEach((s) => document.querySelectorAll<HTMLElement>(s).forEach((e) => (e.style.visibility = ""))), cacher);
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), avant);
  await page.waitForTimeout(600);
}

const descendre = async (page: Page, y: number) => {
  await page.evaluate((h) => window.scrollTo({ top: h, behavior: "instant" }), y);
  await page.waitForTimeout(700);
};

test.use(ECRAN);
test.afterAll(async () => {
  await supprimerComptes();
});

/** L'arbre d'accessibilité de la page, pour régler le script (ARBRE=1). */
async function arbre(page: Page, nom: string): Promise<void> {
  if (!process.env.ARBRE) return;
  writeFileSync(`${dossier}/arbre-${nom}.txt`, await page.locator("body").ariaSnapshot());
}

/** La petite double page est dessinée (deux toiles peintes) */
async function petitPret(page: Page): Promise<void> {
  await page.locator(".reglages__cote canvas").first().waitFor({ timeout: 120_000 });
  await page.waitForTimeout(2500);
}

/**
 * Les prénoms sur la petite page des auteurs (une image) : les lignes dessinées de la toile. De haut en bas, la mention de
 * l'état du livre, la phrase d'introduction, les prénoms sur trois colonnes, l'enseignante, le bas de page.
 */
async function prenomsEnPetit(page: Page): Promise<Boite | null> {
  return page.locator(".cx--page canvas").first().evaluate((e, rangs) => {
    const toile = e as HTMLCanvasElement;
    const { width: l, height: h } = toile;
    const px = toile.getContext("2d")!.getImageData(0, 0, l, h).data;
    const lignes: { y: number; fin: number; x: number; droite: number }[] = [];
    for (let y = 0; y < h; y++) {
      let x = -1, droite = -1;
      // les bords de la page, sans texte, ne comptent pas
      for (let i = Math.round(l * 0.03); i < l * 0.97; i++) {
        const k = (y * l + i) * 4;
        if (px[k + 3] > 40 && px[k] + px[k + 1] + px[k + 2] < 600) {
          if (x < 0) x = i;
          droite = i;
        }
      }
      if (x < 0) continue;
      const d = lignes.at(-1);
      if (d && y - d.fin <= 1) Object.assign(d, { fin: y, x: Math.min(d.x, x), droite: Math.max(d.droite, droite) });
      else lignes.push({ y, fin: y, x, droite });
    }
    const les = lignes.filter((r) => r.fin - r.y >= 2);
    const noms = les.slice(-2 - rangs, -2);
    if (noms.length < rangs) return null;
    const r = toile.getBoundingClientRect();
    const e1 = r.width / l, e2 = r.height / h;
    const x = Math.min(...noms.map((n) => n.x)), droite = Math.max(...noms.map((n) => n.droite));
    return {
      x: Math.round(r.x + x * e1), y: Math.round(r.y + noms[0].y * e2),
      l: Math.round((droite - x) * e1), h: Math.round((noms.at(-1)!.fin - noms[0].y) * e2),
    };
  }, Math.ceil(ELEVES.length / 3));
}

test("Mettre en page : les écrans du tuto", async ({ page }) => {
  test.setTimeout(900_000);
  const { compte, base } = await adulteDuLivre(page);
  // Tout est prêt ; la page de titre porte le portrait des héros, la page de fin est dans le livre
  const { projet } = await semerLeLivre(base, compte, HISTOIRE, {
    apres: async ({ projet: id }) => ({
      livre_relu_le: new Date().toISOString(), derniere_etape_livre: "chemins",
      pages_du_livre: { titre: { illustration: await deposer(base, compte, id, "portrait") }, fin: { presente: true } },
    }),
  });

  // Le tuto 9, joué hors caméra : « Le passage secret » gardé par « C'est voulu », les chemins vérifiés
  await aller(page, `/projet/${projet}/livre?etape=chemins`);
  await page.locator("html[data-pret]").waitFor();
  await page.locator(".carnet-fiche--decision.controles").waitFor();
  await page.locator(".fil__b").filter({ hasText: L_dans("Passages à confirmer") }).first().click();
  await page.locator(".tache-panneau").getByRole("button", { name: L("C’est voulu") }).click();
  await page.locator(".tache-panneau .acceptes").waitFor({ timeout: 15_000 });
  await base.from("projets").update({ chemins_verifies_le: new Date().toISOString(), derniere_etape_livre: "chemins" }).eq("id", projet);

  const colonne = colonneDuProjet(page);
  const livre = colonne.getByRole("link", { name: commencePar("Livre") });

  // 2 — Parties et chapitres, puis « Livre », qui se rouvre sur « Vérifier les chemins » ; puis « Mettre en page »
  await aller(page, `/projet/${projet}/plan`);
  await page.locator("html[data-pret]").waitFor();
  await page.waitForTimeout(2000);
  await capturer(page, "plan", { colonne, livre });
  await capturer(page, "survol-livre", { colonne, livre }, livre);
  await livre.click();
  await page.waitForURL(/\/livre/);
  await page.locator("html[data-pret]").waitFor();
  await page.locator(".carnet-fiche--decision.controles").waitFor();
  await page.waitForTimeout(2500);
  const etapes = page.getByRole("navigation", { name: L("Étapes du livre") });
  const enPage = etapes.getByRole("link").filter({ hasText: L_dans("Mettre en page") });
  const groupe = (nom: string) => page.locator(".reglages__colonne").getByText(L(nom)).locator("..");
  const lieuxR = () => ({
    colonne, livre, etapes, enPage,
    volets: page.locator(".volets"),
    bascule: page.locator(".volets .bascule"),
    ongletReglages: page.locator(".volets").getByRole("tab", { name: L_dans("Réglages du livre") }),
    ongletApercu: page.locator(".volets").getByRole("tab", { name: L_dans("Aperçu") }),
    convient: page.getByRole("button", { name: L("La mise en page me convient") }),
    terminee: page.locator(".volets__coche"),
    imprimer: page.locator(".volets").getByRole("link", { name: L_dans("Imprimer et partager") }),
    fait: page.locator(".volets__fait"),
    texte: page.locator("section[aria-labelledby='texte-pages-t']"),
    police: page.getByRole("radiogroup", { name: L("Police") }),
    taille: page.getByRole("group", { name: L("Taille du texte") }),
    grande: page.getByRole("group", { name: L("Taille du texte") }).getByRole("button", { name: L("Grande") }),
    alignement: page.getByRole("radiogroup", { name: L("Alignement du récit") }),
    groupePolice: groupe("Police"),
    groupeTaille: groupe("Taille du texte"),
    groupeAlignement: groupe("Alignement du récit"),
    cote: page.locator(".reglages__cote"),
    petit: page.locator(".reglages__livre"),
    petitPages: page.locator(".reglages__livre canvas").first().locator(".."),
    ...(LANGUE === "fr" ? {} : { petitRecit: page.locator(".reglages__livre canvas").nth(1).locator("..") }),
    voirApercu: page.getByRole("button", { name: L("Voir l’aperçu") }),
    etat: page.locator(".reglages__etat"),
    pages: page.locator("section[aria-labelledby='pages-t']"),
    liste: page.locator(".pages-du-livre"),
    pageTitre: page.locator(".page-du-livre").filter({ hasText: L_dans("Page de titre") }),
    pageAuteurs: page.locator(".page-du-livre").filter({ hasText: L_dans("Page des auteurs") }),
    pageFin: page.locator(".page-du-livre").filter({ hasText: L_dans("Page de fin") }),
    modifierAuteurs: page.locator(".page-du-livre").filter({ hasText: L_dans("Page des auteurs") }).getByRole("button", { name: L("Modifier") }),
    panneau: page.locator(".cx--page"),
    prenoms: page.locator(".cx--page textarea").first(),
    ordre: page.locator("section[aria-labelledby='ordre-t']"),
  });
  await capturer(page, "livre", lieuxR());
  await arbre(page, "livre");
  await capturer(page, "survol-page", lieuxR(), enPage);
  await enPage.click();
  await page.locator(".volets").waitFor();
  await petitPret(page);
  await capturer(page, "reglages", lieuxR());
  await arbre(page, "reglages");

  // 3 — la taille du texte : « Grande » ; le livre en petit suit
  await capturer(page, "survol-grande", lieuxR(), lieuxR().grande);
  await lieuxR().grande.click();
  await page.waitForTimeout(300);
  await capturer(page, "grande", lieuxR(), "tenue");
  // l'aperçu se recompose sur le serveur : la petite double page change
  await page.waitForTimeout(6000);
  await page.locator(".reglages__etat").filter({ hasText: L_dans("Enregistré") }).waitFor({ timeout: 30_000 }).catch(() => null);
  await page.waitForTimeout(8000);
  await petitPret(page);
  await capturer(page, "grande-petit", lieuxR());
  await arbre(page, "grande-petit");

  // 4 — plus bas : les pages de début et de fin, la page des auteurs et ses prénoms
  await capturerPage(page, "reglages-page", 3000, lieuxR(), [".volets", ".reglages__cote"]);
  const yPages = await page.evaluate(() => {
    const s = document.querySelector("section[aria-labelledby='pages-t']") as HTMLElement | null;
    return s ? Math.max(0, Math.round(s.getBoundingClientRect().top + window.scrollY - 150)) : 0;
  });
  await descendre(page, yPages);
  await capturer(page, "pages", lieuxR());
  await arbre(page, "pages");
  await capturer(page, "survol-auteurs", lieuxR(), lieuxR().modifierAuteurs);
  await lieuxR().modifierAuteurs.click();
  await page.waitForTimeout(1500);
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), yPages);
  await page.locator(".cx--page canvas").first().waitFor({ timeout: 60_000 }).catch(() => null);
  await page.waitForTimeout(2500);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  const prenomsPetits = LANGUE === "fr" ? null : await prenomsEnPetit(page);
  await capturer(page, "auteurs", lieuxR(), undefined, prenomsPetits ? { prenomsPetits } : {});
  await arbre(page, "auteurs");

  // 5 — « Aperçu » : le livre en double page, qu'on feuillette
  await capturer(page, "survol-apercu", lieuxR(), lieuxR().ongletApercu);
  await lieuxR().ongletApercu.click();
  await apercuPret(page);
  await page.locator(".apercu__pages canvas").first().waitFor({ timeout: 60_000 });
  await page.waitForTimeout(4000);
  const lieuxA = () => ({
    ...lieuxR(),
    apercu: page.locator(".apercu"),
    barre: page.locator(".apercu__barre"),
    agrandie: page.getByRole("button", { name: L("Page agrandie") }),
    double: page.getByRole("button", { name: L("Double page") }),
    etalee: page.locator(".apercu__etalee").first(),
    etalees: page.locator(".apercu__pages"),
  });
  await capturer(page, "apercu", lieuxA());
  await arbre(page, "apercu");
  const yApercu = await page.evaluate(() => window.scrollY);
  // les doubles pages, peintes une à une en descendant
  for (let y = 0; y <= 5200; y += 650) {
    await descendre(page, y);
    await page.waitForTimeout(700);
  }
  await descendre(page, 0);
  await page.waitForTimeout(1500);
  await capturerPage(page, "apercu-page", 6000, lieuxA());
  const rangees = await page.evaluate(() => [...document.querySelectorAll(".apercu__etalee")].slice(0, 12).map((e) => Math.round(e.getBoundingClientRect().top + window.scrollY)));
  const cleA = Object.keys(boites).find((k) => k.endsWith("apercu-page"))!;
  rangees.forEach((y, i) => (boites[cleA][`rangee${i}`] = { x: 0, y, l: LARGEUR, h: 0 }));
  // feuilleté dans la vidéo jusqu'à la sixième double page, à la même hauteur que la deuxième en arrivant
  const yFin = rangees[5] - (rangees[1] - yApercu);
  boites[cleA]._feuillete = { x: 0, y: yApercu, l: rangees[1] - yApercu, h: yFin };
  await descendre(page, yFin);
  await page.waitForTimeout(1500);
  await capturer(page, "apercu-fin", lieuxA());

  // 6 — « La mise en page me convient » : « Mise en page terminée », « Imprimer et partager »
  await capturer(page, "survol-convient", lieuxA(), lieuxA().convient);
  await lieuxA().convient.click();
  await page.locator(".volets__coche").waitFor({ timeout: 15_000 });
  await page.waitForTimeout(2500);
  await capturer(page, "convient", lieuxA());
  await arbre(page, "convient");
  await capturer(page, "survol-imprimer", lieuxA(), lieuxA().imprimer);

  ecrireBoites(dossier, "tuto-mettre-en-page.spec.ts", boites);
});
