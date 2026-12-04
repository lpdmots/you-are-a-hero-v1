import type { MetadataRoute } from "next";
import { LIGNES_DU_PLAN, soeursMontrees } from "@/domaine/moteurs";
import { languesDeLaPage } from "@/domaine/pages-publiques";
import { languesOuvertes } from "@/langues/adresses";
import { adresseDuSite } from "@/serveur/env";
import { lesDeuxSites } from "@/serveur/langues";

/**
 * Le plan du site français (F14-AC45) : les pages publiques, à l'adresse du site, et elles seules ; une fois les langues
 * ouvertes, chacune avec ses sœurs (F16-AC05). Le domaine des langues a le sien (`[langue]/moteurs/plan-du-site`).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = adresseDuSite();
  return LIGNES_DU_PLAN.map(({ page, ...ligne }) => ({
    url: `${site}${page === "/" ? "" : page}`,
    ...(languesOuvertes() && languesDeLaPage(page).length > 1 ? { alternates: { languages: soeursMontrees(page, lesDeuxSites()) } } : {}),
    ...ligne,
  }));
}
