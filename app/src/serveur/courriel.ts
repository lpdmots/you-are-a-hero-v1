import "server-only";
import { createTransport, type Transporter } from "nodemailer";
import { EDITEUR } from "@/domaine/textes-publics";
import type { Langue } from "@/langues/langues";

/**
 * Les courriels que l'application écrit elle-même (F14, F15), et ceux du compte quand le hook
 * d'envoi de Supabase est allumé (F16.9). Ils partent par le même serveur d'envoi que ceux de
 * Supabase, Amazon SES, avec ses identifiants SMTP ; en local, dans Mailpit (http://127.0.0.1:54324).
 *
 *   SMTP_HOTE, SMTP_PORT, SMTP_UTILISATEUR, SMTP_MOT_DE_PASSE, COURRIEL_EXPEDITEUR
 *
 * Un compte d'une autre langue que le français (F16-AC31) reçoit les siens du domaine d'envoi de
 * `onceuponaclassroom.com`, réponses comprises, dès que COURRIEL_EXPEDITEUR_LANGUES est réglé ;
 * tant qu'il manque, l'expéditeur est celui du français.
 *
 * Sans serveur d'envoi réglé, rien ne part, et le geste qui l'appelait se fait quand même :
 * le courriel est une information, pas une condition.
 */

export type Courriel = { a: string; sujet: string; langue?: Langue } & ({ texte: string } | { html: string });

/** Où écrire à l'éditeur, dans la langue de qui lit : `contact@onceuponaclassroom.com` hors du français (F16.9). */
export function contactDe(langue: Langue): string {
  return langue === "fr" ? (process.env.COURRIEL_CONTACT ?? EDITEUR.contact) : (process.env.COURRIEL_CONTACT_LANGUES ?? "contact@onceuponaclassroom.com");
}

/** L'expéditeur d'un courriel, et l'adresse où l'on y répond quand elle n'est pas la sienne. */
export function expediteurDe(langue: Langue): { from: string; replyTo?: string } {
  const francais = process.env.COURRIEL_EXPEDITEUR ?? "Il était une classe <ne-pas-repondre@iletaituneclasse.com>";
  const langues = process.env.COURRIEL_EXPEDITEUR_LANGUES;
  return langue === "fr" || !langues ? { from: francais } : { from: langues, replyTo: contactDe(langue) };
}

let transport: Transporter | null = null;

function leTransport(): Transporter | null {
  const hote = process.env.SMTP_HOTE;
  if (!hote) return null;
  transport ??= createTransport({
    host: hote,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: process.env.SMTP_UTILISATEUR ? { user: process.env.SMTP_UTILISATEUR, pass: process.env.SMTP_MOT_DE_PASSE ?? "" } : undefined,
  });
  return transport;
}

/** Envoie un courriel, en texte simple ou en HTML ; rend false s'il n'est pas parti. */
export async function envoyer(c: Courriel): Promise<boolean> {
  const t = leTransport();
  if (!t) return false;
  try {
    await t.sendMail({
      ...expediteurDe(c.langue ?? "fr"),
      to: c.a,
      subject: c.sujet,
      ...("html" in c ? { html: c.html } : { text: c.texte }),
    });
    return true;
  } catch (erreur) {
    console.error(`Courriel non parti : ${erreur instanceof Error ? erreur.message : erreur}`);
    return false;
  }
}
