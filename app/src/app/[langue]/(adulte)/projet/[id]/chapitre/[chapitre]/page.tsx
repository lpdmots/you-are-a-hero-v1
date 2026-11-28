import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { vueDuChapitre } from "@/domaine/chemins";
import { chapitresDe } from "@/domaine/recit";
import { exigerEnseignant } from "@/serveur/adulte";
import { ColonneDuProjet } from "../../_commun/EnteteProjet";
import { projetDe } from "@/serveur/lectures";
import { reglagesDuBloc } from "@/serveur/bloc-de-scenes";
import { elevesDeLaClasse, planDe } from "@/serveur/recit";
import { PageChapitre } from "./PageChapitre";

type Props = { params: Promise<{ id: string; chapitre: string }>; searchParams: Promise<{ vue?: string; scene?: string; de?: string; bloc?: string }> };

async function lire({ params }: Props) {
  const { id, chapitre: chapitreId } = await params;
  const enseignant = await exigerEnseignant();
  const projet = await projetDe(enseignant, id);
  if (!projet) return null;
  const plan = await planDe(enseignant, projet.id);
  const chapitre = chapitresDe(plan).find((c) => c.id === chapitreId);
  // Un chapitre parti dans la corbeille n'a plus de page : on revient au plan, où il se restaure
  if (!chapitre && plan.corbeille.some((x) => x.id === chapitreId)) redirect(`/projet/${projet.id}/plan`);
  if (!chapitre) return null;
  return { enseignant, projet, plan, chapitre };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lu = await lire(props);
  return { title: lu ? `${lu.chapitre.titre} — ${lu.projet.titre}` : (await getTranslations("plan.chapitre"))("titrePage") };
}

/** La page d'un chapitre : ses scènes, dans l'ordre du plan (F03.1). */
export default async function Page(props: Props) {
  const lu = await lire(props);
  if (!lu) notFound();
  const { enseignant, projet, plan, chapitre } = lu;
  const [eleves, demande, reglagesBloc] = await Promise.all([elevesDeLaClasse(enseignant, projet.classe?.id ?? null), props.searchParams, reglagesDuBloc(enseignant)]);
  return (
    <div className="page">
      {/* Venu du Livre, la colonne désigne le Livre ; sinon « Parties et chapitres » (F06-AC99) */}
      <ColonneDuProjet enseignant={enseignant} projet={projet} actif={demande.de === "livre" ? "livre" : "plan"} suivreLesImages={false} />
      <PageChapitre
        projet={{
          id: projet.id, titre: projet.titre, deClasse: projet.organisation === "classe", aChoix: projet.recit === "choix",
          classe: projet.classe ? { id: projet.classe.id, nom: projet.classe.nom } : null,
        }}
        plan={plan}
        chapitreId={chapitre.id}
        eleves={eleves}
        vue={vueDuChapitre(demande.vue, projet.recit === "choix")}
        designee={typeof demande.scene === "string" ? demande.scene : undefined}
        venuDuLivre={demande.de === "livre"}
        reglagesBloc={reglagesBloc}
        blocAuDepart={demande.bloc === "debut" && projet.recit === "choix"}
      />
    </div>
  );
}
