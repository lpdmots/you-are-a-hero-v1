#!/usr/bin/env node
// Ce qu'une vidéo demande à chaque langue (video/langues/<langue>/<video>/texte.json) : ses passages, ses
// textes d'écran, les mots-repères de ses animations dans l'ordre où elles les prennent.
//   VIDEO=tuto-relire node outils/a-traduire.mjs
import fs from "node:fs";
import path from "node:path";
import { reperesDe, SOURCE, textesDuHtml } from "./langue.mjs";

const { passages } = JSON.parse(fs.readFileSync(path.join(SOURCE, "texte.json"), "utf8"));
const plan = JSON.parse(fs.readFileSync(path.join(SOURCE, "donnees/plan.json"), "utf8"));
const lire = (id, ext) => { const f = path.join(SOURCE, "scenes", `${id}.${ext}`); return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : ""; };
console.log(`# ${path.basename(SOURCE)} — ${plan.duree.toFixed(1)} s`);
const ecran = new Set();
for (const p of passages) {
  for (const t of textesDuHtml(lire(p.id, "html").replace(/<svg id="[^"]*logo[^"]*"[\s\S]*?<\/svg>/g, ""))) ecran.add(t);
  console.log(`\n## ${p.id} (avant ${p.avant}, apres ${p.apres}, voix française ${plan.passages[p.id].voixDuree} s, ${p.texte.replace(/<[^>]+>/g, "").length} signes)\n${p.texte}\nmots : ${reperesDe(lire(p.id, "js"), p.id).join(", ")}`);
}
ecran.delete("iletaituneclasse.com");
console.log(`\n## ecran\n${[...ecran].map((t) => JSON.stringify(t)).join("\n")}`);
