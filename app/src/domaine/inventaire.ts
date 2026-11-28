/**
 * L'inventaire du lecteur en ligne (F04.2, révisé le 25 octobre 2026 à la demande du porteur).
 *
 * Une action de jeu qui nomme un objet de la liste de l'histoire porte, à la lecture, de quoi
 * le noter d'un geste dans l'inventaire, ou l'en rayer : « Ajoute la corde à ton inventaire. »
 * propose « Corde ». Seuls les objets que le texte vient de nommer sont proposés, jamais la liste
 * entière, qui dévoilerait les objets à venir (F04-AC20). Rien n'est vérifié : l'action ne fait
 * que proposer, le lecteur décide. Une action sans verbe qui donne ou retire (« Si tu as la
 * corde… ») ne propose rien.
 *
 * La reconnaissance se fait à la lecture, sur la liste du moment : la version partagée et le PDF
 * n'en gardent rien, et leurs empreintes ne changent pas. Elle se fait dans la langue du livre (F16), pour les langues
 * complètes ; un livre d'une autre langue ne propose rien, et le lecteur écrit lui-même son inventaire.
 */

import { langueDeLOutil, type LangueDuLivre } from "@/langues/livre/langues";
import type { Langue } from "@/langues/langues";
import type { BlocLu, EtatFeuille, LivreLu, MotLu } from "./lecture";
import type { VersionPartagee } from "./partage";
import type { Feuille } from "./preparation";

export type GesteDInventaire = "noter" | "rayer";
/** Ce qu'une action propose : l'objet tel qu'il s'inscrit dans l'inventaire, et le geste. */
export type ObjetANoter = { nom: string; geste: GesteDInventaire };

/** Minuscules, sans accents, une seule sorte d'apostrophe, des espaces simples. */
const normal = (s: string): string =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[’ʼ`]/g, "'").replace(/\s+/g, " ").trim();

/**
 * Ce que la reconnaissance sait d'une langue : ses articles, les verbes qui donnent et qui retirent, tels que `normal`
 * les écrit, et ceux dont le sens s'inverse quand ils s'adressent au lecteur (« te donne », « gives you »), reconnus
 * d'après les mots voisins ; le nom d'une liste d'objets.
 */
type Lexique = { article: RegExp; noter: RegExp; rayer: RegExp; inverse: (verbe: string, avant: string, apres: string) => boolean; liste: RegExp };

const NOTER = /^(?:ajoute[rsz]?|note[rsz]?|inscri[sr]e?|ecri[sr]e?|prend[sre]*|ramasse[rsz]?|gagne[rsz]?|recoi[st]|recevoir|recupere[rsz]?|garde[rsz]?|met[st]?|mettre|emporte[rsz]?|obtien[st]|obtenir|trouve[rsz]?)$/;
const RAYER = /^(?:raye[rsz]?|barre[rsz]?|efface[rsz]?|retire[rsz]?|enleve[rsz]?|enlever|perd[sre]*|jette[rsz]?|jeter|abandonne[rsz]?|donne[rsz]?|depense[rsz]?|lache[rsz]?)$/;

/** Les verbes dont le sens s'inverse quand ils s'adressent au lecteur (« te donne », « te prend ») */
const INVERSES = /^(?:donne[rsz]?|prend[sre]*)$/;

const LEXIQUES: Record<Langue, Lexique> = {
  fr: {
    article: /^(?:l['’ʼ]\s*|(?:le|la|les|un|une|des|du|de la|de l['’ʼ])\s+)/i,
    noter: NOTER,
    rayer: RAYER,
    // « On te donne la corde » la donne au lecteur ; « le garde te prend la corde » la lui ôte
    inverse: (verbe, avant) => INVERSES.test(verbe) && /(?:^|[^\p{L}])(?:te|t'|vous)\s*$/u.test(avant),
    liste: /inventaire|sac|objet|equipement|besace|poche/,
  },
  en: {
    article: /^(?:the|a|an|some)\s+/i,
    noter: /^(?:add|note|write|record|take|takes|pick|picks|gain|get|receive|keep|collect|find|grab|earn|put|pocket)$/,
    rayer: /^(?:cross|remove|delete|erase|rub|lose|drop|throw|abandon|spend|discard|give|gives|hand|hands|leave)$/,
    inverse: (verbe, _avant, apres) => (/^(?:gives?|hands?)$/.test(verbe) && /^\s+you\b/.test(apres)) || (verbe === "takes" && /\bfrom you\b/.test(apres)),
    liste: /inventory|bag|backpack|rucksack|item|object|equipment|pocket|pouch/,
  },
  de: {
    article: /^(?:der|die|das|den|dem|ein|eine|einen|einem|einer|etwas)\s+/i,
    noter: /^(?:notier\w*|schreib\w*|trag|trage|fuge?|nimm\w*|nehm\w*|erhalt\w*|bekomm\w*|gewinn\w*|find\w*|sammel\w*|sammle\w*|behalt\w*|pack\w*|steck\w*)$/,
    rayer: /^(?:streich\w*|durchstreich\w*|losch\w*|verlier\w*|gib\w*|geb\w*|wirf\w*|entfern\w*|radier\w*|leg|lege|lass|lasse)$/,
    inverse: (verbe, _avant, apres) => /^(?:gibt|geben|nimmt|nehmen)$/.test(verbe) && /^\s+(?:dir|ihnen|euch)\b/.test(apres),
    liste: /inventar|rucksack|tasche|gegenstand|gegenstande|ausrustung|beutel|sachen/,
  },
  es: {
    article: /^(?:el|la|los|las|un|una|unos|unas)\s+/i,
    noter: /^(?:anota[rsd]?|apunta[rsd]?|anade[rs]?|anadir|escrib\w+|coge[rs]?|toma[rs]?|recoge[rs]?|gana[rs]?|recib\w+|guarda[rs]?|consig\w+|encuentra[s]?|obten|obtien\w+|llevate)$/,
    rayer: /^(?:tacha[rs]?|borra[rs]?|quita[rs]?|elimina[rs]?|pierde[s]?|tira[rs]?|suelta[s]?|abandona[rs]?|gasta[rs]?|da|das|dale|entrega[rs]?|deja[rs]?)$/,
    inverse: (verbe, avant) => /^(?:da|dan|entrega|toma)$/.test(verbe) && /(?:^|[^\p{L}])(?:te|le|os)\s*$/u.test(avant),
    liste: /inventario|mochila|bolsa|objeto|equipo|zurron|bolsillo/,
  },
  it: {
    article: /^(?:(?:l|un)['’ʼ]\s*|(?:il|lo|la|i|gli|le|un|uno|una|dei|delle|degli)\s+)/i,
    noter: /^(?:annota|annoti|segna|segni|scriv\w+|aggiung\w+|prend[ie]|raccogli\w*|guadagn\w+|ricev\w+|conserv\w+|metti|trov[ai]|ottieni|tieni)$/,
    rayer: /^(?:cancell\w+|barra|togli|elimin\w+|perdi|getta|butta|lasci\w*|abbandon\w+|dai|da|consegn\w+|spendi)$/,
    inverse: (verbe, avant) => /^(?:da|danno|consegna|prende)$/.test(verbe) && /(?:^|[^\p{L}])(?:ti|le|vi)\s*$/u.test(avant),
    liste: /inventario|zaino|borsa|sacca|oggett|equipaggiamento|tasca|bisaccia/,
  },
};
const lexiqueDe = (langue: LangueDuLivre): Lexique | null => {
  const outil = langueDeLOutil(langue);
  return outil ? LEXIQUES[outil] : null;
};

/** « la clé d’argent » → « Clé d’argent » : le nom sans son article, tel qu'il s'écrit dans l'inventaire. */
export function nomDInventaire(nom: string, langue: LangueDuLivre = "fr"): string {
  const lexique = lexiqueDe(langue);
  const sans = (lexique ? nom.trim().replace(lexique.article, "").trim() : "") || nom.trim();
  return sans.charAt(0).toLocaleUpperCase(langue) + sans.slice(1);
}

const cleDans = (langue: LangueDuLivre) => (nom: string): string => normal(nomDInventaire(nom, langue));
const cle = cleDans("fr");

const motsDe = (mots: MotLu[]): string => mots.map((m) => ("text" in m ? m.text : " ")).join("");

/**
 * Les objets de la liste qu'une action nomme, chacun avec le geste du verbe le plus proche dans
 * sa phrase (avant lui d'abord). Le nom le plus long l'emporte : « la clé d'argent » plutôt que
 * « la clé ». Un objet sans verbe qui donne ou retire n'est pas proposé.
 */
export function objetsDeLAction(texte: string, objets: readonly string[], langue: LangueDuLivre = "fr"): ObjetANoter[] {
  const lexique = lexiqueDe(langue);
  if (!lexique) return [];
  const cle = cleDans(langue);
  const t = normal(texte);
  const pris: [number, number][] = [];
  const trouves: { debut: number; nom: string }[] = [];
  const candidats = [...new Set(objets.map((o) => o.trim()).filter(Boolean))].sort((a, b) => cle(b).length - cle(a).length);
  for (const objet of candidats) {
    const k = cle(objet);
    if (k.length < 2) continue;
    const motif = new RegExp(`(?:^|[^\\p{L}\\p{N}])(${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?=$|[^\\p{L}\\p{N}])`, "gu");
    for (const m of t.matchAll(motif)) {
      const debut = m.index + m[0].length - m[1].length;
      const fin = debut + m[1].length;
      if (pris.some(([a, b]) => debut < b && fin > a)) continue;
      pris.push([debut, fin]);
      trouves.push({ debut, nom: nomDInventaire(objet, langue) });
    }
  }
  const verbes = [...t.matchAll(/[\p{L}]+/gu)].flatMap((m) => {
    let geste: GesteDInventaire | null = lexique.noter.test(m[0]) ? "noter" : lexique.rayer.test(m[0]) ? "rayer" : null;
    if (geste && lexique.inverse(m[0], t.slice(0, m.index), t.slice(m.index + m[0].length).split(/[.!?;:]/)[0])) geste = geste === "noter" ? "rayer" : "noter";
    return geste ? [{ position: m.index, geste }] : [];
  });
  const phrase = (i: number): number => t.slice(0, i).split(/[.!?;:]/).length;
  const resultat: ObjetANoter[] = [];
  for (const o of trouves.sort((a, b) => a.debut - b.debut)) {
    const memes = verbes.filter((v) => phrase(v.position) === phrase(o.debut));
    const avant = memes.filter((v) => v.position < o.debut).at(-1);
    const geste = (avant ?? memes.find((v) => v.position > o.debut))?.geste;
    if (geste && !resultat.some((r) => cle(r.nom) === cle(o.nom))) resultat.push({ nom: o.nom, geste });
  }
  return resultat;
}

/** Les blocs, leurs actions munies des objets qu'elles nomment. */
export function blocsAvecObjets(blocs: BlocLu[], objets: readonly string[], langue: LangueDuLivre = "fr"): BlocLu[] {
  if (!objets.length) return blocs;
  return blocs.map((b) => {
    if (b.type !== "action") return b;
    const trouves = objetsDeLAction(motsDe(b.mots), objets, langue);
    return trouves.length ? { ...b, objets: trouves } : b;
  });
}

export const livreAvecObjets = (livre: LivreLu, objets: readonly string[]): LivreLu =>
  objets.length ? { ...livre, passages: Object.fromEntries(Object.entries(livre.passages).map(([id, p]) => [id, { ...p, blocs: blocsAvecObjets(p.blocs, objets, livre.langue) }])) } : livre;

export const versionAvecObjets = (v: VersionPartagee, objets: readonly string[]): VersionPartagee =>
  objets.length && v.feuille ? { ...v, passages: v.passages.map((p) => ({ ...p, blocs: blocsAvecObjets(p.blocs, objets, v.langue) })) } : v;

// ——— La liste de la feuille où se notent les objets ———

/** La liste qui reçoit les objets : celle qui s'appelle inventaire, sac, objets…, sinon la première. */
export function listeDesObjets(feuille: Feuille | null, langue: LangueDuLivre = "fr"): string | null {
  const nomDUneListe = lexiqueDe(langue)?.liste;
  const listes = (feuille?.sections ?? []).filter((s) => s.type === "liste");
  return ((nomDUneListe && listes.find((s) => nomDUneListe.test(normal(s.titre)))) ?? listes[0])?.id ?? null;
}

/** Les lignes écrites d'une liste, sans les vides que laissaient les anciennes lignes à remplir. */
export const lignesEcrites = (lignes: readonly string[] | undefined): string[] => (lignes ?? []).map((l) => l.trim()).filter(Boolean);

export const dansLaListe = (lignes: readonly string[] | undefined, nom: string): boolean => lignesEcrites(lignes).some((l) => cle(l) === cle(nom));

/** Une ligne de plus (40 au plus, 80 signes chacune) ; un nom déjà écrit ne se répète pas. */
export function ajouterALaListe(etat: EtatFeuille, liste: string, nom: string): EtatFeuille {
  const n = nom.replace(/\s+/g, " ").trim().slice(0, 80);
  const lignes = lignesEcrites(etat.listes[liste]);
  if (!n || lignes.length >= 40 || dansLaListe(lignes, n)) return etat;
  return { ...etat, listes: { ...etat.listes, [liste]: [...lignes, n] } };
}

/** Rayer un nom de la liste, quelle que soit la façon dont le lecteur l'a écrit. */
export function rayerDeLaListe(etat: EtatFeuille, liste: string, nom: string): EtatFeuille {
  return { ...etat, listes: { ...etat.listes, [liste]: lignesEcrites(etat.listes[liste]).filter((l) => cle(l) !== cle(nom)) } };
}

/** Le geste d'une action, ou son retour : noté, le nom se raye ; absent, il se note. */
export const basculerDansLaListe = (etat: EtatFeuille, liste: string, nom: string): EtatFeuille =>
  dansLaListe(etat.listes[liste], nom) ? rayerDeLaListe(etat, liste, nom) : ajouterALaListe(etat, liste, nom);
