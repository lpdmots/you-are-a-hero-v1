"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useAidesIa } from "@/composants/AidesIa";
import { BoutonDouble } from "@/composants/BoutonDouble";
import { ChampQuiGrandit } from "@/composants/ChampQuiGrandit";
import { useEnregistrement } from "@/composants/Enregistrement";
import { Icone } from "@/composants/Icone";
import { ImageRepere } from "@/composants/ImageRepere";
import { AttenteDImage } from "@/composants/ImagesALAjout";
import { Menu } from "@/composants/Menu";
import { useMessage } from "@/composants/Messages";
import {
  AUTRES_PERSONNAGES, guidage, ongletDuHeros, ORIENTATION_MAX, questionDesAutres, type EtatPiste, type Piste, type Preparation,
  type Question, type Rubrique, type RubriqueTexte,
} from "@/domaine/preparation";
import type { Organisation, Recit } from "@/domaine/projets";
import { DESCRIPTION_PARTIE_MAX, type Partie, type Plan } from "@/domaine/recit";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { sansCoupureFautive } from "@/domaine/texte";
import { ajouterPiste, ajouterQuestion, changerPiste, ecrireRubrique, orienterLIa, supprimerPiste, supprimerQuestion } from "../../actions-preparation";
import { creerPartie, reglerPartie } from "../../actions-recit";
import { PanneauIdeesDeParties, useAjouterDesParties, useIdeesDeParties } from "../_plan/IdeesDeParties";
import { premierHeros, reglerPersonnage } from "../../actions-personnages";
import { CarteDuHeros, CartesDesPersonnages, OngletsDesPersonnages, SupprimerHeros } from "./Personnages";
import { demanderALaPreparation, useReserveIa } from "./reserve";

import styles from "./preparation.module.css";

export type ProjetDuCarnet = {
  id: string; titre: string; organisation: Organisation; recit: Recit;
  /** La langue du livre (F16) */
  langue: LangueDuLivre;
  /** Le héros absent des images (F10.2) : son portrait ne sert pas aux images de scène */
  herosAbsent?: boolean;
};

/** Ce que la page offre autour des parties de « Grandes étapes » : réglages et suppression, hors projection. */
export type GestesDesParties = { regler: (p: Partie) => void; supprimer: (p: Partie) => void };

/**
 * Une étape de l'histoire (F02, décision du 17 octobre 2026) : sa question en grand ; à gauche
 * les questions pour la classe, qui partent des relances, et les idées avec leurs états ; à
 * droite « Nous retenons ». Questions et idées s'ajoutent à la main ou par l'IA (F13.4) ;
 * « Projeter » montre le même écran en grand.
 */
export function EtapeHistoire({
  projet, etape, preparation, plan, projection, parties, onglet, adresseOnglet,
}: {
  projet: ProjetDuCarnet;
  etape: Rubrique;
  preparation: Preparation;
  plan: Plan;
  projection?: boolean;
  parties?: GestesDesParties;
  /** Dans l'étape Personnages : l'onglet ouvert, un héros ou les autres personnages (F10.2, 18 octobre 2026) */
  onglet?: string | null;
  /** L'adresse d'un onglet des personnages, dans la page ou en projection */
  adresseOnglet?: (onglet: string) => string;
}) {
  const { proposer } = useAidesIa();
  const t = useTranslations("preparation.etape");
  const tg = useTranslations("preparation.guidage");
  const e = useEnregistrement();
  // L'étape Personnages : un onglet par héros, chacun ses questions, ses idées et son texte retenu
  const personnages = etape === "personnages";
  const herosDuProjet = preparation.personnagesDeLHistoire.filter((p) => p.heros);
  const autres = personnages && onglet === AUTRES_PERSONNAGES;
  const herosOuvert = personnages && !autres ? (herosDuProjet.find((h) => h.id === onglet) ?? herosDuProjet[0] ?? null) : null;
  const ongletHeros = personnages ? ongletDuHeros(preparation, herosOuvert?.id ?? null, projet.organisation, projet.recit, tg) : null;
  const base = guidage(etape, projet.organisation, projet.recit, tg);
  const guide = ongletHeros ? { ...base, question: ongletHeros.question, relances: ongletHeros.relances } : base;
  const questions = ongletHeros?.questions ?? preparation.questions.filter((q) => q.etape === etape);
  const idees = ongletHeros?.idees ?? preparation.pistes.filter((p) => p.rubrique === etape);

  // Le héros de l'onglet ; sans carte encore, « Le héros » se crée au premier mot écrit
  const herosId = useRef<string | null>(herosOuvert?.id ?? null);
  const creation = useRef<Promise<string | null> | null>(null);
  useEffect(() => {
    herosId.current = herosOuvert?.id ?? herosId.current;
  }, [herosOuvert?.id]);
  const idDuHeros = async (): Promise<string | null> => {
    if (!personnages) return null;
    if (herosId.current) return herosId.current;
    creation.current ??= premierHeros(projet.id).then((fait) => (fait.ok ? fait.id : null));
    herosId.current = await creation.current;
    return herosId.current;
  };

  // « Orienter l'IA » : gardée avec l'étape ; avant la première demande, le champ s'ouvre d'abord (deux clics)
  const [orientation, setOrientation] = useState(preparation.orientations[etape] ?? "");
  const [orienterOuvert, setOrienterOuvert] = useState(false);
  const [enAttenteDOrienter, setEnAttenteDOrienter] = useState<"questions" | "idees" | null>(null);
  const dejaDemande = useRef(false);

  // Le texte retenu, tenu ici : la réserve est jetée quand il change, et il part avant chaque demande.
  // Celui d'un héros est sa description (18 octobre 2026)
  const [retenu, setRetenu] = useState(etape === "etapes" ? "" : ongletHeros ? (ongletHeros.heros?.description ?? preparation.personnages) : preparation[etape]);

  const avantDeDemander = () => e.partir();
  const reserveQ = useReserveIa({
    projetId: projet.id, etape, heros: herosOuvert?.id ?? null, sorte: "questions", avantDeDemander,
    deja: [...guide.relances, ...questions.map((q) => q.texte)],
    ajouter: async (texte) => ajouterQuestion(projet.id, etape, texte, "ia", await idDuHeros()),
  });
  const reserveI = useReserveIa({
    projetId: projet.id, etape, heros: herosOuvert?.id ?? null, sorte: "idees", avantDeDemander,
    deja: idees.map((i) => i.texte),
    ajouter: async (texte) => ajouterPiste(projet.id, etape, texte, "ia", await idDuHeros()),
  });
  /** L'étape a changé : les deux réserves sont jetées (F13-AC14) */
  const changee = () => {
    reserveQ.jeter();
    reserveI.jeter();
  };

  const demander = (sorte: "questions" | "idees") => {
    // Devant la classe, l'orientation, consigne de l'adulte, ne s'affiche pas : la demande part aussitôt
    if (!dejaDemande.current && !orientation.trim() && !projection) {
      setOrienterOuvert(true);
      setEnAttenteDOrienter(sorte);
      return;
    }
    dejaDemande.current = true;
    setEnAttenteDOrienter(null);
    // Laissée vide, l'orientation se replie après la demande : elle ne repousse pas les questions
    if (!orientation.trim()) setOrienterOuvert(false);
    void (sorte === "questions" ? reserveQ.prendre() : reserveI.prendre());
  };

  const orienterVisible = orienterOuvert || orientation.trim() !== "";
  const changerOrientation = (v: string) => {
    setOrientation(v);
    changee();
    e.prevoir(() => orienterLIa(projet.id, etape, v), 700, "orientation");
  };
  // Ouvert par un ✦ avant la première demande, le champ se pose juste au-dessus du bouton cliqué
  const orienter = (
    <Orienter
      valeur={orientation}
      focus={enAttenteDOrienter !== null}
      onChange={changerOrientation}
      proposer={
        enAttenteDOrienter ? (
          <button
            type="button"
            className="btn btn--ia"
            onClick={() => {
              dejaDemande.current = true;
              demander(enAttenteDOrienter);
            }}
          >
            <Icone nom="ia" />
            {enAttenteDOrienter === "questions" ? t("proposerQuestion") : t("proposerIdee")}
          </button>
        ) : null
      }
    />
  );

  const versOnglet = adresseOnglet ?? ((o: string) => `/projet/${projet.id}/preparation?etape=personnages${o ? `&heros=${o}` : ""}`);
  const onglets = personnages ? (
    <OngletsDesPersonnages
      projetId={projet.id}
      heros={herosDuProjet}
      ouvert={autres ? AUTRES_PERSONNAGES : (herosOuvert?.id ?? null)}
      autres={preparation.personnagesDeLHistoire.length - herosDuProjet.length}
      adresse={versOnglet}
      projection={projection}
    />
  ) : null;

  if (autres) {
    return (
      <div className={`${styles.etape}${projection ? ` ${styles.etape_projetee}` : ""}`}>
        {onglets}
        <Question question={questionDesAutres(projet.organisation, tg)} />
        <div className={styles.autres}>
          <CartesDesPersonnages
            projetId={projet.id}
            personnages={preparation.personnagesDeLHistoire.filter((p) => !p.heros)}
            herosAbsent={projet.herosAbsent !== false}
            projection={projection}
            avantDeDemander={avantDeDemander}
            adresse={versOnglet}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.etape}${projection ? ` ${styles.etape_projetee}` : ""}`}>
      {onglets}
      <Question
        question={guide.question}
        exemple={guide.exemple}
        action={herosOuvert ? <SupprimerHeros projetId={projet.id} heros={herosOuvert} adresse={versOnglet} /> : undefined}
      />

      <div className={styles.colonnes}>
        <div className={styles.gauche}>
          {proposer && !projection && !enAttenteDOrienter ? (
            orienterVisible ? (
              orienter
            ) : (
              <p className={styles.orienterLien}>
                <button type="button" className="lien" onClick={() => setOrienterOuvert(true)}>
                  <Icone nom="ia" />
                  {t("orienter")}
                </button>
              </p>
            )
          ) : null}

          <Questions
            titre={projet.organisation === "classe" ? t("questionsClasse") : t("questionsSeul")}
            relances={guide.relances}
            questions={questions}
            onAjouter={async (texte) => ajouterQuestion(projet.id, etape, texte, "main", await idDuHeros())}
            onIa={() => demander("questions")}
            orienter={enAttenteDOrienter === "questions" ? orienter : null}
            attente={reserveQ.attente}
            erreur={reserveQ.erreur}
            reste={reserveQ.reste}
          />

          <Idees
            etape={etape}
            deClasse={projet.organisation === "classe"}
            idees={idees}
            onNoter={async (texte) => {
              const fait = await ajouterPiste(projet.id, etape, texte, "main", await idDuHeros());
              if (fait.ok) changee();
              return fait;
            }}
            onEtat={(id, etat) => {
              changee();
              void changerPiste(id, etat);
            }}
            onSupprimer={(id) => void supprimerPiste(id)}
            onIa={() => demander("idees")}
            orienter={enAttenteDOrienter === "idees" ? orienter : null}
            attente={reserveI.attente}
            erreur={reserveI.erreur}
            reste={reserveI.reste}
          />
        </div>

        {etape === "etapes" ? (
          <PartiesRetenues
            projet={projet}
            plan={plan}
            gestes={projection ? undefined : parties}
            projection={projection}
            orientation={orientation}
            onOrienter={changerOrientation}
            avantDeDemander={avantDeDemander}
          />
        ) : (
          <div className={styles.droite}>
            {personnages ? (
              <CarteDuHeros
                projetId={projet.id}
                heros={herosOuvert}
                herosAbsent={projet.herosAbsent !== false}
                projection={projection}
                creer={idDuHeros}
                adresse={versOnglet}
              />
            ) : null}
            <TexteRetenu
              projet={projet}
              etape={etape}
              heros={herosOuvert?.id ?? null}
              valeur={retenu}
              enregistrement={e}
              peutRediger={retenu.trim() !== "" || idees.some((i) => i.etat === "retenue")}
              ideesRetenues={idees.filter((i) => i.etat === "retenue").map((i) => i.texte)}
              onChange={(v) => {
                setRetenu(v);
                changee();
                e.prevoir(
                  personnages
                    ? async () => {
                        const id = await idDuHeros();
                        return id ? reglerPersonnage(id, { description: v }) : { ok: false, erreur: t("nonEnregistre") };
                      }
                    : () => ecrireRubrique(projet.id, etape, v),
                  700,
                  "retenu",
                );
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * La description d'une partie, sous sa carte (F02.1, 19 novembre 2026) : l'endroit, l'ambiance, ce
 * qu'on y trouve, écrits directement comme « Nous retenons ». La même que dans ses réglages.
 */
function DescriptionDeLaPartie({ partie }: { partie: Partie }) {
  const t = useTranslations("preparation.etape");
  const e = useEnregistrement();
  const [description, setDescription] = useState(partie.description ?? "");
  return (
    <ChampQuiGrandit
      className={styles.partie__description}
      rows={1}
      maxLength={DESCRIPTION_PARTIE_MAX}
      aria-label={t("descriptionPartie", { titre: partie.titre })}
      placeholder={t("descriptionExemple")}
      value={description}
      onChange={(ev) => {
        const v = ev.target.value.replace(/\s*\n\s*/g, " ");
        setDescription(v);
        e.prevoir(() => reglerPartie(partie.id, { description: v }), 700, "description");
      }}
      onBlur={() => void e.partir()}
    />
  );
}

/** La question de l'étape, en grand, et son exemple replié : rien d'autre à lire (F02-AC18). */
export function Question({ question, exemple, action }: { question: string; exemple?: string; action?: ReactNode }) {
  const t = useTranslations("preparation.etape");
  return (
    <header className={`${styles.tete}${action ? ` ${styles.tete_avecAction}` : ""}`}>
      {action ? <span className={styles.tete__action}>{action}</span> : null}
      <h2 className={styles.question}>{sansCoupureFautive(question)}</h2>
      {exemple ? (
        <details className={styles.exemple}>
          <summary>{t("voirExemple")}</summary>
          <p>{exemple}</p>
        </details>
      ) : null}
    </header>
  );
}

function Orienter({ valeur, focus, onChange, proposer }: { valeur: string; focus: boolean; onChange: (v: string) => void; proposer: ReactNode }) {
  const t = useTranslations("preparation.etape");
  const id = useId();
  // Ouvert par un ✦, avant la première demande : le curseur dans le champ, le champ sous les yeux
  useEffect(() => {
    if (!focus) return;
    const champ = document.getElementById(id);
    champ?.focus();
    champ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [focus, id]);
  return (
    <div className={styles.orienter}>
      <label htmlFor={id}>
        {t("orienter")} <span className={styles.facultatif}>{t("facultatif")}</span>
      </label>
      <ChampQuiGrandit
        id={id}
        className="pchamp"
        rows={1}
        maxLength={ORIENTATION_MAX}
        value={valeur}
        placeholder={t("orienterExemple")}
        onChange={(ev) => onChange(ev.target.value)}
      />
      {proposer}
    </div>
  );
}

/** Une ligne d'ajout à la main, au bout d'une liste : Entrée ajoute et garde le champ pour la suivante. */
function Ajout({
  libelle, exemple, onAjouter, onFermer, uneSeule,
}: {
  libelle: string;
  exemple: string;
  onAjouter: (t: string) => Promise<{ ok: boolean; erreur?: string }>;
  onFermer: () => void;
  /** Le champ se referme après l'ajout, au lieu d'attendre le suivant */
  uneSeule?: boolean;
}) {
  const t = useTranslations("preparation.etape");
  const [texte, setTexte] = useState("");
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const ajouter = async () => {
    if (!texte.trim() || enCours) return;
    setEnCours(true);
    const fait = await onAjouter(texte);
    setEnCours(false);
    if (!fait.ok) return setErreur(fait.erreur ?? t("nonEnregistre"));
    setErreur(null);
    setTexte("");
    if (uneSeule) onFermer();
  };
  return (
    <form
      className={styles.ajoutLigne}
      onSubmit={(ev) => {
        ev.preventDefault();
        void ajouter();
      }}
    >
      <input
        className="pchamp"
        type="text"
        maxLength={200}
        autoFocus
        aria-label={libelle}
        placeholder={exemple}
        value={texte}
        onChange={(ev) => setTexte(ev.target.value)}
        onKeyDown={(ev) => {
          if (ev.key === "Escape") onFermer();
        }}
        onBlur={(ev) => {
          // Un clic sur le bouton qui l'a ouvert ne le referme pas : il le garde ouvert
          if (!texte.trim() && !(ev.relatedTarget as HTMLElement | null)?.closest("[data-ouvre-ajout]")) onFermer();
        }}
      />
      <button type="submit" className="btn btn--petit" disabled={!texte.trim() || enCours} aria-busy={enCours || undefined}>
        {t("ajouter")}
      </button>
      {erreur ? (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      ) : null}
    </form>
  );
}

/** Ce que l'IA dit sous une liste : son échec, ou le solde d'étoiles quand il en reste peu (F14). */
function NoteIa({ attente, erreur, reste, cherche }: { attente: boolean; erreur: string | null; reste: string | null; cherche: string }) {
  if (attente)
    return (
      <p className={styles.noteIa} role="status">
        <Icone nom="ia" />
        {cherche}
      </p>
    );
  if (erreur)
    return (
      <p className={styles.noteIa_erreur} role="alert">
        {erreur}
      </p>
    );
  return reste ? <p className={styles.noteIa}>{reste}</p> : null;
}

function Questions({
  titre, relances, questions, onAjouter, onIa, orienter, attente, erreur, reste,
}: {
  orienter: ReactNode;
  titre: string;
  relances: string[];
  questions: Question[];
  onAjouter: (t: string) => Promise<{ ok: boolean; erreur?: string }>;
  onIa: () => void;
  attente: boolean;
  erreur: string | null;
  reste: string | null;
}) {
  const t = useTranslations("preparation.etape");
  const [ajout, setAjout] = useState(false);
  const id = useId();
  return (
    <section className={styles.bloc} aria-labelledby={id}>
      <h3 id={id}>{titre}</h3>
      <ul className={styles.questions}>
        {relances.map((r) => (
          <li key={r}>
            <span>{sansCoupureFautive(r)}</span>
          </li>
        ))}
        {questions.map((q) => (
          <li key={q.id} className={styles.ajoutee}>
            <span>
              {sansCoupureFautive(q.texte)}
              {q.origine === "ia" ? <MarqueIa /> : null}
            </span>
            <button type="button" className={styles.retirer} aria-label={t("supprimerQuestion", { texte: q.texte })} title={t("supprimer")} onClick={() => void supprimerQuestion(q.id)}>
              <Icone nom="fermer" />
            </button>
          </li>
        ))}
      </ul>
      {ajout ? <Ajout libelle={t("nouvelleQuestion")} exemple={t("questionExemple")} onAjouter={onAjouter} onFermer={() => setAjout(false)} /> : null}
      <NoteIa attente={attente} erreur={erreur} reste={reste} cherche={t("chercheQuestions")} />
      {orienter}
      <p className={styles.gestes}>
        <BoutonDouble libelle={t("ajouterQuestion")} nomIa={t("demanderQuestion")} onMain={() => setAjout(true)} onIa={onIa} attente={attente} />
      </p>
    </section>
  );
}

/** ✦ après une question ou une idée de l'IA ; aides éteintes, aucun ✦ ne s'affiche (F13, cadre commun). */
function MarqueIa() {
  const { proposer } = useAidesIa();
  const t = useTranslations("preparation.etape");
  return proposer ? (
    <span className={styles.marqueIa} title={t("proposeeParLIa")}>
      <Icone nom="ia" />
      <span className="vh">{t("proposeeParLIaVh")}</span>
    </span>
  ) : null;
}

function Idees({
  etape, deClasse, idees, onNoter, onEtat, onSupprimer, onIa, orienter, attente, erreur, reste,
}: {
  orienter: ReactNode;
  etape: Rubrique;
  deClasse: boolean;
  idees: Piste[];
  onNoter: (t: string) => Promise<{ ok: boolean; erreur?: string }>;
  onEtat: (id: string, etat: EtatPiste) => void;
  onSupprimer: (id: string) => void;
  onIa: () => void;
  attente: boolean;
  erreur: string | null;
  reste: string | null;
}) {
  const t = useTranslations("preparation.etape");
  const [ajout, setAjout] = useState(false);
  const id = useId();
  const vivantes = idees.filter((i) => i.etat !== "ecartee");
  const ecartees = idees.filter((i) => i.etat === "ecartee");
  return (
    <section className={styles.bloc} aria-labelledby={id}>
      <h3 id={id}>{t("idees")}</h3>
      {vivantes.length ? (
        <ul className={styles.idees}>
          {vivantes.map((i) => (
            <li key={i.id} className={i.etat === "retenue" ? styles.retenue : undefined}>
              <button
                type="button"
                className={styles.retenir}
                aria-pressed={i.etat === "retenue"}
                aria-label={i.etat === "retenue" ? t("nePlusRetenir", { texte: i.texte }) : t("retenirIdee", { texte: i.texte })}
                title={i.etat === "retenue" ? t("retenueTitre") : t("retenir")}
                onClick={() => onEtat(i.id, i.etat === "retenue" ? "discuter" : "retenue")}
              >
                <Icone nom="coche" />
              </button>
              <span className={styles.idee__texte}>
                {i.texte}
                {i.origine === "ia" ? <MarqueIa /> : null}
              </span>
              <span className="vh">{i.etat === "retenue" ? t("retenue") : t("aDiscuter")}</span>
              <span className={styles.idee__gestes}>
                <button type="button" className={styles.geste} aria-label={t("ecarterIdee", { texte: i.texte })} title={t("ecarterTitre")} onClick={() => onEtat(i.id, "ecartee")}>
                  {t("ecarter")}
                </button>
                <button type="button" className={styles.retirer} aria-label={t("supprimerIdee", { texte: i.texte })} title={t("supprimer")} onClick={() => onSupprimer(i.id)}>
                  <Icone nom="fermer" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.vide}>
          {deClasse
            ? etape === "etapes" ? t("ideesVideEtapes") : t("ideesVideClasse")
            : t("ideesVideSeul")}
        </p>
      )}
      {ajout ? <Ajout libelle={t("nouvelleIdee")} exemple={t("ideeExemple")} onAjouter={onNoter} onFermer={() => setAjout(false)} /> : null}
      <NoteIa attente={attente} erreur={erreur} reste={reste} cherche={t("chercheIdee")} />
      {orienter}
      <p className={styles.gestes}>
        <BoutonDouble libelle={t("noterIdee")} nomIa={t("demanderIdee")} onMain={() => setAjout(true)} onIa={onIa} attente={attente} />
      </p>
      {ecartees.length ? (
        <details className={styles.ecartees}>
          <summary>{t("ecartees", { n: ecartees.length })}</summary>
          <ul className={styles.idees}>
            {ecartees.map((i) => (
              <li key={i.id} className={styles.ecartee}>
                <span className={styles.idee__texte}>
                  {i.texte}
                  {i.origine === "ia" ? <MarqueIa /> : null}
                </span>
                <span className={styles.idee__gestes}>
                  <button type="button" className={styles.geste} aria-label={t("remettreIdee", { texte: i.texte })} onClick={() => onEtat(i.id, "discuter")}>
                    {t("remettre")}
                  </button>
                  <button type="button" className={styles.retirer} aria-label={t("supprimerIdee", { texte: i.texte })} title={t("supprimer")} onClick={() => onSupprimer(i.id)}>
                    <Icone nom="fermer" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </section>
  );
}

/**
 * « Nous retenons » : le champ s'écrit directement ; « ✦ Rédiger d'après les idées » rend une
 * proposition, retouchable, qui ne remplace rien avant « Utiliser ce texte » (F13-AC12, AC13).
 */
function TexteRetenu({
  projet, etape, heros, valeur, enregistrement: e, peutRediger, ideesRetenues, onChange,
}: {
  projet: ProjetDuCarnet;
  etape: RubriqueTexte;
  /** Le héros de l'onglet, dans l'étape Personnages */
  heros: string | null;
  valeur: string;
  /** Les idées retenues de l'étape : « Reprendre les idées retenues » met dans le texte celles qui n'y sont pas */
  ideesRetenues: string[];
  enregistrement: ReturnType<typeof useEnregistrement>;
  peutRediger: boolean;
  onChange: (v: string) => void;
}) {
  const { proposer } = useAidesIa();
  const t = useTranslations("preparation.etape");
  const tm = useTranslations("metier");
  const tc = useTranslations("composants");
  const dire = useMessage();
  const [propose, setPropose] = useState<string | null>(null);
  const [attente, setAttente] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const cadre = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (propose !== null) cadre.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [propose !== null]); // eslint-disable-line react-hooks/exhaustive-deps

  const aReprendre = ideesRetenues.filter((t) => !valeur.toLocaleLowerCase("fr").includes(t.trim().toLocaleLowerCase("fr")));
  const reprendre = () => {
    const avant = valeur;
    onChange([valeur.trimEnd(), ...aReprendre].filter(Boolean).join("\n"));
    dire({ texte: t("reprises", { n: aReprendre.length }), annuler: () => onChange(avant) });
  };
  const rediger = async () => {
    // Rien à rédiger : l'IA ne part pas, et la raison se lit
    // Sans idée retenue ni texte, « Rédiger » ne demande rien (le serveur dit la même chose)
    if (!peutRediger) return setErreur(t("rienARediger"));
    setAttente(true);
    setErreur(null);
    await e.partir();
    const r = await demanderALaPreparation(projet.id, etape, "retenons", heros, tm("ia.pasDeReponse"));
    setAttente(false);
    if (!r.ok) return setErreur(r.message);
    if (r.sorte !== "retenons") return setErreur(tm("ia.pasDeReponse"));
    setPropose(r.texte);
  };
  const utiliser = () => {
    if (propose === null) return;
    const avant = valeur;
    onChange(propose);
    void e.partir();
    setPropose(null);
    dire({ texte: t("texteRemplace"), annuler: () => onChange(avant) });
  };

  return (
    <section className={styles.retenu} aria-labelledby="retenons">
      <h3 id="retenons">
        <label htmlFor="texte-retenu">{projet.organisation === "classe" ? t("retenonsClasse") : t("retenonsSeul")}</label>
      </h3>
      <ChampQuiGrandit
        id="texte-retenu"
        className={styles.retenu__champ}
        micro="titre"
        rows={3}
        maxLength={6000}
        value={valeur}
        placeholder={projet.organisation === "classe" ? t("reperesClasse") : t("reperesSeul")}
        onChange={(ev) => onChange(ev.target.value)}
        onBlur={() => void e.partir()}
      />
      <p className={styles.etat} role="status">
        {e.enCours ? tc("enregistrement") : e.erreur ? e.erreur : e.enregistre ? tc("enregistre") : ""}
      </p>
      <p className={styles.gestes}>
        {proposer ? (
          <button type="button" className="btn btn--ia" onClick={() => void rediger()} disabled={attente} aria-busy={attente || undefined}>
            <Icone nom="ia" />
            {t("rediger")}
          </button>
        ) : null}
        {aReprendre.length ? (
          <button type="button" className={`lien ${styles.reprendre}`} onClick={reprendre}>
            {t("reprendre")}
          </button>
        ) : null}
      </p>
      {proposer ? (
        <>
          {erreur ? (
            <p className={styles.noteIa_erreur} role="alert">
              {erreur}
            </p>
          ) : null}
          {propose !== null ? (
            <div ref={cadre} className={`ia-propose ia-propose--consigne ${styles.propose}`} role="group" aria-labelledby="texte-propose-t">
              <p className="ia-propose__tete" id="texte-propose-t">
                <Icone nom="ia" />
                {t("propose")}
              </p>
              <ChampQuiGrandit className={`pchamp ${styles.propose__champ}`} rows={4} maxLength={6000} value={propose} aria-label={t("proposeLibelle")} onChange={(ev) => setPropose(ev.target.value)} />
              <span className="ia-propose__gestes">
                <button type="button" className="btn btn--petit" disabled={!propose.trim()} onClick={utiliser}>
                  <Icone nom="coche" />
                  {t("utiliser")}
                </button>
                <button type="button" className="btn btn--petit btn--discret" onClick={() => setPropose(null)}>
                  {t("laisser")}
                </button>
              </span>
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  );
}

/**
 * « Grandes étapes » retient les parties seules (F02, 17 octobre 2026) : leur image, leur titre,
 * leur nombre de chapitres, qui mènent à « Parties et chapitres ». Ajouter une partie lui donne
 * son premier chapitre (F02-AC08) ; le plan reste celui des deux vues.
 */
function PartiesRetenues({
  projet, plan, gestes, projection, orientation, onOrienter, avantDeDemander,
}: {
  projet: ProjetDuCarnet;
  plan: Plan;
  gestes?: GestesDesParties;
  projection?: boolean;
  /** L'orientation de l'étape, la même pour ses questions, ses idées et les idées de parties (F13.5) */
  orientation: string;
  onOrienter: (v: string) => void;
  avantDeDemander: () => Promise<void>;
}) {
  const t = useTranslations("preparation.etape");
  const dire = useMessage();
  const [ajout, setAjout] = useState(false);
  const [panneau, setPanneau] = useState(false);
  const idees = useIdeesDeParties(projet.id, orientation, avantDeDemander);
  // Les parties ajoutées viennent sous les yeux dès que la liste les montre
  const aMontrer = useRef<string | null>(null);
  const montrerPartie = () => {
    const ligne = aMontrer.current ? document.getElementById(`partie-retenue-${aMontrer.current}`) : null;
    if (!ligne) return;
    ligne.scrollIntoView({ behavior: "smooth", block: "nearest" });
    aMontrer.current = null;
  };
  const ajoutIdees = useAjouterDesParties(projet.id, idees, (id) => {
    aMontrer.current = id;
    requestAnimationFrame(montrerPartie);
  });
  useEffect(montrerPartie, [plan]);
  return (
    <section className={styles.retenu} aria-labelledby="retenons">
      <h3 id="retenons">{projet.organisation === "classe" ? t("retenonsClasse") : t("retenonsSeul")}</h3>
      {plan.parties.length ? (
        <ol className={styles.parties}>
          {plan.parties.map((p, i) => (
            <li key={p.id} id={`partie-retenue-${p.id}`} className={styles.partie}>
              <Link className={styles.partie__lien} href={`/projet/${projet.id}/plan#partie-${p.id}`}>
                <span className={styles.partie__image}>
                  <ImageRepere repere={p} graine={p.id} />
                  <AttenteDImage id={p.id} />
                </span>
                <span className={styles.partie__texte}>
                  <span className={styles.partie__rang}>{t("partie", { n: i + 1 })}</span>
                  <b>{p.titre}</b>
                  <span className={styles.partie__compte}>{t("chapitres", { n: p.chapitres.length })}</span>
                </span>
              </Link>
              {gestes ? (
                <Menu libelle={t("commandesPartie", { titre: p.titre })} discret>
                  {(fermer) => (
                    <>
                      <button type="button" onClick={() => { fermer(); gestes.regler(p); }}>
                        {t("reglages")}
                      </button>
                      <button type="button" onClick={() => { fermer(); gestes.supprimer(p); }}>
                        {t("supprimer")}
                      </button>
                    </>
                  )}
                </Menu>
              ) : null}
              <DescriptionDeLaPartie partie={p} />
            </li>
          ))}
        </ol>
      ) : (
        <p className={styles.vide}>{t("partiesVide")}</p>
      )}
      {ajout ? (
        <Ajout
          libelle={t("titrePartie")}
          exemple={t("partieExemple")}
          uneSeule
          onFermer={() => setAjout(false)}
          onAjouter={async (titre) => {
            const fait = await creerPartie(projet.id, titre);
            if (!fait.ok) dire({ texte: fait.erreur });
            return fait.ok ? { ok: true } : { ok: false, erreur: fait.erreur };
          }}
        />
      ) : null}
      <p className={styles.gestes}>
        <BoutonDouble libelle={t("ajouterPartie")} nomIa={t("demanderParties")} onMain={() => setAjout(true)} onIa={() => setPanneau(true)} />
        {plan.parties.length ? (
          <Link className={`lien ${styles.versPlan}`} href={`/projet/${projet.id}/plan`}>
            {t("ouvrirPlan")}
          </Link>
        ) : null}
      </p>
      {panneau ? (
        <PanneauIdeesDeParties
          idees={idees}
          orientation={orientation}
          onOrienter={onOrienter}
          projection={projection}
          depuisLEtape
          ajout={ajoutIdees.ajout}
          onAjouter={(choisis) =>
            void ajoutIdees.ajouter(choisis).then((fait) => {
              if (fait) setPanneau(false);
            })
          }
          onFermer={() => setPanneau(false)}
        />
      ) : null}
    </section>
  );
}
