import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getTranslations } from "next-intl/server";
import { exigerEnseignant } from "@/serveur/adulte";
import { mesClasses } from "@/serveur/lectures";
import { MesClasses } from "./MesClasses";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("classes"))("titre") };
}

export default async function PageMesClasses({ searchParams }: { searchParams: Promise<{ nouvelle?: string; message?: string }> }) {
  const enseignant = await exigerEnseignant();
  const [{ nouvelle, message }, classes, magasin, t] = await Promise.all([searchParams, mesClasses(enseignant), cookies(), getTranslations("classes")]);
  return (
    <MesClasses
      classes={classes}
      langueDuCompte={enseignant.langue}
      fuseauDuCompte={enseignant.fuseau}
      aujourdhui={new Date().toISOString()}
      aideMasquee={enseignant.aidesMasquees.includes("classes")}
      aideVue={magasin.get("aide-classes")?.value === "vue"}
      nouvelle={nouvelle === "1"}
      message={message === "supprimee" ? t("messages.supprimee") : null}
    />
  );
}
