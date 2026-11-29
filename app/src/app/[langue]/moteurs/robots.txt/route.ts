import { robotsDesLangues } from "@/domaine/moteurs";
import { languesOuvertes } from "@/langues/adresses";
import { lesDeuxSites } from "@/serveur/langues";

/** `robots.txt` du domaine des langues (F16.8) : les mêmes règles que le site français, dans les mots de ses langues. */
export async function GET(): Promise<Response> {
  if (!languesOuvertes()) return new Response(null, { status: 404 });
  return new Response(robotsDesLangues(lesDeuxSites()), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
