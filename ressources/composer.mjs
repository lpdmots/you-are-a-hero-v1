// Compose le PDF d'un document à imprimer, avec le Chromium de Playwright (celui de l'application).
//   node ressources/composer.mjs <nom> [dossier des images de contrôle]
//   node ressources/composer.mjs <nom> --langue en [dossier] : le même document dans une autre langue (F16, lot 9)
// Écrit app/public/ressources/<nom>.pdf, que le site sert tel quel (page « Ressources », F14), et <nom>.jpg, la
// vignette de la première feuille ; si la page a des réponses à cacher (commun/a-completer.js), aussi
// <nom>-a-completer.pdf ; pour chaque <meta name="tirage" content="x" data-adresse="…"> de la page, aussi
// <nom>-x.pdf, tiré de la même source ouverte avec ces paramètres. Avec un second argument, une image par page et par version, en couleur et en
// gris (ce que donnera la photocopie), pour relire la mise en page.
// Dans une autre langue : les textes viennent de langues/<langue>/<nom>.txt (textes.mjs), les fichiers vont dans
// app/public/ressources/<langue>/ sous le nom que leur donne ressources-noms.json, et les langues des pays qui
// l'emploient ont aussi leur tirage en Letter (`-letter`) : la feuille A4 entière, réduite de 6 %. Un document propre à
// un pays (programmes-…) a sa source dans sa langue, et un seul papier (<meta name="papier" content="letter">).
// Avec --controle-seul, rien n'est écrit dans app/public : les seules images de contrôle.
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";
import { AUSSI_EN_LETTER, lireLeCatalogue, LIVRES_TRADUITS, NOMS, passerLesTextes, SITE } from "./textes.mjs";

const ici = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(path.join(ici, "../app/package.json"))("playwright");

const mots = process.argv.slice(2);
const option = (nom) => (mots.includes(nom) ? mots.splice(mots.indexOf(nom), 2)[1] : undefined);
const langue = option("--langue") ?? "fr";
const controleSeul = mots.includes("--controle-seul") && mots.splice(mots.indexOf("--controle-seul"), 1).length > 0;
const [nom, controle] = mots;
if (!nom) {
  console.error("Usage : node ressources/composer.mjs <nom du document> [--langue en] [dossier des images de contrôle]");
  process.exit(1);
}
const etranger = langue !== "fr";
// Une fiche sur un livre d'exemple attend que le livre existe dans la langue (lot 11) : à relire, jamais à servir
const attendSonLivre = etranger && ["recherche-bouquin", "recherche-passeurs"].includes(nom) && !LIVRES_TRADUITS.includes(langue);
if (attendSonLivre && !controleSeul) {
  console.error(`${nom} attend son livre en « ${langue} » (livres-traduits.json) : --controle-seul pour la relire.`);
  process.exit(1);
}
// Une seule copie des PDF dans Git : celle que le site sert
const sortie = path.join(ici, "../app/public/ressources", etranger ? langue : "");
if (!controleSeul) fs.mkdirSync(sortie, { recursive: true });
const nomDuFichier = (n) => (etranger ? (NOMS[n]?.[langue] ?? n) : n);

// Les images lues sur le disque passent par un canevas pour être réduites : le navigateur doit y avoir droit
const navigateur = await chromium.launch({ args: etranger ? ["--allow-file-access-from-files"] : [] });
const page = await navigateur.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });

const PROGRAMMES = { en: "/resources#programmes", ...Object.fromEntries([["de", "allemagne"], ["es", "espagne"], ["it", "italie"]].map(([l, p]) => [l, `/ressources/${l}/${NOMS[`programmes-${p}`][l]}.pdf`])) };

/** La page dans la langue : écrite à côté de sa source, que ses adresses relatives valent, et retirée à la fin. */
let fichier = path.join(ici, nom, `${nom}.html`);
if (etranger) {
  let html = fs.readFileSync(fichier, "utf8");
  if (/<html lang="fr"/.test(html)) {
    const r = await page.evaluate(passerLesTextes, { html, textes: lireLeCatalogue(langue, nom), langue });
    if (r.manquants.length) {
      console.error(`${nom} (${langue}) : ${r.manquants.length} textes sans rédaction\n${r.manquants.map((m) => `  ${m}`).join("\n")}`);
      await navigateur.close();
      process.exit(1);
    }
    for (const i of r.inutiles) console.warn(`  texte inutile au catalogue : ${i}`);
    html = r.html;
  }
  html = html
    .replace("<html", `<html class="${nom}"`)
    .replace("</head>", `<link rel="stylesheet" href="../commun/langues.css">${fs.existsSync(path.join(ici, "commun", `langues-${langue}.css`)) ? `<link rel="stylesheet" href="../commun/langues-${langue}.css">` : ""}</head>`)
    .replace(/il-etait-une-classe-horizontal\.svg" alt="[^"]*"/g, 'once-upon-a-classroom-horizontal.svg" alt="Once Upon a Classroom"')
    .replace(/src="captures\/([^"]+)\.png"/g, `src="captures/${langue}/$1.jpg"`)
    .replace(/href="https:\/\/iletaituneclasse\.com(\/[^"]*)"/g, (_, chemin) => {
      const doc = /^\/ressources\/(.+)\.pdf$/.exec(chemin)?.[1];
      // Les programmes ont une feuille par pays : celle du pays, ou la page quand la langue en a deux
      const cible = doc === "programmes" ? PROGRAMMES[langue] : doc ? `/ressources/${langue}/${nomDuFichier(doc)}.pdf` : SITE[langue].pages[chemin];
      if (!cible) throw new Error(`Adresse sans équivalent en « ${langue} » : ${chemin}`);
      return `href="https://onceuponaclassroom.com${cible}"`;
    });
  fichier = path.join(ici, nom, `.${nom}.${langue}.html`);
  fs.writeFileSync(fichier, html);
  process.on("exit", () => fs.rmSync(fichier, { force: true }));
}
const source = pathToFileURL(fichier).href;

/**
 * Hors du français : chaque image ramenée à sa taille imprimée (240 points par pouce) sur son fond blanc, en JPEG, que
 * Chromium garde tel quel dans le PDF ; sans cela il les y met entières, avec leur transparence (un PDF de 1,8 Mo).
 */
const alleger = () => {
  // Le logo du pied aussi : ses tracés pèsent 45 Ko par page, pour 6 mm de haut (480 points par pouce suffisent)
  const estLogo = (i) => /horizontal\.svg$/.test(i.src);
  const images = [...document.querySelectorAll("img")].filter((i) => /\.(webp|png|jpe?g)$/.test(i.src) || estLogo(i));
  for (const img of images) {
    const { width, height } = img.getBoundingClientRect();
    if (!width || !img.naturalWidth) continue;
    const echelle = estLogo(img) ? (width * 5) / img.naturalWidth : Math.min(1, (width * 2.5) / img.naturalWidth);
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * echelle);
    c.height = Math.round(img.naturalHeight * echelle);
    const x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.imageSmoothingQuality = "high";
    x.drawImage(img, 0, 0, c.width, c.height);
    img.style.width = `${width}px`;
    img.style.height = `${height}px`;
    img.src = c.toDataURL("image/jpeg", estLogo(img) ? 0.92 : 0.86);
  }
  return Promise.all(images.map((i) => i.decode()));
};

/** Ouvre une version et attend qu'elle soit prête : polices chargées, réponses remplacées s'il le faut. */
async function ouvrir(adresse, p = page) {
  await p.goto(adresse);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => !document.querySelector('script[src$="a-completer.js"]') || document.documentElement.dataset.pret === "1");
}

/** La feuille A4 entière, réduite pour tenir dans un Letter, centrée : rien ne se remet en page. */
async function enLetter(paysage) {
  await page.addStyleTag({
    content: `@page { size: ${paysage ? "11in 8.5in" : "8.5in 11in"}; margin: 0; } .page { zoom: ${279.4 / 297}; margin: ${paysage ? `${(215.9 - 210 * (279.4 / 297)) / 2 / (279.4 / 297)}mm 0` : `0 ${(215.9 - 210 * (279.4 / 297)) / 2 / (279.4 / 297)}mm`} !important; }`,
  });
}

await ouvrir(source);
// Une feuille que la page montre sous la vignette d'une autre (<meta name="vignette" content="non">)
const versions = [{ suffixe: "", adresse: source, vignette: !(await page.locator('meta[name="vignette"][content="non"]').count()) }];
if (await page.locator(".rep, [data-lignes]").count()) versions.push({ suffixe: "-a-completer", adresse: `${source}?a-completer` });
// Les autres tirages que la page annonce (une feuille à part, à imprimer en recto verso…)
// (data-vignette : ce tirage a aussi sa vignette, la page « Ressources » le montrant comme un document à part)
for (const { nom: tirage, adresse, vignette } of await page.locator('meta[name="tirage"]').evaluateAll((metas) => metas.map((m) => ({ nom: m.content, adresse: m.dataset.adresse, vignette: m.hasAttribute("data-vignette") })))) {
  versions.push({ suffixe: `-${tirage}`, adresse: `${source}?${adresse}`, vignette });
}
const unPapier = await page.evaluate(() => document.querySelector('meta[name="papier"]')?.content);
const papiers = unPapier ? [unPapier] : etranger && AUSSI_EN_LETTER.includes(langue) ? ["a4", "letter"] : ["a4"];

for (const { suffixe, adresse, vignette } of versions) {
  const fichierDeSortie = nomDuFichier(`${nom}${suffixe}`);
  for (const papier of papiers) {
    await ouvrir(adresse);
    // Toujours la feuille de style d'impression : en mode écran, chaque feuille garde ses marges grises
    // d'aperçu et déborde sur une seconde page
    await page.emulateMedia({ media: "print" });
    if (etranger) {
      // Ce qui dépasse d'une feuille est coupé à l'impression : le dire, quel que soit le papier
      const debords = await page.locator(".page").evaluateAll((feuilles) => feuilles.map((f) => [f.scrollHeight - f.clientHeight, f.scrollWidth - f.clientWidth]));
      debords.forEach(([h, l], i) => (h > 1 || l > 1) && console.warn(`${nom}${suffixe} (${langue}), page ${i + 1} : le contenu dépasse de ${h} px en hauteur, ${l} px en largeur`));
      await page.evaluate(alleger);
    }
    const seul = papiers.length === 1;
    if (papier === "letter" && !(seul && unPapier)) await enLetter(await page.evaluate(() => Boolean(document.querySelector(".page.paysage"))));
    if (!controleSeul) {
      const pdf = path.join(sortie, `${fichierDeSortie}${papier === "letter" && !seul ? "-letter" : ""}.pdf`);
      await page.pdf({ path: pdf, format: papier === "letter" ? "Letter" : "A4", printBackground: true, preferCSSPageSize: true });
      const attendues = await page.locator(".page").count();
      const pages = (fs.readFileSync(pdf, "latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
      console.log(`PDF : ${pdf} (${pages} pages, ${Math.round(fs.statSync(pdf).size / 1024)} Ko)`);
      if (pages !== attendues) console.warn(`  ${pages} pages au lieu de ${attendues} : une feuille déborde`);
    }
  }
  // La vignette de la page « Ressources » : la première feuille de la version complète, assez fine pour une carte
  // de 260 points en double densité, en JPEG (le site la sert sans l'optimisation d'images de Vercel)
  if (vignette && !controleSeul) {
    const petite = await navigateur.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 0.7 });
    await ouvrir(adresse, petite);
    await petite.emulateMedia({ media: "print" });
    await petite.locator(".page").first().screenshot({ path: path.join(sortie, `${fichierDeSortie}.jpg`), type: "jpeg", quality: 80 });
    await petite.close();
  }
  if (!controle) continue;
  fs.mkdirSync(controle, { recursive: true });
  // Les images de contrôle d'une autre langue sont celles de la feuille A4, sans la réduction du Letter
  if (etranger && papiers.length > 1) await ouvrir(adresse);
  await page.emulateMedia({ media: "print" });
  const feuilles = await page.locator(".page").all();
  for (const [i, feuille] of feuilles.entries()) {
    const deborde = await feuille.evaluate((f) => f.scrollHeight - f.clientHeight);
    if (deborde > 1 && !etranger) console.warn(`${nom}${suffixe}, page ${i + 1} : le contenu dépasse de ${deborde} px`);
    await feuille.screenshot({ path: path.join(controle, `${nom}${suffixe}-${i + 1}.png`) });
  }
  await page.addStyleTag({ content: "html { filter: grayscale(1) contrast(1.15); }" });
  for (const [i, feuille] of feuilles.entries()) await feuille.screenshot({ path: path.join(controle, `${nom}${suffixe}-${i + 1}-gris.png`) });
  await page.emulateMedia({ media: "screen" });
}
if (controle) console.log(`Images de contrôle : ${controle}`);
await navigateur.close();
