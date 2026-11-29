import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { langueOuSource } from "@/langues/langues";
import { notFound } from "next/navigation";
import { enEuros } from "@/domaine/offre";
import { EntreeIllustree } from "@/composants/EntreeIllustree";
import { RENONCIATION, sessionSimulee } from "@/serveur/stripe";
import { payerEnSimulation } from "./actions";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("etoiles.simulation"))("titre") };
}

/**
 * La page de paiement de Stripe, simulée pour les essais (`STRIPE_SIMULE=1`) : ce qu'elle montre
 * vient de la session demandée, la case de renonciation est obligatoire. Hors essai, elle n'existe pas.
 */
export default async function Simulation({ searchParams }: { searchParams: Promise<{ session?: string; case?: string; carte?: string }> }) {
  const { session = "", case: manque, carte } = await searchParams;
  const p = sessionSimulee(session);
  if (!p) notFound();
  const t = await getTranslations("etoiles.simulation");
  return (
    <EntreeIllustree titre={t("titre")} aide={t("aide")}>
      <p>
        {p["line_items[0][price_data][product_data][name]"]} · <strong>{enEuros(Number(p["line_items[0][price_data][unit_amount]"]), langueOuSource(await getLocale()))}</strong>
      </p>
      <form action={payerEnSimulation.bind(null, session)}>
        {/* Hors de l'Union, le marchand tient ses propres consentements et sa facture (F16-AC30) */}
        {p["managed_payments[enabled]"] === "true" ? (
          <p>{t("marchand")}</p>
        ) : (
          <label>
            <input type="checkbox" name="renonciation" value="oui" /> {p["custom_text[terms_of_service_acceptance][message]"] ?? RENONCIATION}
          </label>
        )}
        <label>
          <input type="checkbox" name="carte" value="refusee" /> {t("carteRefusee")}
        </label>
        {manque ? <p role="alert">{t("cocher")}</p> : null}
        {carte ? <p role="alert">{t("refusee")}</p> : null}
        <button type="submit" className="btn btn--primaire">{t("payer")}</button>
      </form>
      <p>
        <a href={p.cancel_url}>{t("retour")}</a>
      </p>
    </EntreeIllustree>
  );
}
