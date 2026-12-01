import "server-only";
import type { Metadata } from "next";
import { soeursMontrees } from "@/domaine/moteurs";
import { LANGUES_PREFIXEES, adresseDansLaLangue, cheminDansLaLangue, estHoteDesLangues, languesOuvertes, siteDesLangues, type Sites } from "@/langues/adresses";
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
  return { canonical: adresseDansLaLangue(langue, interne, sites), languages: soeursMontrees(interne, sites) };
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
  return languesOuvertes() && estHoteDesLangues(hote) ? siteDesLanguesDe(hote) : adresseDuSite(hote);
}

/** Le site des langues, pour une requête arrivée à cet hôte : en local, au port du serveur, quel que soit le nom demandé. */
function siteDesLanguesDe(hote: string | null): string {
  const port = /:(\d+)$/.exec(hote ?? "")?.[1];
  const fr = adresseDuSite(estHoteDesLangues(hote) ? `localhost${port ? `:${port}` : ""}` : hote);
  return process.env.ADRESSE_SITE_LANGUES?.replace(/\/$/, "") ?? siteDesLangues(fr);
}

/**
 * L'adresse de retour d'un lien du compte (confirmation, mot de passe, adresse, Google) : sur le domaine d'où part
 * la demande, dont le témoin vaut seul, et avec la langue de la page, pour que le retour s'affiche dans cette langue
 * (F16-AC31). Le français garde ses adresses d'avant, celles que Supabase connaît.
 */
export function retourDuCompte(hote: string | null, langue: Langue, chemin: string): string {
  return `${siteDeLaRequete(hote)}${chemin}${langue === "fr" ? "" : `?langue=${langue}`}`;
}

/**
 * L'entrée, telle que le courriel « Vous avez déjà un compte » la donne, « /oubli » pouvant s'y ajouter : sous le
 * préfixe de sa langue sur le domaine des langues (`/de/entree` mène à `/de/anmelden`).
 */
export function entreeDuCompte(hote: string | null, langue: Langue): string {
  return `${siteDeLaRequete(hote)}${LANGUES_PREFIXEES.includes(langue) ? `/${langue}` : ""}/entree`;
}

/**
 * Où revient un lien du compte : la page de l'entrée dans la langue dite, sur le domaine des langues ; la même
 * adresse qu'avant sur le site français (`origine`, celle de la requête).
 */
export function pageDuRetour(hote: string | null, origine: string, langue: Langue, chemin: string): URL {
  if (!languesOuvertes() || !estHoteDesLangues(hote)) return new URL(chemin, origine);
  const [page, recherche] = chemin.split("?");
  const vue = langue === "fr" ? page : cheminDansLaLangue(langue, page);
  return new URL(`${vue}${recherche ? `?${recherche}` : ""}`, siteDeLaRequete(hote));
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
  const complete = langue === "fr" || !languesOuvertes() ? `${fr}/classe` : `${siteDesLanguesDe(hote)}${cheminDansLaLangue(langue, "/classe")}`;
  return complete.replace(/^https?:\/\//, "");
}

/**
 * Le site de l'adulte (F16-AC43) : le lien de son livre et l'adresse qu'il aurait en bibliothèque partent du site de la
 * langue de son compte, quel que soit le domaine où il s'est connecté ; tant que les langues sont fermées, le site français.
 */
export function siteDeLAdulte(langue: Langue, hote: string | null): string {
  const port = /:(\d+)$/.exec(hote ?? "")?.[1];
  const fr = adresseDuSite(estHoteDesLangues(hote) ? `localhost${port ? `:${port}` : ""}` : hote);
  return langue === "fr" || !languesOuvertes() ? fr : siteDesLanguesDe(hote);
}

/** L'adresse complète d'une page publique dans la langue de l'adulte (`onceuponaclassroom.com/de/bibliothek/…`). */
export function pagePubliquePour(langue: Langue, interne: string, hote: string | null): string {
  return `${siteDeLAdulte(langue, hote)}${langue === "fr" || !languesOuvertes() ? interne : cheminDansLaLangue(langue, interne)}`;
}
