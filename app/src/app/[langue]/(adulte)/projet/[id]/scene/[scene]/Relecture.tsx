"use client";

import { useLocale, useTimeZone, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import type { ReponsePistes } from "@/serveur/correction";
import { heureEnMots, jourCourt, jourEnMots } from "@/langues/formats";
import type { Langue } from "@/langues/langues";
import type { Etat, SorteDeScene } from "@/domaine/etats";
import { de } from "@/domaine/texte";
import type { Remarque, Remise } from "@/serveur/relecture";
import { appelerUneAide } from "@/composants/PlusDEtoiles";
import { ChampTexte } from "@/composants/dictee/ChampDictable";
import { Bulle } from "@/composants/Bulle";

/** Ce que la fiche dit quand la page montre un autre texte que celui de la scène : elle ne décide pas. */
export type TexteLuAilleurs = { phrase: string; /** Une correction proposée occupe la copie : la décision attend qu'on la garde ou la laisse (F13.1) */ correction?: true } | null;

/**
 * Fiche de décision (docs/design.md, « Page de scène reprise après critique ») : elle ne
 * porte que l'étape suivante. « Votre relecture » pour une scène remise ; « Pour le
 * livre » dès qu'elle est validée, prête ou sans élève. Tout autre état se choisit sur le
 * tampon de l'en-tête.
 */
export function FicheDecision({
  sorte, etat, vide, aChoix, qui, derniere, echec, ailleurs, rappel, reprise, occupe, suite, pistes,
  onEtat, onReprise, onAnnulerReprise, onPasMaintenant, onTexteDeLaScene,
}: {
  sorte: SorteDeScene; etat: Etat; vide: boolean; aChoix: boolean;
  /** Le prénom de l'élève qui s'occupe de la scène */
  qui: string | null;
  /** La dernière remise : qui, et quand */
  derniere: { par: string | null; le: string } | null;
  /** Les corrections de l'adulte ne sont pas enregistrées : l'état attend (F07-AC65) */
  echec: boolean;
  ailleurs: TexteLuAilleurs;
  /** Les défauts d'écriture à confirmer avant « prête » (F11.1) */
  rappel: string[] | null;
  /** La remarque de reprise est ouverte */
  reprise: boolean;
  occupe: boolean;
  /** Juste après une décision : la scène suivante à valider (F06.5) */
  suite?: ReactNode;
  /** « Proposer des pistes » sous la remarque : la scène où les demander, en mode classe, aides allumées (F13.1) */
  pistes?: string | null;
  onEtat: (etat: Etat, options?: { confirme?: boolean }) => void;
  onReprise: (remarque: string) => void;
  onAnnulerReprise: () => void;
  onPasMaintenant: () => void;
  onTexteDeLaScene: () => void;
}) {
  const t = useTranslations("scene.relecture");
  const langue = useLocale();
  const fuseau = useTimeZone();
  const seul = sorte !== "eleve";
  const pourLivre = seul || etat === "valide" || etat === "prete";
  const prete = (
    <button type="button" className={`btn${vide ? "" : " btn--primaire"} btn--large`} disabled={occupe} onClick={() => onEtat("prete")}>
      <Icone nom="livre" />
      {t("pretePourLivre")}
    </button>
  );

  let corps: ReactNode;
  if (echec) {
    corps = (
      <p className="decision__attente">
        <Icone nom="horloge" />
        {t("nonEnregistre")}
      </p>
    );
  } else if (ailleurs?.correction) {
    corps = (
      <p className="decision__attente">
        <Icone nom="ia" />
        {ailleurs.phrase}
      </p>
    );
  } else if (ailleurs) {
    corps = (
      <>
        <p>
          {ailleurs.phrase} {sorte === "personnel" ? t("revenirChoisir") : t("revenirDecider")}
        </p>
        <button type="button" className="btn btn--large" onClick={onTexteDeLaScene}>
          <Icone nom="fleche-g" />
          {t("texteDeLaScene")}
        </button>
      </>
    );
  } else if (rappel) {
    corps = (
      <>
        <p className="decision__rappel" role="alert">
          <Icone nom="alerte" />
          <span>
            <b>{rappel.join(" ")}</b> {t("quandMeme")}
          </span>
        </p>
        <button type="button" className="btn btn--large" disabled={occupe} onClick={() => onEtat("prete", { confirme: true })}>
          {t("declarer")}
        </button>
        <button type="button" className="btn btn--discret btn--large" onClick={onPasMaintenant}>
          {t("pasMaintenant")}
        </button>
      </>
    );
  } else if (reprise) {
    corps = <Reprise qui={qui} occupe={occupe} pistes={pistes ?? null} onDemander={onReprise} onAnnuler={onAnnulerReprise} />;
  } else if (etat === "prete") {
    corps = (
      <>
        <p className="decision__fait">
          <Icone nom="livre" />
          {t("prete")}
        </p>
        <p>{t("retouches")}</p>
      </>
    );
  } else if (seul) {
    corps = (
      <>
        <p>
          {etat === "valide"
            ? t(aChoix ? "finiChoix" : "finiSans")
            : vide
              ? t("encoreVide")
              : t(aChoix ? "quandChoix" : "quandSans")}
        </p>
        {prete}
      </>
    );
  } else if (etat === "valider") {
    corps = (
      <>
        <p>
          {derniere
            ? t.rich("remisPar", { par: derniere.par ?? t("unEleve"), jour: jourEnMots(langue, derniere.le, fuseau), b: (m) => <b>{m}</b> })
            : t("attendRelecture")}{" "}
          <Bulle question={t("validerQuestion")}>{t("validerReponse")}</Bulle>
        </p>
        <button type="button" className="btn btn--primaire btn--large" disabled={occupe} onClick={() => onEtat("valide")}>
          <Icone nom="coche" />
          {t("valider")}
        </button>
        <button type="button" className="btn btn--large" disabled={occupe} onClick={() => onEtat("reprendre")}>
          <Icone nom="demi-tour" />
          {t("demanderReprise")}
        </button>
      </>
    );
  } else if (etat === "reprendre") {
    corps = (
      <p className="decision__attente">
        <Icone nom="horloge" />
        {qui ? t("attenteDe", { deQui: langue === "fr" ? de(qui) : qui }) : t("attenteDes")}
      </p>
    );
  } else if (etat === "valide") {
    corps = (
      <>
        <p>{t(aChoix ? "valideChoix" : "valideSans", { qui: qui ?? t("lEleve") })}</p>
        {prete}
      </>
    );
  } else {
    corps = (
      <p>{vide ? t("videEcrire") : qui ? t("pasRemis", { qui }) : t("pasRemisEleve")}</p>
    );
  }

  return (
    <section className="carnet-fiche carnet-fiche--decision" aria-labelledby="decision-t">
      <header>
        <Icone nom={pourLivre ? "livre" : "oeil"} />
        <h2 id="decision-t">{pourLivre ? t("pourLeLivre") : t("votreRelecture")}</h2>
      </header>
      <div className="carnet-fiche__corps decision">
        {corps}
        {!echec && !ailleurs && !rappel && !reprise ? suite : null}
      </div>
    </section>
  );
}

/**
 * « Demander une reprise… » : la remarque, facultative (F07.3). Le retour a pu être donné à
 * l'oral ou sur la feuille de l'élève. La saisie repart de rien à chaque demande.
 */
function Reprise({
  qui, occupe, pistes, onDemander, onAnnuler,
}: { qui: string | null; occupe: boolean; pistes: string | null; onDemander: (remarque: string) => void; onAnnuler: () => void }) {
  const t = useTranslations("scene.relecture");
  const ts = useTranslations("scene");
  const tc = useTranslations("composants");
  const tm = useTranslations("metier");
  const [remarque, setRemarque] = useState("");
  const [demande, setDemande] = useState(false);
  const dire = useMessage();
  // « Proposer des pistes » remplit la remarque si elle est vide, ou ajoute les pistes à la suite (F13.1)
  const proposer = async () => {
    if (!pistes) return;
    setDemande(true);
    let r: ReponsePistes;
    try {
      const reponse = await appelerUneAide("/ia/pistes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ scene: pistes }) });
      r = reponse.status === 401 ? { ok: false, message: tm("ia.reconnecter") } : ((await reponse.json()) as ReponsePistes);
    } catch {
      r = { ok: false, message: ts("aideMuette") };
    }
    setDemande(false);
    if (!r.ok) return dire({ texte: r.message });
    setRemarque((avant) => (avant.trim() ? `${avant.trimEnd()}\n${r.remarque}` : r.remarque).slice(0, 2000));
    if (r.reste) dire({ texte: r.reste });
  };
  return (
    <>
      <label htmlFor="remarque" className="decision__label">
        {qui ? t("remarquePour", { qui }) : t("remarque")} <span>{t("remarqueAide")}</span>
      </label>
      <ChampTexte id="remarque" className="pchamp" rows={5} maxLength={2000} value={remarque} autoFocus onChange={(e) => setRemarque(e.target.value)} />
      {pistes ? (
        <button type="button" className="btn btn--petit btn--ia decision__pistes" title={t("pistesTitre")} disabled={demande} aria-busy={demande} onClick={() => void proposer()}>
          <Icone nom="ia" />
          {demande ? t("pistesEnCours") : t("pistes")}
        </button>
      ) : null}
      <button type="button" className="btn btn--primaire btn--large" disabled={occupe} onClick={() => onDemander(remarque)}>
        <Icone nom="demi-tour" />
        {t("demanderLaReprise")}
      </button>
      <button type="button" className="btn btn--discret btn--large" onClick={onAnnuler}>
        {tc("annuler")}
      </button>
    </>
  );
}

/** La dernière reprise demandée, tant que la scène est « À reprendre » : ce que les élèves du chapitre lisent (F07.3). */
export function FicheRemarque({ remarque, qui }: { remarque: Remarque; qui: string | null }) {
  const t = useTranslations("scene.relecture");
  const langue = useLocale();
  const fuseau = useTimeZone();
  return (
    <section className="carnet-fiche carnet-fiche--retour" aria-labelledby="remarque-t">
      <header>
        <Icone nom="demi-tour" />
        <h2 id="remarque-t">{qui ? t("votreRemarquePour", { qui }) : t("votreRemarque")}</h2>
        <span className="fiche-tete__fin">{jourCourt(langue, remarque.creeLe, fuseau)}</span>
      </header>
      <div className="carnet-fiche__corps">
        {remarque.texte ? <p className="remarque__texte">{remarque.texte}</p> : <p className="sans-consigne">{t("sansRemarqueEcrite")}</p>}
      </div>
    </section>
  );
}

/** Quand une remise a été faite : « 29 septembre », avec l'heure quand deux remises sont du même jour. */
export function quandDeRemise(remise: Remise, toutes: Remise[], langue: Langue, fuseau?: string): string {
  const jour = jourCourt(langue, remise.remisLe, fuseau);
  const memeJour = toutes.filter((r) => jourCourt(langue, r.remisLe, fuseau) === jour).length > 1;
  return `${jour}${memeJour ? `, ${heureEnMots(langue, remise.remisLe, fuseau)}` : ""}`;
}

/** Ce qu'un onglet ou une ligne dit d'une remise : « Remis le 29 septembre ». */
export function useNomDeRemise(): (remise: Remise, toutes: Remise[]) => string {
  const t = useTranslations("scene.relecture");
  const langue = useLocale();
  const fuseau = useTimeZone();
  return (remise, toutes) => t("remisLe", { quand: quandDeRemise(remise, toutes, langue, fuseau) });
}

/**
 * « Remises » : ce que les élèves ont remis, la plus récente d'abord, chacune avec la
 * remarque qui a suivi (F07-AC08, AC25). La fiche n'existe que s'il y en a. Une ligne
 * ouvre le texte remis, en lecture.
 */
export function FicheRemises({
  remises, remarques, nomEleve, montree, onVoir,
}: {
  remises: Remise[]; remarques: Remarque[];
  nomEleve: (id: string | null) => string;
  montree: string | null;
  onVoir: (remiseId: string) => void;
}) {
  const t = useTranslations("scene.relecture");
  const langue = useLocale();
  const fuseau = useTimeZone();
  const nomDeRemise = useNomDeRemise();
  if (remises.length === 0) return null;
  return (
    <details className="carnet-fiche carnet-fiche--pli">
      <summary>
        <header>
          <Icone nom="papier" />
          <h2>{t("remises")}</h2>
          <span className="fiche-tete__fin">{remises.length}</span>
        </header>
      </summary>
      <div className="carnet-fiche__corps">
        <ol className="historique">
          {[...remises].reverse().map((r) => {
            const suivies = remarques.filter((x) => x.remiseId === r.id);
            return (
              <li key={r.id}>
                <button type="button" className="lien" aria-current={montree === r.id ? "true" : undefined} onClick={() => onVoir(r.id)}>
                  {nomDeRemise(r, remises)}
                </button>{" "}
                · {nomEleve(r.eleveId)}
                <p className="historique__date">
                  {jourEnMots(langue, r.remisLe, fuseau)}, {heureEnMots(langue, r.remisLe, fuseau)}
                </p>
                {suivies.map((x) => (
                  <p key={x.id} className="historique__retour">
                    <Icone nom="demi-tour" />
                    {x.texte ? (x.texte.length > 90 ? `${x.texte.slice(0, 90).trimEnd()}…` : x.texte) : t("sansRemarque")}
                  </p>
                ))}
              </li>
            );
          })}
        </ol>
      </div>
    </details>
  );
}
