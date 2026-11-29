import { estLangue, type Langue } from "../langues";

/**
 * Les langues du livre (F16.1, F16-AC08) : celle du récit et de ce que l'application pose dans le livre, distincte
 * de celle des écrans. Deux rangs : les cinq langues de l'outil, complètes — l'anglais en deux, dont la césure et la
 * correction diffèrent —, puis huit autres d'écriture latine, sans écrans traduits. La base tient la même liste
 * (`projets.langue`).
 */
export const LANGUES_COMPLETES_DU_LIVRE = ["fr", "en-GB", "en-US", "de", "es", "it"] as const;
export const AUTRES_LANGUES_DU_LIVRE = ["pt", "nl", "pl", "ca", "br", "oc", "eu", "co"] as const;
export const LANGUES_DU_LIVRE = [...LANGUES_COMPLETES_DU_LIVRE, ...AUTRES_LANGUES_DU_LIVRE] as const;
export type LangueDuLivre = (typeof LANGUES_DU_LIVRE)[number];

export const estLangueDuLivre = (v: unknown): v is LangueDuLivre => typeof v === "string" && (LANGUES_DU_LIVRE as readonly string[]).includes(v);

/** Une langue lue ailleurs (colonne, version partagée) : le français si elle n'est pas connue, celui des livres d'avant les langues. */
export const langueDuLivre = (v: unknown): LangueDuLivre => (estLangueDuLivre(v) ? v : "fr");

/** Le nom de chaque langue dans sa propre langue, comme pour les écrans : c'est ainsi qu'on la reconnaît dans un choix. */
export const NOMS_DES_LANGUES_DU_LIVRE: Record<LangueDuLivre, string> = {
  fr: "Français",
  "en-GB": "English (UK)",
  "en-US": "English (US)",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
  pt: "Português",
  nl: "Nederlands",
  pl: "Polski",
  ca: "Català",
  br: "Brezhoneg",
  oc: "Occitan",
  eu: "Euskara",
  co: "Corsu",
};

/** La langue de l'outil qui est aussi celle du livre ; rien pour une langue du second rang. */
export const langueDeLOutil = (l: LangueDuLivre): Langue | null => (l === "en-GB" || l === "en-US" ? "en" : estLangue(l) ? l : null);

/**
 * La langue des commandes du lien des familles (F16-AC39, décidé le 29 novembre 2026) : celle du livre quand l'outil la
 * parle, sinon celle de l'adresse. La famille n'a ni compte ni réglage, et une langue y est déjà : celle du livre.
 */
export const langueDuLienDesFamilles = (livre: LangueDuLivre, page: Langue): Langue => langueDeLOutil(livre) ?? page;

/**
 * La langue proposée pour un nouveau livre (F16.1) : celle de l'adulte. Pour l'anglais, la variante du navigateur
 * quand il dit les États-Unis ; sinon, celle des écrans, britannique.
 */
export function langueProposee(adulte: Langue, navigateur?: string): LangueDuLivre {
  if (adulte !== "en") return adulte;
  return navigateur && /^en-US\b/i.test(navigateur) ? "en-US" : "en-GB";
}

/**
 * Le livre dans les données composées et partagées : le français ne s'y écrit pas, si bien qu'un livre en français
 * garde l'empreinte qu'il avait avant les langues, et ses PDF et partages restent à jour.
 */
export const siAutreQueLeFrancais = (l: LangueDuLivre): { langue?: LangueDuLivre } => (l === "fr" ? {} : { langue: l });

/**
 * Les langues où les aides de l'IA sont masquées (F16-AC21) : aucun bouton ✦ dans un projet de cette
 * langue, le serveur refuse la demande, et le reste de l'outil fonctionne. L'essai du 29 novembre 2026
 * n'en masque aucune : en breton, en occitan, en basque et en corse, un modèle plus grand écrit juste
 * (`LANGUES_AU_GRAND_MODELE`). Une langue jugée mauvaise à l'usage s'ajoute ici, et ici seulement.
 */
export const LANGUES_SANS_AIDES: readonly LangueDuLivre[] = [];
export const aidesOuvertes = (l: LangueDuLivre, masquees: readonly LangueDuLivre[] = LANGUES_SANS_AIDES): boolean => !masquees.includes(l);
