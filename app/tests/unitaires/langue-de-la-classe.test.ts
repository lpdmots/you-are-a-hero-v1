import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createTranslator } from "next-intl";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { autreIdentifiant, identifiantConvient, identifiantPourClasse, identifiantValide, motDePasseDeLaListe, motDePassePropose, nomApresLeMot } from "@/domaine/acces";
import { anneeProposee, anneesOffertes, libelleAnnee } from "@/domaine/annee";
import { lireLigne } from "@/domaine/eleves";
import { paginer, type MorceauMesure } from "@/domaine/fiche-histoire";
import { FUSEAUX_OFFERTS, anneeCivileDuFuseau, cursiveDeLaClasse, decalageDuFuseau, fuseauDuNavigateur, fuseauValide, fuseauxDuChoix, villeDuFuseau } from "@/domaine/fuseaux";
import { finDePlage, travailOuvert } from "@/domaine/horaires";
import { MOTS_PAR_LANGUE } from "@/domaine/mots";
import { DIMENSIONS_DU_PAPIER } from "@/domaine/papier";
import { CATALOGUES, ESPACES_DES_ELEVES } from "@/langues/catalogues";
import { formaterDate, heureEnMots, jourCourt } from "@/langues/formats";
import { LANGUES, type Langue } from "@/langues/langues";
import { souder } from "@/langues/souder";
import { proxy } from "@/proxy";
import { NextRequest } from "next/server";

/** La classe et les élèves dans chaque langue (F16.6, lot 3 du plan des langues). */

const suite = (valeurs: number[]) => () => valeurs.shift()!;
const racine = join(__dirname, "../..");

describe("F16-AC04 — Adresse des élèves sur l'affiche", () => {
  const avant = { ...process.env };
  beforeEach(() => {
    process.env.LANGUES_OUVERTES = "1";
    process.env.ADRESSE_SITE = "https://iletaituneclasse.com";
    delete process.env.ADRESSE_SITE_LANGUES;
  });
  afterEach(() => {
    process.env = { ...avant };
  });

  it("étant donné l'affiche de la classe de Frau Becker, l'adresse imprimée est en allemand et mène à l'entrée des élèves", async () => {
    const { adresseDeLaClasse } = await import("@/serveur/langues");
    expect(adresseDeLaClasse("de", "iletaituneclasse.com")).toBe("onceuponaclassroom.com/de/klasse");
    expect(adresseDeLaClasse("en", "onceuponaclassroom.com")).toBe("onceuponaclassroom.com/class");
    expect(adresseDeLaClasse("es", null)).toBe("onceuponaclassroom.com/es/clase");
    expect(adresseDeLaClasse("it", null)).toBe("onceuponaclassroom.com/it/classe");
    expect(adresseDeLaClasse("fr", "onceuponaclassroom.com")).toBe("iletaituneclasse.com/classe");
  });

  it("tant que les langues ne sont pas ouvertes, l'adresse reste la française, seule servie", async () => {
    delete process.env.LANGUES_OUVERTES;
    const { adresseDeLaClasse } = await import("@/serveur/langues");
    expect(adresseDeLaClasse("de", null)).toBe("iletaituneclasse.com/classe");
  });
});

describe("F16-AC16 — Cursive des élèves", () => {
  it("étant donné la classe de Frau Becker, ses étiquettes sont en Playwrite DE Grund ; chaque pays a la sienne", () => {
    expect(cursiveDeLaClasse("de", "Europe/Berlin")).toBe("de-grund");
    expect(cursiveDeLaClasse("es", "America/Mexico_City")).toBe("es");
    expect(cursiveDeLaClasse("it", "Europe/Rome")).toBe("it-trad");
    expect(cursiveDeLaClasse("en", "Europe/London")).toBe("gb-j");
    expect(cursiveDeLaClasse("en", "America/Chicago")).toBe("us-trad");
    expect(cursiveDeLaClasse("fr", "Europe/Paris")).toBe("fr-trad");
  });

  it("chaque cursive a sa police, et le logo du site garde Playwrite FR Trad", () => {
    const cursives = readFileSync(join(racine, "src/polices/cursives.ts"), "utf8");
    for (const police of ["Playwrite_DE_Grund", "Playwrite_ES", "Playwrite_IT_Trad", "Playwrite_GB_J", "Playwrite_US_Trad"]) expect(cursives).toContain(`${police}({`);
    expect(readFileSync(join(racine, "src/app/[langue]/layout.tsx"), "utf8")).toContain("playwrite-fr-trad.woff2");
    // Les écrans d'une classe ouverte la prennent aussi pour les prénoms ; le logo et l'entrée gardent l'identité
    for (const d of ["travail", "classe"]) expect(readFileSync(join(racine, `src/app/[langue]/${d}/layout.tsx`), "utf8")).toContain("styleDeLaCursive(cursiveDeLaClasse(poste.langue, poste.fuseau))");
    for (const c of ["Logo", "EntreeIllustree"]) expect(readFileSync(join(racine, `src/composants/${c}.module.css`), "utf8")).not.toContain("--f-main");
    expect(readFileSync(join(racine, "src/app/[langue]/(adulte)/classes/[id]/imprimer/Imprimer.tsx"), "utf8")).toContain("styleDeLaCursive(cursiveDeLaClasse(langueDeLaClasse, fuseauDeLaClasse))");
  });
});

describe("F16-AC17 — Papier", () => {
  it("étant donné un compte réglé en Letter, l'affiche, les étiquettes, les fiches de rédaction et la fiche de l'histoire s'impriment en Letter", () => {
    expect(DIMENSIONS_DU_PAPIER.letter).toEqual({ largeur: 215.9, hauteur: 279.4 });
    for (const page of ["classes/[id]/imprimer/Imprimer.tsx", "projet/[id]/fiches/Fiches.tsx", "projet/[id]/fiche-de-l-histoire/FicheDeLHistoire.tsx"]) {
      expect(readFileSync(join(racine, "src/app/[langue]/(adulte)", page), "utf8")).toContain("<PageImprimee papier={papier} />");
    }
    expect(readFileSync(join(racine, "src/composants/Papier.tsx"), "utf8")).toContain("@page { size: letter; }");
  });

  it("la fiche de l'histoire se coupe plus tôt sur du Letter ; le PDF du livre garde son format", () => {
    const morceaux: MorceauMesure[] = [{ haut: 0, bas: 260, sorte: "texte" }];
    expect(paginer(morceaux)).toHaveLength(0);
    expect(paginer(morceaux, DIMENSIONS_DU_PAPIER.letter.hauteur - 28)).toHaveLength(1);
    expect(readFileSync(join(racine, "src/serveur/livre/styles.ts"), "utf8")).not.toContain("papier");
  });
});

describe("F16-AC23 — Langue de la classe", () => {
  const avant = { ...process.env };
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "http://127.0.0.1:54321";
    process.env.NEXT_PUBLIC_SUPABASE_CLE_PUBLIABLE = "cle-publiable-d-essai";
    process.env.LANGUES_OUVERTES = "1";
  });
  afterEach(() => {
    process.env = { ...avant };
  });
  const page = async (url: string, cookie?: string) => {
    const r = await proxy(new NextRequest(url, { headers: cookie ? { cookie } : {} }));
    const cible = r.headers.get("x-middleware-rewrite");
    return { page: cible ? new URL(cible).pathname : null, renvoi: r.headers.get("location") && new URL(r.headers.get("location")!).pathname, statut: r.status };
  };

  it("étant donné un poste ouvert sur une classe, ses pages sont dans la langue de la classe, sur l'un ou l'autre domaine", async () => {
    expect((await page("https://iletaituneclasse.com/travail", "langue-classe=de")).page).toBe("/de/travail");
    expect((await page("https://onceuponaclassroom.com/classe/qui", "langue-classe=fr")).page).toBe("/fr/classe/qui");
    expect((await page("https://onceuponaclassroom.com/travail/scene/1", "langue-classe=it")).page).toBe("/it/travail/scene/1");
    expect((await page("https://iletaituneclasse.com/travail")).page).toBe("/fr/travail");
    expect((await page("https://iletaituneclasse.com/travail", "langue-classe=klingon")).page).toBe("/fr/travail");
  });

  it("l'entrée garde la langue de son adresse ; sur le domaine des langues, /classe rouvre celle de la dernière classe du poste", async () => {
    expect((await page("https://onceuponaclassroom.com/de/klasse", "langue-classe=it")).page).toBe("/de/classe");
    expect((await page("https://iletaituneclasse.com/classe", "langue-classe=de")).page).toBe("/fr/classe");
    expect(await page("https://onceuponaclassroom.com/classe", "langue-classe=de")).toMatchObject({ renvoi: "/de/klasse", statut: 307 });
    expect(await page("https://onceuponaclassroom.com/classe")).toMatchObject({ renvoi: "/class", statut: 307 });
  });

  it("le lien de lecture des familles ne suit pas la classe du poste", async () => {
    expect((await page("https://iletaituneclasse.com/lire/abc", "langue-classe=de")).page).toBe("/fr/lire/abc");
  });

  it("chaque texte des écrans des élèves existe dans les cinq langues", () => {
    for (const espace of ["eleves", "eleveScene"] as const) {
      expect(ESPACES_DES_ELEVES).toContain(espace);
      for (const langue of LANGUES) expect(Object.keys(CATALOGUES[langue][espace])).toEqual(Object.keys(CATALOGUES.fr[espace]));
    }
  });

  it("le mot de la classe ne se dit pas deux fois : « Klasse 4b », et non « Klasse Klasse 4b »", () => {
    expect(nomApresLeMot("Klasse 4b", "de")).toBe("4b");
    expect(nomApresLeMot("4b", "de")).toBe("4b");
    expect(nomApresLeMot("Klassenzimmer", "de")).toBe("Klassenzimmer");
    expect(nomApresLeMot("Classe de CM1", "fr")).toBe("Classe de CM1");
  });

  it("l'anglais dit « improve » pour une reprise, « revise » voulant dire réviser pour un contrôle", () => {
    expect(JSON.stringify(CATALOGUES.en)).not.toMatch(/\brevis(e|ed|ing|ion)\b/i);
    expect(CATALOGUES.en.metier.etats.reprendre).toBe("To improve");
  });

  it("une préposition se soude à l'article du nom de l'enseignant, en italien et en espagnol", () => {
    expect(souder("it", "Invia a la maestra Rossi")).toBe("Invia alla maestra Rossi");
    expect(souder("it", "Osservazione di il maestro Bruno")).toBe("Osservazione del maestro Bruno");
    expect(souder("it", "Approvata da l’insegnante Greco")).toBe("Approvata dall’insegnante Greco");
    expect(souder("it", "chiedi a maestra Rossi")).toBe("chiedi a maestra Rossi");
    expect(souder("es", "Comentario de el maestro Pérez")).toBe("Comentario del maestro Pérez");
    expect(souder("es", "Entregar a la maestra López")).toBe("Entregar a la maestra López");
    expect(souder("fr", "Remettre à Mme Laurent")).toBe("Remettre à Mme Laurent");
  });

  it("l'affiche et les étiquettes se lisent dans la langue de la classe, l'adulte gardant la sienne autour", () => {
    const feuilles = createTranslator({ locale: "de", messages: { affiche: { feuilles: CATALOGUES.de.affiche.feuilles } }, namespace: "affiche.feuilles" });
    expect(feuilles("tonCode")).not.toBe(CATALOGUES.fr.affiche.feuilles.tonCode);
    expect(feuilles("tonCode")).toMatch(/dein/i);
  });
});

describe("F16-AC24 — Fuseau proposé", () => {
  it("le fuseau du navigateur est proposé s'il est connu ; la liste le montre en tête s'il n'y est pas", () => {
    expect(fuseauValide(fuseauDuNavigateur())).toBe(true);
    for (const f of FUSEAUX_OFFERTS) expect(fuseauValide(f)).toBe(true);
    expect(new Set(FUSEAUX_OFFERTS).size).toBe(FUSEAUX_OFFERTS.length);
    expect(fuseauxDuChoix("Europe/London")).toBe(FUSEAUX_OFFERTS);
    expect(fuseauxDuChoix("Asia/Tokyo")[0]).toBe("Asia/Tokyo");
    for (const faux of ["Mars/Olympus", "", null, "Europe/Paris'; drop"]) expect(fuseauValide(faux)).toBe(false);
  });

  it("une ville et son décalage départagent deux fuseaux", () => {
    expect(villeDuFuseau("America/Argentina/Buenos_Aires")).toBe("Buenos Aires");
    expect(villeDuFuseau("Europe/Rome", "it")).toBe("Roma");
    expect(villeDuFuseau("Europe/London", "fr")).toBe("Londres");
    expect(decalageDuFuseau("Europe/Paris", new Date("2026-12-01T12:00:00Z"))).toBe("UTC+1");
    expect(decalageDuFuseau("America/Santiago", new Date("2026-12-01T12:00:00Z"))).toBe("UTC−3");
    expect(decalageDuFuseau("Europe/London", new Date("2026-12-01T12:00:00Z"))).toBe("UTC+0");
  });

  it("les horaires et les dates se lisent à l'heure de la classe", () => {
    const plage = [{ jours: [1], de: "08:30", a: "16:30" }];
    const lundi = new Date("2026-10-12T15:00:00Z"); // 16 h à Londres, 17 h à Paris
    expect(travailOuvert(true, plage, lundi, "Europe/London")).toBe(true);
    expect(travailOuvert(true, plage, lundi, "Europe/Paris")).toBe(false);
    expect(finDePlage(true, plage, lundi, "Europe/London")).toBe("16:30");
    expect(heureEnMots("en", lundi, "Europe/London")).toBe("16:00");
    expect(jourCourt("es", "2026-10-13T03:00:00Z", "America/Mexico_City")).toBe("12 de octubre");
    // Un jour sans heure ne change de date dans aucun fuseau
    for (const f of ["Pacific/Auckland", "Pacific/Tahiti", "Europe/Paris"]) expect(formaterDate("fr", "2026-10-06", { day: "numeric" }, f)).toBe("6");
  });
});

describe("F16-AC25 — Année de l'hémisphère sud", () => {
  it("étant donné une classe au fuseau America/Santiago créée en février 2027, l'année proposée est « 2027 »", () => {
    const fevrier = new Date("2027-02-15T12:00:00Z");
    expect(libelleAnnee(anneeProposee(fevrier, "America/Santiago"), anneeCivileDuFuseau("America/Santiago"))).toBe("2027");
    expect(libelleAnnee(anneeProposee(fevrier, "Europe/Madrid"), anneeCivileDuFuseau("Europe/Madrid"))).toBe("2026-2027");
    expect(anneesOffertes(fevrier, "America/Santiago")).toEqual([2027, 2028]);
    // La rentrée de février se prépare dès novembre
    expect(anneeProposee(new Date("2026-11-28T12:00:00Z"), "Australia/Sydney")).toBe(2027);
  });

  it("l'année se lit à l'heure de la classe ; La Réunion et Tahiti gardent le calendrier français, Nouméa l'année civile", () => {
    expect(anneeProposee(new Date("2027-07-01T03:00:00Z"), "America/New_York")).toBe(2026);
    expect(anneeProposee(new Date("2027-07-01T03:00:00Z"), "Europe/Paris")).toBe(2027);
    for (const f of ["Indian/Reunion", "Indian/Mayotte", "Pacific/Tahiti", "America/Mexico_City", "America/Bogota"]) expect(anneeCivileDuFuseau(f)).toBe(false);
    for (const f of ["Pacific/Noumea", "Pacific/Auckland", "America/Argentina/Buenos_Aires", "Africa/Johannesburg", "Australia/Perth"]) expect(anneeCivileDuFuseau(f)).toBe(true);
  });
});

describe("F16-AC26 — Mots de passe", () => {
  it("étant donné la classe de la maestra Rossi, le mot de passe proposé est fait de mots italiens, sans lettre accentuée", () => {
    expect(motDePassePropose(suite([0, 1, 32]), "it")).toBe("tigre nuvola 42");
    expect(motDePassePropose(suite([0, 1, 32]), "de")).toBe("tiger wolke 42");
    expect(motDePassePropose(suite([0, 1, 32]))).toBe("tigre nuage 42");
  });

  it("chaque liste compte une centaine de mots différents, en lettres simples, sans accent ni ß", () => {
    for (const langue of LANGUES) {
      const mots = MOTS_PAR_LANGUE[langue];
      expect(mots.length).toBeGreaterThanOrEqual(100);
      expect(new Set(mots).size).toBe(mots.length);
      for (const m of mots) expect(m).toMatch(/^[a-z]{3,10}$/);
    }
  });

  it("un mot de passe se vérifie contre la liste de sa classe", () => {
    expect(motDePasseDeLaListe("tigre nuvola 42", "it")).toBe(true);
    expect(motDePasseDeLaListe("tiger wolke 42", "it")).toBe(false);
    expect(motDePasseDeLaListe("tigre tigre 42", "it")).toBe(false);
    expect(motDePasseDeLaListe("tigre nuvola 7", "it")).toBe(false);
  });

  it("l'identifiant proposé ne prend plus de mot français", () => {
    const attendus: Record<Langue, string> = { fr: "classe4", en: "class4", de: "klasse4", es: "clase4", it: "classe4" };
    for (const langue of LANGUES) {
      expect(identifiantPourClasse("4", langue)).toBe(attendus[langue]);
      const autre = autreIdentifiant("year4", suite([1]), langue);
      expect(autre).toBe(`year4${MOTS_PAR_LANGUE[langue][1]}`);
      expect(identifiantValide(autre)).toBe(true);
      expect(identifiantConvient(autre, "Year 4", langue)).toBe(true);
    }
  });
});

describe("F16-AC27 — Deux colonnes collées", () => {
  it("étant donné « María José⇥García López », le prénom est « María José » et le nom « García López »", () => {
    expect(lireLigne("María José\tGarcía López")).toEqual({ prenom: "María José", nom: "García López" });
    expect(lireLigne("María José García López")).toEqual({ prenom: "María", nom: "José García López" });
  });
});

describe("F16-AC28 — Plus aucune heure de Paris écrite en dur", () => {
  it("l'heure du site ne s'écrit qu'à un endroit du code, et dans la liste des fuseaux offerts", () => {
    const trouves: string[] = [];
    const parcourir = (dossier: string) => {
      for (const nom of readdirSync(dossier)) {
        const chemin = join(dossier, nom);
        if (statSync(chemin).isDirectory()) parcourir(chemin);
        else if (/\.tsx?$/.test(nom) && readFileSync(chemin, "utf8").includes('"Europe/Paris"')) trouves.push(chemin.slice(racine.length + 1));
      }
    };
    parcourir(join(racine, "src"));
    expect(trouves.sort()).toEqual(["src/domaine/fuseaux.ts", "src/langues/formats.ts"]);
  });
});
