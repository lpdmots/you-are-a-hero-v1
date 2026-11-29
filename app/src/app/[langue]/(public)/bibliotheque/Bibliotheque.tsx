import Link from "next/link";
import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Icone } from "@/composants/Icone";
import { chercheEnAdresse, coeursMontres, livresDeLaListe, type Demande, type LivrePublie } from "@/domaine/bibliotheque-publique";
import { cheminDansLaLangue } from "@/langues/adresses";
import { NOM_DU_SITE, type Langue } from "@/langues/langues";
import { Recherche } from "./Recherche";
import { Tiroir } from "./Tiroir";
import accueil from "../accueil.module.css";
import styles from "./bibliotheque.module.css";

/**
 * La bibliothèque (F15) : les livres publiés, fermés, posés comme sur une table — leur page de titre
 * en couverture, comme les livres de l'accueil —, la recherche et les filtres au-dessus. Un livre
 * ouvre son tiroir à sa propre adresse ; la page reste la même dessous.
 */
export function Bibliotheque({ livres, demande, ouvert }: { livres: LivrePublie[] | null; demande: Demande; ouvert: LivrePublie | null }) {
  const t = useTranslations("bibliotheque");
  const langue: Langue = useLocale();
  const ici = cheminDansLaLangue(langue, "/bibliotheque");
  const liste = livres ? livresDeLaListe(livres, demande) : [];
  const cherche = chercheEnAdresse(demande);
  const filtre = Boolean(demande.q || demande.age || demande.type);
  return (
    <main className={styles.bibliotheque}>
      <header className={styles.tete}>
        <h1 className={styles.titre}>{t("titre")}</h1>
        <p className={styles.chapeau}>{t("chapeau", { site: NOM_DU_SITE[langue] })}</p>
        {/* Les livres d'une autre langue se disent (F16, lot 8), jusqu'au rayon de chaque langue (lot 11) */}
        {langue !== "fr" && livres?.length ? <p className={styles.enFrancais}>{t("livresEnFrancais")}</p> : null}
      </header>

      {livres === null ? (
        <p className={styles.vide}>{t("indisponible")}</p>
      ) : livres.length === 0 ? (
        <p className={styles.vide}>{t("bientot")}</p>
      ) : (
        <>
          <Recherche demande={demande} trouves={liste.length} total={livres.length} />
          {liste.length ? (
            <ul className={styles.rayon}>
              {liste.map((l) => (
                <li key={l.adresse}>
                  <Carte livre={l} href={`${ici}/${l.adresse}${cherche}`} />
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.vide}>
              {t(filtre ? "aucun" : "aucunDuTout")}{" "}
              {filtre ? (
                <Link className="lien" href={ici} scroll={false}>
                  {t("voirTous")}
                </Link>
              ) : null}
            </p>
          )}
        </>
      )}

      {ouvert ? <Tiroir livre={ouvert} retour={`${ici}${cherche}`} /> : null}
    </main>
  );
}

/** Ce qu'un livre est, en une ligne : « 8 à 10 ans · Livre-jeu » ; le nombre de passages est dans le tiroir. */
function useContenu(l: LivrePublie): string {
  const t = useTranslations("bibliotheque");
  return [t(`ages.${l.age}`), t(`types.${l.aChoix ? "choix" : "classique"}`)].join(" · ");
}

function Carte({ livre, href }: { livre: LivrePublie; href: string }) {
  const t = useTranslations("bibliotheque");
  const contenu = useContenu(livre);
  return (
    <Link href={href} scroll={false} className={styles.carte} aria-label={t("carte", { titre: livre.titre, contenu })}>
      <Couverture livre={livre} />
      <span className={styles.carteTitre}>{livre.titre}</span>
      <span className={styles.carteContenu}>
        {contenu}
        {/* Le nombre de cœurs, à partir du seuil (F15-AC13) */}
        {coeursMontres(livre.coeurs) ? (
          <span className={styles.carteCoeurs} aria-label={t("coeurs", { n: livre.coeurs })}>
            {" · "}
            <Icone nom="coeur" />
            {livre.coeurs}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

/**
 * La couverture du livre (F11-AC114) ; sans elle, la page de titre, comme le lecteur l'ouvre :
 * l'image d'une page faite à la main, ou le titre, le sous-titre et l'illustration entière.
 * `grand` pour le tiroir.
 */
export function Couverture({ livre, grand = false, enfants }: { livre: LivrePublie; grand?: boolean; enfants?: ReactNode }) {
  const image = livre.image ? `/images/publie/${livre.adresse}/${livre.image.id}?v=1` : null;
  return (
    <span className={`${accueil.volume} ${styles.volume} ${grand ? styles.volumeGrand : ""}`}>
      {livre.couverture ? (
        // La couverture figée dans la version publiée, faite ou importée par son auteur
        // eslint-disable-next-line @next/next/no-img-element
        <img className={accueil.pleinePage} src={livre.couverture} alt="" loading="lazy" />
      ) : livre.image?.pleinePage && image ? (
        // Servie par l'application, d'après la version publiée : pas d'optimisation de Next
        // eslint-disable-next-line @next/next/no-img-element
        <img className={accueil.pleinePage} src={image} alt="" loading="lazy" />
      ) : (
        <span className={accueil.pageDeTitre}>
          <span className={`${accueil.titreLivre} ${styles.titreLivre}`}>{livre.titre}</span>
          {livre.sousTitre ? <span className={accueil.sousTitreLivre}>{livre.sousTitre}</span> : null}
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={accueil.illustration} src={image} alt="" loading="lazy" style={{ aspectRatio: livre.image!.ratio }} />
          ) : null}
        </span>
      )}
      {enfants}
    </span>
  );
}
