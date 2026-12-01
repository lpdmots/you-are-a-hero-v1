import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test, type Browser, type BrowserContext, type Locator, type Page } from "@playwright/test";
import { createTranslator } from "next-intl";
import { CATALOGUES } from "@/langues/catalogues";
import { cheminDansLaLangue } from "@/langues/adresses";
import type { Langue } from "@/langues/langues";
import { langueProposee, type LangueDuLivre } from "@/langues/livre/langues";
import { ECRITURES } from "@/langues/livre/ecriture";
import { motsFrancaisTrouves, texteDeLaPage } from "@/langues/reperes";
import {
  adresseDEssai, aller, baseDe, choixAuto, copie, courrielRecu, ecrire, elevesDe, identifiantLibre, masquerAides, motsEnBase, recit, retenirCompte, semerAttribution, semerBlocs, semerPartie,
  semerProjet, service, sql, supprimerComptes, type Compte,
} from "../parcours/outils";

/**
 * Cinq parcours courts par langue, vingt en tout (F16.10) : l'inscription ; la classe et l'accès d'un élève ; l'écriture
 * d'une scène ; le PDF du livre ; l'achat d'étoiles, par la simulation (`STRIPE_SIMULE=1`) : Stripe n'est jamais appelé.
 * Une seule écriture, jouée dans les quatre langues : les libellés sont lus dans les catalogues, et chaque écran traversé
 * est vérifié sans mot français repère (F16-AC38).
 */

type Autre = Exclude<Langue, "fr">;
type Contenu = {
  enFrancais: string; fuseau: string; pays: string; prof: string; classe: string; colle: string; eleves: [string, string];
  titre: string; partie: string; chapitre: string; scenes: [string, string, string]; consigne: string; texte: string; recits: [string, string, string]; libelles: [string, string];
  /** La cursive scolaire du pays, celle des prénoms à l'écran */
  cursive: RegExp;
};

const CONTENUS: Record<Autre, Contenu> = {
  en: {
    enFrancais: "anglais", fuseau: "Europe/London", pays: "IE", prof: "Mrs Hughes", classe: "Year 4 Oak", colle: "Amelia\tHughes\nIsla Rose\tBrown", eleves: ["Amelia", "Isla Rose"],
    titre: "The Lighthouse", partie: "The Coast", chapitre: "The Beach", scenes: ["The beach at dawn", "The lantern", "The cave"], consigne: "Describe the beach and what the hero hears.",
    texte: "A song rose from the sea.", recits: ["The lighthouse blinks in the mist.", "The lantern lights up.", "The cave is cold."], libelles: ["Climb the lighthouse", "Enter the cave"], cursive: /GB J/,
  },
  de: {
    enFrancais: "allemand", fuseau: "Europe/Berlin", pays: "DE", prof: "Frau Becker", classe: "Klasse 4b", colle: "Emma\tBecker\nMia Sophie\tKlein", eleves: ["Emma", "Mia Sophie"],
    titre: "Der Leuchtturm", partie: "Die Küste", chapitre: "Der Strand", scenes: ["Der Strand am Morgen", "Die Laterne", "Die Höhle"], consigne: "Beschreibe den Strand und was der Held hört.",
    texte: "Aus dem Meer stieg ein Lied.", recits: ["Der Leuchtturm blinkt im Nebel.", "Die Laterne geht an.", "Die Höhle ist kalt."], libelles: ["Auf den Leuchtturm steigen", "In die Höhle gehen"], cursive: /DE Grund/,
  },
  es: {
    enFrancais: "espagnol", fuseau: "Europe/Madrid", pays: "ES", prof: "la maestra López", classe: "4.º B", colle: "Lucía\tGarcía López\nMaría José\tPérez Gil", eleves: ["Lucía", "María José"],
    titre: "El faro", partie: "La costa", chapitre: "La playa", scenes: ["La playa al amanecer", "El farol", "La cueva"], consigne: "Describe la playa y lo que oye el héroe.",
    texte: "Un canto subía del mar.", recits: ["El faro parpadea en la niebla.", "El farol se enciende.", "La cueva está fría."], libelles: ["Subir al faro", "Entrar en la cueva"], cursive: /Playwrite ES/,
  },
  it: {
    enFrancais: "italien", fuseau: "Europe/Rome", pays: "IT", prof: "la maestra Rossi", classe: "4ª B", colle: "Sofia\tRossi\nMaria Giulia\tGreco", eleves: ["Sofia", "Maria Giulia"],
    titre: "Il faro", partie: "La costa", chapitre: "La spiaggia", scenes: ["La spiaggia all’alba", "La lanterna", "La grotta"], consigne: "Descrivi la spiaggia e che cosa sente l’eroe.",
    texte: "Un canto saliva dal mare.", recits: ["Il faro lampeggia nella nebbia.", "La lanterna si accende.", "La grotta è fredda."], libelles: ["Salire sul faro", "Entrare nella grotta"], cursive: /IT Trad/,
  },
};

const PORT = 3100;
const SITE = `http://onceuponaclassroom.localhost:${PORT}`;
const LANGUES_JOUEES = (process.env.LANGUE ? [process.env.LANGUE] : Object.keys(CONTENUS)) as Autre[];

/** Un texte du catalogue, sans ses balises, comme on le lit */
const traducteur = (langue: Langue) => {
  const t = createTranslator({ locale: langue, messages: CATALOGUES[langue] });
  return (cle: string, valeurs: Record<string, string | number> = {}): string => t(cle as never, valeurs as never);
};
const echapper = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const commencePar = (s: string) => new RegExp(`^${echapper(s)}`);

/** L'écran est dans sa langue : `<html lang>`, et aucun mot français repère (F16-AC38). */
async function dansSaLangue(page: Page, langue: Langue, ou: string): Promise<void> {
  await expect(page.locator("html"), ou).toHaveAttribute("lang", langue);
  await expect(page).toHaveTitle(/\S/);
  // Les noms de pays viennent d'Intl (« Timor Est » est italien) : leur liste n'est pas un texte de l'application
  const html = (await page.locator("body").evaluate((b) => b.outerHTML)).replace(/<option[\s\S]*?<\/option>/g, " ") + (await page.title());
  expect(motsFrancaisTrouves(texteDeLaPage(html)), `mots français repères, ${ou}`).toEqual([]);
}

async function compteEn(langue: Langue, nom: string): Promise<{ compte: Compte; base: Awaited<ReturnType<typeof baseDe>> }> {
  const courriel = adresseDEssai();
  const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
  const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, user_metadata: { langue } });
  if (error || !data.user) throw new Error(error?.message);
  await retenirCompte(courriel);
  const compte = { id: data.user.id, courriel, motDePasse };
  const base = await baseDe(compte);
  await base.from("enseignants").update({ nom_affiche: nom }).eq("id", compte.id);
  await masquerAides(base, compte);
  return { compte, base };
}

/** Une fenêtre du pays, qui n'a rien en mémoire */
async function fenetre(browser: Browser, langue: Autre, pays?: string): Promise<{ contexte: BrowserContext; page: Page }> {
  const contexte = await browser.newContext({
    locale: langue, timezoneId: CONTENUS[langue].fuseau, viewport: { width: 1366, height: 768 }, ...(pays ? { extraHTTPHeaders: { "x-vercel-ip-country": pays } } : {}),
  });
  return { contexte, page: await contexte.newPage() };
}

/** Se connecter sur le site de la langue, par son adresse traduite. */
async function connecterEn(page: Page, langue: Autre, compte: Compte): Promise<void> {
  const t = traducteur(langue);
  await aller(page, `${SITE}${cheminDansLaLangue(langue, "/entree")}`);
  await dansSaLangue(page, langue, "la connexion");
  await page.getByLabel(t("entree.formulaire.adresse")).fill(compte.courriel);
  await page.getByLabel(t("entree.formulaire.motDePasse"), { exact: true }).fill(compte.motDePasse);
  await page.getByRole("button", { name: t("entree.formulaire.entrer"), exact: true }).click();
  await page.waitForURL(`${SITE}/projets`);
}

type ClasseOuverte = { id: string; adresse: string; identifiant: string; motDePasse: string; codes: Record<string, string> };

/** Une classe créée par l'écran, deux élèves collés d'un tableur, son affiche et ses codes lus comme l'adulte les lit. */
async function classeParLEcran(page: Page, langue: Autre): Promise<ClasseOuverte> {
  const t = traducteur(langue);
  const c = CONTENUS[langue];
  await aller(page, `${SITE}/classes?nouvelle=1`);
  await page.getByLabel(t("classes.nouvelle.nom"), { exact: true }).fill(c.classe);
  await page.getByLabel(t("classes.nouvelle.identifiant"), { exact: true }).fill(identifiantLibre());
  await page.getByRole("button", { name: t("classes.langueEtFuseau.modifier"), exact: true }).click();
  await expect(page.locator("#classe-langue")).toHaveValue(langue);
  await expect(page.locator("#classe-fuseau")).toHaveValue(c.fuseau);
  await dansSaLangue(page, langue, "la nouvelle classe");
  await page.getByRole("button", { name: t("classes.nouvelle.creer"), exact: true }).click();
  await page.waitForURL(/\/classes\/[0-9a-f-]{36}/);
  const id = page.url().match(/\/classes\/([0-9a-f-]{36})/)![1];

  await aller(page, `${SITE}/classes/${id}/inscrire`);
  await page.getByLabel(t("classes.inscrire.prenomLigne", { n: 1 }), { exact: true }).evaluate((champ, colle) => {
    const donnees = new DataTransfer();
    donnees.setData("text/plain", colle);
    champ.dispatchEvent(new ClipboardEvent("paste", { clipboardData: donnees, bubbles: true, cancelable: true }));
  }, c.colle);
  await page.getByRole("button", { name: t("classes.inscrire.continuer"), exact: true }).click();
  await dansSaLangue(page, langue, "l'inscription des élèves");
  await page.locator("button.btn--primaire").last().click();
  await page.waitForURL(new RegExp(`/classes/${id}(\\?|$)`));
  await dansSaLangue(page, langue, "la classe");

  await aller(page, `${SITE}/classes/${id}/imprimer?quoi=affiche`);
  await dansSaLangue(page, langue, "l'affiche");
  const [adresse, identifiant, motDePasse] = await page.locator(".feuille ol li span").allTextContents();
  await aller(page, `${SITE}/classes/${id}`);
  await page.getByRole("button", { name: t("classes.classe.afficherCodes"), exact: true }).click();
  const lignes = page.getByRole("region", { name: t("classes.classe.eleves"), exact: true }).getByRole("listitem");
  await expect(lignes.first()).toContainText(/\d{4}/);
  const codes: Record<string, string> = {};
  for (const ligne of await lignes.all()) codes[(await ligne.locator("b").innerText()).trim()] = (await ligne.innerText()).match(/\d{4}/)?.[0] ?? "";
  return { id, adresse: adresse.trim(), identifiant: identifiant.trim(), motDePasse: motDePasse.trim(), codes };
}

/** Un poste de la salle, ouvert par l'adresse de l'affiche, où un élève s'identifie. */
async function posteDeLEleve(browser: Browser, langue: Autre, classe: ClasseOuverte, prenom: string, avecRefus = false): Promise<{ contexte: BrowserContext; page: Page }> {
  const t = traducteur(langue);
  const p = await fenetre(browser, langue);
  // L'affiche dit le vrai domaine ; en local, le même chemin sur celui qui le remplace
  await aller(p.page, `${SITE}${new URL(`http://${classe.adresse.replace(/^https?:\/\//, "")}`).pathname}`);
  await dansSaLangue(p.page, langue, "l'entrée des élèves");
  const entrer = async (motDePasse: string) => {
    await p.page.getByLabel(t("eleves.entree.identifiant")).fill(classe.identifiant);
    await p.page.getByLabel(t("eleves.entree.motDePasse")).fill(motDePasse);
    await p.page.getByRole("button", { name: t("eleves.entree.entrer"), exact: true }).click();
  };
  if (avecRefus) {
    await entrer("faux");
    await expect(p.page.getByRole("alert").filter({ hasText: t("eleves.entree.erreurs.faux") })).toBeVisible();
  }
  await entrer(classe.motDePasse);
  await p.page.waitForURL(/\/classe\/qui$/);
  await dansSaLangue(p.page, langue, "« Qui est là ? »");
  await p.page.getByRole("button", { name: prenom, exact: true }).click();
  await p.page.getByLabel(t("eleves.qui.chiffre", { n: 1 })).pressSequentially(classe.codes[prenom]);
  await p.page.waitForURL(/\/travail$/);
  return p;
}

/** Le texte d'un PDF, lu par pdf.js dans une page vide. */
async function texteDuPdf(browser: Browser, pdf: Buffer): Promise<string> {
  const contexte = await browser.newContext();
  const p = await contexte.newPage();
  const fichiers = resolve(__dirname, "../../node_modules/pdfjs-dist/build");
  await p.route("http://pdf.local/**", (route) => {
    const chemin = new URL(route.request().url()).pathname;
    if (chemin === "/") return route.fulfill({ contentType: "text/html", body: "<body></body>" });
    if (chemin === "/livre.pdf") return route.fulfill({ contentType: "application/pdf", body: pdf });
    return route.fulfill({ contentType: "text/javascript", body: readFileSync(resolve(fichiers, chemin.slice(1))) });
  });
  await p.goto("http://pdf.local/");
  const texte = (await p.evaluate(`(async () => {
    const pdfjs = await import("http://pdf.local/pdf.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = "http://pdf.local/pdf.worker.mjs";
    const doc = await pdfjs.getDocument({ url: "http://pdf.local/livre.pdf" }).promise;
    let texte = "";
    for (let n = 1; n <= doc.numPages; n += 1) texte += (await (await doc.getPage(n)).getTextContent()).items.map((i) => i.str + (i.hasEOL ? " " : "")).join("") + " ";
    return texte;
  })()`)) as string;
  await contexte.close();
  return texte.replace(/­/g, "").replace(/\s+/g, " ");
}

let reglages: { paiement_ouvert: boolean; livre_payant: boolean; marchand_hors_union: boolean };
test.beforeAll(async () => {
  [reglages] = await sql<typeof reglages>("select paiement_ouvert, livre_payant, marchand_hors_union from public.reglages_application");
});
test.afterEach(async () => {
  await sql("update public.reglages_application set paiement_ouvert = $1, livre_payant = $2, marchand_hors_union = $3", [reglages.paiement_ouvert, reglages.livre_payant, reglages.marchand_hors_union]);
  await sql("delete from public.paiements where enseignant_id in (select id from auth.users where email like 'parcours-%@exemple.test')");
  await supprimerComptes();
});

for (const langue of LANGUES_JOUEES) {
  const c = CONTENUS[langue];
  const t = traducteur(langue);

  test(`F16-AC01, AC07, AC31, AC38 — l'inscription en ${c.enFrancais} : de l'accueil au premier projet`, async ({ browser }) => {
    test.setTimeout(150_000);
    const { contexte, page } = await fenetre(browser, langue);
    await aller(page, `${SITE}${cheminDansLaLangue(langue, "/")}`);
    await dansSaLangue(page, langue, "l'accueil");
    // L'accueil mène à l'inscription par son adresse traduite
    const inscription = cheminDansLaLangue(langue, "/entree/inscription");
    await page.locator(`main a[href="${inscription}"]`).first().click();
    await page.waitForURL(`${SITE}${inscription}`);
    await page.locator("html[data-pret]").waitFor();
    await dansSaLangue(page, langue, "l'inscription");
    const courriel = adresseDEssai();
    const motDePasse = "un-mot-de-passe-42";
    await page.getByLabel(t("entree.formulaire.adresse")).fill(courriel);
    await page.getByLabel(t("entree.formulaire.motDePasseNeuf")).fill(motDePasse);
    await page.getByRole("button", { name: t("entree.formulaire.creer"), exact: true }).click();
    await expect(page.getByRole("status").filter({ hasText: courriel })).toBeVisible();
    expect(await retenirCompte(courriel)).toBeTruthy();

    // Son courriel, dans sa langue, dont le lien revient sur ce site
    const recu = await courrielRecu(courriel, "Once Upon a Classroom");
    expect(recu.sujet).toBe(t("courriels.sujet", { objet: t("courriels.compte.confirmation.titre"), site: "Once Upon a Classroom" }));
    expect(motsFrancaisTrouves(texteDeLaPage(recu.html)), "mots français repères, le courriel").toEqual([]);
    const lien = recu.liens.find((l) => l.includes("token_hash="))!;
    expect(lien).toContain(`${SITE}/`);
    await page.goto(lien);
    await page.waitForURL(`${SITE}/projets`);
    await dansSaLangue(page, langue, "« Mes projets »");
    const [profil] = await sql<{ langue: string; meta: string }>("select e.langue, u.raw_user_meta_data->>'langue' as meta from enseignants e join auth.users u on u.id = e.id where u.email = $1", [courriel]);
    expect(profil).toEqual({ langue, meta: langue });

    // Le premier projet, en trois questions, et sa Préparation
    await page.getByRole("link", { name: t("projets.mesProjets.creer") }).click();
    await page.waitForURL(/\/projets\/nouveau$/);
    await page.getByRole("radio", { name: commencePar(t("projets.nouveau.classe")) }).check({ force: true });
    await page.getByRole("button", { name: t("projets.nouveau.continuer"), exact: true }).click();
    await page.getByRole("radio", { name: commencePar(t("projets.nouveau.choix")) }).check({ force: true });
    await page.getByRole("button", { name: t("projets.nouveau.continuer"), exact: true }).click();
    await page.getByLabel(t("projets.nouveau.titreDuProjet")).fill(c.titre);
    await dansSaLangue(page, langue, "le nouveau projet");
    await page.getByRole("button", { name: t("projets.nouveau.creer"), exact: true }).click();
    await page.waitForURL(/\/projet\/[0-9a-f-]{36}\/preparation/);
    expect(new URL(page.url()).origin).toBe(SITE);
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    await dansSaLangue(page, langue, "la Préparation");
    // Le livre naît dans la langue de son compte (F16-AC08)
    const [projet] = await sql<{ langue: string }>("select p.langue from projets p join auth.users u on u.id = p.enseignant_id where u.email = $1", [courriel]);
    expect(projet.langue).toBe(langueProposee(langue, langue));
    await contexte.close();
  });

  test(`F16-AC04, AC16, AC23, AC24, AC26, AC27, AC38 — la classe et l'accès d'un élève en ${c.enFrancais}`, async ({ browser }) => {
    test.setTimeout(150_000);
    const { compte } = await compteEn(langue, c.prof);
    const { contexte, page } = await fenetre(browser, langue);
    await connecterEn(page, langue, compte);
    const classe = await classeParLEcran(page, langue);
    expect(Object.keys(classe.codes).sort()).toEqual([...c.eleves].sort());
    expect(classe.adresse).toContain(`onceuponaclassroom`);
    expect(classe.adresse.endsWith(cheminDansLaLangue(langue, "/classe"))).toBe(true);
    expect(classe.motDePasse).toMatch(/^[a-z]+ [a-z]+ \d\d$/);
    const [enBase] = await sql<{ langue: string; fuseau: string }>("select langue, fuseau from classes where id = $1", [classe.id]);
    expect(enBase).toEqual({ langue, fuseau: c.fuseau });

    const poste = await posteDeLEleve(browser, langue, classe, c.eleves[0], true);
    await dansSaLangue(poste.page, langue, "« Mon travail »");
    await expect(poste.page.getByText(t("eleves.travail.bonjour", { prenom: c.eleves[0] }))).toBeVisible();
    await expect(poste.page.getByText(t("eleves.travail.sansChapitre"))).toBeVisible();
    // Son prénom dans la cursive de son pays
    expect(await poste.page.locator("header span.main").first().evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(c.cursive);
    await poste.contexte.close();
    await contexte.close();
  });

  test(`F16-AC23, AC38 — l'écriture d'une scène en ${c.enFrancais} : prise, écrite, remise, validée`, async ({ browser }) => {
    test.setTimeout(180_000);
    const { compte, base } = await compteEn(langue, c.prof);
    const { contexte, page } = await fenetre(browser, langue);
    await connecterEn(page, langue, compte);
    const classe = await classeParLEcran(page, langue);
    const eleves = await elevesDe(base, classe.id);
    const projet = await semerProjet(base, compte, "classe", "choix", c.titre, classe.id);
    await base.from("projets").update({ langue: langueProposee(langue, langue) }).eq("id", projet);
    const { chapitres } = await semerPartie(base, projet, c.partie, [{ titre: c.chapitre, scenes: c.scenes }]);
    const [scene] = chapitres[0].scenes;
    await semerAttribution(base, chapitres[0].id, [{ eleve: eleves[c.eleves[0]].id }]);
    await sql("update scenes set consigne = $2 where id = $1", [scene, c.consigne]);

    const { contexte: salle, page: eleve } = await posteDeLEleve(browser, langue, classe, c.eleves[0]);
    await dansSaLangue(eleve, langue, "« Mon travail », avec un chapitre");
    await aller(eleve, `${SITE}/travail/chapitre/${chapitres[0].id}?vue=scenes`);
    await dansSaLangue(eleve, langue, "son chapitre");
    await eleve.getByRole("checkbox", { name: t("eleveScene.chapitre.choisir", { ref: "S001" }) }).check({ force: true });
    await eleve.getByRole("button", { name: t("eleveScene.chapitre.jeMenOccupe", { n: 1 }), exact: true }).click();
    await expect.poll(async () => (await sql<{ p: string | null }>("select prise_par_eleve as p from scenes where id = $1", [scene]))[0].p).toBe(eleves[c.eleves[0]].id);
    await aller(eleve, `${SITE}/travail/scene/${scene}`);
    await expect(eleve.getByText(c.consigne)).toBeVisible();
    await expect(copie(eleve)).toBeVisible();
    await dansSaLangue(eleve, langue, "la scène de l'élève");
    await ecrire(eleve, c.texte);
    await expect.poll(() => motsEnBase(scene), { timeout: 20_000 }).toContain(c.texte);
    await expect(eleve.locator(".copie__pied")).toContainText(t("eleveScene.scene.pied.enregistre"));
    await eleve.locator(".copie__pied .btn--primaire").last().click();
    await expect.poll(async () => (await sql<{ etat: string }>("select etat from scenes where id = $1", [scene]))[0].etat, { timeout: 20_000 }).toBe("valider");
    await expect(copie(eleve)).toHaveCount(0);
    await dansSaLangue(eleve, langue, "la scène remise");

    // L'adulte la voit au Suivi, l'ouvre et la valide
    await aller(page, `${SITE}/projet/${projet}/suivi`);
    await dansSaLangue(page, langue, "le Suivi");
    await expect(page.getByText(t("metier.etats.valider"), { exact: true }).first()).toBeVisible();
    await aller(page, `${SITE}/projet/${projet}/scene/${scene}`);
    await expect(page.locator("summary.tampon--menu")).toHaveText(t("metier.etats.valider"));
    await dansSaLangue(page, langue, "la scène de l'adulte");
    await page.locator(".carnet-fiche--decision").getByRole("button", { name: t("scene.relecture.valider"), exact: true }).click();
    await expect(page.locator("summary.tampon--menu")).toHaveText(t("metier.etats.valide"));
    await dansSaLangue(page, langue, "la scène validée");
    await salle.close();
    await contexte.close();
  });

  test(`F16-AC12, AC14, AC38 — le PDF du livre en ${c.enFrancais} : relire, chemins, mise en page, PDF définitif`, async ({ browser }) => {
    test.setTimeout(240_000);
    const livre: LangueDuLivre = langueProposee(langue, langue);
    const { compte, base } = await compteEn(langue, c.prof);
    const { contexte, page } = await fenetre(browser, langue);
    await connecterEn(page, langue, compte);
    const projet = await semerProjet(base, compte, "personnel", "choix", c.titre);
    await base.from("projets").update({ langue: livre }).eq("id", projet);
    const { chapitres } = await semerPartie(base, projet, c.partie, [{ titre: c.chapitre, scenes: c.scenes }]);
    const s = chapitres[0].scenes;
    await base.from("projets").update({ depart_scene_id: s[0] }).eq("id", projet);
    await semerBlocs(base, s[0], [recit(c.recits[0]), choixAuto(c.libelles[0], s[1]), choixAuto(c.libelles[1], s[2])]);
    await semerBlocs(base, s[1], [recit(c.recits[1])]);
    await semerBlocs(base, s[2], [recit(c.recits[2])]);
    await base.from("scenes").update({ fin: true }).in("id", [s[1], s[2]]);
    await sql("update scenes set etat = 'prete' where projet_id = $1", [projet]);

    const p = `${SITE}/projet/${projet}/livre`;
    const fiche = page.locator(".controles");
    const tache = (cle: string): Locator => fiche.getByRole("list", { name: t("livre.livre.tachesDeLEtape") }).getByRole("button", { name: new RegExp(echapper(t(`livre.taches.${cle}`))) });
    const etape = (cle: string): Locator => page.getByRole("navigation", { name: t("livre.livre.etapesDuLivre") }).getByRole("link", { name: new RegExp(echapper(t(`livre.etapes.${cle}`))) });
    await aller(page, `${p}?etape=relire`);
    await tache("lire").click();
    await dansSaLangue(page, langue, "« Relire »");
    await fiche.getByRole("button", { name: t("livre.livre.jaiRelu"), exact: true }).click();
    await expect(etape("relire")).toContainText(t("livre.marques.coche"));
    await aller(page, `${p}?etape=chemins`);
    await tache("essai").click();
    await dansSaLangue(page, langue, "« Vérifier les chemins »");
    await fiche.getByRole("button", { name: t("livre.livre.jaiVerifie"), exact: true }).click();
    await expect(etape("chemins")).toContainText(t("livre.marques.coche"));
    await etape("page").click();
    await expect(page.getByRole("button", { name: t("livre.reglages.grande"), exact: true })).toBeVisible();
    await dansSaLangue(page, langue, "« Mettre en page »");
    await page.getByRole("tab", { name: t("livre.livre.apercu"), exact: true }).click();
    await expect(page.locator(".apercu__etat")).toContainText(/\b3\b/, { timeout: 60_000 });
    await page.getByRole("button", { name: t("livre.livre.convient"), exact: true }).click();
    await expect(etape("page")).toContainText(t("livre.marques.coche"));
    await aller(page, `${p}?etape=sortie`);
    const fichier = page.waitForEvent("download", { timeout: 90_000 });
    await page.getByRole("button", { name: t("livre.imprimer.creerPoints"), exact: true }).click();
    const recu = await fichier;
    expect(recu.suggestedFilename()).toBe(`${c.titre} - ${t("livre.pdf.fichierLivre")}.pdf`);
    await aller(page, `${p}?etape=sortie`);
    await expect(etape("sortie")).toContainText(t("livre.marques.coche"));
    await dansSaLangue(page, langue, "« Imprimer et partager »");

    // Le livre imprimé : son récit, ses choix et ses renvois, dans sa langue
    const texte = await texteDuPdf(browser, readFileSync(await recu.path()));
    for (const r of c.recits) expect(texte).toContain(r);
    const annonce = ECRITURES[livre].annonces.rends!.avant.trim();
    expect(texte.toLowerCase()).toMatch(new RegExp(`${echapper(annonce.toLowerCase())}\\s?[23]\\b`));
    expect(motsFrancaisTrouves(texte), "mots français repères, le PDF").toEqual([]);
    await contexte.close();
  });

  test(`F16-AC29, AC38 — l'achat d'étoiles en ${c.enFrancais}, Stripe simulé`, async ({ browser }) => {
    test.setTimeout(120_000);
    await sql("update public.reglages_application set paiement_ouvert = true, livre_payant = false, marchand_hors_union = false");
    const { compte } = await compteEn(langue, c.prof);
    await sql("update public.enseignants set createur = false where id = $1", [compte.id]);
    const { contexte, page } = await fenetre(browser, langue, c.pays);
    await connecterEn(page, langue, compte);
    await aller(page, `${SITE}/compte`);
    await dansSaLangue(page, langue, "« Mon compte »");
    const solde = async () => (await sql<{ n: number }>("select coalesce(sum(montant), 0)::int as n from public.paiements where enseignant_id = $1", [compte.id]))[0].n;
    expect(await solde()).toBe(0);
    await page.getByRole("button", { name: /100/ }).click();
    const dialogue = page.getByRole("alertdialog");
    await expect(dialogue.getByRole("heading", { name: t("etoiles.pays.titre") })).toBeVisible();
    await expect(dialogue.getByRole("combobox")).toHaveValue(c.pays);
    await dansSaLangue(page, langue, "le pays");
    await dialogue.getByRole("button", { name: t("etoiles.pays.continuer"), exact: true }).click();
    await expect(page).toHaveURL(/\/paiement\/simulation\?session=cs_simule_/);
    await dansSaLangue(page, langue, "la page de paiement simulée");
    await page.getByLabel(t("etoiles.paiement.renonciation")).check();
    await page.getByRole("button", { name: t("etoiles.simulation.payer"), exact: true }).click();
    await expect(page.getByRole("alertdialog").getByRole("heading", { name: t("etoiles.merciRecharge.titre") })).toBeVisible();
    expect(new URL(page.url()).origin).toBe(SITE);
    await dansSaLangue(page, langue, "le remerciement");
    const [vente] = await sql("select montant, voie, pays_declare from public.paiements where enseignant_id = $1", [compte.id]);
    expect(vente).toEqual({ montant: 500, voie: "direct", pays_declare: c.pays });
    await contexte.close();
  });
}

