"use client";

import { useLocale, useTimeZone, useTranslations } from "next-intl";
import { useState } from "react";
import { TexteLu } from "@/composants/copie/Blocs";
import type { Livre } from "@/composants/copie/contexte";
import { Icone } from "@/composants/Icone";
import type { Texte } from "@/domaine/copie";
import { de, majuscule } from "@/domaine/texte";
import { heureEnMots, jourEnMots } from "@/langues/formats";
import { souder } from "@/langues/souder";

/** Ce que l'élève lit d'une reprise demandée : la remarque, et le texte qu'il avait remis (F07.3). */
export type RemarqueLue = { texte: string; le: string };
export type TexteRemis = {
  /** « Bilal », ou rien quand c'est l'élève lui-même */
  par: string | null;
  le: string;
  texte: Texte;
};

/**
 * La remarque montrée seule, en grand, à la première ouverture d'une scène à reprendre,
 * pour l'élève qui s'en occupe (F07.3, idée du porteur, à l'essai). « J'ai lu, j'écris »
 * la range à côté du texte ; elle ne revient pas.
 */
export function RemarqueEnGrand({ prof, nomDonne, remarque, occupe, onLu }: { prof: string; nomDonne: "oui" | "non"; remarque: RemarqueLue; occupe: boolean; onLu: () => void }) {
  const t = useTranslations("eleveScene.remarque");
  const langue = useLocale();
  return (
    <section className="retour-grand" aria-labelledby="t-remarque">
      <header>
        <Icone nom="demi-tour" />
        <h2 id="t-remarque">{t("enGrand", { prof: majuscule(prof) })}</h2>
      </header>
      {remarque.texte ? (
        <p className="retour-grand__texte">{remarque.texte}</p>
      ) : (
        <p className="retour-grand__texte retour-grand__texte--sans">{souder(langue, t("sansRemarqueGrand", { prof, nomDonne }))}</p>
      )}
      <button type="button" className="btn btn--primaire btn--grand" disabled={occupe} aria-busy={occupe || undefined} onClick={onLu}>
        {t("jaiLu")}
        <Icone nom="fleche" />
      </button>
    </section>
  );
}

/**
 * « Remarque de Mme Laurent », à côté du texte : pendant la reprise, à la place de la
 * consigne ; après une nouvelle remise, repliée, pour vérifier qu'on y a répondu. Tout
 * élève du chapitre la lit ; elle dit à qui la reprise est signalée (F07-AC16).
 */
export function FicheRemarque({
  prof, nomDonne, remarque, pour, remis, replie, livre,
}: {
  prof: string;
  /** L'adulte a-t-il écrit le nom que lisent les élèves ? */
  nomDonne: "oui" | "non";
  remarque: RemarqueLue;
  /** À qui la reprise est signalée : « toi », le prénom d'un camarade, ou personne */
  pour: { moi: true } | { moi: false; prenom: string } | null;
  /** Le texte remis avant cette remarque, que l'élève peut relire */
  remis: TexteRemis | null;
  replie?: boolean;
  livre: Livre;
}) {
  const t = useTranslations("eleveScene.remarque");
  const langue = useLocale();
  const fuseau = useTimeZone();
  const [ouvert, setOuvert] = useState(false);
  const jour = (date: string) => jourEnMots(langue, date, fuseau);
  const dePrenom = (nom: string) => (langue === "fr" ? de(nom) : nom);
  const corps = (
    <div className="carnet-fiche__corps">
      {remarque.texte ? <p className="remarque__texte">{remarque.texte}</p> : <p className="sans-consigne">{t("sansRemarque")}</p>}
      <p className="retour__meta">
        {pour && !pour.moi ? t("pour", { jour: jour(remarque.le), prenom: pour.prenom }) : jour(remarque.le)}
      </p>
      {replie ? null : (
        <>
          {pour && !pour.moi ? <p className="retour__meta">{t("pourCamarade", { prenom: pour.prenom })}</p> : null}
          <p className="retour__meta">{t("hesites")}</p>
          {remis ? (
            <>
              <button type="button" className="btn btn--petit" aria-expanded={ouvert} onClick={() => setOuvert((o) => !o)}>
                <Icone nom="papier" />
                {remis.par
                  ? t(ouvert ? "masquerDe" : "voirDe", { dePrenom: dePrenom(remis.par), jour: jour(remis.le) })
                  : t(ouvert ? "masquerMon" : "voirMon", { jour: jour(remis.le) })}
              </button>
              {ouvert ? (
                <div className="remise-apercu">
                  <p className="remise-apercu__tete">
                    {remis.par
                      ? t("remisParLe", { nom: remis.par, jour: jour(remis.le), heure: heureEnMots(langue, remis.le, fuseau) })
                      : t("remisLe", { jour: jour(remis.le), heure: heureEnMots(langue, remis.le, fuseau) })}
                  </p>
                  <TexteLu texte={remis.texte} libelle={t("texteRemisLe", { jour: jour(remis.le) })} livre={livre} pourEleve />
                </div>
              ) : null}
            </>
          ) : null}
        </>
      )}
    </div>
  );
  if (replie) {
    return (
      <details className="carnet-fiche carnet-fiche--pli carnet-fiche--retour">
        <summary>
          <header>
            <Icone nom="demi-tour" />
            <h2>{souder(langue, t("titre", { prof, nomDonne }))}</h2>
          </header>
        </summary>
        {corps}
      </details>
    );
  }
  return (
    <section className="carnet-fiche carnet-fiche--retour" aria-labelledby="remarque-t">
      <header>
        <Icone nom="demi-tour" />
        <h2 id="remarque-t">{souder(langue, t("titre", { prof, nomDonne }))}</h2>
      </header>
      {corps}
    </section>
  );
}
