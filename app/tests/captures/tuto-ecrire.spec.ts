import { test, type Locator, type Page } from "@playwright/test";
import { aller, choixAuto, elevesDe, semerAttribution, semerBlocs, semerPartie, semerProjet, supprimerComptes } from "../parcours/outils";
import {
  ATTRIBUTIONS, CHAPITRES, CHOIX, CLASSE, CONSIGNE, CONSIGNES, DESCRIPTION_DU_HEROS, eleve, ELEVES, ENJEU, HEROS, LISTE, PARTIES, PROF,
  RESUME_DE_LA_RIVIERE, SCENES as TITRES, SCENES_DU_COFFRE as SCENES, TEXTE_ECRIT_PAR_SACHA as TEXTE, TITRE_DE_L_HISTOIRE, UNIVERS,
} from "./histoire-des-tutos";
import {
  adulteDuTuto, type Boite, codesDuTuto, creerClasseDuTuto, dossierDesCaptures, ECRAN, ecrireBoites, entrerDuTuto, inscrireDuTuto, L, L_dans, LANGUE,
  lignesDuTexte, remplacerAdresse, textes,
} from "./langue-des-tutos";

/**
 * Les vrais écrans du tuto « Faire écrire la classe » (V1/video/tuto-ecrire/SCRIPT.md), joués sur
 * la base locale : npx playwright test --config playwright.local.config.ts tuto-ecrire
 * (LANGUE=de devant : dans cette langue)
 *
 * Même méthode que tuto-chemins.spec.ts : chaque écran en PNG (1440 × 810, densité 2) et
 * boites.json / boites.js, la place de ce que la vidéo vise. Ce n'est pas un test.
 * Le projet des tutos 2 à 5 (« Le secret de la forêt bleue », classe « CM2 des Tilleuls »), là où
 * le tuto 5 s'arrête : le chapitre « Le vieux coffre » et ses quatre scènes reliées. L'enseignante
 * donne une consigne et sa liste à « La carte qui brille » ; Sacha la prend dans « Mon travail »,
 * l'écrit, se relit et la remet ; Léna voit qu'elle est prise ; la scène attend au Suivi.
 * Inventé pour la vidéo, sur un compte d'essai supprimé à la fin. Les aides de l'IA sont éteintes.
 * La classe se crée par l'écran : les élèves s'y connectent avec leurs vrais codes.
 */
const dossier = dossierDesCaptures("tuto-ecrire");
const LARGEUR = 1440;
const HAUTEUR = 810;
const SCENE = TITRES.carte;
const [SACHA, LENA, YANIS] = [eleve("Sacha"), eleve("Léna"), eleve("Yanis")];
// Les autres scènes du chapitre, qui ont déjà leur consigne
const AUTRES: Record<string, string> = { [TITRES.grenier]: CONSIGNES.grenier, [TITRES.pic]: CONSIGNES.pic, [TITRES.cuisine]: CONSIGNES.cuisine };

const boites: Record<string, Record<string, Boite>> = {};
let n = 0;

async function boite(cible: Locator): Promise<Boite | null> {
  if (!(await cible.count())) return null;
  const b = await cible.first().boundingBox({ timeout: 3000 });
  if (!b) return null;
  return { x: Math.round(b.x), y: Math.round(b.y), l: Math.round(b.width), h: Math.round(b.height) };
}

/** Nettoie l'écran : badge du serveur de développement, messages, adresse locale. */
async function nettoyer(page: Page, messages = false): Promise<void> {
  await page.evaluate((garder) => {
    document.querySelectorAll(".react-flow__attribution").forEach((e) => e.remove());
    if (!garder) document.querySelectorAll<HTMLElement>(".message").forEach((m) => (m.style.visibility = "hidden"));
  }, messages);
  await remplacerAdresse(page);
}

/** Les boîtes mesurées dans les autres langues ; en français, la vidéo garde ses mesures d'origine */
type Mesures = () => Promise<Record<string, Boite>>;
const autour = (b: Boite | null, marge: number): Boite => {
  if (!b) throw new Error("Élément hors de l'écran.");
  return { x: b.x - marge, y: b.y - marge, l: b.l + 2 * marge, h: b.h + 2 * marge };
};
/** Plusieurs lignes, en boîtes numérotées : « frappe1 », « frappe2 »… */
const numerotees = (nom: string, lignes: Boite[]): Record<string, Boite> => Object.fromEntries(lignes.map((l, i) => [`${nom}${i + 1}`, l]));

/**
 * Un écran, et la place des éléments que la vidéo désigne. survol : la souris reste sur cet
 * élément ; tenue : la souris reste où elle est (un champ où l'on écrit).
 */
async function capturer(page: Page, nom: string, cibles: Record<string, Locator> = {}, survol?: Locator | "tenue", mesures?: Mesures): Promise<void> {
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
  if (LANGUE !== "fr" && mesures) Object.assign(places, await mesures());
  places._fenetre = { x: 0, y: await page.evaluate(() => window.scrollY), l: LARGEUR, h: HAUTEUR };
  boites[cle] = places;
  await page.screenshot({ path: `${dossier}/${cle}.png` });
}

test.use(ECRAN);
test.afterAll(async () => {
  await supprimerComptes();
});

test("Faire écrire la classe : les écrans du tuto", async ({ page, browser }) => {
  test.setTimeout(400_000);
  const { compte, base } = await adulteDuTuto(page, PROF);
  await base.from("enseignants").update({ reglages_ia: { proposer: false } }).eq("id", compte.id);
  // La classe par l'écran, pour que Sacha et Léna se connectent avec leurs codes
  const classe = await creerClasseDuTuto(page, CLASSE);
  await inscrireDuTuto(page, classe.id, ELEVES);
  const codes = await codesDuTuto(page, classe.id);
  const projet = await semerProjet(base, compte, "classe", "choix", TITRE_DE_L_HISTOIRE, classe.id);
  await base.from("projets").update({ visuel_defaut: "foret", ...(LANGUE === "fr" ? {} : { langue: LANGUE === "en" ? "en-GB" : LANGUE }) }).eq("id", projet);

  // Le plan tel que les tutos 4 et 5 le laissent
  await base.from("preparations").update({
    univers: UNIVERS,
    enjeu: ENJEU,
  }).eq("projet_id", projet);
  await base.from("personnages").insert({
    projet_id: projet, enseignant_id: compte.id, nom: HEROS, heros: true, rang: 0,
    description: DESCRIPTION_DU_HEROS,
  });
  const village = await semerPartie(base, projet, PARTIES.village, [{ titre: CHAPITRES.fete }, { titre: CHAPITRES.coffre, scenes: SCENES }], "jardin");
  const foret = await semerPartie(base, projet, PARTIES.foret, [{ titre: CHAPITRES.sentier }, { titre: CHAPITRES.riviere }, { titre: CHAPITRES.grottes }], "foret");
  const coeur = await semerPartie(base, projet, PARTIES.coeur, [{ titre: CHAPITRES.pierre }, { titre: CHAPITRES.gardien }], "temple");
  const chapitres = [...village.chapitres, ...foret.chapitres, ...coeur.chapitres];
  const ids = chapitres.map((c) => c.id);
  const [fete, coffre, sentier, riviere, grottes, pierre, gardien] = ids;
  const visuels: [string, string][] = [[fete, "etang"], [coffre, "village"], [sentier, "foret"], [riviere, "riviere"], [grottes, "grotte"], [pierre, "temple"], [gardien, "montagne"]];
  for (const [id, cle] of visuels) await base.from("chapitres").update({ visuel_defaut: cle }).eq("id", id);
  await base.from("chapitres").update({ resume: RESUME_DE_LA_RIVIERE.join("") }).eq("id", riviere);
  const eleves = await elevesDe(base, classe.id);
  const groupe = (prenoms: string[]) => prenoms.map((p) => ({ eleve: eleves[p].id }));
  await semerAttribution(base, fete, groupe(ATTRIBUTIONS.fete));
  await semerAttribution(base, coffre, groupe(ATTRIBUTIONS.coffre));
  await semerAttribution(base, sentier, groupe(ATTRIBUTIONS.sentier));
  await semerAttribution(base, riviere, groupe(ATTRIBUTIONS.riviere));
  await semerAttribution(base, grottes, groupe(ATTRIBUTIONS.grottes));
  await semerAttribution(base, pierre, groupe(ATTRIBUTIONS.pierre));
  await semerAttribution(base, gardien, groupe(ATTRIBUTIONS.gardien));

  // Les chemins du tuto 5 : trois choix du grenier, et Pic qui rejoint la carte
  const [grenier, brille, pic, cuisine] = chapitres[1].scenes;
  await semerBlocs(base, grenier, [
    choixAuto(CHOIX.grenier[0], brille), choixAuto(CHOIX.grenier[1], pic), choixAuto(CHOIX.grenier[2], cuisine),
  ]);
  await semerBlocs(base, pic, [choixAuto(CHOIX.pic[0], brille)]);
  for (const [titre, consigne] of Object.entries(AUTRES)) {
    const id = chapitres[1].scenes[SCENES.indexOf(titre)];
    await base.from("scenes").update({ consigne }).eq("id", id);
  }

  const colonne = page.getByRole("navigation").filter({ has: page.getByRole("link", { name: L("Parties et chapitres") }) }).first();
  const carteChapitre = (titre: string) => page.locator("li[id^='chapitre-']").filter({ has: page.getByRole("heading", { name: titre, level: 3 }) });
  const carte = (titre: string) => page.locator(".carte-chemin", { has: page.locator(".carte-chemin__titre", { hasText: titre }) });
  const schema = page.locator(".react-flow").first();

  // 2 — « Parties et chapitres », on ouvre « Le vieux coffre » : « Chemins », puis une scène
  await aller(page, `/projet/${projet}/plan`);
  await carteChapitre(CHAPITRES.coffre).waitFor();
  await page.waitForTimeout(800);
  await capturer(page, "plan", { colonne, coffre: carteChapitre(CHAPITRES.coffre), ouvrirCoffre: carteChapitre(CHAPITRES.coffre).getByRole("link").first() });
  await carteChapitre(CHAPITRES.coffre).getByRole("link").first().click();
  await carte(SCENE).waitFor();
  await page.waitForTimeout(1500);
  const cartes = () => ({ colonne, schema, grenier: carte(SCENES[0]), brille: carte(SCENES[1]), pic: carte(SCENES[2]), cuisine: carte(SCENES[3]) });
  await capturer(page, "chemins", cartes());
  await capturer(page, "survol-carte", cartes(), carte(SCENE));
  await carte(SCENE).click();
  const panneau = page.locator(".panneau-chemin");
  const consigne = panneau.getByLabel(new RegExp(`^\\s*(?:${textes("Consigne").join("|")})`));
  await consigne.waitFor();
  await page.waitForTimeout(1500);
  const champs = () => ({
    ...cartes(), panneau, consigne,
    liste: panneau.locator(".verif"),
    ajouterElement: panneau.getByRole("button", { name: L("Ajouter un élément") }),
    elements: panneau.getByLabel(L("Élément de la liste")),
  });
  await capturer(page, "panneau", champs());

  // 3 — La consigne, ligne après ligne, puis la liste, élément après élément
  await consigne.click();
  await capturer(page, "consigne-focus", champs(), "tenue");
  let ecrite = 0;
  for (const [i, ligne] of CONSIGNE.entries()) {
    await consigne.pressSequentially(ligne, { delay: 15 });
    await page.waitForTimeout(300);
    const debut = ecrite;
    ecrite += ligne.length;
    await capturer(page, `consigne-${i + 1}`, champs(), "tenue", async () => numerotees("frappe", await lignesDuTexte(consigne, debut, ecrite)));
  }
  await capturer(page, "survol-ajouter-element", champs(), panneau.getByRole("button", { name: L("Ajouter un élément") }));
  await panneau.getByRole("button", { name: L("Ajouter un élément") }).click();
  for (const [i, element] of LISTE.entries()) {
    const champ = panneau.getByLabel(L("Élément de la liste")).nth(i);
    await champ.waitFor();
    await capturer(page, `element-${i + 1}-focus`, { ...champs(), champ }, "tenue");
    await champ.pressSequentially(element, { delay: 15 });
    await capturer(page, `element-${i + 1}`, { ...champs(), champ }, "tenue", async () => {
      const [b] = await lignesDuTexte(champ);
      const c = (await boite(champ))!;
      return { frappe: { x: c.x + 3, y: c.y + 4, l: Math.min(c.l - 6, Math.max(b.x + b.l, c.x + 172) - c.x), h: c.h - 8 } };
    });
    if (i < LISTE.length - 1) await champ.press("Enter");
  }
  await page.locator("body").click({ position: { x: 5, y: 5 } }).catch(() => {});
  await page.waitForTimeout(2000); // enregistré
  await capturer(page, "panneau-rempli", champs());

  // Saut du temps : le jour de l'écriture, Léna et Yanis ont déjà pris leurs scènes
  await base.from("scenes").update({ prise_par_eleve: eleves[LENA].id }).eq("id", grenier);
  await base.from("scenes").update({ prise_par_eleve: eleves[YANIS].id }).eq("id", pic);

  // 4 — Sacha, sur son ordinateur : « Mon travail », « Choisir une scène », la carte cochée, « Je m'en occupe »
  const poste = async () => {
    const contexte = await browser.newContext(ECRAN);
    return { contexte, page: await contexte.newPage() };
  };
  const sacha = await poste();
  const s = sacha.page;
  await entrerDuTuto(s, classe, SACHA, codes[SACHA]);
  await s.waitForTimeout(1200);
  const choisir = s.getByRole("link", { name: L("Choisir une scène") });
  await capturer(s, "mon-travail", { choisir, mesScenes: s.locator("section[aria-labelledby='t-mien']") }, undefined, async () => {
    const [titre] = await lignesDuTexte(s.getByRole("heading", { level: 1 }).first());
    return { titre: { x: titre.x - 3, y: titre.y, l: titre.l + 6, h: titre.h } };
  });
  await capturer(s, "survol-choisir", { choisir }, choisir);
  await choisir.click();
  await s.waitForURL(/vue=scenes/);
  await s.locator("html[data-pret]").waitFor();
  await s.waitForTimeout(1500);
  const fiche = (p: Page, titre: string) => p.locator("article.fiche").filter({ hasText: titre });
  const fiches = (p: Page) => ({
    fiches: p.locator(".fiches").first(),
    grenier: fiche(p, SCENES[0]), brille: fiche(p, SCENES[1]), pic: fiche(p, SCENES[2]), cuisine: fiche(p, SCENES[3]),
    case: fiche(p, SCENE).locator(".fiche__choisir"),
    qui: fiche(p, SCENE).locator(".fiche__qui"),
  });
  await capturer(s, "scenes", fiches(s));
  await capturer(s, "survol-fiche", fiches(s), fiche(s, SCENE).locator(".fiche__choisir"));
  await fiche(s, SCENE).locator(".fiche__choisir input").check();
  await s.waitForTimeout(600);
  const occupe = s.getByRole("region", { name: L("Sélection") }).getByRole("button", { name: L("Je m’en occupe{n, select, other {}}", { n: 1 }) });
  await capturer(s, "cochee", { ...fiches(s), selection: s.getByRole("region", { name: L("Sélection") }), occupe });
  await capturer(s, "survol-occupe", { ...fiches(s), selection: s.getByRole("region", { name: L("Sélection") }), occupe }, occupe);
  await occupe.click();
  await fiche(s, SCENE).getByText(L("Tu t’en occupes")).waitFor();
  await s.waitForTimeout(800);
  await capturer(s, "prise", fiches(s), undefined, async () => ({ morceau: autour(await boite(fiche(s, SCENE)), 4) }));

  // Ses camarades voient alors qu'elle est prise : le chapitre chez Léna
  const lena = await poste();
  const l = lena.page;
  await entrerDuTuto(l, classe, LENA, codes[LENA]);
  await aller(l, `/travail/chapitre/${coffre}?vue=scenes`);
  await l.waitForTimeout(1500);
  await capturer(l, "chez-lena", fiches(l));

  // 5 — Sacha ouvre sa scène, écrit, se relit, remet
  await capturer(s, "survol-ouvrir", fiches(s), fiche(s, SCENE));
  await fiche(s, SCENE).locator(".fiche__cible").click();
  await s.waitForURL(/\/travail\/scene\//);
  await s.locator("html[data-pret]").waitFor();
  const copie = s.locator('.copie__texte[contenteditable="true"]');
  await copie.waitFor();
  await s.waitForTimeout(1500);
  const lieux = () => ({
    copie,
    consigne: s.locator(".consigne, [class*='consigne']").first(),
    liste: s.locator(".verif").first(),
    cases: s.locator(".verif__coche"),
    remettre: s.getByRole("button", { name: L("Remettre à {prof}{nomDonne, select, other {}}", { prof: PROF, nomDonne: "oui" }) }),
    pied: s.locator(".copie__pied"),
  });
  await capturer(s, "scene", lieux());
  await copie.click();
  await s.waitForTimeout(400);
  await capturer(s, "copie-focus", lieux(), "tenue");
  for (const [i, paragraphe] of TEXTE.entries()) {
    if (i > 0) await s.keyboard.press("Enter");
    await s.keyboard.type(paragraphe, { delay: 10 });
    await s.waitForTimeout(500);
    await capturer(s, `texte-${i + 1}`, lieux(), "tenue", async () => numerotees("frappe", (await lignesDuTexte(copie.locator("p").nth(i))).map((b) => ({ x: b.x - 6, y: b.y - 4, l: b.l + 12, h: b.h + 8 }))));
  }
  await s.waitForTimeout(3000); // « Enregistré »
  await capturer(s, "texte-enregistre", lieux());
  for (const [i, element] of LISTE.entries()) {
    const coche = s.getByRole("checkbox", { name: element });
    await capturer(s, `survol-coche-${i + 1}`, { ...lieux(), coche: s.locator(".verif__coche").nth(i) }, s.locator(".verif__coche").nth(i));
    await coche.check();
    await s.waitForTimeout(500);
  }
  await s.waitForTimeout(1200);
  await capturer(s, "cochees", lieux(), undefined, async () => ({ morceau: autour(await boite(s.locator(".carnet-fiche", { has: s.locator(".verif") })), 3) }));
  await capturer(s, "survol-remettre", lieux(), s.getByRole("button", { name: L("Remettre à {prof}{nomDonne, select, other {}}", { prof: PROF, nomDonne: "oui" }) }));
  await s.getByRole("button", { name: L("Remettre à {prof}{nomDonne, select, other {}}", { prof: PROF, nomDonne: "oui" }) }).click();
  await s.getByText(L_dans("{prof} relit ton texte.", { prof: PROF })).first().waitFor();
  await s.waitForTimeout(1200);
  await capturer(s, "remise", { ...lieux(), etat: s.locator(".copie__etat") }, undefined, async () => ({ tampon: autour(await boite(s.locator(".tampon")), 0) }));

  // 6 — Chez l'enseignante : « Chemins » de nouveau, puis le Suivi, la scène « À valider »
  await page.reload();
  await page.locator("html[data-pret]").waitFor();
  await page.waitForTimeout(1500);
  const suivi = colonne.getByRole("link", { name: new RegExp(`^(?:${textes("Suivi").join("|")})`) });
  await capturer(page, "chemins-apres", { ...cartes(), suivi });
  await capturer(page, "survol-suivi", { ...cartes(), suivi }, suivi);
  await suivi.click();
  await page.waitForURL(/\/suivi/);
  await page.locator("html[data-pret]").waitFor();
  await page.waitForTimeout(1500);
  const ligne = page.locator("li, tr").filter({ hasText: SCENE }).last();
  await capturer(page, "suivi", { colonne, suivi, ligne, tampon: ligne.locator(".tampon, [class*='tampon']").first() });

  await sacha.contexte.close();
  await lena.contexte.close();
  ecrireBoites(dossier, "tuto-ecrire.spec.ts", boites);
});
