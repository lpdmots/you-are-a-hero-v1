import type { ReactNode } from "react";
import { TextesDesEcrans } from "@/composants/TextesDesEcrans";
import { ESPACES_DES_ELEVES } from "@/langues/catalogues";
import { cursiveDeLaClasse } from "@/domaine/fuseaux";
import { styleDeLaCursive } from "@/polices/cursives";
import { posteDansSaLangue } from "@/serveur/langue-du-poste";

/**
 * Les textes des écrans de l'élève pour les composants du navigateur, dans la langue de sa classe et à son
 * heure (F16, lots 2 et 3) ; les prénoms y sont dans la cursive du pays de la classe, comme sur les étiquettes
 * (F16-AC16, étendu à l'écran par le porteur le 28 novembre 2026), le logo gardant la sienne.
 */
export default async function Textes({ children, params }: { children: ReactNode; params: Promise<{ langue: string }> }) {
  const poste = await posteDansSaLangue((await params).langue);
  return (
    <TextesDesEcrans params={params} espaces={ESPACES_DES_ELEVES} fuseau={poste?.fuseau}>
      <div style={{ display: "contents", ...(poste ? styleDeLaCursive(cursiveDeLaClasse(poste.langue, poste.fuseau)) : {}) }}>{children}</div>
    </TextesDesEcrans>
  );
}
