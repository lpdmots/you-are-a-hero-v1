"use client";

import { useEffect, useState } from "react";
import { adresseDansLaLangue, lireLAdresse, type Sites } from "@/langues/adresses";
import { LANGUES, NOMS_DES_LANGUES, type Langue } from "@/langues/langues";
import { Icone } from "./Icone";
import { Menu } from "./Menu";

/**
 * La page vue, sans sa langue : les pages publiques se gardent en cache, la même pour tous ; le premier rendu
 * mène à l'accueil de chaque langue, puis, dans le navigateur, chaque lien prend la même page dans l'autre langue.
 */
function usePageVue(): string {
  const [interne, setInterne] = useState("/");
  useEffect(() => {
    const lue = lireLAdresse(window.location.host, window.location.pathname);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- l'adresse vue ne se lit qu'une fois la page dans le navigateur
    if (lue.publique) setInterne(lue.interne);
  }, []);
  return interne;
}

/**
 * Le choix de la langue, au pied des pages publiques (F16.2, F16-AC06) : les cinq langues, chacune écrite dans
 * la sienne, la langue de la page marquée. Aucun renvoi d'après la langue du navigateur : on choisit.
 */
export function ChoixDeLaLangue({ langue, sites, libelle, className }: { langue: Langue; sites: Sites; libelle: string; className?: string }) {
  const interne = usePageVue();
  return (
    <nav className={className} aria-label={libelle}>
      <ul>
        {LANGUES.map((l) => (
          <li key={l}>
            {l === langue ? (
              <span aria-current="true" lang={l}>
                {NOMS_DES_LANGUES[l]}
              </span>
            ) : (
              <a href={adresseDansLaLangue(l, interne, sites)} hrefLang={l} lang={l}>
                {NOMS_DES_LANGUES[l]}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Le même choix dans l'en-tête des pages publiques (F16-AC06, révisé le 5 décembre 2026) : un globe et le code
 * de la langue de la page, qui ouvrent les cinq langues, chacune écrite dans la sienne. Pas de drapeau : il
 * dirait un pays, et une langue se parle dans plusieurs.
 */
export function LangueEnTete({ langue, sites, libelle, className }: { langue: Langue; sites: Sites; libelle: string; className?: string }) {
  const interne = usePageVue();
  return (
    <Menu
      libelle={`${libelle} (${NOMS_DES_LANGUES[langue]})`}
      className={className}
      bouton={
        <>
          <Icone nom="langue" />
          <span aria-hidden="true">{langue.toUpperCase()}</span>
          <Icone nom="chevron-bas" />
        </>
      }
    >
      {() =>
        LANGUES.map((l) =>
          l === langue ? (
            <span key={l} aria-current="true" lang={l}>
              {NOMS_DES_LANGUES[l]}
              <Icone nom="coche" />
            </span>
          ) : (
            <a key={l} href={adresseDansLaLangue(l, interne, sites)} hrefLang={l} lang={l}>
              {NOMS_DES_LANGUES[l]}
            </a>
          ),
        )
      }
    </Menu>
  );
}
