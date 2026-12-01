"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { LANGUES_PREFIXEES } from "@/langues/adresses";
import { Logo } from "./Logo";

/**
 * Vers l'accueil, dans la langue de l'adresse vue (F16, lot 8) : `/de` depuis une page allemande du domaine des langues. La
 * page introuvable sert les deux sites et l'application, dont la langue ne dit pas l'adresse : le navigateur la lit.
 */
function useAccueil(): string {
  const [accueil, setAccueil] = useState("/");
  useEffect(() => {
    const premier = window.location.pathname.split("/")[1];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- l'adresse vue ne se lit qu'une fois la page dans le navigateur
    if ((LANGUES_PREFIXEES as readonly string[]).includes(premier)) setAccueil(`/${premier}`);
  }, []);
  return accueil;
}

export function LienDAccueil({ className, children }: { className?: string; children: ReactNode }) {
  const accueil = useAccueil();
  return (
    <Link className={className} href={accueil}>
      {children}
    </Link>
  );
}

/** Le logo des pages que l'adresse ne range pas (introuvable, incident, paiement) : il mène au même accueil. */
export function LogoDAccueil() {
  return <Logo href={useAccueil()} />;
}
