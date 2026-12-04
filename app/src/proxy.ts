import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { ENTETE_DU_CHEMIN, LANGUES_PREFIXEES, PAGE_D_UNE_CLASSE_OUVERTE, TEMOIN_LANGUE_DU_POSTE, aiguiller, cheminDansLaLangue, estHoteDesLangues, languesOuvertes } from "@/langues/adresses";
import { estLangue, type Langue } from "@/langues/langues";

/**
 * Les routes qui ne sont pas des pages (fichiers, aides de l'IA, courriels du compte, images, livre, tâches) : elles ne vivent pas
 * sous le segment de langue et ne reçoivent pas de langue. Les pages, elles, oui (F16).
 */
const SANS_LANGUE = /^\/(?:coeurs|copie|courriels|diagnostic|dictee|ia|images|langue-du-poste|livre|llms\.txt|taches|robots\.txt|sitemap\.xml)(?:\/|$)/;

/** Les fichiers des moteurs et des IA : `llms.txt` dans chaque langue, `robots.txt` et `sitemap.xml` du site (les mêmes sous un préfixe) */
const POUR_LES_MOTEURS = new RegExp(`^(?:/(${LANGUES_PREFIXEES.join("|")}))?/(llms\\.txt|robots\\.txt|sitemap\\.xml)$`);

/** L'espace des élèves et le lien de lecture n'ont pas de compte Supabase : rien à rafraîchir (F12.1). */
const SANS_COMPTE = /^\/(?:classe|travail|lire)(?:\/|$)/;

/**
 * Un fichier du dossier `public` (une image de l'entrée, un PDF des ressources, une vidéo) : servi tel quel,
 * jamais réécrit sous une langue. Aucune page n'a d'extension.
 */
const FICHIER = /\.[A-Za-z0-9]{2,5}$/;

/** L'en-tête que `next-intl` lit pour la langue d'une page rendue à la demande */
const ENTETE_DE_LANGUE = "X-NEXT-INTL-LOCALE";

const aUneSession = (request: NextRequest) => request.cookies.getAll().some((t) => /^sb-.+-auth-token/.test(t.name));

/**
 * Deux rôles :
 *
 * - Garder l'adulte connecté : rafraîchir son jeton quand il arrive à échéance et le renvoyer au navigateur.
 *   Ce n'est pas un contrôle de droits : chaque page et chaque action vérifie elle-même qui demande, et la
 *   base aussi.
 * - Donner sa langue à chaque page (F16.2) : la langue de l'adresse (domaine, préfixe, mots traduits) pour
 *   une page publique, celle du compte pour une page de l'adulte connecté (F16-AC07), sans jamais lire la
 *   langue du navigateur (F16-AC06). La page se rend sous `/[langue]/…`, à la même adresse vue.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  // Le domaine des langues a ses propres fichiers pour les moteurs et les IA (F16.8) : le plan de ses pages, ses robots,
  // et un `llms.txt` par langue (`/llms.txt` en anglais, `/de/llms.txt`…) ; ceux du site français restent gardés en cache
  const pourLesMoteurs = POUR_LES_MOTEURS.exec(pathname);
  if (pourLesMoteurs && languesOuvertes() && estHoteDesLangues(request.headers.get("host"))) {
    const url = request.nextUrl.clone();
    // Le plan vit sous un autre nom : un dossier `sitemap.xml` est pris par Next pour un plan du site spécial, que Vercel ne
    // sert pas sous un segment dynamique (erreur 500 en ligne le 4 décembre 2026, alors que `next start` le servait)
    url.pathname = `/${pourLesMoteurs[1] ?? "en"}/moteurs/${pourLesMoteurs[2] === "sitemap.xml" ? "plan-du-site" : pourLesMoteurs[2]}`;
    return NextResponse.rewrite(url);
  }
  if (SANS_LANGUE.test(pathname)) return rafraichir(request, () => NextResponse.next({ request }));
  if (FICHIER.test(pathname)) return NextResponse.next();

  // Tant que les langues ne sont pas ouvertes, toute adresse est celle du site français, comme avant
  const aiguillage = aiguiller(languesOuvertes() ? (request.headers.get("host") ?? request.nextUrl.host) : null, pathname);
  if ("renvoi" in aiguillage) {
    const url = request.nextUrl.clone();
    // L'entrée des élèves se rouvre dans la langue de la dernière classe de ce poste ; jamais gardé en mémoire
    // par le navigateur, puisqu'elle peut changer
    const duPoste = langueDuPoste(request);
    const entree = pathname === "/classe";
    url.pathname = entree && duPoste && duPoste !== "fr" ? cheminDansLaLangue(duPoste, "/classe") : aiguillage.renvoi;
    return NextResponse.redirect(url, entree ? 307 : 308);
  }

  // Sans session ni poste de classe, l'accueil est le même pour tous : sa copie gardée en cache, à la
  // même adresse (F14-AC47). Avec l'un ou l'autre, l'accueil renvoie au projet ou à l'espace des élèves.
  // Les parcours l'éteignent (ACCUEIL_SANS_CACHE) : ils changent la base et relisent l'accueil aussitôt.
  let interne = aiguillage.interne;
  if (interne === "/" && process.env.ACCUEIL_SANS_CACHE !== "1" && !request.cookies.has("poste") && !aUneSession(request)) {
    return versLaPage(request, aiguillage.langue, "/vitrine", search);
  }
  // Une classe ouverte se lit dans sa langue, sur l'un ou l'autre domaine (F16.1) ; l'entrée, dans celle de l'adresse
  if (PAGE_D_UNE_CLASSE_OUVERTE.test(interne)) return versLaPage(request, langueDuPoste(request) ?? aiguillage.langue, interne, search);
  if (SANS_COMPTE.test(interne)) return versLaPage(request, aiguillage.langue, interne, search);
  interne = interne === "/" ? "" : interne;
  return rafraichir(request, (claims) => {
    const duCompte = (claims?.user_metadata as { langue?: unknown } | undefined)?.langue;
    return versLaPage(request, langueDeLaPage(aiguillage, duCompte), interne || "/", search);
  });
}

/**
 * La langue d'une page (F16.2) : celle de son adresse pour une page publique, connecté ou non ; celle du compte
 * pour une page de l'application (F16-AC07) ; celle de l'adresse pour qui n'est pas connecté.
 */
export function langueDeLaPage(aiguillage: { langue: Langue; publique: boolean }, langueDuCompte: unknown): Langue {
  return !aiguillage.publique && estLangue(langueDuCompte) ? langueDuCompte : aiguillage.langue;
}

/** La langue de la classe ouverte sur ce poste, d'après son témoin ; null s'il n'en dit pas une que l'outil connaît. */
function langueDuPoste(request: NextRequest): Langue | null {
  const valeur = request.cookies.get(TEMOIN_LANGUE_DU_POSTE)?.value;
  return estLangue(valeur) ? valeur : null;
}

/** La page interne `/[langue]/…`, rendue à l'adresse demandée, avec l'en-tête de langue posé par le seul proxy. */
function versLaPage(request: NextRequest, langue: Langue, interne: string, search: string): NextResponse {
  const entetes = new Headers(request.headers);
  entetes.set(ENTETE_DE_LANGUE, langue);
  const vue = new URLSearchParams(search);
  vue.delete("_rsc");
  entetes.set(ENTETE_DU_CHEMIN, `${request.nextUrl.pathname}${vue.size ? `?${vue}` : ""}`);
  const url = request.nextUrl.clone();
  url.pathname = `/${langue}${interne === "/" ? "" : interne}`;
  url.search = search;
  return NextResponse.rewrite(url, { request: { headers: entetes } });
}

type Revendications = { user_metadata?: unknown } | null | undefined;

/**
 * Rafraîchit la session de l'adulte, puis rend la réponse que `suite` construit, à laquelle sont reportés
 * les témoins et les en-têtes que Supabase a posés.
 */
async function rafraichir(request: NextRequest, suite: (claims: Revendications) => NextResponse): Promise<NextResponse> {
  const aPoserTemoins: { name: string; value: string; options: Parameters<NextResponse["cookies"]["set"]>[2] }[] = [];
  const aPoserEntetes: Record<string, string> = {};
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_CLE_PUBLIABLE!, {
    cookieOptions: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(aPoser, entetes) {
        aPoser.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          aPoserTemoins.push({ name, value, options });
        });
        Object.assign(aPoserEntetes, entetes ?? {});
      },
    },
  });
  const { data } = await supabase.auth.getClaims();
  const reponse = suite(data?.claims as Revendications);
  aPoserTemoins.forEach(({ name, value, options }) => reponse.cookies.set(name, value, options));
  Object.entries(aPoserEntetes).forEach(([nom, valeur]) => reponse.headers.set(nom, valeur));
  return reponse;
}

export const config = {
  // Les fichiers de l'application, les illustrations et les documents à imprimer ne passent pas par le proxy.
  // Le diagnostic du livre et les images du lien de lecture non plus : ils ne lisent pas de session, et une
  // préversion n'a pas les clés de la base. L'espace des élèves et le lien de lecture, eux, y passent
  // désormais pour recevoir leur langue (F16), sans session à rafraîchir.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|illustrations/|ressources/|diagnostic(?:/|$)|images/lire/).*)"],
};
