import { revaliderPartout } from "@/langues/revalider";
import { lireLAdresse } from "@/langues/adresses";
import { traducteur } from "@/langues/serveur";
import { enseignantCourant } from "@/serveur/adulte";
import { estUuid } from "@/serveur/recit";
import { reordonnerLeLivre } from "@/serveur/livre/ordre";

/**
 * « Réordonner les passages » (F11.5, F11-AC64) : l'ordre proposé est composé une fois avant
 * d'être appliqué. Une route du livre, comme l'aperçu, parce qu'elle a besoin de Chromium.
 */

// La composition prend quelques secondes ; un premier appel décompresse Chromium (ADR 0003)
export const maxDuration = 60;

export async function POST(requete: Request, { params }: { params: Promise<{ projet: string }> }) {
  // Une demande venue d'une autre page que l'application est refusée
  const origine = requete.headers.get("origin");
  if (origine && origine !== new URL(requete.url).origin) return new Response(null, { status: 403 });
  const e = await enseignantCourant();
  // La langue du compte ; sans session, celle du domaine (F16)
  const langue = e?.langue ?? lireLAdresse(requete.headers.get("host"), "/").langue;
  if (!e) return Response.json({ ok: false, erreur: traducteur(langue, "metier")("ia.reconnecter") }, { status: 401 });
  const t = traducteur(langue, "livre");
  const { projet } = await params;
  if (!estUuid(projet)) return Response.json({ ok: false, erreur: t("erreurs.projetInconnu") }, { status: 404 });
  try {
    const r = await reordonnerLeLivre(e, projet);
    if (r.ok) revaliderPartout(`/projet/${projet}`, "layout");
    return Response.json(r);
  } catch (erreur) {
    console.error("Réordonner les passages", erreur);
    return Response.json({ ok: false, erreur: t("ordre.rate") }, { status: 500 });
  }
}
