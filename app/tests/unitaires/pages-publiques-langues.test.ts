import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { adresseDeLaCapture } from "@/domaine/captures";
import { ANCRES, donneesDuGuide, imagesDuGuide, morceaux } from "@/domaine/guide";
import { LANGUES_DU_DOMAINE, LIGNES_DU_PLAN, planDesLangues, robotsDesLangues, soeursMontrees } from "@/domaine/moteurs";
import { lireOffre } from "@/domaine/offre";
import { estPageMesuree, LANGUES_DES_RESSOURCES, PAGES_PUBLIQUES, pagesPubliquesEn } from "@/domaine/pages-publiques";
import { donneesDeLAccueil, donneesDeLAide, llmsTxt } from "@/domaine/presentation";
import { ADRESSE_DES_PROFESSEURS, SPECIMENS, specimensPour } from "@/domaine/professeurs";
import { documentDuJour, type Document } from "@/domaine/textes-publics";
import { videoDe, videosPosees } from "@/domaine/tutos";
import { adresseDansLaLangue, cheminDansLaLangue, lireLAdresse } from "@/langues/adresses";
import { GLOSSAIRE, contientLeMot } from "@/langues/glossaire";
import { BALISES, LANGUES, type Langue } from "@/langues/langues";
import { ECRITURES } from "@/langues/livre/ecriture";
import { PAGES } from "@/langues/pages";
import captures from "@/langues/pages/captures.json";
import { motsFrancaisTrouves } from "@/langues/reperes";

/** Les pages publiques dans les cinq langues (F16, lot 8, 29 novembre 2026). */

const AUTRES = ["en", "de", "es", "it"] as const;
const SITES = { fr: "https://iletaituneclasse.com", langues: "https://onceuponaclassroom.com" };
const OFFRE = lireOffre({ paiement_ouvert: true });

/** Tous les textes d'un objet, avec leur chemin ; une phrase à valeurs est mise en forme avec des valeurs d'essai. */
function textes(valeur: unknown, chemin = ""): [string, string][] {
  if (typeof valeur === "string") return [[chemin, valeur]];
  if (typeof valeur === "function") {
    const f = valeur as (...a: unknown[]) => string;
    const essai = chemin.startsWith("presentation.llms") && f.length ? [OFFRE, (n: number) => String(n)] : [7, 7];
    return [[chemin, f(...essai)]];
  }
  if (Array.isArray(valeur)) return valeur.flatMap((v, i) => textes(v, `${chemin}[${i}]`));
  if (valeur && typeof valeur === "object") return Object.entries(valeur).flatMap(([k, v]) => textes(v, chemin ? `${chemin}.${k}` : k));
  return [];
}

/** La forme d'un objet : ses clés, la longueur de ses listes, la sorte de ses valeurs. */
const forme = (v: unknown): unknown =>
  typeof v === "function" ? `f${v.length}` : Array.isArray(v) ? v.map(forme) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)).map(([k, x]) => [k, forme(x)])) : typeof v;

/** Les titres des livres français que les pages nomment tels quels, et le nom français du site */
const NOMS_FRANCAIS = /Électro Nick|Le labyrinthe oublié|Bouquin mène l’enquête|Ma première aventure|Tu es le héros|Il était une classe|Les passeurs de brume|code général des impôts|[^ ]*\.(?:com|fr|org|net|uk|de|es|it)\S*/g;

describe("F16-AC37 — Textes complets des pages publiques (lot 8)", () => {
  it.each(AUTRES)("les pages en %s ont la forme du français : mêmes clés, mêmes listes ordonnées", (langue) => {
    const { guide: gFr, aide: aFr, juridique: jFr, ...restFr } = PAGES.fr;
    const { guide, aide, juridique, ...reste } = PAGES[langue];
    expect(forme(reste)).toEqual(forme(restFr));
    const { texte: tFr, ...cadreFr } = gFr;
    const { texte, ...cadre } = guide;
    expect(forme({ ...cadre, sujets: [] })).toEqual(forme({ ...cadreFr, sujets: [] }));
    // Le texte du guide : les mêmes parties, les mêmes sortes de blocs
    expect(texte.parties.map((p) => p.numero)).toEqual(tFr.parties.map((p) => p.numero));
    texte.parties.forEach((p, i) => expect(p.blocs.map((b) => b.sorte), `partie ${p.numero}`).toEqual(tFr.parties[i].blocs.map((b) => b.sorte)));
    expect(texte.enBref.map((l) => l.partie)).toEqual(tFr.enBref.map((l) => l.partie));
    expect(texte.plusLoin.map((l) => l.adresse)).toEqual(tFr.plusLoin.map((l) => l.adresse));
    const { questions, ...a } = aide;
    const { questions: qFr, ...b } = aFr;
    expect(forme(a)).toEqual(forme(b));
    expect(questions.map(({ question: _q, reponse: _r, ...marques }) => marques)).toEqual(qFr.map(({ question: _q, reponse: _r, ...marques }) => marques));
    expect(juridique.modeles.map((m) => m.cle)).toEqual(jFr.modeles.map((m) => m.cle));
    for (const cle of ["conditions", "confidentialite", "mentions"] as const) {
      expect(juridique[cle].sections.length, cle).toBe(jFr[cle].sections.length);
      juridique[cle].sections.forEach((s, i) => {
        expect(s.paragraphes.length, `${cle} ${i}`).toBe(jFr[cle].sections[i].paragraphes.length);
        expect(s.siMarchand?.length ?? 0).toBe(jFr[cle].sections[i].siMarchand?.length ?? 0);
      });
    }
  });

  it.each(AUTRES)("aucun texte n'est vide en %s, sauf ce qui l'est par nature", (langue) => {
    const vides = textes(PAGES[langue]).filter(([, t]) => !t.trim()).map(([c]) => c);
    expect(vides.filter((c) => !/^(accueil\.insecable|aide\.questions\[\d+\]\.guide|juridique\.faitFoi\.(avant|apres)|guide\.couverturesEnFrancais|ressources\.(papiers|versions)\.(a4|letter|angleterre|etatsUnis)|.*\.(avant|apres))$/.test(c))).toEqual([]);
    expect(PAGES[langue].juridique.faitFoi.lien).not.toBe("");
    expect(PAGES[langue].guide.couverturesEnFrancais).not.toBe("");
  });
});

describe("F16-AC38 — Aucun français oublié sur les pages publiques", () => {
  it.each(AUTRES)("aucun texte des pages en %s ne contient de mot français repère, titres de livres mis à part", (langue) => {
    const trouves = textes(PAGES[langue]).flatMap(([c, t]) => motsFrancaisTrouves(t.replace(/\]\([^)]*\)|\(→ [a-z-]+\)/g, " ").replace(NOMS_FRANCAIS, " ")).map((m) => `${c} : ${m}`));
    expect(trouves).toEqual([]);
  });

  it("une page rendue dans une autre langue ne se confond jamais avec la française : chaque texte long diffère", () => {
    const fr = new Map(textes(PAGES.fr));
    for (const langue of AUTRES)
      expect(textes(PAGES[langue]).filter(([c, t]) => t.length > 24 && fr.get(c) === t && !/\.cle$/.test(c)).map(([c]) => `${langue} ${c}`)).toEqual([]);
  });

  it("les mots refusés du glossaire et les marques n'y paraissent pas (F16-AC36, F16.8)", () => {
    for (const langue of AUTRES) {
      const refuses = GLOSSAIRE.flatMap((t) => t.refuses?.[langue] ?? []);
      const trouves = textes(PAGES[langue]).flatMap(([c, t]) => refuses.filter((m) => contientLeMot(t, m)).map((m) => `${langue} ${c} : ${m}`));
      expect(trouves).toEqual([]);
    }
  });

  it("les mots qu'on cherche dans chaque pays sont dans les titres (F16.8)", () => {
    const mots: Record<(typeof AUTRES)[number], RegExp> = { en: /gamebook/i, de: /Spielbuch/i, es: /librojuego/i, it: /librogame/i };
    const livre: Record<(typeof AUTRES)[number], RegExp> = { en: /book/i, de: /Buch/i, es: /libro/i, it: /libro/i };
    for (const langue of AUTRES) {
      const p = PAGES[langue];
      expect(`${p.accueil.titre} ${p.accueil.description}`).toMatch(mots[langue]);
      expect(p.accueil.titre).toMatch(livre[langue]);
      for (const titre of [p.guide.texte.titre, p.auteurSeul.titre, p.professeurs.titre]) expect(titre).toMatch(mots[langue]);
      // Une description se coupe vers 160 signes
      for (const d of [p.accueil.description, p.guide.description, p.auteurSeul.description, p.professeurs.description, p.aide.sansTutos.description]) expect(d.length, d).toBeLessThanOrEqual(165);
    }
  });
});

describe("Le guide dans chaque langue", () => {
  it.each(LANGUES)("en %s : ancres uniques, repères des images trouvés, renvois et cartes reconnus", (langue) => {
    const g = PAGES[langue].guide;
    const T = g.texte;
    expect(new Set(g.ancres).size).toBe(15);
    for (const a of g.ancres) expect(a).toMatch(/^[a-z0-9-]+$/);
    const tetes = (n: number) => T.parties[n - 1].blocs.flatMap((b) => (b.sorte === "paragraphe" && b.tete ? [b.tete] : []));
    expect(tetes(1)).toContain(g.reperes.livre);
    expect(tetes(3)).toContain(g.reperes.montrez);
    expect(tetes(4).some((t) => t.startsWith(g.reperes.decoupez))).toBe(true);
    expect(tetes(6)).toContain(g.reperes.rejoindre);
    expect(tetes(7)).toContain(g.reperes.raison);
    expect(tetes(9).filter((t) => t.startsWith(g.reperes.de))).toHaveLength(1);
    expect(tetes(10)).toContain(g.reperes.controlez);
    expect(tetes(11)).toContain(g.reperes.annee);
    for (const place of Object.values(imagesDuGuide(langue, g))) if ("apres" in place) expect(T.parties.some((p) => p.blocs.some((b) => b.sorte === "paragraphe" && b.tete === place.apres))).toBe(true);
    // Les cartes des âges et des choix
    const CARTE = /^\*\*([^*]+)\*\*\s+—\s+(?:\*([^*]+)\*\s*)?(.*)$/;
    const listes = (n: number) => T.parties[n - 1].blocs.flatMap((b) => (b.sorte === "liste" ? [b.elements] : []));
    expect(listes(2)[0].every((e) => CARTE.test(e))).toBe(true);
    expect(listes(7)[0]).toHaveLength(5);
    expect(listes(7)[0].every((e) => CARTE.test(e))).toBe(true);
    // Le parcours d'une scène, en quatre étapes
    expect(listes(5)[0]).toHaveLength(4);
    // L'exemple : sa consigne commence par le mot de la fiche
    const exemple = T.parties[4].blocs.find((b) => b.sorte === "exemple");
    expect(exemple?.sorte === "exemple" && new RegExp(`^${g.consigne}\\s*:`).test(exemple.texte)).toBe(true);
    // Aucun renvoi ne reste en clair, et chacun mène à une question
    const brut = JSON.stringify(T);
    const cles = [...brut.matchAll(/\(→ ([a-z-]+)\)/g)].map((m) => m[1]);
    if (langue !== "fr") expect(cles.length).toBeGreaterThan(12);
    for (const c of cles) expect(ANCRES as readonly string[]).toContain(c);
    expect(morceaux("Voir (→ temps).", T.parties)[1]).toEqual({ sorte: "renvoi", titre: T.parties[10].titre, numero: 11 });
    // La partie 15 renvoie aux sept parties valables pour tout livre
    const classique = T.parties[14].blocs.flatMap((b) => (b.sorte === "paragraphe" ? morceaux(b.texte, T.parties) : [])).filter((m) => m.sorte === "renvoi");
    expect(classique.map((m) => (m.sorte === "renvoi" ? m.numero : 0)).slice(0, 7).sort((a, b) => a - b)).toEqual([2, 4, 5, 8, 11, 12, 13]);
    expect(T.parties.flatMap((p) => p.blocs).filter((b) => b.sorte === "encart").length).toBeLessThanOrEqual(5);
  });

  it("ses données d'article portent la langue et l'adresse de la page", () => {
    for (const langue of AUTRES) {
      const [article] = (donneesDuGuide(PAGES[langue].guide, SITES, langue) as { "@graph": Record<string, unknown>[] })["@graph"];
      expect(article).toMatchObject({ inLanguage: BALISES[langue], url: adresseDansLaLangue(langue, "/guide/ecrire-un-livre-dont-vous-etes-le-heros", SITES) });
    }
  });
});

describe("F16-AC05 — hreflang et plan du site", () => {
  it("chaque page du plan désigne ses sœurs dans les cinq langues, et x-default mène à la page anglaise", () => {
    for (const { page } of LIGNES_DU_PLAN) {
      const soeurs = soeursMontrees(page, SITES);
      expect(Object.keys(soeurs)).toEqual([...LANGUES, "x-default"]);
      expect(soeurs["x-default"]).toBe(soeurs.en);
      for (const langue of LANGUES) {
        // Chaque sœur, lue comme le proxy la lit, est cette page dans cette langue : toutes se désignent en retour
        const u = new URL(soeurs[langue]);
        expect(lireLAdresse(u.host, u.pathname)).toMatchObject({ langue, interne: page, publique: true });
      }
    }
  });

  it("le plan du domaine des langues liste ses pages en quatre langues, chacune avec ses sœurs, et elles seules", () => {
    const plan = planDesLangues(SITES);
    const locs = [...plan.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toHaveLength(LANGUES_DU_DOMAINE.reduce((n, l) => n + pagesPubliquesEn(l).length, 0));
    expect(new Set(locs).size).toBe(locs.length);
    expect(locs.every((l) => l.startsWith(SITES.langues))).toBe(true);
    expect(locs).toEqual(expect.arrayContaining([`${SITES.langues}/`, `${SITES.langues}/de`, `${SITES.langues}/de/hilfe`, `${SITES.langues}/es/librojuego-en-otro-idioma`, `${SITES.langues}/it/guida/scrivere-un-librogame-con-la-classe`]));
    expect([...plan.matchAll(/hreflang="x-default"/g)]).toHaveLength(locs.length);
    // Une langue sans ses documents n'annonce pas la page « Ressources »
    for (const l of LANGUES_DU_DOMAINE) expect(locs.includes(adresseDansLaLangue(l, "/ressources", SITES))).toBe(LANGUES_DES_RESSOURCES.includes(l));
    expect(locs.some((l) => /\/(lire|entree|classe|projets?|travail)(\/|$)/.test(l))).toBe(false);
  });

  it("robots.txt du domaine : l'application fermée, les robots des IA sur les pages des quatre langues", () => {
    const robots = robotsDesLangues(SITES);
    for (const ligne of ["Disallow: /projet/", "Allow: /$", "Allow: /de$", "Allow: /help", "Allow: /de/hilfe", "Allow: /es/biblioteca$", "Allow: /it/llms.txt", "User-Agent: GPTBot", `Sitemap: ${SITES.langues}/sitemap.xml`]) expect(robots.split("\n")).toContain(ligne);
    expect(robots).not.toMatch(/Allow: \/lire|Allow: \/de\/klasse/);
  });

  it("les pages traduites se mesurent comme les françaises ; ni les élèves, ni les livres, ni l'outil", () => {
    for (const p of ["/help", "/de", "/de/hilfe", "/es/biblioteca", "/it/accedi", "/sign-up", "/gamebook-in-a-foreign-language"]) expect(estPageMesuree(p), p).toBe(true);
    for (const p of ["/class", "/de/klasse", "/library/un-livre", "/de/lire/bibliotheque/x", "/projets", "/de/inconnu"]) expect(estPageMesuree(p), p).toBe(false);
  });

  it("le proxy sert les fichiers des moteurs du domaine des langues, et laisse ceux du site français", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "http://127.0.0.1:54321");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_CLE_PUBLIABLE", "cle");
    vi.stubEnv("LANGUES_OUVERTES", "1");
    const { NextRequest } = await import("next/server");
    const { proxy } = await import("@/proxy");
    const vers = async (url: string) => {
      const c = (await proxy(new NextRequest(url, { headers: { host: new URL(url).host } }))).headers.get("x-middleware-rewrite");
      return c ? new URL(c).pathname : null;
    };
    expect(await vers(`${SITES.langues}/llms.txt`)).toBe("/en/moteurs/llms.txt");
    expect(await vers(`${SITES.langues}/de/llms.txt`)).toBe("/de/moteurs/llms.txt");
    expect(await vers(`${SITES.langues}/sitemap.xml`)).toBe("/en/moteurs/plan-du-site");
    expect(await vers(`${SITES.langues}/robots.txt`)).toBe("/en/moteurs/robots.txt");
    expect(await vers(`${SITES.fr}/llms.txt`)).toBeNull();
    expect(await vers(`${SITES.fr}/robots.txt`)).toBeNull();
    // Un livre de la bibliothèque s'ouvre dans la langue de la page d'où l'on vient
    expect(await vers(`${SITES.langues}/de/lire/bibliotheque/electro-nick`)).toBe("/de/lire/bibliotheque/electro-nick");
    vi.unstubAllEnvs();
  });
});

describe("llms.txt et données structurées", () => {
  it("llms.txt dans chaque langue : les pages de cette langue et ses documents, sans vidéo ni document d'une autre langue", () => {
    for (const langue of AUTRES) {
      const t = llmsTxt(OFFRE, SITES, langue, true);
      expect(t).toMatch(/^# Once Upon a Classroom/);
      expect(t).toContain(`(${adresseDansLaLangue(langue, ADRESSE_DES_PROFESSEURS, SITES)})`);
      expect(t).toContain("contact@onceuponaclassroom.com");
      expect(t).toContain(`(${adresseDansLaLangue(langue, "/ressources", SITES)})`);
      const pdf = [...t.matchAll(/\]\((\S+?\.pdf)\)/g)].map((m) => m[1]);
      expect(pdf.length).toBeGreaterThan(15);
      for (const f of pdf) expect(f.startsWith(`${SITES.langues}/ressources/${langue}/`), f).toBe(true);
      for (const autre of LANGUES.filter((l) => l !== langue)) expect(t).toContain(`(${adresseDansLaLangue(autre, "/", SITES)})`);
    }
  });

  it("l'accueil et l'« Aide » disent leur langue", () => {
    for (const langue of AUTRES) {
      const graphe = (donneesDeLAccueil(OFFRE, SITES, null, langue) as { "@graph": Record<string, unknown>[] })["@graph"];
      expect(graphe.find((d) => d["@type"] === "WebSite")).toMatchObject({ name: "Once Upon a Classroom", inLanguage: BALISES[langue] });
      expect(graphe.some((d) => d["@type"] === "VideoObject")).toBe(false);
      expect(donneesDeLAide([], langue)).toMatchObject({ inLanguage: BALISES[langue] });
    }
  });
});

describe("Ce qui n'existe pas encore dans une langue ne s'y montre pas (lots 9 à 11)", () => {
  it("aucune vidéo ni document français sous une autre langue ; les captures annoncées existent", () => {
    for (const langue of AUTRES) {
      // Les vidéos posées ont leurs fichiers dans la langue (lot 10, tutos.test.ts)
      for (const v of videosPosees(langue)) expect(videoDe(v, langue).startsWith(`/tutos/${langue}/`), v.cle).toBe(true);
      for (const src of Object.keys((captures as Record<string, object>)[langue])) expect(existsSync(resolve(__dirname, `../../public${adresseDeLaCapture(langue, src)}`)), `${langue} ${src}`).toBe(true);
      // Elle porte le grand titre de l'accueil : une par langue
      expect(existsSync(resolve(__dirname, `../../public/accueil/${langue}/partage.jpg`)), `${langue} partage`).toBe(true);
    }
    expect(videosPosees("fr").length).toBe(12);
  });
});

describe("F16-AC40 — La page pour les professeurs de langue", () => {
  it("dans les cinq langues, elle montre le même passage dans les quatre autres, avec les renvois que le livre écrit", () => {
    expect(PAGES_PUBLIQUES).toContain(ADRESSE_DES_PROFESSEURS);
    for (const langue of LANGUES) {
      expect(specimensPour(langue).map((s) => s.langue).sort()).toEqual(LANGUES.filter((l) => l !== langue).sort());
      const p = PAGES[langue].professeurs;
      expect(p.niveaux.lignes.map((l) => l.niveau)).toEqual(["A1", "A2", "B1"]);
    }
    for (const s of SPECIMENS) {
      const annonce = (ECRITURES[s.langue === "en" ? "en-GB" : s.langue].annonces.rends as { avant: string }).avant.trim();
      // « vai al 27 » et « vai all’8 » : l'italien accorde
      for (const c of s.choix) expect(c.phrase.replace(/all’$/, "al"), s.langue).toMatch(new RegExp(`${annonce}$`));
    }
  });

  it("jamais mise en avant : un lien au pied, un sous sa question de l'« Aide »", () => {
    for (const langue of LANGUES) expect(PAGES[langue].aide.questions.filter((q) => q.langues)).toHaveLength(1);
  });
});

describe("Textes juridiques (F16.9, lot 8)", () => {
  const tout = (d: Document) => d.sections.flatMap((s) => s.paragraphes).join("\n");
  it("ce qui tient aux ventes hors de l'Union ne se lit que quand elles sont ouvertes", () => {
    for (const langue of LANGUES) {
      const { conditions, confidentialite } = PAGES[langue].juridique;
      for (const d of [conditions, confidentialite]) {
        const link = /Link\b.{0,30}Stripe/;
        expect(tout(documentDuJour(d, { marchandHorsUnion: false })), langue).not.toMatch(link);
        expect(tout(documentDuJour(d, { marchandHorsUnion: true })), langue).toMatch(link);
      }
    }
    expect(documentDuJour(PAGES.fr.juridique.conditions, { marchandHorsUnion: false }).misAJour).toBe("8 novembre 2026");
    expect(tout(PAGES.fr.juridique.confidentialite)).toContain("sa date et le pays de l’acheteur");
  });

  it("F14-AC79 — les conditions disent le livre gratuit, ou gratuit jusqu'à 40 scènes avec son pass, selon ce qui vaut là où elles se lisent", () => {
    for (const langue of LANGUES) {
      const { conditions } = PAGES[langue].juridique;
      const gratuit = documentDuJour(conditions, { marchandHorsUnion: false, livrePayant: false });
      const payant = documentDuJour(conditions, { marchandHorsUnion: false, livrePayant: true });
      expect(tout(gratuit), langue).not.toMatch(/\b40\b/);
      expect(tout(payant), langue).toMatch(/\b40\b.*\b10\b/);
      expect(tout(payant).length, langue).toBeLessThan(tout(gratuit).length + 200);
      expect(payant.misAJour, langue).toMatch(/^4\.? (de )?(décembre|December|Dezember|diciembre|dicembre)( de)? 2026$/);
      expect(gratuit.misAJour, langue).toBe(conditions.misAJour);
    }
  });

  it("chaque traduction nomme le même éditeur et l'adresse de contact de son site", () => {
    for (const langue of AUTRES) {
      const j = PAGES[langue].juridique;
      for (const fait of ["Yohann Coussot", "837 766 526 00029", "6 rue des Morands", "+33 6 86 80 54 14", "293 B", "contact@onceuponaclassroom.com"]) expect(tout(j.mentions), `${langue} ${fait}`).toContain(fait);
      expect(JSON.stringify(j)).not.toContain("contact@iletaituneclasse.com");
    }
  });

  it("chaque modèle a son adresse dans les mots de la langue", () => {
    for (const langue of AUTRES) for (const m of PAGES[langue].juridique.modeles) expect(cheminDansLaLangue(langue as Langue, `/modeles/${m.cle}`)).not.toContain(m.cle);
  });
});
