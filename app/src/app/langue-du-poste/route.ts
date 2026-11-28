import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { etatDuPoste, poserLaLangueDuPoste } from "@/serveur/poste";

/**
 * L'enseignant vient de changer la langue de sa classe : un poste déjà ouvert garde l'ancienne dans son témoin
 * (F16.6). La page qui s'en aperçoit passe par ici, qui pose la bonne, puis revient où l'élève allait. Seule une
 * page des élèves se rejoint ainsi.
 */
export async function GET(requete: NextRequest) {
  const poste = await etatDuPoste();
  const vers = requete.nextUrl.searchParams.get("vers") ?? "";
  if (poste) poserLaLangueDuPoste(await cookies(), poste.langue);
  // Une adresse relative : le navigateur reste sur le domaine où la classe est ouverte
  const suite = /^\/(?:travail|classe\/qui)(?:[/?]|$)/.test(vers) && !vers.includes("\\") ? vers : "/travail";
  return new NextResponse(null, { status: 307, headers: { Location: poste ? suite : "/classe" } });
}
