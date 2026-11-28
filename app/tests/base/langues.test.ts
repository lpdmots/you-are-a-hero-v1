import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { afterAll, describe, expect, it } from "vitest";
import { creerEnseignant, creerProjet, inconnu, nettoyer, retenir, service, sql } from "./outils";

/** La langue de l'adulte, gardée avec son compte et dans ses métadonnées (F16.1, migration `langues`). */

afterAll(nettoyer);

const langueDe = async (id: string) => (await sql<{ langue: string }>("select langue from public.enseignants where id = $1", [id]))[0]?.langue;
const metadonnees = async (id: string) => (await service().auth.admin.getUserById(id)).data.user?.user_metadata as { langue?: string } | undefined;

describe("F16-AC01 — Langue à l'inscription", () => {
  it("étant donné Mrs Hughes inscrite sur onceuponaclassroom.com, alors son compte est en anglais ; Frau Becker sur /de, en allemand", async () => {
    for (const langue of ["en", "de"] as const) {
      const courriel = `essai-${randomUUID()}@exemple.test`;
      // Ce que fait l'inscription : la langue de l'adresse dans les métadonnées du compte
      const { data, error } = await inconnu().auth.signUp({ email: courriel, password: "un-mot-de-passe-long", options: { data: { langue } } });
      expect(error).toBeNull();
      retenir(data.user!.id);
      expect(await langueDe(data.user!.id)).toBe(langue);
      expect((await metadonnees(data.user!.id))?.langue).toBe(langue);
    }
  });

  it("une langue inconnue, ou aucune, laisse le français", async () => {
    const { data } = await service().auth.admin.createUser({ email: `essai-${randomUUID()}@exemple.test`, password: "un-mot-de-passe-long", email_confirm: true, user_metadata: { langue: "klingon" } });
    retenir(data.user!.id);
    expect(await langueDe(data.user!.id)).toBe("fr");
  });
});

describe("F16-AC02 — Changer de langue", () => {
  it("étant donné le compte de Frau Becker, lorsqu'elle choisit l'italien, alors sa langue et ses métadonnées changent, et son jeton suivant la porte", async () => {
    const becker = await creerEnseignant("Frau Becker");
    await creerProjet(becker, "personnel", "choix", "Die Nebelfähre");
    const projetsAvant = await sql("select id, titre from public.projets where enseignant_id = $1 order by id", [becker.id]);
    const { error } = await becker.base.from("enseignants").update({ langue: "it" }).eq("id", becker.id);
    expect(error).toBeNull();
    expect(await langueDe(becker.id)).toBe("it");
    expect((await metadonnees(becker.id))?.langue).toBe("it");
    // Ses projets ne changent pas
    expect(await sql("select id, titre from public.projets where enseignant_id = $1 order by id", [becker.id])).toEqual(projetsAvant);
    // Le jeton renouvelé porte la nouvelle langue : le proxy rend ses pages en italien (F16-AC07)
    const { data } = await becker.base.auth.refreshSession();
    expect((data.user?.user_metadata as { langue?: string }).langue).toBe("it");
    const charge = JSON.parse(Buffer.from(data.session!.access_token.split(".")[1], "base64url").toString());
    expect(charge.user_metadata.langue).toBe("it");
  });

  it("une langue hors des cinq est refusée, et l'adulte ne change que la sienne", async () => {
    const becker = await creerEnseignant();
    const autre = await creerEnseignant();
    expect((await becker.base.from("enseignants").update({ langue: "pt" }).eq("id", becker.id)).error).not.toBeNull();
    await becker.base.from("enseignants").update({ langue: "es" }).eq("id", autre.id);
    expect(await langueDe(autre.id)).toBe("fr");
  });
});

describe("F16-AC03 — Comptes existants", () => {
  it("étant donné un compte créé sans langue, alors il est en français, dans sa ligne", async () => {
    const ancien = await creerEnseignant();
    expect(await langueDe(ancien.id)).toBe("fr");
  });

  it("étant donné les comptes créés avant l'ouverture des langues, alors leurs métadonnées disent le français", async () => {
    // La migration a recopié la langue de chaque compte existant ; un compte sans elle est un compte Google tout neuf
    // (les comptes de la base locale nés avant le 28 novembre 2026)
    const sans = await sql<{ n: string }>(
      "select count(*)::text as n from auth.users u join public.enseignants e on e.id = u.id where u.created_at < '2026-11-28' and (coalesce(u.raw_user_meta_data, '{}'::jsonb) ->> 'langue') is distinct from 'fr'",
    );
    expect(sans[0].n).toBe("0");
    // La ligne d'un compte connecté se lit avec sa langue
    const lu = await creerEnseignant();
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_CLE_PUBLIABLE!, { auth: { persistSession: false } });
    await client.auth.signInWithPassword({ email: lu.courriel, password: lu.motDePasse });
    expect((await client.from("enseignants").select("langue").eq("id", lu.id).single()).data).toEqual({ langue: "fr" });
  });
});

describe("F16-AC17 — Papier (le réglage, lot 2)", () => {
  const papierDe = async (id: string) => (await sql<{ papier: string | null }>("select papier from public.enseignants where id = $1", [id]))[0]?.papier;

  it("étant donné un compte neuf, alors son papier est vide, et le navigateur le propose ; l'adulte choisit Letter, puis A4", async () => {
    const hughes = await creerEnseignant("Mrs Hughes");
    expect(await papierDe(hughes.id)).toBeNull();
    expect((await hughes.base.from("enseignants").update({ papier: "letter" }).eq("id", hughes.id)).error).toBeNull();
    expect(await papierDe(hughes.id)).toBe("letter");
    expect((await hughes.base.from("enseignants").update({ papier: "a4" }).eq("id", hughes.id)).error).toBeNull();
    expect(await papierDe(hughes.id)).toBe("a4");
  });

  it("un autre format est refusé, et l'adulte ne change que le sien", async () => {
    const hughes = await creerEnseignant();
    const autre = await creerEnseignant();
    expect((await hughes.base.from("enseignants").update({ papier: "a5" }).eq("id", hughes.id)).error).not.toBeNull();
    await hughes.base.from("enseignants").update({ papier: "letter" }).eq("id", autre.id);
    expect(await papierDe(autre.id)).toBeNull();
  });
});
