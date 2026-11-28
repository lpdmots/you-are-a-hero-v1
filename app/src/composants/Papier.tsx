"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { DIMENSIONS_DU_PAPIER, papierDuNavigateur, type Papier } from "@/domaine/papier";

/** Le papier du compte (F16-AC17) ; tant qu'il n'en a pas choisi, celui que propose le navigateur, lu une fois la page ouverte. */
export function usePapier(duCompte: Papier | null): Papier {
  const [propose, setPropose] = useState<Papier>("a4");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- la langue du navigateur ne se lit qu'une fois la page ouverte
    setPropose(papierDuNavigateur(navigator.languages?.length ? navigator.languages : [navigator.language]));
  }, []);
  return duCompte ?? propose;
}

/** Les dimensions de la feuille, pour les feuilles de style qui la dessinent (`--papier-l`, `--papier-h`, `--papier-forme`). */
export const styleDuPapier = (papier: Papier): CSSProperties => {
  const { largeur, hauteur } = DIMENSIONS_DU_PAPIER[papier];
  return { "--papier-l": `${largeur}mm`, "--papier-h": `${hauteur}mm`, "--papier-forme": `${largeur} / ${hauteur}` } as CSSProperties;
};

/** Le format de la page à l'impression, quand ce n'est pas l'A4 des feuilles de style. Une règle `@page` ne lit pas de variable. */
export function PageImprimee({ papier }: { papier: Papier }) {
  return papier === "letter" ? <style>{"@media print { @page { size: letter; } }"}</style> : null;
}
