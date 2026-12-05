import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import { TYPE, parse } from "@formatjs/icu-messageformat-parser";
import { aiguiller, cheminDansLaLangue, lireLAdresse, siteDesLangues, soeursDeLaPage, ADRESSES_PUBLIQUES } from "@/langues/adresses";
import { CODES_LUS_A_PART, codeDuMessage, messageDeLaBase } from "@/langues/base";
import { CATALOGUES } from "@/langues/catalogues";
import { formaterDate, formaterListe, formaterNombre, heureEnMots, jourCourt, jourEnMots, pluriel } from "@/langues/formats";
import { GLOSSAIRE, TUTOIEMENT, contientLeMot } from "@/langues/glossaire";
import { LANGUES, NOM_DU_SITE, type Langue } from "@/langues/langues";
import { fr } from "@/langues/messages/fr";
import { motsFrancaisTrouves, texteDeLaPage } from "@/langues/reperes";
import * as dates from "@/domaine/dates";
import Introuvable from "@/app/[langue]/not-found";
import Incident from "@/app/[langue]/error";
import { LangueEnTete } from "@/composants/ChoixDeLaLangue";

/** Socle des langues (F16, lot 1 du plan, 28 novembre 2026). */

const AUTRES: Langue[] = ["en", "de", "es", "it"];
const sites = { fr: "https://iletaituneclasse.com", langues: "https://onceuponaclassroom.com" };

type Arbre = { [cle: string]: string | Arbre };
/** Toutes les clés d'un catalogue, à plat (« base.scene_disparue »), avec leur texte. */
function aPlat(arbre: Arbre, prefixe = ""): Map<string, string> {
  const textes = new Map<string, string>();
  for (const [cle, valeur] of Object.entries(arbre)) {
    if (typeof valeur === "string") textes.set(`${prefixe}${cle}`, valeur);
    else for (const [k, v] of aPlat(valeur, `${prefixe}${cle}.`)) textes.set(k, v);
  }
  return textes;
}

/** Ce qui manque à une traduction : les clés du français absentes ou vides, et celles en trop. */
function textesManquants(source: Arbre, traduction: Arbre): string[] {
  const a = aPlat(source);
  const b = aPlat(traduction);
  const manquants = [...a.keys()].filter((k) => !b.get(k)?.trim()).map((k) => `manque ${k}`);
  const enTrop = [...b.keys()].filter((k) => !a.has(k)).map((k) => `en trop ${k}`);
  return [...manquants, ...enTrop];
}

/**
 * Un texte lu par l'analyseur ICU, comme `next-intl` le lit : ses variables (`{n}`, `{prenom}`, celles d'un
 * pluriel ou d'un choix), et ses mots seuls, branches des pluriels comprises, sans les noms des variables.
 * Une branche d'un seul mot (`one {scene}`) n'est pas une variable ; une variable nommée `{chapitre}` n'est
 * pas un mot du texte.
 */
type Element = ReturnType<typeof parse>[number];
/** Une variable montrée (sa valeur s'écrit dans le texte), ou qui ne fait que choisir une forme (`select`, pluriel sans `#`) */
type Variables = Map<string, "montree" | "selecteur">;
const noter = (variables: Variables, nom: string, sorte: "montree" | "selecteur") => variables.set(nom, variables.get(nom) === "montree" ? "montree" : sorte);
function parcourir(elements: Element[], variables: Variables, mots: string[]): void {
  for (const e of elements) {
    if (e.type === TYPE.literal) mots.push(e.value);
    else if (e.type === TYPE.pound) mots.push("#");
    else if (e.type === TYPE.tag) parcourir(e.children, variables, mots);
    else if (e.type === TYPE.argument || e.type === TYPE.number || e.type === TYPE.date || e.type === TYPE.time) {
      noter(variables, e.value, "montree");
      mots.push(" ");
    } else if (e.type === TYPE.select || e.type === TYPE.plural) {
      const montree = e.type === TYPE.plural && Object.values(e.options).some((o) => JSON.stringify(o.value).includes(`"type":${TYPE.pound}`));
      noter(variables, e.value, montree ? "montree" : "selecteur");
      for (const option of Object.values(e.options)) {
        mots.push(" ");
        parcourir(option.value, variables, mots);
      }
    }
  }
}
function lireIcu(texte: string): { variables: Variables; mots: string } {
  const variables: Variables = new Map();
  const mots: string[] = [];
  parcourir(parse(texte), variables, mots);
  return { variables, mots: mots.join("") };
}
/**
 * Ce qui manque ou déborde dans les variables d'une traduction (F16-AC37) : chaque valeur que le français
 * montre l'est aussi, et aucune variable inconnue du français n'apparaît. Une traduction peut se passer d'une
 * variable qui ne fait que choisir une forme (le tutoiement, un pronom selon le nombre), et l'élision française
 * (`{dePrenom}` : « de Bilal », « d’Inès ») a pour sœur le nom seul (`{prenom}`), que l'écran passe aussi.
 */
function ecartDeVariables(source: string, traduction: string): string | null {
  const a = lireIcu(source).variables;
  const b = lireIcu(traduction).variables;
  const soeur = (nom: string) => (/^de[A-Z]/.test(nom) ? nom[2].toLowerCase() + nom.slice(3) : nom);
  const connues = new Set([...a.keys(), ...[...a.keys()].map(soeur)]);
  const manquantes = [...a].filter(([nom, sorte]) => sorte === "montree" && !b.has(nom) && !b.has(soeur(nom))).map(([nom]) => nom);
  const inconnues = [...b.keys()].filter((nom) => !connues.has(nom));
  return manquantes.length || inconnues.length ? `manque ${manquantes.join() || "—"}, inconnue ${inconnues.join() || "—"}` : null;
}
/** Les mots d'un texte, sans les noms de ses variables */
const motsDe = (texte: string) => lireIcu(texte).mots;

describe("F16-AC37 — Textes complets", () => {
  it.each(AUTRES)("chaque texte du français existe en %s, non vide, avec les mêmes variables", (langue) => {
    expect(textesManquants(fr, CATALOGUES[langue] as Arbre)).toEqual([]);
    const source = aPlat(fr);
    const ecarts = [...aPlat(CATALOGUES[langue] as Arbre)].flatMap(([cle, texte]) => {
      const ecart = ecartDeVariables(source.get(cle)!, texte);
      return ecart ? [`${cle} : ${ecart}`] : [];
    });
    expect(ecarts).toEqual([]);
  });

  it("une variable montrée qui manque, ou une variable inconnue du français, se voit ; une branche d'un seul mot n'est pas une variable", () => {
    expect(ecartDeVariables("Bonjour {nom}", "Hello")).toBe("manque nom, inconnue —");
    expect(ecartDeVariables("Bonjour", "Hello {nom}")).toBe("manque —, inconnue nom");
    expect(ecartDeVariables("{n, plural, one {# scène} other {# scènes}}", "{n, plural, one {# scene} other {# scenes}}")).toBeNull();
    expect(ecartDeVariables("{n, plural, one {scène} other {scènes}}", "{n, plural, one {scene} other {scenes}}")).toBeNull();
    // Le tutoiement français se choisit ; l'anglais n'en a pas besoin. L'élision a pour sœur le nom seul.
    expect(ecartDeVariables("{qui, select, adulte {vos scènes} other {tes scènes}}", "your scenes")).toBeNull();
    expect(ecartDeVariables("Le code {dePrenom}", "{prenom}’s code")).toBeNull();
  });

  it("étant donné un texte ajouté en français sans ses quatre traductions, alors la vérification échoue", () => {
    const ajoute = { ...fr, introuvable: { ...fr.introuvable, nouveau: "Un texte de plus" } };
    expect(textesManquants(ajoute, CATALOGUES.en as Arbre)).toEqual(["manque introuvable.nouveau"]);
    // Et la compilation le refuse aussi : chaque catalogue a le type du français (`Catalogue`)
    const sourceEn = readFileSync(resolve(__dirname, "../../src/langues/messages/en.ts"), "utf8");
    expect(sourceEn).toMatch(/export const en: Catalogue = /);
  });
});

describe("F16-AC38 — Aucun français oublié", () => {
  it.each(AUTRES)("aucun texte du catalogue en %s ne contient de mot français repère", (langue) => {
    const trouves = [...aPlat(CATALOGUES[langue] as Arbre)].flatMap(([cle, texte]) => motsFrancaisTrouves(motsDe(texte)).map((m) => `${cle} : ${m}`));
    expect(trouves).toEqual([]);
  });

  it("les mots repères se trouvent bien dans le français", () => {
    expect(motsFrancaisTrouves(fr.introuvable.aide)).toContain("vous");
    expect(motsFrancaisTrouves("Rendez-vous à l’accueil")).toEqual(expect.arrayContaining(["à", "l'accueil"]));
  });

  const incident = { error: new Error("essai"), reset: () => {} };
  const rendre = (langue: Langue, page: "introuvable" | "incident") =>
    texteDeLaPage(
      renderToStaticMarkup(
        createElement(
          NextIntlClientProvider,
          { locale: langue, messages: CATALOGUES[langue], timeZone: "Europe/Paris" } as ComponentProps<typeof NextIntlClientProvider>,
          page === "introuvable" ? createElement(Introuvable) : createElement(Incident, incident),
        ),
      ),
    );

  it.each(AUTRES)("étant donné la page introuvable et l'incident rendus en %s, alors ils ne contiennent aucun mot français repère", (langue) => {
    const introuvable = rendre(langue, "introuvable");
    const pageIncident = rendre(langue, "incident");
    expect(introuvable).toContain(CATALOGUES[langue].introuvable.titre);
    expect(introuvable).toContain(NOM_DU_SITE[langue]);
    expect(pageIncident).toContain(CATALOGUES[langue].incident.reessayer);
    expect(motsFrancaisTrouves(introuvable)).toEqual([]);
    expect(motsFrancaisTrouves(pageIncident)).toEqual([]);
  });

  it("en français, les deux pages disent ce qu'elles disaient avant", () => {
    const introuvable = rendre("fr", "introuvable");
    expect(introuvable).toContain("Cette page n’existe pas");
    expect(introuvable).toContain("L’adresse a peut-être changé, ou ce que vous cherchez n’est pas à vous.");
    expect(introuvable).toContain("Retour à l’accueil");
    expect(introuvable).toContain("Il était une classe");
    expect(rendre("fr", "incident")).toContain("Quelque chose n’a pas marché");
  });
});

describe("F16-AC36 — Glossaire", () => {
  it("étant donné l'écran des étoiles en allemand, alors il dit « Sterne », et le glossaire refuse « Punkte » ou « Credits »", () => {
    const etoile = GLOSSAIRE.find((t) => t.nom === "Étoile")!;
    expect(etoile.formes.de).toEqual(expect.arrayContaining(["stern", "sterne"]));
    expect(etoile.formes.en[0]).toBe("star");
    expect(etoile.formes.es[0]).toBe("estrella");
    expect(etoile.formes.it[0]).toBe("stella");
    expect(motsRefuses("de", "Sie haben noch 30 Punkte.")).toEqual(["punkte"]);
    expect(motsRefuses("de", "Sie haben noch 30 Credits.")).toEqual(["credits"]);
    expect(motsRefuses("de", "Sie haben noch 30 Sterne.")).toEqual([]);
    // Le mot entier seulement : les « Lebenspunkte » d'une feuille d'aventure ne sont pas des étoiles
    expect(motsRefuses("de", "Lebenspunkte: 10")).toEqual([]);
  });

  it.each(LANGUES)("aucun texte du catalogue en %s n'emploie un mot que le glossaire refuse", (langue) => {
    const trouves = [...aPlat(CATALOGUES[langue] as Arbre)].flatMap(([cle, texte]) => motsRefuses(langue, motsDe(texte)).map((m) => `${cle} : ${m}`));
    expect(trouves).toEqual([]);
  });

  it.each(AUTRES)("un texte français qui emploie un terme du métier le garde en %s (scène, chapitre, partie, choix, projet, classe, élève, étoile)", (langue) => {
    const source = aPlat(fr);
    const ecarts: string[] = [];
    for (const [cle, texte] of aPlat(CATALOGUES[langue] as Arbre)) {
      for (const terme of GLOSSAIRE.filter((t) => t.strict)) {
        if (!terme.formes.fr.some((f) => contientLeMot(sansTermesPlusLongs(motsDe(source.get(cle)!), terme.nom), f))) continue;
        // L'allemand compose ses mots : « Klassenprojekt » garde « Klasse » et « Projekt »
        const mots = motsDe(texte);
        const garde = langue === "de" ? terme.formes.de.some((f) => mots.toLowerCase().includes(f)) : terme.formes[langue].some((f) => contientLeMot(mots, f));
        if (!garde) ecarts.push(`${cle} : ${terme.nom}`);
      }
    }
    expect(ecarts).toEqual([]);
  });

  it("chaque terme a ses formes dans les cinq langues ; le tutoiement est fixé par langue", () => {
    for (const terme of GLOSSAIRE) for (const langue of LANGUES) expect(terme.formes[langue].length, `${terme.nom} ${langue}`).toBeGreaterThan(0);
    expect(TUTOIEMENT.eleve).toEqual({ fr: "tu", en: "sans", de: "tu", es: "tu", it: "tu" });
    expect(TUTOIEMENT.adulte).toEqual({ fr: "vous", en: "sans", de: "vous", es: "tu", it: "tu" });
  });
});

function motsRefuses(langue: Langue, texte: string): string[] {
  return GLOSSAIRE.flatMap((t) => t.refuses?.[langue] ?? []).filter((mot) => contientLeMot(texte, mot));
}

/** Le texte sans les termes plus longs qui en contiennent un autre (« récit à choix » n'est pas un « choix »). */
function sansTermesPlusLongs(texte: string, nom: string): string {
  const terme = GLOSSAIRE.find((t) => t.nom === nom)!;
  const plusLongs = GLOSSAIRE.filter((t) => t !== terme)
    .flatMap((t) => t.formes.fr)
    .concat(["récit à choix", "récits à choix"])
    // « Aucune demande n’est partie » : le verbe, non la partie du récit
    .concat(["n'est partie"])
    .filter((f) => terme.formes.fr.some((g) => f !== g && f.includes(g)));
  return plusLongs.reduce((t, f) => t.replace(new RegExp(f.replace(/'/g, "['’]"), "gi"), " "), texte);
}

describe("F16-AC32 — Messages de la base", () => {
  /** Chaque message que les migrations envoient, dans sa version écrite (les migrations ne changent plus). */
  const messagesDesMigrations = (() => {
    const dossier = resolve(__dirname, "../../supabase/migrations");
    const messages = new Set<string>();
    for (const fichier of readdirSync(dossier)) {
      const sql = readFileSync(resolve(dossier, fichier), "utf8");
      for (const m of sql.matchAll(/raise exception '((?:[^']|'')*)'/g)) messages.add(m[1].replace(/''/g, "'"));
    }
    return [...messages];
  })();

  it("étant donné un élève italien dont la classe est fermée, alors le refus s'affiche en italien", () => {
    expect(messageDeLaBase("Tu ne peux pas faire cela pour le moment.", "it")).toBe("Non puoi farlo in questo momento.");
    expect(messageDeLaBase("Cette classe n'existe pas, ou son année est terminée.", "it")).toBe("Questa classe non esiste, oppure il suo anno è terminato.");
  });

  it("le code d'un message, envoyé par une migration future, se traduit aussi ; en français, la phrase reste mot pour mot", () => {
    expect(messageDeLaBase("scene_disparue", "de")).toBe("Diese Szene gibt es nicht mehr.");
    expect(messageDeLaBase("Cette scène n'existe plus.", "fr")).toBe("Cette scène n'existe plus.");
    expect(messageDeLaBase("Un message inconnu", "en")).toBe("Un message inconnu");
  });

  it("chaque message que la base envoie a son code et ses cinq langues", () => {
    expect(messagesDesMigrations.length).toBeGreaterThan(60);
    const sansCode = messagesDesMigrations.filter((m) => !codeDuMessage(m) && !(CODES_LUS_A_PART as readonly string[]).includes(m));
    expect(sansCode).toEqual([]);
  });
});

describe("F16.2 — Adresses et domaines", () => {
  it("F16-AC04 — étant donné l'affiche de la classe de Frau Becker, alors l'adresse des élèves est en allemand et mène à leur entrée", () => {
    expect(cheminDansLaLangue("de", "/classe")).toBe("/de/klasse");
    expect(cheminDansLaLangue("en", "/classe")).toBe("/class");
    expect(cheminDansLaLangue("es", "/classe")).toBe("/es/clase");
    expect(cheminDansLaLangue("it", "/classe")).toBe("/it/classe");
    expect(cheminDansLaLangue("fr", "/classe")).toBe("/classe");
    expect(lireLAdresse("onceuponaclassroom.com", "/de/klasse")).toEqual({ langue: "de", interne: "/classe", publique: true, prefixe: true });
    expect(lireLAdresse("iletaituneclasse.com", "/classe")).toEqual({ langue: "fr", interne: "/classe", publique: true, prefixe: false });
  });

  it("F16-AC05 — étant donné la page d'accueil anglaise, alors elle désigne ses quatre sœurs, et x-default mène à la page anglaise", () => {
    const soeurs = soeursDeLaPage("/", sites);
    expect(soeurs).toEqual({
      fr: "https://iletaituneclasse.com/",
      en: "https://onceuponaclassroom.com/",
      de: "https://onceuponaclassroom.com/de",
      es: "https://onceuponaclassroom.com/es",
      it: "https://onceuponaclassroom.com/it",
      "x-default": "https://onceuponaclassroom.com/",
    });
    // Chacune la désigne en retour : la même liste, quelle que soit la page d'où l'on part
    for (const a of ADRESSES_PUBLIQUES) {
      const liste = soeursDeLaPage(a.interne, sites);
      for (const langue of LANGUES) {
        const url = new URL(liste[langue]);
        const lue = lireLAdresse(url.host, url.pathname);
        expect(lue, `${a.interne} ${langue}`).toMatchObject({ langue, interne: a.interne, publique: true });
      }
    }
  });

  it("F16-AC06 — étant donné un navigateur réglé en allemand, il lit la page anglaise : l'adresse seule dit la langue", () => {
    expect(lireLAdresse("onceuponaclassroom.com", "/")).toMatchObject({ langue: "en", interne: "/", publique: true });
    expect(lireLAdresse("www.onceuponaclassroom.com", "/help")).toMatchObject({ langue: "en", interne: "/aide" });
  });

  it("F16-AC06 — la langue se choisit aussi en tête de page : un globe et le code de la langue, jamais un drapeau", () => {
    const sites = { fr: "https://iletaituneclasse.com", langues: "https://onceuponaclassroom.com" };
    const html = renderToStaticMarkup(createElement(LangueEnTete, { langue: "de", sites, libelle: "Sprache der Website" }));
    expect(html).toContain('aria-label="Sprache der Website (Deutsch)"');
    expect(html).toContain(">DE<");
    expect(html).toContain("<svg");
    // Aucun drapeau : ni émoji de pays (lettres régionales), ni image
    expect(html).not.toMatch(/[\u{1F1E6}-\u{1F1FF}]/u);
    expect(html).not.toContain("<img");
  });

  it("F16-AC07 — étant donné Frau Becker connectée, « Mes projets » a la même adresse que pour Mrs Hughes", () => {
    expect(aiguiller("onceuponaclassroom.com", "/projets")).toMatchObject({ langue: "en", interne: "/projets", publique: false });
    expect(aiguiller("onceuponaclassroom.com", "/de/projets")).toEqual({ renvoi: "/projets" });
    // Une page publique en mots français, sur le domaine des langues, mène à ses mots
    expect(aiguiller("onceuponaclassroom.com", "/aide")).toEqual({ renvoi: "/help" });
    expect(aiguiller("onceuponaclassroom.com", "/de/aide")).toEqual({ renvoi: "/de/hilfe" });
    // Une adresse inconnue sous un préfixe reste dans sa langue, pour sa page introuvable
    expect(aiguiller("onceuponaclassroom.com", "/it/niente")).toMatchObject({ langue: "it", interne: "/niente" });
  });

  it("les mots d'une autre langue ne s'ouvrent pas sur le site français, et le site français garde ses adresses", () => {
    expect(lireLAdresse("iletaituneclasse.com", "/hilfe")).toMatchObject({ langue: "fr", interne: "/hilfe", publique: false });
    for (const chemin of ["/", "/aide", "/bibliotheque/le-herisson", "/projets", "/projet/1/plan", "/entree/confirmer", "/lire/abc"]) {
      expect(aiguiller("iletaituneclasse.com", chemin)).toMatchObject({ langue: "fr", interne: chemin });
      expect(aiguiller(null, chemin)).toMatchObject({ langue: "fr", interne: chemin });
    }
  });

  it("un livre de la bibliothèque et un modèle suivent le préfixe de leur page ; le domaine local des langues suit le port", () => {
    expect(cheminDansLaLangue("de", "/bibliotheque/le-herisson")).toBe("/de/bibliothek/le-herisson");
    expect(lireLAdresse("onceuponaclassroom.com", "/templates/lettre")).toMatchObject({ langue: "en", interne: "/modeles/lettre", publique: true });
    expect(siteDesLangues("http://localhost:4840")).toBe("http://onceuponaclassroom.localhost:4840");
    expect(siteDesLangues("https://iletaituneclasse.com")).toBe("https://onceuponaclassroom.com");
  });

  it("chaque adresse publique a des mots distincts dans chaque langue", () => {
    for (const langue of AUTRES) {
      const mots = ADRESSES_PUBLIQUES.map((a) => a.mots[langue as Exclude<Langue, "fr">]);
      expect(new Set(mots).size, langue).toBe(mots.length);
    }
  });
});

describe("F16.3 — Dates, nombres et pluriels par Intl", () => {
  it("en français, les dates disent ce qu'elles disaient avant", () => {
    expect(dates.jourEnMots("2026-10-06")).toBe("mardi 6 octobre");
    expect(dates.jourEnMots("2026-10-01")).toBe("jeudi 1er octobre");
    expect(dates.jourCourt("2026-10-01")).toBe("1er octobre");
    expect(dates.jourCourt("2026-10-11")).toBe("11 octobre");
    expect(formaterDate("fr", "2026-12-01T12:00:00Z", { day: "numeric", month: "long", year: "numeric" })).toBe("1er décembre 2026");
    expect(formaterDate("fr", "2026-12-11T12:00:00Z", { day: "numeric", month: "long", year: "numeric" })).toBe("11 décembre 2026");
    expect(dates.heureEnMots("2026-10-06T08:42:00Z")).toBe("10 h 42");
    expect(dates.heureEnMots("2026-10-06T07:05:00Z")).toBe("9 h 05");
  });

  it("dans les autres langues, la forme du pays", () => {
    expect(jourEnMots("en", "2026-10-06")).toBe("Tuesday 6 October");
    expect(jourEnMots("de", "2026-10-06")).toBe("Dienstag, 6. Oktober");
    expect(jourEnMots("es", "2026-10-06")).toBe("martes 6 de octubre");
    expect(jourEnMots("it", "2026-10-06")).toBe("martedì 6 ottobre");
    expect(jourCourt("en", "2026-10-01")).toBe("1 October");
    expect(heureEnMots("de", "2026-10-06T07:05:00Z")).toBe("09:05");
  });

  it("nombres, pluriels et listes", () => {
    expect(formaterNombre("fr", 1234.5)).toBe("1\u202f234,5");
    expect(formaterNombre("en", 1234.5)).toBe("1,234.5");
    expect(formaterNombre("de", 1234.5)).toBe("1.234,5");
    expect(pluriel("fr", 1, { one: "# scène", other: "# scènes" })).toBe("1 scène");
    expect(pluriel("fr", 0, { one: "# scène", other: "# scènes" })).toBe("0 scène");
    expect(pluriel("en", 0, { one: "# scene", other: "# scenes" })).toBe("0 scenes");
    expect(pluriel("it", 2, { one: "# scena", other: "# scene" })).toBe("2 scene");
    expect(formaterListe("fr", ["Alice", "Bastien", "Chloé"])).toBe("Alice, Bastien et Chloé");
    expect(formaterListe("en", ["Alice", "Bastien", "Chloé"])).toBe("Alice, Bastien and Chloé");
  });
});
