"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Dialogue } from "@/composants/Dialogue";
import { nomPourEleves } from "@/domaine/eleves";
import { fautConfirmer, referenceScene, travailDans, type ElevePlan, type Plan } from "@/domaine/recit";
import { formaterListe } from "@/langues/formats";

type Sorte = "partie" | "chapitre" | "scene";
type Demande = { nom: string; faits: string[]; faire: () => void };

/**
 * « Supprimer » un élément qui a du texte demande d'abord confirmation : le dialogue dit
 * le nombre de scènes écrites et les élèves qui y ont écrit, et que rien n'est effacé
 * (F03-AC13, AC22). Un élément sans texte se supprime tout de suite, avec « Annuler »
 * dans le message.
 */
export function useConfirmerSuppression({ plan, eleves }: { plan: Plan; eleves: ElevePlan[] }): {
  /**
   * nom : comme il se dit dans une phrase — « La lisière », ou « S015 « Le pont » ».
   * `sansTexteSansDemander` : depuis le schéma des chemins, une scène sans texte part sans
   * confirmation même si un choix y mène (F03-AC56) — sa flèche reste à l'écran, marquée.
   */
  demander: (sorte: Sorte, id: string, nom: string, faire: () => void, sansTexteSansDemander?: boolean) => void;
  dialogue: ReactNode;
} {
  const t = useTranslations("plan.suppression");
  const tc = useTranslations("plan.commun");
  const langue = useLocale();
  const [demande, setDemande] = useState<Demande | null>(null);
  return {
    demander: (sorte, id, nom, faire, sansTexteSansDemander = false) => {
      const w = travailDans(plan, sorte, id);
      // Sans texte et sans choix qui y mène, rien à annoncer : la suppression part tout de suite
      if (fautConfirmer(w, sansTexteSansDemander) === false) return faire();
      const auteurs = w.auteurs.flatMap((a) => {
        const e = eleves.find((x) => x.id === a);
        return e ? [nomPourEleves(e, eleves)] : [];
      });
      const faits: string[] = [];
      if (sorte === "scene") {
        if (w.ecrites) faits.push(t("sceneAUnTexte"));
      } else if (w.ecrites) {
        faits.push(
          sorte === "partie"
            ? t("partieContenu", { nbChapitres: w.chapitres, scenes: w.scenes, ecrites: w.ecrites })
            : t("chapitreContenu", { scenes: w.scenes, ecrites: w.ecrites }),
        );
      }
      if (auteurs.length) faits.push(t("auteurs", { auteurs: formaterListe(langue, auteurs), n: auteurs.length }));
      // Le lien affecté est annoncé, et ne sera redirigé vers aucune autre scène (F03-AC13, AC14)
      if (w.menentIci.length) {
        const depuis = formaterListe(langue, w.menentIci.map((s) => referenceScene(s.reference)));
        faits.push(t("menentIci", { n: w.menentIci.length, depuis }));
      }
      faits.push(t("rienEfface"));
      setDemande({ nom, faits, faire });
    },
    dialogue: demande ? (
      <Dialogue
        titre={t("titre", { nom: demande.nom })}
        onFermer={() => setDemande(null)}
        boutons={
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => {
              const { faire } = demande;
              setDemande(null);
              faire();
            }}
          >
            {tc("supprimer")}
          </button>
        }
      >
        <ul className="dialogue__faits">
          {demande.faits.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Dialogue>
    ) : null,
  };
}
