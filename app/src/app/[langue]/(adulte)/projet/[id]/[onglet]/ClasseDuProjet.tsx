"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import { Panneau } from "@/composants/Panneau";
import { choisirClasseDuProjet } from "../../../projets/actions";
import styles from "./projet.module.css";

type ClasseOfferte = { id: string; nom: string; annee: string; eleves: number };

export type { ClasseOfferte };

/**
 * Le choix de la classe d'un projet de classe, ouvert depuis ses réglages (F06.5, 8 novembre 2026 ;
 * d'abord sous son titre). Elle se choisit et se change tant qu'aucun chapitre n'est attribué (F01-AC24).
 */
export function ClasseDuProjet({
  projetId, titre, classeId, classes, onFermer,
}: {
  projetId: string; titre: string; classeId: string | null; classes: ClasseOfferte[];
  onFermer: () => void;
}) {
  const t = useTranslations("projet.classe");
  const routeur = useRouter();
  const dire = useMessage();
  const [choix, setChoix] = useState(classeId ?? (classes.length === 1 ? classes[0].id : ""));
  const [erreur, setErreur] = useState<string | null>(null);
  const [enCours, lancer] = useTransition();

  const choisir = () => {
    setErreur(null);
    lancer(async () => {
      const resultat = await choisirClasseDuProjet(projetId, choix);
      if (resultat.erreur) {
        setErreur(resultat.erreur);
        return;
      }
      const classe = classes.find((c) => c.id === choix);
      onFermer();
      routeur.refresh();
      dire({ texte: t("choisie", { titre, nom: classe?.nom ?? t("laClasse") }) });
    });
  };

  return (
    <Panneau
      titre={t("titre")}
      sous={titre}
      onFermer={onFermer}
      pied={
        classes.length ? (
          <button type="button" className="btn btn--primaire btn--grand" disabled={!choix || choix === classeId || enCours} aria-busy={enCours || undefined} onClick={choisir}>
            {t("choisir")}
          </button>
        ) : (
          <button type="button" className="btn btn--grand" onClick={onFermer}>
            {t("fermer")}
          </button>
        )
      }
    >
      {classes.length ? (
        <>
          <section>
            <fieldset className={styles.classes}>
              <legend className="vh">{t("legende")}</legend>
              {classes.map((c) => (
                <label key={c.id} className={styles.classe}>
                  <input type="radio" name="classe-du-projet" value={c.id} checked={choix === c.id} onChange={() => setChoix(c.id)} />
                  <span>
                    <b>{c.nom}</b>
                    <span>
                      {c.annee} · {t("eleves", { n: c.eleves })}
                    </span>
                  </span>
                </label>
              ))}
            </fieldset>
            {erreur ? (
              <p className="erreur" role="alert">
                <Icone nom="alerte" />
                <span>{erreur}</span>
              </p>
            ) : null}
          </section>
          <section>
            <p>{t("aucunAcces")}</p>
          </section>
        </>
      ) : (
        <section>
          <p>{t("aucuneClasse")}</p>
          <Link className="btn" href="/classes?nouvelle=1">
            <Icone nom="plus" />
            {t("creer")}
          </Link>
        </section>
      )}
    </Panneau>
  );
}
