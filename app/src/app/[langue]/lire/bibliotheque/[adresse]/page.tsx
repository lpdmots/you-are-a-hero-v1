import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { Messages } from "@/composants/Messages";
import { cheminDansLaLangue } from "@/langues/adresses";
import { langueOuSource } from "@/langues/langues";
import { traducteur } from "@/langues/serveur";
import { versionPubliee } from "@/serveur/bibliotheque-publique";
import { Reessayer } from "../../[code]/LecteurParLeLien";
import { LecteurDeLaBibliotheque } from "./LecteurDeLaBibliotheque";

type Props = { params: Promise<{ langue: string; adresse: string }> };

const lire = cache(versionPubliee);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { langue, adresse } = await params;
  const lu = await lire(adresse);
  const t = traducteur(langueOuSource(langue), "bibliotheque");
  // Fermé aux moteurs, comme tout `/lire` (F15, « Une page indexée, des livres qui ne le sont pas »)
  const robots = { index: false, follow: false };
  if (lu.sorte !== "livre") return { title: { absolute: t(lu.sorte === "neutre" ? "absent.ongletPlusDansLaBibliotheque" : "absent.ongletIndisponible") }, robots };
  return { title: { absolute: lu.version.titre }, robots };
}

/** Lire un livre de la bibliothèque (F15) : le lecteur en ligne, sans compte, la lecture retenue sur l'appareil. */
export default async function Page({ params }: Props) {
  const { langue, adresse } = await params;
  const lu = await lire(adresse);
  const t = traducteur(langueOuSource(langue), "bibliotheque");
  if (lu.sorte !== "livre")
    return (
      <main className="lecteur-seul">
        <svg className="lecteur__ornement" viewBox="0 0 120 10" aria-hidden="true">
          <path d="M0 5h52M68 5h52" />
          <path d="M60 1.5l3.5 3.5L60 8.5 56.5 5z" />
        </svg>
        <p className="lecteur-seul__titre recit">{t(lu.sorte === "neutre" ? "absent.plusDansLaBibliotheque" : "absent.indisponible")}</p>
        {lu.sorte === "neutre" ? (
          <Link className="lien" href={cheminDansLaLangue(langueOuSource(langue), "/bibliotheque")}>
            {t("absent.voirLesAutres")}
          </Link>
        ) : (
          <Reessayer />
        )}
      </main>
    );
  return (
    <Messages>
      <LecteurDeLaBibliotheque adresse={adresse} version={lu.version} coeurs={lu.coeurs} />
    </Messages>
  );
}
