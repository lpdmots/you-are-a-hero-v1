import { test, type Locator, type Page } from "@playwright/test";
import { aller, semerClasse, semerPartie, semerProjet, supprimerComptes } from "../parcours/outils";
import {
  CHAPITRES, CLASSE, DEBUT_DE_L_ENJEU, DEBUT_DU_HEROS, DESCRIPTION_DU_HEROS, DESCRIPTIONS_DES_PARTIES, ELEVES, ENJEU, type EtatDePiste, HEROS, IDEES,
  PARTIES, PISTES, PROF, RETENONS, RETENONS_MOT_DE_LA_LIGNE_4, TITRE_DE_L_HISTOIRE as TITRE,
} from "./histoire-des-tutos";
import { adulteDuTuto, type Boite, dossierDesCaptures, ECRAN, ecrireBoites, L, L_dans, LANGUE, remplacerAdresse, textes } from "./langue-des-tutos";

/**
 * Les vrais écrans du tuto « Préparer son histoire avec la classe »
 * (V1/video/tuto-preparer/SCRIPT.md), joués sur la base locale :
 * npx playwright test --config playwright.local.config.ts tuto-preparer
 *
 * Même méthode que tuto-creer-un-projet.spec.ts : chaque écran en PNG (1440 × 810, densité 2) et
 * boites.json / boites.js, la place de ce que la vidéo vise. Ce n'est pas un test.
 * Le projet du tuto 2 (« Le secret de la forêt bleue », classe « CM2 des Tilleuls »), inventé
 * pour la vidéo, sur un compte d'essai supprimé à la fin. Les aides de l'IA sont éteintes : aucun ✦.
 */
const dossier = dossierDesCaptures("tuto-preparer");
const LARGEUR = 1440;
const HAUTEUR = 810;

const boites: Record<string, Record<string, Boite>> = {};
let n = 0;

/** La place d'un élément ; absent de cet écran (« Étape suivante » à la dernière étape), rien. */
async function boite(cible: Locator): Promise<Boite | null> {
  if (!(await cible.count())) return null;
  const b = await cible.first().boundingBox({ timeout: 3000 });
  if (!b) return null;
  return { x: Math.round(b.x), y: Math.round(b.y), l: Math.round(b.width), h: Math.round(b.height) };
}

/** Un écran, et la place des éléments que la vidéo désigne. survol : la souris reste sur cet élément. */
async function capturer(page: Page, nom: string, cibles: Record<string, Locator> = {}, survol?: Locator): Promise<void> {
  n += 1;
  const cle = `${String(n).padStart(2, "0")}-${nom}`;
  if (survol) await survol.hover();
  else await page.mouse.move(LARGEUR - 1, HAUTEUR - 1);
  await page.waitForTimeout(600);
  // le badge du serveur de développement, les messages déjà lus, le bouton « Plein écran » (la vraie
  // projection est en plein écran : ce bouton n'y paraît pas)
  await page.evaluate((pleinEcran) => {
    document.querySelectorAll("nextjs-portal").forEach((e) => e.remove());
    document.querySelectorAll<HTMLElement>(".message").forEach((m) => (m.style.visibility = "hidden"));
    document.querySelectorAll<HTMLButtonElement>("button").forEach((b) => {
      if (pleinEcran.includes(b.textContent?.trim() ?? "")) b.style.display = "none";
    });
  }, textes("Plein écran"));
  await remplacerAdresse(page);
  const places: Record<string, Boite> = {};
  for (const [quoi, cible] of Object.entries(cibles)) {
    const b = await boite(cible);
    if (b) places[quoi] = b;
  }
  boites[cle] = places;
  await page.screenshot({ path: `${dossier}/${cle}.png` });
}

test.use(ECRAN);
test.afterAll(async () => {
  await supprimerComptes();
});

test("Préparer son histoire : les écrans du tuto", async ({ page }) => {
  test.setTimeout(300_000);
  const { compte, base } = await adulteDuTuto(page, PROF);
  // Aucun ✦ à l'écran : les aides de l'IA ont leur propre tuto
  await base.from("enseignants").update({ reglages_ia: { proposer: false } }).eq("id", compte.id);
  const { id: classeId } = await semerClasse(base, CLASSE, ELEVES);
  const projet = await semerProjet(base, compte, "classe", "choix", TITRE, classeId);
  await base.from("projets").update({ visuel_defaut: "foret", ...(LANGUE === "fr" ? {} : { langue: LANGUE === "en" ? "en-GB" : LANGUE }) }).eq("id", projet);

  const ligne = (p: Page) => p.getByRole("navigation", { name: L("Étapes de la préparation") });
  const etape = (p: Page, nom: string) => ligne(p).getByRole("link", { name: L_dans(nom) });
  const question = page.getByRole("heading", { level: 2 });
  const questions = page.getByRole("region", { name: L("Questions pour la classe") });
  const idees = page.getByRole("region", { name: L("Idées") });
  const noter = page.getByRole("button", { name: L("Noter une idée") });
  const retenons = page.getByRole("region", { name: L_dans("Nous retenons…") });
  const suivante = page.getByRole("link", { name: L_dans("Étape suivante : {nom}", { nom: "" }) });
  const idee = (texte: string) => idees.locator("li").filter({ hasText: texte });

  // 2 — La Préparation, là où le tuto 2 s'arrête : l'Univers, rien encore de noté
  await aller(page, `/projet/${projet}/preparation`);
  await ligne(page).waitFor();
  const projeter = page.getByRole("link", { name: L("Projeter") });
  await capturer(page, "preparation", {
    ligne: ligne(page),
    univers: etape(page, "Univers"),
    personnages: etape(page, "Personnages"),
    enjeu: etape(page, "Enjeu"),
    etapes: etape(page, "Grandes étapes"),
    question,
    projeter,
    questions,
    idees,
    retenons,
  });

  // 3 — « Projeter » : le même écran en grand, sans la barre de l'application
  await projeter.click();
  await page.waitForURL(/\/atelier\/[0-9a-f-]{36}\/univers/);
  await ligne(page).waitFor();
  const projection = () => ({
    ligne: ligne(page),
    univers: etape(page, "Univers"),
    personnages: etape(page, "Personnages"),
    enjeu: etape(page, "Enjeu"),
    etapes: etape(page, "Grandes étapes"),
    question,
    questions,
    relances: questions.locator("ul"),
    idees,
    noter,
    retenons,
    suivante,
  });
  await capturer(page, "projection", projection());

  // 4 — Les idées de la classe, notées l'une après l'autre
  await noter.click();
  const champ = page.getByLabel(L("Nouvelle idée"));
  await champ.waitFor();
  await capturer(page, "idee-champ", { ...projection(), champ });
  for (const [i, texte] of IDEES.entries()) {
    await champ.pressSequentially(texte);
    if (i === 0) await capturer(page, "idee-frappee", { ...projection(), champ });
    await champ.press("Enter");
    await idee(texte).waitFor();
    await capturer(page, `idees-${i + 1}`, { ...projection(), champ, derniere: idee(texte) });
  }
  // retenir les deux premières ; les deux suivantes restent à discuter ; la dernière est écartée
  const cibles = () => ({ ...projection(), ...Object.fromEntries(IDEES.map((t, i) => [`idee${i + 1}`, idee(t)])) });
  for (const i of [0, 1]) {
    await idee(IDEES[i]).getByRole("button", { name: L("Retenir « {texte} »", { texte: IDEES[i] }) }).click();
    await idee(IDEES[i]).getByRole("button", { name: L("Ne plus retenir « {texte} »", { texte: IDEES[i] }) }).waitFor();
    // la coche cliquée garderait le focus, et les gestes de sa ligne (« Écarter ») resteraient visibles
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await capturer(page, `retenue-${i + 1}`, { ...cibles(), coche: idee(IDEES[i]).getByRole("button", { name: L("Ne plus retenir « {texte} »", { texte: IDEES[i] }) }) });
  }
  const ecarter = idee(IDEES[4]).getByRole("button", { name: L("Écarter « {texte} »", { texte: IDEES[4] }) });
  await capturer(page, "survol-ecarter", { ...cibles(), ecarter }, idee(IDEES[4]));
  await ecarter.click();
  const ecartees = page.getByText(L_dans("Idées écartées · {n}", { n: 1 }));
  await ecartees.waitFor();
  await capturer(page, "ecartee", { ...projection(), ecartees, ...Object.fromEntries(IDEES.slice(0, 4).map((t, i) => [`idee${i + 1}`, idee(t)])) });

  // 5 — « Nous retenons… » : le résumé de la classe ; l'étape se coche
  const texte = page.locator("#texte-retenu");
  await texte.click();
  await capturer(page, "retenons-focus", { ...projection(), texte });
  // le champ grandit quand le texte passe à la quatrième ligne : l'écran à cet instant (« après »,
  // le premier mot qui n'y tient plus), pour que la vidéo l'agrandisse au moment où la ligne commence
  let agrandi = RETENONS.indexOf(RETENONS_MOT_DE_LA_LIGNE_4) + RETENONS_MOT_DE_LA_LIGNE_4.length;
  if (LANGUE !== "fr") {
    // dans les autres langues, ce mot se trouve en écrivant mot après mot jusqu'à ce que le champ grandisse
    const hauteur = async () => (await texte.boundingBox())!.height;
    const avant = await hauteur();
    const fins = [...RETENONS.matchAll(/\S+/g)].map((m) => m.index + m[0].length);
    for (agrandi of fins) {
      await texte.fill(RETENONS.slice(0, agrandi));
      if ((await hauteur()) > avant + 10) break;
    }
  }
  await texte.fill(RETENONS.slice(0, agrandi));
  await capturer(page, "retenons-agrandi", { ...projection(), texte });
  await texte.fill(RETENONS);
  await capturer(page, "retenons-rempli", { ...projection(), texte });
  await texte.blur();
  await page.getByText(L("Enregistré")).waitFor();
  await page.waitForTimeout(1500);
  await capturer(page, "univers-coche", { ...projection(), texte, coche: etape(page, "Univers").locator(".temps__num") });

  // Les autres étapes, faites ensuite avec la classe : semées pour la vidéo. Les idées gardent
  // l'ordre où elles ont été notées (une seconde d'écart chacune)
  await base.from("preparations").update({
    enjeu: ENJEU,
  }).eq("projet_id", projet);
  const [heros] = (await base.from("personnages").insert({
    projet_id: projet, enseignant_id: compte.id, nom: HEROS, heros: true, rang: 0,
    description: DESCRIPTION_DU_HEROS,
  }).select("id")).data!;
  let seconde = 0;
  const pistes = (rubrique: string, liste: [string, EtatDePiste][], personnage: string | null = null) =>
    liste.map(([t, etat]) => ({
      projet_id: projet, enseignant_id: compte.id, rubrique, texte: t, etat, personnage_id: personnage,
      cree_le: new Date(Date.now() - 3_600_000 + 1000 * seconde++).toISOString(),
    }));
  await base.from("pistes").insert([
    ...pistes("personnages", PISTES.personnages, heros.id),
    ...pistes("enjeu", PISTES.enjeu),
    ...pistes("etapes", PISTES.etapes),
  ]);

  // Étape suivante : Personnages ; puis, par la ligne d'étapes, Enjeu et Grandes étapes
  await suivante.click();
  await page.waitForURL(/\/atelier\/[0-9a-f-]{36}\/personnages/);
  await page.getByText(DEBUT_DU_HEROS).waitFor();
  await page.waitForTimeout(800);
  await capturer(page, "personnages", projection());
  await etape(page, "Enjeu").click();
  await page.waitForURL(/\/atelier\/[0-9a-f-]{36}\/enjeu/);
  await page.getByText(DEBUT_DE_L_ENJEU).waitFor();
  await page.waitForTimeout(800);
  await capturer(page, "enjeu", projection());
  // les deux premières parties, retenues avec la classe
  await semerPartie(base, projet, PARTIES.village, [{ titre: CHAPITRES.coffre }], "jardin");
  await semerPartie(base, projet, PARTIES.foret, [{ titre: CHAPITRES.sentier }], "foret");
  await base.from("parties").update({ description: DESCRIPTIONS_DES_PARTIES.village }).eq("projet_id", projet).eq("titre", PARTIES.village);
  await base.from("parties").update({ description: DESCRIPTIONS_DES_PARTIES.foret }).eq("projet_id", projet).eq("titre", PARTIES.foret);
  await etape(page, "Grandes étapes").click();
  await page.waitForURL(/\/atelier\/[0-9a-f-]{36}\/etapes/);
  await page.getByText(PARTIES.village).waitFor();
  await page.waitForTimeout(800);
  const ajouter = page.getByRole("button", { name: L("Ajouter une partie") });
  const parties = () => ({ ...projection(), ajouter, liste: retenons.locator("ol") });
  await capturer(page, "grandes-etapes", parties());

  // 6 — Une partie de plus, ajoutée devant la classe
  await ajouter.click();
  const champPartie = page.getByLabel(L("Titre de la nouvelle partie"));
  await champPartie.waitFor();
  await capturer(page, "partie-champ", { ...parties(), champ: champPartie });
  await champPartie.pressSequentially(PARTIES.coeur);
  await capturer(page, "partie-frappee", { ...parties(), champ: champPartie });
  await champPartie.press("Enter");
  await page.getByText(PARTIES.coeur).waitFor();
  // le visuel d'une nouvelle partie est tiré au hasard : le temple caché va avec la pierre de lune
  await base.from("parties").update({ visuel_defaut: "temple" }).eq("projet_id", projet).eq("titre", PARTIES.coeur);
  await page.reload();
  await page.getByText(PARTIES.coeur).waitFor();
  await page.waitForTimeout(800);
  await capturer(page, "parties", { ...parties(), nouvelle: retenons.locator("li").filter({ hasText: PARTIES.coeur }) });

  ecrireBoites(dossier, "tuto-preparer.spec.ts", boites);
});
