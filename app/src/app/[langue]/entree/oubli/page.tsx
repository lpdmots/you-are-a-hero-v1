import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { EntreeIllustree, PASSAGES } from "@/composants/EntreeIllustree";
import { FormulaireOubli } from "../FormulaireEntree";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("entree.oubli"))("titre") };
}

export default async function Oubli({ searchParams }: { searchParams: Promise<{ lien?: string }> }) {
  const [{ lien }, t] = await Promise.all([searchParams, getTranslations("entree.oubli")]);
  return (
    <EntreeIllustree
      titre={t("titre")}
      numero={PASSAGES.oubli.vers}
      illustration="enseignant"
      retourAccueil
      aide={lien === "perime" ? t("perime") : t("aide")}
      choix={[{ phrase: t("versConnexion"), ...PASSAGES.enseignant }]}
    >
      <FormulaireOubli />
    </EntreeIllustree>
  );
}
