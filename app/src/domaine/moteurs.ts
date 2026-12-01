import { adresseDansLaLangue, soeursDeLaPage, type Sites } from "@/langues/adresses";
import { LANGUES, type Langue } from "@/langues/langues";
import { ADRESSE_DE_L_AUTEUR_SEUL, DATE_DE_L_AUTEUR_SEUL } from "./auteur-seul";
import { DATE_DU_GUIDE } from "./guide";
import { ADRESSE_DU_GUIDE, APPLICATION, languesDeLaPage, pagesDesRobots, PAGES_PUBLIQUES, RESSOURCES_PUBLIQUES, ROBOTS_DES_IA } from "./pages-publiques";
import { ADRESSE_DES_PROFESSEURS, DATE_DES_PROFESSEURS } from "./professeurs";
import { ADRESSE_DES_RESSOURCES, DATE_DES_RESSOURCES, dateDesRessources } from "./ressources";
import { AIDE_MISE_A_JOUR_LE, aideMiseAJourLe } from "./tutos";

/**
 * Ce que le plan du site et `robots.txt` disent de chaque page (F14-AC45 ; F16.8) : la même règle pour les deux sites,
 * le français (`app/sitemap.ts`, `app/robots.ts`) et celui des langues.
 */

/** Les langues du domaine des langues */
export const LANGUES_DU_DOMAINE = LANGUES.filter((l): l is Exclude<Langue, "fr"> => l !== "fr");

/** Les sœurs d'une page : seulement les langues où elle se montre aux moteurs (F16, lot 8) */
export function soeursMontrees(page: string, sites: Sites): Record<string, string> {
  const toutes = soeursDeLaPage(page, sites);
  const langues = languesDeLaPage(page);
  return Object.fromEntries(Object.entries(toutes).filter(([l]) => (l === "x-default" ? langues.includes("en") : langues.includes(l as Langue))));
}

const DATES: Record<string, string> = {
  [ADRESSE_DU_GUIDE]: DATE_DU_GUIDE,
  [ADRESSE_DES_RESSOURCES]: DATE_DES_RESSOURCES,
  // L'« Aide » date de ses tutos vidéo (F14-AC64)
  "/aide": AIDE_MISE_A_JOUR_LE,
  [ADRESSE_DE_L_AUTEUR_SEUL]: DATE_DE_L_AUTEUR_SEUL,
  [ADRESSE_DES_PROFESSEURS]: DATE_DES_PROFESSEURS,
};

export type LigneDuPlan = { page: string; changeFrequency: "weekly" | "monthly"; priority: number; lastModified?: string };

/** Le plan : les pages publiques, dans l'ordre. Le guide donne sa date de mise à jour, le seul champ que Google lit. */
export const LIGNES_DU_PLAN: readonly LigneDuPlan[] = PAGES_PUBLIQUES.map((page) => ({
  page,
  changeFrequency: page === "/" || page === "/bibliotheque" ? "weekly" : "monthly",
  // L'auteur seul (F14-AC76) et les professeurs de langue (F16.8), pages de second rang : entre les pages de contenu et les textes légaux
  priority:
    page === ADRESSE_DE_L_AUTEUR_SEUL || page === ADRESSE_DES_PROFESSEURS ? 0.5 : page === "/" ? 1 : page === "/aide" || page === "/bibliotheque" || page === ADRESSE_DU_GUIDE || page === ADRESSE_DES_RESSOURCES ? 0.8 : 0.3,
  ...(DATES[page] ? { lastModified: DATES[page] } : {}),
}));

const xml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** Le plan du domaine des langues, chaque page avec ses sœurs (`xhtml:link`), dans la forme de celui du site français. */
export function planDesLangues(sites: Sites): string {
  const lignes = LANGUES_DU_DOMAINE.flatMap((langue) =>
    LIGNES_DU_PLAN.filter((l) => languesDeLaPage(l.page).includes(langue)).map((l) =>
      [
        "<url>",
        `<loc>${xml(adresseDansLaLangue(langue, l.page, sites))}</loc>`,
        ...Object.entries(soeursMontrees(l.page, sites)).map(([balise, adresse]) => `<xhtml:link rel="alternate" hreflang="${balise}" href="${xml(adresse)}" />`),
        ...(l.lastModified ? [`<lastmod>${l.page === ADRESSE_DES_RESSOURCES ? dateDesRessources(langue) : l.page === "/aide" ? aideMiseAJourLe(langue) : l.lastModified}</lastmod>`] : []),
        `<changefreq>${l.changeFrequency}</changefreq>`,
        `<priority>${l.priority}</priority>`,
        "</url>",
      ].join("\n"),
    ),
  );
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">', ...lignes, "</urlset>", ""].join("\n");
}

/** `robots.txt` du domaine des langues : l'application fermée, les robots des IA sur les pages publiques de ses langues. */
export function robotsDesLangues(sites: Sites): string {
  const llms = LANGUES_DU_DOMAINE.map((l) => `${l === "en" ? "" : `/${l}`}/llms.txt`);
  return [
    "User-Agent: *",
    "Allow: /",
    "Allow: /images/accueil/",
    "Allow: /images/publie/",
    ...APPLICATION.map((a) => `Disallow: ${a}`),
    "",
    ...ROBOTS_DES_IA.map((r) => `User-Agent: ${r}`),
    ...[...pagesDesRobots(LANGUES_DU_DOMAINE), ...new Set([...RESSOURCES_PUBLIQUES, ...llms])].map((a) => `Allow: ${a}`),
    "Disallow: /",
    "",
    `Sitemap: ${sites.langues}/sitemap.xml`,
    "",
  ].join("\n");
}
