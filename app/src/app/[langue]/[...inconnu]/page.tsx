import { notFound } from "next/navigation";

/** Toute adresse qu'aucune page ne porte, dans sa langue : la page introuvable, sous la racine de cette langue. */
export default function AdresseInconnue() {
  notFound();
}
