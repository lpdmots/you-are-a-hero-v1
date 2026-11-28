import { describe, expect, it } from "vitest";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { motsDuPdf } from "@/serveur/livre/pdf";
import { composer } from "@/serveur/livre/composer";
import { choix, id, livreDe, lirePdf, p, type PageLue } from "./fabrique";

/** Le livre dans chaque langue (F16.4, lot 4 du plan des langues), relu dans le PDF produit. */

const lignesDe = (pages: PageLue[]) => pages.flatMap((x) => x.lignes);
const serre = (t: string) => t.replaceAll("­", "").replace(/\s+/g, "");
const PHRASES: Partial<Record<LangueDuLivre, string>> = {
  de: "In der Abenteuergeschichte beobachteten die Schatzsucher die geheimnisvolle Wasseroberfläche. Was nun? Los!",
  br: "Er vrumenn e weled an dud o pourmen war-hed ar stêr, betek an aod hag ar maezioù pellañ. Petra ober? Deomp!",
  ca: "Els exploradors contemplaven silenciosament la superfície misteriosa de l’estany. I ara què? Endavant!",
};
async function livre(langue: LangueDuLivre, travail = false) {
  // Un mot de longueur croissante devant chaque phrase : les fins de ligne tombent à des endroits différents
  const long = Array.from({ length: 40 }, (_, i) => `${"ab".repeat(1 + (i % 6)).slice(0, 2 + (i % 11))} ${PHRASES[langue]}`).join(" ");
  const c = await composer(
    livreDe([{ ref: 1, texte: [p(long), choix(langue === "ca" ? "Obrir la porta" : langue === "de" ? "Öffne die Tür" : "Digeriñ an nor", id(2))] }, { ref: 2, fin: true, texte: [p(PHRASES[langue]!)] }], {
      langue, marqueFin: "", pages: (x) => x,
    }),
    { travail, etatDu: "as of 28 November, 10:02", mots: motsDuPdf("en"), lireImage: async () => null },
  );
  return lignesDe(await lirePdf(c.pdf));
}

describe("F16-AC13 — Césure", () => {
  it("le PDF d'un livre en allemand coupe « Abenteuergeschichte » selon les motifs allemands", async () => {
    const lignes = await livre("de");
    // pdf.js lit le trait d'union d'une coupure séparé du mot, et le mot en syllabes : « Aben teu er -»
    const coupees = lignes.filter((l) => /\p{L} ?-$/u.test(l));
    expect(coupees.length).toBeGreaterThan(3);
    // Un nom, à majuscule, se coupe aussi, entre ses syllabes
    const noms = coupees.map((l) => /\p{Lu}[\p{L} \u00ad]*-$/u.exec(l)?.[0] ?? "").filter(Boolean);
    expect(noms.length).toBeGreaterThan(0);
    const dAbenteuer = coupees.map(serre).flatMap((l) => /Aben\p{Ll}{0,14}-$/u.exec(l)?.[0] ?? []);
    expect(dAbenteuer.length).toBeGreaterThan(0);
    for (const morceau of dAbenteuer) expect(["Aben-", "Abenteu-", "Abenteuer-", "Abenteuerge-", "Abenteuergeschich-"]).toContain(morceau);
  });
  it("en breton, il ne coupe aucun mot", async () => {
    const lignes = await livre("br");
    // « war-hed » a son propre trait d'union, que le récit peut passer à la ligne
    expect(lignes.filter((l) => /\p{L} ?[-\u00ad]$/u.test(l) && !/war-$/.test(l))).toEqual([]);
  });
});

describe("F16-AC12 — Typographie", () => {
  it("le PDF d'un livre en allemand ne pose aucune espace insécable avant « ? » ni « ! »", async () => {
    const texte = (await livre("de")).join("\n");
    expect(texte).not.toMatch(/[  ]/);
    expect(texte).toMatch(/nun\?/);
    expect(texte).toMatch(/Los!/);
  });
});

describe("F16-AC15 — Huit autres langues", () => {
  it("le PDF d'un livre en catalan a ses renvois et ses pages en catalan ; les notes de l'adulte sont dans la langue de son écran", async () => {
    const definitif = serre((await livre("ca")).join("\n"));
    for (const t of ["Obrir la porta: ves al 2.", "Com llegir aquest llibre", "Aquest llibre l’han escrit"]) expect(definitif).toContain(serre(t));
    expect(definitif).not.toContain(serre("WORKING COPY"));
    const travail = serre((await livre("ca", true)).join("\n"));
    expect(travail.toUpperCase()).toContain("WORKINGCOPY");
    expect(travail).toContain(serre("Obrir la porta: ves al 2."));
  });
});
