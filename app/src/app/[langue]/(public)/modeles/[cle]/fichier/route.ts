import { enRtf } from "@/domaine/textes-publics";
import { cheminDansLaLangue } from "@/langues/adresses";
import { langueOuSource } from "@/langues/langues";
import { PAGES } from "@/langues/pages";

/** Le modèle à télécharger (F14-AC33), en RTF : Word et LibreOffice l'ouvrent pour le compléter. */
export async function GET(_requete: Request, { params }: { params: Promise<{ langue: string; cle: string }> }): Promise<Response> {
  const { langue: lue, cle } = await params;
  const langue = langueOuSource(lue);
  const m = PAGES[langue].juridique.modeles.find((x) => x.cle === cle);
  if (!m) return new Response(null, { status: 404 });
  // Le nom du fichier est celui de l'adresse, dans les mots de la langue
  const nom = cheminDansLaLangue(langue, `/modeles/${m.cle}`).split("/").at(-1);
  return new Response(enRtf(m.document), {
    headers: {
      "content-type": "application/rtf; charset=utf-8",
      "content-disposition": `attachment; filename="${nom}.rtf"`,
    },
  });
}
