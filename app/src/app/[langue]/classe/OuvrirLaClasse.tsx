"use client";

import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { envoyerParEntree } from "@/composants/Attente";
import { Icone } from "@/composants/Icone";
import { usePret } from "@/composants/Pret";
import { ouvrir, type EtatOuverture } from "./actions";
import styles from "./classe.module.css";

const depart: EtatOuverture = {};

export function OuvrirLaClasse() {
  const [etat, action, enCours] = useActionState(ouvrir, depart);
  const pret = usePret();
  const t = useTranslations("eleves.entree");
  return (
    <form action={action}>
      {/* Les mêmes mots que l'affiche de la classe, où l'élève les trouve */}
      <p className={styles.affiche}>{t("affiche")}</p>
      <label className={`champ champ--plein ${styles.champ}`}>
        <span>{t("identifiant")}</span>
        <input type="text" name="identifiant" defaultValue={etat.saisie?.identifiant} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} onKeyDown={envoyerParEntree} autoFocus required />
      </label>
      <label className={`champ champ--plein ${styles.champ}`}>
        <span>{t("motDePasse")}</span>
        <input type="text" name="mot-de-passe" defaultValue={etat.saisie?.motDePasse} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} onKeyDown={envoyerParEntree} required />
      </label>
      {etat.erreur ? (
        <p className="erreur" role="alert">
          <Icone nom="alerte" />
          <span>{etat.erreur}</span>
        </p>
      ) : null}
      <button type="submit" className="btn btn--primaire btn--grand btn--large" disabled={enCours || !pret} aria-busy={enCours || undefined}>
        {t("entrer")}
        <Icone nom="fleche" />
      </button>
    </form>
  );
}
