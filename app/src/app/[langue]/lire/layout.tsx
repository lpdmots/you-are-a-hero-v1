import type { ReactNode } from "react";
import { TextesDesEcrans } from "@/composants/TextesDesEcrans";
import { ESPACES_DU_LECTEUR } from "@/langues/catalogues";

/** Les textes du lecteur pour les composants du navigateur (F16, lot 2). */
export default function Textes({ children, params }: { children: ReactNode; params: Promise<{ langue: string }> }) {
  return <TextesDesEcrans params={params} espaces={ESPACES_DU_LECTEUR}>{children}</TextesDesEcrans>;
}
