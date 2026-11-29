import type { PagesPubliques } from "@/langues/pages";
import styles from "./annee.module.css";

/**
 * L'année d'un grand livre (partie 11 du guide), en deux lignes : avec la classe, de novembre à mai,
 * puis la fabrication, de la fin des textes à la livraison. Ce que fait la classe sur la feuille
 * blanche, ce que vous faites seul sur le papier chaud (comme le parcours d'une scène, partie 5) ;
 * la livraison et la marge en vert. Du texte, pas une image : les moteurs le lisent.
 */

export function Annee({ t }: { t: PagesPubliques["guide"]["annee"] }) {
  return (
    <figure className={styles.annee} aria-label={t.titre}>
      <p className={styles.ligneTitre}>{t.avecLaClasse}</p>
      <ol className={styles.classe}>
        {t.classe.map((e, i) => (
          // Le troisième temps est à l'adulte seul
          <li key={e.quand} className={i === 2 ? styles.vous : undefined}>
            <span className={styles.quand}>{e.quand}</span>
            <span className={styles.quoi}>{e.quoi}</span>
            <span className={styles.precision}>{e.precision}</span>
          </li>
        ))}
      </ol>
      <p className={styles.ligneTitre}>{t.jusquALaLivraison}</p>
      <ol className={styles.livraison}>
        {t.livraison.map((e, i) => (
          <li key={e.quoi} className={i === t.livraison.length - 1 ? styles.fait : undefined}>
            <span className={styles.quand}>{e.quand}</span>
            <span className={styles.quoi}>{e.quoi}</span>
          </li>
        ))}
      </ol>
      <p className={styles.marge}>{t.marge}</p>
    </figure>
  );
}
