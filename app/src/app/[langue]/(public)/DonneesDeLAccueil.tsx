import { donneesDeLAccueil, enJsonLd, type Video } from "@/domaine/presentation";
import type { Offre } from "@/domaine/offre";
import type { Langue } from "@/langues/langues";
import { lesDeuxSites } from "@/serveur/langues";

/** Les données structurées de l'accueil (F14-AC48) : l'organisation, le site, l'application et son offre, la visite en vidéo. */
export function DonneesDeLAccueil({ offre, video, langue }: { offre: Offre; video: Video | null; langue: Langue }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: enJsonLd(donneesDeLAccueil(offre, lesDeuxSites(), video, langue)) }} />;
}
