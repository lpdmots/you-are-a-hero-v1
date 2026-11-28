import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { formaterDate } from "@/langues/formats";
import type { Langue } from "@/langues/langues";
import { exigerEnseignant } from "@/serveur/adulte";
import { ficheDuProjet } from "@/serveur/fiche-histoire";
import { cursiveDeLaClasse } from "@/domaine/fuseaux";
import { classeDe, projetDe } from "@/serveur/lectures";
import { ColonneDuProjet } from "../_commun/EnteteProjet";
import { FicheDeLHistoire } from "./FicheDeLHistoire";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("preparation.fiche"))("titre") };
}

/** « 18 novembre 2026 », à l'heure de Paris : sur la feuille, la version que l'élève a en main. */
const aujourdhui = (langue: Langue, fuseau: string) => formaterDate(langue, new Date(), { day: "numeric", month: "long", year: "numeric" }, fuseau);

type Props = { params: Promise<{ id: string }> };

/**
 * La fiche de l'histoire à imprimer (F02.1) : ouverte depuis la Préparation, pour l'adulte seul.
 * Un élève n'a pas de session d'adulte : il est renvoyé à l'entrée sans rien voir (F02-AC24).
 */
export default async function Page({ params }: Props) {
  const { id } = await params;
  const enseignant = await exigerEnseignant();
  const [projet, lue] = await Promise.all([projetDe(enseignant, id), ficheDuProjet(enseignant, id)]);
  if (!projet || !lue) notFound();
  // La cursive du pays de la classe (F16-AC16) ; un projet personnel garde celle du site
  const classe = projet.classe ? await classeDe(enseignant, projet.classe.id) : null;
  return (
    <div className="page">
      <ColonneDuProjet enseignant={enseignant} projet={projet} actif="preparation" />
      <FicheDeLHistoire projetId={projet.id} fiche={lue.fiche} masquees={lue.masquees} retour={`/projet/${projet.id}/preparation`} aJourDu={aujourdhui(await getLocale(), enseignant.fuseau)} papier={enseignant.papier} cursive={classe ? cursiveDeLaClasse(classe.langue, classe.fuseau) : "fr-trad"} />
    </div>
  );
}
