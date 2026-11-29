import { randomUUID } from "node:crypto";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";

// Chaque lecture est neuve : le projet change de langue pendant l'essai
vi.mock("react", async (importer) => ({ ...(await importer<typeof import("react")>()), cache: (f: unknown) => f }));

import type { Langue } from "@/langues/langues";
import { changerLesMots, chercherDansLaBibliotheque, imagesAcceptees } from "@/serveur/bibliotheque";
import { demanderUneConsigne } from "@/serveur/aides-de-la-scene";
import { demanderUneCorrection } from "@/serveur/correction";
import { derniereDicteeSimulee, TEXTES_SIMULES, transcrire } from "@/serveur/dictee";
import { derniereCreationSimulee } from "@/serveur/ia/demander";
import { consigne } from "@/serveur/ia/aides/consigne";
import { correction } from "@/serveur/ia/aides/correction";
import { demanderPourLEtape, entreeDeLEtape } from "@/serveur/preparation-ia";
import { promptDeLaCouverture, promptDeLImageDeScene, proposerLaDescription } from "@/serveur/images-creees";
import { promptDeLaReference } from "@/serveur/personnages";
import { creerEnseignant, creerPartie, creerProjet, creerScene, enseignantDe, nettoyer, service, sql, type Adulte } from "./outils";

/** F16, lot 5 : les aides de l'IA dans la langue du livre, contre la vraie base locale, le fournisseur simulé. */

let martin: Adulte;
let projet: string;
let scene: string;
const en = (langue: Langue) => ({ ...enseignantDe(martin), langue });

beforeAll(async () => {
  martin = await creerEnseignant("M. Martin");
  projet = (await creerProjet(martin, "personnel", "choix", "Die Laternenhüter")).id;
  await martin.base.from("projets").update({ langue: "de", heros_absent: true, consigne_ecriture: "" }).eq("id", projet);
  const { chapitreId } = await creerPartie(martin, projet, "Der See", "Der alte Steg");
  scene = (await creerScene(martin.base, chapitreId)).id;
  await martin.base.from("scenes").update({ titre: "Die Glocke läutet", consigne: "Nia hört die Glocke.", idee_image: "Nebel über dem Steg" }).eq("id", scene);
  await martin.base.rpc("enregistrer_texte", { p_scene: scene, p_version: 0, p_texte: [{ type: "p", id: randomUUID(), children: [{ text: "Nia gehte zum Steg." }] }] });
});
afterAll(async () => {
  await sql("delete from public.bibliotheque where chemin like 'essai-langues/%'");
  await nettoyer();
});
afterEach(() => vi.restoreAllMocks());

describe("F16-AC18 — les réponses dans la langue du livre", () => {
  it("étant donné le projet en allemand de M. Martin, dont le compte est en français, « ✦ Formuler » rend une consigne allemande", async () => {
    const simuler = vi.spyOn(consigne, "simuler");
    const r = await demanderUneConsigne(enseignantDe(martin), scene);
    const entree = simuler.mock.calls[0][0] as Parameters<typeof consigne.systeme>[0];
    expect(entree.histoire.langue).toBe("de");
    expect(consigne.systeme(entree)).toContain("German (Germany)");
    expect(r.ok && r.consigne).toContain("spürbar machen");
  });

  it("dans un projet de classe, la liste de vérification est en allemand aussi", async () => {
    const classe = await creerProjet(martin, "classe", "choix", "Das Moor");
    await martin.base.from("projets").update({ langue: "de" }).eq("id", classe.id);
    const { chapitreId } = await creerPartie(martin, classe.id, "Der See", "Der Steg");
    const s = await creerScene(martin.base, chapitreId);
    const r = await demanderUneConsigne(enseignantDe(martin), s.id);
    expect(r.ok && r.liste).toEqual(["Den Ort beschreiben.", "Zeigen, was dein Held fühlt."]);
  });

  it("le guidage d'une étape part dans la langue du livre ; en catalan, que l'outil ne parle pas, en anglais ; en français, celui d'avant", async () => {
    const allemand = await entreeDeLEtape(enseignantDe(martin), projet, "univers");
    expect(allemand!.question).not.toMatch(/histoire|monde/);
    const r = await demanderPourLEtape(enseignantDe(martin), projet, "univers", "questions");
    expect(r.ok && r.sorte === "questions" && r.elements[0]).toBe("Was macht ihn anders als die anderen?");
    await martin.base.from("projets").update({ langue: "ca" }).eq("id", projet);
    const catalan = await entreeDeLEtape(enseignantDe(martin), projet, "univers");
    expect(catalan!.question).not.toBe(allemand!.question);
    expect(catalan!.question).toMatch(/\b(where|what|world|story)\b/i);
    await martin.base.from("projets").update({ langue: "fr" }).eq("id", projet);
    expect((await entreeDeLEtape(enseignantDe(martin), projet, "univers"))!.questions).toContain("Quelle ambiance veut-on créer ?");
    await martin.base.from("projets").update({ langue: "de" }).eq("id", projet);
  });
});

describe("F16-AC22 — sans « en France »", () => {
  it("la correction d'un livre allemand part avec les règles allemandes, et corrige", async () => {
    const simuler = vi.spyOn(correction, "simuler");
    const r = await demanderUneCorrection(enseignantDe(martin), scene, 1, 1, null);
    const entree = simuler.mock.calls[0][0] as Parameters<typeof correction.systeme>[0];
    expect(`${correction.systeme(entree)}${correction.message(entree)}`).not.toMatch(/France|typographie|Tu corriges/);
    expect(r.ok && r.propositions[0].apres).toBe("Nia ging zum Steg.");
  });
});

describe("Les prompts d'image, dans la langue de l'adulte (F16.5)", () => {
  it("le même livre allemand : le prompt de M. Martin est en français, celui d'une Allemande en allemand", async () => {
    const d = { cadrage: "3:2" as const, badges: [] };
    const fr = await promptDeLImageDeScene(en("fr"), scene, d);
    expect(fr.ok && fr.prompt).toMatch(/^Illustration d'une scène de livre pour enfants/);
    const de = await promptDeLImageDeScene(en("de"), scene, d);
    expect(de.ok && de.prompt).toMatch(/^Illustration einer Szene aus einem Kinderbuch, Illustration im Querformat 3:2\.\nWas das Bild zeigt: Nebel über dem Steg\n/);
    const propose = await proposerLaDescription(en("fr"), scene, d);
    expect(propose.ok && propose.description).toContain("dans une lumière de fin de journée");
    const vorschlag = await proposerLaDescription(en("de"), scene, d);
    expect(vorschlag.ok && vorschlag.description).toContain("im Licht des späten Tages");
  });

  it("la couverture et le portrait aussi, les textes de la couverture restant ceux du livre", async () => {
    await martin.base.from("projets").update({ idee_couverture: "Nebel über dem See", couverture_cases: { titre: true } }).eq("id", projet);
    const it = await promptDeLaCouverture(en("it"), projet);
    expect(it.ok && it.prompt).toMatch(/^Illustrazione di copertina di un libro per bambini/);
    expect(it.ok && it.prompt).toContain("- «Die Laternenhüter»");
    const { data: p } = await martin.base.from("personnages").insert({ projet_id: projet, enseignant_id: martin.id, nom: "Nia", heros: false, description: "", fiche: "Zehn Jahre, gelbe Jacke." }).select("id").single();
    const es = await promptDeLaReference(en("es"), "personnage", p!.id as string);
    expect(es.ok && es.prompt).toContain("Aspecto: Zehn Jahre, gelbe Jacke.");
    expect(derniereCreationSimulee).toBeTypeOf("function");
  });
});

describe("La dictée (F16.5)", () => {
  const son = new Blob([new Uint8Array(2000)], { type: "audio/webm" });

  it("dans un projet, la langue du livre ; ailleurs, celle de l'adulte ; le projet d'un autre ne compte pas", async () => {
    expect(await transcrire(enseignantDe(martin), { audio: son, projet })).toEqual({ ok: true, texte: TEXTES_SIMULES.de });
    expect(derniereDicteeSimulee()?.code).toBe("de");
    expect(await transcrire(en("es"), { audio: son, projet: null })).toEqual({ ok: true, texte: TEXTES_SIMULES.es });
    expect(derniereDicteeSimulee()?.code).toBe("es");
    await transcrire(en("en"), { audio: son, projet: null });
    expect(derniereDicteeSimulee()?.code).toBe("en");
    const autre = await creerEnseignant();
    await transcrire(enseignantDe(autre), { audio: son, projet });
    expect(derniereDicteeSimulee()?.code).toBe("fr");
  });

  it("dans un livre breton, qu'ElevenLabs ne reconnaît pas, rien ne part", async () => {
    const avant = await sql("select 1 from public.dictees where enseignant_id = $1", [martin.id]);
    await martin.base.from("projets").update({ langue: "br" }).eq("id", projet);
    expect(await transcrire(enseignantDe(martin), { audio: son, projet })).toEqual({ ok: false, refus: "echec" });
    await martin.base.from("projets").update({ langue: "de" }).eq("id", projet);
    expect(await sql("select 1 from public.dictees where enseignant_id = $1", [martin.id])).toHaveLength(avant.length);
  });
});

describe("Les mots-clés de la bibliothèque, en cinq langues (F16.5, migration `mots_cles_des_images`)", () => {
  it("une image se trouve par un mot allemand, espagnol ou italien, sans accents ni majuscules ; ses mots se retouchent langue par langue", async () => {
    const id = randomUUID();
    const { error } = await service().from("bibliotheque").insert({
      id, image_source: randomUUID(), etat: "acceptee", chemin: `essai-langues/${id}.jpg`, chemin_vignette: `essai-langues/${id}-v.jpg`, format: "jpeg", largeur: 10, hauteur: 10,
      mots: ["forêt-essai"], mots_en: ["trialforest"], mots_de: ["Prüfwald"], mots_es: ["bosquecíllo"], mots_it: ["boschetto-prova"],
    });
    expect(error).toBeNull();
    const trouve = async (mot: string) => (await chercherDansLaBibliotheque(enseignantDe(martin), mot)).some((i) => i.id === id);
    for (const mot of ["foret-essai", "TRIALFOREST", "prufwald", "Bosquecillo", "boschetto"]) expect(await trouve(mot), mot).toBe(true);
    expect(await changerLesMots(id, { fr: "Forêt-essai", en: "", de: "Prüfwald, Nebel, Nebel", es: "Niebla", it: "" })).toBe(true);
    expect((await imagesAcceptees()).find((i) => i.id === id)?.mots).toEqual({ fr: ["forêt-essai"], en: [], de: ["Prüfwald", "Nebel"], es: ["niebla"], it: [] });
    expect(await trouve("boschetto")).toBe(false);
  });

  it("vingt mots au plus par langue ; l'adulte lit, sans écrire", async () => {
    const { error } = await service().from("bibliotheque").insert({
      image_source: randomUUID(), etat: "refusee", mots_de: Array.from({ length: 21 }, (_, i) => `Wort${i}`),
    });
    expect(error?.message).toContain("mots_de");
    const { error: droits } = await martin.base.from("bibliotheque").update({ mots_de: ["x"] }).eq("etat", "acceptee");
    expect(droits).not.toBeNull();
  });
});
