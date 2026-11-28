import Link from "next/link";
import { useTranslations } from "next-intl";
import { EntreeIllustree } from "@/composants/EntreeIllustree";

/** Une adresse qui ne mène à rien, dans la langue de la page (F16, preuve du lot 1 : F16-AC38). */
export default function Introuvable() {
  const t = useTranslations("introuvable");
  return (
    <EntreeIllustree titre={t("titre")} aide={t("aide")}>
      <p>
        <Link className="btn btn--primaire btn--grand" href="/">
          {t("retour")}
        </Link>
      </p>
    </EntreeIllustree>
  );
}
