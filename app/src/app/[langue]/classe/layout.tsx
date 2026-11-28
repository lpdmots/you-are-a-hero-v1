import type { ReactNode } from "react";
import { TextesDesEcrans } from "@/composants/TextesDesEcrans";
import { ESPACES_DES_ELEVES } from "@/langues/catalogues";
import { posteDansSaLangue } from "@/serveur/langue-du-poste";

/**
 * Les textes des écrans de l'élève pour les composants du navigateur, dans la langue de sa classe et à son
 * heure (F16, lots 2 et 3).
 */
export default async function Textes({ children, params }: { children: ReactNode; params: Promise<{ langue: string }> }) {
  const poste = await posteDansSaLangue((await params).langue);
  return (
    <TextesDesEcrans params={params} espaces={ESPACES_DES_ELEVES} fuseau={poste?.fuseau}>
      {children}
    </TextesDesEcrans>
  );
}
