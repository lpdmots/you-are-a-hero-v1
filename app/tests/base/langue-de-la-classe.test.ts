import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { creerClasse, creerEnseignant, creerProjet, identifier, inscrire, nettoyer, ouvrirPoste, service, sql, type Adulte, type PosteEssai } from "./outils";

/** La langue et l'heure de la classe, l'heure du compte (F16.6, migration `langue_et_fuseau_des_classes`). */

afterAll(nettoyer);

type Regles = { langue?: string; fuseau?: string; annee_civile?: boolean };

async function classeDe(adulte: Adulte, r: Regles, annee = 2026): Promise<string> {
  const id = randomUUID();
  const { error } = await adulte.base.rpc("creer_classe", {
    p_id: id, p_nom: "Classe 4", p_annee_debut: annee, p_identifiant: `essai${randomUUID().replace(/-/g, "").slice(0, 12)}`, p_mot_de_passe_chiffre: "non-lu",
    ...(r.langue ? { p_langue: r.langue } : {}), ...(r.fuseau ? { p_fuseau: r.fuseau } : {}), ...(r.annee_civile === undefined ? {} : { p_annee_civile: r.annee_civile }),
  });
  if (error) throw new Error(error.message);
  return id;
}
const ligne = async (id: string) => (await sql<{ langue: string; fuseau: string; annee_civile: boolean }>("select langue, fuseau, annee_civile from public.classes where id = $1", [id]))[0];
const etatDe = async (poste: PosteEssai) => {
  const { data } = await service().rpc("etat_poste", { p_jeton_hash: poste.jetonHash });
  return (Array.isArray(data) ? data[0] : data) as { langue: string; fuseau: string };
};

describe("F16-AC23 — Langue de la classe", () => {
  it("étant donné la classe de M. Martin réglée en français, ses élèves lisent leurs écrans en français, quelle que soit la langue du compte", async () => {
    const martin = await creerEnseignant("M. Martin");
    await martin.base.from("enseignants").update({ langue: "de" }).eq("id", martin.id);
    const classe = await classeDe(martin, { langue: "fr" });
    const [lea] = await inscrire(martin, classe, ["Léa"]);
    const poste = (await ouvrirPoste(classe))!;
    expect(await identifier(poste, lea.inscriptionId)).toBe(true);
    expect((await etatDe(poste)).langue).toBe("fr");
  });

  it("étant donné la classe de Frau Becker en allemand, lorsqu'elle passe en italien, alors un poste ouvert dit l'italien, sans se fermer", async () => {
    const becker = await creerEnseignant("Frau Becker");
    const classe = await classeDe(becker, { langue: "de", fuseau: "Europe/Berlin" });
    const poste = (await ouvrirPoste(classe))!;
    expect(await etatDe(poste)).toMatchObject({ langue: "de", fuseau: "Europe/Berlin" });
    expect((await becker.base.from("classes").update({ langue: "it", fuseau: "Europe/Rome" }).eq("id", classe)).error).toBeNull();
    expect(await etatDe(poste)).toMatchObject({ langue: "it", fuseau: "Europe/Rome" });
  });

  it("une langue hors des cinq est refusée, et une classe terminée ne change ni de langue ni d'heure", async () => {
    const becker = await creerEnseignant();
    const classe = await classeDe(becker, { langue: "de" });
    expect((await becker.base.from("classes").update({ langue: "pt" }).eq("id", classe)).error).not.toBeNull();
    await becker.base.from("classes").update({ terminee_le: new Date().toISOString() }).eq("id", classe);
    for (const change of [{ langue: "it" }, { fuseau: "Europe/Rome" }]) {
      const { error } = await becker.base.from("classes").update(change).eq("id", classe);
      expect(error?.message).toContain("L'année de cette classe est terminée");
    }
  });

  it("étant donné une classe d'un autre enseignant, sa langue ne se change pas", async () => {
    const [becker, autre] = [await creerEnseignant(), await creerEnseignant()];
    const classe = await classeDe(becker, { langue: "de" });
    await autre.base.from("classes").update({ langue: "es" }).eq("id", classe);
    expect((await ligne(classe)).langue).toBe("de");
  });

  it("une classe créée sans rien dire est en français, à l'heure du compte, de septembre à août", async () => {
    const laurent = await creerEnseignant();
    await laurent.base.from("enseignants").update({ fuseau: "Indian/Reunion" }).eq("id", laurent.id);
    const { id } = await creerClasse(laurent);
    expect(await ligne(id)).toEqual({ langue: "fr", fuseau: "Indian/Reunion", annee_civile: false });
  });
});

describe("F16-AC24 — Fuseau proposé", () => {
  it("étant donné la classe de Mrs Hughes à l'heure de Londres, ses horaires s'appliquent à l'heure de Londres", async () => {
    const hughes = await creerEnseignant("Mrs Hughes");
    const classe = await classeDe(hughes, { langue: "en", fuseau: "Europe/London" });
    const { error } = await hughes.base.rpc("regler_horaires", { p_classe: classe, p_limites: true, p_plages: [{ jours: [1, 2, 3, 4, 5], de: "08:30", a: "16:30" }] });
    expect(error).toBeNull();
    const ouverte = async (instant: string) => (await sql<{ o: boolean }>("select prive.horaires_ouverts($1, $2::timestamptz) as o", [classe, instant]))[0].o;
    // 16 h 00 à Londres, 17 h 00 à Paris ; 8 h 00 à Londres, 9 h 00 à Paris
    expect(await ouverte("2026-10-12T15:00:00Z")).toBe(true);
    expect(await ouverte("2026-10-12T07:00:00Z")).toBe(false);
  });

  it("la classe se ferme à 3 h, heure de la classe", async () => {
    const hughes = await creerEnseignant();
    const classe = await classeDe(hughes, { langue: "en", fuseau: "America/Los_Angeles" });
    const poste = (await ouvrirPoste(classe))!;
    const [{ h }] = await sql<{ h: string }>("select to_char(expire_le at time zone 'America/Los_Angeles', 'HH24:MI') as h from public.postes where id = $1", [poste.id]);
    expect(h).toBe("03:00");
  });

  it("un fuseau que la base ne connaît pas est refusé, pour la classe comme pour le compte", async () => {
    const hughes = await creerEnseignant();
    const classe = await classeDe(hughes, {});
    for (const { error } of [
      await hughes.base.from("classes").update({ fuseau: "Mars/Olympus" }).eq("id", classe),
      await hughes.base.from("enseignants").update({ fuseau: "Mars/Olympus" }).eq("id", hughes.id),
    ]) {
      expect(error?.message).toBe("fuseau_inconnu");
    }
  });
});

describe("F16-AC25 — Année de l'hémisphère sud", () => {
  it("une classe de Santiago garde une année civile", async () => {
    const rojas = await creerEnseignant();
    expect(await ligne(await classeDe(rojas, { langue: "es", fuseau: "America/Santiago", annee_civile: true }, 2027))).toMatchObject({ annee_civile: true });
  });
});

describe("F16-AC28 — Quota du jour", () => {
  const demander = async (id: string) =>
    (await service().rpc("commencer_appel_ia", { p_enseignant: id, p_aide: "image-scene", p_sorte: "image", p_nombre: 1, p_par_jour: 1, p_mois_usd: null, p_attente: 120 })).data as { id?: string; refus?: string };
  // Minuit du jour à l'heure de Mexico, décalé de quelques secondes
  const appelA = (id: string, ecart: string) =>
    sql(
      `insert into public.appels_ia (enseignant_id, aide, sorte, nombre, commence_le)
       values ($1, 'image-scene', 'image', 1, (date_trunc('day', now() at time zone 'America/Mexico_City') at time zone 'America/Mexico_City') + $2::interval)`,
      [id, ecart],
    );

  it("étant donné un compte à l'heure de Mexico, alors son quota du jour repart à minuit, heure de Mexico", async () => {
    const lopez = await creerEnseignant();
    expect((await lopez.base.from("enseignants").update({ fuseau: "America/Mexico_City" }).eq("id", lopez.id)).error).toBeNull();
    await appelA(lopez.id, "-1 second");
    const premiere = await demander(lopez.id);
    expect(premiere.refus).toBeUndefined();
    await sql("delete from public.appels_ia where id = $1", [premiere.id]);
    await appelA(lopez.id, "0 seconds");
    expect((await demander(lopez.id)).refus).toBe("jour");
  });

  it("la dictée du mois repart au premier du mois, heure du compte", async () => {
    const lopez = await creerEnseignant();
    await lopez.base.from("enseignants").update({ fuseau: "America/Mexico_City" }).eq("id", lopez.id);
    const dicter = (ecart: string, secondes: number) =>
      sql(
        `insert into public.dictees (enseignant_id, secondes, fournisseur, le)
         values ($1, $3, 'simule', (date_trunc('month', now() at time zone 'America/Mexico_City') at time zone 'America/Mexico_City') + $2::interval)`,
        [lopez.id, ecart, secondes],
      );
    await dicter("-1 second", 40);
    await dicter("0 seconds", 7);
    expect(Number((await service().rpc("secondes_dictees_du_mois", { p_enseignant: lopez.id })).data)).toBe(7);
  });

  it("une version précédente hors classe prend le jour du compte", async () => {
    const lopez = await creerEnseignant();
    await lopez.base.from("enseignants").update({ fuseau: "America/Mexico_City" }).eq("id", lopez.id);
    const projet = await creerProjet(lopez, "personnel", "choix", "La isla");
    expect((await sql<{ f: string }>("select prive.fuseau_du_projet($1) as f", [projet.id]))[0].f).toBe("America/Mexico_City");
  });
});
