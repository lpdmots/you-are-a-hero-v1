import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { cache } from "react";
import { Messages } from "@/composants/Messages";
import { ESPACES_DU_LECTEUR, textesDuNavigateur } from "@/langues/catalogues";
import { cheminDansLaLangue } from "@/langues/adresses";
import { FUSEAU_PAR_DEFAUT } from "@/langues/formats";
import { langueOuSource } from "@/langues/langues";
import { traducteur } from "@/langues/serveur";
import { langueDuLienDesFamilles, langueDuLivre } from "@/langues/livre/langues";
import { versionParLeLien } from "@/serveur/lecteur";
import { LecteurParLeLien, Reessayer } from "./LecteurParLeLien";

type Props = { params: Promise<{ langue: string; code: string }> };

// Une seule lecture par demande : un code faux ne se compte qu'une fois
const lire = cache(versionParLeLien);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { langue, code } = await params;
  const lu = await lire(code);
  const t = traducteur(langueOuSource(langue), "bibliotheque");
  // La page neutre ne dit rien du livre, pas même dans le titre de l'onglet (F12-AC10)
  if (lu.sorte !== "livre") return { title: { absolute: t(lu.sorte === "indisponible" ? "absent.ongletIndisponible" : "absent.ongletPlusPartage") } };
  return { title: { absolute: lu.version.titre } };
}

/**
 * Le lien de lecture (F12.1) : la version partagée, lue sans compte, retenue sur l'appareil ;
 * sinon la page neutre, ou « momentanément indisponible » quand la base ne répond pas.
 */
export default async function Page({ params }: Props) {
  const { langue, code } = await params;
  const lu = await lire(code);
  // Sans livre, la langue est celle de l'adresse (F16, lot 8)
  const t = traducteur(langueOuSource(langue), "bibliotheque");
  if (lu.sorte === "bibliotheque") redirect(cheminDansLaLangue(langueOuSource(langue), `/bibliotheque/${lu.adresse}`));
  if (lu.sorte === "neutre")
    return (
      <main className="lecteur-seul">
        <svg className="lecteur__ornement" viewBox="0 0 120 10" aria-hidden="true">
          <path d="M0 5h52M68 5h52" />
          <path d="M60 1.5l3.5 3.5L60 8.5 56.5 5z" />
        </svg>
        <p className="lecteur-seul__titre recit">{t("absent.plusPartage")}</p>
        <p>{t("absent.demandezLeNouveau")}</p>
      </main>
    );
  if (lu.sorte === "indisponible")
    return (
      <main className="lecteur-seul">
        <svg className="lecteur__ornement" viewBox="0 0 120 10" aria-hidden="true">
          <path d="M0 5h52M68 5h52" />
          <path d="M60 1.5l3.5 3.5L60 8.5 56.5 5z" />
        </svg>
        <p className="lecteur-seul__titre recit">{t("absent.indisponible")}</p>
        <Reessayer />
      </main>
    );
  // Les commandes dans la langue du livre, quand c'est une langue de l'outil (F16-AC39) ; le site garde son nom
  const site = langueOuSource(langue);
  const duLivre = langueDuLienDesFamilles(langueDuLivre(lu.version.langue), site);
  return (
    <NextIntlClientProvider locale={duLivre} messages={textesDuNavigateur(duLivre, ESPACES_DU_LECTEUR)} timeZone={FUSEAU_PAR_DEFAUT}>
      <Messages>
        <LecteurParLeLien code={code} version={lu.version} site={site} />
      </Messages>
    </NextIntlClientProvider>
  );
}
