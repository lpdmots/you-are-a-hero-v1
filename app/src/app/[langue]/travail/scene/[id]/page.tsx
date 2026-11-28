import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound, redirect } from "next/navigation";
import { Messages } from "@/composants/Messages";
import { langueOuSource } from "@/langues/langues";
import { nomPourLesEleves } from "@/serveur/adulte";
import { mesEncouragements } from "@/serveur/encouragements";
import { contexteDeTravail, sceneDuPoste } from "@/serveur/recit-eleve";
import { EnteteEleve } from "../../EnteteEleve";
import { SceneEleve } from "./SceneEleve";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("eleveScene.scene"))("titrePage") };
}

/**
 * Une scène ouverte par un élève : il y écrit si elle est dans son chapitre et que
 * personne d'autre ne s'en occupe (F03-AC17, F06-AC20, AC62), sinon il la lit. Une scène
 * qu'il ne peut pas lire n'a pas de page (F06-AC21).
 */
export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ de?: string }> }) {
  const { id } = await params;
  const { de } = await searchParams;
  const contexte = await contexteDeTravail();
  if (!contexte.ouvert) redirect("/travail");
  const scene = await sceneDuPoste(contexte, id);
  if (!scene) notFound();
  // Les tampons que cet élève a reçus sur cette scène, et eux seuls (F07-AC80, AC82)
  const encouragements = (await mesEncouragements(contexte, scene.projetId)).tampons.filter((t) => t.sceneId === scene.id).map((t) => t.categorie);
  // Le nom de l'enseignant dans la langue de la classe (F16.6) ; « nomDonne » : l'adulte en a-t-il écrit un ?
  const prof = nomPourLesEleves(contexte.nomAffiche, langueOuSource(await getLocale()));
  return (
    <Messages>
      <EnteteEleve contexte={contexte} auTravail />
      <main className="page page--eleve">
        <SceneEleve scene={scene} prof={prof} nomDonne={contexte.nomAffiche?.trim() ? "oui" : "non"} eleves={contexte.eleves} encouragements={encouragements} venuDesChemins={de === "chemins"} />
      </main>
    </Messages>
  );
}
