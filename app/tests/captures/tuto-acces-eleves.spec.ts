import { test, type Locator, type Page } from "@playwright/test";
import { aller, elevesDe, semerAttribution, semerPartie, semerProjet, supprimerComptes } from "../parcours/outils";
import { adresse, adulteDuTuto, boite, type Boite, dossierDesCaptures, ECRAN, ecrireBoites, L, L_dans, L_ou, remplacerAdresse, selon } from "./langue-des-tutos";

/**
 * Les vrais écrans du tuto « Donner l'accès aux élèves » (V1/video/tuto-acces-eleves/SCRIPT.md),
 * joués sur la base locale : npm run captures -- tuto-acces-eleves
 *
 * Chaque écran s'écrit en PNG (1440 × 810, au double de la densité, net sous la caméra de la
 * vidéo), et boites.json garde la place de ce que le curseur vise : quand un écran change, on
 * relance cette commande, et la vidéo suit. Ce n'est pas un test : rien n'y est vérifié.
 * La classe est inventée pour la vidéo, sur un compte d'essai supprimé à la fin.
 */
const dossier = dossierDesCaptures("tuto-acces-eleves");
const LARGEUR = 1440;
const HAUTEUR = 810;
/** Ce que l'enseignant et ses élèves écrivent, inventé dans chaque langue ; le premier prénom de TROIS est l'élève suivi */
const D = selon({
  fr: {
    prof: "Mme Laurent", classe: "CM2 des Tilleuls", trois: ["Inès", "Mathis", "Léna"],
    liste: ["Noah", "Jade", "Adam", "Louise", "Sacha", "Chloé", "Yanis", "Emma", "Rayan", "Lina", "Hugo", "Manon", "Ilyes", "Rose", "Tom", "Zoé", "Nolan", "Anna", "Elio", "Maëlys", "Gabin"],
    titre: "Les passeurs de brume", partie: "Le village", chapitre: "La nuit de pleine lune", scenes: ["Le départ", "La lanterne", "Le vieux pont"],
    consignes: ["Lou quitte le village à la nuit tombée. Raconte ce qu’il emporte et ce qu’il ressent.", "Au bord du chemin, une lanterne s’allume toute seule. Que fait Lou ?"],
  },
  en: {
    prof: "Mrs Hughes", classe: "Year 6 Willow", trois: ["Isla", "Oliver", "Freya"],
    liste: ["Noah", "Amelia", "Harry", "Ava", "George", "Grace", "Arthur", "Ivy", "Leo", "Poppy", "Jack", "Sophie", "Zain", "Rosie", "Tom", "Evie", "Dylan", "Anna", "Theo", "Maya", "Finn"],
    titre: "The Mist Ferry", partie: "The Village", chapitre: "The Night of the Full Moon", scenes: ["Setting off", "The lantern", "The old bridge"],
    consignes: ["Lou leaves the village at nightfall. Tell us what he takes with him and how he feels.", "By the side of the path, a lantern lights up all by itself. What does Lou do?"],
  },
  de: {
    prof: "Frau Becker", classe: "Klasse 4b", trois: ["Ida", "Jonas", "Lena"],
    liste: ["Noah", "Emma", "Ben", "Mia", "Paul", "Hannah", "Elias", "Lina", "Emir", "Clara", "Felix", "Marie", "Yusuf", "Rosa", "Tom", "Greta", "Moritz", "Anna", "Theo", "Leyla", "Finn"],
    titre: "Die Nebelfähre", partie: "Das Dorf", chapitre: "Die Vollmondnacht", scenes: ["Der Aufbruch", "Die Laterne", "Die alte Brücke"],
    consignes: ["Lou verlässt das Dorf bei Einbruch der Nacht. Erzähle, was er mitnimmt und was er fühlt.", "Am Wegrand geht eine Laterne ganz von selbst an. Was tut Lou?"],
  },
  es: {
    prof: "Marta López", classe: "5.º B", trois: ["Inés", "Mateo", "Lucía"],
    liste: ["Noa", "Hugo", "Daniela", "Adam", "Carla", "Leo", "Vera", "Nico", "Emma", "Rayan", "Alba", "Pablo", "Manuela", "Iker", "Rosa", "Bruno", "Zoe", "Marcos", "Ana", "Elio", "Julia"],
    titre: "El barco de la niebla", partie: "El pueblo", chapitre: "La noche de luna llena", scenes: ["La partida", "El farol", "El viejo puente"],
    consignes: ["Lou sale del pueblo al caer la noche. Cuenta qué se lleva y qué siente.", "Al borde del camino, un farol se enciende solo. ¿Qué hace Lou?"],
  },
  it: {
    prof: "Maestra Rossi", classe: "5ª B", trois: ["Ines", "Matteo", "Giulia"],
    liste: ["Noah", "Sofia", "Adam", "Aurora", "Leonardo", "Chiara", "Tommaso", "Emma", "Rayan", "Alice", "Lorenzo", "Ginevra", "Pietro", "Viola", "Tommy", "Zoe", "Nicolò", "Anna", "Elio", "Marta", "Gabriele"],
    titre: "Il traghetto della nebbia", partie: "Il villaggio", chapitre: "La notte di luna piena", scenes: ["La partenza", "La lanterna", "Il vecchio ponte"],
    consignes: ["Lou lascia il villaggio al calare della notte. Racconta che cosa porta con sé e che cosa prova.", "Sul bordo del sentiero una lanterna si accende da sola. Che cosa fa Lou?"],
  },
});

const boites: Record<string, Record<string, Boite>> = {};
let n = 0;

/**
 * Un écran, et la place des éléments que la vidéo désigne sur lui. toute : la page entière, pour
 * la faire défiler dans la vidéo (sa hauteur est gardée sous « _page »).
 */
async function capturer(page: Page, nom: string, cibles: Record<string, Locator> = {}, toute = false): Promise<void> {
  n += 1;
  const cle = `${String(n).padStart(2, "0")}-${nom}`;
  await page.mouse.move(LARGEUR - 1, HAUTEUR - 1);
  await page.waitForTimeout(600);
  // L'adresse du serveur d'essai devient celle du site, que l'enseignant lira sur son affiche
  await remplacerAdresse(page);
  const places: Record<string, Boite> = {};
  for (const [quoi, cible] of Object.entries(cibles)) places[quoi] = await boite(cible);
  // la page entière défile sous un message qui, lui, reste en place : on ne le garde pas
  if (toute) await page.evaluate(() => document.querySelectorAll<HTMLElement>(".message").forEach((m) => (m.style.visibility = "hidden")));
  if (toute) places._page = { x: 0, y: 0, l: LARGEUR, h: await page.evaluate(() => document.documentElement.scrollHeight) };
  boites[cle] = places;
  await page.screenshot({ path: `${dossier}/${cle}.png`, fullPage: toute });
}

test.use(ECRAN);
test.afterAll(async () => {
  await supprimerComptes();
});

test("Donner l'accès aux élèves : les écrans du tuto", async ({ page, browser }) => {
  test.setTimeout(240_000);
  const { compte, base } = await adulteDuTuto(page, D.prof);

  // 2 — La classe
  await aller(page, "/classes");
  const creer = page.getByRole("button", { name: L_ou("Nouvelle classe", "Créer ma classe") }).first();
  await capturer(page, "mes-classes-vide", { creer });
  await creer.click();
  const nom = page.getByLabel(L("Nom de la classe"));
  await nom.waitFor();
  const annees = page.getByRole("radiogroup").first();
  const valider = page.getByRole("button", { name: L("Créer la classe") });
  await capturer(page, "nouvelle-classe", { nom, annees, valider });
  await nom.fill(D.classe);
  const annee = page.getByRole("radio").first();
  await annee.check();
  await capturer(page, "nouvelle-classe-remplie", { nom, annee: annee.locator(".."), identifiant: page.getByLabel(L("Identifiant")), valider });
  await valider.click();
  await page.waitForURL(/\/classes\/[0-9a-f-]{36}/);
  const id = page.url().match(/\/classes\/([0-9a-f-]{36})/)![1];
  await page.getByRole("heading", { level: 1, name: D.classe }).waitFor();
  const inscrireLien = page.getByRole("link", { name: L_dans("Inscrire des élèves") }).first();
  await capturer(page, "classe-creee", { inscrire: inscrireLien });

  // 3 — Les élèves
  await inscrireLien.click();
  await page.waitForURL(new RegExp(`/classes/${id}/inscrire`));
  const prenomLigne = (n: number) => page.getByLabel(L("Prénom, ligne {n}", { n }));
  const ligne1 = prenomLigne(1);
  await ligne1.waitFor();
  await capturer(page, "inscrire-vide", { ligne1 });
  for (const [i, p] of D.trois.entries()) await prenomLigne(i + 1).fill(p);
  await capturer(page, "inscrire-trois", { ligne1, ligne2: prenomLigne(2), ligne3: prenomLigne(3) });
  await prenomLigne(4).evaluate((champ, colle) => {
    const donnees = new DataTransfer();
    donnees.setData("text/plain", colle);
    champ.dispatchEvent(new ClipboardEvent("paste", { clipboardData: donnees, bubbles: true, cancelable: true }));
  }, D.liste.join("\n"));
  await prenomLigne(D.trois.length + D.liste.length).waitFor();
  const continuer = page.getByRole("button", { name: L("Continuer") }).last();
  await capturer(page, "inscrire-liste-collee", { ligne4: prenomLigne(4) });
  // la même, en entier : la vidéo la fait défiler jusqu'à « Continuer », la colonne restant en place
  await capturer(page, "inscrire-liste-entiere", { continuer, colonne: page.getByRole("navigation", { name: L("Espace adulte") }) }, true);
  await continuer.click();
  const confirmer = page.getByRole("button", { name: L("Inscrire {n, plural, one {# élève} other {# élèves}}", { n: D.trois.length + D.liste.length }) });
  await confirmer.waitFor();
  await capturer(page, "inscrire-confirmer", { confirmer });
  await confirmer.click();
  await page.waitForURL(new RegExp(`/classes/${id}(\\?|$)`));
  const eleves = page.getByRole("region", { name: L("Élèves") });
  await eleves.waitFor();
  const afficher = page.getByRole("button", { name: L("Afficher les codes") });
  await capturer(page, "classe-eleves", { eleves, afficher });
  await afficher.click();
  await page.getByRole("button", { name: L("Masquer les codes") }).waitFor();
  const premiere = eleves.getByRole("listitem").first();
  await capturer(page, "classe-codes", { eleves, premiere, affiche: page.getByRole("link", { name: L_dans("Imprimer l’affiche") }) });
  const codes: Record<string, string> = {};
  for (const ligne of await eleves.getByRole("listitem").all()) {
    const prenom = (await ligne.locator("b").innerText()).trim();
    codes[prenom] = (await ligne.innerText()).match(/\d{4}/)?.[0] ?? "";
  }
  await page.getByRole("button", { name: L("Masquer les codes") }).click();

  // Un chapitre des « Passeurs de brume » pour la classe, dont Inès écrit deux scènes : son
  // « Mon travail » aura de quoi s'occuper (passage 5)
  const inscrits = await elevesDe(base, id);
  const projet = await semerProjet(base, compte, "classe", "choix", D.titre, id);
  const { chapitres } = await semerPartie(base, projet, D.partie, [{ titre: D.chapitre, scenes: D.scenes }]);
  await semerAttribution(base, chapitres[0].id, Object.values(inscrits).map((e) => ({ eleve: e.id })));
  for (const [i, scene] of chapitres[0].scenes.slice(0, 2).entries()) {
    await base.from("scenes").update({ prise_par_eleve: inscrits[D.trois[0]].id, consigne: D.consignes[i] }).eq("id", scene);
  }

  // 4 — Imprimer
  const fiche = page.getByRole("region", { name: L("Pour ouvrir la classe sur un ordinateur") });
  const identifiant = (await fiche.locator("dd").nth(1).innerText()).trim();
  await fiche.getByRole("button", { name: L("Afficher le mot de passe") }).click();
  await fiche.getByRole("button", { name: L("Masquer le mot de passe") }).waitFor();
  const motDePasse = (await fiche.locator("dd").nth(2).locator("span").first().innerText()).trim();
  await fiche.getByRole("button", { name: L("Masquer le mot de passe") }).click();
  await aller(page, `/classes/${id}/imprimer?quoi=affiche`);
  await page.getByText(L("Ouvre cette adresse")).first().waitFor();
  await capturer(page, "affiche", {
    adresse: page.getByText(L("Ouvre cette adresse")).first().locator(".."),
    identifiant: page.getByText(L("Écris l’identifiant de la classe")).first().locator(".."),
    motDePasse: page.getByText(L("Écris le mot de passe de la classe")).first().locator(".."),
    onglet: page.getByRole("link", { name: L("Étiquettes des élèves") }).or(page.getByRole("button", { name: L("Étiquettes des élèves") })).or(page.getByRole("tab", { name: L("Étiquettes des élèves") })).first(),
  });
  await aller(page, `/classes/${id}/imprimer`);
  await page.getByText(L("À découper : chaque élève garde la sienne.")).first().waitFor();
  // l'étiquette de l'élève suivi, qui se détachera de la planche
  await capturer(page, "etiquettes", { sienne: page.locator(".feuille > div").filter({ hasText: D.trois[0] }).first() });

  // 5 — En classe, sur un autre ordinateur
  const poste = await browser.newContext(ECRAN);
  const eleve = await poste.newPage();
  await aller(eleve, adresse("/classe"));
  const champId = eleve.getByLabel(L("Écris l’identifiant de la classe"));
  const champMdp = eleve.getByLabel(L("Écris le mot de passe de la classe"));
  const entrer = eleve.getByRole("button", { name: L("Entrer") });
  await champId.waitFor();
  await capturer(eleve, "poste-classe", { identifiant: champId, motDePasse: champMdp, entrer });
  await champId.fill(identifiant);
  await champMdp.fill(motDePasse);
  await capturer(eleve, "poste-classe-rempli", { identifiant: champId, motDePasse: champMdp, entrer });
  await entrer.click();
  const qui = eleve.getByRole("list", { name: L("Élèves de la classe") });
  await qui.waitFor();
  const prenom = D.trois[0];
  const bouton = eleve.getByRole("button", { name: prenom, exact: true });
  await capturer(eleve, "poste-qui", { eleves: qui, prenom: bouton });
  await bouton.click();
  const chiffre1 = eleve.getByLabel(L("Chiffre {n}", { n: 1 }));
  await chiffre1.waitFor();
  const cases = eleve.getByRole("group", { name: L("Code à quatre chiffres") });
  await capturer(eleve, "poste-code", { cases });
  // les quatre chiffres un par un ; le quatrième envoie le code tout seul : on retient la requête
  // le temps de prendre l'écran aux quatre points
  const code = codes[prenom];
  for (const i of [1, 2, 3]) {
    await eleve.getByLabel(L("Chiffre {n}", { n: i })).pressSequentially(code[i - 1]);
    await capturer(eleve, `poste-code-${i}`, { cases });
  }
  let lacher: () => void = () => {};
  const retenue = new Promise<void>((r) => (lacher = r));
  await eleve.route("**/*", async (requete) => {
    if (requete.request().method() === "POST") await retenue;
    await requete.continue();
  });
  await eleve.getByLabel(L("Chiffre {n}", { n: 4 })).pressSequentially(code[3]);
  await capturer(eleve, "poste-code-4", { cases });
  lacher();
  await eleve.waitForURL(/\/travail/);
  await eleve.unroute("**/*");
  await eleve.waitForLoadState("networkidle");
  await capturer(eleve, "poste-dans-la-classe", { ecrire: eleve.getByRole("link", { name: L_dans("Écrire") }).or(eleve.getByRole("button", { name: L_dans("Écrire") })).first() });
  await poste.close();

  // 6 — Un code oublié
  await aller(page, `/classes/${id}`);
  const ines = page.getByRole("region", { name: L("Élèves") }).getByRole("button", { name: new RegExp(prenom) }).first();
  await capturer(page, "classe-avant-code", { prenom: ines });
  await ines.click();
  await page.waitForTimeout(400);
  const panneau = page.locator("aside.panneau").first();
  await capturer(page, "code-retrouve", { panneau });

  ecrireBoites(dossier, "tuto-acces-eleves.spec.ts", boites);
});
