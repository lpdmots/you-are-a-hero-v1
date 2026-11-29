import { redirect } from "next/navigation";
import { enseignantCourant } from "@/serveur/adulte";
import { projetDe } from "@/serveur/lectures";
import { etatDuPoste } from "@/serveur/poste";
import { langueOuSource } from "@/langues/langues";
import { Accueil, metadataDeLAccueil } from "./Accueil";

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export const generateMetadata = ({ params }: { params: Promise<{ langue: string }> }) => metadataDeLAccueil(params);

/**
 * L'accueil quand le navigateur porte une session ou le témoin d'un poste : l'adulte connecté retrouve
 * son dernier projet, et le poste d'une classe ouverte retourne à l'espace des élèves (F06-AC53). Sans
 * l'un ni l'autre, le proxy sert la copie gardée en cache (`vitrine`, F14-AC47).
 */
export default async function AccueilDeCeNavigateur({ params }: { params: Promise<{ langue: string }> }) {
  const enseignant = await enseignantCourant();
  if (enseignant) {
    const projet = enseignant.dernierProjetId ? await projetDe(enseignant, enseignant.dernierProjetId) : null;
    redirect(projet ? `/projet/${projet.id}/${projet.dernierOnglet}` : "/projets");
  }
  const poste = await etatDuPoste();
  if (poste) redirect(poste.inscriptionId ? "/travail" : "/classe/qui");
  return <Accueil langue={langueOuSource((await params).langue)} />;
}
