import { randomBytes, randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { test, type Browser, type Locator, type Page } from "@playwright/test";
import { createTranslator } from "next-intl";
import { aller, baseDe, choixAuto, connecter, ecrire, elevesDe, masquerAides, recit, retenirCompte, semerAttribution, semerBlocs, semerPartie, semerProjet, service, sql, supprimerComptes } from "../parcours/outils";
import { CATALOGUES } from "@/langues/catalogues";
import type { Langue } from "@/langues/langues";

/**
 * Captures de la fiche de l'élève « J'écris sur le site » dans chaque langue (F16, lot 9), sœur de `fiche-eleve.spec.ts` : le
 * même parcours d'un élève, la même histoire d'essai que les captures des pages publiques, contre le serveur local déjà lancé :
 *   npx playwright test --config playwright.local.config.ts langues-fiche-eleve
 *   LANGUE=de npx playwright test --config playwright.local.config.ts langues-fiche-eleve
 * Elles s'écrivent dans ressources/sur-le-site/captures/<langue>/, en double définition (le compositeur les ramène à leur
 * taille imprimée). Ce n'est pas un test : rien n'y est vérifié. Aucune aide d'IA n'est demandée.
 */
type Contenu = {
  prof: string; classe: string; fuseau: string; identifiant: string; colle: string; eleves: string[]; titre: string; partie: string; chapitres: [string, string];
  scenes: [string, string]; autel: string; recitDuDepart: string; choix: [string, string]; suivre: string; consigne: string; liste: [string, string, string];
  texte: string; suite: string; remarque: string; dIci: string;
};

const CONTENUS: Record<Exclude<Langue, "fr">, Contenu> = {
  en: {
    prof: "Mrs Hughes", classe: "Year 5", fuseau: "Europe/London", identifiant: "year-5-hughes", colle: "Amelia\t\nOliver\t\nIsla\t", eleves: ["Amelia", "Oliver", "Isla"],
    titre: "The Mist Ferry", partie: "The Sunken Forest", chapitres: ["The Edge of the Wood", "The Sanctuary"], scenes: ["The song in the ferns", "The bridge in the mist"], autel: "The altar",
    recitDuDepart: "A song rose from the ferns, so sweet that Lou stopped to listen. At the end of the path, an old bridge vanished into the mist.",
    choix: ["Cross the bridge", "Enter the sanctuary"], suivre: "Follow the voice",
    consigne: "Lou crosses the bridge in the mist and hears someone calling.", liste: ["Describe the bridge and the mist.", "Write what Lou hears.", "Show how Lou feels."],
    texte: "Lou stepped onto the old bridge. The planks creaked, and the mist was so thick that the far bank had disappeared. Suddenly, a voice called Lou’s name.", suite: " Lou’s heart began to pound.",
    remarque: "Tell us how Lou feels when the voice calls.", dIci: "Amelia",
  },
  de: {
    prof: "Frau Becker", classe: "Klasse 4b", fuseau: "Europe/Berlin", identifiant: "klasse-4b-becker", colle: "Emma\t\nNoah\t\nMia\t", eleves: ["Emma", "Noah", "Mia"],
    titre: "Die Nebelfähre", partie: "Der versunkene Wald", chapitres: ["Der Waldrand", "Das Heiligtum"], scenes: ["Das Lied im Farn", "Die Brücke im Nebel"], autel: "Der Altar",
    recitDuDepart: "Aus dem Farn stieg ein Lied, so schön, dass Lou stehen blieb und lauschte. Am Ende des Pfads verschwand eine alte Brücke im Nebel.",
    choix: ["Über die Brücke gehen", "Das Heiligtum betreten"], suivre: "Der Stimme folgen",
    consigne: "Lou geht im Nebel über die Brücke und hört jemanden rufen.", liste: ["Die Brücke und den Nebel beschreiben.", "Schreiben, was Lou hört.", "Zeigen, was Lou fühlt."],
    texte: "Lou setzte den Fuß auf die alte Brücke. Die Bretter knarrten, und der Nebel war so dicht, dass das andere Ufer verschwunden war. Plötzlich rief eine Stimme Lous Namen.", suite: " Lous Herz begann zu klopfen.",
    remarque: "Schreib, was Lou fühlt, als die Stimme ruft.", dIci: "Emma",
  },
  es: {
    prof: "la maestra López", classe: "5.º B", fuseau: "Europe/Madrid", identifiant: "quinto-b-lopez", colle: "Lucía\t\nHugo\t\nMateo\t", eleves: ["Lucía", "Hugo", "Mateo"],
    titre: "El barco de la niebla", partie: "El bosque hundido", chapitres: ["La linde del bosque", "El santuario"], scenes: ["El canto entre los helechos", "El puente de niebla"], autel: "El altar",
    recitDuDepart: "Un canto subía de los helechos, tan dulce que Lou se paró a escuchar. Al final del sendero, un viejo puente desaparecía en la niebla.",
    choix: ["Cruzar el puente", "Entrar en el santuario"], suivre: "Seguir la voz",
    consigne: "Lou cruza el puente entre la niebla y oye que alguien llama.", liste: ["Describir el puente y la niebla.", "Escribir lo que oye Lou.", "Mostrar lo que siente Lou."],
    texte: "Lou puso el pie en el viejo puente. Las tablas crujían, y la niebla era tan espesa que no se veía la otra orilla. De pronto, una voz gritó su nombre.", suite: " Su corazón empezó a latir muy fuerte.",
    remarque: "Cuenta lo que siente Lou cuando oye la voz.", dIci: "Lucía",
  },
  it: {
    prof: "la maestra Rossi", classe: "5ª B", fuseau: "Europe/Rome", identifiant: "quinta-b-rossi", colle: "Sofia\t\nLeonardo\t\nGiulia\t", eleves: ["Sofia", "Leonardo", "Giulia"],
    titre: "Il traghetto della nebbia", partie: "La foresta sommersa", chapitres: ["Il limitare del bosco", "Il santuario"], scenes: ["Il canto tra le felci", "Il ponte nella nebbia"], autel: "L’altare",
    recitDuDepart: "Un canto saliva dalle felci, così dolce che Lou si fermò ad ascoltare. In fondo al sentiero, un vecchio ponte spariva nella nebbia.",
    choix: ["Attraversare il ponte", "Entrare nel santuario"], suivre: "Seguire la voce",
    consigne: "Lou attraversa il ponte nella nebbia e sente qualcuno che chiama.", liste: ["Descrivere il ponte e la nebbia.", "Scrivere che cosa sente Lou.", "Mostrare che cosa prova Lou."],
    texte: "Lou mise il piede sul vecchio ponte. Le assi scricchiolavano, e la nebbia era così fitta che l’altra riva non si vedeva più. All’improvviso, una voce chiamò il suo nome.", suite: " Il cuore cominciò a battere forte.",
    remarque: "Racconta che cosa prova Lou quando sente la voce.", dIci: "Sofia",
  },
};

const A_JOUER = (process.env.LANGUE ? [process.env.LANGUE] : Object.keys(CONTENUS)) as Exclude<Langue, "fr">[];
const SITE = "http://onceuponaclassroom.localhost:4840";
/** Le repère autour du bouton à cliquer : un trait orangé, lisible aussi en photocopie */
const REPERE = "3px solid #e0761f";

test.afterEach(async () => {
  await supprimerComptes();
});

for (const langue of A_JOUER) {
  test(`fiche de l'élève en ${langue}`, async ({ browser }: { browser: Browser }) => {
    test.setTimeout(900_000);
    const c = CONTENUS[langue];
    const t = createTranslator({ locale: langue, messages: CATALOGUES[langue] }) as unknown as (cle: string, valeurs?: Record<string, string | number>) => string;
    const dossier = `../ressources/sur-le-site/captures/${langue}`;
    mkdirSync(dossier, { recursive: true });
    const capturer = async (page: Page, nom: string, zone: Locator[], boutons: Locator[] = [], marge = 14, dedans = false) => {
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
      for (const b of boutons) {
        await b.evaluate((el, [repere, decalage]) => {
          (el as HTMLElement).style.outline = repere;
          (el as HTMLElement).style.outlineOffset = decalage;
        }, [REPERE, dedans ? "-3px" : "3px"]);
      }
      await page.waitForTimeout(500);
      const boites = await Promise.all(zone.map(async (z) => (await z.boundingBox())!));
      const x = Math.max(0, Math.min(...boites.map((b) => b.x)) - marge);
      const y = Math.max(0, Math.min(...boites.map((b) => b.y)) - marge);
      const droite = Math.max(...boites.map((b) => b.x + b.width)) + marge;
      const bas = Math.max(...boites.map((b) => b.y + b.height)) + marge;
      await page.screenshot({ path: `${dossier}/${nom}.jpg`, type: "jpeg", quality: 86, clip: { x, y, width: droite - x, height: bas - y } });
      for (const b of boutons) await b.evaluate((el) => ((el as HTMLElement).style.outline = ""));
    };

    // ——— L'adulte et sa classe ———
    const courriel = `parcours-${randomUUID()}@exemple.test`;
    const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
    const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, user_metadata: { langue } });
    if (error || !data.user) throw new Error(error?.message);
    await retenirCompte(courriel);
    const compte = { id: data.user.id, courriel, motDePasse };
    const base = await baseDe(compte);
    await base.from("enseignants").update({ nom_affiche: c.prof }).eq("id", compte.id);
    await masquerAides(base, compte);
    const adulte = await (await browser.newContext({ locale: langue, timezoneId: c.fuseau, viewport: { width: 1366, height: 860 } })).newPage();
    adulte.setDefaultTimeout(25_000);
    await connecter(adulte, compte);
    await adulte.waitForURL(/\/projets$/, { timeout: 60_000 });
    await aller(adulte, "/classes?nouvelle=1");
    await adulte.locator("#classe-nom").fill(c.classe);
    const identifiant = `essai${randomBytes(5).toString("hex")}`;
    await adulte.locator("#classe-identifiant").fill(identifiant);
    await adulte.getByRole("button", { name: t("classes.nouvelle.creer"), exact: true }).click();
    await adulte.waitForURL(/\/classes\/[0-9a-f-]{36}/);
    const classeId = adulte.url().match(/\/classes\/([0-9a-f-]{36})/)![1];
    await aller(adulte, `/classes/${classeId}/inscrire`);
    await adulte.getByLabel(t("classes.inscrire.prenomLigne", { n: 1 }), { exact: true }).evaluate((champ, colle) => {
      const donnees = new DataTransfer();
      donnees.setData("text/plain", colle);
      champ.dispatchEvent(new ClipboardEvent("paste", { clipboardData: donnees, bubbles: true, cancelable: true }));
    }, c.colle);
    await adulte.getByRole("button", { name: t("classes.inscrire.continuer"), exact: true }).click();
    await adulte.locator("button.btn--primaire").last().click();
    await adulte.waitForURL(new RegExp(`/classes/${classeId}\\?`));
    const eleves = await elevesDe(base, classeId);
    await aller(adulte, `/classes/${classeId}/imprimer?quoi=affiche`);
    const [, , motDePasseDeClasse] = await adulte.locator(".feuille ol li span").allTextContents();
    await aller(adulte, `/classes/${classeId}/imprimer`);
    const prenom = c.dIci;
    const etiquettes = await adulte.locator(".feuille > div").evaluateAll((els) => els.map((el) => (el as HTMLElement).innerText));
    const code = etiquettes.find((x) => x.includes(prenom))!.match(/(\d) (\d) (\d) (\d)/)!.slice(1).join("");

    // ——— L'histoire : le départ écrit et validé, le pont que l'élève écrit ———
    const projet = await semerProjet(base, compte, "classe", "choix", c.titre, classeId);
    await base.from("projets").update({ langue: langue === "en" ? "en-GB" : langue }).eq("id", projet);
    const { chapitres } = await semerPartie(base, projet, c.partie, [{ titre: c.chapitres[0], scenes: [...c.scenes] }, { titre: c.chapitres[1], scenes: [c.autel] }], "foret");
    const [depart, pont] = chapitres[0].scenes;
    const [autel] = chapitres[1].scenes;
    await semerAttribution(base, chapitres[0].id, [{ eleve: eleves[prenom].id }]);
    await semerBlocs(base, depart, [recit(c.recitDuDepart), choixAuto(c.choix[0], pont), choixAuto(c.choix[1], autel)]);
    await sql("update scenes set etat = 'valide', prise_par_eleve = $1 where id = $2", [eleves[prenom].id, depart]);
    await base.from("projets").update({ depart_scene_id: depart }).eq("id", projet);
    await base.from("scenes").update({ prise_par_eleve: eleves[prenom].id, consigne: c.consigne, verification: [...c.liste] }).eq("id", pont);

    // ——— L'élève ———
    const poste = await browser.newContext({ locale: langue, timezoneId: c.fuseau, viewport: { width: 1180, height: 760 }, deviceScaleFactor: 2 });
    const p = await poste.newPage();
    p.setDefaultTimeout(25_000);
    const ici = (chemin: string) => aller(p, `${SITE}${chemin}`);
    const entree = { en: "/class", de: "/de/klasse", es: "/es/clase", it: "/it/classe" }[langue];

    // 1. Entrer dans la classe : un identifiant lisible le temps de la capture, puis les vrais pour entrer
    await p.goto(`${SITE}${entree}`);
    await p.waitForLoadState("networkidle").catch(() => {});
    const champIdentifiant = p.locator("input[name=identifiant]");
    const champMotDePasse = p.locator("input[name=mot-de-passe]");
    const entrer = p.getByRole("button", { name: t("eleves.entree.entrer"), exact: true });
    await champIdentifiant.fill(c.identifiant);
    await champMotDePasse.fill(motDePasseDeClasse);
    await capturer(p, "1-entrer", [p.getByText(t("eleves.entree.identifiant"), { exact: true }), champIdentifiant, champMotDePasse, entrer], [entrer]);
    await champIdentifiant.fill(identifiant);
    await entrer.click();
    await p.waitForURL(/\/classe\/qui$/);

    // 2. Le prénom, puis le code
    const moi = p.getByRole("button", { name: prenom, exact: true });
    await moi.click();
    const chiffre = p.getByLabel(t("eleves.qui.chiffre", { n: 1 }));
    await chiffre.waitFor();
    await capturer(p, "2-prenom-et-code", [p.getByRole("button", { name: c.eleves.toSorted((a, b) => a.localeCompare(b, langue))[0], exact: true }), moi, p.getByRole("region", { name: t("eleves.qui.code") })], [moi, p.getByRole("group", { name: t("eleves.qui.cases") })]);
    await chiffre.pressSequentially(code);
    await p.waitForURL(/\/travail$/);

    // 3. Mon travail : la scène à écrire
    const mesScenes = p.getByRole("region", { name: t("eleves.mesScenes.titre") });
    const ecrireBouton = mesScenes.getByRole("link", { name: new RegExp(t("eleves.mesScenes.scene.boutons.ecrire")) }).first();
    await capturer(p, "3-mon-travail", [mesScenes], [ecrireBouton], 8);

    // 4. Écrire, cocher « J'ai pensé à »
    await ici(`/travail/scene/${pont}`);
    await ecrire(p, c.texte);
    for (const element of c.liste.slice(0, 2)) await p.getByRole("checkbox", { name: element }).check();
    await p.waitForTimeout(2_600);
    const consigne = p.getByRole("region", { name: t("eleveScene.scene.consigne") });
    await capturer(p, "4-ecrire", [p.getByText(t("eleveScene.scene.tonTexte"), { exact: true }), p.locator(".copie__texte").first(), consigne, p.locator(".copie__pied")], [consigne], 14, true);

    // 5. Remettre, puis « Modifier encore mon texte »
    await p.getByRole("checkbox", { name: c.liste[2] }).check();
    await p.waitForTimeout(1_500);
    const remettre = p.locator(".copie__pied .btn--primaire").last();
    await capturer(p, "5-remettre", [p.locator(".copie__pied")], [remettre], 6);
    await remettre.click();
    const modifier = p.getByRole("button", { name: new RegExp(t("eleveScene.scene.modifierMon")) });
    await modifier.waitFor();
    await p.waitForTimeout(800);
    await capturer(p, "5-modifier-encore", [p.locator(".copie__pied")], [modifier], 6);

    // 6. Reprendre après une remarque
    const [vu] = await sql<{ version: number; tour: number }>("select version, tour from scenes where id = $1", [pont]);
    await base.rpc("changer_etat", { p_scene: pont, p_etat: "reprendre", p_version: vu.version, p_tour: vu.tour, p_remarque: c.remarque });
    await p.reload();
    const jaiLu = p.getByRole("button", { name: t("eleveScene.remarque.jaiLu") });
    await jaiLu.waitFor();
    await capturer(p, "6-remarque", [p.getByRole("region").filter({ has: jaiLu }).last()], [jaiLu], 8);
    await jaiLu.click();
    await semerBlocs(base, pont, [recit(`${c.texte}${c.suite}`), choixAuto(c.suivre, autel)]);

    // 7. Tester son chapitre : « Lire », la lecture d'essai, revenir en arrière
    const lire = p.getByRole("link", { name: t("eleves.entete.lire"), exact: true });
    await lire.click();
    await p.getByRole("link", { name: t("eleves.lire.lireALEssai") }).first().click();
    await p.waitForURL(/\/travail\/lecture\//);
    const commencer = p.getByRole("link", { name: t("eleves.depart.commencerAria", { titre: c.chapitres[0] }) }).first();
    await commencer.waitFor();
    await capturer(p, "7-commencer", [p.getByRole("link", { name: t("eleves.entete.lire"), exact: true }), p.locator("main h1").first(), p.locator("main p").filter({ hasText: c.titre }).first(), commencer], [p.getByRole("link", { name: t("eleves.entete.lire"), exact: true }), commencer], 20);
    await commencer.click();
    await p.waitForURL(/depart=/);
    await p.getByRole("button", { name: new RegExp(c.choix[0], "i") }).click();
    const precedent = p.getByRole("button", { name: t("lecture.commun.precedent") }).last();
    await precedent.waitFor();
    const parcours = p.getByRole("button", { name: new RegExp(`^${t("lecture.commun.parcours")}`) });
    await capturer(p, "7-revenir", [p.locator("article").first(), precedent, parcours], [precedent, parcours], 10);

    // 8. Laisser la place : « Changer d'élève »
    const changer = p.getByRole("button", { name: t("eleves.entete.changer") });
    await capturer(p, "8-changer-d-eleve", [p.locator("header").first()], [changer], 0);
    await poste.close();
  });
}
