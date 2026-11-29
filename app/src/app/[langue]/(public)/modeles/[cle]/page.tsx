import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { MODELES } from "@/domaine/textes-publics";
import { cheminDansLaLangue } from "@/langues/adresses";
import { langueOuSource } from "@/langues/langues";
import { PAGES } from "@/langues/pages";
import { avecSesSoeurs } from "@/serveur/langues";
import { PageDeTexte } from "../../PageDeTexte";
import styles from "../../public.module.css";

type Props = { params: Promise<{ langue: string; cle: string }> };

export function generateStaticParams() {
  return MODELES.map((m) => ({ cle: m.cle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { langue, cle } = await params;
  const m = PAGES[langueOuSource(langue)].juridique.modeles.find((x) => x.cle === cle);
  return m ? avecSesSoeurs({ title: m.nom, description: m.pour, alternates: { canonical: `/modeles/${m.cle}` } }, params) : {};
}

/** Un modèle (F14-AC33) : lisible ici, à télécharger pour le compléter dans Word ou LibreOffice. */
export default async function Modele({ params }: Props) {
  const { langue: lue, cle } = await params;
  const langue = langueOuSource(lue);
  setRequestLocale(langue);
  const t = PAGES[langue].juridique;
  const m = t.modeles.find((x) => x.cle === cle);
  if (!m) notFound();
  const interne = `/modeles/${m.cle}`;
  return (
    <PageDeTexte
      document={m.document}
      langue={langue}
      interne={interne}
      avant={
        <p className={styles.telecharger}>
          <a className="btn btn--primaire" href={cheminDansLaLangue(langue, `${interne}/fichier`)} download>
            {t.telecharger}
          </a>
          <span className={styles.maj}>{t.telechargerAide}</span>
        </p>
      }
      apres={
        <p className={styles.telecharger}>
          <Link href={cheminDansLaLangue(langue, "/aide")}>{t.retourAide}</Link>
        </p>
      }
    />
  );
}
