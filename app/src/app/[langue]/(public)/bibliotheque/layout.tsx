import type { ReactNode } from "react";
import { TextesDesEcrans } from "@/composants/TextesDesEcrans";
import { ESPACES_DE_LA_BIBLIOTHEQUE } from "@/langues/catalogues";

/** Les textes de la bibliothèque pour les composants du navigateur (F16, lot 8). */
export default function Textes({ children, params }: { children: ReactNode; params: Promise<{ langue: string }> }) {
  return <TextesDesEcrans params={params} espaces={ESPACES_DE_LA_BIBLIOTHEQUE}>{children}</TextesDesEcrans>;
}
