import { adresseDansLaLangue, type Sites } from "@/langues/adresses";
import { BALISES, NOM_DU_SITE, type Langue } from "@/langues/langues";
import type { PagesPubliques } from "@/langues/pages";
import { imageEn } from "./captures";
import { ANCRES } from "./guide-ancres";
import { ADRESSE_DU_GUIDE, contactPublic } from "./pages-publiques";

/** Tout ce que le guide écrit, dans la langue de la page */
type Textes = PagesPubliques["guide"];

/**
 * Le guide « Comment écrire un livre dont vous êtes le héros en classe » (F14, « Mots-clés et
 * pages », F14-AC52, AC53) : la méthode, tirée de la classe du porteur, sur une seule page. Son texte
 * vient du document du guide (`npm run guide:texte`), celui des autres langues de `langues/pages/<langue>/guide.ts`
 * (F16, lot 8) ; ici, sa forme, ses images et ses données.
 */

export { ADRESSE_DU_GUIDE };

/** La date de publication, donnée aux moteurs : celle du jour où le guide est mis en ligne, puis fixe */
export const DATE_DE_PUBLICATION_DU_GUIDE = "2026-10-30";

/** La date de mise à jour affichée sous le titre, donnée aux moteurs et au plan du site ; à changer à chaque retouche publiée */
export const DATE_DU_GUIDE = "2026-11-24";

export const AUTEUR_DU_GUIDE = { nom: "Nicolas Coussot" };

/** L'image de partage du guide, 1200 × 630, servie de `public/` : l'aperçu des réseaux et l'une des images de l'article */
export const IMAGE_DE_PARTAGE_DU_GUIDE = { src: "/guide/partage.jpg", largeur: 1200, hauteur: 630 };

export type Bloc =
  | { sorte: "paragraphe"; tete: string | null; texte: string }
  | { sorte: "intertitre"; texte: string }
  | { sorte: "liste"; elements: string[]; ordonnee?: boolean }
  | { sorte: "tableau"; entete: string[]; rangs: string[][] }
  | { sorte: "classe"; texte: string; elements?: string[] }
  /** Un exemple de consigne, montré comme la fiche que l'élève reçoit */
  | { sorte: "exemple"; titre: string; texte: string; rappel: string; elements?: string[] }
  | { sorte: "encart"; texte: string };

export type Partie = { numero: number; titre: string; blocs: Bloc[] };

export type TexteDuGuide = {
  titre: string;
  definition: string;
  auteur: string;
  /** La note de l'auteur sous sa ligne : un retour d'expérience, pas des règles */
  avantDeCommencer: string;
  /** « En bref » : un chiffre, la phrase qui le suit, la question qui le développe */
  enBref: { chiffre: string; texte: string; partie: number }[];
  /** « Pour aller plus loin » : des lectures sur d'autres sites, chacune avec ce qu'elle apporte */
  lectures: string[];
  /** La fin de la page, sur la feuille qui répond à la page de titre : un titre à la main, une phrase */
  fin: { titre: string; texte: string };
  plusLoin: { libelle: string; adresse: string }[];
  parties: Partie[];
};

export { ANCRES };
export const ancreDe = (numero: number) => ANCRES[numero - 1];

// ——— Le texte en ligne : gras, italique, liens, renvois aux autres questions ———

export type Morceau =
  | { sorte: "texte"; texte: string }
  | { sorte: "gras"; texte: string }
  | { sorte: "italique"; texte: string }
  | { sorte: "lien"; texte: string; adresse: string; italique?: boolean }
  | { sorte: "renvoi"; titre: string; numero: number };

/**
 * Découpe un texte du guide ; « (voir « Titre ? ») » devient un renvoi à la question de ce titre. Les autres langues
 * écrivent le renvoi par la clé de la question, la même partout : « (→ temps) » (`ANCRES`).
 */
export function morceaux(texte: string, parties: Pick<Partie, "numero" | "titre">[]): Morceau[] {
  const motif = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|\(voir «\s?([^»]+?)\s?»\)|\(→ ([a-z-]+)\)/g;
  const out: Morceau[] = [];
  let fin = 0;
  for (const m of texte.matchAll(motif)) {
    if (m.index > fin) out.push({ sorte: "texte", texte: texte.slice(fin, m.index) });
    if (m[1]) {
      // Un titre d'œuvre en italique peut être le texte du lien : « [*Titre*](adresse) »
      const titre = m[1].match(/^\*([^*]+)\*$/);
      out.push(titre ? { sorte: "lien", texte: titre[1], adresse: m[2], italique: true } : { sorte: "lien", texte: m[1], adresse: m[2] });
    }
    else if (m[3]) out.push({ sorte: "gras", texte: m[3] });
    else if (m[4]) out.push({ sorte: "italique", texte: m[4] });
    else if (m[6]) {
      const partie = parties.find((p) => ANCRES[p.numero - 1] === m[6]);
      out.push(partie ? { sorte: "renvoi", titre: partie.titre, numero: partie.numero } : { sorte: "texte", texte: m[0] });
    } else {
      const titre = m[5].trim();
      const partie = parties.find((p) => p.titre === titre);
      out.push(partie ? { sorte: "renvoi", titre, numero: partie.numero } : { sorte: "texte", texte: m[0] });
    }
    fin = m.index + m[0].length;
  }
  if (fin < texte.length) out.push({ sorte: "texte", texte: texte.slice(fin) });
  return out;
}

// ——— Les images : une par question au plus, aucune pour décorer (maquette A2, 30 octobre 2026) ———

export type ImageDuGuide = {
  src: string;
  alt: string;
  largeur: number;
  hauteur: number;
  legende?: string;
  portrait?: boolean;
  /** Sur téléphone, la même capture cadrée plus serré */
  telephone?: { src: string; largeur: number; hauteur: number };
  /** Une image montrée moins large que la colonne et centrée sur grand écran (l'arbre des chemins) */
  moyenne?: boolean;
};

/** Un texte de remplacement et une légende, dans la langue de la page */
type TextesDUneImage = { alt: string; legende?: string };
const avec = (image: Omit<ImageDuGuide, "alt" | "legende">, t: TextesDUneImage): ImageDuGuide => ({ ...image, alt: t.alt, ...(t.legende ? { legende: t.legende } : {}) });

const COUVERTURES = [
  { src: "/guide/couverture-electro-nick.webp", largeur: 960, hauteur: 1414 },
  { src: "/guide/couverture-labyrinthe.webp", largeur: 960, hauteur: 1414 },
  { src: "/guide/couverture-bouquin.webp", largeur: 666, hauteur: 999 },
];
/** Les trois couvertures de livres : les deux de la classe du porteur, en français, et l'exemple du site dans la langue de la page */
export const couverturesDuGuide = (g: Textes, langue: Langue = "fr"): (ImageDuGuide & { titre: string; note: string })[] =>
  COUVERTURES.map((c, i) => ({ ...c, ...(i === 2 && langue !== "fr" ? { src: `/guide/couverture-bouquin-${langue}.webp` } : {}), ...g.couvertures[i] }));

/** Où se pose l'image d'une question : après le paragraphe qui commence par `apres` (ou la liste ou le tableau qui le suit), avant ou après « Dans ma classe » */
export type PlaceDeLImage =
  | { apres: string; image: "couvertures" | "schemas" | ImageDuGuide }
  | { avantDansMaClasse: true; image: ImageDuGuide }
  | { apresDansMaClasse: true; image: ImageDuGuide };

const FEUILLE = { src: "/guide/fiche-aventure-electro-nick.webp", largeur: 707, hauteur: 1000, portrait: true };
const PHOTO = { src: "/accueil/photo-des-livres.webp", largeur: 1300, hauteur: 975 };
// Les choix en onglets sous les cartes (capture du 14 novembre 2026) ; sur téléphone, l'énigme et les trois chemins qui
// se rejoignent sur la rive : l'arbre entier y tombait à 5 points
const CHEMINS = {
  src: "/guide/chemins-le-pont-effondre-onglets.webp",
  largeur: 1200,
  hauteur: 894,
  moyenne: true,
  telephone: { src: "/guide/chemins-le-pont-effondre-onglets-telephone.webp", largeur: 1062, hauteur: 957 },
};

export function imagesDuGuide(langue: Langue, g: Textes): Partial<Record<(typeof ANCRES)[number], PlaceDeLImage>> {
  const chemins = imageEn(langue, CHEMINS);
  return {
    commencer: { apres: g.reperes.montrez, image: "couvertures" },
    combien: { apres: g.reperes.rejoindre, image: "schemas" },
    objets: { apresDansMaClasse: true, image: avec(FEUILLE, g.images.feuille) },
    // L'arbre des chemins d'un petit chapitre, sous « Contrôlez les liens » (partie 10)
    ...(chemins ? { chemins: { apres: g.reperes.controlez, image: avec(chemins, g.images.chemins) } } : {}),
    // La photo des livres ouvre la page sur le résultat (partie 1)
    pourquoi: { apres: g.reperes.livre, image: avec(PHOTO, g.images.photo) },
  };
}

const DECOUPAGE = [
  { src: "/guide/partie-la-foret-engloutie.webp", largeur: 1600, hauteur: 514, telephone: { src: "/guide/partie-la-foret-engloutie-telephone.webp", largeur: 768, hauteur: 760 } },
  { src: "/guide/chapitre-la-lisiere-scenes.webp", largeur: 1600, hauteur: 668, telephone: { src: "/guide/chapitre-la-lisiere-scenes-telephone.webp", largeur: 748, hauteur: 1112 } },
];
/** Du livre à la scène (partie 4), en deux captures de l'application, sous « Découpez l'aventure » */
export const decoupageEnImages = (langue: Langue, g: Textes): ImageDuGuide[] =>
  DECOUPAGE.flatMap((image, i) => {
    const ici = imageEn(langue, image);
    return ici ? [avec(ici, [g.images.partie, g.images.chapitre][i])] : [];
  });

const ENCARTS = {
  repartir: { src: "/guide/suivi.webp", largeur: 1600, hauteur: 807, telephone: { src: "/guide/suivi-telephone.webp", largeur: 736, hauteur: 1240 } },
  relire: { src: "/guide/scenes-voisines-de-la-lanterne.webp", largeur: 1660, hauteur: 1615, telephone: { src: "/guide/scenes-voisines-de-la-lanterne-telephone.webp", largeur: 716, hauteur: 1840 } },
  // Une double page du PDF définitif, sans les marques de la version de travail
  illustrer: { src: "/guide/livre-compose-electro-nick-definitif.webp", largeur: 1597, hauteur: 1130, telephone: { src: "/guide/livre-compose-electro-nick-definitif-telephone.webp", largeur: 798, hauteur: 735 } },
};
/**
 * La capture d'un encart, cadrée sur ce qu'il annonce (revue des encarts, 3 novembre 2026) : le Suivi,
 * les scènes voisines, le livre composé. Prises sur le site local ; l'encart des chemins n'en a pas,
 * l'arbre d'un chapitre se montre sous « Contrôlez les liens ».
 */
export function imagesDesEncarts(langue: Langue, g: Textes): Partial<Record<(typeof ANCRES)[number], ImageDuGuide>> {
  const textes = { repartir: g.images.suivi, relire: g.images.voisines, illustrer: g.images.compose };
  return Object.fromEntries(
    (Object.keys(ENCARTS) as (keyof typeof ENCARTS)[]).flatMap((ancre) => {
      const ici = imageEn(langue, ENCARTS[ancre]);
      return ici ? [[ancre, avec(ici, textes[ancre])]] : [];
    }),
  );
}

// ——— Ce que lisent les moteurs et les IA (F14-AC53) ———

/** Le texte brut d'un texte du guide, sans ses marques, pour les données structurées */
export const sansMarques = (t: string) =>
  t
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/ ?\(→ [a-z-]+\)/g, "");

/** L'article et son fil d'Ariane, pour `<script type="application/ld+json">` */
export function donneesDuGuide(g: Textes, sites: Sites, langue: Langue = "fr"): Record<string, unknown> {
  const texte = g.texte;
  const site = langue === "fr" ? sites.fr : sites.langues;
  const adresse = adresseDansLaLangue(langue, ADRESSE_DU_GUIDE, sites);
  const accueil = adresseDansLaLangue(langue, "/", sites);
  const nom = NOM_DU_SITE[langue];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${adresse}#article`,
        headline: texte.titre,
        description: g.description,
        abstract: sansMarques(texte.definition),
        url: adresse,
        mainEntityOfPage: adresse,
        inLanguage: BALISES[langue],
        datePublished: DATE_DE_PUBLICATION_DU_GUIDE,
        dateModified: DATE_DU_GUIDE,
        // Deux formats, comme Google le recommande : la photo des livres (4:3) et l'image de partage (1,9:1)
        image: [`${site}/accueil/photo-des-livres.webp`, `${site}${IMAGE_DE_PARTAGE_DU_GUIDE.src}`],
        // Le même auteur que le fondateur de l'accueil, par son identifiant (audit du 7 novembre 2026)
        author: { "@type": "Person", "@id": `${site}/#nicolas`, name: AUTEUR_DU_GUIDE.nom, jobTitle: g.metier, url: accueil },
        publisher: { "@type": "Organization", "@id": `${site}/#organisation`, name: nom, email: contactPublic(langue) },
        about: [...g.sujets],
        audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
        hasPart: texte.parties.map((p) => ({ "@type": "WebPageElement", name: p.titre, url: `${adresse}#${g.ancres[p.numero - 1]}` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: nom, item: accueil },
          { "@type": "ListItem", position: 2, name: texte.titre, item: adresse },
        ],
      },
    ],
  };
}
