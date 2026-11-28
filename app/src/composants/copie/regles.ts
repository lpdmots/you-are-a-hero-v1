"use client";

import { NodeApi, RangeApi } from "platejs";
import { createPlatePlugin } from "platejs/react";
import {
  estAuto, estImageLigne, estRenvoi, estReserve, imagesDe, lettresDe, lireCollage, lireTexteSimple, nettoyerTexte, nouvelId, paragrapheVide,
  phraseEnMots, renvoisDe, NUMERO_VIDE, type Bloc, type Choix, type Droits, type ImageLigne, type Lettres, type Renvoi, type Texte,
} from "@/domaine/copie";
import type { FormuleRenvoi } from "@/domaine/preparation";
import type { LangueDuLivre } from "@/langues/livre/langues";

/**
 * Les règles de la copie que Plate ne fournit pas (F05.2, F06.1) : elles s'écrivent contre
 * Slate. Une phrase de choix automatique, ou un bloc que la personne n'a pas le droit de
 * modifier, est un bloc « fermé » : pris comme un tout, on écrit avant ou après, jamais
 * dedans. Slate n'a prévu ses blocs fermés que sans contenu : de là viennent les
 * contournements de ce fichier (docs/architecture.md).
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Editeur = any;
type Point = { path: number[]; offset: number };

/** Ce que la copie dit à la personne, au pied du texte, avec de quoi revenir en arrière. */
export type Signal =
  | { sorte: "supprime"; choix: number; renvois?: number; actions?: number; images?: number }
  | { sorte: "colle"; deplaces: number; copies: number; ecartes: number; actionsEcartees?: number; imagesEcartees?: number }
  | { sorte: "image" };

export type Regles = {
  /** Gras, italique et souligné sont-ils permis ici ? */
  marques: boolean;
  droits: Droits;
  projetId: string;
  sceneId: string;
  formule: FormuleRenvoi;
  langue: LangueDuLivre;
  /** Scène → numéro imprimé, pour ce qui sort vers le presse-papiers */
  numeros: Record<string, number>;
  /** Les scènes où un choix peut mener : un choix collé vers une autre est écarté */
  scenes: string[];
  /** Le récit a-t-il des actions de jeu ? Pas le récit classique (F04-AC26) */
  actions: boolean;
  signaler: (signal: Signal) => void;
  /** Retour arrière contre le dernier renvoi d'une phrase : la fiche demande confirmation */
  confirmerDernierRenvoi: (bloc: string) => void;
};

export const blocsDe = (e: Editeur): Bloc[] => e.children as Bloc[];

/**
 * Les éditeurs qui reprennent en ce moment une retouche venue du plan (F08-AC44) : la garde des
 * blocs réservés la laisse passer, le temps de ce seul geste.
 */
const DU_PLAN = new WeakSet<object>();
export function reprendreDuPlan(e: Editeur, geste: () => void): void {
  DU_PLAN.add(e);
  try {
    geste();
  } finally {
    DU_PLAN.delete(e);
  }
}

/**
 * Un bloc fermé : pris comme un tout, le curseur n'y entre pas. C'est toute phrase de choix
 * — elle s'écrit dans le panneau, depuis le 11 octobre 2026 —, l'image en bloc, et tout bloc
 * réservé à l'adulte pour cette personne : paragraphe protégé, action préparée (F06.1).
 */
export const estFerme = (bloc: Bloc | undefined, droits: Droits): boolean => !!bloc && (bloc.type === "choix" || bloc.type === "image" || estReserve(bloc, droits));

/** La personne peut-elle modifier, déplacer ou supprimer ce bloc ? */
export const peutModifier = (bloc: Bloc, droits: Droits): boolean => !estReserve(bloc, droits);

/** Le bloc où se trouve le curseur, ou rien. */
export function blocCourant(e: Editeur): { index: number; bloc: Bloc } | null {
  const index = e.selection?.anchor.path[0];
  const bloc = typeof index === "number" ? blocsDe(e)[index] : undefined;
  return bloc ? { index: index as number, bloc } : null;
}

const fragmentInterne = (data: DataTransfer): { blocs: unknown; origine: { mode?: string; projet?: string; scene?: string } } => {
  let origine = {};
  try {
    origine = JSON.parse(data.getData("application/x-copie-origine") || "{}");
  } catch {
    // Pas notre presse-papiers
  }
  const code = data.getData("application/x-slate-fragment");
  if (!code) return { blocs: null, origine };
  try {
    return { blocs: JSON.parse(decodeURIComponent(window.atob(code))), origine };
  } catch {
    return { blocs: null, origine };
  }
};

const deplace0 = (origine: { mode?: string; projet?: string }, projetId: string): boolean => origine.mode === "coupe" && origine.projet === projetId;
const enBlocs = (paragraphes: Lettres[][]): Texte => paragraphes.map((children) => ({ type: "p", id: nouvelId(), children }));
const echapper = (t: string): string => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const ReglesPlugin = createPlatePlugin({
  key: "regles",
  options: {
    marques: true, droits: { role: "adulte" }, projetId: "", sceneId: "", formule: "rends", langue: "fr", numeros: {}, scenes: [], actions: true,
    signaler: () => {}, confirmerDernierRenvoi: () => {},
  } as Regles,
// Les surcharges parlent à Slate plus largement que les types de Plate ne le décrivent
// eslint-disable-next-line @typescript-eslint/no-explicit-any
}).overrideEditor((({ editor, tf, api, getOptions }: any): any => {
  const e: Editeur = editor;
  // Plate remplace ces méthodes sur place : on garde les originales
  const { deleteBackward, deleteForward, insertBreak, insertFragment, insertText, insertData, normalizeNode, apply } = tf;
  const { isVoid, isInline, getFragment } = api;
  const o = (): Regles => getOptions();
  const ferme = (b: Bloc | undefined) => estFerme(b, o().droits);
  const numero = (cible: string | null): string => (cible && o().numeros[cible] ? String(o().numeros[cible]) : NUMERO_VIDE);

  /** Pose le curseur sur un bloc : dans son texte, ou sur lui s'il est fermé. */
  const allerA = (index: number, fin = false) => {
    const bloc = blocsDe(e)[index];
    if (!bloc) return;
    if (ferme(bloc)) e.tf.select({ path: [index, 0], offset: 0 });
    else e.tf.select(fin ? e.api.end([index]) : e.api.start([index]));
  };

  /**
   * Supprimer la sélection (F05-AC28, AC29, AC46). Une phrase de choix est prise en entier
   * ou pas du tout ; celle que la personne n'a pas le droit de toucher reste à sa place, et
   * le récit sélectionné autour d'elle est supprimé.
   */
  const supprimerSelection = (): boolean => {
    const selection = e.selection;
    if (!selection || RangeApi.isCollapsed(selection)) return false;
    const [debut, fin] = RangeApi.edges(selection) as [Point, Point];
    const [i0, i1] = [debut.path[0], fin.path[0]];
    const avant = blocsDe(e);
    const { droits } = o();
    let choix = 0;
    let actions = 0;
    let images = 0;

    // Dans une seule phrase personnalisée : son texte se supprime, sauf si tous ses renvois partent avec
    if (i0 === i1 && avant[i0].type === "choix") {
      const bloc = avant[i0] as Choix;
      if (ferme(bloc)) return true;
      const emportes = (bloc.children as unknown[]).filter((enfant, k) => estRenvoi(enfant) && k > debut.path[1] && k < fin.path[1]).length;
      if (emportes < renvoisDe(bloc).length) {
        e.tf.delete({ at: selection });
        if (emportes) o().signaler({ sorte: "supprime", choix: 0, renvois: emportes });
        return true;
      }
      // Tous ses renvois sont dans la sélection : sans renvoi il n'y a plus de choix, la phrase part entière (F05-AC46)
      supprimerBlocs([bloc.id]);
      return true;
    }

    // Récit et note de l'enseignant : du texte, dont une partie seulement peut partir
    const textuel = (b: Bloc) => b.type === "p" || b.type === "note" || b.type === "action";
    const retire = (k: number): boolean => {
      const b = avant[k];
      // Phrase de choix et image en bloc : en entier, ou pas du tout
      if (b.type === "choix" || b.type === "image") return peutModifier(b, droits);
      // Un paragraphe entièrement couvert part ; aux deux bouts, seule la partie sélectionnée
      return k > i0 && k < i1 && peutModifier(b, droits);
    };
    e.tf.withoutNormalizing(() => {
      const teteGardee = textuel(avant[i0]) && peutModifier(avant[i0], droits);
      const queueGardee = i1 !== i0 && textuel(avant[i1]) && peutModifier(avant[i1], droits);
      if (i0 === i1) {
        if (teteGardee) e.tf.delete({ at: selection });
      } else {
        if (queueGardee) e.tf.delete({ at: { anchor: e.api.start([i1]), focus: fin } });
        let gardesEntre = 0;
        for (let k = i1; k >= i0; k -= 1) {
          if (retire(k)) {
            if (avant[k].type === "choix") choix += 1;
            if (avant[k].type === "action") actions += 1;
            if (avant[k].type === "image") images += 1;
            e.tf.removeNodes({ at: [k] });
          } else if (k > i0 && k < i1) gardesEntre += 1;
        }
        if (teteGardee) e.tf.delete({ at: { anchor: debut, focus: e.api.end([i0]) } });
        // Les deux bouts d'un même récit se rejoignent, comme dans tout traitement de texte
        if (teteGardee && queueGardee && gardesEntre === 0 && avant[i0].type === avant[i1].type) e.tf.mergeNodes({ at: [i0 + 1] });
      }
      if (blocsDe(e).length === 0) e.tf.insertNodes(paragrapheVide(), { at: [0] });
      const reste = blocsDe(e);
      if (teteGardee) e.tf.select(debut);
      else allerA(Math.min(i0, reste.length - 1), i0 > reste.length - 1);
    });
    if (choix || actions || images) o().signaler({ sorte: "supprime", choix, actions, images });
    return true;
  };

  /** Supprimer des blocs entiers, par leur identité, si la personne en a le droit. */
  const supprimerBlocs = (ids: string[]): number => {
    let faits = 0;
    let choix = 0;
    let actions = 0;
    let images = 0;
    e.tf.withoutNormalizing(() => {
      for (let k = blocsDe(e).length - 1; k >= 0; k -= 1) {
        const b = blocsDe(e)[k];
        if (!ids.includes(b.id) || !peutModifier(b, o().droits)) continue;
        if (b.type === "choix") choix += 1;
        if (b.type === "action") actions += 1;
        if (b.type === "image") images += 1;
        e.tf.removeNodes({ at: [k] });
        faits += 1;
        if (blocsDe(e).length === 0) e.tf.insertNodes(paragrapheVide(), { at: [0] });
        allerA(Math.min(k, blocsDe(e).length - 1), k > blocsDe(e).length - 1);
      }
    });
    if (choix || actions || images) o().signaler({ sorte: "supprime", choix, actions, images });
    return faits;
  };

  /**
   * Insérer des blocs au curseur. Le récit se glisse dans le paragraphe du curseur ; une
   * phrase de choix, et tout ce qui la suit, prend place dessous, dans son propre
   * paragraphe : jamais de renvoi dans un paragraphe de récit (F05-AC15, AC45).
   */
  const insererBlocs = (fragment: Texte) => {
    if (fragment.length === 0) return;
    supprimerSelection();
    const ici = blocCourant(e);
    if (!ici) {
      e.tf.insertNodes(fragment, { at: [blocsDe(e).length] });
      allerA(blocsDe(e).length - 1, true);
      return;
    }
    const premier = fragment.findIndex((b) => b.type !== "p");
    const tete = premier === -1 ? fragment : fragment.slice(0, premier);
    const reste = premier === -1 ? [] : fragment.slice(premier);
    let apres = ici.index;
    if (tete.length) {
      if (ici.bloc.type === "p") {
        insertFragment(tete as never);
        apres = e.selection?.anchor.path[0] ?? ici.index;
      } else {
        e.tf.insertNodes(tete, { at: [ici.index + 1] });
        apres = ici.index + tete.length;
        allerA(apres, true);
      }
    }
    if (reste.length) {
      const sous = blocsDe(e)[apres];
      // Sur une ligne vide, ce qu'on insère la remplace
      const remplace = sous.type === "p" && lettresDe(sous) === "" && tete.length === 0;
      e.tf.withoutNormalizing(() => {
        e.tf.insertNodes(reste, { at: [apres + 1] });
        if (remplace) e.tf.removeNodes({ at: [apres] });
      });
      allerA(apres + reste.length - (remplace ? 1 : 0), true);
    }
  };

  return {
    api: {
      isVoid(element: { type?: string }) {
        if (element.type === "renvoi" || element.type === "image" || element.type === "image-ligne") return true;
        if (element.type === "choix" || element.type === "p" || element.type === "action") return ferme(element as Bloc);
        return isVoid(element as never);
      },
      isInline(element: { type?: string }) {
        return element.type === "renvoi" || element.type === "image-ligne" || isInline(element as never);
      },
      /** Ce qu'on copie : un bloc fermé part entier, et une phrase de choix n'est jamais prise à moitié (F05.2). */
      getFragment(at?: unknown) {
        const selection = e.selection;
        if (at === undefined && selection && RangeApi.isCollapsed(selection)) {
          const ici = blocCourant(e);
          return ici && ferme(ici.bloc) ? [ici.bloc] : [];
        }
        const fragment = getFragment(at as never) as unknown as Bloc[];
        const entiers = new Map(blocsDe(e).map((b) => [b.id, b]));
        return fragment.map((b) => (ferme(entiers.get(b.id)) ? entiers.get(b.id)! : b));
      },
    },
    transforms: {
      // Commandes de la copie, appelées par ses boutons et son clavier
      supprimerSelection,
      supprimerBlocs,
      insererBlocs,
      allerA,

      deleteFragment() {
        supprimerSelection();
      },
      deleteBackward(unite: unknown) {
        if (supprimerSelection()) return;
        const ici = blocCourant(e);
        const point = e.selection?.anchor as Point | undefined;
        if (!ici || !point) return;
        if (ferme(ici.bloc)) {
          supprimerBlocs([ici.bloc.id]);
          return;
        }
        // Contre un renvoi : il s'efface comme un tout, sauf le dernier de sa phrase (F05-AC25)
        if (ici.bloc.type === "choix" && point.offset === 0 && point.path[1] > 0) {
          const precedent = (ici.bloc.children as unknown[])[point.path[1] - 1];
          if (estRenvoi(precedent)) {
            if (renvoisDe(ici.bloc).length === 1) return o().confirmerDernierRenvoi(ici.bloc.id);
            e.tf.removeNodes({ at: [ici.index, point.path[1] - 1] });
            o().signaler({ sorte: "supprime", choix: 0, renvois: 1 });
            return;
          }
        }
        if (e.api.isStart(point, [ici.index])) {
          if (ici.index === 0) return;
          const avant = blocsDe(e)[ici.index - 1];
          // Deux paragraphes de récit se rejoignent ; récit et phrase de choix, note ou bloc préparé, jamais (F05-AC15)
          if (ici.bloc.type === "p" && avant.type === "p" && !ferme(avant)) return deleteBackward(unite as never);
          // Une ligne vide, ou une note vidée, s'efface
          if (["p", "note", "action"].includes(ici.bloc.type) && lettresDe(ici.bloc) === "") e.tf.removeNodes({ at: [ici.index] });
          allerA(ici.index - 1, true);
          return;
        }
        deleteBackward(unite as never);
      },
      deleteForward(unite: unknown) {
        if (supprimerSelection()) return;
        const ici = blocCourant(e);
        const point = e.selection?.anchor as Point | undefined;
        if (!ici || !point) return;
        if (ferme(ici.bloc)) {
          supprimerBlocs([ici.bloc.id]);
          return;
        }
        if (ici.bloc.type === "choix") {
          const lettres = (ici.bloc.children as unknown[])[point.path[1]] as { text?: string };
          const suivant = (ici.bloc.children as unknown[])[point.path[1] + 1];
          if (estRenvoi(suivant) && point.offset === (lettres.text ?? "").length) {
            if (renvoisDe(ici.bloc).length === 1) return o().confirmerDernierRenvoi(ici.bloc.id);
            e.tf.removeNodes({ at: [ici.index, point.path[1] + 1] });
            o().signaler({ sorte: "supprime", choix: 0, renvois: 1 });
            return;
          }
        }
        if (e.api.isEnd(point, [ici.index])) {
          const apres = blocsDe(e)[ici.index + 1];
          if (!apres) return;
          if (ici.bloc.type === "p" && apres.type === "p" && !ferme(apres)) return deleteForward(unite as never);
          if (ici.bloc.type === "p" && lettresDe(ici.bloc) === "") {
            e.tf.removeNodes({ at: [ici.index] });
            allerA(ici.index);
          } else allerA(ici.index + 1);
          return;
        }
        deleteForward(unite as never);
      },
      insertText(texte: string, options?: unknown) {
        supprimerSelection();
        const ici = blocCourant(e);
        // Rien ne s'écrit dans un bloc fermé (F05-AC22)
        if (!ici || ferme(ici.bloc)) return;
        insertText(texte, options as never);
      },
      insertBreak() {
        supprimerSelection();
        const ici = blocCourant(e);
        if (!ici || ferme(ici.bloc)) return;
        // Une phrase de choix ou une note tient en un paragraphe : Entrée en ouvre un dessous.
        // Après un paragraphe protégé, la suite ne l'est pas : on protège ce qu'on a choisi
        const point = e.selection?.anchor as Point | undefined;
        if (ici.bloc.type !== "p" || (ici.bloc.protege && point && e.api.isEnd(point, [ici.index]))) {
          e.tf.insertNodes(paragrapheVide(), { at: [ici.index + 1] });
          allerA(ici.index + 1);
          return;
        }
        insertBreak();
      },
      insertFragment(fragment: unknown) {
        const propre = nettoyerTexte(fragment);
        if (propre) insererBlocs(propre);
      },
      insertData(data: DataTransfer) {
        const { marques, droits, projetId } = o();
        const { blocs: bruts, origine } = fragmentInterne(data);
        // Copié depuis une scène de l'application : le même contrôle que pour ce qui s'enregistre
        const interne = nettoyerTexte(bruts);
        if (interne?.length) {
          // Coupé : le même choix se déplace ; copié : c'en est un autre (F05-AC30, AC31)
          const deplace = deplace0(origine, projetId);
          let [deplaces, copies, ecartes, actionsEcartees, imagesEcartees] = [0, 0, 0, 0, 0];
          const admis: Texte = [];
          // Une image sur la ligne suit son texte pour l'adulte ; un élève ne fait pas entrer dans
          // une scène une image qui n'y était pas : elle suit dans la même scène, pas ailleurs (F10-AC33)
          const dejaLa = new Set(imagesDe(blocsDe(e)));
          const imagePermise = (i: ImageLigne): boolean => droits.role === "adulte" || origine.scene === o().sceneId || dejaLa.has(i.image);
          const ligne = <T extends { text: string } | ImageLigne | Renvoi>(enfants: T[], forme: boolean): T[] =>
            enfants.flatMap((x) => {
              if (!estImageLigne(x)) return [forme || estRenvoi(x) ? x : ({ text: (x as Lettres).text } as T)];
              if (!imagePermise(x)) {
                imagesEcartees += 1;
                return [];
              }
              return [deplace ? x : { ...x, id: nouvelId() }];
            });
          for (const bloc of interne) {
            if (bloc.type === "p") {
              // Du récit, sans la protection qu'il portait : on protège un paragraphe, pas sa copie
              admis.push({ type: "p", id: nouvelId(), children: ligne(bloc.children, marques) });
            } else if (bloc.type === "image") {
              // L'enseignant importe et place les images : pour un élève, l'image en bloc est écartée
              if (droits.role !== "adulte") imagesEcartees += 1;
              else admis.push(deplace ? bloc : { ...bloc, id: nouvelId() });
            } else if (bloc.type === "note") {
              // La note se déplace ou se duplique pour l'adulte ; personne d'autre n'en a (F05.2)
              if (droits.role === "adulte") admis.push(deplace0(origine, projetId) ? bloc : { ...bloc, id: nouvelId() });
            } else if (bloc.type === "liaison") {
              // Hors du récit : une liaison cachée ne se colle pas
            } else if (bloc.type === "action") {
              // Qui ne peut pas écrire d'action de jeu ne la colle pas non plus : elle est écartée,
              // sans devenir du texte ordinaire (F04-AC30)
              const permis = o().actions && !(droits.role !== "adulte" && droits.profil === "propositions");
              if (!permis) actionsEcartees += 1;
              else if (deplace && droits.role === "adulte") admis.push(bloc);
              else admis.push({ type: "action", id: deplace ? bloc.id : nouvelId(), children: ligne(bloc.children, false) });
            } else if (estReserve(bloc, droits) || renvoisDe(bloc).some((r) => r.cible !== null && !o().scenes.includes(r.cible))) {
              // Créer ou déplacer ce choix n'est pas permis à cette personne, ou il vise une scène
              // qu'elle ne connaît pas : il est écarté (F05-AC32)
              ecartes += 1;
            } else if (deplace) {
              deplaces += 1;
              admis.push(estAuto(bloc) ? bloc : { ...bloc, children: ligne(bloc.children, true) });
            } else {
              copies += 1;
              admis.push(
                estAuto(bloc)
                  ? { ...bloc, id: nouvelId() }
                  : { ...bloc, id: nouvelId(), children: ligne(bloc.children, true).map((enfant) => (estRenvoi(enfant) ? { ...enfant, id: nouvelId() } : enfant)) },
              );
            }
          }
          insererBlocs(admis);
          if (deplaces || copies || ecartes || actionsEcartees || imagesEcartees) o().signaler({ sorte: "colle", deplaces, copies, ecartes, actionsEcartees, imagesEcartees });
          return;
        }
        const images = [...(data.files ?? [])].filter((f) => f.type.startsWith("image/")).length;
        const html = data.getData("text/html");
        if (html) {
          const lu = lireCollage(new DOMParser().parseFromString(html, "text/html").body, marques);
          if (lu.paragraphes.length) insererBlocs(enBlocs(lu.paragraphes));
          // Une image collée est écartée : les images passent par l'import (F04-AC36)
          if (lu.imagesEcartees || images) o().signaler({ sorte: "image" });
          if (lu.paragraphes.length || lu.imagesEcartees) return;
        }
        // Un texte venu d'ailleurs ne crée jamais de renvoi : « rends-toi au 12 » reste du texte (F05-AC33)
        const simple = lireTexteSimple(data.getData("text/plain"));
        if (simple.length) return insererBlocs(enBlocs(simple));
        if (images) return o().signaler({ sorte: "image" });
        insertData(data);
      },
      /** Ce qui part dans le presse-papiers : nos blocs, et un texte simple avec les numéros affichés. */
      setFragmentData(data: DataTransfer, origine?: string) {
        const fragment = e.api.getFragment() as Bloc[];
        if (fragment.length === 0) return;
        const lignes = fragment.map((b) => (b.type === "choix" ? phraseEnMots(b, o(), numero) : lettresDe(b)));
        data.setData("application/x-slate-fragment", window.btoa(encodeURIComponent(JSON.stringify(fragment))));
        data.setData("application/x-copie-origine", JSON.stringify({ mode: origine === "cut" ? "coupe" : "copie", projet: o().projetId, scene: o().sceneId }));
        data.setData("text/plain", lignes.join("\n"));
        data.setData("text/html", lignes.map((l) => `<p>${echapper(l)}</p>`).join(""));
      },
      normalizeNode(entree: [unknown, number[]], options?: unknown) {
        const [noeud, chemin] = entree as [{ type?: string; id?: string; children?: unknown[] }, number[]];
        if (chemin.length === 0) {
          const blocs = blocsDe(e);
          if (blocs.length === 0) {
            e.tf.insertNodes(paragrapheVide(), { at: [0] });
            return;
          }
          // Un paragraphe coupé en deux garde son identité d'un côté, en reçoit une de l'autre
          const vus = new Set<string>();
          for (let i = 0; i < blocs.length; i += 1) {
            const id = blocs[i].id;
            if (!id || vus.has(id)) {
              e.tf.setNodes({ id: nouvelId() }, { at: [i] });
              return;
            }
            vus.add(id);
            for (const [k, enfant] of (blocs[i].children as unknown[]).entries()) {
              // Renvois et images sur la ligne : chacun son identité
              if (!estRenvoi(enfant) && !estImageLigne(enfant)) continue;
              if (!enfant.id || vus.has(enfant.id)) {
                e.tf.setNodes({ id: nouvelId() }, { at: [i, k] });
                return;
              }
              vus.add(enfant.id);
            }
          }
        }
        if (chemin.length === 1) {
          const enfants = (noeud.children ?? []) as unknown[];
          // Une note ne porte pas d'image (F05.2), une phrase de choix automatique non plus (F10)
          if (noeud.type === "note" || (noeud.type === "choix" && estAuto(noeud as Bloc))) {
            const k = enfants.findIndex(estImageLigne);
            if (k !== -1) {
              e.tf.removeNodes({ at: [...chemin, k] });
              return;
            }
          }
          // Un renvoi n'existe que dans une phrase de choix (F05-AC15)
          if (noeud.type === "p" || noeud.type === "note" || noeud.type === "action") {
            const k = enfants.findIndex(estRenvoi);
            if (k !== -1) {
              e.tf.removeNodes({ at: [...chemin, k] });
              return;
            }
          }
          // Ni phrase de choix ni action de jeu ne portent de mise en forme : le livre les met en valeur lui-même
          if (noeud.type === "action" || noeud.type === "choix") {
            const k = enfants.findIndex((x) => {
              const l = x as { text?: string; bold?: boolean; italic?: boolean; underline?: boolean };
              return typeof l.text === "string" && (l.bold || l.italic || l.underline);
            });
            if (k !== -1) {
              e.tf.unsetNodes(["bold", "italic", "underline"], { at: [...chemin, k] });
              return;
            }
          }
          // Pas de phrase de choix sans renvoi : ce qu'il en reste est du récit
          if (noeud.type === "choix" && !estAuto(noeud as Bloc) && !enfants.some(estRenvoi)) {
            e.tf.unsetNodes(["libelle"], { at: chemin });
            e.tf.setNodes({ type: "p" }, { at: chemin });
            return;
          }
        }
        normalizeNode(entree as never, options as never);
      },
      /** Dernière garde : aucune opération ne touche un bloc réservé, d'où qu'elle vienne (F06.1). */
      apply(op: { type: string; path?: number[]; newProperties?: Record<string, unknown> }) {
        const { droits } = o();
        // Ce que le plan a retouché entre dans la copie de quiconque, bloc réservé ou non (F08-AC44)
        if (droits.role !== "adulte" && op.path && !DU_PLAN.has(e)) {
          const bloc = blocsDe(e)[op.path[0]];
          const dedans = op.path.length > 1 && ["insert_text", "remove_text", "insert_node", "remove_node", "set_node", "split_node", "merge_node"].includes(op.type);
          const dessus = op.path.length === 1 && ["remove_node", "set_node", "split_node", "move_node"].includes(op.type);
          const fusion = op.path.length === 1 && op.type === "merge_node" && (estReserve(bloc, droits) || estReserve(blocsDe(e)[op.path[0] - 1] ?? bloc, droits));
          if (bloc && ((estReserve(bloc, droits) && (dedans || dessus)) || fusion)) return;
        }
        apply(op as never);
        // Un bloc fermé ne dessine que son premier texte : un curseur posé plus loin dans une phrase de
        // choix personnalisée (clic sur le bloc, qui le prend jusqu'à sa fin) n'aurait rien à l'écran, et
        // l'éditeur échouerait à le reprendre. Il revient au bout de ce premier texte, toujours dans le bloc.
        const sel = e.selection;
        if (op.type !== "set_selection" || !sel) return;
        const ramener = (p: { path: number[]; offset: number }) => {
          const bloc = blocsDe(e)[p.path[0]];
          if (!bloc || !ferme(bloc) || (p.path.length === 2 && p.path[1] === 0)) return p;
          const premier = (bloc.children as { text?: string }[])[0];
          return { path: [p.path[0], 0], offset: premier?.text?.length ?? 0 };
        };
        const anchor = ramener(sel.anchor);
        const focus = ramener(sel.focus);
        if (anchor !== sel.anchor || focus !== sel.focus) apply({ type: "set_selection", properties: sel, newProperties: { anchor, focus } } as never);
      },
    },
  };
}) as never);

/** Ce qu'il faut pour écrire dans une phrase personnalisée : les lettres, sans mise en forme. */
export const lettresDuChoix = (bloc: Choix): string => NodeApi.string(bloc as never);
