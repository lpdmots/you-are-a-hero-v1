import { HOTE_DES_LANGUES, cheminDansLaLangue, lireLAdresse } from "@/langues/adresses";
import { LANGUES, type Langue } from "@/langues/langues";
import { ADRESSE_DE_L_AUTEUR_SEUL } from "./auteur-seul";
import { ADRESSE_DES_PROFESSEURS } from "./professeurs";
import { ADRESSE_DES_RESSOURCES } from "./ressources";
import { EDITEUR, MODELES } from "./textes-publics";

/**
 * L'image de partage des pages publiques (courriel, messagerie, ENT, réseaux), 1200 × 630 : le premier
 * écran de l'accueil, refait le 23 novembre 2026 avec son grand titre (F14-AC72) par la vue « partage » de
 * tests/captures/accueil.spec.ts, puis mis au format (sips : largeur 1200, complété à 630 dans la couleur de la
 * table, JPEG). Déclarée par le pied des pages publiques, et par l'accueil lui-même, dont les réglages
 * de partage remplacent ceux qu'il hérite : sans elle, l'accueil n'en donnait aucune (audit du 7 novembre 2026).
 */
export const imageDePartage = (langue: Langue, alt: string) => ({
  // Elle porte le grand titre : une par langue (F16.8), sous le même nom, dans le dossier de la langue
  url: langue === "fr" ? "/accueil/partage.jpg" : `/accueil/${langue}/partage.jpg`,
  width: 1200,
  height: 630,
  alt,
});

/** Le guide « Comment écrire un livre dont vous êtes le héros en classe » (F14-AC52, AC53) */
export const ADRESSE_DU_GUIDE = "/guide/ecrire-un-livre-dont-vous-etes-le-heros";

/**
 * Les pages publiques (F14, « Pages publiques ») : celles que les moteurs de recherche et les robots
 * des IA peuvent lire (F14-AC45). Le plan du site, `robots.txt` et `llms.txt` partent de cette liste ;
 * le reste du site, l'application et les livres de `/lire`, n'y est pas. La bibliothèque y est, non
 * les adresses de ses livres, que leur « noindex » tient hors des moteurs (F15-AC12).
 */
export const PAGES_PUBLIQUES: readonly string[] = [
  "/",
  "/bibliotheque",
  "/aide",
  ADRESSE_DU_GUIDE,
  ADRESSE_DES_RESSOURCES,
  // L'auteur seul (F14-AC76) : au pied du site seulement, mais lisible par les moteurs
  ADRESSE_DE_L_AUTEUR_SEUL,
  // Les professeurs de langue (F16.8) : de même
  ADRESSE_DES_PROFESSEURS,
  ...MODELES.map((m) => `/modeles/${m.cle}`),
  "/confidentialite",
  "/conditions",
  "/mentions-legales",
];

/** L'adresse de contact d'une langue (F16.9) : celle du site français, ou celle du domaine des langues. */
export const contactPublic = (langue: Langue): string => (langue === "fr" ? EDITEUR.contact : "contact@onceuponaclassroom.com");

/**
 * Les langues dont une page se montre aux moteurs (F16, lot 8) : toutes, sauf les « Ressources », qui n'ont encore leurs
 * documents qu'en français (une langue s'y ajoute avec ses documents, au lot 9). Ailleurs, la page dit où les trouver,
 * hors du plan du site et des sœurs.
 */
export const LANGUES_DES_RESSOURCES: readonly Langue[] = ["fr"];
export const languesDeLaPage = (page: string): readonly Langue[] => (page === ADRESSE_DES_RESSOURCES ? LANGUES_DES_RESSOURCES : LANGUES);
export const pagesPubliquesEn = (langue: Langue): readonly string[] => PAGES_PUBLIQUES.filter((p) => languesDeLaPage(p).includes(langue));

/**
 * Ce que les robots des IA lisent en plus des pages : `llms.txt`, les fichiers de l'application et les
 * images de l'accueil (les couvertures de ses livres comprises) et du guide, sans lesquels une page ne
 * s'affiche pas, les documents à imprimer de la page « Ressources », PDF et vignettes (F14-AC59), et les
 * tutos vidéo de l'« Aide », leurs sous-titres et leurs affiches, comme la visite de l'accueil (F14-AC64).
 */
export const RESSOURCES_PUBLIQUES: readonly string[] = ["/llms.txt", "/_next/", "/accueil/", "/images/accueil/", "/guide/", `${ADRESSE_DES_RESSOURCES}/`, "/tutos/"];

/**
 * L'application, fermée à tous les robots : des pages de compte ou d'élève, qui ne mènent à rien sans
 * connexion. `/entree` et `/classe` n'y sont pas : liées depuis chaque page publique, elles doivent
 * rester lisibles pour que leur « noindex » soit vu, faute de quoi leur adresse seule serait répertoriée.
 * `/lire` non plus : son en-tête « noindex » tient les livres hors des moteurs (F12.1, « Non-référencement »).
 */
export const APPLICATION: readonly string[] = [
  "/projet/",
  "/projets",
  "/classes",
  "/compte",
  "/admin",
  "/essai-ia",
  "/atelier",
  "/travail",
  "/copie",
  "/livre/",
  "/previsualiser",
  "/diagnostic",
  "/ia/",
  "/images/",
  "/paiement/",
  "/taches/",
];

/**
 * Les robots des IA (recherche et entraînement), qui ne lisent que les pages publiques (décidé par le
 * porteur le 24 octobre 2026) : ni l'application ni les livres des élèves. Les agents qui lisent une page
 * à la demande d'une personne (ChatGPT-User, Claude-User…) ne sont pas des robots : ils n'y sont pas.
 */
export const ROBOTS_DES_IA: readonly string[] = [
  "GPTBot",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "meta-webindexer",
  "Bytespider",
  "Amazonbot",
];

/** Les pages où l'audience se mesure (F14-AC49) : les pages publiques et les entrées de l'adulte, dans chaque langue. */
export function estPageMesuree(chemin: string | null): boolean {
  if (!chemin) return false;
  const mesuree = (interne: string) => PAGES_PUBLIQUES.includes(interne) || interne === "/entree" || interne.startsWith("/entree/");
  // `/vitrine` : l'accueil gardé en cache, que le serveur compose sous ce nom (F14-AC47)
  if (chemin === "/vitrine" || mesuree(chemin)) return true;
  // Les mots des autres langues (`/help`, `/de/hilfe`), l'adresse seule, sans lire le domaine
  const lue = lireLAdresse(HOTE_DES_LANGUES, chemin);
  return lue.publique && mesuree(lue.interne);
}

/**
 * `robots.txt` d'un site, ce que les robots des IA y lisent : les pages dans les mots de leur langue ; « / » et la
 * bibliothèque seules, sans ce qui les suit (F15-AC12).
 */
export function pagesDesRobots(langues: readonly Langue[]): string[] {
  return langues.flatMap((langue) =>
    pagesPubliquesEn(langue).map((p) => {
      const chemin = cheminDansLaLangue(langue, p);
      return p === "/" || p === "/bibliotheque" ? `${chemin}$` : chemin;
    }),
  );
}
