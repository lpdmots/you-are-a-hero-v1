/** « Mon travail » : les scènes dont un élève s'occupe, rangées par urgence (F06.5, 13 octobre 2026). */

import { formaterDate } from "@/langues/formats";
import type { Langue } from "@/langues/langues";
import { sEcrit, type Etat } from "./etats";
import { ecrireHeureEn, horlogeLocale, type Plage } from "./horaires";
import { majuscule } from "./texte";

export type SceneDeTravail = {
  id: string; reference: number; titre: string | null;
  chapitreId: string; chapitre: string;
  etat: Etat;
  /** La scène n'a pas de texte : « Texte vide » */
  vide: boolean;
  /** Un texte de l'élève y est gardé à part : il la lit, sans y écrire (F08-AC17) */
  arrete: boolean;
  /** Sa place dans le plan du récit : à urgence égale, c'est elle qui range */
  ordre: number;
};

/**
 * À reprendre, en cours, texte vide, puis ce qu'il a remis, puis ce qui est validé ou
 * prêt. Une scène où il est arrêté vient après ce qu'il peut écrire, avant ce qu'il a remis.
 */
export const urgence = (s: Pick<SceneDeTravail, "etat" | "vide" | "arrete">): number =>
  s.arrete && sEcrit(s.etat) ? 2.5 : s.etat === "reprendre" ? 0 : s.etat === "cours" ? (s.vide ? 2 : 1) : s.etat === "valider" ? 3 : 4;

export const rangerMonTravail = <T extends SceneDeTravail>(scenes: T[]): T[] => [...scenes].sort((a, b) => urgence(a) - urgence(b) || a.ordre - b.ordre);

/** La scène attend-elle l'élève ? À reprendre, en cours ou sans texte, et il peut y écrire. */
export const attendLEleve = (s: Pick<SceneDeTravail, "etat" | "vide" | "arrete">): boolean => sEcrit(s.etat) && !s.arrete;

/** La première scène qui attend l'élève : la seule à porter le bouton plein (F06-AC95). */
export const sceneSuivante = <T extends SceneDeTravail>(rangees: T[]): T | null => rangees.find(attendLEleve) ?? null;

/** Ce que la ligne dit à l'élève, et ce que dit son bouton. « Reprendre » ne désigne que la correction après une remarque. */
export function ceQueDitLaScene(s: Pick<SceneDeTravail, "etat" | "vide" | "arrete">, prof: string): { phrase: string; bouton: string } {
  const laProf = majuscule(prof);
  if (s.arrete) return { phrase: `Ton texte est gardé à part. ${laProf} doit le regarder avant que tu écrives ici.`, bouton: "Lire la scène" };
  switch (s.etat) {
    case "reprendre":
      return { phrase: `${laProf} te demande de reprendre ton texte.`, bouton: "Reprendre mon texte" };
    case "valider":
      return { phrase: `${laProf} relit ton texte.`, bouton: "Lire mon texte" };
    case "valide":
      return { phrase: "Validé. Bravo !", bouton: "Lire mon texte" };
    case "prete":
      return { phrase: "Prête pour le livre. Bravo !", bouton: "Lire mon texte" };
    case "cours":
      return s.vide ? { phrase: "Tu peux préparer ton texte sur papier ou l’écrire ici.", bouton: "Écrire" } : { phrase: "Continue ton texte.", bouton: "Continuer" };
  }
}

/** « 3 scènes ne sont pas encore prises dans ton chapitre », « 1 scène n'est pas encore prise dans La lisière ». */
export function phraseAPrendre(nombre: number, chapitre: string, seulChapitre: boolean): string {
  const ou = seulChapitre ? "dans ton chapitre" : `dans ${chapitre}`;
  return nombre > 1 ? `${nombre} scènes ne sont pas encore prises ${ou}` : `1 scène n’est pas encore prise ${ou}`;
}

/**
 * `ceQueDitLaScene` dans la langue de la classe (F16, lot 3) : les clés de `eleves.mesScenes.scene`, la phrase
 * prenant le nom de l'enseignant (`{prof}`, `{profMaj}`). Le français des clés est mot pour mot celui-ci.
 */
export function clesDeLaScene(s: Pick<SceneDeTravail, "etat" | "vide" | "arrete">) {
  if (s.arrete) return { phrase: "phrases.arrete", bouton: "boutons.lireLaScene" } as const;
  switch (s.etat) {
    case "reprendre":
      return { phrase: "phrases.reprendre", bouton: "boutons.reprendre" } as const;
    case "valider":
      return { phrase: "phrases.valider", bouton: "boutons.lireMonTexte" } as const;
    case "valide":
      return { phrase: "phrases.valide", bouton: "boutons.lireMonTexte" } as const;
    case "prete":
      return { phrase: "phrases.prete", bouton: "boutons.lireMonTexte" } as const;
    case "cours":
      return s.vide ? ({ phrase: "phrases.vide", bouton: "boutons.ecrire" } as const) : ({ phrase: "phrases.cours", bouton: "boutons.continuer" } as const);
  }
}

/** « lundi » : le nom du jour (1 = lundi … 7 = dimanche) dans la langue. Le 5 octobre 2026 est un lundi. */
const nomDuJour = (langue: Langue, jour: number): string => formaterDate(langue, `2026-10-${String(4 + jour).padStart(2, "0")}`, { weekday: "long" });

/** L'ouverture prochaine, prête pour les textes « fermeJusqua » et « rouvre » de `eleves`. */
export function valeursDOuverture(langue: Langue, o: NonNullable<ReturnType<typeof ouvertureProchaine>>): { quand: string; jour: string; heure: string } {
  return { quand: o.quand, jour: nomDuJour(langue, o.jour), heure: ecrireHeureEn(langue, o.heure) };
}

/**
 * Quand le travail rouvre, en données (F16, lot 3) : la même règle que `prochaineOuverture` de `horaires`,
 * que l'écran met en mots dans la langue de la classe. `quand` : aujourd'hui, demain ou un autre jour
 * (`jour` : 1 = lundi … 7 = dimanche) ; `heure` « HH:MM » ; null si jamais.
 */
export function ouvertureProchaine(
  plages: readonly Plage[], instant: Date, fuseau?: string,
): { quand: "aujourdhui" | "demain" | "jour"; jour: number; heure: string } | null {
  const minutes = (heure: string): number => {
    const [h, min] = heure.split(":").map(Number);
    return h * 60 + min;
  };
  const { jour, minutes: m } = horlogeLocale(instant, fuseau);
  for (let dans = 0; dans <= 7; dans += 1) {
    const j = ((jour - 1 + dans) % 7) + 1;
    const debuts = plages
      .filter((p) => p.jours.includes(j) && (dans > 0 || minutes(p.de) > m))
      .map((p) => p.de)
      .sort();
    if (!debuts.length) continue;
    return { quand: dans === 0 ? "aujourdhui" : dans === 1 ? "demain" : "jour", jour: j, heure: debuts[0] };
  }
  return null;
}
