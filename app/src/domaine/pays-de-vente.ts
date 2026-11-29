/**
 * D'où vient l'acheteur, et par quelle voie sa vente passe (F16.7, F16-AC30).
 *
 * - « direct » : la vente de la micro-entreprise, comme depuis l'ouverture. L'Union, Monaco (territoire
 *   français pour la TVA) et les territoires français, quels qu'ils soient.
 * - « marchand » : hors de l'Union, Stripe Managed Payments (« Sold through Link ») vend, collecte et reverse
 *   la taxe du pays, là où sa documentation dit qu'il le fait.
 * - là où le marchand ne couvre pas, ou n'est pas ouvert : un compte français (langue du compte) garde la vente
 *   directe d'aujourd'hui (décidé par le porteur le 29 novembre 2026) ; pour les autres langues, « refus ».
 *
 * Tant que ni le marchand ni les langues ne sont ouverts, rien ne change : toute vente est directe.
 */
export type Voie = "direct" | "marchand";

export const UNION_EUROPEENNE: readonly string[] = [
  "AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GR", "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PL", "PT", "RO", "SE", "SI", "SK",
];

/** La France partout où elle est, jamais par le marchand. Monaco suit la TVA française. */
export const FRANCE_ET_MONACO: readonly string[] = ["FR", "GP", "MQ", "GF", "RE", "YT", "MF", "BL", "PM", "WF", "PF", "NC", "TF", "MC"];

/** Åland est finlandais : sa vente suit celle de l'Union. */
const AUTRES_TERRITOIRES_DE_L_UNION: readonly string[] = ["AX"];

/**
 * Hors de l'Union, les pays où Managed Payments prend la taxe à sa charge, d'après
 * https://docs.stripe.com/payments/managed-payments/tax-compliance (« Cross-border sales », lu le 29 novembre
 * 2026). Ailleurs (Chili, Colombie, Brésil, Maroc, Sénégal…), elle reste à la micro-entreprise : seul un compte français y achète.
 */
export const COUVERTS_PAR_LE_MARCHAND: readonly string[] = [
  // Afrique
  "CM", "EG", "GH", "KE", "NG", "UG", "ZA", "ZM", "ZW",
  // Asie et Pacifique
  "AM", "AU", "AZ", "BN", "GE", "HK", "ID", "IL", "IN", "JP", "KG", "KR", "KW", "KZ", "LA", "MO", "MY", "NP", "NZ", "PH", "QA", "SA", "SG", "TH", "TJ", "TR", "TW", "VN",
  // Europe
  "AL", "BY", "CH", "GB", "GI", "IS", "LI", "MD", "NO", "RS", "UA",
  // Amérique latine, Caraïbes, Amérique du Nord
  "BB", "BM", "KY", "MX", "VG", "CA", "US",
];

/** Un code de pays en deux lettres ; null pour tout le reste (« XX » et « T1 », réseau inconnu ou masqué, compris). */
export function codeDePays(valeur: unknown): string | null {
  const code = typeof valeur === "string" ? valeur.trim().toUpperCase() : "";
  return PAYS.includes(code) ? code : null;
}

/** La vente d'un acheteur de ce pays est-elle celle de la micro-entreprise, sans marchand ? */
export const venteDirecte = (pays: string): boolean => [UNION_EUROPEENNE, FRANCE_ET_MONACO, AUTRES_TERRITOIRES_DE_L_UNION].some((liste) => liste.includes(pays));

/** Une vente dans l'Union hors de France : elles se comptent jusqu'à 10 000 € par an (F16.7). */
export const venteAilleursDansLUnion = (pays: string): boolean => venteDirecte(pays) && !FRANCE_ET_MONACO.includes(pays);

/** Ce qui décide des ventes hors de l'Union. */
export type OuvertureDesVentes = { marchand: boolean; langues: boolean };

/** Les pays comptent-ils ? Non, tant que le marchand et les langues sont fermés : toute vente est directe. */
export const lePaysCompte = (o: OuvertureDesVentes): boolean => o.marchand || o.langues;

export function voieDeLaVente(pays: string, o: OuvertureDesVentes, langue: string | null): Voie | "refus" {
  if (!lePaysCompte(o) || venteDirecte(pays)) return "direct";
  if (o.marchand && COUVERTS_PAR_LE_MARCHAND.includes(pays)) return "marchand";
  return langue === "fr" ? "direct" : "refus";
}

/**
 * Le pays se demande-t-il ? Jamais à un compte français dont le réseau est inconnu, ou dans un pays où sa vente est
 * directe (l'Union, ou hors de ce que le marchand couvre) : rien ne change pour lui. Toujours aux autres, l'adresse
 * réseau ne faisant que proposer : un Français en voyage à Londres garde la vente directe, un Britannique en vacances
 * en Espagne garde le marchand.
 */
export const demanderLePays = (langue: string, paysDuReseau: string | null, o: OuvertureDesVentes): boolean =>
  lePaysCompte(o) && !(langue === "fr" && (paysDuReseau === null || voieDeLaVente(paysDuReseau, o, langue) === "direct"));

/**
 * Le pays que Stripe a lu au paiement contredit-il la voie ? (Une fausse déclaration, ou une carte d'ailleurs.)
 * À voir dans l'administration : la vente est faite, le porteur la garde ou la rembourse. Jugé à l'inscription du
 * paiement, d'après la langue du compte et ce qui était ouvert alors : allumer le marchand plus tard ne rend pas
 * douteuse la vente directe d'un compte français en Suisse. Par le marchand, seul un pays de vente directe contredit.
 */
export function voieAVerifier(voie: Voie, paysLu: string | null, langue: string | null, o: OuvertureDesVentes): boolean {
  if (paysLu === null || !lePaysCompte(o)) return false;
  return voie === "marchand" ? venteDirecte(paysLu) : voieDeLaVente(paysLu, o, langue) !== "direct";
}

/** Tous les pays et territoires à proposer, par leur code ISO 3166-1 ; leurs noms viennent d'`Intl`. */
export const PAYS: readonly string[] = (
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ " +
  "DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP " +
  "KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ " +
  "OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ " +
  "UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW XK"
).split(" ");
