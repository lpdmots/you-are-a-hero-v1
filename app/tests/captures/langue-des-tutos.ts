import { randomBytes, randomUUID } from "node:crypto";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { BrowserContextOptions, Locator, Page } from "@playwright/test";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createTranslator } from "next-intl";
import { CATALOGUES } from "@/langues/catalogues";
import { cheminDansLaLangue } from "@/langues/adresses";
import type { Langue } from "@/langues/langues";
import { aller, baseDe, masquerAides, retenirCompte, service, type Compte } from "../parcours/outils";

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
  const donnees = JSON.stringify({ largeur: 1440, hauteur: 810, densite: 2, ...(LANGUE === "fr" ? {} : { langue: LANGUE, version: Date.now() }), ecrans }, null, 2);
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
      const motif = /(?:https?:\/\/)?(?:onceuponaclassroom\.)?localhost:(?:3100|3101|4840)/g;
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
