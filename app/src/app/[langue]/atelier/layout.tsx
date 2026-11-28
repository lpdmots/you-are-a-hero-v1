import type { ReactNode } from "react";
import { TextesDesEcrans } from "@/composants/TextesDesEcrans";

/** Les textes des écrans de l'application pour les composants du navigateur (F16, lot 2). */
export default function Textes({ children, params }: { children: ReactNode; params: Promise<{ langue: string }> }) {
  return <TextesDesEcrans params={params}>{children}</TextesDesEcrans>;
}
