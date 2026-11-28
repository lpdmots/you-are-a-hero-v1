"use client";

import { useEffect } from "react";
import { noterLeFuseau } from "@/app/[langue]/(adulte)/actions-compte";
import { fuseauDuNavigateur } from "@/domaine/fuseaux";

/**
 * Tient le fuseau du compte (F16.6) à celui du navigateur de l'adulte : rien à régler, rien à l'écran. Il n'écrit
 * que s'il a changé, donc une fois à la première visite de qui n'est pas à l'heure de Paris.
 */
export function FuseauDuCompte({ fuseau }: { fuseau: string }) {
  useEffect(() => {
    const ici = fuseauDuNavigateur();
    if (ici && ici !== fuseau) void noterLeFuseau(ici).catch(() => {});
  }, [fuseau]);
  return null;
}
