#!/usr/bin/env node
// Écoute les voix d'une vidéo à notre place : chaque passage est transcrit, et comparé mot à mot à son texte
// (un mot mal dit, un bruit dans une pause se voient). Même coût nul constaté que transcrire.mjs (30 novembre 2026).
//   LANGUE=de VIDEO=tuto-relire node outils/verifier-voix.mjs [p3,p5]
import fs from "node:fs";
import path from "node:path";
import { lireCle } from "./cle.mjs";
import { LANGUE, norm, VISITE } from "./langue.mjs";

const seuls = process.argv[2]?.split(",");
const { passages } = JSON.parse(fs.readFileSync(path.join(VISITE, "texte.json"), "utf8"));
const src = fs.readFileSync(path.join(VISITE, "donnees/voix.js"), "utf8");
const plan = JSON.parse(src.slice(src.indexOf("window.VOIX = ") + 14).trim().replace(/;$/, "")).passages;
const mots = (t) => t.replace(/<[^>]*>/g, " ").split(/[\s'’\-–—…]+/).map(norm).filter(Boolean);
let defauts = 0;
for (const p of passages) {
  if ((seuls && !seuls.includes(p.id)) || !plan[p.id]?.voix) continue;
  const fd = new FormData();
  fd.append("file", new Blob([fs.readFileSync(path.join(VISITE, plan[p.id].voix))]), "voix.mp3");
  fd.append("model_id", "scribe_v1");
  fd.append("language_code", LANGUE);
  const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": lireCle() }, body: fd });
  if (!r.ok) throw new Error(`ElevenLabs ${r.status} : ${(await r.text()).slice(0, 200)}`);
  const entendu = (await r.json()).text;
  const A = mots(p.texte), B = mots(entendu);
  const ecarts = [...A.filter((m) => !B.includes(m)).map((m) => `manque « ${m} »`), ...B.filter((m) => !A.includes(m)).map((m) => `entendu « ${m} »`)];
  if (ecarts.length) defauts++, console.log(`${LANGUE} ${p.id} : ${ecarts.join(", ")}\n   ${entendu}`);
}
console.log(defauts ? `${defauts} passage(s) à regarder` : `${LANGUE} ${path.basename(VISITE)} : chaque passage dit son texte`);
