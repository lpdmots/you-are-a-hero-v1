import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { prixPourLAuteurSeul } from "@/domaine/auteur-seul";
import { ADRESSE_DU_GUIDE } from "@/domaine/pages-publiques";
import { ADRESSE_DES_PROFESSEURS, specimensPour, type Specimen } from "@/domaine/professeurs";
import { cheminDansLaLangue } from "@/langues/adresses";
import { langueOuSource } from "@/langues/langues";
import { PAGES } from "@/langues/pages";
import { avecSesSoeurs } from "@/serveur/langues";
import { offreActuelle } from "@/serveur/offre";
import s from "./professeurs.module.css";

type Props = { params: Promise<{ langue: string }> };

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const langue = langueOuSource((await params).langue);
  const t = PAGES[langue].professeurs;
  return avecSesSoeurs(
    {
      // Le titre arrêté, sans le nom du site après lui, comme les autres pages de contenu
      title: { absolute: t.titre },
      description: t.description,
      alternates: { canonical: ADRESSE_DES_PROFESSEURS },
      openGraph: { type: "website", title: t.titre, description: t.description, url: cheminDansLaLangue(langue, ADRESSE_DES_PROFESSEURS) },
    },
    params,
  );
}

/** Un passage du livre, sur son feuillet, dans sa langue : le texte et ses choix, le nom de la langue au pied comme un folio */
function Feuillet({ specimen }: { specimen: Specimen }) {
  return (
    <li className={s.feuillet} lang={specimen.langue}>
      <p className={s.numero}>12</p>
      <p className={s.recit}>{specimen.texte}</p>
      <ul className={s.choix}>
        {specimen.choix.map((c) => (
          <li key={c.numero}>
            {/* Le numéro reste sur la ligne du mot qui l'annonce ; l'apostrophe de « vai all’8 » y colle */}
            {c.phrase.endsWith("’") ? c.phrase : `${c.phrase}\u00a0`}
            <b>{c.numero}</b>.
          </li>
        ))}
      </ul>
      <p className={s.langue}>{specimen.nom}</p>
    </li>
  );
}

/** Des points nommés, en deux colonnes : le nom, puis ce qu'il apporte */
function Points({ points }: { points: readonly { nom: string; phrase: string }[] }) {
  return (
    <dl className={s.points}>
      {points.map((p) => (
        <div key={p.nom}>
          <dt>{p.nom}</dt>
          <dd>{p.phrase}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * La page pour les professeurs de langue (F16.8, F16-AC40) : sœur des pages de l'auteur seul et des ressources. Une page de
 * titre, puis le même passage sur quatre feuillets, chacun dans une langue qu'on enseigne ici ; ce que la forme apporte,
 * ce que fait l'application, ce qu'écrit chaque niveau, les quatre temps, la fiche « Pour commencer » et la feuille de fin.
 */
export default async function Professeurs({ params }: Props) {
  const langue = langueOuSource((await params).langue);
  setRequestLocale(langue);
  const offre = await offreActuelle(langue);
  const { professeurs: t, auteurSeul } = PAGES[langue];
  const vers = (interne: string) => cheminDansLaLangue(langue, interne);
  return (
    <main className={s.page}>
      <header className={s.titre}>
        <h1>{t.grandTitre}</h1>
        <p className={s.chapeau}>{t.chapeau}</p>
        <p className={s.commencer}>
          <Link className="btn btn--primaire" href={vers("/entree/inscription")}>
            {t.creerUnCompte}
          </Link>
        </p>
      </header>

      <ul className={s.specimens} aria-label={t.specimens}>
        {specimensPour(langue).map((x) => (
          <Feuillet key={x.langue} specimen={x} />
        ))}
      </ul>

      <section className={s.partie} aria-labelledby="pourquoi-t">
        <h2 id="pourquoi-t">{t.pourquoi.titre}</h2>
        <Points points={t.pourquoi.points} />
      </section>

      <section className={s.partie} aria-labelledby="niveaux-t">
        <h2 id="niveaux-t">{t.niveaux.titre}</h2>
        <ol className={s.niveaux}>
          {t.niveaux.lignes.map((l) => (
            <li key={l.niveau}>
              <span className={s.niveau}>{l.niveau}</span>
              <div>
                <h3>{l.titre}</h3>
                <p>{l.phrase}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.partie} aria-labelledby="outil-t">
        <h2 id="outil-t">{t.outil.titre}</h2>
        <Points points={t.outil.points} />
        <p className={s.huit}>{t.outil.langues}</p>
      </section>

      <section className={s.partie} aria-labelledby="deroule-t">
        <h2 id="deroule-t">{t.deroule.titre}</h2>
        <ol className={s.etapes}>
          {t.deroule.etapes.map((e, i) => (
            <li key={e.titre}>
              <h3>
                <span className={s.rang} aria-hidden="true">
                  <span data-numero={i + 1} />
                </span>
                {e.titre}
              </h3>
              <p>{e.phrase}</p>
            </li>
          ))}
        </ol>
      </section>

      <aside className={s.fiche} aria-labelledby="commencer-t">
        <h2 id="commencer-t">{t.commencer.titre}</h2>
        <p>{t.commencer.texte}</p>
        <p>{prixPourLAuteurSeul(offre, auteurSeul)}</p>
        <p className={s.guide}>
          {t.commencer.guide.avant}
          <Link href={vers(ADRESSE_DU_GUIDE)}>{t.commencer.guide.lien}</Link>
          {t.commencer.guide.apres}
        </p>
      </aside>

      <footer className={s.fin} aria-labelledby="fin-t">
        <h2 id="fin-t">{t.fin.titre}</h2>
        <p className={s.finSuite}>
          <Link className="btn btn--primaire btn--grand" href={vers("/entree/inscription")}>
            {t.creerUnCompte}
          </Link>
          <Link href={vers("/aide")}>{t.fin.aide}</Link>
          <Link href={vers("/bibliotheque")}>{t.fin.bibliotheque}</Link>
        </p>
      </footer>
    </main>
  );
}
