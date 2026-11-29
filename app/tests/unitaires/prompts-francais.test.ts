import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { AGES } from "@/domaine/aides-ia";
import {
  CADRAGES, STYLES, promptDeCouverture, promptDeLObjet, promptDeLaScene, promptDuPortrait, promptDuReperage, type Retenu,
} from "@/domaine/illustration";
import { AIDES } from "@/serveur/ia/aides";
import { JEU_DE_LA_CLASSE } from "../../scripts/essai-ia/classe";
import { JEU_D_ESSAI } from "../../scripts/essai-ia/jeu";

/**
 * F16, lot 5 : en français, ce qui part chez le modèle reste identique au caractère près. Les
 * empreintes ont été prises le 29 novembre 2026 sur le code d'avant le lot. Un prompt français
 * qu'on retouche exprès les refait : `ECRIRE_EMPREINTES=1 npx vitest run --project unitaires prompts-francais`.
 * Les mots-clés d'une image n'y sont pas : ils se donnent en cinq langues depuis ce lot.
 */
const FICHIER = resolve(import.meta.dirname, "empreintes/prompts-francais.json");
const empreinte = (t: string) => createHash("sha256").update(t).digest("hex").slice(0, 24);

function lesPrompts(): Record<string, string> {
  const sortie: Record<string, string> = {};
  for (const cas of [...JEU_D_ESSAI, ...JEU_DE_LA_CLASSE]) {
    if (cas.aide === "mots-cles") continue;
    const def = AIDES[cas.aide];
    const variantes: [string, unknown][] = [["tel quel", cas.entree]];
    if (cas.entree.histoire) {
      for (const age of AGES)
        for (const mode of ["classe", "personnel"])
          for (const recit of ["choix", "classique"]) variantes.push([`${age} ${mode} ${recit}`, { ...cas.entree, histoire: { ...cas.entree.histoire, age, mode, recit } }]);
      variantes.push(["façon d'écrire", { ...cas.entree, histoire: { ...cas.entree.histoire, ecriture: "vous, au présent" } }]);
    }
    if (cas.aide === "correction") for (const degre of [1, 2, 3, 4, 5]) for (const cible of [null, 40, 400]) variantes.push([`degré ${degre} ${cible}`, { ...cas.entree, degre, cible }]);
    for (const [nom, entree] of variantes) sortie[`${cas.id} — ${nom}`] = empreinte(`${def.systeme(entree)}\u0000${def.message(entree)}`);
  }
  const fiche = "Dix ans, ciré jaune.";
  const retenus: Retenu[] = [{ nom: "Lou", sorte: "personnage", fiche, reference: true }, { nom: "la lanterne", sorte: "objet", fiche: "", reference: false }];
  for (const style of STYLES) {
    const s = { style, autre: style === "autre" ? "linogravure" : "" };
    const images = {
      portrait: promptDuPortrait({ nom: "Lou", description: "", fiche }, s),
      objet: promptDeLObjet({ nom: "la lanterne", description: "en cuivre", fiche: "" }, s),
      ...Object.fromEntries(CADRAGES.flatMap((cadrage) => [true, false].flatMap((herosAbsent) => [true, false].map((detouree) =>
        [`scène ${cadrage} ${herosAbsent} ${detouree}`, promptDeLaScene({ description: "Le pont.", cadrage, retenus, herosAbsent, detouree }, s)])))),
      ...Object.fromEntries((["projet", "partie", "chapitre"] as const).map((sorte) => [`repère ${sorte}`, promptDuReperage({ sorte, titre: "Le marais", resume: "Un marais.", univers: "Un lac." }, s)])),
      "repère nu": promptDuReperage({ sorte: "chapitre", titre: "Le marais", resume: "" }, s),
      couverture: promptDeCouverture({ titre: "Les passeurs", description: "Un lac.", textes: [], retenus, herosAbsent: true, format: "A5" }, s),
      "couverture écrite": promptDeCouverture({ titre: "Les passeurs", description: "", textes: ["Les passeurs", "CM2 B"], herosAbsent: false, format: "A5" }, s),
    };
    for (const [nom, p] of Object.entries(images)) sortie[`image ${style} — ${nom}`] = empreinte(p);
  }
  return sortie;
}

describe("Les prompts français ne changent pas (F16, lot 5)", () => {
  it("F16-AC22 — en français, chaque prompt envoyé est celui d'avant le lot, au caractère près", () => {
    const prompts = lesPrompts();
    if (process.env.ECRIRE_EMPREINTES) writeFileSync(FICHIER, `${JSON.stringify(prompts, null, 1)}\n`);
    expect(existsSync(FICHIER)).toBe(true);
    expect(prompts).toEqual(JSON.parse(readFileSync(FICHIER, "utf8")));
  });
});
