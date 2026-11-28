"use client";

import { closestCenter, DndContext, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTranslations } from "next-intl";
import { Fragment, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Bulle } from "@/composants/Bulle";
import { Icone, type NomIcone } from "@/composants/Icone";
import { Prise, useCapteurs } from "@/composants/Tirer";
import { estAuto, estSuite, morceauxAccordes, morceauxDe, renvoisDe, tirerConstruction, nouvelId, type Choix, type Liaison, type Morceau } from "@/domaine/copie";
import { constructionsUtiles } from "@/domaine/preparation";
import { ECRITURES } from "@/langues/livre/ecriture";
import { scenesProposees } from "@/domaine/proposer";
import { referenceScene } from "@/domaine/recit";
import { cle } from "@/domaine/texte";
import { useCopie, type ApercuDeChoix, type SceneConnue, type SceneCreee, type Services } from "./contexte";
import { useLigneVisible } from "./FicheJeu";

/**
 * La fiche d'un choix, ouverte dans le panneau à droite du texte (F05.2 ; docs/design.md,
 * « Panneau des réglages ») : filet canard, celui de la décision. Elle sert à créer un choix
 * — « Ce que fait le lecteur », puis « Où mène ce choix ? » — et à régler un choix existant.
 */

type Issue = "existante" | "nouvelle";
export type Destination = { cible: string | null; creee?: SceneCreee };

/**
 * Le nom d'une destination tel qu'on le lit près d'un choix : le titre de la scène, sans sa
 * référence, que personne ne retient (décidé le 11 octobre 2026). Sans titre, la référence
 * sert de nom à l'adulte.
 */
export function nomDeDestination(s: SceneConnue | undefined, pourEleve: boolean): string {
  if (!s) return "";
  return s.titre ?? (pourEleve ? "scène sans titre" : `${referenceScene(s.reference)}, sans titre`);
}

/** `nomDeDestination` dans la langue de l'écran (F16, lot 2). */
export function useNomDeDestination(): (s: SceneConnue | undefined, pourEleve: boolean) => string {
  const t = useTranslations("blocs.destination");
  return useCallback(
    (s, pourEleve) => (!s ? "" : (s.titre ?? (pourEleve ? t("sceneSansTitre") : t("sansTitreReference", { reference: referenceScene(s.reference) })))),
    [t],
  );
}

/** Combien de scènes le libellé fait remonter au plus, dont combien d'un autre chapitre. */
const PROPOSEES_MAX = 5;
const D_AILLEURS_MAX = 3;

/**
 * « Où mène ce choix ? » (F05.2) : une scène existante ou une nouvelle scène, et rien d'autre
 * à l'écran que ce que l'issue choisie demande. La scène existante se retient d'un clic dans
 * la liste, ou aux flèches puis Entrée (F05-AC39) : les scènes du chapitre, celles qui
 * ressemblent au libellé en tête (F05-AC56) ; le filtre cherche dans tout le livre, et le
 * bouton des chapitres en ouvre un autre. « Décider plus tard » laisse le choix sans destination.
 */
export function ChoisirDestination({
  libelle, services, valider, actuelle, creer, focus, seulementExistante = false, differer, sansPlusTard = false, titreNouvelle, chapitreNouvelle, issueDeDepart,
}: {
  libelle: string; services: Services;
  valider: (destination: Destination) => void;
  actuelle?: string | null;
  /** Ce que dit le bouton d'une nouvelle scène : « Créer le choix et la scène » */
  creer?: string;
  focus?: boolean;
  /** Un lien caché ne mène qu'à une scène qui existe : ni « nouvelle scène » ni « plus tard » */
  seulementExistante?: boolean;
  /**
   * Une idée de choix (F13.3) : la nouvelle scène n'est créée qu'à l'ajout. Le titre et le
   * chapitre retenus sont rendus tels quels, sans rien créer.
   */
  differer?: (nouvelle: { titre: string; chapitreId: string }) => void;
  /** Sans « Décider plus tard » : une idée retenue a toujours une destination */
  sansPlusTard?: boolean;
  /** Le titre proposé pour une nouvelle scène, quand il n'est pas le libellé */
  titreNouvelle?: string;
  /** Le chapitre déjà retenu pour cette nouvelle scène, quand ce n'est pas celui de la scène */
  chapitreNouvelle?: string;
  /** L'issue ouverte d'abord : celle de la destination qu'on change */
  issueDeDepart?: Issue;
}) {
  const { livre, droits, lieu } = useCopie();
  const t = useTranslations("blocs");
  const adulte = droits.role === "adulte";
  const autres = useMemo(() => livre.scenes.filter((s) => s.id !== lieu.sceneId), [livre.scenes, lieu.sceneId]);
  // Sans autre scène à choisir, il ne reste qu'à en créer une
  const [issue, setIssue] = useState<Issue>(issueDeDepart ?? (seulementExistante || autres.length > 0 ? "existante" : "nouvelle"));
  const [demande, setDemande] = useState("");
  const [chapitre, setChapitre] = useState(lieu.chapitreId);
  const [surligne, setSurligne] = useState(0);
  const [extraits, setExtraits] = useState<Record<string, string>>({});
  const [titre, setTitre] = useState<string | null>(titreNouvelle ?? null);
  const [ou, setOu] = useState(chapitreNouvelle ?? lieu.chapitreId);
  const [ailleurs, setAilleurs] = useState(!!chapitreNouvelle && chapitreNouvelle !== lieu.chapitreId);
  const [attente, setAttente] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const champ = useRef<HTMLInputElement>(null);
  const champTitre = useRef<HTMLInputElement>(null);
  const lignes = useRef<HTMLUListElement>(null);
  const suivre = useLigneVisible(lignes, surligne);

  useEffect(() => {
    if (focus) (champ.current ?? champTitre.current)?.focus();
  }, [focus]);

  // Les textes se cherchent sur le serveur, après une courte pause ; les titres, sur place
  useEffect(() => {
    if (!services.chercher || demande.trim().length < 2) return;
    let actif = true;
    const minuteur = setTimeout(() => {
      void services.chercher!(demande).then((trouvees) => {
        if (actif) setExtraits(Object.fromEntries(trouvees.map((t) => [t.id, t.extrait])));
      });
    }, 300);
    return () => {
      actif = false;
      clearTimeout(minuteur);
    };
  }, [demande, services]);

  const mots = cle(demande).split(" ").filter(Boolean);
  // Sans filtre : d'abord les scènes qui ressemblent au libellé, du chapitre et, pour l'adulte,
  // de quelques autres ; puis le reste du chapitre. Un autre chapitre ouvert se lit tel quel
  const proposees = useMemo(() => {
    if (mots.length > 0 || chapitre !== lieu.chapitreId) return [];
    const trouvees = scenesProposees(libelle, autres);
    let ailleurs = 0;
    return trouvees.filter((s) => s.chapitreId === lieu.chapitreId || (ailleurs += 1) <= D_AILLEURS_MAX).slice(0, PROPOSEES_MAX);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autres, libelle, demande, chapitre, lieu.chapitreId]);
  const resultats = useMemo(() => {
    if (mots.length === 0) return [...proposees, ...autres.filter((s) => s.chapitreId === chapitre && !proposees.includes(s))];
    const parTexte = demande.trim().length >= 2 ? extraits : {};
    return autres.filter((s) => mots.every((m) => cle(`${referenceScene(s.reference)} ${s.titre ?? ""}`).includes(m)) || s.id in parTexte);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autres, proposees, demande, extraits, chapitre]);
  const choisie = resultats[Math.min(surligne, resultats.length - 1)];

  const creerLaScene = async () => {
    if (differer) {
      const propre = (titre ?? libelle).trim();
      if (propre) differer({ titre: propre, chapitreId: ou });
      return;
    }
    setAttente(true);
    setErreur(null);
    const fait = await services.creerScene(ou, (titre ?? libelle).trim());
    setAttente(false);
    if (!fait.ok) return setErreur(fait.erreur);
    valider({ cible: fait.scene.id, creee: fait.scene });
  };

  return (
    <fieldset className="cx-issues">
      <legend>{seulementExistante ? t("destination.ouMeneLeLien") : t("destination.ouMeneLeChoix")}</legend>
      {seulementExistante || autres.length === 0 ? null : (
        <div className="cx-seg cx-seg--deux" role="radiogroup" aria-label={t("destination.ouMeneLeChoix")}>
          {(
            [
              ["existante", t("destination.existante")],
              ["nouvelle", t("destination.nouvelle")],
            ] as [Issue, string][]
          ).map(([valeur, nom]) => (
            <label key={valeur}>
              <input type="radio" name="issue" checked={issue === valeur} onChange={() => setIssue(valeur)} />
              <span>{nom}</span>
            </label>
          ))}
        </div>
      )}

      {issue === "existante" ? (
        <>
          <label className="vh" htmlFor="cx-demande">
            {t("destination.chercher")}
          </label>
          <div className="cx-chercher">
          <input
            id="cx-demande"
            ref={champ}
            className="pchamp cx-demande"
            type="search"
            value={demande}
            autoComplete="off"
            placeholder={adulte ? t("destination.chercherLivre") : t("destination.chercherChapitreEleve")}
            onChange={(e) => {
              setDemande(e.target.value);
              setSurligne(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                suivre();
                setSurligne((n) => Math.min(n + 1, resultats.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                suivre();
                setSurligne((n) => Math.max(n - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                e.stopPropagation();
                if (choisie) valider({ cible: choisie.id });
              }
            }}
          />
          {/* Les autres chapitres, rangés par parties : pour l'adulte, qui peut seul créer un raccord (F06.1) */}
          {adulte && livre.chapitres.length > 1 ? (
            <span className={`cx-chapitres${chapitre === lieu.chapitreId ? "" : " est-ailleurs"}`} title={t("destination.autreChapitre")}>
              <Icone nom="cahier" />
              <select
                aria-label={t("destination.chapitre")}
                value={chapitre}
                onChange={(e) => {
                  setChapitre(e.target.value);
                  setDemande("");
                  setSurligne(0);
                }}
              >
                {[...new Set(livre.chapitres.map((c) => c.partie))].map((partie) => (
                  <optgroup key={partie} label={partie}>
                    {livre.chapitres.filter((c) => c.partie === partie).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.titre}
                        {c.id === lieu.chapitreId ? ` ${t("destination.ceChapitreEntre")}` : ""}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </span>
          ) : null}
          </div>
          {resultats.length === 0 ? (
            <p className="cx-aide">{mots.length ? t("destination.aucuneTrouvee") : chapitre === lieu.chapitreId ? t("destination.aucuneAutre") : t("destination.aucuneDansLeChapitre")}</p>
          ) : (
            <ul className="cx-liste" role="listbox" aria-label={t("destination.scenes")} ref={lignes}>
              {resultats.slice(0, 40).map((s, i) => (
                <Fragment key={s.id}>
                {/* Deux courts repères quand le libellé a fait remonter des scènes, ou qu'un autre chapitre est ouvert */}
                {mots.length === 0 && i === 0 && proposees.length > 0 ? <li role="presentation" className="cx-liste__groupe">{t("destination.proposees")}</li> : null}
                {mots.length === 0 && i === proposees.length && (proposees.length > 0 || chapitre !== lieu.chapitreId) ? (
                  <li role="presentation" className="cx-liste__groupe">
                    {chapitre === lieu.chapitreId ? t("destination.ceChapitre") : livre.chapitres.find((c) => c.id === chapitre)?.titre}
                  </li>
                ) : null}
                <li role="option" aria-selected={s.id === choisie?.id}>
                  <button type="button" tabIndex={-1} className={s.id === choisie?.id ? "est-choisie" : undefined} onClick={() => { setSurligne(i); valider({ cible: s.id }); }} onMouseEnter={() => setSurligne(i)}>
                    <span className="cx-liste__titre">
                      {s.titre ?? <span className="sans-consigne">{adulte ? t("destination.sansTitreReference", { reference: referenceScene(s.reference) }) : t("destination.sansTitre")}</span>}
                      {s.id === actuelle ? <small> · {t("destination.actuelle")}</small> : null}
                      {extraits[s.id] && mots.length ? <small className="cx-liste__extrait">{extraits[s.id]}</small> : null}
                      {/* Hors du chapitre : une flèche qui sort, et le nom du chapitre */}
                      {s.chapitreId === lieu.chapitreId ? null : (
                        <small className="cx-liste__ailleurs" title={t("destination.ailleurs", { titre: s.chapitre })}>
                          <Icone nom="sortie" />
                          {s.chapitre}
                        </small>
                      )}
                    </span>
                    <span className="cx-liste__ou">

                      {livre.numeros[s.id] ? <span className="cx-liste__n">{t("numero", { n: String(livre.numeros[s.id]) })}</span> : null}
                    </span>
                  </button>
                </li>
                </Fragment>
              ))}
            </ul>
          )}
        </>
      ) : (
        <div className="cx-nouvelle">
          <label className="champ champ--plein">
            <span>{t("destination.titreNouvelle")}</span>
            <input
              ref={champTitre}
              className="pchamp"
              type="text"
              maxLength={120}
              value={titre ?? libelle}
              onChange={(e) => setTitre(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                e.preventDefault();
                e.stopPropagation();
                void creerLaScene();
              }}
            />
          </label>
          {/* Un raccord vers un autre chapitre est l'exception : il ne se montre que demandé (F06.1) */}
          {adulte && livre.chapitres.length > 1 && ailleurs ? (
            <label className="champ champ--plein">
              <span>{t("destination.dansLeChapitre")}</span>
              <select className="pchamp" value={ou} onChange={(e) => setOu(e.target.value)}>
                {livre.chapitres.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.titre}
                    {c.id === lieu.chapitreId ? ` ${t("destination.ceChapitreEntre")}` : ""}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          <p className="cx__cmd">
            <button type="button" className="btn btn--primaire" disabled={attente} aria-busy={attente || undefined} onClick={() => void creerLaScene()}>
              {creer ?? t("destination.creerLaScene")}
            </button>
            {adulte && livre.chapitres.length > 1 && !ailleurs ? (
              <button type="button" className="lien cx-discret" onClick={() => setAilleurs(true)}>
                {t("destination.dansUnAutre")}
              </button>
            ) : null}
          </p>
        </div>
      )}
      {erreur ? (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      ) : null}
      {seulementExistante || sansPlusTard ? null : (
        <p className="cx-autre">
          <button type="button" className="lien cx-discret" onClick={() => valider({ cible: null })}>
            {t("destination.plusTard")}
          </button>
        </p>
      )}
    </fieldset>
  );
}

function Cadre({ titre, icone = "choix", onFermer, children, pied }: { titre: string; icone?: NomIcone; onFermer: () => void; children: ReactNode; pied?: ReactNode }) {
  const t = useTranslations("blocs");
  return (
    <section
      className="cx"
      aria-label={titre}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.preventDefault();
        e.stopPropagation();
        onFermer();
      }}
    >
      <header className="cx__tete">
        <Icone nom={icone} />
        <h3>{titre}</h3>
        <button type="button" className="btn btn--discret cx__fermer" onClick={onFermer} aria-label={t("fermerLaFiche")}>
          <Icone nom="fermer" />
        </button>
      </header>
      <div className="cx__corps">{children}</div>
      {pied ? <footer className="cx__pied">{pied}</footer> : null}
    </section>
  );
}

/**
 * Créer un choix : une seule question d'abord, « Ce que fait le lecteur » ; la destination se
 * demande dès qu'il y a un libellé. La phrase se compose pendant la saisie, à sa place dans le
 * texte. Le lien caché, rare, est un lien discret au bas de la fiche, pour l'adulte seul (F05-AC27).
 */
export function FicheNouveauChoix({
  services, onCreer, onCreerLiaison, onApercu, onFermer,
}: {
  services: Services; onCreer: (choix: Choix, creee?: SceneCreee) => void;
  /** Créer une liaison cachée, son numéro déjà fixé (F05.1) */
  onCreerLiaison: (liaison: Liaison, numero: number | null) => void;
  /** Ce que la copie montre dans le texte ; rien pour un lien caché, qui n'y ajoute pas de phrase */
  onApercu: (apercu: ApercuDeChoix | null) => void;
  onFermer: () => void;
}) {
  const { livre, droits, pourEleve } = useCopie();
  const t = useTranslations("blocs");
  const idLibelle = useId();
  const [forme, setForme] = useState<"phrase" | "cache">("phrase");
  const [libelle, setLibelle] = useState("");
  const [construction] = useState(() => tirerConstruction(constructionsUtiles(livre.formule, livre.constructions, livre.langue)));
  const champ = useRef<HTMLInputElement>(null);
  const [versDestination, setVersDestination] = useState(false);
  // « Juste la suite → » : un choix sans action, « Rends-toi au 12. » (F05-AC59)
  const [suite, setSuite] = useState(false);
  const propre = libelle.trim();
  useEffect(() => {
    if (forme === "phrase") champ.current?.focus();
  }, [forme]);
  useEffect(() => {
    onApercu(forme === "cache" ? null : { libelle: propre, construction, suite });
  }, [onApercu, forme, propre, construction, suite]);
  useEffect(() => () => onApercu(null), [onApercu]);

  if (forme === "cache") {
    return (
      <Cadre titre={t("nouveauChoix.titreLienCache")} icone="cle" onFermer={onFermer}>
        <CreerLienCache services={services} onCreer={onCreerLiaison} />
        <p className="cx-autre">
          <button type="button" className="lien cx-discret" onClick={() => setForme("phrase")}>
            {t("nouveauChoix.retour")}
          </button>
        </p>
      </Cadre>
    );
  }
  return (
    <Cadre titre={t("nouveauChoix.titre")} onFermer={onFermer}>
      <div className="champ champ--plein">
        <span className="cx-question">
          <label htmlFor={idLibelle}>{t("ceQueFaitLeLecteur")}</label>
          <Bulle question={t("nouveauChoix.question")}>{pourEleve ? t("nouveauChoix.reponseEleve") : t("nouveauChoix.reponse")}</Bulle>
        </span>
        <input
          id={idLibelle}
          ref={champ}
          className="pchamp"
          type="text"
          maxLength={200}
          value={libelle}
          placeholder={suite ? t("nouveauChoix.aucuneAction") : t("nouveauChoix.exemple", { exemple: ECRITURES[livre.langue].exemples.attente })}
          onChange={(e) => setLibelle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            e.stopPropagation();
            if (propre || suite) setVersDestination(true);
          }}
        />
      </div>
      {/* Le lecteur continue, sans rien décider : la phrase sera le renvoi seul (F05.2, « la suite ») */}
      {propre || suite ? null : (
        <p className="cx-suite">
          <button
            type="button"
            className="btn btn--petit"
            onClick={() => {
              setSuite(true);
              setVersDestination(true);
            }}
          >
            {t("nouveauChoix.justeLaSuite")}
          </button>
        </p>
      )}
      {propre || suite ? (
        <ChoisirDestination
          key={String(versDestination)}
          libelle={libelle}
          services={services}
          focus={versDestination}
          creer={propre ? t("nouveauChoix.creerChoixEtScene") : t("nouveauChoix.creerSuiteEtScene")}
          valider={({ cible, creee }) => onCreer({ type: "choix", id: nouvelId(), auto: true, libelle: propre, construction, cible, children: [{ text: "" }] }, creee)}
        />
      ) : null}
      {droits.role === "adulte" && services.fixerNumero ? (
        <p className="cx-autre">
          <button type="button" className="lien cx-discret" onClick={() => setForme("cache")}>
            <Icone nom="cle" />
            {t("nouveauChoix.lienCache")}
          </button>
          <Bulle question={t("nouveauChoix.lienCacheQuestion")}>{t("nouveauChoix.lienCacheReponse")}</Bulle>
        </p>
      ) : null}
    </Cadre>
  );
}

/**
 * Créer une liaison cachée (F05.1) : la scène où mène l'énigme, puis le numéro qu'elle doit
 * garder — celui qu'elle porte, ou celui que donne l'énigme. Rien ne s'ajoute au récit.
 */
function CreerLienCache({ services, onCreer }: { services: Services; onCreer: (liaison: Liaison, numero: number | null) => void }) {
  const { livre } = useCopie();
  const t = useTranslations("blocs");
  const nommer = useNomDeDestination();
  const [cible, setCible] = useState<string | null>(null);
  const [lu, setLu] = useState<{ pour: string; numero: number | null; total: number } | null>(null);
  const [saisie, setSaisie] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [attente, setAttente] = useState(false);
  const scene = livre.scenes.find((s) => s.id === cible);
  const nom = nommer(scene, false);
  const estDepart = cible !== null && cible === livre.depart;
  const dejaFixe = cible ? livre.fixes[cible] : undefined;

  useEffect(() => {
    if (!cible || !services.numeroDe) return;
    let actif = true;
    void services.numeroDe(cible).then((fait) => {
      if (!actif) return;
      if (fait.ok) setLu({ pour: cible, numero: fait.numero, total: fait.total });
      else setErreur(fait.erreur);
    });
    return () => {
      actif = false;
    };
  }, [cible, services]);

  if (!cible) {
    return (
      <>
        <ChoisirDestination libelle="" services={services} seulementExistante focus valider={({ cible: choisie }) => setCible(choisie)} />
      </>
    );
  }
  const numero = lu?.pour === cible ? lu.numero : null;
  const voulu = Number.parseInt(saisie, 10);
  const creer = async (n: number | null) => {
    setAttente(true);
    setErreur(null);
    const fait = await services.fixerNumero!(cible, n);
    setAttente(false);
    if (!fait.ok) return setErreur(fait.erreur);
    onCreer({ type: "liaison", id: nouvelId(), cible, children: [{ text: "" }] }, fait.numero);
  };
  return (
    <div className="cx-numero">
      <p className="cx-titre">{t("lienCache.titre")}</p>
      {lu?.pour !== cible && !erreur ? <p role="status">{t("lienCache.instant")}</p> : null}
      {lu?.pour === cible ? (
        <>
          <p>
            {numero ? t("lienCache.porte", { nom, numero: String(numero) }) : t("lienCache.sansNumero", { nom })}{" "}
            {estDepart ? t("lienCache.depart") : dejaFixe ? t("lienCache.dejaFixe") : numero ? t("lienCache.seraFixe") : ""}
          </p>
          <p className="cx__cmd">
            <button type="button" className="btn btn--primaire" disabled={attente} aria-busy={attente || undefined} onClick={() => void creer(null)}>
              {t("lienCache.creer")}
            </button>
            <button type="button" className="lien" onClick={() => { setCible(null); setErreur(null); setSaisie(""); }}>
              {t("lienCache.changer")}
            </button>
          </p>
          {estDepart ? null : (
            <form
              className="fiche-numero__autre"
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (Number.isInteger(voulu) && voulu >= 1) void creer(voulu);
              }}
            >
              <label className="champ">
                <span>{t("lienCache.autreNumero")}</span>
                <input className="pchamp" type="text" inputMode="numeric" pattern="[0-9]*" maxLength={4} value={saisie} onChange={(e) => setSaisie(e.target.value.replace(/\D/g, ""))} />
              </label>
              <button type="submit" className="btn" disabled={attente || !Number.isInteger(voulu) || voulu < 1}>
                {t("lienCache.creerAvecCeNumero")}
              </button>
            </form>
          )}
          {Number.isInteger(voulu) && voulu > lu.total ? (
            <p className="cx-note cx-note--avert">
              <Icone nom="alerte" />
              <span>{t("lienCache.tropGrand", { total: lu.total, nombre: String(lu.total), voulu: String(voulu) })}</span>
            </p>
          ) : null}
        </>
      ) : null}
      {erreur ? (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      ) : null}
    </div>
  );
}

export type GestesDeChoix = {
  /** Change des propriétés du bloc, en un seul geste annulable */
  regler: (valeurs: Record<string, unknown>) => void;
  reglerRenvoi: (renvoi: string, valeurs: Record<string, unknown>) => void;
  /** Écrire la phrase : le texte autour de ses numéros. Une phrase automatique devient une phrase modifiée */
  ecrire: (textes: string[]) => void;
  /** La flèche ronde : une autre tournure pour une phrase automatique ; pour une phrase modifiée, le retour à l'automatique */
  automatiser: () => void;
  /** Une destination de plus : son numéro s'ajoute à la fin de la phrase */
  ajouterDestination: (destination: Destination) => void;
  retirerRenvoi: (renvoi: string) => void;
  /** Les destinations dans un nouvel ordre : les numéros de la phrase, de gauche à droite, les prennent une à une */
  ordonner: (cibles: (string | null)[]) => void;
  supprimer: () => void;
  /** « Cacher ce choix (énigme) » : la phrase part, le lien reste, le numéro est fixé. Adulte seul (F05-AC26) */
  cacher?: () => void;
};

/** Le texte d'un champ où l'on écrit : sans retour à la ligne ni espace insécable posée par le navigateur. */
const lu = (el: Element): string => (el.textContent ?? "").replace(/[\n\r ]/g, " ");

/**
 * La phrase d'un choix, écrite dans le panneau (F05.2, 11 octobre 2026) : du texte autour de
 * ses numéros, qui sont d'un seul bloc et ne s'effacent pas d'ici — une destination se retire
 * dans la liste. Ce qu'on tape se lit aussitôt dans le texte de la scène.
 */
function ChampDePhrase({
  bloc, survol, lecture, onEcrire,
}: { bloc: Choix; survol: string | null; lecture?: boolean; onEcrire: (textes: string[]) => void }) {
  const { livre } = useCopie();
  const t = useTranslations("blocs.reglages");
  const boite = useRef<HTMLDivElement>(null);
  // Le texte, puis un numéro, puis le texte… : toujours un texte de plus que de numéros
  const { textes, puces, accordes } = useMemo(() => {
    const decouper = (morceaux: Morceau[]) => {
      const t: string[] = [""];
      const p: Exclude<Morceau, { texte: string }>[] = [];
      for (const m of morceaux) {
        if ("texte" in m) t[t.length - 1] += m.texte;
        else {
          p.push(m);
          t.push("");
        }
      }
      return { t, p };
    };
    // Hors de la frappe, le texte se lit accordé à ses numéros (« vai all’11 », F16-AC10)
    const numero = (cible: string | null) => (cible && livre.numeros[cible] ? String(livre.numeros[cible]) : "");
    const { t, p } = decouper(morceauxDe(bloc, livre));
    return { textes: t, puces: p, accordes: decouper(morceauxAccordes(bloc, livre, numero)).t };
  }, [bloc, livre]);
  const champs = (): HTMLElement[] => [...(boite.current?.querySelectorAll<HTMLElement>("[data-texte]") ?? [])];

  // Le texte ne se réécrit à l'écran que s'il a changé ailleurs : le curseur de qui tape ne bouge pas
  useLayoutEffect(() => {
    champs().forEach((c, k) => {
      const dit = lu(c);
      const accorde = accordes[k] ?? "";
      if (dit !== accorde && !(document.activeElement === c && dit === (textes[k] ?? ""))) c.textContent = accorde;
    });
  });

  const poser = (champ: HTMLElement | undefined, fin: boolean) => {
    if (!champ) return;
    champ.focus();
    const selection = window.getSelection();
    const plage = document.createRange();
    plage.selectNodeContents(champ);
    plage.collapse(!fin);
    selection?.removeAllRanges();
    selection?.addRange(plage);
  };
  const dire = () => {
    const suite = champs().map(lu);
    if (suite.some((t, k) => t !== textes[k])) onEcrire(suite);
  };

  return (
    <div
      className={`cx-phrase${lecture ? " cx-phrase--lue" : ""}`}
      ref={boite}
      role="group"
      aria-label={t("laPhrase")}
      lang={livre.langue}
      // Un clic à côté du texte pose le curseur à la fin de la phrase
      onMouseDown={(ev) => {
        if (ev.target !== ev.currentTarget || lecture) return;
        ev.preventDefault();
        const tous = champs();
        poser(tous[tous.length - 1], true);
      }}
    >
      {textes.map((_, k) => (
        <Fragment key={k}>
          <span
            data-texte={k}
            className={`cx-phrase__texte recit${/[’']$/.test(accordes[k] ?? "") ? " phrase-elision" : ""}`}
            role="textbox"
            aria-label={textes.length > 1 ? t("laPhrasePartie", { k: k + 1, n: textes.length }) : t("laPhrase")}
            contentEditable={!lecture}
            suppressContentEditableWarning
            spellCheck
            onInput={dire}
            onKeyDown={(ev) => {
              const selection = window.getSelection();
              const tous = champs();
              const debut = !!selection && selection.isCollapsed && selection.anchorOffset === 0 && (selection.anchorNode === ev.currentTarget || selection.anchorNode === ev.currentTarget.firstChild);
              const longueur = lu(ev.currentTarget).length;
              const bout = !!selection && selection.isCollapsed && (longueur === 0 || (selection.anchorNode !== ev.currentTarget && selection.anchorOffset === (selection.anchorNode?.textContent ?? "").length && selection.anchorNode === ev.currentTarget.lastChild));
              // Une seule ligne ; ni gras ni italique dans une phrase de choix
              if (ev.key === "Enter" || ((ev.metaKey || ev.ctrlKey) && ["b", "i", "u"].includes(ev.key.toLowerCase()))) return ev.preventDefault();
              // Les flèches passent d'un texte à l'autre par-dessus le numéro, qui ne s'efface pas d'ici
              if ((ev.key === "ArrowLeft" || ev.key === "Backspace") && debut && (longueur === 0 || selection?.anchorOffset === 0) && k > 0) {
                ev.preventDefault();
                poser(tous[k - 1], true);
              } else if ((ev.key === "ArrowRight" || ev.key === "Delete") && bout && k < tous.length - 1) {
                ev.preventDefault();
                poser(tous[k + 1], false);
              }
            }}
            onPaste={(ev) => {
              // Du texte simple, sur une ligne
              ev.preventDefault();
              const colle = ev.clipboardData.getData("text/plain").replace(/\s+/g, " ");
              const selection = window.getSelection();
              if (!colle || !selection?.rangeCount) return;
              selection.deleteFromDocument();
              selection.getRangeAt(0).insertNode(document.createTextNode(colle));
              selection.collapseToEnd();
              ev.currentTarget.normalize();
              dire();
            }}
            onDrop={(ev) => ev.preventDefault()}
          />
          {k < puces.length ? (
            "image" in puces[k] ? (
              // eslint-disable-next-line @next/next/no-img-element -- servie par l'application, qui vérifie qui peut la voir
              <img className="symbole" src={`/images/${(puces[k] as { image: string }).image}?v=1`} alt={(puces[k] as { alt?: string }).alt ?? ""} draggable={false} />
            ) : (
              <NumeroDePhrase renvoi={puces[k] as { renvoi: string; cible: string | null }} survole={survol === (puces[k] as { renvoi: string }).renvoi} />
            )
          ) : null}
        </Fragment>
      ))}
    </div>
  );
}

function NumeroDePhrase({ renvoi, survole }: { renvoi: { renvoi: string; cible: string | null }; survole: boolean }) {
  const { livre } = useCopie();
  const t = useTranslations("blocs.reglages");
  const n = renvoi.cible ? livre.numeros[renvoi.cible] : undefined;
  return (
    <span className={`renvoi-copie${n ? "" : " renvoi-copie--vide"}${survole ? " est-survole" : ""}`} contentEditable={false} aria-label={n ? t("numeroDeLaPhrase", { n: String(n) }) : t("numeroAVenir")} role="img">
      {n ?? null}
    </span>
  );
}

/** Une destination dans la liste : son numéro, son nom sur une ligne, ses commandes dessous. */
function LigneDeDestination({
  renvoi, plusieurs, nom, ouverte, onSurvol, onChanger, onRetirer,
}: {
  renvoi: { id: string; cible: string | null }; plusieurs: boolean; nom: ReactNode; ouverte: boolean;
  onSurvol: (id: string | null) => void; onChanger: () => void; onRetirer: () => void;
}) {
  const { livre } = useCopie();
  const t = useTranslations("blocs");
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: renvoi.id, disabled: !plusieurs });
  return (
    <li
      ref={setNodeRef}
      className={`cx-dest${isDragging ? " est-tiree" : ""}`}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      onMouseEnter={() => onSurvol(renvoi.id)}
      onMouseLeave={() => onSurvol(null)}
    >
      {plusieurs ? <Prise nom={t("reglages.cetteDestination")} ref={setActivatorNodeRef} {...attributes} {...listeners} /> : null}
      <span className="cx-dest__n">{renvoi.cible && livre.numeros[renvoi.cible] ? t("numero", { n: String(livre.numeros[renvoi.cible]) }) : t("numeroAVenir")}</span>
      <span className="cx-dest__nom">{nom}</span>
      <span className="cx-dest__cmd">
        <button type="button" className="btn btn--petit" aria-expanded={ouverte} onClick={onChanger}>
          {renvoi.cible ? t("reglages.changer") : t("reglages.choisir")}
        </button>
        {plusieurs ? (
          <button type="button" className="btn btn--petit" onClick={onRetirer}>
            {t("reglages.retirer")}
          </button>
        ) : null}
      </span>
    </li>
  );
}

/**
 * Les réglages d'un choix : ce que fait le lecteur, ses destinations, sa phrase. Tout se lit
 * et s'écrit ici ; la phrase du texte suit.
 */
export function FicheReglagesChoix({
  bloc, services, gestes, auClavier, onFermer,
}: {
  bloc: Choix; services: Services; gestes: GestesDeChoix;
  /** Ouverte au clavier : elle prend le curseur, pour se régler et se refermer sans souris (F05-AC39) */
  auClavier?: boolean;
  onFermer: () => void;
}) {
  const { livre, pourEleve } = useCopie();
  const t = useTranslations("blocs");
  const nommerLaScene = useNomDeDestination();
  const idLibelle = useId();
  const auto = estAuto(bloc);
  const renvois = renvoisDe(bloc);
  const plusieurs = renvois.length > 1;
  const [libelle, setLibelle] = useState(bloc.libelle);
  // « Changer… » : la destination d'un renvoi ; « + » : une destination de plus
  const [change, setChange] = useState<string | "nouvelle" | null>(null);
  const [survol, setSurvol] = useState<string | null>(null);
  const utiles = constructionsUtiles(livre.formule, livre.constructions, livre.langue);
  const champ = useRef<HTMLInputElement>(null);
  const capteurs = useCapteurs();
  useEffect(() => {
    if (auClavier) champ.current?.focus();
  }, [auClavier]);
  const scene = (id: string | null) => livre.scenes.find((s) => s.id === id);
  const nommer = (cible: string | null): ReactNode =>
    cible === null ? (
      <span className="copie__dest-vide">
        <span className="point-regarder" aria-hidden="true" />
        {t("reglages.sansDestination")}
      </span>
    ) : scene(cible) ? (
      nommerLaScene(scene(cible), pourEleve)
    ) : (
      `${t("reglages.autreChapitre")}${livre.ailleurs[cible] ? ` · ${livre.ailleurs[cible]}` : ""}`
    );
  // Effacer l'action fait du choix une suite, en écrire une en fait un choix (F05-AC62) ; une phrase à
  // plusieurs destinations garde la sienne, qui la nomme dans les chemins
  const suite = estSuite(bloc);
  const validerLibelle = () => {
    const propre = libelle.trim();
    if (propre !== bloc.libelle && (propre || !plusieurs)) gestes.regler({ libelle: propre });
    else setLibelle(bloc.libelle);
  };
  // La flèche ronde : une autre tournure, ou le retour à l'automatique ; rien à faire avec plusieurs
  // destinations, ni sur une suite automatique, qui n'a qu'une forme (F05-AC63)
  const refaire = auto ? (utiles.length > 1 && !suite ? t("reglages.autreTournure") : null) : plusieurs ? null : t("reglages.remettre");
  const deplacer = ({ active, over }: DragEndEvent) => {
    const [de, vers] = [renvois.findIndex((r) => r.id === active.id), renvois.findIndex((r) => r.id === over?.id)];
    if (de === -1 || vers === -1 || de === vers) return;
    gestes.ordonner(arrayMove(renvois, de, vers).map((r) => r.cible));
  };

  return (
    <Cadre
      titre={suite ? t("reglages.titreSuite") : t("reglages.titreChoix")}
      onFermer={onFermer}
      pied={
        <>
          {gestes.cacher && renvois.length === 1 && renvois[0].cible ? (
            <button type="button" className="lien cx-discret" onClick={gestes.cacher}>
              <Icone nom="cle" />
              {t("reglages.cacher")}
            </button>
          ) : null}
          <button type="button" className="btn btn--danger btn--petit cx__suppr" onClick={gestes.supprimer}>
            <Icone nom="corbeille" />
            {suite ? t("reglages.supprimerSuite") : t("reglages.supprimerChoix")}
          </button>
        </>
      }
    >
      <div className="champ champ--plein">
        <span className="cx-question">
          <label htmlFor={idLibelle}>{t("ceQueFaitLeLecteur")}</label>
          {auto ? null : <Bulle question={t("reglages.libelleQuestion")}>{t("reglages.libelleReponse")}</Bulle>}
        </span>
        <input
          id={idLibelle}
          ref={champ}
          className="pchamp"
          type="text"
          maxLength={200}
          value={libelle}
          placeholder={plusieurs ? undefined : t("reglages.aucuneAction")}
          onChange={(e) => setLibelle(e.target.value)}
          onBlur={validerLibelle}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            e.stopPropagation();
            validerLibelle();
          }}
        />
      </div>

      <div
        className="cx-dests"
        // Échap referme d'abord la liste des scènes ouverte par « Changer… » ou « + », et rend la main à son bouton ;
        // un second Échap ferme la fiche (ou, dans « Chemins », ramène à la scène)
        onKeyDown={(e) => {
          if (e.key !== "Escape" || !change || e.defaultPrevented) return;
          e.preventDefault();
          e.stopPropagation();
          const bouton = e.currentTarget.querySelector<HTMLButtonElement>("button[aria-expanded='true']");
          setChange(null);
          bouton?.focus();
        }}
      >
        <p className="cx-titre cx-entete">
          {plusieurs ? t("reglages.destinations") : t("reglages.destination")}
          {/* Une suite mène à une scène : qui veut deux destinations écrit d'abord une action (F05-AC64) */}
          {suite ? null : (
            <button
              type="button"
              className="cx-rond"
              aria-label={t("reglages.ajouterDestination")}
              title={t("reglages.ajouterDestination")}
              aria-expanded={change === "nouvelle"}
              onClick={() => setChange(change === "nouvelle" ? null : "nouvelle")}
            >
              <Icone nom="plus" />
            </button>
          )}
        </p>
        <DndContext sensors={capteurs} collisionDetection={closestCenter} onDragEnd={deplacer}>
          <SortableContext items={renvois.map((r) => r.id)} strategy={verticalListSortingStrategy}>
            <ul>
              {renvois.map((r) => (
                <LigneDeDestination
                  key={r.id}
                  renvoi={r}
                  plusieurs={plusieurs}
                  nom={nommer(r.cible)}
                  ouverte={change === r.id}
                  onSurvol={setSurvol}
                  onChanger={() => setChange(change === r.id ? null : r.id)}
                  onRetirer={() => {
                    setChange(null);
                    gestes.retirerRenvoi(r.id);
                  }}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
        {change ? (
          <ChoisirDestination
            key={change}
            libelle={bloc.libelle}
            services={services}
            focus
            actuelle={change === "nouvelle" ? undefined : renvois.find((r) => r.id === change)?.cible}
            creer={change === "nouvelle" ? t("reglages.creerEtAjouter") : t("reglages.creerEtMener")}
            valider={(destination) => {
              if (change === "nouvelle") gestes.ajouterDestination(destination);
              else if (auto) gestes.regler({ cible: destination.cible });
              else gestes.reglerRenvoi(change, { cible: destination.cible });
              setChange(null);
            }}
          />
        ) : null}
      </div>

      <div className="cx-forme">
        <p className="cx-titre cx-entete">
          <span className="cx-question">
            {t("reglages.laPhrase")}
            <Bulle question={t("reglages.phraseQuestion")}>{pourEleve ? t("reglages.phraseReponseEleve") : t("reglages.phraseReponse")}</Bulle>
            {auto ? null : <span className="cx-etat">{t("reglages.modifiee")}</span>}
          </span>
          <button type="button" className="cx-rond" disabled={!refaire} aria-label={refaire ?? t("reglages.phraseAutomatique")} title={refaire ?? (plusieurs ? t("reglages.aLaMain") : undefined)} onClick={gestes.automatiser}>
            <Icone nom="refaire" />
          </button>
        </p>
        <ChampDePhrase bloc={bloc} survol={survol} onEcrire={gestes.ecrire} />
      </div>
    </Cadre>
  );
}

// Ces trois règles sont celles du texte : la copie et « Chemins » modifient un choix de la même façon
export { enPersonnalisee, nouveauRenvoi, seulRenvoi } from "@/domaine/copie";
