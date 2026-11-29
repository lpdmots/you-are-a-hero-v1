import type { Langue } from "@/langues/langues";
import posees from "@/langues/pages/captures.json";

/**
 * Les captures des pages publiques dans chaque langue (F16, lot 8). Une capture française a une sœur du même nom dans
 * un sous-dossier de langue (`/guide/suivi.webp` → `/guide/de/suivi.webp`), prise par `npx playwright test --config
 * playwright.local.config.ts langues-publiques` ; ses dimensions sont dans `captures.json`. Une page ne montre jamais
 * un écran français dans une autre langue : sans sa sœur, la capture ne paraît pas, et paraît seule quand elle est posée.
 */
export type Fichier = { src: string; largeur: number; hauteur: number };

export const adresseDeLaCapture = (langue: Langue, src: string): string => (langue === "fr" ? src : src.replace(/^\/([^/]+)\//, `/$1/${langue}/`));

const TAILLES = posees as unknown as Record<string, Record<string, readonly [number, number]>>;

export function captureEn<F extends Fichier>(langue: Langue, fichier: F): F | null {
  if (langue === "fr") return fichier;
  const taille = TAILLES[langue]?.[fichier.src];
  return taille ? { ...fichier, src: adresseDeLaCapture(langue, fichier.src), largeur: taille[0], hauteur: taille[1] } : null;
}

/** Une capture et son cadrage de téléphone, chacun s'il existe dans la langue */
export function imageEn<I extends Fichier & { telephone?: Fichier }>(langue: Langue, image: I): I | null {
  const capture = captureEn(langue, image);
  if (!capture) return null;
  return { ...capture, telephone: image.telephone ? (captureEn(langue, image.telephone) ?? undefined) : undefined };
}
