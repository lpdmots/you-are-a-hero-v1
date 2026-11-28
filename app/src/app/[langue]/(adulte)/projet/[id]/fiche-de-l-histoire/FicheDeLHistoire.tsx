"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { poser } from "@/composants/flottant";
import { useMessage } from "@/composants/Messages";
import { Icone } from "@/composants/Icone";
import {
  caseDe, paginer, PAGES_DE_LA_FICHE, rubriquesMontrees, type CaseDeFiche, type FicheDeLHistoire as Fiche, type MorceauMesure, type PersonnageDeFiche, type RubriqueDeFiche,
} from "@/domaine/fiche-histoire";
import { adresseRepere } from "@/domaine/visuels";
import { NOM_DU_SITE } from "@/langues/langues";
import { reglerLesRubriques } from "../../actions-fiche";
import { PageImprimee, styleDuPapier, usePapier } from "@/composants/Papier";
import type { Cursive } from "@/domaine/fuseaux";
import { DIMENSIONS_DU_PAPIER, type Papier } from "@/domaine/papier";
import { styleDeLaCursive } from "@/polices/cursives";
import styles from "./fiche.module.css";

/** Un millimètre à l'écran, en points CSS (96 points par pouce) */
const MM = 96 / 25.4;
/** Les marges du haut et du bas, en millimètres (fiche.module.css) */
const MARGES_MM = 2 * 14;

/** Ce que la mesure de la feuille rend : ses coupures de page et sa rubrique la plus haute. */
type Mesure = { coupures: number[]; plusLongue: string | null };

/**
 * La fiche de l'histoire (F02.1) : à l'écran, la feuille telle qu'elle s'imprimera, ses coupures de
 * page et « Imprimer » ; à l'impression, la feuille seule. La feuille garde la largeur de
 * l'impression (réduite à l'œil sur un écran étroit) : ses morceaux mesurés disent où les pages se
 * couperont, et un message prévient au-delà d'un recto verso, sans rien couper (F02-AC23).
 */
export function FicheDeLHistoire({
  projetId, fiche, masquees: masqueesGardees, retour, aJourDu, papier: papierDuCompte, cursive,
}: { projetId: string; fiche: Fiche; masquees: CaseDeFiche[]; retour: string; aJourDu: string; papier: Papier | null; cursive: Cursive }) {
  const papier = usePapier(papierDuCompte);
  const t = useTranslations("preparation.fiche");
  const langue = useLocale();
  // Les rubriques décochées sous « Réglages » : la fiche suit à mesure, le projet les garde (19 novembre 2026)
  const [masquees, setMasquees] = useState(masqueesGardees);
  const montrees = rubriquesMontrees(fiche, masquees);
  const rien = !fiche.vide && montrees.length === 0;
  const bureau = useRef<HTMLDivElement>(null);
  const feuille = useRef<HTMLElement>(null);
  const contenu = useRef<HTMLDivElement>(null);
  const [mesure, setMesure] = useState<Mesure | null>(null);
  // Sur un écran plus étroit que la feuille, la feuille est réduite pour se voir en entier
  const [echelle, setEchelle] = useState({ k: 1, hauteur: 0 });

  useEffect(() => {
    const cadre = contenu.current;
    const page = feuille.current;
    const table = bureau.current;
    if (!cadre || !page || !table) return;
    const mesurer = () => {
      // offsetTop et offsetHeight ignorent la réduction de la feuille : les millimètres restent ceux de l'impression
      const haut = (el: HTMLElement): number => {
        let y = 0;
        for (let n: HTMLElement | null = el; n && n !== cadre; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
        return y / MM;
      };
      const morceaux: MorceauMesure[] = [...cadre.querySelectorAll<HTMLElement>("[data-morceau]")].map((el) => ({
        haut: haut(el),
        bas: haut(el) + el.offsetHeight / MM,
        sorte: el.dataset.morceau as MorceauMesure["sorte"],
      }));
      const rubriques = [...cadre.querySelectorAll<HTMLElement>("[data-rubrique]")];
      const plus = rubriques.reduce<HTMLElement | null>((m, r) => (!m || r.offsetHeight > m.offsetHeight ? r : m), null);
      setMesure({ coupures: paginer(morceaux, DIMENSIONS_DU_PAPIER[papier].hauteur - MARGES_MM), plusLongue: plus?.dataset.rubrique ?? null });
      const k = Math.min(1, table.clientWidth / (DIMENSIONS_DU_PAPIER[papier].largeur * MM));
      setEchelle({ k, hauteur: page.offsetHeight * k });
    };
    const suivre = new ResizeObserver(mesurer);
    suivre.observe(cadre);
    suivre.observe(table);
    // Les polices de la feuille changent sa hauteur : mesurée de nouveau une fois chargées
    void document.fonts?.ready.then(mesurer);
    return () => suivre.disconnect();
  }, [papier]);

  const pages = mesure ? mesure.coupures.length + 1 : null;
  // Au-delà d'un recto verso, un message le dit, sans rien couper, et nomme la rubrique la plus longue (F02-AC23)
  const message =
    pages === null || pages <= PAGES_DE_LA_FICHE
      ? null
      : mesure?.plusLongue
        ? t("tropAvec", { pages, rubrique: mesure.plusLongue })
        : t("trop", { pages });

  return (
    <div className={styles.ecran} style={{ ...styleDuPapier(papier), ...styleDeLaCursive(cursive) }}>
      <PageImprimee papier={papier} />
      <nav className="fil hors-impression" aria-label={t("fil")}>
        <Link href={retour}>
          <Icone nom="fleche-g" />
          {t("retour")}
        </Link>
      </nav>
      <header className="page-tete page-tete--onglet hors-impression">
        <div>
          <h1>{t("titre")}</h1>
          <p className={styles.intro}>{t("intro")}</p>
        </div>
      </header>

      <div className={`${styles.barre} hors-impression`}>
        <p className={styles.pages} role="status">
          {fiche.vide ? t("rien") : rien ? t("toutDecoche") : pages === null ? " " : pages === 1 ? t("unePage") : pages === 2 ? t("deuxPages") : t("pages", { n: pages })}
        </p>
        <span className={styles.commandes}>
          {fiche.vide ? null : <Reglages projetId={projetId} fiche={fiche} masquees={masquees} onChange={setMasquees} />}
          <button type="button" className="btn btn--primaire" disabled={Boolean(fiche.vide) || rien} onClick={() => window.print()}>
            <Icone nom="imprimer" />
            {t("imprimer")}
          </button>
        </span>
      </div>
      {message ? (
        <p className={`${styles.trop} hors-impression`} role="alert">
          <Icone nom="alerte" />
          {message}
        </p>
      ) : null}

      <div ref={bureau} className={styles.bureau} style={echelle.k < 1 ? { height: echelle.hauteur } : undefined}>
        <article
          ref={feuille}
          className={styles.feuille}
          style={echelle.k < 1 ? { transform: `scale(${echelle.k})` } : undefined}
          aria-label={t("apercu")}
        >
          <div ref={contenu} className={styles.contenu}>
            <header className={styles.tete} data-morceau="insecable">
              <h2 className={styles.titre}>{fiche.titre}</h2>
              {/* eslint-disable-next-line @next/next/no-img-element -- la mascotte, comme sur les feuilles à imprimer du site */}
              <img className={styles.dragon} src="/accueil/dragon-penche.webp" alt="" />
            </header>
            {fiche.vide ? (
              <p className={styles.vide} data-morceau="texte">
                {fiche.vide}
              </p>
            ) : (
              montrees.map((r) => <Rubrique key={r.sorte} rubrique={r} />)
            )}
            <p className={styles.pied} data-morceau="insecable">
              {t("pied", { date: aJourDu, site: NOM_DU_SITE[langue] })}
            </p>
            {/* Où l'impression coupera : à l'écran seulement */}
            {mesure?.coupures.map((c, i) => (
              <p key={c} className={`${styles.coupure} hors-impression`} style={{ top: `${c}mm` }} aria-hidden="true">
                <span>{t("page", { n: i + 2 })}</span>
              </p>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}

/**
 * « Réglages » : une case par rubrique de la fiche, jamais par élément ; une rubrique vide n'a pas
 * de case, puisqu'elle n'y paraît pas. Tout est coché par défaut ; chaque case se garde aussitôt.
 */
function Reglages({
  projetId, fiche, masquees, onChange,
}: { projetId: string; fiche: Fiche; masquees: CaseDeFiche[]; onChange: (m: CaseDeFiche[]) => void }) {
  const t = useTranslations("preparation.fiche");
  const dire = useMessage();
  const [ouvert, setOuvert] = useState(false);
  const cadre = useRef<HTMLSpanElement>(null);
  const panneau = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const bouton = cadre.current?.querySelector("button");
    if (!ouvert || !bouton || !panneau.current) return;
    return poser(bouton, panneau.current, { cote: "bottom-end", ecart: 8 });
  }, [ouvert]);
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: PointerEvent) => {
      if (!cadre.current?.contains(e.target as Node)) setOuvert(false);
    };
    const touche = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOuvert(false);
      cadre.current?.querySelector("button")?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", dehors);
    document.addEventListener("keydown", touche);
    return () => {
      document.removeEventListener("pointerdown", dehors);
      document.removeEventListener("keydown", touche);
    };
  }, [ouvert]);
  const basculer = (c: CaseDeFiche, coche: boolean) => {
    const avant = masquees;
    const apres = coche ? masquees.filter((x) => x !== c) : [...masquees, c];
    onChange(apres);
    void reglerLesRubriques(projetId, apres).then((fait) => {
      if (fait.ok) return;
      onChange(avant);
      dire({ texte: fait.erreur });
    });
  };
  return (
    <span className="lot-reglages" ref={cadre}>
      <button type="button" className="btn" aria-expanded={ouvert} aria-controls="fiche-reglages" onClick={() => setOuvert((o) => !o)}>
        <Icone nom="reglages" />
        <span>{t("reglages")}</span>
      </button>
      {ouvert ? (
        <div id="fiche-reglages" className={`lot-reglages__panneau flottant ${styles.reglages}`} role="dialog" aria-label={t("reglagesLibelle")} ref={panneau}>
          <p className="lot-reglages__st">{t("rubriquesImprimees")}</p>
          <ul className={styles.cases}>
            {fiche.rubriques.map((r) => {
              const c = caseDe(r.sorte);
              return (
                <li key={r.sorte}>
                  <label>
                    <input type="checkbox" className="case" checked={!masquees.includes(c)} onChange={(e) => basculer(c, e.target.checked)} />
                    {r.titre}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </span>
  );
}

function Rubrique({ rubrique: r }: { rubrique: RubriqueDeFiche }) {
  return (
    <section className={styles.rubrique} data-sorte={r.sorte} data-rubrique={r.titre}>
      <h3 className={styles.rubrique__titre} data-morceau="titre">
        {r.titre}
      </h3>
      {"texte" in r ? (
        <p className={styles.texte} data-morceau="texte">
          {r.texte}
        </p>
      ) : null}
      {r.sorte === "heros" ? (
        <div className={styles.heros}>
          {r.personnages.map((p) => (
            <Personnage key={p.id} p={p} grand />
          ))}
        </div>
      ) : null}
      {r.sorte === "autres" ? (
        <div className={styles.grille}>
          {r.personnages.map((p) => (
            <Personnage key={p.id} p={p} />
          ))}
        </div>
      ) : null}
      {r.sorte === "parties" ? (
        <dl className={styles.grille}>
          {r.parties.map((x) => (
            <div key={x.id} className={`${styles.element}${x.repere ? ` ${styles.element_image}` : ""}`} data-morceau="insecable">
              {x.repere ? (
                // eslint-disable-next-line @next/next/no-img-element -- l'image de repérage de la partie, sa vignette
                <img className={styles.vignettePartie} src={adresseRepere(x.repere, x.id)} alt="" />
              ) : null}
              <dt className={styles.nom}>{x.titre}</dt>
              {x.description ? <dd className={styles.phrase}>{x.description}</dd> : null}
            </div>
          ))}
        </dl>
      ) : null}
      {r.sorte === "objets" ? (
        <dl className={styles.grille}>
          {r.objets.map((o) => (
            <div key={o.id} className={`${styles.element}${o.imageId ? ` ${styles.element_image}` : ""}`} data-morceau="insecable">
              {o.imageId ? (
                // eslint-disable-next-line @next/next/no-img-element -- image de référence de l'objet, déjà réduite
                <img className={styles.vignetteObjet} src={`/images/${o.imageId}?v=1`} alt="" />
              ) : null}
              <dt className={styles.nom}>{o.nom}</dt>
              {o.description ? <dd className={styles.phrase}>{o.description}</dd> : null}
            </div>
          ))}
        </dl>
      ) : null}
      {r.sorte === "feuille" ? (
        <ul className={styles.feuilleDAventure} data-morceau="insecable">
          {r.lignes.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

/** Un personnage : son portrait s'il en a un, son nom tel qu'il s'écrit, ses autres noms, sa description entière. */
function Personnage({ p, grand }: { p: PersonnageDeFiche; grand?: boolean }) {
  const t = useTranslations("preparation.fiche");
  return (
    <div className={`${grand ? styles.unHeros : styles.element}${p.portraitId ? ` ${styles.element_image}` : ""}`} data-morceau="insecable">
      {p.portraitId ? (
        // eslint-disable-next-line @next/next/no-img-element -- le portrait de référence, image du projet
        <img className={grand ? styles.portrait : styles.vignette} src={`/images/${p.portraitId}${grand ? "" : "?v=1"}`} alt="" />
      ) : null}
      <div className={styles.identite}>
        <p className={grand ? styles.nomHeros : styles.nom}>{p.nom}</p>
        {p.autresNoms.length ? <p className={styles.aussi}>{t("aussi", { noms: p.autresNoms.join(", ") })}</p> : null}
        {p.description ? <p className={grand ? styles.texte : styles.phrase}>{p.description}</p> : null}
      </div>
    </div>
  );
}
