import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import { NOM_CATEGORIE } from "@/domaine/encouragements";
import { MESSAGES_IA, NOMS_DES_DEGRES } from "@/domaine/aides-ia";
import { NOM_TAMPON, ligneEtat, messageEtat, defautsDEcriture } from "@/domaine/etats";
import { NOM_ONGLET, libelleOrganisation, libelleRecit } from "@/domaine/projets";
import { CATALOGUES } from "@/langues/catalogues";
import { LANGUES, type Langue } from "@/langues/langues";
import { fr } from "@/langues/messages/fr";

/** Les écrans de l'adulte traduits (F16, lot 2 du plan, 28 novembre 2026). */

type Arbre = { [cle: string]: string | Arbre };
function aPlat(arbre: Arbre, prefixe = ""): [string, string][] {
  return Object.entries(arbre).flatMap(([cle, valeur]) => (typeof valeur === "string" ? [[`${prefixe}${cle}`, valeur] as [string, string]] : aPlat(valeur, `${prefixe}${cle}.`)));
}

/** Des valeurs d'essai pour chaque variable d'un texte : un nombre pour un pluriel, « other » pour un choix, un repère sinon. */
function valeursDEssai(texte: string, n: number): Record<string, string | number | ((morceaux: unknown) => string)> {
  const valeurs: Record<string, string | number | ((morceaux: unknown) => string)> = {};
  for (const m of texte.matchAll(/\{(\w+)(?:,\s*(\w+))?/g)) {
    const [, nom, sorte] = m;
    if (nom in valeurs && sorte === undefined) continue;
    valeurs[nom] = sorte === "plural" || sorte === "selectordinal" || sorte === "number" ? n : sorte === "select" ? "other" : `⟨${nom}⟩`;
  }
  for (const m of texte.matchAll(/<(\w+)>/g)) valeurs[m[1]] = (morceaux: unknown) => `<${m[1]}>${String(morceaux)}</${m[1]}>`;
  return valeurs;
}

/** Chaque texte d'une langue, mis en forme comme l'écran le fait, et les erreurs que `next-intl` y trouve. */
function misEnForme(langue: Langue, n: number): { cle: string; texte: string; rendu: string }[] {
  const erreurs: string[] = [];
  const t = createTranslator({ locale: langue, messages: CATALOGUES[langue], timeZone: "Europe/Paris", onError: (e) => erreurs.push(e.message) });
  return aPlat(CATALOGUES[langue] as Arbre).map(([cle, texte]) => {
    erreurs.length = 0;
    const valeurs = valeursDEssai(texte, n);
    const riche = /<\w+>/.test(texte);
    // @ts-expect-error -- les clés sont lues à plat, hors du type des catalogues
    const rendu = String(riche ? t.markup(cle, valeurs) : t(cle, valeurs));
    return { cle, texte, rendu: erreurs.length ? `ERREUR ${erreurs.join(" ; ")}` : rendu };
  });
}

describe("F16-AC37 — Textes complets (lot 2)", () => {
  it.each(LANGUES)("chaque texte en %s se lit en ICU, avec 0, 1, 2 et 21 pour ses pluriels", (langue) => {
    for (const n of [0, 1, 2, 21]) {
      const fautifs = misEnForme(langue, n).filter((r) => r.rendu.startsWith("ERREUR"));
      expect(fautifs.map((r) => `${r.cle} : ${r.rendu}`)).toEqual([]);
    }
  });

  it("le français mis en forme est le texte écrit, au caractère près : aucune apostrophe ni accolade n'y change rien", () => {
    const ecarts = misEnForme("fr", 2)
      .filter((r) => !/\{\w+,/.test(r.texte) && !/<\w+>/.test(r.texte))
      .filter((r) => r.rendu !== r.texte.replace(/\{(\w+)\}/g, "⟨$1⟩"))
      .map((r) => `${r.cle} : « ${r.texte} » devient « ${r.rendu} »`);
    expect(ecarts).toEqual([]);
  });

  it("aucune clé de catalogue n'est vide ni ne garde un texte d'attente", () => {
    for (const langue of LANGUES) {
      const vides = aPlat(CATALOGUES[langue] as Arbre).filter(([, texte]) => !texte.trim() || /TODO|À TRADUIRE/.test(texte));
      expect(vides.map(([cle]) => `${langue} ${cle}`)).toEqual([]);
    }
  });
});

describe("Les mots du métier gardent leur français", () => {
  it("états, tampons, onglets, sortes de projet et de récit, catégories, degrés et refus de l'IA : mot pour mot ceux du domaine", () => {
    expect(fr.metier.etats).toEqual(NOM_TAMPON);
    expect(fr.metier.onglets).toEqual(NOM_ONGLET);
    expect(fr.metier.organisation).toEqual({ classe: libelleOrganisation("classe"), personnel: libelleOrganisation("personnel") });
    expect(fr.metier.recit).toEqual({ choix: libelleRecit("choix"), classique: libelleRecit("classique") });
    expect(fr.metier.categories).toEqual(NOM_CATEGORIE);
    expect(Object.values(fr.metier.degres)).toEqual(Object.values(NOMS_DES_DEGRES));
    const { reste, plusAucune, reconnecter, ...refus } = fr.metier.ia;
    expect(refus).toEqual(MESSAGES_IA);
    expect([reste, plusAucune, reconnecter]).toHaveLength(3);
  });

  it("les lignes, messages et défauts des états : les mêmes phrases que le domaine", () => {
    const l = fr.metier.lignesEtat;
    expect([ligneEtat("cours", "sans-eleve", true), ligneEtat("cours", "eleve", true), ligneEtat("cours", "personnel", false), ligneEtat("cours", "eleve", false)]).toEqual([l.coursVideSeul, l.coursVide, l.coursSeul, l.cours]);
    expect([ligneEtat("reprendre", "eleve", false), ligneEtat("valider", "eleve", false), ligneEtat("valide", "sans-eleve", false), ligneEtat("valide", "eleve", false), ligneEtat("prete", "eleve", false)]).toEqual([l.reprendre, l.valider, l.valideSeul, l.valide, l.prete]);
    const m = fr.metier.messagesEtat;
    const avec = (texte: string) => texte.replace("{nom}", "S004");
    expect(messageEtat("cours", "S004", "eleve")).toBe(avec(m.coursEleves));
    expect(messageEtat("cours", "S004", "sans-eleve")).toBe(avec(m.cours));
    expect(messageEtat("valider", "S004", "eleve")).toBe(avec(m.validerEleves));
    expect(messageEtat("valider", "S004", "personnel")).toBe(avec(m.valider));
    expect(messageEtat("reprendre", "S004", "eleve")).toBe(avec(m.reprendre));
    expect(messageEtat("valide", "S004", "eleve")).toBe(avec(m.valide));
    expect(messageEtat("prete", "S004", "eleve")).toBe(avec(m.prete));
    expect(defautsDEcriture({ vide: true, aChoix: true, fin: false, liens: [] })).toEqual([fr.metier.defauts.vide, fr.metier.defauts.niChoixNiFin]);
    expect(defautsDEcriture({ vide: false, aChoix: true, fin: false, liens: [{ cibleId: null, cache: false }] })).toEqual([fr.metier.defauts.choixSansDestination]);
  });
});

describe("Les raisons du refus du livre gardent leur français", () => {
  it("chaque raison de `conditionsDuLivre`, mise en mots par le catalogue français, est mot pour mot son texte", async () => {
    const { conditionsDuLivre } = await import("@/domaine/livre");
    const t = createTranslator({ locale: "fr", messages: CATALOGUES.fr, namespace: "livre", timeZone: "Europe/Paris" });
    const probleme = (sorte: string, gravite: string, etape: string) => ({ sorte, gravite, etape }) as never;
    const c = conditionsDuLivre([probleme("a-finir", "bloque", "relire"), probleme("a-finir", "bloque", "relire"), probleme("x", "bloque", "relire"), probleme("x", "bloque", "chemins")], { aChoix: true, convient: false, doute: false, imprimerOuvert: false });
    const raisons = [...c.pdf.raisons, ...c.partage.raisons, ...conditionsDuLivre([], { aChoix: true, convient: true, doute: true, imprimerOuvert: true }).pdf.raisons];
    expect(raisons.length).toBe(7);
    for (const r of raisons) expect(r.morceaux.map((m) => t(`raisons.${m.cle}`, { n: m.n ?? 0 })).join(t("raisons.joindre"))).toBe(r.texte);
  });
});
