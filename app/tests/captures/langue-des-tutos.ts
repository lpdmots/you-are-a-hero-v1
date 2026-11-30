import { randomBytes, randomUUID } from "node:crypto";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { BrowserContextOptions, Locator, Page } from "@playwright/test";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createTranslator } from "next-intl";
import { CATALOGUES } from "@/langues/catalogues";
import { cheminDansLaLangue } from "@/langues/adresses";
import type { Langue } from "@/langues/langues";
import { aller, baseDe, identifiantLibre, masquerAides, retenirCompte, service, type Compte } from "../parcours/outils";

/**
 * Les captures des tutos dans chaque langue (F16, lot 10) : un seul script par tuto, joué dans la langue de
 * LANGUE (le français par défaut, qui ne change pas).
 *   LANGUE=de npx playwright test --config playwright.local.config.ts tuto-acces-eleves
 *
 * Le script garde les libellés français qu'il cherche à l'écran : L("Créer la classe") les rend dans la langue,
 * par les catalogues. Ce que l'enseignant et les élèves inventent (classe, prénoms, textes) est donné par langue.
 */
export const LANGUE = (process.env.LANGUE ?? "fr") as Langue;
if (!(LANGUE in CATALOGUES)) throw new Error(`Langue inconnue : ${LANGUE}`);

const PORT = process.env.PORT_CAPTURES ?? "4840";
/** Le site de la langue, en local ; undefined en français : l'adresse de la configuration */
export const SITE = LANGUE === "fr" ? undefined : `http://onceuponaclassroom.localhost:${PORT}`;
/** Le domaine que lira l'enseignant, à la place de l'adresse locale */
export const DOMAINE = LANGUE === "fr" ? "iletaituneclasse.com" : "onceuponaclassroom.com";

const REGIONS: Record<Langue, { locale: string; fuseau: string }> = {
  fr: { locale: "fr-FR", fuseau: "Europe/Paris" },
  en: { locale: "en-GB", fuseau: "Europe/London" },
  de: { locale: "de-DE", fuseau: "Europe/Berlin" },
  es: { locale: "es-ES", fuseau: "Europe/Madrid" },
  it: { locale: "it-IT", fuseau: "Europe/Rome" },
};

/** L'écran des captures : 1440 × 810, au double de la densité, à l'heure et dans la langue du pays */
export const ECRAN = {
  viewport: { width: 1440, height: 810 },
  deviceScaleFactor: 2,
  locale: REGIONS[LANGUE].locale,
  timezoneId: REGIONS[LANGUE].fuseau,
  ...(SITE ? { baseURL: SITE } : {}),
} satisfies BrowserContextOptions;

/** Le dossier des captures d'une vidéo dans la langue (français : le dossier de la vidéo) */
export function dossierDesCaptures(video: string): string {
  const d = resolve(__dirname, "../../../video", LANGUE === "fr" ? `${video}/captures` : `langues/${LANGUE}/${video}/captures`);
  rmSync(d, { recursive: true, force: true });
  mkdirSync(d, { recursive: true });
  return d;
}

/** boites.json et boites.js, la place de ce que la vidéo vise ; version : le navigateur relit les captures refaites */
export function ecrireBoites(dossier: string, script: string, ecrans: Record<string, unknown>): void {
  const donnees = JSON.stringify({ largeur: 1440, hauteur: 810, densite: 2, ...(LANGUE === "fr" ? {} : { langue: LANGUE }), version: Date.now(), ecrans }, null, 2);
  writeFileSync(`${dossier}/boites.json`, donnees);
  writeFileSync(`${dossier}/boites.js`, `// Écrit par app/tests/captures/${script} — ne pas modifier\nwindow.BOITES = ${donnees};\n`);
}

/** Ce qui change d'une langue à l'autre dans une vidéo : les données inventées */
export const selon = <T>(donnees: Record<Langue, T>): T => donnees[LANGUE];

// ——— Les libellés de l'écran ———
const cles = new Map<string, string[]>();
(function parcourir(noeud: unknown, chemin: string) {
  if (typeof noeud === "string") cles.set(noeud, [...(cles.get(noeud) ?? []), chemin]);
  else if (noeud && typeof noeud === "object") for (const [k, v] of Object.entries(noeud)) parcourir(v, chemin ? `${chemin}.${k}` : k);
})(CATALOGUES.fr, "");
const t = createTranslator({ locale: LANGUE, messages: CATALOGUES[LANGUE] }) as unknown as (cle: string, valeurs?: Record<string, unknown>) => string;
const brut = (chemin: string): string => chemin.split(".").reduce<unknown>((n, k) => (n as Record<string, unknown>)[k], CATALOGUES[LANGUE]) as string;
const echapper = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Les traductions d'un texte français du catalogue (plusieurs, quand deux écrans le disent autrement) */
export function textes(francais: string, valeurs?: Record<string, unknown>): string[] {
  const chemins = cles.get(francais);
  if (!chemins) throw new Error(`Aucun texte du catalogue : « ${francais} »`);
  return [...new Set(chemins.map((c) => (valeurs ? t(c, valeurs) : brut(c).replace(/<[^>]+>/g, "").replace(/''/g, "'"))))];
}
/** Un libellé exact dans la langue de la capture, pour getByRole({ name }), getByLabel, getByText */
export const L = (francais: string, valeurs?: Record<string, unknown>): RegExp => new RegExp(`^\\s*(?:${textes(francais, valeurs).map(echapper).join("|")})\\s*$`);
/** Le même, n'importe où dans le texte */
export const L_dans = (francais: string, valeurs?: Record<string, unknown>): RegExp => new RegExp(textes(francais, valeurs).map(echapper).join("|"));
/** L'un ou l'autre de plusieurs libellés */
export const L_ou = (...francais: string[]): RegExp => new RegExp(`^\\s*(?:${francais.flatMap((f) => textes(f)).map(echapper).join("|")})\\s*$`);

/** Une page dont l'adresse a ses mots dans la langue (« /classe » → « /class », « /de/klasse ») */
export const adresse = (interne: string): string => (LANGUE === "fr" ? interne : cheminDansLaLangue(LANGUE, interne));

/** L'adresse du serveur d'essai devient celle du site, dans les textes et les champs de l'écran */
export async function remplacerAdresse(page: Page): Promise<void> {
  await page.evaluate(
    ({ domaine }) => {
      const motif = /(?:https?:\/\/)?(?:onceuponaclassroom\.)?localhost:(?:3100|3101|3102|4840)/g;
      const parcours = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = parcours.nextNode(); n; n = parcours.nextNode()) if (n.nodeValue?.includes("localhost:")) n.nodeValue = n.nodeValue.replace(motif, (m) => (m.startsWith("http") ? `https://${domaine}` : domaine));
      document.querySelectorAll<HTMLInputElement>("input").forEach((i) => {
        if (i.value.includes("localhost:")) i.value = i.value.replace(motif, (m) => (m.startsWith("http") ? `https://${domaine}` : domaine));
      });
      document.querySelectorAll("nextjs-portal").forEach((e) => e.remove());
    },
    { domaine: DOMAINE },
  );
}

/** Un adulte né dans la langue, entré dans l'application, ses écrans d'aide masqués (comme adultePret) */
export async function adulteDuTuto(page: Page, nom: string): Promise<{ compte: Compte; base: SupabaseClient }> {
  const courriel = `parcours-${randomUUID()}@exemple.test`;
  const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
  const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, ...(LANGUE === "fr" ? {} : { user_metadata: { langue: LANGUE } }) });
  if (error || !data.user) throw new Error(error?.message);
  await retenirCompte(courriel);
  const compte = { id: data.user.id, courriel, motDePasse };
  const base = await baseDe(compte);
  await base.from("enseignants").update({ nom_affiche: nom, ...(LANGUE === "fr" ? {} : { papier: "a4" }) }).eq("id", compte.id);
  await masquerAides(base, compte);
  // l'invitation à la vidéo des aides de l'IA, dans la colonne, n'est le sujet d'aucun tuto
  const { data: vues } = await base.from("enseignants").select("aides_masquees").eq("id", compte.id).single();
  await base.from("enseignants").update({ aides_masquees: [...((vues?.aides_masquees as string[] | null) ?? []), "video-ia"] }).eq("id", compte.id);
  await aller(page, adresse("/entree"));
  await page.getByLabel(L("Adresse électronique")).fill(courriel);
  await page.getByLabel(L("Mot de passe")).fill(motDePasse);
  await page.getByRole("button", { name: L("Entrer") }).click();
  await page.waitForURL(/\/projets$/, { timeout: 60_000 });
  return { compte, base };
}

/** La place d'un élément à l'écran */
export type Boite = { x: number; y: number; l: number; h: number };
export async function boite(cible: Locator): Promise<Boite> {
  const b = await cible.boundingBox();
  if (!b) throw new Error("Élément hors de l'écran.");
  return { x: Math.round(b.x), y: Math.round(b.y), l: Math.round(b.width), h: Math.round(b.height) };
}

// ——— Une classe créée par l'écran, ses vrais codes, ses postes (tutos 6 et 7) : creerClasse, inscrire, lireCodes, ouvrirLaClasse et taperCode dans la langue ———
export type ClasseDuTuto = { id: string; identifiant: string; motDePasse: string };
/** Crée la classe par l'écran et relit ses informations de connexion (un identifiant libre, comme creerClasse) */
export async function creerClasseDuTuto(page: Page, nom: string): Promise<ClasseDuTuto> {
  await aller(page, "/classes");
  await page.getByRole("button", { name: L_ou("Nouvelle classe", "Créer ma classe") }).first().click();
  await page.getByLabel(L("Nom de la classe")).fill(nom);
  await page.getByLabel(L("Identifiant")).fill(identifiantLibre());
  await page.getByRole("button", { name: L("Créer la classe") }).click();
  await page.waitForURL(/\/classes\/[0-9a-f-]{36}/);
  await page.getByRole("heading", { level: 1, name: nom }).waitFor();
  const id = page.url().match(/\/classes\/([0-9a-f-]{36})/)![1];
  const fiche = page.getByRole("region", { name: L("Pour ouvrir la classe sur un ordinateur") });
  const identifiant = (await fiche.locator("dd").nth(1).innerText()).trim();
  await fiche.getByRole("button", { name: L("Afficher le mot de passe") }).click();
  await fiche.getByRole("button", { name: L("Masquer le mot de passe") }).waitFor();
  const motDePasse = (await fiche.locator("dd").nth(2).locator("span").first().innerText()).trim();
  return { id, identifiant, motDePasse };
}
/** Inscrit des élèves, un prénom par ligne */
export async function inscrireDuTuto(page: Page, classe: string, prenoms: string[]): Promise<void> {
  await aller(page, `/classes/${classe}/inscrire`);
  for (const [i, p] of prenoms.entries()) await page.getByLabel(L("Prénom, ligne {n}", { n: i + 1 })).fill(p);
  await page.getByRole("button", { name: L("Continuer") }).last().click();
  await page.getByRole("button", { name: L("Inscrire {n, plural, one {# élève} other {# élèves}}", { n: prenoms.length }) }).click();
  await page.waitForURL(new RegExp(`/classes/${classe}(\\?|$)`));
  await page.getByRole("region", { name: L("Élèves") }).waitFor();
}
/** Les codes de la classe : prénom → code */
export async function codesDuTuto(page: Page, classe: string): Promise<Record<string, string>> {
  await aller(page, `/classes/${classe}`);
  await page.getByRole("button", { name: L("Afficher les codes") }).click();
  await page.getByRole("button", { name: L("Masquer les codes") }).waitFor();
  const lignes = page.getByRole("region", { name: L("Élèves") }).getByRole("listitem");
  await lignes.first().filter({ hasText: /\d{4}/ }).waitFor();
  const codes: Record<string, string> = {};
  for (const ligne of await lignes.all()) codes[(await ligne.locator("b").innerText()).trim()] = (await ligne.innerText()).match(/\d{4}/)?.[0] ?? "";
  return codes;
}
/** Un élève entre dans la classe, sur son ordinateur */
export async function entrerDuTuto(page: Page, classe: ClasseDuTuto, prenom: string, code: string): Promise<void> {
  await aller(page, adresse("/classe"));
  await page.getByLabel(L("Écris l’identifiant de la classe")).fill(classe.identifiant);
  await page.getByLabel(L("Écris le mot de passe de la classe")).fill(classe.motDePasse);
  await page.getByRole("button", { name: L("Entrer") }).click();
  await page.getByRole("button", { name: prenom, exact: true }).click();
  await page.getByLabel(L("Chiffre {n}", { n: 1 })).pressSequentially(code);
  await page.waitForURL(/\/travail$/);
  await page.locator("html[data-pret]").waitFor();
}

/**
 * Les lignes qu'occupe à l'écran un morceau de texte (du caractère debut à fin), une boîte par ligne, de haut en bas :
 * ce que la vidéo dévoile frappe après frappe. Un champ se mesure sur un double invisible, une copie par un Range.
 */
export async function lignesDuTexte(cible: Locator, debut = 0, fin = Infinity): Promise<Boite[]> {
  return cible.evaluate(
    (e, [a, z]) => {
      let racine: HTMLElement = e as HTMLElement;
      let double: HTMLElement | null = null;
      let descendu = 0;
      if (e instanceof HTMLTextAreaElement || e instanceof HTMLInputElement) {
        const s = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        double = document.createElement("div");
        const reprises = ["fontFamily", "fontSize", "fontWeight", "fontStyle", "lineHeight", "letterSpacing", "wordSpacing", "boxSizing", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth"] as const;
        for (const p of reprises) double.style[p] = s[p];
        double.style.cssText += `;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;visibility:hidden;border-style:solid;${e instanceof HTMLTextAreaElement ? "white-space:pre-wrap;overflow-wrap:break-word" : "white-space:pre"}`;
        double.textContent = e.value;
        document.body.append(double);
        // un champ d'une ligne centre son texte dans sa hauteur
        if (e instanceof HTMLInputElement) double.style.top = `${r.top + (r.height - double.getBoundingClientRect().height) / 2}px`;
        else descendu = e.scrollTop;
        racine = double;
      }
      const lignes: { x: number; y: number; l: number; h: number }[] = [];
      let vu = 0;
      const parcours = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
      for (let n = parcours.nextNode(); n; n = parcours.nextNode()) {
        const texte = n.nodeValue ?? "";
        for (let i = 0; i < texte.length; i++) {
          const rang = vu + i;
          if (rang < a || rang >= z) continue;
          const q = document.createRange();
          q.setStart(n, i);
          q.setEnd(n, i + 1);
          const b = q.getBoundingClientRect();
          if (!b.width) continue;
          const l = lignes.at(-1);
          // l'espace où la ligne passe n'ouvre pas de ligne
          if (/\s/.test(texte[i]) && !(l && Math.abs(l.y - b.y) < b.height / 2)) continue;
          if (l && Math.abs(l.y - b.y) < b.height / 2) l.l = Math.max(l.l, b.right - l.x);
          else lignes.push({ x: b.x, y: b.y, l: b.width, h: b.height });
        }
        vu += texte.length;
      }
      double?.remove();
      return lignes.map((l) => ({ x: Math.floor(l.x), y: Math.floor(l.y - descendu), l: Math.ceil(l.l) + 1, h: Math.ceil(l.h) }));
    },
    [debut, fin === Infinity ? 1e9 : fin] as const,
  );
}
