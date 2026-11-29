"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { REGLAGES_IA_HABITUELS, type ReglagesIa } from "@/domaine/aides-ia";
import { aidesOuvertes } from "@/langues/livre/langues";
import { useLangueDuProjet } from "./LangueDuProjet";

/**
 * Les réglages des aides IA de l'adulte, pour toute page de son espace (F13). Éteintes dans
 * « Mon compte », aucun ✦ ni bouton d'IA ne s'affiche, et les boutons doubles redeviennent
 * simples : chaque bouton d'IA demande `useAidesIa().proposer` avant de se montrer. Dans un projet
 * dont la langue n'a pas d'aides (F16-AC21), elles sont éteintes de même.
 */
const Contexte = createContext<ReglagesIa>(REGLAGES_IA_HABITUELS);

export function AidesIa({ reglages, children }: { reglages: ReglagesIa; children: ReactNode }) {
  return <Contexte.Provider value={reglages}>{children}</Contexte.Provider>;
}

export function useAidesIa(): ReglagesIa {
  const reglages = useContext(Contexte);
  const langue = useLangueDuProjet();
  const masquees = langue !== null && !aidesOuvertes(langue);
  return useMemo(() => (masquees ? { ...reglages, proposer: false } : reglages), [reglages, masquees]);
}
