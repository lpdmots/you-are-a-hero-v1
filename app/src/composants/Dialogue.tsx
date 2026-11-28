"use client";

import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, type ReactNode } from "react";

/** Dialogue de confirmation : quelques faits, la décision, « Annuler ». */
export function Dialogue({
  titre, children, boutons, onFermer, fermer, className,
}: {
  titre: ReactNode;
  children: ReactNode;
  boutons: ReactNode;
  onFermer: () => void;
  /** Le mot du bouton qui referme : « Annuler » devant une décision, « Fermer » devant une simple information ;
   *  null quand le bouton de `boutons` referme lui-même */
  fermer?: string | null;
  /** Une forme à part, pour un dialogue qui le demande */
  className?: string;
}) {
  const t = useTranslations("composants");
  const id = useId();
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const touche = (e: KeyboardEvent) => {
      if (e.key === "Escape") onFermer();
    };
    document.addEventListener("keydown", touche);
    return () => {
      document.removeEventListener("keydown", touche);
      avant?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="dialogue-voile">
      <div className={`dialogue${className ? ` ${className}` : ""}`} role="alertdialog" aria-modal="true" aria-labelledby={id}>
        <h2 id={id} tabIndex={-1} ref={ref}>
          {titre}
        </h2>
        {children}
        <p className="dialogue__cmd">
          {boutons}
          {fermer !== null ? (
            <button type="button" className="btn" onClick={onFermer}>
              {fermer ?? t("annuler")}
            </button>
          ) : null}
        </p>
      </div>
    </div>
  );
}
