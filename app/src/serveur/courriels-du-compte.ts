import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cheminDansLaLangue } from "@/langues/adresses";
import { LANGUES, NOM_DU_SITE, langueOuSource, type Langue } from "@/langues/langues";
import { traducteur } from "@/langues/serveur";
import { envoyer } from "./courriel";
import { lienDuSite } from "./courriels-du-site";
import { env } from "./env";

/**
 * Les courriels du compte (F16.9, F16-AC31) : confirmation de l'adresse, nouveau mot de passe, nouvelle
 * adresse, compte déjà existant. Une seule composition, deux usages :
 *
 * - les gabarits de Supabase (`supabase/templates/`), écrits par `npm run courriels:gabarits` : un fichier par
 *   courriel, qui choisit chaque texte d'après la langue du compte (`{{ .Data.langue }}`), le français par
 *   défaut ; Supabase les envoie de son expéditeur, le même pour tous ;
 * - le hook d'envoi (`/courriels/compte`), facultatif : Supabase confie l'envoi à l'application, qui part du
 *   domaine de la langue du compte, réponses comprises. Supabase n'a qu'un expéditeur par projet : c'est la
 *   seule façon d'en avoir deux.
 */

export const SORTES = ["confirmation", "motDePasse", "adresse", "existant"] as const;
export type Sorte = (typeof SORTES)[number];

/** Le fichier de chaque gabarit, et sa clé dans `supabase/config.toml`. */
export const GABARITS: Record<Sorte, { fichier: string; cle: string }> = {
  confirmation: { fichier: "confirmation.html", cle: "confirmation" },
  motDePasse: { fichier: "recovery.html", cle: "recovery" },
  adresse: { fichier: "email_change.html", cle: "email_change" },
  // Le lien magique de Supabase ne sert qu'à cela : son gabarit n'ouvre aucune session (F14-AC04)
  existant: { fichier: "compte_existant.html", cle: "magic_link" },
};

/** Le site tel que le pied l'écrit : son adresse publique, toujours la vraie, et le contact. */
const SITE_DU_PIED: Record<Langue, string> = Object.fromEntries(
  LANGUES.map((l) => [l, l === "fr" ? "iletaituneclasse.com" : `onceuponaclassroom.com${cheminDansLaLangue(l, "/").replace(/\/$/, "")}`]),
) as Record<Langue, string>;
const CONTACT_DU_PIED: Record<Langue, string> = Object.fromEntries(
  LANGUES.map((l) => [l, l === "fr" ? "contact@iletaituneclasse.com" : "contact@onceuponaclassroom.com"]),
) as Record<Langue, string>;

/** Ce qui diffère d'un envoi à l'autre, déjà échappé pour le HTML. */
type Champs = {
  /** Le lien du bouton */
  lien: string;
  /** Le second lien de « Vous avez déjà un compte » */
  oubli?: string;
  /** La nouvelle adresse, pour « Confirmer votre nouvelle adresse » */
  adresse?: string;
};

type Selon = (texte: (langue: Langue) => string) => string;
const POLICE = "font-family:'Atkinson Hyperlegible',system-ui,sans-serif";

/** Le courriel en HTML ; `selon` rend le texte d'une langue, ou le choix entre les cinq pour un gabarit. */
function composer(sorte: Sorte, selon: Selon, champs: Champs): string {
  const t = (langue: Langue) => traducteur(langue, "courriels");
  const site = (l: Langue) => NOM_DU_SITE[l];
  const dire = (cle: string, valeurs?: Record<string, string>) => selon((l) => (t(l) as unknown as (c: string, v?: Record<string, string>) => string)(cle, valeurs));
  const bouton = `<a href="${champs.lien}" style="display:inline-block;background:#0b6a73;color:#ffffff;text-decoration:none;${POLICE};font-size:16px;font-weight:bold;padding:12px 22px;border-radius:8px;">${dire(`compte.${sorte}.bouton`)}</a>`;
  const second = sorte === "existant" ? `\n<a href="${champs.oubli}" style="display:inline-block;margin-left:12px;color:#0b6a73;${POLICE};font-size:16px;font-weight:bold;padding:12px 0;">${dire("compte.existant.oubli")}</a>` : "";
  const aCopier = sorte === "existant" ? "" : `
<tr><td style="padding:0 32px 28px;${POLICE};font-size:13px;line-height:1.5;color:#636b72;word-break:break-all;">
${selon((l) => (l === "fr" ? t(l)("compte.copier") : `<span style="word-break:normal;">${t(l)("compte.copier")}</span>`))}<br><a href="${champs.lien}" style="color:#0b6a73;">${champs.lien}</a>
</td></tr>`;
  return `<!doctype html>
<html lang="${selon((l) => l)}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${dire(`compte.${sorte}.titre`)}</title></head>
<body style="margin:0;padding:0;background:#f1f2ee;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f2ee;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border:1px solid #dcdfd8;border-radius:12px;">
<tr><td style="padding:28px 32px 8px;font-family:Georgia,serif;font-size:20px;color:#1e2226;">${selon(site)}</td></tr>
<tr><td style="padding:8px 32px 0;${POLICE};font-size:16px;line-height:1.5;color:#1e2226;">
<p style="margin:0 0 12px;">${dire("bonjour")}</p><p style="margin:0;">${dire(`compte.${sorte}.texte`, { adresse: champs.adresse ?? "" })}</p>
</td></tr>
<tr><td style="padding:20px 32px 8px;">
${bouton}${second}
</td></tr>
<tr><td style="padding:16px 32px ${sorte === "existant" ? 28 : 12}px;${POLICE};font-size:13px;line-height:1.5;color:#636b72;">
${dire(`compte.${sorte}.note`)}
</td></tr>${aCopier}
</table>
<p style="max-width:520px;margin:16px auto 0;${POLICE};font-size:12px;line-height:1.5;color:#636b72;text-align:center;">
${selon(site)} · <a href="https://${selon((l) => SITE_DU_PIED[l])}" style="color:#636b72;">${selon((l) => SITE_DU_PIED[l])}</a>${selon((l) => `${l === "fr" ? " · " : "<br>"}${t(l)("compte.question")}`)} <a href="mailto:${selon((l) => CONTACT_DU_PIED[l])}" style="color:#636b72;">${selon((l) => CONTACT_DU_PIED[l])}</a><br>
${selon((l) => t(l)("compte.pourquoi", { site: site(l) }))}
</p>
</td></tr>
</table>
</body>
</html>
`;
}

const sujetDe = (sorte: Sorte, langue: Langue): string => {
  const t = traducteur(langue, "courriels");
  return t("sujet", { objet: t(`compte.${sorte}.titre`), site: NOM_DU_SITE[langue] });
};

// ——— Les gabarits de Supabase ———

/** Le choix entre les langues, dans l'écriture des gabarits de Supabase ; le français en dernier, par défaut. */
const choixDuGabarit = (variable: string): Selon => (texte) => {
  const francais = texte("fr");
  const autres = LANGUES.filter((l) => l !== "fr");
  if (autres.every((l) => texte(l) === francais)) return francais;
  // Un même texte dans plusieurs langues ne s'écrit qu'une fois
  const groupes = new Map<string, Langue[]>();
  for (const l of autres) groupes.set(texte(l), [...(groupes.get(texte(l)) ?? []), l]);
  return `${[...groupes].map(([dit, langues], i) => `{{ ${i ? "else if" : "if"} ${langues.length > 1 ? `or ${langues.map((l) => `(eq ${variable} "${l}")`).join(" ")}` : `eq ${variable} "${langues[0]}"`} }}${dit}`).join("")}{{ else }}${francais}{{ end }}`;
};

/** La langue du compte, écrite en texte : un compte sans langue, ou d'une langue inconnue, lit le français. */
const LANGUE_DU_GABARIT = 'printf "%v" .Data.langue';

const RETOUR = "{{ .RedirectTo }}";
const CHAMPS_DU_GABARIT: Record<Sorte, Champs> = {
  // La langue suit le lien : si le lien ne vaut plus, la page qui le dit est dans la bonne langue
  confirmation: { lien: `${RETOUR}?token_hash={{ .TokenHash }}&amp;type=email${choixDuGabarit("$l")((l) => (l === "fr" ? "" : `&amp;langue=${l}`))}` },
  motDePasse: { lien: "{{ .ConfirmationURL }}" },
  adresse: { lien: "{{ .ConfirmationURL }}", adresse: "{{ .NewEmail }}" },
  existant: { lien: RETOUR, oubli: `${RETOUR}/oubli` },
};

/** Un gabarit de Supabase, dans ses cinq langues, et son sujet. */
export function gabarit(sorte: Sorte): { sujet: string; html: string } {
  return {
    sujet: choixDuGabarit(`(${LANGUE_DU_GABARIT})`)((l) => sujetDe(sorte, l)),
    html: `{{ $l := ${LANGUE_DU_GABARIT} }}${composer(sorte, choixDuGabarit("$l"), CHAMPS_DU_GABARIT[sorte])}`,
  };
}

// ——— Le hook d'envoi ———

const echapper = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Un courriel du compte dans une langue, prêt à partir. */
export function courrielDuCompte(sorte: Sorte, langue: Langue, champs: Champs): { sujet: string; html: string } {
  const propres = Object.fromEntries(Object.entries(champs).map(([c, v]) => [c, echapper(v as string)])) as Champs;
  return { sujet: sujetDe(sorte, langue), html: composer(sorte, (texte) => texte(langue), propres) };
}

/** Ce que Supabase transmet au hook d'envoi. */
export type DemandeDEnvoi = {
  user: { email?: string; new_email?: string; user_metadata?: { langue?: unknown } };
  email_data: { token_hash: string; token_hash_new?: string; redirect_to: string; email_action_type: string };
};

/**
 * La demande vient-elle de Supabase ? Signature « Standard Webhooks » : un HMAC du contenu par le secret du
 * hook (`v1,whsec_…`, plusieurs séparés par `|`), et un horodatage de cinq minutes au plus.
 */
export function signatureValable(corps: string, entetes: Headers, secrets: string, maintenant = Date.now()): boolean {
  const id = entetes.get("webhook-id");
  const instant = entetes.get("webhook-timestamp");
  const recues = (entetes.get("webhook-signature") ?? "").split(" ").map((s) => s.split(",")).filter(([v, s]) => v === "v1" && s).map(([, s]) => s);
  if (!id || !instant || !/^\d+$/.test(instant) || Math.abs(maintenant / 1000 - Number(instant)) > 300) return false;
  return secrets.split("|").some((secret) => {
    const cle = Buffer.from(secret.trim().replace(/^v1,/, "").replace(/^whsec_/, ""), "base64");
    if (!cle.length) return false;
    const attendue = createHmac("sha256", cle).update(`${id}.${instant}.${corps}`).digest();
    return recues.some((r) => {
      const recue = Buffer.from(r, "base64");
      return recue.length === attendue.length && timingSafeEqual(recue, attendue);
    });
  });
}

const verifier = (type: string, jeton: string, retour: string) =>
  `${env.supabaseUrl}/auth/v1/verify?token=${encodeURIComponent(jeton)}&type=${type}&redirect_to=${encodeURIComponent(retour)}`;

/** Les courriels d'une demande : un, ou deux quand les deux adresses confirment le changement ; null pour une sorte inconnue. */
export function courrielsDeLaDemande(d: DemandeDEnvoi): { a: string; langue: Langue; sujet: string; html: string }[] | null {
  const langue = langueOuSource(d.user.user_metadata?.langue);
  const { token_hash, token_hash_new, redirect_to, email_action_type } = d.email_data;
  const un = (a: string | undefined, sorte: Sorte, champs: Champs) => (a ? [{ a, langue, ...courrielDuCompte(sorte, langue, champs) }] : []);
  switch (email_action_type) {
    case "signup":
      return un(d.user.email, "confirmation", { lien: `${redirect_to}?token_hash=${token_hash}&type=email${langue === "fr" ? "" : `&langue=${langue}`}` });
    case "recovery":
      return un(d.user.email, "motDePasse", { lien: verifier("recovery", token_hash, redirect_to) });
    case "magiclink":
      return un(
        d.user.email,
        "existant",
        langue === "fr" ? { lien: redirect_to, oubli: `${redirect_to}/oubli` } : { lien: lienDuSite(langue, "/entree"), oubli: lienDuSite(langue, "/entree/oubli") },
      );
    case "email_change": {
      const adresse = d.user.new_email;
      const vers = (a: string | undefined, jeton: string) => un(a, "adresse", { lien: verifier("email_change", jeton, redirect_to), adresse: adresse ?? "" });
      // Les noms sont croisés chez Supabase : `token_hash_new` confirme l'adresse actuelle, `token_hash` la nouvelle
      return [...(token_hash_new && d.user.email ? vers(d.user.email, token_hash_new) : []), ...vers(adresse, token_hash)];
    }
    default:
      return null;
  }
}

/** Envoie les courriels d'une demande ; false si l'un d'eux n'est pas parti. */
export async function envoyerLaDemande(d: DemandeDEnvoi): Promise<"parti" | "rate" | "inconnu"> {
  const courriels = courrielsDeLaDemande(d);
  if (!courriels?.length) return "inconnu";
  const partis = await Promise.all(courriels.map((c) => envoyer(c)));
  return partis.every(Boolean) ? "parti" : "rate";
}
