import Link from "next/link";
import { useTranslations } from "next-intl";
import { TamponsRecus } from "@/composants/Encouragements";
import { Icone } from "@/composants/Icone";
import { TamponScene } from "@/composants/TamponScene";
import type { Categorie } from "@/domaine/encouragements";
import { referenceScene } from "@/domaine/recit";
import { majuscule } from "@/domaine/texte";
import { attendLEleve, clesDeLaScene, sceneSuivante } from "@/domaine/travail";
import type { MonTravail } from "@/serveur/travail-eleve";
import styles from "./travail.module.css";

/**
 * « Les scènes dont tu t'occupes » (F06.5, 13 octobre 2026) : une ligne par scène, la plus
 * urgente en tête, une seule avec le bouton plein. Sous la liste, ce qu'il reste à prendre
 * dans son chapitre, qui est le seul endroit où l'on prend une scène. Les scènes des
 * camarades n'y sont pas : elles se lisent dans le chapitre. La ligne d'une scène encouragée
 * porte son tampon ; les autres n'ont rien, ni emplacement vide (F07-AC81).
 */
export function MesScenes({ travail, prof, tampons = {} }: { travail: MonTravail; prof: string; tampons?: Record<string, Categorie[]> }) {
  const t = useTranslations("eleves.mesScenes");
  const nom = { prof, profMaj: majuscule(prof) };
  const { scenes, aPrendre, chapitres } = travail;
  const suivante = sceneSuivante(scenes);
  const plusieurs = chapitres.length > 1;
  // « Choisir une scène » : quand rien ne l'attend plus, vers le chapitre où il en reste à prendre
  const ouChoisir = aPrendre[0]?.chapitreId ?? chapitres[0]?.id;
  const choisir = !suivante && (scenes.length === 0 || aPrendre.length > 0);
  return (
    <section className={styles.travail} aria-labelledby="t-mien">
      <h2 id="t-mien">{t("titre")}</h2>
      {scenes.length === 0 ? (
        <p className={styles.aucune}>
          {t("aucune")}{" "}
          {/* Un seul chapitre : le nombre à prendre se dit ici, et le bouton y mène ; pas de ligne « Voir » de plus */}
          {!aPrendre.length
            ? t("demande", nom)
            : !plusieurs
              ? t("tAttendent", { n: aPrendre[0].nombre })
              : null}
        </p>
      ) : (
        <ul className={styles.scenes}>
          {scenes.map((s) => {
            const cles = clesDeLaScene(s);
            const bouton = t(`scene.${cles.bouton}`);
            const ref = referenceScene(s.reference);
            return (
              <li key={s.id} className={attendLEleve(s) ? undefined : styles.finie}>
                <span className="fiche__ref">{ref}</span>
                <div className={styles.sceneCorps}>
                  <p className={styles.sceneTitre}>
                    {s.titre ?? <span className="sans-consigne">{t("sansTitre")}</span>}
                    {plusieurs ? <span className={styles.sceneChapitre}>{s.chapitre}</span> : null}
                  </p>
                  <p className={s.arrete ? `${styles.sceneDit} ${styles.arret}` : styles.sceneDit}>
                    {s.arrete ? <Icone nom="apart" /> : null}
                    {t(`scene.${cles.phrase}`, nom)}
                  </p>
                </div>
                <span className={styles.sceneMarques}>
                  <TamponsRecus categories={tampons[s.id] ?? []} />
                  <TamponScene etat={s.etat} vide={s.vide} />
                </span>
                <Link className={`btn${s === suivante ? " btn--primaire" : ""}`} href={`/travail/scene/${s.id}`} aria-label={s.titre ? t("boutonAriaTitre", { bouton, ref, titre: s.titre }) : t("boutonAria", { bouton, ref })}>
                  {bouton}
                  <Icone nom="fleche" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      {(scenes.length === 0 && !plusieurs ? [] : aPrendre).map((a) => (
        <p key={a.chapitreId} className={styles.aPrendre}>
          <Icone nom="main" />
          <span>{plusieurs ? t("aPrendreDans", { n: a.nombre, chapitre: a.chapitre }) : t("aPrendreIci", { n: a.nombre })}{" "}
          {/* Le bouton « Choisir une scène » mène déjà au seul chapitre : pas deux liens pour le même endroit */}
          {choisir && !plusieurs ? null : (
          <Link className="lien" href={`/travail/chapitre/${a.chapitreId}?vue=scenes`} aria-label={t("voirAria", { chapitre: a.chapitre })}>
            {t("voir")}
          </Link>
          )}
          </span>
        </p>
      ))}
      {choisir && ouChoisir ? (
        <p>
          <Link className="btn btn--primaire btn--grand" href={`/travail/chapitre/${ouChoisir}?vue=scenes`}>
            {t("choisir")}
            <Icone nom="fleche" />
          </Link>
        </p>
      ) : null}
    </section>
  );
}
