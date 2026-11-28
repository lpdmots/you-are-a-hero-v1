import Link from "next/link";
import { useLocale } from "next-intl";
import { NOM_DU_SITE } from "@/langues/langues";
import { Dragon } from "./Dragon";
import styles from "./Logo.module.css";

/**
 * Le logo : le dragon-livre et le nom du site dans la langue de la page (F16.2, « Once Upon a Classroom »).
 * Un nom plus long que le français porte `data-long` : la colonne de l'adulte l'écrit plus petit, pour qu'il
 * tienne sur une ligne dans sa largeur, comme l'assemblage horizontal (V1/identite/logo).
 */
export function Logo({ href, className }: { href: string; className?: string }) {
  const langue = useLocale();
  const nom = NOM_DU_SITE[langue];
  return (
    <Link className={className ? `${styles.logo} ${className}` : styles.logo} href={href} data-long={nom.length > NOM_DU_SITE.fr.length ? "" : undefined}>
      <Dragon className={styles.dragon} />
      <span>{nom}</span>
    </Link>
  );
}
