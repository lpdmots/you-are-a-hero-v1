"use client";

import { useEffect, useState } from "react";
import { adresseDansLaLangue, lireLAdresse, type Sites } from "@/langues/adresses";
import { LANGUES, NOMS_DES_LANGUES, type Langue } from "@/langues/langues";

/**
 * Le choix de la langue, au pied des pages publiques (F16.2, F16-AC06) : les cinq langues, chacune écrite dans
 * la sienne, la langue de la page marquée. Aucun renvoi d'après la langue du navigateur : on choisit.
 *
 * Les pages publiques se gardent en cache, la même pour tous : le premier rendu mène à l'accueil de chaque
 * langue, puis, dans le navigateur, chaque lien prend la même page dans l'autre langue.
 */
export function ChoixDeLaLangue({ langue, sites, libelle, className }: { langue: Langue; sites: Sites; libelle: string; className?: string }) {
  const [interne, setInterne] = useState("/");
  useEffect(() => {
    const lue = lireLAdresse(window.location.host, window.location.pathname);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- l'adresse vue ne se lit qu'une fois la page dans le navigateur
    if (lue.publique) setInterne(lue.interne);
  }, []);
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
