/**
 * Le texte d'une scène : une suite de blocs, telle que l'éditeur la tient et que la base
 * la garde (F04, F05.2). Aucune règle ici ne fait confiance à ce que le navigateur envoie :
 * `nettoyerTexte` ne laisse passer que ce qu'il connaît.
 */

import type { useTranslations } from "next-intl";
import { accorderAuNumero } from "@/langues/livre/ecriture";
import type { LangueDuLivre } from "@/langues/livre/langues";
import {
  CONSTRUCTIONS, estConstruction, NOMS_DES_SIGNES, phraseDeChoix, SIGNES_ACTION, signeDe, type Construction, type FormuleRenvoi, type SigneAction,
} from "./preparation";

export type Marques = { bold?: true; italic?: true; underline?: true };
export type Lettres = { text: string } & Marques;

/**
 * Paragraphe de récit. Protégé par l'enseignant, un élève ne peut ni le modifier ni le
 * supprimer : il écrit autour (F06.1).
 */
export type Paragraphe = { type: "p"; id: string; protege?: true; children: (Lettres | ImageLigne)[] };

/**
 * Image sur la ligne (F10) : à la hauteur du texte, pour un symbole à repérer. Admise dans un
 * paragraphe de récit, une action de jeu et une phrase de choix personnalisée.
 */
export type ImageLigne = { type: "image-ligne"; id: string; image: string; alt?: string; children: [{ text: "" }] };

/**
 * Image en bloc (F10) : entre deux paragraphes, à la largeur que l'adulte choisit, en
 * pourcentage de la page, ou en pleine page. Sa légende, facultative, se lit dessous.
 */
export type ImageBloc = { type: "image"; id: string; image: string; largeur: number; page?: true; alt?: string; legende?: string; children: [{ text: "" }] };
export const LARGEURS = { petite: 40, moyenne: 65, pleine: 100 } as const;
export const LARGEUR_MIN = 15;

/**
 * Note de l'enseignant : un paragraphe visible de l'adulte seul, jamais imprimé ni partagé.
 * Ce n'est pas du texte de la scène, et un élève n'en reçoit rien (F05.2).
 */
export type Note = { type: "note"; id: string; children: Lettres[] };

/**
 * Renvoi : relié à une scène de destination, il affiche son numéro, calculé ailleurs et
 * jamais écrit dans le texte (F05). Sans destination, il est « à décider plus tard ».
 */
export type Renvoi = { type: "renvoi"; id: string; cible: string | null; libelle?: string; children: [{ text: "" }] };

/**
 * Phrase de choix : un paragraphe à elle seule (F05.2). Automatique, elle n'enregistre
 * aucun texte — libellé, construction et destination, recomposés à l'affichage ;
 * personnalisée, son texte est libre et porte un ou plusieurs renvois.
 */
export type ChoixAuto = { type: "choix"; id: string; auto: true; libelle: string; construction: Construction; cible: string | null; children: [{ text: "" }] };
export type ChoixPerso = { type: "choix"; id: string; auto?: undefined; libelle: string; children: (Lettres | Renvoi | ImageLigne)[] };
export type Choix = ChoixAuto | ChoixPerso;

/**
 * Liaison cachée par énigme (F05.1) : un lien vers une scène, sans phrase dans le récit. Le
 * lecteur trouve lui-même où poursuivre. Hors du récit : rangée à la fin du texte.
 */
export type Liaison = { type: "liaison"; id: string; cible: string | null; libelle?: string; children: [{ text: "" }] };

/**
 * Action de jeu (F04.2) : un paragraphe d'un type propre, qui dit au lecteur quoi faire sur sa
 * feuille d'aventure. Son texte est libre ; l'application n'en connaît pas le sens.
 */
export type Action = { type: "action"; id: string; protege?: true; signe?: Exclude<SigneAction, "crayon">; children: ({ text: string } | ImageLigne)[] };

export { NOMS_DES_SIGNES, SIGNES_ACTION, signeDe, type SigneAction };

export type Bloc = Paragraphe | Choix | Note | Liaison | Action | ImageBloc;
export type Texte = Bloc[];

export const estChoix = (b: { type?: string }): b is Choix => b.type === "choix";
export const estAuto = (b: Bloc): b is ChoixAuto => b.type === "choix" && b.auto === true;
export const estRenvoi = (n: unknown): n is Renvoi => estObjet(n) && n.type === "renvoi";
export const estLiaison = (b: { type?: string }): b is Liaison => b.type === "liaison";
export const estImageLigne = (n: unknown): n is ImageLigne => estObjet(n) && n.type === "image-ligne";
/**
 * La suite (F05.2, 14 novembre 2026) : un choix sans action, qui mène le lecteur à une seule scène
 * sans rien lui faire décider. Ce n'est pas un autre bloc : un choix dont le libellé est vide, à un
 * renvoi au plus — une phrase écrite à plusieurs renvois sans libellé n'en est pas une.
 */
export const estSuite = (b: Bloc): boolean =>
  b.type === "choix" && !b.libelle.trim() && (estAuto(b) || b.children.filter(estRenvoi).length <= 1);
/** Ce que dit un lien des chemins sans action : « Suite » (F03-AC77). */
export const SUITE = "Suite";
/** Le nom d'un choix là où l'outil le nomme — onglet, panneau, message : sa phrase d'action, ou « Suite ». */
export const nomDuChoix = (l: { libelle: string; cache?: boolean }): string => (l.cache ? "Lien caché" : l.libelle.trim() || SUITE);
/** Un choix dans une phrase de message : « Le choix « Traverser » », ou « La suite ». */
export const leChoix = (l: { libelle: string }): string => (l.libelle.trim() ? `Le choix « ${l.libelle.trim()} »` : "La suite");
/** Le message d'un choix supprimé, accordé : « Le choix « Traverser » est supprimé. », « La suite est supprimée. » */
export const supprimeDit = (l: { libelle: string }): string => `${leChoix(l)} est ${l.libelle.trim() ? "supprimé" : "supprimée"}.`;
/**
 * Les mêmes noms dans la langue de l'écran (F16, lot 2), d'après un traducteur de l'espace « copie »
 * (`useTranslations("copie")`) : le français est mot pour mot celui de `nomDuChoix`, `leChoix` et `supprimeDit`.
 */
type TraduireCopie = ReturnType<typeof useTranslations<"copie">>;
export const nomDuChoixTraduit = (l: { libelle: string; cache?: boolean }, t: TraduireCopie): string => (l.cache ? t("choix.lienCache") : l.libelle.trim() || t("choix.suite"));
export const leChoixTraduit = (l: { libelle: string }, t: TraduireCopie): string => (l.libelle.trim() ? t("choix.leChoix", { libelle: l.libelle.trim() }) : t("choix.laSuite"));
export const supprimeDitTraduit = (l: { libelle: string }, t: TraduireCopie): string =>
  l.libelle.trim() ? t("choix.supprime", { libelle: l.libelle.trim() }) : t("choix.suiteSupprimee");
export const ALT_MAX = 200;
export const LEGENDE_MAX = 300;
export const LIBELLE_MAX = 200;

/** Limites d'une scène : de quoi écrire un chapitre entier, pas de quoi encombrer la base */
export const LETTRES_MAX = 200_000;
export const BLOCS_MAX = 2_000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const estObjet = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Identité d'un bloc : elle distingue déplacer et copier, et suit le bloc d'un enregistrement à l'autre. */
export const nouvelId = (): string => crypto.randomUUID();

export const paragrapheVide = (): Paragraphe => ({ type: "p", id: nouvelId(), children: [{ text: "" }] });

/**
 * Une scène sans texte s'ouvre sur un paragraphe où écrire. Son identité se déduit de celle
 * de la scène : la page dessinée par le serveur et celle que reprend le navigateur doivent
 * porter la même, sans quoi une fiche ne retrouve pas le bloc sous lequel se poser.
 */
export const texteOuvert = <T extends Bloc>(texte: T[], sceneId: string): (T | Paragraphe)[] =>
  texte.length ? texte : [{ type: "p", id: UUID.test(sceneId) ? `00000000${sceneId.slice(8).toLowerCase()}` : nouvelId(), children: [{ text: "" }] }];

// Les caractères de commande n'ont rien à faire dans un récit ; tabulation et retour restent
const sansCommandes = (t: string): string => t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");

function lettres(brut: unknown): Lettres | null {
  if (!estObjet(brut) || typeof brut.text !== "string") return null;
  const text = sansCommandes(brut.text);
  const l: Lettres = { text };
  if (brut.bold === true) l.bold = true;
  if (brut.italic === true) l.italic = true;
  if (brut.underline === true) l.underline = true;
  return l;
}

const memesMarques = (a: Lettres, b: Lettres): boolean => !!a.bold === !!b.bold && !!a.italic === !!b.italic && !!a.underline === !!b.underline;

/** Les lettres d'un paragraphe : au moins un morceau, les voisins de même forme réunis. */
function ligne(brut: unknown): Lettres[] {
  const morceaux: Lettres[] = [];
  for (const enfant of Array.isArray(brut) ? brut : []) {
    const l = lettres(enfant);
    if (!l) continue;
    const avant = morceaux[morceaux.length - 1];
    if (avant && memesMarques(avant, l)) avant.text += l.text;
    else if (l.text !== "" || morceaux.length === 0) morceaux.push(l);
  }
  const pleins = morceaux.filter((m, i) => m.text !== "" || (i === 0 && morceaux.length === 1));
  return pleins.length ? pleins : [{ text: "" }];
}

/**
 * Les lettres d'un paragraphe qui peut porter des images sur la ligne : chaque image se
 * trouve entre deux textes, comme l'éditeur les tient. `marques` : garder la mise en forme.
 */
function ligneAvecImages(brut: unknown, image: (v: unknown) => ImageLigne | null, marques: boolean): (Lettres | ImageLigne)[] {
  const suite: (Lettres | ImageLigne)[] = [];
  let plage: unknown[] = [];
  const vider = () => {
    const lues = ligne(plage);
    suite.push(...(marques ? lues : [{ text: lues.map((l) => l.text).join("") }]));
    plage = [];
  };
  for (const enfant of Array.isArray(brut) ? brut : []) {
    const posee = estImageLigne(enfant) ? image(enfant) : null;
    if (!posee) {
      plage.push(enfant);
      continue;
    }
    vider();
    suite.push(posee);
  }
  vider();
  return suite;
}

/**
 * Le texte reçu d'un navigateur, réduit à ce que l'application connaît. Rend null s'il
 * n'est pas un texte de scène ou s'il dépasse les limites. Chaque bloc garde ou reçoit une
 * identité, unique dans la scène.
 */
export function nettoyerTexte(brut: unknown): Texte | null {
  if (!Array.isArray(brut) || brut.length > BLOCS_MAX) return null;
  const vus = new Set<string>();
  const identite = (v: unknown): string => {
    const id = typeof v === "string" && UUID.test(v) && !vus.has(v.toLowerCase()) ? v.toLowerCase() : nouvelId();
    vus.add(id);
    return id;
  };
  const scene = (v: unknown): string | null => (typeof v === "string" && UUID.test(v) ? v.toLowerCase() : null);
  const libelle = (v: unknown, max = LIBELLE_MAX): string => (typeof v === "string" ? sansCommandes(v).replace(/\s+/g, " ").trim().slice(0, max) : "");
  const imageLigne = (v: unknown): ImageLigne | null => {
    if (!estObjet(v)) return null;
    const fichier = scene(v.image);
    if (!fichier) return null;
    const posee: ImageLigne = { type: "image-ligne", id: identite(v.id), image: fichier, children: [{ text: "" }] };
    const alt = libelle(v.alt, ALT_MAX);
    if (alt) posee.alt = alt;
    return posee;
  };
  const longueur = (enfants: (Lettres | ImageLigne | Renvoi)[]): number => enfants.reduce((n, e) => n + ("text" in e ? e.text.length : 0), 0);
  const texte: Texte = [];
  const liaisons: Liaison[] = [];
  let compte = 0;
  for (const bloc of brut) {
    if (!estObjet(bloc)) return null;
    if (bloc.type === "p") {
      const id = identite(bloc.id);
      const children = ligneAvecImages(bloc.children, imageLigne, true);
      compte += longueur(children);
      texte.push(bloc.protege === true ? { type: "p", id, protege: true, children } : { type: "p", id, children });
    } else if (bloc.type === "action") {
      // Texte libre, sans mise en forme : le livre la met en valeur lui-même
      const id = identite(bloc.id);
      const children = ligneAvecImages(bloc.children, imageLigne, false);
      compte += longueur(children);
      const action: Action = bloc.protege === true ? { type: "action", id, protege: true, children } : { type: "action", id, children };
      // Le crayon ne s'écrit pas : c'est le signe d'une action qui n'en dit rien
      const signe = signeDe(bloc);
      if (signe !== "crayon") action.signe = signe;
      texte.push(action);
    } else if (bloc.type === "image") {
      // Une image en bloc sans fichier reconnaissable n'existe pas : elle est écartée
      const fichier = scene(bloc.image);
      if (!fichier) continue;
      const largeur = typeof bloc.largeur === "number" && Number.isFinite(bloc.largeur) ? Math.min(100, Math.max(LARGEUR_MIN, Math.round(bloc.largeur))) : LARGEURS.moyenne;
      const posee: ImageBloc = { type: "image", id: identite(bloc.id), image: fichier, largeur, children: [{ text: "" }] };
      if (bloc.page === true) posee.page = true;
      const alt = libelle(bloc.alt, ALT_MAX);
      if (alt) posee.alt = alt;
      const legende = libelle(bloc.legende, LEGENDE_MAX);
      if (legende) posee.legende = legende;
      compte += legende.length;
      texte.push(posee);
    } else if (bloc.type === "note") {
      const children = ligne(bloc.children);
      compte += children.reduce((n, l) => n + l.text.length, 0);
      texte.push({ type: "note", id: identite(bloc.id), children });
    } else if (bloc.type === "liaison") {
      const liaison: Liaison = { type: "liaison", id: identite(bloc.id), cible: scene(bloc.cible), children: [{ text: "" }] };
      const l = libelle(bloc.libelle);
      if (l) liaison.libelle = l;
      liaisons.push(liaison);
    } else if (bloc.type === "choix" && bloc.auto === true) {
      texte.push({
        type: "choix", id: identite(bloc.id), auto: true, libelle: libelle(bloc.libelle),
        construction: typeof bloc.construction === "string" && estConstruction(bloc.construction) ? bloc.construction : "neutre",
        cible: scene(bloc.cible), children: [{ text: "" }],
      });
    } else if (bloc.type === "choix") {
      // Phrase personnalisée : du texte sans mise en forme, et ses renvois, chacun entre deux textes
      const children: (Lettres | Renvoi | ImageLigne)[] = [{ text: "" }];
      let renvois = 0;
      for (const enfant of Array.isArray(bloc.children) ? bloc.children : []) {
        const posee = estImageLigne(enfant) ? imageLigne(enfant) : null;
        if (posee) {
          children.push(posee, { text: "" });
        } else if (estRenvoi(enfant)) {
          const r: Renvoi = { type: "renvoi", id: identite(enfant.id), cible: scene(enfant.cible), children: [{ text: "" }] };
          const l = libelle(enfant.libelle);
          if (l) r.libelle = l;
          children.push(r, { text: "" });
          renvois += 1;
        } else {
          const l = lettres(enfant);
          if (l) (children[children.length - 1] as Lettres).text += l.text;
        }
      }
      compte += longueur(children);
      // Pas de phrase de choix sans renvoi : ce qu'il en reste est du récit (F05.2)
      if (renvois === 0) texte.push({ type: "p", id: identite(bloc.id), children: children.filter((e): e is Lettres | ImageLigne => !estRenvoi(e)) });
      else texte.push({ type: "choix", id: identite(bloc.id), libelle: libelle(bloc.libelle), children });
    } else return null;
  }
  // Les liaisons cachées sont hors du récit : toujours à la fin du texte
  return compte > LETTRES_MAX ? null : [...texte, ...liaisons];
}

/** Le récit d'un texte, et ses liaisons cachées, que la copie tient à part (F05.1). */
export const recitDe = (texte: Texte): Exclude<Bloc, Liaison>[] => texte.filter((b): b is Exclude<Bloc, Liaison> => b.type !== "liaison");
export const liaisonsDe = (texte: Texte): Liaison[] => texte.filter(estLiaison);

/** Les mots d'un bloc, sans mise en forme ni numéro : pour une phrase automatique, son libellé. */
export const lettresDe = (bloc: Bloc): string =>
  estAuto(bloc)
    ? bloc.libelle
    : bloc.type === "liaison" || bloc.type === "image"
      ? ""
      : (bloc.children as (Lettres | Renvoi | ImageLigne)[]).map((e) => ("text" in e ? e.text : estImageLigne(e) ? motsDImage(e) : "")).join("");

/** Une image sur la ligne, en texte simple : « [lune] », ou « [image] » sans texte de remplacement (F10-AC32). */
export const motsDImage = (image: { alt?: string }): string => `[${image.alt || "image"}]`;

/** Le texte d'une scène en mots seuls, un paragraphe par ligne. */
export const enMots = (texte: Texte): string => recitDe(texte).map((b) => (b.type === "image" ? (b.legende ?? "") : lettresDe(b))).join("\n");

/**
 * Une scène sans mot de récit (F06.5, F07.1) : « Texte vide ». Seuls comptent les paragraphes
 * de récit. Une note de l'enseignant n'est pas du texte de la scène (F05-AC51), une liaison
 * cachée non plus ; depuis le 10 novembre 2026, une phrase de choix, une action de jeu et une
 * image non plus : la scène que le plan a reliée, ou qui n'a encore que son illustration, reste
 * « Texte vide » (F06-AC105). La base tient la même règle (prive.texte_est_vide).
 */
export const estVide = (texte: Texte): boolean =>
  texte.every((b) => b.type !== "p" || b.children.every((e) => !("text" in e) || e.text.trim() === ""));

/**
 * Rien du tout : ni mot, ni phrase de choix, ni action de jeu, ni image. C'est le sens strict,
 * là où un texte se montre ou se garde pour ne rien perdre : un texte qui n'a que des choix se
 * lit avec ses choix, et se garde quand un autre le remplace (prive.texte_sans_rien).
 */
export const sansRien = (texte: Texte): boolean =>
  texte.every((b) => b.type === "note" || b.type === "liaison" || ((b.type === "p" || b.type === "action") && lettresDe(b).trim() === ""));

/**
 * Aucun paragraphe de récit écrit : la scène peut avoir des choix, des actions de jeu ou des
 * images, mais pas encore son texte. « ✦ Écrire » s'y propose (F13.6, révisé le 18 octobre 2026).
 */
export const sansRecit = (texte: Texte): boolean => texte.every((b) => b.type !== "p" || lettresDe(b).trim() === "");

/** Les fichiers d'image qu'un texte emploie, en bloc ou sur la ligne. */
export const imagesDe = (texte: Texte): string[] =>
  texte.flatMap((b) => (b.type === "image" ? [b.image] : b.type === "liaison" ? [] : (b.children as unknown[]).filter(estImageLigne).map((i) => i.image)));

/** Les renvois d'un bloc : celui d'une phrase automatique, ou ceux d'une phrase personnalisée. */
export function renvoisDe(bloc: Bloc): { id: string; cible: string | null; libelle: string }[] {
  if (bloc.type !== "choix") return [];
  if (estAuto(bloc)) return [{ id: bloc.id, cible: bloc.cible, libelle: bloc.libelle }];
  return (bloc.children as unknown[]).filter(estRenvoi).map((r) => ({ id: r.id, cible: r.cible, libelle: r.libelle || bloc.libelle }));
}

/** Toutes les destinations d'un texte, dans l'ordre. */
export const ciblesDe = (texte: Texte): string[] =>
  texte.flatMap((b) => (b.type === "liaison" ? (b.cible ? [b.cible] : []) : renvoisDe(b).flatMap((r) => (r.cible ? [r.cible] : []))));

/** Comment le livre écrit ses phrases de choix : sa langue (F16), et sa façon d'annoncer un numéro (F11.5). */
export type EcritureDuLivre = { formule: FormuleRenvoi; langue: LangueDuLivre };

/** Ce qu'affiche un renvoi : le numéro de sa destination, ou un vide visible comme tel. */
export const NUMERO_VIDE = "…";

/**
 * Une phrase de choix en morceaux : du texte, et pour chaque renvoi sa destination. Une
 * seule fonction la compose pour l'éditeur, la lecture, le presse-papiers et, plus tard, le
 * livre : le même contenu partout (F05-AC09).
 */
export type Morceau = { texte: string } | { renvoi: string; cible: string | null } | { image: string; alt?: string };
export function morceauxDe(bloc: Choix, ecriture: EcritureDuLivre): Morceau[] {
  if (!estAuto(bloc)) {
    return bloc.children.map((e) => ("text" in e ? { texte: e.text } : estImageLigne(e) ? { image: e.image, alt: e.alt } : { renvoi: e.id, cible: e.cible }));
  }
  const [avant, apres] = autourDuNumero(bloc, ecriture);
  return [{ texte: avant }, { renvoi: bloc.id, cible: bloc.cible }, { texte: apres }];
}

/** Une phrase automatique, coupée à la place de son numéro. */
function autourDuNumero(bloc: ChoixAuto, { formule, langue }: EcritureDuLivre): [string, string] {
  const MARQUE = "\u0001";
  const [avant, apres = ""] = phraseDeChoix(bloc.libelle, MARQUE, formule, bloc.construction, langue).split(MARQUE);
  return [avant, apres];
}

/**
 * La même phrase, accordée à ses numéros dans la langue du livre (F16-AC10) : « vai all’11 », « vai al 12 ». Le
 * texte gardé ne change pas : l'accord se fait à l'affichage et à l'impression, et suit un numéro qui change.
 */
export function morceauxAccordes(bloc: Choix, ecriture: EcritureDuLivre, numero: (cible: string | null) => string): Morceau[] {
  const morceaux = morceauxDe(bloc, ecriture);
  return morceaux.map((m, i) => {
    const apres = morceaux[i + 1];
    return "texte" in m && apres && "renvoi" in apres ? { texte: accorderAuNumero(ecriture.langue, m.texte, numero(apres.cible)) } : m;
  });
}

/** Le renvoi d'une phrase personnalisée, avec sa destination. */
export const nouveauRenvoi = (cible: string | null): Renvoi => ({ type: "renvoi", id: nouvelId(), cible, children: [{ text: "" }] });

/** Une phrase automatique devenue personnalisée : le même texte, que l'on peut maintenant écrire (F05-AC22). */
export function enPersonnalisee(bloc: Choix, ecriture: EcritureDuLivre): Choix {
  if (!estAuto(bloc)) return bloc;
  const [avant, apres] = autourDuNumero(bloc, ecriture);
  return { type: "choix", id: bloc.id, libelle: bloc.libelle, children: [{ text: avant }, nouveauRenvoi(bloc.cible), { text: apres }] };
}

/** La seule destination d'une phrase personnalisée à un renvoi, pour revenir à l'automatique (F05-AC23). */
export const seulRenvoi = (bloc: Choix): Renvoi | null => {
  const renvois = (bloc.children as unknown[]).filter(estRenvoi);
  return renvois.length === 1 ? renvois[0] : null;
};

/** La phrase en texte simple, avec les numéros affichés : ce qui sort vers un autre logiciel (F05.2). */
export const phraseEnMots = (bloc: Choix, ecriture: EcritureDuLivre, numero: (cible: string | null) => string): string =>
  morceauxAccordes(bloc, ecriture, numero).map((m) => ("texte" in m ? m.texte : "image" in m ? motsDImage(m) : numero(m.cible))).join("");

/** Une construction tirée parmi celles qui servent, à la création d'un choix, puis gardée (F05-AC11). */
export const tirerConstruction = (utiles: Construction[], tirage: () => number = Math.random): Construction =>
  utiles[Math.floor(tirage() * utiles.length)] ?? "neutre";

export { CONSTRUCTIONS };

/**
 * Ce qu'une personne a le droit de changer dans le texte d'une scène (F06.1). Le contrôle
 * se fait sur le serveur, en comparant le texte enregistré à celui que la page envoie : un
 * navigateur contourné n'y change rien (F05-AC32, F06-AC13).
 */
export type Droits =
  | { role: "adulte" }
  | {
      role: "eleve";
      profil: "propositions" | "organisation";
      /** Les scènes du chapitre où l'élève écrit : un choix qui en sort est un raccord, réservé à l'enseignant */
      scenesDuChapitre: ReadonlySet<string>;
    };

/** Ce bloc est-il réservé à l'adulte pour cette personne ? Elle écrit autour, sans y toucher. */
export function estReserve(bloc: Bloc, droits: Droits): boolean {
  if (droits.role === "adulte") return false;
  // Liaison cachée et note sont à l'adulte seul ; un paragraphe protégé vaut pour tous les élèves (F06-AC50)
  if (bloc.type === "liaison" || bloc.type === "note") return true;
  // L'enseignant importe et place les images : l'image en bloc est préparée pour tous les élèves (F10-AC28)
  if (bloc.type === "image") return true;
  if (bloc.type === "p") return bloc.protege === true;
  // Action de jeu : préparée d'office pour « écriture et propositions » ; protégée par l'enseignant, pour tous (F04-AC25)
  if (bloc.type === "action") return droits.profil === "propositions" || bloc.protege === true;
  // Profil « écriture et propositions » : toute phrase de choix est préparée (F06-AC45)
  if (droits.profil === "propositions") return true;
  // Profil « écriture et organisation » : la phrase qui porte un raccord reste entière (F06-AC52)
  return renvoisDe(bloc).some((r) => r.cible !== null && !droits.scenesDuChapitre.has(r.cible));
}

/**
 * Compare le texte enregistré à celui que la page envoie. Rend la raison du refus, ou rien
 * si tout est permis : les blocs réservés sont tous là, inchangés, dans le même ordre, et
 * aucun n'a été ajouté.
 */
export function controlerTexte(avant: Texte, apres: Texte, droits: Droits, imagesVues: readonly string[] = []): string | null {
  if (droits.role === "adulte") return null;
  const reservesAvant = avant.filter((b) => estReserve(b, droits));
  const reservesApres = apres.filter((b) => estReserve(b, droits));
  if (reservesApres.length > reservesAvant.length) return "Un bloc réservé à l’enseignant a été ajouté.";
  if (reservesApres.length < reservesAvant.length) return "Un bloc préparé a été supprimé.";
  for (let i = 0; i < reservesAvant.length; i += 1) {
    if (!memeTexte(reservesAvant[i], reservesApres[i])) return "Un bloc préparé a été modifié ou déplacé.";
  }
  // Un élève ne fait pas entrer dans une scène une image qui n'y était pas (F10-AC33) ; il
  // déplace ou retire celles qui sont sur la ligne, dans les paragraphes qu'il modifie
  // « Qui y était » : dans le texte, ou retenue par la scène — entre couper et coller, le texte s'enregistre sans elle
  const dejaLa = new Set([...imagesDe(avant), ...imagesVues]);
  if (imagesDe(apres).some((i) => !dejaLa.has(i))) return "Une image a été ajoutée.";
  return null;
}

/** Deux textes de même contenu, quel que soit l'ordre de leurs propriétés. */
export function memeTexte(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => memeTexte(x, b[i]));
  if (estObjet(a) && estObjet(b)) {
    const cles = Object.keys(a);
    return cles.length === Object.keys(b).length && cles.every((k) => k in b && memeTexte(a[k], b[k]));
  }
  return false;
}

// ——— Ajout venu du plan (F08.1, F08-AC44) ———

/**
 * Une ligne où écrire : un paragraphe de récit vide, que l'enseignant n'a pas protégé. La base
 * tient la même règle (prive.ligne_vide).
 */
export const estLigneVide = (bloc: Bloc): boolean => bloc.type === "p" && bloc.protege !== true && lettresDe(bloc) === "";

/**
 * Où poser des blocs à la fin d'un récit : après le dernier bloc qui n'est pas une ligne vide.
 * Un récit sans rien d'écrit garde sa première ligne au-dessus. La base pose au même endroit
 * les choix venus du plan (prive.poser_a_la_fin) : la copie ouverte et la scène enregistrée
 * restent le même texte.
 */
export function placeALaFin(recit: readonly Bloc[]): number {
  let k = recit.length - 1;
  while (k >= 0 && estLigneVide(recit[k])) k -= 1;
  return k >= 0 ? k + 1 : Math.min(1, recit.length);
}

/** Une scène que le plan vient de relier : de quoi la nommer dans la copie ouverte. */
export type SceneDuPlan = { id: string; reference: number; titre: string | null; chapitreId: string };

/**
 * Ce que le plan a fait du texte d'une scène à l'insu de la page qui l'écrit : des phrases de
 * choix posées à sa fin, d'autres retirées. La page les reprend dans sa copie, sans message.
 */
export type DuPlan = { ajoute: (Choix | Liaison)[]; retire: string[]; relie?: ChoixRelie[]; pose?: BlocPose[]; scenes?: SceneDuPlan[] };

/**
 * Une phrase de choix que le plan a posée (F03-AC72 à AC75) : le bloc entier, mis à la place de celui qui
 * porte son identité. `apres` et `avant` : ses voisins dans le récit, pour la remettre à sa place quand
 * elle n'est plus dans le texte — un choix supprimé puis rendu par « Annuler ».
 */
export type BlocPose = { bloc: Choix; apres: string | null; avant: string | null };

/** Les voisins d'un bloc dans le récit, liaisons cachées à part : la place où le remettre. */
export function voisinsDe(texte: Texte, blocId: string): { apres: string | null; avant: string | null } {
  const recit = recitDe(texte);
  const i = recit.findIndex((b) => b.id === blocId);
  return i === -1 ? { apres: null, avant: null } : { apres: recit[i - 1]?.id ?? null, avant: recit[i + 1]?.id ?? null };
}

/**
 * Où va une phrase posée par le plan, dans un récit : à la place du bloc de même identité, qu'elle
 * remplace ; à défaut après le bloc qui la précédait, sinon avant celui qui la suivait, sinon à la fin du
 * récit. La base tient la même règle (prive.poser_dans_le_texte).
 */
export function ouPoser(recit: readonly Bloc[], pose: BlocPose): { index: number; remplace: boolean } {
  const ici = recit.findIndex((b) => b.id === pose.bloc.id);
  if (ici !== -1) return { index: ici, remplace: true };
  const apres = pose.apres ? recit.findIndex((b) => b.id === pose.apres) : -1;
  if (apres !== -1) return { index: apres + 1, remplace: false };
  const avant = pose.avant ? recit.findIndex((b) => b.id === pose.avant) : -1;
  return { index: avant !== -1 ? avant : placeALaFin(recit), remplace: false };
}

/** Un récit où le plan a posé des phrases de choix, l'une après l'autre. */
export function poserDansLeRecit<T extends Bloc>(recit: readonly T[], poses: readonly BlocPose[]): (T | Choix)[] {
  const suite: (T | Choix)[] = [...recit];
  for (const pose of poses) {
    const { index, remplace } = ouPoser(suite, pose);
    suite.splice(index, remplace ? 1 : 0, pose.bloc);
  }
  return suite;
}

/**
 * Un choix que le plan a relié (F03-AC67) : l'identité de son renvoi, et la scène où il mène désormais —
 * rien, quand « Annuler » le rend sans destination. Sa phrase et sa place dans le texte ne changent pas.
 */
export type ChoixRelie = { id: string; cible: string | null };

/** Une retouche du plan, telle que la base la note : la version que la scène a prise, les blocs ajoutés, retirés, reliés, posés. */
export type Retouche = { version: number; ajoute: string[]; retire: string[]; relie?: ChoixRelie[]; pose?: string[] };

/**
 * Les destinations que le plan a posées, mises dans un texte à leur place : la phrase automatique, ou le
 * renvoi d'une phrase écrite à la main, prend sa destination ; pour un même renvoi, la dernière compte. La
 * base fait de même (prive.relier_dans_le_texte).
 */
export function relierDansLeTexte(texte: Texte, relie: readonly ChoixRelie[]): Texte {
  if (relie.length === 0) return texte;
  const cibles = new Map(relie.map((r) => [r.id, r.cible]));
  return texte.map((b): Bloc => {
    if (b.type !== "choix") return b;
    if (estAuto(b)) return cibles.has(b.id) ? { ...b, cible: cibles.get(b.id) ?? null } : b;
    if (!b.children.some((x) => estRenvoi(x) && cibles.has(x.id))) return b;
    return { ...b, children: b.children.map((x) => (estRenvoi(x) && cibles.has(x.id) ? { ...x, cible: cibles.get(x.id) ?? null } : x)) };
  });
}

/**
 * Avant de contrôler ce qu'un élève a changé : les retouches du plan que sa page n'a pas vues
 * sont mises hors de la comparaison. Un choix venu du plan n'est pas un bloc préparé qu'il
 * aurait supprimé, un choix que le plan a retiré n'est pas un bloc qu'il aurait ajouté, et un
 * choix que le plan a relié n'est pas un bloc qu'il aurait modifié. Une phrase que le plan a posée sort
 * de la comparaison des deux côtés : la base mettra la sienne à la place de celle de la page, quoi que
 * l'élève en ait fait (F03-AC75).
 */
export function horsRetouches(avant: Texte, apres: Texte, retouches: readonly Retouche[], version: number): { avant: Texte; apres: Texte } {
  const depuis = retouches.filter((r) => r.version > version);
  if (depuis.length === 0) return { avant, apres };
  const ajoutes = new Set(depuis.flatMap((r) => r.ajoute));
  const retires = new Set(depuis.flatMap((r) => r.retire));
  const poses = new Set(depuis.flatMap((r) => r.pose ?? []));
  const relies = depuis.flatMap((r) => r.relie ?? []);
  return {
    avant: avant.filter((b) => !ajoutes.has(b.id) && !poses.has(b.id)),
    apres: relierDansLeTexte(apres.filter((b) => !retires.has(b.id) && !poses.has(b.id)), relies),
  };
}

/** Ce que rend un enregistrement (F08.1, F08.2). */
export type Motif = "conflit" | "scene" | "supprimee" | "acces" | "arrete" | "controle";
export type Enregistrement =
  /** Le texte est celui de la scène ; `duPlan` : ce que le plan y a retouché à l'insu de la page (F08-AC44) */
  | { etat: "enregistre"; version: number; dernier?: boolean; duPlan?: DuPlan }
  /** Refusé : ce qui n'était pas enregistré est gardé à part sur la scène */
  | { etat: "garde"; motif: Motif; version?: number; dernier?: boolean }
  /** Refusé sans rien à garder : la page n'a plus le droit d'écrire ici */
  | { etat: "refuse"; motif?: Motif; version?: number; dernier?: boolean }
  /** L'accès s'est fermé et le dernier enregistrement a déjà été reçu */
  | { etat: "ferme" };

/**
 * Collage venu d'ailleurs (F04-AC04, AC05, AC35, AC36) : le texte, ses paragraphes et, si
 * elles sont permises, les trois mises en forme. Polices, tailles et couleurs ne sont pas
 * reprises ; tableau, liste, titre et lien deviennent des paragraphes ; une image est écartée.
 */
export type Collage = { paragraphes: Lettres[][]; imagesEcartees: number };

const BLOCS_HTML = new Set([
  "P", "DIV", "LI", "H1", "H2", "H3", "H4", "H5", "H6", "TD", "TH", "TR", "BLOCKQUOTE", "PRE", "SECTION", "ARTICLE", "HEADER",
  "FOOTER", "UL", "OL", "TABLE", "TBODY", "THEAD", "DT", "DD", "FIGURE", "FIGCAPTION", "ADDRESS", "CAPTION",
]);
const IGNORES_HTML = new Set(["SCRIPT", "STYLE", "META", "LINK", "TITLE", "HEAD", "NOSCRIPT", "TEMPLATE", "SVG", "IFRAME", "OBJECT", "VIDEO", "AUDIO", "CANVAS", "BUTTON", "INPUT", "SELECT", "TEXTAREA"]);

type NoeudHtml = {
  nodeType: number; nodeName: string; textContent: string | null; childNodes: ArrayLike<NoeudHtml>;
  getAttribute?: (nom: string) => string | null;
};

function marquesDe(nom: string, styleBrut: string, herite: Marques): Marques {
  const m: Marques = { ...herite };
  const style = styleBrut.toLowerCase();
  const propriete = (cle: string): string | null => new RegExp(`(?:^|;)\\s*${cle}\\s*:\\s*([^;]+)`).exec(style)?.[1].trim() ?? null;
  if (nom === "B" || nom === "STRONG") m.bold = true;
  if (nom === "I" || nom === "EM") m.italic = true;
  if (nom === "U" || nom === "INS") m.underline = true;
  // Google Docs enveloppe tout dans un <b> qui n'est pas gras, et écrit le gras en style
  const graisse = propriete("font-weight");
  if (graisse) {
    if (graisse === "bold" || graisse === "bolder" || Number(graisse) >= 600) m.bold = true;
    else delete m.bold;
  }
  const penche = propriete("font-style");
  if (penche) {
    if (penche.startsWith("italic") || penche.startsWith("oblique")) m.italic = true;
    else delete m.italic;
  }
  const trait = propriete("text-decoration") ?? propriete("text-decoration-line");
  if (trait) {
    if (trait.includes("underline")) m.underline = true;
    else if (trait.includes("none")) delete m.underline;
  }
  return m;
}

/** Lit un collage en HTML. `marques` : les trois mises en forme sont-elles permises ici ? */
export function lireCollage(racine: NoeudHtml, marques: boolean): Collage {
  const paragraphes: Lettres[][] = [];
  let courant: Lettres[] = [];
  let imagesEcartees = 0;
  const clore = () => {
    // Les espaces du balisage, en début et en fin de paragraphe, ne sont pas du texte
    while (courant.length && courant[0].text.trimStart() === "") courant.shift();
    while (courant.length && courant[courant.length - 1].text.trimEnd() === "") courant.pop();
    if (courant.length) {
      courant[0] = { ...courant[0], text: courant[0].text.trimStart() };
      const fin = courant.length - 1;
      courant[fin] = { ...courant[fin], text: courant[fin].text.trimEnd() };
      paragraphes.push(courant);
    }
    courant = [];
  };
  const ajouter = (text: string, m: Marques) => {
    if (!text) return;
    const l: Lettres = marques ? { text, ...m } : { text };
    const avant = courant[courant.length - 1];
    if (avant && memesMarques(avant, l)) avant.text += l.text;
    else courant.push(l);
  };
  const parcourir = (noeud: NoeudHtml, herite: Marques, brut: boolean) => {
    if (noeud.nodeType === 3) {
      const texte = noeud.textContent ?? "";
      if (brut) {
        const lignes = texte.split(/\r?\n/);
        lignes.forEach((ligneBrute, i) => {
          if (i > 0) clore();
          ajouter(ligneBrute, herite);
        });
      } else ajouter(texte.replace(/[\s ]*[\r\n\t]+[\s]*/g, " ").replace(/ {2,}/g, " "), herite);
      return;
    }
    if (noeud.nodeType !== 1) return;
    const nom = noeud.nodeName.toUpperCase();
    if (IGNORES_HTML.has(nom)) return;
    if (nom === "IMG" || nom === "PICTURE") {
      imagesEcartees += 1;
      return;
    }
    if (nom === "BR") return clore();
    const bloc = BLOCS_HTML.has(nom);
    if (bloc) clore();
    const m = marquesDe(nom, noeud.getAttribute?.("style") ?? "", herite);
    for (const enfant of Array.from(noeud.childNodes)) parcourir(enfant, m, brut || nom === "PRE");
    if (bloc) clore();
  };
  parcourir(racine, {}, false);
  clore();
  return { paragraphes, imagesEcartees };
}

/** Un collage en texte simple : une ligne, un paragraphe ; les lignes vides ne comptent pas. */
export const lireTexteSimple = (texte: string): Lettres[][] =>
  texte
    .split(/\r?\n/)
    .map((l) => l.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ""))
    .filter((l) => l.trim() !== "")
    .map((l) => [{ text: l }]);
