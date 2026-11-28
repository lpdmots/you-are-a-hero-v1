import { randomBytes, randomUUID } from "node:crypto";
import { test } from "@playwright/test";
import { aller, baseDe, choixAuto, connecter, recit, retenirCompte, semerAttribution, semerBlocs, semerClasse, semerJeu, semerPartie, semerProjet, semerTexte, service, sql, supprimerComptes } from "../parcours/outils";
import { cheminDansLaLangue } from "@/langues/adresses";
import type { Langue } from "@/langues/langues";

/**
 * Captures des écrans de l'adulte dans chaque langue (F16, lot 2), pour la relecture indépendante par un
 * enseignant de chaque pays. Contre le serveur local déjà lancé, sans recompiler :
 *   npx playwright test --config playwright.local.config.ts langues-ecrans
 *   LANGUE=de npx playwright test --config playwright.local.config.ts langues-ecrans
 * Un compte par langue, né dans sa langue, avec un projet semé dans la langue du pays (le contenu écrit par
 * l'adulte et les élèves est une donnée d'essai). Aucun bouton ✦ n'est cliqué. Rien n'est vérifié.
 */

type Contenu = {
  nom: string; classe: string; eleves: string[]; titre: string; perso: string;
  parties: { titre: string; chapitres: { titre: string; scenes: string[] }[] }[];
  textes: string[]; consigne: string; choix: [string, string]; objets: [string, string][]; formule: string;
};

const CONTENUS: Record<Exclude<Langue, "fr">, Contenu> = {
  en: {
    nom: "Mrs Hughes", classe: "Year 4 Oak", eleves: ["Amelia", "Oliver", "Isla", "Harry", "Ava", "George", "Freya", "Noah"],
    titre: "The Mist Ferry", perso: "The Lighthouse Keeper",
    parties: [
      { titre: "The Sunken Forest", chapitres: [{ titre: "The Edge of the Wood", scenes: ["The singing ferns", "The hollow stump", "The messenger owl", "The two paths"] }, { titre: "The Marsh", scenes: ["Will-o’-the-wisps", "The black water"] }] },
      { titre: "The River", chapitres: [{ titre: "The Last Ferry", scenes: ["The landing stage", "The silent ferryman", "The other bank"] }] },
    ],
    textes: ["A song rose from the ferns.", "Lou slipped into the hollow stump.", "The owl held a message in its beak.", "The two paths met at last."],
    consigne: "Lou hides in a hollow stump and lights the spare lantern.", choix: ["Follow the song", "Cross the bridge"],
    objets: [["Lantern", "Lights up the dark"], ["Map", "Shows the hidden paths"]], formule: "Tick the box on your adventure sheet",
  },
  de: {
    nom: "Frau Becker", classe: "Klasse 4b", eleves: ["Emma", "Noah", "Mia", "Leon", "Hannah", "Paul", "Lina", "Finn"],
    titre: "Die Nebelfähre", perso: "Der Leuchtturmwärter",
    parties: [
      { titre: "Der versunkene Wald", chapitres: [{ titre: "Der Waldrand", scenes: ["Das Lied im Farn", "Der hohle Baumstumpf", "Die Botin-Eule", "Die zwei Wege"] }, { titre: "Das Moor", scenes: ["Irrlichter", "Das schwarze Wasser"] }] },
      { titre: "Der Fluss", chapitres: [{ titre: "Die letzte Fähre", scenes: ["Der Anleger", "Der stumme Fährmann", "Das andere Ufer"] }] },
    ],
    textes: ["Aus dem Farn stieg ein Lied.", "Lou schlüpfte in den hohlen Baumstumpf.", "Die Eule hielt eine Nachricht im Schnabel.", "Endlich trafen sich die zwei Wege."],
    consigne: "Lou versteckt sich in einem hohlen Baumstumpf und zündet die Ersatzlaterne an.", choix: ["Dem Lied folgen", "Über die Brücke gehen"],
    objets: [["Laterne", "Leuchtet im Dunkeln"], ["Karte", "Zeigt die versteckten Wege"]], formule: "Kreuze das Kästchen auf deinem Abenteuerblatt an",
  },
  es: {
    nom: "Maestra López", classe: "4.º B", eleves: ["Lucía", "Hugo", "Martina", "Mateo", "Sofía", "Leo", "Julia", "Pablo"],
    titre: "El barco de la niebla", perso: "El farero",
    parties: [
      { titre: "El bosque hundido", chapitres: [{ titre: "La linde del bosque", scenes: ["El canto entre los helechos", "El tocón hueco", "La lechuza mensajera", "Los dos caminos"] }, { titre: "La ciénaga", scenes: ["Fuegos fatuos", "El agua negra"] }] },
      { titre: "El río", chapitres: [{ titre: "La última barca", scenes: ["El embarcadero", "El barquero mudo", "La otra orilla"] }] },
    ],
    textes: ["Un canto subía de los helechos.", "Lou se metió en el tocón hueco.", "La lechuza llevaba un mensaje en el pico.", "Por fin, los dos caminos se unían."],
    consigne: "Lou se esconde en un tocón hueco y enciende el farol de repuesto.", choix: ["Seguir el canto", "Cruzar el puente"],
    objets: [["Farol", "Ilumina la oscuridad"], ["Mapa", "Muestra los caminos ocultos"]], formule: "Marca la casilla en tu hoja de aventura",
  },
  it: {
    nom: "Maestra Rossi", classe: "4ª B", eleves: ["Sofia", "Leonardo", "Giulia", "Francesco", "Aurora", "Lorenzo", "Ginevra", "Tommaso"],
    titre: "Il traghetto della nebbia", perso: "Il guardiano del faro",
    parties: [
      { titre: "La foresta sommersa", chapitres: [{ titre: "Il limitare del bosco", scenes: ["Il canto tra le felci", "Il ceppo cavo", "La civetta messaggera", "I due sentieri"] }, { titre: "La palude", scenes: ["Fuochi fatui", "L’acqua nera"] }] },
      { titre: "Il fiume", chapitres: [{ titre: "L’ultimo traghetto", scenes: ["L’approdo", "Il traghettatore muto", "L’altra riva"] }] },
    ],
    textes: ["Un canto saliva dalle felci.", "Lou si infilò nel ceppo cavo.", "La civetta teneva un messaggio nel becco.", "Finalmente i due sentieri si incontravano."],
    consigne: "Lou si nasconde in un ceppo cavo e accende la lanterna di scorta.", choix: ["Seguire il canto", "Attraversare il ponte"],
    objets: [["Lanterna", "Illumina il buio"], ["Mappa", "Mostra i sentieri nascosti"]], formule: "Segna la casella sulla tua scheda d’avventura",
  },
};

const LANGUES_A_CAPTURER = (process.env.LANGUE ? [process.env.LANGUE] : Object.keys(CONTENUS)) as Exclude<Langue, "fr">[];

test.afterEach(async () => {
  await supprimerComptes();
});

for (const langue of LANGUES_A_CAPTURER) {
  test(`Écrans de l'adulte en ${langue}`, async ({ page }) => {
    test.setTimeout(900_000);
    page.setDefaultTimeout(20_000);
    const c = CONTENUS[langue];
    const dossier = `test-results/captures/langues/${langue}`;
    let n = 0;
    const capturer = async (nom: string, toute = false) => {
      n += 1;
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${dossier}/${String(n).padStart(2, "0")}-${nom}.png`, fullPage: toute });
    };
    const ouvrir = async (adresse: string, nom: string, toute = false) => {
      await aller(page, adresse);
      await capturer(nom, toute);
    };
    /** Ferme l'écran d'aide d'un onglet, s'il est là, par son bouton principal */
    const commencer = async () => {
      const bouton = page.locator(".aide-etape__cmd .btn--primaire");
      if (await bouton.isVisible().catch(() => false)) await bouton.click();
      await page.waitForTimeout(300);
    };
    /** Ouvre la première bulle « i » visible de la page */
    const bulle = async (nom: string) => {
      const i = page.locator(".bulle__i:visible").first();
      if (await i.isVisible().catch(() => false)) {
        await i.click();
        await capturer(nom);
        await page.keyboard.press("Escape");
      }
    };

    // Un compte né dans sa langue (F16-AC01) : le jeton la porte, le proxy rend ses pages dans cette langue
    const courriel = `parcours-${randomUUID()}@exemple.test`;
    const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
    const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, user_metadata: { langue } });
    if (error || !data.user) throw new Error(error?.message);
    await retenirCompte(courriel);
    const compte = { id: data.user.id, courriel, motDePasse };
    const base = await baseDe(compte);
    await base.from("enseignants").update({ nom_affiche: c.nom }).eq("id", compte.id);

    // La classe, le projet de classe à choix, ses parties, ses textes, ses états
    const classe = await semerClasse(base, c.classe, c.eleves);
    const e = classe.eleves;
    const projet = await semerProjet(base, compte, "classe", "choix", c.titre, classe.id);
    const parties = [];
    for (const [i, p] of c.parties.entries()) parties.push(await semerPartie(base, projet, p.titre, p.chapitres, i ? "mer" : "foret"));
    const [lisiere, marais] = parties[0].chapitres;
    const [bac] = parties[1].chapitres;
    const [s1, s2, s3, s4] = lisiere.scenes;
    await semerAttribution(base, lisiere.id, c.eleves.slice(0, 4).map((p) => ({ eleve: e[p].id })));
    await semerAttribution(base, marais.id, c.eleves.slice(4, 6).map((p) => ({ eleve: e[p].id })));
    await sql("update scenes set consigne = $2 where id = any($1)", [[s1, s2, s3, ...marais.scenes], c.consigne]);
    await base.from("scenes").update({ prise_par_eleve: e[c.eleves[0]].id }).in("id", [s1, s4]);
    await base.from("scenes").update({ prise_par_eleve: e[c.eleves[1]].id }).in("id", [s2, s3]);
    await semerBlocs(base, s1, [recit(c.textes[0]), choixAuto(c.choix[0], s2), choixAuto(c.choix[1], s4)]);
    await semerBlocs(base, s2, [recit(c.textes[1]), choixAuto(c.choix[0], s3)]);
    await semerTexte(base, s3, [c.textes[2]]);
    await semerTexte(base, s4, [c.textes[3]]);
    await sql("update scenes set etat = 'valider' where id = $1", [s2]);
    await sql("update scenes set etat = 'valide' where id = $1", [s3]);
    await sql("update scenes set etat = 'reprendre' where id = $1", [s4]);
    await sql("update scenes set etat = 'prete' where id = $1", [bac.scenes[0]]);
    await semerTexte(base, bac.scenes[0], [c.textes[0]]);
    await semerJeu(base, compte, projet, c.objets, [c.formule]);
    await sql("insert into encouragements (scene_id, projet_id, enseignant_id, eleve_id, categorie) values ($1, $2, $3, $4, 'effort'), ($5, $2, $3, $6, 'plume')", [s1, projet, compte.id, e[c.eleves[0]].id, s2, e[c.eleves[1]].id]);
    // Un projet personnel, histoire classique
    const perso = await semerProjet(base, compte, "personnel", "classique", c.perso, null);
    await semerPartie(base, perso, c.parties[1].titre, [c.parties[1].chapitres[0]], "mer");
    await base.from("enseignants").update({ dernier_projet_id: projet }).eq("id", compte.id);

    await page.setViewportSize({ width: 1366, height: 860 });
    // L'entrée, dans les mots de la langue, sur le site des langues, avant de se connecter
    const site = "http://onceuponaclassroom.localhost:4840";
    for (const [interne, nom] of [["/entree", "entree"], ["/entree/inscription", "inscription"], ["/entree/oubli", "oubli"]] as const) {
      await ouvrir(`${site}${cheminDansLaLangue(langue, interne)}`, nom);
    }

    await connecter(page, compte);
    await page.waitForURL(/\/projet/, { timeout: 60_000 });
    const p = `/projet/${projet}`;

    await ouvrir("/projets", "mes-projets");
    await ouvrir("/projets/nouveau", "nouveau-projet");
    await page.locator("main input[type=radio]").first().check({ force: true }).catch(() => {});
    await capturer("nouveau-projet-choix");

    // Préparation : l'aide, puis chaque étape
    await ouvrir(`${p}/preparation`, "preparation-aide");
    await commencer();
    await capturer("preparation-univers", true);
    await bulle("preparation-bulle");
    for (const etape of ["personnages", "enjeu", "etapes", "choix", "jeu"]) await ouvrir(`${p}/preparation?etape=${etape}`, `preparation-${etape}`, true);
    await ouvrir(`${p}/fiche-de-l-histoire`, "fiche-de-l-histoire", true);

    // Parties et chapitres
    await ouvrir(`${p}/plan`, "plan-aide");
    await commencer();
    await capturer("plan", true);
    await bulle("plan-bulle");
    await page.locator("main .menu-trois-points, main button[aria-haspopup=menu]").first().click().catch(() => {});
    await capturer("plan-menu");
    await page.keyboard.press("Escape");

    // Un chapitre : « Chemins », puis « Scènes »
    await ouvrir(`${p}/chapitre/${lisiere.id}`, "chapitre-chemins");
    await page.locator(".react-flow__node").first().click().catch(() => {});
    await capturer("chapitre-chemins-scene");
    await ouvrir(`${p}/chapitre/${lisiere.id}?vue=scenes`, "chapitre-scenes", true);
    await ouvrir(`${p}/chapitre/${marais.id}?vue=scenes`, "chapitre-vide", true);

    // Une scène écrite, avec ses choix ; une à valider ; une vide
    await ouvrir(`${p}/scene/${s1}`, "scene-ecrite", true);
    await page.locator(".tampon__chevron").first().click().catch(() => {});
    await capturer("scene-menu-etat");
    await page.keyboard.press("Escape");
    await page.locator(".phrase-choix").first().click().catch(() => {});
    await capturer("scene-choix-panneau");
    await ouvrir(`${p}/scene/${s2}`, "scene-a-valider", true);
    await ouvrir(`${p}/scene/${s4}`, "scene-a-reprendre", true);
    await ouvrir(`${p}/scene/${marais.scenes[0]}`, "scene-vide", true);
    await page.locator(".copie__texte").first().click().catch(() => {});
    await page.keyboard.type("/");
    await capturer("scene-menu-inserer");
    await page.keyboard.press("Escape");

    // Suivi, fiches
    await ouvrir(`${p}/suivi`, "suivi-aide");
    await commencer();
    await capturer("suivi", true);
    await bulle("suivi-bulle");
    await ouvrir(`${p}/suivi?direct=1&etat=valider`, "suivi-a-valider");
    await ouvrir(`${p}/suivi?direct=1&vue=eleves`, "suivi-eleves", true);
    await ouvrir(`${p}/fiches`, "fiches", true);

    // Livre : relire, vérifier les chemins, mettre en page, imprimer et partager
    await ouvrir(`${p}/livre?etape=relire`, "livre-relire-aide");
    await commencer();
    await capturer("livre-relire", true);
    await ouvrir(`${p}/livre?etape=chemins`, "livre-chemins-aide");
    await commencer();
    await capturer("livre-chemins", true);
    await ouvrir(`${p}/livre?etape=page`, "livre-page", true);
    await ouvrir(`${p}/livre?etape=sortie`, "livre-sortie", true);
    await ouvrir(`${p}/livre?etape=sortie&volet=partager`, "livre-partager", true);

    await ouvrir(`${p}/reglages`, "reglages-du-projet", true);
    await ouvrir(`${p}/lecture`, "lecture-d-essai");

    // Le projet personnel
    await ouvrir(`/projet/${perso}/preparation`, "perso-preparation");
    await commencer();
    await ouvrir(`/projet/${perso}/suivi`, "perso-suivi", true);
    await ouvrir(`/projet/${perso}/livre`, "perso-livre", true);

    // Classes
    await ouvrir("/classes", "classes-aide");
    await commencer();
    await capturer("classes", true);
    await ouvrir(`/classes/${classe.id}`, "classe", true);
    await bulle("classe-bulle");
    await ouvrir(`/classes/${classe.id}/inscrire`, "inscrire", true);

    // Mon compte, le menu du nom, la colonne repliée, le téléphone
    await ouvrir("/compte", "mon-compte", true);
    await page.locator("[aria-label] .colonne__nom, nav + div button").first().click().catch(() => {});
    await capturer("menu-du-nom");
    await page.keyboard.press("Escape");
    await page.setViewportSize({ width: 390, height: 844 });
    await ouvrir("/projets", "mes-projets-390", true);
    await ouvrir(`${p}/scene/${s1}`, "scene-390", true);
    await page.setViewportSize({ width: 1366, height: 860 });
  });
}
