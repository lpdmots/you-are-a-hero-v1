"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { LangueDuLivre } from "@/langues/livre/langues";

/**
 * La langue du livre, pour toute page de son projet (F16.5) : elle dit si les aides de l'IA s'y montrent
 * (F16-AC21), et dans quelle langue la dictée écoute. Hors d'un projet, aucune.
 */
const Contexte = createContext<LangueDuLivre | null>(null);

export function LangueDuProjet({ langue, children }: { langue: LangueDuLivre; children: ReactNode }) {
  return <Contexte.Provider value={langue}>{children}</Contexte.Provider>;
}

export const useLangueDuProjet = (): LangueDuLivre | null => useContext(Contexte);
