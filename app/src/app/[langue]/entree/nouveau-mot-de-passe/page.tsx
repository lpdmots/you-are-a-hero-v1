import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { EntreeIllustree } from "@/composants/EntreeIllustree";
import { enseignantCourant, sessionDeRecuperation } from "@/serveur/adulte";
import { FormulaireNouveauMotDePasse } from "../FormulaireEntree";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("entree.nouveau"))("titre") };
}

export default async function NouveauMotDePasse() {
  // Cette page ne s'ouvre qu'après le lien reçu par courriel
  if (!(await sessionDeRecuperation())) redirect((await enseignantCourant()) ? "/" : "/entree/oubli?lien=perime");
  const t = await getTranslations("entree.nouveau");
  return (
    <EntreeIllustree titre={t("titre")} illustration="enseignant" aide={t("aide")}>
      <FormulaireNouveauMotDePasse />
    </EntreeIllustree>
  );
}
