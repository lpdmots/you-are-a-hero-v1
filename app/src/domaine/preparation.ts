/**
 * Carnet de préparation (F02) : rubriques, guidage, rubriques du jeu et des phrases de choix.
 * Les textes du guidage partent de ceux de la maquette (10 octobre 2026) ; le design en
 * garde la version en vigueur.
 */
import { accorderAuNumero, annonceDe, ECRITURES, enMilieu, enTete } from "@/langues/livre/ecriture";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { HEROS_SANS_NOM_PARTOUT, textesDuLivre } from "@/langues/livre/textes";
import type { Personnage } from "./personnages";
import type { Organisation, Recit } from "./projets";

export const RUBRIQUES = ["univers", "personnages", "enjeu", "etapes"] as const;
export type Rubrique = (typeof RUBRIQUES)[number];
/** Les rubriques à texte libre ; « Grandes étapes » montre le plan commun (F02-AC08). */
export type RubriqueTexte = Exclude<Rubrique, "etapes">;
export const estRubrique = (v: string): v is Rubrique => (RUBRIQUES as readonly string[]).includes(v);

export const NOM_RUBRIQUE: Record<Rubrique, string> = {
  univers: "Univers",
  personnages: "Personnages",
  enjeu: "Enjeu",
  etapes: "Grandes étapes",
};

export type Guidage = { question: string; relances: string[]; exemple: string };

/**
 * Un texte de `preparation.guidage` dans la langue de l'écran (F16, lot 2), que l'écran passe : le domaine
 * reste sans catalogue, et sans elle les fonctions rendent le français d'origine (le serveur et les prompts
 * de l'IA s'en servent). Écrit en méthode, pour qu'un `t` de next-intl, aux clés vérifiées, s'y passe tel quel.
 */
export type TraduireGuidage = { traduire(cle: string, valeurs?: Record<string, string | number>): string }["traduire"];

/** Les relances de chaque étape, dans le catalogue (`r1`, `r2`…), la relance des héros à part. */
const NOMBRE_DE_RELANCES: Record<Rubrique | "etapesClassique", number> = { univers: 3, personnages: 3, enjeu: 2, etapes: 3, etapesClassique: 3 };

function guidageTraduit(t: TraduireGuidage, rubrique: Rubrique, organisation: Organisation, recit: Recit): Guidage {
  const cle = rubrique === "etapes" && recit === "classique" ? "etapesClassique" : rubrique;
  const relances = Array.from({ length: NOMBRE_DE_RELANCES[cle] }, (_, i) => t(`${cle}.r${i + 1}`));
  // Le lecteur ne choisit son héros que dans un récit à choix (F10.2, relance du 18 octobre 2026)
  if (rubrique === "personnages" && recit === "choix") relances.push(t("relanceDesHeros"));
  return { question: t(organisation === "personnel" ? `${cle}.questionPerso` : `${cle}.question`), relances, exemple: t(`${cle}.exemple`) };
}

/**
 * Ajoutée le 18 octobre 2026 (F02, F10.2) : plusieurs héros possibles, sans dire comment le livre
 * les emploie (au choix du lecteur, en groupe, tour à tour…), révisé le même jour.
 */
export const RELANCE_DES_HEROS = "Un seul héros, ou plusieurs ?";

const CLASSE: Record<Rubrique, Guidage> = {
  univers: {
    question: "Où et quand se passe notre histoire ?",
    relances: ["Qu’est-ce qui rend ce lieu particulier ?", "Quelle ambiance veut-on créer ?", "Quelles règles faut-il y respecter ?"],
    exemple:
      "Un pays de lacs et de forêts, avant l’électricité. Dans la brume, les passeurs suivent leurs lanternes ; si elles s’éteignent, les chemins changent de place.",
  },
  personnages: {
    question: "Qui est notre héros ?",
    relances: ["Que veut-il, et pourquoi ?", "Quelle force et quelle faiblesse a-t-il ?", "Qui l’aide, qui s’oppose à lui ?", RELANCE_DES_HEROS],
    exemple: "Lou veut devenir passeur comme son père. Il connaît le chant des lanternes, mais a peur de l’eau.",
  },
  enjeu: {
    question: "Que doit réussir notre héros, et que risque-t-il ?",
    relances: ["Qu’est-ce qui l’oblige à agir maintenant ?", "Qui ou quoi l’empêche de réussir ?"],
    exemple: "Retrouver son père avant que la dernière lanterne s’éteigne : sans elle, son père restera prisonnier de la brume.",
  },
  etapes: {
    question: "Quels grands moments rythment notre aventure ?",
    relances: ["Qu’est-ce qui lance l’aventure ?", "Quels obstacles ou chemins possibles ?", "Quelles fins peut-on imaginer ?"],
    exemple: "Le départ du port ; la traversée, par la forêt ou le lac ; le sauvetage du père.",
  },
};

const ETAPES_CLASSIQUE: Guidage = {
  question: "Que se passe-t-il, du début à la fin ?",
  relances: ["Qu’est-ce qui lance l’histoire ?", "Quels obstacles le héros surmonte-t-il ?", "Qu’est-ce qui a changé à la fin ?"],
  exemple: "Lou quitte le port, affronte sa peur sur le lac et rallume la lanterne pour libérer son père.",
};

/** En projet personnel, le carnet s'adresse à l'auteur : « votre histoire », « votre héros ». */
const pourLAuteur = (texte: string): string => texte.replace(/\bnotre\b/g, "votre").replace(/\bNotre\b/g, "Votre");

export function guidage(rubrique: Rubrique, organisation: Organisation, recit: Recit, t?: TraduireGuidage): Guidage {
  if (t) return guidageTraduit(t, rubrique, organisation, recit);
  let base = rubrique === "etapes" && recit === "classique" ? ETAPES_CLASSIQUE : CLASSE[rubrique];
  // Le lecteur ne choisit son héros que dans un récit à choix (F10.2, relance du 18 octobre 2026)
  if (rubrique === "personnages" && recit === "classique") base = { ...base, relances: base.relances.filter((r) => r !== RELANCE_DES_HEROS) };
  return organisation === "personnel" ? { ...base, question: pourLAuteur(base.question) } : base;
}

/** « Nous retenons… » avec la classe, « Je retiens… » pour l'auteur seul (F02-AC19). */
export const titreSynthese = (organisation: Organisation): string => (organisation === "classe" ? "Nous retenons…" : "Je retiens…");

export const introCarnet = (organisation: Organisation): string =>
  organisation === "classe"
    ? "Gardez ici les décisions de la classe pour guider l’écriture. Remplissez ce qui vous sert."
    : "Gardez ici vos décisions pour guider l’écriture. Remplissez ce qui vous sert.";

export const ETATS_PISTE = ["retenue", "discuter", "ecartee"] as const;
export type EtatPiste = (typeof ETATS_PISTE)[number];
export const NOM_ETAT_PISTE: Record<EtatPiste, string> = { retenue: "retenue", discuter: "à discuter", ecartee: "écartée" };
/** Une idée notée à la main, ou ajoutée par l'IA (F13-AC19) : « origine », pour la marquer ✦. */
export type Origine = "main" | "ia";
/** Dans l'étape Personnages, une idée ou une question appartient à un héros (F10.2, 18 octobre 2026). */
export type Piste = { id: string; rubrique: Rubrique; texte: string; etat: EtatPiste; origine: Origine; personnageId?: string | null };
/** Une question ajoutée à une étape, après les relances du guidage (F02, 17 octobre 2026). */
export type Question = { id: string; etape: Rubrique; texte: string; origine: Origine; personnageId?: string | null };

// ——— La Préparation en étapes (F02, décision du 17 octobre 2026) ———

/**
 * Les étapes du parcours : les quatre de l'histoire, puis deux facultatives, « Les choix »
 * (récit à choix seulement) et « Le jeu ». Rien n'est bloqué : on va où l'on veut.
 */
export const ETAPES_PREPARATION = [...RUBRIQUES, "choix", "jeu"] as const;
export type EtapePreparation = (typeof ETAPES_PREPARATION)[number];
export const estEtapePreparation = (v: unknown): v is EtapePreparation => typeof v === "string" && (ETAPES_PREPARATION as readonly string[]).includes(v);
export const estEtapeDeLHistoire = (e: EtapePreparation): e is Rubrique => (RUBRIQUES as readonly string[]).includes(e);
export const ETAPES_FACULTATIVES: readonly EtapePreparation[] = ["choix", "jeu"];

/** Les étapes d'un projet : un récit classique n'a pas « Les choix » (F02-AC20). */
export const etapesDe = (recit: Recit): EtapePreparation[] => ETAPES_PREPARATION.filter((e) => recit === "choix" || e !== "choix");

/** « Le jeu » ne réunit que les objets en récit classique : il s'y appelle « Les objets ». */
export const nomEtape = (etape: EtapePreparation, recit: Recit): string =>
  etape === "choix" ? "Les choix" : etape === "jeu" ? (recit === "choix" ? "Le jeu" : "Les objets") : NOM_RUBRIQUE[etape];

/**
 * Une étape de l'histoire est faite quand « Nous retenons » n'est pas vide ; Grandes étapes, dès
 * qu'il y a une partie ; Personnages, dès qu'un héros a un texte retenu (F10.2, 18 octobre 2026).
 */
export function etapeFaite(etape: Rubrique, carnet: Pick<Preparation, RubriqueTexte> & { personnagesDeLHistoire?: Personnage[] }, parties: number): boolean {
  if (etape === "etapes") return parties > 0;
  if (etape === "personnages" && carnet.personnagesDeLHistoire?.some((p) => p.heros && p.description.trim())) return true;
  return carnet[etape].trim() !== "";
}

/** La page s'ouvre sur la première étape de l'histoire sans texte retenu ; toutes faites, sur la première. */
export function etapeDOuverture(carnet: Pick<Preparation, RubriqueTexte> & { personnagesDeLHistoire?: Personnage[] }, parties: number): Rubrique {
  return RUBRIQUES.find((r) => !etapeFaite(r, carnet, parties)) ?? "univers";
}

/** La liste des questions s'adresse à la classe, ou à l'auteur seul (F02-AC19). */
export const titreQuestions = (organisation: Organisation): string => (organisation === "classe" ? "Questions pour la classe" : "Questions pour vous");

/** Les questions des deux étapes facultatives, en grand comme les autres. */
export const QUESTIONS_FACULTATIVES: Record<"choix" | "jeu", (recit: Recit) => string> = {
  choix: () => "Comment formuler les choix dans notre livre ?",
  jeu: (recit) =>
    recit === "choix" ? "Quels objets et quelles règles pour jouer ?" : "Quels objets comptent dans l’histoire ?",
};

/** La question en grand d'une étape, quelle qu'elle soit. */
export const questionDeLEtape = (etape: EtapePreparation, organisation: Organisation, recit: Recit, t?: TraduireGuidage): string =>
  estEtapeDeLHistoire(etape)
    ? guidage(etape, organisation, recit, t).question
    : t
      ? etape === "choix"
        ? t(organisation === "personnel" ? "choix.questionPerso" : "choix.question")
        : t(recit === "choix" ? "jeu.choix" : "jeu.classique")
      : organisation === "personnel" ? pourLAuteur(QUESTIONS_FACULTATIVES[etape](recit)) : QUESTIONS_FACULTATIVES[etape](recit);

export const ORIENTATION_MAX = 600;
/** Les orientations gardées, relues sans confiance : une par étape de l'histoire, courte. */
export function orientationsPropres(brut: unknown): Partial<Record<Rubrique, string>> {
  const o = brut && typeof brut === "object" && !Array.isArray(brut) ? (brut as Record<string, unknown>) : {};
  return Object.fromEntries(
    RUBRIQUES.flatMap((r) => {
      const t = typeof o[r] === "string" ? (o[r] as string).replace(/\s+/g, " ").trim().slice(0, ORIENTATION_MAX) : "";
      return t ? [[r, t]] : [];
    }),
  );
}

/**
 * La réserve de l'IA (F13.4) : six questions ou idées par demande, livrées une à une. La
 * suivante est la première qui ne redit pas ce que la liste a déjà, sans tenir compte de la casse.
 */
export function prendreDansLaReserve(reserve: string[], deja: string[]): { element: string | null; reste: string[] } {
  const vus = new Set(deja.map((t) => t.trim().toLocaleLowerCase("fr")));
  const reste = reserve.filter((t) => t.trim() && !vus.has(t.trim().toLocaleLowerCase("fr")));
  return { element: reste[0] ?? null, reste: reste.slice(1) };
}

// ——— Rubrique « Objets et formules » (F04.2), feuille d'aventure, dé, règles du jeu ———

/** Un objet de l'histoire ; sa fiche visuelle et son image de référence servent aux images (F10.2). */
export type Objet = { id: string; nom: string; description: string; fiche?: string; imageId?: string | null };
/**
 * Le signe placé devant une action de jeu, dans la copie comme dans le livre : le crayon
 * par défaut, pour ce qui se note ; le dé, le sac, le cœur (F04-AC40). Une formule porte le
 * sien, que l'action née d'elle reprend (F04-AC41).
 */
export const SIGNES_ACTION = ["crayon", "de", "sac", "coeur"] as const;
export type SigneAction = (typeof SIGNES_ACTION)[number];
export const NOMS_DES_SIGNES: Record<SigneAction, string> = {
  crayon: "Crayon : à noter sur la feuille",
  de: "Dé : à lancer",
  sac: "Sac : un objet à prendre ou à rayer",
  coeur: "Cœur : des points gagnés ou perdus",
};
export const signeDe = (porteur: { signe?: unknown }): SigneAction =>
  SIGNES_ACTION.includes(porteur.signe as SigneAction) ? (porteur.signe as SigneAction) : "crayon";

export type Formule = { id: string; texte: string; signe: SigneAction };

export type Compteur = { id: string; nom: string; depart: number };
export type Section =
  | { id: string; type: "liste"; titre: string; lignes: number }
  | { id: string; type: "compteurs"; titre: string; compteurs: Compteur[] }
  | { id: string; type: "notes"; titre: string };
export type TypeSection = Section["type"];
export type Feuille = { on: boolean; des: 0 | 1 | 2; sections: Section[] };

export const TYPES_SECTION: Record<TypeSection, { nom: string; aide: string }> = {
  liste: { nom: "Liste", aide: "Pour noter les objets ou les compétences acquis." },
  compteurs: { nom: "Compteurs", aide: "Points ou temps restant, avec une valeur de départ." },
  notes: { nom: "Notes libres", aide: "Indices, mots de passe et numéros à retenir." },
};

const borner = (n: unknown, min: number, max: number, defaut: number): number => {
  const v = Math.round(Number(n));
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : defaut;
};
const texteCourt = (v: unknown, max: number): string => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const ID = /^[a-z0-9-]{1,40}$/i;

/** La feuille telle qu'elle peut être gardée : types connus, tailles bornées, rien d'autre. */
export function feuillePropre(brut: unknown): Feuille {
  const f = (brut ?? {}) as { on?: unknown; des?: unknown; sections?: unknown };
  const sections: Section[] = (Array.isArray(f.sections) ? f.sections : []).slice(0, 12).flatMap((s: Record<string, unknown>, i: number): Section[] => {
    const id = ID.test(String(s?.id ?? "")) ? String(s.id) : `s${i}`;
    const titre = texteCourt(s?.titre, 40);
    if (s?.type === "liste") return [{ id, type: "liste", titre, lignes: borner(s.lignes, 3, 14, 6) }];
    if (s?.type === "notes") return [{ id, type: "notes", titre }];
    if (s?.type === "compteurs") {
      const compteurs = (Array.isArray(s.compteurs) ? s.compteurs : []).slice(0, 8).map((c: Record<string, unknown>, k: number) => ({
        id: ID.test(String(c?.id ?? "")) ? String(c.id) : `c${k}`,
        nom: texteCourt(c?.nom, 24),
        depart: borner(c?.depart, 0, 99, 0),
      }));
      return [{ id, type: "compteurs", titre, compteurs: compteurs.length ? compteurs : [{ id: "c0", nom: "", depart: 0 }] }];
    }
    return [];
  });
  const des = borner(f.des, 0, 2, 0) as 0 | 1 | 2;
  return { on: f.on === true, des, sections };
}

/** Une section neuve de la feuille d'aventure, ses mots de départ dans la langue du livre (F16-AC14). */
export function nouvelleSection(type: TypeSection, id: string, langue: LangueDuLivre = "fr"): Section {
  const t = textesDuLivre(langue).sections;
  if (type === "liste") return { id, type, titre: t.inventaire, lignes: 6 };
  if (type === "compteurs") return { id, type, titre: t.compteurs, compteurs: [{ id: `${id}-c0`, nom: t.compteur, depart: 5 }] };
  return { id, type, titre: t.notes };
}

/** « Volonté 5, Temps 12 · Inventaire » : ce que la feuille contient, en une ligne ; `sansNom`, un compteur sans nom. */
export const resumeFeuille = (f: Feuille, sansNom = "Compteur"): string =>
  f.sections
    .map((s) => (s.type === "compteurs" ? s.compteurs.map((c) => `${c.nom || sansNom} ${c.depart}`).join(", ") : s.titre))
    .filter(Boolean)
    .join(" · ");

// ——— Rubrique « Phrases de choix » (F05, F11.5) ———

/**
 * Les façons d'annoncer un numéro, les mêmes clés dans toutes les langues du livre ; ce que chacune écrit dans une
 * langue est dans `langues/livre/ecriture.ts` (F16.4). `rendez` et `allez` : un livre écrit au « vous », à plusieurs
 * héros par exemple (18 octobre 2026).
 */
export const FORMULES_RENVOI = ["rends", "va", "rendez", "allez", "fleche"] as const;
/** Les formules au « vous » : « Si tu veux… » devient « Si vous voulez… ». */
export const estAuVous = (formule: FormuleRenvoi): boolean => formule === "rendez" || formule === "allez";
export type FormuleRenvoi = (typeof FORMULES_RENVOI)[number];
export const estFormuleRenvoi = (v: string): v is FormuleRenvoi => (FORMULES_RENVOI as readonly string[]).includes(v);

/** Les formes d'une phrase de choix : « Ouvrir : … », « Pour ouvrir, … », « Si tu veux ouvrir, … », « Ouvrir ? … ». */
export const CONSTRUCTIONS = ["neutre", "pour", "si", "question"] as const;
export type Construction = (typeof CONSTRUCTIONS)[number];
export const estConstruction = (v: string): v is Construction => (CONSTRUCTIONS as readonly string[]).includes(v);

/** Les formes qui existent dans la langue du livre : le basque n'a pas de « Pour… » qui se compose. */
export const constructionsDe = (langue: LangueDuLivre): Construction[] => CONSTRUCTIONS.filter((c) => ECRITURES[langue].formes[c]);

/**
 * Les constructions qui servent avec cette façon d'annoncer le numéro. Avec la flèche,
 * seule la première : « Pour plonger la main, → 17. » ne se lit pas (F05-AC43). Les
 * autres restent cochées dans les réglages, et servent de nouveau si la formule change.
 */
export const constructionsUtiles = (formule: FormuleRenvoi, cochees: Construction[], langue: LangueDuLivre = "fr"): Construction[] => {
  if (formule === "fleche") return ["neutre"];
  const ici = cochees.filter((c) => ECRITURES[langue].formes[c]);
  return ici.includes("neutre") ? ici : ["neutre", ...ici];
};

/** La forme d'une phrase dans la langue du livre : la simple, si celle-ci n'y existe pas ou si le libellé ne s'y glisse pas. */
function formeDe(langue: LangueDuLivre, construction: Construction, formule: FormuleRenvoi, libelle: string): string {
  const e = ECRITURES[langue];
  const c = e.formes[construction] && !(construction !== "neutre" && e.seGlisse && !e.seGlisse(libelle)) ? construction : "neutre";
  return (estAuVous(formule) && e.formesAuVous?.[c]) || e.formes[c]!;
}

/**
 * Phrase de choix automatique : « Prendre la clé : rends-toi au 12. » (F05), dans la langue du livre (F16-AC08).
 * Sans libellé, le choix est une suite, qui n'a qu'une forme : le renvoi seul, « Rends-toi au 12. » ou « → 12 »
 * (F05-AC59, AC60) ; la construction tirée à sa création attend qu'on lui écrive une action.
 */
export function phraseDeChoix(libelle: string, numero: number | string, formule: FormuleRenvoi, construction: Construction, langue: LangueDuLivre = "fr"): string {
  const { avant, apres = "" } = annonceDe(langue, formule);
  const renvoi = `${accorderAuNumero(langue, avant, String(numero))}${numero}${apres}`;
  if (!libelle.trim()) return formule === "fleche" ? renvoi : `${enTete(langue, renvoi)}.`;
  const gabarit = formule === "fleche" ? "{L} {r}" : formeDe(langue, construction, formule, libelle);
  return gabarit
    .replace("{L}", enTete(langue, libelle))
    .replace("{l}", enMilieu(langue, libelle))
    .replace("{R}", enTete(langue, renvoi))
    .replace("{r}", renvoi);
}

export type Preparation = {
  univers: string;
  personnages: string;
  enjeu: string;
  rubriqueJeu: boolean;
  feuille: Feuille;
  regles: string;
  formuleRenvoi: FormuleRenvoi;
  constructions: Construction[];
  marqueFin: string;
  pistes: Piste[];
  questions: Question[];
  orientations: Partial<Record<Rubrique, string>>;
  objets: Objet[];
  formules: Formule[];
  /** Les cartes de l'étape « Personnages » (F10.2) ; « personnages » est le texte retenu de l'étape */
  personnagesDeLHistoire: Personnage[];
};

// ——— Un onglet par héros dans l'étape Personnages (F10.2, décidé le 18 octobre 2026) ———

/** L'onglet des personnages qui ne sont pas des héros : une liste simple, sans questions ni idées. */
export const AUTRES_PERSONNAGES = "autres";

/**
 * Le nom d'une carte de héros qui n'en a pas encore, posé dans la langue du livre (F16-AC14) : la question garde
 * alors « notre héros ». Il se reconnaît dans toutes les langues, celle du livre ayant pu changer depuis.
 */
export const herosSansNom = (langue: LangueDuLivre): string => textesDuLivre(langue).leHeros;
export const estSansNom = (nom: string): boolean => HEROS_SANS_NOM_PARTOUT.has(nom.trim());

/**
 * Ce que montre l'onglet d'un héros : sa question, ses relances, ses questions et ses idées.
 * Le premier héros reçoit aussi ce qui n'appartient à aucun (une idée notée avant toute carte) ;
 * la relance « Un seul héros, ou plusieurs ? » ne se pose qu'à lui.
 */
export function ongletDuHeros(
  preparation: Pick<Preparation, "questions" | "pistes" | "personnagesDeLHistoire">,
  herosId: string | null,
  organisation: Organisation,
  recit: Recit,
  /** Les textes dans la langue de l'écran ; sans elle, le français (le serveur et les prompts) */
  t?: TraduireGuidage,
): { heros: Personnage | null; premier: boolean; question: string; relances: string[]; questions: Question[]; idees: Piste[] } {
  const tous = preparation.personnagesDeLHistoire.filter((p) => p.heros);
  const heros = tous.find((p) => p.id === herosId) ?? null;
  const premier = !heros || heros.id === tous[0]?.id;
  const guide = guidage("personnages", organisation, recit, t);
  const relanceDesHeros = t ? t("relanceDesHeros") : RELANCE_DES_HEROS;
  const aLui = (id: string | null | undefined) => (heros && id === heros.id) || (premier && !id);
  const nomme = heros && !estSansNom(heros.nom) ? heros.nom.trim() : null;
  // Une ligne, pour ne pas faire défiler (porteur, 18 octobre 2026) ; le prénom dit lequel
  const question = nomme ? (t ? t("heros.qui", { nom: nomme }) : `Qui est ${nomme} ?`) : t ? t("personnages.question") : "Qui est notre héros ?";
  // Les relances nomment le héros : le prénom ne dit pas si c'est une fille ou un garçon
  const nommees = nomme
    ? t
      ? [t("heros.veut", { nom: nomme }), t("heros.force", { nom: nomme }), t("heros.aide", { nom: nomme })]
      : [`Que veut ${nomme}, et pourquoi ?`, `Quelle force et quelle faiblesse a ${nomme} ?`, `Qui aide ${nomme}, et qui lui barre la route ?`]
    : [];
  const relances = nomme && recit === "choix" ? [...nommees, relanceDesHeros] : nomme ? nommees : guide.relances;
  return {
    heros,
    premier,
    question: organisation === "personnel" && !nomme ? (t ? t("personnages.questionPerso") : "Qui est votre héros ?") : question,
    relances: premier ? relances : relances.filter((r) => r !== relanceDesHeros),
    questions: preparation.questions.filter((q) => q.etape === "personnages" && aLui(q.personnageId)),
    idees: preparation.pistes.filter((p) => p.rubrique === "personnages" && aLui(p.personnageId)),
  };
}

/** La question de l'onglet des autres personnages. */
export const questionDesAutres = (organisation: Organisation, t?: TraduireGuidage): string =>
  t
    ? t(organisation === "classe" ? "autres.classe" : "autres.personnel")
    : // Traits d'union insécables : « croise-t-on » ne se coupe pas
      organisation === "classe" ? "Qui d’autre croise\u2011t\u2011on dans notre histoire ?" : "Qui d’autre croise\u2011t\u2011on dans votre histoire ?";
