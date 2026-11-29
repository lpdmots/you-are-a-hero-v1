"use client";

import { useTranslations } from "next-intl";
import { Icone } from "@/composants/Icone";
import { LecteurEnLigne } from "@/composants/lecture/LecteurEnLigne";
import type { SourceImage } from "@/composants/lecture/Passage";
import type { Langue } from "@/langues/langues";
import type { VersionPartagee } from "@/domaine/partage";

/** Le lecteur du lien : les images par le même lien, en deux tailles ; la lecture retenue sur l'appareil (F12-AC19). */
export function LecteurParLeLien({ code, version, site }: { code: string; version: VersionPartagee; /** La langue du site, celle de l'adresse : elle fait son nom, dans la mention et le retour à l'accueil */ site: Langue }) {
  const source: SourceImage = (image, symbole) => {
    const base = `/images/lire/${encodeURIComponent(code)}/${image}`;
    return symbole ? { src: `${base}?v=1` } : { src: `${base}?v=1`, srcSet: `${base}?v=1 900w, ${base} 2600w`, sizes: "(max-width: 720px) 100vw, 680px" };
  };
  return <LecteurEnLigne version={version} source={source} memoire={{ sorte: "appareil", cle: `lecture:${code.replace(/[\s-]/g, "").toLowerCase()}` }} mention site={site} />;
}

/** « Momentanément indisponible » : réessayer d'un geste, sans chercher comment recharger la page. */
export function Reessayer() {
  const t = useTranslations("bibliotheque.absent");
  return (
    <button type="button" className="btn" onClick={() => window.location.reload()}>
      <Icone nom="refaire" />
      {t("reessayer")}
    </button>
  );
}
