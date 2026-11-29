import type { Langue } from "@/langues/langues";

/**
 * La page pour les professeurs de langue (F16.8, « Écrire un livre-jeu en anglais avec sa classe ») : sa forme ; ses
 * textes sont dans `langues/pages/<langue>/professeurs.ts`. Liée du pied du site et de sa question de l'« Aide », comme
 * la page de l'auteur seul.
 */
export const ADRESSE_DES_PROFESSEURS = "/livre-jeu-en-langue-etrangere";
export const DATE_DES_PROFESSEURS = "2026-11-29";

/**
 * Le même passage dans les cinq langues de l'outil, avec les renvois que le livre y écrit (`langues/livre/ecriture.ts`) :
 * la page montre les quatre langues qui ne sont pas la sienne, celles qu'on y enseigne.
 */
export type Specimen = { langue: Langue; nom: string; texte: string; choix: readonly { phrase: string; numero: number }[] };
export const SPECIMENS: readonly Specimen[] = [
  {
    langue: "en",
    nom: "English",
    texte: "The path stops at an old bridge. Two planks are missing, and something is moving in the river.",
    choix: [
      { phrase: "If you cross the bridge, turn to", numero: 27 },
      { phrase: "If you go back to the mill, turn to", numero: 8 },
    ],
  },
  {
    langue: "de",
    nom: "Deutsch",
    texte: "Der Weg endet an einer alten Brücke. Zwei Bretter fehlen, und im Fluss bewegt sich etwas.",
    choix: [
      { phrase: "Wenn du über die Brücke gehst, lies weiter bei", numero: 27 },
      { phrase: "Wenn du zur Mühle zurückkehrst, lies weiter bei", numero: 8 },
    ],
  },
  {
    langue: "es",
    nom: "Español",
    texte: "El camino termina en un viejo puente. Faltan dos tablas y algo se mueve en el río.",
    choix: [
      { phrase: "Si cruzas el puente, ve al", numero: 27 },
      { phrase: "Si vuelves al molino, ve al", numero: 8 },
    ],
  },
  {
    langue: "it",
    nom: "Italiano",
    texte: "Il sentiero finisce davanti a un vecchio ponte. Mancano due assi e qualcosa si muove nel fiume.",
    choix: [
      { phrase: "Se attraversi il ponte, vai al", numero: 27 },
      { phrase: "Se torni al mulino, vai all’", numero: 8 },
    ],
  },
  {
    langue: "fr",
    nom: "Français",
    texte: "Le sentier s’arrête devant un vieux pont. Il manque deux planches, et quelque chose bouge dans la rivière.",
    choix: [
      { phrase: "Si tu traverses le pont, rends-toi au", numero: 27 },
      { phrase: "Si tu retournes au moulin, rends-toi au", numero: 8 },
    ],
  },
];

/** Les langues montrées à qui lit la page dans cette langue ; l'anglais d'abord, le français pour qui lit en anglais */
export const specimensPour = (langue: Langue): readonly Specimen[] => {
  const autres = SPECIMENS.filter((s) => s.langue !== langue);
  return langue === "en" ? [...autres].sort((a, b) => Number(b.langue === "fr") - Number(a.langue === "fr")) : autres;
};
