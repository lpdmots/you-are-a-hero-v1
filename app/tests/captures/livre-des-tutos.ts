import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { resolve } from "node:path";
import type { Locator, Page } from "@playwright/test";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  choixAuto, elevesDe, figure, recit, semerAttribution, semerBlocs, semerClasse, semerPartie, semerProjet, service, sql, type BlocSeme, type Compte,
} from "../parcours/outils";
import { hasard, melangeInitial, type PlanNumerote } from "../../src/domaine/numeros";
import { CLASSE, DESCRIPTION_DU_HEROS, ELEVES, ENJEU, HEROS, PROF, TITRE_DE_L_HISTOIRE, UNIVERS, type Partie, type PartieReliee, type Scene, type SceneReliee } from "./histoire-des-tutos";
import { adulteDuTuto, type Boite, L, selon, SITE, textes } from "./langue-des-tutos";

/**
 * Le livre des tutos 8 à 11 (« Le secret de la forêt bleue »), dans la langue de LANGUE (F16, lot 10) : l'adulte, le
 * projet semé en base avec ses images et son ordre, et la place d'un mot dans l'aperçu.
 *
 *   const { compte, base } = await adulteDuLivre(page);
 *   const { projet, ids } = await semerLeLivre(base, compte, HISTOIRE_A_RELIRE, { etat: "valide" });
 *   const apercu = suivreLApercu(page);            // avant d'ouvrir le Livre
 *   … await apercuPret(page);
 *   const place = await apercu.mot(COQUILLE);      // en points de la fenêtre, la page telle qu'elle est descendue
 *
 * D'autres options de semerLeLivre : « apres », ce que le tuto pose de plus sur le projet (etape, pages_du_livre…).
 * Plusieurs scripts à la fois : donner à chacun son --output, sinon ils s'effacent leurs traces.
 *
 * Les images viennent de V1/video/tuto-relire-livre/images/. Rien n'appelle une aide de l'IA.
 */
const IMAGES = resolve(__dirname, "../../../video/tuto-relire-livre/images");

/** La langue du livre (projets.langue) */
export const LANGUE_DU_LIVRE = selon({ fr: "fr", en: "en-GB", de: "de", es: "es", it: "it" });

/** L'adulte des tutos du Livre : aucune aide de l'IA proposée, les scènes voisines éteintes */
export async function adulteDuLivre(page: Page): Promise<{ compte: Compte; base: SupabaseClient }> {
  const { compte, base } = await adulteDuTuto(page, PROF);
  await base.from("enseignants").update({ reglages_ia: { proposer: false }, voisines: false }).eq("id", compte.id);
  await memeOrigine(page);
  return { compte, base };
}

/**
 * Hors du français, la page vient de onceuponaclassroom.localhost, mais le serveur local se connaît sous « localhost » : les
 * demandes du Livre (aperçu, PDF, ordre) y sont refusées (403), l'origine n'étant pas celle de leur adresse. On les envoie
 * sans leur origine, hors du navigateur, qui la remettrait. Un script qui retient une de ces demandes (page.route) la laisse partir par route.fallback(), pas continue().
 */
export async function memeOrigine(page: Page): Promise<void> {
  if (!SITE) return;
  await page.route(/\/livre\/[0-9a-f-]{36}\/(apercu|pdf|definitif|reordonner)$/, async (route) => {
    const entetes = await route.request().allHeaders();
    delete entetes.origin;
    await route.fulfill({ response: await route.fetch({ headers: entetes, timeout: 120_000 }) }).catch(() => undefined);
  });
}

/** Une image de la classe déposée dans le stockage, comme une image importée : son identité. */
export async function deposer(base: SupabaseClient, compte: Compte, projetId: string, nom: string): Promise<string> {
  const id = randomUUID();
  const octets = readFileSync(`${IMAGES}/${nom}.jpg`);
  const chemins = [`${compte.id}/${projetId}/${id}.jpg`, `${compte.id}/${projetId}/${id}-v.jpg`];
  for (const chemin of chemins) {
    const { error } = await service().storage.from("images").upload(chemin, octets, { contentType: "image/jpeg" });
    if (error) throw new Error(error.message);
  }
  const { error } = await base.from("images").insert({ id, projet_id: projetId, enseignant_id: compte.id, chemin: chemins[0], chemin_vignette: chemins[1], largeur: 1536, hauteur: 1024, format: "jpeg" });
  if (error) throw new Error(error.message);
  return id;
}

/**
 * Le livre entier en base : la classe, le projet dans la langue du livre, la Préparation, le plan, les textes (leur image
 * en tête, leurs choix, les fins), l'élève de chaque scène, le départ, l'ordre établi.
 * etat : celui de toutes les scènes ; largeur : celle de l'image en tête d'une scène, en % (100 par défaut) ;
 * apres : ce que le tuto pose de plus sur le projet (étapes déclarées, pages du livre…), avant que l'ordre s'établisse.
 */
export async function semerLeLivre(
  base: SupabaseClient, compte: Compte, histoire: (Partie | PartieReliee)[],
  { etat = "prete", largeur = () => 100, apres }: {
    etat?: "valide" | "prete";
    largeur?: (cle: string) => number;
    apres?: (livre: { projet: string; ids: Map<string, string> }) => Promise<Record<string, unknown> | void>;
  } = {},
): Promise<{ projet: string; classe: string; ids: Map<string, string> }> {
  const classe = await semerClasse(base, CLASSE, ELEVES);
  const projet = await semerProjet(base, compte, "classe", "choix", TITRE_DE_L_HISTOIRE, classe.id);
  const pose = await base.from("projets").update({ visuel_defaut: "foret", langue: LANGUE_DU_LIVRE }).eq("id", projet);
  if (pose.error) throw new Error(pose.error.message);
  await base.from("preparations").update({ univers: UNIVERS, enjeu: ENJEU }).eq("projet_id", projet);
  await base.from("personnages").insert({ projet_id: projet, enseignant_id: compte.id, nom: HEROS, heros: true, rang: 0, description: DESCRIPTION_DU_HEROS });
  const eleves = await elevesDe(base, classe.id);

  // Le plan : parties, chapitres, scènes, élèves
  const ids = new Map<string, string>();
  for (const partie of histoire) {
    const posee = await semerPartie(base, projet, partie.titre, partie.chapitres.map((c) => ({ titre: c.titre, scenes: c.scenes.map((s) => s.titre) })), partie.visuel);
    for (const [k, chapitre] of partie.chapitres.entries()) {
      const ch = posee.chapitres[k];
      await base.from("chapitres").update({ visuel_defaut: chapitre.visuel }).eq("id", ch.id);
      await semerAttribution(base, ch.id, chapitre.eleves.map((p) => ({ eleve: eleves[p].id })));
      chapitre.scenes.forEach((s, j) => ids.set(s.cle, ch.scenes[j]));
    }
  }
  // Les textes, avec leur image en tête, les choix, les fins
  const scenes = histoire.flatMap<Scene | SceneReliee>((p) => p.chapitres.flatMap<Scene | SceneReliee>((c) => c.scenes));
  const cible = (vers: string | null) => (vers ? ids.get(vers)! : null);
  for (const s of scenes) {
    const tete = s.image ? [figure(await deposer(base, compte, projet, s.image), largeur(s.cle))] : [];
    const blocs: BlocSeme[] = [...tete, ...s.texte.map((t) => recit(t)), ...(s.choix ?? []).map(([libelle, vers]) => choixAuto(libelle, cible(vers)))];
    await semerBlocs(base, ids.get(s.cle)!, blocs);
    await sql("update scenes set etat = $4, fin = $2, prise_par_eleve = $3, etat_le = now() - interval '2 days' where id = $1", [ids.get(s.cle), Boolean(s.fin), eleves[s.eleve].id, etat]);
  }
  const plus = await apres?.({ projet, ids });
  await base.from("projets").update({ depart_scene_id: ids.get("fete"), ...plus }).eq("id", projet);
  await etablirLOrdre(base, projet, histoire, ids);
  return { projet, classe: classe.id, ids };
}

/**
 * L'ordre du livre, établi une fois comme le fait l'application au premier choix écrit (assurerOrdre), sur un tirage fixé :
 * sans lui, la première correction l'établirait et renumérotait les passages. Le même dans toutes les langues.
 */
export async function etablirLOrdre(base: SupabaseClient, projet: string, histoire: (Partie | PartieReliee)[], ids: Map<string, string>): Promise<void> {
  const plan: PlanNumerote = {
    departSceneId: ids.get("fete")!,
    parties: histoire.map((p) => ({
      id: p.titre, groupeAvecPrecedente: false, ouvertureSceneId: null,
      chapitres: p.chapitres.map((c) => ({ horsLivre: false, scenes: c.scenes.map((x) => ({ id: ids.get(x.cle)!, horsLivre: false, rangLivre: null, numeroFixe: null })) })),
    })),
  };
  const scenes = histoire.flatMap<Scene | SceneReliee>((p) => p.chapitres.flatMap<Scene | SceneReliee>((c) => c.scenes));
  const fratries = scenes.filter((x) => x.choix).map((x) => x.choix!.flatMap(([, vers]: [string, string | null]) => (vers ? [ids.get(vers)!] : [])));
  const etabli = await base.rpc("etablir_ordre", { p_projet: projet, p_rangs: Object.fromEntries(melangeInitial(plan, fratries, hasard(8))) });
  if (etabli.error || etabli.data !== true) throw new Error(`ordre non établi : ${etabli.error?.message}`);
}

/** La colonne de l'adulte, et un de ses liens par le début de son nom (« Livre », suivi parfois d'un décompte) */
export const colonneDuProjet = (page: Page): Locator =>
  page.getByRole("navigation").filter({ has: page.getByRole("link", { name: L("Parties et chapitres") }) }).first();
export const commencePar = (francais: string): RegExp => new RegExp(`^\\s*(?:${textes(francais).join("|")})`);

// ——— L'aperçu du livre ———
/** L'aperçu montré et à jour : sa barre dit « 16 passages · 24 pages · … » */
export const apercuPret = (page: Page): Promise<void> => page.locator(".apercu__etat").filter({ hasText: / · \d+ \S+ · / }).first().waitFor({ timeout: 120_000 });

type ApercuRecu = { adresse: string; horsPagination: number; pages: number; pageDe: Record<string, number> };
type Glyphe = { u: string; x: number; y: number; l: number; h: number };
export type SuiviDeLApercu = {
  /**
   * La place d'un mot (ou d'une suite de mots d'une même ligne) dans l'aperçu, en points de la fenêtre : lue dans le PDF que
   * montre l'aperçu, puisqu'il est dessiné en image. scene : chercher depuis la page de ce passage (sinon dans tout le livre) ;
   * occurrence : la énième, la première par défaut. Refuse un mot coupé en fin de ligne.
   */
  mot: (mot: string, options?: { scene?: string; occurrence?: number }) => Promise<Boite>;
  /** Le texte d'une page du livre, pour une mise au point */
  textePage: (folio: number) => Promise<string>;
  dernier: () => ApercuRecu | null;
};

/** À poser avant d'ouvrir le Livre : chaque aperçu que le serveur compose est retenu, pour y mesurer un mot. */
export function suivreLApercu(page: Page): SuiviDeLApercu {
  let dernier: ApercuRecu | null = null;
  let lecteur: { adresse: string; p: Page } | null = null;
  page.on("response", (r) => {
    if (r.request().method() !== "POST" || !/\/livre\/[0-9a-f-]{36}\/apercu$/.test(new URL(r.url()).pathname)) return;
    void r.json().then((x: { ok: boolean; apercu?: ApercuRecu; erreur?: string }) => {
      if (x.ok && x.apercu) dernier = x.apercu;
      else console.warn(`aperçu refusé (${r.status()}) : ${x.erreur ?? ""}`);
    }).catch((e) => console.warn(`aperçu illisible (${r.status()}) : ${(e as Error).message}`));
  });

  /** Le PDF de l'aperçu ouvert par pdf.js dans une page à part, qui n'est jamais filmée */
  const ouvrir = async (a: ApercuRecu): Promise<Page> => {
    if (lecteur?.adresse === a.adresse) return lecteur.p;
    await lecteur?.p.context().close();
    const reponse = await page.request.get(a.adresse);
    if (!reponse.ok()) throw new Error(`PDF de l'aperçu illisible (${reponse.status()})`);
    const pdf = await reponse.body();
    const contexte = await page.context().browser()!.newContext();
    const p = await contexte.newPage();
    const fichiers = resolve(__dirname, "../../node_modules/pdfjs-dist/build");
    await p.route("http://pdf.local/**", (route) => {
      const chemin = new URL(route.request().url()).pathname;
      if (chemin === "/") return route.fulfill({ contentType: "text/html", body: "<body></body>" });
      if (chemin === "/livre.pdf") return route.fulfill({ contentType: "application/pdf", body: pdf });
      return route.fulfill({ contentType: "text/javascript", body: readFileSync(resolve(fichiers, chemin.slice(1))) });
    });
    await p.goto("http://pdf.local/");
    await p.evaluate(`(async () => {
      const pdfjs = await import("http://pdf.local/pdf.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = "http://pdf.local/pdf.worker.mjs";
      window.doc = await pdfjs.getDocument({ url: "http://pdf.local/livre.pdf" }).promise;
      window.OPS = pdfjs.OPS;
    })()`);
    lecteur = { adresse: a.adresse, p };
    return p;
  };

  /** Les lettres d'une page, dans l'ordre où elles sont écrites ; leur place en fraction de la page */
  const glyphes = async (a: ApercuRecu, folio: number): Promise<Glyphe[]> => {
    const p = await ouvrir(a);
    return (await p.evaluate(`(async () => {
      const page = await window.doc.getPage(${a.horsPagination + folio});
      const vue = page.getViewport({ scale: 1 });
      const { fnArray, argsArray } = await page.getOperatorList();
      const O = window.OPS;
      const mul = (m, n) => [m[0]*n[0]+m[2]*n[1], m[1]*n[0]+m[3]*n[1], m[0]*n[2]+m[2]*n[3], m[1]*n[2]+m[3]*n[3], m[0]*n[4]+m[2]*n[5]+m[4], m[1]*n[4]+m[3]*n[5]+m[5]];
      let e = { m: vue.transform.slice(), taille: 0, espC: 0, espM: 0, hauteur: 0, interligne: 0, echelle: 1 };
      const pile = [];
      let tm = [1,0,0,1,0,0], lm = tm.slice();
      const lettres = [];
      const suivre = (x, y) => { lm = mul(lm, [1,0,0,1,x,y]); tm = lm.slice(); };
      const montrer = (liste) => {
        for (const g of liste) {
          if (g === null) continue;
          if (typeof g === "number") { tm = mul(tm, [1,0,0,1,-g/1000*e.taille*e.echelle,0]); continue; }
          const l = g.width/1000*e.taille;
          const m = mul(e.m, tm);
          const pt = (x, y) => [m[0]*x+m[2]*y+m[4], m[1]*x+m[3]*y+m[5]];
          const [x0, y0] = pt(0, e.hauteur + e.taille*0.78), [x1, y1] = pt(l*e.echelle, e.hauteur - e.taille*0.24);
          if (g.unicode && g.unicode.trim()) lettres.push({ u: g.unicode, x: Math.min(x0,x1)/vue.width, y: Math.min(y0,y1)/vue.height, l: Math.abs(x1-x0)/vue.width, h: Math.abs(y1-y0)/vue.height });
          tm = mul(tm, [1,0,0,1,(l + e.espC + (g.isSpace ? e.espM : 0))*e.echelle,0]);
        }
      };
      fnArray.forEach((f, i) => {
        const x = argsArray[i];
        if (f === O.save) pile.push({ ...e, m: e.m.slice() });
        else if (f === O.restore) { if (pile.length) e = pile.pop(); }
        else if (f === O.transform) e.m = mul(e.m, x);
        else if (f === O.paintFormXObjectBegin) { pile.push({ ...e, m: e.m.slice() }); if (x[0]) e.m = mul(e.m, x[0]); }
        else if (f === O.paintFormXObjectEnd) { if (pile.length) e = pile.pop(); }
        else if (f === O.beginText) { tm = [1,0,0,1,0,0]; lm = tm.slice(); }
        else if (f === O.setFont) e.taille = x[1];
        else if (f === O.setCharSpacing) e.espC = x[0];
        else if (f === O.setWordSpacing) e.espM = x[0];
        else if (f === O.setHScale) e.echelle = x[0]/100;
        else if (f === O.setTextRise) e.hauteur = x[0];
        else if (f === O.setLeading) e.interligne = -x[0];
        else if (f === O.setTextMatrix) { lm = Array.from(x.length === 1 ? x[0] : x); tm = lm.slice(); }
        else if (f === O.moveText) suivre(x[0], x[1]);
        else if (f === O.setLeadingMoveText) { e.interligne = x[1]; suivre(x[0], x[1]); }
        else if (f === O.nextLine) suivre(0, e.interligne);
        else if (f === O.showText || f === O.showSpacedText) montrer(x[0]);
        else if (f === O.nextLineShowText) { suivre(0, e.interligne); montrer(x[0]); }
      });
      return lettres;
    })()`)) as Glyphe[];
  };

  /** La réponse de l'aperçu est parfois lue juste après que l'écran le montre */
  const recu = async (): Promise<ApercuRecu> => {
    for (let i = 0; i < 20 && !dernier; i++) await page.waitForTimeout(250);
    if (!dernier) throw new Error("Aucun aperçu reçu : suivreLApercu se pose avant d'ouvrir le Livre.");
    return dernier;
  };

  return {
    dernier: () => dernier,
    textePage: async (folio) => (await glyphes(await recu(), folio)).map((g) => g.u).join(""),
    mot: async (mot, { scene, occurrence = 1 } = {}) => {
      const a = await recu();
      const cherche = mot.replace(/\s+/g, "");
      let reste = occurrence;
      for (let folio = scene ? a.pageDe[scene] : 1; folio <= a.pages; folio++) {
        const lettres = await glyphes(a, folio);
        // une ligature (« fi ») compte pour plusieurs lettres : chaque lettre garde le rang de son glyphe
        const texte = lettres.map((g) => g.u).join("");
        const rangs = lettres.flatMap((g, k) => [...Array(g.u.length)].map(() => k));
        for (let i = texte.indexOf(cherche); i >= 0; i = texte.indexOf(cherche, i + 1)) {
          if (--reste) continue;
          const les = lettres.slice(rangs[i], rangs[i + cherche.length - 1] + 1);
          if (Math.max(...les.map((g) => g.y)) - Math.min(...les.map((g) => g.y)) > 0.01) throw new Error(`« ${mot} » est coupé en fin de ligne, page ${folio} de l'aperçu`);
          const feuille = await page.locator(`.apercu__page[data-folio="${folio}"]`).boundingBox();
          if (!feuille) throw new Error(`« ${mot} » : la page ${folio} n'est pas à l'écran`);
          const x = Math.min(...les.map((g) => g.x)), y = Math.min(...les.map((g) => g.y));
          const l = Math.max(...les.map((g) => g.x + g.l)) - x, h = Math.max(...les.map((g) => g.y + g.h)) - y;
          return { x: Math.round(feuille.x + x * feuille.width), y: Math.round(feuille.y + y * feuille.height), l: Math.round(l * feuille.width), h: Math.round(h * feuille.height) };
        }
      }
      throw new Error(`« ${mot} » introuvable dans l'aperçu`);
    },
  };
}

/** La place d'un mot dans un élément de la page (sa première occurrence), en points de la fenêtre. */
export async function boiteDuMot(page: Page, conteneur: string, mot: string): Promise<Boite | null> {
  return page.evaluate(
    ([sel, m]) => {
      const racine = document.querySelector(sel);
      if (!racine) return null;
      const parcours = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
      for (let t = parcours.nextNode(); t; t = parcours.nextNode()) {
        const i = (t.nodeValue ?? "").indexOf(m);
        if (i < 0) continue;
        const r = document.createRange();
        r.setStart(t, i);
        r.setEnd(t, i + m.length);
        const b = r.getBoundingClientRect();
        return { x: Math.round(b.x), y: Math.round(b.y), l: Math.round(b.width), h: Math.round(b.height) };
      }
      return null;
    },
    [conteneur, mot] as const,
  );
}
