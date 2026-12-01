import Link from "next/link";
import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Icone } from "@/composants/Icone";
import { chercheEnAdresse, coeursMontres, duRayon, livresDeLaListe, livresDuRayon, nomDeLaLangueDuLivre, type Demande, type LivrePublie } from "@/domaine/bibliotheque-publique";
import { cheminDansLaLangue } from "@/langues/adresses";
import { BALISES, NOM_DU_SITE, type Langue } from "@/langues/langues";
import { Recherche } from "./Recherche";
import { Tiroir } from "./Tiroir";
import accueil from "../accueil.module.css";
import styles from "./bibliotheque.module.css";

/**
 * La bibliothèque (F15) : les livres publiés, fermés, posés comme sur une table — leur page de titre
 * en couverture, comme les livres de l'accueil —, la recherche et les filtres au-dessus. Un livre
 * ouvre son tiroir à sa propre adresse ; la page reste la même dessous. Chaque langue du site a son
 * rayon, celui des livres écrits dans cette langue ; « Autres langues » montre les autres, la langue
 * de chacun dite sur sa carte et dans son tiroir (F16-AC35).
 */
export function Bibliotheque({ livres, demande, ouvert }: { livres: LivrePublie[] | null; demande: Demande; ouvert: LivrePublie | null }) {
  const t = useTranslations("bibliotheque");
  const langue: Langue = useLocale();
  const ici = cheminDansLaLangue(langue, "/bibliotheque");
  const autres = demande.autres === true;
  const duLieu = livres ? livresDuRayon(livres, langue, autres) : [];
  const ailleurs = (livres?.length ?? 0) - duLieu.length;
  const liste = livresDeLaListe(duLieu, demande);
  const cherche = chercheEnAdresse(demande);
  const filtre = Boolean(demande.q || demande.age || demande.type);
  return (
    <main className={styles.bibliotheque}>
      <header className={styles.tete}>
        <h1 className={styles.titre}>{t("titre")}</h1>
        <p className={styles.chapeau}>{t("chapeau", { site: NOM_DU_SITE[langue] })}</p>
      </header>

      {livres === null ? (
        <p className={styles.vide}>{t("indisponible")}</p>
      ) : duLieu.length === 0 && !autres ? (
        // Un rayon encore vide : le dire, et mener aux livres des autres langues s'il y en a
        <p className={styles.vide}>
          {t("bientot")}{" "}
          {ailleurs ? (
            <Link className="lien" href={`${ici}${chercheEnAdresse({ ...demande, autres: true })}`} scroll={false}>
              {t("voirLesAutresLangues")}
            </Link>
          ) : null}
        </p>
      ) : (
        <>
          <Recherche demande={demande} trouves={liste.length} total={duLieu.length} avecLangues={autres || ailleurs > 0} />
          {liste.length ? (
            <ul className={styles.rayon}>
              {liste.map((l) => (
                <li key={l.adresse}>
                  <Carte livre={l} langueDite={autres ? nomDeLaLangueDuLivre(l.langue, BALISES[langue]) : null} href={`${ici}/${l.adresse}${cherche}`} />
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.vide}>
              {t(filtre ? "aucun" : "aucunDuTout")}{" "}
              {filtre ? (
                <Link className="lien" href={`${ici}${chercheEnAdresse({ tri: "recents", age: null, type: null, q: "", autres })}`} scroll={false}>
                  {t("voirTous")}
                </Link>
              ) : null}
            </p>
          )}
        </>
      )}

      {ouvert ? <Tiroir livre={ouvert} langueDite={duRayon(ouvert, langue) ? null : nomDeLaLangueDuLivre(ouvert.langue, BALISES[langue])} retour={`${ici}${cherche}`} /> : null}
    </main>
  );
}

/** Ce qu'un livre est, en une ligne : « 8 à 10 ans · Livre-jeu » ; le nombre de passages est dans le tiroir. */
function useContenu(l: LivrePublie, langueDite: string | null): string {
  const t = useTranslations("bibliotheque");
  return [...(langueDite ? [langueDite] : []), t(`ages.${l.age}`), t(`types.${l.aChoix ? "choix" : "classique"}`)].join(" · ");
}

function Carte({ livre, langueDite, href }: { livre: LivrePublie; langueDite: string | null; href: string }) {
  const t = useTranslations("bibliotheque");
  const contenu = useContenu(livre, langueDite);
  return (
    <Link href={href} scroll={false} className={styles.carte} aria-label={t("carte", { titre: livre.titre, contenu })}>
      <Couverture livre={livre} />
      <span className={styles.carteTitre} lang={langueDite ? livre.langue : undefined}>
        {livre.titre}
      </span>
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
