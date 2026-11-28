"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useEnregistrement } from "@/composants/Enregistrement";
import { ECRITURES, formuleProposee, formulesDe, nomDeLAnnonce } from "@/langues/livre/ecriture";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { textesDuLivre } from "@/langues/livre/textes";
import { constructionsDe, phraseDeChoix, type Construction, type FormuleRenvoi, type Preparation } from "@/domaine/preparation";
import { reglerPhrases } from "../../actions-preparation";
import styles from "./preparation.module.css";

// Les exemples s'écrivent dans la langue du livre (F16.4) : « Suivre la lumière : rends-toi au 17. »
const NUMERO_EXEMPLE = 17;

/**
 * L'étape « Les choix » (F05, F11.5) : la formule de renvoi, les constructions proposées à
 * la création d'un choix, la marque de fin, pour tout le livre. Ces réglages servent dès
 * l'écriture.
 */
export function RubriquePhrases({ projetId, preparation, langue }: { projetId: string; preparation: Preparation; /** La langue du livre */ langue: LangueDuLivre }) {
  const [formule, setFormule] = useState<FormuleRenvoi>(formuleProposee(langue, preparation.formuleRenvoi));
  const [constructions, setConstructions] = useState<Construction[]>(preparation.constructions);
  const [fin, setFin] = useState(preparation.marqueFin || textesDuLivre(langue).fin);
  const e = useEnregistrement();
  const t = useTranslations("preparation.phrases");
  const tc = useTranslations("composants");

  return (
    <section className={styles.facultatif__corps} aria-label={t("phrasesDeChoix")}>
      <div>
        <div className={styles.reglages}>
          {/* Une seule partie : les phrases que l'on coche, écrites en entier ; au-dessus, la façon
              d'annoncer le numéro, qui vaut pour tout le livre et récrit les exemples (F05, F11.5). */}
          <div className={`${styles.formules} ${styles.deuxTiers}`}>
            <fieldset className={styles.renvoi}>
              <legend>{t("renvoi")}</legend>
              {formulesDe(langue).map((k) => (
                <label key={k}>
                  <input
                    type="radio"
                    name="formule-renvoi"
                    value={k}
                    checked={formule === k}
                    onChange={() => {
                      setFormule(k);
                      e.prevoir(() => reglerPhrases(projetId, { formuleRenvoi: k }), 0, "formule");
                    }}
                  />
                  <span lang={langue}>{nomDeLAnnonce(langue, k)}</span>
                </label>
              ))}
            </fieldset>
            <fieldset className={styles.formules}>
              <legend>{t("formulations")}</legend>
              {constructionsDe(langue).map((k) => (
                <label key={k} className={styles.formule}>
                  <input
                    type="checkbox"
                    className="case"
                    checked={constructions.includes(k) && (formule !== "fleche" || k === "neutre")}
                    disabled={k === "neutre" || formule === "fleche"}
                    onChange={(ev) => {
                      const suite = ev.target.checked ? [...constructions, k] : constructions.filter((c) => c !== k);
                      setConstructions(suite);
                      e.prevoir(() => reglerPhrases(projetId, { constructions: suite }), 0, "constructions");
                    }}
                  />
                  {/* Avec la flèche, les trois autres phrases gardent leur forme en mots, grisée : elles ne servent pas */}
                  <span className={`recit ${styles.formule__ex}`} lang={langue}>{phraseDeChoix(ECRITURES[langue].exemples.reglages, NUMERO_EXEMPLE, formule === "fleche" && k !== "neutre" ? "rends" : formule, k, langue)}</span>
                  {k === "neutre" ? <em className={styles.formule__note}>{t("toujours")}</em> : null}
                </label>
              ))}
              <p className={styles.aide}>
                {formule === "fleche"
                  ? t("fleche")
                  : t("hasard")}
              </p>
            </fieldset>
          </div>
          <div className={styles.formules}>
            <label className={styles.legende} htmlFor="marque-fin">
              {t("texteDeFin")}
            </label>
            <input
              id="marque-fin"
              className="pchamp"
              type="text"
              maxLength={40}
              value={fin}
              onChange={(ev) => {
                setFin(ev.target.value);
                e.prevoir(() => reglerPhrases(projetId, { marqueFin: ev.target.value }), 700, "fin");
              }}
              onBlur={() => void e.partir()}
            />
            <div className={`recit ${styles.extrait}`} lang={langue} aria-hidden="true">
              <p>{ECRITURES[langue].exemples.fin}</p>
              <p className={styles.extrait__fin}>{fin.trim() || textesDuLivre(langue).fin}</p>
            </div>
          </div>
        </div>
        <p className={styles.etat} role="status">
          {e.enCours ? tc("enregistrement") : e.erreur ? e.erreur : e.enregistre ? tc("enregistre") : ""}
        </p>
      </div>
    </section>
  );
}
