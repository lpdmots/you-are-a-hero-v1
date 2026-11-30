import type { Langue } from "@/langues/langues";
import type { Papier } from "./papier";
import livresTraduits from "./livres-traduits.json";
import noms from "./ressources-noms.json";

/**
 * Les documents à imprimer de la page « Ressources » (F14, « Page « Ressources » », F14-AC55 à AC61 ; F16, lot 9).
 * Leurs sources sont dans `ressources/` à la racine du dépôt ; `node ressources/composer.mjs <cle>` écrit leurs
 * PDF et la vignette de leur première feuille dans `public/ressources/`, que le site sert tels quels, et
 * `--langue en` ceux d'une autre langue dans `public/ressources/en/`. Cette liste dit ce que la page montre : un test
 * vérifie que chaque fichier annoncé existe, et qu'aucun n'est oublié, dans les cinq langues (F14-AC56, F16-AC33). Les
 * textes sont dans `langues/pages/<langue>/ressources.ts`.
 */

/** L'adresse de la page */
export const ADRESSE_DES_RESSOURCES = "/ressources";

/** La date de mise à jour de la page, sans date par document (F14, « Précisions ») */
export const DATE_DES_RESSOURCES = "2026-11-20";
/** Celle des autres langues : leurs documents */
export const DATE_DES_RESSOURCES_TRADUITES = "2026-11-29";
export const dateDesRessources = (langue: Langue): string => (langue === "fr" ? DATE_DES_RESSOURCES : DATE_DES_RESSOURCES_TRADUITES);

/** La licence des documents (F14, « Accès libre ») */
export const NOM_DE_LA_LICENCE = "CC BY-NC 4.0";

/** Les noms des boutons (`versions` des textes) */
export type Bouton = "ouvrir" | "lettre" | "coupon" | "fiche" | "corrige" | "exemples" | "aCompleter" | "complete" | "vierge" | "exempleRempli" | "obstacle" | "angleterre" | "etatsUnis";
export type CleDocument =
  | "deroule-du-projet"
  | "programmes"
  | "lettre-aux-familles"
  | "recherche-bouquin"
  | "recherche-passeurs"
  | "recherche-livre-jeu"
  | "lecon-1-livre-jeu"
  | "lecon-2-choix"
  | "mon-chapitre"
  | "lecon-3-scene"
  | "affiches"
  | "sur-le-site"
  | "bon-de-precommande";
export type CleTemps = "mener-le-projet" | "decouvrir-le-genre" | "preparer-l-histoire" | "ecrire-et-relire" | "fabriquer-et-faire-vivre";

type Structure = {
  /** L'ancre sur la page ; aussi le nom du dossier source et de la vignette, sauf `tirage` */
  cle: CleDocument;
  /** Dans l'ordre des boutons, la feuille de l'élève d'abord : le bouton, et le fichier français sans `.pdf` */
  versions: readonly (readonly [Bouton, string])[];
  /** Ne sert qu'avec Il était une classe (F14-AC57) */
  avecLOutil?: true;
  /**
   * Un tirage d'un autre document, montré à part (le bon de précommande, tiré de la source de la lettre) : le fichier
   * sans `.pdf` qui donne la vignette et que la vignette ouvre, et sa feuille posée en largeur.
   */
  tirage?: { fichier: string; paysage?: true };
  /** Le livre de la bibliothèque du site sur lequel porte le document : il attend sa traduction (F16, lot 11) */
  livre?: string;
  /** Un document refait par pays (F16-AC33) : ses feuilles dans chaque autre langue, le premier portant la vignette */
  parPays?: Record<Exclude<Langue, "fr">, readonly (readonly [Bouton, string, "a4" | "letter"])[]>;
};

/** Le bloc d'ouverture, puis les quatre temps du déroulé, les documents dans l'ordre du déroulé */
const STRUCTURE: readonly { cle: CleTemps; numero?: number; versLeGuide?: true; documents: readonly Structure[] }[] = [
  {
    cle: "mener-le-projet",
    documents: [
      { cle: "deroule-du-projet", versions: [["ouvrir", "deroule-du-projet"]] },
      {
        cle: "programmes",
        versions: [["ouvrir", "programmes"]],
        parPays: {
          en: [
            ["angleterre", "programmes-angleterre", "a4"],
            ["etatsUnis", "programmes-etats-unis", "letter"],
          ],
          de: [["ouvrir", "programmes-allemagne", "a4"]],
          es: [["ouvrir", "programmes-espagne", "a4"]],
          it: [["ouvrir", "programmes-italie", "a4"]],
        },
      },
    ],
  },
  {
    cle: "decouvrir-le-genre",
    numero: 1,
    documents: [
      {
        cle: "lettre-aux-familles",
        versions: [
          ["lettre", "lettre-aux-familles"],
          ["coupon", "lettre-aux-familles-coupon"],
        ],
      },
      {
        cle: "recherche-bouquin",
        livre: "/bibliotheque/bouquin-mene-l-enquete",
        versions: [
          ["fiche", "recherche-bouquin-a-completer"],
          ["corrige", "recherche-bouquin"],
        ],
      },
      {
        cle: "recherche-passeurs",
        livre: "/bibliotheque/les-passeurs-de-brume",
        versions: [
          ["fiche", "recherche-passeurs-a-completer"],
          ["corrige", "recherche-passeurs"],
        ],
      },
      {
        cle: "recherche-livre-jeu",
        versions: [
          ["fiche", "recherche-livre-jeu-a-completer"],
          ["exemples", "recherche-livre-jeu"],
        ],
      },
      {
        cle: "lecon-1-livre-jeu",
        versions: [
          ["aCompleter", "lecon-1-livre-jeu-a-completer"],
          ["complete", "lecon-1-livre-jeu"],
        ],
      },
      {
        cle: "lecon-2-choix",
        versions: [
          ["aCompleter", "lecon-2-choix-a-completer"],
          ["complete", "lecon-2-choix"],
        ],
      },
    ],
  },
  {
    cle: "preparer-l-histoire",
    numero: 2,
    documents: [
      {
        cle: "mon-chapitre",
        versions: [
          ["vierge", "mon-chapitre-a-completer"],
          ["exempleRempli", "mon-chapitre"],
          ["obstacle", "mon-chapitre-obstacles"],
        ],
      },
    ],
  },
  {
    cle: "ecrire-et-relire",
    numero: 3,
    documents: [
      {
        cle: "lecon-3-scene",
        versions: [
          ["aCompleter", "lecon-3-scene-a-completer"],
          ["complete", "lecon-3-scene"],
        ],
      },
      { cle: "affiches", versions: [["ouvrir", "affiches"]] },
      { cle: "sur-le-site", versions: [["ouvrir", "sur-le-site"]], avecLOutil: true },
    ],
  },
  {
    cle: "fabriquer-et-faire-vivre",
    numero: 4,
    versLeGuide: true,
    documents: [{ cle: "bon-de-precommande", versions: [["ouvrir", "lettre-aux-familles-bon"]], tirage: { fichier: "lettre-aux-familles-bon", paysage: true } }],
  },
];

/** Une feuille à télécharger : son bouton, son PDF, et son tirage en Letter là où le pays l'emploie */
export type VersionDuDocument = { libelle: string; fichier: string; papier: "a4" | "letter"; letter?: string };

export type DocumentAImprimer = {
  cle: CleDocument;
  titre: string;
  /** À quoi il sert et quand, en une phrase */
  phrase: string;
  /** Format, pages, recto verso */
  format: string;
  versions: readonly VersionDuDocument[];
  vignette: string;
  /** La version complète, que la vignette montre et ouvre */
  complete: string;
  /** Ce que montre la vignette, quand ce n'est pas la version du premier bouton (« Corrigé », « Version complète »…) */
  apercu?: string;
  avecLOutil?: true;
  paysage?: true;
  livre?: string;
};

export type TempsDuProjet = {
  cle: CleTemps;
  /** « Temps 1 »… ; absent pour le bloc « Pour mener le projet » */
  numero?: number;
  titre: string;
  phrase: string;
  /** Un renvoi après la phrase, vers la partie du guide sur la fabrication (temps 4) */
  versLeGuide?: true;
  documents: readonly DocumentAImprimer[];
};

/** Les textes de la page, tels que `langues/pages/<langue>/ressources.ts` les donne */
export type TextesDesRessources = {
  titre: string;
  grandTitre: string;
  description: string;
  usage: { licence: string };
  versions: Record<Bouton, string>;
  temps: Record<CleTemps, { titre: string; phrase: string }>;
  documents: Record<CleDocument, { titre: string; phrase: string; format: string }>;
  sansLivres: { tempsDecouvrir: string; rechercheGenerale: string };
};

/** Les langues dont les documents se tirent aussi en Letter (F16.4) : les pays qui l'emploient lisent l'anglais ou l'espagnol */
export const AUSSI_EN_LETTER: readonly Langue[] = ["en", "es"];

/** Les livres d'exemple du site existent-ils dans la langue ? Leurs deux feuilles de recherche paraissent alors (F16, lot 11) */
export const livresTraduitsEn = (langue: Langue): boolean => (livresTraduits as readonly string[]).includes(langue);

/** L'adresse d'un fichier, d'après son nom français sans extension : dans une autre langue, son dossier et son nom à elle */
const adresse = (langue: Langue, fichier: string, extension: string): string =>
  langue === "fr" ? `${ADRESSE_DES_RESSOURCES}/${fichier}${extension}` : `${ADRESSE_DES_RESSOURCES}/${langue}/${(noms as Record<string, Partial<Record<Langue, string>>>)[fichier]?.[langue] ?? fichier}${extension}`;

/** Le coupon seul de la lettre aux familles, que « Imprimer et partager » ouvre (F14-AC61), dans la langue et sur le papier de l'adulte (F16-AC17) */
export const couponDeLaLettre = (langue: Langue, papier: Papier): string => adresse(langue, "lettre-aux-familles-coupon", papier === "letter" && AUSSI_EN_LETTER.includes(langue) ? "-letter.pdf" : ".pdf");

/** Les temps du projet et leurs documents, dans une langue */
export function tempsDuProjet(langue: Langue, t: TextesDesRessources): readonly TempsDuProjet[] {
  const avecLivres = livresTraduitsEn(langue);
  return STRUCTURE.map((temps) => ({
    cle: temps.cle,
    ...(temps.numero ? { numero: temps.numero } : {}),
    titre: t.temps[temps.cle].titre,
    phrase: temps.cle === "decouvrir-le-genre" && !avecLivres ? t.sansLivres.tempsDecouvrir : t.temps[temps.cle].phrase,
    ...(temps.versLeGuide ? { versLeGuide: true as const } : {}),
    documents: temps.documents
      .filter((d) => !d.livre || avecLivres)
      .map((d) => {
        const pays = langue !== "fr" ? d.parPays?.[langue] : undefined;
        const feuilles: readonly (readonly [Bouton, string, "a4" | "letter"])[] = pays ?? d.versions.map(([b, f]) => [b, f, "a4"] as const);
        const versions = feuilles.map(([bouton, fichier, papier]) => ({
          libelle: t.versions[bouton],
          fichier: adresse(langue, fichier, ".pdf"),
          papier,
          ...(!pays && AUSSI_EN_LETTER.includes(langue) ? { letter: adresse(langue, fichier, "-letter.pdf") } : {}),
        }));
        const principal = d.tirage?.fichier ?? (pays ? pays[0][1] : d.cle);
        const complete = adresse(langue, principal, ".pdf");
        const apercu = versions[0].fichier === complete ? undefined : versions.find((v) => v.fichier === complete)?.libelle;
        return {
          cle: d.cle,
          ...t.documents[d.cle],
          ...(d.cle === "recherche-livre-jeu" && !avecLivres ? { phrase: t.sansLivres.rechercheGenerale } : {}),
          versions,
          vignette: adresse(langue, principal, ".jpg"),
          complete,
          ...(apercu ? { apercu } : {}),
          ...(d.avecLOutil ? { avecLOutil: true as const } : {}),
          ...(d.tirage?.paysage ? { paysage: true as const } : {}),
          ...(d.livre ? { livre: d.livre } : {}),
        };
      }),
  }));
}

/** Tous les documents d'une langue, dans l'ordre de la page */
export const documentsAImprimer = (langue: Langue, t: TextesDesRessources): readonly DocumentAImprimer[] => tempsDuProjet(langue, t).flatMap((x) => x.documents);

/** Les numéros des temps, pour le sommaire qui suit la lecture */
export const NUMEROS_DES_TEMPS: Readonly<Partial<Record<string, number>>> = Object.fromEntries(STRUCTURE.filter((t) => t.numero).map((t) => [t.cle, t.numero!]));

/**
 * Les données de la page pour les moteurs et les IA (F14-AC59) : une collection de documents gratuits, chacun avec
 * son PDF principal et sa licence. `site` : la racine des fichiers ; `page` : l'adresse de la page dans sa langue.
 */
export function donneesDesRessources(site: string, page: string, langue: Langue, balise: string, t: TextesDesRessources) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.titre,
    headline: t.grandTitre,
    description: t.description,
    url: page,
    inLanguage: balise,
    dateModified: dateDesRessources(langue),
    isAccessibleForFree: true,
    license: t.usage.licence,
    hasPart: documentsAImprimer(langue, t).map((d) => ({
      "@type": "LearningResource",
      name: d.titre,
      description: d.phrase,
      url: `${site}${d.complete}`,
      encodingFormat: "application/pdf",
      image: `${site}${d.vignette}`,
      inLanguage: balise,
      isAccessibleForFree: true,
      license: t.usage.licence,
    })),
  };
}
