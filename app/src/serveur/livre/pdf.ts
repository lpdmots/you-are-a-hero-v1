import "server-only";
import type { Enseignant } from "../adulte";
import { projetDe } from "../lectures";
import { estUuid } from "../recit";
import { clientService } from "../supabase";
import type { MotsDeTravail } from "@/domaine/composition";
import { codeDePhrase, type Probleme } from "@/domaine/controles";
import { heureEnMots, jourCourt } from "@/langues/formats";
import type { Langue } from "@/langues/langues";
import { traducteur } from "@/langues/serveur";

/** Les PDF du livre déjà produits (F11.2) : les lister et les donner, sans rien composer. */

export const SEAU = "livres";

/** Où l'aperçu d'un contenu est gardé dans le seau, sans son extension : `.pdf` et `.json` (carte des blocs). */
export const cheminDeLApercu = (enseignantId: string, projetId: string, empreinte: string): string => `${enseignantId}/${projetId}/apercu-${empreinte}`;

/**
 * « état du 15 octobre, 10 h 02 » : la date que porte la mention « Version de travail », dans la langue de l'adulte et
 * à son heure (F16.6).
 */
export const etatEnMots = (etatDu: string, e: Pick<Enseignant, "langue" | "fuseau">): string =>
  traducteur(e.langue, "livre")("pdf.etatDu", { jour: jourCourt(e.langue, etatDu, e.fuseau), heure: heureEnMots(e.langue, etatDu, e.fuseau) });

/** Les mots du PDF de travail et de l'aperçu, dans la langue de l'écran de l'adulte (décidé le 28 novembre 2026). */
export function motsDuPdf(langue: Langue): MotsDeTravail {
  const t = traducteur(langue, "livre");
  return {
    mention: t("pdf.mention"),
    gravites: { bloque: t("pdf.bloque"), avert: t("pdf.avert"), info: t("pdf.info") },
    numero: (n) => t("numero", { n: String(n) }),
    page: t("pdf.page"),
    numeroFixe: t("pdf.numeroFixe"),
    enigme: t("pdf.enigme"),
    aFinir: (n) => t("pdf.aFinir", { n }),
    aucunPoint: t("pdf.aucunPoint"),
    texteVide: t("pdf.texteVide"),
    imageIntrouvable: t("pdf.imageIntrouvable"),
    image: t("pdf.image"),
  };
}

/** Ce qu'un point des contrôles dit dans la marge du PDF de travail, dans la langue de l'écran. */
export function direUnPoint(langue: Langue): (p: Probleme) => string {
  const t = traducteur(langue, "livre");
  return (p) => {
    if (p.sorte === "a-finir") return t("pdf.aFinirMarge");
    const { quoi } = codeDePhrase(p);
    return t(`points.${quoi.cle}`, quoi.valeurs);
  };
}

export type PdfDuLivre = {
  id: string; sorte: "travail" | "definitif"; etatDu: string; empreinte: string; taille: number; pages: number; creeLe: string;
  /** Ce que lit le lecteur, pour la comparer à la version partagée ; rien pour un PDF d'avant l'étape 7 (F12-AC22) */
  empreinteLecture: string | null;
};

export const pdfDe = (l: { id: string; sorte: "travail" | "definitif"; etat_du: string; empreinte: string; taille: number; pages: number; cree_le: string; empreinte_lecture?: string | null }): PdfDuLivre => ({
  id: l.id, sorte: l.sorte, etatDu: l.etat_du, empreinte: l.empreinte, taille: Number(l.taille), pages: l.pages, creeLe: l.cree_le,
  empreinteLecture: l.empreinte_lecture ?? null,
});

/** Les PDF du projet, les plus récents en tête. */
export async function pdfDuProjet(e: Enseignant, projetId: string): Promise<PdfDuLivre[]> {
  if (!estUuid(projetId)) return [];
  const { data, error } = await e.supabase.from("pdf_du_livre").select("id, sorte, etat_du, empreinte, empreinte_lecture, taille, pages, cree_le").eq("projet_id", projetId).order("cree_le", { ascending: false });
  if (error) throw new Error(`PDF illisibles : ${error.message}`);
  return (data ?? []).map(pdfDe);
}

/**
 * L'adresse signée d'un PDF, valable quelques minutes : la base dit d'abord que la personne
 * peut le lire. Le fichier ne passe pas par le serveur de l'application, dont une réponse ne
 * peut pas porter plus de 4,5 Mo chez Vercel.
 */
export async function adresseDuPdf(e: Enseignant, pdfId: string): Promise<string | null> {
  if (!estUuid(pdfId)) return null;
  const { data } = await e.supabase.from("pdf_du_livre").select("chemin, sorte, etat_du, projet_id").eq("id", pdfId).maybeSingle();
  if (!data) return null;
  const projet = await projetDe(e, data.projet_id as string);
  // Le stockage n'écrit le nom du fichier qu'en caractères simples : les accents tombent
  const t = traducteur(e.langue, "livre");
  const titre = (projet?.titre ?? t("pdf.fichierSansTitre")).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9 '().,_-]+/g, " ").replace(/\s+/g, " ").trim() || t("pdf.fichierSansTitre");
  const nom = `${titre} - ${data.sorte === "travail" ? t("pdf.fichierTravail") : t("pdf.fichierLivre")}.pdf`;
  const signe = await clientService().storage.from(SEAU).createSignedUrl(data.chemin as string, 300, { download: nom });
  return signe.data?.signedUrl ?? null;
}
