import { envoyerLaDemande, signatureValable, type DemandeDEnvoi } from "@/serveur/courriels-du-compte";

/**
 * Le hook d'envoi de Supabase (« Send Email Hook », F16-AC31) : quand il est allumé chez Supabase, les courriels
 * du compte passent par ici, pour partir du domaine de la langue du compte. Supabase signe sa demande avec le
 * secret SECRET_COURRIELS_DU_COMPTE ; sans lui, ou mal signée, rien ne part. Éteint, Supabase envoie ses propres
 * gabarits, et personne n'appelle cette adresse.
 */
export async function POST(request: Request): Promise<Response> {
  const secrets = process.env.SECRET_COURRIELS_DU_COMPTE;
  const corps = await request.text();
  if (!secrets || !signatureValable(corps, request.headers, secrets)) return refus(401, "Signature refusée");
  let demande: DemandeDEnvoi;
  try {
    demande = JSON.parse(corps) as DemandeDEnvoi;
  } catch {
    return refus(400, "Demande illisible");
  }
  const suite = await envoyerLaDemande(demande);
  if (suite === "parti") return Response.json({});
  if (suite === "inconnu") {
    console.error(`Courriel du compte non pris en charge : ${demande.email_data?.email_action_type}`);
    return refus(422, "Courriel non pris en charge");
  }
  return refus(500, "Courriel non parti");
}

const refus = (http_code: number, message: string) => Response.json({ error: { http_code, message } }, { status: http_code });
