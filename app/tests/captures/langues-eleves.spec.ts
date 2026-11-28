import { randomBytes, randomUUID } from "node:crypto";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { createTranslator } from "next-intl";
import { aller, baseDe, connecter, ecrire, elevesDe, masquerAides, recit, retenirCompte, semerAttribution, semerBlocs, semerPartie, semerProjet, semerTexte, service, sql, supprimerComptes, motsEnBase } from "../parcours/outils";
import { CATALOGUES } from "@/langues/catalogues";
import { motsFrancaisTrouves, texteDeLaPage } from "@/langues/reperes";
import type { Langue } from "@/langues/langues";

/**
 * Une classe jouée dans chaque langue, de l'affiche à la scène écrite par un élève (F16, lot 3), avec les
 * captures de la relecture indépendante. Contre le serveur local déjà lancé, sans recompiler :
 *   npx playwright test --config playwright.local.config.ts langues-eleves
 *   LANGUE=de npx playwright test --config playwright.local.config.ts langues-eleves
 * Les choix restent hors des copies : leurs phrases sont au livre (lot 4). Aucun bouton ✦ n'est cliqué.
 */

type Contenu = {
  prof: string; classe: string; fuseau: string; colle: string; eleves: string[]; titre: string; partie: string; chapitres: [string, string];
  scenes: string[]; consigne: string; liste: string[]; textes: string[]; suite: string; remarque: string;
};

const CONTENUS: Record<Exclude<Langue, "fr">, Contenu> = {
  en: {
    prof: "Mrs Hughes", classe: "Year 4 Oak", fuseau: "Europe/London", colle: "Amelia\tHughes\nOliver\tSmith\nIsla Rose\tBrown\nHarry\tJones", eleves: ["Amelia", "Oliver", "Isla Rose", "Harry"],
    titre: "The Mist Ferry", partie: "The Sunken Forest", chapitres: ["The Edge of the Wood", "The Marsh"],
    scenes: ["The singing ferns", "The hollow stump", "The messenger owl", "The two paths", "The last light", "The old bridge"], consigne: "Lou hears a song in the ferns. Describe what he hears and how he feels.", liste: ["Say where the song comes from.", "Show how Lou feels."],
    textes: ["A song rose from the ferns.", "Lou slipped into the hollow stump. It was dark.", "The owl held a message in its beak.", "The two paths met at last."], suite: "Lou stopped to listen.", remarque: "A good start. Tell us what Lou hears in the dark.",
  },
  de: {
    prof: "Frau Becker", classe: "Klasse 4b", fuseau: "Europe/Berlin", colle: "Emma\tBecker\nNoah\tWagner\nMia Sophie\tKlein\nLeon\tFischer", eleves: ["Emma", "Noah", "Mia Sophie", "Leon"],
    titre: "Die Nebelfähre", partie: "Der versunkene Wald", chapitres: ["Der Waldrand", "Das Moor"],
    scenes: ["Das Lied im Farn", "Der hohle Baumstumpf", "Die Botin-Eule", "Die zwei Wege", "Das letzte Licht", "Die alte Brücke"], consigne: "Lou hört ein Lied im Farn. Beschreibe, was er hört und was er fühlt.", liste: ["Sagen, woher das Lied kommt.", "Zeigen, was Lou fühlt."],
    textes: ["Aus dem Farn stieg ein Lied.", "Lou schlüpfte in den hohlen Baumstumpf. Es war dunkel.", "Die Eule hielt eine Nachricht im Schnabel.", "Endlich trafen sich die zwei Wege."], suite: "Lou blieb stehen und lauschte.", remarque: "Ein guter Anfang. Erzähle, was Lou im Dunkeln hört.",
  },
  es: {
    prof: "la maestra López", classe: "4.º B", fuseau: "Europe/Madrid", colle: "Lucía\tGarcía López\nHugo\tMartín Ruiz\nMaría José\tPérez Gil\nMateo\tDíaz Vega", eleves: ["Lucía", "Hugo", "María José", "Mateo"],
    titre: "El barco de la niebla", partie: "El bosque hundido", chapitres: ["La linde del bosque", "La ciénaga"],
    scenes: ["El canto entre los helechos", "El tocón hueco", "La lechuza mensajera", "Los dos caminos", "La última luz", "El viejo puente"], consigne: "Lou oye un canto entre los helechos. Describe lo que oye y lo que siente.", liste: ["Decir de dónde viene el canto.", "Mostrar lo que siente Lou."],
    textes: ["Un canto subía de los helechos.", "Lou se metió en el tocón hueco. Todo era oscuro.", "La lechuza llevaba un mensaje en el pico.", "Por fin, los dos caminos se unían."], suite: "Lou se paró a escuchar.", remarque: "Un buen comienzo. Cuenta lo que oye Lou en la oscuridad.",
  },
  it: {
    prof: "la maestra Rossi", classe: "4ª B", fuseau: "Europe/Rome", colle: "Sofia\tRossi\nLeonardo\tRicci\nMaria Giulia\tGreco\nFrancesco\tBruno", eleves: ["Sofia", "Leonardo", "Maria Giulia", "Francesco"],
    titre: "Il traghetto della nebbia", partie: "La foresta sommersa", chapitres: ["Il limitare del bosco", "La palude"],
    scenes: ["Il canto tra le felci", "Il ceppo cavo", "La civetta messaggera", "I due sentieri", "L’ultima luce", "Il vecchio ponte"], consigne: "Lou sente un canto tra le felci. Descrivi che cosa sente e che cosa prova.", liste: ["Dire da dove viene il canto.", "Mostrare che cosa prova Lou."],
    textes: ["Un canto saliva dalle felci.", "Lou si infilò nel ceppo cavo. Era buio.", "La civetta teneva un messaggio nel becco.", "Finalmente i due sentieri si incontravano."], suite: "Lou si fermò ad ascoltare.", remarque: "Un buon inizio. Racconta che cosa sente Lou nel buio.",
  },
};

const A_JOUER = (process.env.LANGUE ? [process.env.LANGUE] : Object.keys(CONTENUS)) as Exclude<Langue, "fr">[];
const SITE = "http://onceuponaclassroom.localhost:4840";

test.afterEach(async () => {
  await supprimerComptes();
});

for (const langue of A_JOUER) {
  test(`Une classe jouée en ${langue}`, async ({ browser }: { browser: Browser }) => {
    test.setTimeout(900_000);
    const c = CONTENUS[langue];
    const t = createTranslator({ locale: langue, messages: CATALOGUES[langue] });
    const dossier = `test-results/captures/eleves/${langue}`;
    let n = 0;
    const oublis: string[] = [];
    const capturer = async (page: Page, nom: string, { toute = false, eleve = true } = {}) => {
      n += 1;
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${dossier}/${String(n).padStart(2, "0")}-${nom}.png`, fullPage: toute });
      // F16-AC38 : aucun mot français repère dans ce que lit l'élève
      const trouves = motsFrancaisTrouves(texteDeLaPage(await page.locator("body").evaluate((b) => b.outerHTML)));
      if (trouves.length) oublis.push(`${nom} : ${trouves.join(", ")}`);
      if (eleve) await expect(page.locator("html")).toHaveAttribute("lang", langue);
    };

    // ——— L'adulte, dans son pays : sa classe, son affiche, ses étiquettes ———
    const courriel = `parcours-${randomUUID()}@exemple.test`;
    const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
    const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, user_metadata: { langue } });
    if (error || !data.user) throw new Error(error?.message);
    await retenirCompte(courriel);
    const compte = { id: data.user.id, courriel, motDePasse };
    const base = await baseDe(compte);
    await base.from("enseignants").update({ nom_affiche: c.prof, papier: langue === "en" ? "letter" : "a4" }).eq("id", compte.id);
    await masquerAides(base, compte);

    const adulte = await (await browser.newContext({ locale: langue, timezoneId: c.fuseau, viewport: { width: 1366, height: 860 } })).newPage();
    adulte.setDefaultTimeout(25_000);
    await connecter(adulte, compte);
    await adulte.waitForURL(/\/projets$/, { timeout: 60_000 });
    await aller(adulte, "/classes?nouvelle=1");
    await adulte.locator("#classe-nom").fill(c.classe);
    await adulte.locator("#classe-identifiant").fill(`essai${randomBytes(5).toString("hex")}`);
    await capturer(adulte, "adulte-nouvelle-classe");
    await adulte.getByRole("button", { name: t("classes.langueEtFuseau.modifier"), exact: true }).click();
    await expect(adulte.locator("#classe-langue")).toHaveValue(langue);
    await expect(adulte.locator("#classe-fuseau")).toHaveValue(c.fuseau);
    await capturer(adulte, "adulte-langue-et-heure");
    await adulte.getByRole("button", { name: t("classes.nouvelle.creer"), exact: true }).click();
    await adulte.waitForURL(/\/classes\/[0-9a-f-]{36}/);
    const classeId = adulte.url().match(/\/classes\/([0-9a-f-]{36})/)![1];
    // Deux colonnes collées d'un tableur (F16-AC27)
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
    expect(Object.keys(eleves).sort()).toEqual([...c.eleves].sort());
    await adulte.waitForTimeout(3_000);
    await capturer(adulte, "adulte-classe");

    await aller(adulte, `/classes/${classeId}/imprimer?quoi=affiche`);
    await capturer(adulte, "adulte-affiche");
    const valeurs = await adulte.locator(".feuille ol li span").allTextContents();
    const [adresse, identifiant, motDePasseDeClasse] = valeurs;
    expect(motDePasseDeClasse).toMatch(/^[a-z]+ [a-z]+ \d\d$/);
    await aller(adulte, `/classes/${classeId}/imprimer`);
    await capturer(adulte, "adulte-etiquettes");
    const prenom = c.eleves[0];
    const main = await adulte.locator(".feuille").first().evaluate((f) => {
      const p = [...f.querySelectorAll("span")].find((s) => /Playwrite/.test(getComputedStyle(s).fontFamily));
      return p ? getComputedStyle(p).fontFamily : "";
    });
    expect(main).toMatch({ en: /GB J/, de: /DE Grund/, es: /Playwrite ES/, it: /IT Trad/ }[langue]);
    const codes = await adulte.locator(".feuille > div").evaluateAll((els) => els.map((el) => ({ texte: (el as HTMLElement).innerText })));
    const code = codes.find((x) => x.texte.includes(prenom))!.texte.match(/(\d) (\d) (\d) (\d)/)!.slice(1).join("");
    await adulte.locator("input[type=checkbox]").check();
    await capturer(adulte, "adulte-etiquettes-maison");

    // ——— L'histoire et ses états, semés ———
    const projet = await semerProjet(base, compte, "classe", "choix", c.titre, classeId);
    const { chapitres } = await semerPartie(base, projet, c.partie, [{ titre: c.chapitres[0], scenes: c.scenes }, { titre: c.chapitres[1], scenes: [c.scenes[5]] }], "foret");
    const [sVide, sReprendre, sCamarade, sValide, sLibre, sRemise] = chapitres[0].scenes;
    await semerAttribution(base, chapitres[0].id, c.eleves.slice(0, 3).map((p) => ({ eleve: eleves[p].id, profil: "organisation" as const })));
    await sql("update scenes set consigne = $2 where id = any($1)", [chapitres[0].scenes, c.consigne]);
    await sql("update scenes set verification = $2 where id = any($1)", [[sVide, sReprendre], c.liste]);
    await base.from("scenes").update({ prise_par_eleve: eleves[prenom].id }).in("id", [sVide, sReprendre, sValide]);
    await base.from("scenes").update({ prise_par_eleve: eleves[c.eleves[1]].id }).in("id", [sCamarade, sRemise]);
    await semerTexte(base, sReprendre, [c.textes[1]]);
    await semerTexte(base, sCamarade, [c.textes[2]]);
    await semerBlocs(base, sValide, [recit(c.textes[3])]);
    const etat = async (scene: string, voulu: string, remarque: string | null = null) => {
      const [vu] = await sql<{ version: number; tour: number }>("select version, tour from scenes where id = $1", [scene]);
      await base.rpc("changer_etat", { p_scene: scene, p_etat: voulu, p_version: vu.version, p_tour: vu.tour, p_remarque: remarque });
    };
    const remise = (scene: string, eleve: string) =>
      sql(
        `with s as (update scenes set etat = 'valider', tour = tour + 1, prise_par_eleve = $2 where id = $1 returning id, projet_id, enseignant_id, texte)
         insert into remises (scene_id, projet_id, enseignant_id, eleve_id, texte, remis_le) select id, projet_id, enseignant_id, $2, texte, now() - interval '1 day' from s`,
        [scene, eleve],
      );
    await remise(sReprendre, eleves[prenom].id);
    await etat(sReprendre, "reprendre", c.remarque);
    await etat(sValide, "valider");
    await etat(sValide, "valide");
    await sql("insert into encouragements (scene_id, projet_id, enseignant_id, eleve_id, categorie) values ($1, $2, $3, $4, 'effort')", [sValide, projet, compte.id, eleves[prenom].id]);
    await semerTexte(base, sRemise, [c.textes[0]]);
    await remise(sRemise, eleves[c.eleves[1]].id);

    // ——— L'élève : de l'adresse de l'affiche à sa scène écrite ———
    const poste = await browser.newContext({ locale: langue, timezoneId: c.fuseau, viewport: { width: 1366, height: 768 } });
    const p = await poste.newPage();
    p.setDefaultTimeout(25_000);
    expect(adresse).toContain("onceuponaclassroom");
    await p.goto(`${SITE}${new URL(`http://${adresse}`).pathname}`);
    await p.waitForLoadState("networkidle").catch(() => {});
    await capturer(p, "entree");
    await p.locator("input[name=identifiant]").fill(identifiant);
    await p.locator("input[name=mot-de-passe]").fill("faux");
    await p.getByRole("button", { name: t("eleves.entree.entrer") }).click();
    await p.locator("form [role=alert]").waitFor();
    await capturer(p, "entree-refus");
    await p.locator("input[name=identifiant]").fill(identifiant);
    await p.locator("input[name=mot-de-passe]").fill(motDePasseDeClasse);
    await p.getByRole("button", { name: t("eleves.entree.entrer") }).click();
    await p.waitForURL(/\/classe\/qui$/);
    await capturer(p, "qui");
    await p.getByRole("button", { name: prenom, exact: true }).click();
    await capturer(p, "code");
    await p.getByLabel(t("eleves.qui.chiffre", { n: 1 })).pressSequentially(code === "1234" ? "4321" : "1234");
    await p.locator("[role=alert]").filter({ hasText: /\S/ }).first().waitFor().catch(() => {});
    await capturer(p, "code-refus");
    await p.reload();
    await p.getByRole("button", { name: prenom, exact: true }).click();
    await p.getByLabel(t("eleves.qui.chiffre", { n: 1 })).pressSequentially(code);
    await p.waitForURL(/\/travail$/);
    // Le prénom dans la cursive du pays, le logo dans celle de l'identité (F16-AC16)
    const police = (el: Element) => getComputedStyle(el).fontFamily;
    expect(await p.locator("header span.main").first().evaluate(police)).toMatch({ en: /GB J/, de: /DE Grund/, es: /Playwrite ES/, it: /IT Trad/ }[langue]);
    await capturer(p, "mon-travail", { toute: true });
    const ici = (chemin: string) => aller(p, `${SITE}${chemin}`);
    await ici(`/travail/chapitre/${chapitres[0].id}?vue=scenes`);
    await capturer(p, "chapitre", { toute: true });
    await p.getByRole("button", { name: new RegExp(`^${t("eleveScene.chapitre.autresCommandes", { ref: "S00" })}`.replace(/[()]/g, "\\$&")) }).first().click().catch(() => {});
    await capturer(p, "chapitre-menu", { toute: true });
    await ici(`/travail/chapitre/${chapitres[0].id}?vue=chemins`);
    await capturer(p, "chapitre-chemins");
    await ici(`/travail/chapitre/${chapitres[1].id}`);
    await capturer(p, "chapitre-d-un-autre");

    // Écrire une scène, puis la remettre
    await ici(`/travail/scene/${sVide}`);
    await capturer(p, "scene-vide");
    await ecrire(p, `${c.textes[0]} ${c.suite}`);
    await capturer(p, "scene-en-train-d-ecrire");
    await expect.poll(() => motsEnBase(sVide), { timeout: 20_000 }).toContain(c.suite);
    await capturer(p, "scene-enregistree");
    const remettre = p.locator(".copie__pied .btn--primaire").last();
    await remettre.click();
    await p.waitForTimeout(800);
    await capturer(p, "scene-rappel-liste");
    await p.getByRole("button", { name: t("eleveScene.scene.pied.remettreQuandMeme" as never) }).click().catch(() => {});
    await expect.poll(async () => (await sql<{ etat: string }>("select etat from scenes where id = $1", [sVide]))[0].etat, { timeout: 20_000 }).toBe("valider");
    await capturer(p, "scene-remise");

    await ici(`/travail/scene/${sReprendre}`);
    await capturer(p, "remarque-seule");
    await p.locator("main .btn--primaire").first().click();
    await capturer(p, "scene-a-reprendre");
    await p.locator("button[aria-expanded]").filter({ hasText: /\S/ }).last().click().catch(() => {});
    await capturer(p, "scene-texte-remis");
    for (const [scene, nom] of [[sCamarade, "scene-d-un-camarade"], [sRemise, "scene-remise-par-un-camarade"], [sValide, "scene-validee"], [sLibre, "scene-sans-eleve"]] as const) {
      await ici(`/travail/scene/${scene}`);
      await capturer(p, nom);
    }
    // Une coupure pendant l'écriture
    await poste.setOffline(true);
    await ecrire(p, c.suite);
    await p.locator(".copie__pied .pied-alerte").waitFor({ timeout: 30_000 }).catch(() => {});
    await capturer(p, "scene-coupure");
    await poste.setOffline(false);
    await p.waitForTimeout(4_000);
    await capturer(p, "scene-apres-coupure");
    // Un conflit : le texte change ailleurs pendant une coupure
    await ici(`/travail/scene/${sReprendre}`);
    await p.locator("main .btn--primaire").first().click().catch(() => {});
    await poste.setOffline(true);
    await ecrire(p, c.suite);
    await p.waitForTimeout(4_000);
    await semerTexte(base, sReprendre, [c.textes[1], c.textes[2]]);
    await poste.setOffline(false);
    await p.waitForTimeout(8_000);
    await capturer(p, "scene-conflit");

    await ici("/travail/lecture");
    await capturer(p, "lecture", { toute: true });
    await ici(`/travail/lecture/${projet}`);
    await capturer(p, "lecture-depart");
    await ici("/travail");
    await p.locator("input[type=search]").first().fill(c.scenes[1].slice(0, 5)).catch(() => {});
    await p.waitForTimeout(1_200);
    await capturer(p, "recherche", { toute: true });
    await p.setViewportSize({ width: 390, height: 844 });
    await ici("/travail");
    await capturer(p, "390-mon-travail", { toute: true });
    await ici(`/travail/scene/${sVide}`);
    await capturer(p, "390-scene-remise");
    await p.setViewportSize({ width: 1366, height: 768 });

    // Hors des horaires de la classe
    const { error: refus } = await base.rpc("regler_horaires", { p_classe: classeId, p_limites: true, p_plages: [{ jours: [new Date().getUTCDay() === 0 ? 6 : ((new Date().getUTCDay() + 2) % 7) + 1], de: "08:30", a: "09:00" }] });
    expect(refus).toBeNull();
    await ici("/travail");
    await capturer(p, "hors-horaires");
    await base.rpc("regler_horaires", { p_classe: classeId, p_limites: false, p_plages: [] });

    // L'adulte change la langue de la classe : le poste la suit à la page suivante, sans se fermer (F16-AC23)
    const autre = langue === "it" ? "es" : "it";
    await base.from("classes").update({ langue: autre }).eq("id", classeId);
    await ici(`/travail/scene/${sValide}`);
    await expect(p.locator("html")).toHaveAttribute("lang", autre);
    expect(p.url()).toContain(`/travail/scene/${sValide}`);
    await base.from("classes").update({ langue }).eq("id", classeId);
    await ici("/travail");
    await expect(p.locator("html")).toHaveAttribute("lang", langue);

    // L'année terminée : « Lire » seul
    await base.from("classes").update({ terminee_le: new Date().toISOString() }).eq("id", classeId);
    await p.goto(`${SITE}/classe`);
    await p.waitForTimeout(1_000);
    expect(new URL(p.url()).pathname).toBe(new URL(`http://${adresse}`).pathname);
    await capturer(p, "entree-retrouvee");
    console.log(`[${langue}] mots français repères :`, oublis.length ? oublis.join(" | ") : "aucun");
    await poste.close();
  });
}
