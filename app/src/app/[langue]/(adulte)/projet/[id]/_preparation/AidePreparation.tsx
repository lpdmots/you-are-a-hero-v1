"use client";

import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useAidesIa } from "@/composants/AidesIa";
import { EcranAide, type QuestionAide } from "@/composants/EcranAide";
import { Icone } from "@/composants/Icone";
import { tutosDeLEcran } from "@/domaine/tutos";
import { reglerAide } from "../../../actions-compte";

/**
 * L'aide de la Préparation, à sa première ouverture puis par « Aide » (10 octobre 2026, reprise
 * pour le parcours en étapes le 18 octobre). La préparation peut impressionner : elle dit
 * d'abord que rien n'y est obligatoire (F02-AC07) ; aides proposées, que ce carnet donne leur
 * contexte aux aides de la suite (F02-AC02).
 */
export function AidePreparation({
  deClasse, aChoix, dejaVue, masquee, onCommencer,
}: {
  deClasse: boolean; aChoix: boolean; dejaVue: boolean; masquee: boolean; onCommencer: () => void;
}) {
  const t = useTranslations("preparation.aide");
  const tm = useTranslations("metier");
  const [, lancer] = useTransition();
  const { proposer } = useAidesIa();
  const questions: QuestionAide[] = [
    {
      question: t("queFait"),
      reponse: (
        <>
          <p>{deClasse ? t("queFaitClasse") : t("queFaitSeul")}</p>
          <ul className="aide-etape__taches">
            <li>{t("univers")}</li>
            <li>{t("personnages")}</li>
            <li>{t("enjeu")}</li>
            <li>{t("etapes")}</li>
          </ul>
        </>
      ),
    },
    {
      question: t("comment"),
      reponse: <p>{deClasse ? t("commentClasse") : t("commentSeul")}</p>,
    },
    ...(deClasse
      ? [
          {
            question: t("avecLaClasse"),
            reponse: <p>{t("avecLaClasseReponse")}</p>,
          },
        ]
      : []),
    ...(proposer
      ? [
          {
            question: t("ia"),
            reponse: (
              <>
                <p>{t.rich("iaBouton", { ia: () => <Icone nom="ia" /> })}</p>
                <p>{t("iaGuide")}</p>
              </>
            ),
          },
        ]
      : []),
    {
      question: aChoix ? t("facultativesChoix") : t("facultativesObjets"),
      reponse: <p>{aChoix ? t("facultativesChoixReponse") : t("facultativesObjetsReponse")}</p>,
    },
  ];
  return (
    <EcranAide
      titre={tm("onglets.preparation")}
      tutos={tutosDeLEcran("preparation", { aChoix, deClasse })}
      dejaVue={dejaVue}
      masquee={masquee}
      onCommencer={() => {
        // L'aide ne revient pas avant la visite suivante
        document.cookie = "aide-preparation=vue; path=/; samesite=lax";
        onCommencer();
      }}
      onMasquer={(m) => lancer(() => reglerAide("preparation", m))}
      questions={questions}
    />
  );
}
