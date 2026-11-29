import { randomBytes, randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import sharp from "sharp";
import { createTranslator } from "next-intl";
import { test, type Browser, type Locator, type Page } from "@playwright/test";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  action, aller, baseDe, choixAuto, connecter, elevesDe, figure, masquerAides, recit, retenirCompte, semerAttribution, semerBlocs, semerJeu, semerPartie, semerProjet, service, sql,
  supprimerComptes, type BlocSeme, type Compte,
} from "../parcours/outils";
import { adresseDeLaCapture } from "@/domaine/captures";
import { cheminDansLaLangue } from "@/langues/adresses";
import { CATALOGUES } from "@/langues/catalogues";
import type { Langue } from "@/langues/langues";
import { textesDuLivre } from "@/langues/livre/textes";
import { VISUELS } from "../../scripts/passeurs-de-brume";
import { CONTENUS, type ContenuDesCaptures, type SceneDEssai } from "./pages-publiques/contenu";

/**
 * Les captures des pages publiques dans chaque langue (F16, lot 8) : l'accueil, le guide, l'auteur seul, et l'image de
 * partage. Contre le serveur local déjà lancé, sans recompiler :
 *   npx playwright test --config playwright.local.config.ts langues-publiques
 *   LANGUE=de VUE=suivi npx playwright test --config playwright.local.config.ts langues-publiques
 * Un compte jetable par langue, l'histoire d'essai de `pages-publiques/<langue>.ts`. Aucune aide de l'IA n'est demandée :
 * toute adresse `/ia/` est coupée, et la correction montrée est fabriquée ici, dans le navigateur. Chaque capture s'écrit
 * en webp à côté de sa sœur française (`public/accueil/de/…`), ses dimensions dans `src/langues/pages/captures.json` ;
 * une vue qui échoue est notée sans arrêter les suivantes.
 */
type Autre = Exclude<Langue, "fr">;
const LANGUES_A_CAPTURER = (process.env.LANGUE ? process.env.LANGUE.split(",") : ["en", "de", "es", "it"]) as Autre[];
const SEULES = process.env.VUE?.split(",") ?? null;
const PAYS: Record<Autre, { langueDuLivre: string; fuseau: string }> = {
  en: { langueDuLivre: "en-GB", fuseau: "Europe/London" },
  de: { langueDuLivre: "de", fuseau: "Europe/Berlin" },
  es: { langueDuLivre: "es", fuseau: "Europe/Madrid" },
  it: { langueDuLivre: "it", fuseau: "Europe/Rome" },
};
const PUBLIC = resolve(__dirname, "../../public");
const REGISTRE = resolve(__dirname, "../../src/langues/pages/captures.json");
const SITE = "http://onceuponaclassroom.localhost:4840";

test.use({ deviceScaleFactor: 2, viewport: { width: 1366, height: 768 }, actionTimeout: 20_000 });
test.afterEach(async () => {
  await supprimerComptes();
});

/** Une capture, en webp à côté de sa sœur française, inscrite au registre ; `largeur` la ramène à celle de l'originale. */
async function poser(langue: Autre, src: string, png: Buffer, largeur?: number): Promise<void> {
  const cible = resolve(PUBLIC, `.${adresseDeLaCapture(langue, src)}`);
  mkdirSync(dirname(cible), { recursive: true });
  const image = sharp(png);
  const { width } = await image.metadata();
  const sortie = await (largeur && width! > largeur ? image.resize({ width: largeur }) : image).webp({ quality: 88 }).toBuffer({ resolveWithObject: true });
  writeFileSync(cible, sortie.data);
  const registre = JSON.parse(readFileSync(REGISTRE, "utf8")) as Record<string, Record<string, [number, number]>>;
  registre[langue][src] = [sortie.info.width, sortie.info.height];
  for (const l of Object.keys(registre)) registre[l] = Object.fromEntries(Object.entries(registre[l]).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(REGISTRE, `${JSON.stringify(registre, null, 2).replace(/\[\s+(\d+),\s+(\d+)\s+\]/g, "[$1, $2]")}\n`);
}

const nettoyer = (page: Page) => page.addStyleTag({ content: "nextjs-portal, .react-flow__attribution, .chemins__coin, .chemins__ia, .chemins__mini, .message { display: none !important; }" });

/** Le morceau d'écran qui couvre ces éléments, avec une marge, quelle que soit la hauteur de la page. */
async function morceau(page: Page, elements: Locator[], { marge = 8, hauteur, enLargeur = elements }: { marge?: number; hauteur?: number; /** Les éléments qui font la largeur, quand les autres débordent */ enLargeur?: Locator[] } = {}): Promise<Buffer> {
  await elements[0].scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);
  await page.waitForTimeout(500);
  await nettoyer(page);
  const defile = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }));
  const boites = await Promise.all(elements.map(async (e) => (await e.boundingBox())!));
  const largeurs = await Promise.all(enLargeur.map(async (e) => (await e.boundingBox())!));
  const x = Math.max(0, Math.min(...largeurs.map((b) => b.x)) - marge + defile.x);
  const y = Math.max(0, Math.min(...boites.map((b) => b.y)) - marge + defile.y);
  const droite = Math.max(...largeurs.map((b) => b.x + b.width)) + marge + defile.x;
  const bas = hauteur ? y + hauteur : Math.max(...boites.map((b) => b.y + b.height)) + marge + defile.y;
  return page.screenshot({ fullPage: true, clip: { x, y, width: droite - x, height: bas - y } });
}

/** Le plus petit élément qui contient ce texte de départ et aussi cet autre texte. */
async function enveloppe(page: Page, depart: Locator, aussi: string): Promise<Locator> {
  const marque = `d${Math.random().toString(36).slice(2)}`;
  await depart.first().evaluate((el, [a, m]) => {
    let e: Element | null = el;
    while (e && !(e.textContent ?? "").includes(a)) e = e.parentElement;
    e?.setAttribute("data-decoupe", m);
  }, [aussi, marque] as const);
  return page.locator(`[data-decoupe="${marque}"]`);
}

/** Une image du dépôt, posée dans le projet jetable. */
async function deposer(base: SupabaseClient, compte: Compte, projet: string, fichier: string): Promise<string> {
  const id = randomUUID();
  const { data: octets, info } = await sharp(resolve(__dirname, "../..", fichier)).jpeg({ quality: 88 }).toBuffer({ resolveWithObject: true });
  const chemins = [`${compte.id}/${projet}/${id}.jpg`, `${compte.id}/${projet}/${id}-v.jpg`];
  for (const chemin of chemins) {
    const { error } = await service().storage.from("images").upload(chemin, octets, { contentType: "image/jpeg" });
    if (error) throw new Error(error.message);
  }
  const { error } = await base.from("images").insert({ id, projet_id: projet, enseignant_id: compte.id, chemin: chemins[0], chemin_vignette: chemins[1], largeur: info.width, hauteur: info.height, format: "jpeg" });
  if (error) throw new Error(error.message);
  return id;
}

/** Une copie du portrait de Lou du compte local, sans rien écrire dans ce compte ; rien si la base locale n'en a pas. */
async function copierLePortrait(base: SupabaseClient, compte: Compte, projet: string): Promise<string | null> {
  const [source] = await sql<{ chemin: string; largeur: number; hauteur: number; format: string }>(
    "select i.chemin, i.largeur, i.hauteur, i.format from personnages p join images i on i.id = p.portrait_id where p.nom = 'Lou' and p.enseignant_id <> $1 order by i.cree_le desc limit 1",
    [compte.id],
  );
  if (!source) return null;
  const { data } = await service().storage.from("images").download(source.chemin);
  if (!data) return null;
  const id = randomUUID();
  const extension = source.chemin.split(".").pop();
  const chemins = [`${compte.id}/${projet}/${id}.${extension}`, `${compte.id}/${projet}/${id}-v.${extension}`];
  for (const chemin of chemins) {
    const { error } = await service().storage.from("images").upload(chemin, Buffer.from(await data.arrayBuffer()), { contentType: data.type });
    if (error) throw new Error(error.message);
  }
  const { error } = await base.from("images").insert({ id, projet_id: projet, enseignant_id: compte.id, chemin: chemins[0], chemin_vignette: chemins[1], largeur: source.largeur, hauteur: source.hauteur, format: source.format });
  if (error) throw new Error(error.message);
  return id;
}

/** Deux pages d'un PDF côte à côte, dessinées par pdf.js, à 800 points chacune. */
async function doublePage(browser: Browser, pdf: Buffer, gauche: number, droite: number): Promise<Buffer> {
  const contexte = await browser.newContext({ viewport: { width: 1600, height: 1140 } });
  const p = await contexte.newPage();
  const fichiers = resolve(__dirname, "../../node_modules/pdfjs-dist/build");
  await p.route("http://pdf.local/**", (route) => {
    const chemin = new URL(route.request().url()).pathname;
    if (chemin === "/") return route.fulfill({ contentType: "text/html", body: "<body style='margin:0;background:#fff'><div id=z style='display:flex;width:1600px'></div></body>" });
    if (chemin === "/livre.pdf") return route.fulfill({ contentType: "application/pdf", body: pdf });
    return route.fulfill({ contentType: "text/javascript", body: readFileSync(resolve(fichiers, chemin.slice(1))) });
  });
  await p.goto("http://pdf.local/");
  await p.evaluate(`(async () => {
    const pdfjs = await import("http://pdf.local/pdf.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = "http://pdf.local/pdf.worker.mjs";
    const doc = await pdfjs.getDocument({ url: "http://pdf.local/livre.pdf" }).promise;
    const z = document.getElementById("z");
    for (const n of [${gauche}, ${droite}]) {
      const page = await doc.getPage(n);
      const v = page.getViewport({ scale: 1600 / page.getViewport({ scale: 1 }).width });
      const c = document.createElement("canvas"); c.width = v.width; c.height = v.height; c.style.width = "800px"; c.style.background = "#fff";
      z.append(c);
      await page.render({ canvasContext: c.getContext("2d"), viewport: v, canvas: c }).promise;
    }
  })()`);
  const image = await p.locator("#z").screenshot();
  await contexte.close();
  if (process.env.PLANCHES) writeFileSync(`test-results/captures/double-${gauche}.png`, image);
  return sharp(image).resize({ width: 1600 }).png().toBuffer();
}

type Semees = Map<string, string>;

/** Les scènes d'un chapitre, leurs consignes et leurs textes ; les choix relient des clés, connues une fois tout semé. */
async function ecrireLesScenes(base: SupabaseClient, scenes: readonly SceneDEssai[], ids: Semees, avant: (s: SceneDEssai) => BlocSeme[], constructions: readonly string[]): Promise<void> {
  let pose = 0;
  for (const s of scenes) {
    const id = ids.get(s.cle)!;
    await sql("update scenes set consigne = $2, verification = $3, fin = $4 where id = $1", [id, s.consigne ?? "", s.liste ?? [], s.fin === true]);
    const blocs: BlocSeme[] = [...avant(s), ...(s.texte ?? []).map((t) => recit(t))];
    for (const [libelle, vers] of s.choix ?? []) {
      const cible = ids.get(vers);
      if (!cible) throw new Error(`Choix vers une scène inconnue : ${s.cle} → ${vers}`);
      blocs.push(choixAuto(libelle, cible, constructions[pose % constructions.length]));
      pose += 1;
    }
    if (blocs.length) await semerBlocs(base, id, blocs);
  }
}

async function composer(page: Page, projet: string): Promise<Buffer> {
  // Les passages mêlés, comme dans un vrai livre-jeu : un pas de sept dans l'ordre du récit
  await sql(
    `with o as (select id, row_number() over (order by reference) - 1 as i, count(*) over () as n from scenes where projet_id = $1 and supprime_le is null)
     update scenes s set rang_livre = 1 + (o.i * 7) % o.n from o where o.id = s.id and o.i > 0`,
    [projet],
  );
  await sql("update scenes set etat = 'prete' where projet_id = $1", [projet]);
  await sql("update projets set mise_en_page_ouverte_le = now(), livre_relu_le = now(), chemins_verifies_le = now(), mise_en_page_convient_le = now(), imprimer_ouvert_le = now() where id = $1", [projet]);
  const r = (await page.evaluate(async (adresse) => (await fetch(adresse, { method: "POST" })).json(), `/livre/${projet}/definitif`)) as { ok: boolean; id?: string; erreur?: string };
  if (!r.id) throw new Error(r.erreur ?? "PDF non composé");
  const [{ chemin }] = await sql<{ chemin: string }>("select chemin from pdf_du_livre where id = $1", [r.id]);
  const { data } = await service().storage.from("livres").download(chemin);
  return Buffer.from(await data!.arrayBuffer());
}

for (const langue of LANGUES_A_CAPTURER) {
  test(`Captures des pages publiques en ${langue}`, async ({ page, browser }) => {
    test.setTimeout(1_200_000);
    const c: ContenuDesCaptures = await CONTENUS(langue);
    const t = createTranslator({ locale: langue, messages: CATALOGUES[langue] }) as unknown as (cle: string, v?: Record<string, string | number>) => string;
    const manquees: string[] = [];
    const vue = async (nom: string, faire: () => Promise<void>) => {
      if (SEULES && !SEULES.some((s) => nom.startsWith(s))) return;
      try {
        await faire();
      } catch (e) {
        manquees.push(nom);
        console.log(`${langue} — vue « ${nom} » manquée : ${(e as Error).message.split("\n").slice(0, 3).join(" / ")}`);
        await page.screenshot({ path: `test-results/captures/publiques-${langue}-${nom}.png` }).catch(() => {});
      }
    };
    // Aucune aide ne part, quoi qu'il arrive (la correction montrée est fulfillée plus bas)
    await page.route("**/ia/**", (route) => route.abort());

    const courriel = `parcours-${randomUUID()}@exemple.test`;
    const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
    const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, user_metadata: { langue } });
    if (error || !data.user) throw new Error(error?.message);
    await retenirCompte(courriel);
    const compte: Compte = { id: data.user.id, courriel, motDePasse };
    const base = await baseDe(compte);
    await masquerAides(base, compte);
    await base.from("enseignants").update({ nom_affiche: c.enseignante }).eq("id", compte.id);
    await connecter(page, compte);
    await page.waitForURL(/\/projet/, { timeout: 60_000 });

    // ——— La classe, par l'écran : ses vrais codes et son mot de passe ———
    await aller(page, "/classes?nouvelle=1");
    await page.locator("#classe-nom").fill(c.classe);
    await page.locator("#classe-identifiant").fill(`essai${randomBytes(6).toString("hex")}`);
    await page.getByRole("button", { name: t("classes.nouvelle.creer"), exact: true }).click();
    await page.waitForURL(/\/classes\/[0-9a-f-]{36}/);
    const classeId = page.url().match(/\/classes\/([0-9a-f-]{36})/)![1];
    await sql("update classes set langue = $2, fuseau = $3 where id = $1", [classeId, langue, PAYS[langue].fuseau]);
    await aller(page, `/classes/${classeId}/inscrire`);
    await page.getByLabel(t("classes.inscrire.prenomLigne", { n: 1 }), { exact: true }).evaluate((champ, colle) => {
      const donnees = new DataTransfer();
      donnees.setData("text/plain", colle);
      champ.dispatchEvent(new ClipboardEvent("paste", { clipboardData: donnees, bubbles: true, cancelable: true }));
    }, c.eleves.join("\n"));
    await page.getByRole("button", { name: t("classes.inscrire.continuer"), exact: true }).click();
    await page.locator("button.btn--primaire").last().click();
    await page.waitForURL(new RegExp(`/classes/${classeId}\\?`));
    const eleves = await elevesDe(base, classeId);
    const id = (n: number) => eleves[c.eleves[n]].id;

    // ——— L'histoire de la classe ———
    const projet = await semerProjet(base, compte, "classe", "choix", c.titre, classeId);
    await sql("update projets set visuel_defaut = $2, langue = $3 where id = $1", [projet, VISUELS.projet, PAYS[langue].langueDuLivre]);
    const constructions = ["neutre", "pour"];
    const sections = textesDuLivre(PAYS[langue].langueDuLivre as Parameters<typeof textesDuLivre>[0]).sections;
    await base.from("preparations").update({
      univers: c.univers, enjeu: c.enjeu, rubrique_jeu: true, regles: c.regles, constructions,
      feuille: { on: true, des: 0, sections: [{ id: "a", type: "compteurs", titre: sections.compteurs, compteurs: [{ id: "b", nom: sections.compteur, depart: 5 }] }] },
    }).eq("projet_id", projet);
    const portrait = (await copierLePortrait(base, compte, projet)) ?? (await deposer(base, compte, projet, "public/illustrations/defaut-port-v.jpg"));
    const heros = await base.from("personnages").insert({ projet_id: projet, enseignant_id: compte.id, nom: c.heros.nom, heros: true, rang: 0, portrait_id: portrait, fiche: c.heros.description.split("\n")[0], description: c.heros.description }).select("id").single();
    if (heros.error) throw new Error(heros.error.message);
    await base.from("personnages").insert({ projet_id: projet, enseignant_id: compte.id, nom: c.personnage.nom, heros: false, rang: 1, fiche: "", description: c.personnage.description });
    await semerJeu(base, compte, projet, c.objets, [c.action]);
    const ids: Semees = new Map();
    const quai = await semerPartie(base, projet, c.quai.partie, [{ titre: c.quai.chapitre, scenes: c.quai.scenes.map((s) => s.titre) }], VISUELS.quai);
    const foret = await semerPartie(base, projet, c.foret.partie, [c.foret.lisiere, c.foret.gue, c.foret.pont].map((x) => ({ titre: x.chapitre, scenes: x.scenes.map((s) => s.titre) })), "lagon");
    const [bac] = quai.chapitres;
    const [lisiere, gue, pont] = foret.chapitres;
    const CHAPITRES = [
      { semes: bac, contenu: c.quai, visuel: VISUELS.bac, couleur: 4, ecrit: [0, 1, 2, 3] },
      { semes: lisiere, contenu: c.foret.lisiere, visuel: VISUELS.foret, couleur: 1, ecrit: [4, 5, 6] },
      { semes: gue, contenu: c.foret.gue, visuel: VISUELS.lisiere, couleur: 2, ecrit: [6, 7] },
      { semes: pont, contenu: c.foret.pont, visuel: VISUELS.gue, couleur: 3, ecrit: [0, 1, 5, 7] },
    ];
    for (const ch of CHAPITRES) {
      ch.contenu.scenes.forEach((s, i) => ids.set(s.cle, ch.semes.scenes[i]));
      await sql("update chapitres set couleur = $2, resume = $3, visuel_defaut = $4 where id = $1", [ch.semes.id, ch.couleur, ch.contenu.resume, ch.visuel]);
      await semerAttribution(base, ch.semes.id, ch.ecrit.map((n) => ({ eleve: id(n) })));
    }
    const image = await deposer(base, compte, projet, "public/illustrations/defaut-riviere.jpg").catch(() => deposer(base, compte, projet, "public/illustrations/defaut-riviere-v.jpg"));
    for (const ch of CHAPITRES) await ecrireLesScenes(base, ch.contenu.scenes, ids, (s) => (s.cle === "carte" ? [action(c.action)] : []), constructions);
    // Une image dans le passage lu en ligne, entre son texte et ses choix
    const illustree = c.foret.lisiere.scenes[0];
    await semerBlocs(base, ids.get("sentier")!, [...(illustree.texte ?? []).map((x) => recit(x)), figure(image, 65), ...(illustree.choix ?? []).map(([l, v], i) => choixAuto(l, ids.get(v)!, constructions[i % 2]))]);
    await base.from("projets").update({ depart_scene_id: ids.get("sirene") }).eq("id", projet);
    const etat = (cles: string[], e: string) => sql("update scenes set etat = $2 where id = any($1)", [cles.map((x) => ids.get(x)), e]);
    const prise = (cle: string, n: number) => sql("update scenes set prise_par_eleve = $2 where id = $1", [ids.get(cle), id(n)]);
    for (const [cle, n] of [["sirene", 0], ["passerelle", 1], ["lanterne", 2], ["carte", 0], ["anime", 3], ["sentier", 4], ["fougeres", 5], ["souche", 6], ["chouette", 6], ["deuxchemins", 4], ["saules", 7], ["pierres", 6], ["enigme", 0], ["passage", 5], ["pierre", 7], ["corde", 7], ["bateau", 7], ["reflet", 7], ["rive", 0]] as const) await prise(cle, n);
    await etat(["sirene", "sommet"], "valider");
    await etat(["passerelle"], "reprendre");
    await etat(["lanterne", "fougeres"], "valide");
    await etat(["carte"], "prete");
    await sql("update scenes set prise_par_eleve = $2 where id = $1", [ids.get("sommet"), id(1)]);
    const p = `/projet/${projet}`;

    // ——— L'accueil ———
    await vue("prep-heros", async () => {
      await base.from("pistes").insert(c.heros.idees.map((texte, i) => ({ projet_id: projet, enseignant_id: compte.id, rubrique: "personnages", texte, etat: i ? "proposee" : "retenue", origine: "main", personnage_id: heros.data!.id })));
      await aller(page, `${p}/preparation?etape=personnages`);
      const carte = page.getByRole("region", { name: new RegExp(c.heros.nom) }).first();
      await carte.waitFor();
      const retenons = await enveloppe(page, page.getByText(t("preparation.etape.retenonsClasse")), c.heros.description.split("\n")[1]);
      await poser(langue, "/accueil/prep-heros.webp", await morceau(page, [carte, retenons]), 2000);
    });
    await vue("prep-chapitres", async () => {
      await aller(page, `${p}/plan`);
      await page.getByText(c.foret.lisiere.chapitre).first().waitFor();
      await page.waitForTimeout(1200);
      for (const [nom, titre] of [["prep-chapitre-1", c.foret.lisiere.chapitre], ["prep-chapitre-2", c.foret.gue.chapitre]] as const) {
        const carte = await enveloppe(page, page.getByText(titre, { exact: true }), t("plan.commun.ouvrir"));
        await poser(langue, `/accueil/${nom}.webp`, await morceau(page, [carte], { marge: 0 }), 934);
      }
    });
    await vue("prep-scenes", async () => {
      await aller(page, `${p}/chapitre/${lisiere.id}?vue=scenes`);
      await page.locator("article.fiche").first().waitFor();
      for (const [nom, n] of [["prep-scene-1", 0], ["prep-scene-2", 1]] as const) {
        await poser(langue, `/accueil/${nom}.webp`, await morceau(page, [page.locator("article.fiche").nth(n)], { marge: 0 }), 966);
      }
    });
    await vue("ecrire-correction", async () => {
      const scene = ids.get("sirene")!;
      const [avantBlocs] = await sql<{ texte: BlocSeme[] }>("select texte from scenes where id = $1", [scene]);
      await semerBlocs(base, scene, [...c.correction.avant.map((x) => recit(x)), ...avantBlocs.texte.filter((b) => b.type === "choix")]);
      const [{ texte, version }] = await sql<{ texte: BlocSeme[]; version: number }>("select texte, version from scenes where id = $1", [scene]);
      const paragraphes = texte.filter((b) => b.type === "p") as unknown as { id: string; children: { text: string }[] }[];
      await page.route("**/ia/correction", (route) =>
        route.fulfill({ json: { ok: true, version, texte, reste: null, propositions: paragraphes.map((b, i) => ({ id: b.id, avant: b.children.map((x) => x.text).join(""), apres: c.correction.apres[i] })) } }),
      );
      await aller(page, `${p}/scene/${scene}`);
      const voisines = page.getByLabel(t("copie.voisines.case"));
      if (await voisines.isChecked().catch(() => false)) await voisines.click();
      await page.locator(".corriger .outil--ia").first().click();
      await page.locator(".corr").first().waitFor();
      await page.waitForTimeout(800);
      const cadre = await enveloppe(page, page.locator(".corr-tete").first(), t("scene.correction.garder"));
      await poser(langue, "/accueil/ecrire-correction.webp", await morceau(page, [cadre], { marge: 2 }), 1684);
      await page.unroute("**/ia/correction");
      await semerBlocs(base, scene, avantBlocs.texte);
      await etat(["sirene"], "valider");
    });
    await vue("classe-recits", async () => {
      await aller(page, "/projets/nouveau");
      await page.getByRole("radio").first().click({ force: true });
      await page.getByRole("button", { name: t("projets.nouveau.continuer") }).click();
      await page.getByRole("radio").first().click({ force: true });
      await poser(langue, "/accueil/classe-recits.webp", await morceau(page, [page.getByRole("radiogroup").first()], { marge: 4 }), 1414);
    });
    await vue("classe-etiquettes", async () => {
      await aller(page, `/classes/${classeId}/imprimer?quoi=etiquettes`);
      const etiquettes = page.locator(".feuille > div");
      await etiquettes.first().waitFor();
      await poser(langue, "/accueil/classe-etiquettes-2.webp", await morceau(page, [etiquettes.nth(0), etiquettes.nth(1)], { marge: 2 }), 1330);
    });
    await vue("classe-encouragements", async () => {
      await aller(page, `${p}/scene/${ids.get("sommet")}`);
      const cadre = page.locator('section[aria-labelledby="encouragements-t"]');
      await cadre.waitFor();
      await cadre.getByRole("button").first().click();
      await page.waitForTimeout(1500);
      await poser(langue, "/accueil/classe-encouragements.webp", await morceau(page, [cadre], { marge: 4 }), 772);
    });
    await vue("classe-code", async () => {
      await aller(page, `/classes/${classeId}/imprimer?quoi=affiche`);
      const [, identifiantDeClasse, motDePasseDeClasse] = await page.locator(".feuille ol li span").allTextContents();
      const contexte = await browser.newContext({ locale: langue, timezoneId: PAYS[langue].fuseau, viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2 });
      const poste = await contexte.newPage();
      await aller(poste, `${SITE}${cheminDansLaLangue(langue, "/classe")}`);
      await poste.locator("input[name=identifiant]").fill(identifiantDeClasse);
      await poste.locator("input[name=mot-de-passe]").fill(motDePasseDeClasse);
      await poste.getByRole("button", { name: t("eleves.entree.entrer") }).click();
      await poste.getByRole("button", { name: c.eleves[2], exact: true }).click();
      await poste.getByLabel(t("eleves.qui.chiffre", { n: 1 })).pressSequentially("571");
      await poste.waitForTimeout(500);
      await poser(langue, "/accueil/classe-code.webp", await morceau(poste, [poste.locator('section[aria-labelledby="titre-code"]')], { marge: 0 }), 552);
      await contexte.close();
    });

    // ——— Le guide ———
    const ecrans = [["", 1366, 768], ["-telephone", 390, 844]] as const;
    await vue("partie", async () => {
      for (const [suffixe, l, h] of ecrans) {
        await page.setViewportSize({ width: l, height: h });
        await aller(page, `${p}/plan`);
        await page.waitForTimeout(1500);
        const region = page.getByRole("region", { name: c.foret.partie, exact: true });
        const derniere = await enveloppe(page, page.getByText(c.foret.pont.chapitre, { exact: true }), t("plan.commun.ouvrir"));
        const premiere = await enveloppe(page, page.getByText(c.foret.lisiere.chapitre, { exact: true }), t("plan.commun.ouvrir"));
        const titre = region.getByRole("heading", { name: c.foret.partie }).first();
        await poser(langue, `/guide/partie-la-foret-engloutie${suffixe}.webp`, await morceau(page, suffixe ? [titre, premiere] : [titre, premiere, derniere], { marge: 10, enLargeur: suffixe ? [page.locator("main").first()] : [premiere, derniere] }), suffixe ? 768 : 1600);
      }
      await page.setViewportSize({ width: 1366, height: 768 });
    });
    await vue("chapitre", async () => {
      for (const [suffixe, l, h] of ecrans) {
        await page.setViewportSize({ width: l, height: h });
        await aller(page, `${p}/chapitre/${lisiere.id}?vue=scenes`);
        await page.locator("article.fiche").first().waitFor();
        await page.waitForTimeout(1000);
        const titre = page.getByRole("heading", { name: c.foret.lisiere.chapitre }).first();
        const bandeau = await enveloppe(page, titre, c.foret.partie);
        const fiches = page.locator("article.fiche");
        await poser(langue, `/guide/chapitre-la-lisiere-scenes${suffixe}.webp`, await morceau(page, suffixe ? [bandeau, fiches.nth(0), fiches.nth(1)] : [bandeau, fiches.nth(0), fiches.nth(2), fiches.nth(4)], { marge: 10 }), suffixe ? 748 : 1600);
      }
      await page.setViewportSize({ width: 1366, height: 768 });
    });
    await vue("chemins", async () => {
      await page.setViewportSize({ width: 1500, height: 1250 });
      await aller(page, `${p}/chapitre/${pont.id}`);
      await page.locator(".carte-chemin").first().waitFor();
      await page.waitForTimeout(2500);
      const cartes = await page.locator(".carte-chemin").all();
      await nettoyer(page);
      await poser(langue, "/guide/chemins-le-pont-effondre-onglets.webp", await morceau(page, cartes, { marge: 30 }), 1200);
      await poser(langue, "/guide/chemins-le-pont-effondre-onglets-telephone.webp", await morceau(page, cartes.slice(0, 6), { marge: 10 }), 1062);
      await page.setViewportSize({ width: 1366, height: 768 });
    });
    await vue("suivi", async () => {
      for (const [suffixe, l, h] of ecrans) {
        await page.setViewportSize({ width: l, height: h });
        await aller(page, `${p}/suivi?direct=1&chapitre=${bac.id}`);
        await page.locator(".suivi-groupe").first().waitFor();
        await page.waitForTimeout(800);
        const tampons = page.locator(".suivi-etats__tampons");
        await poser(langue, `/guide/suivi${suffixe}.webp`, await morceau(page, [...(suffixe ? [] : [tampons]), page.locator(".suivi-groupe", { hasText: c.quai.chapitre }).first()], { marge: 8 }), suffixe ? 736 : 1600);
      }
      await page.setViewportSize({ width: 1366, height: 768 });
    });
    await vue("voisines", async () => {
      for (const [suffixe, l, h] of [["", 1366, 900], ["-telephone", 390, 844]] as const) {
        await page.setViewportSize({ width: l, height: h });
        await aller(page, `${p}/scene/${ids.get("lanterne")}`);
        const reglage = page.getByLabel(t("copie.voisines.case"));
        await reglage.waitFor();
        if (!(await reglage.isChecked())) await reglage.click();
        const blocs = page.locator(".voisine");
        await blocs.first().waitFor();
        await page.waitForTimeout(1200);
        // Le pied collé de la copie (« Enregistré ») n'est pas de la scène
        await page.addStyleTag({ content: ".copie__pied { visibility: hidden !important; }" });
        await poser(langue, `/guide/scenes-voisines-de-la-lanterne${suffixe}.webp`, await morceau(page, [blocs.first(), page.locator(".copie__texte").first(), blocs.last()], { marge: 0 }), suffixe ? 716 : 1660);
      }
      await page.setViewportSize({ width: 1366, height: 768 });
    });

    await vue("ecrire-fiche", async () => {
      await aller(page, `${p}/fiches`);
      await page.locator(".fr-partie").first().waitFor();
      // La première feuille : son élève reçoit, le temps de la vue, deux scènes à écrire du quai, consigne et liste
      const texte = (await page.locator(".fr-partie").first().textContent()) ?? "";
      const n = Math.max(0, c.eleves.findIndex((e) => texte.includes(e)));
      const avant = await sql<{ id: string; prise_par_eleve: string | null; etat: string }>("select id, prise_par_eleve, etat from scenes where id = any($1)", [["passerelle", "anime", "barque"].map((x) => ids.get(x))]);
      if (![0, 1, 2, 3].includes(n)) await semerAttribution(base, bac.id, [0, 1, 2, 3, n].map((x) => ({ eleve: id(x) })));
      await etat(["passerelle"], "valide");
      await prise("anime", n);
      await prise("barque", n);
      await sql("update scenes set prise_par_eleve = null where prise_par_eleve = $1 and not id = any($2)", [id(n), [ids.get("anime"), ids.get("barque")]]);
      await semerBlocs(base, ids.get("anime")!, []);
      await aller(page, `${p}/fiches`);
      await page.locator(".fr-partie").first().waitFor();
      const boite = (await page.locator(".fr-partie").first().boundingBox())!;
      await poser(langue, "/accueil/ecrire-fiche-2.webp", await morceau(page, [page.locator(".fr-partie").first()], { marge: 12, hauteur: Math.min(600, boite.height + 24) }), 1463);
      for (const a of avant) await sql("update scenes set prise_par_eleve = $2, etat = $3 where id = $1", [a.id, a.prise_par_eleve, a.etat]);
      const anime = c.quai.scenes.find((x) => x.cle === "anime")!;
      await semerBlocs(base, ids.get("anime")!, [...(anime.texte ?? []).map((x) => recit(x)), ...(anime.choix ?? []).map(([l, v]) => choixAuto(l, ids.get(v)!))]);
    });
    // ——— Lire en ligne, mettre en page : les dernières, elles ferment les états ———
    await vue("lecture", async () => {
      await page.setViewportSize({ width: 900, height: 900 });
      await aller(page, `/previsualiser/${projet}`);
      await page.locator(".lecteur__depart .btn--primaire").click();
      await page.waitForTimeout(500);
      // Du départ au passage illustré, par ses choix
      for (const [libelle] of [c.quai.scenes[0].choix![0], c.quai.scenes[1].choix![1], c.quai.scenes[3].choix![0], c.quai.scenes[4].choix![0]]) {
        await page.getByText(new RegExp(libelle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").slice(1), "i")).first().click();
        await page.waitForTimeout(400);
      }
      const texte = page.getByText((illustree.texte ?? [""])[0].slice(0, 30)).first();
      const dernier = page.getByText(new RegExp(illustree.choix![1][0].slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i")).last();
      const passage = await enveloppe(page, texte, illustree.choix![1][0].slice(1));
      await page.waitForTimeout(1200);
      await poser(langue, "/accueil/lecture-electro-nick.webp", await morceau(page, [texte, dernier], { marge: 22, enLargeur: [passage] }), 1434);
      await page.setViewportSize({ width: 1366, height: 768 });
    });
    await vue("compose", async () => {
      // Une scène sans texte bloque le livre : sa consigne en tient lieu ; trois grandes images font des pages à ajuster
      const visuels = await Promise.all(["port", "foret", "grotte", "moulin", "chateau", "montagne"].map((v) => deposer(base, compte, projet, `public/illustrations/defaut-${v}.jpg`)));
      let n = -1;
      for (const ch of CHAPITRES)
        for (const [i, s] of ch.contenu.scenes.entries()) {
          const grande = i % 3 === 1 ? [figure(visuels[(n += 1) % visuels.length], 100)] : [];
          if (!s.texte || grande.length) await semerBlocs(base, ids.get(s.cle)!, [...(s.texte ?? [s.consigne!]).map((x) => recit(x)), ...grande, ...(s.choix ?? []).map(([l, v], k) => choixAuto(l, ids.get(v)!, constructions[k % 2]))]);
        }
      const pdf = await composer(page, projet);
      if (process.env.PLANCHES) for (const n of [2, 4, 6, 8, 10, 12]) await doublePage(browser, pdf, n, n + 1).catch(() => {});
      const double = await doublePage(browser, pdf, Number(process.env.PAGE_GAUCHE ?? 6), Number(process.env.PAGE_GAUCHE ?? 6) + 1);
      await poser(langue, "/guide/livre-compose-electro-nick-definitif.webp", double, 1597);
      await poser(langue, "/guide/livre-compose-electro-nick-definitif-telephone.webp", await sharp(double).extract({ left: 800, top: 0, width: 800, height: 735 }).png().toBuffer());
    });
    await vue("pages-peu-remplies", async () => {
      await sql("update projets set mise_en_page_ouverte_le = now(), livre_relu_le = now(), chemins_verifies_le = now() where id = $1", [projet]);
      await page.setViewportSize({ width: 1366, height: 1200 });
      await aller(page, `${p}/livre?etape=page&volet=apercu`);
      const apercu = page.getByRole("tab", { name: t("livre.livre.apercu") }).or(page.getByRole("button", { name: t("livre.livre.apercu") })).first();
      await apercu.click().catch(() => {});
      const parcours = page.locator(".parcours--pages");
      await parcours.waitFor({ timeout: 180_000 });
      await page.getByRole("button", { name: t("livre.apercu.agrandie") }).click();
      await page.waitForTimeout(2500);
      await parcours.getByRole("button").nth(1).click();
      await page.waitForTimeout(2500);
      await nettoyer(page);
      // La bascule « Page agrandie / Double page », au bord de la capture, n'en est pas le sujet
      await page.addStyleTag({ content: `[aria-label="${t("livre.apercu.presentation")}"], .apercu__etat { visibility: hidden !important; }` });
      await parcours.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - 16));
      await page.waitForTimeout(800);
      const b = (await parcours.boundingBox())!;
      const png = await page.screenshot({ clip: { x: b.x - 8, y: b.y - 8, width: 900, height: 860 } });
      await poser(langue, "/accueil/livre-pages-peu-remplies.webp", png, 1000);
      await page.setViewportSize({ width: 1366, height: 768 });
    });

    // ——— L'auteur seul : « La dernière traversée du Cormoran » ———
    await vue("auteur", async () => {
      const cormoran = await semerProjet(base, compte, "personnel", "choix", c.cormoran.titre, null);
      await sql("update projets set langue = $2, visuel_defaut = 'bateau' where id = $1", [cormoran, PAYS[langue].langueDuLivre]);
      await base.from("preparations").update({ constructions: ["neutre"], formule_renvoi: langue === "it" ? "rends" : "rendez" }).eq("projet_id", cormoran);
      const partie = await semerPartie(base, cormoran, c.cormoran.partie, [{ titre: c.cormoran.chapitre, scenes: c.cormoran.scenes.map((s) => s.titre) }], "bateau");
      const scenes: Semees = new Map(c.cormoran.scenes.map((s, i) => [s.cle, partie.chapitres[0].scenes[i]]));
      const dossier = "scripts/exemples/la-derniere-traversee-du-cormoran/images-du-porteur";
      const images: Record<string, string> = {};
      for (const [cle, fichier] of [["1", "pont-promenade.webp"], ["3", "cabine-a-24.webp"], ["6", "salle-des-machines.webp"]]) {
        if (existsSync(resolve(__dirname, "../..", dossier, fichier))) images[cle] = await deposer(base, compte, cormoran, `${dossier}/${fichier}`);
      }
      await ecrireLesScenes(base, c.cormoran.scenes, scenes, (s) => (images[s.cle] ? [figure(images[s.cle], 100)] : []), ["neutre"]);
      await base.from("projets").update({ depart_scene_id: scenes.get("1") }).eq("id", cormoran);
      await page.setViewportSize({ width: 1440, height: 1000 });
      await aller(page, `/projet/${cormoran}/chapitre/${partie.chapitres[0].id}`);
      await page.locator(".carte-chemin").first().waitFor();
      await page.waitForTimeout(2500);
      const carte = (cle: string) => page.locator(".carte-chemin", { hasText: c.cormoran.scenes.find((s) => s.cle === cle)!.titre }).first();
      const autour = [carte("1"), carte("2"), carte("3"), carte("4")];
      await poser(langue, "/creer-un-livre-dont-vous-etes-le-heros/chemins.webp", await morceau(page, autour, { marge: 26 }), 1440);
      await poser(langue, "/creer-un-livre-dont-vous-etes-le-heros/chemins-telephone.webp", await morceau(page, [carte("1")], { marge: 18 }), 830);

      const dix = c.cormoran.scenes.find((s) => s.cle === "10")!;
      for (const [suffixe, l, h] of [["", 1440, 900], ["-telephone", 390, 844]] as const) {
        await page.setViewportSize({ width: l, height: h });
        await aller(page, `/projet/${cormoran}/scene/${scenes.get("10")}`);
        const reglage = page.getByLabel(t("copie.voisines.case"));
        await reglage.waitFor();
        if (await reglage.isChecked()) await reglage.click();
        await page.waitForTimeout(1500);
        await page.addStyleTag({ content: ".copie__pied { visibility: hidden !important; }" });
        const feuille = page.locator(".copie__texte[contenteditable=true]").first();
        const debut = page.getByText(dix.texte![suffixe ? 1 : 0].slice(0, 24)).first();
        const fin = page.locator(".copie__texte .phrase-choix").last();
        await debut.scrollIntoViewIfNeeded();
        await page.mouse.move(2, 2);
        await nettoyer(page);
        await page.waitForTimeout(500);
        const defile = await page.evaluate(() => window.scrollY);
        const [f, d, x] = [(await feuille.boundingBox())!, (await debut.boundingBox())!, (await fin.boundingBox())!];
        const png = await page.screenshot({ fullPage: true, clip: { x: f.x, y: d.y + defile - 12, width: f.width, height: x.y + x.height + 28 - (d.y - 12) } });
        await poser(langue, `/creer-un-livre-dont-vous-etes-le-heros/copie${suffixe}.webp`, png, suffixe ? 686 : 1486);
      }
      await page.setViewportSize({ width: 1366, height: 768 });
      const pdf = await composer(page, cormoran);
      const gauche = Number(process.env.PAGE_CORMORAN ?? 4);
      if (process.env.PLANCHES) for (const n of [2, 4, 6, 8]) await doublePage(browser, pdf, n, n + 1).catch(() => {});
      const double = await doublePage(browser, pdf, gauche, gauche + 1);
      await poser(langue, "/creer-un-livre-dont-vous-etes-le-heros/livre.webp", double, 1600);
      await poser(langue, "/creer-un-livre-dont-vous-etes-le-heros/livre-telephone.webp", await sharp(double).extract({ left: 800, top: 0, width: 800, height: 1133 }).png().toBuffer());
    });

    // ——— L'image de partage : le premier écran de l'accueil, au format 1200 × 630 ———
    await vue("partage", async () => {
      const contexte = await browser.newContext({ locale: langue, viewport: { width: 1440, height: 800 }, deviceScaleFactor: 2 });
      const visiteur = await contexte.newPage();
      await aller(visiteur, `${SITE}${cheminDansLaLangue(langue, "/")}`);
      await visiteur.waitForTimeout(2500);
      await nettoyer(visiteur);
      const livre = visiteur.locator('section[aria-labelledby="p1"] > div[class*="livre"]').first();
      const dragon = visiteur.locator('section[aria-labelledby="p1"] [class*="dragonLit"]').first();
      const figureGauche = visiteur.locator('section[aria-labelledby="p1"] figure').first();
      const [l, f, d] = [(await livre.boundingBox())!, (await figureGauche.boundingBox())!, (await dragon.boundingBox())!];
      const haut = Math.max(0, f.y - 50);
      const png = await visiteur.screenshot({ clip: { x: l.x - 10, y: haut, width: Math.min(1440, d.x + d.width + 24) - (l.x - 10), height: Math.min(800, d.y + d.height + 24) - haut } });
      const cible = resolve(PUBLIC, `accueil/${langue}/partage.jpg`);
      mkdirSync(dirname(cible), { recursive: true });
      await sharp(png).resize({ width: 1200, height: 630, fit: "contain", background: "#f2ede3" }).jpeg({ quality: 86 }).toFile(cible);
      await contexte.close();
    });

    console.log(`${langue} : ${manquees.length ? `vues manquées : ${manquees.join(", ")}` : "toutes les vues"}`);
  });
}
