import "server-only";
import type { Metadata } from "next";
import { adresseDansLaLangue, cheminDansLaLangue, estHoteDesLangues, languesOuvertes, siteDesLangues, soeursDeLaPage, type Sites } from "@/langues/adresses";
import { langueOuSource, type Langue } from "@/langues/langues";
import { adresseDuSite } from "./env";

/** Les deux sites (F16.2) : le français, et celui des autres langues (`ADRESSE_SITE_LANGUES` s'il est dit). */
export function lesDeuxSites(): Sites {
  const fr = adresseDuSite();
  return { fr, langues: process.env.ADRESSE_SITE_LANGUES?.replace(/\/$/, "") ?? siteDesLangues(fr) };
}

/**
 * L'adresse canonique d'une page publique et ses sœurs dans les cinq langues (F16-AC05). Tant que les langues
 * ne sont pas ouvertes, l'adresse canonique seule, comme avant.
 */
export function adressesDeLaPage(langue: Langue, interne: string): NonNullable<Metadata["alternates"]> {
  if (!languesOuvertes()) return { canonical: interne };
  const sites = lesDeuxSites();
  return { canonical: adresseDansLaLangue(langue, interne, sites), languages: soeursDeLaPage(interne, sites) };
}

/** Les réglages d'une page publique, son adresse canonique accompagnée de ses sœurs (`generateMetadata`). */
export async function avecSesSoeurs(metadata: Metadata, params: Promise<{ langue: string }>): Promise<Metadata> {
  const canonique = metadata.alternates?.canonical;
  if (typeof canonique !== "string") return metadata;
  return { ...metadata, alternates: adressesDeLaPage(langueOuSource((await params).langue), canonique) };
}

/**
 * L'adresse du site pour les liens d'une requête (courriels, retour de Google) : le domaine des langues pour une
 * requête qui y est arrivée, une fois les langues ouvertes ; le site français sinon, comme avant.
 */
export function siteDeLaRequete(hote: string | null): string {
  if (languesOuvertes() && estHoteDesLangues(hote)) return lesDeuxSites().langues;
  return adresseDuSite(hote);
}

/**
 * L'adresse que tapent les élèves (F16-AC04), dans la langue de leur classe : `onceuponaclassroom.com/de/klasse`
 * pour une classe allemande, `iletaituneclasse.com/classe` pour une française ; sans `https://`, telle qu'elle
 * s'imprime sur l'affiche. Tant que les langues ne sont pas ouvertes, l'adresse française, seule servie.
 */
export function adresseDeLaClasse(langue: Langue, hote: string | null): string {
  // En local, le domaine des langues se tire du port du serveur, quel que soit le nom d'hôte demandé
  const port = /:(\d+)$/.exec(hote ?? "")?.[1];
  const fr = adresseDuSite(estHoteDesLangues(hote) ? `localhost${port ? `:${port}` : ""}` : hote);
  const langues = process.env.ADRESSE_SITE_LANGUES?.replace(/\/$/, "") ?? siteDesLangues(fr);
  const complete = langue === "fr" || !languesOuvertes() ? `${fr}/classe` : `${langues}${cheminDansLaLangue(langue, "/classe")}`;
  return complete.replace(/^https?:\/\//, "");
}
