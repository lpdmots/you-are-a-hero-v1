import { LANGUES, type Langue } from "./langues";

/**
 * Adresses et domaines des langues (F16.2), sans rien lire du serveur : le proxy, les pages et les tests
 * s'en servent de la même façon.
 *
 * - `iletaituneclasse.com` est le site français ; `onceuponaclassroom.com` porte l'anglais à la racine, puis
 *   l'allemand, l'espagnol et l'italien sous `/de`, `/es` et `/it`.
 * - Les pages publiques ont leurs mots dans chaque langue (`/aide`, `/help`, `/hilfe`…), l'entrée des élèves
 *   imprimée sur l'affiche comprise (`/classe`, `/class`, `/klasse`, `/clase`, F16-AC04).
 * - Une fois connecté, une page de l'adulte garde une seule adresse, celle des mots de l'application, sur le
 *   domaine où il s'est connecté, et s'affiche dans la langue de son compte (F16-AC07).
 *
 * En interne, chaque page vit sous un segment `[langue]` que le proxy pose (`/de/classe` pour `/de/klasse`) :
 * les pages publiques restent ainsi gardées en cache dans chaque langue, et `<html lang>` dit la bonne.
 */

/** L'en-tête par lequel le proxy dit le chemin vu à la page (F16, lot 3) : une mise en page ne le connaît pas. */
export const ENTETE_DU_CHEMIN = "X-CHEMIN-VU";

/** Le témoin de la langue de la classe ouverte sur ce poste (F16.1), que le proxy lit pour les pages des élèves. */
export const TEMOIN_LANGUE_DU_POSTE = "langue-classe";

/**
 * Les pages d'une classe ouverte : elles suivent la langue de la classe. L'entrée (`/classe`, `/klasse`…) garde
 * celle de son adresse, et le lien de lecture des familles la sienne.
 */
export const PAGE_D_UNE_CLASSE_OUVERTE = /^\/(?:travail|classe\/qui)(?:\/|$)/;

/** Les langues qui ont leur préfixe sur le domaine des langues ; l'anglais y est à la racine. */
export const LANGUES_PREFIXEES: readonly Langue[] = ["de", "es", "it"];

/** Le nom d'hôte du domaine des langues, et celui qui le remplace en local (`*.localhost` mène à la machine). */
export const HOTE_DES_LANGUES = "onceuponaclassroom.com";
export const HOTE_LOCAL_DES_LANGUES = "onceuponaclassroom.localhost";

/** L'hôte est-il celui des langues autres que le français ? `www.` compris, le port ignoré. */
export function estHoteDesLangues(hote: string | null | undefined): boolean {
  const nom = (hote ?? "").toLowerCase().replace(/:\d+$/, "").replace(/^www\./, "");
  return nom === HOTE_DES_LANGUES || nom === HOTE_LOCAL_DES_LANGUES;
}

type AdressePublique = {
  /** Le chemin dans l'application, en mots français */
  interne: string;
  /** Ses mots dans les autres langues ; le français garde l'adresse interne */
  mots: Record<Exclude<Langue, "fr">, string>;
  /** Les pages au-dessous (un livre de la bibliothèque, un modèle) suivent le même préfixe */
  sous?: boolean;
};

/**
 * Les mots des adresses publiques (F16.2), écrits par Claude le 28 novembre 2026. Ceux du guide et de la page
 * de l'auteur seul suivent les mots qu'on cherche dans chaque pays (« gamebook », « Spielbuch », « librojuego »,
 * « librogame », F16.8) ; le lot des pages publiques peut les affiner tant que rien n'est en ligne.
 */
export const ADRESSES_PUBLIQUES: readonly AdressePublique[] = [
  { interne: "/aide", mots: { en: "/help", de: "/hilfe", es: "/ayuda", it: "/aiuto" } },
  { interne: "/bibliotheque", mots: { en: "/library", de: "/bibliothek", es: "/biblioteca", it: "/biblioteca" }, sous: true },
  {
    interne: "/guide/ecrire-un-livre-dont-vous-etes-le-heros",
    mots: {
      en: "/guide/write-a-gamebook-with-your-class",
      de: "/ratgeber/ein-spielbuch-mit-der-klasse-schreiben",
      es: "/guia/escribir-un-librojuego-con-tu-clase",
      it: "/guida/scrivere-un-librogame-con-la-classe",
    },
  },
  { interne: "/ressources", mots: { en: "/resources", de: "/materialien", es: "/recursos", it: "/risorse" } },
  {
    interne: "/creer-un-livre-dont-vous-etes-le-heros",
    mots: { en: "/write-your-own-gamebook", de: "/eigenes-spielbuch-schreiben", es: "/crear-un-librojuego", it: "/creare-un-librogame" },
  },
  {
    // Les professeurs de langue (F16.8, lot 8)
    interne: "/livre-jeu-en-langue-etrangere",
    mots: { en: "/gamebook-in-a-foreign-language", de: "/spielbuch-in-einer-fremdsprache", es: "/librojuego-en-otro-idioma", it: "/librogame-in-lingua-straniera" },
  },
  {
    interne: "/modeles/information-des-familles",
    mots: { en: "/templates/information-for-families", de: "/vorlagen/information-fuer-familien", es: "/plantillas/informacion-para-las-familias", it: "/modelli/informativa-per-le-famiglie" },
    sous: true,
  },
  {
    interne: "/modeles/contrat-de-sous-traitance",
    mots: { en: "/templates/data-processing-agreement", de: "/vorlagen/auftragsverarbeitungsvertrag", es: "/plantillas/contrato-de-encargo-de-tratamiento", it: "/modelli/accordo-sul-trattamento-dei-dati" },
    sous: true,
  },
  { interne: "/modeles", mots: { en: "/templates", de: "/vorlagen", es: "/plantillas", it: "/modelli" }, sous: true },
  { interne: "/confidentialite", mots: { en: "/privacy", de: "/datenschutz", es: "/privacidad", it: "/privacy" } },
  { interne: "/conditions", mots: { en: "/terms", de: "/nutzungsbedingungen", es: "/condiciones", it: "/condizioni" } },
  { interne: "/mentions-legales", mots: { en: "/legal-notice", de: "/impressum", es: "/aviso-legal", it: "/note-legali" } },
  // L'entrée des élèves, imprimée sur l'affiche (F16-AC04) : elle seule, l'espace des élèves gardant ses mots
  { interne: "/classe", mots: { en: "/class", de: "/klasse", es: "/clase", it: "/classe" } },
  // Les entrées de l'adulte : l'inscription dans une langue donne sa langue au compte (F16-AC01)
  { interne: "/entree", mots: { en: "/sign-in", de: "/anmelden", es: "/entrar", it: "/accedi" } },
  { interne: "/entree/inscription", mots: { en: "/sign-up", de: "/registrieren", es: "/registro", it: "/registrati" } },
  { interne: "/entree/oubli", mots: { en: "/forgot-password", de: "/passwort-vergessen", es: "/contrasena-olvidada", it: "/password-dimenticata" } },
  { interne: "/entree/nouveau-mot-de-passe", mots: { en: "/new-password", de: "/neues-passwort", es: "/nueva-contrasena", it: "/nuova-password" } },
];

/** Le chemin de l'accueil, public dans toutes les langues */
const ACCUEIL = "/";

const motsDe = (a: AdressePublique, langue: Langue): string => (langue === "fr" ? a.interne : a.mots[langue]);

/** Le chemin vu, ramené à ses mots : sans barre finale, l'accueil gardant la sienne. */
const net = (chemin: string): string => (chemin.length > 1 ? chemin.replace(/\/+$/, "") || "/" : chemin || "/");

/** L'adresse publique qui porte ce chemin dans cette langue, la plus longue d'abord (`/entree/oubli` avant `/entree`). */
function trouver(chemin: string, langue: Langue, cote: "public" | "interne"): { adresse: AdressePublique; reste: string } | null {
  const candidates = ADRESSES_PUBLIQUES.map((a) => ({ a, mots: cote === "interne" ? a.interne : motsDe(a, langue) })).sort((x, y) => y.mots.length - x.mots.length);
  for (const { a, mots } of candidates) {
    if (chemin === mots) return { adresse: a, reste: "" };
    if (a.sous && chemin.startsWith(`${mots}/`)) return { adresse: a, reste: chemin.slice(mots.length) };
  }
  return null;
}

export type AdresseLue = {
  /** La langue que dit l'adresse : le domaine, puis le préfixe */
  langue: Langue;
  /** Le chemin dans l'application, en mots français, sans préfixe */
  interne: string;
  /** Une page publique : elle s'affiche dans la langue de l'adresse, connecté ou non */
  publique: boolean;
  /** Le préfixe de langue lu (`/de`), s'il y en avait un */
  prefixe: boolean;
};

/**
 * Lit une adresse reçue : la langue du domaine et de son préfixe, puis le chemin interne. Les mots d'une
 * autre langue ne s'ouvrent pas (`/hilfe` sur le site français est introuvable).
 */
export function lireLAdresse(hote: string | null | undefined, cheminRecu: string): AdresseLue {
  let langue: Langue = "fr";
  let chemin = net(cheminRecu);
  let prefixe = false;
  if (estHoteDesLangues(hote)) {
    langue = "en";
    const premier = chemin.split("/")[1] as Langue;
    if (LANGUES_PREFIXEES.includes(premier)) {
      langue = premier;
      chemin = net(chemin.slice(premier.length + 1));
      prefixe = true;
    }
  }
  if (chemin === ACCUEIL) return { langue, interne: ACCUEIL, publique: true, prefixe };
  const trouve = trouver(chemin, langue, "public");
  if (trouve) return { langue, interne: `${trouve.adresse.interne}${trouve.reste}`, publique: true, prefixe };
  return { langue, interne: chemin, publique: false, prefixe };
}

/**
 * Où mène une adresse reçue : la page à rendre, ou une autre adresse quand celle-ci n'est pas la bonne. Une
 * page publique en mots français ouverte sur le domaine des langues mène à ses mots (`/aide` → `/help`) ; une
 * page de l'application sous un préfixe mène à son adresse unique (`/de/projets` → `/projets`, F16-AC07).
 */
export function aiguiller(hote: string | null | undefined, cheminRecu: string): { renvoi: string } | AdresseLue {
  const lue = lireLAdresse(hote, cheminRecu);
  if (lue.publique || lue.langue === "fr") return lue;
  if (trouver(lue.interne, "fr", "interne")) {
    const voulu = cheminDansLaLangue(lue.langue, lue.interne);
    if (voulu !== net(cheminRecu)) return { renvoi: voulu };
    return lue;
  }
  if (lue.prefixe && SEGMENTS_DE_L_APPLICATION.includes(lue.interne.split("/")[1] ?? "")) return { renvoi: lue.interne };
  return lue;
}

/**
 * Les premiers mots des pages de l'application (adulte, élèves, lecture) : sous un préfixe de langue, elles
 * mènent à leur adresse unique. Une adresse inconnue sous un préfixe reste dans sa langue, pour sa page
 * introuvable. La lecture (`/lire`) n'y est pas : un livre de la bibliothèque s'ouvre dans la langue de la page d'où l'on
 * vient (`/de/lire/…`, lot 8) ; sans préfixe, dans celle du domaine.
 */
export const SEGMENTS_DE_L_APPLICATION: readonly string[] = [
  "projets", "projet", "classes", "compte", "admin", "essai-ia", "atelier", "paiement", "previsualiser", "travail", "classe", "entree", "vitrine",
];

/** Le chemin d'une page interne dans une langue, préfixe compris (`/de/hilfe`) ; une page de l'application garde ses mots. */
export function cheminDansLaLangue(langue: Langue, interne: string): string {
  const chemin = net(interne);
  const prefixe = LANGUES_PREFIXEES.includes(langue) ? `/${langue}` : "";
  if (chemin === ACCUEIL) return prefixe || "/";
  const trouve = trouver(chemin, langue, "interne");
  const mots = trouve ? `${motsDe(trouve.adresse, langue)}${trouve.reste}` : chemin;
  return `${prefixe}${mots}`;
}

/** Les deux sites : l'adresse du site français et celle du domaine des langues, sans barre finale. */
export type Sites = { fr: string; langues: string };

/** L'adresse complète d'une page dans une langue, sur son domaine. */
export function adresseDansLaLangue(langue: Langue, interne: string, sites: Sites): string {
  const base = langue === "fr" ? sites.fr : sites.langues;
  const chemin = cheminDansLaLangue(langue, interne);
  return chemin === "/" ? `${base}/` : `${base}${chemin}`;
}

/**
 * `hreflang` (F16-AC05) : chaque page publique désigne ses sœurs dans les cinq langues, elle comprise, et
 * `x-default` mène à la page anglaise. La forme est celle qu'attend `metadata.alternates` de Next.
 */
export function soeursDeLaPage(interne: string, sites: Sites): Record<string, string> {
  const soeurs: Record<string, string> = {};
  for (const langue of LANGUES) soeurs[langue] = adresseDansLaLangue(langue, interne, sites);
  soeurs["x-default"] = adresseDansLaLangue("en", interne, sites);
  return soeurs;
}

/**
 * L'adresse du domaine des langues, d'après celle du site français : en local, `onceuponaclassroom.localhost`
 * au même port ; ailleurs, `https://onceuponaclassroom.com`.
 */
export function siteDesLangues(siteFrancais: string): string {
  try {
    const u = new URL(siteFrancais);
    if (u.hostname === "localhost" || u.hostname === "127.0.0.1") return `${u.protocol}//${HOTE_LOCAL_DES_LANGUES}${u.port ? `:${u.port}` : ""}`;
  } catch {
    // une adresse illisible : le vrai domaine
  }
  return `https://${HOTE_DES_LANGUES}`;
}

/**
 * Le chemin vu dans le navigateur, sans le segment de langue que le proxy pose en interne : un composant qui
 * lit l'adresse (lien marqué, nettoyage d'une adresse) compare et renvoie les mêmes chemins qu'avant (F16).
 * Le premier segment n'est retiré que s'il est une langue et que le chemin restant commence par une barre.
 */
export function sansSegmentDeLangue(chemin: string): string {
  const m = /^\/(fr|en|de|es|it)(?=\/|$)/.exec(chemin);
  if (!m) return chemin;
  return chemin.slice(m[0].length) || "/";
}

/**
 * Les langues sont-elles ouvertes au public ? Tant que le porteur n'a pas mis en ligne l'ouverture (lot 12 du
 * plan), le site en ligne reste celui d'aujourd'hui : ni domaine des langues, ni `hreflang`, ni choix de la
 * langue au pied, même si une retouche part en ligne entre deux lots. En local (`next dev`), tout est ouvert ;
 * une application compilée (les parcours, la production) l'ouvre avec `LANGUES_OUVERTES=1`.
 */
export const languesOuvertes = (): boolean => process.env.LANGUES_OUVERTES === "1" || process.env.NODE_ENV === "development";
