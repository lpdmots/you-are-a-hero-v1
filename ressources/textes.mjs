// Les textes d'un document dans une autre langue (F16, lot 9). Une seule source par document, la page française
// (`<nom>/<nom>.html`) ; un catalogue par langue, `langues/<langue>/<nom>.txt` : sous chaque texte français (« fr: »),
// sa rédaction dans la langue (« en: »). Le compositeur refuse un texte sans la sienne.
//   en: ∅            → l'élément est retiré dans cette langue ;
//   en-livres: …     → le texte à prendre une fois les livres d'exemple traduits (lot 11, `LIVRES_TRADUITS`).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ici = path.dirname(fileURLToPath(import.meta.url));

/** Les langues dont les livres d'exemple du site existent : leurs fiches de recherche se composent (F16, lot 11) */
export const LIVRES_TRADUITS = JSON.parse(fs.readFileSync(path.join(ici, "../app/src/domaine/livres-traduits.json"), "utf8"));
export const NOMS = JSON.parse(fs.readFileSync(path.join(ici, "../app/src/domaine/ressources-noms.json"), "utf8"));

/** Le site d'une langue : son domaine, ses pages liées par les documents */
export const SITE = {
  en: { pied: "onceuponaclassroom.com", pages: { "/bibliotheque": "/library", "/guide": "/guide/write-a-gamebook-with-your-class" } },
  de: { pied: "onceuponaclassroom.com/de", pages: { "/bibliotheque": "/de/bibliothek", "/guide": "/de/ratgeber/ein-spielbuch-mit-der-klasse-schreiben" } },
  es: { pied: "onceuponaclassroom.com/es", pages: { "/bibliotheque": "/es/biblioteca", "/guide": "/es/guia/escribir-un-librojuego-con-tu-clase" } },
  it: { pied: "onceuponaclassroom.com/it", pages: { "/bibliotheque": "/it/biblioteca", "/guide": "/it/guida/scrivere-un-librogame-con-la-classe" } },
};
/** Les langues dont les documents se tirent aussi en Letter (États-Unis, Canada ; Mexique, Colombie, Chili…) */
export const AUSSI_EN_LETTER = ["en", "es"];

export const cheminDuCatalogue = (langue, nom) => path.join(ici, "langues", langue, `${nom}.txt`);

/** Le catalogue d'un document : { texte français → texte de la langue } */
export function lireLeCatalogue(langue, nom) {
  const textes = {};
  let fr = null;
  for (const ligne of fs.readFileSync(cheminDuCatalogue(langue, nom), "utf8").split("\n")) {
    const [, cle, valeur] = /^([a-z]+(?:-livres)?):\s?(.*)$/.exec(ligne) ?? [];
    if (cle === "fr") fr = valeur.trim();
    else if (cle === langue) textes[fr] = valeur.trim();
    else if (cle === `${langue}-livres` && LIVRES_TRADUITS.includes(langue)) textes[fr] = valeur.trim();
  }
  return textes;
}

/**
 * Dans la page du navigateur : les textes du document, dans l'ordre. Un texte est le contenu du plus haut élément qui a
 * des mots à lui ; ses mots en gras, ses blancs et ses liens restent dedans. Les dessins qu'il contient deviennent {1}, {2}…
 * Avec `textes`, les remplace ; rend les textes sans rédaction, ou toute la liste.
 */
export function passerLesTextes({ html, textes, langue }) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const net = (t) => t.replace(/(?:&nbsp;|\s)+/g, " ").trim();
  const liste = [];
  const manquants = [];
  const pris = new Set();
  const traduire = (fr) => {
    liste.push(fr);
    if (!textes) return undefined;
    pris.add(fr);
    if (textes[fr] === undefined) manquants.push(fr);
    return textes[fr];
  };
  const aDesMots = (t) => /\p{L}{2}/u.test(t);
  const attributs = (el) => {
    for (const a of ["aria-label", "alt", "title", "data-seul"]) {
      const v = el.getAttribute?.(a);
      if (v && aDesMots(v)) {
        const t = traduire(net(v));
        if (t !== undefined) el.setAttribute(a, t);
      }
    }
  };
  const visiter = (el) => {
    if (["SCRIPT", "STYLE"].includes(el.tagName)) return;
    attributs(el);
    const aLui = [...el.childNodes].some((n) => n.nodeType === 3 && aDesMots(n.textContent));
    if (!aLui) {
      // Le numéro d'un passage cité (`.numero`) suit le livre de la langue, si son catalogue le dit (lot 11)
      const numero = el.classList.contains("numero") && el.children.length === 0 ? textes?.[net(el.textContent)] : undefined;
      if (numero !== undefined) {
        pris.add(net(el.textContent));
        el.textContent = numero;
      }
      for (const e of [...el.children]) visiter(e);
      return;
    }
    const dessins = [...el.querySelectorAll("svg, img")].filter((d) => !d.parentElement.closest("svg"));
    const formes = dessins.map((d) => d.outerHTML);
    dessins.forEach((d, i) => d.replaceWith(`{${i + 1}}`));
    const t = traduire(net(el.innerHTML));
    if (t === "∅") {
      // Une ligne de liste vidée de son texte part avec son signe
      const ligne = el.closest("li");
      el.remove();
      if (ligne && !ligne.textContent.trim()) ligne.remove();
      return;
    }
    let contenu = t ?? el.innerHTML;
    formes.forEach((f, i) => (contenu = contenu.replace(`{${i + 1}}`, () => f)));
    el.innerHTML = contenu;
  };
  for (const t of doc.querySelectorAll("title")) visiter(t);
  visiter(doc.body);
  if (!textes) return { liste: [...new Set(liste)] };
  doc.documentElement.lang = langue;
  return { html: `<!doctype html>\n${doc.documentElement.outerHTML}`, manquants, inutiles: Object.keys(textes).filter((f) => !pris.has(f)) };
}
