"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icone } from "@/composants/Icone";
import { AGES } from "@/domaine/aides-ia";
import { chercheEnAdresse, demandeDepuis, type Demande } from "@/domaine/bibliotheque-publique";
import { cheminDansLaLangue } from "@/langues/adresses";
import styles from "./bibliotheque.module.css";

/**
 * Chercher, filtrer, trier (F15, « Liste, tri, filtres ») : la recherche dans le titre et la
 * présentation, l'âge des lecteurs, le type de récit, puis « Les plus récents » ou « Les plus
 * aimés » ; et, s'il y a des livres d'autres langues, le rayon de la page ou les leurs (F16-AC35).
 * Chaque changement remplace l'adresse, que la page relit : une recherche se partage.
 * Sans JavaScript, le formulaire s'envoie tel quel.
 */
export function Recherche({ demande, trouves, total, avecLangues }: { demande: Demande; trouves: number; total: number; avecLangues: boolean }) {
  const routeur = useRouter();
  const t = useTranslations("bibliotheque");
  const ici = cheminDansLaLangue(useLocale(), "/bibliotheque");
  const [q, setQ] = useState(demande.q);
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null);
  // La demande en cours, gardée ici : deux filtres changés coup sur coup s'ajoutent, sans attendre que la page relise l'adresse
  const courante = useRef(demande);
  // Un filtre changé ferme le tiroir : la liste change sous lui
  const aller = (d: Demande) => {
    courante.current = d;
    routeur.replace(`${ici}${chercheEnAdresse(d)}`, { scroll: false });
  };
  useEffect(() => () => void (minuterie.current && clearTimeout(minuterie.current)), []);
  // L'adresse relue (retour en arrière, lien suivi) fait foi
  const lue = chercheEnAdresse(demande);
  useEffect(() => {
    courante.current = demandeDepuis(Object.fromEntries(new URLSearchParams(lue)));
  }, [lue]);
  const taper = (v: string) => {
    setQ(v);
    courante.current = { ...courante.current, q: v.trim() };
    if (minuterie.current) clearTimeout(minuterie.current);
    minuterie.current = setTimeout(() => aller({ ...courante.current, q: v.trim() }), 300);
  };
  return (
    <form className={styles.recherche} action={ici} method="get" role="search" onSubmit={(e) => (e.preventDefault(), aller({ ...courante.current, q: q.trim() }))}>
      <label className={styles.cherche}>
        <Icone nom="loupe" />
        <span className="vh">{t("recherche.chercher")}</span>
        <input type="search" name="q" value={q} onChange={(e) => taper(e.target.value)} placeholder={t("recherche.exemple")} maxLength={80} />
      </label>
      <label className={styles.filtre}>
        <span className="vh">{t("recherche.age")}</span>
        <select name="age" value={demande.age ?? ""} onChange={(e) => aller({ ...courante.current, age: (e.target.value || null) as Demande["age"] })}>
          <option value="">{t("recherche.tousLesAges")}</option>
          {AGES.map((a) => (
            <option key={a} value={a}>
              {t(`ages.${a}`)}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.filtre}>
        <span className="vh">{t("recherche.type")}</span>
        <select name="type" value={demande.type ?? ""} onChange={(e) => aller({ ...courante.current, type: (e.target.value || null) as Demande["type"] })}>
          <option value="">{t("recherche.tousLesTypes")}</option>
          <option value="choix">{t("typesAuPluriel.choix")}</option>
          <option value="classique">{t("typesAuPluriel.classique")}</option>
        </select>
      </label>
      {avecLangues ? (
        <label className={styles.filtre}>
          <span className="vh">{t("recherche.langue")}</span>
          <select name="langue" value={demande.autres ? "autres" : ""} onChange={(e) => aller({ ...courante.current, autres: e.target.value === "autres" })}>
            <option value="">{t("recherche.dansLaLangue")}</option>
            <option value="autres">{t("recherche.autresLangues")}</option>
          </select>
        </label>
      ) : null}
      <div className={`bascule ${styles.tri}`} role="group" aria-label={t("recherche.trier")}>
        {(["recents", "aimes"] as const).map((tri) => (
          <button key={tri} type="button" aria-pressed={demande.tri === tri} data-choisi={demande.tri === tri || undefined} onClick={() => aller({ ...courante.current, tri })}>
            {t(`recherche.${tri}`)}
          </button>
        ))}
      </div>
      <p className={styles.compte} aria-live="polite">
        {trouves === total ? t("recherche.total", { total }) : t("recherche.trouves", { trouves, total })}
      </p>
    </form>
  );
}
