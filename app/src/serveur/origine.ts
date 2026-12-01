/**
 * Une demande venue d'un autre site est refusée : l'origine que le navigateur dit se compare à l'hôte demandé, comme pour la
 * copie. `new URL(requete.url)` ne convient pas : sur le domaine des langues, en local, il dit un autre nom d'hôte.
 */
export function origineEtrangere(requete: Request): boolean {
  const origine = requete.headers.get("origin");
  const hote = requete.headers.get("x-forwarded-host") ?? requete.headers.get("host");
  if (!origine || !hote) return false;
  try {
    return new URL(origine).host !== hote;
  } catch {
    return true;
  }
}
