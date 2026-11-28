"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState, type RefObject } from "react";
import { Icone } from "@/composants/Icone";
import { ajouterALaListe, lignesEcrites, rayerDeLaListe } from "@/domaine/inventaire";
import { changerCompteur, lancer, type EtatFeuille } from "@/domaine/lecture";
import type { Feuille as FeuilleDuLivre } from "@/domaine/preparation";

/**
 * La feuille d'aventure du lecteur (F04.2) : il la remplit lui-même, rien n'est vérifié. Ses
 * compteurs par « − » et « + », jamais sous zéro ; ses listes en badges, qu'un clic raye
 * (F04-AC45) ; ses notes ; le dé, dont le résultat est affiché, jamais interprété.
 */

const POINTS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

export function Face({ valeur }: { valeur: number | null }) {
  const t = useTranslations("lecture.feuille");
  return (
    <span className="de-face" role="img" aria-label={valeur ? t("face", { n: valeur }) : t("pasLance")}>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={valeur && POINTS[valeur]?.includes(i) ? "de-face__point" : undefined} />
      ))}
    </span>
  );
}

/**
 * « Volonté 4 », « Inventaire 2 » : les valeurs de la feuille, dans son ordre ; `noms`, ce que dit l'écran
 * d'un compteur ou d'une liste sans nom.
 */
export function valeursDeLaFeuille(feuille: FeuilleDuLivre, etat: EtatFeuille, noms: { compteur: string; liste: string }): string[] {
  return feuille.sections.flatMap((s) => {
    if (s.type === "compteurs") return s.compteurs.map((c) => `${c.nom || noms.compteur} ${etat.compteurs[`${s.id}/${c.id}`] ?? c.depart}`);
    if (s.type === "liste") return [`${s.titre || noms.liste} ${(etat.listes[s.id] ?? []).filter((l) => l.trim()).length}`];
    return [];
  });
}

/** « Volonté 4 » : les compteurs seuls, sur le bouton qui ouvre la feuille ; rien sans compteur. `compteur` : le nom d'un compteur sans nom. */
export function resumeCompteurs(feuille: FeuilleDuLivre, etat: EtatFeuille, compteur: string): string {
  return feuille.sections
    .flatMap((s) => (s.type === "compteurs" ? s.compteurs.map((c) => `${c.nom || compteur} ${etat.compteurs[`${s.id}/${c.id}`] ?? c.depart}`) : []))
    .join(" · ");
}

/**
 * La barre basse du téléphone et de la tablette (retour du porteur, 25 octobre 2026) : « Ma
 * feuille », puis une ou deux valeurs, celles qui tiennent entières, sans points de suspension ;
 * le dé du livre à droite, qui affiche son dernier lancer, le même que celui de la feuille.
 */
export function BarreDeLaFeuille({
  feuille, etat, ouverte, onFeuille, des, onDes,
}: {
  feuille: FeuilleDuLivre;
  etat: EtatFeuille;
  ouverte: boolean;
  onFeuille: () => void;
  des: number[] | null;
  onDes: (des: number[]) => void;
}) {
  const t = useTranslations("lecture");
  // Chaque lancer rejoue l'arrivée du résultat, même quand la face ne change pas
  const [lancers, setLancers] = useState(0);
  const nombre = feuille.des;
  return (
    <>
      <button type="button" className="btn barre-feuille__ouvrir" aria-expanded={ouverte} aria-controls="feuille-aventure" onClick={onFeuille}>
        <Icone nom="feuille" />
        {t("commun.maFeuille")}
      </button>
      <span className="barre-feuille__valeurs">
        {valeursDeLaFeuille(feuille, etat, { compteur: t("feuille.compteur"), liste: t("feuille.liste") })
          .slice(0, 2)
          .map((v) => (
            <span key={v}>{v}</span>
          ))}
      </span>
      {nombre ? (
        // Le résultat s'affiche dans le bouton même (idée du porteur, 25 octobre 2026) : le dé
        // tant qu'on n'a pas lancé, puis la face tirée ; un nouvel appui relance
        <button
          type="button"
          className={`btn barre-feuille__lancer${des ? " barre-feuille__lancer--lance" : ""}`}
          aria-label={
            des
              ? des.length === 2
                ? t("feuille.relancerDeux", { a: des[0], b: des[1], total: des[0] + des[1] })
                : t("feuille.relancerUn", { a: des[0] })
              : nombre === 2
                ? t("feuille.lancerLesDes")
                : t("feuille.lancerLeDe")
          }
          title={nombre === 2 ? t("feuille.lancerLesDes") : t("feuille.lancerLeDe")}
          onClick={() => {
            setLancers((n) => n + 1);
            onDes(lancer(nombre));
          }}
        >
          {des ? (
            <span key={lancers} className="barre-feuille__resultat" aria-hidden="true">
              {des.map((v, i) => (
                <Face key={i} valeur={v} />
              ))}
              {des.length === 2 ? <span className="barre-feuille__total">{des[0] + des[1]}</span> : null}
            </span>
          ) : (
            <Icone nom="de" />
          )}
        </button>
      ) : null}
    </>
  );
}

/**
 * Sur téléphone, la feuille ouverte est posée au bas de l'écran : le clavier la cachait dès qu'on
 * écrivait une ligne (retour du porteur, 25 octobre 2026). Tant qu'elle est ouverte, elle suit la
 * partie visible de l'écran (`--clavier`, `--visible`) et la ligne en cours reste sous les yeux.
 */
export function useAuDessusDuClavier(feuille: RefObject<HTMLElement | null>, ouverte: boolean) {
  useEffect(() => {
    const vue = window.visualViewport;
    const el = feuille.current;
    if (!ouverte || !vue || !el) return;
    const suivre = () => {
      const clavier = Math.max(0, window.innerHeight - vue.height - vue.offsetTop);
      el.style.setProperty("--clavier", `${Math.round(clavier)}px`);
      el.style.setProperty("--visible", `${Math.round(vue.height)}px`);
      const champ = document.activeElement;
      if (clavier > 0 && champ instanceof HTMLElement && el.contains(champ) && champ.matches("input, textarea")) {
        champ.scrollIntoView({ block: "nearest" });
      }
    };
    suivre();
    vue.addEventListener("resize", suivre);
    vue.addEventListener("scroll", suivre);
    el.addEventListener("focusin", suivre);
    return () => {
      vue.removeEventListener("resize", suivre);
      vue.removeEventListener("scroll", suivre);
      el.removeEventListener("focusin", suivre);
      el.style.removeProperty("--clavier");
      el.style.removeProperty("--visible");
    };
  }, [feuille, ouverte]);
}

export function Feuille({
  feuille, etat, onChange, des, onDes, regles,
}: {
  feuille: FeuilleDuLivre;
  etat: EtatFeuille;
  onChange: (etat: EtatFeuille) => void;
  /** Le dernier lancer, s'il y en a eu un */
  des: number[] | null;
  onDes: (des: number[]) => void;
  regles: string;
}) {
  const t = useTranslations("lecture");
  return (
    <div className="feuille-aventure recit">
      {feuille.sections.map((s) => (
        <section key={s.id} className="fa-section" aria-label={s.titre || undefined}>
          {s.titre ? <h3 className="fa-section__titre">{s.titre}</h3> : null}
          {s.type === "compteurs"
            ? s.compteurs.map((c) => {
                const cle = `${s.id}/${c.id}`;
                const valeur = etat.compteurs[cle] ?? c.depart;
                const regler = (pas: 1 | -1) => onChange({ ...etat, compteurs: { ...etat.compteurs, [cle]: changerCompteur(valeur, pas) } });
                return (
                  <div key={c.id} className="fa-compteur">
                    <span className="fa-compteur__nom">
                      {c.nom || t("feuille.compteur")}
                      <small>{t("feuille.auDepart", { n: c.depart })}</small>
                    </span>
                    <button type="button" className="fa-rond" aria-label={t("feuille.retirerUnPoint", { nom: c.nom })} disabled={valeur === 0} onClick={() => regler(-1)}>
                      −
                    </button>
                    <span className="fa-compteur__valeur" aria-live="polite">
                      {valeur}
                    </span>
                    <button type="button" className="fa-rond" aria-label={t("feuille.ajouterUnPoint", { nom: c.nom })} onClick={() => regler(1)}>
                      +
                    </button>
                  </div>
                );
              })
            : null}
          {s.type === "liste" ? <ListeEnBadges titre={s.titre || t("feuille.liste")} lignes={etat.listes[s.id]} onChange={(lignes) => onChange({ ...etat, listes: { ...etat.listes, [s.id]: lignes } })} /> : null}
          {s.type === "notes" ? (
            <textarea
              className="fa-notes"
              aria-label={s.titre || t("feuille.notes")}
              rows={4}
              maxLength={2000}
              value={etat.notes[s.id] ?? ""}
              onChange={(ev) => onChange({ ...etat, notes: { ...etat.notes, [s.id]: ev.target.value } })}
            />
          ) : null}
        </section>
      ))}
      {feuille.des ? (
        <section className="fa-section" id="feuille-de" aria-label={t("feuille.de")}>
          <h3 className="fa-section__titre">{feuille.des === 2 ? t("feuille.des") : t("feuille.de")}</h3>
          <div className="fa-de">
            {(des ?? Array.from({ length: feuille.des }, () => null)).map((v, i) => (
              <Face key={i} valeur={v} />
            ))}
            <button type="button" className="btn btn--petit" onClick={() => onDes(lancer(feuille.des as 1 | 2))}>
              <Icone nom="de" />
              {feuille.des === 2 ? t("feuille.lancerLesDes") : t("feuille.lancerLeDe")}
            </button>
          </div>
          <p className="fa-de__resultat" aria-live="polite">
            {!des ? t("feuille.pasEncoreLance") : des.length === 2 ? t("feuille.enTout", { a: des[0], b: des[1], total: des[0] + des[1] }) : t("feuille.tuAsFait", { a: des[0] })}
          </p>
          <p className="fa-de__aide">{t("feuille.aide")}</p>
        </section>
      ) : null}
      {regles.trim() ? (
        <details className="fa-regles">
          <summary>
            <Icone nom="aide" />
            {t("commun.reglesDuJeu")}
          </summary>
          <div className="recit">
            {regles.split(/\n+/).map((l, i) => (
              <p key={i}>{l}</p>
            ))}
          </div>
        </details>
      ) : null}
    </div>
  );
}

/**
 * Une liste de la feuille, en badges (demandé par le porteur le 25 octobre 2026, F04-AC45) : un
 * clic sur un badge le raye, « Remettre » le rend tant qu'on n'a rien changé d'autre ; un champ
 * au bout pour en écrire un. Le livre imprimé garde ses lignes à remplir.
 */
function ListeEnBadges({ titre, lignes, onChange }: { titre: string; lignes: string[] | undefined; onChange: (lignes: string[]) => void }) {
  const t = useTranslations("lecture.feuille");
  const [saisie, setSaisie] = useState("");
  const [raye, setRaye] = useState<{ nom: string; rang: number } | null>(null);
  const ecrites = lignesEcrites(lignes);
  const etat = (l: string[]): EtatFeuille => ({ compteurs: {}, listes: { l }, notes: {} });
  const ajouter = () => {
    const suite = ajouterALaListe(etat(ecrites), "l", saisie).listes.l;
    if (suite !== ecrites) onChange(suite);
    setSaisie("");
    setRaye(null);
  };
  return (
    <div className="fa-liste">
      {ecrites.length ? (
        <ul className="fa-badges" aria-label={titre}>
          {ecrites.map((nom, i) => (
            <li key={`${i}-${nom}`}>
              <button
                type="button"
                className="fa-badge"
                aria-label={t("rayerNom", { nom })}
                title={t("rayer")}
                onClick={() => {
                  setRaye({ nom, rang: ecrites.indexOf(nom) });
                  onChange(rayerDeLaListe(etat(ecrites), "l", nom).listes.l);
                }}
              >
                {nom}
                <Icone nom="fermer" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {raye ? (
        <p className="fa-raye" aria-live="polite">
          {t("raye", { nom: raye.nom })}{" "}
          <button
            type="button"
            className="lien"
            onClick={() => {
              onChange([...ecrites.slice(0, raye.rang), raye.nom, ...ecrites.slice(raye.rang)]);
              setRaye(null);
            }}
          >
            {t("remettre")}
          </button>
        </p>
      ) : null}
      <form
        className="fa-ajout"
        onSubmit={(ev) => {
          ev.preventDefault();
          ajouter();
        }}
      >
        <input type="text" aria-label={t("ecrireDans", { titre })} placeholder={t("ecrire")} maxLength={80} value={saisie} enterKeyHint="done" onChange={(ev) => setSaisie(ev.target.value)} />
        <button type="submit" className="fa-rond" aria-label={t("ajouterA", { titre })} disabled={!saisie.trim()}>
          +
        </button>
      </form>
    </div>
  );
}
