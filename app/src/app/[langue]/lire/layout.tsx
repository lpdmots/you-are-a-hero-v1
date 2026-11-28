import type { ReactNode } from "react";
import { TextesDesEcrans } from "@/composants/TextesDesEcrans";
import { ESPACES_DU_NAVIGATEUR } from "@/langues/catalogues";

// Le lecteur public (lien des familles, bibliothèque) : ses seuls textes, la page reste légère
const ESPACES = [...ESPACES_DU_NAVIGATEUR, "lecture"] as const;

/** Les textes du lecteur pour les composants du navigateur (F16, lot 2). */
export default function Textes({ children, params }: { children: ReactNode; params: Promise<{ langue: string }> }) {
  return <TextesDesEcrans params={params} espaces={ESPACES}>{children}</TextesDesEcrans>;
}
