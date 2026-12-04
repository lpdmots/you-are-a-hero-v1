import { llmsTxt } from "@/domaine/presentation";
import { languesOuvertes } from "@/langues/adresses";
import { estLangue } from "@/langues/langues";
import { lesDeuxSites } from "@/serveur/langues";
import { offreActuelle } from "@/serveur/offre";

// Recomposé toutes les cinq minutes au plus, comme celui du site français
export const revalidate = 300;

/** `llms.txt` du domaine des langues (F16.8) : `/llms.txt` en anglais, `/de/llms.txt`, `/es/llms.txt`, `/it/llms.txt`. */
export async function GET(_requete: Request, { params }: { params: Promise<{ langue: string }> }): Promise<Response> {
  const { langue } = await params;
  if (!estLangue(langue) || langue === "fr" || !languesOuvertes()) return new Response(null, { status: 404 });
  return new Response(llmsTxt(await offreActuelle(langue), lesDeuxSites(), langue, true), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
