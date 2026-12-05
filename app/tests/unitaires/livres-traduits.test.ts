import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { adresseDepuisTitre } from "@/domaine/bibliotheque";
import { nettoyerTexte, renvoisDe, ciblesDe, type Texte } from "@/domaine/copie";
import { ADRESSES_DES_EXEMPLES, LIVRES_D_EXEMPLE, type LivreDExemple } from "@/domaine/livres-d-exemple";
import { livresTraduitsEn } from "@/domaine/ressources";
import type { Langue } from "@/langues/langues";
import { langueDeLOutil } from "@/langues/livre/langues";
import { defautsDe, empreinteDe, LANGUES_TRADUITES, lireTraduction, textesDe, traduire, type Instantane } from "../../scripts/exemples/langues";
import { lignesDuPassage, numerosDeLInstantane } from "../../scripts/exemples/lisible";
import { PRESENTATIONS_DES_EXEMPLES } from "../../scripts/exemples/presentations";
import { ADRESSES_DE_LA_CLASSE, DOSSIERS_DE_LA_CLASSE, LIVRES_DE_LA_CLASSE, PRESENTATIONS_DE_LA_CLASSE } from "../../scripts/livres-de-la-classe/presentations";
import { ADRESSE_VALIDE } from "@/domaine/bibliotheque";

/** Les trois livres d'exemple dans les quatre langues (F16.8, lot 11) : mêmes plans, liens et numéros que le français, tous les textes rédigés. */

const DOSSIERS: Record<LivreDExemple, string> = { passeurs: "passeurs-de-brume", dragon: "bouquin-mene-l-enquete", herisson: "le-herisson-qui-voulait-voir-la-mer" };
const dossier = (l: LivreDExemple) => path.join(process.cwd(), "scripts/exemples", DOSSIERS[l]);
const francais = (l: LivreDExemple) => JSON.parse(readFileSync(path.join(dossier(l), "livre.json"), "utf8")) as Instantane;
/** Des mots français qui n'existent dans aucune des quatre langues */
const REPERES = /(?<!\p{L})(?:rends-toi|était|chouette|brume|passage|hérisson|mer qui|livre d’exemple|où|être|maîtresse|réserve d’huile)(?!\p{L})/iu;

/** Ce que vérifie tout livre traduit : textes complets, typographie de la langue, mêmes passages, liens et numéros. */
function controlesDuLivre(livre: string, fr: Instantane, t: ReturnType<typeof lireTraduction>, langue: (typeof LANGUES_TRADUITES)[number], reperes: RegExp): void {
      it(`${livre} en ${langue} — tous les textes, sans mot français ni typographie française`, () => {
        expect(defautsDe(fr, t)).toEqual([]);
        // Un texte français retouché demande de revoir les quatre langues
        expect(t.source).toBe(empreinteDe(textesDe(fr)));
        for (const [cle, texte] of Object.entries(t.textes)) {
          expect(texte, `${cle} : ${texte}`).not.toMatch(reperes);
          expect(texte, cle).not.toMatch(/[   ][?!:;]/);
          // Droits ou français, une apostrophe et des guillemets que cette langue n'écrit pas
          // Des guillemets dans des guillemets : « … “…” … », l'usage italien et espagnol
          const sansCitations = langue === "es" || langue === "it" ? texte.replace(/«[^»]*»/g, (m) => m.replace(/“[^”«»]*”/g, "")) : texte;
          expect(sansCitations, cle).not.toMatch(langue === "es" || langue === "it" ? /["'“”„]/ : /["'«»]/);
          expect(texte, cle).not.toMatch(/Choose Your Own Adventure|Elige tu propia aventura/i);
        }
      });
      it(`${livre} en ${langue} — mêmes passages, mêmes liens et mêmes numéros que le français ; les mots du jeu ne varient pas`, () => {
        const traduit = traduire(fr, t);
        expect(traduit.projet.langue).toBe(langue);
        expect([...numerosDeLInstantane(traduit)]).toEqual([...numerosDeLInstantane(fr)]);
        const numeros = numerosDeLInstantane(fr);
        const memes = new Map<string, string>();
        for (const [i, scene] of traduit.tables.scenes.entries()) {
          const avant = nettoyerTexte(fr.tables.scenes[i].texte) as Texte;
          const apres = nettoyerTexte(scene.texte) as Texte;
          expect(apres, `S${scene.reference}`).not.toBeNull();
          expect(apres.length).toBe(avant.length);
          expect([...ciblesDe(apres)].sort()).toEqual([...ciblesDe(avant)].sort());
          expect(apres.flatMap((b) => renvoisDe(b)).length).toBe(avant.flatMap((b) => renvoisDe(b)).length);
          // Une même action française se dit toujours de la même façon
          for (const [j, b] of avant.entries()) {
            if (b.type !== "action") continue;
            const [a, z] = [b, apres[j]].map((x) => (x as { children: { text?: string }[] }).children.map((c) => c.text ?? "").join(""));
            expect(memes.get(a) ?? z).toBe(z);
            memes.set(a, z);
          }
          // Chaque phrase de choix porte ses numéros, sans trou
          expect(lignesDuPassage(traduit, scene, numeros).join("\n")).not.toMatch(/\{\d|…\.$|\?\?/m);
        }
        for (const k of ["formule1", "formule2"]) if (t.textes[k]) expect([...memes.values()]).toContain(t.textes[k]);
      });
}

describe("Les livres d'exemple traduits (F16.8, lot 11)", () => {
  for (const livre of LIVRES_D_EXEMPLE) {
    const fr = francais(livre);
    for (const langue of LANGUES_TRADUITES) {
      const t = lireTraduction(dossier(livre), langue);
      const l = langueDeLOutil(langue) as Exclude<Langue, "fr">;
      controlesDuLivre(livre, fr, t, langue, REPERES);
      it(`${livre} en ${langue} — sa couverture, son adresse et sa présentation`, () => {
        if (!t.couverture) expect(livresTraduitsEn(l)).toBe(false);
        else expect(existsSync(path.join(dossier(livre), t.couverture.fichier))).toBe(true);
        expect(adresseDepuisTitre(t.textes.titre)).toBe(ADRESSES_DES_EXEMPLES[l][livre]);
        const p = PRESENTATIONS_DES_EXEMPLES[l][livre];
        expect(p.length).toBeGreaterThan(40);
        expect(p.length).toBeLessThanOrEqual(400);
        expect(p).not.toMatch(REPERES);
      });
    }
  }

  it("le refrain du hérisson revient mot pour mot, autant de fois qu'en français", () => {
    const fr = textesDe(francais("herisson"));
    const refrain = /Pépin est petit\. Mais Pépin est têtu/;
    const cles = Object.keys(fr).filter((k) => /^S\d+\.p/.test(k) && refrain.test(fr[k]));
    expect(cles.length).toBeGreaterThan(4);
    for (const langue of LANGUES_TRADUITES) {
      // « ¡Pero Pepín es testarudo! » : l'exclamation espagnole s'ouvre au milieu du refrain, sans en changer un mot
      const t = Object.fromEntries(Object.entries(lireTraduction(dossier("herisson"), langue).textes).map(([k, v]) => [k, v.replace(/¡/g, "")]));
      // Le refrain nu, sur sa ligne : le premier ; les autres le reprennent, sans son point
      const nu = t[cles.find((k) => /^Pépin est petit\. Mais Pépin est têtu\.$/.test(fr[k]))!].replace(/[.!…]+$/, "");
      for (const k of cles) expect(t[k], `${langue} ${k}`).toContain(nu);
    }
  });
});

/** Les deux livres de sa classe, traduits pour la bibliothèque des autres langues (4 décembre 2026) : sans consignes, leur voix gardée. */
describe("Les livres de la classe traduits", () => {
  // « passage » est aussi un mot anglais : seuls les mots qui n'existent dans aucune des quatre langues
  const reperes = /(?<!\p{L})(?:rends-toi|était|où|être|maîtresse|grenier)(?!\p{L})/iu;
  const adresses = new Set<string>();
  for (const livre of LIVRES_DE_LA_CLASSE) {
    const ici = path.join(process.cwd(), "scripts/livres-de-la-classe", DOSSIERS_DE_LA_CLASSE[livre]);
    const fr = JSON.parse(readFileSync(path.join(ici, "livre.json"), "utf8")) as Instantane;
    for (const langue of LANGUES_TRADUITES) {
      const t = lireTraduction(ici, langue);
      const l = langueDeLOutil(langue) as Exclude<Langue, "fr">;
      controlesDuLivre(livre, fr, t, langue, reperes);
      it(`${livre} en ${langue} — la ligne de la classe dit « traduit du français », son adresse et sa présentation`, () => {
        expect(t.sansConsignes).toBe(true);
        // Chaque image qui porte un texte à lire est refaite dans la langue, la couverture comprise
        const aRefaire = Object.keys(JSON.parse(readFileSync(path.join(ici, "langues", `images-${langue}.json`), "utf8")) as Record<string, string>);
        const refaites = [...Object.values(t.images ?? {}), ...(t.couverture ? [t.couverture] : [])];
        expect(refaites.length).toBe(aRefaire.length);
        for (const r of refaites) expect(existsSync(path.join(ici, r.fichier)), r.fichier).toBe(true);
        expect(t.textes["page-titre.ligne"]).toMatch(/Müllheim.*(French|Französischen|francés|francese)/);
        const a = ADRESSES_DE_LA_CLASSE[l][livre];
        expect(a).toMatch(ADRESSE_VALIDE);
        expect(adresses.has(a) || Object.values(ADRESSES_DES_EXEMPLES).some((x) => Object.values(x).includes(a))).toBe(false);
        adresses.add(a);
        const p = PRESENTATIONS_DE_LA_CLASSE[l][livre];
        expect(p.length).toBeGreaterThan(40);
        expect(p.length).toBeLessThanOrEqual(400);
        expect(p).not.toMatch(reperes);
      });
    }
  }
});
