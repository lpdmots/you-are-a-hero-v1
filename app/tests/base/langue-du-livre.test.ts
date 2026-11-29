import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it, vi } from "vitest";

// Le contenu du livre se lit une fois par demande du serveur : sans React, chaque lecture est neuve
vi.mock("react", async (importer) => ({ ...(await importer<typeof import("react")>()), cache: (f: unknown) => f }));

import { contenuDuLivre, livreDuContenu } from "@/serveur/livre/contenu";
import { ajouterAuPlan, lireChoix } from "@/serveur/chemins";
import { livreALirePourLAdulte } from "@/serveur/lecture";
import { composerLInstantane, instantaneDuLivre } from "@/serveur/livre/livre";
import { LANGUES_DU_LIVRE } from "@/langues/livre/langues";
import { texteSimple } from "@/domaine/pages";
import {
  attribuer, creerClasse, creerEnseignant, creerPartie, creerProjet, creerScene, enseignantDe, inscrire, nettoyer, posteDe, sql, type Adulte,
} from "./outils";

/** La langue du livre (F16.1, migration `langue_du_livre`). */

afterAll(nettoyer);

const p = (t: string) => ({ type: "p", id: randomUUID(), children: [{ text: t }] });
const choix = (libelle: string, cible: string | null) => ({ type: "choix", id: randomUUID(), auto: true, libelle, construction: "neutre", cible, children: [{ text: "" }] });
async function ecrire(a: Adulte, scene: string, texte: unknown[]) {
  const { error } = await a.base.rpc("enregistrer_texte", { p_scene: scene, p_version: 0, p_texte: texte });
  if (error) throw new Error(error.message);
}
const regler = (a: Adulte, projet: string, langue: string) => a.base.from("projets").update({ langue }).eq("id", projet);

/** Un départ, une fin, un choix de l'un à l'autre, dans la langue dite. */
async function livre(a: Adulte, langue: string, libelle: string, classe: string | null = null) {
  const projet = await creerProjet(a, classe ? "classe" : "personnel", "choix", "Das Tor", classe);
  expect((await regler(a, projet.id, langue)).error).toBeNull();
  const { chapitreId } = await creerPartie(a, projet.id, "Der Wald", "Der Anfang");
  const [depart, fin] = [await creerScene(a.base, chapitreId), await creerScene(a.base, chapitreId)];
  const bloc = choix(libelle, fin.id);
  await ecrire(a, depart.id, [p("Es war einmal."), bloc]);
  await ecrire(a, fin.id, [p("Und so war es.")]);
  await a.base.from("scenes").update({ fin: true }).eq("id", fin.id);
  await a.base.from("projets").update({ depart_scene_id: depart.id }).eq("id", projet.id);
  return { projet: projet.id, chapitreId, depart: depart.id, fin: fin.id, bloc };
}
const phraseDe = async (a: Adulte, projet: string, scene: string): Promise<string> => {
  const lu = await livreALirePourLAdulte(enseignantDe(a), projet);
  const bloc = lu!.livre.passages[scene].blocs.find((b) => b.type === "choix");
  return bloc?.type === "choix" ? bloc.morceaux.map((m) => ("texte" in m ? m.texte : "renvoi" in m ? m.numero : "")).join("") : "";
};

describe("F16-AC08 — Langue du livre", () => {
  it("étant donné M. Martin, dont le compte est en français, son livre en allemand compose « Öffne die Tür » en allemand", async () => {
    const martin = await creerEnseignant("M. Martin");
    const l = await livre(martin, "de", "Öffne die Tür");
    expect((await sql<{ langue: string }>("select langue from public.enseignants where id = $1", [martin.id]))[0].langue).toBe("fr");
    expect(await phraseDe(martin, l.projet, l.depart)).toBe("Öffne die Tür: Lies weiter bei 2.");
    // Le choix ouvert depuis « Chemins » s'écrit de même
    const lu = await lireChoix(enseignantDe(martin), l.depart, l.bloc.id);
    expect(lu.ok && lu.langue).toBe("de");
  });

  it("un projet existant est en français ; une langue hors des neuf est refusée ; un autre adulte n'y change rien", async () => {
    const [martin, autre] = [await creerEnseignant("M. Martin"), await creerEnseignant()];
    const projet = await creerProjet(martin, "personnel", "choix", "Le phare", null);
    expect((await martin.base.from("projets").select("langue").eq("id", projet.id).single()).data).toEqual({ langue: "fr" });
    for (const langue of LANGUES_DU_LIVRE) expect((await regler(martin, projet.id, langue)).error, langue).toBeNull();
    for (const langue of ["en", "pt-BR", "ca", "br", "ru", ""]) expect((await regler(martin, projet.id, langue)).error, langue).not.toBeNull();
    await regler(autre, projet.id, "it");
    expect((await martin.base.from("projets").select("langue").eq("id", projet.id).single()).data).toEqual({ langue: "pl" });
  });
});

describe("F16-AC09 — Changer la langue du livre", () => {
  it("étant donné dix scènes écrites en anglais, lorsque l'adulte passe le projet en espagnol, alors les dix textes ne changent pas et un nouveau choix se compose en espagnol", async () => {
    const hughes = await creerEnseignant("Mrs Hughes");
    const l = await livre(hughes, "en-GB", "Open the door");
    for (let i = 0; i < 8; i += 1) await ecrire(hughes, (await creerScene(hughes.base, l.chapitreId)).id, [p(`Once upon a time, number ${i}.`)]);
    const textes = () => sql("select id, texte, version from public.scenes where projet_id = $1 order by id", [l.projet]);
    const avant = await textes();
    expect(avant).toHaveLength(10);
    expect(await phraseDe(hughes, l.projet, l.depart)).toBe("Open the door: turn to 2.");
    expect((await regler(hughes, l.projet, "es")).error).toBeNull();
    expect(await textes()).toEqual(avant);
    const fait = await ajouterAuPlan(enseignantDe(hughes), l.chapitreId, [], [{ de: l.fin, vers: l.depart, libelle: "Volver al principio" }]);
    expect(fait.ok).toBe(true);
    expect(await phraseDe(hughes, l.projet, l.fin)).toBe("Volver al principio: ve al 1.");
  });
});

describe("F16-AC14 — Textes du livre", () => {
  it("la marque de fin n'est plus écrite d'office : vide, elle suit la langue ; celle de l'adulte reste la sienne", async () => {
    const rossi = await creerEnseignant("la maestra Rossi");
    const l = await livre(rossi, "it", "Aprire la porta");
    expect((await rossi.base.from("preparations").select("marque_fin").eq("projet_id", l.projet).single()).data).toEqual({ marque_fin: "" });
    const marque = async () => (await livreALirePourLAdulte(enseignantDe(rossi), l.projet))!.livre.marqueFin;
    expect(await marque()).toBe("Fine");
    await regler(rossi, l.projet, "es");
    expect(await marque()).toBe("Fin");
    await rossi.base.from("preparations").update({ marque_fin: "E vissero felici" }).eq("projet_id", l.projet);
    expect(await marque()).toBe("E vissero felici");
  });

  it("les pages de présentation du livre d'une classe sont dans sa langue", async () => {
    const becker = await creerEnseignant("Frau Becker");
    const classe = await creerClasse(becker, "Klasse 4a");
    await inscrire(becker, classe.id, ["Öykü", "Anna", "Zoé"]);
    const l = await livre(becker, "de", "Die Tür öffnen", classe.id);
    const contenu = (await contenuDuLivre({ ...enseignantDe(becker), nomAffiche: "Frau Becker" }, l.projet))!;
    expect(contenu.pages.titre.ligne).toBe("Die Klasse 4a von Frau Becker");
    expect(texteSimple(contenu.pages.commentLire.texte)).toContain("Dieses Buch liest man nicht Seite für Seite.");
    const compose = livreDuContenu(contenu, []);
    expect(compose.langue).toBe("de");
    // Les prénoms dans l'ordre de l'allemand : Ö avec O
    expect(compose.presentation!.auteurs!.noms).toEqual(["Anna", "Öykü", "Zoé"]);
  });
});

describe("F16-AC23 — Langue de la classe", () => {
  it("étant donné la classe de M. Martin en français pour un livre en allemand, alors le poste de l'élève reçoit la langue du livre, dans sa scène et dans sa lecture", async () => {
    const martin = await creerEnseignant("M. Martin");
    const classe = await creerClasse(martin, "3e 2");
    const [lea] = await inscrire(martin, classe.id, ["Léa"]);
    const l = await livre(martin, "de", "Öffne die Tür", classe.id);
    await attribuer(martin, l.chapitreId, [{ eleve: lea.id }]);
    const poste = await posteDe(classe.id, lea.inscriptionId);
    const base = await poste.base();
    expect((await sql<{ langue: string }>("select langue from public.classes where id = $1", [classe.id]))[0].langue).toBe("fr");
    expect(((await base.rpc("scene_du_poste", { p_scene: l.depart })).data as { langue: string; formule: string })).toMatchObject({ langue: "de", formule: "rends" });
    expect((await base.rpc("lecture_du_poste", { p_projet: l.projet })).data).toMatchObject({ langue: "de", marque_fin: "" });
  });
});

describe("Notes de marge du PDF de travail, dans la langue de l'écran", () => {
  it("un adulte en anglais lit ses notes en anglais, dans un livre en allemand", async () => {
    const hughes = await creerEnseignant("Mrs Hughes");
    const l = await livre(hughes, "de", "Öffne die Tür");
    const e = { ...enseignantDe(hughes), langue: "en" as const };
    const instantane = (await instantaneDuLivre(e, l.projet))!;
    expect(instantane.livre.passages.flatMap((x) => x.marques.map((m) => m.texte))).toContain("To finish");
    const c = await composerLInstantane(e, instantane, true);
    expect(c.pdf.length).toBeGreaterThan(1000);
    expect(c.rapport.pages).toBeGreaterThan(0);
  });
});
