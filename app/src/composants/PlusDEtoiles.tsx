"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { acheterUneRecharge, offreDeRecharge } from "@/app/[langue]/(adulte)/projet/actions-paiement";
import { AIDE_UTILISEE, MESSAGES_IA } from "@/domaine/aides-ia";
import { enEuros } from "@/domaine/offre";
import { Dialogue } from "./Dialogue";
import { Icone } from "./Icone";
import styles from "./OffreDuPass.module.css";

const EVENEMENT = "plus-d-etoiles";

/**
 * Le refus faute d'étoiles, tel que le serveur l'écrit dans la langue de l'adulte, qui est celle de ses pages
 * (F16-AC07) : `PlusDEtoiles`, posé une fois dans l'espace adulte, le tient à jour. Le français reste reconnu.
 */
let refusDesEtoiles: string = MESSAGES_IA.etoiles;

/**
 * L'appel d'une aide depuis le navigateur : `fetch`, et, si l'aide est refusée faute d'étoiles,
 * le dialogue de recharge demandé d'où qu'on soit (F14-AC38) ; si elle répond, l'invitation à la
 * vidéo de l'IA s'en va (F14-AC70). La réponse est rendue intacte :
 * chaque aide dit son message à sa place, comme avant.
 */
export async function appelerUneAide(adresse: string, init: RequestInit): Promise<Response> {
  const reponse = await fetch(adresse, init);
  void reponse
    .clone()
    .json()
    .then((j: { ok?: unknown; message?: unknown } | null) => {
      if (j?.message === MESSAGES_IA.etoiles || j?.message === refusDesEtoiles) window.dispatchEvent(new Event(EVENEMENT));
      // Une aide a répondu : l'invitation à la vidéo de l'IA n'a plus lieu d'être (F14-AC70)
      else if (reponse.ok && j?.ok === true) window.dispatchEvent(new Event(AIDE_UTILISEE));
    })
    .catch(() => {});
  return reponse;
}

/**
 * Plus d'étoiles, une aide demandée (F14-AC38) : « Paiement ouvert » allumé, une recharge se
 * propose sur place, de la même famille que le pass sans lui ressembler ; éteint, rien ne
 * s'ouvre, le message de l'aide suffit. Posé une fois dans l'espace adulte.
 */
export function PlusDEtoiles() {
  const t = useTranslations("etoiles");
  const langue = useLocale();
  const tm = useTranslations("metier");
  const refus = tm("ia.etoiles");
  useEffect(() => {
    refusDesEtoiles = refus;
  }, [refus]);
  const [offre, setOffre] = useState<{ prix: number; etoiles: number } | null>(null);
  const [enCours, lancer] = useTransition();
  const [erreur, setErreur] = useState<string | null>(null);
  useEffect(() => {
    const ouvrir = async () => setOffre(await offreDeRecharge());
    window.addEventListener(EVENEMENT, ouvrir);
    return () => window.removeEventListener(EVENEMENT, ouvrir);
  }, []);
  if (!offre) return null;
  const recharger = () =>
    lancer(async () => {
      setErreur(null);
      // Un abandon chez Stripe ramène ici (F14-AC20)
      const r = await acheterUneRecharge(`${window.location.pathname}${window.location.search}`);
      if (r.ok) window.location.assign(r.adresse);
      else setErreur(r.erreur);
    });
  return (
    <Dialogue
      titre={t("recharge.titre")}
      fermer={t("plusTard")}
      onFermer={() => setOffre(null)}
      boutons={
        <>
          <button type="button" className="btn btn--primaire" onClick={recharger} disabled={enCours} aria-busy={enCours || undefined}>
            {t("recharge.recharger", { prix: enEuros(offre.prix, langue) })}
          </button>
          {erreur ? (
            <span className={styles.erreur} role="alert">
              {erreur}
            </span>
          ) : null}
          <span className={styles.sur}>
            <Icone nom="cadenas" /> {t("stripe")}
          </span>
        </>
      }
    >
      <p className={styles.rien}>{t("recharge.rien")}</p>
      <div className={`${styles.carte} ${styles.recharge}`}>
        <p className={styles.nom}>{t("recharge.nom")}</p>
        <p className={styles.etoilesRecharge}>
          {offre.etoiles} <span aria-hidden="true">✦</span>
        </p>
        <p className={styles.pourQuoi}>{t("recharge.pourQuoi")}</p>
        <p className={styles.prix}>{t.rich("recharge.prix", { prix: enEuros(offre.prix, langue), strong: (m) => <strong>{m}</strong> })}</p>
      </div>
    </Dialogue>
  );
}

/**
 * Au retour d'une recharge payée (F14-AC44) : un merci, sur la page d'où l'on a rechargé, avec
 * les étoiles reçues et le nouveau solde ; plus court que celui du pass, sans image de livre.
 * L'adresse porte `recharge=100` ; elle se nettoie aussitôt, sans relire la page.
 */
export function MerciDeLaRecharge({ solde }: { solde: number | null }) {
  const t = useTranslations("etoiles");
  const recu = useSearchParams().get("recharge");
  const [vu, setVu] = useState<string | null>(null);
  const [etoiles, setEtoiles] = useState<number | null>(null);
  if (recu && recu !== vu) {
    setVu(recu);
    setEtoiles(/^\d{1,5}$/.test(recu) ? Number(recu) : null);
  }
  useEffect(() => {
    if (!recu) return;
    const adresse = new URL(window.location.href);
    adresse.searchParams.delete("recharge");
    window.history.replaceState(window.history.state, "", `${adresse.pathname}${adresse.search}`);
  }, [recu]);
  if (etoiles === null) return null;
  const fermer = () => setEtoiles(null);
  return (
    <Dialogue
      titre={t("merciRecharge.titre")}
      fermer={null}
      onFermer={fermer}
      boutons={
        <button type="button" className="btn btn--primaire" onClick={fermer}>
          {t("merciRecharge.continuer")}
        </button>
      }
    >
      <div className={styles.etoiles}>
        <p>
          <span className={styles.gain}>+{etoiles} ✦</span>
          {solde !== null ? t.rich("solde", { solde: String(solde), strong: (m) => <strong>{m}</strong> }) : null}
        </p>
        <p className={styles.usage}>{t("merciRecharge.usage")}</p>
      </div>
      <p className={styles.rien}>{t("facture")}</p>
    </Dialogue>
  );
}
