import { test, type Locator, type Page } from "@playwright/test";
import { aller, choixAuto, elevesDe, recit, semerAttribution, semerBlocs, semerPartie, semerProjet, semerTexte, sql, supprimerComptes } from "../parcours/outils";
import {
  AJOUT_DE_SACHA as AJOUT, ATTRIBUTIONS, CHAPITRES, CHOIX, CLASSE, CONSIGNES_SEMEES as CONSIGNES, DEBUT_DE_L_AJOUT, DESCRIPTION_DU_HEROS, eleve, ELEVES, ENJEU,
  FAUTE_CORRIGEE as CORRIGE, FAUTE_DE_SACHA as FAUTE, HEROS, LISTE, PARTIES, PROF, REMARQUE, SCENES as TITRES, SCENES_DU_COFFRE as SCENES,
  TEXTE_DE_LENA as TEXTE_LENA, TEXTE_DE_YANIS as TEXTE_YANIS, TEXTE_REMIS_PAR_SACHA as TEXTE, TITRE_DE_L_HISTOIRE, UNIVERS,
} from "./histoire-des-tutos";
import {
  adulteDuTuto, type Boite, codesDuTuto, creerClasseDuTuto, dossierDesCaptures, ECRAN, ecrireBoites, entrerDuTuto, inscrireDuTuto, L, L_dans, LANGUE,
  lignesDuTexte, remplacerAdresse, textes,
} from "./langue-des-tutos";

/**
 * Les vrais écrans du tuto « Relire et valider » (V1/video/tuto-relire/SCRIPT.md), joués sur la
 * base locale : npx playwright test --config playwright.local.config.ts tuto-relire
 * (LANGUE=de devant : dans cette langue)
 *
 * Même méthode que tuto-ecrire.spec.ts : chaque écran en PNG (1440 × 810, densité 2) et
 * boites.json / boites.js, la place de ce que la vidéo vise. Ce n'est pas un test.
 * La suite du tuto 6 : « La carte qui brille », remise par Sacha, attend au Suivi. Mme Laurent
 * la relit, corrige une faute, demande une reprise avec une remarque ; Sacha lit la remarque,
 * ajoute un paragraphe et remet de nouveau ; elle valide, et l'application propose la suivante
 * (« Pic l'écureuil », remise par Yanis). Inventé pour la vidéo, sur un compte d'essai supprimé à
 * la fin. Les aides de l'IA sont éteintes. La classe se crée par l'écran : Sacha se connecte avec
 * son vrai code.
 */
const dossier = dossierDesCaptures("tuto-relire");
const LARGEUR = 1440;
const HAUTEUR = 810;
const SCENE = TITRES.carte;
const [SACHA, LENA, YANIS] = [eleve("Sacha"), eleve("Léna"), eleve("Yanis")];
const AUTRES: Record<string, string> = { [TITRES.grenier]: CONSIGNES.grenier, [TITRES.pic]: CONSIGNES.pic, [TITRES.cuisine]: CONSIGNES.cuisine };
/** Le début d'un libellé de l'écran, dans la langue */
const commence = (francais: string, valeurs?: Record<string, unknown>) => new RegExp(`^\\s*(?:${textes(francais, valeurs).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
const REMETTRE = L("Remettre à {prof}{nomDonne, select, other {}}", { prof: PROF, nomDonne: "oui" });

const boites: Record<string, Record<string, Boite>> = {};
let n = 0;

async function boite(cible: Locator): Promise<Boite | null> {
  if (!(await cible.count())) return null;
  const b = await cible.first().boundingBox({ timeout: 3000 }).catch(() => null);
  if (!b) return null;
  return { x: Math.round(b.x), y: Math.round(b.y), l: Math.round(b.width), h: Math.round(b.height) };
}

/** La place d'un mot dans un élément (sa première occurrence), en points de la fenêtre. */
async function boiteDuMot(page: Page, conteneur: string, mot: string): Promise<Boite | null> {
  return page.evaluate(
    ([sel, m]) => {
      const racine = document.querySelector(sel);
      if (!racine) return null;
      const parcours = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
      for (let t = parcours.nextNode(); t; t = parcours.nextNode()) {
        const i = (t.nodeValue ?? "").indexOf(m);
        if (i < 0) continue;
        const r = document.createRange();
        r.setStart(t, i);
        r.setEnd(t, i + m.length);
        const b = r.getBoundingClientRect();
        return { x: Math.round(b.x), y: Math.round(b.y), l: Math.round(b.width), h: Math.round(b.height) };
      }
      return null;
    },
    [conteneur, mot] as const,
  );
}

/** Nettoie l'écran : badge du serveur de développement, messages, adresse locale. */
async function nettoyer(page: Page, messages = false): Promise<void> {
  await page.evaluate((garder) => {
    document.querySelectorAll(".react-flow__attribution").forEach((e) => e.remove());
    if (!garder) document.querySelectorAll<HTMLElement>(".message").forEach((m) => (m.style.visibility = "hidden"));
  }, messages);
  await remplacerAdresse(page);
}

/** Les boîtes mesurées dans les autres langues ; en français, la vidéo garde ses mesures d'origine */
type Mesures = () => Promise<Record<string, Boite>>;
const autour = (b: Boite | null, marge: number): Boite => {
  if (!b) throw new Error("Élément hors de l'écran.");
  return { x: b.x - marge, y: b.y - marge, l: b.l + 2 * marge, h: b.h + 2 * marge };
};
/** Plusieurs lignes, en boîtes numérotées : « frappe1 », « frappe2 »… */
const numerotees = (nom: string, lignes: Boite[]): Record<string, Boite> => Object.fromEntries(lignes.map((l, i) => [`${nom}${i + 1}`, l]));

/**
 * Un écran, et la place des éléments que la vidéo désigne. survol : la souris reste sur cet
 * élément ; tenue : la souris reste où elle est (un champ où l'on écrit). mots : la place de
 * mots dans un élément ([sélecteur, mot]).
 */
async function capturer(
  page: Page, nom: string, cibles: Record<string, Locator> = {}, survol?: Locator | "tenue", mots: Record<string, [string, string]> = {},
  mesures?: Mesures,
): Promise<void> {
  n += 1;
  const cle = `${String(n).padStart(2, "0")}-${nom}`;
  if (survol === "tenue") {
    // rien
  } else if (survol) await survol.hover();
  else await page.mouse.move(LARGEUR - 1, HAUTEUR - 1);
  await page.waitForTimeout(700);
  await nettoyer(page);
  const places: Record<string, Boite> = {};
  for (const [quoi, cible] of Object.entries(cibles)) {
    const b = await boite(cible);
    if (b) places[quoi] = b;
  }
  for (const [quoi, [sel, mot]] of Object.entries(mots)) {
    const b = await boiteDuMot(page, sel, mot);
    if (b) places[quoi] = b;
  }
  if (LANGUE !== "fr" && mesures) Object.assign(places, await mesures());
  places._fenetre = { x: 0, y: await page.evaluate(() => window.scrollY), l: LARGEUR, h: HAUTEUR };
  boites[cle] = places;
  await page.screenshot({ path: `${dossier}/${cle}.png` });
}

/** Ce que fait « Remettre » : le texte est conservé, la scène passe « À valider » (comme eleve_remettre). */
async function remettre(scene: string, eleve: string, ilYA: string): Promise<void> {
  await sql(
    `with s as (
       update scenes set etat = 'valider', tour = tour + 1, etat_le = now() - $3::interval, prise_par_eleve = $2 where id = $1
       returning id, projet_id, enseignant_id, texte)
     insert into remises (scene_id, projet_id, enseignant_id, eleve_id, texte, remis_le)
     select id, projet_id, enseignant_id, $2, texte, now() - $3::interval from s`,
    [scene, eleve, ilYA],
  );
}

test.use(ECRAN);
test.afterAll(async () => {
  await supprimerComptes();
});

test("Relire et valider : les écrans du tuto", async ({ page, browser }) => {
  test.setTimeout(400_000);
  const { compte, base } = await adulteDuTuto(page, PROF);
  await base.from("enseignants").update({ reglages_ia: { proposer: false } }).eq("id", compte.id);
  const classe = await creerClasseDuTuto(page, CLASSE);
  await inscrireDuTuto(page, classe.id, ELEVES);
  const codes = await codesDuTuto(page, classe.id);
  const projet = await semerProjet(base, compte, "classe", "choix", TITRE_DE_L_HISTOIRE, classe.id);
  await base.from("projets").update({ visuel_defaut: "foret", ...(LANGUE === "fr" ? {} : { langue: LANGUE === "en" ? "en-GB" : LANGUE }) }).eq("id", projet);

  // Le plan tel que les tutos 4 à 6 le laissent
  await base.from("preparations").update({
    univers: UNIVERS,
    enjeu: ENJEU,
  }).eq("projet_id", projet);
  await base.from("personnages").insert({
    projet_id: projet, enseignant_id: compte.id, nom: HEROS, heros: true, rang: 0,
    description: DESCRIPTION_DU_HEROS,
  });
  const village = await semerPartie(base, projet, PARTIES.village, [{ titre: CHAPITRES.fete }, { titre: CHAPITRES.coffre, scenes: SCENES }], "jardin");
  const foret = await semerPartie(base, projet, PARTIES.foret, [{ titre: CHAPITRES.sentier }, { titre: CHAPITRES.riviere }, { titre: CHAPITRES.grottes }], "foret");
  const coeur = await semerPartie(base, projet, PARTIES.coeur, [{ titre: CHAPITRES.pierre }, { titre: CHAPITRES.gardien }], "temple");
  const chapitres = [...village.chapitres, ...foret.chapitres, ...coeur.chapitres];
  const ids = chapitres.map((c) => c.id);
  const [fete, coffre, sentier, riviere, grottes, pierre, gardien] = ids;
  const visuels: [string, string][] = [[fete, "etang"], [coffre, "village"], [sentier, "foret"], [riviere, "riviere"], [grottes, "grotte"], [pierre, "temple"], [gardien, "montagne"]];
  for (const [id, cle] of visuels) await base.from("chapitres").update({ visuel_defaut: cle }).eq("id", id);
  const eleves = await elevesDe(base, classe.id);
  const groupe = (prenoms: string[]) => prenoms.map((p) => ({ eleve: eleves[p].id }));
  await semerAttribution(base, fete, groupe(ATTRIBUTIONS.fete));
  await semerAttribution(base, coffre, groupe(ATTRIBUTIONS.coffre));
  await semerAttribution(base, sentier, groupe(ATTRIBUTIONS.sentier));
  await semerAttribution(base, riviere, groupe(ATTRIBUTIONS.riviere));
  await semerAttribution(base, grottes, groupe(ATTRIBUTIONS.grottes));
  await semerAttribution(base, pierre, groupe(ATTRIBUTIONS.pierre));
  await semerAttribution(base, gardien, groupe(ATTRIBUTIONS.gardien));

  // Les chemins du tuto 5
  const [grenier, brille, pic, cuisine] = chapitres[1].scenes;
  await semerBlocs(base, grenier, [
    choixAuto(CHOIX.grenier[0], brille), choixAuto(CHOIX.grenier[1], pic), choixAuto(CHOIX.grenier[2], cuisine),
  ]);
  await semerBlocs(base, pic, [choixAuto(CHOIX.pic[0], brille)]);
  for (const [titre, consigne] of Object.entries(AUTRES)) {
    const id = chapitres[1].scenes[SCENES.indexOf(titre)];
    await base.from("scenes").update({ consigne }).eq("id", id);
  }
  // Le tuto 6 : la consigne et la liste de « La carte qui brille », le texte de Sacha, ses coches, sa remise
  await base.from("scenes").update({ consigne: CONSIGNES.carte, verification: LISTE }).eq("id", brille);
  await semerTexte(base, brille, TEXTE);
  // les coches de l'élève : la colonne n'est pas ouverte au compte adulte
  await sql("update scenes set verification_cochee = $2 where id = $1", [brille, LISTE]);
  // Léna écrit encore la sienne (la scène voisine, au-dessus de la copie, n'est pas vide)
  await base.from("scenes").update({ prise_par_eleve: eleves[LENA].id }).eq("id", grenier);
  await semerTexte(base, grenier, TEXTE_LENA);
  // Yanis a remis la sienne un peu avant Sacha : la suivante à valider
  await semerTexte(base, pic, TEXTE_YANIS);
  await remettre(pic, eleves[YANIS].id, "40 minutes");
  await remettre(brille, eleves[SACHA].id, "25 minutes");

  // ailleurs qu'en français (où semer les textes avait effacé les choix, le rendu étant fait), « Chemins » garde les siens
  if (LANGUE !== "fr") {
    await semerBlocs(base, grenier, [...TEXTE_LENA.map((t) => recit(t)), choixAuto(CHOIX.grenier[0], brille), choixAuto(CHOIX.grenier[1], pic), choixAuto(CHOIX.grenier[2], cuisine)]);
    await semerBlocs(base, pic, [...TEXTE_YANIS.map((t) => recit(t)), choixAuto(CHOIX.pic[0], brille)]);
  }

  const colonne = page.getByRole("navigation").filter({ has: page.getByRole("link", { name: L("Parties et chapitres") }) }).first();
  const carte = (titre: string) => page.locator(".carte-chemin", { has: page.locator(".carte-chemin__titre", { hasText: titre }) });
  const suivi = colonne.getByRole("link", { name: commence("Suivi") });

  // 2 — « Chemins » du chapitre, là où le tuto 6 s'arrête, puis le Suivi, la scène « À valider », « Relire »
  await aller(page, `/projet/${projet}/chapitre/${coffre}`);
  await carte(SCENE).waitFor();
  await page.waitForTimeout(1500);
  await capturer(page, "chemins", { colonne, suivi, brille: carte(SCENE) });
  await capturer(page, "survol-suivi", { colonne, suivi }, suivi);
  // la page de la scène reste celle du français, sans scène voisine au-dessus du texte
  if (LANGUE !== "fr") {
    await semerTexte(base, grenier, TEXTE_LENA);
    await semerTexte(base, pic, TEXTE_YANIS);
  }
  await suivi.click();
  await page.waitForURL(/\/suivi/);
  await page.locator("html[data-pret]").waitFor();
  await page.waitForTimeout(1500);
  const ligne = page.locator("tr").filter({ hasText: SCENE }).last();
  const relire = ligne.getByRole("link", { name: L_dans("Relire {ref}", { ref: "" }) });
  const lignes = () => ({
    colonne, suivi, ligne, tampon: ligne.locator(".tampon, [class*='tampon']").first(), relire,
    lignePic: page.locator("tr").filter({ hasText: TITRES.pic }).last(),
    table: page.locator("table.table-scenes").first(),
  });
  await capturer(page, "suivi", lignes());
  await capturer(page, "survol-relire", lignes(), relire);

  // 3 — La scène : son texte, la fiche « Votre relecture » ; une faute corrigée sur place
  await relire.click();
  await page.waitForURL(/\/scene\//);
  await page.locator("html[data-pret]").waitFor();
  const copie = page.locator('.copie__texte[contenteditable="true"]');
  await copie.waitFor();
  await page.waitForTimeout(1500);
  const fiche = page.locator(".carnet-fiche--decision");
  const lieux = () => ({
    copie, fiche,
    tampon: page.locator("summary.tampon--menu").first(),
    valider: fiche.getByRole("button", { name: L("Valider le travail élève") }),
    reprise: fiche.getByRole("button", { name: L("Demander une reprise…") }),
    remis: fiche.locator("p").first(),
    remarque: page.locator("#remarque"),
    demander: fiche.getByRole("button", { name: L("Demander la reprise") }),
    suivante: fiche.getByRole("link", { name: commence("Suivante à valider : {ref}", { ref: "" }) }),
    ficheRemarque: page.locator(".carnet-fiche--retour"),
  });
  const mots = { faute: ['.copie__texte[contenteditable="true"]', FAUTE] as [string, string] };
  await capturer(page, "scene", lieux(), undefined, mots, async () => {
    const f = autour(await boite(fiche), 8);
    return { morceau: f, ligneFaute: (await lignesDuTexte(copie.locator("p").nth(1)))[0] };
  });
  const b = await boiteDuMot(page, '.copie__texte[contenteditable="true"]', FAUTE);
  if (!b) throw new Error("mot introuvable");
  await page.mouse.move(b.x + b.l / 2, b.y + b.h / 2);
  await capturer(page, "survol-faute", lieux(), "tenue", mots);
  await page.mouse.dblclick(b.x + b.l / 2, b.y + b.h / 2);
  await page.waitForTimeout(300);
  await capturer(page, "faute-choisie", lieux(), "tenue", mots);
  // lettre après lettre : dès la première, la sélection disparaît et le reste de la ligne se décale
  for (const [i, lettre] of [...CORRIGE].entries()) {
    await page.keyboard.type(lettre);
    const nom = i === CORRIGE.length - 1 ? "corrige" : `corrige-${i + 1}`;
    await capturer(page, nom, lieux(), "tenue", { corrige: ['.copie__texte[contenteditable="true"]', CORRIGE.slice(0, i + 1)] });
  }
  await page.waitForTimeout(3500); // enregistré
  await capturer(page, "corrige-enregistre", lieux(), undefined, { corrige: ['.copie__texte[contenteditable="true"]', CORRIGE] });

  // 4 — « Demander une reprise… », la remarque pour Sacha, « Demander la reprise »
  await capturer(page, "survol-reprise", lieux(), lieux().reprise);
  await lieux().reprise.click();
  await page.locator("#remarque").waitFor();
  await page.waitForTimeout(600);
  await capturer(page, "remarque-focus", lieux(), "tenue");
  let ecrite = 0;
  for (const [i, morceau] of REMARQUE.entries()) {
    await page.locator("#remarque").pressSequentially(morceau, { delay: 15 });
    await page.waitForTimeout(300);
    const debut = ecrite;
    ecrite += morceau.length;
    await capturer(page, `remarque-${i + 1}`, lieux(), "tenue", {}, async () => numerotees("frappe", await lignesDuTexte(page.locator("#remarque"), debut, ecrite)));
  }
  await capturer(page, "survol-demander", lieux(), lieux().demander);
  await lieux().demander.click();
  await page.locator(".carnet-fiche--retour").waitFor();
  await page.waitForTimeout(1500);
  await capturer(page, "reprise-demandee", lieux());

  // 5 — Sacha, sur son ordinateur : « Mon travail », sa scène, la remarque en grand, puis la copie
  const contexte = await browser.newContext(ECRAN);
  const s = await contexte.newPage();
  await entrerDuTuto(s, classe, SACHA, codes[SACHA]);
  await s.waitForTimeout(1200);
  const mien = s.locator("section[aria-labelledby='t-mien']");
  const ouvrir = mien.getByRole("link").filter({ hasText: /\S/ }).first();
  await capturer(s, "mon-travail", { mien, ouvrir, ligne: mien.locator("li").first() });
  await capturer(s, "survol-ouvrir", { mien, ouvrir }, ouvrir);
  await ouvrir.click();
  await s.waitForURL(/\/travail\/scene\//);
  await s.locator("html[data-pret]").waitFor();
  await s.waitForTimeout(1500);
  const grand = s.locator(".retour-grand");
  const lu = grand.getByRole("button", { name: L_dans("J’ai lu, j’écris") });
  await capturer(s, "remarque-en-grand", { grand, lu, texte: grand.locator(".retour-grand__texte") }, undefined, {}, async () => ({ morceau: autour(await boite(grand), 8) }));
  await capturer(s, "survol-lu", { grand, lu }, lu);
  await lu.click();
  const copieS = s.locator('.copie__texte[contenteditable="true"]');
  await copieS.waitFor();
  await s.waitForTimeout(1500);
  const lieuxS = () => ({
    copie: copieS,
    ficheRemarque: s.locator(".carnet-fiche--retour, [class*='retour']").first(),
    liste: s.locator(".verif").first(),
    remettre: s.getByRole("button", { name: REMETTRE }),
    pied: s.locator(".copie__pied"),
    dernier: copieS.locator("p").last(),
  });
  await capturer(s, "scene-eleve", lieuxS());
  // à la fin du dernier paragraphe, un paragraphe de plus
  const dernier = await boite(copieS.locator("p").last());
  if (!dernier) throw new Error("dernier paragraphe introuvable");
  await s.mouse.click(dernier.x + dernier.l - 4, dernier.y + dernier.h - 6);
  // ailleurs, la page est plus haute (la consigne y est dépliée) : « Fin » la ferait descendre, et le clic suffit
  if (LANGUE === "fr") await s.keyboard.press("End");
  await s.waitForTimeout(300);
  await capturer(s, "copie-focus", lieuxS(), "tenue", {}, async () => numerotees("fin", (await lignesDuTexte(copieS.locator("p").last())).slice(-1)));
  await s.keyboard.press("Enter");
  await s.keyboard.type(AJOUT, { delay: 10 });
  await s.waitForTimeout(500);
  await capturer(s, "ajout", lieuxS(), "tenue");
  await s.waitForTimeout(3000); // « Enregistré »
  await capturer(s, "ajout-enregistre", lieuxS(), undefined, {}, async () => numerotees("frappe", (await lignesDuTexte(copieS.locator("p").last())).map((l) => ({ x: l.x - 3, y: l.y - 4, l: l.l + 6, h: l.h + 8 }))));
  await capturer(s, "survol-remettre", lieuxS(), lieuxS().remettre);
  await lieuxS().remettre.click();
  await s.getByText(L_dans("{prof} relit ton texte.", { prof: PROF })).first().waitFor();
  await s.waitForTimeout(1200);
  await capturer(s, "remise", { ...lieuxS(), etat: s.locator(".copie__etat") }, undefined, {}, async () => ({ tampon: autour(await boite(s.locator(".tampon")), 0) }));

  // 6 — Chez l'enseignante : la scène de nouveau « À valider », « Valider le travail élève », la suivante
  await page.reload();
  await page.locator("html[data-pret]").waitFor();
  await copie.waitFor();
  await page.waitForTimeout(1500);
  await capturer(page, "scene-remise", lieux(), undefined, { ajout: ['.copie__texte[contenteditable="true"]', DEBUT_DE_L_AJOUT] }, async () => {
    const l = await lignesDuTexte(copie.locator("p").nth(TEXTE.length));
    const droite = Math.max(...l.map((b) => b.x + b.l));
    return { paragraphe: { x: l[0].x - 4, y: l[0].y - 5, l: droite - l[0].x + 8, h: l.at(-1)!.y + l.at(-1)!.h - l[0].y + 10 } };
  });
  await capturer(page, "survol-valider", lieux(), lieux().valider);
  await lieux().valider.click();
  await lieux().suivante.waitFor();
  await page.waitForTimeout(1200);
  await capturer(page, "validee", lieux());
  await capturer(page, "survol-suivante", lieux(), lieux().suivante);

  await contexte.close();
  ecrireBoites(dossier, "tuto-relire.spec.ts", boites);
});
