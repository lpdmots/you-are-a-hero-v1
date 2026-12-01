/**
 * L'atelier des livres traduits (F16.8, lot 11), en local : les fonctions mêmes du serveur, connecté comme le compte
 * local. La couverture est la seule aide payante ; la dépense se lit dans le journal des appels de la base locale.
 *
 *   npx tsx --conditions=react-server scripts/exemples/atelier-langues.ts passeurs de couverture   ✦ créer la couverture « Pour le site », un vrai appel
 *   npx tsx --conditions=react-server scripts/exemples/atelier-langues.ts passeurs de prompt       le prompt de la couverture, sans appel
 *   npx tsx --conditions=react-server scripts/exemples/atelier-langues.ts passeurs de points       ce que « Relire », « Vérifier les chemins » et « Mettre en page » signalent
 *   npx tsx --conditions=react-server scripts/exemples/atelier-langues.ts passeurs de apercu       le livre composé, page par page
 *   npx tsx --conditions=react-server scripts/exemples/atelier-langues.ts passeurs de pdf          le PDF définitif
 *   npx tsx --conditions=react-server scripts/exemples/atelier-langues.ts depense <depuis>         ce que les couvertures ont coûté (date ISO)
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { lireReglagesIa } from "@/domaine/aides-ia";
import type { Enseignant } from "@/serveur/adulte";
import { langueTraduite, lireTraduction } from "./langues";
import { COUVERTURES } from "./presentations";
import type { LivreDExemple } from "@/domaine/livres-d-exemple";
import { langueDeLOutil } from "@/langues/livre/langues";

const racine = resolve(__dirname, "../..");
config({ path: resolve(racine, ".env.local"), quiet: true });
delete process.env.IA_SIMULEE;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
if (!["127.0.0.1", "localhost"].includes(new URL(url).hostname)) throw new Error("L'atelier ne travaille qu'avec la base locale.");

const DOSSIERS: Record<string, string> = { passeurs: "passeurs-de-brume", dragon: "bouquin-mene-l-enquete", herisson: "le-herisson-qui-voulait-voir-la-mer" };
const sortie = resolve(racine, "essais-ia/livres/couvertures");
mkdirSync(sortie, { recursive: true });

async function connecter(): Promise<Enseignant> {
  const [courriel, motDePasse] = readFileSync(resolve(racine, ".compte-local"), "utf8").split("\n").map((l) => l.trim());
  const supabase = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_CLE_PUBLIABLE ?? "", { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await supabase.auth.signInWithPassword({ email: courriel, password: motDePasse });
  if (error || !data.user) throw new Error("Connexion du compte local impossible.");
  const { data: ligne } = await supabase.from("enseignants").select("id, nom_affiche, reglages_ia, etoiles, createur").eq("id", data.user.id).single();
  if (!ligne) throw new Error("Le compte local n'est pas un compte d'adulte.");
  return {
    id: ligne.id, courriel, nomAffiche: ligne.nom_affiche, dernierProjetId: null, aidesMasquees: [],
    reglagesIa: { ...lireReglagesIa(ligne.reglages_ia), proposer: true, imagesParCreation: 1 as const }, etoiles: ligne.etoiles, createur: ligne.createur,
    langue: "fr", papier: null, fuseau: "Europe/Paris", supabase,
  };
}

async function principal() {
  const [cle, l, etape] = process.argv.slice(2);
  const e = await connecter();
  const { clientService } = await import("@/serveur/supabase");
  if (cle === "depense") {
    const { data } = await clientService().from("appels_ia").select("aide, cout_usd").eq("enseignant_id", e.id).gte("commence_le", l);
    const total = (data ?? []).reduce((n, x) => n + Number(x.cout_usd ?? 0), 0);
    return console.log(`${(data ?? []).length} appels depuis ${l} : ${total.toFixed(3)} $ (${[...new Set((data ?? []).map((x) => x.aide))].join(", ")}).`);
  }
  const langue = langueTraduite(l ?? "");
  if (!DOSSIERS[cle] || !langue) throw new Error("Nommez un livre (passeurs, dragon, herisson) et une langue (en, de, es, it).");
  const t = lireTraduction(resolve(__dirname, DOSSIERS[cle]), langue);
  const { data: projets } = await e.supabase.from("projets").select("id").eq("titre", t.textes.titre).eq("langue", langue).is("classe_id", null);
  if (projets?.length !== 1) throw new Error(`Il faut un seul « ${t.textes.titre} » dans la base locale (« npm run livres:exemple -- ${cle} --langue ${l} »).`);
  const projet = projets[0].id as string;

  if (etape === "couverture" || etape === "prompt") {
    const { demanderLaCouverture, promptDeLaCouverture, demandeParId } = await import("@/serveur/images-creees");
    const c = COUVERTURES[cle as LivreDExemple];
    const description = c.description(t.textes);
    const cases = Object.fromEntries(["titre", "sousTitre", "ligne", "annee", "autre"].map((s) => [s, { coche: s === "titre" || (s === "ligne" && c.ligne), texte: s === "ligne" && c.ligne ? "Once Upon a Classroom" : null }]));
    await e.supabase.from("projets").update({ description_couverture: description, couverture_cases: cases }).eq("id", projet);
    // Un personnage sans portrait prend une image du livre pour référence, le temps de la demande
    let rendre = async () => {};
    if (c.reference) {
      const { data: perso } = await e.supabase.from("personnages").select("id, portrait_id").eq("projet_id", projet).order("rang").limit(1).single();
      const { data: scene } = await e.supabase.from("scenes").select("texte").eq("projet_id", projet).eq("reference", c.reference).single();
      const image = (scene!.texte as { type: string; image?: string }[]).find((b) => b.type === "image")?.image;
      if (perso && !perso.portrait_id && image) {
        await e.supabase.from("personnages").update({ portrait_id: image }).eq("id", perso.id);
        rendre = async () => void (await e.supabase.from("personnages").update({ portrait_id: null }).eq("id", perso.id));
      }
    }
    try {
      const p = await promptDeLaCouverture(e, projet);
      if (etape === "prompt") return console.log(p.ok ? p.prompt : p.message);
      const lancee = await demanderLaCouverture(e, projet, "site");
      if (!lancee.ok) throw new Error(lancee.message);
      await lancee.travail();
      const d = await demandeParId(e, lancee.demande);
      const { data: apres } = await e.supabase.from("projets").select("couverture_id").eq("id", projet).single();
      const { data: image } = await e.supabase.from("images").select("chemin, largeur, hauteur").eq("id", apres!.couverture_id).maybeSingle();
      if (!image || d?.etat !== "posee") throw new Error(`Pas de couverture : ${d?.etat} ${d?.message ?? ""}`);
      const { data: octets } = await clientService().storage.from("images").download(image.chemin as string);
      const fichier = resolve(sortie, `${cle}-${langueDeLOutil(langue)}.jpg`);
      writeFileSync(fichier, Buffer.from(await octets!.arrayBuffer()));
      console.log(`« ${t.textes.titre} » : couverture ${image.largeur} × ${image.hauteur}, ${fichier}`);
    } finally {
      await rendre();
    }
    return;
  }
  if (etape === "points") {
    const { instantaneDuLivre } = await import("@/serveur/livre/livre");
    const i = await instantaneDuLivre(e, projet);
    for (const p of i!.problemes) console.log(JSON.stringify(p).slice(0, 220));
    return console.log(`« ${t.textes.titre} » : ${i!.problemes.length} points.`);
  }
  if (etape === "apercu") {
    const { instantaneDuLivre, composerLInstantane } = await import("@/serveur/livre/livre");
    const c = await composerLInstantane(e, (await instantaneDuLivre(e, projet))!, false, true);
    const fichier = resolve(sortie, `${cle}-${langueDeLOutil(langue)}.pdf`);
    writeFileSync(fichier, c.pdf);
    return console.log(`« ${t.textes.titre} » : ${JSON.stringify(c.rapport).slice(0, 900)}\n${fichier}`);
  }
  if (etape === "pdf") {
    const { produirePdfDefinitif } = await import("@/serveur/livre/livre");
    const r = await produirePdfDefinitif(e, projet);
    return console.log(r.ok ? `« ${t.textes.titre} » : PDF définitif, ${r.pdf.pages} pages.` : `« ${t.textes.titre} » : ${r.erreur} ${JSON.stringify(r.raisons ?? "")}`);
  }
  throw new Error("Étapes : couverture, prompt, points, apercu, pdf.");
}

principal().then(() => process.exit(0), (erreur: Error) => {
  console.error(erreur.message);
  process.exit(1);
});
