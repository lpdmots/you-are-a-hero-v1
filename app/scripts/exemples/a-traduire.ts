/**
 * Les textes d'un livre d'exemple à rédiger dans une langue : `langues/<langue>.json` est créé avec ses clés,
 * ou complété, sans rien effacer de ce qui est rédigé.
 *   npx tsx scripts/exemples/a-traduire.ts <dossier-du-livre> <langue> [formule de renvoi]
 *   npx tsx scripts/exemples/a-traduire.ts <dossier-du-livre> <langue> --poser <fichier.json>   pose ces textes ({ clé: texte })
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defautsDe, empreinteDe, fichierDe, langueTraduite, textesDe, type Instantane, type Traduction } from "./langues";

const [livre, l, ...suite] = process.argv.slice(2);
const formule = suite[0]?.startsWith("--") ? undefined : suite[0];
const aPoser = suite[0] === "--poser" ? (JSON.parse(readFileSync(suite[1], "utf8")) as Record<string, string>) : {};
const langue = langueTraduite(l ?? "");
const dossier = resolve(__dirname, livre ?? "");
if (!langue || !existsSync(resolve(dossier, "livre.json"))) throw new Error("Nommez un dossier de livre et une langue : en, de, es, it.");
const fr = JSON.parse(readFileSync(resolve(dossier, "livre.json"), "utf8")) as Instantane;
const toute = textesDe(fr);
// Un livre de sa classe : ses consignes de scène ne se traduisent pas (`sansConsignes`)
const deLaClasse = dossier.includes("/livres-de-la-classe/");
const source = Object.fromEntries(Object.entries(toute).filter(([k]) => !(deLaClasse && /^S\d+\.consigne$/.test(k))));
const chemin = fichierDe(dossier, langue);
const deja: Traduction = existsSync(chemin)
  ? JSON.parse(readFileSync(chemin, "utf8"))
  : // Le texte de fin de l'application, dans la langue du livre (« The End ») ; la façon d'annoncer un numéro, si elle change
    { langue, textes: {}, ecarts: { "preparation/marque_fin": "", ...(formule ? { "preparation/formule_renvoi": formule } : {}) }, ...(deLaClasse ? { sansConsignes: true as const } : {}) };
deja.textes = Object.fromEntries(Object.keys(source).map((k) => [k, deja.textes[k] ?? ""]));
for (const [k, v] of Object.entries(aPoser)) {
  if (!(k in source)) throw new Error(`${k} : clé inconnue du français.`);
  if (typeof v !== "string") throw new Error(`${k} : un texte est attendu.`);
  deja.textes[k] = v;
}
deja.source = empreinteDe(toute);
mkdirSync(resolve(dossier, "langues"), { recursive: true });
writeFileSync(chemin, `${JSON.stringify(deja, null, 1)}\n`);
const defauts = defautsDe(fr, deja).filter((d) => !d.endsWith("sans texte"));
if (defauts.length) console.log(defauts.join("\n"));
console.log(`${chemin} : ${Object.values(deja.textes).filter(Boolean).length} textes rédigés sur ${Object.keys(source).length}.`);
