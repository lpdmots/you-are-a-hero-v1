import { langueOuSource } from "@/langues/langues";
import { setRequestLocale } from "next-intl/server";
import { Accueil, metadataDeLAccueil } from "../Accueil";

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export const generateMetadata = ({ params }: { params: Promise<{ langue: string }> }) => metadataDeLAccueil(params);

// Régénérée par les actions de l'administration (livres de l'accueil, offre), et toutes les cinq
// minutes au plus pour un prix changé par `npm run prix`, qui écrit dans la base sans passer par elle
export const revalidate = 300;

/**
 * L'accueil gardé en cache (F14-AC47), le même pour tous : le proxy y mène, sans changer l'adresse,
 * le visiteur qui n'a ni session ni poste de classe. `/vitrine` elle-même renvoie à `/`.
 */
export default async function AccueilEnCache({ params }: { params: Promise<{ langue: string }> }) {
  const langue = langueOuSource((await params).langue);
  setRequestLocale(langue);
  return <Accueil langue={langue} />;
}
