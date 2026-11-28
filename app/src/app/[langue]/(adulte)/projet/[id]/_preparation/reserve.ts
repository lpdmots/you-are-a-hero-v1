"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { MESSAGES_IA } from "@/domaine/aides-ia";
import { prendreDansLaReserve, type Rubrique } from "@/domaine/preparation";
import type { ReponsePreparation, SorteAidePreparation } from "@/serveur/preparation-ia";
import { appelerUneAide } from "@/composants/PlusDEtoiles";

/**
 * Demande une aide de la Préparation par son adresse (F13.4) ; une panne se dit comme un refus, par `panne`
 * (« L'aide n'a pas répondu… », dans la langue de l'écran).
 */
export async function demanderALaPreparation(
  projetId: string, etape: Rubrique, sorte: SorteAidePreparation, heros: string | null, panne: string,
): Promise<ReponsePreparation> {
  try {
    const r = await appelerUneAide("/ia/preparation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projet: projetId, etape, sorte, heros }),
    });
    if (!r.ok && r.status !== 401 && r.status !== 500) return { ok: false, message: panne };
    return (await r.json()) as ReponsePreparation;
  } catch {
    return { ok: false, message: panne };
  }
}


/**
 * La réserve de l'IA pour une liste d'une étape (F13.4) : une demande en rend six, livrées une à
 * une à chaque clic, sans nouvel appel. `jeter` la vide dès que l'étape change (une idée notée
 * ou changée d'état, le texte retenu modifié, l'orientation modifiée), pour que la demande
 * suivante parte du contexte du moment (F13-AC14).
 */
export function useReserveIa({
  projetId, etape, heros = null, sorte, deja, avantDeDemander, ajouter,
}: {
  projetId: string;
  etape: Rubrique;
  /** Dans l'étape Personnages, le héros de l'onglet (F10.2, 18 octobre 2026) */
  heros?: string | null;
  sorte: "questions" | "idees";
  /** Ce que la liste contient déjà : rien de ce qui y est n'est livré une seconde fois */
  deja: string[];
  /** Enregistre ce qui attend encore (texte retenu, orientation) : le serveur relit la base */
  avantDeDemander: () => Promise<void>;
  /** Ajoute l'élément livré à la liste, marqué comme venant de l'IA */
  ajouter: (texte: string) => Promise<{ ok: boolean; erreur?: string }>;
}) {
  const t = useTranslations("preparation.etape");
  const tm = useTranslations("metier");
  // Une question ou une idée qui ne vient pas : aucun texte n'était en jeu (révision de novembre 2026)
  const pasDeReponse = t("pasDeReponse");
  const [attente, setAttente] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [reste, setReste] = useState<string | null>(null);
  const reserve = useRef<string[]>([]);
  // Lu dans les gestes : la liste du moment, pas celle du rendu qui a créé le geste
  const liste = useRef(deja);
  useEffect(() => {
    liste.current = deja;
  });

  const livrer = async (element: string) => {
    const fait = await ajouter(element);
    if (!fait.ok) setErreur(fait.erreur ?? t("nonEnregistre"));
  };

  /** Un clic sur ✦ : l'élément suivant de la réserve, ou une nouvelle demande quand elle est vide. */
  const prendre = async () => {
    if (attente) return;
    setErreur(null);
    const ici = prendreDansLaReserve(reserve.current, liste.current);
    if (ici.element) {
      reserve.current = ici.reste;
      return livrer(ici.element);
    }
    setAttente(true);
    await avantDeDemander();
    const panne = tm("ia.pasDeReponse");
    const r = await demanderALaPreparation(projetId, etape, sorte, heros, panne);
    if (!r.ok || r.sorte === "retenons") {
      setAttente(false);
      // La panne de l'adresse arrive en français tant qu'elle n'a pas sa traduction
      return setErreur(r.ok || r.message === panne || r.message === MESSAGES_IA.pasDeReponse ? pasDeReponse : r.message);
    }
    setReste(r.reste);
    const recue = prendreDansLaReserve(r.elements, liste.current);
    reserve.current = recue.reste;
    if (recue.element) await livrer(recue.element);
    else setErreur(pasDeReponse);
    setAttente(false);
  };

  return {
    attente,
    erreur,
    reste,
    prendre,
    jeter: () => {
      reserve.current = [];
    },
  };
}
