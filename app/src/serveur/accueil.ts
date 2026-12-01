import "server-only";
import { langueDeLOutil, langueDuLivre } from "@/langues/livre/langues";
import { LANGUES, type Langue } from "@/langues/langues";
import type { PresentationPartagee } from "@/domaine/partage";
import { SEAU } from "./images";
import { clientService } from "./supabase";

/**
 * Un livre posé sur le feuillet 27, fermé (design.md, « Le passage 27 ») : la couverture de sa
 * version publiée (`couverture`, F11-AC114, AC117 ; depuis le 27 octobre 2026 il n'y a plus de
 * face avant déposée dans l'administration) ; sinon sa page de titre,
 * l'image d'une page de titre faite à la main qui la remplit (`pleinePage`), ou le titre, le
 * sous-titre et l'illustration entière, dans ses proportions (`ratio`, largeur sur hauteur). Depuis
 * le 25 octobre 2026 (F14-AC40 révisé, F15-AC19), c'est un livre de la bibliothèque : il se lit à
 * son adresse.
 */
export type LivreDeLAccueil = {
  /** L'adresse du livre dans la bibliothèque */
  adresse: string;
  titre: string;
  sousTitre: string;
  couverture: string | null;
  image: string | null;
  pleinePage: boolean;
  ratio: number;
  /** Le nombre de passages d'un livre à choix, lu sur le numéro du dernier ; rien en récit classique */
  passages: number | null;
  /** Un livre du porteur, écrit par ses élèves : l'accueil le dit à la première personne */
  duPorteur: boolean;
};

/**
 * Ce que les réglages gardent de chaque livre de l'accueil (F14-AC40), deux au plus par langue du
 * site (F16-AC46), dans l'ordre : son projet ; et, jusqu'à la conversion par `npm run couvertures:accueil` (F11-AC117), le chemin
 * de la face avant déposée autrefois, que plus rien n'affiche.
 */
export type EntreeDeLAccueil = { projet: string; couverture: string | null };
/** Deux livres par langue du site ; la base en garde dix au plus */
const PAR_LANGUE = 2;
const EN_TOUT = 10;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function entreesDe(brut: unknown): EntreeDeLAccueil[] {
  if (!Array.isArray(brut)) return [];
  return brut
    .map((e) => (e ?? {}) as { projet?: unknown; couverture?: unknown })
    .filter((e): e is { projet: string; couverture?: unknown } => typeof e.projet === "string" && UUID.test(e.projet))
    .map((e) => ({ projet: e.projet, couverture: typeof e.couverture === "string" && e.couverture.startsWith("accueil/") ? e.couverture : null }))
    .slice(0, EN_TOUT);
}

export async function entreesActuelles(): Promise<EntreeDeLAccueil[]> {
  const { data } = await clientService().from("reglages_application").select("livres_de_l_accueil").maybeSingle();
  const entrees = entreesDe(data?.livres_de_l_accueil);
  if (entrees.length === 0) return entrees;
  // Un projet supprimé (un livre d'exemple rechargé, par exemple) ne garde pas sa place ; un livre
  // seulement retiré de la bibliothèque la garde, pour y revenir s'il est publié de nouveau
  const { data: projets, error } = await clientService().from("projets").select("id").in("id", entrees.map((e) => e.projet));
  if (error) return entrees;
  const existants = new Set((projets ?? []).map((p) => p.id as string));
  return entrees.filter((e) => existants.has(e.projet));
}

async function garderLesEntrees(entrees: EntreeDeLAccueil[]): Promise<boolean> {
  const { error } = await clientService().from("reglages_application").update({ livres_de_l_accueil: entrees.slice(0, EN_TOUT) }).eq("id", true);
  return !error;
}

/** La couverture figée dans la version publiée, servie par l'adresse du livre (F11-AC114). */
const adresseDeLaCouverture = (adresse: string, c: { id?: unknown } | null | undefined): string | null =>
  typeof c?.id === "string" && UUID.test(c.id) ? `/images/publie/${adresse}/${c.id}?v=1` : null;

type Publiee = {
  projet_id: string;
  enseignant_id: string;
  adresse: string;
  titre: string | null;
  presentation: PresentationPartagee | null;
  images: Record<string, { largeur?: number; hauteur?: number }> | null;
  dernier: number | null;
  couverture: { id?: unknown } | null;
  langue: string;
};

/**
 * Les livres à feuilleter de l'accueil (F14, « Pages publiques » ; F14-AC40, F15-AC19) : deux livres
 * de la bibliothèque écrits dans la langue de la page (F16-AC46), choisis dans l'administration. Le titre et la page de titre viennent de la
 * version publiée : un livre retiré de la bibliothèque disparaît de l'accueil. Une base qui ne
 * répond pas laisse la page sans livres.
 */
export async function livresDeLAccueil(langue: Langue = "fr"): Promise<LivreDeLAccueil[]> {
  try {
    const entrees = await entreesActuelles();
    if (entrees.length === 0) return [];
    const { data, error } = await clientService()
      .from("publications")
      // Le numéro du dernier passage, plutôt que les passages entiers : quelques octets au lieu de centaines de kilo-octets
      .select("projet_id, enseignant_id, adresse, langue, titre:version->>titre, presentation:version->presentation, images:version->images, dernier:version->passages->-1->numero, couverture:version->couverture")
      .in("projet_id", entrees.map((e) => e.projet))
      .not("version", "is", null);
    if (error || !data) return [];
    // Le typage de supabase-js ne lit pas l'indice négatif « ->-1 », que PostgREST accepte
    const lus = data as unknown as Publiee[];
    const { data: porteurs } = await clientService().from("enseignants").select("id").in("id", [...new Set(lus.map((l) => l.enseignant_id))]).eq("createur", true);
    const duPorteur = new Set((porteurs ?? []).map((p) => p.id as string));
    return entrees.flatMap((entree) => {
      const lu = lus.find((l) => l.projet_id === entree.projet);
      if (!lu || langueDeLOutil(langueDuLivre(lu.langue)) !== langue) return [];
      const page = lu.presentation?.titre;
      const image = page?.image ?? page?.illustration ?? null;
      const taille = image ? lu.images?.[image] : undefined;
      return [
        {
          adresse: lu.adresse,
          titre: page?.titre?.trim() || lu.titre?.trim() || "Un livre de la classe",
          sousTitre: page?.sousTitre?.trim() ?? "",
          couverture: adresseDeLaCouverture(lu.adresse, lu.couverture),
          image: image ? `/images/publie/${lu.adresse}/${image}?v=1` : null,
          pleinePage: Boolean(page?.image),
          ratio: taille?.largeur && taille?.hauteur ? taille.largeur / taille.hauteur : 16 / 9,
          passages: typeof lu.dernier === "number" && lu.dernier > 0 ? lu.dernier : null,
          duPorteur: duPorteur.has(lu.enseignant_id),
        },
      ];
    }).slice(0, PAR_LANGUE);
  } catch {
    return [];
  }
}

// ——— Dans l'administration du porteur (F14-AC40, révisé par F15-AC19) ———

export type LivreAChoisir = { projet: string; adresse: string; titre: string; courriel: string | null; surLAccueil: boolean; couverture: string | null; /** La langue du site sur l'accueil de laquelle il peut paraître ; rien pour une langue que le site ne parle pas */ langue: Langue | null };

/** Tous les livres de la bibliothèque, de tous les comptes, ceux de l'accueil d'abord, dans leur ordre. */
export async function livresAChoisir(): Promise<LivreAChoisir[]> {
  const base = clientService();
  const [entrees, { data }] = await Promise.all([
    entreesActuelles(),
    base.from("publications").select("projet_id, enseignant_id, adresse, langue, titre:version->>titre, couverture:version->couverture").not("version", "is", null).order("publiee_le", { ascending: false }).limit(500),
  ]);
  const publies = (data ?? []) as unknown as { projet_id: string; enseignant_id: string; adresse: string; titre: string | null; couverture: { id?: unknown } | null; langue: string }[];
  const rang = (projet: string) => {
    const i = entrees.findIndex((e) => e.projet === projet);
    return i < 0 ? 99 : i;
  };
  const livres = await Promise.all(publies.map(async (p) => {
    const entree = entrees.find((e) => e.projet === p.projet_id);
    return {
      projet: p.projet_id, adresse: p.adresse, titre: p.titre?.trim() || "Sans titre",
      courriel: (await base.auth.admin.getUserById(p.enseignant_id)).data.user?.email ?? null,
      surLAccueil: Boolean(entree), couverture: adresseDeLaCouverture(p.adresse, p.couverture), langue: langueDeLOutil(langueDuLivre(p.langue)),
    };
  }));
  // Par langue du site, le français d'abord, puis ceux de l'accueil dans leur ordre
  const rangDeLaLangue = (l: Langue | null) => (l ? LANGUES.indexOf(l) : LANGUES.length);
  return livres.sort((a, b) => rangDeLaLangue(a.langue) - rangDeLaLangue(b.langue) || rang(a.projet) - rang(b.projet));
}

/** La langue du site de chaque entrée : celle de sa version publiée ; un livre retiré de la bibliothèque n'en a plus. */
async function languesDesEntrees(entrees: readonly EntreeDeLAccueil[]): Promise<Map<string, Langue | null>> {
  if (entrees.length === 0) return new Map();
  const { data } = await clientService().from("publications").select("projet_id, langue").in("projet_id", entrees.map((e) => e.projet)).not("version", "is", null);
  return new Map((data ?? []).map((l) => [l.projet_id as string, langueDeLOutil(langueDuLivre(l.langue))]));
}

/** Poser un livre de la bibliothèque sur l'accueil de sa langue, après les autres, ou l'en retirer avec sa couverture. */
export async function choisirPourLAccueil(projet: string, oui: boolean): Promise<"fait" | "plein" | "refus"> {
  if (!UUID.test(projet)) return "refus";
  const entrees = await entreesActuelles();
  const deja = entrees.find((e) => e.projet === projet);
  if (!oui) {
    if (!deja) return "fait";
    if (!(await garderLesEntrees(entrees.filter((e) => e.projet !== projet)))) return "refus";
    if (deja.couverture) await clientService().storage.from(SEAU).remove([deja.couverture]);
    return "fait";
  }
  if (deja) return "fait";
  const { data } = await clientService().from("publications").select("projet_id, langue").eq("projet_id", projet).not("version", "is", null).maybeSingle();
  const langue = data ? langueDeLOutil(langueDuLivre(data.langue)) : null;
  if (!langue) return "refus";
  // Deux par langue (F16-AC46) ; un livre retiré de la bibliothèque, dont on ne sait plus la langue, garde sa place mais n'en prend pas une autre
  const langues = await languesDesEntrees(entrees);
  if (entrees.length >= EN_TOUT || entrees.filter((e) => langues.get(e.projet) === langue).length >= PAR_LANGUE) return "plein";
  return (await garderLesEntrees([...entrees, { projet, couverture: null }])) ? "fait" : "refus";
}

/** Échanger l'ordre des deux livres de l'accueil d'une langue, les autres gardant leur place. */
export async function echangerLesLivres(langue: Langue): Promise<boolean> {
  const entrees = await entreesActuelles();
  const langues = await languesDesEntrees(entrees);
  const rangs = entrees.flatMap((e, i) => (langues.get(e.projet) === langue ? [i] : []));
  if (rangs.length !== 2) return true;
  const ordre = [...entrees];
  [ordre[rangs[0]], ordre[rangs[1]]] = [ordre[rangs[1]], ordre[rangs[0]]];
  return garderLesEntrees(ordre);
}
