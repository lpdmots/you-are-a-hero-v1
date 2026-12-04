"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState, useTransition, type ReactNode } from "react";
import type { ReponseDAchat } from "@/app/[langue]/(adulte)/projet/actions-paiement";
import { PAYS, voieDeLaVente } from "@/domaine/pays-de-vente";
import { BALISES, langueOuSource } from "@/langues/langues";
import { Dialogue } from "./Dialogue";
import styles from "./OffreDuPass.module.css";

/**
 * Un achat, d'où qu'il parte : le pass, la recharge du dialogue, celle de « Mon compte ». Il mène à la page de
 * paiement ; s'il faut d'abord le pays de l'acheteur (F16-AC30), `question` est le dialogue à montrer. Un compte
 * français là où sa vente est directe ne le voit jamais. `pass` : là où le pass ne se vend pas, le livre passe sans
 * limite, sans rien payer, et le dialogue le dit (F14-AC79).
 */
export function useAchat(acheter: (retour: string, pays?: string) => Promise<ReponseDAchat>, { pass = false }: { pass?: boolean } = {}): { lancer: () => void; enCours: boolean; erreur: string | null; question: ReactNode } {
  const [enCours, transition] = useTransition();
  const [erreur, setErreur] = useState<string | null>(null);
  const [demande, setDemande] = useState<{ propose: string | null; marchand: boolean } | null>(null);
  const partir = (pays?: string) =>
    transition(async () => {
      setErreur(null);
      // Un abandon chez Stripe ramène ici (F14-AC20)
      const r = await acheter(`${window.location.pathname}${window.location.search}`, pays);
      if (r.ok) window.location.assign(r.adresse);
      else if ("demande" in r) setDemande(r.demande);
      else setErreur(r.erreur);
    });
  const fermer = () => {
    setErreur(null);
    setDemande(null);
  };
  return {
    lancer: () => partir(),
    enCours,
    erreur: demande ? null : erreur,
    question: demande ? <PaysDeLAchat {...demande} pass={pass} enCours={enCours} erreur={erreur} choisir={partir} fermer={fermer} /> : null,
  };
}

/** « Dans quel pays habitez-vous ? », le pays du réseau proposé ; ce que ce pays change se dit avant de continuer. */
function PaysDeLAchat({ propose, marchand, pass, enCours, erreur, choisir, fermer }: {
  propose: string | null; marchand: boolean; pass: boolean; enCours: boolean; erreur: string | null; choisir: (pays: string) => void; fermer: () => void;
}) {
  const t = useTranslations("etoiles");
  const langue = langueOuSource(useLocale());
  const balise = BALISES[langue];
  const [pays, setPays] = useState(propose ?? "");
  const noms = useMemo(() => {
    const nom = new Intl.DisplayNames([balise], { type: "region" });
    return PAYS.map((code) => ({ code, nom: nom.of(code) ?? code })).sort((a, b) => a.nom.localeCompare(b.nom, balise));
  }, [balise]);
  // Le pays ne se demande que s'il compte : la voie est celle d'un site ouvert aux langues ou au marchand
  const voie = pays ? voieDeLaVente(pays, { marchand, langues: true }, langue) : null;
  // Le pass refusé dans ce pays : le livre n'est jamais bloqué sans issue, il passe sans limite
  const sansPayer = pass && voie === "refus";
  return (
    <Dialogue
      titre={t("pays.titre")}
      fermer={t("plusTard")}
      onFermer={fermer}
      boutons={
        <>
          <button type="button" className="btn btn--primaire" onClick={() => choisir(pays)} disabled={!voie || (voie === "refus" && !sansPayer) || enCours} aria-busy={enCours || undefined}>
            {sansPayer ? t("pays.sansPayer") : t("pays.continuer")}
          </button>
          {erreur ? (
            <span className={styles.erreur} role="alert">
              {erreur}
            </span>
          ) : null}
        </>
      }
    >
      <select className={`pchamp ${styles.pays}`} aria-label={t("pays.libelle")} value={pays} onChange={(e) => setPays(e.target.value)}>
        {pays ? null : <option value="">{t("pays.choisir")}</option>}
        {noms.map((p) => (
          <option key={p.code} value={p.code}>
            {p.nom}
          </option>
        ))}
      </select>
      <p className={styles.rien} role="status">
        {sansPayer ? t("pays.refusPass") : voie === "refus" ? t("pays.refus") : voie === "marchand" ? t("pays.marchand") : t("pays.pourquoi")}
      </p>
    </Dialogue>
  );
}
