"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Icone } from "@/composants/Icone";
import { Panneau, PiedFermer } from "@/composants/Panneau";
import { libelleAnnee } from "@/domaine/annee";
import { ecrireHeureEn, joursCourts, lireHeure, PLAGE_PAR_DEFAUT, plageValide, type Plage } from "@/domaine/horaires";
import { majuscule } from "@/domaine/texte";
import type { Langue } from "@/langues/langues";
import type { Classe } from "@/serveur/lectures";
import { reglerHoraires } from "../actions";
import styles from "../classes.module.css";

type Saisie = { jours: number[]; de: string; a: string }; // heures telles qu'on les écrit : « 8 h 30 », « 08:30 »

const enSaisie = (langue: Langue, p: Plage): Saisie => ({ jours: p.jours, de: ecrireHeureEn(langue, p.de), a: ecrireHeureEn(langue, p.a) });

/** Horaires : un interrupteur, des jours en pastilles, « De … à … » (F06.4, 7 octobre 2026). */
/**
 * Ouvert par « Limiter les horaires », le panneau arrive l'interrupteur allumé, avec les horaires
 * proposés déjà gardés : le bouton a dit ce qu'il fait (révision de « Mes classes », novembre 2026).
 */
export function PanneauHoraires({ classe, allumer = false, onFermer }: { classe: Classe; allumer?: boolean; onFermer: () => void }) {
  const t = useTranslations("classes.horaires");
  const te = useTranslations("classes.erreurs");
  const langue = useLocale();
  const routeur = useRouter();
  const [enCours, lancer] = useTransition();
  const [limites, setLimites] = useState(classe.horairesLimites || allumer);
  const [plages, setPlages] = useState<Saisie[]>((classe.plages.length ? classe.plages : [PLAGE_PAR_DEFAUT]).map((p) => enSaisie(langue, p)));
  const [enregistre, setEnregistre] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const enregistrer = (l: boolean, saisies: Saisie[]) => {
    setEnregistre(false);
    const lues = saisies.map((s) => ({ jours: s.jours, de: lireHeure(s.de), a: lireHeure(s.a) }));
    if (l && lues.some((p) => !p.de || !p.a)) {
      setErreur(t("commeCeci"));
      return;
    }
    const propres = lues as Plage[];
    if (l && !propres.every(plageValide)) {
      setErreur(te("plage"));
      return;
    }
    setErreur(null);
    lancer(async () => {
      const r = await reglerHoraires(classe.id, l, propres);
      if (!r.ok) {
        setErreur(r.erreur);
        return;
      }
      setEnregistre(true);
      routeur.refresh();
    });
  };

  const allume = useRef(false);
  useEffect(() => {
    if (!allumer || classe.horairesLimites || allume.current) return;
    allume.current = true;
    enregistrer(true, plages);
    // Une seule fois, à l'ouverture
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changer = (suivantes: Saisie[], tout_de_suite = true) => {
    setPlages(suivantes);
    if (tout_de_suite) enregistrer(limites, suivantes);
    else setEnregistre(false);
  };
  const plage = (i: number, morceau: Partial<Saisie>): Saisie[] => plages.map((p, k) => (k === i ? { ...p, ...morceau } : p));

  return (
    <Panneau
      titre={t("titre")}
      sous={`${classe.nom} · ${libelleAnnee(classe.anneeDebut, classe.anneeCivile)}`}
      onFermer={onFermer}
      pied={<PiedFermer enregistre={enregistre} enCours={enCours} onFermer={onFermer} />}
    >
      <section>
        <label className="inter">
          <input
            type="checkbox"
            role="switch"
            checked={limites}
            onChange={(e) => { setLimites(e.target.checked); enregistrer(e.target.checked, plages); }}
          />
          <span className="inter__piste" aria-hidden="true" />
          <span>{t("limiter")}</span>
        </label>
        <p>
          {limites
            ? t("limites")
            : t("libres")}
        </p>
      </section>
      {limites ? (
        <section className={styles.plages}>
          {plages.map((p, i) => (
            <fieldset key={i} className={styles.plage}>
              <legend className="vh">{t("plage", { n: i + 1 })}</legend>
              <div className={styles.jours} role="group" aria-label={t("jours")}>
                {joursCourts(langue).map((j, k) => (
                  <label key={j} className={styles.jour}>
                    <input
                      type="checkbox"
                      checked={p.jours.includes(k + 1)}
                      onChange={(e) => changer(plage(i, { jours: e.target.checked ? [...p.jours, k + 1] : p.jours.filter((x) => x !== k + 1) }))}
                    />
                    <span>{majuscule(j)}</span>
                  </label>
                ))}
              </div>
              <div className={styles.heures}>
                <label>
                  {t("de")}{" "}
                  <input className="pchamp" type="text" value={p.de} aria-invalid={erreur && !lireHeure(p.de) ? true : undefined} onChange={(e) => changer(plage(i, { de: e.target.value }), false)} onBlur={() => enregistrer(limites, plages)} />
                </label>
                <label>
                  {t("a")}{" "}
                  <input className="pchamp" type="text" value={p.a} aria-invalid={erreur && !lireHeure(p.a) ? true : undefined} onChange={(e) => changer(plage(i, { a: e.target.value }), false)} onBlur={() => enregistrer(limites, plages)} />
                </label>
                {i ? (
                  <button type="button" className="btn btn--discret" aria-label={t("retirer")} onClick={() => changer(plages.filter((_, k) => k !== i))}>
                    <Icone nom="fermer" />
                  </button>
                ) : null}
              </div>
            </fieldset>
          ))}
          {erreur ? (
            <p className="erreur" role="alert">
              <Icone nom="alerte" />
              <span>{erreur}</span>
            </p>
          ) : null}
          <button type="button" className="lien" onClick={() => changer([...plages, { jours: [3], de: ecrireHeureEn(langue, "08:30"), a: ecrireHeureEn(langue, "11:30") }])}>
            {t("ajouter")}
          </button>
        </section>
      ) : null}
      <section>
        <p>{t("tousLesProjets")}</p>
      </section>
    </Panneau>
  );
}
