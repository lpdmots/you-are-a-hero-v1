"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Bulle } from "@/composants/Bulle";
import { SigneEncouragement } from "@/composants/Encouragements";
import { Gommette } from "@/composants/Gommette";
import { DansLaTete } from "@/composants/DansLaTete";
import { Icone } from "@/composants/Icone";
import { Menu } from "@/composants/Menu";
import { TamponScene } from "@/composants/TamponScene";
import { nomPourEleves } from "@/domaine/eleves";
import { CATEGORIES, totauxParEleve, type Encouragement } from "@/domaine/encouragements";
import { SIGNE_TAMPON } from "@/domaine/etats";
import { couleurDeChapitre, referenceScene, type Chapitre, type ElevePlan, type Plan, type Scene } from "@/domaine/recit";
import {
  adresseDesFiltres, bilanDesEleves, compterEtats, filtrer, filtrerHorsEtat, grouper, lignesDuPlan, SANS_FILTRE, TAMPONS_DU_SUIVI, TAMPONS_PERSONNELS,
  type FiltresSuivi,
} from "@/domaine/suivi";
import { de } from "@/domaine/texte";
import type { RappelTextes as Rappel } from "@/serveur/copie";
import { RappelTextes } from "../_commun/RappelTextes";
import { AideSuivi, LegendeDesEtats } from "./AideSuivi";
import { ClassementDuSuivi } from "./ClassementSuivi";

const vars = (rang: number): CSSProperties => {
  const c = couleurDeChapitre(rang);
  return { "--dos": c.dos, "--bandeau": c.bandeau, "--teinte": c.teinte } as CSSProperties;
};

/**
 * Suivi d'un projet (F06.5 ; docs/design.md, « Suivi repris après critique ») : où en est
 * chaque scène, et celles qui attendent une relecture. Une vue « Scènes » pour agir, une
 * vue « Élèves » pour la répartition. Les filtres vivent dans l'adresse : ils tiennent
 * pendant la visite, aller-retour vers une scène compris, et repartent de « Toutes » à
 * chaque nouvelle entrée. Un projet personnel a le même écran, sans ce qui concerne les
 * élèves (F06-AC91).
 */
export function Suivi({
  projet, plan, eleves, gardes, encouragements, filtres: recus, vue: vueRecue, aideMasquee, aideVue, direct, revenu,
}: {
  projet: { id: string; deClasse: boolean };
  plan: Plan; eleves: ElevePlan[];
  /** Les scènes où un texte est gardé à part : seconde ligne de rappel (F08-AC11) */
  gardes: Rappel[];
  /** Les tampons donnés dans le projet, et si le classement est montré aux élèves (F07.5) ; rien en projet personnel */
  encouragements?: { donnes: Encouragement[]; classementMontre: boolean };
  filtres: FiltresSuivi;
  vue: "scenes" | "eleves";
  aideMasquee: boolean; aideVue: boolean;
  /** Arrivé par « Voir », sur la carte du projet : pas d'écran d'aide (F06-AC60) */
  direct: boolean;
  /** Revenu d'une scène par « Retour au Suivi » : la liste retrouve l'endroit quitté (F06-AC54) */
  revenu: boolean;
}) {
  const t = useTranslations("suivi");
  const tm = useTranslations("metier");
  const [filtres, setFiltres] = useState(recus);
  const [vue, setVue] = useState<"scenes" | "eleves">(projet.deClasse ? vueRecue : "scenes");
  const [aide, setAide] = useState(!aideMasquee && !aideVue && !direct && !revenu);
  const [dejaVue, setDejaVue] = useState(aideVue || direct || revenu);
  const rangee = useRef<HTMLDivElement>(null);
  const adresse = adresseDesFiltres(filtres, vue);

  // Les filtres s'écrivent dans l'adresse, sans recharger la page : « Retour au Suivi » les retrouve
  const montrer = (suite: FiltresSuivi, autreVue: "scenes" | "eleves" = vue) => {
    setFiltres(suite);
    setVue(autreVue);
    const requete = adresseDesFiltres(suite, autreVue);
    window.history.replaceState(null, "", `/projet/${projet.id}/suivi${requete ? `?${requete}` : ""}`);
  };

  // Revenu d'une scène : la liste reprend l'endroit quitté, une fois que la page a fini de se placer en haut
  useEffect(() => {
    if (!revenu) return;
    const cle = `suivi:${projet.id}`;
    const y = Number(window.sessionStorage.getItem(cle));
    window.sessionStorage.removeItem(cle);
    const requete = adresseDesFiltres(recus, vueRecue);
    window.history.replaceState(null, "", `/projet/${projet.id}/suivi${requete ? `?${requete}` : ""}`);
    if (!Number.isFinite(y) || y <= 0) return;
    const replacer = () => window.scrollTo(0, y);
    requestAnimationFrame(() => requestAnimationFrame(replacer));
    window.setTimeout(replacer, 120);
  }, [revenu, projet.id, recus, vueRecue]);

  // Sur téléphone, les tampons défilent sur une rangée : le bord s'estompe du côté où il en reste
  useEffect(() => {
    const el = rangee.current;
    if (!el) return;
    const mesurer = () => {
      const g = el.scrollLeft > 4;
      const d = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
      el.dataset.plus = `${g ? "g" : ""}${d ? "d" : ""}`;
    };
    mesurer();
    // Le tampon choisi vient au milieu de la rangée, loin du bord qui s'estompe
    const choisi = el.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (choisi && el.scrollWidth > el.clientWidth) {
      const ecart = choisi.getBoundingClientRect().left - el.getBoundingClientRect().left;
      el.scrollLeft += ecart - (el.clientWidth - choisi.offsetWidth) / 2;
    }
    el.addEventListener("scroll", mesurer, { passive: true });
    window.addEventListener("resize", mesurer);
    return () => {
      el.removeEventListener("scroll", mesurer);
      window.removeEventListener("resize", mesurer);
    };
  }, [filtres.etat, vue, aide]);

  if (aide) {
    return (
      <AideSuivi
        deClasse={projet.deClasse}
        dejaVue={dejaVue}
        masquee={aideMasquee}
        onCommencer={() => {
          setAide(false);
          setDejaVue(true);
        }}
      />
    );
  }

  const toutes = lignesDuPlan(plan);
  const horsEtat = filtrerHorsEtat(toutes, filtres);
  const listees = filtrer(toutes, filtres);
  const comptes = compterEtats(horsEtat);
  const tampons = projet.deClasse ? TAMPONS_DU_SUIVI : TAMPONS_PERSONNELS;
  const chapitres = plan.parties.flatMap((p) => p.chapitres);
  const eleve = eleves.find((e) => e.id === filtres.eleve) ?? null;
  const nom = (e: ElevePlan) => nomPourEleves(e, eleves);
  const sesChapitres = eleve ? chapitres.filter((c) => c.attributions.some((a) => a.eleveId === eleve.id)) : [];
  const toutSonChapitre = sesChapitres.length > 1 ? t("tousSesChapitres") : t("toutSonChapitre");
  const sansChapitre = projet.deClasse && chapitres.length > 0 ? eleves.filter((e) => !chapitres.some((c) => c.attributions.some((a) => a.eleveId === e.id))).length : 0;

  const lienScene = (s: Scene) => `/projet/${projet.id}/scene/${s.id}?de=suivi${adresse ? `&suivi=${encodeURIComponent(adresse)}` : ""}`;
  const quitter = () => window.sessionStorage.setItem(`suivi:${projet.id}`, String(window.scrollY));

  const qui = (s: Scene, c: Chapitre): ReactNode => {
    if (s.priseParEnseignant) return <span className="suivi-qui">{t("vous")}</span>;
    if (s.ancien) {
      return (
        <span className="suivi-qui">
          <Gommette prenom={s.ancien.prenom} couleur={s.ancien.couleur} taille="s" />
          {t("sEnOccupait", { eleve: s.ancien.prenom })}
        </span>
      );
    }
    const e = eleves.find((x) => x.id === s.priseParEleve);
    return e ? (
      <span className="suivi-qui">
        <Gommette prenom={e.prenom} couleur={e.couleur} taille="s" />
        {nom(e)}
      </span>
    ) : (
      <span className="suivi-qui suivi-qui--libre">{c.attributions.length ? t("pasEncorePrise") : t("aucunEleve")}</span>
    );
  };

  // « Aucune scène pour : La lisière · Prête. Tout afficher » nomme les filtres en cause
  const aucune = (): ReactNode => {
    const tout = (
      <button type="button" className="lien" onClick={() => montrer(SANS_FILTRE, "scenes")}>
        {t("toutAfficher")}
      </button>
    );
    if (eleve && sesChapitres.length === 0) {
      return (
        <p className="suivi-aucun">
          {t("sansChapitreDe", { eleve: nom(eleve) })}{" "}
          <Link className="lien" href={`/projet/${projet.id}/plan`}>
            {t("attribuer")}
          </Link>{" "}
          · {tout}
        </p>
      );
    }
    const actifs = [
      filtres.chapitre ? chapitres.find((c) => c.id === filtres.chapitre)?.titre : null,
      filtres.eleve === "moi" ? t("vosScenes") : eleve ? (filtres.mode === "occupe" ? nom(eleve) : t("toutLeChapitreDe", { eleve: nom(eleve), deEleve: de(nom(eleve)) })) : null,
      filtres.etat !== "tous" ? tm(`etats.${filtres.etat}`) : null,
    ].filter(Boolean);
    return (
      <p className="suivi-aucun">
        {toutes.length === 0 ? t("sansScene") : actifs.length ? t("aucuneScenePour", { filtres: actifs.join(" · ") }) : t("aucuneScene")}{" "}
        {toutes.length === 0 ? (
          <Link className="btn btn--primaire btn--petit" href={`/projet/${projet.id}/plan`}>
            {t("ouvrirPlan", { onglet: tm("onglets.plan") })}
          </Link>
        ) : (
          tout
        )}
      </p>
    );
  };

  const coche = (oui: boolean) => (oui ? <Icone nom="coche" /> : <span />);
  const chapitreChoisi = chapitres.find((c) => c.id === filtres.chapitre) ?? null;
  const filtreChapitre = (
    <Menu
      agauche
      className="suivi-filtre"
      libelle={t("filtres.chapitre", { nom: chapitreChoisi?.titre ?? t("filtres.tousLesChapitres") })}
      bouton={
        <>
          <span className="suivi-filtre__valeur">{chapitreChoisi?.titre ?? t("filtres.tousLesChapitres")}</span>
          <Icone nom="chevron-bas" />
        </>
      }
    >
      {(fermer) => (
        <>
          <button type="button" className="suivi-filtre__choix" aria-pressed={!filtres.chapitre} onClick={() => { fermer(); montrer({ ...filtres, chapitre: null }); }}>
            <span>{t("filtres.tousLesChapitres")}</span>
            {coche(!filtres.chapitre)}
          </button>
          {plan.parties.map((p) => {
            const avecScenes = p.chapitres.filter((c) => c.scenes.length);
            return avecScenes.length ? (
              <div key={p.id} className="suivi-filtre__partie">
                <p className="menu__note">{p.titre}</p>
                {avecScenes.map((c) => (
                  <button key={c.id} type="button" className="suivi-filtre__choix" aria-pressed={filtres.chapitre === c.id} style={vars(c.couleur)} onClick={() => { fermer(); montrer({ ...filtres, chapitre: c.id }); }}>
                    <span className="suivi-filtre__chap">{c.titre}</span>
                    {coche(filtres.chapitre === c.id)}
                  </button>
                ))}
              </div>
            ) : null;
          })}
        </>
      )}
    </Menu>
  );
  // Les élèves en colonnes, avec leur gommette : vingt-cinq lignes ne tenaient pas dans la fenêtre
  const choisirEleve = (id: string | null) => montrer({ ...filtres, eleve: id, mode: "occupe" });
  const filtreEleve = (
    <Menu
      agauche
      className="suivi-filtre suivi-filtre--eleves"
      libelle={t("filtres.eleve", { eleve: eleve ? nom(eleve) : filtres.eleve === "moi" ? t("filtres.moi") : t("filtres.tousLesEleves") })}
      bouton={
        <>
          {eleve ? <Gommette prenom={eleve.prenom} couleur={eleve.couleur} taille="s" /> : null}
          <span className="suivi-filtre__valeur">{eleve ? nom(eleve) : filtres.eleve === "moi" ? t("filtres.moi") : t("filtres.tousLesEleves")}</span>
          <Icone nom="chevron-bas" />
        </>
      }
    >
      {(fermer) => (
        <>
          <button type="button" className="suivi-filtre__choix" aria-pressed={!filtres.eleve} onClick={() => { fermer(); choisirEleve(null); }}>
            <span>{t("filtres.tousLesEleves")}</span>
            {coche(!filtres.eleve)}
          </button>
          <hr />
          <div className="suivi-filtre__grille">
            {eleves.map((e) => (
              <button key={e.id} type="button" className="suivi-filtre__eleve" aria-pressed={filtres.eleve === e.id} onClick={() => { fermer(); choisirEleve(e.id); }}>
                <Gommette prenom={e.prenom} couleur={e.couleur} taille="s" />
                <span>{nom(e)}</span>
              </button>
            ))}
          </div>
          <hr />
          {/* « Moi », après les élèves, comme dans le menu « qui s'en occupe » (F06-AC93) */}
          <button type="button" className="suivi-filtre__choix" aria-pressed={filtres.eleve === "moi"} onClick={() => { fermer(); choisirEleve("moi"); }}>
            <span>{t("filtres.moi")}</span>
            {coche(filtres.eleve === "moi")}
          </button>
        </>
      )}
    </Menu>
  );

  const vueScenes = (
    <>
      {/* Un projet sans scène : la seule phrase et son bouton, sans filtres qui ne compteraient rien */}
      {filtres.aFinir || toutes.length === 0 ? null : (
        <div className="suivi-etats">
        <span className="suivi-etats__lib" aria-hidden="true">
          {t("filtres.etat")}
        </span>
        <div className="suivi-etats__tampons" role="group" aria-label={t("filtres.parEtat")} ref={rangee}>
          <button type="button" className="tampon tampon--filtre" data-e="tous" aria-pressed={filtres.etat === "tous"} onClick={() => montrer({ ...filtres, etat: "tous" })}>
            {t("filtres.toutes")} <b>{horsEtat.length}</b>
          </button>
          {tampons.map((e) => (
            <button
              key={e}
              type="button"
              className="tampon tampon--filtre"
              data-e={e}
              aria-pressed={filtres.etat === e}
              // Celui qui ne compte aucune scène est éteint, et garde sa place
              disabled={comptes[e] === 0 && filtres.etat !== e}
              onClick={() => montrer({ ...filtres, etat: e })}
            >
              <Icone nom={SIGNE_TAMPON[e]} />
              {tm(`etats.${e}`)} <b>{comptes[e]}</b>
            </button>
          ))}
        </div>
        <Bulle question={t("filtres.etats")}>
          <LegendeDesEtats deClasse={projet.deClasse} />
        </Bulle>
      </div>
      )}
      {listees.length === 0 ? (
        aucune()
      ) : (
        <>
          <div className={`suivi-colonnes${projet.deClasse ? "" : " suivi-colonnes--seul"}`}>
            <span aria-hidden="true">{t("colonnes.reference")}</span>
            <span aria-hidden="true">{t("colonnes.scene")}</span>
            <span aria-hidden="true">{t("colonnes.etat")}</span>
            {projet.deClasse ? (
              <span>
                <span aria-hidden="true">{t("colonnes.qui")}</span>
                <Bulle question={t("colonnes.quiQuestion")}>
                  <span>{t("quiSEnOccupe")}</span>
                </Bulle>
              </span>
            ) : null}
            <span />
          </div>
          <div className="suivi-liste">
            {grouper(listees).map(({ chapitre, partie, scenes }) => {
              const compte = (etat: string) => scenes.filter((s) => s.etat === etat).length;
              const [aValider, aReprendre, validees, pretes] = [compte("valider"), compte("reprendre"), compte("valide"), compte("prete")];
              const duChapitre = chapitre.attributions.flatMap((a) => eleves.filter((e) => e.id === a.eleveId));
              return (
                <details key={chapitre.id} className="suivi-groupe" style={vars(chapitre.couleur)} open>
                  <summary>
                    <span className="suivi-groupe__dos" aria-hidden="true" />
                    <span className="suivi-groupe__titre">
                      <b>{chapitre.titre}</b>
                      <span>{partie.titre}</span>
                    </span>
                    <span className="suivi-groupe__meta">
                      {projet.deClasse ? (
                        duChapitre.length ? (
                          // Côte à côte, comme dans le bandeau du chapitre : au-delà de cinq, huit au plus et leur nombre
                          <span className="suivi-groupe__eleves" role="img" aria-label={t("chapitre.eleves", { noms: duChapitre.map(nom).join(", ") })} title={duChapitre.map(nom).join(", ")}>
                            {duChapitre.slice(0, 8).map((e) => (
                              <Gommette key={e.id} prenom={e.prenom} couleur={e.couleur} taille="s" />
                            ))}
                            {duChapitre.length > 5 ? <span className="suivi-groupe__nombre">{t("chapitre.nombre", { n: duChapitre.length })}</span> : null}
                          </span>
                        ) : (
                          <span className="suivi-groupe__eleves">{t("chapitre.nonAttribue")}</span>
                        )
                      ) : null}
                      <span className="suivi-groupe__compte">
                        {t("chapitre.scenes", { n: scenes.length })}
                        {validees ? <span className="suivi-groupe__plus"> · {t("chapitre.validees", { n: validees })}</span> : null}
                        {pretes ? <span className="suivi-groupe__plus"> · {t("chapitre.pretes", { n: pretes })}</span> : null}
                        {aValider ? (
                          <>
                            {" "}
                            · <b>{t("chapitre.aValider", { n: aValider })}</b>
                          </>
                        ) : null}
                        {aReprendre ? <span className="suivi-groupe__plus"> · {t("chapitre.aReprendre", { n: aReprendre })}</span> : null}
                      </span>
                    </span>
                    <Icone nom="chevron-bas" className="suivi-groupe__chevron" />
                  </summary>
                  <table className="table-suivi table-scenes">
                    <colgroup>
                      <col />
                      <col />
                      <col className="col-etat" />
                      {projet.deClasse ? <col className="col-qui" /> : null}
                      <col className="col-action" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th scope="col">{t("colonnes.reference")}</th>
                        <th scope="col">{t("colonnes.scene")}</th>
                        <th scope="col">{t("colonnes.etat")}</th>
                        {projet.deClasse ? <th scope="col">{t("colonnes.qui")}</th> : null}
                        <th scope="col">{t("colonnes.action")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scenes.map((s) => {
                        const ref = referenceScene(s.reference);
                        const relire = s.etat === "valider";
                        return (
                          <tr key={s.id}>
                            <td className="code">{ref}</td>
                            <td className="table-suivi__titre">
                              {/* Le titre ouvre la scène, comme le bouton de sa ligne */}
                              <Link className="table-suivi__lien" href={lienScene(s)} tabIndex={-1} onClick={quitter}>
                                {s.titre ?? <span className="sans-consigne sans-titre">{t("sansTitre")}</span>}
                              </Link>
                              {!s.consigne.trim() && projet.deClasse ? <span className="sans-consigne">{t("sansConsigne")}</span> : null}
                            </td>
                            <td>
                              <TamponScene etat={s.etat} vide={s.texteVide} />
                            </td>
                            {projet.deClasse ? <td>{qui(s, chapitre)}</td> : null}
                            <td>
                              <Link className={`btn btn--petit ${relire ? "suivi-relire" : "suivi-ouvrir"}`} href={lienScene(s)} aria-label={t(relire ? "relireRef" : "ouvrirRef", { ref })} onClick={quitter}>
                                {relire ? t("relire") : t("ouvrir")}
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </details>
              );
            })}
          </div>
        </>
      )}
    </>
  );

  // Les totaux des élèves de la classe : un élève retiré garde ses tampons et sort des totaux affichés
  const totaux = totauxParEleve(encouragements?.donnes ?? [], new Set(eleves.map((e) => e.id)));
  const vueEleves = (
    <>
    <div className="table-defile">
      <table className="table-suivi table-eleves">
        <thead>
          <tr>
            <th scope="col">{t("eleves.eleve")}</th>
            <th scope="col">{t("eleves.chapitres")}</th>
            <th scope="col">{t("eleves.sEnOccupe")}</th>
            <th scope="col">
              {t("eleves.encouragements")}
              {encouragements ? (
                <span className="enc-totaux enc-totaux--tete" aria-hidden="true">
                  {CATEGORIES.map((c) => (
                    <span key={c} title={tm(`categories.${c}`)}>
                      <SigneEncouragement categorie={c} />
                    </span>
                  ))}
                </span>
              ) : null}
            </th>
            <th scope="col">{t("eleves.aRegler")}</th>
          </tr>
        </thead>
        <tbody>
          {bilanDesEleves(plan, eleves).map((b) => (
            <tr key={b.eleve.id} className={b.aRegler === "sans-chapitre" ? "ligne--alerte" : undefined}>
              <th scope="row">
                <span className="suivi-qui">
                  <Gommette prenom={b.eleve.prenom} couleur={b.eleve.couleur} taille="s" />
                  <b>{nom(b.eleve)}</b>
                </span>
              </th>
              <td>
                {/* Le chapitre ouvre les scènes que l'élève peut ouvrir, camarades compris (« Tout son chapitre ») : la
                    colonne qui en donnait le nombre répétait le total du chapitre sur chaque ligne (révision de novembre 2026) */}
                {b.chapitres.length ? (
                  b.chapitres.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="chap-puce"
                      style={vars(c.couleur)}
                      title={t(b.chapitres.length > 1 ? "eleves.voirSesChapitres" : "eleves.voirSonChapitre", { nom: c.titre })}
                      aria-label={t(b.chapitres.length > 1 ? "eleves.voirSesChapitresN" : "eleves.voirSonChapitreN", { nom: c.titre, n: b.accessibles })}
                      onClick={() => montrer({ ...SANS_FILTRE, eleve: b.eleve.id, mode: "chapitre" }, "scenes")}
                    >
                      <span>{c.titre}</span>
                    </button>
                  ))
                ) : (
                  <Link className="lien" href={`/projet/${projet.id}/plan`}>
                    {t("attribuer")}
                  </Link>
                )}
              </td>
              <td data-lib={t("eleves.sEnOccupe")}>
                {b.occupe ? (
                  <button type="button" className="lien" onClick={() => montrer({ ...SANS_FILTRE, eleve: b.eleve.id, mode: "occupe" }, "scenes")}>
                    {t("eleves.scenes", { n: b.occupe })}
                  </button>
                ) : (
                  <span className="suivi-qui--libre">{t("eleves.aucune")}</span>
                )}{" "}
                {TAMPONS_DU_SUIVI.filter((e) => b.parEtat[e]).map((e) => (
                  // « à valider » en ambre, comme dans l'en-tête des chapitres : c'est ce qui vous attend
                  <span key={e} className="mini-etat" data-e={e}>
                    {t(`mini.${e}`, { n: b.parEtat[e] ?? 0 })}
                  </span>
                ))}
              </td>
              <td data-lib={t("eleves.encouragements")}>
                {totaux.has(b.eleve.id) ? (
                  <span className="enc-totaux" role="img" aria-label={CATEGORIES.map((c) => `${tm(`categories.${c}`)} ${totaux.get(b.eleve.id)![c]}`).join(", ")}>
                    {CATEGORIES.map((c) => (
                      <span key={c} data-zero={totaux.get(b.eleve.id)![c] ? undefined : ""}>
                        <SigneEncouragement categorie={c} />
                        {totaux.get(b.eleve.id)![c]}
                      </span>
                    ))}
                  </span>
                ) : null}
              </td>
              <td>
                {b.aRegler === "sans-chapitre" ? (
                  <span className="signal">
                    <Icone nom="alerte" />
                    {t("eleves.sansChapitre")}
                  </span>
                ) : b.aRegler === "aucune-scene-modifiable" ? (
                  <span className="signal">
                    <Icone nom="alerte" />
                    {t("eleves.aucuneModifiable")}
                  </span>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {encouragements ? <ClassementDuSuivi projetId={projet.id} eleves={eleves} totaux={totaux} montre={encouragements.classementMontre} /> : null}
    </>
  );

  // Depuis « Relire » : les seules scènes à finir, et les deux issues (F11-AC78, F11.6)
  if (filtres.aFinir) {
    return (
      <>
        <div className="suivi-finir" role="status">
          <Icone nom="livre" />
          <p>
            {listees.length ? t("aFinir.ouvrez") : t("aFinir.plusRien")}
          </p>
          <Bulle question={t("aFinir.question")}>
            <span>{t("aFinir.reponse")}</span>
          </Bulle>
          <span className="suivi-finir__cmd">
            <Link className={listees.length ? "lien" : "btn btn--primaire btn--petit"} href={`/projet/${projet.id}/livre?etape=relire`}>
              <Icone nom="fleche-g" />
              {t("aFinir.retour")}
            </Link>
            <button type="button" className="lien" onClick={() => montrer(SANS_FILTRE, "scenes")}>
              {t("toutAfficher")}
            </button>
          </span>
        </div>
        <div className="suivi-outils">
          <div className="suivi-champs">
            {/* Les menus de l'application, sous le bouton ou au-dessus faute de place : la liste native de macOS
                s'ouvrait par-dessus le champ, l'option choisie à sa place (révision de novembre 2026) */}
            {filtreChapitre}
            {projet.deClasse ? filtreEleve : null}
          </div>
        </div>
        {vueScenes}
      </>
    );
  }

  return (
    <>
      {sansChapitre ? (
        <p className="suivi-rappel">
          <Icone nom="eleves" />
          <span>{t("sansChapitreRappel", { n: sansChapitre })}</span>
          {vue === "eleves" ? null : (
            <button type="button" className="lien" onClick={() => montrer(filtres, "eleves")}>
              {t("voir")}
            </button>
          )}
        </p>
      ) : null}
      <RappelTextes projetId={projet.id} scenes={gardes} />
      <div className="suivi-outils">
        {projet.deClasse ? (
          <div className="bascule" role="group" aria-label={t("vue")}>
            <button type="button" aria-pressed={vue === "scenes"} onClick={() => montrer(filtres, "scenes")}>
              <Icone nom="feuille" />
              {t("vueScenes")}
            </button>
            <button type="button" aria-pressed={vue === "eleves"} onClick={() => montrer(filtres, "eleves")}>
              <Icone nom="eleves" />
              {t("vueEleves")}
            </button>
          </div>
        ) : null}
        {vue === "scenes" && toutes.length === 0 ? null : vue === "scenes" ? (
          <div className="suivi-champs">
            {/* Les menus de l'application, sous le bouton ou au-dessus faute de place : la liste native de macOS
                s'ouvrait par-dessus le champ, l'option choisie à sa place (révision de novembre 2026) */}
            {filtreChapitre}
            {projet.deClasse ? filtreEleve : null}
            {eleve ? (
              <div className="suivi-selections">
                <div className="seg-mini" role="group" aria-label={t("scenesDe", { eleve: nom(eleve), deEleve: de(nom(eleve)) })}>
                  <button type="button" aria-pressed={filtres.mode === "occupe"} onClick={() => montrer({ ...filtres, mode: "occupe" })}>
                    {t("dont", { eleve: nom(eleve) })} <span>{filtrerHorsEtat(toutes, { ...filtres, mode: "occupe" }).length}</span>
                  </button>
                  <button type="button" aria-pressed={filtres.mode === "chapitre"} onClick={() => montrer({ ...filtres, mode: "chapitre" })}>
                    {toutSonChapitre} <span>{filtrerHorsEtat(toutes, { ...filtres, mode: "chapitre" }).length}</span>
                  </button>
                </div>
                <Bulle question={t("difference")}>
                  <span>{t(sesChapitres.length > 1 ? "differencePlusieurs" : "differenceUn", { eleve: nom(eleve) })}</span>
                </Bulle>
              </div>
            ) : null}
          </div>
        ) : (
          <Bulle question={t("nombres")}>
            <span>{t("nombresReponse")}</span>
          </Bulle>
        )}
        {/* À droite du titre de la page, comme sur chaque onglet (F06.5, 8 novembre 2026) : les fiches des scènes
            listées à ce moment-là (F06-AC57), puis « Aide ». Dans la ligne de titre, le bouton ne prend plus une
            rangée à lui sous les tampons (révision de novembre 2026) ; un projet personnel n'a pas de fiches (F07-AC69). */}
        <DansLaTete>
          {projet.deClasse && toutes.length ? (
            <span className="suivi-fiches">
              <Link className="btn btn--petit" aria-label={t("fiches.imprimer")} href={`/projet/${projet.id}/fiches${adresse ? `?suivi=${encodeURIComponent(adresse)}` : ""}`}>
                <Icone nom="imprimer" />
                <span className="suivi-fiches__long">{t("fiches.imprimer")}</span>
                <span className="suivi-fiches__court" aria-hidden="true">
                  {t("fiches.court")}
                </span>
              </Link>
              <Bulle question={t("fiches.question")}>
                <span>{t("fiches.reponse")}</span>
              </Bulle>
            </span>
          ) : null}
          <button type="button" className="aide-bouton" title={t("aide.ici")} onClick={() => setAide(true)}>
            <Icone nom="aide" />
            {t("aide.bouton")}
          </button>
        </DansLaTete>
      </div>
      {vue === "eleves" ? vueEleves : vueScenes}
    </>
  );
}
