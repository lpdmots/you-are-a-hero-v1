import { test, type Locator, type Page } from "@playwright/test";
import { aller, supprimerComptes } from "../parcours/outils";
import { CLASSE, ELEVES, PROF, TITRE_DE_L_HISTOIRE as TITRE } from "./histoire-des-tutos";
import { adulteDuTuto, boite, type Boite, dossierDesCaptures, ECRAN, ecrireBoites, inscrireDuTuto, L, L_dans, L_ou, LANGUE, lignesDuTexte, remplacerAdresse } from "./langue-des-tutos";

/**
 * Les vrais écrans du tuto « Créer un projet » (V1/video/tuto-creer-un-projet/SCRIPT.md),
 * joués sur la base locale : npm run captures -- tuto-creer-un-projet
 *
 * Même méthode que tuto-acces-eleves.spec.ts : chaque écran en PNG (1440 × 810, densité 2) et
 * boites.json / boites.js, la place de ce que la vidéo vise. Ce n'est pas un test.
 * La classe est inventée pour la vidéo (« CM2 des Tilleuls », comme au tuto 1), sur un compte
 * d'essai supprimé à la fin.
 */
const dossier = dossierDesCaptures("tuto-creer-un-projet");
const LARGEUR = 1440;
const HAUTEUR = 810;
const VISUEL = "foret";

const boites: Record<string, Record<string, Boite>> = {};
let n = 0;

async function capturer(page: Page, nom: string, cibles: Record<string, Locator> = {}, sansMessage = false): Promise<void> {
  n += 1;
  const cle = `${String(n).padStart(2, "0")}-${nom}`;
  await page.mouse.move(LARGEUR - 1, HAUTEUR - 1);
  await page.waitForTimeout(600);
  // le serveur local de développement pose son badge en bas à droite ; un message déjà lu peut se retirer
  await page.evaluate((retirer) => {
    document.querySelectorAll("nextjs-portal").forEach((e) => e.remove());
    if (retirer) document.querySelectorAll<HTMLElement>(".message").forEach((m) => (m.style.visibility = "hidden"));
  }, sansMessage);
  await remplacerAdresse(page);
  const places: Record<string, Boite> = {};
  for (const [quoi, cible] of Object.entries(cibles)) places[quoi] = await boite(cible);
  boites[cle] = places;
  await page.screenshot({ path: `${dossier}/${cle}.png` });
}

/** Le contenu d'un élément, sans ses marges ni son filet */
async function boiteDuContenu(cible: Locator): Promise<Boite> {
  return cible.evaluate((e) => {
    const r = document.createRange();
    r.selectNodeContents(e);
    const b = r.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y), l: Math.round(b.width), h: Math.round(b.height) };
  });
}
/** Les boîtes mesurées dans les autres langues ; en français, la vidéo garde ses mesures d'origine */
const mesurer = (nom: string, places: Record<string, Boite>) => {
  if (LANGUE !== "fr") Object.assign(boites[`${String(n).padStart(2, "0")}-${nom}`], places);
};

test.use(ECRAN);
test.afterAll(async () => {
  await supprimerComptes();
});

test("Créer un projet : les écrans du tuto", async ({ page }) => {
  test.setTimeout(240_000);
  const { compte, base } = await adulteDuTuto(page, PROF);

  // La classe du tuto 1, déjà inscrite : elle se choisira à la création
  await aller(page, "/classes");
  await page.getByRole("button", { name: L_ou("Nouvelle classe", "Créer ma classe") }).first().click();
  await page.getByLabel(L("Nom de la classe")).fill(CLASSE);
  const identifiant = page.getByLabel(L("Identifiant"));
  const valider = page.getByRole("button", { name: L("Créer la classe") });
  await valider.click();
  // on garde l'identifiant proposé, sauf s'il est pris par un autre tuto joué en même temps
  await page.waitForURL(/\/classes\/[0-9a-f-]{36}/, { timeout: 15_000 }).catch(async () => {
    await identifiant.fill(`${await identifiant.inputValue()}-2`);
    await valider.click();
    await page.waitForURL(/\/classes\/[0-9a-f-]{36}/);
  });
  const id = page.url().match(/\/classes\/([0-9a-f-]{36})/)![1];
  await inscrireDuTuto(page, id, ELEVES);
  // L'écran d'aide de la Préparation, comme pour un enseignant qui découvre : seul celui-là revient
  await base.from("enseignants").update({ aides_masquees: ["classes", "plan", "suivi", "livre-chemins", "livre-relire", "video-ia"] }).eq("id", compte.id);

  const colonne = page.getByRole("navigation", { name: L("Espace adulte") });

  // Le visuel de la carte est tiré au hasard : la forêt, pour aller avec le titre, à chaque fois
  await page.route(/\/projets\/nouveau/, async (requete) => {
    const reponse = await requete.fetch();
    let corps = await reponse.text();
    const tire = corps.match(/visuelDefaut\\?"\s*:\s*\\?"([a-z]+)/)?.[1];
    if (tire) corps = corps.split(`defaut-${tire}`).join(`defaut-${VISUEL}`).replace(new RegExp(`(visuelDefaut\\\\?"\\s*:\\s*\\\\?")${tire}`, "g"), `$1${VISUEL}`);
    await requete.fulfill({ response: reponse, body: corps });
  });

  // 2 — Mes projets, depuis la page de la classe
  await aller(page, `/classes/${id}`);
  await page.getByRole("heading", { level: 1, name: CLASSE }).waitFor();
  const mesProjets = colonne.getByRole("link", { name: L("Mes projets") });
  await capturer(page, "classe", { mesProjets, colonne });
  await mesProjets.click();
  await page.waitForURL(/\/projets$/);
  const premier = page.getByRole("link", { name: L_ou("Créer mon premier projet", "Nouveau projet") }).first();
  await premier.waitFor();
  await capturer(page, "mes-projets-vide", { creer: premier, mesProjets });
  await premier.click();
  await page.waitForURL(/\/projets\/nouveau/);

  // 3 — Qui écrit ? Quel récit ?
  const continuer = page.getByRole("button", { name: L("Continuer") });
  const maClasse = page.locator("label").filter({ has: page.locator("input[value='classe']") });
  const moi = page.locator("label").filter({ has: page.locator("input[value='personnel']") });
  const etapes = page.locator("ol").first();
  await maClasse.waitFor();
  await capturer(page, "qui-ecrit", { maClasse, moi, continuer, fixe: page.getByText(L("Ce choix ne se change pas ensuite. Avec une classe, vous préparez l’histoire avec vos élèves (univers, héros…) ; ils n’écrivent leurs scènes que lorsque vous leur en ouvrez l’accès.")), etapes });
  await maClasse.click();
  await capturer(page, "qui-ecrit-classe", { maClasse, moi, continuer, fixe: page.getByText(L("Ce choix ne se change pas ensuite. Avec une classe, vous préparez l’histoire avec vos élèves (univers, héros…) ; ils n’écrivent leurs scènes que lorsque vous leur en ouvrez l’accès.")) });
  await continuer.click();
  const aChoix = page.locator("label").filter({ has: page.locator("input[value='choix']") });
  const classique = page.locator("label").filter({ has: page.locator("input[value='classique']") });
  await aChoix.waitFor();
  await page.waitForTimeout(300);
  await capturer(page, "quel-recit", { aChoix, classique, continuer, fixe: page.getByText(L("Ce choix ne se change pas ensuite.")) });
  await aChoix.click();
  await capturer(page, "quel-recit-choix", { aChoix, classique, continuer, fixe: page.getByText(L("Ce choix ne se change pas ensuite.")) });
  await continuer.click();

  // 4 — Le titre et la classe
  const titre = page.getByLabel(L_dans("Titre du projet"));
  await titre.waitFor();
  await page.waitForTimeout(300);
  const laClasse = page.locator("label").filter({ hasText: CLASSE });
  const plusTard = page.locator("label").filter({ hasText: L_dans("Choisir plus tard") });
  const creer = page.getByRole("button", { name: L("Créer le projet") });
  const carte = page.getByRole("complementary", { name: L("La carte du projet") });
  const recap = page.locator("p").filter({ hasText: L_dans("ne se changent pas ensuite. Le titre et la classe, si.") });
  const cibles = { titre, laClasse, plusTard, creer, carte, recap };
  await capturer(page, "titre-vide", cibles);
  mesurer("titre-vide", { etiquettes: await boiteDuContenu(recap) });
  await titre.click();
  await capturer(page, "titre-focus", cibles);
  await titre.pressSequentially(TITRE);
  // le titre de la carte, en autant de lignes qu'il en prend : s'il en prend deux, l'écran où la seconde commence
  const lignes = await lignesDuTexte(carte.locator("b"));
  if (LANGUE !== "fr" && lignes.length > 1) {
    let rang = TITRE.length;
    while (rang > 1 && (await lignesDuTexte(carte.locator("b"))).length > 1) await titre.fill(TITRE.slice(0, (rang -= 1)));
    await titre.fill(TITRE.slice(0, rang + 1));
    await capturer(page, "titre-agrandi", cibles);
    await titre.fill(TITRE);
  }
  await capturer(page, "titre-rempli", cibles);
  mesurer("titre-rempli", { texteCarte: await boite(carte.locator("b").locator("..")), ...Object.fromEntries(lignes.map((l, i) => [`ligneCarte${i + 1}`, l])) });
  // la classe, cochée d'office quand il n'y en a qu'une : on la clique quand même, sans rien changer
  await laClasse.click();
  await capturer(page, "titre-classe", cibles);

  // 5 — Le projet créé : l'écran d'aide de la Préparation, puis la Préparation et la colonne
  await creer.click();
  await page.waitForURL(/\/projet\/[0-9a-f-]{36}\/preparation/);
  const commencer = page.getByRole("button", { name: L("Commencer") });
  await commencer.waitFor();
  await capturer(page, "aide-preparation", { commencer, colonne });
  mesurer("aide-preparation", { message: await boite(page.locator(".message").first()) });
  await commencer.click();
  await page.getByRole("navigation", { name: L("Étapes de la préparation") }).waitFor();
  const sections = colonne.getByRole("navigation", { name: L("Sections du projet") });
  const lien = (nom: string) => sections.getByRole("link", { name: L(nom) });
  await capturer(page, "preparation", {
    colonne,
    projet: colonne.getByRole("region", { name: L("Projet en cours : {titre}", { titre: TITRE }) }),
    sections,
    preparation: lien("Préparation"),
    plan: lien("Parties et chapitres"),
    suivi: lien("Suivi"),
    livre: lien("Livre"),
    etapes: page.getByRole("navigation", { name: L("Étapes de la préparation") }),
  }, true);

  ecrireBoites(dossier, "tuto-creer-un-projet.spec.ts", boites);
});
