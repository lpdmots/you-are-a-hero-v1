import type { Metadata } from "next";
import { MENTIONS_LEGALES } from "@/domaine/textes-publics";
import { PageDeTexte } from "../PageDeTexte";
import { avecSesSoeurs } from "@/serveur/langues";

const METADATA: Metadata = { title: MENTIONS_LEGALES.titre, description: MENTIONS_LEGALES.chapeau, alternates: { canonical: "/mentions-legales" } };

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export const generateMetadata = ({ params }: { params: Promise<{ langue: string }> }) => avecSesSoeurs(METADATA, params);

export default function Page() {
  return <PageDeTexte document={MENTIONS_LEGALES} />;
}
