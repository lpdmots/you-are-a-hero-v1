import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { TutosParTemps } from "@/composants/Tutos";
import { ADRESSE_DE_L_AUTEUR_SEUL } from "@/domaine/auteur-seul";
import { ADRESSE_DU_GUIDE, contactPublic, LANGUES_DES_RESSOURCES } from "@/domaine/pages-publiques";
import { ADRESSE_DES_PROFESSEURS } from "@/domaine/professeurs";
import { ADRESSE_DES_RESSOURCES, livresTraduitsEn } from "@/domaine/ressources";
import { adresseDeLHistoireDExemple, donneesDeLAide, donneesDesTutos, enJsonLd } from "@/domaine/presentation";
import { ANCRES } from "@/domaine/guide-ancres";
import { cleDuTitre, horsSeriePosees, TEMPS_DES_TUTOS, tutosPosesEn } from "@/domaine/tutos";
import { cheminDansLaLangue } from "@/langues/adresses";
import { langueOuSource } from "@/langues/langues";
import { PAGES } from "@/langues/pages";
import { avecSesSoeurs, lesDeuxSites } from "@/serveur/langues";
import { offreActuelle } from "@/serveur/offre";
import styles from "../public.module.css";
import a from "./aide.module.css";

type Props = { params: Promise<{ langue: string }> };

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const langue = langueOuSource((await params).langue);
  const t = PAGES[langue].aide;
  const m = tutosPosesEn(langue).length ? t : t.sansTutos;
  return avecSesSoeurs({ title: m.titreDOnglet, description: m.description, alternates: { canonical: "/aide" } }, params);
}

/**
 * « Aide » (F14, « Support » et « Tutos vidéo », F14-AC33, AC36, AC62 à AC64), refaite le 21 novembre 2026 :
 * les tutos par temps du projet d'abord, puis les questions, et à côté le guide, les ressources, les
 * documents pour l'école et l'adresse de contact.
 */
export default async function Aide({ params }: Props) {
  const langue = langueOuSource((await params).langue);
  setRequestLocale(langue);
  const { aide: t, juridique, guide } = PAGES[langue];
  const vers = (interne: string) => cheminDansLaLangue(langue, interne);
  const tutos = tutosPosesEn(langue);
  // Les titres des vidéos, ceux des écrans de l'application (`colonne.tutos`)
  const titres = await getTranslations({ locale: langue, namespace: "colonne.tutos.titres" });
  const titreDe = (cle: string): string => titres(cleDuTitre({ cle }) as Parameters<typeof titres>[0]);
  const avecRessources = LANGUES_DES_RESSOURCES.includes(langue);
  const contact = contactPublic(langue);
  /** L'adresse d'une question du guide, par sa clé, commune aux langues */
  const guideA = (cle: string) => `${vers(ADRESSE_DU_GUIDE)}${cle ? `#${guide.ancres[(ANCRES as readonly string[]).indexOf(cle)]}` : ""}`;
  const offre = await offreActuelle(langue);
  const questions = t.questions.filter((q) => (!q.pass || offre.livrePayant) && (!q.gratuit || !offre.livrePayant));
  const temps = TEMPS_DES_TUTOS.map((x) => ({ cle: x.cle, titre: t.temps[x.cle], tutos: tutos.filter((y) => y.temps === x.cle) })).filter((x) => x.tutos.length);
  // La vidéo des aides de l'IA, hors série, après les onze (F14-AC68)
  const video = horsSeriePosees(langue)[0];
  const horsSerie = video ? { video, phrase: t.phraseDeLaVideoIa(offre.etoilesOffertes) } : null;
  return (
    <main>
      {/* Les questions et les tutos tels qu'affichés, pour les moteurs et les IA (F14-AC48, AC64) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: enJsonLd(donneesDeLAide(questions, langue)) }} />
      {temps.length || horsSerie ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: enJsonLd(donneesDesTutos(lesDeuxSites(), langue, titreDe)) }} /> : null}
      <article className={a.page}>
        <h1 className={a.titre}>{t.titre}</h1>
        <p className={styles.chapeau}>{tutos.length ? t.chapeau : t.sansTutos.chapeau}</p>

        {temps.length || horsSerie ? (
          <section className={a.tutos} aria-labelledby="tutos-t">
            <h2 id="tutos-t">{t.tutos}</h2>
            <TutosParTemps temps={temps} horsSerie={horsSerie} />
          </section>
        ) : null}

        {/* Le titre au-dessus des deux colonnes : la première question et le premier encadré partent à la même hauteur */}
        <h2 id="questions-t" className={a.titreQuestions}>
          {t.questionsFrequentes}
        </h2>
        <div className={a.bas}>
          <section aria-labelledby="questions-t">
            <div className={`${styles.questions} ${a.questions}`}>
              {questions.map((q, i) => (
                <details key={q.question} open={i === 0}>
                  <summary>{q.question}</summary>
                  <p>{q.reponse}</p>
                  {q.guide !== undefined ? (
                    <p>
                      <Link href={guideA(q.guide)}>{t.liens.guide}</Link>
                    </p>
                  ) : null}
                  {q.exemple && (langue === "fr" || livresTraduitsEn(langue)) ? (
                    <p>
                      {/* L'histoire classique d'exemple du site, publiée dans la bibliothèque (F14-AC78) */}
                      <Link href={cheminDansLaLangue(langue, adresseDeLHistoireDExemple(langue))}>{t.liens.exemple}</Link>
                    </p>
                  ) : null}
                  {q.seul ? (
                    <p>
                      {/* L'auteur seul (F14-AC76) : la page qui le développe, pour un livre-jeu */}
                      <Link href={vers(ADRESSE_DE_L_AUTEUR_SEUL)}>{t.liens.seul}</Link>
                    </p>
                  ) : null}
                  {q.langues ? (
                    <p>
                      {/* Les professeurs de langue (F16.8) */}
                      <Link href={vers(ADRESSE_DES_PROFESSEURS)}>{t.liens.langues}</Link>
                    </p>
                  ) : null}
                  {q.ressources && avecRessources ? (
                    <p>
                      <Link href={vers(ADRESSE_DES_RESSOURCES)}>{t.liens.ressources}</Link>
                    </p>
                  ) : null}
                </details>
              ))}
            </div>
          </section>

          <aside className={a.cote} aria-label={t.plusLoin}>
            <section className={a.boite} aria-labelledby="plus-t">
              <h2 id="plus-t">{t.plusLoin}</h2>
              <ul className={styles.modeles}>
                <li>
                  <Link href={vers(ADRESSE_DU_GUIDE)} className={styles.modeleNom}>
                    {t.leGuide}
                  </Link>
                  <span>{t.leGuidePour}</span>
                </li>
                {avecRessources ? (
                  <li>
                    <Link href={vers(ADRESSE_DES_RESSOURCES)} className={styles.modeleNom}>
                      {t.ressources}
                    </Link>
                    <span>{t.ressourcesPour}</span>
                  </li>
                ) : null}
              </ul>
            </section>
            <section className={a.boite} aria-labelledby="modeles-t">
              <h2 id="modeles-t">{t.documents}</h2>
              <ul className={styles.modeles}>
                {/* L'autorisation des familles : le coupon de la lettre, sur la page « Ressources » (F14-AC33, AC61) */}
                {avecRessources ? (
                  <li>
                    <Link href={`${vers(ADRESSE_DES_RESSOURCES)}#lettre-aux-familles`} className={styles.modeleNom}>
                      {t.lettre}
                    </Link>
                    <span>{t.lettrePour}</span>
                  </li>
                ) : null}
                {juridique.modeles.map((m) => (
                  <li key={m.cle}>
                    <Link href={vers(`/modeles/${m.cle}`)} className={styles.modeleNom}>
                      {m.nom}
                    </Link>
                    <span>{m.pour}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className={`${a.boite} ${a.contact}`} aria-labelledby="ecrire-t">
              <h2 id="ecrire-t">{t.ecrire}</h2>
              <p>
                <a href={`mailto:${contact}`}>{contact}</a>
              </p>
              <p>{t.support}</p>
            </section>
          </aside>
        </div>
      </article>
    </main>
  );
}
