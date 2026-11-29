import type { PagesPubliques } from "@/langues/pages";
import styles from "./choix.module.css";

/**
 * Un choix et ses conséquences (partie 7 du guide), d'après le laboratoire de Vortex d'« Électro
 * Nick » : la situation et ce que le lecteur sait déjà, deux phrases de choix écrites comme dans le
 * livre, et ce que chacune fait gagner et perdre. Aucun des deux n'est le bon : chacun a son prix.
 * Les gains et les pertes restent en graphite : le vert et la brique ont déjà leur rôle sur le site.
 */

export function Choix({ t }: { t: PagesPubliques["guide"]["choix"] }) {
  // Les mêmes lignes dans les deux branches, l'indice puis le temps : seul le signe change
  const branches = [
    { phrase: t.entrer, lignes: [{ gagne: true, texte: t.indicePrecieux }, { gagne: false, texte: t.temps }] },
    { phrase: t.poursuivre, lignes: [{ gagne: false, texte: t.indice }, { gagne: true, texte: t.temps }] },
  ];
  return (
    <figure className={styles.choix} aria-label={t.titre}>
      <p className={styles.source}>{t.source}</p>
      <div className={styles.situation}>
        <p className={styles.situationTitre}>{t.situation}</p>
        <p className={styles.raison}>
          <span>{t.lecteurSait}</span> {t.raison}
        </p>
      </div>
      <ul className={styles.branches}>
        {branches.map((b) => (
          <li key={b.phrase}>
            <p className={styles.phrase}>{b.phrase}</p>
            <p className={styles.consequence}>
              {b.lignes.map((l) => (
                <span key={l.texte} className={l.gagne ? styles.gain : styles.perte}>
                  <b aria-label={l.gagne ? t.gagne : t.perdu}>{l.gagne ? "+" : "−"}</b> {l.texte}
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
      <p className={styles.morale}>{t.morale}</p>
    </figure>
  );
}
