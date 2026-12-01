import { accueil } from "@/langues/pages/fr/accueil";
import { presentation as francais } from "@/langues/pages/fr/presentation";
import { PAGES } from "@/langues/pages";
import { adresseDansLaLangue, type Sites } from "@/langues/adresses";
import { BALISES, LANGUES, NOMS_DES_LANGUES, NOM_DU_SITE, type Langue } from "@/langues/langues";
import { ADRESSE_DE_L_AUTEUR_SEUL } from "./auteur-seul";
import { enEuros, type Offre } from "./offre";
import { ADRESSES_DES_EXEMPLES } from "./livres-d-exemple";
import { ADRESSE_DU_GUIDE, contactPublic } from "./pages-publiques";
import { ADRESSE_DES_PROFESSEURS } from "./professeurs";
import { ADRESSE_DES_RESSOURCES, documentsAImprimer } from "./ressources";
import { EDITEUR } from "./textes-publics";
import { afficheDe, dureeIso, numeroDe, poseeLeDe, videoDe, videosPosees } from "./tutos";

/**
 * Ce que les moteurs et les IA lisent du site (F14-AC48 ; F16.8) : `llms.txt` et les données structurées. Tout
 * y reprend ce que les pages publiques disent déjà, dans leur langue (`langues/pages/`) ; les prix sont ceux des
 * réglages, au moment où la page se compose. Sans langue dite : le français.
 */

export const NOM = NOM_DU_SITE.fr;
export const PROMESSE = accueil.promesse;
export const DEUX_RECITS = accueil.deuxRecits;
export const TITRE_DE_L_ACCUEIL = accueil.titre;
export const DESCRIPTION_DE_L_ACCUEIL = accueil.description;
/** Le troisième temps du passage 12 (F14-AC73) : ce qui vaut toujours, le PDF, puis ce qui est propre au livre-jeu */
export const LE_LIVRE_PREND_FORME = accueil.temps.livre.texte;
export const DESCRIPTION = francais.description;
export const DEFINITION = francais.definition;
export const HISTOIRE_CLASSIQUE = francais.histoireClassique;

const prixEn = (langue: Langue) => (centimes: number) => enEuros(centimes, langue).replace("\u00a0", " ");

/** Les deux sites, quand un seul est dit (les tests du français) */
const sitesDe = (site: string): Sites => ({ fr: site, langues: site });

/** `llms.txt` (llmstxt.org) : ce qu'est l'outil, pour qui, ce qu'il coûte, et où lire la suite. */
export function llmsTxt(offre: Offre, site: string | Sites, langue: Langue = "fr", autresLangues = false): string {
  const sites = typeof site === "string" ? sitesDe(site) : site;
  const adresse = (interne: string) => adresseDansLaLangue(langue, interne, sites);
  const p = PAGES[langue];
  const t = p.presentation;
  const l = t.llms;
  // « Titre : phrase » en français, « Titre: phrase » ailleurs
  const deux = langue === "fr" ? " :" : ":";
  const ligne = (nom: string, interne: string, phrase?: string) => `- [${nom}](${adresse(interne)})${phrase ? `${deux} ${phrase}` : ""}`;
  const prix = prixEn(langue);
  const etoiles = `- ${offre.paiementOuvert ? l.etoilesVendues(offre, prix) : l.etoiles(offre)}`;
  const cout = offre.livrePayant ? [`- ${l.gratuitJusqua(offre)}`, `- ${l.pass(offre, prix)}`, etoiles] : [`- ${l.gratuit}`, etoiles];
  const documents = documentsAImprimer(langue, p.ressources);
  const base = langue === "fr" ? sites.fr : sites.langues;
  return [
    `# ${NOM_DU_SITE[langue]}`,
    "",
    `> ${t.description}`,
    "",
    `## ${l.genre}`,
    "",
    t.definition,
    "",
    `## ${l.classique}`,
    "",
    t.histoireClassique,
    "",
    `## ${l.pourQui}`,
    "",
    ...l.publics.map((x) => `- ${x}`),
    "",
    `## ${l.projet}`,
    "",
    ...l.etapes.map((x, i) => `${i + 1}. ${x}`),
    "",
    l.deuxRecits,
    "",
    `## ${l.cout}`,
    "",
    ...cout,
    "",
    `## ${l.quiLeFait}`,
    "",
    l.auteur(EDITEUR.nom, contactPublic(langue)),
    "",
    `## ${l.pages}`,
    "",
    ligne(l.accueil[0], "/", l.accueil[1]),
    ligne(l.bibliotheque[0], "/bibliotheque", l.bibliotheque[1]),
    ligne(l.aide[0], "/aide", l.aide[1]),
    ligne(p.ressources.titre.replace("\u00a0", " "), ADRESSE_DES_RESSOURCES, l.ressources),
    ligne(p.guide.texte.titre, ADRESSE_DU_GUIDE, l.guide),
    ligne(p.auteurSeul.titre, ADRESSE_DE_L_AUTEUR_SEUL, l.auteurSeul),
    ligne(p.professeurs.titre, ADRESSE_DES_PROFESSEURS, l.professeurs),
    ligne(l.confidentialite[0], "/confidentialite", l.confidentialite[1]),
    ligne(l.conditions, "/conditions"),
    ligne(l.mentions, "/mentions-legales"),
    ...p.juridique.modeles.map((m) => ligne(m.nom, `/modeles/${m.cle}`, m.pour)),
    "",
    // Les mêmes pages dans les autres langues, une fois les langues ouvertes (F16.2)
    ...(autresLangues ? [`## ${l.autresLangues}`, "", ...LANGUES.filter((x) => x !== langue).map((x) => `- [${NOM_DU_SITE[x]} — ${NOMS_DES_LANGUES[x]}](${adresseDansLaLangue(x, "/", sites)})`), ""] : []),
    `## ${l.documents}`,
    "",
    `${l.documentsTexte.avant}[${l.documentsTexte.lien}](${adresse(ADRESSE_DES_RESSOURCES)})${l.documentsTexte.apres}`,
    "",
    ...documents.flatMap((d) =>
      d.versions.flatMap((v) => {
        const nom = d.versions.length > 1 ? `${d.titre} (${v.libelle})` : d.titre;
        return [`- [${nom}](${base}${v.fichier})${deux} ${d.phrase}`, ...(v.letter ? [`- [${nom}, ${p.ressources.papiers.letter}](${base}${v.letter})`] : [])];
      }),
    ),
    "",
  ].join("\n");
}

/** La visite en vidéo, telle que l'accueil la montre */
export type Video = { fichier: string; sousTitres: string | null; image: string; duree: string; publieeLe: string };

type Donnee = Record<string, unknown>;

/** La racine d'une langue : l'adresse de son site, qui fait l'identité de l'organisation et du fondateur */
const racineDe = (langue: Langue, sites: Sites) => (langue === "fr" ? sites.fr : sites.langues);
const fondateur = (langue: Langue, site: string): Donnee => ({ "@type": "Person", "@id": `${site}/#nicolas`, name: "Nicolas Coussot", jobTitle: PAGES[langue].presentation.metierDuFondateur });

/** L'accueil : l'organisation, le site, l'application et son offre, la visite en vidéo si elle est en ligne. */
export function donneesDeLAccueil(offre: Offre, adresseDuSite: string | Sites, video: Video | null, langue: Langue = "fr"): Donnee {
  const sites = typeof adresseDuSite === "string" ? sitesDe(adresseDuSite) : adresseDuSite;
  const site = racineDe(langue, sites);
  const accueilDeLaLangue = adresseDansLaLangue(langue, "/", sites);
  const t = PAGES[langue].presentation;
  const nom = NOM_DU_SITE[langue];
  const organisation = `${site}/#organisation`;
  const offres: Donnee[] = [{ "@type": "Offer", name: t.offres.gratuit, price: "0", priceCurrency: "EUR" }];
  if (offre.livrePayant) {
    offres.push({ "@type": "Offer", name: t.offres.pass, price: (offre.prixDuPass / 100).toFixed(2), priceCurrency: "EUR", description: t.offres.passDescription(offre.etoilesDuPass) });
  }
  if (offre.paiementOuvert) {
    offres.push({ "@type": "Offer", name: t.offres.etoiles(offre.etoilesDeLaRecharge), price: (offre.prixDeLaRecharge / 100).toFixed(2), priceCurrency: "EUR", description: t.offres.etoilesDescription });
  }
  const graphe: Donnee[] = [
    {
      "@type": "Organization",
      "@id": organisation,
      name: nom,
      // Le nom du site dans les autres langues : la même organisation (F16.2)
      ...(langue === "fr" ? {} : { alternateName: NOM_DU_SITE.fr, sameAs: [`${sites.fr}/`] }),
      url: `${site}/`,
      logo: `${site}/icon.svg`,
      email: contactPublic(langue),
      // Le même auteur que celui du guide, par son identifiant (audit du 7 novembre 2026)
      founder: fondateur(langue, site),
    },
    { "@type": "WebSite", "@id": `${accueilDeLaLangue}#site`, name: nom, url: accueilDeLaLangue, inLanguage: BALISES[langue], publisher: { "@id": organisation } },
    {
      "@type": "WebApplication",
      name: nom,
      url: accueilDeLaLangue,
      description: t.description,
      applicationCategory: "EducationalApplication",
      operatingSystem: t.systeme,
      inLanguage: BALISES[langue],
      audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
      // Le livre gratuit (8 novembre 2026) : l'outil s'utilise sans payer, l'IA seule se paie
      isAccessibleForFree: !offre.livrePayant,
      publisher: { "@id": organisation },
      offers: offres,
    },
  ];
  if (video) {
    graphe.push({
      "@type": "VideoObject",
      name: t.video.nom,
      description: t.video.description,
      thumbnailUrl: `${site}${video.image}`,
      contentUrl: `${site}${video.fichier}`,
      uploadDate: video.publieeLe,
      duration: video.duree,
      inLanguage: BALISES[langue],
      publisher: { "@id": organisation },
    });
  }
  return { "@context": "https://schema.org", "@graph": graphe };
}

/**
 * L'« Aide » : ses tutos vidéo, un `VideoObject` chacun, sur le modèle de la visite de l'accueil
 * (F14-AC64) ; seuls les tutos posés dans cette langue, dans l'ordre de la page, puis la vidéo hors série (F14-AC68).
 */
export function donneesDesTutos(adresseDuSite: string | Sites, langue: Langue = "fr", titreDe: (cle: string) => string | null = () => null): Donnee {
  const sites = typeof adresseDuSite === "string" ? sitesDe(adresseDuSite) : adresseDuSite;
  const site = racineDe(langue, sites);
  const organisation = `${site}/#organisation`;
  const t = PAGES[langue].aide;
  return {
    "@context": "https://schema.org",
    "@graph": videosPosees(langue).map((v) => ({
      "@type": "VideoObject",
      "@id": `${adresseDansLaLangue(langue, "/aide", sites)}#${"horsSerie" in v ? "video" : "tuto"}-${v.cle}`,
      name: "horsSerie" in v ? (titreDe(v.cle) ?? v.titre) : t.tuto(numeroDe(v), titreDe(v.cle) ?? v.titre),
      description: t.descriptions[v.cle] ?? v.description,
      thumbnailUrl: `${site}${afficheDe(v, langue)}`,
      contentUrl: `${site}${videoDe(v, langue)}`,
      uploadDate: poseeLeDe(v, langue),
      duration: dureeIso(v),
      inLanguage: BALISES[langue],
      isAccessibleForFree: true,
      publisher: { "@id": organisation },
    })),
  };
}

/** L'« Aide » : ses questions, telles qu'elle les affiche. */
export function donneesDeLAide(questions: { question: string; reponse: string }[], langue: Langue = "fr"): Donnee {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(langue === "fr" ? {} : { inLanguage: BALISES[langue] }),
    mainEntity: questions.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.reponse } })),
  };
}

/** Le JSON d'une balise `<script type="application/ld+json">`, sans fermeture de balise possible */
export const enJsonLd = (donnee: Donnee): string => JSON.stringify(donnee).replace(/</g, "\\u003c");

/**
 * Le passage 27 de l'accueil, quand le livre de la classe du porteur, « Électro Nick », y est à côté d'un livre
 * d'exemple du site (F14-AC78) : ce que l'accueil dit de chacun. L'exemple n'est jamais dit écrit par des élèves ;
 * l'accueil ne dit pas non plus qui l'a écrit. Les adresses sont celles des livres dans la bibliothèque.
 */
export const LIVRE_DE_LA_CLASSE = "electro-nick";
export const HISTOIRE_D_EXEMPLE = ADRESSES_DES_EXEMPLES.fr.herisson;
export const EXEMPLES_A_L_ACCUEIL: Record<string, { classe: string; exemple: string }> = {
  "bouquin-mene-l-enquete": {
    classe: "Électro Nick a été écrit par mes élèves, puis imprimé et lu par leurs familles.",
    exemple: "Bouquin mène l’enquête propose une aventure plus courte, destinée aux jeunes lecteurs.",
  },
  [HISTOIRE_D_EXEMPLE]: {
    classe: "Électro Nick, un livre dont vous êtes le héros, a été écrit par mes élèves, puis imprimé et lu par leurs familles.",
    // « un exemple du site » retiré par le porteur le 25 novembre 2026
    exemple: "Le hérisson qui voulait voir la mer est une histoire classique pour les plus jeunes.",
  },
};
/** L'exemple du site posé à côté du livre de la classe, s'il y en a un : son adresse ; rien pour toute autre paire. */
export const exempleALAccueil = (adresses: readonly string[]): string | null =>
  adresses.length === 2 && adresses.includes(LIVRE_DE_LA_CLASSE) ? (adresses.find((a) => a in EXEMPLES_A_L_ACCUEIL) ?? null) : null;
/** « Lire un exemple », sous la question de l'« Aide » sur l'histoire classique : le livre s'ouvre dans le lecteur. */
export const adresseDeLHistoireDExemple = (langue: Langue): string => `/lire/bibliotheque/${ADRESSES_DES_EXEMPLES[langue].herisson}`;
