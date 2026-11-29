"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./accueil.module.css";

type Capture = { src: string; alt: string; ratio: string };

/**
 * Les captures du passage 12 s'ouvrent en grand au clic (demandé par le porteur le 23 octobre
 * 2026) : une seule à la fois, sans galerie, qui ne ferait que doubler le défilement des temps ;
 * sur grand écran et tablette seulement. Ce composant ne dessine que la fenêtre ; il écoute les
 * boutons `data-agrandir` de la rangée qui le contient. Échap, un clic à côté ou « Fermer » la
 * referment. La capture seule, dans un cadre blanc, sans sa note : elle est déjà sous la vignette.
 */
export function CapturesEnGrand({ textes: t }: { textes: { enGrand: string; fermer: string } }) {
  const fenetre = useRef<HTMLDialogElement>(null);
  const [capture, setCapture] = useState<Capture | null>(null);
  const aLaSouris = useRef(true);
  useEffect(() => {
    const rangee = fenetre.current?.closest("section");
    if (!rangee) return;
    const ouvrir = (evenement: MouseEvent) => {
      const bouton = (evenement.target as HTMLElement).closest<HTMLElement>("[data-agrandir]");
      // Sur téléphone, la capture prend déjà toute la largeur : l'agrandir n'apporterait rien
      if (!bouton || window.matchMedia("(max-width: 980px)").matches) return;
      aLaSouris.current = evenement.detail > 0;
      setCapture({ src: bouton.dataset.agrandir ?? "", alt: bouton.dataset.alt ?? "", ratio: bouton.dataset.ratio ?? "16 / 10" });
      fenetre.current?.showModal();
    };
    rangee.addEventListener("click", ouvrir);
    return () => rangee.removeEventListener("click", ouvrir);
  }, []);
  return (
    <dialog
      ref={fenetre}
      className={styles.enGrand}
      aria-label={capture?.alt ?? t.enGrand}
      onClick={(e) => {
        // Un clic sur le fond, hors de l'image, referme
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      onClose={() => {
        setCapture(null);
        // Fermée à la souris, la capture rendue ne garde pas l'anneau du clavier
        if (aLaSouris.current) (document.activeElement as HTMLElement | null)?.blur();
      }}
      onPointerDown={() => {
        aLaSouris.current = true;
      }}
      onKeyDown={() => {
        aLaSouris.current = false;
      }}
    >
      {capture ? (
        // L'original, sans passer par l'optimisation de Next : il se lit en grand. Ses proportions
        // réservent sa place avant qu'il soit chargé : le cadre ne saute pas
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={capture.src}
          alt={capture.alt}
          style={{ aspectRatio: capture.ratio, width: `min(1380px, 100vw - 84px, (100dvh - 84px) * (${capture.ratio}))` }}
        />
      ) : null}
      <form method="dialog">
        <button type="submit" className={styles.fermerVisite} autoFocus>
          {t.fermer}
        </button>
      </form>
    </dialog>
  );
}
