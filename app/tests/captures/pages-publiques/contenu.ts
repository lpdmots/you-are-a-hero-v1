import type { Langue } from "@/langues/langues";

/**
 * Le contenu d'essai des captures des pages publiques (F16, lot 8) : une histoire de classe, « The Mist Ferry », et un
 * livre-jeu pour adultes, « La dernière traversée du Cormoran », dans chaque langue. Rien n'en sort du compte jetable.
 * Une scène : son titre (« Lieu — ce qui arrive »), sa consigne et sa liste, son texte, ses choix et leur cible, par la
 * clé de la scène visée.
 */
export type SceneDEssai = { cle: string; titre: string; consigne?: string; liste?: string[]; texte?: string[]; choix?: [string, string][]; fin?: true };
export type ContenuDesCaptures = {
  enseignante: string;
  classe: string;
  /** Huit prénoms, dans l'ordre : 0 à 3 écrivent au quai, 4 à 7 dans la forêt */
  eleves: string[];
  titre: string;
  univers: string;
  enjeu: string;
  heros: { nom: string; description: string; idees: string[] };
  personnage: { nom: string; description: string };
  objets: [string, string][];
  /** Une action de jeu : « Coche la lanterne sur ta feuille d'aventure. » */
  action: string;
  regles: string;
  quai: { partie: string; chapitre: string; resume: string; scenes: SceneDEssai[] };
  foret: {
    partie: string;
    lisiere: { chapitre: string; resume: string; scenes: SceneDEssai[] };
    gue: { chapitre: string; resume: string; scenes: SceneDEssai[] };
    pont: { chapitre: string; resume: string; scenes: SceneDEssai[] };
  };
  /** La première scène du quai, telle que l'élève l'a recopiée, avec ses fautes d'enfant, paragraphe par paragraphe, et corrigée */
  correction: { avant: string[]; apres: string[] };
  cormoran: {
    titre: string;
    partie: string;
    chapitre: string;
    /** Les treize scènes, clés « 1 » à « 13 », dans l'ordre */
    scenes: SceneDEssai[];
  };
};

export const CONTENUS = async (langue: Exclude<Langue, "fr">): Promise<ContenuDesCaptures> => (await import(`./${langue}.ts`)).contenu as ContenuDesCaptures;
