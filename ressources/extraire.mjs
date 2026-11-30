// Les textes d'un document à rédiger dans une autre langue, un par ligne, dans l'ordre de la feuille (F16, lot 9) :
//   node ressources/extraire.mjs <nom> <langue>
// Écrit sur la sortie le catalogue à remplir ; les textes déjà rédigés y sont repris, ceux que la source n'a plus sont perdus.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
import { cheminDuCatalogue, lireLeCatalogue, passerLesTextes } from "./textes.mjs";

const ici = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(path.join(ici, "../app/package.json"))("playwright");
const [nom, langue] = process.argv.slice(2);
const navigateur = await chromium.launch();
const page = await navigateur.newPage();
const { liste } = await page.evaluate(passerLesTextes, { html: fs.readFileSync(path.join(ici, nom, `${nom}.html`), "utf8") });
const deja = fs.existsSync(cheminDuCatalogue(langue, nom)) ? lireLeCatalogue(langue, nom) : {};
console.log(liste.map((fr) => `fr: ${fr}\n${langue}: ${deja[fr] ?? ""}\n`).join("\n"));
await navigateur.close();
