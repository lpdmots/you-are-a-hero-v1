#!/usr/bin/env node
// Prépare la vidéo à partir de texte.json : la voix de chaque passage (ElevenLabs, gardée en
// cache tant que son texte et sa voix ne changent pas), le temps de chaque mot, la durée de chaque
// passage, les sous-titres WebVTT et index.html (depuis gabarit.html).
//
//   node outils/preparer.mjs --estimation            sans voix : temps des mots estimés
//   node outils/preparer.mjs --voix <voice_id> [--modele eleven_multilingual_v2] [--vitesse 1]
//
//   LANGUE=de VIDEO=tuto-relire node outils/preparer.mjs …   la même vidéo dans une autre langue
//   (outils/langue.mjs) : la voix de la langue est celle de langues/voix.json, sans --voix
//
// Les animations de chaque passage se posent sur les mots (window.mot dans commun.js) : changer
// de voix recale tout sans toucher aux compositions.
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { installer, LANGUE, VISITE, voixDeLaLangue } from "./langue.mjs";

const ICI = path.dirname(fileURLToPath(import.meta.url));
// La vidéo travaillée : un dossier de V1/video (VIDEO=autre-video pour une autre que la visite)
installer();
const FFMPEG = path.join(process.env.HOME, "Projets/hyperframes-shorts/.tools/bin/ffmpeg");
const FFPROBE = path.join(process.env.HOME, "Projets/hyperframes-shorts/.tools/bin/ffprobe");
const args = process.argv.slice(2);
const opt = (nom, defaut) => (args.includes(nom) ? args[args.indexOf(nom) + 1] : defaut);
const estimation = args.includes("--estimation");
const deLaLangue = LANGUE === "fr" || estimation ? {} : voixDeLaLangue();
const voix = opt("--voix", deLaLangue.id);
const modele = opt("--modele", deLaLangue.modele ?? "eleven_multilingual_v2");
const vitesse = opt("--vitesse", LANGUE === "fr" ? undefined : String(deLaLangue.vitesse ?? 1));
if (!estimation && !voix) throw new Error("--estimation ou --voix <voice_id>");

const { passages } = JSON.parse(fs.readFileSync(path.join(VISITE, "texte.json"), "utf8"));
fs.mkdirSync(path.join(VISITE, "voix"), { recursive: true });
fs.mkdirSync(path.join(VISITE, "donnees"), { recursive: true });

const duree = (f) => Number(execFileSync(FFPROBE, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" }).trim());

/** Mots et leurs temps, depuis l'alignement par caractère d'ElevenLabs */
function motsDepuisAlignement(al) {
  const mots = [];
  let courant = null;
  let balise = false; // les pauses <break time="…" /> ne sont pas des mots
  al.characters.forEach((c, i) => {
    if (c === "<") balise = true;
    if (balise) {
      if (c === ">") balise = false;
      return;
    }
    if (/\s/.test(c)) {
      if (courant) mots.push(courant), (courant = null);
      return;
    }
    if (!courant) courant = { m: "", t: al.character_start_times_seconds[i], f: 0 };
    courant.m += c;
    courant.f = al.character_end_times_seconds[i];
  });
  if (courant) mots.push(courant);
  return mots;
}

/** Sans voix : 2,45 mots par seconde, des pauses après la ponctuation */
const sansBalises = (t) => t?.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
function motsEstimes(texte) {
  let t = 0;
  return sansBalises(texte).split(/\s+/).map((m) => {
    const d = 0.12 + m.length * 0.05;
    const mot = { m, t, f: t + d };
    t += d + (/[.?!…]$/.test(m) ? 0.55 : /[,:;]$/.test(m) ? 0.22 : 0.04);
    return mot;
  });
}

/**
 * La V4 d'ElevenLabs n'accepte ni balise de pause ni vitesse (retenue pour les langues par le porteur, 30 novembre 2026) :
 * le passage se dit d'un trait, et chaque pause du texte se fait en allongeant le silence entre ses deux phrases — dans le
 * calme qui suit la fin du mot, avant l'inspiration, qui resterait tranchée au milieu.
 */
const SANS_BALISE = (m) => /^eleven_v[34]/.test(m);
function poserLesPauses(brut, sortie, texte, al) {
  const pauses = []; // rang du caractère (dans le texte sans balise) après lequel vient la pause, et sa durée
  let sans = "";
  for (const m of texte.split(/(<break[^>]*>)/)) {
    const d = m.match(/^<break time="([\d.]+)s?"/);
    if (d) pauses.push([sans.trimEnd().length - 1, Number(d[1])]);
    else sans = (sans.trimEnd() + (sans ? " " : "") + m.trim()).replace(/\s+/g, " ");
  }
  const pcm = execFileSync(FFMPEG, ["-hide_banner", "-loglevel", "error", "-i", brut, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], { maxBuffer: 1 << 28 });
  const niveau = (t) => {
    const a = Math.max(0, Math.round(t * 16000));
    let max = 0;
    for (let i = a; i < Math.min(a + 160, pcm.length >> 1); i++) max = Math.max(max, Math.abs(pcm.readInt16LE(i * 2)));
    return max;
  };
  const coupes = [];
  for (const [rang, voulue] of pauses) {
    // la dernière lettre avant la pause, et la première après (la ponctuation, que l'alignement étire, ne compte pas)
    let a = rang, b = rang + 1;
    while (a > 0 && !/[\p{L}\p{N}]/u.test(al.characters[a])) a--;
    while (b < al.characters.length && !/[\p{L}\p{N}]/u.test(al.characters[b])) b++;
    if (b >= al.characters.length) continue;
    const de = al.character_end_times_seconds[a], vers = al.character_start_times_seconds[b];
    const manque = voulue - (vers - de);
    if (manque <= 0.05) continue;
    // le premier calme d'au moins 60 ms, sinon l'instant le plus bas
    let t = null, bas = de;
    for (let x = de; x < vers - 0.02; x += 0.01) {
      if (niveau(x) < niveau(bas)) bas = x;
      if (t === null && x + 0.06 < vers && [0, 1, 2, 3, 4, 5].every((k) => niveau(x + k / 100) < 180)) t = x + 0.03;
    }
    coupes.push({ t: t ?? bas, silence: manque, rang: b });
  }
  if (!coupes.length) return fs.copyFileSync(brut, sortie), al;
  const bornes = [0, ...coupes.map((c) => c.t)];
  const filtres = bornes.map((d, k) => {
    const f = coupes[k]?.t;
    return `[0:a]atrim=${d.toFixed(3)}${f ? `:${f.toFixed(3)}` : ""},asetpts=N/SR/TB${k ? ",afade=t=in:d=0.012" : ""}${f ? `,afade=t=out:st=${(f - d - 0.012).toFixed(3)}:d=0.012,apad=pad_dur=${coupes[k].silence.toFixed(3)}` : ""}[m${k}]`;
  });
  execFileSync(FFMPEG, ["-hide_banner", "-loglevel", "error", "-y", "-i", brut, "-filter_complex", `${filtres.join(";")};${bornes.map((_, k) => `[m${k}]`).join("")}concat=n=${bornes.length}:v=0:a=1[s]`, "-map", "[s]", "-b:a", "160k", sortie]);
  const decale = (i) => coupes.reduce((d, c) => d + (i >= c.rang ? c.silence : 0), 0);
  return {
    characters: al.characters,
    character_start_times_seconds: al.character_start_times_seconds.map((t, i) => t + decale(i)),
    character_end_times_seconds: al.character_end_times_seconds.map((t, i) => t + decale(i)),
  };
}

async function dire(p, i, graine) {
  // Une « prise » : une variante du même texte, tirée avec une graine, que le porteur choisit à
  // l'écoute (texte.json : "prise": n) ; sans prise, la génération ordinaire, gardée en cache
  const sortie = graine
    ? path.join(VISITE, "voix", voix, "prises", `${p.id}-${graine}.mp3`)
    : p.prise
      ? path.join(VISITE, "voix", voix, "prises", `${p.id}-${p.prise}.mp3`)
      : path.join(VISITE, "voix", voix, `${p.id}.mp3`);
  fs.mkdirSync(path.dirname(sortie), { recursive: true });
  const cache = sortie.replace(/\.mp3$/, ".json");
  graine ??= p.prise;
  // "reglages" (texte.json) : les réglages de voix d'un passage, quand ceux d'ici ne lui vont pas
  const reglages = p.reglages ?? deLaLangue.reglages;
  // V4 : la voix ne dépend que du texte sans balise ; une pause changée se repose sans rien générer
  const brut = sortie.replace(/\.mp3$/, ".brut.mp3");
  const base = SANS_BALISE(modele) ? [sansBalises(p.texte), voix, modele, ...(reglages ? [reglages] : [])] : [p.texte, voix, modele, vitesse, ...(p.reglages ?? deLaLangue.reglages ? [p.reglages ?? deLaLangue.reglages] : [])];
  const empreinte = crypto.createHash("sha1").update(JSON.stringify(graine ? [...base, graine] : base)).digest("hex");
  if (fs.existsSync(cache) && fs.existsSync(sortie)) {
    const c = JSON.parse(fs.readFileSync(cache, "utf8"));
    if (c.empreinte === empreinte) return SANS_BALISE(modele) ? poserLesPauses(brut, sortie, p.texte, c.alignement) : c.alignement;
  }
  const { lireCle } = await import("./cle.mjs");
  const corps = {
    text: SANS_BALISE(modele) ? sansBalises(p.texte) : p.texte,
    model_id: modele,
    language_code: LANGUE,
    previous_text: sansBalises(passages[i - 1]?.texte),
    next_text: sansBalises(passages[i + 1]?.texte),
    voice_settings: SANS_BALISE(modele) ? { stability: 0.5, similarity_boost: 0.75, ...reglages } : { stability: 0.55, similarity_boost: 0.8, style: 0.1, use_speaker_boost: true, ...(p.reglages ?? deLaLangue.reglages), ...(vitesse ? { speed: Number(vitesse) } : {}) },
    ...(graine ? { seed: Number(graine) * 7919 } : {}),
  };
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voix}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": lireCle(), "content-type": "application/json" },
    body: JSON.stringify(corps),
  });
  if (!r.ok) throw new Error(`ElevenLabs ${r.status} : ${(await r.text()).slice(0, 300)}`);
  const json = await r.json();
  fs.writeFileSync(SANS_BALISE(modele) ? brut : sortie, Buffer.from(json.audio_base64, "base64"));
  fs.writeFileSync(cache, JSON.stringify({ empreinte, alignement: json.alignment }));
  console.log("voix générée :", p.id, graine ? `(prise ${graine})` : "");
  return SANS_BALISE(modele) ? poserLesPauses(brut, sortie, p.texte, json.alignment) : json.alignment;
}

// --prises 3 --passages p18,p34 : des variantes à écouter, sans rien recomposer
if (opt("--prises")) {
  const ids = opt("--passages").split(",");
  for (const [i, p] of passages.entries()) {
    if (!ids.includes(p.id)) continue;
    const de = Number(opt("--de", 1));
    for (let k = de; k < de + Number(opt("--prises")); k++) await dire(p, i, k);
  }
  process.exit(0);
}

const plan = {};
let debut = 0;
for (const [i, p] of passages.entries()) {
  let mots, voixDuree, fichier = null;
  if (estimation) {
    mots = motsEstimes(p.texte);
    voixDuree = mots.at(-1).f + 0.15;
  } else if (p.fournie) {
    // une prise faite par le porteur, transcrite par outils/transcrire.mjs
    const f = JSON.parse(fs.readFileSync(path.join(VISITE, "voix", "fournies", `${p.id}.json`), "utf8"));
    if (f.empreinte !== crypto.createHash("sha1").update(p.texte).digest("hex"))
      throw new Error(`${p.id} : le texte a changé depuis la prise fournie ; refaire outils/transcrire.mjs, ou retirer "fournie"`);
    mots = f.mots;
    fichier = `voix/fournies/${f.fichier ?? `${p.id}.mp3`}`;
    voixDuree = Math.min(duree(path.join(VISITE, fichier)), mots.at(-1).f + 0.2);
  } else {
    const al = await dire(p, i);
    mots = motsDepuisAlignement(al);
    fichier = p.prise ? `voix/${voix}/prises/${p.id}-${p.prise}.mp3` : `voix/${voix}/${p.id}.mp3`;
    // la voix s'arrête 0,2 s après la dernière lettre dite : ce qui suit (souffle, bruit de fin)
    // est coupé ; le point final, qu'ElevenLabs étire parfois jusqu'au bout du fichier, ne compte pas
    const derniere = al.characters.findLastIndex((c) => /[\p{L}\p{N}]/u.test(c));
    voixDuree = Math.min(duree(path.join(VISITE, fichier)), al.character_end_times_seconds[derniere] + 0.2);
  }
  const total = +(p.avant + Math.max(voixDuree, mots.at(-1).f) + p.apres).toFixed(3);
  plan[p.id] = {
    debut: +debut.toFixed(3),
    duree: total,
    avant: p.avant,
    voix: fichier,
    voixDuree: +voixDuree.toFixed(3),
    mots: mots.map((m) => ({ m: m.m, t: +(m.t + p.avant).toFixed(3), f: +(m.f + p.avant).toFixed(3) })),
  };
  debut += total;
}
const DUREE = +debut.toFixed(3);

fs.writeFileSync(
  path.join(VISITE, "donnees", "voix.js"),
  `// Écrit par outils/preparer.mjs (${estimation ? "temps estimés" : `voix ${voix}, ${modele}`}) — ne pas modifier\nwindow.VOIX = ${JSON.stringify({ duree: DUREE, passages: plan })};\n`,
);

// Sous-titres : une ligne par proposition, coupée à la ponctuation, 84 caractères au plus
const hms = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = (s % 60).toFixed(3).padStart(6, "0");
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${sec}`;
};
const cues = [];
for (const p of Object.values(plan)) {
  let groupe = [];
  const pousser = () => {
    if (!groupe.length) return;
    cues.push({ t: p.debut + groupe[0].t, f: p.debut + groupe.at(-1).f + 0.25, texte: groupe.map((m) => m.m).join(" ") });
    groupe = [];
  };
  // les autres langues : phrase par phrase ; une phrase trop longue se coupe en parts voisines, à la ponctuation ou avant une
  // conjonction, jamais juste après elle (« y, por último, » en fin de ligne)
  if (LANGUE !== "fr") {
    const texte = (g) => g.map((x) => x.m).join(" ");
    const couper = (g) => {
      if (texte(g).length <= 84) return [g];
      let mieux = null;
      for (let j = 2; j < g.length - 1; j++) {
        const a = texte(g.slice(0, j)).length, b = texte(g.slice(j)).length;
        const ponctue = /[,:;…]["”“»’)]*$/.test(g[j - 1].m), devant = /^(and|or|then|but|und|oder|dann|aber|y|o|luego|pero|e|poi|ma|to|if|when|that|dass|wenn|que|si|che|se)$/i.test(g[j].m);
        const apres = /^(and|or|und|oder|y|o|e|ed|the|a|der|die|das|el|la|los|las|il|lo|i|gli|le|un|una|de|di|to|of|in|en|auf|zu)[,]?$/i.test(g[j - 1].m);
        const note = Math.abs(a - b) - (ponctue ? 34 : 0) - (devant ? 22 : 0) + (apres ? 60 : 0) + (Math.max(a, b) > 84 ? 20 : 0);
        if (!mieux || note < mieux.note) mieux = { j, note };
      }
      return [...couper(g.slice(0, mieux.j)), ...couper(g.slice(mieux.j))];
    };
    let phrase = [];
    const finir = () => { for (const g of phrase.length ? couper(phrase) : []) (groupe = g), pousser(); phrase = []; };
    for (const m of p.mots) phrase.push(m), /[.?!…]["”“»’)]*$/.test(m.m) && finir();
    finir();
    continue;
  }
  for (const m of p.mots) {
    const longueur = groupe.map((x) => x.m).join(" ").length + m.m.length + 1;
    if (longueur > 84) {
      // trop long : couper après la dernière virgule ou avant le dernier « et », « ou », « puis »
      // du groupe plutôt qu'au mot qui déborde (« …chaque chemin / mène quelque part », visite v24)
      const i = groupe.findLastIndex((x, j) => j > 2 && (/,$/.test(groupe[j - 1].m) || /^(et|ou|puis|mais|and|or|then|but|und|oder|dann|aber|y|o|luego|pero|e|poi|ma)$/i.test(x.m)));
      if (i > 0) {
        const reste = groupe.splice(i);
        pousser();
        groupe = reste;
      } else pousser();
    }
    groupe.push(m);
    if (/[.?!…]$/.test(m.m) || (/[,:]$/.test(m.m) && groupe.map((x) => x.m).join(" ").length > 42)) pousser();
  }
  pousser();
}
cues.forEach((c, i) => cues[i + 1] && (c.f = Math.min(c.f, cues[i + 1].t - 0.02)));
fs.writeFileSync(
  path.join(VISITE, `${path.basename(VISITE)}-${LANGUE}.vtt`), // visite-fr.vtt, tuto-acces-eleves-fr.vtt…
  "WEBVTT\n\n" + cues.map((c, i) => `${i + 1}\n${hms(c.t)} --> ${hms(c.f)}\n${c.texte}\n`).join("\n"),
);

// index.html : les passages bout à bout sur une seule composition, chacun un clip qui reprend
// scenes/<id>.html, et dont scenes/<id>.js pose les animations ; la bande-son, si elle existe
const morceau = (id, ext) => {
  const f = path.join(VISITE, "scenes", `${id}.${ext}`);
  return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null;
};
const scenes = Object.entries(plan)
  .map(
    ([id, p]) =>
      `      <div id="s-${id}" class="clip scene" data-start="${p.debut}" data-duration="${p.duree}" data-track-index="${1 + (Object.keys(plan).indexOf(id) % 2)}">\n${
        morceau(id, "html") ?? `<div class="fond"></div><p style="position:absolute;left:120px;top:120px;font:600 80px var(--f-recit)">${id} — à venir</p>`
      }\n      </div>`,
  )
  .join("\n");
const scripts = Object.keys(plan)
  .filter((id) => morceau(id, "js"))
  .map((id) => `    <script src="scenes/${id}.js"></script>`)
  .join("\n");
const bandeSon = fs.existsSync(path.join(VISITE, "son")) && fs.readdirSync(path.join(VISITE, "son")).find((f) => /^bande-son(-[0-9a-f]{8})?\.mp3$/.test(f));
const audio = bandeSon
  ? `      <audio id="bande-son" src="son/${bandeSon}" data-start="0" data-duration="${DUREE}" data-track-index="3" data-volume="1"></audio>`
  : Object.entries(plan)
      .filter(([, p]) => p.voix)
      .map(([id, p]) => `      <audio id="v-${id}" src="${p.voix}" data-start="${(p.debut + p.avant).toFixed(3)}" data-duration="${p.voixDuree}" data-track-index="3" data-volume="1"></audio>`)
      .join("\n");
const gabarit = fs.readFileSync(path.join(ICI, "gabarit.html"), "utf8");
fs.writeFileSync(
  path.join(VISITE, "index.html"),
  gabarit
    .replace(/<html lang="fr">/, `<html lang="${LANGUE}">`)
    .replace(/(\n *<script src="marionnette\.js"><\/script>)/, (m) => (LANGUE === "fr" ? m : `${m}\n    <script src="langue.js"></script>`))
    .replaceAll("{{DUREE}}", String(DUREE)).replace("<!--SCENES-->", scenes).replace("<!--AUDIO-->", audio).replace("<!--SCRIPTS-->", scripts),
);
fs.writeFileSync(path.join(VISITE, "donnees", "plan.json"), JSON.stringify({ duree: DUREE, passages: Object.fromEntries(Object.entries(plan).map(([k, v]) => [k, { debut: v.debut, duree: v.duree, avant: v.avant, voixDuree: v.voixDuree }])) }, null, 2));
console.log(`durée totale : ${DUREE.toFixed(1)} s`);
for (const [id, p] of Object.entries(plan)) console.log(`  ${id}  ${p.debut.toFixed(2)} → ${(p.debut + p.duree).toFixed(2)}  (voix ${p.voixDuree.toFixed(2)} s)`);
