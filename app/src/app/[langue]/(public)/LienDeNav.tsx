"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cheminDansLaLangue, sansSegmentDeLangue } from "@/langues/adresses";

/**
 * Un lien de l'en-tête des pages publiques, marqué quand on est sur sa page ou sous elle (la bibliothèque et ses livres).
 * `href` est l'adresse interne, en mots français : le lien prend celle de la langue ; le serveur lit l'une, le navigateur l'autre.
 */
export function LienDeNav({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const chemin = usePathname();
  const vu = cheminDansLaLangue(useLocale(), href);
  const ici = [vu, href].some((h) => [chemin, sansSegmentDeLangue(chemin)].some((c) => c === h || c.startsWith(`${h}/`)));
  return (
    <Link href={vu} className={className} aria-current={ici ? "page" : undefined}>
      {children}
    </Link>
  );
}
