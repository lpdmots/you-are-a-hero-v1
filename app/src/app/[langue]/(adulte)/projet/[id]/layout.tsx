import type { ReactNode } from "react";
import { LangueDuProjet } from "@/composants/LangueDuProjet";
import { exigerEnseignant } from "@/serveur/adulte";
import { projetDe } from "@/serveur/lectures";

/** Toute page d'un projet connaît la langue de son livre (F16.5) : les aides de l'IA et la dictée s'y règlent. */
export default async function DansUnProjet({ children, params }: { children: ReactNode; params: Promise<{ id: string }> }) {
  const { id } = await params;
  const projet = await projetDe(await exigerEnseignant(), id);
  return projet ? <LangueDuProjet langue={projet.langue}>{children}</LangueDuProjet> : children;
}
