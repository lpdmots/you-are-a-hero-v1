import type { PagesPubliques } from "@/langues/pages";
import styles from "./jet-de-de.module.css";

/**
 * La règle du dé (partie 9 du guide), en schéma : une épreuve de difficulté 5, un héros à 2 d'agilité,
 * deux lancers. 3 au dé fait 5, l'épreuve est réussie ; 2 au dé fait 4, elle est ratée.
 * Le schéma porte seul l'exemple chiffré : le texte ne donne que la règle.
 */

const POINTS: Record<number, [number, number][]> = {
  2: [[13, 13], [27, 27]],
  3: [[12, 12], [20, 20], [28, 28]],
};

function De({ valeur, nom }: { valeur: 2 | 3; nom: string }) {
  return (
    <svg className={styles.de} viewBox="0 0 40 40" role="img" aria-label={nom}>
      <rect x="2" y="2" width="36" height="36" rx="8" />
      {POINTS[valeur].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.4" />
      ))}
    </svg>
  );
}

const LANCERS = [
  { de: 3 as const, reussi: true },
  { de: 2 as const, reussi: false },
];

/** Un texte dont les nombres entre balises `<b>` sont en gras */
const enGras = (texte: string) => texte.split(/<b>(.*?)<\/b>/).map((m, i) => (i % 2 ? <strong key={i}>{m}</strong> : m));

export function JetDeDe({ t }: { t: PagesPubliques["guide"]["de"] }) {
  return (
    <figure className={styles.jet} aria-label={t.titre}>
      <p className={styles.epreuve}>
        {enGras(t.epreuve)}
      </p>
      <ul className={styles.lancers}>
        {LANCERS.map((l) => (
          <li key={l.de} className={l.reussi ? styles.reussi : styles.rate}>
            <De valeur={l.de} nom={t.auDe(l.de)} />
            <span className={styles.signe} aria-hidden="true">
              +
            </span>
            <span className={styles.competence}>
              {enGras(t.competence)}
            </span>
            <span className={styles.signe} aria-hidden="true">
              =
            </span>
            <span className={styles.total}>{l.de + 2}</span>
            <span className={styles.comparaison}>{l.reussi ? "≥ 5" : "< 5"}</span>
            <span className={styles.issue}>{l.reussi ? t.reussi : t.rate}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
