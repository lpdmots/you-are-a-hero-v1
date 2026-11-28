"use client";

import { useTranslations } from "next-intl";
import { Icone } from "./Icone";
import { useAidesIa } from "./AidesIa";

/**
 * Le bouton double d'une liste qui s'enrichit (F13.4, F13.5) : une large partie nommée ajoute à
 * la main, une petite partie ✦ fait ajouter par l'IA. Aides éteintes dans « Mon compte », il
 * redevient un bouton simple (F13, cadre commun).
 */
export function BoutonDouble({
  libelle, nomIa, onMain, onIa, attente, desactive, primaire,
}: {
  libelle: string;
  /** Ce que fait la partie ✦, pour le clavier et la bulle : « Demander une question à l'IA » */
  nomIa: string;
  onMain: () => void;
  onIa: () => void;
  /** L'IA prépare sa réponse : la partie ✦ attend */
  attente?: boolean;
  desactive?: boolean;
  /** Le bouton principal de l'écran : la partie nommée pleine, la partie ✦ reste pâle */
  primaire?: boolean;
}) {
  const { proposer } = useAidesIa();
  const t = useTranslations("composants");
  return (
    <span className={`double${proposer ? "" : " double--seul"}${primaire ? " double--primaire" : ""}`}>
      <button type="button" className="double__main" data-ouvre-ajout="" onClick={onMain} disabled={desactive}>
        <Icone nom="plus" />
        {libelle}
      </button>
      {proposer ? (
        <button
          type="button"
          className="double__ia"
          onClick={onIa}
          disabled={desactive || attente}
          aria-busy={attente || undefined}
          aria-label={nomIa}
          title={t("demanderIa")}
        >
          <Icone nom="ia" />
        </button>
      ) : null}
    </span>
  );
}
