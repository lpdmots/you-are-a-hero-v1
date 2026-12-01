import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { cheminDansLaLangue } from "./src/langues/adresses";
import { LANGUES } from "./src/langues/langues";

// Les textes de l'outil dans ses cinq langues (F16) : la langue de chaque requête, et son catalogue
const avecLesLangues = createNextIntlPlugin("./src/langues/requete.ts");

// Chaque page dépend de la personne connectée et de l'état de ses accès, qui
// doivent se lire à l'instant : pas de composants mis en cache (voir
// docs/architecture.md, « Réalisation de l'étape 1 »).
// Le livre est composé par Chromium sur le serveur (ADR 0003) : Playwright et le Chromium de
// Vercel restent hors du paquet, et les fichiers que la composition lit sur le disque — Paged.js
// et les polices du livre — partent avec les fonctions qui composent.
const FICHIERS_DU_LIVRE = [
  "./node_modules/pagedjs/dist/paged.js",
  "./node_modules/@fontsource/vollkorn/latin*.css",
  "./node_modules/@fontsource/vollkorn/files/vollkorn-latin*.woff2",
  "./node_modules/@fontsource/atkinson-hyperlegible-next/latin*.css",
  "./node_modules/@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin*.woff2",
  "./node_modules/@fontsource/andika/latin*.css",
  "./node_modules/@fontsource/andika/files/andika-latin*.woff2",
  "./node_modules/@sparticuz/chromium/bin/**",
  // Playwright lit ses propres fichiers à l'exécution (browsers.json…), que le traçage ne voit pas
  "./node_modules/playwright-core/**",
];

/**
 * Les pages publiques que le navigateur peut garder, dans les mots des autres langues (F16, lot 8), comme en français :
 * l'accueil, l'aide, les textes et les modèles.
 */
const PAGES_GARDEES = LANGUES.filter((l) => l !== "fr").flatMap((langue) => [
  ...["/", "/aide", "/confidentialite", "/conditions", "/mentions-legales"].map((p) => cheminDansLaLangue(langue, p).slice(1)).filter(Boolean),
  `${cheminDansLaLangue(langue, "/modeles").slice(1)}/[^/]+`,
]);

/** Les adresses du site avant son nom de domaine (étape 1 et étape 7), renvoyées au .com */
const ANCIENNES_ADRESSES = ["il-etait-une-classe.vercel.app", "you-are-a-hero-v1.vercel.app"];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // 90 pour les captures de l'accueil, pleines de petit texte (Next 16 n'accepte que les qualités listées)
  images: { qualities: [75, 90] },
  serverExternalPackages: ["playwright-core", "@sparticuz/chromium"],
  outputFileTracingIncludes: {
    "/livre/**": FICHIERS_DU_LIVRE,
    "/diagnostic/**": FICHIERS_DU_LIVRE,
  },
  // Aucune fonction ne lit ces dossiers sur le disque : `public/`, 660 Mo avec les vidéos, est servi par le CDN, et une
  // fonction qui l'embarquerait passerait la limite de 250 Mo de Vercel, ce qui fait échouer le déploiement (F16, lot 12)
  outputFileTracingExcludes: {
    "/**": ["./public/**", "./sauvegardes/**", "./essais-ia/**", "./test-results/**"],
  },
  // Une seule adresse pour le site (F14-AC46) : les deux noms en vercel.app renvoient au .com, à la même
  // page. La tâche de la nuit, que Vercel appelle, répond sans redirection. Les préversions, à d'autres
  // noms, ne sont pas touchées.
  async redirects() {
    // La copie de l'accueil gardée en cache ne s'ouvre qu'à l'adresse de l'accueil (F14-AC47)
    const vitrine = { source: "/vitrine", destination: "/", permanent: true };
    // Le modèle d'autorisation retiré le 19 novembre 2026 : son adresse et son fichier mènent à la lettre aux
    // familles, dont le coupon le remplace (F14-AC61)
    const autorisation = { source: "/modeles/autorisation-de-diffusion/:fichier(fichier)?", destination: "/ressources#lettre-aux-familles", permanent: true };
    const site = process.env.ADRESSE_SITE?.replace(/\/$/, "");
    if (process.env.VERCEL_ENV !== "production" || !site) return [vitrine, autorisation];
    return [vitrine, autorisation, ...ANCIENNES_ADRESSES.flatMap((hote) => [
      { source: "/", has: [{ type: "host" as const, value: hote }], destination: `${site}/`, permanent: true },
      {
        source: "/:chemin((?!taches(?:/|$)).+)",
        has: [{ type: "host" as const, value: hote }],
        destination: `${site}/:chemin`,
        permanent: true,
      },
    ])];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // L'application ne s'affiche dans aucune autre page
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "same-origin" },
          // Le micro, pour la dictée de l'adulte (F07.4) : ce site seulement, jamais une page qu'il afficherait
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" },
        ],
      },
      {
        // Ni l'espace des élèves ni le lecteur ne dictent : le micro y reste fermé
        source: "/:espace(classe|travail|lire)/:path*",
        headers: [{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }],
      },
      {
        // Le lien de lecture se transmet, mais ne se répertorie pas (F12.1, « Non-référencement »)
        source: "/lire/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Le même lecteur, dans la langue de la page d'où l'on vient (F16, lot 8)
        source: "/:prefixe(de|es|it)/lire/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Des pages propres à chacun : ni le navigateur d'un poste partagé ni un relais ne
        // les gardent. Les fichiers de l'application, les illustrations et les images de l'accueil,
        // eux, se gardent ; les images de repérage disent elles-mêmes qu'elles ne se gardent que
        // chez la personne. Les pages publiques aussi, les mêmes pour tous : l'adulte connecté et le
        // poste d'une classe sont renvoyés avant l'accueil, par le proxy (F14-AC47). Les tutos de
        // l'« Aide » se gardent comme la visite : une vidéo revue ne se télécharge pas deux fois (F14-AC64).
        source: `/((?!_next/static|_next/image|illustrations/|images/|accueil/|tutos/|(?:vitrine|aide|confidentialite|conditions|mentions-legales|modeles/[^/]+|llms\\.txt|(?:de|es|it)/llms\\.txt|${PAGES_GARDEES.join("|")})?$).*)`,
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
    ];
  },
};

export default avecLesLangues(nextConfig);
