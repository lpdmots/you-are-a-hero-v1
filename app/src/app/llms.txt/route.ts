import { llmsTxt } from "@/domaine/presentation";
import { languesOuvertes } from "@/langues/adresses";
import { lesDeuxSites } from "@/serveur/langues";
import { offreActuelle } from "@/serveur/offre";

// Recomposé toutes les cinq minutes au plus : un prix changé par `npm run prix` y paraît sans redéploiement
export const revalidate = 300;

/** `llms.txt` (F14-AC48) : ce qu'est l'outil, pour qui, ses prix actuels, ses pages publiques ; le domaine des langues a les siens (F16.8). */
export async function GET(): Promise<Response> {
  return new Response(llmsTxt(await offreActuelle("fr"), lesDeuxSites(), "fr", languesOuvertes()), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
