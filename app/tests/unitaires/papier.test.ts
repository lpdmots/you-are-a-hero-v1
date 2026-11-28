import { describe, expect, it } from "vitest";
import { estPapier, papierDuNavigateur } from "@/domaine/papier";

/** Le format du papier proposé d'après le navigateur (F16-AC17, lot 2 : le réglage seulement). */
describe("F16-AC17 — Papier proposé par le navigateur", () => {
  it("Letter aux États-Unis, au Canada, au Mexique ; A4 au Royaume-Uni, en France, en Allemagne, en Espagne, en Italie", () => {
    expect(papierDuNavigateur(["en-US", "en"])).toBe("letter");
    expect(papierDuNavigateur(["fr-CA"])).toBe("letter");
    expect(papierDuNavigateur(["es-MX"])).toBe("letter");
    for (const langue of ["en-GB", "fr-FR", "de-DE", "es-ES", "it-IT"]) expect(papierDuNavigateur([langue])).toBe("a4");
  });

  it("sans pays dans la langue du navigateur, ou sans langue, A4", () => {
    expect(papierDuNavigateur(["en"])).toBe("a4");
    expect(papierDuNavigateur([])).toBe("a4");
  });

  it("seuls a4 et letter sont des formats", () => {
    expect(estPapier("a4")).toBe(true);
    expect(estPapier("letter")).toBe(true);
    expect(estPapier("A4")).toBe(false);
    expect(estPapier("a5")).toBe(false);
  });
});
