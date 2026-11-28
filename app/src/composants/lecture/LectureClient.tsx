"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

function Ouverture() {
  const t = useTranslations("lecture.commun");
  return <p className="lecture__attente">{t("ouverture")}</p>;
}

/**
 * La lecture ne se dessine que dans le navigateur : elle reprend, au retour d'une scène, ce que
 * la page avait gardé (`sessionStorage`), que le serveur ne connaît pas.
 */
export const LectureClient = dynamic(() => import("./Lecture"), {
  ssr: false,
  loading: () => <Ouverture />,
});
