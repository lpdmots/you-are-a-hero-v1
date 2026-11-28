import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { libelleAnnee } from "@/domaine/annee";
import { exigerEnseignant } from "@/serveur/adulte";
import { adresseDeLaClasse } from "@/serveur/langues";
import { classeDe, mesClasses } from "@/serveur/lectures";
import { PageClasse } from "./PageClasse";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ message?: string; terminer?: string; nombre?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [classe, t] = await Promise.all([(async () => classeDe(await exigerEnseignant(), (await params).id))(), getTranslations("classes")]);
  return { title: classe ? t("titreClasse", { nom: classe.nom, annee: libelleAnnee(classe.anneeDebut, classe.anneeCivile) }) : t("titre") };
}

export default async function UneClasse({ params, searchParams }: Props) {
  const enseignant = await exigerEnseignant();
  const [{ id }, { message, terminer, nombre }, t] = await Promise.all([params, searchParams, getTranslations("classes.messages")]);
  const classe = await classeDe(enseignant, id);
  if (!classe) notFound();

  // Proposé à la création d'une classe pour une année suivante, jamais d'office (F01-AC20)
  const ancienne = terminer ? (await mesClasses(enseignant)).find((c) => c.id === terminer && c.enCours && c.id !== classe.id) : null;
  const adresse = adresseDeLaClasse(classe.langue, (await headers()).get("host"));
  const n = Number(nombre) || 0;

  return (
    <PageClasse
      classe={classe}
      adresse={adresse}
      aideMasquee={enseignant.aidesMasquees.includes("classes")}
      ancienne={ancienne ? { id: ancienne.id, nom: ancienne.nom, annee: libelleAnnee(ancienne.anneeDebut, ancienne.anneeCivile), projets: ancienne.projets.length } : null}
      message={
        message === "creee"
          ? t("creee", { nom: classe.nom })
          : message === "inscrits" && n
            ? t("inscrits", { n })
            : null
      }
    />
  );
}
