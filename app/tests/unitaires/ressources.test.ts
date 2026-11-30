import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ADRESSE_DU_GUIDE, LANGUES_DES_RESSOURCES } from "@/domaine/pages-publiques";
import { ANCRES } from "@/domaine/guide";
import { AUSSI_EN_LETTER, couponDeLaLettre, documentsAImprimer, livresTraduitsEn, tempsDuProjet, type DocumentAImprimer } from "@/domaine/ressources";
import { cheminDansLaLangue } from "@/langues/adresses";
import { LANGUES, type Langue } from "@/langues/langues";
import { PAGES } from "@/langues/pages";
import { motsFrancaisTrouves } from "@/langues/reperes";

// Les fichiers que sert le site, et les sources des documents à la racine du dépôt
const publics = path.join(process.cwd(), "public");
const sources = path.join(process.cwd(), "../ressources");
const existe = (adresse: string) => fs.existsSync(path.join(publics, adresse));
const documentsEn = (langue: Langue) => documentsAImprimer(langue, PAGES[langue].ressources);
const fichiersDe = (d: DocumentAImprimer) => [d.vignette, ...d.versions.flatMap((v) => (v.letter ? [v.fichier, v.letter] : [v.fichier]))];
const AUTRES = LANGUES.filter((l): l is Exclude<Langue, "fr"> => l !== "fr");

describe("Page « Ressources » (F14)", () => {
  it.each(LANGUES)("F14-AC56, F16-AC33 — en %s, chaque PDF et chaque vignette annoncés existent", (langue) => {
    for (const d of documentsEn(langue)) {
      expect(d.versions.map((v) => v.fichier)).toContain(d.complete);
      for (const f of [d.complete, ...fichiersDe(d)]) expect(existe(f), f).toBe(true);
    }
  });

  it.each(LANGUES)("F14-AC56, F16-AC33 — en %s, aucun fichier du dossier n'est oublié par la page", (langue) => {
    const annonces = new Set(documentsEn(langue).flatMap(fichiersDe));
    const dossier = langue === "fr" ? "/ressources" : `/ressources/${langue}`;
    const fichiers = fs.readdirSync(path.join(publics, dossier), { withFileTypes: true }).filter((f) => f.isFile() && !f.name.startsWith("."));
    for (const f of fichiers) expect(annonces, f.name).toContain(`${dossier}/${f.name}`);
  });

  it("F14-AC55 — chaque ancre de la page est unique, et le renvoi du temps 4 mène à une question du guide", () => {
    for (const langue of LANGUES) {
      const temps = tempsDuProjet(langue, PAGES[langue].ressources);
      const ancres = [...temps.map((t) => t.cle), ...documentsEn(langue).map((d) => d.cle), "sommaire", "les-programmes"];
      expect(new Set(ancres).size).toBe(ancres.length);
      expect(temps.filter((t) => t.versLeGuide).map((t) => t.cle)).toEqual(["fabriquer-et-faire-vivre"]);
      expect(PAGES[langue].guide.ancres[ANCRES.indexOf("illustrer")]).toBeTruthy();
    }
    expect(PAGES.fr.guide.ancres[ANCRES.indexOf("illustrer")]).toBe("illustrer");
    expect(cheminDansLaLangue("fr", ADRESSE_DU_GUIDE)).toBe(ADRESSE_DU_GUIDE);
  });

  it("F14-AC57 — seule « J'écris sur le site » porte l'étiquette de l'outil", () => {
    for (const langue of LANGUES) expect(documentsEn(langue).filter((d) => d.avecLOutil).map((d) => d.cle)).toEqual(["sur-le-site"]);
  });

  it("F14-AC60 — chaque lien du déroulé vers un document mène à un PDF du site", () => {
    const deroule = fs.readFileSync(path.join(sources, "deroule-du-projet/deroule-du-projet.html"), "utf8");
    const liens = [...deroule.matchAll(/href="https:\/\/iletaituneclasse\.com(\/ressources\/[^"]+)"/g)].map((m) => m[1]);
    expect(liens.length).toBeGreaterThan(10);
    for (const l of liens) expect(existe(l), l).toBe(true);
    expect(deroule).not.toContain("data-pdf");
  });
});

describe("Les documents dans chaque langue (F16, lot 9)", () => {
  it("F16-AC33 — la page existe dans les cinq langues, et l'anglais a une feuille de programmes par pays", () => {
    expect([...LANGUES_DES_RESSOURCES]).toEqual([...LANGUES]);
    const [programmes] = documentsEn("en").filter((d) => d.cle === "programmes");
    expect(programmes.versions.map((v) => [v.fichier, v.papier])).toEqual([
      ["/ressources/en/gamebook-and-the-national-curriculum.pdf", "a4"],
      ["/ressources/en/gamebook-and-the-common-core.pdf", "letter"],
    ]);
    for (const l of ["de", "es", "it"] as const) expect(documentsEn(l).find((d) => d.cle === "programmes")!.versions).toHaveLength(1);
  });

  it("F16-AC17 — l'anglais et l'espagnol ont aussi leur tirage en Letter, les autres l'A4 seul ; le coupon suit le papier de l'adulte", () => {
    expect([...AUSSI_EN_LETTER]).toEqual(["en", "es"]);
    for (const langue of LANGUES) {
      for (const d of documentsEn(langue).filter((x) => x.cle !== "programmes")) for (const v of d.versions) expect(Boolean(v.letter), v.fichier).toBe(AUSSI_EN_LETTER.includes(langue));
      expect(Boolean(PAGES[langue].ressources.papiers.letter)).toBe(AUSSI_EN_LETTER.includes(langue));
      for (const papier of ["a4", "letter"] as const) expect(existe(couponDeLaLettre(langue, papier)), `${langue} ${papier}`).toBe(true);
    }
    expect(couponDeLaLettre("fr", "letter")).toBe("/ressources/lettre-aux-familles-coupon.pdf");
    expect(couponDeLaLettre("en", "letter")).toBe("/ressources/en/consent-slips-letter.pdf");
  });

  it("F16-AC41 — une fiche sur un livre d'exemple ne paraît qu'avec son livre dans la langue (lot 11)", () => {
    for (const langue of LANGUES) {
      expect(documentsEn(langue).some((d) => d.livre)).toBe(livresTraduitsEn(langue));
      const phrases = tempsDuProjet(langue, PAGES[langue].ressources).map((t) => t.phrase).join(" ") + documentsEn(langue).map((d) => d.phrase).join(" ");
      if (!livresTraduitsEn(langue)) expect(phrases).not.toMatch(/Bouquin|Nebelfähre|Mist Ferry|barco de la niebla|traghetto/);
      expect(PAGES[langue].ressources.sansLivres.rechercheGenerale.length > 0).toBe(langue !== "fr");
    }
  });

  it("F16-AC37 — chaque texte d'un document a sa rédaction dans les quatre langues", () => {
    const noms = fs.readdirSync(path.join(sources, "langues/en")).filter((f) => f.endsWith(".txt"));
    expect(noms).toHaveLength(11);
    for (const langue of AUTRES) {
      for (const nom of noms) {
        const lignes = fs.readFileSync(path.join(sources, "langues", langue, nom), "utf8").split("\n");
        lignes.forEach((l, i) => {
          if (!l.startsWith("fr: ")) return;
          expect(lignes[i + 1], `${langue}/${nom} : ${l}`).toMatch(new RegExp(`^${langue}: \\S`));
        });
      }
    }
  });

  it("F16-AC38 — aucun mot français repère dans les documents ni sur la page", () => {
    for (const langue of AUTRES) {
      for (const nom of fs.readdirSync(path.join(sources, "langues", langue)).filter((f) => f.endsWith(".txt"))) {
        const texte = fs
          .readFileSync(path.join(sources, "langues", langue, nom), "utf8")
          .split("\n")
          .filter((l) => l.startsWith(`${langue}:`) || l.startsWith(`${langue}-livres:`))
          .map((l) => l.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " "))
          .join("\n");
        expect(motsFrancaisTrouves(texte), `${langue}/${nom}`).toEqual([]);
        expect(texte, `${langue}/${nom}`).not.toMatch(/iletaituneclasse|Choose Your Own Adventure|Elige tu propia aventura/i);
      }
    }
  });
});
