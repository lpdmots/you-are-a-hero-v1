import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Andika, Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, Vollkorn } from "next/font/google";
import localFont from "next/font/local";
import { Mesure } from "@/composants/Mesure";
import { MarquePret } from "@/composants/Pret";
import { textesDuNavigateur } from "@/langues/catalogues";
import { FUSEAU_PAR_DEFAUT } from "@/langues/formats";
import { LANGUES, NOM_DU_SITE, estLangue } from "@/langues/langues";
import "@/styles/jetons.css";
import "@/styles/base.css";
import "@/styles/formes.css";
import "@/styles/recit.css";
import "@/styles/copie.css";
import "@/styles/suivi.css";
import "@/styles/fiches.css";
import "@/styles/encouragements.css";
import "@/styles/livre.css";
import "@/styles/lecture.css";
import "@/styles/lecteur.css";

// Les trois voix du système « Cahiers d'aventure », hébergées avec l'application :
// l'outil, le récit, la main de l'élève ; Andika pour les chiffres que l'élève lit. La main est la
// cursive traditionnelle des écoles françaises, celle aussi du nom dans le logo (22 octobre 2026).
// Seul le latin des polices du premier écran est préchargé (F14, audit du 24 octobre 2026 : dix fichiers
// préchargés retardaient le titre de l'accueil sur mobile) ; les autres sous-ensembles et polices restent
// déclarés et se chargent quand une page s'en sert.
const outil = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--police-outil", display: "swap", adjustFontFallback: false });
const code = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], preload: false, variable: "--police-code", display: "swap", adjustFontFallback: false });
const recit = Vollkorn({ subsets: ["latin"], variable: "--police-recit", display: "swap" });
// La main, Playwrite FR Trad (licence OFL), servie depuis le dépôt : Google ne la découpe pas par
// alphabet, et next/font ne précharge que ce qu'il découpe. Préchargée, elle arrive avant le titre
// de l'accueil qu'elle écrit (F14, audit du 24 octobre 2026). Un seul fichier variable, 300 et 400.
const main = localFont({ src: [{ path: "../../polices/playwrite-fr-trad.woff2", weight: "300 400", style: "normal" }], variable: "--police-main", display: "swap" });
const chiffres = Andika({ subsets: ["latin"], preload: false, weight: ["400", "700"], variable: "--police-chiffres", display: "swap" });

// Chaque langue a sa racine (F16) : les pages publiques se gardent en cache dans chacune, `<html lang>` dit la bonne
export function generateStaticParams() {
  return LANGUES.map((langue) => ({ langue }));
}

type Parametres = { params: Promise<{ langue: string }> };

export async function generateMetadata({ params }: Parametres): Promise<Metadata> {
  const { langue } = await params;
  if (!estLangue(langue)) return {};
  const t = await getTranslations({ locale: langue, namespace: "site" });
  const nom = NOM_DU_SITE[langue];
  return { title: { default: nom, template: `%s — ${nom}` }, description: t("description"), robots: { index: false, follow: false } };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default async function Racine({ children, params }: Parametres & { children: ReactNode }) {
  const { langue } = await params;
  // Le proxy pose toujours une langue connue : une autre est une adresse qui n'existe pas
  if (!estLangue(langue)) notFound();
  setRequestLocale(langue);
  return (
    <html lang={langue} className={`${outil.variable} ${code.variable} ${recit.variable} ${main.variable} ${chiffres.variable}`}>
      <body>
        <NextIntlClientProvider locale={langue} messages={textesDuNavigateur(langue)} timeZone={FUSEAU_PAR_DEFAUT}>
          {children}
        </NextIntlClientProvider>
        <MarquePret />
        <Mesure />
      </body>
    </html>
  );
}
