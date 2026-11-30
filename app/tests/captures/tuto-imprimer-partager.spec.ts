import { writeFileSync } from "node:fs";
import { test, type Locator, type Page } from "@playwright/test";
import { aller, supprimerComptes } from "../parcours/outils";
import { HISTOIRE, PRESENTATION } from "./histoire-des-tutos";
import { type Boite, dossierDesCaptures, ECRAN, ecrireBoites, L, L_dans, L_ou, LANGUE, lignesDuTexte, remplacerAdresse } from "./langue-des-tutos";
import { adulteDuLivre, deposer, semerLeLivre } from "./livre-des-tutos";

/**
 * Les vrais écrans du tuto « Imprimer et partager » (V1/video/tuto-imprimer-partager/SCRIPT.md),
 * joués sur la base locale, par la suite des captures (serveur 3100, IA simulée : la proposition
 * à la bibliothèque déclenche la relecture de l'IA au compte du porteur, qui ne doit pas partir
 * pour de vrai) : npm run captures -- tuto-imprimer-partager
 * Contre un serveur sans IA simulée (4840), le script s'arrête avant « Proposer le livre ».
 * Dans une autre langue (F16, lot 10) : LANGUE=de PORT_CAPTURES=<port> devant, contre l'application compilée servie en IA
 * simulée sur ce port (variables de playwright.config.ts, plus LANGUES_OUVERTES=1).
 *
 * Même méthode que tuto-mettre-en-page.spec.ts : chaque écran en PNG (1440 × 810, densité 2) et
 * boites.json / boites.js, la place de ce que la vidéo vise. Ce n'est pas un test.
 * La suite du tuto 10 : « Le secret de la forêt bleue » est relu, ses chemins vérifiés, sa mise en
 * page déclarée. On ouvre « Imprimer et partager » : le PDF définitif ; « Partager » : les comptes
 * des élèves, le lien pour les familles, la proposition à la bibliothèque ; puis le livre ouvert par
 * le lien. Inventé pour la vidéo, sur un compte d'essai supprimé à la fin ; les images viennent de
 * V1/video/tuto-relire-livre/images/. Les aides de l'IA sont éteintes.
 */
const dossier = dossierDesCaptures("tuto-imprimer-partager");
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
async function nettoyer(page: Page, messages = false): Promise<void> {
  await page.evaluate((garder) => {
    if (!garder) document.querySelectorAll<HTMLElement>(".message").forEach((m) => (m.style.visibility = "hidden"));
  }, messages);
  await remplacerAdresse(page);
  // l'heure des captures (souvent le soir) : celle d'une fin de journée de classe
  await page.evaluate((francais) => {
    const parcours = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let t = parcours.nextNode(); t; t = parcours.nextNode()) {
      if (!t.nodeValue) continue;
      if (francais) t.nodeValue = t.nodeValue.replace(/\b\d{1,2} h (\d{2})\b/g, "16 h $1");
      else t.nodeValue = t.nodeValue.replace(/(?<![\d:])\d{1,2}:(\d{2})(?![\d:])/g, "16:$1");
    }
  }, LANGUE === "fr");
}

/**
 * Un écran, et la place des éléments que la vidéo désigne. survol : la souris reste sur cet
 * élément ; tenue : la souris reste où elle est. messages : les messages restent à l’écran ;
 * autres : des places déjà mesurées.
 */
async function capturer(
  page: Page, nom: string, cibles: Record<string, Locator> = {}, survol?: Locator | "tenue", autres: Record<string, Boite> = {}, messages = false,
): Promise<void> {
  n += 1;
  const cle = `${String(n).padStart(2, "0")}-${nom}`;
  if (survol === "tenue") {
    // rien
  } else if (survol) await survol.hover();
  else await page.mouse.move(LARGEUR - 1, HAUTEUR - 1);
  await page.waitForTimeout(700);
  await nettoyer(page, messages);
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

test.use({ ...ECRAN, permissions: ["clipboard-read", "clipboard-write"], acceptDownloads: true });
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

test("Imprimer et partager : les écrans du tuto", async ({ page }) => {
  test.setTimeout(900_000);
  const { compte, base } = await adulteDuLivre(page);
  // La page de titre porte le portrait des héros ; la page de fin est dans le livre ; tout est prêt
  const { projet } = await semerLeLivre(base, compte, HISTOIRE, {
    apres: async ({ projet: p }) => ({
      livre_relu_le: new Date().toISOString(), derniere_etape_livre: "chemins",
      pages_du_livre: { titre: { illustration: await deposer(base, compte, p, "portrait") }, fin: { presente: true } },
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

  // Le tuto 10, posé en base : la mise en page déclarée, « Imprimer et partager » ouverte
  const maintenant = new Date().toISOString();
  await base.from("projets").update({
    mise_en_page_ouverte_le: maintenant, mise_en_page_convient_le: maintenant, imprimer_ouvert_le: maintenant, derniere_etape_livre: "page",
  }).eq("id", projet);

  const arret = process.env.STOP ?? "";
  const ecrire = () => ecrireBoites(dossier, "tuto-imprimer-partager.spec.ts", boites);

  // 2 — la fin du tuto 10 : « Mise en page terminée » et « Imprimer et partager » ; puis le PDF définitif
  await aller(page, `/projet/${projet}/livre?etape=page`);
  await page.locator(".volets").waitFor();
  await petitPret(page);
  const etapes = page.getByRole("navigation", { name: L("Étapes du livre") });
  const lieux = () => ({
    etapes,
    etapeSortie: etapes.getByRole("link").filter({ hasText: L_dans("Imprimer et partager") }),
    volets: page.locator(".volets"),
    bascule: page.locator(".volets .bascule"),
    terminee: page.locator(".volets__coche"),
    imprimer: page.locator(".volets").getByRole("link", { name: L_dans("Imprimer et partager") }),
    ongletImprimer: page.locator(".volets").getByRole("tab", { name: L_dans("Imprimer") }),
    ongletPartager: page.locator(".volets").getByRole("tab", { name: L_dans("Partager") }),
    pdf: page.locator(".imprimer__pdf"),
    pret: page.locator(".imprimer__etat"),
    creer: page.locator(".imprimer__pdf > .imprimer__cmd").getByRole("button"),
    rappel: page.locator(".imprimer__rappel").first(),
    creerRappel: page.locator(".imprimer__rappel").getByRole("button", { name: L_ou("Créer le PDF définitif", "Création du PDF…") }),
    statut: page.locator(".imprimer__statut"),
    suite: page.locator(".imprimer__suite"),
    conserves: page.locator(".conserves"),
    couverture: page.locator("aside.couverture"),
    partager: page.locator(".partager"),
    public: page.locator("section[aria-labelledby='public-t']"),
    prive: page.locator("section[aria-labelledby='prive-t']"),
    canalClasses: page.locator(".canal").filter({ hasText: L_dans("Comptes des élèves") }),
    interClasses: page.locator(".canal").filter({ hasText: L_dans("Comptes des élèves") }).locator(".inter"),
    canalLien: page.locator(".canal").filter({ hasText: L_dans("Lien pour les familles") }),
    interLien: page.locator(".canal").filter({ hasText: L_dans("Lien pour les familles") }).locator(".inter"),
    rappelPartage: page.locator(".partager__rappel"),
    relu: page.locator(".partager__rappel .partager__relu"),
    caseRelu: page.locator(".partager__rappel .partager__relu input"),
    confirmer: page.locator(".partager__rappel").getByRole("button").first(),
    etatPrive: page.locator(".facon__etat"),
    invitation: page.locator(".invitation"),
    lien: page.locator(".lien-de-lecture"),
    adresse: page.locator(".lien-de-lecture__adresse").first(),
    copier: page.locator(".lien-de-lecture").getByRole("button", { name: L("Copier le lien") }),
    ouvrirLien: page.locator(".lien-de-lecture").getByRole("link", { name: L("Ouvrir") }),
    proposer: page.getByRole("button", { name: L("Proposer à la bibliothèque…") }),
    formulaire: page.locator(".proposer"),
    presentation: page.locator("#presentation-livre"),
    atteste: page.locator(".proposer__atteste"),
    caseAtteste: page.locator(".proposer__atteste input"),
    proposerLivre: page.locator(".proposer").getByRole("button", { name: L_ou("Proposer le livre", "Un instant…") }),
    attente: page.locator(".facon__ligne--attente"),
    message: page.locator(".message").last(),
  });
  await capturer(page, "page", lieux());
  await arbre(page, "page");
  await capturer(page, "survol-imprimer", lieux(), lieux().imprimer);
  await lieux().imprimer.click();
  await page.locator(".imprimer__pdf").waitFor({ timeout: 60_000 });
  await page.waitForTimeout(2000);
  await capturer(page, "imprimer", lieux());
  await arbre(page, "imprimer");
  if (arret === "imprimer") return ecrire();
  await capturer(page, "survol-creer", lieux(), lieux().creer);

  // la création du PDF, retenue le temps d'une capture
  let relacher = () => {};
  const retenue = new Promise<void>((r) => (relacher = r));
  await page.route("**/livre/*/definitif", async (route) => {
    await retenue;
    await route.fallback();
  });
  const telechargement = page.waitForEvent("download", { timeout: 180_000 });
  await lieux().creer.click();
  await page.waitForTimeout(600);
  if (await lieux().rappel.count()) {
    await capturer(page, "rappel", lieux());
    await arbre(page, "rappel");
    await capturer(page, "survol-creer-rappel", lieux(), lieux().creerRappel);
    await lieux().creerRappel.click();
  }
  await page.getByText(L_dans("Création du PDF…")).first().waitFor({ timeout: 10_000 });
  await capturer(page, "creation", lieux(), "tenue");
  relacher();
  await telechargement;
  await page.locator(".imprimer__etat--fait").waitFor({ timeout: 60_000 }).catch(async () => {
    await aller(page, `/projet/${projet}/livre?etape=sortie`);
    await page.locator(".imprimer__etat--fait").waitFor({ timeout: 30_000 });
  });
  await page.waitForTimeout(1500);
  await capturer(page, "fait", lieux());
  await arbre(page, "fait");
  if (arret === "fait") return ecrire();

  // 3 — « Partager » : les comptes des élèves
  await capturer(page, "survol-partager", lieux(), lieux().ongletPartager);
  await lieux().ongletPartager.click();
  await page.locator(".partager").waitFor();
  await page.waitForTimeout(1500);
  await capturer(page, "partager", lieux());
  await arbre(page, "partager");
  await capturerPage(page, "partager-page", 4000, lieux(), [".volets"]);
  if (arret === "partager") return ecrire();
  // descendre jusqu'au privé, sous la bibliothèque
  const yPrive = await page.evaluate(() => {
    const s = document.querySelector("section[aria-labelledby='prive-t']") as HTMLElement | null;
    return s ? Math.max(0, Math.round(s.getBoundingClientRect().top + window.scrollY - 170)) : 0;
  });
  await descendre(page, yPrive);
  await capturer(page, "prive", lieux());
  const cocherEtConfirmer = async (nom: string) => {
    await page.locator(".partager__rappel").waitFor();
    await page.waitForTimeout(500);
    await capturer(page, `rappel-${nom}`, lieux());
    await arbre(page, `rappel-${nom}`);
    await capturer(page, `survol-relu-${nom}`, lieux(), lieux().relu.locator("input"));
    await lieux().relu.locator("input").check({ force: true });
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await capturer(page, `relu-${nom}`, lieux());
    await capturer(page, `survol-confirmer-${nom}`, lieux(), lieux().confirmer);
    await lieux().confirmer.click();
    await page.locator(".partager__rappel").waitFor({ state: "detached", timeout: 30_000 });
    await page.waitForTimeout(900);
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  };
  await capturer(page, "survol-classes", lieux(), lieux().interClasses.locator(".inter__piste"));
  await lieux().interClasses.locator(".inter__piste").click();
  await cocherEtConfirmer("classes");
  // la ligne « Dans « Lire », en classe ou chez eux… »
  const [detailClasses] = await lignesDuTexte(lieux().canalClasses.locator("small"));
  await capturer(page, "classes", lieux(), undefined, { detailClasses }, true);
  await arbre(page, "classes");

  // 4 — le lien pour les familles
  await page.waitForTimeout(3500); // le message précédent s'en va
  await capturer(page, "survol-lien", lieux(), lieux().interLien.locator(".inter__piste"));
  await lieux().interLien.locator(".inter__piste").click();
  await cocherEtConfirmer("lien");
  await lieux().lien.waitFor();
  // le chemin du lien, lu avant que la capture ne remplace l'adresse locale par celle du site
  const adresseLien = new URL(await lieux().adresse.inputValue()).pathname;
  await capturer(page, "lien", lieux(), undefined, {}, true);
  await arbre(page, "lien");
  await page.waitForTimeout(3500);
  await capturer(page, "survol-copier", lieux(), lieux().copier);
  await lieux().copier.click();
  await page.waitForTimeout(400);
  // juste sous « Changer de lien… »
  const changer = await boite(page.locator(".lien-de-lecture__changer"));
  await capturer(page, "copie", lieux(), "tenue", changer ? { finDuPrive: { ...changer, y: changer.y + changer.h + 7 } } : {}, true);
  await page.waitForTimeout(3500);
  await capturerPage(page, "partager-lien-page", 4000, lieux(), [".volets"]);
  if (arret === "lien") return ecrire();

  // 5 — la bibliothèque : « Proposer à la bibliothèque… », la présentation, l'attestation, « Proposer le livre »
  await descendre(page, 0);
  await capturer(page, "haut", lieux());
  await capturer(page, "survol-proposer", lieux(), lieux().proposer);
  await lieux().proposer.click();
  await lieux().formulaire.waitFor();
  await page.waitForTimeout(800);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await capturer(page, "proposer", lieux());
  await arbre(page, "proposer");
  await lieux().presentation.click();
  await lieux().presentation.fill(PRESENTATION);
  await page.waitForTimeout(500);
  // ses lignes, que la vidéo dévoile l'une après l'autre
  const lignes = Object.fromEntries((await lignesDuTexte(lieux().presentation)).map((l, i) => [`ligne${i + 1}`, l]));
  await capturer(page, "presentation", lieux(), "tenue", lignes);
  // descendre pour voir la case et « Proposer le livre », la présentation encore à l'écran
  const yForm = await page.evaluate(() => {
    const s = document.querySelector("#presentation-livre") as HTMLElement | null;
    return s ? Math.max(0, Math.round(s.getBoundingClientRect().top + window.scrollY - 230)) : 0;
  });
  await descendre(page, yForm);
  await capturer(page, "presentation-bas", lieux(), "tenue");
  await capturerPage(page, "presentation-page", 4000, lieux(), [".volets"]);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await capturer(page, "survol-atteste", lieux(), lieux().atteste.locator("input"));
  await lieux().atteste.locator("input").check({ force: true });
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await capturer(page, "atteste", lieux());
  await capturer(page, "survol-proposer-livre", lieux(), lieux().proposerLivre);
  // la proposition fait relire le livre par l'IA, au compte du porteur : seulement contre le serveur des captures, en IA simulée
  if ((await page.request.post("/ia/simulation", { data: { mode: "reponse" } })).status() === 404) {
    console.log("Serveur sans IA simulée : la proposition n'est pas envoyée.");
    return ecrire();
  }
  await lieux().proposerLivre.click();
  await lieux().attente.waitFor({ timeout: 30_000 });
  await page.waitForTimeout(700);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await capturer(page, "propose", lieux(), undefined, {}, true);
  await arbre(page, "propose");
  await page.waitForTimeout(3500);
  await capturer(page, "propose-calme", lieux());

  // 6 — le livre, ouvert par le lien des familles (« Ouvrir », visible sous la bibliothèque)
  await capturer(page, "survol-ouvrir", lieux(), lieux().ouvrirLien);
  const lecteur = await page.context().newPage();
  await lecteur.goto(adresseLien);
  await lecteur.waitForLoadState("networkidle");
  await lecteur.waitForTimeout(3000);
  await lecteur.addStyleTag({ content: "html { scrollbar-width: none; }" });
  const titreLu = (await lignesDuTexte(lecteur.locator(".lecteur__titre h1"))).reduce((a, b) => ({ x: Math.min(a.x, b.x), y: a.y, l: Math.max(a.x + a.l, b.x + b.l) - Math.min(a.x, b.x), h: b.y + b.h - a.y }));
  await capturer(lecteur, "lecteur", {
    livre: lecteur.locator("main"), portrait: lecteur.locator(".lecteur__titre img").first(), mention: lecteur.locator(".lecteur__mention").first(),
  }, undefined, { titre: titreLu });
  await arbre(lecteur, "lecteur");
  await lecteur.close();

  ecrire();
});
