import { useTranslations } from "next-intl";
import { EntreeIllustree } from "@/composants/EntreeIllustree";
import { LienDAccueil } from "@/composants/LienDAccueil";

/** Une adresse qui ne mène à rien, dans la langue de la page (F16, preuve du lot 1 : F16-AC38). */
export default function Introuvable() {
  const t = useTranslations("introuvable");
  return (
    <EntreeIllustree titre={t("titre")} aide={t("aide")}>
      <p>
        <LienDAccueil className="btn btn--primaire btn--grand">
          {t("retour")}
        </LienDAccueil>
      </p>
    </EntreeIllustree>
  );
}
