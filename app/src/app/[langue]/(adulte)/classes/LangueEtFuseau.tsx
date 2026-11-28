"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";
import { decalageDuFuseau, fuseauxDuChoix, villeDuFuseau } from "@/domaine/fuseaux";
import { de } from "@/domaine/texte";
import { BALISES, LANGUES, NOMS_DES_LANGUES, type Langue } from "@/langues/langues";

/** Le nom d'une langue dans celle de l'écran : « allemand », « German », « Deutsch »… */
export function nomDeLaLangue(ecran: string, langue: Langue): string {
  try {
    return new Intl.DisplayNames([BALISES[ecran as Langue] ?? ecran], { type: "language" }).of(langue) ?? langue;
  } catch {
    return langue;
  }
}

/**
 * « Écrans des élèves en allemand · heure de Berlin » : la langue et l'heure de la classe en une ligne (F16.6),
 * telles qu'elles sont proposées ou réglées.
 */
export function useLigneLangueEtFuseau(langue: Langue, fuseau: string): string {
  const t = useTranslations("classes.langueEtFuseau");
  const ecran = useLocale();
  const ville = villeDuFuseau(fuseau, ecran);
  return t("ligne", { langue: nomDeLaLangue(ecran, langue), ville, deVille: de(ville) });
}

/**
 * Les deux choix de la classe (F16-AC23, AC24) : la langue de ses élèves, l'heure de la classe. Chacun a sa
 * phrase d'aide courte ; les fuseaux sont ceux de l'Europe, des Amériques, de l'Océanie, de l'Afrique et de
 * l'outre-mer, celui de la classe compris.
 */
export function LangueEtFuseau({
  id, langue, fuseau, onLangue, onFuseau,
}: {
  id: string;
  langue: Langue;
  fuseau: string;
  onLangue: (l: Langue) => void;
  onFuseau: (f: string) => void;
}) {
  const t = useTranslations("classes.langueEtFuseau");
  const ecran = useLocale();
  const fuseaux = useMemo(() => {
    const maintenant = new Date();
    return fuseauxDuChoix(fuseau).map((f) => ({ f, libelle: t("fuseauOption", { ville: villeDuFuseau(f, ecran), decalage: decalageDuFuseau(f, maintenant) }) }));
  }, [fuseau, t, ecran]);
  return (
    <>
      <section>
        <h3>
          <label htmlFor={`${id}-langue`}>{t("langue")}</label>
        </h3>
        <select className="pchamp" id={`${id}-langue`} value={langue} onChange={(e) => onLangue(e.target.value as Langue)} aria-describedby={`${id}-langue-aide`}>
          {LANGUES.map((l) => (
            <option key={l} value={l} lang={l}>
              {NOMS_DES_LANGUES[l]}
            </option>
          ))}
        </select>
        <p id={`${id}-langue-aide`}>{t("langueAide")}</p>
      </section>
      <section>
        <h3>
          <label htmlFor={`${id}-fuseau`}>{t("fuseau")}</label>
        </h3>
        <select className="pchamp" id={`${id}-fuseau`} value={fuseau} onChange={(e) => onFuseau(e.target.value)} aria-describedby={`${id}-fuseau-aide`}>
          {fuseaux.map(({ f, libelle }) => (
            <option key={f} value={f}>
              {libelle}
            </option>
          ))}
        </select>
        <p id={`${id}-fuseau-aide`}>{t("fuseauAide")}</p>
      </section>
    </>
  );
}
