import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { ChoixDeLaLangue } from "@/composants/ChoixDeLaLangue";
import { Logo } from "@/composants/Logo";
import { ADRESSE_DE_L_AUTEUR_SEUL, LIEN_DE_L_AUTEUR_SEUL } from "@/domaine/auteur-seul";
import { ADRESSE_DU_GUIDE, IMAGE_DE_PARTAGE } from "@/domaine/pages-publiques";
import { PROMESSE } from "@/domaine/presentation";
import { ADRESSE_DES_RESSOURCES } from "@/domaine/ressources";
import { EDITEUR } from "@/domaine/textes-publics";
import { languesOuvertes } from "@/langues/adresses";
import { langueOuSource } from "@/langues/langues";
import { lesDeuxSites } from "@/serveur/langues";
import { LienDeNav } from "./LienDeNav";
import styles from "./public.module.css";

type Parametres = { params: Promise<{ langue: string }> };

// Les pages publiques se trouvent : l'application, elle, reste hors des moteurs de recherche. Les
// adresses de l'aperçu de partage partent de l'adresse publique du site, celui de la langue de la page (F16.2).
export async function generateMetadata({ params }: Parametres): Promise<Metadata> {
  const langue = langueOuSource((await params).langue);
  const sites = lesDeuxSites();
  return {
    metadataBase: new URL(langue === "fr" || !languesOuvertes() ? sites.fr : sites.langues),
    robots: { index: true, follow: true },
    openGraph: { images: [IMAGE_DE_PARTAGE] },
    twitter: { card: "summary_large_image", images: [IMAGE_DE_PARTAGE] },
  };
}

/** Les pages publiques (F14, « Pages publiques », F15) : un en-tête qui mène aux entrées, un pied qui mène aux textes. */
export default async function PagesPubliques({ children, params }: Parametres & { children: ReactNode }) {
  const langue = langueOuSource((await params).langue);
  // La langue de la page, pour les composants qui la lisent : les pages publiques restent gardées en cache
  setRequestLocale(langue);
  const t = await getTranslations({ locale: langue, namespace: "langues" });
  return (
    <div className={styles.public}>
      <header className={styles.tete}>
        <span className={styles.marque}>
          <Logo href="/" />
        </span>
        <nav className={styles.nav} aria-label="Entrer">
          {/* La bibliothèque des livres (F15) : à portée depuis l'accueil et chaque page publique */}
          <LienDeNav href="/bibliotheque" className={styles.navAide}>
            Bibliothèque
          </LienDeNav>
          {/* Le guide (F14-AC53), page de contenu principale : dans la barre sur grand écran, au pied sur téléphone */}
          <LienDeNav href={ADRESSE_DU_GUIDE} className={styles.navAide}>
            Guide
          </LienDeNav>
          {/* Les documents à imprimer (F14-AC59) : comme le guide, dans la barre sur grand écran, au pied sur téléphone */}
          <LienDeNav href={ADRESSE_DES_RESSOURCES} className={styles.navAide}>
            Ressources
          </LienDeNav>
          <LienDeNav href="/aide" className={styles.navAide}>
            Aide
          </LienDeNav>
          <Link href="/classe" aria-label="Entrée des élèves">
            <span className={styles.navLong}>Entrée des élèves</span>
            <span className={styles.navCourt}>Élèves</span>
          </Link>
          <Link href="/entree" className={styles.navConnexion}>
            Se connecter
          </Link>
          {/* L'inscription toujours à portée, en bouton cerné : le seul bouton plein reste celui de la page */}
          <Link href="/entree/inscription" className={`btn ${styles.navCompte}`}>
            Créer un compte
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
              <Logo href="/" />
            </span>
            {/* La promesse de l'accueil, la même pour les deux sortes de récit (F14-AC72) */}
            <p>{PROMESSE}</p>
          </div>
          <nav className={styles.piedPages} aria-label="Pages du site">
            <div>
              <p className={styles.piedTitre}>Commencer</p>
              <ul>
                <li>
                  <Link href="/entree/inscription">Créer un compte</Link>
                </li>
                <li>
                  <Link href="/entree">Se connecter</Link>
                </li>
                <li>
                  <Link href="/classe">Entrée des élèves</Link>
                </li>
                <li>
                  {/* L'auteur seul (F14-AC76) : ici seulement, jamais mis en avant */}
                  <Link href={ADRESSE_DE_L_AUTEUR_SEUL}>{LIEN_DE_L_AUTEUR_SEUL}</Link>
                </li>
              </ul>
            </div>
            <div>
              <p className={styles.piedTitre}>Lire</p>
              <ul>
                <li>
                  <Link href="/bibliotheque">La bibliothèque</Link>
                </li>
              </ul>
            </div>
            <div>
              <p className={styles.piedTitre}>Besoin d’aide ?</p>
              <ul>
                <li>
                  <Link href="/aide">Aide</Link>
                </li>
                <li>
                  {/* Le guide (F14-AC53) : lié depuis chaque page publique */}
                  <Link href={ADRESSE_DU_GUIDE}>Écrire un livre dont vous êtes le héros</Link>
                </li>
                <li>
                  {/* La page « Ressources » (F14-AC59), à côté du guide */}
                  <Link href={ADRESSE_DES_RESSOURCES}>Leçons et fiches à imprimer</Link>
                </li>
                <li>
                  <a href={`mailto:${EDITEUR.contact}`} title={EDITEUR.contact}>
                    Écrire au créateur
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className={styles.piedTitre}>Informations</p>
              <ul>
                <li>
                  <Link href="/confidentialite">Confidentialité</Link>
                </li>
                <li>
                  <Link href="/conditions">Conditions d’utilisation</Link>
                </li>
                <li>
                  <Link href="/mentions-legales">Mentions légales</Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className={styles.piedBas}>
          <p>Fait par un enseignant, pour écrire avec sa classe.</p>
          {/* Le choix de la langue (F16-AC06), une fois les langues ouvertes */}
          {languesOuvertes() ? <ChoixDeLaLangue langue={langue} sites={lesDeuxSites()} libelle={t("choisir")} className={styles.langues} /> : null}
          <p>© {new Date().getFullYear()} Il était une classe</p>
        </div>
      </footer>
    </div>
  );
}
