import Link from "next/link";
import { useLocale } from "next-intl";
import { NOM_DU_SITE } from "@/langues/langues";
import { Dragon } from "./Dragon";
import styles from "./Logo.module.css";

/** Le logo : le dragon-livre et le nom du site dans la langue de la page (F16.2, « Once Upon a Classroom »). */
export function Logo({ href, className }: { href: string; className?: string }) {
  const langue = useLocale();
  return (
    <Link className={className ? `${styles.logo} ${className}` : styles.logo} href={href}>
      <Dragon className={styles.dragon} />
      <span>{NOM_DU_SITE[langue]}</span>
    </Link>
  );
}
