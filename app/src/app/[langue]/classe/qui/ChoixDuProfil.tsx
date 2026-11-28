"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, useTransition } from "react";
import { BoutonEnvoi } from "@/composants/Attente";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { poser } from "@/composants/flottant";
import { entrer, quitter } from "../actions";
import styles from "./qui.module.css";

type Profil = { inscriptionId: string; prenom: string; couleur: number; affiche: string };

/** Prénoms en étiquettes de porte-manteau ; la place du code est réservée, la grille ne bouge pas. */
export function ChoixDuProfil({ classe, prof, profils }: {
  classe: string;
  /** Le nom de l'enseignant, ou « ton enseignant(e) » dans la langue de la classe */
  prof: string;
  profils: Profil[];
}) {
  const t = useTranslations("eleves.qui");
  const [choisi, setChoisi] = useState<Profil | null>(null);
  const [chiffres, setChiffres] = useState(["", "", "", ""]);
  const [erreur, setErreur] = useState<string | null>(null);
  const [quitterOuvert, setQuitterOuvert] = useState(false);
  // Trop d'essais : les cases se ferment le temps de l'attente, puis se rouvrent seules
  const [bloque, setBloque] = useState<number | null>(null);
  const [enCours, lancer] = useTransition();
  const cases = useRef<(HTMLInputElement | null)[]>([]);
  const rester = useRef<HTMLButtonElement>(null);
  const boutonQuitter = useRef<HTMLButtonElement>(null);
  const bulle = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (choisi && !bloque) cases.current[0]?.focus();
  }, [choisi, bloque]);
  useEffect(() => {
    if (!bloque) return;
    const minuteur = setTimeout(() => { setBloque(null); setErreur(null); }, bloque);
    return () => clearTimeout(minuteur);
  }, [bloque]);
  useEffect(() => {
    if (!quitterOuvert || !boutonQuitter.current || !bulle.current) return;
    rester.current?.focus();
    // La bulle tient dans la fenêtre, au téléphone compris, où le bouton passe à gauche
    return poser(boutonQuitter.current, bulle.current, { cote: "bottom-end", ecart: 8 });
  }, [quitterOuvert]);

  const choisir = (p: Profil | null) => {
    setChoisi(p);
    setChiffres(["", "", "", ""]);
    setErreur(null);
    setBloque(null);
  };

  const valider = (code: string) => {
    if (!choisi || code.length !== 4 || enCours) return;
    lancer(async () => {
      const r = await entrer(choisi.inscriptionId, code);
      if (!r || r.ok) return;
      setChiffres(["", "", "", ""]);
      cases.current[0]?.focus();
      if (r.raison === "attente") {
        setBloque(r.minutes * 60_000);
        setErreur(t("erreurs.attente", { minutes: r.minutes, prof }));
      } else if (r.raison === "faux") {
        setErreur(t("erreurs.faux", { prof }));
      } else {
        setErreur(t("erreurs.inconnu", { prof }));
      }
    });
  };

  const taper = (i: number, valeur: string) => {
    const propres = valeur.replace(/\D/g, "");
    if (!propres && valeur) return;
    const suivants = [...chiffres];
    // Un code collé ou tapé d'un trait remplit les cases à la suite
    propres.split("").slice(0, 4 - i).forEach((c, k) => { suivants[i + k] = c; });
    if (!propres) suivants[i] = "";
    setChiffres(suivants);
    setErreur(null);
    const prochain = Math.min(3, i + Math.max(1, propres.length));
    if (propres) cases.current[prochain]?.focus();
    if (suivants.every(Boolean) && propres) valider(suivants.join(""));
  };

  return (
    <main className={`page page--eleve ${styles.page}`}>
      <header className={styles.tete}>
        <div>
          <p className={styles.classe}>
            <Icone nom="eleves" />
            {classe}
          </p>
          <h1>{t("titre")}</h1>
        </div>
        <div className={styles.quitter}>
          <button type="button" ref={boutonQuitter} className="btn btn--discret" aria-expanded={quitterOuvert} onClick={() => setQuitterOuvert(!quitterOuvert)}>
            {t("quitter")}
          </button>
          {quitterOuvert ? (
            <div ref={bulle} className={styles.bulle} role="alertdialog" aria-labelledby="titre-quitter">
              <p>
                <b id="titre-quitter">{t("quitterTitre")}</b> {t("quitterAide")}
              </p>
              <div>
                <form action={quitter}>
                  <BoutonEnvoi className="btn btn--petit">{t("quitterOui")}</BoutonEnvoi>
                </form>
                <button type="button" className="btn btn--petit btn--primaire" ref={rester} onClick={() => setQuitterOuvert(false)}>
                  {t("rester")}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </header>

      <div className={styles.grille}>
        {profils.length ? (
          <ul className={styles.porteManteaux} aria-label={t("liste")}>
            {profils.map((p) => (
              <li key={p.inscriptionId}>
                <button
                  type="button"
                  className={`${styles.porteManteau} ${choisi?.inscriptionId === p.inscriptionId ? styles.choisi : ""}`}
                  aria-pressed={choisi?.inscriptionId === p.inscriptionId}
                  onClick={() => choisir(p)}
                >
                  <Gommette prenom={p.prenom} couleur={p.couleur} />
                  <span className={styles.nom}>{p.affiche}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.personne}>{t("personne", { prof })}</p>
        )}

        {choisi ? (
          <section className={styles.code} aria-labelledby="titre-code">
            <p className={styles.qui}>
              <Gommette prenom={choisi.prenom} couleur={choisi.couleur} taille="l" />
              <span className="main">{choisi.affiche}</span>
            </p>
            <h2 id="titre-code">{t("code")}</h2>
            <div className={styles.cases} role="group" aria-label={t("cases")}>
              {chiffres.map((c, i) => (
                <input
                  key={i}
                  ref={(el) => { cases.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={4}
                  aria-label={t("chiffre", { n: i + 1 })}
                  aria-invalid={erreur && !bloque ? true : undefined}
                  disabled={!!bloque}
                  value={c}
                  // Revenir sur une case la sélectionne : le chiffre tapé remplace l'ancien
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => taper(i, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && !chiffres[i] && i > 0) cases.current[i - 1]?.focus();
                    if (e.key === "Enter") valider(chiffres.join(""));
                  }}
                />
              ))}
            </div>
            {erreur ? (
              <p className={styles.erreur} role="alert">
                <Icone nom="alerte" />
                <span>{erreur}</span>
              </p>
            ) : null}
            <button type="button" className="btn btn--primaire btn--grand btn--large" disabled={enCours || chiffres.some((c) => !c)} aria-busy={enCours || undefined} onClick={() => valider(chiffres.join(""))}>
              {t("entrer")}
              <Icone nom="fleche" />
            </button>
            <button type="button" className="lien" onClick={() => choisir(null)}>
              {t("pasMoi")}
            </button>
          </section>
        ) : profils.length === 0 ? null : (
          <section className={`${styles.code} ${styles.codeVide}`}>
            <p>
              <Icone nom="main" />
              {t("cliquer")}
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
