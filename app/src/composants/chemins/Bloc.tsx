"use client";

import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, type KeyboardEvent as ToucheReact, type ReactNode } from "react";
import { closestCenter, DndContext, type DragEndEvent } from "@dnd-kit/core";
import { rectSortingStrategy, SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS as CSSDuTire } from "@dnd-kit/utilities";
import {
  BLOC, estNouvelle, ordonnerLesChoix, retirerChoix, retirerScene,
  type ChoixPropose, type Proposition, type ReglagesBloc, type SceneProposee,
} from "@/domaine/bloc-de-scenes";
import type { Chemins } from "@/domaine/chemins";
import { LIBELLE_MAX } from "@/domaine/copie";
import type { ReponseBloc } from "@/serveur/bloc-de-scenes";
import { ChampQuiGrandit } from "../ChampQuiGrandit";
import { Icone } from "../Icone";
import { useMessage } from "../Messages";
import { appelerUneAide } from "../PlusDEtoiles";
import { ListeAModifier } from "../verification/Liste";
import { Prise, useAnnoncesDuTirer, useCapteurs } from "../Tirer";
import { nomDeScene } from "./Construire";

/**
 * Le bloc de scènes (F13.7), dans le panneau à droite de « Chemins » : la demande, écrite ou
 * dictée ; la proposition de l'IA, dessinée en pointillé sur le schéma et retouchable ici, en
 * arbre ; puis « Ajouter 4 scènes et 3 choix ». Rien n'existe dans le projet avant ce geste.
 */

type Resultat = { ok: true } | { ok: false; erreur: string };

/** Ce que la page offre au bloc ; absent, ou les aides éteintes, aucun ✦ ne se montre (F13-AC42). */
export type ServicesDuBloc = {
  chapitreId: string;
  /** Les scènes du chapitre aujourd'hui, pour la ligne du total */
  nombreDeScenes: number;
  reglages: ReglagesBloc;
  regler: (r: ReglagesBloc) => Promise<Resultat>;
  /** L'ajout d'un seul tenant ; la page dit le résultat avec « Annuler » ; rend les nouvelles scènes */
  ajouter: (p: Proposition, prendreConsigne: boolean) => Promise<({ ok: true; scenes: string[] }) | { ok: false; erreur: string }>;
  /** Arrivé d'un chapitre vide par « ✦ Construire avec l'IA » : le panneau s'ouvre d'office */
  auDepart?: boolean;
  /** Le panneau refermé dans un chapitre toujours vide : on revient à son invitation */
  quitter?: () => void;
};

/** L'état du bloc d'un chapitre : gardé tant que la page reste ouverte (F13.7), même en passant par « Scènes ». */
export type EtatDuBloc = {
  ouvert: boolean;
  origine: string | null;
  demande: string;
  proposition: Proposition | null;
  /** La demande qui a donné la proposition : la changer propose de redessiner */
  demandee: string;
  prendre: boolean;
  /** Les réponses de l'adulte aux questions de l'IA, par question (F13-AC36) */
  reponses: Record<string, string>;
  /** Ce qu'il a précisé, pris en compte par la proposition à l'écran */
  precisees?: { question: string; reponse: string }[];
  /** « ✦ Affiner » ouvert (F13-AC44), et ce qu'il y écrit : ce qui ne va pas, ou ce qu'il veut en plus */
  affiner?: boolean;
  precision?: string;
  /** Le nombre de propositions reçues de l'IA : chacune redessine les fiches, listes de vérification comprises */
  tour?: number;
  /** Les scènes que l'ajout vient de créer, attendues dans le chapitre : gardées ici, et non dans le schéma, qui se
   *  remonte quand un chapitre vide reçoit ses premières scènes (la proposition restait dessinée à côté d'elles) */
  ajoutees?: string[];
};
const memoire = new Map<string, EtatDuBloc>();
const FERME: EtatDuBloc = { ouvert: false, origine: null, demande: "", proposition: null, demandee: "", prendre: false, reponses: {} };

export function useEtatDuBloc(chapitreId: string | undefined, auDepart: boolean) {
  const [etat, setEtatLocal] = useState<EtatDuBloc>(() => {
    const garde = chapitreId ? memoire.get(chapitreId) : undefined;
    return auDepart ? { ...(garde ?? FERME), ouvert: true } : (garde ?? FERME);
  });
  const setEtat = (suite: EtatDuBloc | ((avant: EtatDuBloc) => EtatDuBloc)) =>
    setEtatLocal((avant) => {
      const e = typeof suite === "function" ? suite(avant) : suite;
      if (chapitreId) memoire.set(chapitreId, e);
      return e;
    });
  return [etat, setEtat] as const;
}

/** `messages` : ce qu'on dit, dans la langue de l'écran, quand la demande n'aboutit pas */
async function demanderLeBloc(corps: Record<string, unknown>, messages: { reconnecter: string; pasDeReponse: string }): Promise<ReponseBloc> {
  try {
    const r = await appelerUneAide("/ia/bloc-de-scenes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) });
    if (r.status === 401) return { ok: false, message: messages.reconnecter };
    return (await r.json()) as ReponseBloc;
  } catch {
    return { ok: false, message: messages.pasDeReponse };
  }
}

type Traduire = ReturnType<typeof useTranslations<"chemins">>;
/** L'exemple du champ vide (F13.7) : un des trois, tiré au hasard ; leurs mots sont dans le catalogue (`EXEMPLES` en français) */
const EXEMPLES_DU_CHAMP = ["foret", "pont", "tour"] as const;
/** « 4 scènes et 3 choix », « 2 choix », « 1 scène » ; `virgule` : « 4 scènes, 3 choix », avant « et 1 consigne » (F13-AC34, AC35). */
function ceQuiSAjouteDit(t: Traduire, p: { scenes: readonly unknown[]; choix: readonly unknown[] }, virgule = false): string {
  const s = p.scenes.length;
  const c = p.choix.length;
  const scenes = t("bloc.scenes", { n: s });
  const choix = t("bloc.nChoix", { n: c });
  return s && c ? t(virgule ? "bloc.scenesChoix" : "bloc.scenesEtChoix", { scenes, lesChoix: choix }) : s ? scenes : choix;
}


export function PanneauDuBloc({
  etat, setEtat, chemins, services, deClasse, ouverte, onOuvrir, onFermer,
}: {
  etat: EtatDuBloc;
  setEtat: (suite: (avant: EtatDuBloc) => EtatDuBloc) => void;
  chemins: Chemins;
  services: ServicesDuBloc;
  deClasse: boolean;
  /** La scène proposée qu'on vient de cliquer sur le schéma : sa ligne s'ouvre ici */
  ouverte: string | null;
  onOuvrir: (cle: string | null) => void;
  onFermer: () => void;
}) {
  const t = useTranslations("chemins");
  const tm = useTranslations("metier");
  const messagesIa = { reconnecter: tm("ia.reconnecter"), pasDeReponse: tm("ia.pasDeReponse") };
  const id = useId();
  const dire = useMessage();
  const [attente, setAttente] = useState<"proposer" | "ajouter" | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [reglages, setReglages] = useState(services.reglages);
  const [voirReglages, setVoirReglages] = useState(false);
  const corps = useRef<HTMLDivElement>(null);
  // L'exemple du champ vide change d'une ouverture à l'autre : trois chemins, des chemins qui se rejoignent, une fin
  const [exemple] = useState(() => EXEMPLES_DU_CHAMP[Math.floor(Math.random() * EXEMPLES_DU_CHAMP.length)]);
  const p = etat.proposition;
  const origine = etat.origine ? chemins.noeuds.find((n) => n.id === etat.origine) : undefined;
  const sansOrigine = !etat.origine && chemins.noeuds.some((n) => !n.propose);

  // La ligne de la scène proposée qu'on vient de cliquer vient sous les yeux
  useEffect(() => {
    if (!ouverte) return;
    corps.current?.querySelector(`[data-bloc="${CSS.escape(ouverte)}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [ouverte]);

  const changer = (suite: Proposition) => setEtat((e) => ({ ...e, proposition: suite }));
  const changerScene = (cle: string, maj: Partial<SceneProposee>) => p && changer({ ...p, scenes: p.scenes.map((s) => (s.cle === cle ? { ...s, ...maj } : s)) });
  const changerChoix = (cle: string, libelle: string) => p && changer({ ...p, choix: p.choix.map((c) => (c.cle === cle ? { ...c, libelle } : c)) });

  /** Une proposition neuve, d'après la demande : elle remplace celle qui est à l'écran, et ses retouches. */
  const proposer = async () => {
    const demande = etat.demande.trim();
    if (!demande || attente || sansOrigine) return;
    setAttente("proposer");
    setErreur(null);
    const r = await demanderLeBloc({ chapitre: services.chapitreId, origine: etat.origine, demande }, messagesIa);
    setAttente(null);
    if (!r.ok) return setErreur(r.message);
    onOuvrir(null);
    setEtat((e) => ({ ...e, proposition: r.proposition, demandee: demande, prendre: false, reponses: {}, precisees: [], affiner: false, precision: "", tour: (e.tour ?? 0) + 1 }));
    if (r.solde) dire({ texte: r.solde });
  };

  // ——— « ✦ Affiner » (F13-AC44) : la précision et les réponses ; la proposition se modifie, retouches gardées ———
  const reponsesDonnees = p ? p.questions.flatMap(({ question }) => (etat.reponses[question]?.trim() ? [{ question, reponse: etat.reponses[question].trim() }] : [])) : [];
  const precision = (etat.precision ?? "").trim();
  const peutAffiner = !!precision || reponsesDonnees.length > 0;
  const affinerLaProposition = async () => {
    if (!p || !peutAffiner || attente) return;
    setAttente("proposer");
    setErreur(null);
    const r = await demanderLeBloc({ chapitre: services.chapitreId, origine: etat.origine, demande: etat.demandee, reponses: reponsesDonnees, precision, actuelle: p }, messagesIa);
    setAttente(null);
    if (!r.ok) return setErreur(r.message);
    onOuvrir(null);
    const dites = [...reponsesDonnees, ...(precision ? [{ question: "", reponse: precision }] : [])];
    setEtat((e) => ({ ...e, proposition: r.proposition, reponses: {}, precisees: [...(e.precisees ?? []), ...dites], affiner: false, precision: "", tour: (e.tour ?? 0) + 1 }));
    if (r.solde) dire({ texte: r.solde });
  };
  const ouvrirAffiner = (ouvert: boolean) => setEtat((e) => ({ ...e, affiner: ouvert }));
  // « Affiner » ouvert : sa zone vient sous les yeux, le curseur dans le champ
  useEffect(() => {
    if (!etat.affiner) return;
    const zone = corps.current?.querySelector<HTMLElement>(".panneau-bloc__affiner");
    zone?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    zone?.querySelector<HTMLTextAreaElement>("textarea")?.focus({ preventScroll: true });
  }, [etat.affiner]);

  const ajouter = async () => {
    if (!p || attente) return;
    setAttente("ajouter");
    setErreur(null);
    const fait = await services.ajouter(p, etat.prendre && !!p.consigneOrigine);
    setAttente(null);
    if (!fait.ok) setErreur(fait.erreur);
  };

  const regler = (suite: ReglagesBloc) => {
    setReglages(suite);
    void services.regler(suite).then((r) => r.ok || dire({ texte: r.erreur }));
  };

  // Un choix sans action est une suite (F13-AC45) : seules les nouvelles scènes demandent un titre
  const pret = !!p && p.scenes.every((s) => s.titre.trim()) && (p.scenes.length > 0 || p.choix.length > 0);
  const redessiner = !!p && etat.demande.trim() !== etat.demandee;

  return (
    <aside className="panneau-chemin panneau-bloc" aria-labelledby={`${id}-nom`} aria-busy={attente === "proposer" || undefined}>
      <header className="panneau-chemin__tete panneau-bloc__tete">
        <h2 id={`${id}-nom`}>
          <Icone nom="ia" />
          {t("construireIa")}
        </h2>
        <button type="button" className="btn btn--discret panneau-chemin__fermer" aria-label={t("bloc.fermer")} onClick={onFermer}>
          <Icone nom="fermer" />
        </button>
      </header>

      <div className="panneau-chemin__corps" ref={corps}>
        {/* Le premier geste, en tête : sans scène d'origine, rien ne peut être proposé */}
        {sansOrigine ? (
          <p className="panneau-bloc__consigne-origine" role="status">
            <Icone nom="chemins" />
            {t("bloc.cliquez")}
          </p>
        ) : null}
        <div className="panneau-chemin__champ">
          <label htmlFor={`${id}-demande`}>
            {origine
              ? t.rich("bloc.suiteDe", { nom: nomDeScene(t, origine), origine: (m) => <span className="panneau-bloc__origine">{m}</span> })
              : sansOrigine
                ? t("bloc.laSuite")
                : t("bloc.debut")}
          </label>
          <ChampQuiGrandit
            id={`${id}-demande`}
            className="pchamp"
            // Dans l'espace de travail, la demande seule a de la place : un champ où l'on décrit à l'aise ; il rétrécit quand la proposition arrive
            rows={p ? 2 : 4}
            value={etat.demande}
            maxLength={BLOC.demande}
            placeholder={t("geste.parExemple", { exemple: t(`bloc.exemples.${exemple}`) })}
            onChange={(e) => setEtat((x) => ({ ...x, demande: e.target.value }))}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) void proposer();
            }}
          />
        </div>
        {/* Avant toute proposition, les deux réglages sont en vue, sous la demande ; ensuite ils se rangent derrière « Réglages » */}
        {p ? null : <Reglages id={`${id}-reglages`} reglages={reglages} deClasse={deClasse} onChange={regler} />}
        <div className="panneau-bloc__envoi">
          {p ? (
            <button type="button" className="lien panneau-bloc__reglages" aria-expanded={voirReglages} aria-controls={`${id}-reglages`} onClick={() => setVoirReglages(!voirReglages)}>
              <Icone nom="reglages" />
              {t("bloc.reglages")}
            </button>
          ) : (
            <span className="panneau-bloc__promesse">{t("bloc.promesse")}</span>
          )}
          {/* La demande inchangée, une proposition à l'écran : rien à redessiner, le bouton s'efface */}
          {p && !redessiner && attente === null ? null : (
          <button
            type="button"
            className="btn btn--petit btn--ia"
            title={p ? t("bloc.remplace") : undefined}
            disabled={!etat.demande.trim() || attente !== null || sansOrigine}
            aria-busy={attente === "proposer" || undefined}
            onClick={() => void proposer()}
          >
            <Icone nom="ia" />
            {attente === "proposer" ? t("bloc.dessine") : p ? t("bloc.deNouveau") : t("bloc.proposer")}
          </button>
          )}
        </div>
        {p && voirReglages ? <Reglages id={`${id}-reglages`} reglages={reglages} deClasse={deClasse} onChange={regler} /> : null}
        {attente === "proposer" ? (
          <p className="panneau-bloc__attente" role="status">
            {origine ? t("bloc.attenteScene") : t("bloc.attenteChapitre")}
          </p>
        ) : null}
        {erreur ? (
          <p className="erreur" role="alert">
            {erreur}
          </p>
        ) : null}

        {p ? (
          <Arbre
            // Une nouvelle proposition de l'IA redessine les fiches : une liste de vérification garde sinon son premier contenu
            key={etat.tour ?? 0}
            p={p} chemins={chemins} deClasse={deClasse} ouverte={ouverte}
            changerScene={changerScene} changerChoix={changerChoix}
            questions={
              p.reste || etat.precisees?.length || etat.affiner ? (
                <Precisions
                  p={p}
                  precisees={etat.precisees ?? []}
                  affiner={!!etat.affiner}
                  precision={etat.precision ?? ""}
                  onPreciser={(precision) => setEtat((e) => ({ ...e, precision }))}
                  reponses={etat.reponses}
                  onRepondre={(question, reponse) => setEtat((e) => ({ ...e, reponses: { ...e.reponses, [question]: reponse } }))}
                  attente={attente !== null}
                  peutAffiner={peutAffiner}
                  onAffiner={() => void affinerLaProposition()}
                  onFermer={() => ouvrirAffiner(false)}
                />
              ) : null
            }
            avant={p?.consigneOrigine && origine ? (
          <ConsigneDOrigine
            origine={nomDeScene(t, origine)}
            consigne={p.consigneOrigine}
            deClasse={deClasse}
            prendre={etat.prendre}
            onPrendre={(prendre) => setEtat((e) => ({ ...e, prendre }))}
            onChange={(c) => changer({ ...p, consigneOrigine: c })}
          />
        ) : null}
            retirerScene={(cle) => {
              const titre = p.scenes.find((x) => x.cle === cle)?.titre || t("bloc.laScene");
              changer(retirerScene(p, cle));
              dire({ texte: t("bloc.sceneRetiree", { titre }), annuler: () => changer(p) });
            }}
            ordonner={(de, cles) => changer(ordonnerLesChoix(p, de, cles))}
            retirerChoix={(cle) => {
              changer(retirerChoix(p, cle));
              dire({ texte: t("bloc.choixRetire"), annuler: () => changer(p) });
            }}
          />
        ) : null}
      </div>

      {p ? (
        <footer className="panneau-chemin__pied panneau-bloc__pied">
          <span className="panneau-bloc__ligne">
            <span className="panneau-bloc__total">{t("bloc.total", { n: services.nombreDeScenes + p.scenes.length })}</span>
            <button
              type="button"
              className="btn btn--petit btn--discret"
              disabled={attente !== null}
              onClick={() => {
                const avant = etat;
                setEtat((e) => ({ ...e, proposition: null, demandee: "" }));
                dire({ texte: t("bloc.abandonnee"), annuler: () => setEtat(() => avant) });
              }}
            >
              {t("bloc.abandonner")}
            </button>
          </span>
          {/* Deux gestes : ajouter, ou affiner quand la proposition ne convient pas (F13.7, « Ajouter ou affiner ») */}
          <span className="panneau-bloc__gestes">
            <button type="button" className="btn btn--petit btn--ia" aria-expanded={!!etat.affiner} disabled={attente !== null} onClick={() => ouvrirAffiner(!etat.affiner)}>
              <Icone nom="ia" />
              {t("bloc.affiner")}
            </button>
            <button type="button" className="btn btn--petit btn--primaire panneau-bloc__ajouter" disabled={!pret || attente !== null} aria-busy={attente === "ajouter" || undefined} onClick={() => void ajouter()}>
              {etat.prendre && !!p.consigneOrigine ? t("bloc.ajouterConsigne", { quoi: ceQuiSAjouteDit(t, p, true) }) : t("bloc.ajouter", { quoi: ceQuiSAjouteDit(t, p) })}
            </button>
          </span>
        </footer>
      ) : null}
    </aside>
  );
}

function Reglages({ id, reglages, deClasse, onChange }: { id: string; reglages: ReglagesBloc; deClasse: boolean; onChange: (r: ReglagesBloc) => void }) {
  const t = useTranslations("chemins.bloc");
  const nom = useId();
  return (
    <div className="panneau-bloc__reglages-corps" id={id}>
      <fieldset>
        <legend>{t("consignes")}</legend>
        <label>
          <input type="radio" name={`${nom}-consignes`} checked={reglages.consignes} onChange={() => onChange({ ...reglages, consignes: true })} />
          {deClasse ? t("avecListe") : t("avec")}
        </label>
        <label>
          <input type="radio" name={`${nom}-consignes`} checked={!reglages.consignes} onChange={() => onChange({ ...reglages, consignes: false })} />
          {t("sans")}
        </label>
      </fieldset>
    </div>
  );
}

/**
 * Le bloc en fiches, dans le panneau large (11 novembre 2026) : une rangée par scène d'où partent
 * des choix — la scène d'origine, puis chaque nouvelle scène qui a les siens —, dans l'ordre du
 * schéma, de gauche à droite. Chaque fiche dit ce que fait le lecteur, puis la scène où il arrive :
 * son titre, sa consigne et sa liste, visibles d'emblée.
 */
function Arbre({
  p, chemins, deClasse, ouverte, changerScene, changerChoix, retirerScene, retirerChoix, ordonner, avant, questions,
}: {
  p: Proposition; chemins: Chemins; deClasse: boolean; ouverte: string | null;
  /** Les choix d'une rangée, tirés dans un autre ordre (F13-AC43) */
  ordonner: (de: string, cles: string[]) => void;
  /** Ce qui touche la scène d'origine, en tête : la consigne qu'on peut lui donner */
  avant?: ReactNode;
  /** Les questions de l'IA et ce qu'elle a laissé d'une demande trop large, tout en haut */
  questions?: ReactNode;
  changerScene: (cle: string, maj: Partial<SceneProposee>) => void;
  changerChoix: (cle: string, libelle: string) => void;
  retirerScene: (cle: string) => void;
  retirerChoix: (cle: string) => void;
}) {
  const t = useTranslations("chemins");
  const tirer = useAnnoncesDuTirer();
  const parCle = new Map(p.scenes.map((s) => [s.cle, s]));
  const capteurs = useCapteurs();
  const racine = p.origine ? null : (p.scenes.find((s) => !p.choix.some((c) => c.vers === s.cle)) ?? null);
  const origine = p.origine ? chemins.noeuds.find((n) => n.id === p.origine) : undefined;

  // Les rangées : d'où partent les choix, en suivant le bloc depuis son départ
  const rangees: { de: string; nom: string; choix: ChoixPropose[] }[] = [];
  const vues = new Set<string>();
  const file = [p.origine ?? racine?.cle].filter((x): x is string => !!x);
  while (file.length) {
    const de = file.shift()!;
    if (vues.has(de)) continue;
    vues.add(de);
    // Dans l'ordre où ils entreront dans le texte, celui où le schéma pose leurs scènes
    const choix = p.choix.filter((c) => c.de === de);
    if (choix.length) rangees.push({ de, nom: de === p.origine && origine ? nomDeScene(t, origine) : t("guillemets", { titre: parCle.get(de)?.titre || t("sansTitre") }), choix });
    for (const c of choix) if (parCle.has(c.vers)) file.push(c.vers);
  }
  const montrees = new Set<string>(racine ? [racine.cle] : []);

  const fiche = (c: ChoixPropose, plusieurs: boolean): ReactNode => {
    const libelle = (prise: ReactNode) => (
      <span className="bloc-fiche__choix">
        {prise}
        <Icone nom="fleche" />
        <ChampQuiGrandit
          className="bloc-ligne__libelle"
          aria-label={t("geste.ceQueFait")}
          rows={1}
          dictee={false}
          value={c.libelle}
          maxLength={LIBELLE_MAX}
          placeholder={t("bloc.suiteAucune")}
          onKeyDown={sansRetour}
          onChange={(e) => changerChoix(c.cle, e.target.value.replace(/\s*\n\s*/g, " "))}
        />
      </span>
    );
    const nouvelle = parCle.get(c.vers);
    if (nouvelle && !montrees.has(nouvelle.cle)) {
      montrees.add(nouvelle.cle);
      return (
        <FicheTiree key={c.cle} cle={c.cle} plusieurs={plusieurs} className={`bloc-fiche${ouverte === nouvelle.cle ? " est-ouverte" : ""}`} data-bloc={nouvelle.cle}>
          {(prise) => (
            <>
              {libelle(prise)}
              <SceneDuBloc s={nouvelle} deClasse={deClasse} onChange={(m) => changerScene(nouvelle.cle, m)} onRetirer={() => retirerScene(nouvelle.cle)} />
            </>
          )}
        </FicheTiree>
      );
    }
    // Vers une scène du chapitre, ou une nouvelle scène déjà montrée : le chemin la rejoint
    const existante = estNouvelle(p, c.vers) ? undefined : chemins.noeuds.find((n) => n.id === c.vers);
    return (
      <FicheTiree key={c.cle} cle={c.cle} plusieurs={plusieurs} className="bloc-fiche bloc-fiche--rejoint">
        {(prise) => (
          <>
            {libelle(prise)}
            <span className="bloc-ligne__rejoint">
              <Icone nom="entree" />
              {existante ? nomDeScene(t, existante) : t("guillemets", { titre: nouvelle?.titre || t("sansTitre") })}
              <button
                type="button"
                className="btn btn--discret panneau-chemin__retirer"
                aria-label={c.libelle.trim() ? t("bloc.retirerLeChoix", { libelle: c.libelle.trim() }) : t("bloc.retirerLaSuite")}
                title={t("bloc.retirerCeChoix")}
                onClick={() => retirerChoix(c.cle)}
              >
                <Icone nom="corbeille" />
              </button>
            </span>
          </>
        )}
      </FicheTiree>
    );
  };
  // Le nom d'une fiche, pour ce que dit le lecteur d'écran pendant qu'on la tire
  const nomDuChoix = (cle: string | number) => {
    const dit = p.choix.find((c) => c.cle === cle)?.libelle.trim();
    return dit ? t("bloc.leChoix", { libelle: dit }) : t("bloc.laSuiteMin");
  };

  return (
    <section className="panneau-bloc__propose" aria-labelledby="bloc-propose">
      <p className="panneau-bloc__propose-tete" id="bloc-propose">
        <span className="panneau-bloc__pointille" aria-hidden="true" />
        {t(p.choix.length ? "bloc.proposes" : "bloc.proposesScenes", { quoi: ceQuiSAjouteDit(t, p) })}
        <span>{t("bloc.retouchez")}</span>
      </p>
      {questions}
      {avant}
      {racine ? (
        <div className="bloc-rangee">
          <p className="bloc-rangee__de">{t("bloc.debut")}</p>
          <ul className="bloc-fiches">
            <li className={`bloc-fiche${ouverte === racine.cle ? " est-ouverte" : ""}`} data-bloc={racine.cle}>
              <SceneDuBloc s={racine} deClasse={deClasse} onChange={(m) => changerScene(racine.cle, m)} onRetirer={() => retirerScene(racine.cle)} />
            </li>
          </ul>
        </div>
      ) : null}
      {rangees.map((r) => (
        <div key={r.de} className="bloc-rangee">
          <p className="bloc-rangee__de">{t.rich("bloc.depuis", { nom: r.nom, b: (m) => <b>{m}</b> })}</p>
          <DndContext
            sensors={capteurs}
            collisionDetection={closestCenter}
            accessibility={{ announcements: tirer.annonces(nomDuChoix), screenReaderInstructions: tirer.consignes }}
            onDragEnd={({ active, over }: DragEndEvent) => {
              const cles = r.choix.map((c) => c.cle);
              const [de, vers] = [cles.indexOf(String(active.id)), cles.indexOf(String(over?.id))];
              if (de === -1 || vers === -1 || de === vers) return;
              cles.splice(vers, 0, ...cles.splice(de, 1));
              ordonner(r.de, cles);
            }}
          >
            <SortableContext items={r.choix.map((c) => c.cle)} strategy={rectSortingStrategy}>
              <ul className="bloc-fiches">{r.choix.map((c) => fiche(c, r.choix.length > 1))}</ul>
            </SortableContext>
          </DndContext>
        </div>
      ))}
    </section>
  );
}

/**
 * Une fiche de choix qu'on tire avant ou après ses voisines (F13-AC43), par son repère de prise, comme les
 * destinations d'un choix dans la copie ; seule dans sa rangée, elle n'en a pas.
 */
function FicheTiree({
  cle, plusieurs, className, children, ...reste
}: { cle: string; plusieurs: boolean; className: string; children: (prise: ReactNode) => ReactNode; "data-bloc"?: string }) {
  const t = useTranslations("chemins.bloc");
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: cle, disabled: !plusieurs });
  return (
    <li ref={setNodeRef} className={`${className}${isDragging ? " est-tiree" : ""}`} style={{ transform: CSSDuTire.Translate.toString(transform), transition }} {...reste}>
      {children(plusieurs ? <Prise nom={t("ceChoix")} ref={setActivatorNodeRef} {...attributes} {...listeners} /> : null)}
    </li>
  );
}

/** Un titre ou un libellé tient sur une ligne de sens : Entrée ne va pas à la ligne */
const sansRetour = (e: ToucheReact<HTMLTextAreaElement>) => {
  if (e.key === "Enter") e.preventDefault();
};

function SceneDuBloc({
  s, deClasse, onChange, onRetirer,
}: {
  s: SceneProposee; deClasse: boolean;
  onChange: (m: Partial<SceneProposee>) => void; onRetirer: () => void;
}) {
  const t = useTranslations("chemins");
  return (
    <div className="bloc-fiche__scene">
      <span className="bloc-fiche__titre">
        <ChampQuiGrandit
          className="bloc-ligne__titre"
          aria-label={t("bloc.titreNouvelle")}
          rows={1}
          dictee={false}
          value={s.titre}
          maxLength={120}
          placeholder={t("geste.sonTitre")}
          onKeyDown={sansRetour}
          onChange={(e) => onChange({ titre: e.target.value.replace(/\s*\n\s*/g, " ") })}
        />
        <button type="button" className="btn btn--discret panneau-chemin__retirer" aria-label={t("bloc.retirerLaScene", { titre: s.titre || t("sansTitre") })} title={t("bloc.retirerCetteScene")} onClick={onRetirer}>
          <Icone nom="corbeille" />
        </button>
      </span>
      {s.inventee ? (
        <span className="bloc-ligne__imaginee">
          <Icone nom="ia" />
          {t("bloc.imaginee")}
        </span>
      ) : null}
      {/* Les consignes se lisent d'emblée : c'est le texte qu'on relit ici ; « Consignes » éteint, le titre seul */}
      {s.consigne || s.liste.length ? (
        <div className="bloc-ligne__consigne">
          <ChampQuiGrandit className="pchamp" aria-label={t("bloc.consigneProposee")} rows={2} maxLength={4000} value={s.consigne} placeholder={t("bloc.consigneFacultative")} onChange={(e) => onChange({ consigne: e.target.value })} />
          {deClasse ? <ListeAModifier depart={s.liste} onChange={(liste) => onChange({ liste })} titre={t("bloc.listeProposee")} etiquette={t("bloc.elementPropose")} cases={false} /> : null}
        </div>
      ) : null}
    </div>
  );
}

function ConsigneDOrigine({
  origine, consigne, deClasse, prendre, onPrendre, onChange,
}: {
  origine: string; consigne: { consigne: string; liste: string[] }; deClasse: boolean; prendre: boolean;
  onPrendre: (oui: boolean) => void; onChange: (c: { consigne: string; liste: string[] }) => void;
}) {
  const t = useTranslations("chemins.bloc");
  const id = useId();
  return (
    <section className="panneau-bloc__origine-consigne">
      <label className="panneau-bloc__prendre">
        <input type="checkbox" checked={prendre} onChange={(e) => onPrendre(e.target.checked)} aria-controls={`${id}-c`} />
        <span>{t.rich("donnerConsigne", { origine, b: (m) => <b>{m}</b> })}</span>
      </label>
      {prendre ? (
        <div id={`${id}-c`} className="bloc-ligne__consigne">
          <ChampQuiGrandit className="pchamp" aria-label={t("consignePour", { origine })} rows={2} maxLength={4000} value={consigne.consigne} onChange={(e) => onChange({ ...consigne, consigne: e.target.value })} />
          {deClasse ? <ListeAModifier depart={consigne.liste} onChange={(liste) => onChange({ ...consigne, liste })} titre={t("listeProposee")} etiquette={t("elementPropose")} cases={false} /> : null}
        </div>
      ) : null}
    </section>
  );
}

/**
 * Au-dessus des fiches : ce qu'une demande trop large a laissé, ce que l'adulte a déjà précisé, et,
 * quand il choisit « ✦ Affiner » (F13-AC44), le champ de sa précision et les questions de l'IA,
 * chacune avec ses réponses toutes prêtes à cliquer ou une réponse libre. Rien n'y oblige : on peut
 * ajouter sans affiner.
 */
function Precisions({
  p, precisees, affiner, precision, onPreciser, reponses, onRepondre, attente, peutAffiner, onAffiner, onFermer,
}: {
  p: Proposition; precisees: { question: string; reponse: string }[];
  affiner: boolean; precision: string; onPreciser: (precision: string) => void;
  reponses: Record<string, string>; onRepondre: (question: string, reponse: string) => void;
  attente: boolean; peutAffiner: boolean; onAffiner: () => void; onFermer: () => void;
}) {
  const t = useTranslations("chemins.bloc");
  const id = useId();
  return (
    <>
      {p.reste ? (
        <p className="panneau-bloc__reste">
          <Icone nom="ia" />
          <span>{p.reste}</span>
        </p>
      ) : null}
      {/* Ce qu'il a déjà précisé reste dit : la proposition en tient compte */}
      {precisees.length ? (
        <p className="panneau-bloc__precisees">
          <Icone nom="coche" />
          <span>{t("precisions", { liste: precisees.map((x) => x.reponse).join(t("separateur")) })}</span>
        </p>
      ) : null}
      {affiner ? (
        <section className="panneau-bloc__affiner" aria-labelledby={`${id}-titre`}>
          <div className="panneau-chemin__champ">
            <label id={`${id}-titre`} htmlFor={`${id}-precision`}>
              {t("quEstCe")}
            </label>
            <ChampQuiGrandit
              id={`${id}-precision`}
              className="pchamp"
              rows={2}
              maxLength={BLOC.precision}
              value={precision}
              placeholder={t("exemplePrecision")}
              onChange={(e) => onPreciser(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) onAffiner();
              }}
            />
          </div>
          {p.questions.length ? (
            <div className="panneau-bloc__questions">
              <p className="panneau-bloc__questions-tete">
                {t("questions")} <span>{t("facultatif")}</span>
              </p>
              {p.questions.map((q, i) => {
                const valeur = reponses[q.question] ?? "";
                const libre = q.reponses.includes(valeur) ? "" : valeur;
                return (
                  <div key={q.question} className="panneau-bloc__question" role="group" aria-labelledby={`${id}-q${i}`}>
                    <p id={`${id}-q${i}`}>{q.question}</p>
                    {q.reponses.length ? (
                      <span className="panneau-bloc__pretes">
                        {q.reponses.map((r) => (
                          <button key={r} type="button" className="puce-reponse" aria-pressed={valeur === r} onClick={() => onRepondre(q.question, valeur === r ? "" : r)}>
                            {r}
                          </button>
                        ))}
                      </span>
                    ) : null}
                    <ChampQuiGrandit
                      className="pchamp"
                      rows={1}
                      dictee={false}
                      maxLength={BLOC.reponse}
                      aria-label={q.reponses.length ? t("autreReponse", { question: q.question }) : q.question}
                      placeholder={q.reponses.length ? t("ouAutre") : t("votreReponse")}
                      value={libre}
                      onChange={(e) => onRepondre(q.question, e.target.value)}
                    />
                  </div>
                );
              })}
            </div>
          ) : null}
          <span className="panneau-bloc__affiner-pied">
            <button type="button" className="btn btn--petit btn--ia" disabled={!peutAffiner || attente} aria-busy={attente || undefined} onClick={onAffiner}>
              <Icone nom="ia" />
              {t("refaire")}
            </button>
            <button type="button" className="btn btn--petit btn--discret" onClick={onFermer}>
              {t("fermerAffiner")}
            </button>
          </span>
        </section>
      ) : null}
    </>
  );
}
