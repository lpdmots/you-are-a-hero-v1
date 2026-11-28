import type { Metadata } from "next";
import { CONFIDENTIALITE } from "@/domaine/textes-publics";
import { PageDeTexte } from "../PageDeTexte";
import { avecSesSoeurs } from "@/serveur/langues";

const METADATA: Metadata = { title: CONFIDENTIALITE.titre, description: CONFIDENTIALITE.chapeau, alternates: { canonical: "/confidentialite" } };

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export const generateMetadata = ({ params }: { params: Promise<{ langue: string }> }) => avecSesSoeurs(METADATA, params);

export default function Page() {
  return <PageDeTexte document={CONFIDENTIALITE} />;
}
