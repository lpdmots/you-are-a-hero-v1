"use client";

import { useTranslations } from "next-intl";
import { SIGNES_ACTION, type SigneAction } from "@/domaine/preparation";
import { Icone } from "./Icone";

/**
 * Le signe d'une action de jeu ou d'une formule (F04.2) : quatre petits boutons côte à côte,
 * celui qui sert en graphite, comme une bascule. Le crayon est le signe par défaut.
 */
export function Signes({
  valeur, onChange, libelle, gardeLeCurseur = false,
}: {
  valeur: SigneAction; onChange: (signe: SigneAction) => void; libelle?: string;
  /** Dans la copie, le clic ne prend pas le curseur au texte */
  gardeLeCurseur?: boolean;
}) {
  // Les noms des signes, mot pour mot ceux de `NOMS_DES_SIGNES`
  const t = useTranslations("composants.signes");
  return (
    <span className="signes" role="radiogroup" aria-label={libelle ?? t("libelle")}>
      {SIGNES_ACTION.map((signe) => (
        <button
          key={signe}
          type="button"
          role="radio"
          aria-checked={valeur === signe}
          aria-label={t(signe)}
          title={t(signe)}
          onMouseDown={gardeLeCurseur ? (ev) => ev.preventDefault() : undefined}
          onClick={(ev) => {
            ev.stopPropagation();
            onChange(signe);
          }}
        >
          <Icone nom={signe} />
        </button>
      ))}
    </span>
  );
}
