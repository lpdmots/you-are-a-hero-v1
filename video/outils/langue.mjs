// Une vidéo dans une autre langue (F16, lot 10). Une seule source : le dossier français de la vidéo
// (scènes, animations, formes, musique) ; par langue, video/langues/<langue>/<video>/ ne garde que
// texte.json (la voix, les textes de l'écran, les mots-repères), ses captures et ses voix. Le reste y
// est recopié à chaque préparation : ne rien y retoucher à la main.
//
// texte.json d'une langue :
//   passages   id, avant, apres, texte (et prise, reglages, fournie, comme en français)
//   ecran      texte français de scenes/*.html → texte dans la langue ; un texte oublié arrête tout
//   mots       passage → { mot-repère français (« chaque|2 » : sa 2e occurrence) : mot de la langue }
//   scripts    (facultatif) texte français écrit par scenes/*.js → texte dans la langue
//   style      (facultatif) CSS propre à la langue, posé après celui de la vidéo
//   assets     (facultatif) dossier assets/ de la langue, qui remplace les images du même nom
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ICI = path.dirname(fileURLToPath(import.meta.url));
export const LANGUE = process.env.LANGUE || "fr";
export const VIDEO = process.env.VIDEO || "visite";
export const SOURCE = path.resolve(ICI, "..", VIDEO);
export const VISITE = LANGUE === "fr" ? SOURCE : path.resolve(ICI, "../langues", LANGUE, VIDEO);
const SITES = { fr: "iletaituneclasse.com", en: "onceuponaclassroom.com", de: "onceuponaclassroom.com/de", es: "onceuponaclassroom.com/es", it: "onceuponaclassroom.com/it" };

/** La voix retenue pour la langue (langues/voix.json) */
export const voixDeLaLangue = () => JSON.parse(fs.readFileSync(path.resolve(ICI, "../langues/voix.json"), "utf8"))[LANGUE];

const entites = (s) => s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&rsquo;/g, "’");
const net = (s) => entites(s).replace(/\s+/g, " ").trim();

/** Les textes d'un morceau de HTML (hors style, script et titre de dessin) */
export function textesDuHtml(html) {
  const sans = html.replace(/<(style|script|title)[\s\S]*?<\/\1>/g, "");
  return [...sans.matchAll(/>([^<]+)</g)].map((x) => net(x[1])).filter((x) => /\p{L}/u.test(x));
}
/** Les mots-repères que demande une scène : « mot » ou « mot|2 » */
export function reperesDuScript(js, id) {
  const propre = js.replace(/^\s*\/\/.*$/gm, "");
  const liste = [];
  for (const x of propre.matchAll(/(?<![\w.])m\(\s*"([^"]+)"(?:\s*,\s*(\d+))?/g)) liste.push(+x[2] > 1 ? `${x[1]}|${x[2]}` : x[1]);
  for (const x of propre.matchAll(/(?:window\.)?mot\(\s*(?:id|"([^"]+)")\s*,\s*"([^"]+)"(?:\s*,\s*(\d+))?/g)) if (!x[1] || x[1] === id) liste.push(+x[3] > 1 ? `${x[2]}|${x[3]}` : x[2]);
  return [...new Set(liste)];
}
/** Les repères qu'une scène prend par une variable, que sa lecture ne montre pas */
const PAR_VARIABLE = { "aides-ia": { p3: ["preparation", "personnages", "plan"] } };
export const reperesDe = (js, id, video = VIDEO) => [...new Set([...reperesDuScript(js, id), ...(PAR_VARIABLE[video]?.[id] ?? [])])];
export const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");

/** Recopie la source française dans le dossier de la langue et y pose ses textes */
export function installer() {
  if (LANGUE === "fr") return;
  const t = JSON.parse(fs.readFileSync(path.join(VISITE, "texte.json"), "utf8"));
  const manques = [];
  const hors = /^(scenes|captures|voix|donnees|portraits-propres)$|^(index\.html|texte\.json|SCRIPT\.md|STORYBOARD\.md|planche\..*|.*\.vtt|\.DS_Store|\.thumbnails|\.waveform-cache)$/;
  for (const f of fs.readdirSync(SOURCE)) {
    if (hors.test(f)) continue;
    if (f !== "son") fs.rmSync(path.join(VISITE, f), { recursive: true, force: true }); // son/ garde la bande-son mixée
    if (f === "son") {
      fs.mkdirSync(path.join(VISITE, "son"), { recursive: true });
      fs.cpSync(path.join(SOURCE, "son/bruits"), path.join(VISITE, "son/bruits"), { recursive: true });
      fs.copyFileSync(path.join(SOURCE, "son/musique.mp3"), path.join(VISITE, "son/musique.mp3"));
    } else fs.cpSync(path.join(SOURCE, f), path.join(VISITE, f), { recursive: true });
  }
  const propres = path.join(VISITE, "propre"); // images et sons propres à la langue, à la même place
  if (fs.existsSync(propres)) fs.cpSync(propres, VISITE, { recursive: true });
  // les captures refaites ne se confondent pas avec les anciennes, gardées par le navigateur
  for (const f of ["tuto.js"]) {
    const p = path.join(VISITE, f);
    if (fs.existsSync(p)) fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace("src: `captures/${cle}.png`,", "src: `captures/${cle}.png?v=${B.version || 0}`,"));
  }

  const ecran = { "iletaituneclasse.com": SITES[LANGUE], ...t.ecran };
  const logo = fs.readFileSync(path.resolve(ICI, "../../identite/logo/svg/once-upon-a-classroom-horizontal.svg"), "utf8");
  const [, vue, dedans] = logo.match(/viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/);
  fs.rmSync(path.join(VISITE, "scenes"), { recursive: true, force: true });
  fs.mkdirSync(path.join(VISITE, "scenes"));
  for (const f of fs.readdirSync(path.join(SOURCE, "scenes"))) {
    let s = fs.readFileSync(path.join(SOURCE, "scenes", f), "utf8");
    const id = f.replace(/\.\w+$/, "");
    if (f.endsWith(".html")) {
      // le logo de la langue, à la place du logo français (même dessin, même groupe « nom »)
      s = s.replace(/(<svg id="[^"]*logo[^"]*"[^>]*?)viewBox="[^"]+"([^>]*>)[\s\S]*?<\/svg>/g, (_, a, b) => `${a}viewBox="${vue}"${b}${dedans}</svg>`);
      const morceaux = s.split(/(<(?:style|script|title)[\s\S]*?<\/(?:style|script|title)>)/);
      s = morceaux
        .map((m, i) =>
          i % 2
            ? m
            : m.replace(/>([^<]+)</g, (tout, brut) => {
                const cle = net(brut);
                if (!/\p{L}/u.test(cle) && !(cle in ecran)) return tout;
                if (!(cle in ecran)) return manques.push(`ecran : « ${cle} » (${f})`), tout;
                return `>${brut.match(/^\s*/)[0]}${ecran[cle]}${brut.match(/\s*$/)[0]}<`;
              }),
        )
        .join("");
    } else if (f.endsWith(".js")) {
      const p = t.passages.find((x) => x.id === id);
      const dits = p ? p.texte.replace(/<[^>]*>/g, " ").split(/\s+/).map(norm).filter(Boolean) : [];
      for (const r of reperesDe(s, id)) {
        const la = t.mots?.[id]?.[r];
        if (!la) manques.push(`mots : ${id} « ${r} »`);
        else {
          const [mot, n = 1] = la.split("|");
          if (dits.filter((d) => d.includes(norm(mot))).length < +n) manques.push(`mots : ${id} « ${r} » → « ${la} », absent du texte`);
        }
      }
      for (const [de, a] of Object.entries(t.scripts ?? {})) s = s.replaceAll(de, a);
    }
    fs.writeFileSync(path.join(VISITE, "scenes", f), s);
  }
  // les phrases écrites par un script commun de la vidéo (« 12 secondes plus tard… » de aides.js)
  for (const f of fs.readdirSync(VISITE).filter((f) => /^(aides|tuto)\.js$/.test(f))) {
    let s = fs.readFileSync(path.join(VISITE, f), "utf8");
    for (const [de, a] of Object.entries(t.scripts ?? {})) s = s.replaceAll(de, a);
    if (/secondes<\/b> plus tard/.test(s)) manques.push("scripts : « ${Math.round(secondes)} secondes</b> plus tard… » (aides.js)");
    fs.writeFileSync(path.join(VISITE, f), s);
  }
  if (manques.length) throw new Error(`${LANGUE}/${VIDEO} incomplet :\n  ${manques.join("\n  ")}`);
  // l'écriture manuscrite prend la cursive du pays (le « S » et le « T » de FR Trad s'y lisent « P » et « Z ») ; le logo garde la sienne
  const [police, famille] = { en: ["playwrite-gb-j", "Playwrite GB J"], de: ["playwrite-de-grund", "Playwrite DE Grund"], es: ["playwrite-es", "Playwrite ES"], it: ["playwrite-it-trad", "Playwrite IT Trad"] }[LANGUE];
  fs.copyFileSync(path.resolve(ICI, `../../ressources/commun/polices/${police}.woff2`), path.join(VISITE, `fonts/${police}.woff2`));
  fs.appendFileSync(path.join(VISITE, "fonts/polices.css"), `\n@font-face{font-family:'${famille}';font-display:block;src:url(${police}.woff2) format('woff2');}\n`);
  fs.appendFileSync(path.join(VISITE, "commun.css"), `\n:root { --f-main: "${famille}", cursive; }\n`);
  if (t.style) fs.appendFileSync(path.join(VISITE, "commun.css"), `\n/* ${LANGUE} */\n${t.style}\n`);
  fs.writeFileSync(
    path.join(VISITE, "langue.js"),
    `// Écrit par outils/langue.mjs : les mots-repères français des animations, dans la langue de la voix
window.LANGUE = ${JSON.stringify(LANGUE)};
window.MOTS = ${JSON.stringify(t.mots)};
{
  const mot = window.mot;
  window.mot = (id, aiguille, n = 1, bord = "t") => {
    const la = window.MOTS[id]?.[n > 1 ? \`\${aiguille}|\${n}\` : aiguille];
    if (!la) throw new Error(\`mot-repère sans équivalent : \${id} « \${aiguille} » (\${n})\`);
    const [m, k = 1] = la.split("|");
    return mot(id, m, +k, bord);
  };
}
`,
  );
}
/** La durée de la vidéo française, pour accorder la musique */
export const dureeFrancaise = () => JSON.parse(fs.readFileSync(path.join(SOURCE, "donnees/plan.json"), "utf8")).duree;
