import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { avecParametre, pageDuSite } from "@/domaine/offre";
import { exigerEnseignant } from "@/serveur/adulte";
import { estSimule, inscrireLePaiement, relireLaSession } from "@/serveur/stripe";
import { EntreeIllustree } from "@/composants/EntreeIllustree";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("etoiles.merci"))("titrePage") };
}

/**
 * Le retour de Stripe après un paiement (F14-AC18, AC19). La session se relit chez Stripe et
 * s'inscrit, si l'avis ne l'a pas déjà fait ; puis l'enseignant retrouve son projet, ou la page
 * d'où il a rechargé ses étoiles, avec son merci (F14-AC38, AC44). Tant que Stripe n'a pas
 * confirmé, la page se relit seule.
 */
export default async function Merci({ searchParams }: { searchParams: Promise<{ session?: string; retour?: string }> }) {
  const e = await exigerEnseignant();
  const { session, retour } = await searchParams;
  if (!session || !/^cs_[A-Za-z0-9_]{3,200}$/.test(session)) redirect("/projets");
  if (!estSimule()) {
    const lue = await relireLaSession(session);
    if (lue && lue.enseignant === e.id) await inscrireLePaiement(lue);
  }
  const { data: paiement } = await e.supabase.from("paiements").select("achat, projet_id, etoiles").eq("session", session).maybeSingle();
  if (paiement?.achat === "pass") redirect(`/projet/${paiement.projet_id}/plan?message=pass`);
  if (paiement?.achat === "recharge") redirect(avecParametre(pageDuSite(retour, "/compte"), "recharge", String(paiement.etoiles)));
  const t = await getTranslations("etoiles.merci");
  return (
    <EntreeIllustree titre={t("titre")} aide={t("aide")}>
      <meta httpEquiv="refresh" content="3" />
      <p role="status">{t("attente")}</p>
    </EntreeIllustree>
  );
}
