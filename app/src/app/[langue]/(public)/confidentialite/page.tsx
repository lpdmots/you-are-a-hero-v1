import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { documentDuJour } from "@/domaine/textes-publics";
import { langueOuSource } from "@/langues/langues";
import { PAGES } from "@/langues/pages";
import { avecSesSoeurs } from "@/serveur/langues";
import { offreActuelle } from "@/serveur/offre";
import { PageDeTexte } from "../PageDeTexte";

type Props = { params: Promise<{ langue: string }> };

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = PAGES[langueOuSource((await params).langue)].juridique.confidentialite;
  return avecSesSoeurs({ title: d.titre, description: d.chapeau, alternates: { canonical: "/confidentialite" } }, params);
}

// Ce que la page dit des ventes hors de l'Union suit leur interrupteur (F16.7), relu toutes les cinq minutes au plus
export const revalidate = 300;

export default async function Page({ params }: Props) {
  const langue = langueOuSource((await params).langue);
  setRequestLocale(langue);
  return <PageDeTexte document={documentDuJour(PAGES[langue].juridique.confidentialite, await offreActuelle(langue))} langue={langue} interne="/confidentialite" />;
}
