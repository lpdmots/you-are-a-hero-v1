import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { Dragon } from "@/composants/Dragon";
import { Icone } from "@/composants/Icone";
import { ANCRES } from "@/domaine/guide-ancres";
import { ADRESSE_DU_GUIDE } from "@/domaine/pages-publiques";
import { enJsonLd } from "@/domaine/presentation";
import { ADRESSE_DES_RESSOURCES, dateDesRessources, donneesDesRessources, NOM_DE_LA_LICENCE, NUMEROS_DES_TEMPS, tempsDuProjet, type DocumentAImprimer, type VersionDuDocument } from "@/domaine/ressources";
import { adresseDansLaLangue, cheminDansLaLangue } from "@/langues/adresses";
import { BALISES, langueOuSource, type Langue } from "@/langues/langues";
import { formaterDate } from "@/langues/formats";
import { PAGES, type PagesPubliques } from "@/langues/pages";
import { adresseDuSite } from "@/serveur/env";
import { avecSesSoeurs, lesDeuxSites } from "@/serveur/langues";
import { SuiviDuSommaire } from "./SuiviDuSommaire";
import styles from "./ressources.module.css";

type Props = { params: Promise<{ langue: string }> };
type Textes = PagesPubliques["ressources"];

/** La question « illustrer, imprimer et partager » du guide, à laquelle renvoie le temps 4, dans l'ordre des ancres */
const RANG_DE_ILLUSTRER = ANCRES.indexOf("illustrer");

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = PAGES[langueOuSource((await params).langue)].ressources;
  return avecSesSoeurs(
    {
      // Le titre arrêté, sans le nom du site après lui, comme le guide
      title: { absolute: t.titre },
      description: t.description,
      alternates: { canonical: ADRESSE_DES_RESSOURCES },
      openGraph: { type: "website", title: t.titre, description: t.description, url: ADRESSE_DES_RESSOURCES },
    },
    params,
  );
}

/** Le nom d'une version au milieu d'une phrase (« Aperçu : corrigé ») ; l'allemand garde la majuscule de ses noms */
const enMilieu = (version: string, langue: Langue) => (langue === "de" ? version : version.toLowerCase());

const dateLisible = (langue: Langue) =>
  formaterDate(langue, `${dateDesRessources(langue)}T12:00:00Z`, { day: "numeric", month: "long", year: "numeric" }, "UTC");

/**
 * Le bouton d'une feuille. Là où le pays emploie aussi le Letter (F16.4), les deux papiers se touchent : le nom de la feuille en
 * A4, puis le même PDF en Letter, deux liens qu'on lit sans rien ouvrir.
 */
function Feuille({ v, t }: { v: VersionDuDocument; t: Textes }) {
  const bouton = (
    <a className="btn btn--petit" href={v.fichier} target="_blank" rel="noopener">
      <Icone nom="telecharger" />
      {v.libelle}
      {v.letter ? <span className={styles.papier}>{t.papiers.a4}</span> : null}
      <span className="vh">{t.nouvelOnglet}</span>
    </a>
  );
  if (!v.letter) return bouton;
  return (
    <span className={styles.deuxPapiers}>
      {bouton}
      <a className={`btn btn--petit ${styles.letter}`} href={v.letter} target="_blank" rel="noopener">
        <span className="vh">{v.libelle}, </span>
        {t.papiers.letter}
        <span className="vh">{t.nouvelOnglet}</span>
      </a>
    </span>
  );
}

/**
 * Un document : sa première feuille posée sur la table, qui ouvre la version complète, puis ce qu'il est et ses PDF.
 * Sous la feuille, ce qu'elle montre quand il y a plusieurs versions (« Corrigé »…), pour qu'on ne la prenne pas
 * pour la fiche de l'élève (retour du 20 novembre 2026).
 */
function Document({ d, t, langue }: { d: DocumentAImprimer; t: Textes; langue: Langue }) {
  return (
    <li className={`${styles.document} ${d.paysage ? styles.paysage : ""}`} id={d.cle}>
      <div className={styles.cote}>
        <a className={styles.feuille} href={d.complete} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
          {/* Une vignette déjà à sa taille : sans l'optimisation d'images de Vercel (F14, « Précisions ») ; son texte sert aux moteurs, le lien étant caché aux lecteurs d'écran */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={d.vignette} alt={t.premierePage(d.titre)} width={d.paysage ? 786 : 556} height={d.paysage ? 556 : 786} loading="lazy" decoding="async" />
        </a>
        {d.apercu ? (
          <p className={styles.apercu} aria-hidden="true">
            {t.apercu(enMilieu(d.apercu, langue))}
          </p>
        ) : null}
      </div>
      <div className={styles.fiche}>
        <h3>{d.titre}</h3>
        {d.avecLOutil ? (
          <p className={styles.outil}>
            <Dragon dessin="petit" className={styles.outilSigne} />
            {t.avecLOutil}
          </p>
        ) : null}
        <p className={styles.phrase}>{d.phrase}</p>
        <p className={styles.format}>{d.format}</p>
        {d.livre ? (
          <p className={styles.livre}>
            <Link href={cheminDansLaLangue(langue, d.livre)}>
              {t.lireLeLivre}
              <span aria-hidden="true"> →</span>
            </Link>
          </p>
        ) : null}
        <ul className={styles.versions} aria-label={t.telecharger(d.titre)}>
          {d.versions.map((v) => (
            <li key={v.fichier}>
              <Feuille v={v} t={t} />
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/** Les programmes en texte (F14-AC58) : ce que le projet travaille et les textes en vigueur ; les citations restent dans le PDF */
function Programmes({ t }: { t: Textes["programmes"] }) {
  return (
    <aside className={styles.programmes} id="les-programmes" aria-labelledby="les-programmes-t">
      <h3 id="les-programmes-t">{t.titre}</h3>
      <p>{t.texte}</p>
      <p className={styles.textes}>{t.textes}</p>
    </aside>
  );
}

/**
 * La page « Ressources » (F14, « Page « Ressources » », F14-AC55 à AC58 ; dans les cinq langues, F16-AC33) : une page de titre
 * sur papier comme le guide, le sommaire collant, puis le bloc « Pour mener le projet » et les quatre temps du déroulé, chaque
 * document posé sur la table avec sa première feuille. La page présente et donne accès ; les documents font foi.
 */
export default async function Page({ params }: Props) {
  const langue = langueOuSource((await params).langue);
  setRequestLocale(langue);
  const t = PAGES[langue].ressources;
  const temps = tempsDuProjet(langue, t);
  const vers = (interne: string) => cheminDansLaLangue(langue, interne);
  const sites = lesDeuxSites();
  // Le français garde la balise d'avant les langues
  const donnees =
    langue === "fr"
      ? donneesDesRessources(adresseDuSite(), `${adresseDuSite()}${ADRESSE_DES_RESSOURCES}`, "fr", "fr", t)
      : donneesDesRessources(sites.langues, adresseDansLaLangue(langue, ADRESSE_DES_RESSOURCES, sites), langue, BALISES[langue], t);
  return (
    <main className={styles.ressources}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: enJsonLd(donnees) }} />
      <header className={styles.titre}>
        <div>
          <h1>{t.grandTitre}</h1>
          <p className={styles.chapeau}>{t.chapeau}</p>
          <p className={styles.usage}>
            {t.usage.avant}
            <a href={t.usage.licence} target="_blank" rel="noopener noreferrer license">
              {NOM_DE_LA_LICENCE}
              <span className="vh">{t.nouvelOngletLien}</span>
            </a>
            {t.usage.apres}
            <time dateTime={dateDesRessources(langue)}>{dateLisible(langue)}</time>
            {t.usage.fin}
          </p>
        </div>
        {/* Bouquin déroule le chemin qui mène au livre : le dessin d'en-tête du déroulé */}
        <Image className={styles.dragon} src="/accueil/dragon-deroule.webp" alt={t.altDragon} width={588} height={720} sizes="(max-width: 720px) 92px, 210px" loading="eager" />
      </header>

      <div className={styles.grille}>
        <nav className={styles.sommaire} id="sommaire" aria-label={t.sommaire} data-sommaire>
          <p className={styles.sommaireTitre}>{t.surCettePage}</p>
          <ol>
            {temps.map((x) => (
              <li key={x.cle}>
                <a href={`#${x.cle}`}>
                  <span className={styles.n} aria-hidden="true">
                    {x.numero ?? ""}
                  </span>
                  <span>{x.titre}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.contenu}>
          {temps.map((x) => (
            <section key={x.cle} className={styles.temps} id={x.cle} data-temps aria-labelledby={`${x.cle}-t`}>
              <h2 id={`${x.cle}-t`}>
                {x.numero ? (
                  <span className={styles.numero} aria-hidden="true">
                    <span data-numero={x.numero} />
                  </span>
                ) : null}
                <span>{x.titre}</span>
              </h2>
              <p className={styles.tempsPhrase}>
                {x.phrase}
                {x.versLeGuide ? (
                  <>
                    {" "}
                    {t.renvoi.avant}
                    <Link href={`${vers(ADRESSE_DU_GUIDE)}#${PAGES[langue].guide.ancres[RANG_DE_ILLUSTRER]}`}>{t.renvoi.lien}</Link>
                    {t.renvoi.apres}
                  </>
                ) : null}
              </p>
              <ul className={styles.documents}>
                {x.documents.map((d) => (
                  <Document key={d.cle} d={d} t={t} langue={langue} />
                ))}
              </ul>
              {/* Les programmes en texte, sous leur feuille (la dernière du bloc) */}
              {x.cle === "mener-le-projet" ? <Programmes t={t.programmes} /> : null}
            </section>
          ))}
        </div>
      </div>

      {/* La fin, sur une feuille qui répond à la page de titre : où s'écrit le livre, et le seul bouton plein */}
      <footer className={styles.fin} aria-labelledby="fin-t">
        <div>
          <h2 id="fin-t">{t.fin.titre}</h2>
          <p className={styles.finTexte}>{t.fin.texte}</p>
          <p className={styles.finSuite}>
            <Link className="btn btn--primaire btn--grand" href={vers("/entree/inscription")}>
              {t.fin.compte}
            </Link>
            <Link href={vers(ADRESSE_DU_GUIDE)}>{t.fin.guide}</Link>
          </p>
        </div>
        {/* Le dragon s'est endormi sur son livre, comme à la fin du guide */}
        <Image className={styles.dragonEndormi} src="/accueil/dragon-endormi.webp" alt={t.fin.altDragon} width={720} height={559} sizes="(max-width: 720px) 150px, 210px" />
      </footer>
      <SuiviDuSommaire numeros={NUMEROS_DES_TEMPS} sommaire={t.sommaire} temps={Object.fromEntries([1, 2, 3, 4].map((n) => [n, t.tempsEnCours(n)]))} />
    </main>
  );
}
