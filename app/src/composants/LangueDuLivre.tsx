"use client";

import { useLocale, useTranslations } from "next-intl";
import { BALISES, estLangue } from "@/langues/langues";
import { AUTRES_LANGUES_DU_LIVRE, LANGUES_COMPLETES_DU_LIVRE, NOMS_DES_LANGUES_DU_LIVRE, type LangueDuLivre } from "@/langues/livre/langues";

/** Le nom de la langue du livre dans celle de l'écran : « allemand », « anglais britannique », « polonais »… */
export function useNomDeLaLangueDuLivre(): (langue: LangueDuLivre) => string {
  const ecran = useLocale();
  return (langue) => {
    try {
      return new Intl.DisplayNames([estLangue(ecran) ? BALISES[ecran] : ecran], { type: "language" }).of(langue) ?? NOMS_DES_LANGUES_DU_LIVRE[langue];
    } catch {
      return NOMS_DES_LANGUES_DU_LIVRE[langue];
    }
  };
}

/**
 * La langue du livre, à choisir (F16.1, F16-AC08) : les langues complètes d'abord, les trois autres sous leur nom.
 * Chacune dans sa propre langue, comme celle de la classe.
 */
export function ChoixDeLaLangueDuLivre({ id, langue, onChoisir, disabled }: { id: string; langue: LangueDuLivre; onChoisir: (l: LangueDuLivre) => void; disabled?: boolean }) {
  const t = useTranslations("projets.langueDuLivre");
  const option = (l: LangueDuLivre) => (
    <option key={l} value={l} lang={l}>
      {NOMS_DES_LANGUES_DU_LIVRE[l]}
    </option>
  );
  return (
    <select className="pchamp" id={id} value={langue} disabled={disabled} onChange={(e) => onChoisir(e.target.value as LangueDuLivre)}>
      {LANGUES_COMPLETES_DU_LIVRE.map(option)}
      <optgroup label={t("autres")}>{AUTRES_LANGUES_DU_LIVRE.map(option)}</optgroup>
    </select>
  );
}
