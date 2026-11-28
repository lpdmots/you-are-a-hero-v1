import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { EntreeIllustree, PASSAGES } from "@/composants/EntreeIllustree";
import { enseignantCourant } from "@/serveur/adulte";
import { FormulaireInscription } from "../FormulaireEntree";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("entree.inscription"))("titre") };
}

/** Inscription libre d'un adulte (F14) : sans invitation, sans projet d'exemple créé d'office. */
export default async function Inscription() {
  if (await enseignantCourant()) redirect("/");
  const t = await getTranslations("entree.inscription");
  return (
    <EntreeIllustree
      titre={t("titre")}
      numero={PASSAGES.inscription.vers}
      illustration="inscription"
      retourAccueil
      choix={[{ phrase: t("versConnexion"), ...PASSAGES.enseignant }]}
    >
      <FormulaireInscription />
    </EntreeIllustree>
  );
}
