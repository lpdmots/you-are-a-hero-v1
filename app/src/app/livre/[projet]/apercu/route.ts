import { lireLAdresse } from "@/langues/adresses";
import { traducteur } from "@/langues/serveur";
import { enseignantCourant } from "@/serveur/adulte";
import { apercuDuLivre } from "@/serveur/livre/apercu";

/** L'aperçu du livre (F11.2), composé sur le serveur ou repris tel quel si le livre n'a pas changé. */

export const maxDuration = 60;

export async function POST(requete: Request, { params }: { params: Promise<{ projet: string }> }) {
  const origine = requete.headers.get("origin");
  if (origine && origine !== new URL(requete.url).origin) return new Response(null, { status: 403 });
  const e = await enseignantCourant();
  // La langue du compte ; sans session, celle du domaine (F16)
  const langue = e?.langue ?? lireLAdresse(requete.headers.get("host"), "/").langue;
  if (!e) return Response.json({ ok: false, erreur: traducteur(langue, "metier")("ia.reconnecter") }, { status: 401 });
  const t = traducteur(langue, "livre");
  const { projet } = await params;
  try {
    const apercu = await apercuDuLivre(e, projet);
    if (!apercu) return Response.json({ ok: false, erreur: t("erreurs.projetIntrouvable") }, { status: 404 });
    return Response.json({ ok: true, apercu }, { headers: { "Cache-Control": "no-store" } });
  } catch (erreur) {
    console.error("Aperçu du livre", erreur);
    return Response.json({ ok: false, erreur: t("erreurs.apercuRate") }, { status: 500 });
  }
}
