import { afterEach, describe, expect, it, vi } from "vitest";
import { scenesProposees } from "@/domaine/proposer";
import { pagePubliquePour, siteDeLAdulte } from "@/serveur/langues";
import { origineEtrangere } from "@/serveur/origine";

vi.mock("server-only", () => ({}));
afterEach(() => vi.unstubAllEnvs());

describe("Le site de l'adulte (F16)", () => {
  it("F16-AC43 — le lien du livre et son adresse en bibliothèque partent du site de la langue du compte", () => {
    vi.stubEnv("LANGUES_OUVERTES", "1");
    vi.stubEnv("ADRESSE_SITE", "https://iletaituneclasse.com");
    for (const hote of ["iletaituneclasse.com", "onceuponaclassroom.com"]) {
      expect(siteDeLAdulte("fr", hote)).toBe("https://iletaituneclasse.com");
      expect(siteDeLAdulte("de", hote)).toBe("https://onceuponaclassroom.com");
      expect(pagePubliquePour("fr", "/bibliotheque/la-foret", hote)).toBe("https://iletaituneclasse.com/bibliotheque/la-foret");
      expect(pagePubliquePour("en", "/bibliotheque/the-forest", hote)).toBe("https://onceuponaclassroom.com/library/the-forest");
      expect(pagePubliquePour("de", "/bibliotheque/der-wald", hote)).toBe("https://onceuponaclassroom.com/de/bibliothek/der-wald");
    }
  });

  it("F16-AC44 — une demande du même hôte est acceptée, celle d'un autre site refusée", () => {
    const demande = (origin: string | null, host: string, forwarded?: string) =>
      new Request("http://localhost:4840/ia/titre", { headers: { ...(origin ? { origin } : {}), host, ...(forwarded ? { "x-forwarded-host": forwarded } : {}) } });
    expect(origineEtrangere(demande("http://onceuponaclassroom.localhost:4840", "onceuponaclassroom.localhost:4840"))).toBe(false);
    expect(origineEtrangere(demande("https://onceuponaclassroom.com", "interne.vercel", "onceuponaclassroom.com"))).toBe(false);
    expect(origineEtrangere(demande("https://ailleurs.example", "iletaituneclasse.com"))).toBe(true);
    expect(origineEtrangere(demande("null", "iletaituneclasse.com"))).toBe(true);
    expect(origineEtrangere(demande(null, "iletaituneclasse.com"))).toBe(false);
  });

  it("F05-AC56 — les articles des autres langues ne rapprochent pas deux scènes", () => {
    const s = (titre: string) => ({ id: titre, titre });
    const titres = (l: string, x: string[]) => scenesProposees(l, x.map(s)).map((y) => y.titre);
    expect(titres("Der Eule folgen", ["Der Waldrand", "Die Eule", "Der Geheimgang"])).toEqual(["Die Eule"]);
    expect(titres("Follow the owl", ["The old chest", "The owl"])).toEqual(["The owl"]);
    expect(titres("Traverser le pont", ["Le pont", "La sortie"])).toEqual(["Le pont"]);
  });
});
