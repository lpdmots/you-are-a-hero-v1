import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { EntreeIllustree, PASSAGES } from "@/composants/EntreeIllustree";
import { enseignantCourant } from "@/serveur/adulte";
import { FormulaireEntree } from "./FormulaireEntree";

// « Se connecter », comme le bouton de la barre du haut : l'auteur seul y entre aussi (24 novembre 2026, F01-AC27)
export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("entree.connexion"))("titre") };
}

/** Entrée de l'enseignant (F01-AC27), passage 7 ; « rendez-vous au 3 » mène à l'inscription (F14). */
export default async function Entree({ searchParams }: { searchParams: Promise<{ refus?: string; compte?: string }> }) {
  if (await enseignantCourant()) redirect("/");
  const [{ refus, compte }, t] = await Promise.all([searchParams, getTranslations("entree.connexion")]);
  return (
    <EntreeIllustree
      titre={t("titre")}
      numero={PASSAGES.enseignant.vers}
      illustration="enseignant"
      retourAccueil
      aide={compte === "supprime" ? <span role="status">{t("supprime")}</span> : undefined}
      choix={[
        { phrase: t("versInscription"), ...PASSAGES.inscription },
        { phrase: t("versEleves"), ...PASSAGES.eleves },
      ]}
    >
      <FormulaireEntree refus={refus} />
    </EntreeIllustree>
  );
}
