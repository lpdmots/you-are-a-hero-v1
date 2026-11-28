"use client";

import { Fragment, useMemo, useState } from "react";
import { createTranslator, useTranslations } from "next-intl";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { PageImprimee, styleDuPapier, usePapier } from "@/composants/Papier";
import { chiffresEspaces } from "@/domaine/acces";
import { cursiveDeLaClasse } from "@/domaine/fuseaux";
import type { Papier } from "@/domaine/papier";
import type { Langue } from "@/langues/langues";
import { souder } from "@/langues/souder";
import type { Catalogue } from "@/langues/messages/fr";
import { styleDeLaCursive } from "@/polices/cursives";
import styles from "./imprimer.module.css";

type EleveImprime = { id: string; prenom: string; nom: string | null; couleur: number; affiche: string; code: string };
type Quoi = "etiquettes" | "affiche";

const decouper = <T,>(liste: T[], taille: number): T[][] =>
  Array.from({ length: Math.max(1, Math.ceil(liste.length / taille)) }, (_, i) => liste.slice(i * taille, (i + 1) * taille));

/** Une adresse trop longue pour sa ligne se coupe avant une barre, jamais au milieu d'un mot que l'élève tape. */
const AdresseACouper = ({ adresse }: { adresse: string }) =>
  adresse.split("/").map((morceau, i) => (
    <Fragment key={i}>
      {i ? <wbr /> : null}
      {i ? `/${morceau}` : morceau}
    </Fragment>
  ));

/** Ce qu'on voit est ce qui s'imprime : des étiquettes à découper, ou l'affiche. */
export function Imprimer({
  classe, adresse, enseignant, pourLesEleves, feuilles: textesDesFeuilles, langueDeLaClasse, fuseauDeLaClasse, papier: papierDuCompte, eleves, departQuoi, departQui,
}: {
  classe: { nom: string; identifiant: string; motDePasse: string };
  adresse: string;
  enseignant: string | null;
  pourLesEleves: string;
  /** Les textes imprimés, dans la langue de la classe : la page les lit dans le catalogue de cette langue */
  feuilles: Catalogue["affiche"]["feuilles"];
  langueDeLaClasse: Langue;
  /** Avec la langue, il dit le pays de la classe, donc sa cursive (F16-AC16) */
  fuseauDeLaClasse: string;
  /** Le papier du compte (F16-AC17) ; null, celui du navigateur */
  papier: Papier | null;
  eleves: EleveImprime[];
  departQuoi: Quoi;
  departQui: string;
}) {
  const t = useTranslations("affiche.page");
  const tf = useMemo(
    () => createTranslator({ locale: langueDeLaClasse, messages: { affiche: { feuilles: textesDesFeuilles } }, namespace: "affiche.feuilles" }),
    [langueDeLaClasse, textesDesFeuilles],
  );
  const papier = usePapier(papierDuCompte);
  const feuilleDuPays = { ...styleDuPapier(papier), ...styleDeLaCursive(cursiveDeLaClasse(langueDeLaClasse, fuseauDeLaClasse)) };
  const [quoi, setQuoi] = useState<Quoi>(departQuoi);
  const [qui, setQui] = useState(departQui);
  const [maison, setMaison] = useState(false);

  const liste = qui ? eleves.filter((e) => e.id === qui) : eleves;
  const n = liste.length;
  const parFeuille = maison ? 14 : 27;
  const feuilles = decouper(liste, parFeuille);
  const nf = feuilles.length;

  return (
    <div className={styles.imprimer}>
      <div className={`${styles.reglages} hors-impression`}>
        <div className="bascule" role="group" aria-label={t("ceQuOnImprime")}>
          <button type="button" aria-pressed={quoi === "etiquettes"} onClick={() => setQuoi("etiquettes")}>
            {t("etiquettes")}
          </button>
          <button type="button" aria-pressed={quoi === "affiche"} onClick={() => setQuoi("affiche")}>
            {t("affiche")}
          </button>
        </div>
        {quoi === "etiquettes" ? (
          <>
            <label className={`champ ${styles.champ}`}>
              <span>{t("eleves")}</span>
              <span className="champ__select">
                <select value={qui} onChange={(e) => setQui(e.target.value)}>
                  <option value="">{t("touteLaClasse")}</option>
                  {eleves.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.prenom}
                      {e.nom ? ` ${e.nom}` : ""}
                    </option>
                  ))}
                </select>
                <Icone nom="chevron-bas" />
              </span>
            </label>
            <label className={styles.option}>
              <input type="checkbox" className="case" checked={maison} onChange={(e) => setMaison(e.target.checked)} />
              <span>
                <b>{t("maison")}</b>
                <span>{t("maisonAide")}</span>
              </span>
            </label>
            <p className={styles.compte}>
              {n ? t.rich("compteEtiquettes", { n, nf, b: (m) => <b>{m}</b> }) : t("aucunEleve")}
            </p>
            <button type="button" className={`btn btn--primaire btn--grand ${styles.bouton}`} disabled={!n} onClick={() => window.print()}>
              <Icone nom="imprimer" />
              {n ? t("imprimerFeuilles", { nf }) : t("imprimer")}
            </button>
            <p className={styles.aide}>{t("aDecouper")}</p>
          </>
        ) : (
          <>
            <p className={styles.compte}>
              {t.rich("uneFeuille", { b: (m) => <b>{m}</b> })}
            </p>
            <button type="button" className={`btn btn--primaire btn--grand ${styles.bouton}`} onClick={() => window.print()}>
              <Icone nom="imprimer" />
              {t("imprimerAffiche")}
            </button>
            <p className={styles.aide}>{t("afficheAide")}</p>
          </>
        )}
      </div>

      <PageImprimee papier={papier} />
      <div className={styles.apercu} style={feuilleDuPays} lang={langueDeLaClasse}>
        {quoi === "etiquettes" ? (
          n ? (
            feuilles.map((feuille, i) => (
              <div key={i} className={styles.cadre}>
                <div className={`feuille ${styles.planche} ${maison ? styles.plancheMaison : ""}`} role="img" aria-label={t("feuilleEtiquettes", { i: i + 1, nf })}>
                  {feuille.map((e) => (
                    <div key={e.id} className={styles.etiquette}>
                      <Gommette prenom={e.prenom} couleur={e.couleur} />
                      <span className={`${styles.prenom} ${e.affiche.length > 7 ? styles.prenomLong : ""}`}>{e.affiche}</span>
                      <span className={styles.code}>
                        <span>{tf("tonCode")}</span>
                        {chiffresEspaces(e.code)}
                      </span>
                      {maison ? (
                        <span className={styles.classe}>
                          {adresse}
                          <br />
                          {tf.rich("identifiant", { identifiant: classe.identifiant, b: (m) => <b>{m}</b> })}
                          <br />
                          {tf.rich("motDePasse", { motDePasse: classe.motDePasse, b: (m) => <b>{m}</b> })}
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
                {nf > 1 ? (
                  <p className={`${styles.aide} hors-impression`}>
                    {t("feuilleNumero", { i: i + 1, nf })}
                  </p>
                ) : null}
              </div>
            ))
          ) : null
        ) : (
          <div className={styles.cadre}>
            <div className={`feuille ${styles.affiche}`} role="img" aria-label={t("apercuAffiche")}>
              <p className={styles.afficheClasse}>
                {classe.nom}
                {enseignant ? ` · ${enseignant}` : ""}
              </p>
              <h2>{tf("titre")}</h2>
              <ol>
                <li>
                  <b>{tf("adresse")}</b>
                  <span className={styles.valeur}><AdresseACouper adresse={adresse} /></span>
                </li>
                <li>
                  <b>{tf("ecrisIdentifiant")}</b>
                  <span className={styles.valeur}>{classe.identifiant}</span>
                </li>
                <li>
                  <b>{tf("ecrisMotDePasse")}</b>
                  <span className={styles.valeur}>{classe.motDePasse}</span>
                </li>
                <li>
                  <b>{tf("prenomEtCode")}</b>
                  <span>{tf("codeSurEtiquette")}</span>
                </li>
              </ol>
              <p className={styles.affichePied}>{souder(langueDeLaClasse, tf("souci", { enseignant: pourLesEleves }))}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
