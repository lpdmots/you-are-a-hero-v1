"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { Coeur } from "@/composants/Coeur";
import { Icone } from "@/composants/Icone";
import type { LivrePublie } from "@/domaine/bibliotheque-publique";
import { cheminDansLaLangue } from "@/langues/adresses";
import { Couverture } from "./Bibliotheque";
import { Signaler } from "./Signaler";
import styles from "./bibliotheque.module.css";

/**
 * Le tiroir d'un livre (F15, « Une page indexée, des livres qui ne le sont pas ») : à droite sur un
 * ordinateur, en bas sur un téléphone, la page de titre en grand, la présentation, l'âge, le type
 * et « Lire le livre », seul bouton plein, son cœur à côté. Il a l'adresse du livre, le lien donné aux familles ;
 * le fermer ramène à la liste, sa recherche gardée. `pied` reçoit les cœurs et le signalement.
 */
export function Tiroir({ livre, langueDite = null, retour, pied }: { livre: LivrePublie; langueDite?: string | null; retour: string; pied?: ReactNode }) {
  const routeur = useRouter();
  const t = useTranslations("bibliotheque");
  const langue = useLocale();
  const ref = useRef<HTMLElement>(null);
  const fermer = () => routeur.push(retour, { scroll: false });

  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("[data-focus]")?.focus();
    const touche = (e: KeyboardEvent) => {
      if (e.key === "Escape") routeur.push(retour, { scroll: false });
    };
    document.addEventListener("keydown", touche);
    // La page dessous ne défile pas tant que le tiroir est ouvert
    const corps = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", touche);
      document.documentElement.style.overflow = corps;
      avant?.focus?.();
    };
  }, [livre.adresse, retour, routeur]);

  return (
    <>
      <div className={styles.voile} onClick={fermer} aria-hidden="true" />
      <aside ref={ref} className={styles.tiroir} role="dialog" aria-modal="true" aria-labelledby="tiroir-t">
        <Link href={retour} scroll={false} className={`btn btn--discret ${styles.fermer}`} aria-label={t("fiche.fermer")}>
          <Icone nom="fermer" />
        </Link>
        <div className={styles.tiroirCorps}>
          <Couverture livre={livre} grand />
          {/* Le titre et la présentation d'un livre d'une autre langue se lisent dans la sienne (F16-AC35) */}
          <div className={styles.fiche}>
            {/* Le focus va au titre, non à la croix : on arrive par le lien pour lire, pas pour fermer */}
            <h2 id="tiroir-t" className={styles.ficheTitre} tabIndex={-1} data-focus lang={langueDite ? livre.langue : undefined}>
              {livre.titre}
            </h2>
            {livre.sousTitre ? <p className={styles.ficheSousTitre}>{livre.sousTitre}</p> : null}
            {livre.ligne ? <p className={styles.ficheLigne}>{livre.ligne}</p> : null}
            <p className={styles.presentation} lang={langueDite ? livre.langue : undefined}>
              {livre.presentation}
            </p>
            <dl className={styles.reperes}>
              {langueDite ? (
                <div>
                  <dt>{t("fiche.langue")}</dt>
                  <dd>{langueDite}</dd>
                </div>
              ) : null}
              <div>
                <dt>{t("fiche.lecteurs")}</dt>
                <dd>{t(`ages.${livre.age}`)}</dd>
              </div>
              <div>
                <dt>{t("fiche.type")}</dt>
                <dd>
                  {livre.aChoix ? t("fiche.livreJeu", { passages: livre.passages }) : t("fiche.classique")}
                </dd>
              </div>
            </dl>
            <div className={styles.lire}>
              <Link className="btn btn--primaire" href={cheminDansLaLangue(langue, `/lire/bibliotheque/${livre.adresse}`)}>
                <Icone nom="livre" />
                {t("fiche.lire")}
              </Link>
              <Coeur adresse={livre.adresse} nombre={livre.coeurs} />
            </div>
            {pied}
            <Signaler adresse={livre.adresse} aChoix={livre.aChoix} />
          </div>
        </div>
      </aside>
    </>
  );
}
