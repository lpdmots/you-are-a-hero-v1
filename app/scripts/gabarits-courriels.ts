/**
 * Écrit les quatre gabarits de courriel de Supabase (F16, lot 6) d'après les textes du catalogue
 * (`src/langues/messages/<langue>/courriels.ts`), et leurs sujets dans supabase/config.toml :
 *
 *   npm run courriels:gabarits
 *
 * Un gabarit par courriel du compte, qui choisit sa langue d'après celle du compte. En local, redémarrer
 * ensuite la base (`npm run base:arreter`, `npm run base:demarrer`) ; en ligne, les coller chez Supabase
 * (README, « Langues, lot 6 »). Rien n'est envoyé nulle part.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { GABARITS, SORTES, gabarit } from "@/serveur/courriels-du-compte";

const racine = resolve(__dirname, "..");
const chemin = resolve(racine, "supabase/config.toml");
let config = readFileSync(chemin, "utf8");
for (const sorte of SORTES) {
  const { fichier, cle } = GABARITS[sorte];
  const { sujet, html } = gabarit(sorte);
  writeFileSync(resolve(racine, "supabase/templates", fichier), html);
  // Une chaîne littérale de TOML : les guillemets du sujet y restent tels quels
  const ligne = new RegExp(`(\\[auth\\.email\\.template\\.${cle}\\]\\nsubject = ).*`);
  if (!ligne.test(config)) throw new Error(`supabase/config.toml : sujet introuvable pour ${cle}`);
  config = config.replace(ligne, (_tout, debut: string) => `${debut}'${sujet}'`);
  console.log(`\n${fichier} (${cle})\n${sujet}`);
}
writeFileSync(chemin, config);
