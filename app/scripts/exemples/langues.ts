/**
 * Un livre d'exemple dans plusieurs langues (F16.8, lot 11) : une seule structure — le plan, les liens, les
 * numéros, les images, celles de l'instantané français (`livre.json`) — et, par langue, un fichier de textes
 * `langues/<langue>.json`, plus la couverture, seule image qui porte un texte. Un texte français qui change se
 * retrouve par sa clé : `npm run livres:exemple -- <clé> --controler` dit ce qui manque ou ne correspond plus.
 *
 * Les clés se lisent : `S012.p3` est le troisième paragraphe de la scène S012 ; `S012.choix1.libelle`, son premier
 * choix ; `S012.choix2.phrase`, une phrase écrite à la main, où {1} et {2} tiennent la place des numéros.
 * Ce qui ne s'imprime pas et reste dans la langue de l'adulte (style, idées et descriptions d'image, fiches visuelles)
 * ne se traduit pas.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { estLangueDuLivre, type LangueDuLivre } from "@/langues/livre/langues";

export const LANGUES_TRADUITES = ["en-GB", "de", "es", "it"] as const;
export type LangueTraduite = (typeof LANGUES_TRADUITES)[number];

type Ligne = Record<string, unknown>;
export type ImageGardee = { id: string; fichier: string; largeur: number; hauteur: number; format: string };
export type Instantane = { projet: Ligne; preparation: Ligne; tables: Record<string, Ligne[]>; images: ImageGardee[] };

export type Traduction = {
  langue: LangueTraduite;
  /** Les textes, par leur clé, dans l'ordre du livre */
  textes: Record<string, string>;
  /** Ce qui diffère du français sans être un texte (réglages, pages de l'ordre), par son chemin */
  ecarts: Record<string, unknown>;
  /** La couverture de la langue, à la place de l'image française de cette identité */
  couverture?: { image: string; fichier: string; largeur: number; hauteur: number; format: string };
  /**
   * Les autres images refaites dans la langue, par l'identité de l'image française qu'elles remplacent : celles qui
   * portent un texte à lire pour jouer (panneaux, tableaux, fiches), dans les livres de sa classe
   */
  images?: Record<string, { fichier: string; largeur: number; hauteur: number; format: string }>;
  /** Les titres qu'il a portés dans cette langue, pour le retrouver sur un compte et le remplacer */
  anciensTitres?: string[];
  /** L'empreinte des textes français traduits : un français retouché depuis se voit */
  source?: string;
  /**
   * Les consignes des scènes ne se traduisent pas (les livres de sa classe : ce que les élèves avaient à écrire, ni
   * imprimé ni lu en ligne) ; elles restent vides dans cette langue.
   */
  sansConsignes?: true;
};
const sansSaConsigne = (t: Pick<Traduction, "sansConsignes">, cle: string) => t.sansConsignes === true && /^S\d+\.consigne$/.test(cle);

type Noeud = { text?: string; type?: string; children?: Noeud[]; libelle?: string; alt?: string; auto?: boolean; legende?: string; bold?: boolean; italic?: boolean; underline?: boolean };

/**
 * Un texte mis en forme (les livres de sa classe, venus de la V0 : du gras, de l'italique, du souligné) se traduit
 * d'un seul tenant, ses morceaux balisés : « Tu lis : <b>Prends six cartes.</b> » ; le texte traduit garde les balises.
 * Un texte d'un seul morceau reste sans balise, ce qui garde aux livres d'exemple leurs textes et leurs empreintes.
 */
const MARQUES = [["bold", "b"], ["italic", "i"], ["underline", "u"]] as const;
function enBalises(morceaux: Noeud[], ou: string): string {
  return morceaux.map((m) => {
    const inconnu = Object.keys(m).find((k) => k !== "text" && !MARQUES.some(([marque]) => marque === k));
    if (typeof m.text !== "string" || inconnu) throw new Error(`${ou} : un morceau de texte qui ne se traduit pas (${inconnu ?? m.type}).`);
    return MARQUES.reduceRight((t, [marque, b]) => (m[marque] ? `<${b}>${t}</${b}>` : t), m.text);
  }).join("");
}
/** Les morceaux d'un texte balisé, ses marques posées ; une balise mal fermée est une erreur. */
export function depuisBalises(texte: string, ou = ""): Noeud[] {
  const ouvertes = new Set<string>();
  const morceaux: Noeud[] = [];
  for (const m of texte.split(/(<\/?[biu]>)/)) {
    const balise = /^<(\/?)([biu])>$/.exec(m);
    if (balise) {
      if (balise[1] ? !ouvertes.delete(balise[2]) : ouvertes.has(balise[2]) || !ouvertes.add(balise[2])) throw new Error(`${ou} : balise <${balise[1]}${balise[2]}> mal placée.`);
      continue;
    }
    if (!m) continue;
    const marques = Object.fromEntries(MARQUES.filter(([, b]) => ouvertes.has(b)).map(([marque]) => [marque, true]));
    const avant = morceaux.at(-1);
    if (avant && MARQUES.every(([marque]) => Boolean(avant[marque]) === Boolean(marques[marque]))) avant.text += m;
    else morceaux.push({ text: m, ...marques });
  }
  if (ouvertes.size) throw new Error(`${ou} : balise <${[...ouvertes][0]}> jamais fermée.`);
  return morceaux.length ? morceaux : [{ text: "" }];
}
const sansBalises = (t: string) => t.replace(/<\/?[biu]>/g, "");

const REF = (n: unknown) => `S${String(n).padStart(3, "0")}`;

/**
 * Parcourt les textes d'un livre dans l'ordre, et remplace chacun par ce que rend `f` : la même marche sert à les
 * relever et à les traduire. Un texte vide n'est pas un texte.
 */
export function parcourir(s: Instantane, f: (cle: string, texte: string) => string): void {
  const champ = (o: Ligne, k: string, cle: string) => {
    if (typeof o[k] === "string" && (o[k] as string).trim()) o[k] = f(cle, o[k] as string);
  };
  // Le projet et ses pages de présentation
  champ(s.projet, "titre", "titre");
  champ(s.projet, "consigne_ecriture", "facon-d-ecrire");
  const pages = (s.projet.pages_du_livre ?? {}) as Record<string, Ligne & { texte?: Noeud[][] }>;
  champ(pages.titre ?? {}, "sousTitre", "page-titre.sous-titre");
  champ(pages.titre ?? {}, "ligne", "page-titre.ligne");
  if (pages.auteurs?.presente) {
    champ(pages.auteurs, "introduction", "page-auteurs.introduction");
    champ(pages.auteurs, "conclusion", "page-auteurs.conclusion");
  }
  for (const nom of ["commentLire", "fin"] as const) {
    for (const [i, ligne] of (pages[nom]?.texte ?? []).entries()) {
      const cle = `page-${nom === "fin" ? "fin" : "comment-lire"}.p${i + 1}`;
      if (ligne.filter((n) => n.text?.trim()).length < 2) {
        for (const n of ligne) if (n.text?.trim()) n.text = f(cle, n.text);
        continue;
      }
      const balise = enBalises(ligne, cle);
      const traduit = f(cle, balise);
      if (traduit !== balise) ligne.splice(0, ligne.length, ...depuisBalises(traduit, cle));
    }
  }
  const cases = (s.projet.couverture_cases ?? {}) as Record<string, Ligne>;
  for (const [k, c] of Object.entries(cases)) champ(c, "texte", `couverture.${k}`);
  // La préparation
  for (const k of ["univers", "personnages", "enjeu", "regles"]) champ(s.preparation, k, `preparation.${k}`);
  const feuille = s.preparation.feuille as { sections?: (Ligne & { compteurs?: Ligne[]; lignes?: unknown[] })[] } | undefined;
  for (const [i, sec] of (feuille?.sections ?? []).entries()) {
    champ(sec, "titre", `feuille.${i + 1}.titre`);
    for (const [j, c] of (sec.compteurs ?? []).entries()) champ(c, "nom", `feuille.${i + 1}.compteur${j + 1}`);
  }
  for (const [i, p] of s.tables.personnages.entries()) {
    champ(p, "nom", `personnage${i + 1}.nom`);
    const autres = p.autres_noms as string[];
    if (autres.length) p.autres_noms = f(`personnage${i + 1}.autres-noms`, autres.join(" | ")).split("|").map((x) => x.trim()).filter(Boolean);
    champ(p, "description", `personnage${i + 1}.description`);
  }
  for (const [i, o] of s.tables.objets.entries()) {
    champ(o, "nom", `objet${i + 1}.nom`);
    champ(o, "description", `objet${i + 1}.description`);
  }
  for (const [i, o] of s.tables.formules.entries()) champ(o, "texte", `formule${i + 1}`);
  // Le plan, dans l'ordre du récit, puis chaque scène
  const parRang = (a: Ligne, b: Ligne) => Number(a.rang) - Number(b.rang);
  for (const [i, p] of [...s.tables.parties].sort(parRang).entries()) {
    champ(p, "titre", `partie${i + 1}.titre`);
    champ(p, "description", `partie${i + 1}.description`);
    for (const [j, c] of s.tables.chapitres.filter((x) => x.partie_id === p.id).sort(parRang).entries()) {
      champ(c, "titre", `partie${i + 1}.chapitre${j + 1}.titre`);
      champ(c, "resume", `partie${i + 1}.chapitre${j + 1}.resume`);
    }
  }
  for (const sc of [...s.tables.scenes].sort((a, b) => Number(a.reference) - Number(b.reference))) {
    const ref = REF(sc.reference);
    champ(sc, "titre", `${ref}.titre`);
    champ(sc, "consigne", `${ref}.consigne`);
    const compte: Record<string, number> = {};
    for (const b of (sc.texte ?? []) as Noeud[]) {
      const type = b.type ?? "";
      const n = (compte[type] = (compte[type] ?? 0) + 1);
      if (type === "p" || type === "action" || type === "note") {
        const seul = b.children?.length === 1 ? b.children[0] : null;
        if (seul && typeof seul.text !== "string") throw new Error(`${ref}.${type}${n} : un texte qui ne se traduit pas.`);
        if (seul) {
          if (seul.text!.trim()) seul.text = f(`${ref}.${type}${n}`, seul.text!);
        } else {
          // Mis en forme : balisé d'un seul tenant
          const balise = enBalises(b.children ?? [], `${ref}.${type}${n}`);
          if (sansBalises(balise).trim()) {
            const traduit = f(`${ref}.${type}${n}`, balise);
            if (traduit !== balise) b.children = depuisBalises(traduit, `${ref}.${type}${n}`);
          }
        }
      } else if (type === "image") {
        if (b.alt?.trim()) b.alt = f(`${ref}.image${n}.alt`, b.alt);
        if (b.legende?.trim()) b.legende = f(`${ref}.image${n}.legende`, b.legende);
      } else if (type === "choix") {
        if (b.libelle?.trim()) b.libelle = f(`${ref}.choix${n}.libelle`, b.libelle);
        if (b.auto) continue;
        // La phrase écrite à la main : son texte, et {1}, {2}… à la place des renvois
        const renvois = (b.children ?? []).filter((c) => c.type === "renvoi");
        for (const [i, r] of renvois.entries()) if (r.libelle?.trim()) r.libelle = f(`${ref}.choix${n}.renvoi${i + 1}`, r.libelle);
        let k = 0;
        const phrase = (b.children ?? []).map((c) => (c.type === "renvoi" ? `{${(k += 1)}}` : (c.text ?? ""))).join("");
        const traduite = f(`${ref}.choix${n}.phrase`, phrase);
        if (traduite !== phrase) {
          const trouves = [...traduite.matchAll(/\{(\d+)\}/g)].map((m) => Number(m[1]));
          if ([...trouves].sort((x, y) => x - y).join() !== renvois.map((_, i) => i + 1).join()) throw new Error(`${ref}.choix${n}.phrase : il y faut chaque numéro, {1} à {${renvois.length}}, une fois.`);
          b.children = traduite.split(/(\{\d+\})/).map((m) => (/^\{\d+\}$/.test(m) ? renvois[Number(m.slice(1, -1)) - 1] : { text: m }));
        }
      } else if (type === "liaison" && b.libelle?.trim()) b.libelle = f(`${ref}.liaison${n}.libelle`, b.libelle);
    }
  }
}

const copie = <T>(o: T): T => structuredClone(o);

/** Les textes d'un livre, par leur clé, dans l'ordre. */
export function textesDe(s: Instantane): Record<string, string> {
  const t: Record<string, string> = {};
  parcourir(copie(s), (cle, texte) => {
    if (cle in t) throw new Error(`Deux textes portent la clé ${cle}.`);
    return (t[cle] = texte);
  });
  return t;
}

export const empreinteDe = (textes: Record<string, string>): string => createHash("sha256").update(JSON.stringify(textes)).digest("hex").slice(0, 32);

/** Les longueurs que la base accepte */
const LIMITES: [RegExp, number][] = [
  [/\.alt$/, 200], [/^facon-d-ecrire$/, 300], [/^objet\d+\.description$/, 120], [/^(objet|personnage)\d+\.nom$/, 60], [/^formule\d+$/, 140],
  [/(^titre$|\.titre$)/, 120], [/^partie\d+\.description$/, 300], [/\.autres-noms$/, 320], [/\.libelle$/, 200],
];
/** Ce qui ne va pas dans une traduction : une clé oubliée, une clé que le français n'a pas, une phrase sans ses numéros. */
export function defautsDe(s: Instantane, t: Traduction): string[] {
  const fr = Object.fromEntries(Object.entries(textesDe(s)).filter(([k]) => !sansSaConsigne(t, k)));
  const defauts: string[] = [];
  for (const k of Object.keys(fr)) if (!t.textes[k]?.trim()) defauts.push(`${k} : sans texte`);
  for (const k of Object.keys(t.textes)) if (!(k in fr)) defauts.push(`${k} : inconnue du français`);
  for (const [k, v] of Object.entries(fr)) {
    const numeros = (x: string) => [...x.matchAll(/\{\d+\}/g)].map((m) => m[0]).join();
    if (k.endsWith(".phrase") && t.textes[k] && numeros(v) !== numeros(t.textes[k])) defauts.push(`${k} : ses numéros ne sont pas ceux du français, dans leur ordre`);
    // Les balises d'un texte mis en forme : autant que le français, bien fermées
    const balises = (x: string) => [...x.matchAll(/<\/?[biu]>/g)].map((m) => m[0]).sort().join();
    if (/<[biu]>/.test(v) && t.textes[k]) {
      if (balises(v) !== balises(t.textes[k])) defauts.push(`${k} : ses balises ne sont pas celles du français`);
      else {
        try {
          depuisBalises(t.textes[k], k);
        } catch (e) {
          defauts.push((e as Error).message);
        }
      }
    }
    const limite = LIMITES.find(([motif]) => motif.test(k))?.[1];
    if (limite && (t.textes[k]?.length ?? 0) > limite) defauts.push(`${k} : plus de ${limite} caractères`);
    if (k.endsWith(".autres-noms") && (t.textes[k]?.split("|").length ?? 0) > 5) defauts.push(`${k} : plus de cinq noms`);
  }
  return defauts;
}

/** Pose une valeur à son chemin (« projet.mise_en_page », « tables.scenes.3.nouvelle_page »). */
function poser(s: Instantane, chemin: string, valeur: unknown): void {
  const morceaux = chemin.split("/");
  let o = s as unknown as Record<string, unknown>;
  for (const m of morceaux.slice(0, -1)) {
    if (o[m] === null || typeof o[m] !== "object") o[m] = {};
    o = o[m] as Record<string, unknown>;
  }
  o[morceaux.at(-1)!] = copie(valeur);
}

/** Le livre dans sa langue : la structure française, ses textes traduits, ses écarts et sa couverture. */
export function traduire(s: Instantane, t: Traduction): Instantane {
  const defauts = defautsDe(s, t);
  if (defauts.length) throw new Error(`Traduction incomplète (${t.langue}) :\n${defauts.slice(0, 20).join("\n")}`);
  const traduit = copie(s);
  parcourir(traduit, (cle) => (sansSaConsigne(t, cle) ? "" : t.textes[cle]));
  traduit.projet.langue = t.langue;
  for (const [chemin, v] of Object.entries(t.ecarts)) poser(traduit, chemin, v);
  if (t.couverture) {
    const image = traduit.images.find((i) => i.id === t.couverture!.image);
    if (!image) throw new Error("La couverture remplace une image que le livre n'a pas.");
    Object.assign(image, { fichier: t.couverture.fichier, largeur: t.couverture.largeur, hauteur: t.couverture.hauteur, format: t.couverture.format });
  }
  for (const [id, r] of Object.entries(t.images ?? {})) {
    const image = traduit.images.find((i) => i.id === id);
    if (!image) throw new Error(`Une image refaite (${r.fichier}) remplace une image que le livre n'a pas.`);
    Object.assign(image, r);
  }
  return traduit;
}

export const fichierDe = (dossier: string, langue: LangueTraduite) => resolve(dossier, "langues", `${langue}.json`);
export function lireTraduction(dossier: string, langue: LangueTraduite): Traduction {
  const chemin = fichierDe(dossier, langue);
  if (!existsSync(chemin)) throw new Error(`Pas de textes en ${langue} : ${chemin}`);
  return JSON.parse(readFileSync(chemin, "utf8")) as Traduction;
}
export const langueTraduite = (l: string): LangueTraduite | null => {
  const langue: string = l === "en" ? "en-GB" : l;
  return estLangueDuLivre(langue as LangueDuLivre) && (LANGUES_TRADUITES as readonly string[]).includes(langue) ? (langue as LangueTraduite) : null;
};

// ——— Le chemin inverse : un livre rechargé, aux identités nouvelles, rapporté au français ———

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Les lignes d'un livre dans un ordre qui ne dépend pas de leurs identités, pour le comparer à un autre chargement. */
function ranger(s: Instantane): Instantane {
  const r = copie(s);
  const rang = new Map<string, string>();
  const n = (x: unknown) => String(x ?? 0).padStart(4, "0");
  for (const p of r.tables.parties) rang.set(String(p.id), n(p.rang));
  for (const c of r.tables.chapitres) rang.set(String(c.id), `${rang.get(String(c.partie_id))}-${n(c.rang)}`);
  const cle: Record<string, (l: Ligne) => string> = {
    parties: (l) => rang.get(String(l.id))!, chapitres: (l) => rang.get(String(l.id))!, scenes: (l) => n(l.reference), personnages: (l) => n(l.rang),
  };
  for (const [t, f] of Object.entries(cle)) r.tables[t].sort((a, b) => f(a).localeCompare(f(b)));
  return r;
}

/** Les identités du second rapportées à celles du premier, lues à la même place dans les deux. */
function correspondances(fr: unknown, autre: unknown, m: Map<string, string>): void {
  if (typeof fr === "string" && typeof autre === "string") {
    if (UUID.test(fr) && UUID.test(autre)) m.set(autre, fr);
  } else if (Array.isArray(fr) && Array.isArray(autre)) fr.forEach((x, i) => correspondances(x, autre[i], m));
  else if (fr && autre && typeof fr === "object" && typeof autre === "object" && !Array.isArray(fr) && !Array.isArray(autre)) {
    for (const k of Object.keys(fr)) correspondances((fr as Ligne)[k], (autre as Ligne)[k], m);
  }
}

/** Ce qui diffère entre deux livres aux mêmes identités, par chemin ; un sous-arbre qui diffère de forme compte entier. */
export function differences(a: unknown, b: unknown, chemin = "", d: Record<string, unknown> = {}): Record<string, unknown> {
  if (JSON.stringify(a) === JSON.stringify(b)) return d;
  const objets = (x: unknown): x is Ligne => x !== null && typeof x === "object";
  if (objets(a) && objets(b) && Array.isArray(a) === Array.isArray(b) && (!Array.isArray(a) || (a as unknown as unknown[]).length === (b as unknown as unknown[]).length)) {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) differences(a[k], b[k], chemin ? `${chemin}/${k}` : k, d);
  } else d[chemin] = b ?? null;
  return d;
}

/** Un livre exporté de la base, aux identités de l'instantané français : prêt à lui être comparé. */
export function auxIdentitesDuFrancais(fr: Instantane, autre: Instantane): { fr: Instantane; autre: Instantane } {
  const f = ranger(fr);
  const a = ranger(autre);
  const m = new Map<string, string>();
  const sansImages = (s: Instantane) => ({ projet: s.projet, preparation: s.preparation, tables: s.tables });
  correspondances(sansImages(f), sansImages(a), m);
  const rapporte = JSON.parse(JSON.stringify(a).replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g, (x) => m.get(x) ?? x)) as Instantane;
  // Les objets dont les clés sont des identités (l'ordre des pages) se rangent par clé, pour se comparer
  const triees = (s: Instantane) => {
    const o = s.projet.ordre_pages as Ligne | null;
    if (o) s.projet.ordre_pages = Object.fromEntries(Object.entries(o).sort(([x], [y]) => x.localeCompare(y)));
    return s;
  };
  return { fr: triees(f), autre: triees(rapporte) };
}
