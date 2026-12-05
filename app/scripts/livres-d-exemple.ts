/**
 * Les livres d'exemple du site (plan, point 3 de « Suite recommandée après l'ouverture ») :
 * écrits par Claude avec les aides de l'application, dans les limites gratuites, présentés
 * comme des livres d'exemple, jamais comme le travail d'une vraie classe. Chacun est un projet
 * de classe sans classe ni élève, sur le compte qui le reçoit.
 *
 *   npm run livres:exemple -- passeurs                    charge le livre fini dans la base locale (compte local)
 *   npm run livres:exemple -- passeurs --refaire          le retire, puis le recharge
 *   npm run livres:exemple -- passeurs --retirer          le retire seulement, avec ses images
 *
 *   npm run livres:exemple -- passeurs --production adresse         dit ce qui serait fait dans la vraie base
 *   npm run livres:exemple -- passeurs --production adresse --oui   le fait (« --refaire » s'y ajoute de même)
 *
 * Pour l'écrire, en local seulement :
 *   npm run livres:exemple -- passeurs --brouillon        crée le projet de travail d'après la conception
 *                                                         (scripts/exemples/<livre>.ts), sans IA
 *   npm run livres:exemple -- passeurs --exporter         garde le projet fini de la base locale dans
 *                                                         l'instantané scripts/exemples/<livre>/ (sous Git)
 *
 * Le livre se recharge depuis cet instantané, tel qu'il était fini : textes, images, ordre et
 * numéros fixes, mise en page et étapes du Livre déclarées ; aucune aide n'est rappelée. Seul le
 * PDF définitif se refait, dans l'application. Rien d'autre n'est touché sur le compte.
 *
 * Dans une autre langue (F16.8, lot 11) : `--langue en`, `de`, `es` ou `it`, avec les mêmes commandes.
 * La structure et les images restent celles de l'instantané français ; les textes et la couverture
 * viennent de scripts/exemples/<livre>/langues/ (`exemples/langues.ts`).
 *   npm run livres:exemple -- passeurs --langue de              charge le livre allemand
 *   npm run livres:exemple -- passeurs --langue de --exporter   garde ce qui a changé depuis (textes, réglages, couverture)
 *   npm run livres:exemple -- passeurs --langue de --controler  dit ce qui manque aux textes, sans base
 *   npm run livres:exemple -- passeurs [--langue de] --comparer dit en quoi la base diffère de l'instantané, sans rien écrire
 */
import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { Client } from "pg";
import { ciblesDe, nettoyerTexte, type Texte } from "@/domaine/copie";
import { hasard, melangeInitial, type PlanNumerote } from "@/domaine/numeros";
import { lireImage } from "@/serveur/images";
import { adresseDeProduction, lireEnv, masquer, racine } from "./base-de-production";
import type { Conception } from "./exemples/conception";
import { auxIdentitesDuFrancais, defautsDe, differences, empreinteDe, fichierDe, langueTraduite, lireTraduction, parcourir, textesDe, traduire, type ImageGardee, type Instantane, type Traduction } from "./exemples/langues";
import { livre as dragon } from "./exemples/dragon";
import { livre as herisson } from "./exemples/herisson";
import { livre as cormoran } from "./exemples/cormoran";
import { livre as passeurs } from "./exemples/passeurs-de-brume";

type Livre = { dossier: string } & ({ conception: Conception } | { titre: string; deLaClasse: true });
const LIVRES: Record<string, Livre> = {
  passeurs: { conception: passeurs, dossier: "passeurs-de-brume" },
  dragon: { conception: dragon, dossier: "bouquin-mene-l-enquete" },
  // L'histoire classique d'exemple (F14, « Pages publiques pour les deux sortes de récit », 25 novembre 2026)
  herisson: { conception: herisson, dossier: "le-herisson-qui-voulait-voir-la-mer" },
  // Pour les captures de la page de l'auteur seul (F14-AC76), pas pour la bibliothèque
  cormoran: { conception: cormoran, dossier: "la-derniere-traversee-du-cormoran" },
  // Les deux livres de sa classe, importés de la V0 (`histoire:v0`) et publiés en français, traduits pour la bibliothèque
  // des langues (4 décembre 2026) : sans conception, leur instantané s'exporte de la vraie base, en lecture seule
  labyrinthe: { titre: "Le labyrinthe oublié", deLaClasse: true, dossier: "le-labyrinthe-oublie" },
  electro: { titre: "Électro Nick", deLaClasse: true, dossier: "electro-nick" },
};
type CleLivre = keyof typeof LIVRES;
const TYPE_DE: Record<string, string> = { png: "image/png", webp: "image/webp", jpeg: "image/jpeg" };

const locale = (adresse: string): boolean => {
  try {
    return ["127.0.0.1", "localhost"].includes(new URL(adresse).hostname);
  } catch {
    return false;
  }
};

const options = process.argv.slice(2);
const cle = options.find((o) => o in LIVRES) as CleLivre | undefined;
const brouillon = options.includes("--brouillon");
const exporter = options.includes("--exporter");
const retirerSeulement = options.includes("--retirer");
const refaire = options.includes("--refaire") || retirerSeulement;
const production = options.includes("--production");
const oui = options.includes("--oui");
const controler = options.includes("--controler");
const comparer = options.includes("--comparer");
const langueDite = options.includes("--langue") ? (options[options.indexOf("--langue") + 1] ?? "") : null;
const langue = langueDite === null ? null : langueTraduite(langueDite);

if (langueDite !== null && !langue) {
  console.error("Langues des livres d'exemple : en, de, es, it.");
  process.exit(1);
}
if (langue && brouillon) {
  console.error("Le brouillon se fait en français : les autres langues reprennent son instantané.");
  process.exit(1);
}
if (!cle) {
  console.error(`Nommez le livre : ${Object.keys(LIVRES).join(", ")}.`);
  process.exit(1);
}
const livre = LIVRES[cle];
const deLaClasse = "deLaClasse" in livre;
// Un livre de sa classe n'existe en français que dans la vraie base : son instantané français s'y lit, sans rien y écrire
if (production && (brouillon || comparer || (exporter && (langue || !deLaClasse)))) {
  console.error("Le brouillon et l'export se font en local seulement (sauf l'instantané français d'un livre de sa classe).");
  process.exit(1);
}
if (brouillon && deLaClasse) {
  console.error("Un livre de sa classe n'a pas de brouillon : son instantané vient de la vraie base (« --exporter --production »).");
  process.exit(1);
}
const c = "conception" in livre ? livre.conception : null;
const TITRE = c ? c.TITRE : (livre as { titre: string }).titre;
const sousDossier = deLaClasse ? "scripts/livres-de-la-classe" : "scripts/exemples";
const dossier = resolve(racine, sousDossier, livre.dossier);
const lireInstantane = (): { fr: Instantane; traduction: Traduction | null; livre: Instantane } => {
  const chemin = resolve(dossier, "livre.json");
  if (!existsSync(chemin)) throw new Error(`L'instantané de « ${TITRE} » manque : écrivez d'abord le livre (« --brouillon »), puis « --exporter ».`);
  const fr = JSON.parse(readFileSync(chemin, "utf8")) as Instantane;
  const traduction = langue ? lireTraduction(dossier, langue) : null;
  return { fr, traduction, livre: traduction ? traduire(fr, traduction) : fr };
};
/** Les titres sous lesquels le livre se retrouve sur le compte */
const titres = (): string[] => (langue ? [lireTraduction(dossier, langue).textes.titre, ...(lireTraduction(dossier, langue).anciensTitres ?? [])] : [TITRE, ...(c?.ANCIENS_TITRES ?? [])]);
/** Le fichier d'une image : celles de l'instantané, ou la couverture de la langue */
const fichierDeLImage = (i: ImageGardee) => resolve(dossier, i.fichier.startsWith("langues/") ? i.fichier : `images/${i.fichier}`);

if (controler) {
  if (!langue) throw new Error("« --controler » se demande avec « --langue ».");
  const fr = JSON.parse(readFileSync(resolve(dossier, "livre.json"), "utf8")) as Instantane;
  const t = lireTraduction(dossier, langue);
  const defauts = defautsDe(fr, t);
  if (t.source && t.source !== empreinteDe(textesDe(fr))) defauts.push("le français a changé depuis la traduction");
  console.log(defauts.length ? defauts.join("\n") : `« ${t.textes.titre} » (${langue}) : ${Object.keys(t.textes).length} textes, aucun défaut.`);
  process.exit(defauts.length ? 1 : 0);
}

// La base visée, et les clés qui vont avec : jamais celles de l'une pour l'autre
let url: string;
let adresseBase: string;
let cleSecrete: string;
if (production) {
  const env = lireEnv("production.env");
  url = env.get("NEXT_PUBLIC_SUPABASE_URL") ?? "";
  cleSecrete = env.get("SUPABASE_CLE_SECRETE") ?? "";
  if (!url || !cleSecrete || locale(url)) {
    console.error("Il manque NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_CLE_SECRETE dans production.env.");
    process.exit(1);
  }
  adresseBase = adresseDeProduction();
} else {
  config({ path: resolve(racine, ".env.local"), quiet: true });
  url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  adresseBase = process.env.BASE_LOCALE_URL ?? "";
  cleSecrete = process.env.SUPABASE_CLE_SECRETE ?? "";
  if (!locale(url) || !locale(adresseBase)) {
    console.error("Sans « --production », cette commande ne parle qu'à la base locale : lancez « npm run base:demarrer » puis « npm run env:local ».");
    process.exit(1);
  }
}
const ou = production ? "la vraie base" : "la base locale";
const compteLocal = resolve(racine, ".compte-local");
// La première ligne de .compte-local est l'adresse du compte ; la seconde, son mot de passe, n'est pas lue.
const courriel = options.find((o) => o.includes("@"))
  ?? (!production && existsSync(compteLocal) ? readFileSync(compteLocal, "utf8").split("\n")[0].trim() : "");

const stockage = (seau = "images") => createClient(url, cleSecrete, { auth: { persistSession: false, autoRefreshToken: false } }).storage.from(seau);
type Q = <T = Record<string, unknown>>(texte: string, valeurs?: unknown[]) => Promise<T[]>;

/** Le livre d'exemple sur ce compte : un projet de classe à ce titre, sans classe. */
async function existants(q: Q, compte: string): Promise<string[]> {
  // Deux langues peuvent donner le même titre : la langue du projet les distingue (une base d'avant le lot 4 des langues n'a que du français)
  const [aLaLangue] = await q("select 1 from information_schema.columns where table_schema = 'public' and table_name = 'projets' and column_name = 'langue'");
  if (!aLaLangue && langue) throw new Error("Cette base ne connaît pas encore la langue des livres : appliquez d'abord les migrations.");
  const lignes = await q<{ id: string }>(
    `select id from public.projets where enseignant_id = $1 and titre = any($2) and organisation in ('classe', 'personnel') and classe_id is null${aLaLangue ? " and langue = $3" : ""}`,
    [compte, titres(), ...(aLaLangue ? [langue ?? "fr"] : [])],
  );
  return lignes.map((l) => l.id);
}

async function retirer(q: Q, compte: string, ids: string[]): Promise<void> {
  for (const id of ids) {
    // Ses images, et ses PDF de travail et définitifs
    for (const seau of ["images", "livres"]) {
      const { data } = await stockage(seau).list(`${compte}/${id}`, { limit: 1000 });
      if (data?.length) await stockage(seau).remove(data.map((f) => `${compte}/${id}/${f.name}`));
    }
    await q("delete from public.projets where id = $1", [id]);
  }
}

// ——— Le brouillon : le projet de travail, d'après la conception ———

const SIGNE_DE_L_ACTION = (texte: string): string | undefined =>
  /volonté/i.test(texte) ? "coeur" : /inventaire/i.test(texte) ? "sac" : /(^|\s)(le |du )?dé(?!\p{L})/iu.test(texte) ? "de" : undefined;

async function creerLeBrouillon(q: Q, compte: string): Promise<void> {
  if (!c) throw new Error("Ce livre n'a pas de conception.");
  const projetId = randomUUID();
  const scenes = c.PARTIES.flatMap((p) => p.chapitres.flatMap((ch) => ch.scenes));
  const ids = new Map(scenes.map((s) => [s.ref, randomUUID()]));
  const id = (ref: number): string => {
    const v = ids.get(ref);
    if (!v) throw new Error(`Un choix mène à S${String(ref).padStart(3, "0")}, qui n'est pas dans le plan.`);
    return v;
  };
  const instant = (i: number) => `${i} milliseconds`;
  // Une histoire classique se lit dans l'ordre du plan : ni départ, ni numéros, ni ordre à établir
  const aChoix = c.RECIT !== "classique";

  await q(
    `insert into public.projets (id, enseignant_id, organisation, recit, titre, classe_id, visuel_choisi, age_des_lecteurs, heros_absent, style_images, style_autre, consigne_ecriture)
     values ($1, $2, $9, $10, $3, null, $4, $5, false, $6, $7, $8)`,
    [projetId, compte, c.TITRE, c.VISUEL_DU_PROJET, c.AGE, c.STYLE?.style ?? "lumineuse", c.STYLE?.autre ?? "", c.CONSIGNE_ECRITURE ?? "", c.ORGANISATION ?? "classe", aChoix ? "choix" : "classique"],
  );
  const p = c.PREPARATION;
  await q(
    `update public.preparations set univers = $2, personnages = $3, enjeu = $4, rubrique_jeu = true, feuille = $5, regles = $6, formule_renvoi = $7, constructions = $8
     where projet_id = $1`,
    [projetId, p.univers, p.personnages, p.enjeu, JSON.stringify(c.FEUILLE), p.regles, p.formuleRenvoi, [...p.constructions]],
  );
  for (const [i, perso] of c.PERSONNAGES.entries()) {
    // Une planche déjà dessinée (les mascottes) devient le portrait, déposée comme à l'import
    let portrait: string | null = null;
    if (perso.planche) {
      const octets = readFileSync(resolve(racine, perso.planche));
      const lu = lireImage(new Uint8Array(octets));
      if (!lu) throw new Error(`Planche illisible : ${perso.planche}`);
      portrait = randomUUID();
      const chemins = [`${compte}/${projetId}/${portrait}.jpg`, `${compte}/${projetId}/${portrait}-v.jpg`];
      for (const ch of chemins) {
        const { error } = await stockage().upload(ch, octets, { contentType: TYPE_DE[lu.format], upsert: true });
        if (error) throw new Error(`Planche non déposée : ${error.message}`);
      }
      await q("insert into public.images (id, projet_id, enseignant_id, chemin, chemin_vignette, largeur, hauteur, format) values ($1, $2, $3, $4, $5, $6, $7, $8)", [
        portrait, projetId, compte, chemins[0], chemins[1], lu.largeur, lu.hauteur, lu.format,
      ]);
    }
    await q(
      "insert into public.personnages (projet_id, enseignant_id, nom, autres_noms, heros, description, rang, portrait_id, cree_le) values ($1, $2, $3, $4, $5, $6, $7, $8, now() + $9::interval)",
      [projetId, compte, perso.nom, perso.autresNoms, perso.heros, perso.description, i, portrait, instant(i)],
    );
  }
  for (const [i, [nom, description]] of c.OBJETS.entries()) {
    await q("insert into public.objets (projet_id, enseignant_id, nom, description, cree_le) values ($1, $2, $3, $4, now() + $5::interval)", [projetId, compte, nom, description, instant(i)]);
  }
  for (const [i, [texte, signe]] of c.FORMULES.entries()) {
    await q("insert into public.formules (projet_id, enseignant_id, texte, signe, cree_le) values ($1, $2, $3, $4, now() + $5::interval)", [projetId, compte, texte, signe, instant(i)]);
  }

  const plan: PlanNumerote = { departSceneId: aChoix ? id(c.DEPART) : null, parties: [] };
  for (const [rangPartie, partie] of c.PARTIES.entries()) {
    const partieId = randomUUID();
    await q("insert into public.parties (id, projet_id, enseignant_id, titre, rang, visuel_choisi) values ($1, $2, $3, $4, $5, $6)", [
      partieId, projetId, compte, partie.titre, rangPartie, partie.visuel,
    ]);
    const numerotee: PlanNumerote["parties"][number] = { id: partieId, groupeAvecPrecedente: false, ouvertureSceneId: null, chapitres: [] };
    plan.parties.push(numerotee);
    for (const [rangChapitre, chapitre] of partie.chapitres.entries()) {
      const chapitreId = randomUUID();
      await q(
        "insert into public.chapitres (id, partie_id, projet_id, enseignant_id, titre, rang, couleur, resume, visuel_choisi) values ($1, $2, $3, $4, $5, $6, $7, $8, $9)",
        [chapitreId, partieId, projetId, compte, chapitre.titre, rangChapitre, chapitre.couleur, chapitre.resume, chapitre.visuel],
      );
      for (const [rang, s] of chapitre.scenes.entries()) {
        await q(
          // Dans un projet personnel, toutes les scènes sont à l'auteur : rien à prendre
          "insert into public.scenes (id, chapitre_id, projet_id, enseignant_id, reference, titre, consigne, rang, fin, prise_par_enseignant) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)",
          [id(s.ref), chapitreId, projetId, compte, s.ref, s.titre, s.consigne, rang, s.fin === true, c.ORGANISATION !== "personnel"],
        );
      }
      numerotee.chapitres.push({
        horsLivre: false,
        scenes: chapitre.scenes.map((s) => ({ id: id(s.ref), horsLivre: false, rangLivre: null, numeroFixe: s.numero ?? null })),
      });
    }
  }
  await q("update public.projets set reference_suivante = $2, depart_scene_id = $3 where id = $1", [projetId, Math.max(...scenes.map((s) => s.ref)) + 1, plan.departSceneId]);

  // Les images faites par le porteur, déposées comme à l'import, puis posées en tête de leur passage
  const deposer = async (fichier: string): Promise<string> => {
    const octets = readFileSync(resolve(racine, fichier));
    const lu = lireImage(new Uint8Array(octets));
    if (!lu) throw new Error(`Image illisible : ${fichier}`);
    const imageId = randomUUID();
    const chemins = [`${compte}/${projetId}/${imageId}.jpg`, `${compte}/${projetId}/${imageId}-v.jpg`];
    for (const ch of chemins) {
      const { error } = await stockage().upload(ch, octets, { contentType: TYPE_DE[lu.format], upsert: true });
      if (error) throw new Error(`Image non déposée : ${error.message}`);
    }
    await q("insert into public.images (id, projet_id, enseignant_id, chemin, chemin_vignette, largeur, hauteur, format) values ($1, $2, $3, $4, $5, $6, $7, $8)", [
      imageId, projetId, compte, chemins[0], chemins[1], lu.largeur, lu.hauteur, lu.format,
    ]);
    return imageId;
  };
  const imagesDuPorteur = new Map<number, { id: string; alt: string }>();
  for (const im of c.IMAGES_DU_PORTEUR ?? []) imagesDuPorteur.set(im.ref, { id: await deposer(im.fichier), alt: im.alt });

  // Le livre : sa mise en page, ses pages de présentation, l'illustration de sa page de titre et sa couverture
  if (c.LIVRE) {
    const titre = { ...(c.LIVRE.pages.titre as Record<string, unknown> | undefined), ...(c.LIVRE.illustrationDuTitre ? { illustration: await deposer(c.LIVRE.illustrationDuTitre) } : {}) };
    await q("update public.projets set mise_en_page = $2, pages_du_livre = $3, couverture_id = $4 where id = $1", [
      projetId, JSON.stringify(c.LIVRE.miseEnPage), JSON.stringify({ ...c.LIVRE.pages, titre }), c.LIVRE.couverture ? await deposer(c.LIVRE.couverture) : null,
    ]);
  }

  // Les textes : le récit de base, les actions de jeu, puis les choix ; les liens s'en déduisent
  let poses = 0;
  for (const s of scenes) {
    const blocs: unknown[] = [];
    const image = imagesDuPorteur.get(s.ref);
    if (image) blocs.push({ type: "image", id: randomUUID(), image: image.id, largeur: 100, alt: image.alt, children: [{ text: "" }] });
    for (const t of c.TEXTES_DE_BASE[s.ref] ?? []) blocs.push({ type: "p", id: randomUUID(), children: [{ text: t }] });
    for (const t of c.ACTIONS[s.ref] ?? []) {
      const signe = SIGNE_DE_L_ACTION(t);
      blocs.push({ type: "action", id: randomUUID(), ...(signe ? { signe } : {}), children: [{ text: t }] });
    }
    const choix = s.choix ?? [];
    // Les choix que la phrase écrite à la main ne nomme pas gardent leur phrase automatique, avant elle
    const dansLaPhrase = new Set((s.phrase ?? []).filter((m): m is number => typeof m === "number"));
    for (const [libelle, vers] of choix.filter((_, i) => !dansLaPhrase.has(i))) {
      const construction = p.constructions[poses % p.constructions.length];
      poses += 1;
      blocs.push({ type: "choix", id: randomUUID(), auto: true, libelle, construction, cible: id(vers), children: [{ text: "" }] });
    }
    if (s.phrase) {
      blocs.push({
        type: "choix", id: randomUUID(), libelle: choix[[...dansLaPhrase][0] ?? 0]?.[0] ?? "",
        children: s.phrase.map((m) => (typeof m === "string" ? { text: m } : { type: "renvoi", id: randomUUID(), cible: id(choix[m][1]), libelle: choix[m][0], children: [{ text: "" }] })),
      });
    }
    if (s.cachee) blocs.push({ type: "liaison", id: randomUUID(), cible: id(s.cachee.cible), libelle: s.cachee.libelle, children: [{ text: "" }] });
    const propre = nettoyerTexte(blocs) as Texte | null;
    if (!propre || propre.length !== blocs.length || ciblesDe(propre).length !== choix.length + (s.cachee ? 1 : 0)) {
      throw new Error(`Le texte de S${String(s.ref).padStart(3, "0")} n'est pas un texte de scène.`);
    }
    await q("update public.scenes set texte = $2, version = 1, ecrit_le = now() where id = $1", [id(s.ref), JSON.stringify(propre)]);
  }
  for (const s of scenes) if (s.numero) await q("update public.scenes set numero_fixe = $2 where id = $1", [id(s.ref), s.numero]);

  await q("update public.enseignants set dernier_projet_id = $2 where id = $1", [compte, projetId]);
  if (!aChoix) {
    console.log(`Brouillon de « ${c.TITRE} » créé dans ${ou} : une histoire classique, ${scenes.length} scènes, dont ${Object.keys(c.TEXTES_DE_BASE).length} avec leur texte.`);
    return;
  }
  // L'ordre du livre, comme l'application l'établit au premier choix (F11.5)
  const liens = await q<{ scene_id: string; cible_id: string | null }>("select scene_id, cible_id from public.liens where projet_id = $1", [projetId]);
  const parOrigine = new Map<string, string[]>();
  for (const l of liens) if (l.cible_id) parOrigine.set(l.scene_id, [...(parOrigine.get(l.scene_id) ?? []), l.cible_id]);
  const rangs = melangeInitial(plan, [...parOrigine.values()], hasard(2026));
  await q("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ role: "service_role" })]);
  const [ordre] = await q<{ fait: boolean }>("select public.etablir_ordre($1, $2) as fait", [projetId, JSON.stringify(Object.fromEntries(rangs))]);
  if (!ordre?.fait) throw new Error("L'ordre du livre n'a pas pu être établi.");
  console.log(`Brouillon de « ${c.TITRE} » créé dans ${ou} : ${scenes.length} scènes, dont ${Object.keys(c.TEXTES_DE_BASE).length} avec leur texte de base.`);
}

// ——— L'instantané : le livre fini, gardé sous Git ———

/** Les tables du livre et la colonne qui les rattache au projet, dans l'ordre où elles se rechargent. */
const TABLES = [
  ["parties", "projet_id"], ["chapitres", "projet_id"], ["personnages", "projet_id"], ["objets", "projet_id"], ["formules", "projet_id"], ["scenes", "projet_id"],
  // Les « C'est voulu » de « Vérifier les chemins » et de « Mettre en page », dont la clé nomme les scènes
  ["avertissements_acceptes", "projet_id"],
] as const;
/** Ce qui ne se garde pas : le compte, les dates de création, ce que la base recalcule. */
const SANS = new Set(["enseignant_id", "accepte_le", "cree_le", "supprime_le", "prise_par_eleve", "cree_par_eleve", "geste_eleve", "geste_avant", "geste_le", "ecrit_par", "images_vues", "texte_vide", "classe_id", "dernier_onglet", "lecture_ouverte"]);

const garder = (ligne: Record<string, unknown>): Record<string, unknown> => Object.fromEntries(Object.entries(ligne).filter(([k]) => !SANS.has(k)));

/** Le livre de la base : ses lignes, et les images qu'il emploie encore, ou que le projet montre (portraits, repérage). */
async function lireLaBase(q: Q, compte: string): Promise<{ instantane: Omit<Instantane, "images">; employees: { id: string; chemin: string; largeur: number; hauteur: number; format: string }[] }> {
  const [projetId, ...autres] = await existants(q, compte);
  if (!projetId) throw new Error(`Aucun « ${titres()[0]} » d'exemple dans ${ou}.`);
  if (autres.length) throw new Error(`Plusieurs « ${titres()[0]} » d'exemple dans ${ou} : n'en gardez qu'un.`);
  const [projet] = await q("select * from public.projets where id = $1", [projetId]);
  const [preparation] = await q("select * from public.preparations where projet_id = $1", [projetId]);
  const tables: Instantane["tables"] = {};
  for (const [table] of TABLES) {
    const filtre = table === "parties" || table === "chapitres" || table === "scenes" ? " and supprime_le is null" : "";
    tables[table] = (await q(`select * from public.${table} where projet_id = $1${filtre} order by ${table === "scenes" ? "reference" : table === "objets" || table === "formules" ? "cree_le, id" : table === "avertissements_acceptes" ? "cle" : "rang, cree_le"}`, [projetId])).map(garder);
  }
  const lignes = await q<{ id: string; chemin: string; largeur: number; hauteur: number; format: string }>(
    "select id, chemin, largeur, hauteur, format from public.images where projet_id = $1 order by cree_le", [projetId],
  );
  const texteDuLivre = JSON.stringify({ projet, tables, preparation });
  const instantane = { projet: garder(projet), preparation: garder(preparation), tables };
  delete instantane.preparation.projet_id;
  return { instantane: JSON.parse(JSON.stringify(instantane)) as typeof instantane, employees: lignes.filter((i) => texteDuLivre.includes(i.id)) };
}

const octetsDe = async (chemin: string): Promise<Buffer> => {
  const { data, error } = await stockage().download(chemin);
  if (error || !data) throw new Error(`Image illisible : ${chemin}`);
  return Buffer.from(await data.arrayBuffer());
};

async function exporterLeLivre(q: Q, compte: string): Promise<void> {
  const { instantane, employees } = await lireLaBase(q, compte);
  if (langue) return exporterLaLangue(instantane, employees);
  rmSync(resolve(dossier, "images"), { recursive: true, force: true });
  mkdirSync(resolve(dossier, "images"), { recursive: true });
  const images: Instantane["images"] = [];
  for (const [n, i] of employees.entries()) {
    const fichier = `${String(n + 1).padStart(2, "0")}.${i.format === "jpeg" ? "jpg" : i.format}`;
    writeFileSync(resolve(dossier, "images", fichier), await octetsDe(i.chemin));
    images.push({ id: i.id, fichier, largeur: i.largeur, hauteur: i.hauteur, format: i.format });
  }
  writeFileSync(resolve(dossier, "livre.json"), `${JSON.stringify({ ...instantane, images }, null, 1)}\n`);
  console.log(`« ${TITRE} » exporté dans ${sousDossier}/${livre.dossier}/ : ${instantane.tables.scenes.length} scènes, ${images.length} images.`);
}

/** Ce qui change à chaque chargement, ou que la base recalcule : jamais un écart d'une langue */
const SANS_ECART = /^(projet\/(id|reference_suivante|sans_limite|ouvert_le|langue)|tables\/scenes\/\d+\/(version|ecrit_le|etat_le|tour))$/;
/** Une colonne venue d'une migration plus récente que l'instantané français : sans objet tant qu'elle est à son défaut */
const DEFAUT = (v: unknown) => v === null || v === "" || v === false || (Array.isArray(v) && v.length === 0) || (typeof v === "object" && v !== null && Object.keys(v).length === 0);

/** Ce qu'un livre traduit a de plus que sa langue : ses textes (repris tels qu'ils sont), ses réglages, sa couverture. */
function ecartsDe(fr: Instantane, base: Omit<Instantane, "images">): { textes: Record<string, string>; ecarts: Record<string, unknown>; images: Map<string, string> } {
  const rapporte = auxIdentitesDuFrancais(fr, { ...base, images: [] });
  const textes = textesDe(rapporte.autre);
  // La structure seule : la même marche efface les textes des deux côtés
  const sansTextes = (s: Instantane) => {
    const t = structuredClone(s);
    parcourirPourEffacer(t);
    return { projet: t.projet, preparation: t.preparation, tables: t.tables };
  };
  const tous = differences(sansTextes(rapporte.fr), sansTextes(rapporte.autre));
  const ecarts = Object.fromEntries(Object.entries(tous).filter(([k, v]) => {
    if (SANS_ECART.test(k)) return false;
    const existe = k.split("/").reduce<unknown>((o, m) => (o as Record<string, unknown> | undefined)?.[m], rapporte.fr) !== undefined;
    return existe || !DEFAUT(v);
  }));
  // Les identités du français, par celle de l'image dans la base
  const images = new Map<string, string>();
  const relever = (a: unknown, b: unknown): void => {
    if (typeof a === "string" && typeof b === "string") images.set(b, a);
    else if (a && b && typeof a === "object" && typeof b === "object") for (const k of Object.keys(a)) relever((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]);
  };
  relever({ i: fr.projet.image_id, c: fr.projet.couverture_id ?? fr.projet.image_id }, { i: base.projet.image_id, c: base.projet.couverture_id });
  // Une couverture posée là où le français n'en a pas (son image de repérage en tient lieu) : l'identité du français
  const auFrancais = (v: unknown) => (typeof v === "string" && images.has(v) ? images.get(v) : v);
  return { textes, ecarts: Object.fromEntries(Object.entries(ecarts).map(([k, v]) => [k, auFrancais(v)])), images };
}
const parcourirPourEffacer = (s: Instantane) => parcourir(s, (cle, texte) => (cle.endsWith(".phrase") ? (texte.match(/\{\d+\}/g) ?? []).join("") : ""));

async function exporterLaLangue(base: Omit<Instantane, "images">, employees: { id: string; chemin: string; largeur: number; hauteur: number; format: string }[]): Promise<void> {
  const { fr, traduction } = lireInstantane();
  if (!traduction) return;
  const { textes, ecarts, images } = ecartsDe(fr, base);
  const couverture = employees.find((i) => i.id === base.projet.couverture_id);
  let face = traduction.couverture;
  const aRemplacer = couverture ? images.get(couverture.id) : undefined;
  if (couverture && aRemplacer) {
    const octets = await octetsDe(couverture.chemin);
    const francaise = fr.images.find((i) => i.id === aRemplacer);
    if (!francaise || !readFileSync(resolve(dossier, "images", francaise.fichier)).equals(octets)) {
      const fichier = `langues/couverture-${traduction.langue}.${couverture.format === "jpeg" ? "jpg" : couverture.format}`;
      writeFileSync(resolve(dossier, fichier), octets);
      face = { image: aRemplacer, fichier, largeur: couverture.largeur, hauteur: couverture.hauteur, format: couverture.format };
    }
  }
  const suite: Traduction = { ...traduction, textes, ecarts, ...(face ? { couverture: face } : {}), source: empreinteDe(textesDe(fr)) };
  writeFileSync(fichierDe(dossier, traduction.langue), `${JSON.stringify(suite, null, 1)}\n`);
  console.log(`« ${textes.titre} » (${traduction.langue}) exporté : ${Object.keys(textes).length} textes, ${Object.keys(ecarts).length} écarts${face ? ", sa couverture" : ", sans couverture à elle"}.`);
  for (const k of Object.keys(ecarts)) console.log(`  écart : ${k}`);
}

/** En quoi le livre de la base diffère de l'instantané, textes compris ; rien n'est écrit. */
async function comparerAvecLaBase(q: Q, compte: string): Promise<void> {
  const { livre: attendu } = lireInstantane();
  const { instantane } = await lireLaBase(q, compte);
  const r = auxIdentitesDuFrancais(attendu, { ...instantane, images: [] });
  const d = differences({ projet: r.fr.projet, preparation: r.fr.preparation, tables: r.fr.tables }, { projet: r.autre.projet, preparation: r.autre.preparation, tables: r.autre.tables });
  const dites = Object.entries(d).filter(([k, v]) => !SANS_ECART.test(k) && (k.split("/").reduce<unknown>((o, m) => (o as Record<string, unknown> | undefined)?.[m], r.fr) !== undefined || !DEFAUT(v)));
  console.log(dites.length ? `« ${titres()[0]} » : ${dites.length} différences avec l'instantané.` : `« ${titres()[0]} » dans ${ou} est celui de l'instantané.`);
  for (const [k, v] of dites) console.log(`  ${k} : ${JSON.stringify(v)?.slice(0, 160)}`);
}

/** Recharge l'instantané sur le compte : de nouvelles identités partout, les mêmes liens entre elles. */
async function chargerLeLivre(q: Q, compte: string): Promise<void> {
  const lu = lireInstantane().livre;
  const brut = JSON.stringify(lu);
  // Toute identité du livre est remplacée, partout où elle paraît (textes, mise en page, portraits)
  const anciennes = new Set<string>([String(lu.projet.id), ...lu.images.map((i) => i.id), ...Object.values(lu.tables).flatMap((t) => t.flatMap((l) => (l.id ? [String(l.id)] : [])))]);
  const nouvelles = new Map([...anciennes].map((a) => [a, randomUUID()]));
  const remplace = (v: string) => v.replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g, (m) => nouvelles.get(m) ?? m);
  const s = JSON.parse(remplace(brut)) as Instantane;
  const projetId = String(s.projet.id);

  // Seules les colonnes que la base visée connaît : la base locale peut avoir une migration d'avance
  const colonnes = new Map<string, Map<string, string>>();
  for (const t of ["projets", "preparations", ...TABLES.map(([t]) => t)]) {
    const r = await q<{ column_name: string; data_type: string }>("select column_name, data_type from information_schema.columns where table_schema = 'public' and table_name = $1", [t]);
    colonnes.set(t, new Map(r.map((x) => [x.column_name, x.data_type])));
  }
  // Une colonne json reçoit son texte JSON, tableau compris ; une colonne tableau, le tableau lui-même
  const valeur = (table: string, k: string, v: unknown) => (v !== null && /json/.test(colonnes.get(table)!.get(k) ?? "") ? JSON.stringify(v) : v);
  const inserer = async (table: string, ligne: Record<string, unknown>, sauf: string[] = []) => {
    const cles = Object.keys(ligne).filter((k) => colonnes.get(table)!.has(k) && !sauf.includes(k));
    const valeurs = cles.map((k) => valeur(table, k, ligne[k]));
    await q(
      `insert into public.${table} (enseignant_id, ${cles.join(", ")}) values ($1, ${cles.map((_, i) => `$${i + 2}`).join(", ")})`,
      [compte, ...valeurs],
    );
  };

  // Le projet d'abord, sans ce qui renvoie à ses scènes ni aux pages, posés à la fin
  // La couverture (F11.4) renvoie à une image du projet : posée avec elles, à la fin
  const finDuProjet = ["depart_scene_id", "image_id", "couverture_id", "mise_en_page", "pages_du_livre", "ordre_pages"];
  await inserer("projets", { ...s.projet, classe_id: null }, finDuProjet);
  const prep = Object.entries(s.preparation).filter(([k]) => colonnes.get("preparations")!.has(k));
  await q(`update public.preparations set ${prep.map(([k], i) => `${k} = $${i + 2}`).join(", ")} where projet_id = $1`, [
    projetId, ...prep.map(([k, v]) => valeur("preparations", k, v)),
  ]);

  // Les images, déposées comme à l'import
  for (const i of s.images) {
    const octets = readFileSync(fichierDeLImage(lu.images.find((a) => nouvelles.get(a.id) === i.id)!));
    const chemins = [`${compte}/${projetId}/${i.id}.jpg`, `${compte}/${projetId}/${i.id}-v.jpg`];
    for (const ch of chemins) {
      const { error } = await stockage().upload(ch, octets, { contentType: TYPE_DE[i.format] ?? "image/jpeg", upsert: true });
      if (error) throw new Error(`Image non déposée : ${error.message}`);
    }
    await q("insert into public.images (id, projet_id, enseignant_id, chemin, chemin_vignette, largeur, hauteur, format) values ($1, $2, $3, $4, $5, $6, $7, $8)", [
      i.id, projetId, compte, chemins[0], chemins[1], i.largeur, i.hauteur, i.format,
    ]);
  }

  // Le plan, puis les textes des scènes une fois toutes en place : les liens s'en déduisent
  // Les objets et les formules n'ont pas de rang : leur ordre est celui de leur création, un instant après l'autre
  const parCreation = new Set(["objets", "formules"]);
  for (const [table] of TABLES) {
    for (const [i, ligne] of s.tables[table].entries()) {
      // L'ouverture d'une partie (F11.5) renvoie à une scène : posée une fois les scènes en place
      const sauf = table === "scenes" ? ["texte"] : table === "parties" ? ["ouverture_scene_id"] : [];
      await inserer(table, parCreation.has(table) ? { ...ligne, cree_le: new Date(Date.now() + i).toISOString() } : ligne, sauf);
    }
  }
  for (const ligne of s.tables.scenes) {
    await q("update public.scenes set texte = $2 where id = $1", [ligne.id, JSON.stringify(ligne.texte)]);
  }
  for (const ligne of s.tables.parties.filter((p) => p.ouverture_scene_id)) {
    await q("update public.parties set ouverture_scene_id = $2 where id = $1", [ligne.id, ligne.ouverture_scene_id]);
  }
  // Poser les textes a noté chaque chemin comme neuf : le livre arrive tel qu'il était vérifié,
  // ses « C'est voulu » et sa déclaration « J'ai vérifié les chemins » tenant toujours (F11-AC75)
  await q("delete from public.chemins_changes where projet_id = $1", [projetId]);
  for (const k of finDuProjet.filter((k) => colonnes.get("projets")!.has(k))) {
    const v = s.projet[k];
    await q(`update public.projets set ${k} = $2 where id = $1`, [projetId, valeur("projets", k, v)]);
  }
  console.log(`« ${titres()[0]} » chargé dans ${ou} pour ${courriel} : ${s.tables.scenes.length} scènes, ${s.images.length} images. Le PDF définitif se refait dans « Imprimer et partager ».`);
}

async function principal(): Promise<void> {
  if (!courriel) throw new Error(production ? "Nommez le compte : « --production adresse ». " : "Aucun compte local : lancez « npm run compte:local ».");
  const base = new Client({ connectionString: adresseBase });
  await base.connect();
  const q: Q = async (texte, valeurs = []) => (await base.query(texte, valeurs)).rows;
  try {
    const [compte] = await q<{ id: string }>("select e.id from public.enseignants e join auth.users u on u.id = e.id where u.email = $1", [courriel]);
    if (!compte) throw new Error(`Aucun compte « ${courriel} » dans ${ou}.`);
    if (exporter) return await exporterLeLivre(q, compte.id);
    if (comparer) return await comparerAvecLaBase(q, compte.id);

    const deja = await existants(q, compte.id);
    if (deja.length && !refaire) throw new Error(`« ${titres()[0]} » d'exemple est déjà dans ${ou}. Pour le remettre à neuf, ajoutez « --refaire ».`);
    if (production && !oui) {
      const faire = retirerSeulement ? "retirer" : deja.length ? "retirer puis recharger" : "charger";
      console.log(`Dans la vraie base, pour « ${courriel} » : ${faire} le livre d'exemple « ${titres()[0]} », avec ses images.`);
      console.log("Rien n'est fait. Pour le faire, ajoutez « --oui ».");
      return;
    }
    await retirer(q, compte.id, deja);
    if (retirerSeulement) {
      console.log(deja.length ? `« ${titres()[0]} » d'exemple retiré de ${ou}.` : `Aucun « ${titres()[0]} » d'exemple dans ${ou}.`);
      return;
    }
    await q("begin");
    try {
      if (brouillon) await creerLeBrouillon(q, compte.id);
      else await chargerLeLivre(q, compte.id);
      await q("commit");
    } catch (erreur) {
      await q("rollback");
      throw erreur;
    }
  } finally {
    await base.end();
  }
}

principal().catch((erreur: Error) => {
  console.error(masquer(erreur.message));
  process.exit(1);
});
