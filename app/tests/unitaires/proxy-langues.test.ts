import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { langueDeLaPage, proxy } from "@/proxy";

/** Le proxy donne sa langue à chaque page (F16.2, lot 1 du plan des langues). */

const reecrite = (r: Response) => {
  const cible = r.headers.get("x-middleware-rewrite");
  return cible ? new URL(cible).pathname : null;
};
const demande = (url: string, entetes: Record<string, string> = {}) => new NextRequest(url, { headers: entetes });

describe("proxy des langues", () => {
  const avant = { ...process.env };
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "http://127.0.0.1:54321";
    process.env.NEXT_PUBLIC_SUPABASE_CLE_PUBLIABLE = "cle-publiable-d-essai";
    process.env.LANGUES_OUVERTES = "1";
  });
  afterEach(() => {
    process.env = { ...avant };
  });

  it("F16-AC06 — étant donné un navigateur réglé en allemand, onceuponaclassroom.com montre la page anglaise", async () => {
    const r = await proxy(demande("https://onceuponaclassroom.com/", { "accept-language": "de-DE,de;q=0.9" }));
    expect(reecrite(r)).toBe("/en/vitrine");
  });

  it("F16-AC04 — /de/klasse mène à l'entrée des élèves, en allemand ; /de/hilfe à l'aide", async () => {
    expect(reecrite(await proxy(demande("https://onceuponaclassroom.com/de/klasse")))).toBe("/de/classe");
    expect(reecrite(await proxy(demande("https://onceuponaclassroom.com/de/hilfe")))).toBe("/de/aide");
    expect(reecrite(await proxy(demande("https://onceuponaclassroom.com/es/clase")))).toBe("/es/classe");
  });

  it("le site français garde ses adresses, rendues en français", async () => {
    expect(reecrite(await proxy(demande("https://iletaituneclasse.com/")))).toBe("/fr/vitrine");
    expect(reecrite(await proxy(demande("https://iletaituneclasse.com/aide")))).toBe("/fr/aide");
    expect(reecrite(await proxy(demande("https://iletaituneclasse.com/classe")))).toBe("/fr/classe");
    expect(reecrite(await proxy(demande("https://iletaituneclasse.com/projets")))).toBe("/fr/projets");
    expect(reecrite(await proxy(demande("https://iletaituneclasse.com/travail/scene/1")))).toBe("/fr/travail/scene/1");
  });

  it("les fichiers, les routes sans page et les adresses en double ne sont pas réécrits sous une langue", async () => {
    expect(reecrite(await proxy(demande("https://iletaituneclasse.com/entree/entree-enseignant.webp")))).toBeNull();
    expect(reecrite(await proxy(demande("https://iletaituneclasse.com/ia/consigne")))).toBeNull();
    const r = await proxy(demande("https://onceuponaclassroom.com/de/projets"));
    expect(r.status).toBe(308);
    expect(new URL(r.headers.get("location")!).pathname).toBe("/projets");
  });

  it("tant que les langues ne sont pas ouvertes, le domaine des langues est lu comme le site français", async () => {
    delete process.env.LANGUES_OUVERTES;
    expect(reecrite(await proxy(demande("https://onceuponaclassroom.com/")))).toBe("/fr/vitrine");
    expect(reecrite(await proxy(demande("https://onceuponaclassroom.com/de/klasse")))).toBe("/fr/de/klasse");
  });

  it("F16-AC07 — une page de l'application prend la langue du compte ; une page publique garde celle de son adresse", () => {
    expect(langueDeLaPage({ langue: "en", publique: false }, "de")).toBe("de");
    expect(langueDeLaPage({ langue: "fr", publique: false }, "de")).toBe("de");
    expect(langueDeLaPage({ langue: "en", publique: true }, "de")).toBe("en");
    expect(langueDeLaPage({ langue: "en", publique: false }, undefined)).toBe("en");
    expect(langueDeLaPage({ langue: "en", publique: false }, "klingon")).toBe("en");
  });
});
