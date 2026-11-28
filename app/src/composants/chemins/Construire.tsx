"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { ordreDeLecture, retoursEnArriere, type Chemins, type LienDeChemin, type NoeudDeChemin } from "@/domaine/chemins";
import { LIBELLE_MAX } from "@/domaine/copie";
import { referenceScene } from "@/domaine/recit";
import { useConsigneIa } from "@/app/[langue]/(adulte)/projet/[id]/scene/[scene]/AidesDeScene";
import { ChampQuiGrandit } from "../ChampQuiGrandit";
import { ListeAModifier } from "../verification/Liste";
import { useEnregistrement } from "../Enregistrement";
import type { Placement } from "@floating-ui/dom";
import { poser } from "../flottant";
import { Icone } from "../Icone";
import { TamponScene } from "../TamponScene";
import { useAidesIa } from "../AidesIa";
import type { ServicesDuBloc } from "./Bloc";
import type { ServicesDuChoix } from "./Choix";

/**
 * Construire dans « Chemins » (F03.1, F03-AC52 à AC56) : ce que l'adulte fait du plan depuis le
 * schéma. Quatre gestes — ajouter une scène, relier deux scènes, donner un titre et une consigne,
 * supprimer —, chacun enregistré aussitôt. Le texte d'une scène ne s'écrit pas ici.
 */

type Resultat = { ok: true } | { ok: false; erreur: string };

/** Ce que la page offre au schéma : chaque geste rend ce qu'il est devenu, la page dit le reste. */
export type Construire = {
  /** Un projet de classe : la consigne a sa liste de vérification (F13.2) */
  deClasse: boolean;
  /** « + » sous une scène : une nouvelle scène et le choix qui y mène (F03-AC52) */
  ajouterScene: (de: string, libelle: string, titre: string) => Promise<Resultat>;
  /** Un lien tiré, ou « Scène existante » : un choix vers une scène du chapitre (F03-AC53) */
  relier: (de: string, vers: string, libelle: string) => Promise<Resultat>;
  /** Titre, consigne et liste de vérification, depuis le panneau (F03-AC55, F13.2) */
  reglerScene: (sceneId: string, valeurs: { titre?: string; consigne?: string; verification?: string[] }) => Promise<{ ok: boolean; erreur?: string }>;
  /** L'onglet d'un choix « Sans destination », tiré jusqu'à une scène : il y mène, à sa place dans le texte (F03-AC67) */
  relierChoix?: (lien: LienDeChemin, vers: string) => Promise<Resultat>;
  supprimerChoix: (lien: LienDeChemin) => Promise<Resultat>;
  /** Avec les protections de la suppression, et la corbeille (F03-AC56) */
  supprimerScene: (sceneId: string) => void;
  /** Le bloc de scènes proposé par l'IA (F13.7) */
  bloc?: ServicesDuBloc;
  /** Ouvrir un choix dans l'espace de travail pour le modifier (F03-AC70 à AC75) */
  choix?: ServicesDuChoix;
};

/** Ce que demande la bulle : une suite depuis une scène, ou le libellé d'un lien qu'on vient de tirer. */
export type Geste = { sorte: "ajout"; de: string } | { sorte: "lien"; de: string; vers: string };

/** Ce que les écrans de « Chemins » écrivent, dans leur langue */
type Traduire = ReturnType<typeof useTranslations<"chemins">>;
const titreDe = (t: Traduire, n: NoeudDeChemin | undefined): string => (n ? (n.titre ?? t("sansTitre")) : "");
/** Une scène dans une liste : sa référence suivie de son titre (F03.1), les guillemets de la langue de l'écran. */
export const nomDeScene = (t: Traduire, s: { reference: number; titre: string | null }): string =>
  s.titre ? t("nomScene", { reference: referenceScene(s.reference), titre: s.titre }) : referenceScene(s.reference);

/**
 * La bulle d'un geste, posée sous la carte : ce que fait le lecteur, puis où cela mène — une
 * nouvelle scène, dont on donne le titre, ou une scène du chapitre. Elle tient hors du schéma,
 * dont elle ne prend ni la taille ni le défilement.
 */
export function BulleDuGeste({
  geste, chemins, repere, cote, dans, construire, avant, onFermer,
}: {
  geste: Geste; chemins: Chemins;
  /** Ce près de quoi la bulle se pose : la carte d'où l'on part, celle où le lien arrive, ou le bouton du panneau */
  repere: () => Element | null;
  /** À côté de la carte plutôt que dessous : ses choix déjà posés restent visibles ; à gauche du panneau */
  cote: Placement;
  /** Le cadre du schéma : la bulle s'y tient, sans mordre sur l'espace de travail ni sur la colonne */
  dans?: () => Element | null;
  construire: Construire;
  /** Juste avant d'enregistrer : le schéma retient la carte qui ne doit pas bouger */
  avant: (de: string) => void;
  onFermer: (fait: boolean) => void;
}) {
  const t = useTranslations("chemins");
  const bulle = useRef<HTMLFormElement>(null);
  const idLibelle = useId();
  const idSuite = useId();
  const [libelle, setLibelle] = useState("");
  // « Juste la suite » : un choix sans action, qui se lit « Rends-toi au 12. » (F05.2, F03-AC77)
  const [suite, setSuite] = useState(false);
  // Le titre proposé est celui du choix, tant qu'on ne l'a pas écrit soi-même (F05-AC12)
  const [titreEcrit, setTitreEcrit] = useState<string | null>(null);
  const titre = titreEcrit ?? libelle;
  const [existante, setExistante] = useState(false);
  const [vers, setVers] = useState("");
  const [attente, setAttente] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const origine = chemins.noeuds.find((n) => n.id === geste.de);
  const arrivee = geste.sorte === "lien" ? chemins.noeuds.find((n) => n.id === geste.vers) : undefined;
  // Dans l'ordre où le lecteur les rencontre, comme la liste du téléphone
  const autres = ordreDeLecture(chemins.noeuds, chemins.liens).filter((n) => n.id !== geste.de);

  useLayoutEffect(() => {
    const r = repere();
    if (!r || !bulle.current) return;
    // Au travail, à gauche de la carte, sinon dessous ; au plan, à droite, sinon à gauche, sinon dessous (révision de novembre 2026)
    const autres: Placement[] = cote.startsWith("left") ? ["bottom-start", "top-start"] : ["left-start", "bottom-start", "top-start"];
    return poser(r, bulle.current, { cote, ecart: 12, fixe: true, suivre: true, dans: dans?.(), autres });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    bulle.current?.querySelector<HTMLElement>("input")?.focus({ preventScroll: true });
    const touche = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      onFermer(false);
    };
    const dehors = (e: PointerEvent) => {
      if (!bulle.current?.contains(e.target as Node)) onFermer(false);
    };
    document.addEventListener("keydown", touche, true);
    document.addEventListener("pointerdown", dehors, true);
    return () => {
      document.removeEventListener("keydown", touche, true);
      document.removeEventListener("pointerdown", dehors, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pret = (libelle.trim() !== "" || suite) && (geste.sorte === "lien" || !existante || vers !== "");
  const envoyer = async () => {
    if (!pret || attente) return;
    setAttente(true);
    setErreur(null);
    avant(geste.de);
    const fait =
      geste.sorte === "lien"
        ? await construire.relier(geste.de, geste.vers, libelle)
        : existante
          ? await construire.relier(geste.de, vers, libelle)
          : await construire.ajouterScene(geste.de, libelle, titre);
    setAttente(false);
    if (fait.ok) onFermer(true);
    else setErreur(fait.erreur);
  };

  return createPortal(
    <form
      ref={bulle}
      className="geste-chemin"
      aria-label={geste.sorte === "lien" ? t("geste.relierAria", { de: titreDe(t, origine), vers: titreDe(t, arrivee) }) : t("schema.ajouterSuite", { titre: titreDe(t, origine) })}
      onSubmit={(e) => {
        e.preventDefault();
        void envoyer();
      }}
    >
      {/* D'où l'on part, et où l'on arrive : la bulle peut couvrir les cartes */}
      <p className="geste-chemin__trajet">
        <span>{titreDe(t, origine)}</span>
        <Icone nom="fleche" />
        {geste.sorte === "lien" ? <span>{titreDe(t, arrivee)}</span> : null}
      </p>
      <div className="geste-chemin__champ">
        <label htmlFor={idLibelle}>{t("geste.ceQueFait")}</label>
        <input
          id={idLibelle}
          className="pchamp"
          type="text"
          value={libelle}
          maxLength={LIBELLE_MAX}
          placeholder={suite ? t("geste.aucuneAction") : t("geste.parExemple", { exemple: t("geste.exemple") })}
          autoComplete="off"
          onChange={(e) => setLibelle(e.target.value)}
        />
        {/* Le lecteur continue, sans rien décider : la phrase sera le renvoi seul */}
        {suite || libelle.trim() ? null : (
          <button
            type="button"
            className="lien geste-chemin__autre"
            onClick={(e) => {
              setSuite(true);
              const bulleIci = e.currentTarget.form;
              // On passe à ce qui reste : le titre de la nouvelle scène, ou « Relier »
              requestAnimationFrame(() => bulleIci?.querySelector<HTMLElement>(`#${CSS.escape(idSuite)}, button[type="submit"]`)?.focus());
            }}
          >
            {t("geste.justeLaSuite")}
          </button>
        )}
      </div>
      {geste.sorte === "ajout" ? (
        <div className="geste-chemin__champ">
          <label htmlFor={idSuite}>{existante ? t("geste.existante") : t("geste.nouvelle")}</label>
          {existante ? (
            <span className="geste-chemin__liste">
              <select id={idSuite} className="pchamp" value={vers} onChange={(e) => setVers(e.target.value)}>
                <option value="">{t("geste.choisir")}</option>
                {autres.map((n) => (
                  <option key={n.id} value={n.id}>
                    {nomDeScene(t, n)}
                  </option>
                ))}
              </select>
              <Icone nom="chevron-bas" />
            </span>
          ) : (
            <input
              id={idSuite}
              className="pchamp"
              type="text"
              value={titre}
              maxLength={120}
              placeholder={t("geste.sonTitre")}
              autoComplete="off"
              onFocus={(e) => e.target.select()}
              onChange={(e) => setTitreEcrit(e.target.value)}
            />
          )}
          {/* Après les deux champs dans l'ordre du clavier : on écrit le choix, le titre, puis Entrée */}
          {autres.length ? (
            <button
              type="button"
              className="lien geste-chemin__autre"
              onClick={() => {
                setExistante(!existante);
                setErreur(null);
              }}
            >
              {existante ? t("geste.plutotNouvelle") : t("geste.plutotExistante")}
            </button>
          ) : null}
        </div>
      ) : null}
      {erreur ? (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      ) : null}
      <div className="geste-chemin__pied">
        <button type="button" className="btn btn--petit btn--discret" onClick={() => onFermer(false)}>
          {t("geste.annuler")}
        </button>
        <button type="submit" className="btn btn--petit btn--primaire" disabled={!pret} aria-busy={attente || undefined}>
          {geste.sorte === "lien" || existante ? t("geste.relier") : t("geste.ajouter")}
        </button>
      </div>
    </form>,
    document.body,
  );
}

/**
 * Le panneau de la scène cliquée, à droite du schéma : son titre, sa consigne et, en classe, sa
 * liste de vérification, qui s'enregistrent en les écrivant, avec « ✦ Formuler » comme dans la
 * page de scène (F13.2) ; ses choix, que l'on ouvre ou supprime ici ; « Ouvrir » mène à la scène.
 */
export function PanneauDeScene({
  scene, chemins, construire, designe, cache, onOuvrirChoix, onAjouter, onFermer, boutonAjouter, onConstruireLaSuite,
}: {
  scene: NoeudDeChemin; chemins: Chemins; construire: Construire;
  /** Le choix qu'on vient de quitter : sa ligne se montre un instant */
  designe?: string | null;
  /** Un de ses choix est ouvert à sa place : le panneau attend, tel qu'on l'a laissé (F03-AC74) */
  cache?: boolean;
  /** La ligne d'un choix ouvre ce choix, comme son onglet (F03-AC70) */
  onOuvrirChoix?: (lienId: string, liens?: string[]) => void;
  /** « Ajouter » ouvre la même bulle que le « + » de la carte */
  onAjouter: () => void; onFermer: () => void;
  boutonAjouter: RefObject<HTMLButtonElement | null>;
  /** « ✦ Construire avec l'IA » : le panneau du bloc de scènes, depuis cette scène (F13.7) */
  onConstruireLaSuite?: () => void;
}) {
  const t = useTranslations("chemins");
  const id = useId();
  const aides = useAidesIa();
  const [titre, setTitre] = useState(scene.titre ?? "");
  const [consigne, setConsigne] = useState(scene.consigne ?? "");
  const [verification, setVerification] = useState(scene.verification ?? []);
  // La liste ne relit sa valeur qu'au montage : une liste proposée par « Formuler » la remonte
  const [cleListe, setCleListe] = useState(0);
  const [enRetrait, setEnRetrait] = useState<string | null>(null);
  const e = useEnregistrement();
  // Dans l'ordre du texte, quel que soit celui des onglets sur la carte, rangés pour que les traits ne se croisent pas (F03-AC62)
  // Un choix qui mène à plusieurs scènes est une seule ligne : ses destinations se suivent dans le texte
  const choix = chemins.liens
    .filter((l) => l.de === scene.id)
    .reduce<LienDeChemin[][]>((groupes, l) => {
      const dernier = groupes.at(-1);
      if (l.choix && dernier?.[0].choix === l.choix) dernier.push(l);
      else groupes.push([l]);
      return groupes;
    }, []);
  const parId = new Map(chemins.noeuds.map((n) => [n.id, n]));
  // Un retour en arrière porte ici le signe qu'il a dans son onglet (F03-AC64)
  const retours = retoursEnArriere(chemins.noeuds, chemins.liens);
  // Un choix « Sans destination » se relie aussi d'ici, sans tirer son onglet (F03-AC67)
  const autres = ordreDeLecture(chemins.noeuds, chemins.liens).filter((n) => n.id !== scene.id);
  const [enLiaison, setEnLiaison] = useState<string | null>(null);
  const lier = async (lien: LienDeChemin, vers: string) => {
    if (!vers || !construire.relierChoix) return;
    setEnLiaison(lien.id);
    await construire.relierChoix(lien, vers);
    setEnLiaison(null);
  };

  const consigneIa = useConsigneIa({
    sceneId: scene.id,
    // Le serveur relit lui-même la consigne : ce qu'on vient de taper part d'abord
    avantDePartir: async () => {
      await e.partir();
      return true;
    },
    deClasse: construire.deClasse,
    actuelle: consigne,
    actuelleListe: verification,
    onUtiliser: (c, liste) => {
      setConsigne(c);
      const valeurs: { consigne: string; verification?: string[] } = { consigne: c };
      if (construire.deClasse) {
        setVerification(liste);
        setCleListe((n) => n + 1);
        valeurs.verification = liste;
      }
      e.prevoir(() => construire.reglerScene(scene.id, valeurs), 0, "consigne");
    },
    onDemande: () => {},
  });

  const retirer = async (lien: LienDeChemin) => {
    setEnRetrait(lien.id);
    await construire.supprimerChoix(lien);
    setEnRetrait(null);
  };

  // Le panneau reparaît quand on quitte un choix : « Supprimer la scène » et « Ouvrir » sont alors juste sous
  // « Cacher ce choix » et « Supprimer ce choix », l'état de la scène sous « ← ». Un clic dans l'en-tête ou le pied,
  // juste après, ne fait rien (comme après une validation, F07.1) : un double clic ne touche pas à la scène.
  const reparu = useRef(0);
  const etaitCache = useRef(cache);
  useEffect(() => {
    if (etaitCache.current && !cache) reparu.current = performance.now();
    etaitCache.current = cache;
  }, [cache]);

  return (
    <aside
      className="panneau-chemin"
      aria-labelledby={`${id}-nom`}
      hidden={cache}
      onClickCapture={(ev) => {
        if (performance.now() - reparu.current > 700) return;
        // Seuls l'en-tête et le pied sont sous les boutons du choix : une ligne de « Ses choix » se clique aussitôt
        if (!(ev.target as Element).closest?.(".panneau-chemin__tete, .panneau-chemin__pied")) return;
        ev.preventDefault();
        ev.stopPropagation();
      }}
    >
      <header className="panneau-chemin__tete">
        <h2 id={`${id}-nom`} className="fiche__ref">
          <span className="vh">{t("panneau.scene")} </span>
          {referenceScene(scene.reference)}
        </h2>
        <TamponScene etat={scene.etat} vide={scene.vide} />
        <p className={`enregistre${e.enCours ? " enregistre--attente" : ""}`} role="status">
          {e.enCours ? (
            t("enregistrement")
          ) : e.enregistre ? (
            <>
              <Icone nom="coche" />
              {t("enregistre")}
            </>
          ) : null}
        </p>
        <button type="button" className="btn btn--discret panneau-chemin__fermer" aria-label={t("panneau.fermer")} onClick={onFermer}>
          <Icone nom="fermer" />
        </button>
      </header>

      <div className="panneau-chemin__corps">
        <div className="panneau-chemin__champ panneau-chemin__champ--titre">
          <label htmlFor={`${id}-titre`}>{t("panneau.titre")}</label>
          <input
            id={`${id}-titre`}
            className="pchamp"
            type="text"
            value={titre}
            maxLength={120}
            autoComplete="off"
            onChange={(ev) => {
              setTitre(ev.target.value);
              e.prevoir(() => construire.reglerScene(scene.id, { titre: ev.target.value }), 700, "titre");
            }}
            onBlur={() => void e.partir()}
          />
        </div>
        {/* Les choix tout de suite sous le titre : dans « Chemins », ils sont le plan */}
        <section className="panneau-chemin__choix" aria-labelledby={`${id}-choix`}>
          <div className="panneau-chemin__rang">
            <h3 id={`${id}-choix`}>{t("panneau.sesChoix")}</h3>
            <button type="button" className="btn btn--petit" ref={boutonAjouter} onClick={onAjouter}>
              <Icone nom="plus" />
              {t("panneau.ajouterChoix")}
            </button>
          </div>
          {choix.length ? (
            <ul>
              {choix.map((groupe) => {
                const l = groupe[0];
                return (
                  <li key={l.id} data-choix={l.id} className={groupe.some((d) => d.id === designe) ? "est-designe" : undefined}>
                    {onOuvrirChoix ? (
                      // La ligne ouvre le choix : sa phrase, ses destinations, tout ce qui le règle (F03-AC70)
                      <button
                        type="button"
                        className={`panneau-chemin__libelle panneau-chemin__ouvrir${!l.cache && !l.libelle.trim() ? " est-sans-action" : ""}`}
                        title={l.cache ? t("panneau.reglerLien") : t("panneau.modifierChoix")}
                        onClick={() => onOuvrirChoix(l.id, groupe.map((d) => d.id))}
                      >
                        {l.cache ? <Icone nom="cle" /> : null}
                        <span>{l.cache ? t("lienCache") : l.libelle.trim() || t("suite")}</span>
                        <Icone nom="chevron-bas" className="panneau-chemin__vers-le-choix" />
                      </button>
                    ) : (
                      <span className={`panneau-chemin__libelle${!l.cache && !l.libelle.trim() ? " est-sans-action" : ""}`}>
                        {l.cache ? (
                          <>
                            <Icone nom="cle" />
                            {t("lienCache")}
                          </>
                        ) : (
                          l.libelle.trim() || t("suite")
                        )}
                      </span>
                    )}
                    {groupe.map((d) => {
                      const cible = d.vers ? parId.get(d.vers) : undefined;
                      return (
                        <Fragment key={d.id}>
                        {d.manque ? (
                          <span className="panneau-chemin__vers panneau-chemin__vers--manque">
                            <span className="point-regarder" aria-hidden="true" />
                            {d.manque === "sans" ? t("sansDestination") : t("sceneSupprimee")}
                            {/* Le remède, là où le manque est dit : choisir la scène, ou tirer l'onglet dans le schéma */}
                            {d.manque === "sans" && construire.relierChoix && autres.length ? (
                              <span className="geste-chemin__liste panneau-chemin__relier">
                                <select
                                  className="pchamp"
                                  value=""
                                  aria-label={l.libelle.trim() ? t("panneau.relierLeChoix", { libelle: l.libelle.trim() }) : t("panneau.relierLaSuite")}
                                  title={t("panneau.tirerOnglet")}
                                  disabled={enLiaison !== null}
                                  onChange={(ev) => void lier(d, ev.target.value)}
                                >
                                  <option value="">{t("panneau.relierA")}</option>
                                  {autres.map((n) => (
                                    <option key={n.id} value={n.id}>
                                      {nomDeScene(t, n)}
                                    </option>
                                  ))}
                                </select>
                                <Icone nom="chevron-bas" />
                              </span>
                            ) : null}
                          </span>
                        ) : (
                          <span className="panneau-chemin__vers">
                            <Icone nom={d.ailleurs ? "sortie" : retours.has(d.id) ? "fleche-haut" : "fleche"} />
                            {/* Près d'un choix, le titre seul, comme dans la copie ; la référence en secours (décidé le 27 novembre 2026) */}
                            {d.ailleurs
                              ? [d.ailleurs.chapitre, d.ailleurs.reference ? t("sansTitreRef", { reference: d.ailleurs.reference }) : (d.ailleurs.titre ?? d.ailleurs.nom)].filter(Boolean).join(" · ")
                              : cible
                                ? (cible.titre ?? t("sansTitreRef", { reference: referenceScene(cible.reference) }))
                                : ""}
                          </span>
                        )}
                        </Fragment>
                      );
                    })}
                    {/* Un lien caché se retire depuis ses réglages, où se lit ce qu'il devient */}
                    {l.cache ? null : (
                      <button
                        type="button"
                        className="btn btn--discret panneau-chemin__retirer"
                        aria-label={l.libelle.trim() ? t("panneau.supprimerLeChoix", { libelle: l.libelle.trim() }) : t("panneau.supprimerLaSuite")}
                        title={t("panneau.supprimerCeChoix")}
                        disabled={enRetrait !== null}
                        aria-busy={enRetrait === l.id || undefined}
                        style={{ gridRow: `1 / span ${groupe.length + 1}` }}
                        onClick={() => void retirer(l)}
                      >
                        <Icone nom="corbeille" />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="panneau-chemin__aucun">{scene.fin ? t("panneau.finAucun") : t("panneau.aucun")}</p>
          )}
          {/* Plusieurs scènes d'un coup ne s'ajoutent que par l'IA (F03.1, F13.7) */}
          {onConstruireLaSuite && aides.proposer && !scene.fin ? (
            <button type="button" className="btn btn--petit btn--ia panneau-chemin__bloc" onClick={onConstruireLaSuite}>
              <Icone nom="ia" />
              {t("construireIa")}
            </button>
          ) : null}
        </section>
        <div className="panneau-chemin__champ">
          <label htmlFor={`${id}-consigne`}>
            {t("panneau.consigne")} <span className="facultatif">{t("panneau.facultative")}</span>
          </label>
          <ChampQuiGrandit
            id={`${id}-consigne`}
            className="pchamp"
            rows={3}
            value={consigne}
            maxLength={4000}
            onChange={(ev) => {
              setConsigne(ev.target.value);
              e.prevoir(() => construire.reglerScene(scene.id, { consigne: ev.target.value }), 700, "consigne");
            }}
            onBlur={() => void e.partir()}
          />
          {consigneIa.bouton}
          {consigneIa.proposition}
          {construire.deClasse ? (
            <ListeAModifier
              key={cleListe}
              depart={verification}
              cochees={scene.cochees ?? []}
              onChange={(liste) => {
                setVerification(liste);
                e.prevoir(() => construire.reglerScene(scene.id, { verification: liste }), 700, "verification");
              }}
            />
          ) : null}
        </div>
        {e.erreur ? (
          <p className="erreur" role="alert">
            {e.erreur}
          </p>
        ) : null}
      </div>

      <footer className="panneau-chemin__pied">
        <button type="button" className="btn btn--discret panneau-chemin__supprimer" onClick={() => void e.partir().then(() => construire.supprimerScene(scene.id))}>
          <Icone nom="corbeille" />
          {t("panneau.supprimerScene")}
        </button>
        <Link className="btn" href={scene.lien}>
          {t("ouvrir")}
          <Icone nom="fleche" />
        </Link>
      </footer>
    </aside>
  );
}
