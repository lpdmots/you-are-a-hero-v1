import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { demandeDepuis } from "@/domaine/bibliotheque-publique";
import { livresPublies } from "@/serveur/bibliotheque-publique";
import { langueOuSource } from "@/langues/langues";
import { Bibliotheque } from "./Bibliotheque";
import { avecSesSoeurs } from "@/serveur/langues";

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export async function generateMetadata({ params }: { params: Promise<{ langue: string }> }): Promise<Metadata> {
  const t = await getTranslations({ locale: langueOuSource((await params).langue), namespace: "bibliotheque" });
  return avecSesSoeurs({ title: t("onglet"), description: t("description"), alternates: { canonical: "/bibliotheque" } }, params);
}

type Props = { searchParams: Promise<{ tri?: string; age?: string; type?: string; q?: string; langue?: string }> };

/** `/bibliotheque` (F15-AC11, AC12) : ouverte aux moteurs, au plan du site et à `llms.txt`. */
export default async function Page({ searchParams }: Props) {
  const [livres, demande] = await Promise.all([livresPublies(), searchParams]);
  return <Bibliotheque livres={livres} demande={demandeDepuis(demande)} ouvert={null} />;
}
