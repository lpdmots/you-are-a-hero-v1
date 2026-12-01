import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { cache } from "react";
import { demandeDepuis } from "@/domaine/bibliotheque-publique";
import { livrePublie, livresPublies } from "@/serveur/bibliotheque-publique";
import { adresseDansLaLangue, cheminDansLaLangue, languesOuvertes } from "@/langues/adresses";
import { BALISES, langueOuSource, NOM_DU_SITE } from "@/langues/langues";
import { lesDeuxSites } from "@/serveur/langues";
import { Bibliotheque } from "../Bibliotheque";
import styles from "../bibliotheque.module.css";

type Props = { params: Promise<{ langue: string; adresse: string }>; searchParams: Promise<{ tri?: string; age?: string; type?: string; q?: string; langue?: string }> };

const lire = cache(livrePublie);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { langue: lue, adresse } = await params;
  const langue = langueOuSource(lue);
  const t = await getTranslations({ locale: langue, namespace: "bibliotheque" });
  const livre = await lire(adresse);
  const interne = `/bibliotheque/${adresse}`;
  // L'adresse d'un livre reste hors des moteurs : la page indexée est la bibliothèque (F15-AC12)
  const robots = { index: false, follow: true };
  if (!livre) return { title: t("absent.ongletPlusDansLaBibliotheque"), robots };
  // L'aperçu d'un lien envoyé aux familles : la couverture du livre, en entier (F11-AC114)
  const couverture = livre.couvertureId ? `/images/publie/${livre.adresse}/${livre.couvertureId}` : null;
  return {
    title: livre.titre, description: livre.presentation, robots, alternates: { canonical: languesOuvertes() ? adresseDansLaLangue(langue, interne, lesDeuxSites()) : interne },
    ...(couverture
      ? {
          openGraph: { type: "book", locale: BALISES[langue].replace("-", "_"), siteName: NOM_DU_SITE[langue], url: cheminDansLaLangue(langue, interne), title: livre.titre, description: livre.presentation, images: [{ url: couverture, alt: t("fiche.couverture", { titre: livre.titre }) }] },
          twitter: { card: "summary_large_image", images: [couverture] },
        }
      : {}),
  };
}

/**
 * L'adresse d'un livre, le lien direct donné aux familles (F15-AC12) : la bibliothèque, tiroir du
 * livre ouvert. Une adresse inconnue ou retirée dit seulement « Ce livre n'est plus dans la
 * bibliothèque », sans titre ni nom (F15-AC09).
 */
export default async function Page({ params, searchParams }: Props) {
  const [{ langue, adresse }, demande] = await Promise.all([params, searchParams]);
  const livre = await lire(adresse);
  const t = await getTranslations("bibliotheque.absent");
  if (!livre)
    return (
      <main className={styles.neutre}>
        <p className={styles.neutreTitre}>{t("plusDansLaBibliotheque")}</p>
        <Link className="lien" href={cheminDansLaLangue(langueOuSource(langue), "/bibliotheque")}>
          {t("voirLesAutres")}
        </Link>
      </main>
    );
  return <Bibliotheque livres={await livresPublies()} demande={demandeDepuis(demande)} ouvert={livre} />;
}
