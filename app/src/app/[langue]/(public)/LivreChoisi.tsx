"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./accueil.module.css";

type Taille = "petit" | "grand";

/**
 * Le passage 40, vente ouverte (décidé par le porteur le 23 octobre 2026) : deux choix, un livre
 * jusqu'aux limites gratuites ou un grand livre avec son pass. Le choix fait reste affiché ; il
 * s'écrit sur la rangée (`data-livre`), et la feuille de style remplit la fiche aventure et fait
 * venir la souris ou le dragon. `data-touche` attend le premier clic : rien ne bouge à l'arrivée.
 * Un clic sur l'animal (`data-basculer`, demandé par le porteur le 23 octobre 2026) passe à l'autre
 * livre.
 */
export function LivreChoisi({ prix, textes: t }: { prix: string; textes: { groupe: string; petit: string; petitImages: string; gratuit: string; grand: string; grandPass: string; parLivre: string } }) {
  const [taille, setTaille] = useState<Taille>("petit");
  const groupe = useRef<HTMLDivElement>(null);
  const choisir = (t: Taille) => {
    setTaille(t);
    const rangee = groupe.current?.closest("section");
    if (!rangee) return;
    rangee.dataset.livre = t;
    rangee.dataset.touche = "";
    // Sur téléphone, l'animal et la fiche sont sous le feuillet : la page descend jusqu'à l'animal,
    // la fiche dessous, pour qu'on voie le changement (demandé par le porteur le 23 octobre 2026)
    if (window.matchMedia("(max-width: 980px)").matches) {
      const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cible = rangee.querySelector<HTMLElement>("[data-basculer]") ?? rangee.querySelector<HTMLElement>("[aria-labelledby='fiche-t']");
      cible?.scrollIntoView({ behavior: doux ? "smooth" : "auto", block: "start" });
    }
  };
  useEffect(() => {
    const rangee = groupe.current?.closest("section");
    const animal = rangee?.querySelector<HTMLButtonElement>("[data-basculer]");
    if (!rangee || !animal) return;
    const basculer = () => {
      const t: Taille = rangee.dataset.livre === "grand" ? "petit" : "grand";
      setTaille(t);
      rangee.dataset.livre = t;
      rangee.dataset.touche = "";
    };
    animal.disabled = false;
    animal.addEventListener("click", basculer);
    return () => animal.removeEventListener("click", basculer);
  }, []);
  return (
    <div ref={groupe} className={styles.tailles} role="group" aria-label={t.groupe}>
      <button type="button" className={styles.taille} aria-pressed={taille === "petit"} onClick={() => choisir("petit")}>
        <span>
          {t.petit}{" "}
          <small>{t.petitImages}</small>
        </span>{" "}
        <span className={styles.tarif}>{t.gratuit}</span>
      </button>
      <button type="button" className={styles.taille} aria-pressed={taille === "grand"} onClick={() => choisir("grand")}>
        <span>
          {t.grand}{" "}
          <small>{t.grandPass}</small>
        </span>{" "}
        <span className={styles.tarif}>
          {prix}{" "}
          <small>{t.parLivre}</small>
        </span>
      </button>
    </div>
  );
}
