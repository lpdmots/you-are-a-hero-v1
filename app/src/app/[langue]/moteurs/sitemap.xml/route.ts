import { planDesLangues } from "@/domaine/moteurs";
import { languesOuvertes } from "@/langues/adresses";
import { lesDeuxSites } from "@/serveur/langues";

/** Le plan du domaine des langues (F16-AC05) : ses pages publiques en quatre langues, chacune avec ses sœurs. */
export async function GET(): Promise<Response> {
  if (!languesOuvertes()) return new Response(null, { status: 404 });
  return new Response(planDesLangues(lesDeuxSites()), { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
