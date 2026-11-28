"use client";

import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { EcranAide } from "@/composants/EcranAide";
import { tutosDeLEcran } from "@/domaine/tutos";
import { reglerAide } from "../actions-compte";

/** L'aide de « Mes classes », rouverte par « Aide » depuis la liste comme depuis une classe. */
export function AideClasses({ dejaVue, masquee, onCommencer }: { dejaVue: boolean; masquee: boolean; onCommencer: () => void }) {
  const t = useTranslations("classes");
  const [, lancer] = useTransition();
  return (
    <EcranAide
      titre={t("titre")}
      tutos={tutosDeLEcran("classes")}
      dejaVue={dejaVue}
      masquee={masquee}
      onCommencer={() => {
        // L'aide ne revient pas avant la visite suivante
        document.cookie = "aide-classes=vue; path=/; samesite=lax";
        onCommencer();
      }}
      onMasquer={(m) => lancer(() => reglerAide("classes", m))}
      questions={[
        {
          question: t("aideQuestion"),
          reponse: (
            <>
              <p>{t("aide.ici")}</p>
              <ul className="aide-etape__taches">
                <li>{t("aide.inscrire")}</li>
                <li>{t("aide.etiquettes")}</li>
                <li>{t("aide.horaires")}</li>
              </ul>
            </>
          ),
        },
        { question: t("aide.connexion"), reponse: <p>{t("aide.connexionReponse")}</p> },
        { question: t("aide.oubli"), reponse: <p>{t("aide.oubliReponse")}</p> },
        { question: t("aide.annee"), reponse: <p>{t("aide.anneeReponse")}</p> },
      ]}
    />
  );
}
