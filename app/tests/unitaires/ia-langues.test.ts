import { describe, expect, it, vi } from "vitest";
import { AGES, AIDES_TEXTE } from "@/domaine/aides-ia";
import { CODES_DE_DICTEE, raccorder, seDicte } from "@/domaine/dictee";
import { formatDeLaCouverture } from "@/domaine/couverture";
import { badgesDOffice, CADRAGES, nommeDans, promptDeCouverture, promptDeLObjet, promptDeLaScene, promptDuPortrait, promptDuReperage, STYLES, type Candidat } from "@/domaine/illustration";
import { LANGUES, type Langue } from "@/langues/langues";
import { LANGUES_DU_LIVRE, LANGUES_SANS_AIDES, aidesOuvertes, type LangueDuLivre } from "@/langues/livre/langues";
import { TEXTES_DES_PROMPTS } from "@/langues/prompts-images";
import { AIDES } from "@/serveur/ia/aides";
import { consigne, elementDeListe } from "@/serveur/ia/aides/consigne";
import { correction } from "@/serveur/ia/aides/correction";
import { ecriture } from "@/serveur/ia/aides/ecriture";
import { descriptionImage, ficheVisuelle, langueDesImages, personnages } from "@/serveur/ia/aides/images";
import { motsCles, traductionDesMots } from "@/serveur/ia/aides/mots-cles";
import { parties } from "@/serveur/ia/aides/plan";
import { relecture } from "@/serveur/ia/aides/relecture";
import { FICHES, contientUnRenvoi, estLeLecteur, exemplesDe, sansEtiquette } from "@/serveur/ia/langues";
import { LANGUES_AU_GRAND_MODELE, MODELE_DES_AIDES, modeleDe } from "@/serveur/ia/modeles";
import { JEU_DES_LANGUES, LANGUES_DU_JEU } from "../../scripts/essai-ia/langues";
import { JEU_D_ESSAI } from "../../scripts/essai-ia/jeu";

/** F16, lot 5 : les aides de l'IA dans chaque langue, sans fournisseur ni base (F16.5). */

const autres = LANGUES_DU_LIVRE.filter((l) => l !== "fr");
const enLangue = (langue: LangueDuLivre) => ({ titre: "X", mode: "classe" as const, recit: "choix" as const, age: "8-10" as const, langue });
/** Les aides qui parlent d'un projet, à l'adulte du projet : ni la relecture, au porteur, ni les mots-clés, sans projet */
const DU_PROJET = AIDES_TEXTE.filter((a) => a !== "relecture" && a !== "mots-cles");
const FRANCE = /france|fran[cç]ais|typographie/i;

describe("F16-AC18 — la langue des réponses", () => {
  it("dans un projet en allemand, la consigne et sa liste se demandent, se lisent et se simulent en allemand", () => {
    const e = JEU_DES_LANGUES.find((c) => c.id === "de-consigne")!.entree;
    expect(consigne.systeme(e)).toContain("Everything you write in your answer is in German (Germany)");
    expect(consigne.systeme(e)).toContain("„du“");
    expect(consigne.systeme(e)).toContain("Den Wächter beschreiben.");
    expect(consigne.message(e)).toMatch(/checklist, in German \(Germany\)\.$/);
    const lue = consigne.lire({ consigne: "Nia steht am Steg. Erzähle, was sie sieht.", liste: ["– über den Nebel schreiben", "Nias Angst zeigen."] }, e);
    expect(lue).toEqual({ texte: "Nia steht am Steg. Erzähle, was sie sieht.", liste: ["Über den Nebel schreiben.", "Nias Angst zeigen."] });
    expect(consigne.lire(consigne.simuler(e), e)?.liste).toEqual(["Den Ort beschreiben.", "Zeigen, was dein Held fühlt."]);
  });

  it("le séparateur « Décris : » ne se coupe qu'en français ; un mot allemand qui lui ressemble reste", () => {
    const liste = ["Den Ort beschreiben.", "Nia zeigen."];
    expect(consigne.lire({ consigne: "Raconte.\nDécris :\n– le pont.", liste }, { histoire: enLangue("fr"), indication: "", voisines: [] })?.texte).toBe("Raconte.");
    expect(consigne.lire({ consigne: "Raconte.\nDécris : le pont.", liste }, { histoire: enLangue("de"), indication: "", voisines: [] })?.texte).toBe("Raconte.\nDécris : le pont.");
    expect(elementDeListe("über den Steg", "de")).toBe("Über den Steg.");
  });

  it("chaque aide du projet dit la langue de ses réponses, dans les treize langues hors du français", () => {
    for (const cas of JEU_DES_LANGUES) {
      if (!cas.entree.histoire || cas.aide === "relecture") continue;
      const def = AIDES[cas.aide];
      const reponse = cas.entree.adulte ? langueDesImages(cas.entree) : (cas.entree.histoire.langue as LangueDuLivre);
      expect(def.systeme(cas.entree), cas.id).toContain(FICHES[reponse].nom);
      if (cas.aide !== "correction") expect(def.message(cas.entree), cas.id).toContain(`in ${FICHES[reponse].nom}`);
    }
    expect(new Set(LANGUES_DU_JEU)).toEqual(new Set(autres));
  });

  it("la fiche visuelle et la description d'une image sont dans la langue de l'adulte, qui lit et copie le prompt", () => {
    const martin = JEU_DES_LANGUES.find((c) => c.id === "de-image-fr")!.entree;
    expect(descriptionImage.systeme(martin)).toContain("The book is written in German (Germany), but the adult reads French");
    expect(descriptionImage.message(martin)).toMatch(/in French\.$/);
    expect(FICHES.fr.ecriture).not.toMatch(FRANCE);
    expect(descriptionImage.lire(descriptionImage.simuler({ ...martin, idee: "" }), martin)?.description).toMatch(/^Un quai/);
    // Une enseignante allemande d'un livre français : la rédaction française ne sert pas
    const becker = { histoire: enLangue("fr"), adulte: "de" as const, sorte: "personnage" as const, nom: "Lou", description: "dix ans" };
    expect(ficheVisuelle.systeme(becker)).toContain("The book is written in French, but the adult reads German");
    expect(ficheVisuelle.lire(ficheVisuelle.simuler(becker), becker)?.fiche).toMatch(/^Etwa zehn Jahre/);
    expect(langueDesImages({ histoire: enLangue("it"), adulte: "en" })).toBe("en-GB");
  });

  it("le rapport d'une relecture reste en français, au porteur ; la phrase se recopie dans la langue du livre", () => {
    const e = JEU_DES_LANGUES.find((c) => c.id === "de-relecture")!.entree;
    expect(relecture.message(e)).toContain("Il est écrit en allemand : recopie chaque phrase en cause dans cette langue, et rédige ton explication en français.");
    expect(relecture.message({ ...e, histoire: enLangue("fr") })).not.toContain("Il est écrit en");
  });
});

describe("F16-AC19, AC20 — la correction garde la variante de celui qui écrit", () => {
  const de = (langue: LangueDuLivre, texte: string) => ({ histoire: enLangue(langue), degre: 2 as const, paragraphes: [texte], consigne: null, nomsPropres: [] });

  it("F16-AC19 — en espagnol, « computadora » et le voseo ne se corrigent pas ; la correction simulée ne change pas le mot", () => {
    const e = de("es", "Lou encendió la computadora y vio el árbol.");
    expect(correction.systeme(e)).toContain("“computadora”");
    expect(correction.systeme(e)).toContain("None of them is ever changed into the Spanish of Spain");
    expect(correction.lire(correction.simuler(e), e)?.paragraphes).toEqual(["Lou encendió la computadora y vio el árbol."]);
  });

  it("F16-AC20 — « color » reste en English (US), « colour » en English (UK)", () => {
    const us = de("en-US", "The gray mist had no color.");
    const uk = de("en-GB", "The grey mist had no colour.");
    expect(correction.systeme(us)).toContain("American spelling and vocabulary are right here: “color”");
    expect(correction.systeme(uk)).toContain("British spelling and vocabulary are right here: “colour”");
    expect(correction.lire(correction.simuler(us), us)?.paragraphes).toEqual(us.paragraphes);
    expect(correction.lire(correction.simuler(uk), uk)?.paragraphes).toEqual(uk.paragraphes);
  });

  it("chaque langue complète a ses règles ; une langue du second rang, les règles communes et la prudence devant un mot régional", () => {
    const regles: [LangueDuLivre, string][] = [["de", "every noun"], ["de", "das/dass"], ["es", "haber/a ver"], ["it", "a/ha"], ["en-GB", "their/there/they're"]];
    for (const [l, mot] of regles) expect(correction.systeme({ ...de(l, "x"), degre: 1 }), l).toContain(mot);
    for (const l of ["pt", "nl", "pl", "ca", "br", "oc", "eu", "co"] as const) {
      expect(FICHES[l].correction, l).toBeNull();
      expect(correction.systeme(de(l, "x")), l).toContain("A regional or dialectal word or form is not an error. If you are not sure that a word is wrong, leave it as it is.");
    }
    // Au degré 1, aucun signe ne s'ajoute, même la virgule qu'exige l'allemand
    expect(correction.systeme({ ...de("de", "x"), degre: 1 })).toContain("not even one that the grammar of the language requires");
  });

  it("la correction simulée corrige une faute de chaque langue de l'outil", () => {
    const paires: [LangueDuLivre, string, string][] = [["en-GB", "Nia runned", "Nia ran."], ["de", "Nia gehte", "Nia ging."], ["es", "el arbol", "El árbol."], ["it", "l'aqua", "L'acqua."]];
    for (const [l, faute, juste] of paires) expect(correction.lire(correction.simuler(de(l, faute)), de(l, faute))?.paragraphes, l).toEqual([juste]);
  });
});

describe("F16-AC22 — sans « en France »", () => {
  it("dans un projet d'une autre langue, aucun prompt ne parle de la France ni de typographie française, ni n'a de consigne en français", () => {
    for (const cas of JEU_DES_LANGUES) {
      if (cas.id === "de-image-fr" || !cas.entree.histoire || cas.aide === "relecture") continue;
      const def = AIDES[cas.aide];
      for (const age of AGES)
        for (const mode of ["classe", "personnel"] as const)
          for (const recit of ["choix", "classique"] as const) {
            const e = { ...cas.entree, histoire: { ...cas.entree.histoire, age, mode, recit } };
            const parti = `${def.systeme(e)}\n${def.message(e)}`;
            expect(parti, `${cas.id} ${age} ${mode} ${recit}`).not.toMatch(FRANCE);
            // Le cadre français, ses blocs et ses mots : rien n'en reste
            expect(parti, cas.id).not.toMatch(/Tu aides|l'élève|enseignant|consigne :|<consigne>|<paragraphes>|<orientation>|Propose (?:dix|trois|deux|une|la|le|les) |Écris|Décris/);
          }
    }
  });

  it("toutes les aides d'un projet s'écrivent dans les treize autres langues, avec les cas du jeu français passés dans la langue", () => {
    for (const langue of autres)
      for (const cas of JEU_D_ESSAI) {
        if (!(DU_PROJET as readonly string[]).includes(cas.aide)) continue;
        const e = { ...cas.entree, histoire: { ...cas.entree.histoire, langue } };
        expect(AIDES[cas.aide].systeme(e), `${cas.id} ${langue}`).not.toMatch(FRANCE);
        expect(AIDES[cas.aide].systeme(e), `${cas.id} ${langue}`).toContain(FICHES[langue].nom);
      }
  });

  it("un livre italien d'une adulte francophone : le prompt d'image ne parle pas de la France", () => {
    const e = { histoire: enLangue("it"), adulte: "fr" as const, pour: "scene" as const, idee: "", paragraphes: ["La nebbia."], cadrage: "3:2" as const, herosAbsent: true, badges: [] };
    expect(`${descriptionImage.systeme(e)}\n${descriptionImage.message(e)}`).not.toMatch(/France|typographie|en français/i);
  });
});

describe("Les réponses simulées, dans chaque langue (F16.5)", () => {
  it("la réponse simulée de chaque cas passe sa propre lecture", () => {
    for (const cas of JEU_DES_LANGUES) expect(AIDES[cas.aide].lire(AIDES[cas.aide].simuler(cas.entree), cas.entree), cas.id).not.toBeNull();
  });

  it("aucune ne reste en français ; le second rang reçoit l'anglais", () => {
    for (const cas of JEU_DES_LANGUES) {
      if (cas.aide === "mots-cles" || cas.aide === "relecture" || cas.id === "de-image-fr") continue;
      expect(JSON.stringify(AIDES[cas.aide].simuler(cas.entree)), cas.id).not.toMatch(/brume|lieu|Raconte|Décrire|Idée|héros|lecteur|chemin|Nouvelle/);
    }
    const ca = { histoire: enLangue("ca"), consigne: "", voisines: [], avant: [], cible: 30 };
    expect((ecriture.simuler(ca) as { paragraphes: string[] }).paragraphes.join(" ")).toContain("The mist slid softly");
  });
});

describe("Les validations suivent la langue du livre (F16.5)", () => {
  it("une phrase de choix recopiée dans le récit se reconnaît dans chaque langue, et pas un nombre ordinaire", () => {
    const oui: [LangueDuLivre, string][] = [
      ["fr", "Rends-toi au 12."], ["en-GB", "If you are brave, turn to 12."], ["en-US", "Go to 7."], ["de", "Lies weiter bei 12."], ["es", "Ve al 12."], ["it", "Vai al 12."],
      ["ca", "Ves al 12."], ["nl", "Ga naar 12."], ["pl", "Idź do fragmentu 12."], ["pt", "Vai para o 12."], ["eu", "Joan 12. atalera."], ["br", "Kae d’an niverenn 12."], ["oc", "Vai al numèro 12."], ["co", "Vai à u numeru 12."], ["de", "→ 12"],
    ];
    for (const [l, t] of oui) expect(contientUnRenvoi(t, l), `${l} : ${t}`).toBe(true);
    const non: [LangueDuLivre, string][] = [["en-GB", "They had to go to 12 houses before dark."], ["de", "Sie ging zu 3 Booten."], ["es", "Nia ve al pájaro."], ["it", "Vai al porto!"]];
    for (const [l, t] of non) expect(contientUnRenvoi(t, l), `${l} : ${t}`).toBe(false);
    expect(ecriture.lire({ paragraphes: ["Nia wartete. Lies weiter bei 12."] }, { histoire: enLangue("de"), consigne: "", voisines: [], avant: [], cible: 50 })).toBeNull();
  });

  it("« Teil 3: Das Moor » perd son étiquette, « Parte 2: … » aussi", () => {
    expect(sansEtiquette("Partie 3 : Le marais", "fr")).toBe("Le marais");
    expect(sansEtiquette("Teil 3: Das Moor", "de")).toBe("Das Moor");
    expect(sansEtiquette("Capítulo 1: El pantano", "es")).toBe("El pantano");
    expect(sansEtiquette("Rozdział 2: Bagno", "pl")).toBe("Bagno");
    expect(sansEtiquette("Parting Waters", "en-GB")).toBe("Parting Waters");
    const e = { histoire: enLangue("it"), carnet: {}, plan: [], dejaMontres: [] };
    const trois = ["Parte 1: Il bosco", "Il lago", "La torre"].map((partie) => ({ partie, chapitre: "Capitolo 1: L'arrivo", resume: "Un luogo." }));
    expect(parties.lire({ ensembles: trois }, e)?.ensembles[0]).toMatchObject({ partie: "Il bosco", chapitre: "L'arrivo" });
  });

  it("le lecteur n'est pas un personnage : « du », « the reader », « tú », « il lettore »", () => {
    for (const [l, mot] of [["de", "Du"], ["en-GB", "the reader"], ["es", "tú"], ["it", "il lettore"], ["fr", "tu"]] as const) expect(estLeLecteur(mot, l), l).toBe(true);
    const e = { histoire: enLangue("de"), carnet: {}, idees: [], connus: [] };
    const lus = personnages.lire({ personnages: [{ nom: "Du", autres_noms: [], description: "", heros: true }, { nom: "Bram", autres_noms: ["der Fährmann"], description: "", heros: false }] }, e);
    expect(lus?.personnages.map((p) => p.nom)).toEqual(["Bram"]);
    expect(personnages.systeme(e)).toContain("Der Held");
  });

  it("une langue du second rang reçoit les exemples de l'anglais, dits tels", () => {
    expect(exemplesDe("ca")).toBe(exemplesDe("en-GB"));
    const e = { histoire: enLangue("ca"), indication: "x", voisines: [] };
    expect(consigne.systeme(e)).toContain("The examples given in these instructions are in English");
    expect(consigne.systeme({ ...e, histoire: enLangue("it") })).not.toContain("are in English: they show");
  });
});

describe("F16-AC21 — aides masquées", () => {
  it("l'essai du lot 5 n'en masque aucune ; une langue inscrite à la liste n'a plus d'aides, les autres restent", () => {
    expect(LANGUES_SANS_AIDES).toEqual([]);
    for (const l of LANGUES_DU_LIVRE) expect(aidesOuvertes(l), l).toBe(true);
    expect(aidesOuvertes("br", ["br"])).toBe(false);
    expect(aidesOuvertes("ca", ["br"])).toBe(true);
  });

  it("étant donné une langue jugée mauvaise, aucun ✦ dans un projet de cette langue, et le serveur refuse la demande ; ailleurs rien ne change", async () => {
    vi.resetModules();
    vi.doMock("@/langues/livre/langues", async (importer) => {
      const vrai = await importer<typeof import("@/langues/livre/langues")>();
      return { ...vrai, aidesOuvertes: (l: LangueDuLivre) => l !== "br" };
    });
    const { createElement } = await import("react");
    const { renderToStaticMarkup } = await import("react-dom/server");
    const { AidesIa, useAidesIa } = await import("@/composants/AidesIa");
    const { LangueDuProjet } = await import("@/composants/LangueDuProjet");
    const { REGLAGES_IA_HABITUELS } = await import("@/domaine/aides-ia");
    const Bouton = () => createElement("b", null, useAidesIa().proposer ? "✦" : "rien");
    const dans = (langue: LangueDuLivre | null) =>
      renderToStaticMarkup(createElement(AidesIa, { reglages: REGLAGES_IA_HABITUELS, children: langue ? createElement(LangueDuProjet, { langue, children: createElement(Bouton) }) : createElement(Bouton) }));
    expect(dans("br")).toBe("<b>rien</b>");
    expect(dans("ca")).toBe("<b>✦</b>");
    expect(dans(null)).toBe("<b>✦</b>");

    const { demanderUneAide } = await import("@/serveur/ia/demander");
    const { titre } = await import("@/serveur/ia/aides/titre");
    const r = await demanderUneAide({ id: "x", reglagesIa: REGLAGES_IA_HABITUELS, langue: "fr" }, titre, { histoire: enLangue("br"), consigne: "x", debut: null, autresTitres: [] });
    expect(r).toMatchObject({ ok: false, refus: "eteint" });
    vi.doUnmock("@/langues/livre/langues");
    vi.resetModules();
  });

  it("le breton, l'occitan, le basque et le corse passent à Opus ; les autres gardent le modèle de l'aide", () => {
    expect([...LANGUES_AU_GRAND_MODELE]).toEqual(["br", "oc", "eu", "co"]);
    expect(modeleDe("ecriture", "br")).toBe("claude-opus-5-5");
    expect(modeleDe("ecriture", "ca")).toBe(MODELE_DES_AIDES.ecriture);
    for (const a of AIDES_TEXTE) expect(modeleDe(a, "fr"), a).toBe(MODELE_DES_AIDES[a]);
    expect(modeleDe("mots-cles")).toBe(MODELE_DES_AIDES["mots-cles"]);
    // La relecture, au compte du porteur, garde le sien
    expect(modeleDe("relecture", "br")).toBe(MODELE_DES_AIDES.relecture);
  });
});

describe("Les prompts d'image, dans la langue de l'adulte (F16.5)", () => {
  const style = { style: "lumineuse" as const, autre: "" };
  const fiche = "Zehn Jahre, senfgelbe Regenjacke.";
  const langues = LANGUES.filter((l): l is Exclude<Langue, "fr"> => l !== "fr");

  it("portrait, objet, scène, repérage et couverture s'écrivent dans les quatre langues, sans un mot de français", () => {
    for (const l of langues) {
      const tous = [
        promptDuPortrait({ nom: "Lou", description: "", fiche }, style, l),
        promptDeLObjet({ nom: "Laterne", description: "", fiche }, style, l),
        ...CADRAGES.flatMap((cadrage) => [true, false].map((detouree) => promptDeLaScene({ description: "Nebel.", cadrage, retenus: [{ nom: "Lou", sorte: "personnage", fiche, reference: true }], herosAbsent: true, detouree }, style, l))),
        ...(["projet", "partie", "chapitre"] as const).map((sorte) => promptDuReperage({ sorte, titre: "Das Moor", resume: "Ein Moor.", univers: "Ein See." }, style, l)),
        promptDeCouverture({ titre: "Das Moor", description: "Ein See.", textes: ["Das Moor"], herosAbsent: true, format: formatDeLaCouverture(l) }, style, l),
        promptDeCouverture({ titre: "Das Moor", description: "Ein See.", textes: [], herosAbsent: false, format: formatDeLaCouverture(l) }, style, l),
      ];
      for (const p of tous) {
        expect(p, l).not.toMatch(/Aucun|Illustration d'|personnage|« |livre|de fonds perdus|Style : /);
        expect(p, l).toContain(TEXTES_DES_PROMPTS[l].styles.lumineuse);
      }
      // La fiche se reprend mot pour mot, quelle que soit sa langue
      expect(tous[0]).toContain(fiche);
      expect(tous[2]).toContain(`Lou: ${fiche}`);
      expect(Object.keys(TEXTES_DES_PROMPTS[l].styles).sort()).toEqual(STYLES.filter((s) => s !== "autre").sort());
    }
  });

  it("F10-AC08 — le héros absent et les textes de la couverture se disent dans la langue de l'adulte", () => {
    expect(promptDeLaScene({ description: "Nebel.", cadrage: "carre", retenus: [], herosAbsent: true }, style, "de")).toContain("Der Held, in dessen Rolle der Leser schlüpft, wird nicht gezeigt");
    expect(promptDeCouverture({ titre: "Die Laternenhüter", description: "Ein See.", textes: ["Die Laternenhüter"], herosAbsent: false, format: "A5" }, style, "de")).toContain("- „Die Laternenhüter“");
    expect(promptDeLaScene({ description: "x", cadrage: "carre", retenus: [], herosAbsent: false }, { style: "autre", autre: "linocut" }, "en")).toContain("Style: linocut.");
  });

  it("un nom se reconnaît sans l'article de sa langue : « der Laterne » nomme « Die Laterne »", () => {
    expect(nommeDans("Sie folgt der Laterne.", "Die Laterne", "de")).toBe(true);
    expect(nommeDans("She lifts her copper lantern.", "the copper lantern", "en-GB")).toBe(true);
    expect(nommeDans("Prende un'altra lanterna.", "la lanterna", "it")).toBe(true);
    expect(nommeDans("La luz del farol.", "el farol", "es")).toBe(true);
    // Le français ne change pas : l'article anglais n'y est pas un article
    expect(nommeDans("une lanterne", "the lanterne")).toBe(false);
    const c: Candidat = { id: "1", sorte: "objet", nom: "die Kupferlaterne", autresNoms: [], heros: false, fiche: "", referenceId: null };
    expect(badgesDOffice("Nia hebt seine Kupferlaterne.", "", [c], true, "de")).toEqual(["1"]);
  });
});

describe("Les mots-clés d'une image, en cinq langues (F16.5)", () => {
  it("une réponse, cinq listes ; l'allemand garde ses majuscules ; sans français ni anglais, rien", () => {
    expect(motsCles.lire({ mots: ["Forêt", "forêt"], motsEn: ["Forest"], motsDe: ["Wald", "Nebel"], motsEs: ["Bosque."], motsIt: ["bosco"] }, {} as never)).toEqual({
      fr: ["forêt"], en: ["forest"], de: ["Wald", "Nebel"], es: ["bosque"], it: ["bosco"],
    });
    expect(motsCles.lire({ mots: ["forêt"], motsEn: ["forest"] }, {} as never)).toMatchObject({ de: [], es: [], it: [] });
    expect(motsCles.lire({ mots: [], motsEn: ["forest"] }, {} as never)).toBeNull();
    const e = { fr: ["forêt"], en: ["forest"] };
    expect(traductionDesMots.lire(traductionDesMots.simuler(e), e)).toEqual({ de: ["Wald"], es: ["bosque"], it: ["bosco"] });
    expect(traductionDesMots.message(e)).toContain("forêt");
  });
});

describe("La dictée dans la langue du livre (F16.5)", () => {
  it("le code de chaque langue ; ni micro en breton, en basque ni en corse, qu'ElevenLabs ne reconnaît pas", () => {
    expect(LANGUES_DU_LIVRE.filter((l) => !seDicte(l))).toEqual(["br", "eu", "co"]);
    expect([CODES_DE_DICTEE["en-GB"], CODES_DE_DICTEE["en-US"], CODES_DE_DICTEE.de, CODES_DE_DICTEE.oc]).toEqual(["en", "en", "de", "oci"]);
  });

  it("un mot courant perd sa majuscule au milieu d'une phrase, un nom la garde ; « Sie » et « I » aussi", () => {
    expect(raccorder("Nia wartet, ", "Der Nebel kommt.", "", "de")).toBe("der Nebel kommt.");
    expect(raccorder("Nia fragt: ob ", "Sie kommen.", "", "de")).toBe("Sie kommen.");
    expect(raccorder("Then ", "The lantern went out.", "", "en-GB")).toBe("the lantern went out.");
    expect(raccorder("Then ", "I ran.", "", "en-US")).toBe("I ran.");
    expect(raccorder("Luego ", "El farol.", " se apagó", "es")).toBe("el farol");
    expect(raccorder("poi ", "La nebbia", "", "it")).toBe("la nebbia");
    expect(raccorder("Potem ", "Łódź odpłynęła.", "", "pl")).toBe("Łódź odpłynęła.");
  });

  it("une majuscule après un guillemet ouvrant ou un signe renversé ; aucune espace ajoutée avant un guillemet fermant", () => {
    expect(raccorder("Sie rief: „", "wer ist da", "“", "de")).toBe("Wer ist da");
    expect(raccorder("¿", "quién está ahí", "?", "es")).toBe("Quién está ahí");
    expect(raccorder("She said ‘", "who is there", "’", "en-GB")).toBe("Who is there");
    // En allemand, « “ » ferme : ce qui suit s'en sépare
    expect(raccorder("„Komm!“", "Sie ging.", "", "de")).toBe(" Sie ging.");
  });

  it("le français ne change pas", () => {
    expect(raccorder("Puis ", "Le dragon dort.", " dans la grotte")).toBe("le dragon dort");
  });
});
