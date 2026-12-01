import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { livresDuRayon } from "@/domaine/bibliotheque-publique";
import { choisirPourLAccueil, echangerLesLivres, livresAChoisir, livresDeLAccueil } from "@/serveur/accueil";
import { livresPublies } from "@/serveur/bibliotheque-publique";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { creerClasse, creerEnseignant, creerProjet, inscrire, nettoyer, posteDe, sql, type Adulte, type ClasseEssai, type EleveEssai } from "./outils";

/**
 * La langue d'un livre publié (F16.8, lot 11, migration `langue_des_livres_publies`) : son rayon dans la bibliothèque,
 * ce que « Lire » en dit à l'élève, les deux livres de l'accueil de chaque langue.
 */

let becker: Adulte;
let klasse: ClasseEssai;
let anna: EleveEssai;
let accueilAvant: unknown;

beforeAll(async () => {
  becker = await creerEnseignant("Frau Becker");
  klasse = await creerClasse(becker, `Klasse ${randomUUID().slice(0, 4)}`);
  [anna] = await inscrire(becker, klasse.id, ["Anna"]);
  await sql("insert into public.projets (enseignant_id, organisation, recit, titre, classe_id, age_des_lecteurs) values ($1, 'classe', 'choix', 'Unser Buch', $2, '8-10')", [becker.id, klasse.id]);
  accueilAvant = (await sql<{ l: unknown }>("select livres_de_l_accueil as l from public.reglages_application"))[0]?.l ?? [];
  await sql("update public.reglages_application set livres_de_l_accueil = '[]'::jsonb");
});
afterAll(async () => {
  await sql("update public.reglages_application set livres_de_l_accueil = $1::jsonb", [JSON.stringify(accueilAvant)]);
  await nettoyer();
});

async function publie(titre: string, langue: string | null): Promise<{ projet: string; adresse: string }> {
  const projet = await creerProjet(becker, "personnel", "choix", titre);
  const adresse = `${titre.normalize("NFD").toLowerCase().replace(/[^a-z]+/g, "-")}-${randomUUID().slice(0, 6)}`;
  const version = { titre, aChoix: true, passages: [], images: {}, ...(langue ? { langue } : {}) };
  await sql(
    `insert into public.publications (projet_id, enseignant_id, adresse, version, presentation, age, empreinte, publiee_le, mise_a_jour_le)
     values ($1, $2, $3, $4::jsonb, 'Une histoire.', '8-10', repeat('a', 32), now(), now())`,
    [projet.id, becker.id, adresse, JSON.stringify(version)],
  );
  return { projet: projet.id, adresse };
}
const langueDe = async (projet: string) => (await sql<{ langue: string }>("select langue from public.publications where projet_id = $1", [projet]))[0].langue;

describe("La langue d'un livre publié (F16.8)", () => {
  it("F16-AC35 — celle que sa version a figée, le français quand elle n'en dit pas ; elle suit une mise à jour et ne s'écrit pas à la main", async () => {
    const francais = await publie("La lanterne", null);
    const allemand = await publie("Die Nebelfähre", "de");
    expect(await langueDe(francais.projet)).toBe("fr");
    expect(await langueDe(allemand.projet)).toBe("de");
    await expect(sql("update public.publications set langue = 'it' where projet_id = $1", [francais.projet])).rejects.toThrow();
    await sql("update public.publications set version = version || '{\"langue\": \"es\"}'::jsonb where projet_id = $1", [francais.projet]);
    expect(await langueDe(francais.projet)).toBe("es");
  });

  it("F16-AC35 — un livre en français n'est pas dans le rayon anglais ; « Autres langues » le montre avec sa langue", async () => {
    const francais = await publie("Le moulin", null);
    const anglais = await publie("The Mill", "en-GB");
    const tous = (await livresPublies())!;
    const rayon = livresDuRayon(tous, "en").map((l) => l.adresse);
    expect(rayon).toContain(anglais.adresse);
    expect(rayon).not.toContain(francais.adresse);
    const autres = livresDuRayon(tous, "en", true);
    expect(autres.find((l) => l.adresse === francais.adresse)?.langue).toBe("fr");
    expect(autres.some((l) => l.adresse === anglais.adresse)).toBe(false);
  });

  it("F16-AC45 — « Lire » côté élève rend la langue de chaque livre de la bibliothèque, pour mettre à part ceux d'une autre langue que la classe", async () => {
    const francais = await publie("Le phare", null);
    const allemand = await publie("Der Leuchtturm", "de");
    const { data, error } = await (await (await posteDe(klasse.id, anna.inscriptionId)).base()).rpc("bibliotheque_du_poste");
    if (error) throw new Error(error.message);
    const livres = (data ?? []) as { adresse: string; langue: LangueDuLivre }[];
    expect(livresDuRayon(livres, "de").map((l) => l.adresse)).toContain(allemand.adresse);
    expect(livresDuRayon(livres, "de").map((l) => l.adresse)).not.toContain(francais.adresse);
    expect(livresDuRayon(livres, "de", true).find((l) => l.adresse === francais.adresse)?.langue).toBe("fr");
  });

  it("F16-AC46 — deux livres sur l'accueil de chaque langue : l'allemand ne prend pas la place du français, un troisième est refusé, l'ordre se change par langue", async () => {
    const [fr1, fr2, de1, de2, de3, pt] = [await publie("Un", null), await publie("Deux", null), await publie("Eins", "de"), await publie("Zwei", "de"), await publie("Drei", "de"), await publie("Um", "pt")];
    for (const l of [fr1, de1, fr2, de2]) expect(await choisirPourLAccueil(l.projet, true)).toBe("fait");
    expect(await choisirPourLAccueil(de3.projet, true)).toBe("plein");
    // Une langue que le site ne parle pas n'a pas d'accueil
    expect(await choisirPourLAccueil(pt.projet, true)).toBe("refus");
    const adresses = async (l: "fr" | "de" | "en") => (await livresDeLAccueil(l)).map((x) => x.adresse);
    expect(await adresses("fr")).toEqual([fr1.adresse, fr2.adresse]);
    expect(await adresses("de")).toEqual([de1.adresse, de2.adresse]);
    expect(await adresses("en")).toEqual([]);
    expect(await echangerLesLivres("de")).toBe(true);
    expect(await adresses("de")).toEqual([de2.adresse, de1.adresse]);
    expect(await adresses("fr")).toEqual([fr1.adresse, fr2.adresse]);
    expect((await livresAChoisir()).find((l) => l.projet === de1.projet)).toMatchObject({ langue: "de", surLAccueil: true });
    expect(await choisirPourLAccueil(de2.projet, false)).toBe("fait");
    expect(await choisirPourLAccueil(de3.projet, true)).toBe("fait");
  });
});
