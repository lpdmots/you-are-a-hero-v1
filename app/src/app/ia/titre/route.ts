import { enseignantCourant } from "@/serveur/adulte";
import { demanderDesTitres } from "@/serveur/aides-de-la-scene";
import { messageDeReconnexion } from "@/serveur/ia/demander";
import { traducteur } from "@/langues/serveur";

/**
 * Le ✦ du titre de scène (F05) : trois titres en une demande. Une adresse plutôt qu'une action
 * serveur, comme la correction. Corps : { scene } ; la consigne et le début du texte
 * sont relus par le serveur.
 */
export const maxDuration = 90;

export async function POST(requete: Request): Promise<Response> {
  const origine = requete.headers.get("origin");
  if (origine && origine !== new URL(requete.url).origin) return new Response(null, { status: 403 });
  const e = await enseignantCourant();
  if (!e) return Response.json({ ok: false, message: messageDeReconnexion(requete) }, { status: 401 });
  let corps: { scene?: unknown };
  try {
    corps = await requete.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  if (typeof corps.scene !== "string") return new Response(null, { status: 400 });
  try {
    return Response.json(await demanderDesTitres(e, corps.scene), { headers: { "Cache-Control": "no-store" } });
  } catch (erreur) {
    console.error("Titre", erreur);
    return Response.json({ ok: false, message: traducteur(e.langue, "metier")("ia.pasDeReponse") }, { status: 500 });
  }
}
