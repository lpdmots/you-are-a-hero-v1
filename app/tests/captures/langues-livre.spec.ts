import { randomBytes, randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { createTranslator } from "next-intl";
import {
  action, aller, baseDe, choixAuto, choixPerso, connecter, liaison, masquerAides, recit, renvoi, retenirCompte, semerAttribution, semerBlocs, semerClasse, semerJeu, semerPartie, semerProjet, service,
  sql, supprimerComptes, type BlocSeme,
} from "../parcours/outils";
import { CATALOGUES } from "@/langues/catalogues";
import type { Langue } from "@/langues/langues";
import { ECRITURES } from "@/langues/livre/ecriture";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { textesDuLivre } from "@/langues/livre/textes";

/**
 * Un livre par langue, du projet à son PDF définitif (F16, lot 4) : les écrans de la copie, des chemins et du livre,
 * et chaque page du PDF définitif et du PDF de travail, pour la relecture indépendante. Contre le serveur local déjà
 * lancé, sans recompiler :
 *   npx playwright test --config playwright.local.config.ts langues-livre
 *   LANGUE=de npx playwright test --config playwright.local.config.ts langues-livre
 * Les PDF vont dans `test-results/captures/livre/<langue>/`. Aucun bouton ✦ n'est cliqué, rien n'est partagé.
 */

type Contenu = {
  ecran: Langue; nom: string; classe: string; eleves: string[]; titre: string; parties: [string, string]; chapitres: [string, string];
  recits: string[]; libelles: string[]; objet: string; action: string; enigme: string; regles: string; fin: string;
  /** Une phrase écrite à la main, à deux destinations, la première vers le n° 11 ; la seconde phrase, vers le n° 8 */
  perso: [string, string, string]; vers8: [string, string];
};

const CONTENUS: Record<string, Contenu> = {
  fr: {
    ecran: "fr", nom: "Mme Laurent", classe: "CM1-CM2", eleves: ["Alice", "Bilal", "Chloé", "Inès", "Noé", "Zoé", "Éloïse"], titre: "Le bac de la brume", parties: ["La forêt engloutie", "Le fleuve"], chapitres: ["La lisière", "Le dernier bac"],
    recits: ["Un chant extraordinaire montait des fougères. Lou s’approcha silencieusement de l’embarcadère abandonné, sa lanterne à la main : qui donc chantait ainsi ?", "La chouette messagère le regardait fixement. « Passeras-tu le fleuve ? » demanda-t-elle mystérieusement.", "L’eau noire clapotait contre les pilotis ; quelque chose d’immense remuait dans les profondeurs. Attention !"],
    libelles: ["Suivre le chant", "Traverser le pont", "Interroger la chouette", "Remonter dans la barque"], objet: "la lanterne", action: "Ajoute la lanterne à ton inventaire.", enigme: "Trois et cinq font le numéro où te rendre.", regles: "Lance un dé quand le texte le demande.\nAvec 4 ou plus, tu réussis.", fin: "Lou et son père rentrent enfin au port.",
    perso: ["Si ta lanterne brille encore, va au ", " ; sinon, reviens au ", "."], vers8: ["Pousse la porte et rends-toi au ", "."],
  },
  "en-GB": {
    ecran: "en", nom: "Mrs Hughes", classe: "Year 5 Oak", eleves: ["Amelia", "Oliver", "Isla", "Harry", "Ava", "George", "Freya"], titre: "The Mist Ferry", parties: ["The Sunken Forest", "The River"], chapitres: ["The Edge of the Wood", "The Last Ferry"],
    recits: ["An extraordinary song was rising from the ferns. Lou approached the abandoned landing stage, his lantern flickering mysteriously in the fog: who could be singing so beautifully?", "The messenger owl stared at him. ‘Will you cross the river?’ it asked, its feathers the colour of old parchment.", "Black water lapped against the wooden pillars; something enormous was stirring in the depths. Don't move!"],
    libelles: ["Follow the song", "Cross the bridge", "Question the owl", "Climb back into the boat"], objet: "the lantern", action: "Add the lantern to your inventory.", enigme: "Three and five make the number you need.", regles: "Roll a die when the text tells you to.\nOn 4 or more, you succeed.", fin: "Lou and his father are home at last.",
    perso: ["If your lantern is still burning, turn to ", "; otherwise, go back to ", "."], vers8: ["Push the door open and turn to ", "."],
  },
  "en-US": {
    ecran: "en", nom: "Ms. Lopez", classe: "Grade 4, Room 12", eleves: ["Emma", "Liam", "Olivia", "Mateo", "Ava", "Lucas"], titre: "The Mist Ferry", parties: ["The Sunken Forest", "The River"], chapitres: ["The Edge of the Wood", "The Last Ferry"],
    recits: ["An extraordinary song was rising from the ferns. Lou approached the abandoned landing, his lantern flickering mysteriously in the gray fog: who could be singing so beautifully?", "The messenger owl stared at him. “Will you cross the river?” it asked, its feathers the color of old parchment.", "Black water lapped against the wooden pillars; something enormous was stirring in the depths. Don't move!"],
    libelles: ["Follow the song", "Cross the bridge", "Question the owl", "Climb back into the boat"], objet: "the lantern", action: "Add the lantern to your inventory.", enigme: "Three and five make the number you need.", regles: "Roll a die when the text tells you to.\nOn 4 or more, you succeed.", fin: "Lou and his father are home at last.",
    perso: ["If your lantern is still burning, turn to ", "; otherwise, go back to ", "."], vers8: ["Push the door open and turn to ", "."],
  },
  de: {
    ecran: "de", nom: "Frau Becker", classe: "Klasse 4b", eleves: ["Emma", "Noah", "Mia", "Leon", "Öykü", "Paul", "Lina"], titre: "Die Nebelfähre", parties: ["Der versunkene Wald", "Der Fluss"], chapitres: ["Der Waldrand", "Die letzte Fähre"],
    recits: ["Aus dem Farnkraut stieg ein außergewöhnliches Lied. Lou näherte sich vorsichtig der verlassenen Anlegestelle, die Sturmlaterne in der Hand: Wer sang denn dort so geheimnisvoll?", "Die Botschaftereule betrachtete ihn aufmerksam. „Willst du den Fluss überqueren?“, fragte sie mit rätselhafter Stimme.", "Das schwarze Wasser plätscherte gegen die Holzpfähle; irgendetwas Riesengroßes bewegte sich in der Tiefe. Vorsicht!"],
    libelles: ["Dem Lied folgen", "Über die Brücke gehen", "Öffne die Tür", "Hilfe holen"], objet: "die Laterne", action: "Notiere die Laterne in deinem Inventar.", enigme: "Drei und fünf ergeben die Nummer, die du suchst.", regles: "Wirf einen Würfel, wenn der Text es verlangt.\nBei 4 oder mehr gelingt es dir.", fin: "Lou und sein Vater sind endlich wieder zu Hause.",
    perso: ["Wenn deine Laterne noch brennt, lies weiter bei ", "; sonst geh zurück zu ", "."], vers8: ["Stoß die Tür auf und lies weiter bei ", "."],
  },
  es: {
    ecran: "es", nom: "la maestra López", classe: "4.º B", eleves: ["Lucía", "Hugo", "Martina", "Mateo", "Sofía", "Ángel"], titre: "El barco de la niebla", parties: ["El bosque hundido", "El río"], chapitres: ["La linde del bosque", "La última barca"],
    recits: ["Un canto extraordinario subía de los helechos. Lou se acercó silenciosamente al embarcadero abandonado, con el farol en la mano: ¿quién cantaba tan misteriosamente?", "La lechuza mensajera lo miraba fijamente. —¿Cruzarás el río? —preguntó con una voz incomprensible.", "El agua negra chapoteaba contra los pilotes; algo inmenso se movía en las profundidades. ¡Cuidado!"],
    libelles: ["Seguir el canto", "Cruzar el puente", "Preguntar a la lechuza", "Volver a la barca"], objet: "el farol", action: "Apunta el farol en tu inventario.", enigme: "Tres y cinco forman el número que buscas.", regles: "Tira un dado cuando el texto lo pida.\nCon 4 o más, lo consigues.", fin: "Lou y su padre vuelven por fin a casa.",
    perso: ["Si tu farol sigue encendido, ve al ", "; si no, vuelve al ", "."], vers8: ["Empuja la puerta y ve al ", "."],
  },
  it: {
    ecran: "it", nom: "la maestra Rossi", classe: "4ª B", eleves: ["Sofia", "Leonardo", "Giulia", "Francesco", "Aurora", "Niccolò"], titre: "Il traghetto della nebbia", parties: ["La foresta sommersa", "Il fiume"], chapitres: ["Il limitare del bosco", "L’ultimo traghetto"],
    recits: ["Un canto straordinario saliva dalle felci. Lou si avvicinò silenziosamente all’imbarcadero abbandonato, con la lanterna in mano: chi cantava così misteriosamente?", "La civetta messaggera lo guardava attentamente. «Attraverserai il fiume?» chiese con una voce incomprensibile.", "L’acqua nera sciabordava contro i pali di legno; qualcosa di gigantesco si muoveva nelle profondità. Attenzione!"],
    libelles: ["Seguire il canto", "Attraversare il ponte", "Interrogare la civetta", "Risalire sulla barca"], objet: "la lanterna", action: "Annota la lanterna nel tuo inventario.", enigme: "Tre e cinque fanno il numero che cerchi.", regles: "Lancia un dado quando il testo lo chiede.\nCon 4 o più, ce la fai.", fin: "Lou e suo padre sono finalmente a casa.",
    perso: ["Se la tua lanterna è ancora accesa, vai al ", "; altrimenti, torna al ", "."], vers8: ["Spingi la porta e vai al ", "."],
  },
  ca: {
    ecran: "fr", nom: "Mme Puig", classe: "CM2", eleves: ["Laia", "Marc", "Júlia", "Pau", "Neus", "Òscar"], titre: "El transbordador de la boira", parties: ["El bosc submergit", "El riu"], chapitres: ["El llindar del bosc", "L’última barca"],
    recits: ["Un cant extraordinari pujava de les falgueres. En Lou s’acostà silenciosament a l’embarcador abandonat, amb la llanterna a la mà: qui cantava tan misteriosament?", "L’òliba missatgera el mirava fixament. «Travessaràs el riu?» preguntà amb una veu incomprensible.", "L’aigua negra xipollejava contra els pilars; alguna cosa immensa es movia a les profunditats. Compte!"],
    libelles: ["Seguir el cant", "Travessar el pont", "Interrogar l’òliba", "Tornar a la barca"], objet: "la llanterna", action: "Apunta la llanterna al teu inventari.", enigme: "Tres i cinc fan el número que busques.", regles: "Tira un dau quan el text ho demani.\nAmb 4 o més, ho aconsegueixes.", fin: "En Lou i el seu pare són per fi a casa.",
    perso: ["Si la teva llanterna encara crema, ves al ", "; si no, torna al ", "."], vers8: ["Empeny la porta i ves al ", "."],
  },
};

const A_COMPOSER = process.env.LANGUE ? [process.env.LANGUE] : Object.keys(CONTENUS);

test.afterEach(async () => {
  await supprimerComptes();
});

/** Les pages d'un PDF, six par planche, dessinées par pdf.js dans une page vide. */
async function planches(page: Page, pdf: Buffer, dossier: string, nom: string): Promise<void> {
  const contexte = await page.context().browser()!.newContext({ viewport: { width: 1290, height: 1260 } });
  const p = await contexte.newPage();
  const fichiers = resolve(__dirname, "../../node_modules/pdfjs-dist/build");
  await p.route("http://pdf.local/**", (route) => {
    const chemin = new URL(route.request().url()).pathname;
    if (chemin === "/") return route.fulfill({ contentType: "text/html", body: "<body style='margin:0;background:#888'><div id=z style='display:grid;grid-template-columns:repeat(3,420px);gap:10px;padding:5px'></div></body>" });
    if (chemin === "/livre.pdf") return route.fulfill({ contentType: "application/pdf", body: pdf });
    return route.fulfill({ contentType: "text/javascript", body: readFileSync(resolve(fichiers, chemin.slice(1))) });
  });
  await p.goto("http://pdf.local/");
  const total = await p.evaluate(`(async () => {
    const pdfjs = await import("http://pdf.local/pdf.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = "http://pdf.local/pdf.worker.mjs";
    window.doc = await pdfjs.getDocument({ url: "http://pdf.local/livre.pdf" }).promise;
    return window.doc.numPages;
  })()`) as number;
  for (let debut = 1; debut <= total; debut += 6) {
    await p.evaluate(`(async () => {
      const z = document.getElementById("z"); z.replaceChildren();
      for (let n = ${debut}; n < ${debut + 6} && n <= window.doc.numPages; n += 1) {
        const page = await window.doc.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const v = page.getViewport({ scale: (420 / base.width) * 2 });
        const c = document.createElement("canvas"); c.width = v.width; c.height = v.height; c.style.width = "420px"; c.style.background = "#fff";
        z.append(c);
        await page.render({ canvasContext: c.getContext("2d"), viewport: v, canvas: c }).promise;
      }
    })()`);
    await p.screenshot({ path: `${dossier}/pdf-${nom}-${String(debut).padStart(2, "0")}.png` });
  }
  await contexte.close();
}

for (const cle of A_COMPOSER) {
  const langue = cle as LangueDuLivre;
  test(`Un livre en ${langue}`, async ({ browser }) => {
    test.setTimeout(900_000);
    const c = CONTENUS[cle];
    const t = createTranslator({ locale: c.ecran, messages: CATALOGUES[c.ecran] });
    const dossier = `test-results/captures/livre/${langue}`;
    mkdirSync(dossier, { recursive: true });
    const page = await (await browser.newContext({ locale: langue === "ca" ? "fr-FR" : langue, viewport: { width: 1366, height: 860 } })).newPage();
    page.setDefaultTimeout(25_000);
    let n = 0;
    const capturer = async (nom: string, toute = false) => {
      n += 1;
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${dossier}/${String(n).padStart(2, "0")}-${nom}.png`, fullPage: toute });
    };

    const courriel = `parcours-${randomUUID()}@exemple.test`;
    const motDePasse = `parcours-${randomBytes(9).toString("base64url")}`;
    const { data, error } = await service().auth.admin.createUser({ email: courriel, password: motDePasse, email_confirm: true, user_metadata: { langue: c.ecran } });
    if (error || !data.user) throw new Error(error?.message);
    await retenirCompte(courriel);
    const compte = { id: data.user.id, courriel, motDePasse };
    const base = await baseDe(compte);
    await base.from("enseignants").update({ nom_affiche: c.nom }).eq("id", compte.id);
    await masquerAides(base, compte);
    const classe = await semerClasse(base, c.classe, c.eleves);

    // ——— « Nouveau projet » : la langue proposée, puis choisie (F16-AC08) ———
    await connecter(page, compte);
    await page.waitForURL(/\/projet/, { timeout: 60_000 });
    await aller(page, "/projets/nouveau");
    await page.getByRole("radio").first().check({ force: true });
    await page.getByRole("button", { name: t("projets.nouveau.continuer") }).click();
    await page.getByRole("radio").first().check({ force: true });
    await page.getByRole("button", { name: t("projets.nouveau.continuer") }).click();
    await page.getByLabel(t("projets.nouveau.titreDuProjet")).fill(c.titre);
    await capturer("nouveau-projet");
    await page.getByRole("button", { name: new RegExp(`^${t("projets.langueDuLivre.modifier")}`) }).click();
    const choixLangue = page.getByLabel(t("projets.langueDuLivre.champ"));
    if (langue !== "ca") await expect(choixLangue).toHaveValue(langue);
    await choixLangue.selectOption(langue);
    await capturer("nouveau-projet-langue");

    // ——— Le projet, semé : quatorze scènes, une énigme, une phrase écrite à la main vers le 11, une autre vers le 8 ———
    const projet = await semerProjet(base, compte, "classe", "choix", c.titre, classe.id);
    await base.from("projets").update({ langue }).eq("id", projet);
    const noms = Array.from({ length: 14 }, (_, i) => `${c.libelles[i % 4]} ${i + 1}`);
    const un = await semerPartie(base, projet, c.parties[0], [{ titre: c.chapitres[0], scenes: noms.slice(0, 8) }]);
    const deux = await semerPartie(base, projet, c.parties[1], [{ titre: c.chapitres[1], scenes: noms.slice(8) }], "mer");
    const s = [...un.chapitres[0].scenes, ...deux.chapitres[0].scenes];
    await semerAttribution(base, un.chapitres[0].id, c.eleves.slice(0, 3).map((x) => ({ eleve: classe.eleves[x].id })));
    const constructions = ["neutre", "pour", "si", "question"];
    for (let i = 0; i < 14; i += 1) {
      const blocs: BlocSeme[] = [recit(`${c.recits[i % 3]} ${c.recits[(i + 1) % 3]}`), recit(c.recits[(i + 2) % 3])];
      if (i === 1) blocs.push(action(c.action));
      if (i === 2) blocs.push(choixPerso(c.libelles[0], [c.perso[0], renvoi(s[5]), c.perso[1], renvoi(s[4]), c.perso[2]]), choixPerso(c.libelles[1], [c.vers8[0], renvoi(s[6]), c.vers8[1]]));
      else if (i === 3) blocs.push(choixAuto("", s[4]));
      else if (i === 4) blocs.push(recit(c.enigme), liaison(s[6]));
      else if (i < 12) blocs.push(...constructions.slice(i % 2 ? 2 : 0, i % 2 ? 4 : 2).map((k, j) => choixAuto(c.libelles[(i + j) % 4], s[Math.min(13, i + 1 + j)], k)));
      else if (i === 12) blocs.push(choixAuto(c.libelles[1], s[13]));
      if (i === 13) blocs.splice(0, blocs.length, recit(c.fin));
      await semerBlocs(base, s[i], blocs);
    }
    await base.from("projets").update({ depart_scene_id: s[0] }).eq("id", projet);
    await base.from("scenes").update({ fin: true }).eq("id", s[13]);
    await sql("update scenes set numero_fixe = 11 where id = $1", [s[5]]);
    await sql("update scenes set numero_fixe = 8 where id = $1", [s[6]]);
    const sections = textesDuLivre(langue).sections;
    await base.from("preparations").update({
      rubrique_jeu: true, regles: c.regles, constructions: constructions,
      feuille: { on: true, des: 1, sections: [{ id: "a", type: "compteurs", titre: sections.compteurs, compteurs: [{ id: "b", nom: sections.compteur, depart: 5 }] }, { id: "c", type: "liste", titre: sections.inventaire, lignes: 6 }, { id: "d", type: "notes", titre: sections.notes }] },
    }).eq("projet_id", projet);
    await semerJeu(base, compte, projet, [[c.objet, ""]], [c.action]);
    const { data: garde } = await base.from("projets").select("mise_en_page").eq("id", projet).single();
    await base.from("projets").update({ mise_en_page: { ...(garde?.mise_en_page as object | null), basDePage: "des" } }).eq("id", projet);
    const p = `/projet/${projet}`;

    // ——— La préparation, la copie, « Chemins » ———
    await aller(page, `${p}/preparation?etape=choix`);
    await capturer("preparation-choix", true);
    await aller(page, `${p}/preparation?etape=jeu`);
    await capturer("preparation-jeu", true);
    await aller(page, `${p}/preparation?etape=personnages`);
    await capturer("preparation-personnages");
    for (const [i, nom] of [[0, "copie"], [2, "copie-a-la-main"], [3, "copie-suite"]] as const) {
      await aller(page, `${p}/scene/${s[i]}`);
      await page.locator(".phrase-choix").first().waitFor();
      await capturer(nom, true);
    }
    await aller(page, `${p}/scene/${s[2]}`);
    await page.locator(".phrase-choix").first().click();
    await capturer("copie-panneau");
    await aller(page, `${p}/scene/${s[3]}`);
    // À la fin du récit, sans couper un paragraphe ; la scène n'est pas relue ensuite dans le livre
    await page.locator(".copie__texte [data-bloc]").first().click();
    await page.keyboard.press("Meta+ArrowDown");
    await page.keyboard.press("Enter");
    await page.keyboard.type("/");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(400);
    await page.locator(".cx input.pchamp").first().fill(ECRITURES[langue].exemples.attente).catch(() => {});
    await capturer("copie-nouveau-choix");
    await aller(page, `${p}/chapitre/${un.chapitres[0].id}`);
    await page.locator(".react-flow__node").first().waitFor();
    await capturer("chemins");
    await page.locator(".onglet-chemin__phrase").first().click().catch(() => {});
    await capturer("chemins-choix");

    // ——— Le PDF de travail, dans la langue de l'écran, puis le PDF définitif ———
    const telecharger = async (route: "pdf" | "definitif", nom: string) => {
      const r = (await page.evaluate(async (adresse) => (await fetch(adresse, { method: "POST" })).json(), `/livre/${projet}/${route}`)) as { ok: boolean; id?: string; erreur?: string; etat?: string };
      expect(r.erreur ?? "").toBe("");
      const [{ chemin }] = await sql<{ chemin: string }>("select chemin from pdf_du_livre where id = $1", [r.id]);
      const { data: fichier } = await service().storage.from("livres").download(chemin);
      const pdf = Buffer.from(await fichier!.arrayBuffer());
      writeFileSync(`${dossier}/${nom}-${langue}.pdf`, pdf);
      await planches(page, pdf, dossier, nom);
    };
    await telecharger("pdf", "travail");
    await aller(page, `${p}/livre?etape=relire`);
    await capturer("livre-relire", true);
    await sql("update scenes set etat = 'prete' where projet_id = $1", [projet]);
    await sql("update projets set mise_en_page_ouverte_le = now(), livre_relu_le = now(), chemins_verifies_le = now(), mise_en_page_convient_le = now(), imprimer_ouvert_le = now() where id = $1", [projet]);
    await telecharger("definitif", "definitif");
    await aller(page, `${p}/livre?etape=page`);
    await page.waitForTimeout(6000);
    await capturer("livre-page", true);
    await aller(page, `${p}/livre?etape=sortie`);
    await capturer("livre-sortie", true);

    // ——— Les lecteurs : l'essai de l'adulte, la prévisualisation du lecteur en ligne ———
    await aller(page, `${p}/lecture`);
    await page.locator("main button.btn--primaire").first().click().catch(() => {});
    await capturer("lecture-d-essai");
    await aller(page, `/previsualiser/${projet}`);
    await page.locator(".lecteur__depart").waitFor();
    await capturer("lecteur-titre");
    await page.locator(".lecteur__depart button.lien").first().click();
    await capturer("lecteur-comment", true);
    await page.locator(".lecteur__retour button").click();
    await page.locator(".lecteur__depart .btn--primaire").click();
    await capturer("lecteur-passage", true);
    await page.locator(".lecteur__feuille-b").click();
    await capturer("lecteur-feuille");

    await aller(page, `${p}/reglages`);
    await capturer("reglages");

    // ——— Le lien des familles, ouvert sans compte sur le site des langues et sur le site français (F16-AC39) ———
    await aller(page, `${p}/livre?etape=sortie&volet=partager`);
    const lien = t("partage.partager.creerLeLien" as never);
    await page.locator("label.inter", { has: page.getByRole("switch", { name: t("partage.partager.lien" as never) }) }).click();
    await page.waitForTimeout(800);
    const creer = page.getByRole("button", { name: lien, exact: true });
    await creer.waitFor();
    for (const c of await page.locator("[role=group] input[type=checkbox]:visible:not(:checked)").all()) await c.check({ force: true });
    await creer.click();
    await expect.poll(async () => (await sql<{ code: string }>("select code from partages where projet_id = $1 and par_lien", [projet])).length).toBe(1);
    const [{ code }] = await sql<{ code: string }>("select code from partages where projet_id = $1", [projet]);
    const famille = await (await browser.newContext({ viewport: { width: 1100, height: 760 } })).newPage();
    for (const [site, nom] of [["http://onceuponaclassroom.localhost:4840", "langues"], ["http://localhost:4840", "francais"]] as const) {
      await famille.goto(`${site}/lire/${code}`);
      await famille.locator(".lecteur__depart .btn--primaire").waitFor();
      await famille.screenshot({ path: `${dossier}/famille-${nom}.png` });
    }
    await famille.locator(".lecteur__depart .btn--primaire").click();
    await famille.waitForTimeout(500);
    await famille.screenshot({ path: `${dossier}/famille-passage.png` });
    await page.context().close();
  });
}
