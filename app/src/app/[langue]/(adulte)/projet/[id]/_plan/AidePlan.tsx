"use client";

import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { EcranAide, type QuestionAide } from "@/composants/EcranAide";
import { tutosDeLEcran } from "@/domaine/tutos";
import { reglerAide } from "../../../actions-compte";

/** L'aide de « Parties et chapitres », à sa première ouverture puis par « Aide » (F03.1). */
export function AidePlan({
  deClasse, aChoix, dejaVue, masquee, onCommencer,
}: {
  deClasse: boolean; aChoix: boolean; dejaVue: boolean; masquee: boolean; onCommencer: () => void;
}) {
  const [, lancer] = useTransition();
  const t = useTranslations("plan.aide");
  const tm = useTranslations("metier");
  const questions: QuestionAide[] = [
    {
      question: t("ici"),
      reponse: (
        <>
          <p>{t("iciReponse")}</p>
          <ul className="aide-etape__taches">
            <li>{t("tacheParties")}</li>
            <li>{t("tacheScenes")}</li>
            {deClasse ? <li>{t("tacheEleves")}</li> : null}
            {aChoix ? <li>{t("tacheDepart")}</li> : null}
          </ul>
        </>
      ),
    },
    {
      question: t("difference"),
      reponse: (
        <p>
          {t("differenceReponse")} {aChoix ? t("differenceChoix") : t("differenceClassique")}
        </p>
      ),
    },
    ...(deClasse
      ? [
          {
            question: t("qui"),
            reponse: <p>{t("quiReponse")}</p>,
          },
        ]
      : []),
    // Le « + » des chemins, dit ici et dans le « i » du chapitre (F03.1, « Chemins en atelier »)
    ...(aChoix
      ? [
          {
            question: t("construire"),
            reponse: <p>{t("construireReponse")}</p>,
          },
        ]
      : []),
    {
      question: t("ordre"),
      reponse: <p>{t("ordreReponse")}</p>,
    },
    {
      question: t("erreur"),
      reponse: <p>{t("erreurReponse")}</p>,
    },
  ];
  return (
    <EcranAide
      titre={tm("onglets.plan")}
      tutos={tutosDeLEcran("plan", { aChoix, deClasse })}
      dejaVue={dejaVue}
      masquee={masquee}
      onCommencer={() => {
        // L'aide ne revient pas avant la visite suivante
        document.cookie = "aide-plan=vue; path=/; samesite=lax";
        onCommencer();
      }}
      onMasquer={(m) => lancer(() => reglerAide("plan", m))}
      questions={questions}
    />
  );
}
