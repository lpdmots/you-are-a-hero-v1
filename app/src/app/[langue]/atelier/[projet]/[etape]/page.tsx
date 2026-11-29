import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { AidesIa } from "@/composants/AidesIa";
import { LangueDuProjet } from "@/composants/LangueDuProjet";
import { Messages } from "@/composants/Messages";
import { estRubrique } from "@/domaine/preparation";
import { exigerEnseignant } from "@/serveur/adulte";
import { projetDe } from "@/serveur/lectures";
import { planDe, preparationDe } from "@/serveur/recit";
import { Projection } from "./Projection";

type Props = { params: Promise<{ projet: string; etape: string }>; searchParams: Promise<{ heros?: string | string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { etape } = await params;
  const t = await getTranslations("preparation");
  return { title: estRubrique(etape) ? t("projection.titreEtape", { etape: t(`etapes.${etape}`) }) : t("projection.titre") };
}

/**
 * « Projeter » (F02, 17 octobre 2026) : une étape de l'histoire de la Préparation, le même écran
 * en grand, sans la barre de l'application. La page reste celle de l'enseignant : la projeter ne
 * donne aucun accès aux élèves (F02-AC04). Elle n'existe que pour un projet de classe.
 */
export default async function PageProjection({ params, searchParams }: Props) {
  const { projet: projetId, etape } = await params;
  const { heros } = await searchParams;
  const enseignant = await exigerEnseignant();
  const projet = await projetDe(enseignant, projetId);
  if (!projet || projet.organisation !== "classe" || !estRubrique(etape)) notFound();
  const [preparation, plan] = await Promise.all([preparationDe(enseignant, projet.id), planDe(enseignant, projet.id)]);
  if (!preparation) notFound();
  return (
    <Messages>
      <AidesIa reglages={enseignant.reglagesIa}>
        <LangueDuProjet langue={projet.langue}>
          <Projection
            projet={{ id: projet.id, titre: projet.titre, organisation: projet.organisation, recit: projet.recit, langue: projet.langue, herosAbsent: projet.herosAbsent }}
            etape={etape}
            onglet={typeof heros === "string" ? heros : null}
            preparation={preparation}
            plan={plan}
          />
        </LangueDuProjet>
      </AidesIa>
    </Messages>
  );
}
