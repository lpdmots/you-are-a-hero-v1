import type { Metadata } from "next";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Bulle } from "@/composants/Bulle";
import { Icone } from "@/composants/Icone";
import { ImageRepere } from "@/composants/ImageRepere";
import { coeursMontres, livresDuRayon, nomDeLaLangueDuLivre } from "@/domaine/bibliotheque-publique";
import { de, majuscule } from "@/domaine/texte";
import { BALISES } from "@/langues/langues";
import { ouvertureProchaine, valeursDOuverture } from "@/domaine/travail";
import { nomPourLesEleves } from "@/serveur/adulte";
import { bibliothequeDuPoste, livresDuPoste, type LivreDeLaBibliotheque, type LivrePropose } from "@/serveur/livres-eleve";
import { contexteEleve, histoiresDuPoste } from "@/serveur/recit-eleve";
import { EnteteEleve } from "../EnteteEleve";
import styles from "./lecture.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("eleves.lire"))("titre") };
}

/**
 * « Lire », l'unique entrée de lecture de l'élève (étape 7, 16 octobre 2026). En haut, l'histoire
 * que la classe écrit, à lire à l'essai pendant les horaires (F09.1) ; dessous, les livres
 * terminés que l'enseignant ouvre à ses classes, à lire à toute heure (F12.3, F06-AC31), celui de
 * la classe en grand.
 */
export default async function Page() {
  const contexte = await contexteEleve();
  const { langue, fuseau } = contexte.poste;
  const t = await getTranslations("eleves.lire");
  const prof = nomPourLesEleves(contexte.nomAffiche, langue);
  const [histoires, livres, bibliotheque] = await Promise.all([
    contexte.ouvert ? histoiresDuPoste(contexte).then((h) => h.filter((x) => x.parties.some((p) => p.chapitres.some((c) => c.lisible)))) : Promise.resolve([]),
    livresDuPoste(contexte),
    bibliothequeDuPoste(contexte),
  ]);
  // Les livres de la langue de la classe ; ceux des autres langues dessous, repliés, leur langue dite (F16-AC45)
  const duRayon = livresDuRayon(bibliotheque, langue);
  const desAutres = livresDuRayon(bibliotheque, langue, true);
  const rouvre = contexte.ouvert ? null : ouvertureProchaine(contexte.plages, new Date(), fuseau);
  const [premier, ...autres] = livres;
  const enGrand = premier?.deMaClasse ? premier : null;
  const suite = enGrand ? autres : livres;

  return (
    <>
      <EnteteEleve contexte={contexte} ici="lecture" />
      <main className={`page page--eleve ${styles.page}`}>
        <h1 className={styles.titre}>
          <Icone nom="livre" />
          {t("titre")}
        </h1>
        {/* L'année terminée : la page le dit, pour que rien ne paraisse en panne (F15-AC16) */}
        {contexte.lectureSeule ? <p className={styles.finDAnnee}>{t("finDAnnee")}</p> : null}

        {/* L'année terminée, rien ne s'écrit : l'histoire en cours n'a plus lieu d'être (F15-AC16) */}
        {contexte.lectureSeule ? null : (
        <section className={styles.bloc} aria-labelledby="en-cours-t">
          <h2 id="en-cours-t">{t("enCours", { plusieurs: histoires.length > 1 ? "oui" : "non" })}</h2>
          {!contexte.ouvert ? (
            <p className={styles.ferme}>
              <Icone nom="horloge" />
              {rouvre ? (
                <span>{t.rich("rouvre", { ...valeursDOuverture(langue, rouvre), chiffres: (m) => <span className="chiffres">{m}</span> })}</span>
              ) : (
                t("fermee")
              )}
            </p>
          ) : histoires.length ? (
            histoires.map((h) => (
              // Une rangée basse : le livre de la classe, plus bas, reste la vedette de la page
              <article key={h.id} className={styles.enCours}>
                <div className={styles.enCours__image}>
                  <ImageRepere repere={h} graine={h.id} />
                </div>
                <div className={styles.enCours__texte}>
                  <h3>{h.titre}</h3>
                  <p>{t("pasFini")}</p>
                </div>
                <Link className="btn" href={`/travail/lecture/${h.id}`}>
                  <Icone nom="livre" />
                  {t("lireALEssai")}
                </Link>
              </article>
            ))
          ) : (
            <p className={styles.rien}>{t("rien")}</p>
          )}
        </section>
        )}

        <section className={styles.bloc} aria-labelledby="a-lire-t">
          <h2 id="a-lire-t" className={styles.titreAvecBulle}>
            {/* Par leur source, pour les distinguer de la bibliothèque (critique du 26 octobre 2026) */}
            {t("livresDe", { prof, deProf: de(prof) })}
            <Bulle question={t("question")}>
              <span>{t("bulle", { prof })}</span>
            </Bulle>
          </h2>
          {livres.length === 0 ? (
            <p className={styles.rien}>{t("aucunLivre", { prof })}</p>
          ) : (
            <>
              {enGrand ? <Livre livre={enGrand} grand /> : null}
              {suite.length ? (
                <ul className={styles.livres}>
                  {suite.map((l) => (
                    <li key={l.projetId}>
                      <Livre livre={l} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          )}
        </section>

        {/* Après les livres de l'enseignant, ceux de la bibliothèque, de l'âge de la classe (F15-AC20) */}
        {duRayon.length || desAutres.length ? (
          <section className={styles.bloc} aria-labelledby="bibliotheque-t">
            <h2 id="bibliotheque-t">{t("bibliotheque")}</h2>
            <p className={styles.sousTitre}>{t("bibliothequeAide")}</p>
            {duRayon.length ? (
              <ul className={styles.livres}>
                {duRayon.map((l) => (
                  <li key={l.adresse}>
                    <LivrePublie livre={l} />
                  </li>
                ))}
              </ul>
            ) : null}
            {desAutres.length ? (
              <details className={styles.autresLangues} open={duRayon.length === 0}>
                <summary>{t("autresLangues")}</summary>
                <ul className={styles.livres}>
                  {desAutres.map((l) => (
                    <li key={l.adresse}>
                      <LivrePublie livre={l} langueDite={nomDeLaLangueDuLivre(l.langue, BALISES[langue])} />
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </section>
        ) : null}
      </main>
    </>
  );
}

/** Un livre proposé : un objet-livre typographique, son titre, ce qu'il contient, « Lire ». */
function Livre({ livre, grand = false }: { livre: LivrePropose; grand?: boolean }) {
  const t = useTranslations("eleves.lire");
  const contenu = livre.aChoix ? t("aChoix", { n: livre.passages, passages: String(livre.passages) }) : t("recit", { n: livre.chapitres });
  return (
    <Link className={`${styles.propose}${grand ? ` ${styles.proposeGrand}` : ""}`} href={`/travail/lire/${livre.projetId}`}>
      {livre.couverture ? (
        // La couverture du livre (F11-AC114), à la place de sa page de titre
        <span className={`${styles.couverture} ${styles.couvertureImage}`} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- servie par l'application, d'après la version partagée */}
          <img src={`/images/classe/${livre.projetId}/${livre.couverture}?v=1`} alt="" />
        </span>
      ) : (
        <span className={styles.couverture} aria-hidden="true">
          {livre.image ? (
            // eslint-disable-next-line @next/next/no-img-element -- servie par l'application, d'après la version partagée
            <img src={`/images/classe/${livre.projetId}/${livre.image}?v=1`} alt="" />
          ) : null}
          <span className={styles.couverture__titre}>{livre.titre}</span>
          <svg viewBox="0 0 120 10">
            <path d="M0 5h52M68 5h52" />
            <path d="M60 1.5l3.5 3.5L60 8.5 56.5 5z" />
          </svg>
        </span>
      )}
      <span className={styles.propose__texte}>
        {livre.deMaClasse ? (
          <span className={styles.tampon}>
            <Icone nom="crayon" />
            {t("deTaClasse")}
          </span>
        ) : null}
        <span className={styles.propose__titre}>{livre.titre}</span>
        {/* La ligne de sa page de titre, comme sur la couverture : la classe, ou l'auteur (F12-AC24) */}
        {!livre.deMaClasse && livre.ligne ? <span className={`${styles.propose__ligne} recit`}>{majuscule(livre.ligne)}</span> : null}
        <span className={styles.propose__meta}>{contenu}</span>
        <span className={`btn ${grand ? "btn--primaire btn--grand" : ""} ${styles.propose__lire}`}>
          <Icone nom="livre" />
          {t("lire")}
        </span>
      </span>
    </Link>
  );
}

/** Un livre de la bibliothèque, comme un livre proposé : sa page de titre, ce qu'il contient, ses cœurs, « Lire ». */
function LivrePublie({ livre, langueDite = null }: { livre: LivreDeLaBibliotheque; langueDite?: string | null }) {
  const t = useTranslations("eleves.lire");
  const contenu = !livre.aChoix ? t("recitSeul") : livre.passages ? t("aChoix", { n: livre.passages, passages: String(livre.passages) }) : t("aChoixSeul");
  return (
    <Link className={styles.propose} href={`/travail/lire/bibliotheque/${livre.adresse}`}>
      {livre.couverture ? (
        <span className={`${styles.couverture} ${styles.couvertureImage}`} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- servie par l'adresse du livre publié */}
          <img src={`/images/publie/${livre.adresse}/${livre.couverture}?v=1`} alt="" />
        </span>
      ) : (
        <span className={styles.couverture} aria-hidden="true">
          {livre.image ? (
            // eslint-disable-next-line @next/next/no-img-element -- servie par l'adresse du livre publié
            <img src={`/images/publie/${livre.adresse}/${livre.image}?v=1`} alt="" />
          ) : null}
          <span className={styles.couverture__titre}>{livre.titre}</span>
          <svg viewBox="0 0 120 10">
            <path d="M0 5h52M68 5h52" />
            <path d="M60 1.5l3.5 3.5L60 8.5 56.5 5z" />
          </svg>
        </span>
      )}
      <span className={styles.propose__texte}>
        <span className={styles.propose__titre} lang={langueDite ? livre.langue : undefined}>
          {livre.titre}
        </span>
        {/* Qui l'a écrit, comme sa page de titre le dit : une autre classe, ou un auteur */}
        {livre.ligne ? <span className={`${styles.propose__ligne} recit`}>{majuscule(livre.ligne)}</span> : null}
        <span className={styles.propose__meta}>
          {langueDite ? `${langueDite} · ` : ""}
          {contenu}
          {coeursMontres(livre.coeurs) ? (
            <span className={styles.coeurs} aria-label={t("coeurs", { n: livre.coeurs, nombre: String(livre.coeurs) })}>
              {" · "}
              <Icone nom="coeur" />
              {livre.coeurs}
            </span>
          ) : null}
        </span>
        <span className={`btn ${styles.propose__lire}`}>
          <Icone nom="livre" />
          {t("lire")}
        </span>
      </span>
    </Link>
  );
}
