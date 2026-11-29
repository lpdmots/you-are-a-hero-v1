/**
 * Complète la bibliothèque d'images (F16.5, lot 5) : les mots-clés en allemand, en espagnol et en
 * italien des images acceptées avant les langues, traduits par l'IA des mots français et anglais que
 * le porteur a relus. Les mots déjà là ne changent pas ; une image complétée n'est pas refaite.
 *
 *   npm run bibliotheque:mots                              dit ce qui serait fait dans la base locale
 *   npm run bibliotheque:mots -- --oui                     le fait
 *   npm run bibliotheque:mots -- --production [--oui]      la vraie base, après une sauvegarde
 *
 * Environ 0,2 centime par image, au compte d'Anthropic ; sans « --oui », rien n'est envoyé ni écrit.
 */
import { resolve } from "node:path";
import { config } from "dotenv";
import { Client } from "pg";
import { traductionDesMots } from "@/serveur/ia/aides/mots-cles";
import { essayerUneAide } from "@/serveur/ia/demander";
import { MODELE_DES_AIDES } from "@/serveur/ia/modeles";
import { adresseDeProduction, masquer, racine } from "./base-de-production";

const options = process.argv.slice(2);
const oui = options.includes("--oui");
config({ path: resolve(racine, ".env.local"), quiet: true });
delete process.env.IA_SIMULEE;

const locale = (adresse: string) => /^postgres(ql)?:\/\/[^@]*@(127\.0\.0\.1|localhost)[:/]/.test(adresse);
const adresseBase = options.includes("--production") ? adresseDeProduction() : (process.env.BASE_LOCALE_URL ?? "");
if (!options.includes("--production") && !locale(adresseBase)) {
  console.error("Sans « --production », cette commande ne parle qu'à la base locale : lancez « npm run base:demarrer » puis « npm run env:local ».");
  process.exit(1);
}

async function principal() {
  const base = new Client({ connectionString: adresseBase });
  await base.connect();
  try {
    const { rows } = await base.query<{ id: string; mots: string[]; mots_en: string[] }>(
      `select id, mots, mots_en from public.bibliotheque
       where etat = 'acceptee' and cardinality(mots) > 0 and (cardinality(mots_de) = 0 or cardinality(mots_es) = 0 or cardinality(mots_it) = 0)
       order by decide_le`,
    );
    console.log(`${rows.length} image${rows.length > 1 ? "s" : ""} à compléter.`);
    if (!oui) return;
    let cout = 0;
    for (const l of rows) {
      const r = await essayerUneAide(traductionDesMots, { fr: l.mots, en: l.mots_en }, MODELE_DES_AIDES["mots-cles"]);
      cout += r.cout;
      if (!r.valeur) {
        console.error(`  ${l.mots.slice(0, 3).join(", ")} : ${r.erreur ?? "réponse illisible"}, laissée de côté.`);
        continue;
      }
      // Seulement les colonnes encore vides : un mot écrit à la main ne se remplace pas
      await base.query(
        `update public.bibliotheque set
           mots_de = case when cardinality(mots_de) = 0 then $2::text[] else mots_de end,
           mots_es = case when cardinality(mots_es) = 0 then $3::text[] else mots_es end,
           mots_it = case when cardinality(mots_it) = 0 then $4::text[] else mots_it end
         where id = $1 and etat = 'acceptee'`,
        [l.id, r.valeur.de, r.valeur.es, r.valeur.it],
      );
      console.log(`  ${l.mots.slice(0, 3).join(", ")} → ${r.valeur.de.slice(0, 3).join(", ")} · ${r.valeur.es.slice(0, 3).join(", ")} · ${r.valeur.it.slice(0, 3).join(", ")}`);
    }
    console.log(`Dépense : ${cout.toFixed(3)} $.`);
  } finally {
    await base.end();
  }
}

principal().catch((e) => {
  console.error(masquer(e instanceof Error ? e.message : String(e)));
  process.exit(1);
});
