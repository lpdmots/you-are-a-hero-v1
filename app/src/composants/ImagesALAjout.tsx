"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, useTransition } from "react";
import { reglerAidesIa } from "@/app/[langue]/(adulte)/actions-compte";
import { enRoute } from "@/app/[langue]/(adulte)/projet/actions-images-creees";
import { useAidesIa } from "./AidesIa";
import { Icone } from "./Icone";
import { demanderAuxImages } from "./imagesCreees";
import { useTextesDesImages } from "./importer";

/**
 * Les images en route (F10.1, reprise du 18 octobre 2026) : une image demandée pour le projet, une
 * partie ou un chapitre se crée côté serveur et se pose d'office à son arrivée, que la page reste
 * ouverte ou non. Les cartes des éléments qui l'attendent portent un petit signe ; la page suit les
 * demandes du projet et se relit quand une image arrive. L'image créée d'office à l'ajout d'une
 * partie ou d'un chapitre par l'IA passe par le même chemin.
 */

let enAttente: ReadonlySet<string> = new Set();
const abonnes = new Set<() => void>();
const remplacer = (ids: Iterable<string>) => {
  enAttente = new Set(ids);
  for (const a of abonnes) a();
};
const abonner = (a: () => void) => {
  abonnes.add(a);
  return () => abonnes.delete(a);
};
const VIDE: ReadonlySet<string> = new Set();
const lire = () => enAttente;

/** L'élément attend-il son image ? */
export const useImageEnAttente = (id: string): boolean => useSyncExternalStore(abonner, lire, () => VIDE).has(id);

/** Une image vient d'être demandée pour ces éléments : leurs cartes portent le signe tout de suite. */
export const suivreDesImages = (ids: readonly string[]) => remplacer([...enAttente, ...ids]);

const RYTHME_MS = 3000;

/**
 * Le suivi des images en route d'un projet, à poser une fois dans la page : il lit les demandes en
 * route à l'ouverture, puis toutes les trois secondes tant qu'il en reste, et relit la page quand
 * une image est arrivée.
 */
export function SuiviDesImages({ projetId }: { projetId: string }) {
  const routeur = useRouter();
  const attendues = useSyncExternalStore(abonner, lire, () => VIDE);
  const enCours = attendues.size > 0;
  useEffect(() => {
    let vivant = true;
    void enRoute(projetId).then((ids) => vivant && remplacer(ids)).catch(() => {});
    return () => {
      vivant = false;
    };
  }, [projetId]);
  useEffect(() => {
    if (!enCours) return;
    const minuterie = setInterval(() => {
      void enRoute(projetId)
        .then((ids) => {
          const arrivees = [...enAttente].some((id) => !ids.includes(id));
          remplacer(ids);
          if (arrivees) routeur.refresh();
        })
        .catch(() => {});
    }, RYTHME_MS);
    return () => clearInterval(minuterie);
  }, [enCours, projetId, routeur]);
  return null;
}

/** Lance les images d'office à l'ajout, si le réglage le veut : la réponse revient aussitôt. */
export function useImagesALAjout(): (sorte: "partie" | "chapitre", ids: string[]) => void {
  const reglages = useAidesIa();
  const textes = useTextesDesImages();
  return (sorte, ids) => {
    if (!reglages.proposer || !reglages.imageALAjout || !ids.length) return;
    suivreDesImages(ids);
    void demanderAuxImages<{ ok: boolean }>({ demande: "a-l-ajout", sorte, ids }, true, textes);
  };
}

/** Le petit signe d'attente sur l'image d'une carte : les étincelles qui luisent. */
export function AttenteDImage({ id }: { id: string }) {
  const t = useTranslations("images.alAjout");
  if (!useImageEnAttente(id)) return null;
  return (
    <span className="attente-image" role="status" title={t("enAttente")}>
      <Icone nom="ia" />
      <span className="vh">{t("enAttente")}</span>
    </span>
  );
}

/**
 * « ✦ Image créée à l'ajout », avec son interrupteur, là où l'on ajoute, quand le réglage est allumé ;
 * l'image coûte plus qu'un texte, en étoiles (F14). Le même réglage que dans « Mon compte », changé
 * sur place depuis le 21 octobre 2026, pour ne pas quitter le chapitre. Éteint ici, il reste visible
 * jusqu'à ce que le panneau se ferme, pour qu'on puisse le rallumer.
 */
export function MentionImageALAjout({ className }: { className?: string }) {
  const reglages = useAidesIa();
  const t = useTranslations("images.alAjout");
  const routeur = useRouter();
  const [allume, setAllume] = useState(reglages.imageALAjout);
  const [montree] = useState(reglages.imageALAjout);
  const [, lancer] = useTransition();
  if (!reglages.proposer || !montree) return null;
  const changer = (valeur: boolean) => {
    setAllume(valeur);
    lancer(async () => {
      await reglerAidesIa({ imageALAjout: valeur });
      routeur.refresh();
    });
  };
  return (
    <p className={`mention-ajout${className ? ` ${className}` : ""}`}>
      <label className="inter inter--petit">
        <input type="checkbox" role="switch" checked={allume} onChange={(e) => changer(e.target.checked)} />
        <span className="inter__piste" aria-hidden="true" />
        <Icone nom="ia" />
        <span>{t("reglage")}</span>
      </label>
    </p>
  );
}
