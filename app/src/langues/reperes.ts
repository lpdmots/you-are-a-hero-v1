import { contientLeMot } from "./glossaire";

/**
 * Les mots français repères (F16.10, F16-AC38) : une page rendue dans une autre langue n'en contient aucun.
 * Ce sont des mots que l'anglais, l'allemand, l'espagnol et l'italien n'emploient pas : ni « la », ni « de »,
 * ni « il », ni « classe », qui sont aussi italiens ou espagnols. Le nom du site, « Il était une classe »,
 * ne paraît jamais dans les autres langues (« Once Upon a Classroom »).
 */
export const MOTS_FRANCAIS_REPERES: readonly string[] = [
  "une", "est", "pas", "vous", "votre", "vos", "nous", "notre", "avec", "pour", "dans", "cette", "cet", "sont",
  "être", "êtes", "avez", "mais", "très", "déjà", "aujourd'hui", "où", "et", "ou", "à", "au", "aux", "c'est",
  "n'est", "l'accueil", "élève", "élèves", "scène", "scènes", "accueil", "réessayez", "réessayer", "connexion",
  "projet", "chapitre", "livre", "histoire", "était",
];

/** Les mots repères trouvés dans un texte (vide : aucun mot français oublié). */
export const motsFrancaisTrouves = (texte: string): string[] => MOTS_FRANCAIS_REPERES.filter((mot) => contientLeMot(texte, mot));

/**
 * Le texte d'une page rendue, tel qu'on le lit ou l'entend : ses textes, et les attributs qui se lisent
 * (`alt`, `aria-label`, `title`, `placeholder`). Les noms de classes, les adresses et les scripts n'y sont pas.
 */
export function texteDeLaPage(html: string): string {
  const lus: string[] = [];
  for (const m of html.matchAll(/\s(?:alt|aria-label|title|placeholder)="([^"]*)"/g)) lus.push(m[1]);
  const sansScripts = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ");
  lus.push(sansScripts.replace(/<[^>]+>/g, " "));
  return lus
    .join(" ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ");
}
