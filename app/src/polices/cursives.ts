import { Playwrite_DE_Grund, Playwrite_ES, Playwrite_GB_J, Playwrite_IT_Trad, Playwrite_US_Trad } from "next/font/google";
import type { CSSProperties } from "react";
import type { Cursive } from "@/domaine/fuseaux";

/**
 * Les cursives scolaires des pays (F16.4, F16-AC16), licence OFL, hébergées avec l'application : celles des
 * documents imprimés pour une classe. Google ne les découpe pas par alphabet, donc jamais préchargées : seule une page qui imprime s'en sert. Playwrite FR
 * Trad, celle de l'identité, vient de la racine et reste celle du site dans toutes les langues.
 */
const deGrund = Playwrite_DE_Grund({ weight: ["400"], display: "swap", adjustFontFallback: false });
const es = Playwrite_ES({ weight: ["400"], display: "swap", adjustFontFallback: false });
const gbJ = Playwrite_GB_J({ weight: ["400"], display: "swap", adjustFontFallback: false });
const itTrad = Playwrite_IT_Trad({ weight: ["400"], display: "swap", adjustFontFallback: false });
const usTrad = Playwrite_US_Trad({ weight: ["400"], display: "swap", adjustFontFallback: false });

const FAMILLES: Record<Exclude<Cursive, "fr-trad">, string> = {
  "de-grund": deGrund.style.fontFamily,
  es: es.style.fontFamily,
  "gb-j": gbJ.style.fontFamily,
  "it-trad": itTrad.style.fontFamily,
  "us-trad": usTrad.style.fontFamily,
};

/** La main d'une feuille imprimée : `--f-main` y devient la cursive du pays de la classe ; rien à changer en français. */
export const styleDeLaCursive = (cursive: Cursive): CSSProperties =>
  cursive === "fr-trad" ? {} : ({ "--f-main": `${FAMILLES[cursive]}, "Segoe Script", cursive` } as CSSProperties);
