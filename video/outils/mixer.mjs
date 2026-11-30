#!/usr/bin/env node
// La bande-son : la voix de chaque passage à sa place, la musique qui s'abaisse sous la voix,
// les bruitages posés par les passages (window.BRUITAGES), puis un volume final normalisé.
// Lit les temps dans la composition servie par le studio (port 4850), écrit son/bande-son-<empreinte>.mp3.
//   node outils/mixer.mjs [--musique 0.3]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { dureeFrancaise, LANGUE, VISITE } from "./langue.mjs";

const PROJET = process.env.VIDEO || "visite";
const FFMPEG = path.join(process.env.HOME, "Projets/hyperframes-shorts/.tools/bin/ffmpeg");
const args = process.argv.slice(2);
const volMusique = Number(args.includes("--musique") ? args[args.indexOf("--musique") + 1] : 0.22);

const require = createRequire(path.join(process.env.HOME, "Projets/you-are-a-hero/V1/app/package.json"));
const { chromium } = require("playwright");
const navigateur = await chromium.launch();
const page = await navigateur.newPage();
// une autre langue se lit dans ses fichiers, sans studio
await page.goto(LANGUE === "fr" ? `http://localhost:${process.env.STUDIO_PORT || 4850}/api/projects/${PROJET}/preview/comp/index.html` : pathToFileURL(path.join(VISITE, "index.html")).href);
await page.waitForFunction((fr) => (fr ? window.__playerReady === true : !!window.__timelines?.main), LANGUE === "fr", { timeout: 30000 });
const { voix, bruits } = await page.evaluate(() => ({ voix: window.VOIX, bruits: window.BRUITAGES }));
await navigateur.close();

const entrees = [];
const filtres = [];
const ms = (t) => Math.max(0, Math.round(t * 1000));
// Les voix
const voixFichiers = Object.values(voix.passages).filter((p) => p.voix);
voixFichiers.forEach((p, i) => {
  entrees.push("-i", path.join(VISITE, p.voix));
  // coupée après le dernier mot, avec un court fondu : pas de bruit de fin de prise
  filtres.push(`[${i}:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:${p.voixDuree.toFixed(3)},afade=t=out:st=${Math.max(0, p.voixDuree - 0.15).toFixed(3)}:d=0.15,adelay=${ms(p.debut + p.avant)}|${ms(p.debut + p.avant)}[v${i}]`);
});
filtres.push(`${voixFichiers.map((_, i) => `[v${i}]`).join("")}amix=inputs=${voixFichiers.length}:normalize=0,apad=whole_dur=${voix.duree}[voix]`);
filtres.push(`[voix]asplit=2[voixmix][voixcle]`);
// La musique, abaissée sous la voix
const iM = voixFichiers.length;
entrees.push("-i", path.join(VISITE, "son/musique.mp3"));
// une autre langue reprend la musique française, ralentie ou pressée pour que son dernier accord tombe
// sur le logo, qui est à la même distance de la fin ; au-delà de 6 %, la voix est à retailler
// "musique" dans texte.json : une musique commune aux langues (langues/musiques/), l'instant de son dernier accord et sa
// distance voulue à la fin
const propre = LANGUE === "fr" ? null : JSON.parse(fs.readFileSync(path.join(VISITE, "texte.json"), "utf8")).musique;
if (propre) entrees[entrees.length - 1] = path.resolve(VISITE, "../../musiques", propre.fichier);
const tempo = LANGUE === "fr" ? 1 : propre ? propre.accord / (voix.duree - propre.avantFin) : (dureeFrancaise() - 2.5) / (voix.duree - 2.5);
if (Math.abs(tempo - 1) > 0.06) console.warn(`musique : tempo ${tempo.toFixed(3)} (plus de 6 %) : rapprocher la durée (${voix.duree.toFixed(1)} s) du français (${dureeFrancaise().toFixed(1)} s)`);
filtres.push(`[${iM}:a]${tempo === 1 ? "" : `atempo=${tempo.toFixed(4)},`}aresample=44100,aformat=channel_layouts=stereo,volume=${volMusique},afade=t=in:d=1.2,apad=whole_dur=${voix.duree}[mus]`);
filtres.push(`[mus][voixcle]sidechaincompress=threshold=0.02:ratio=5:attack=60:release=700:makeup=1[musbas]`);
// Les bruitages
const sons = [...new Set(bruits.map((b) => b.son))];
const iB = {};
sons.forEach((s, k) => {
  iB[s] = iM + 1 + k;
  entrees.push("-i", path.join(VISITE, `son/bruits/${s}.mp3`));
});
const parSon = {};
bruits.forEach((b) => (parSon[b.son] = (parSon[b.son] || 0) + 1));
const decoupe = {};
sons.forEach((s) => {
  filtres.push(`[${iB[s]}:a]aresample=44100,aformat=channel_layouts=stereo,asplit=${parSon[s]}${Array.from({ length: parSon[s] }, (_, k) => `[${s}${k}]`).join("")}`);
  decoupe[s] = 0;
});
const etiquettes = bruits.map((b, k) => {
  const n = decoupe[b.son]++;
  filtres.push(`[${b.son}${n}]volume=${(b.vol * 0.3).toFixed(3)},adelay=${ms(b.t)}|${ms(b.t)}[b${k}]`);
  return `[b${k}]`;
});
filtres.push(`${etiquettes.join("")}amix=inputs=${etiquettes.length}:normalize=0,apad=whole_dur=${voix.duree}[bruits]`);
filtres.push(`[voixmix][musbas][bruits]amix=inputs=3:normalize=0,atrim=0:${voix.duree},afade=t=out:st=${(voix.duree - 1.2).toFixed(2)}:d=1.2,loudnorm=I=-16:TP=-1.5:LRA=11[sortie]`);

// le nom porte le contenu (son/bande-son-<empreinte>.mp3) : le studio ne rejoue pas l'ancienne
// bande-son gardée dans le cache du navigateur ; preparer.mjs prend celle qui reste
const provisoire = path.join(VISITE, "son/bande-son-en-cours.mp3");
execFileSync(FFMPEG, ["-hide_banner", "-loglevel", "error", "-y", ...entrees, "-filter_complex", filtres.join(";"), "-map", "[sortie]", "-ar", "44100", "-b:a", "192k", provisoire], { stdio: "inherit" });
const { createHash } = await import("node:crypto");
const sortie = path.join(VISITE, `son/bande-son-${createHash("sha1").update(fs.readFileSync(provisoire)).digest("hex").slice(0, 8)}.mp3`);
for (const f of fs.readdirSync(path.join(VISITE, "son"))) if (/^bande-son(-[0-9a-f]{8})?\.mp3$/.test(f)) fs.rmSync(path.join(VISITE, "son", f));
fs.renameSync(provisoire, sortie);
console.log(`bande-son : ${voix.duree.toFixed(1)} s, ${voixFichiers.length} voix, ${bruits.length} bruitages → ${path.relative(process.cwd(), sortie)}`);
