import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { ESPACES_DES_ECRANS, textesDuNavigateur, type Espace } from "@/langues/catalogues";
import { FUSEAU_PAR_DEFAUT } from "@/langues/formats";
import { langueOuSource } from "@/langues/langues";

/**
 * Les textes des écrans de l'application, pour les composants du navigateur (F16, lot 2) : l'espace de
 * l'adulte, l'entrée, le paiement, et les pages des élèves, qui partagent la copie et « Chemins ». Les pages
 * publiques n'en emportent qu'une petite partie (la racine). Un fournisseur imbriqué remplace celui de la
 * racine : il reprend donc aussi ses textes. Une page qui n'a besoin que de quelques espaces (le lecteur public)
 * les nomme, pour rester légère. Le fuseau est celui de qui lit (F16.6) : la classe pour un élève, le compte pour
 * l'adulte ; les composants du navigateur le lisent par `useTimeZone`.
 */
export async function TextesDesEcrans({ params, espaces = ESPACES_DES_ECRANS, fuseau = FUSEAU_PAR_DEFAUT, children }: { params: Promise<{ langue: string }>; espaces?: readonly Espace[]; fuseau?: string; children: ReactNode }) {
  const langue = langueOuSource((await params).langue);
  return (
    <NextIntlClientProvider locale={langue} messages={textesDuNavigateur(langue, espaces)} timeZone={fuseau}>
      {children}
    </NextIntlClientProvider>
  );
}
