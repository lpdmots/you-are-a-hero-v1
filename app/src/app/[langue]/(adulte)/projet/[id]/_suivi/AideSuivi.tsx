"use client";

import { useTranslations } from "next-intl";
import { useTransition, type ReactNode } from "react";
import { EcranAide, type QuestionAide } from "@/composants/EcranAide";
import { TamponScene } from "@/composants/TamponScene";
import { tutosDeLEcran } from "@/domaine/tutos";
import { reglerAide } from "../../../actions-compte";

/**
 * La légende des états : chaque tampon, et à qui est le tour (F06.5). Sans elle, « Validé »
 * et « Prête » se confondaient. Un projet personnel n'en a que trois (F06-AC91).
 */
export function LegendeDesEtats({ deClasse }: { deClasse: boolean }) {
  const t = useTranslations("suivi.legende");
  const b = (m: ReactNode) => <b>{m}</b>;
  return (
    // Dans l'ordre du chemin d'une scène, comme la rangée des tampons (révision de novembre 2026)
    <ul className="legende-etats">
      <li>
        <TamponScene etat="cours" vide />
        <span>{t("vide")}</span>
      </li>
      <li>
        <TamponScene etat="cours" vide={false} />
        <span>{deClasse ? t("coursClasse") : t("coursSeul")}</span>
      </li>
      {deClasse ? (
        <>
          <li>
            <TamponScene etat="valider" vide={false} />
            <span>{t.rich("valider", { b })}</span>
          </li>
          <li>
            <TamponScene etat="reprendre" vide={false} />
            <span>{t.rich("reprendre", { b })}</span>
          </li>
          <li>
            <TamponScene etat="valide" vide={false} />
            <span>{t.rich("valide", { b })}</span>
          </li>
        </>
      ) : null}
      <li>
        <TamponScene etat="prete" vide={false} />
        <span>{t("prete")}</span>
      </li>
    </ul>
  );
}

/**
 * L'aide du Suivi, à l'ouverture de l'onglet puis par « Aide » (F06-AC59) : la même que
 * celle d'une étape du Livre. Peu de questions, pour ne pas perdre le lecteur.
 */
export function AideSuivi({ deClasse, dejaVue, masquee, onCommencer }: { deClasse: boolean; dejaVue: boolean; masquee: boolean; onCommencer: () => void }) {
  const [, lancer] = useTransition();
  const t = useTranslations("suivi");
  const tm = useTranslations("metier");
  const questions: QuestionAide[] = [
    {
      question: t("aide.ici"),
      reponse: deClasse ? (
        <>
          <p>{t("aide.iciClasse")}</p>
          <ul className="aide-etape__taches">
            <li>{t("aide.relire", { etat: tm("etats.valider") })}</li>
            <li>{t("aide.voir", { vue: t("vueEleves") })}</li>
            <li>{t("aide.imprimer")}</li>
          </ul>
        </>
      ) : (
        <p>{t("aide.iciSeul")}</p>
      ),
    },
    { question: t("aide.etats"), reponse: <LegendeDesEtats deClasse={deClasse} /> },
    ...(deClasse
      ? [
          { question: t("aide.qui"), reponse: <p>{t("quiSEnOccupe")}</p> },
          { question: t("aide.fiches"), reponse: <p>{t("aide.fichesReponse")}</p> },
        ]
      : []),
  ];
  return (
    <EcranAide
      titre={tm("onglets.suivi")}
      tutos={tutosDeLEcran("suivi", { aChoix: true, deClasse })}
      dejaVue={dejaVue}
      masquee={masquee}
      onCommencer={() => {
        // L'aide ne revient pas avant la visite suivante
        document.cookie = "aide-suivi=vue; path=/; samesite=lax";
        onCommencer();
      }}
      onMasquer={(m) => lancer(() => reglerAide("suivi", m))}
      questions={questions}
    />
  );
}
