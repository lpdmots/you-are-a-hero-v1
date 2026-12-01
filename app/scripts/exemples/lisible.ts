/**
 * Un livre d'exemple tel que le lecteur le lit, dans sa langue : ses pages de présentation, puis chaque passage sous
 * son vrai numéro, ses encadrés et ses vraies phrases de choix. Sert aux relectures, sans base.
 *   npx tsx scripts/exemples/lisible.ts <dossier-du-livre> <fr|en|de|es|it> [--arrivees]
 * « --arrivees » : chaque passage d'un livre-jeu sous la fin de chacun de ceux qui y mènent.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { estChoix, nettoyerTexte, phraseEnMots, type Choix, type Texte } from "@/domaine/copie";
import { numeroter, type PlanNumerote } from "@/domaine/numeros";
import type { FormuleRenvoi } from "@/domaine/preparation";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { langueTraduite, lireTraduction, traduire, type Instantane } from "./langues";

type L = Record<string, unknown>;
const parRang = (a: L, b: L) => Number(a.rang) - Number(b.rang);

/** Le plan numéroté d'un instantané : les mêmes numéros que dans l'application. */
export function numerosDeLInstantane(s: Instantane): Map<string, number> {
  if (s.projet.recit === "classique") return new Map();
  const plan: PlanNumerote = {
    departSceneId: s.projet.depart_scene_id as string | null,
    parties: [...s.tables.parties].sort(parRang).map((p) => ({
      id: String(p.id), groupeAvecPrecedente: p.groupe_avec_precedente === true, ouvertureSceneId: (p.ouverture_scene_id as string | null) ?? null,
      chapitres: s.tables.chapitres.filter((c) => c.partie_id === p.id).sort(parRang).map((c) => ({
        horsLivre: c.hors_livre === true,
        scenes: s.tables.scenes.filter((x) => x.chapitre_id === c.id).sort(parRang).map((x) => ({ id: String(x.id), horsLivre: x.hors_livre === true, rangLivre: x.rang_livre as number | null, numeroFixe: x.numero_fixe as number | null })),
      })),
    })),
  };
  return numeroter(plan).de;
}

/** Les scènes dans l'ordre du livre : par numéro, ou dans l'ordre du récit. */
export function scenesDansLOrdre(s: Instantane): L[] {
  const numeros = numerosDeLInstantane(s);
  if (numeros.size) return [...s.tables.scenes].sort((a, b) => numeros.get(String(a.id))! - numeros.get(String(b.id))!);
  const chapitres = [...s.tables.chapitres].sort(parRang);
  return chapitres.flatMap((c) => s.tables.scenes.filter((x) => x.chapitre_id === c.id).sort(parRang));
}

export function lignesDuPassage(s: Instantane, scene: L, numeros: Map<string, number>): string[] {
  const ecriture = { formule: s.preparation.formule_renvoi as FormuleRenvoi, langue: (s.projet.langue ?? "fr") as LangueDuLivre };
  const texte = nettoyerTexte(scene.texte) as Texte | null;
  if (!texte) throw new Error(`Le texte de S${scene.reference} n'est pas un texte de scène.`);
  return texte.map((b) => {
    if (estChoix(b)) return `→ ${phraseEnMots(b as Choix, ecriture, (id) => String(numeros.get(id ?? "") ?? "?"))}`;
    if (b.type === "image") return `[IMAGE${"alt" in b && b.alt ? ` : ${b.alt}` : ""}]`;
    const lettres = (b.children as { text?: string }[]).map((c) => c.text ?? "").join("");
    return b.type === "action" ? `[ENCADRÉ ✎ ${lettres}]` : lettres;
  });
}

function principal() {
  const [livre, l, ...options] = process.argv.slice(2);
  const dossier = resolve(__dirname, livre);
  const fr = JSON.parse(readFileSync(resolve(dossier, "livre.json"), "utf8")) as Instantane;
  const langue = l === "fr" ? null : langueTraduite(l);
  const s = langue ? traduire(fr, lireTraduction(dossier, langue)) : fr;
  const numeros = numerosDeLInstantane(s);
  const scenes = scenesDansLOrdre(s);
  if (options.includes("--arrivees")) {
    for (const scene of scenes) {
      console.log(`\n═══ ${numeros.get(String(scene.id))} ═══ ${scene.titre}`);
      for (const avant of s.tables.scenes) {
        const vers = JSON.stringify(avant.texte).includes(String(scene.id));
        if (vers) console.log(`  (fin du ${numeros.get(String(avant.id))}) … ${lignesDuPassage(s, avant, numeros).slice(-5).join(" / ")}`);
      }
      console.log(lignesDuPassage(s, scene, numeros)[0]);
    }
    return;
  }
  const pages = s.projet.pages_du_livre as Record<string, { texte?: { text: string }[][]; ligne?: string; presente?: boolean }>;
  console.log(`«${s.projet.titre}» — ${pages.titre?.ligne ?? ""}\n`);
  if (pages.commentLire?.presente) console.log(`[COMMENT LIRE CE LIVRE]\n${(pages.commentLire.texte ?? []).map((x) => x.map((n) => n.text).join("")).join("\n")}\n`);
  if (String(s.preparation.regles).trim()) console.log(`[RÈGLES DU JEU]\n${s.preparation.regles}\n[FEUILLE D'AVENTURE] ${JSON.stringify(s.preparation.feuille)}\n`);
  for (const p of s.tables.personnages) console.log(`[PERSONNAGE] ${p.nom} (${(p.autres_noms as string[]).join(", ")}) : ${p.description}`);
  for (const o of s.tables.objets) console.log(`[OBJET] ${o.nom} : ${o.description}`);
  let chapitre: unknown = null;
  for (const scene of scenes) {
    const n = numeros.get(String(scene.id));
    if (!n && scene.chapitre_id !== chapitre) console.log(`\n\n##### ${s.tables.chapitres.find((c) => c.id === scene.chapitre_id)?.titre} #####`);
    chapitre = scene.chapitre_id;
    console.log(`\n——— ${n ?? ""} ——— (${`S${String(scene.reference).padStart(3, "0")}`}${estFin(scene) ? ", FIN" : ""}) ${scene.titre}`);
    for (const x of lignesDuPassage(s, scene, numeros)) console.log(x);
  }
  if (pages.fin?.presente) console.log(`\n[PAGE DE FIN]\n${(pages.fin.texte ?? []).map((x) => x.map((n) => n.text).join("")).join("\n")}`);
}
const estFin = (scene: L) => scene.fin === true;
if (process.argv[1]?.endsWith("lisible.ts")) principal();
