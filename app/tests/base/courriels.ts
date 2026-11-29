import { randomUUID } from "node:crypto";
import { retirerLePartage } from "@/serveur/administration";
import { publier, refuser } from "@/serveur/relecture-des-livres";
import { retirerParLePorteur, signaler } from "@/serveur/signalements";
import { tourneeDesComptesInactifs } from "@/serveur/suppression";
import type { Langue } from "@/langues/langues";
import { creerEnseignant, creerProjet, sql } from "./outils";

/** Fait partir chaque courriel que le site écrit lui-même vers un compte de cette langue (F16, lot 6). */

export const TITRE = "La lanterne du passeur";
/** Un titre, une adresse et un motif qui pourraient troubler une mise en forme : apostrophes, accolades, chevrons */
export const TITRE_DIFFICILE = "L'île d'Ana {1} <b>";

async function compte(langue: Langue) {
  const a = await creerEnseignant("Mme Laurent");
  if (langue !== "fr") await sql("update public.enseignants set langue = $2 where id = $1", [a.id, langue]);
  return a;
}

async function publication(enseignantId: string, projet: string, adresse: string | null, titre: string, o: { publiee: boolean; proposee: boolean }) {
  await sql(
    `insert into public.publications (projet_id, enseignant_id, adresse, version, presentation, age, empreinte, publiee_le, mise_a_jour_le, proposee, presentation_proposee, age_propose, empreinte_proposee, proposee_le, attestation)
     values ($1, $2, $3, case when $5 then jsonb_build_object('titre', $4::text) end, case when $5 then 'Au bord du fleuve.' end, case when $5 then '8-10' end, case when $5 then repeat('a', 32) end,
       case when $5 then now() end, case when $5 then now() end,
       case when $6 then jsonb_build_object('titre', $4::text) end, case when $6 then 'Au bord du fleuve.' end, case when $6 then '8-10' end, case when $6 then repeat('b', 32) end, case when $6 then now() end, case when $6 then 'auteur' end)`,
    [projet, enseignantId, adresse, titre, o.publiee, o.proposee],
  );
}

export type Envoi = { from: string; to: string; replyTo?: string; subject: string; text: string };

/**
 * Les courriels du site, dans l'ordre : signalement reçu, avis à l'éditeur, livre publié, mis à jour, refusé,
 * mise à jour refusée, retiré de la bibliothèque, partage retiré, compte inactif. `parti` rend ceux que le
 * faux serveur d'envoi a reçus depuis le dernier appel.
 */
export async function tousLesCourriels(langue: Langue, parti: () => Envoi[], titre = TITRE): Promise<Record<string, Envoi>> {
  const a = await compte(langue);
  const recus: Record<string, Envoi> = {};
  const suffixe = randomUUID().slice(0, 8);
  const propre = (e: Envoi): Envoi => {
    const nette = (t: string) => t.replaceAll(suffixe, "xxxxxxxx").replaceAll(a.courriel, "compte@exemple.test").replace(/(bibliotheque|library|bibliothek|biblioteca)\/l[a-z0-9-]+/g, "$1/livre");
    return { ...e, to: nette(e.to), subject: nette(e.subject), text: nette(e.text) };
  };
  const projet = async (o: { publiee: boolean; proposee: boolean }, adresse: string | null) => {
    const p = await creerProjet(a, "personnel", "choix", titre.slice(0, 60));
    await publication(a.id, p.id, adresse, titre, o);
    return p.id;
  };
  const garder = (...noms: string[]) => {
    const envois = parti();
    if (envois.length !== noms.length) throw new Error(`${noms.join(", ")} : ${envois.length} courriel(s) parti(s)`);
    // Les deux du signalement partent ensemble : dans l'ordre des noms, celui de l'éditeur en second
    noms.forEach((nom, i) => (recus[nom] = propre(envois[i])));
  };
  parti();

  const p1 = await projet({ publiee: true, proposee: false }, `la-lanterne-${suffixe}`);
  const r = await signaler(`la-lanterne-${suffixe}`, { motif: "vie-privee", passage: "17", message: "Le passage 17 cite un enfant.", courriel: "parent@exemple.test" }, langue);
  if (!r.ok) throw new Error(r.erreur);
  garder("signalement reçu", "avis à l'éditeur");
  await retirerParLePorteur(p1, "Le passage 17 se moque d’une enseignante réelle.");
  garder("livre retiré");

  const p2 = await projet({ publiee: false, proposee: true }, null);
  await publier(p2);
  garder("livre publié");
  const p3 = await projet({ publiee: true, proposee: true }, `la-lanterne-2-${suffixe}`);
  await publier(p3);
  garder("mise à jour publiée");
  const p4 = await projet({ publiee: false, proposee: true }, null);
  await refuser(p4, "Contenu inadapté à l’âge des lecteurs.");
  garder("livre refusé");
  const p5 = await projet({ publiee: true, proposee: true }, `la-lanterne-3-${suffixe}`);
  await refuser(p5, "Le passage 4 nomme une vraie personne.");
  garder("mise à jour refusée");

  const p6 = await creerProjet(a, "personnel", "choix", titre.slice(0, 60));
  await sql("insert into public.partages (projet_id, enseignant_id, code, version, par_lien, aux_classes, etat_du, empreinte, empreinte_lecture) values ($1, $2, $3, '{}'::jsonb, true, false, now(), repeat('a', 32), repeat('a', 32))", [
    p6.id, a.id, Array.from({ length: 10 }, () => "abcdefghjkmnpqrstuvwxyz23456789"[Math.floor(Math.random() * 31)]).join(""),
  ]);
  await retirerLePartage(p6.id);
  garder("partage retiré");

  await sql("update auth.users set last_sign_in_at = now() - interval '6 years', created_at = now() - interval '7 years' where id = $1", [a.id]);
  await sql("update public.enseignants set vu_le = now() - interval '6 years' where id = $1", [a.id]);
  await tourneeDesComptesInactifs();
  const avis = parti().filter((e) => e.to === a.courriel);
  if (avis.length !== 1) throw new Error(`compte inactif : ${avis.length} courriel(s)`);
  recus["compte inactif"] = propre(avis[0]);
  return recus;
}
