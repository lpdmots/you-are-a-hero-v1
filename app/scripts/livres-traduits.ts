/**
 * Les douze livres d'exemple traduits (F16.8, lot 11), d'un coup : les charger sur un compte, les publier dans la
 * bibliothèque, les poser sur l'accueil de leur langue. À la main, ce serait douze fois « Imprimer et partager »,
 * douze relectures et douze clics dans l'administration.
 *
 *   npm run livres:traduits -- --charger                  dans la base locale (compte local) : les livres qui n'y sont pas
 *   npm run livres:traduits -- --charger --refaire        les retire d'abord (leur publication et leurs cœurs partent avec)
 *   npm run livres:traduits -- --publier                  fige chaque livre et le publie, ou met à jour sa version publiée
 *   npm run livres:traduits -- --accueil                  pose « passeurs » et « herisson » sur l'accueil de leur langue
 *   … -- --langue de                                      une langue seulement
 *   … -- --classe                                         les deux livres de sa classe (« Le labyrinthe oublié », « Électro Nick »)
 *                                                         au lieu des livres d'exemple : --charger et --publier seulement
 *   … -- --production adresse                             dit ce qui serait fait dans la vraie base, sans rien écrire
 *   … -- --production adresse --oui                       le fait
 *
 * « --publier » ne passe pas par la file de relecture ni par la relecture de l'IA : ce sont les livres du site, déjà
 * relus, comme ceux de l'accueil publiés par `bibliotheque:accueil` (F15). Le compte doit être celui du porteur. Un
 * livre dont une étape bloque (une scène à finir, un point à corriger) n'est pas publié, et la commande dit lequel.
 * Aucun courriel n'est envoyé. Les commandes se relancent sans risque : ce qui est fait n'est pas refait.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { config } from "dotenv";
import { adresseLibre } from "@/domaine/bibliotheque";
import { ADRESSES_DES_EXEMPLES, LIVRES_D_EXEMPLE, type LivreDExemple } from "@/domaine/livres-d-exemple";
import { conditionsDuLivre } from "@/domaine/livre";
import { NOMS_COMME_LE_LIVRE } from "@/domaine/partage";
import { LANGUES, type Langue } from "@/langues/langues";
import { langueDeLOutil } from "@/langues/livre/langues";
import type { Enseignant } from "@/serveur/adulte";
import { lireEnv, masquer, racine } from "./base-de-production";
import { langueTraduite, LANGUES_TRADUITES, lireTraduction, type LangueTraduite } from "./exemples/langues";
import { PRESENTATIONS_DES_EXEMPLES } from "./exemples/presentations";
import { ADRESSES_DE_LA_CLASSE, DOSSIERS_DE_LA_CLASSE, LIVRES_DE_LA_CLASSE, PRESENTATIONS_DE_LA_CLASSE, type LivreDeLaClasse } from "./livres-de-la-classe/presentations";

const DOSSIERS: Record<LivreDExemple, string> = { passeurs: "passeurs-de-brume", dragon: "bouquin-mene-l-enquete", herisson: "le-herisson-qui-voulait-voir-la-mer" };
type Livre = LivreDExemple | LivreDeLaClasse;
/** Les deux livres de l'accueil de chaque langue : l'aventure à choix, et l'histoire classique */
const A_L_ACCUEIL: LivreDExemple[] = ["passeurs", "herisson"];

const options = process.argv.slice(2);
const [charger, publier, accueil, refaire, production, oui, classe] = ["--charger", "--publier", "--accueil", "--refaire", "--production", "--oui", "--classe"].map((o) => options.includes(o));
const aBlanc = production && !oui;
const langueDite = options.includes("--langue") ? (options[options.indexOf("--langue") + 1] ?? "") : null;
const seule = langueDite === null ? null : langueTraduite(langueDite);
if (langueDite !== null && !seule) {
  console.error("Langues des livres traduits : en, de, es, it.");
  process.exit(1);
}
const langues: readonly LangueTraduite[] = seule ? [seule] : LANGUES_TRADUITES;
if (![charger, publier, accueil].some(Boolean)) {
  console.error("Que faire ? --charger, --publier ou --accueil (voir l'en-tête du script).");
  process.exit(1);
}
if (classe && accueil) {
  console.error("Les livres de la classe ne se posent pas sur l'accueil par cette commande (administration, « Livres de l'accueil »).");
  process.exit(1);
}
// Les livres de sa classe ont leur dossier, leurs adresses et leurs présentations à eux ; ils ne sont pas des livres d'exemple du site
const LIVRES: readonly Livre[] = classe ? LIVRES_DE_LA_CLASSE : LIVRES_D_EXEMPLE;
const dossierDe = (livre: Livre) => (classe ? `scripts/livres-de-la-classe/${DOSSIERS_DE_LA_CLASSE[livre as LivreDeLaClasse]}` : `scripts/exemples/${DOSSIERS[livre as LivreDExemple]}`);

const locale = (adresse: string) => /^https?:\/\/(127\.0\.0\.1|localhost)[:/]/.test(adresse);
if (production) {
  // Les fonctions du serveur lisent ces variables : celles de la vraie base, jamais un mélange des deux
  const env = lireEnv("production.env");
  for (const nom of ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_CLE_SECRETE"]) {
    if (!env.get(nom)) {
      console.error(`Il manque ${nom} dans production.env.`);
      process.exit(1);
    }
    process.env[nom] = env.get(nom);
  }
} else config({ path: resolve(racine, ".env.local"), quiet: true });
if (production === locale(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "")) {
  console.error(production ? "production.env ne désigne pas la vraie base." : "Sans « --production », cette commande ne parle qu'à la base locale.");
  process.exit(1);
}
const compteLocal = resolve(racine, ".compte-local");
const courriel = options.find((o) => o.includes("@")) ?? (!production && existsSync(compteLocal) ? readFileSync(compteLocal, "utf8").split("\n")[0].trim() : "");

const titreDe = (livre: Livre, langue: LangueTraduite) => lireTraduction(resolve(racine, dossierDe(livre)), langue).textes.titre;
const deLOutil = (langue: LangueTraduite) => langueDeLOutil(langue) as Exclude<Langue, "fr">;
const presentationDe = (livre: Livre, langue: LangueTraduite) =>
  classe ? PRESENTATIONS_DE_LA_CLASSE[deLOutil(langue)][livre as LivreDeLaClasse] : PRESENTATIONS_DES_EXEMPLES[deLOutil(langue)][livre as LivreDExemple];
const adresseAttendue = (livre: Livre, langue: LangueTraduite) =>
  classe ? ADRESSES_DE_LA_CLASSE[deLOutil(langue)][livre as LivreDeLaClasse] : ADRESSES_DES_EXEMPLES[deLOutil(langue)][livre as LivreDExemple];

/** Charger : la commande de chaque livre, la même que pour un seul. */
function chargerLesLivres(): void {
  for (const langue of langues) {
    for (const livre of LIVRES) {
      const suite = [livre, "--langue", langue, ...(refaire ? ["--refaire"] : []), ...(production ? ["--production", courriel, ...(oui ? ["--oui"] : [])] : [])];
      const r = spawnSync("npm", ["run", "-s", "livres:exemple", "--", ...suite], { cwd: racine, encoding: "utf8" });
      const dit = `${r.stdout ?? ""}${r.stderr ?? ""}`.trim();
      // « Déjà dans la base » n'est pas une erreur ici : on passe au suivant
      if (r.status !== 0 && !/est déjà dans/.test(dit)) {
        console.error(masquer(dit));
        process.exit(1);
      }
      console.log(masquer(dit.replace(/Rien n'est fait[^\n]*\n?/g, "").trim()));
    }
  }
}

async function principal(): Promise<void> {
  if (!courriel) throw new Error(production ? "Nommez le compte : « --production adresse »." : "Aucun compte local : lancez « npm run compte:local ».");
  if (charger) chargerLesLivres();
  if (!publier && !accueil) {
    if (aBlanc) console.log("Rien n'est fait. Pour le faire, ajoutez « --oui ».");
    return;
  }
  // Après les variables d'environnement : ces modules les lisent
  const { clientService } = await import("@/serveur/supabase");
  const { instantaneDuLivre } = await import("@/serveur/livre/livre");
  const { versionsDe } = await import("@/serveur/partage");
  const base = clientService();

  // Le compte, par son adresse, page après page
  let compte: string | null = null;
  for (let page = 1; !compte; page += 1) {
    const { data, error } = await base.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw new Error(`Comptes illisibles : ${error.message}`);
    compte = data.users.find((u) => u.email === courriel)?.id ?? null;
    if (data.users.length < 1000) break;
  }
  const { data: ligne } = compte ? await base.from("enseignants").select("id, nom_affiche, createur, langue, fuseau").eq("id", compte).maybeSingle() : { data: null };
  if (!compte || !ligne) throw new Error(`Aucun compte « ${courriel} ».`);
  if (production && ligne.createur !== true) throw new Error("Ce compte n'est pas celui du porteur : ses livres passent par la relecture.");
  const e = {
    id: compte, courriel, nomAffiche: ligne.nom_affiche, dernierProjetId: null, aidesMasquees: [], reglagesIa: {}, etoiles: null, createur: true,
    langue: "fr", papier: null, fuseau: "Europe/Paris", supabase: base,
  } as unknown as Enseignant;

  const projetDuLivre = async (livre: Livre, langue: LangueTraduite): Promise<{ id: string; age: string } | null> => {
    const { data, error } = await base.from("projets").select("id, age_des_lecteurs").eq("enseignant_id", compte!).eq("titre", titreDe(livre, langue)).eq("langue", langue).is("classe_id", null);
    if (error) throw new Error(`Projets illisibles : ${error.message}`);
    if ((data ?? []).length > 1) throw new Error(`Plusieurs « ${titreDe(livre, langue)} » sur ce compte : n'en gardez qu'un.`);
    return data?.[0] ? { id: data[0].id as string, age: data[0].age_des_lecteurs as string } : null;
  };

  if (publier) {
    const { data: prises } = await base.from("publications").select("adresse").not("adresse", "is", null);
    const adresses = new Set((prises ?? []).map((p) => p.adresse as string));
    for (const langue of langues) {
      for (const livre of LIVRES) {
        const titre = titreDe(livre, langue);
        const projet = await projetDuLivre(livre, langue);
        if (!projet) {
          console.log(`« ${titre} » : pas encore chargé${aBlanc ? " ; serait publié après « --charger »" : ", donc pas publié"}.`);
          continue;
        }
        const instantane = await instantaneDuLivre(e, projet.id);
        if (!instantane) throw new Error(`« ${titre} » est illisible.`);
        const { data: p } = await base.from("projets").select("recit, mise_en_page_convient_le, imprimer_ouvert_le").eq("id", projet.id).single();
        const conditions = conditionsDuLivre(instantane.problemes, { aChoix: p!.recit === "choix", convient: Boolean(p!.mise_en_page_convient_le), doute: false, imprimerOuvert: Boolean(p!.imprimer_ouvert_le) });
        if (!conditions.partage.possible) {
          console.log(`« ${titre} » ne peut pas être publié : ${conditions.partage.raisons.map((r) => r.texte).join(" ; ")}.`);
          continue;
        }
        // La couverture : sans elle, la bibliothèque montrerait la page de titre
        if (!instantane.couverture) console.log(`« ${titre} » n'a pas de couverture.`);
        const { version, empreinte } = versionsDe(instantane, NOMS_COMME_LE_LIVRE);
        const { data: deja } = await base.from("publications").select("adresse, empreinte, version, presentation").eq("projet_id", projet.id).maybeSingle();
        const presentation = presentationDe(livre, langue);
        if (deja?.version && deja.empreinte === empreinte && deja.presentation === presentation) {
          console.log(`« ${titre} » est déjà publié tel quel, à /bibliotheque/${deja.adresse}.`);
          continue;
        }
        // Un livre de la classe prend l'adresse qu'on lui a choisie (« Electro Nick » est le même titre dans les quatre langues)
        const adresse = (deja?.adresse as string | null) ?? (classe ? adresseAttendue(livre, langue) : adresseLibre(titre, adresses));
        if (adresse !== adresseAttendue(livre, langue) || (!deja?.adresse && classe && adresses.has(adresse)))
          throw new Error(`« ${titre} » prendrait l'adresse « ${adresse} », et non celle qui lui est réservée (« ${adresseAttendue(livre, langue)} ») : un autre livre la tient.`);
        if (aBlanc) {
          console.log(`Serait ${deja?.version ? "mis à jour" : "publié"} : « ${titre} », à /bibliotheque/${adresse}, pour les ${projet.age}.`);
          continue;
        }
        adresses.add(adresse);
        const maintenant = new Date().toISOString();
        const { error } = await base.from("publications").upsert(
          {
            projet_id: projet.id, enseignant_id: compte, adresse, version, presentation, derniere_presentation: presentation, age: projet.age, empreinte,
            ...(deja?.version ? {} : { publiee_le: maintenant }), mise_a_jour_le: maintenant, modifie_le: maintenant, retiree_le: null, retrait_par: null, retrait_motif: null,
          },
          { onConflict: "projet_id" },
        );
        if (error) throw new Error(`« ${titre} » n'a pas pu être publié : ${error.message}`);
        console.log(`« ${titre} » est dans la bibliothèque, à /bibliotheque/${adresse}.`);
      }
    }
  }

  if (accueil) {
    const { choisirPourLAccueil, livresDeLAccueil } = await import("@/serveur/accueil");
    for (const langue of langues) {
      for (const livre of A_L_ACCUEIL) {
        const projet = await projetDuLivre(livre, langue);
        const titre = titreDe(livre, langue);
        if (aBlanc) console.log(`Serait posé sur l'accueil (${deLOutil(langue)}) : « ${titre} »${projet ? "" : ", une fois chargé et publié"}.`);
        else if (!projet) console.log(`« ${titre} » n'est pas chargé : pas sur l'accueil.`);
        else {
          const r = await choisirPourLAccueil(projet.id, true);
          console.log(r === "fait" ? `« ${titre} » est sur l'accueil (${deLOutil(langue)}).` : r === "plein" ? `L'accueil (${deLOutil(langue)}) a déjà deux livres : « ${titre} » n'y est pas.` : `« ${titre} » n'est pas publié : pas sur l'accueil.`);
        }
      }
    }
    if (!aBlanc) for (const l of LANGUES) console.log(`Accueil (${l}) : ${(await livresDeLAccueil(l)).map((x) => x.titre).join(", ") || "rien"}.`);
  }
  if (aBlanc) console.log("Rien n'est fait. Pour le faire, ajoutez « --oui ».");
}

principal().catch((erreur: Error) => {
  console.error(masquer(erreur.message));
  process.exit(1);
});
