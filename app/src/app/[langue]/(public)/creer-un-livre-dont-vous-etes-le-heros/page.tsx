import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { Icone } from "@/composants/Icone";
import { ADRESSE_DE_L_AUTEUR_SEUL, etoilesPourLAuteurSeul, IMAGES_DE_L_AUTEUR_SEUL, prixPourLAuteurSeul, type ImageDeLAuteurSeul } from "@/domaine/auteur-seul";
import { imageEn } from "@/domaine/captures";
import { enEuros } from "@/domaine/offre";
import { ADRESSE_DU_GUIDE } from "@/domaine/pages-publiques";
import { cheminDansLaLangue } from "@/langues/adresses";
import { langueOuSource } from "@/langues/langues";
import { PAGES } from "@/langues/pages";
import { avecSesSoeurs } from "@/serveur/langues";
import { offreActuelle } from "@/serveur/offre";
import s from "./auteur-seul.module.css";

type Props = { params: Promise<{ langue: string }> };

// L'adresse canonique et ses sœurs dans les autres langues (F16-AC05)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const langue = langueOuSource((await params).langue);
  const t = PAGES[langue].auteurSeul;
  return avecSesSoeurs(
    {
      // Le titre arrêté, sans le nom du site après lui, comme le guide et les ressources
      title: { absolute: t.titre },
      description: t.description,
      alternates: { canonical: ADRESSE_DE_L_AUTEUR_SEUL },
      openGraph: { type: "website", title: t.titre, description: t.description, url: cheminDansLaLangue(langue, ADRESSE_DE_L_AUTEUR_SEUL) },
    },
    params,
  );
}

/** Une capture posée sur la table ; sur téléphone, sa version recadrée, seule téléchargée */
function Capture({ image }: { image: ImageDeLAuteurSeul }) {
  const commun = { alt: image.alt, sizes: "(max-width: 900px) 100vw, 720px" };
  const { props } = getImageProps({ ...commun, src: image.src, width: image.largeur, height: image.hauteur });
  const telephone = image.telephone ? getImageProps({ ...commun, sizes: "100vw", src: image.telephone.src, width: image.telephone.largeur, height: image.telephone.hauteur }).props : null;
  return (
    <picture className={s.capture}>
      {telephone ? <source media="(max-width: 640px)" srcSet={telephone.srcSet} sizes={telephone.sizes} width={telephone.width} height={telephone.height} /> : null}
      {/* L'image et ses tailles préparées par Next (getImageProps), le texte de remplacement compris */}
      <img {...props} alt={image.alt} loading="lazy" decoding="async" />
    </picture>
  );
}

/**
 * La page de l'auteur seul (F14, « Pages publiques pour les deux sortes de récit », cinquième part, F14-AC76) :
 * la sœur discrète des ressources, pour un public plus âgé (sans le dragon, retiré le 24 novembre 2026). Une page
 * de titre sur papier avec une gravure du livre d'exemple, trois temps du plan au livre, chacun avec sa capture posée sur la table, l'IA en feuille
 * canard pâle, une fiche « Pour commencer », puis la feuille de fin et le seul bouton plein. Limitée au livre dont
 * vous êtes le héros ; jamais mise en avant ailleurs.
 */
export default async function AuteurSeul({ params }: Props) {
  const langue = langueOuSource((await params).langue);
  setRequestLocale(langue);
  const { auteurSeul: t } = PAGES[langue];
  const vers = (interne: string) => cheminDansLaLangue(langue, interne);
  const offre = await offreActuelle(langue);
  return (
    <main className={s.page}>
      <header className={s.titre}>
        <div>
          <h1>{t.grandTitre}</h1>
          <p className={s.chapeau}>{t.chapeau}</p>
          {/* Pour qui est déjà convaincu : sur téléphone, la feuille de fin est à quatre écrans (relecture du 24 novembre 2026) */}
          <p className={s.commencer}>
            <Link className="btn btn--primaire" href={vers("/entree/inscription")}>
              {t.creerUnCompte}
            </Link>
          </p>
        </div>
        {/* Une gravure du livre d'exemple, posée comme une épreuve : ce que deviennent les images d'un livre pour adultes */}
        <Image className={s.gravure} src={`${ADRESSE_DE_L_AUTEUR_SEUL}/pont-promenade.webp`} alt={t.gravure} width={840} height={560} sizes="(max-width: 720px) 100vw, 320px" preload />
      </header>

      <ol className={s.temps}>
        {t.temps.map((un, i) => {
          // Une capture qui n'existe pas dans la langue ne paraît pas (F16, lot 8)
          const image = imageEn(langue, IMAGES_DE_L_AUTEUR_SEUL[i]);
          return (
          <li key={un.titre} className={s.un}>
            <div className={s.texte}>
              <h2>
                <span className={s.numero} aria-hidden="true">
                  <span data-numero={i + 1} />
                </span>
                <span>{un.titre}</span>
              </h2>
              <p>{un.phrase}</p>
            </div>
            {image ? <Capture image={{ ...image, alt: un.alt }} /> : null}
          </li>
          );
        })}
      </ol>

      {/* L'IA un peu en avant : une feuille canard pâle, le signe des étincelles, jamais un bouton plein */}
      <section className={s.ia} aria-labelledby="ia-t">
        <h2 id="ia-t">
          <Icone nom="ia" className={s.iaSigne} />
          {t.ia.titre}
        </h2>
        <dl className={s.aides}>
          {t.ia.aides.map((a) => (
            <div key={a.nom}>
              <dt>{a.nom}</dt>
              <dd>{a.phrase}</dd>
            </div>
          ))}
        </dl>
        <p className={s.etoiles}>{etoilesPourLAuteurSeul(offre, t, enEuros(offre.prixDeLaRecharge, langue))}</p>
      </section>

      <aside className={s.fiche} aria-labelledby="commencer-t">
        <h2 id="commencer-t">{t.commencer.titre}</h2>
        <p>{t.commencer.texte}</p>
        <p>{prixPourLAuteurSeul(offre, t)}</p>
        <p className={s.classe}>
          {t.commencer.classe.avant}
          <Link href={vers("/")}>{t.commencer.classe.lien}</Link>
          {t.commencer.classe.apres}
        </p>
      </aside>

      <footer className={s.fin} aria-labelledby="fin-t">
        <h2 id="fin-t">{t.fin.titre}</h2>
        <p className={s.finSuite}>
          <Link className="btn btn--primaire btn--grand" href={vers("/entree/inscription")}>
            {t.creerUnCompte}
          </Link>
          <Link href={vers(ADRESSE_DU_GUIDE)}>{t.fin.guide}</Link>
          <Link href={vers("/bibliotheque")}>{t.fin.bibliotheque}</Link>
        </p>
      </footer>
    </main>
  );
}
