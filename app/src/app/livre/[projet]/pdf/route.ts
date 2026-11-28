import { lireLAdresse } from "@/langues/adresses";
import { traducteur } from "@/langues/serveur";
import { enseignantCourant } from "@/serveur/adulte";
import { produirePdfDeTravail } from "@/serveur/livre/livre";
import { etatEnMots } from "@/serveur/livre/pdf";

/**
 * Le PDF de travail (F11.2), demandé depuis « Relire » : composé par Chromium sur le serveur,
 * déposé dans le stockage. La réponse dit seulement où le prendre.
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
  try {
    const fait = await produirePdfDeTravail(e, projet);
    if (!fait.ok) return Response.json(fait, { status: 404 });
    return Response.json({ ok: true, id: fait.pdf.id, etat: etatEnMots(fait.pdf.etatDu, e), etatDu: fait.pdf.etatDu, pages: fait.pdf.pages, adresse: `/livre/pdf/${fait.pdf.id}` });
  } catch (erreur) {
    console.error("PDF de travail", erreur);
    return Response.json({ ok: false, erreur: t("pdfRate") }, { status: 500 });
  }
}
