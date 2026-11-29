import type { LangueDuLivre } from "@/langues/livre/langues";

/**
 * La dictée de l'adulte (F07.4, « Dictée à l'adulte ») : il lit à voix haute un texte, celui
 * qu'un élève a écrit sur son cahier ou qu'il lui dicte, et le texte s'écrit dans le champ où
 * est son curseur. Gratuite pour tous les comptes, sans étoile (exception de F14) ; un plafond
 * par compte et par mois, garde-fou et non élément de l'offre. Rien ici ne parle au fournisseur
 * (`serveur/dictee.ts`) ni au micro (`composants/dictee/`).
 */

export const DICTEE = {
  /** Un enregistrement s'arrête de lui-même au bout de cinq minutes, et part à la transcription */
  secondesMax: 5 * 60,
  /** Trois heures par compte et par mois, heure de Paris */
  secondesParMois: 3 * 60 * 60,
  /** Le débit demandé au navigateur : cinq minutes tiennent dans un peu plus d'un mégaoctet */
  debit: 32_000,
  /** Au-delà, le serveur refuse sans rien envoyer (cinq minutes en font 1,2) */
  octetsMax: 4_000_000,
  /** Les noms du projet donnés au fournisseur comme indices : 50 caractères et 5 mots au plus chacun */
  termesMax: 100,
} as const;

export type RefusDictee = "absente" | "plafond" | "echec" | "rien" | "trop-long";

export const MESSAGES_DICTEE = {
  absente: "La dictée n'est pas installée sur ce site.",
  plafond: "Vous avez dicté trois heures ce mois-ci : la dictée revient le 1er du mois.",
  echec: "La dictée n'a pas répondu. Le texte n'a pas changé.",
  rien: "Rien n'a été entendu. Parlez plus près du micro.",
  "trop-long": "L'enregistrement est trop long pour être transcrit.",
  micro: "Le micro n'est pas autorisé pour ce site. Autorisez-le dans le navigateur, puis réessayez.",
  sansMicro: "Ce navigateur n'enregistre pas le son. Essayez Chrome, Edge, Firefox ou Safari.",
  placer: "Placez le curseur dans un paragraphe du récit, puis dictez.",
} as const;

export const messageDeLaDictee = (r: RefusDictee): string => MESSAGES_DICTEE[r];

/** « 0:42 », « 4:05 » : le temps qui défile pendant l'enregistrement. */
export const duree = (secondes: number): string => {
  const s = Math.max(0, Math.floor(secondes));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/**
 * Les mots qui commencent une phrase dictée et s'écrivent en minuscule au milieu d'une phrase.
 * Le fournisseur met une majuscule au début de ce qu'il entend ; un nom propre, que la liste ne
 * contient pas, garde la sienne.
 */
const EN_MOTS =
  "the a an of to at in on with without by from for into onto over under behind before after between through towards and or but then so because when while if as like that which who what " +
  "he she it we they you his her its their our your my this these those there here is was are were has had have do did not no yes all every some any more very too also again still already suddenly";
const MOTS: Partial<Record<LangueDuLivre, string>> = {
  fr:
    "le la les l un une des du de d au aux à a et ou mais puis alors ensuite donc car ni or " +
    "il elle ils elles on je j tu nous vous ce c cet cette ces ça cela son sa ses leur leurs mon ma mes ton ta tes notre nos votre vos " +
    "qui que qu quand comme si dans en pour par avec sans sur sous vers chez entre avant après pendant depuis " +
    "y ne n pas plus très tout toute tous toutes rien personne quelque quelques chaque aussi encore déjà enfin soudain " +
    "est sont était étaient a ont avait avaient va vont fait font voici voilà oui non",
  "en-GB": EN_MOTS,
  "en-US": EN_MOTS,
  // « Sie » n'y est pas : la politesse garde sa majuscule ; un nom garde la sienne dans tous les cas
  de:
    "der die das den dem des ein eine einen einem einer eines kein keine keinen und oder aber doch dann danach also denn sondern wenn als weil dass ob wie wo wer was " +
    "er es ich du wir ihr man mich dich sich ihn ihm uns euch mein meine dein deine sein seine seinen unser euer in im ins an am ans auf aus bei beim mit nach von vom vor zu zum zur " +
    "für gegen ohne durch um über unter hinter neben zwischen nicht nie mehr sehr auch noch schon immer plötzlich endlich ganz alle alles jeder jede jedes ist sind war waren hat haben hatte hatten da dort hier ja nein",
  es:
    "el la los las un una unos unas de del al a y e o u pero luego entonces después porque pues ni que quien cuando como si donde en por para con sin sobre bajo hacia entre desde hasta durante antes " +
    "él ella ellos ellas yo tú vos nosotros usted ustedes me te se nos le les lo su sus mi mis tu tus este esta estos estas ese esa eso aquello no más muy todo toda todos todas nada nadie algo alguien también todavía ya aún siempre nunca " +
    "es son era eran está están estaba estaban ha han había hay va van fue sí de repente",
  it:
    "il lo la i gli le l un uno una di del dello della dei degli delle a al allo alla ai agli alle da dal dalla in nel nella con senza su sul sulla per tra fra e ed o ma poi allora quindi perché né che chi quando come se dove " +
    "lui lei loro io tu noi voi mi ti si ci vi me te suo sua suoi sue mio mia tuo tua nostro vostro questo questa questi queste quello quella non più molto tutto tutta tutti tutte niente nessuno qualcuno anche ancora già sempre mai " +
    "è sono era erano ha hanno aveva avevano va vanno c'è ecco sì no improvvisamente",
  pt:
    "o a os as um uma uns umas de do da dos das em no na nos nas ao à com sem sobre sob por pelo pela para entre até desde e ou mas então depois porque nem que quem quando como se onde " +
    "ele ela eles elas eu tu você nós me te lhe seu sua seus suas meu minha teu tua este esta esse essa isso aquilo não mais muito todo toda todos todas nada ninguém também ainda já sempre nunca é são era eram está estava há foi sim",
  nl:
    "de het een en of maar dan toen dus want omdat als dat die wie wat waar hoe in op aan bij met zonder naar van voor achter onder boven tussen door uit om tegen " +
    "hij zij ze ik je jij we wij jullie hem haar hen mij mijn jouw zijn hun onze dit deze niet geen meer zeer heel ook nog al altijd nooit plotseling alles iedereen niemand is was waren heeft had hadden daar hier ja nee",
  pl:
    "i a o w we z ze na do od po za pod nad przed przy przez dla bez u oraz lub albo ale więc potem wtedy bo że gdy kiedy jeśli jak gdzie kto co który która " +
    "on ona ono oni one ja ty my wy go mu jej ich jego mój moja twój twoja swój swoja ten ta to ci te nie już jeszcze też także zawsze nigdy bardzo nagle wszystko nikt nic jest są był była było byli ma miał miała tak",
  ca:
    "el la els les l en na un una uns unes de del dels al als a i o però llavors després doncs perquè ni que qui quan com si on en per amb sense sobre sota cap entre des fins " +
    "ell ella ells elles jo tu vosaltres nosaltres em et es ens us el seu la seva aquest aquesta aquell aquella això no més molt tot tota tots totes res ningú també encara ja sempre mai és són era eren ha han havia hi va van sí",
  oc:
    "lo la los las l un una unes de del dels al als a e o mas puèi alara doncas perque ni que qui quand coma se ont en per amb sens sus jos cap entre dempuèi fins " +
    "el ela eles elas ieu tu nos vos se son sa sos sas mon ma ton ta aqueste aquesta aquel aquela aquò pas mai fòrça tot tota totes totas ren degun tanben encara ja totjorn es son èra èran a an aviá i va van òc non",
};
const MOTS_COURANTS = new Map(Object.entries(MOTS).map(([l, mots]) => [l as LangueDuLivre, new Set(mots.split(" "))]));

/**
 * Les langues qu'ElevenLabs reconnaît (documentation de Scribe, relevée le 29 novembre 2026), avec le
 * code qu'il attend. Ni le breton, ni le basque, ni le corse n'y sont : le micro ne s'y montre pas.
 */
export const CODES_DE_DICTEE: Record<LangueDuLivre, string | null> = {
  fr: "fr", "en-GB": "en", "en-US": "en", de: "de", es: "es", it: "it", pt: "pt", nl: "nl", pl: "pl", ca: "ca", oc: "oci", br: null, eu: null, co: null,
};
/** La dictée entend-elle cette langue ? */
export const seDicte = (l: LangueDuLivre): boolean => CODES_DE_DICTEE[l] !== null;

/** Ce qui précède ouvre une phrase : rien, une fin de phrase, un retour à la ligne, un guillemet ouvrant */
const finDePhrase = /(^|[.!?…«\n])\s*$/;
/** Les guillemets ouvrants : « “ » ferme en allemand et en polonais, et ouvre en anglais. */
const ouvrantsDe = (l: LangueDuLivre): string => (l === "de" || l === "pl" ? "„«" : "«“‘");
/** Hors du français : les guillemets ouvrants de la langue, les signes renversés et le tiret de dialogue en tête de ligne */
const finDePhraseAilleurs = (l: LangueDuLivre): RegExp => new RegExp(`(^|[.!?…${ouvrantsDe(l)}¿¡\\n]|(^|\\n)\\s*[—–])\\s*$`);
const premierMot = /^([A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ'’-]*)/;
const premierMotAilleurs = /^(\p{Lu}[\p{Ll}'’-]*)/u;

/**
 * Le texte entendu, prêt à se poser entre `avant` et `apres` : une espace qui le sépare des mots
 * voisins, une majuscule en début de phrase, une minuscule au milieu d'une phrase quand il
 * commence par un mot courant de la langue du livre. Le texte entendu n'est pas autrement changé : sa ponctuation est
 * celle du fournisseur, que l'adulte relit.
 */
export function raccorder(avant: string, entendu: string, apres: string, langue: LangueDuLivre = "fr"): string {
  const francais = langue === "fr";
  let t = entendu.replace(/\s+/g, " ").trim();
  if (!t) return "";
  if ((francais ? finDePhrase : finDePhraseAilleurs(langue)).test(avant)) t = t.charAt(0).toLocaleUpperCase(langue) + t.slice(1);
  else {
    const mot = (francais ? premierMot : premierMotAilleurs).exec(t)?.[1];
    if (mot && MOTS_COURANTS.get(langue)?.has(mot.toLocaleLowerCase(langue).split(/['’]/)[0])) t = t.charAt(0).toLocaleLowerCase(langue) + t.slice(1);
  }
  // Au milieu d'une phrase, le point final du fournisseur ne coupe pas ce qui suit
  if ((francais ? /^[a-zà-öø-ÿ,;:)]/ : /^[\p{Ll},;:)]/u).test(apres.trimStart()) && /\.$/.test(t) && !/\.\.$/.test(t)) t = t.slice(0, -1);
  const espaceAvant = avant && !(francais ? /[\s('’-]$/ : new RegExp(`[\\s('\\-${ouvrantsDe(langue)}¿¡]$`)).test(avant) ? " " : "";
  const espaceApres = apres && !(francais ? /^[\s.,;:!?…)»]/ : /^[\s.,;:!?…)»“”’]/).test(apres) ? " " : "";
  return `${espaceAvant}${t}${espaceApres}`;
}

/**
 * Les noms du projet donnés au fournisseur comme indices (personnages, autres noms, objets) :
 * chacun d'une à cinq mots et de 50 caractères au plus, sans doublon, cent au plus.
 */
export function termesDeLaDictee(noms: readonly string[]): string[] {
  const vus = new Set<string>();
  const termes: string[] = [];
  for (const brut of noms) {
    const n = brut.replace(/\s+/g, " ").trim();
    const cle = n.toLocaleLowerCase("fr");
    if (!n || n.length > 50 || n.split(" ").length > 5 || vus.has(cle)) continue;
    vus.add(cle);
    termes.push(n);
    if (termes.length >= DICTEE.termesMax) break;
  }
  return termes;
}
