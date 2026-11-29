import { randomUUID } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// La page du lien, sans la base : la version partagée est donnée par le test
const lienLu = vi.hoisted(() => vi.fn());
vi.mock("@/serveur/lecteur", () => ({ versionParLeLien: lienLu }));

import PageDuLien from "@/app/[langue]/lire/[code]/page";
import { CATALOGUES } from "@/langues/catalogues";
import { corpsDuLivre, couperMot, MOTS_DE_TRAVAIL } from "@/domaine/composition";
import { morceauxAccordes, morceauxDe, phraseEnMots, type Choix, type ChoixAuto } from "@/domaine/copie";
import { objetsDeLAction } from "@/domaine/inventaire";
import { livrePourLEleve, type DonneesDuPoste } from "@/domaine/lecture";
import { avecPhrase, avecUneDestinationDePlus } from "@/domaine/modifier-choix";
import { pagesParDefaut, pagesPropres, texteDes, texteSimple, type EntreeDesPages } from "@/domaine/pages";
import { NOMS_COMME_LE_LIVRE, versionDuLivre } from "@/domaine/partage";
import { CONSTRUCTIONS, constructionsDe, constructionsUtiles, estSansNom, FORMULES_RENVOI, herosSansNom, nouvelleSection, phraseDeChoix } from "@/domaine/preparation";
import { ECRITURES, formulesDe, nomDeLAnnonce } from "@/langues/livre/ecriture";
import { AUTRES_LANGUES_DU_LIVRE, LANGUES_DU_LIVRE, langueDeLOutil, langueDuLienDesFamilles, langueDuLivre, langueProposee, NOMS_DES_LANGUES_DU_LIVRE, type LangueDuLivre } from "@/langues/livre/langues";
import { ligneDeLaClasse, marqueFinOuDefaut, textesDuLivre } from "@/langues/livre/textes";
import { cesureDe } from "@/serveur/livre/cesure";
import { direUnPoint, motsDuPdf } from "@/serveur/livre/pdf";
import { fr } from "@/langues/messages/fr";
import { choix, id, livreDe, p } from "../livre/fabrique";

/** La langue du livre (F16, lot 4 du plan, 28 novembre 2026). */

const auto = (libelle: string, cible: string | null = "d", construction: ChoixAuto["construction"] = "neutre"): ChoixAuto => ({
  type: "choix", id: "c", auto: true, libelle, construction, cible, children: [{ text: "" }],
});
const numero = (n: number | string) => () => String(n);
const phrase = (langue: LangueDuLivre, libelle: string, n: number, construction: ChoixAuto["construction"] = "neutre", formule: (typeof FORMULES_RENVOI)[number] = "rends") =>
  phraseEnMots(auto(libelle, "d", construction), { formule, langue }, numero(n));

describe("F16-AC08 — Langue du livre", () => {
  it("la phrase de choix automatique de « Öffne die Tür » se compose en allemand avec son renvoi", () => {
    expect(phrase("de", "Öffne die Tür", 12)).toBe("Öffne die Tür: Lies weiter bei 12.");
    // À l'impératif, elle ne se glisse pas dans « Wenn du … willst » : la forme simple la remplace
    expect(phrase("de", "Öffne die Tür", 12, "si")).toBe("Öffne die Tür: Lies weiter bei 12.");
    expect(phrase("de", "Öffne die Tür", 12, "question")).toBe("Öffne die Tür: Lies weiter bei 12.");
    expect(phrase("de", "Die Tür öffnen", 12, "si")).toBe("Wenn du die Tür öffnen willst, lies weiter bei 12.");
    expect(phrase("de", "Feuer machen", 12, "si")).toBe("Wenn du Feuer machen willst, lies weiter bei 12.");
    expect(phrase("de", "Fliehen", 12, "pour")).toBe("Du willst fliehen? Lies weiter bei 12.");
  });

  it("chaque langue complète a ses formules, et le « vous » là où elle le distingue", () => {
    expect(phrase("en-GB", "Open the door", 12)).toBe("Open the door: turn to 12.");
    expect(phrase("en-US", "Open the door", 12, "pour", "va")).toBe("To open the door, go to 12.");
    expect(phrase("es", "Abrir la puerta", 12, "si")).toBe("Si quieres abrir la puerta, ve al 12.");
    expect(phrase("es", "Abrir la puerta", 12, "question")).toBe("¿Quieres abrir la puerta? Ve al 12.");
    expect(phrase("it", "Aprire la porta", 12, "pour")).toBe("Per aprire la porta, vai al 12.");
    expect(phrase("de", "Die Tür öffnen", 12, "si", "rendez")).toBe("Wenn Sie die Tür öffnen wollen, lesen Sie weiter bei 12.");
    expect(phrase("es", "Abrir la puerta", 12, "si", "rendez")).toBe("Si quiere abrir la puerta, vaya al 12.");
    expect(phrase("it", "Aprire la porta", 12, "si", "rendez")).toBe("Se vuole aprire la porta, vada al 12.");
    // L'anglais n'a qu'une forme : il ne propose pas le « vous » et le lit comme le « tu »
    expect(formulesDe("en-GB")).toEqual(["rends", "va", "fleche"]);
    expect(phrase("en-GB", "Open the door", 12, "neutre", "rendez")).toBe("Open the door: turn to 12.");
    expect(formulesDe("de")).toEqual(["rends", "va", "rendez", "allez", "fleche"]);
  });

  it("une suite et la flèche s'écrivent dans chaque langue", () => {
    expect(phrase("en-GB", "", 12)).toBe("Turn to 12.");
    expect(phrase("es", "", 12)).toBe("Ve al 12.");
    expect(phrase("de", "", 12)).toBe("Lies weiter bei 12.");
    expect(phrase("it", "", 12)).toBe("Vai al 12.");
    expect(phrase("it", "Aprire la porta", 11, "neutre", "fleche")).toBe("Aprire la porta → 11");
  });

  it("le français est celui d'avant les langues, au caractère près", () => {
    expect(phrase("fr", "ouvrir la porte", 12)).toBe("Ouvrir la porte : rends-toi au 12.");
    expect(phrase("fr", "Ouvrir la porte", 12, "si", "allez")).toBe("Si vous voulez ouvrir la porte, allez au 12.");
    expect(phrase("fr", "Ouvrir la porte", 12, "question")).toBe("Ouvrir la porte ? Rends-toi au 12.");
    expect(formulesDe("fr").map((f) => nomDeLAnnonce("fr", f))).toEqual(["« rends-toi au 12 »", "« va au 12 »", "« rendez-vous au 12 »", "« allez au 12 »", "« → 12 »"]);
    expect(phraseDeChoix("Ouvrir", 12, "rends", "neutre")).toBe(phrase("fr", "Ouvrir", 12));
  });

  it("la langue du livre se propose dans celle de l'adulte ; l'anglais, d'après son navigateur", () => {
    expect(langueProposee("de", "fr-FR")).toBe("de");
    expect(langueProposee("en", "en-GB")).toBe("en-GB");
    expect(langueProposee("en", "en-US")).toBe("en-US");
    expect(langueProposee("en")).toBe("en-GB");
    expect(langueDuLivre("cy")).toBe("fr");
  });

  it("treize langues du livre, l'anglais en deux", () => {
    expect(LANGUES_DU_LIVRE).toHaveLength(14);
    expect(NOMS_DES_LANGUES_DU_LIVRE["en-GB"]).toBe("English (UK)");
    expect(NOMS_DES_LANGUES_DU_LIVRE["en-US"]).toBe("English (US)");
    expect(AUTRES_LANGUES_DU_LIVRE.every((l) => langueDeLOutil(l) === null)).toBe(true);
  });
});

describe("F16-AC09 — Changer la langue du livre", () => {
  it("un texte écrit ne change pas ; une phrase automatique, jamais gardée en texte, se compose dans la nouvelle langue", () => {
    const perso: Choix = { type: "choix", id: "c", libelle: "Open", children: [{ text: "Open the door and turn to " }, { type: "renvoi", id: "r", cible: "d", children: [{ text: "" }] }, { text: "." }] };
    expect(phraseEnMots(perso, { formule: "rends", langue: "es" }, numero(12))).toBe("Open the door and turn to 12.");
    expect(phrase("es", "Abrir la puerta", 12)).toBe("Abrir la puerta: ve al 12.");
  });

  it("un texte de départ non retouché suit la langue, un texte retouché reste le sien", () => {
    const entree = (langue: LangueDuLivre): EntreeDesPages => ({ langue, aChoix: true, deClasse: true, adulte: "Mrs Hughes", classe: { nom: "Year 5", anneeDebut: 2026 }, prenoms: ["Ava"], annee: 2026 });
    const anglais = pagesParDefaut(entree("en-GB"));
    const espagnol = pagesPropres(anglais, pagesParDefaut(entree("es")), entree("es"));
    expect(texteSimple(espagnol.commentLire.texte)).toContain("Este libro no se lee");
    expect(espagnol.auteurs.introduction).toBe("Este libro lo han escrito");
    expect(espagnol.titre.ligne).toBe("La clase de Year 5 de Mrs Hughes");
    expect(espagnol.auteurs.conclusion).toBe("con Mrs Hughes");
    const retouche = { ...anglais, titre: { ...anglais.titre, ligne: "Our class" }, commentLire: { ...anglais.commentLire, texte: [[{ text: "Have fun." }]] } };
    const garde = pagesPropres(retouche, pagesParDefaut(entree("es")), entree("es"));
    expect(garde.titre.ligne).toBe("Our class");
    expect(texteSimple(garde.commentLire.texte)).toBe("Have fun.");
  });

  it("la page de fin imprimée garde « The End » dans un livre en français", () => {
    const entree: EntreeDesPages = { aChoix: true, deClasse: false, adulte: "Léa", classe: null, prenoms: [], annee: 2026 };
    const pages = pagesPropres({ fin: { presente: true, texte: [[{ text: "The End" }]] } }, pagesParDefaut(entree), entree);
    expect(texteSimple(pages.fin.texte)).toBe("The End");
  });
});

describe("F16-AC10 — Élision italienne", () => {
  it("vers le 11, « all’11 » ; vers le 12, « al 12 »", () => {
    expect(phrase("it", "Aprire la porta", 11)).toBe("Aprire la porta: vai all’11.");
    expect(phrase("it", "Aprire la porta", 12)).toBe("Aprire la porta: vai al 12.");
    for (const n of [1, 8, 80, 85, 800, 11]) expect(phrase("it", "", n), String(n)).toBe(`Vai all’${n}.`);
    for (const n of [2, 10, 18, 21, 70, 90, 100, 111, 180]) expect(phrase("it", "", n), String(n)).toBe(`Vai al ${n}.`);
  });

  it("une phrase écrite à la main suit aussi son numéro, dans les deux sens ; le texte gardé ne change pas", () => {
    const perso = avecPhrase(auto("Aprire"), ["Apri la porta e vai al ", "!"], { formule: "rends", langue: "it" });
    expect(phraseEnMots(perso, { formule: "rends", langue: "it" }, numero(8))).toBe("Apri la porta e vai all’8!");
    const elide = avecPhrase(auto("Aprire"), ["Apri la porta e vai all'", "!"], { formule: "rends", langue: "it" });
    expect(phraseEnMots(elide, { formule: "rends", langue: "it" }, numero(12))).toBe("Apri la porta e vai al 12!");
    expect(morceauxDe(perso, { formule: "rends", langue: "it" })[0]).toEqual({ texte: "Apri la porta e vai al " });
    // Sans numéro encore, rien n'est accordé
    expect(phraseEnMots(perso, { formule: "rends", langue: "it" }, numero("…"))).toBe("Apri la porta e vai al …!");
  });

  it("le catalan élide devant 1 et 11, l'espagnol change « o » en « u » devant 8", () => {
    expect(phrase("ca", "", 11)).toBe("Ves a l’11.");
    expect(phrase("ca", "", 12)).toBe("Ves al 12.");
    const deux = avecUneDestinationDePlus(auto("Cruzar"), "e", { formule: "fleche", langue: "es" });
    expect(morceauxAccordes(deux, { formule: "fleche", langue: "es" }, (c) => (c === "d" ? "22" : "8")).map((m) => ("texte" in m ? m.texte : "#")).join("")).toContain("# u #");
  });

  it("le français ne change jamais un texte devant un numéro", () => {
    const perso = avecPhrase(auto("Ouvrir"), ["Rends-toi à l’", "."], { formule: "rends", langue: "fr" });
    expect(phraseEnMots(perso, { formule: "rends", langue: "fr" }, numero(12))).toBe("Rends-toi à l’12.");
  });
});

describe("F16-AC11 — Destination ajoutée", () => {
  const ajoutee = (langue: LangueDuLivre, formule: (typeof FORMULES_RENVOI)[number] = "rends") =>
    phraseEnMots(avecUneDestinationDePlus(auto(""), "e", { formule, langue }), { formule, langue }, (c) => (c === "d" ? "12" : "31"));
  it("« Turn to 12. » devient « Turn to 12 or turn to 31. »", () => {
    expect(ajoutee("en-GB")).toBe("Turn to 12 or turn to 31.");
    expect(ajoutee("en-US", "va")).toBe("Go to 12 or go to 31.");
  });
  it("une troisième se pose de même", () => {
    for (const [langue, attendu] of [["en-GB", "Turn to 12 or turn to 31 or turn to 44."], ["eu", "Joan 12. edo 31. edo 44. atalera."], ["br", "Kae d’an niverenn 12 pe d’an niverenn 31 pe d’an niverenn 44."]] as const) {
      const e = { formule: "rends" as const, langue };
      const trois = avecUneDestinationDePlus(avecUneDestinationDePlus(auto(""), "e", e), "f", e);
      expect(phraseEnMots(trois, e, (c) => ({ d: "12", e: "31", f: "44" })[c!]!)).toBe(attendu);
    }
  });
  it("chaque langue a sa forme, comme « ou au » en français (F05-AC66)", () => {
    expect(ajoutee("fr")).toBe("Rends-toi au 12 ou au 31.");
    expect(ajoutee("de")).toBe("Lies weiter bei 12 oder bei 31.");
    expect(ajoutee("es")).toBe("Ve al 12 o al 31.");
    expect(ajoutee("it")).toBe("Vai al 12 o al 31.");
    expect(ajoutee("nl")).toBe("Ga naar 12 of naar 31.");
    expect(ajoutee("eu")).toBe("Joan 12. edo 31. atalera.");
    expect(ajoutee("it", "fleche")).toBe("→ 12 o 31");
  });
});

describe("F16-AC12 — Typographie", () => {
  const imprime = (langue: LangueDuLivre) =>
    corpsDuLivre(
      livreDe([{ ref: 1, texte: [p("Na gut? Los!"), choix("Open", id(2))] }, { ref: 2, fin: true, texte: [p("Fin ?")] }], {
        langue, pages: (x) => ({ ...x, fin: { ...x.fin, presente: true } }), regles: "", reglages: { basDePage: "des" }, feuille: { on: true, des: 1, sections: [] },
      }),
      { travail: false, etatDu: "", image: (i) => i },
    );
  it("aucune espace insécable n'est posée dans un livre d'une autre langue ; le français a les siennes", () => {
    for (const langue of LANGUES_DU_LIVRE) expect(/[  ]/.test(imprime(langue)), langue).toBe(langue === "fr");
    // Le dé imprimé : « Pas de dé sous la main ? » garde son espace insécable
    expect(texteDes(false)).toMatch(/main \?/);
    expect(texteDes(false, "es")).toMatch(/^¿No tienes/);
  });
  it("les guillemets d'une façon d'annoncer sont ceux de la langue du livre", () => {
    expect(nomDeLAnnonce("de", "rends")).toBe("„lies weiter bei 12“");
    expect(nomDeLAnnonce("es", "rends")).toBe("«ve al 12»");
    expect(nomDeLAnnonce("en-GB", "rends")).toBe("‘turn to 12’");
    expect(nomDeLAnnonce("en-US", "rends")).toBe("“turn to 12”");
  });
});

describe("F16-AC13 — Césure", () => {
  const lisible = (mot: string) => mot.replaceAll("­", "-");
  it("l'allemand coupe « Abenteuergeschichte » selon ses motifs", async () => {
    expect(lisible(couperMot("Abenteuergeschichte", await cesureDe("de")))).toBe("Aben-teu-er-ge-schichte");
  });
  it("le breton et le corse ne coupent aucun mot", async () => {
    for (const langue of ["br", "co"] as const) expect(couperMot("konterioùkaer", await cesureDe(langue))).toBe("konterioùkaer");
  });
  it("chaque autre langue a ses motifs, trois lettres au moins de chaque côté, jamais dans un nom propre", async () => {
    const mots: [LangueDuLivre, string][] = [
      ["fr", "extraordinaire"], ["en-GB", "extraordinary"], ["en-US", "extraordinary"], ["es", "extraordinario"], ["it", "straordinario"], ["pt", "extraordinariamente"],
      ["nl", "buitengewoon"], ["pl", "nadzwyczajny"], ["ca", "extraordinari"], ["oc", "extraordinari"], ["eu", "paregabekoa"],
    ];
    for (const [langue, mot] of mots) {
      const cesure = await cesureDe(langue);
      const coupe = couperMot(mot, cesure);
      expect(coupe, langue).toContain("­");
      expect(coupe.replaceAll("­", "")).toBe(mot);
      expect(coupe.split("­")[0].length).toBeGreaterThanOrEqual(3);
      expect(coupe.split("­").at(-1)!.length).toBeGreaterThanOrEqual(3);
      const propre = mot[0].toUpperCase() + mot.slice(1);
      expect(couperMot(propre, cesure), langue).toBe(propre);
    }
    expect(lisible(couperMot("extraordinaire"))).toBe(lisible(couperMot("extraordinaire", await cesureDe("fr"))));
  });
});

describe("F16-AC14 — Textes du livre", () => {
  it("en espagnol, la dernière scène porte « Fin » et le héros par défaut est « El héroe » ; l'adulte les modifie", () => {
    const html = corpsDuLivre(livreDe([{ ref: 1, texte: [p("Hola."), choix("Cruzar", id(2))] }, { ref: 2, fin: true, texte: [p("Adiós.")] }], { langue: "es", marqueFin: "" }), { travail: false, etatDu: "", image: (i) => i });
    expect(html).toContain('<p class="fin" data-scene="00000000-0000-4000-8000-000000000002">Fin</p>');
    expect(html).toContain("Cruzar: ve al <b");
    expect(herosSansNom("es")).toBe("El héroe");
    expect(estSansNom("El héroe") && estSansNom("Le héros") && estSansNom("The hero")).toBe(true);
    expect(estSansNom("Lou")).toBe(false);
    expect(marqueFinOuDefaut("", "de")).toBe("Ende");
    expect(marqueFinOuDefaut(" The End ", "fr")).toBe("The End");
  });

  it("la feuille d'aventure, les pages de présentation et les dés sont dans la langue du livre", () => {
    expect(nouvelleSection("liste", "s", "it")).toEqual({ id: "s", type: "liste", titre: "Inventario", lignes: 6 });
    expect(nouvelleSection("compteurs", "s").titre).toBe("Compteurs");
    const html = corpsDuLivre(
      livreDe([{ ref: 1, fin: true, texte: [p("Es war einmal.")] }], {
        langue: "de", pages: (x) => x, regles: "Nur ein Wurf.", reglages: { basDePage: "des" }, marqueFin: "",
        feuille: { on: true, des: 1, sections: [nouvelleSection("compteurs", "s", "de")] },
      }),
      { travail: false, etatDu: "", image: (i) => i },
    );
    for (const texte of ["So liest man dieses Buch", "Spielregeln", "Abenteuerblatt", "Startwert: 5", "Willenskraft", "Dieses Buch haben geschrieben:", "mit Mme Laurent", "Die Klasse CM1-CM2 von Mme Laurent", "Kein Würfel zur Hand?", ">Ende<"]) expect(html).toContain(texte);
    expect(html).not.toMatch(/Feuille|Comment lire|départ|Règles/);
  });

  it("un chapitre imprimé se nomme dans la langue du livre", () => {
    const html = corpsDuLivre(livreDe([{ ref: 1, chapitre: "Il bosco", texte: [p("C’era una volta.")] }], { langue: "it", aChoix: false }), { travail: false, etatDu: "", image: (i) => i });
    expect(html).toContain(">Capitolo 1</span>Il bosco");
  });

  it("la ligne de la classe prend les usages de la langue", () => {
    expect(ligneDeLaClasse("fr", "CM1-CM2", "Mme Laurent")).toBe("La classe de CM1-CM2 de Mme Laurent");
    expect(ligneDeLaClasse("en-GB", "Year 5", "Mrs Hughes")).toBe("Mrs Hughes’s class, Year 5");
    expect(ligneDeLaClasse("de", "Klasse 4a", "Frau Becker")).toBe("Die Klasse 4a von Frau Becker");
    expect(ligneDeLaClasse("it", "4ª B", "la maestra Rossi")).toBe("La classe 4ª B della maestra Rossi");
    expect(ligneDeLaClasse("es", "4.º B", "el maestro Pérez")).toBe("La clase de 4.º B del maestro Pérez");
  });

  it("les mots posés en français sont ceux d'avant les langues", () => {
    const t = textesDuLivre("fr");
    expect([t.fin, t.leHeros, t.regles, t.feuille.titre, t.chapitre]).toEqual(["Fin", "Le héros", "Règles du jeu", "Feuille d’aventure", "Chapitre {n}"]);
    expect([t.regles, t.feuille.titre, t.chapitre.replace("{n}", "{numero}")]).toEqual([fr.lecture.commun.reglesDuJeu, fr.lecture.commun.feuilleDAventure, fr.lecture.enLigne.chapitre]);
  });

  it("un livre en français garde ses données composées : sa langue ne s'y écrit pas, ni dans sa version partagée", () => {
    const livre = livreDe([{ ref: 1, fin: true, texte: [p("Il était une fois.")] }]);
    expect("langue" in livre).toBe(false);
    expect("langue" in versionDuLivre(livre, NOMS_COMME_LE_LIVRE)).toBe(false);
    expect(versionDuLivre(livreDe([{ ref: 1, fin: true, texte: [p("C’era.")] }], { langue: "it" }), NOMS_COMME_LE_LIVRE).langue).toBe("it");
  });

  it("une action propose de noter l'objet qu'elle nomme, dans la langue du livre", () => {
    expect(objetsDeLAction("Add the rope to your inventory.", ["the rope"], "en-GB")).toEqual([{ nom: "Rope", geste: "noter" }]);
    expect(objetsDeLAction("The old man gives you the lantern.", ["a lantern"], "en-GB")).toEqual([{ nom: "Lantern", geste: "noter" }]);
    expect(objetsDeLAction("Streiche das Seil aus deinem Inventar.", ["das Seil"], "de")).toEqual([{ nom: "Seil", geste: "rayer" }]);
    expect(objetsDeLAction("Notiere die Laterne.", ["die Laterne"], "de")).toEqual([{ nom: "Laterne", geste: "noter" }]);
    expect(objetsDeLAction("Tacha la cuerda de tu inventario.", ["la cuerda"], "es")).toEqual([{ nom: "Cuerda", geste: "rayer" }]);
    expect(objetsDeLAction("Il vecchio ti dà la lanterna.", ["la lanterna"], "it")).toEqual([{ nom: "Lanterna", geste: "noter" }]);
    expect(objetsDeLAction("Apunta la corda.", ["la corda"], "ca")).toEqual([]);
  });
});

describe("F16-AC15 — Huit autres langues", () => {
  it("en catalan, les formules de renvoi et les pages de présentation sont en catalan", () => {
    expect(phrase("ca", "Obrir la porta", 12, "si")).toBe("Si vols obrir la porta, ves al 12.");
    const pages = pagesParDefaut({ langue: "ca", aChoix: true, deClasse: true, adulte: "Sra. Puig", classe: { nom: "5è A", anneeDebut: 2026 }, prenoms: [], annee: 2026 });
    expect(texteSimple(pages.commentLire.texte)).toContain("Aquest llibre no es llegeix");
    expect(pages.auteurs.introduction).toBe("Aquest llibre l’han escrit");
  });

  it.each(LANGUES_DU_LIVRE)("%s : chaque phrase se compose, sans variable ni mot français oublié", (langue) => {
    for (const formule of formulesDe(langue)) {
      for (const construction of CONSTRUCTIONS) {
        const ecrite = phrase(langue, ECRITURES[langue].exemples.reglages, 12, construction, formule);
        expect(ecrite).toContain("12");
        expect(ecrite).not.toMatch(/[{}]/);
        if (langue !== "fr") expect(ecrite).not.toMatch(/rends-toi|va au|Si tu veux|Pour /);
      }
      // L'ajout d'une destination reconnaît l'annonce de la langue
      if (formule !== "fleche") {
        const deux = phraseEnMots(avecUneDestinationDePlus(auto(""), "e", { formule, langue }), { formule, langue }, (c) => (c === "d" ? "12" : "31"));
        expect(ECRITURES[langue].ouApres.some((x) => deux.includes(`12${x.lien}31`)), `${langue} ${formule} : ${deux}`).toBe(true);
      }
    }
    expect(constructionsDe(langue)).toContain("neutre");
    expect(constructionsUtiles("rends", ["neutre", "pour"], langue)).toContain("neutre");
    expect(Object.values(textesDuLivre(langue).lecteur).every((t) => t.trim())).toBe(true);
    expect(textesDuLivre(langue).lecteur.revenir).toContain("{parcours}");
    expect(textesDuLivre(langue).lecteur.feuille).toContain("{maFeuille}");
  });

  it("le basque n'a pas de forme « Pour… » : elle ne s'y propose pas", () => {
    expect(constructionsDe("eu")).toEqual(["neutre", "si", "question"]);
    expect(phrase("eu", "Atea ireki", 12, "si")).toBe("Atea ireki nahi baduzu, joan 12. atalera.");
    expect(phrase("eu", "Ireki atea", 12, "si")).toBe("Ireki atea: joan 12. atalera.");
    expect(constructionsUtiles("rends", ["pour"], "eu")).toEqual(["neutre"]);
  });
});

describe("F16-AC23 — Langue de la classe", () => {
  it("l'élève lit un livre en allemand, quelle que soit la langue de sa classe", () => {
    const donnees: DonneesDuPoste = {
      recit: "choix", lecture_ouverte: true, depart: id(1), chapitres: [{ id: "c", titre: "Der Wald", couleur: 0, mien: true }],
      scenes: [
        { id: id(1), chapitre: "c", titre: "Start", fin: false, vide: false, texte: [p("Es war einmal."), choix("Öffne die Tür", id(2))] },
        { id: id(2), chapitre: "c", titre: "Ende", fin: true, vide: false, texte: [p("Und so war es.")] },
      ],
      ailleurs: [], langue: "de", formule: "rends", marque_fin: "", feuille: null, regles: "",
    };
    const livre = livrePourLEleve(donnees, { [id(1)]: 1, [id(2)]: 2 }, null);
    expect(livre.langue).toBe("de");
    expect(livre.marqueFin).toBe("Ende");
    const bloc = livre.passages[id(1)].blocs[1];
    expect(bloc.type === "choix" && bloc.morceaux.map((m) => ("texte" in m ? m.texte : "renvoi" in m ? m.numero : "")).join("")).toBe("Öffne die Tür: Lies weiter bei 2.");
  });
});

describe("F16-AC39 — Lien des familles", () => {
  const page = async (langueDuSite: string, langue?: LangueDuLivre) => {
    const version = versionDuLivre(livreDe([{ ref: 1, fin: true, texte: [p("Il testo del libro.")] }], { langue, aChoix: false }), NOMS_COMME_LE_LIVRE);
    lienLu.mockResolvedValue({ sorte: "livre", version });
    return renderToStaticMarkup(await PageDuLien({ params: Promise.resolve({ langue: langueDuSite, code: randomUUID() }) }));
  };

  it("les commandes suivent la langue du livre, le nom du site celle de l'adresse", async () => {
    for (const [langue, outil] of [["it", "it"], ["es", "es"], ["de", "de"], ["en-US", "en"], [undefined, "fr"]] as const) {
      const html = await page("en", langue);
      expect(html, outil).toContain(CATALOGUES[outil].lecture.enLigne.outils);
      expect(html, outil).toContain(`lang="${outil}"`);
      expect(html, outil).toContain("Once Upon a Classroom");
    }
    expect(await page("fr", "it")).toContain(`${CATALOGUES.it.lecture.enLigne.ecritAvec.replace("{site}", "Il était une classe")}`);
  });

  it("un livre d'une langue du second rang garde les commandes de l'adresse ; un livre en français sur le site français ne change pas", async () => {
    expect(langueDuLienDesFamilles("ca", "fr")).toBe("fr");
    expect(await page("fr", "ca")).toContain(CATALOGUES.fr.lecture.enLigne.outils);
    const francais = await page("fr");
    expect(francais).toContain("Outils de lecture");
    expect(francais).toContain("Écrit avec Il était une classe");
  });
});

describe("Notes de marge du PDF de travail, dans la langue de l'écran (décidé le 28 novembre 2026)", () => {
  it("le français est celui d'avant ; les autres langues sont traduites", () => {
    const m = motsDuPdf("fr");
    expect({ ...m, numero: m.numero(12), aFinir: [m.aFinir(1), m.aFinir(3)] }).toEqual({ ...MOTS_DE_TRAVAIL, numero: "n° 12", aFinir: [MOTS_DE_TRAVAIL.aFinir(1), MOTS_DE_TRAVAIL.aFinir(3)] });
    expect(direUnPoint("fr")({ sorte: "impasse", gravite: "bloque", sceneId: id(1) } as never)).toBe("Cette scène est une impasse.");
    expect(direUnPoint("fr")({ sorte: "a-finir", gravite: "info", sceneId: id(1) } as never)).toBe("À finir");
    expect(direUnPoint("de")({ sorte: "a-finir", gravite: "info", sceneId: id(1) } as never)).toBe("Noch nicht fertig");
    expect(motsDuPdf("en").mention).toBe("Working copy");
  });

  it("le livre d'un écran anglais garde sa langue : ses notes seules sont en anglais", () => {
    const livre = livreDe([{ ref: 1, vide: true, etat: "cours", texte: [] }], { langue: "de", aChoix: false });
    const html = corpsDuLivre(livre, { travail: true, etatDu: "as of 28 November, 10:02", mots: motsDuPdf("en"), image: (i) => i });
    expect(html).toContain("Working copy · as of 28 November, 10:02");
    expect(html).toContain("Not started");
    expect(html).toContain(">Kapitel 1</span>");
  });
});
