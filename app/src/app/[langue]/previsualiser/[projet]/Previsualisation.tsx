"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Icone } from "@/composants/Icone";
import { LecteurEnLigne } from "@/composants/lecture/LecteurEnLigne";
import type { SourceImage } from "@/composants/lecture/Passage";
import type { VersionPartagee } from "@/domaine/partage";

/** Les images de l'atelier, que l'adulte voit déjà ; la même page que le lecteur, sans rien retenir. */
export function Previsualisation({ projetId, version }: { projetId: string; version: VersionPartagee }) {
  const t = useTranslations("partage.previsualisation");
  const source: SourceImage = (image, symbole) =>
    symbole ? { src: `/images/${image}?v=1` } : { src: `/images/${image}?v=1`, srcSet: `/images/${image}?v=1 900w, /images/${image} 2600w`, sizes: "(max-width: 720px) 100vw, 680px" };
  return (
    <LecteurEnLigne
      version={version}
      source={source}
      memoire={{ sorte: "aucune" }}
      bandeau={
        <p className="lecteur__bandeau">
          <span>
            <Icone nom="oeil" />
            {/* D'un seul tenant : l'écart entre les éléments du bandeau ne tient pas lieu d'espace avant « : » */}
            <bdi>{t.rich("bandeau", { b: (m) => <b>{m}</b> })}</bdi>
          </span>
          <Link className="lien" href={`/projet/${projetId}/livre?etape=sortie&volet=partager`}>
            <Icone nom="fleche-g" />
            {t("retour")}
          </Link>
        </p>
      }
    />
  );
}
