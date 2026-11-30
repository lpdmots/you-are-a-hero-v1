import { writeFileSync } from "node:fs";
import { test, type Locator, type Page } from "@playwright/test";
import { aller, supprimerComptes } from "../parcours/outils";
import { CHOIX, HISTOIRE_A_VERIFIER, OUBLIE, RECHERCHE_DES_GROTTES, SCENES } from "./histoire-des-tutos";
import { type Boite, dossierDesCaptures, ECRAN, ecrireBoites, L, L_dans, L_ou, LANGUE, remplacerAdresse } from "./langue-des-tutos";
import { adulteDuLivre, apercuPret, boiteDuMot, colonneDuProjet, commencePar, semerLeLivre, suivreLApercu } from "./livre-des-tutos";

/**
 * Les vrais écrans du tuto « Vérifier les chemins » (V1/video/tuto-verifier-chemins/SCRIPT.md), joués
 * sur la base locale : npx playwright test --config playwright.local.config.ts tuto-verifier-chemins
 *
 * Même méthode que tuto-relire-livre.spec.ts : chaque écran en PNG (1440 × 810, densité 2) et
 * boites.json / boites.js, la place de ce que la vidéo vise. Ce n'est pas un test.
 * Dans une autre langue : LANGUE=de devant la commande (F16, lot 10) ; l'histoire est dans
 * histoire-des-tutos.ts, le livre semé et la place d'un mot dans l'aperçu dans livre-des-tutos.ts.
 * La suite du tuto 8 : « Le secret de la forêt bleue » est relu (« Livre relu. »). Le livre a deux
 * points : « Suivre le hibou » ne mène nulle part (Rayan a oublié de le relier), qu'on relie dans la
 * scène ouverte à côté ; « Le passage secret », où aucun chemin ne mène (une énigme écrite dans le
 * texte, sans lien caché), qu'on garde par « C'est voulu ». Puis la lecture d'essai, et « J'ai vérifié
 * les chemins ». Inventé pour la vidéo, sur un compte d'essai supprimé à la fin ; les images viennent
 * de V1/video/tuto-relire-livre/images/. Les aides de l'IA sont éteintes.
 */
const dossier = dossierDesCaptures("tuto-verifier-chemins");
const LARGEUR = 1440;
const HAUTEUR = 810;

const boites: Record<string, Record<string, Boite>> = {};
let n = 0;

async function boite(cible: Locator): Promise<Boite | null> {
  if (!(await cible.count())) return null;
  const b = await cible.first().boundingBox({ timeout: 3000 }).catch(() => null);
  if (!b) return null;
  return { x: Math.round(b.x), y: Math.round(b.y), l: Math.round(b.width), h: Math.round(b.height) };
}

/** Nettoie l'écran : badge du serveur de développement, messages, adresse locale. */
async function nettoyer(page: Page, messages = false): Promise<void> {
  if (!messages) await page.evaluate(() => document.querySelectorAll<HTMLElement>(".message").forEach((m) => (m.style.visibility = "hidden")));
  await remplacerAdresse(page);
}

/**
 * Un écran, et la place des éléments que la vidéo désigne. survol : la souris reste sur cet
 * élément ; tenue : la souris reste où elle est. mots : la place de mots dans un élément ;
 * autres : des places déjà mesurées (un mot de l'aperçu) ; message : le message reste à l'écran.
 */
async function capturer(
  page: Page, nom: string, cibles: Record<string, Locator> = {}, survol?: Locator | "tenue", mots: Record<string, [string, string]> = {},
  { autres = {}, message = false }: { autres?: Record<string, Boite>; message?: boolean } = {},
): Promise<void> {
  n += 1;
  const cle = `${String(n).padStart(2, "0")}-${nom}`;
  if (survol === "tenue") {
    // rien
  } else if (survol) await survol.hover();
  else await page.mouse.move(LARGEUR - 1, HAUTEUR - 1);
  // un message s'efface de lui-même : il se prend aussitôt
  if (!message) await page.waitForTimeout(700);
  await nettoyer(page, message);
  const places: Record<string, Boite> = {};
  for (const [quoi, cible] of Object.entries(cibles)) {
    const b = await boite(cible);
    if (b) places[quoi] = b;
  }
  for (const [quoi, [sel, mot]] of Object.entries(mots)) {
    const b = await boiteDuMot(page, sel, mot);
    if (b) places[quoi] = b;
  }
  Object.assign(places, autres);
  places._fenetre = { x: 0, y: await page.evaluate(() => window.scrollY), l: LARGEUR, h: HAUTEUR };
  boites[cle] = places;
  await page.screenshot({ path: `${dossier}/${cle}.png` });
}

test.use(ECRAN);
test.afterAll(async () => {
  await supprimerComptes();
});

/** L'arbre d'accessibilité de la page, pour régler le script (ARBRE=1). */
async function arbre(page: Page, nom: string): Promise<void> {
  if (!process.env.ARBRE) return;
  writeFileSync(`${dossier}/arbre-${nom}.txt`, await page.locator("body").ariaSnapshot());
}

test("Vérifier les chemins : les écrans du tuto", async ({ page }) => {
  test.setTimeout(600_000);
  const { compte, base } = await adulteDuLivre(page);
  // Tout est prêt ; le livre relu au tuto 8 : le Livre se rouvre sur « Relire »
  const { projet, ids } = await semerLeLivre(base, compte, HISTOIRE_A_VERIFIER, {
    largeur: (cle) => (cle === "fete" ? 65 : 100),
    apres: async () => ({ livre_relu_le: new Date().toISOString(), derniere_etape_livre: "relire" }),
  });
  const livreCompose = suivreLApercu(page);

  const colonne = colonneDuProjet(page);
  const livre = colonne.getByRole("link", { name: commencePar("Livre") });

  // 2 — Parties et chapitres, puis « Livre », qui se rouvre sur « Relire » ; puis « Vérifier les chemins »
  await aller(page, `/projet/${projet}/plan`);
  await page.locator("html[data-pret]").waitFor();
  await page.waitForTimeout(2000);
  await capturer(page, "plan", { colonne, livre });
  await capturer(page, "survol-livre", { colonne, livre }, livre);
  await livre.click();
  await page.waitForURL(/\/livre/);
  await page.locator("html[data-pret]").waitFor();
  await apercuPret(page);
  await page.waitForTimeout(2500);
  const etapes = page.getByRole("navigation", { name: L("Étapes du livre") });
  const verifier = etapes.getByRole("link").filter({ hasText: L_dans("Vérifier les chemins") });
  const tache = (nom: RegExp) => page.locator(".fil__b").filter({ hasText: nom }).first();
  const point = (quoi: string | RegExp) => page.locator(".point").filter({ hasText: quoi }).first();
  const lieuxL = () => ({
    colonne, livre, etapes, verifier,
    relire: etapes.getByRole("link").filter({ hasText: L_dans("Relire") }),
    fiche: page.locator(".carnet-fiche--decision.controles"),
    taches: page.locator(".fil-taches"),
    departFins: tache(L_dans("Départ et fins")),
    choix: tache(L_dans("Choix à relier")),
    passages: tache(L_dans("Passages à confirmer")),
    essai: tache(L_dans("Tester la lecture")),
    panneau: page.locator(".tache-panneau"),
    ok: page.locator(".tache-panneau .tache__ok").first(),
    points: page.locator(".tache-panneau .points"),
    pointChoix: point(OUBLIE),
    pointPassage: point(L_dans("Aucun chemin n’y mène.")),
    ouvrir: page.locator(".tache-panneau .point").first().getByRole("button", { name: L("Ouvrir la scène") }),
    voirChemins: page.locator(".tache-panneau .point__chemins").first(),
    voulu: page.locator(".tache-panneau").getByRole("button", { name: L("C’est voulu") }),
    acceptes: page.locator(".tache-panneau .acceptes"),
    continuer: page.getByRole("button", { name: L("Continuer") }),
    tester: page.locator(".tache-panneau").getByRole("link", { name: L("Tester la lecture") }),
    declarer: page.getByRole("button", { name: L("J’ai vérifié les chemins") }),
    suite: page.locator(".controles__suite"),
    message: page.locator(".message").first(),
    apercu: page.locator(".apercu"),
  });
  await capturer(page, "livre", lieuxL());
  await arbre(page, "livre");
  await capturer(page, "survol-verifier", lieuxL(), verifier);
  await verifier.click();
  await page.locator(".carnet-fiche--decision.controles").waitFor();
  await page.waitForTimeout(1500);
  await capturer(page, "chemins", lieuxL());
  await arbre(page, "chemins");
  await capturer(page, "survol-depart", lieuxL(), lieuxL().departFins);
  await lieuxL().departFins.click();
  await capturer(page, "depart-fins", lieuxL());
  await capturer(page, "survol-continuer-choix", lieuxL(), lieuxL().continuer);
  await lieuxL().continuer.click();
  await capturer(page, "choix", lieuxL());

  // 3 — « Ouvrir la scène » : la scène de Rayan à côté de l'aperçu, son choix ouvert ; on le relie
  await capturer(page, "survol-ouvrir", lieuxL(), lieuxL().ouvrir);
  await lieuxL().ouvrir.click();
  const copieA = page.locator('.a-cote .copie__texte[contenteditable="true"]');
  await copieA.waitFor({ timeout: 30_000 });
  await page.waitForTimeout(2500);
  const lieuxA = () => ({
    ...lieuxL(),
    aCote: page.locator(".a-cote"),
    tete: page.locator(".a-cote__tete"),
    copie: copieA,
    fermer: page.locator(".a-cote__fermer"),
    reglages: page.locator(".livre-plan__panneau"),
    panneauChoix: page.locator(".cx").first(),
    choisir: page.locator(".cx").first().getByRole("button", { name: L_ou("Choisir…", "Changer…") }),
    phrase: page.locator(".cx").first().locator(".cx-forme .cx-entete"),
    choisie: page.locator(".apercu__choisie").first(),
  });
  const champPhrase = page.locator(".cx").first().locator(".cx-phrase");
  await capturer(page, "a-cote", lieuxA());
  await arbre(page, "a-cote");
  const reglages = page.locator(".livre-plan__panneau");
  const choisir = reglages.getByRole("button", { name: L("Choisir…") });
  await capturer(page, "survol-choisir", lieuxA(), choisir);
  await choisir.click();
  await page.waitForTimeout(800);
  const demande = reglages.locator("#cx-demande");
  const lieuxD = () => ({ ...lieuxA(), demande, liste: reglages.locator(".cx-issues ul").first(), grottes: reglages.locator(".cx-issues li").filter({ hasText: SCENES.grotte }).first() });
  await capturer(page, "choisir", lieuxD(), "tenue");
  await arbre(page, "choisir");
  await demande.click();
  await page.keyboard.type(RECHERCHE_DES_GROTTES, { delay: 60 });
  // les scènes trouvées par leur texte arrivent après celles trouvées par leur titre
  await reglages.locator(".cx-liste__extrait").first().waitFor();
  await page.waitForTimeout(1200);
  await capturer(page, "cherche", lieuxD(), "tenue");
  await capturer(page, "survol-grottes", lieuxD(), lieuxD().grottes);
  await lieuxD().grottes.click();
  await page.waitForTimeout(3500);
  // la destination (son numéro, son titre) et le champ de la phrase ; en français, la scène les mesure sur l'écran
  const numero = (await boite(page.locator(".cx-dest__n")))!;
  const nom = (await boiteDuMot(page, ".cx-dest__nom", SCENES.grotte))!;
  const champ = (await boite(champPhrase))!;
  const destination: Boite = { x: numero.x, y: Math.min(numero.y, nom.y), l: nom.x + nom.l - numero.x, h: Math.max(numero.y + numero.h, nom.y + nom.h) - Math.min(numero.y, nom.y) };
  await capturer(page, "relie", lieuxA(), undefined, {}, { autres: LANGUE === "fr" ? {} : { destination, champ } });
  await arbre(page, "relie");
  // l'aperçu se recompose avec le numéro du choix relié
  await page.waitForTimeout(4000);
  await apercuPret(page);
  await page.waitForTimeout(2000);
  // « Suivre le hibou : rends-toi au 12. » dans l'aperçu : la phrase du choix, telle qu'elle est dans le panneau
  const phrase = (await champPhrase.innerText()).trim();
  const renvoi: Record<string, Boite> = {};
  if (LANGUE !== "fr") {
    const ligne = await livreCompose.mot(phrase, { scene: ids.get("yeux")! });
    renvoi.renvoi = { ...ligne, y: ligne.y - 4, h: ligne.h + 8 };
  }
  await capturer(page, "relie-apercu", lieuxA(), undefined, {}, { autres: renvoi });

  // « Fermer » : la fiche revient, « Choix à relier » coché
  await capturer(page, "survol-fermer", lieuxA(), lieuxA().fermer);
  await lieuxA().fermer.click();
  await page.locator(".fil-taches").waitFor();
  await page.waitForTimeout(2500);
  await capturer(page, "fiche-revenue", lieuxL());
  await arbre(page, "fiche-revenue");
  if (!(await lieuxL().pointPassage.count())) {
    await lieuxL().passages.click();
    await page.waitForTimeout(800);
    await capturer(page, "passages", lieuxL());
  }

  // 4 — « Aucun chemin n'y mène » : « C'est voulu »
  await capturer(page, "survol-voulu", lieuxL(), lieuxL().voulu);
  await lieuxL().voulu.click();
  await page.locator(".tache-panneau .acceptes").waitFor({ timeout: 15_000 });
  await page.waitForTimeout(600);
  // le message, gardé à l'écran
  await capturer(page, "voulu-message", lieuxL(), undefined, {}, { message: true });
  await page.waitForTimeout(6000);
  await capturer(page, "voulu", lieuxL());
  await arbre(page, "voulu");

  // 5 — « Continuer » : « Tester la lecture » ; la lecture d'essai, deux choix suivis, puis « Quitter »
  await capturer(page, "survol-continuer-essai", lieuxL(), lieuxL().continuer);
  await lieuxL().continuer.click();
  await page.waitForTimeout(800);
  await capturer(page, "essai", lieuxL());
  await capturer(page, "survol-tester", lieuxL(), lieuxL().tester);
  await lieuxL().tester.click();
  await page.waitForURL(/\/lecture/);
  await page.locator("html[data-pret]").waitFor();
  await page.waitForTimeout(1500);
  const commencer = page.getByRole("link", { name: L("Commencer au départ") });
  const lieuxE = () => ({
    commencer,
    quitter: page.getByRole("link", { name: L("Quitter") }).or(page.getByRole("button", { name: L("Quitter") })).first(),
    choix: page.locator(".lu-choix-liste").last(),
    grenier: page.locator(".lu-choix").filter({ hasText: CHOIX.fete[1] }).last(),
    coffre: page.locator(".lu-choix").filter({ hasText: CHOIX.grenier[0] }).last(),
    article: page.locator("main article").last(),
    accueil: page.locator(".lecture__departs .carnet-fiche").first(),
  });
  await capturer(page, "par-ou", lieuxE());
  await arbre(page, "par-ou");
  await capturer(page, "survol-commencer", lieuxE(), commencer);
  await commencer.click();
  await page.locator(".lu-choix").first().waitFor({ timeout: 30_000 });
  await page.waitForTimeout(2500);
  await capturer(page, "lecture-1", lieuxE());
  await arbre(page, "lecture-1");
  // un choix suivi : le grenier ; puis un second : le coffre
  await capturer(page, "survol-grenier", lieuxE(), lieuxE().grenier);
  await lieuxE().grenier.click();
  await page.waitForTimeout(2000);
  await capturer(page, "lecture-2", lieuxE());
  await arbre(page, "lecture-2");
  await capturer(page, "survol-coffre", lieuxE(), lieuxE().coffre);
  await lieuxE().coffre.click();
  await page.waitForTimeout(2000);
  await capturer(page, "lecture-3", lieuxE());
  await capturer(page, "survol-quitter", lieuxE(), lieuxE().quitter);
  await lieuxE().quitter.click();
  await page.waitForURL(/\/livre/);
  await page.locator("html[data-pret]").waitFor();
  await page.locator(".carnet-fiche--decision.controles").waitFor();
  await apercuPret(page);
  await page.waitForTimeout(2500);
  await capturer(page, "retour-livre", lieuxL());
  await arbre(page, "retour-livre");
  if (!(await lieuxL().declarer.count())) {
    await lieuxL().essai.click();
    await page.waitForTimeout(800);
    await capturer(page, "retour-essai", lieuxL());
  }
  await capturer(page, "survol-declarer", lieuxL(), lieuxL().declarer);
  await lieuxL().declarer.click();
  await page.locator(".tache-panneau").getByText(L_dans("Chemins vérifiés.")).waitFor();
  await page.waitForTimeout(2000);
  await capturer(page, "verifie", lieuxL());

  // 6 — « Étape suivante : Mettre en page »
  await capturer(page, "survol-suite", lieuxL(), lieuxL().suite);

  ecrireBoites(dossier, "tuto-verifier-chemins.spec.ts", boites);
});
