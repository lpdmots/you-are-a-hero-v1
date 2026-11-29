import type { PagesPubliques } from "@/langues/pages";
import styles from "./consigne-dans-l-app.module.css";

/**
 * La fiche « Consigne » de la page d'une scène, avant et après « ✦ Formuler » (partie 13 du guide) :
 * dessinée d'après celle de l'application, avec deux ajouts que le porteur prévoit (4 novembre
 * 2026) : un bouton pour dicter la consigne, et la liste de vérification séparée de la consigne,
 * ses éléments à cocher par l'élève, modifiables et supprimables. Avant : l'idée notée vite, sans
 * liste ; après : la consigne mise au propre et sa liste. Une image, rien ne s'y règle ; elle se
 * montre dans l'encart de la partie, qui en tient lieu de légende.
 */

type Textes = PagesPubliques["guide"]["formuler"];
type Etat = { titre: string; consigne: string; liste: readonly string[]; brouillon?: boolean };

const Etincelles = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M10 4c.4 3.6 1.9 5.5 6.5 6.5-4.6 1-6.1 2.9-6.5 6.5-.4-3.6-1.9-5.5-6.5-6.5C8.1 9.5 9.6 7.6 10 4z" />
    <path d="M18 3v4M16 5h4" />
    <path d="M18 16.5v4M16 18.5h4" />
  </svg>
);

function Fiche({ etat, t }: { etat: Etat; t: Textes }) {
  return (
    <div className={styles.colonne}>
      <p className={styles.moment}>{etat.titre}</p>
      <div className={styles.fiche}>
        <p className={styles.tete}>
          {t.tete} <span>{t.facultative}</span>
        </p>
        <div className={styles.corps}>
          <div className={styles.champ}>
            <p className={etat.brouillon ? styles.brouillon : undefined}>{etat.consigne}</p>
            <span className={etat.brouillon ? `${styles.micro} ${styles.microActif}` : styles.micro} title={t.dicter}>
              <svg viewBox="0 0 24 24">
                <rect x="9" y="3.5" width="6" height="11" rx="3" />
                <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" />
              </svg>
            </span>
          </div>
          <span className={etat.brouillon ? `${styles.ia} ${styles.iaAppuye}` : styles.ia}>
            <Etincelles />
            {t.bouton}
          </span>

          <p className={styles.sousTitre}>{t.listeTitre}</p>
          {etat.liste.length ? (
            <ul className={styles.liste}>
              {etat.liste.map((l) => (
                <li key={l}>
                  <span className={styles.case} />
                  <span className={styles.element}>{l}</span>
                  <span className={styles.retirer} title={t.retirer}>
                    <svg viewBox="0 0 24 24">
                      <path d="M7 7l10 10M17 7L7 17" />
                    </svg>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.vide}>{t.vide}</p>
          )}
          <span className={styles.ajouter}>
            <svg viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" />
            </svg>
            {t.ajouter}
          </span>
        </div>
      </div>
    </div>
  );
}

export function ConsigneDansLApp({ t }: { t: Textes }) {
  const avant: Etat = { titre: t.avant, consigne: t.brouillon, liste: [], brouillon: true };
  const apres: Etat = { titre: t.apres, consigne: t.consigne, liste: t.liste };
  return (
    <figure className={styles.cadre}>
      <div
        className={styles.paire}
        role="img"
        aria-label={t.titre}
      >
        <Fiche etat={avant} t={t} />
        <span className={styles.fleche} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M4 12h15M14 6.5l5.5 5.5-5.5 5.5" />
          </svg>
        </span>
        <Fiche etat={apres} t={t} />
      </div>
    </figure>
  );
}
