import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { ChoixDeLaLangue, LangueEnTete } from "@/composants/ChoixDeLaLangue";
import { Logo } from "@/composants/Logo";
import { ADRESSE_DE_L_AUTEUR_SEUL } from "@/domaine/auteur-seul";
import { ADRESSE_DU_GUIDE, contactPublic, imageDePartage, LANGUES_DES_RESSOURCES } from "@/domaine/pages-publiques";
import { ADRESSE_DES_PROFESSEURS } from "@/domaine/professeurs";
import { ADRESSE_DES_RESSOURCES } from "@/domaine/ressources";
import { cheminDansLaLangue, languesOuvertes } from "@/langues/adresses";
import { langueOuSource, NOM_DU_SITE } from "@/langues/langues";
import { PAGES } from "@/langues/pages";
import { lesDeuxSites } from "@/serveur/langues";
import { LienDeNav } from "./LienDeNav";
import styles from "./public.module.css";

type Parametres = { params: Promise<{ langue: string }> };

// Les pages publiques se trouvent : l'application, elle, reste hors des moteurs de recherche. Les
// adresses de l'aperçu de partage partent de l'adresse publique du site, celui de la langue de la page (F16.2).
export async function generateMetadata({ params }: Parametres): Promise<Metadata> {
  const langue = langueOuSource((await params).langue);
  const sites = lesDeuxSites();
  const image = imageDePartage(langue, PAGES[langue].cadre.imageDePartage);
  return {
    metadataBase: new URL(langue === "fr" || !languesOuvertes() ? sites.fr : sites.langues),
    robots: { index: true, follow: true },
    openGraph: { images: [image] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

/** Les pages publiques (F14, « Pages publiques », F15) : un en-tête qui mène aux entrées, un pied qui mène aux textes. */
export default async function PagesPubliques({ children, params }: Parametres & { children: ReactNode }) {
  const langue = langueOuSource((await params).langue);
  // La langue de la page, pour les composants qui la lisent : les pages publiques restent gardées en cache
  setRequestLocale(langue);
  const t = await getTranslations({ locale: langue, namespace: "langues" });
  const { cadre: c, accueil, auteurSeul, professeurs } = PAGES[langue];
  const vers = (interne: string) => cheminDansLaLangue(langue, interne);
  const contact = contactPublic(langue);
  return (
    <div className={styles.public}>
      <header className={styles.tete}>
        <span className={styles.marque}>
          <Logo href={vers("/")} />
        </span>
        <nav className={styles.nav} aria-label={c.entrer}>
          {/* La bibliothèque des livres (F15) : à portée depuis l'accueil et chaque page publique */}
          <LienDeNav href="/bibliotheque" className={styles.navAide}>
            {c.bibliotheque}
          </LienDeNav>
          {/* Le guide (F14-AC53), page de contenu principale : dans la barre sur grand écran, au pied sur téléphone */}
          <LienDeNav href={ADRESSE_DU_GUIDE} className={styles.navAide}>
            {c.guide}
          </LienDeNav>
          {/* Les documents à imprimer (F14-AC59) : comme le guide, dans la barre sur grand écran, au pied sur téléphone */}
          {LANGUES_DES_RESSOURCES.includes(langue) ? (
            <LienDeNav href={ADRESSE_DES_RESSOURCES} className={styles.navAide}>
              {c.ressources}
            </LienDeNav>
          ) : null}
          <LienDeNav href="/aide" className={styles.navAide}>
            {c.aide}
          </LienDeNav>
          <Link href={vers("/classe")} aria-label={c.entreeDesEleves}>
            <span className={styles.navLong}>{c.entreeDesEleves}</span>
            <span className={styles.navCourt}>{c.eleves}</span>
          </Link>
          {/* La langue du site, en tête comme au pied (F16-AC06), une fois les langues ouvertes */}
          {languesOuvertes() ? <LangueEnTete langue={langue} sites={lesDeuxSites()} libelle={t("choisir")} className={styles.languesTete} /> : null}
          <Link href={vers("/entree")} className={styles.navConnexion}>
            {c.seConnecter}
          </Link>
          {/* L'inscription toujours à portée, en bouton cerné : le seul bouton plein reste celui de la page */}
          <Link href={vers("/entree/inscription")} className={`btn ${styles.navCompte}`}>
            {c.creerUnCompte}
          </Link>
        </nav>
      </header>
      {children}
      {/* Le pied (repris le 23 octobre 2026, à la demande du porteur) : la marque et sa promesse, les
          pages rangées par sujet, puis une barre basse. Son filet du haut est le sol de la table de
          l'accueil, où dorment les personnages. */}
      <footer className={styles.pied}>
        <div className={styles.piedHaut}>
          <div className={styles.piedMarque}>
            <span className={styles.marque}>
              <Logo href={vers("/")} />
            </span>
            {/* La promesse de l'accueil, la même pour les deux sortes de récit (F14-AC72) */}
            <p>{accueil.promesse}</p>
          </div>
          <nav className={styles.piedPages} aria-label={c.pagesDuSite}>
            <div>
              <p className={styles.piedTitre}>{c.commencer}</p>
              <ul>
                <li>
                  <Link href={vers("/entree/inscription")}>{c.creerUnCompte}</Link>
                </li>
                <li>
                  <Link href={vers("/entree")}>{c.seConnecter}</Link>
                </li>
                <li>
                  <Link href={vers("/classe")}>{c.entreeDesEleves}</Link>
                </li>
                <li>
                  {/* L'auteur seul (F14-AC76) : ici seulement, jamais mis en avant */}
                  <Link href={vers(ADRESSE_DE_L_AUTEUR_SEUL)}>{auteurSeul.lien}</Link>
                </li>
                <li>
                  {/* Les professeurs de langue (F16.8) : de même */}
                  <Link href={vers(ADRESSE_DES_PROFESSEURS)}>{professeurs.lien}</Link>
                </li>
              </ul>
            </div>
            <div>
              <p className={styles.piedTitre}>{c.lire}</p>
              <ul>
                <li>
                  <Link href={vers("/bibliotheque")}>{c.laBibliotheque}</Link>
                </li>
              </ul>
            </div>
            <div>
              <p className={styles.piedTitre}>{c.besoinDAide}</p>
              <ul>
                <li>
                  <Link href={vers("/aide")}>{c.aide}</Link>
                </li>
                <li>
                  {/* Le guide (F14-AC53) : lié depuis chaque page publique */}
                  <Link href={vers(ADRESSE_DU_GUIDE)}>{c.leGuide}</Link>
                </li>
                {/* La page « Ressources » (F14-AC59), à côté du guide, dans les langues qui ont leurs documents */}
                {LANGUES_DES_RESSOURCES.includes(langue) ? (
                  <li>
                    <Link href={vers(ADRESSE_DES_RESSOURCES)}>{c.lesRessources}</Link>
                  </li>
                ) : null}
                <li>
                  <a href={`mailto:${contact}`} title={contact}>
                    {c.ecrireAuCreateur}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className={styles.piedTitre}>{c.informations}</p>
              <ul>
                <li>
                  <Link href={vers("/confidentialite")}>{c.confidentialite}</Link>
                </li>
                <li>
                  <Link href={vers("/conditions")}>{c.conditions}</Link>
                </li>
                <li>
                  <Link href={vers("/mentions-legales")}>{c.mentionsLegales}</Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className={styles.piedBas}>
          <p>{c.faitPar}</p>
          {/* Le choix de la langue (F16-AC06), une fois les langues ouvertes */}
          {languesOuvertes() ? <ChoixDeLaLangue langue={langue} sites={lesDeuxSites()} libelle={t("choisir")} className={styles.langues} /> : null}
          <p>© {new Date().getFullYear()} {NOM_DU_SITE[langue]}</p>
        </div>
      </footer>
    </div>
  );
}
