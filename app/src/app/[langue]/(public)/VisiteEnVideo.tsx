"use client";

import { useRef } from "react";
import styles from "./accueil.module.css";
import v from "./VisiteEnVideo.module.css";

/**
 * La visite en vidéo de l'accueil (design.md, « Accueil en livre-jeu ») : un bouton sur l'image de
 * la première page, qui ouvre une fenêtre ; la vidéo ne part qu'à ce clic, jamais seule ni en
 * boucle. Un clic sur l'image l'ouvre aussi, un clic hors du cadre la ferme (porteur, 24 octobre 2026).
 */
export function VisiteEnVideo({
  video, sousTitres, langue, nomDeLaLangue, textes: t,
}: {
  video: string;
  sousTitres: string | null;
  langue: string;
  nomDeLaLangue: string;
  textes: { lancer: string; fenetre: string; fermer: string };
}) {
  const fenetre = useRef<HTMLDialogElement>(null);
  const lecteur = useRef<HTMLVideoElement>(null);
  const ouvrir = () => {
    fenetre.current?.showModal();
    // Lancée par ce clic seulement : la vidéo est dans la page dès le départ, mais ne part qu'ici
    void lecteur.current?.play().catch(() => undefined);
  };
  return (
    <>
      {/* Toute l'image ouvre la visite, à la souris ; le bouton reste le repère du clavier et des lecteurs d'écran */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className={v.zone}
        onClick={ouvrir}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", padding: 0, border: 0, background: "transparent", cursor: "pointer" }}
      />
      <button type="button" className={`${styles.lancerVisite} ${v.lancer}`} onClick={ouvrir}>
        <span className={v.rond}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
          </svg>
        </span>
        <span className={v.texte}>{t.lancer}</span>
      </button>
      <dialog
        ref={fenetre}
        className={styles.visite}
        aria-label={t.fenetre}
        onClose={() => lecteur.current?.pause()}
        onClick={(e) => {
          // Un clic sur le fond assombri arrive sur la fenêtre elle-même, hors de son cadre : il la ferme
          const f = fenetre.current;
          if (!f || e.target !== f) return;
          const r = f.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) f.close();
        }}
      >
        <video ref={lecteur} controls playsInline preload="none" poster={video.replace(/\.mp4$/, ".webp")}>
          <source src={video} type="video/mp4" />
          {/* Sous-titres proposés par le lecteur (bouton CC), pas affichés d'office : ils couvraient l'image (porteur, 24 octobre 2026) */}
          {sousTitres ? <track kind="subtitles" src={sousTitres} srcLang={langue} label={nomDeLaLangue} /> : null}
        </video>
        <form method="dialog">
          <button className={styles.fermerVisite}>{t.fermer}</button>
        </form>
      </dialog>
    </>
  );
}

