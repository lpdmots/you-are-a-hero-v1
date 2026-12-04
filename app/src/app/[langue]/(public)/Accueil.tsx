import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icone } from "@/composants/Icone";
import { BoutonTuto } from "@/composants/Tutos";
import { captureEn } from "@/domaine/captures";
import { enEuros, type Offre } from "@/domaine/offre";
import { ADRESSE_DU_GUIDE, contactPublic, imageDePartage, LANGUES_DES_RESSOURCES } from "@/domaine/pages-publiques";
import { EXEMPLES_A_L_ACCUEIL, exempleALAccueil, type Video } from "@/domaine/presentation";
import { ADRESSE_DES_RESSOURCES } from "@/domaine/ressources";
import { horsSeriePosees } from "@/domaine/tutos";
import { cheminDansLaLangue } from "@/langues/adresses";
import { BALISES, NOMS_DES_LANGUES, NOM_DU_SITE, langueOuSource, type Langue } from "@/langues/langues";
import { PAGES, type PagesPubliques } from "@/langues/pages";
import { exempleDeLAdresse } from "@/domaine/livres-d-exemple";
import { livresDeLAccueil, type LivreDeLAccueil } from "@/serveur/accueil";
import { avecSesSoeurs } from "@/serveur/langues";
import { offreActuelle } from "@/serveur/offre";
import styles from "./accueil.module.css";
import { TempsQuiDefilent } from "./TempsQuiDefilent";
import { CapturesEnGrand } from "./CapturesEnGrand";
import { LivreChoisi } from "./LivreChoisi";
import { VisiteEnVideo } from "./VisiteEnVideo";
import { DonneesDeLAccueil } from "./DonneesDeLAccueil";

type Textes = PagesPubliques["accueil"];

// L'aperçu d'un lien partagé (courriel, messagerie, ENT) : le premier écran, déclaré ici, ces réglages
// remplaçant ceux qu'hérite la page. Les textes sont ceux de la langue (F14-AC72 ; F16, lot 8).
export async function metadataDeLAccueil(params: Promise<{ langue: string }>): Promise<Metadata> {
  const langue = langueOuSource((await params).langue);
  const { accueil: t, cadre } = PAGES[langue];
  const image = imageDePartage(langue, cadre.imageDePartage);
  return avecSesSoeurs(
    {
      title: { absolute: t.titre },
      description: t.description,
      alternates: { canonical: "/" },
      openGraph: { type: "website", locale: BALISES[langue].replace("-", "_"), siteName: NOM_DU_SITE[langue], url: cheminDansLaLangue(langue, "/"), title: t.promesse, description: t.description, images: [image] },
      twitter: { card: "summary_large_image", images: [image] },
    },
    params,
  );
}

/**
 * Ce qui attend le porteur : ses poses du dragon et de la souris (des découpes des planches de
 * référence en attendant), l'illustration de la première page, la photo des deux livres imprimés.
 * Sans fichier, rien ne s'affiche à leur place, sauf en développement, où un cadre en pointillé
 * dit ce qui manque.
 */
const PHOTO_DES_LIVRES: string | null = "/accueil/photo-des-livres.webp";
/** La visite en vidéo, MP4 hébergé avec l'application, et ses sous-titres (WebVTT) ; ses sources
 * et sa fabrication : video/visite (le skill « video-du-site »). Une langue sans sa visite n'en montre
 * pas (F16, lot 8) ; les quatre autres sont posées depuis le lot 10. Ce que les moteurs en lisent (F14-AC48) : son
 * affiche, sa durée, le jour de sa mise en ligne. */
const VISITES: Partial<Record<Langue, Video>> = {
  fr: { fichier: "/accueil/visite-fr.mp4", sousTitres: "/accueil/visite-fr.vtt", image: "/accueil/visite-fr.webp", duree: "PT1M29S", publieeLe: "2026-11-24" },
  en: { fichier: "/accueil/visite-en.mp4", sousTitres: "/accueil/visite-en.vtt", image: "/accueil/visite-en.webp", duree: "PT1M39S", publieeLe: "2026-12-01" },
  de: { fichier: "/accueil/visite-de.mp4", sousTitres: "/accueil/visite-de.vtt", image: "/accueil/visite-de.webp", duree: "PT1M42S", publieeLe: "2026-12-01" },
  es: { fichier: "/accueil/visite-es.mp4", sousTitres: "/accueil/visite-es.vtt", image: "/accueil/visite-es.webp", duree: "PT1M37S", publieeLe: "2026-12-01" },
  it: { fichier: "/accueil/visite-it.mp4", sousTitres: "/accueil/visite-it.vtt", image: "/accueil/visite-it.webp", duree: "PT1M38S", publieeLe: "2026-12-01" },
};
const EN_DEVELOPPEMENT = process.env.NODE_ENV !== "production";

/**
 * L'accueil (F14-AC32, « Pages publiques », refait le 22 octobre 2026) : un livre-jeu. Chaque
 * section est un passage numéroté ; ses choix, de la forme des phrases de choix du livre, sont les
 * liens de la page. Le premier passage s'écrit sur un grand livre ouvert ; les autres sont des
 * feuillets du même papier, de même hauteur, à gauche, à droite ou au milieu, avec autour des
 * captures de l'outil et les personnages (design.md, « Accueil en livre-jeu »).
 *
 * Le même pour tous : il se compose sans lire la personne ni le poste, pour être gardé en cache
 * (`vitrine/page.tsx`) ; `page.tsx` renvoie d'abord l'adulte connecté et le poste d'une classe.
 */
export async function Accueil({ langue }: { langue: Langue }) {
  const t = PAGES[langue].accueil;
  const vers = (interne: string) => cheminDansLaLangue(langue, interne);
  // Les livres à feuilleter sont ceux de la bibliothèque, dans la langue de la page (F16-AC46) : une langue qui n'a pas
  // encore les siens montre à leur place les deux livres imprimés de la classe, dits en français
  const [offre, livres] = await Promise.all([offreActuelle(langue), livresDeLAccueil(langue)]);
  const enFrancais = langue !== "fr" && livres.length === 0;
  // Ailleurs qu'en français, les exemples du site sont nommés un par un, jamais comme le travail d'une classe
  const exemples = langue === "fr" ? [] : livres.flatMap((l) => {
    const cle = exempleDeLAdresse(langue, l.adresse);
    return cle ? [t.livres.exemples[cle](l.titre)] : [];
  });
  const desExemples = exemples.length > 0 && exemples.length === livres.length;
  const visite = VISITES[langue] ?? null;
  const videoIa = horsSeriePosees(langue)[0];
  const captures = capturesDesTemps(langue, t);
  const collage = COLLAGE.map((c) => captureEn(langue, c));
  const pile = PILE.flatMap((m) => {
    const ici = captureEn(langue, m);
    return ici ? [ici] : [];
  });
  const contact = contactPublic(langue);
  // Sans livre réglé, le passage 27 n'existe pas, et aucun choix n'y renvoie (en développement, son cadre dit ce qui manque)
  const avecLivres = livres.length > 0 || enFrancais || EN_DEVELOPPEMENT;
  // Deux livres du porteur, l'un bien plus court que l'autre (323 et 24 passages) : « le grand » et « le petit »,
  // que les nombres de passages sous les couvertures désignent
  const tailles = livres.map((l) => l.passages ?? 0);
  const grandEtPetit = livres.length === 2 && livres.every((l) => l.duPorteur) && Math.min(...tailles) > 0 && Math.max(...tailles) >= 3 * Math.min(...tailles);
  // Le livre de sa classe à côté d'un exemple du site, livre-jeu ou histoire classique (qui n'a pas de passages) :
  // chacun est nommé, l'exemple sans « mes élèves » (F14-AC78)
  const exemple = EXEMPLES_A_L_ACCUEIL[exempleALAccueil(livres.map((l) => l.adresse)) ?? ""];

  return (
    <main className={styles.accueil}>
      <DonneesDeLAccueil offre={offre} video={visite} langue={langue} />
      {/* 1 — Le grand livre ouvert */}
      <section className={styles.scene} aria-labelledby="p1">
        <div className={styles.livre}>
          <figure className={styles.gauche}>
            <Image src="/accueil/classe-au-travail.webp" alt="" fill sizes="(max-width: 980px) 100vw, 380px" priority />
            {visite ? <VisiteEnVideo video={visite.fichier} sousTitres={visite.sousTitres} langue={langue} nomDeLaLangue={NOMS_DES_LANGUES[langue]} textes={t.visite} /> : null}
          </figure>
          <div className={styles.droite}>
            <Numero n={1} />
            <h1 id="p1">{t.promesse}</h1>
            <p className={styles.recit}>
              {/* Raccourci le 24 novembre 2026, à la demande du porteur : l'impression et la lecture en ligne sont dans la ligne des garanties */}
              {t.deuxRecits} {t.vousGuide}
            </p>
            <Choix>
              <ChoixCompte phrase={t.choix.commencer} t={t} href={vers("/entree/inscription")} />
              <Renvoi vers={12} t={t}>{t.choix.projet}</Renvoi>
              {avecLivres ? (
                <Renvoi vers={27} t={t}>{t.choix.lireUnLivre}</Renvoi>
              ) : (
                <Renvoi vers={33} t={t}>{t.choix.dansVotreClasse}</Renvoi>
              )}
            </Choix>
            <p className={styles.garanties}>{t.garanties}</p>
          </div>
        </div>
        <div className={styles.dragonLit} role="img" aria-label={t.dragonAssis} />
      </section>

      {/* 12 — Un projet, en trois temps : la feuille reste en place, les captures de chaque temps
          défilent à côté, et le temps qu'elles montrent s'allume sur la feuille */}
      <section className={`${styles.rangee} ${styles.aGauche} ${styles.defile}`} data-actif="1">
        <TempsQuiDefilent />
        <CapturesEnGrand textes={{ enGrand: t.captures.enGrand, fermer: t.captures.fermer }} />
        <Feuillet n={12} titre={t.temps.titre}>
          <p className={`${styles.recit} ${styles.petit}`}>{t.temps.chapeau}</p>
          <ol className={styles.temps}>
            <li>
              <a href="#temps-1" className={styles.allerAuTemps} data-aller="1">
              <SigneTableau />
              <div>
                <b>{t.temps.prepare.tete}</b>{" "}
                <span>{t.temps.prepare.texte}</span>
              </div>
              </a>
            </li>
            <li>
              <a href="#temps-2" className={styles.allerAuTemps} data-aller="2">
              <SigneFeuille />
              <div>
                <b>{t.temps.ecrit.tete}</b>{" "}
                <span>{t.temps.ecrit.texte}</span>
              </div>
              </a>
            </li>
            <li>
              <a href="#temps-3" className={styles.allerAuTemps} data-aller="3">
              <SigneLivre />
              <div>
                <b>{t.temps.livre.tete}</b>{" "}
                <span>{t.temps.livre.texte}</span>
              </div>
              </a>
            </li>
          </ol>
          <Choix>
            {avecLivres ? <Renvoi vers={27} t={t}>{t.choix.resultat}</Renvoi> : null}
            <Renvoi vers={33} t={t}>{t.choix.dansVotreClasse}</Renvoi>
            {avecLivres ? null : <Renvoi vers={40} t={t}>{t.choix.cout}</Renvoi>}
          </Choix>
        </Feuillet>
        <div className={styles.defilement}>
          {captures.map((c, i) => (
            "collage" in c ? (
              <figure key={i} className={classeDeCapture(captures, i)} data-temps={c.temps}>
                <ChapitresEtScenes alt={c.alt} images={collage.map((x) => x?.src ?? null)} />
                <figcaption className={styles.note}>{c.note}</figcaption>
              </figure>
            ) : (
            <figure
              key={i}
              id={i === 0 || captures[i - 1].temps !== c.temps ? `temps-${c.temps}` : undefined}
              className={classeDeCapture(captures, i)}
              data-temps={c.temps}
            >
              {/* La capture d'un livre de l'accueil mène à sa lecture ; les autres s'ouvrent en grand (CapturesEnGrand) */}
              {c.livre && livres.some((l) => l.titre === c.livre) ? (
                <Link href={`/lire/bibliotheque/${livres.find((l) => l.titre === c.livre)?.adresse}`} className={styles.lireLeLivre} aria-label={t.captures.lireEnLigne(c.livre)}>
                  <span className={styles.tirage} style={{ aspectRatio: c.ratio }}>
                    <Image src={c.src} alt={c.alt} fill sizes="(max-width: 980px) 100vw, 680px" quality={90} />
                    <span className={styles.badgeLire}>{t.captures.lireLeLivre}</span>
                  </span>
                </Link>
              ) : (
                <button type="button" className={styles.agrandir} data-agrandir={c.src} data-alt={c.alt} data-ratio={c.ratio} aria-label={t.captures.agrandir(c.alt)}>
                  <span className={styles.tirage} style={{ aspectRatio: c.ratio }}>
                    <Image src={c.src} alt={c.alt} fill sizes="(max-width: 980px) 100vw, 680px" quality={90} />
                  </span>
                </button>
              )}
              <figcaption className={styles.note}>{c.note}</figcaption>
            </figure>
            )
          ))}
        </div>
      </section>

      {/* 27 — Deux livres à feuilleter ; à côté, la photo des livres imprimés */}
      {avecLivres ? (
      <section className={`${styles.rangee} ${styles.aDroite}`}>
        <Feuillet n={27} titre={enFrancais ? t.livres.enFrancais.titre : desExemples ? (livres.length === 1 ? t.livres.titreUn : t.livres.titreDeux) : exemple || grandEtPetit ? t.livres.titreDeux : livres.length === 1 ? t.livres.titreUnDeClasse : t.livres.titreDeuxDeClasse}>
          <p className={`${styles.recit} ${styles.petit}`}>
            {/* Les livres de l'accueil viennent de la bibliothèque (F15-AC19) : « mes élèves » pour ceux du porteur seulement.
                Un grand livre de sa classe et un petit (le 26 octobre 2026, « Bouquin mène l'enquête ») : le petit
                montre un livre court, sans dire qui l'a écrit */}
            {enFrancais
              ? (
                  <>
                    {t.livres.enFrancais.avant}
                    <Link href={vers("/bibliotheque")}>{t.livres.enFrancais.lien}</Link>
                    {t.livres.enFrancais.apres}
                  </>
                )
              : desExemples
              ? (
                  <>
                    {exemples.join(" ")} {livres.length === 1 ? t.livres.unSeul.avant : t.livres.lesDeux.avant}
                    <Link href={vers("/bibliotheque")}>{livres.length === 1 ? t.livres.unSeul.lien : t.livres.lesDeux.lien}</Link>
                    {livres.length === 1 ? t.livres.unSeul.apres : t.livres.lesDeux.apres}
                  </>
                )
              : exemple
              ? (
                  <>
                    {exemple.classe} {exemple.exemple} {t.livres.lesDeux.avant}
                    <Link href={vers("/bibliotheque")}>{t.livres.lesDeux.lien}</Link>
                    {t.livres.lesDeux.apres}
                  </>
                )
              : grandEtPetit
              ? (
                  <>
                    {t.livres.grandEtPetit.avant}
                    <Link href={vers("/bibliotheque")}>{t.livres.grandEtPetit.lien}</Link>
                    {t.livres.grandEtPetit.apres}
                  </>
                )
              : livres.every((l) => l.duPorteur)
              ? livres.length === 1
                ? t.livres.unDeMesEleves
                : t.livres.deuxDeMesEleves
              : livres.length === 1
                ? t.livres.unDEleves
                : t.livres.deuxDEleves}
          </p>
          {/* Dans une autre langue, les deux livres imprimés de la photo : leur fiche est dans la bibliothèque, en français */}
          {enFrancais ? (
            <ul className={styles.livres}>
              {LIVRES_EN_FRANCAIS.map((l) => (
                <li key={l.adresse}>
                  <LivreFerme livre={l} t={t} href={vers(`/bibliotheque/${l.adresse}`)} />
                </li>
              ))}
            </ul>
          ) : livres.length > 0 || EN_DEVELOPPEMENT ? (
            <ul className={styles.livres}>
              {livres.map((l) => (
                <li key={l.adresse}>
                  <LivreFerme livre={l} t={t} href={vers(`/lire/bibliotheque/${l.adresse}`)} />
                </li>
              ))}
              {EN_DEVELOPPEMENT && livres.length < 2 ? (
                <li>
                  <p className={`${styles.aVenir} ${styles.livreAVenir}`}>
                    {livres.length === 0 ? "Les deux livres" : "Le second livre"} : à choisir dans l’administration
                  </p>
                </li>
              ) : null}
            </ul>
          ) : null}
          <Choix>
            <Renvoi vers={33} t={t}>{t.choix.dansVotreClasse}</Renvoi>
            <Renvoi vers={40} t={t}>{t.choix.cout}</Renvoi>
          </Choix>
        </Feuillet>
        <div className={styles.cote}>
          {PHOTO_DES_LIVRES ? (
            <Tirage
              src={PHOTO_DES_LIVRES}
              alt={t.livres.photo}
              cadre="photo"
            />
          ) : EN_DEVELOPPEMENT ? (
            <div className={`${styles.tirage} ${styles.photo}`}>
              <p className={styles.aVenir}>La photo des deux livres imprimés</p>
            </div>
          ) : null}
          {PHOTO_DES_LIVRES || EN_DEVELOPPEMENT ? <Note>{langue !== "fr" && !enFrancais ? t.livres.notePhotoEnFrancais : t.livres.notePhoto}</Note> : null}
        </div>
      </section>
      ) : null}

      {/* 33 — Dans votre classe : ce que le passage 12 ne dit pas (fusionné avec l'ancien 19, « Tout est
          prévu », sur décision du porteur le 22 octobre 2026) */}
      <section className={`${styles.rangee} ${styles.aGauche}`}>
        <Feuillet n={33} titre={t.classe.titre}>
          <ul className={`${styles.liste} ${styles.aere}`}>
            {t.classe.lignes.map((ligne) => (
              <li key={ligne}>
                <SigneCoche />
                {ligne}
              </li>
            ))}
            {/* L'IA, une ligne à part, marquée de ses étincelles : facultative, et pour l'enseignant */}
            <li className={styles.ligneIa}>
              <Icone nom="ia" className={styles.coche} />
              {t.classe.ia}
            </li>
          </ul>
          {/* Seuls les deux choix vers d'autres pages : le 40 suit juste en dessous et mène au 52
              (allégé à la demande du porteur le 24 novembre 2026, la page devenant trop haute) */}
          <Choix>
            <ChoixPage href={vers(ADRESSE_DU_GUIDE)}>{t.choix.guide}</ChoixPage>
            {/* La page « Ressources » (F14-AC59), à côté du guide */}
            {LANGUES_DES_RESSOURCES.includes(langue) ? <ChoixPage href={vers(ADRESSE_DES_RESSOURCES)}>{t.choix.ressources}</ChoixPage> : null}
          </Choix>
        </Feuillet>
        <div className={styles.cote}>
          {/* Une pile bancale des écrans dont parle la page, la souris perchée au sommet */}
          <div className={styles.pile} role="img" aria-label={t.classe.pile}>
            {pile.map((m) => (
              <span key={m.src} className={`${styles.morceauPile} ${styles[m.classe]}`} style={{ aspectRatio: `${m.largeur} / ${m.hauteur}` }}>
                <Image src={m.src} alt="" fill sizes="520px" />
              </span>
            ))}
            <span className={styles.sourisPerchee} />
          </div>
        </div>
      </section>

      {/* 40 — Ce que cela coûte : le feuillet à gauche, la fiche aventure de l'enseignant à droite, qui
          porte les chiffres comme celle d'un livre-jeu ses ressources, et entre les deux la souris ;
          livre payant, deux choix, un livre jusqu'aux limites gratuites ou un grand livre, que le
          dragon vient tenir (décidé par le porteur le 23 octobre 2026) ; livre gratuit, sans limite,
          seules les étoiles se paient (8 novembre 2026) */}
      <section className={`${styles.rangee} ${styles.quarante}`} data-livre="petit">
        <Feuillet n={40} titre={t.cout.titre}>
          {offre.livrePayant ? (
            <LivreChoisi prix={enEuros(offre.prixDuPass, langue)} textes={{ groupe: t.cout.tailles.groupe, petit: t.cout.tailles.petit(offre.scenesGratuites), petitImages: t.cout.tailles.petitImages(offre.imagesGratuites), gratuit: t.cout.tailles.gratuit, grand: t.cout.tailles.grand, grandPass: t.cout.tailles.grandPass, parLivre: t.cout.tailles.parLivre }} />
          ) : (
            <>
              <p className={styles.reponse}>{t.cout.gratuit}</p>
              <p className={`${styles.recit} ${styles.petit}`}>{t.cout.sansLimite}</p>
              {/* Le ton d'un collègue, pas d'une offre, sans engagement sur la suite (porteur, 8 novembre 2026) :
                  ce qui coûte est l'hébergement, l'IA se payant déjà en étoiles */}
              <p className={`${styles.recit} ${styles.petit}`}>
                {t.cout.collegue}
              </p>
            </>
          )}
          {/* L'IA en aparté, plus petite que le gratuit qu'elle ne doit pas éclipser (porteur, 8 novembre 2026) :
              ce qu'elle apporte, qu'elle a un coût, les étoiles offertes et rachetables ; toujours l'aide de
              l'adulte seul, jamais des élèves (23 octobre 2026) */}
          <p className={styles.aparte}>
            <strong className={styles.aparteTitre}>
              <Icone nom="ia" className={styles.etoileTexte} /> {t.cout.ia.titre}
            </strong>{" "}
            {t.cout.ia.texte}{" "}
            <span className={styles.insecable}>
              {t.cout.ia.etoiles(offre.etoilesOffertes)} <Icone nom="ia" className={styles.etoileTexte} />
            </span>{" "}
            {t.cout.ia.essayer}{offre.paiementOuvert ? t.cout.ia.achat : ""}{t.cout.ia.fin}
          </p>
          {/* Un lien, pas plus : la vidéo des aides s'ouvre sur place, l'IA reste en aparté (F14-AC69) */}
          {videoIa ? (
            <div className={styles.aparteVideo}>
              <BoutonTuto tuto={videoIa} forme="lien" className={styles.aparteLien} />
            </div>
          ) : null}
          <Choix>
            <ChoixCompte phrase={t.choix.essayer} t={t} href={vers("/entree/inscription")} />
            <Renvoi vers={52} t={t}>{t.choix.origine}</Renvoi>
          </Choix>
        </Feuillet>
        {offre.livrePayant ? (
          // Livre payant : un clic sur l'animal passe à l'autre livre (le script l'active)
          <button type="button" className={`${styles.mascotte} ${styles.animal}`} data-basculer disabled aria-label={t.cout.animal}>
            <span className={styles.souris40} />
            <span className={styles.bouffee} />
            <span className={styles.dragon40} />
          </button>
        ) : (
          <div className={styles.mascotte}>
            <span className={styles.souris40} role="img" aria-label={t.cout.souris} />
          </div>
        )}
        <div className={styles.cote}>
          <FicheAventure offre={offre} t={t} langue={langue} />
        </div>
      </section>

      {/* 52 — D'où vient cet outil, et la fin : le récit du porteur, signé ; la souris et le dragon
          posés sur la ligne du pied de page, le sol de la table (décidé par le porteur le 23 octobre 2026) */}
      <section className={`${styles.rangee} ${styles.auMilieu} ${styles.finale}`}>
        <div className={`${styles.cote} ${styles.avant}`} />
        <Feuillet n={52} titre={t.origine.titre} dernier>
          <p className={styles.recit}>
            {t.origine.enfance}
          </p>
          <p className={styles.recit}>{t.origine.outils}</p>
          <p className={`${styles.recit} ${styles.petit}`}>
            {t.origine.question} <a href={`mailto:${contact}`}>{contact}</a>
          </p>
          <p className={styles.signature}>{t.origine.signature}</p>
          <Choix>
            <ChoixCompte phrase={t.choix.leVotre} t={t} href={vers("/entree/inscription")} />
          </Choix>
          <p className={styles.fin}>{t.origine.fin}</p>
          <div className={styles.souris} role="img" aria-label={t.origine.souris} />
        </Feuillet>
        <div className={`${styles.cote} ${styles.enBas}`}>
          <div className={styles.dragonDort} role="img" aria-label={t.origine.dragonEndormi} />
        </div>
      </section>
    </main>
  );
}

/**
 * Les captures du passage 12, choisies par le porteur le 22 octobre 2026 (les originaux dans
 * V1/identite/accueil/captures/) ; deux par temps depuis la critique du 23 octobre 2026, chacune
 * lisible sans l'agrandir : les chemins, le Suivi et « Relire » sont retirés.
 */
const CAPTURES = [
  { temps: "1", cle: "heros", src: "/accueil/prep-heros.webp", largeur: 2000, hauteur: 1128 },
  { temps: "1", cle: "chapitres", collage: true },
  { temps: "2", cle: "fiche", src: "/accueil/ecrire-fiche-2.webp", largeur: 1463, hauteur: 1545 },
  { temps: "2", cle: "correction", src: "/accueil/ecrire-correction.webp", largeur: 1684, hauteur: 1026 },
  { temps: "3", cle: "pages", src: "/accueil/livre-pages-peu-remplies.webp", largeur: 1000, hauteur: 1145 },
  { temps: "3", cle: "lecture", src: "/accueil/lecture-electro-nick.webp", largeur: 1434, hauteur: 1290, livre: "Électro Nick" },
] as const;

/** Deux chapitres et deux scènes, découpés dans l'écran */
const COLLAGE = [
  { src: "/accueil/prep-chapitre-1.webp", largeur: 0, hauteur: 0 },
  { src: "/accueil/prep-chapitre-2.webp", largeur: 0, hauteur: 0 },
  { src: "/accueil/prep-scene-1.webp", largeur: 0, hauteur: 0 },
  { src: "/accueil/prep-scene-2.webp", largeur: 0, hauteur: 0 },
] as const;

/** Les captures d'une langue, celles qu'elle a (F16, lot 8), avec leurs textes */
type CaptureDUnTemps = { temps: string; alt: string; note: string } & ({ collage: true } | { src: string; ratio: string; livre?: string });
function capturesDesTemps(langue: Langue, t: Textes): CaptureDUnTemps[] {
  return CAPTURES.flatMap((c): CaptureDUnTemps[] => {
    const textes = { temps: c.temps, ...t.captures[c.cle] };
    if ("collage" in c) return COLLAGE.every((x) => captureEn(langue, x)) ? [{ ...textes, collage: true }] : [];
    const ici = captureEn(langue, { src: c.src, largeur: c.largeur as number, hauteur: c.hauteur as number });
    return ici ? [{ ...textes, src: ici.src, ratio: `${ici.largeur} / ${ici.hauteur}`, ...("livre" in c && langue === "fr" ? { livre: c.livre } : {}) }] : [];
  });
}

/** La pile du passage 33, de bas en haut : chaque écran montre une ligne de la page */
const PILE = [
  { src: "/accueil/classe-recits.webp", largeur: 1414, hauteur: 472, classe: "pile1" },
  { src: "/accueil/classe-etiquettes-2.webp", largeur: 1330, hauteur: 326, classe: "pile2" },
  { src: "/accueil/classe-code.webp", largeur: 552, hauteur: 474, classe: "pile3" },
  { src: "/accueil/classe-encouragements.webp", largeur: 772, hauteur: 270, classe: "pile4" },
];

/** Les deux livres de la classe du porteur, en français, montrés dans une langue tant qu'elle n'a pas les siens sur l'accueil */
const LIVRES_EN_FRANCAIS: readonly LivreDeLAccueil[] = [
  { adresse: "electro-nick", titre: "Électro Nick", passages: 323, couverture: "/guide/couverture-electro-nick.webp" },
  { adresse: "le-labyrinthe-oublie", titre: "Le labyrinthe oublié", passages: 213, couverture: "/guide/couverture-labyrinthe.webp" },
].map((l) => ({ ...l, sousTitre: "", image: null, pleinePage: false, ratio: 2 / 3, duPorteur: true }));

// ——— Les pièces du livre ———

function Numero({ n }: { n: number }) {
  return (
    <p className={styles.numero}>
      {n}
    </p>
  );
}

/** Un passage sur un feuillet détaché : même papier, même hauteur partout. */
function Feuillet({ n, titre, dernier = false, children }: { n: number; titre: string; dernier?: boolean; children: ReactNode }) {
  return (
    <article id={`p${n}`} className={`${styles.feuillet} ${dernier ? styles.dernier : ""}`} aria-labelledby={`t${n}`}>
      <Numero n={n} />
      <h2 id={`t${n}`}>{titre}</h2>
      {children}
    </article>
  );
}

/** Les phrases de choix du passage, entre deux filets, comme dans le livre. */
function Choix({ children }: { children: ReactNode }) {
  return <ul className={styles.choix}>{children}</ul>;
}

function Renvoi({ vers, t, children }: { vers: number; t: Textes; children: string }) {
  return (
    <li>
      <a href={`#p${vers}`}>
        {/* « rendez‑vous » ne se coupe pas en fin de ligne : trait d'union insécable */}
        <span className={styles.phrase}>{t.insecable ? children.replace(t.insecable, t.insecable.replace("-", "\u2011")) : children}</span>{" "}
        <span className={styles.renvoi}>{vers}</span>
      </a>
    </li>
  );
}

/** Un choix qui mène à une autre page du site (le guide) : une flèche à la place du numéro. */
function ChoixPage({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href}>
        <span className={styles.phrase}>{children}</span>{" "}
        <span className={styles.renvoi} aria-hidden="true">
          <svg className={styles.versPage} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </Link>
    </li>
  );
}

/** Le choix qui mène hors du livre : « Créez un compte », le seul bouton plein de la page,
 * à l'impératif : il achève la phrase du choix, comme « rendez-vous au ». */
function ChoixCompte({ phrase, t, href }: { phrase: string; t: Textes; href: string }) {
  return (
    <li className={styles.principal}>
      <span className={styles.phrase}>{phrase}</span>
      <Link href={href} className="btn btn--primaire btn--grand">
        {t.choix.creezUnCompte}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </Link>
    </li>
  );
}

/**
 * Un livre de la classe, fermé, posé sur le feuillet : la face avant du livre imprimé, déposée dans
 * l'administration ; sinon sa page de titre, ce que le lecteur en ligne ouvre (le titre, le
 * sous-titre, l'illustration entière), ou l'image d'une page de titre faite à la main. Dessous, ce
 * qu'il contient et « Feuilleter ».
 */
function LivreFerme({ livre, t, href = `/lire/bibliotheque/${livre.adresse}` }: { livre: LivreDeLAccueil; t: Textes; href?: string }) {
  // Sous la couverture : le nombre de passages d'un livre-jeu, « Histoire classique » pour un récit sans numéros
  const contenu = livre.passages ? t.livres.passages(livre.passages) : t.livres.histoireClassique;
  const nom = t.livres.feuilleterLeLivre(livre.titre, livre.passages ? contenu : contenu.toLowerCase());
  return (
    <Link href={href} className={styles.livreFerme} aria-label={nom}>
      <span className={styles.volume}>
        {livre.couverture ? (
          // La face avant du livre imprimé, déposée dans l'administration (F14-AC40)
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.pleinePage} src={livre.couverture} alt="" loading="lazy" />
        ) : livre.pleinePage && livre.image ? (
          // L'image passe par le lien de lecture, qui la sert sans compte : pas d'optimisation de Next
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.pleinePage} src={livre.image} alt="" loading="lazy" />
        ) : (
          <span className={styles.pageDeTitre}>
            <span className={styles.titreLivre}>{livre.titre}</span>
            {livre.sousTitre ? <span className={styles.sousTitreLivre}>{livre.sousTitre}</span> : null}
            {livre.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className={styles.illustration} src={livre.image} alt="" loading="lazy" style={{ aspectRatio: livre.ratio }} />
            ) : null}
          </span>
        )}
      </span>
      <span className={styles.contenu}>{contenu}</span>
      <span className={styles.feuilleter}>
        {t.livres.feuilleter}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

/**
 * La fiche aventure de l'enseignant, à côté du passage 40 : ses ressources, remplies au crayon de
 * papier, comme la fiche d'un livre-jeu. Les chiffres viennent des réglages de l'offre (F14-AC21).
 */
function FicheAventure({ offre, t, langue }: { offre: Offre; t: Textes; langue: Langue }) {
  const f = t.cout.fiche;
  const ouvert = offre.livrePayant;
  return (
    <div className={styles.fiche} role="group" aria-labelledby="fiche-t" aria-live="polite">
      <p id="fiche-t" className={styles.ficheTitre}>
        {f.titre}
      </p>
      <p className={styles.aventurier}>
        {f.aventurier} <span className={styles.crayon}>{f.vous}</span>
      </p>
      <div className={styles.cases}>
        <CaseDeFiche
          nom={
            <>
              <PictoBourse /> {f.bourse}
            </>
          }
          petit={f.rien} grand={ouvert ? { valeur: enEuros(offre.prixDuPass, langue), note: f.parLivre } : null} />
        <CaseDeFiche
          nom={
            <>
              <Icone nom="ia" className={styles.etoile} /> {f.etoiles}
            </>
          }
          petit={String(offre.etoilesOffertes)}
          notePetit={f.offertes}
          grand={ouvert ? { valeur: String(offre.etoilesOffertes + offre.etoilesDuPass), note: f.dontPass(offre.etoilesDuPass) } : null}
        />
        {/* Livre gratuit : scènes et images sans limite, une seule valeur */}
        <CaseDeFiche
          nom={
            <>
              <PictoScenes /> {f.scenes}
            </>
          }
          petit={ouvert ? String(offre.scenesGratuites) : f.illimitees} notePetit={ouvert ? f.auPlus : undefined} grand={ouvert ? { valeur: f.illimitees, note: "" } : null} />
        <CaseDeFiche
          nom={
            <>
              <PictoImages /> {f.images}
            </>
          }
          petit={ouvert ? String(offre.imagesGratuites) : f.illimitees} notePetit={ouvert ? f.auPlus : undefined} grand={ouvert ? { valeur: f.illimitees, note: "" } : null} />
      </div>
      <p className={styles.rubrique}>
        <PictoSac /> {f.inventaire}
      </p>
      <ul className={styles.inventaire}>
        {f.objets.map((chose) => (
          <li key={chose}>
            <CaseCochee />
            {chose}
          </li>
        ))}
      </ul>
      {offre.paiementOuvert ? (
        <p className={styles.recharge}>
          {f.recharge(enEuros(offre.prixDeLaRecharge, langue), offre.etoilesDeLaRecharge)}
        </p>
      ) : null}
      {/* Sur la table, contre la fiche : le dé, et le crayon qui l'a remplie */}
      <span className={styles.de} aria-hidden="true" />
      <span className={styles.crayonPose} aria-hidden="true" />
    </div>
  );
}

/**
 * Une case de la fiche, remplie au crayon : la valeur d'un livre jusqu'aux limites gratuites et,
 * vente ouverte, celle d'un grand livre ; la feuille de style montre celle du livre choisi.
 */
function CaseDeFiche({ nom, petit, notePetit, grand }: { nom: ReactNode; petit: string; notePetit?: string; grand: { valeur: string; note: string } | null }) {
  const mot = (v: string) => (/^[\d\s€ ]+$/.test(v) ? styles.crayon : `${styles.crayon} ${styles.mot}`);
  return (
    <p className={styles.caseFiche}>
      <span>{nom}</span>
      <span className={styles.boite}>
        <span className={`${mot(petit)} ${grand ? styles.pourPetit : ""}`}>{petit}</span>
        {grand ? <span className={`${mot(grand.valeur)} ${styles.pourGrand}`}>{grand.valeur}</span> : null}
      </span>
      {/* Les notes des deux livres, l'une sur l'autre : la case garde sa taille quand le livre change */}
      {notePetit || grand?.note ? (
        <span className={styles.notesCase}>
          {notePetit ? <small className={grand ? styles.pourPetit : undefined}>{notePetit}</small> : null}
          {grand?.note ? <small className={styles.pourGrand}>{grand.note}</small> : null}
        </span>
      ) : null}
    </p>
  );
}

// ——— Les pictogrammes de la fiche, au trait graphite, comme sur une fiche de livre-jeu imprimée ———

function Picto({ children }: { children: ReactNode }) {
  return (
    <svg className={styles.picto} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
/** Une bourse nouée, une pièce devant */
function PictoBourse() {
  return (
    <Picto>
      <path d="M9 7.5 7.4 4.2c1.6.6 3 .8 4.6.8s3-.2 4.6-.8L15 7.5" />
      <path d="M9 7.5c-3.2 2.2-5 5.4-4.6 8.6.4 3 3.4 4.4 7.6 4.4s7.2-1.4 7.6-4.4c.4-3.2-1.4-6.4-4.6-8.6z" />
      <path d="M8.6 7.6h6.8" />
      <circle cx="12" cy="14.2" r="2.6" />
    </Picto>
  );
}
/** Un livre ouvert */
function PictoScenes() {
  return (
    <Picto>
      <path d="M12 6.5C10 5 6.8 4.6 3.5 5v13c3.3-.4 6.5 0 8.5 1.5 2-1.5 5.2-1.9 8.5-1.5V5c-3.3-.4-6.5 0-8.5 1.5z" />
      <path d="M12 6.5v13" />
    </Picto>
  );
}
/** Un cadre, une montagne et un soleil */
function PictoImages() {
  return (
    <Picto>
      <rect x="3.5" y="5" width="17" height="14" rx="1.5" />
      <path d="M4 17l5-5.5 3.5 3.8 2.5-2.6L20 17" />
      <circle cx="15.5" cy="9" r="1.6" />
    </Picto>
  );
}
/** Un sac d'aventurier */
function PictoSac() {
  return (
    <Picto>
      <path d="M9 6.5V5a3 3 0 0 1 6 0v1.5" />
      <path d="M6.5 9.5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3V19a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 6.5 19z" />
      <path d="M9.5 13h5v3.5h-5z" />
    </Picto>
  );
}

/** Une case de la fiche, cochée au crayon */
function CaseCochee() {
  return (
    <svg className={styles.caseCochee} viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="3.5" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path className={styles.trait} d="M6.5 12.5l4 4.5L21 3" strokeWidth="2.4" />
    </svg>
  );
}

/** Une capture de l'outil, imprimée et scotchée sur la table ; `cadre` choisit son recadrage et sa pente. */
function Tirage({ src, alt, cadre }: { src: string; alt: string; cadre: string }) {
  return (
    <figure className={`${styles.tirage} ${styles[cadre] ?? ""}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 980px) 100vw, 560px" />
    </figure>
  );
}

/** La première capture d'un temps porte son ancre et s'espace des précédentes ; sur téléphone, elle seule paraît */
function classeDeCapture(captures: readonly { temps: string }[], i: number): string {
  const debut = i === 0 || captures[i - 1].temps !== captures[i].temps;
  return debut ? `${styles.capture} ${styles.debutDeTemps}` : styles.capture;
}

/** Deux chapitres et deux scènes, découpés dans l'écran et scotchés sur la table */
function ChapitresEtScenes({ alt, images }: { alt: string; images: readonly (string | null)[] }) {
  return (
    <span className={styles.collage} role="img" aria-label={alt}>
      <span className={`${styles.morceau} ${styles.chapitre1}`}>
        <Image src={images[0]!} alt="" fill sizes="200px" />
      </span>
      <span className={`${styles.morceau} ${styles.chapitre2}`}>
        <Image src={images[1]!} alt="" fill sizes="200px" />
      </span>
      <span className={`${styles.morceau} ${styles.scene1}`}>
        <Image src={images[2]!} alt="" fill sizes="340px" />
      </span>
      <span className={`${styles.morceau} ${styles.scene2}`}>
        <Image src={images[3]!} alt="" fill sizes="340px" />
      </span>
    </span>
  );
}

/** Une note à la main, dans la cursive de l'accueil, avec sa flèche s'il le faut. */
function Note({ fleche = false, children }: { fleche?: boolean; children: ReactNode }) {
  return (
    <p className={styles.note}>
      {fleche ? (
        <svg viewBox="0 0 46 34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <path d="M4 30C14 26 26 18 38 6" />
          <path d="M30 6h8v8" />
        </svg>
      ) : null}
      {children}
    </p>
  );
}

// ——— Les signes, au trait, en canard ———

function SigneTableau() {
  return (
    <svg className={styles.signe} viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="7" y="9" width="38" height="25" rx="2" />
      <path d="M26 34v7M18 43h16M14 18h12M14 24h18" />
      <circle cx="37" cy="19" r="3" />
    </svg>
  );
}
function SigneFeuille() {
  return (
    <svg className={styles.signe} viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 8h22l8 8v28H12z" />
      <path d="M34 8v8h8M18 24h18M18 30h18M18 36h11" />
    </svg>
  );
}
function SigneLivre() {
  return (
    <svg className={styles.signe} viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M26 14c-5-4-12-5-18-4v30c6-1 13 0 18 4 5-4 12-5 18-4V10c-6-1-13 0-18 4z" />
      <path d="M26 14v30" />
    </svg>
  );
}
function SigneCoche() {
  return (
    <svg className={styles.coche} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}
