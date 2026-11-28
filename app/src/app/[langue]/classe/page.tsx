import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { EntreeIllustree, PASSAGES } from "@/composants/EntreeIllustree";
import { etatDuPoste } from "@/serveur/poste";
import { OuvrirLaClasse } from "./OuvrirLaClasse";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("eleves.entree"))("titre") };
}

/** Entrée des élèves, première étape : ouvrir la classe sur cet ordinateur (F06-AC43), passage 14. */
export default async function EntreeDesEleves() {
  const poste = await etatDuPoste();
  if (poste) redirect(poste.inscriptionId ? "/travail" : "/classe/qui");
  const t = await getTranslations("eleves.entree");
  return (
    <EntreeIllustree
      titre={t("titre")}
      numero={PASSAGES.eleves.vers}
      illustration="eleves"
      parole={t("parole")}
      retourAccueil
      choix={[{ phrase: t("versEnseignant"), ...PASSAGES.enseignant }]}
    >
      <OuvrirLaClasse />
    </EntreeIllustree>
  );
}
