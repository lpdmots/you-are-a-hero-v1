/**
 * Les images des livres de sa classe qui portent un texte à lire pour jouer (panneaux, énigmes, tableaux, fiches) et leurs
 * couvertures, refaites dans chaque langue par l'édition d'OpenAI : la même image, seuls les mots changent (4 décembre 2026).
 * Les textes à écrire sont dans `<livre>/langues/images-<langue>.json` (par fichier d'image) ; l'image refaite, dans
 * `<livre>/langues/<langue>/`, puis inscrite dans `langues/<langue>.json` (`images`, `couverture`) par « --poser ».
 *
 *   npx tsx --conditions=react-server scripts/livres-de-la-classe/refaire-les-images.ts electro de [37.jpg …]   vrais appels, base locale non touchée
 *   … --poser                                                                                               inscrit les images faites, sans appel
 *
 * Une image déjà faite n'est pas refaite (la supprimer pour la refaire). Chaque appel coûte de 2 à 6 centimes ; le total
 * s'écrit dans `langues/<langue>/couts.json`.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { resolve } from "node:path";
import { config } from "dotenv";
import { langueTraduite, lireTraduction, fichierDe, type Instantane } from "../exemples/langues";
import { DOSSIERS_DE_LA_CLASSE, type LivreDeLaClasse } from "./presentations";

config({ path: resolve(__dirname, "../../.env.local"), quiet: true });

const [cle, langueDite, ...reste] = process.argv.slice(2);
const poser = reste.includes("--poser");
const seules = reste.filter((r) => !r.startsWith("--"));
const langue = langueTraduite(langueDite ?? "");
if (!(cle in DOSSIERS_DE_LA_CLASSE) || !langue) {
  console.error("Usage : refaire-les-images.ts <labyrinthe|electro> <en|de|es|it> [fichiers…] [--poser]");
  process.exit(1);
}
const dossier = resolve(__dirname, DOSSIERS_DE_LA_CLASSE[cle as LivreDeLaClasse]);
const fr = JSON.parse(readFileSync(resolve(dossier, "livre.json"), "utf8")) as Instantane;
const textes = JSON.parse(readFileSync(resolve(dossier, "langues", `images-${langue}.json`), "utf8")) as Record<string, string>;
const sortie = resolve(dossier, "langues", langue);
mkdirSync(sortie, { recursive: true });

/** Les pages denses (fiches, tableaux, couvertures) en haute qualité ; les inscriptions courtes en qualité normale. */
const DENSES = new Set(["61.jpg", "120.jpg", "121.jpg", "23.jpg", "193.jpg", "194.jpg", "190.jpg", "123.jpg", "131.jpg", "65.webp", "125.jpg", "22.jpg", "101.webp", "114.webp"]);
const NOMS = { "en-GB": "British English", de: "German", es: "Spanish (Spain)", it: "Italian" } as const;

/** La taille demandée : le rapport de l'original, 1 536 points sur le grand côté, multiples de 16. */
function taille(l: number, h: number): string {
  const [a, b] = l >= h ? [1536, Math.round((1536 * h) / l / 16) * 16] : [Math.round((1536 * l) / h / 16) * 16, 1536];
  return `${a}x${b}`;
}

/** Les mots à barrer et à écrire au-dessus sur le cadre du prototype (22.jpg) */
const ROI = { "en-GB": ["prototype", "the king"], de: ["Prototyp", "der König"], es: ["prototipo", "el rey"], it: ["prototipo", "il re"] } as const;
/** La plaque du prototype (22.jpg) et les deux inscriptions du convertisseur (91.webp), à leur place */
const PLAQUE = { "en-GB": "Prototype No. 7", de: "Prototyp Nr. 7", es: "Prototipo n.º 7", it: "Prototipo n°7" } as const;
const CONVERTISSEUR = {
  "en-GB": ["ENERGY CONVERTER", "OUTPUT DC / AC"], de: ["ENERGIEWANDLER", "AUSGANG GS / WS"], es: ["CONVERTIDOR DE ENERGÍA", "SALIDA CC / CA"], it: ["CONVERTITORE DI ENERGIA", "USCITA CC / CA"],
} as const;

/** Ce que l'essai a montré : la mise en page de certaines images se dit, sinon le modèle la change. */
function consigne(f: string): string {
  const [barre, roi] = ROI[langue!];
  switch (f) {
    case "190.jpg":
      return "This is a two-column table exactly like the original, with a header row and then ten rows. Write the first line of the text below (the c, d, u legend) small, in the top-left header cell; the second line (the column title) in the top-right header cell. Each following line is one row, item name | code: the item name in the left cell and its code in the right cell of the same row, in this exact order. Every code must stay on the row of its item.";
    case "22.jpg":
      return `On the robot's chest plate, write exactly “${PLAQUE[langue!]}” (on two lines like the original). In the handwritten note under the photo, the third line ends with the word “${barre}”: cross out that word by hand with a line, and handwrite “${roi}” just above it, as in the original. Write “${roi}” only once and cross out nothing else.`;
    case "101.webp":
      return "Keep the layout of the original exactly: the four row titles, underlined, in the left column; the same twelve pictures; under the pictures, exactly the same digits in the same places: row 1: 3 1 2; row 2: 2 3 1; row 3: 1 3 2; row 4: 1 2 3. Dark text on a transparent background, as in the original.";
    case "114.webp":
      return "Keep the layout of the original exactly: the four row titles, underlined, in the left column; the object names in dark text under each picture; the footnote at the bottom. Dark text on a transparent background, as in the original.";
    case "91.webp":
      return `There are two French labels. The big label on the top of the box reads only “${CONVERTISSEUR[langue!][0]}”, written once (${CONVERTISSEUR[langue!][0].includes(" ") ? "on two lines like the original" : "a single word, on one line"}), nothing else. The small label on the right side panel, above the glowing window, reads “${CONVERTISSEUR[langue!][1]}”, small, on two lines like the original. No French word or French accent may remain.`;
    case "194.jpg":
      return "The title is written “Electro Nick”. In the original the first letter is É, with an accent mark above it: in the new image there is NO mark above that E. Draw a plain capital E and paint the sky where the accent was.";
    default:
      return "";
  }
}

function prompt(f: string, texte: string, couverture: boolean): string {
  return [
    "Reproduce this exact image: same drawing, same art style, same characters and objects, same colours, same lighting, same framing.",
    `Change only the French words written in it: replace them with the ${NOMS[langue!]} text below, at the same place, in the same lettering style, same size and same layout${couverture ? " (title at the top as in the original, the other lines where the original has them)" : ""}.`,
    "Use the punctuation of that language: no space before a colon, question mark or exclamation mark.",
    "The original has French accents (É, é, è, ê) on some letters: they must all disappear unless the new text itself has that accent. Check every letter against the text below.",
    "Keep numbers, single letters, symbols, alien glyphs and words already in English exactly as they are. Each line below is one line or one label of the original, in the same order.",
    consigne(f),
    "Text to write, exactly, with this spelling and these accents:",
    texte,
    "No other text, no other change.",
  ].filter(Boolean).join("\n");
}

/** Le labyrinthe (50.webp) : trop dense pour être redessiné sans changer ses chemins ; ses deux mots se posent sur l'original. */
async function labyrinthe(texte: string): Promise<Buffer> {
  const [entree, sortieMot] = texte.replace(/[▲▼]/g, "").split("\n");
  const fond = "#fbfaf7";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="518" height="698">
    <rect x="11" y="3" width="31" height="9" fill="${fond}"/><rect x="488" y="676" width="29" height="9" fill="${fond}"/>
    <text x="12" y="11" font-family="Helvetica, Arial, sans-serif" font-weight="bold" font-size="7.2" textLength="${Math.min(39, entree.length * 5.2)}" lengthAdjust="spacingAndGlyphs">${entree}</text>
    <text x="516" y="683.5" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-weight="bold" font-size="7.2">${sortieMot}</text>
  </svg>`;
  return sharp(resolve(dossier, "images", "50.webp")).composite([{ input: Buffer.from(svg) }]).webp({ lossless: true }).toBuffer();
}

/** L'image faite pour ce fichier, quelle que soit son extension (JPEG, PNG transparent, WebP posé sur l'original) */
const faite = (f: string) => ["jpg", "png", "webp"].map((x) => f.replace(/\.\w+$/, `.${x}`)).find((n) => existsSync(resolve(sortie, n)));

async function principal(): Promise<void> {
  const t = lireTraduction(dossier, langue!);
  const fichierCouverture = fr.images.find((i) => i.id === fr.projet.couverture_id)!.fichier;
  const voulues = seules.length ? seules : Object.keys(textes);
  const couts = existsSync(resolve(sortie, "couts.json")) ? (JSON.parse(readFileSync(resolve(sortie, "couts.json"), "utf8")) as Record<string, number>) : {};

  if (poser) {
    const images: NonNullable<typeof t.images> = {};
    for (const f of Object.keys(textes)) {
      const nom = faite(f);
      if (!nom) continue;
      const original = fr.images.find((i) => i.fichier === f)!;
      const m = await sharp(resolve(sortie, nom)).metadata();
      const r = { fichier: `langues/${langue}/${nom}`, largeur: m.width!, hauteur: m.height!, format: m.format === "jpeg" ? "jpeg" : m.format! };
      if (f === fichierCouverture) t.couverture = { image: original.id, ...r };
      else images[original.id] = r;
    }
    t.images = images;
    writeFileSync(fichierDe(dossier, langue!), `${JSON.stringify(t, null, 2)}\n`);
    console.log(`${Object.keys(images).length} images et ${t.couverture ? "la" : "aucune"} couverture inscrites dans ${langue}.json.`);
    return;
  }

  const { creerDesImages } = await import("@/serveur/ia/fournisseurs");
  const { coutDesImages } = await import("@/serveur/ia/modeles");
  const faire = voulues.filter((f) => !faite(f));
  // Quatre à la fois (la limite du fournisseur est de vingt images d'entrée par minute)
  for (let i = 0; i < faire.length; i += 4) {
    await Promise.all(
      faire.slice(i, i + 4).map(async (f) => {
        const original = fr.images.find((x) => x.fichier === f);
        if (!original || !textes[f]) throw new Error(`${f} : image ou texte inconnu.`);
        if (f === "50.webp" && cle === "electro") {
          writeFileSync(resolve(sortie, "50.webp"), await labyrinthe(textes[f]));
          console.log(`${langue} ${f} : posé sur l'original, sans appel`);
          return;
        }
        const octets = new Uint8Array(readFileSync(resolve(dossier, "images", f)));
        const format = original.format === "png" ? "png" : original.format === "webp" ? "webp" : "jpeg";
        // Un original détouré (WebP ou PNG transparent) se refait détouré
        const transparente = Boolean((await sharp(resolve(dossier, "images", f)).metadata()).hasAlpha);
        try {
          const r = await creerDesImages({
            prompt: prompt(f, textes[f], f === fichierCouverture), taille: taille(original.largeur, original.hauteur), qualite: DENSES.has(f) ? "haute" : "normale",
            nombre: 1, transparente, references: [{ octets, format }], signal: AbortSignal.timeout(300000),
          });
          // Détourée : en WebP, qui garde la transparence trois fois plus léger que le PNG rendu
          if (transparente) await sharp(r.images[0]).webp({ quality: 90, alphaQuality: 100 }).toFile(resolve(sortie, f.replace(/\.\w+$/, ".webp")));
          else writeFileSync(resolve(sortie, f.replace(/\.\w+$/, ".jpg")), r.images[0]);
          // Ce qu'a coûté l'image, refaite ou non : le total reste vrai
          couts[f] = (couts[f] ?? 0) + coutDesImages(r);
          console.log(`${langue} ${f} : ${coutDesImages(r).toFixed(3)} $`);
        } catch (e) {
          console.error(`${langue} ${f} : ${(e as Error).message}`);
        }
      }),
    );
    writeFileSync(resolve(sortie, "couts.json"), `${JSON.stringify(couts, null, 1)}\n`);
    if (i + 4 < faire.length) await new Promise((r) => setTimeout(r, 15000));
  }
  console.log(`${cle} ${langue} : ${Object.values(couts).reduce((a, b) => a + b, 0).toFixed(2)} $ en tout.`);
}

principal().catch((e: Error) => {
  console.error(e.message);
  process.exit(1);
});
