"use client";

import { useLocale, useTimeZone, useTranslations } from "next-intl";
import { useEffect, useState, useTransition, type ReactNode } from "react";
import { offreDuProjet, type OffreDuProjet } from "@/app/[langue]/(adulte)/projet/actions-offre";
import { acheterLePass } from "@/app/[langue]/(adulte)/projet/actions-paiement";
import { enEuros, type Limite, type Limites, type Offre } from "@/domaine/offre";
import { adresseRepereEnGrand } from "@/domaine/visuels";
import { formaterDate } from "@/langues/formats";
import type { Langue } from "@/langues/langues";
import { Bulle } from "./Bulle";
import { Dialogue } from "./Dialogue";
import { Icone } from "./Icone";
import styles from "./OffreDuPass.module.css";

/** « 20 octobre 2026 », « 20 October 2026 » */
const jourEnMots = (langue: string, iso: string, fuseau?: string): string => formaterDate(langue as Langue, iso, { day: "numeric", month: "long", year: "numeric" }, fuseau);

// Ce qui ne compte pas dans les limites, dit d'une phrase (F14, « Ce que la formule lève ») : `etoiles.pass.neComptePas`

/**
 * Le pass d'un livre (F14-AC13, AC14, AC16) : une étiquette de livre, comme un ex-libris collé
 * sur la page de garde, qui dit ce que le pass lève et ce qu'il donne. Elle sert au dialogue
 * d'une limite atteinte et aux réglages du projet ; reçu, le pass garde son étiquette, datée.
 * `enTete` : la limite qui vient d'arrêter l'adulte, dite d'abord.
 */
export function CarteDuPass({ titre, offre, enTete = "scenes", recuLe = null }: { titre: string; offre: Offre; enTete?: Limite; recuLe?: string | null }) {
  const t = useTranslations("etoiles.pass");
  const langue = useLocale();
  const fuseau = useTimeZone();
  return (
    <div className={`${styles.carte} ${recuLe ? styles.recue : ""}`}>
      <p className={styles.nom}>{t("nom")}</p>
      <p className={styles.titre}>{t("titre", { titre })}</p>
      <ul className={styles.leve}>
        {(enTete === "images" ? (["images", "scenes"] as const) : (["scenes", "images"] as const)).map((l) => (
          <li key={l}>
            <Icone nom="coche" /> {t(l)}
          </li>
        ))}
        {offre.etoilesDuPass > 0 ? (
          <li>
            <Icone nom="coche" /> {t("etoiles", { n: offre.etoilesDuPass })}
          </li>
        ) : null}
      </ul>
      <p className={styles.prix}>
        {recuLe ? t("recuLe", { date: jourEnMots(langue, recuLe, fuseau) }) : t.rich("prix", { prix: enEuros(offre.prixDuPass, langue), strong: (m) => <strong>{m}</strong> })}
      </p>
    </div>
  );
}

/** Le bouton qui ouvre le paiement du pass ; l'erreur s'affiche dessous. Le prix, quand l'étiquette n'est pas à côté. */
export function AcheterLePass({ projetId, offre, plein = true, avecPrix = true }: { projetId: string; offre: Offre; plein?: boolean; avecPrix?: boolean }) {
  const t = useTranslations("etoiles.pass");
  const langue = useLocale();
  const [enCours, lancer] = useTransition();
  const [erreur, setErreur] = useState<string | null>(null);
  const acheter = () =>
    lancer(async () => {
      setErreur(null);
      // Un abandon chez Stripe ramène ici (F14-AC20)
      const r = await acheterLePass(projetId, `${window.location.pathname}${window.location.search}`);
      if (r.ok) window.location.assign(r.adresse);
      else setErreur(r.erreur);
    });
  return (
    <>
      <button type="button" className={`btn ${plein ? "btn--primaire" : ""}`} onClick={acheter} disabled={enCours} aria-busy={enCours || undefined}>
        {avecPrix ? t("acheterPour", { prix: enEuros(offre.prixDuPass, langue) }) : t("acheter")}
      </button>
      {erreur ? (
        <span className={styles.erreur} role="alert">
          {erreur}
        </span>
      ) : null}
    </>
  );
}

/**
 * Dans les réglages du projet : où en est le livre au regard des limites gratuites, puis « Acheter
 * le pass », ce qu'il donne dans un « i » ; ou le pass reçu, en une ligne datée. Resserré le
 * 21 octobre 2026 (le panneau tenait deux écrans) : l'étiquette du pass reste au dialogue d'une
 * limite atteinte, qui s'ouvre seul quand une limite bloque.
 */
export function LivreGratuit({ projetId, offre, limites }: { projetId: string; titre: string; offre: Offre; limites: Limites }) {
  const t = useTranslations("etoiles.livre");
  const tp = useTranslations("etoiles.pass");
  const langue = useLocale();
  const fuseau = useTimeZone();
  const strong = (m: ReactNode) => <strong>{m}</strong>;
  if (limites.pass) {
    return (
      <section className={styles.etat}>
        <h3>{tp("nom")}</h3>
        <p className={styles.recu}>
          <Icone nom="coche" />
          {limites.passLe ? t("recuLe", { date: jourEnMots(langue, limites.passLe, fuseau) }) : t("recu")}
        </p>
      </section>
    );
  }
  if (!limites.limite) return null;
  const plein = (n: number, max: number) => (n >= max ? styles.atteint : undefined);
  return (
    <section className={styles.etat} id="pass-du-livre">
      <span className="reg-ligne">
        <h3>{tp("nom")}</h3>
        <Bulle question={t("question")}>
          {offre.etoilesDuPass > 0 ? t("reponseEtoiles", { n: offre.etoilesDuPass }) : t("reponse")} {tp("neComptePas")}
        </Bulle>
      </span>
      <p className={styles.compte}>
        <span className={plein(limites.scenes, limites.scenesGratuites)}>
          {t.rich("scenes", { n: limites.scenes, max: limites.scenesGratuites, strong })}
        </span>
        {" · "}
        <span className={plein(limites.images, limites.imagesGratuites)}>
          {t.rich("images", { n: limites.images, max: limites.imagesGratuites, strong })}
        </span>
      </p>
      <p className={styles.commandes}>
        <AcheterLePass projetId={projetId} offre={offre} plein={false} />
      </p>
    </section>
  );
}

/**
 * Demande, d'où qu'on soit dans un projet, le dialogue du pass. `limite` : celle qui vient d'arrêter
 * l'adulte, ou null quand il ouvre l'offre avant toute limite, depuis le décompte des scènes (F14-AC43).
 * `rappel` : ouvert depuis le décompte, sans qu'aucun geste n'ait été refusé.
 */
export function ouvrirOffreDuPass(projetId: string, limite: Limite | null, rappel = false): void {
  window.dispatchEvent(new CustomEvent("offre-du-pass", { detail: { projetId, limite, rappel } }));
}

/** Une jauge de limite gratuite : pleine, elle passe à l'ambre (« cela attend »). */
function Jauge({ nom, n, max }: { nom: string; n: number; max: number }) {
  const plein = n >= max;
  return (
    <div className={`${styles.jauge} ${plein ? styles.jaugePleine : ""}`}>
      <span className={styles.jaugeNom}>{nom}</span>
      <span className={styles.jaugeTrait} aria-hidden="true">
        <span style={{ width: `${Math.min(100, Math.round((n / Math.max(1, max)) * 100))}%` }} />
      </span>
      <span className={styles.jaugeCompte}>
        <strong>{n}</strong> / {max}
      </span>
    </div>
  );
}

/**
 * Le dialogue d'une limite atteinte, posé une fois dans l'espace adulte : rien n'a été créé, tout
 * le reste continue, la corbeille ne compte pas, et le pass lève la limite. Il relit l'offre du
 * projet à l'ouverture ; sans « Livre payant », il ne s'ouvre pas. Sa forme est celle d'une
 * offre : la couverture du livre à côté du pass, les deux jauges au-dessus, distincte du merci.
 */
export function OffreDuPass() {
  const [ouvert, setOuvert] = useState<{ offre: OffreDuProjet; limite: Limite | null; rappel: boolean } | null>(null);
  useEffect(() => {
    const ouvrir = async (e: Event) => {
      const { projetId, limite, rappel } = (e as CustomEvent<{ projetId: string; limite: Limite | null; rappel?: boolean }>).detail;
      const offre = await offreDuProjet(projetId);
      if (offre) setOuvert({ offre, limite, rappel: rappel === true });
    };
    window.addEventListener("offre-du-pass", ouvrir);
    return () => window.removeEventListener("offre-du-pass", ouvrir);
  }, []);
  const t = useTranslations("etoiles");
  const langue = useLocale();
  if (!ouvert) return null;
  const { offre: o, limite, rappel } = ouvert;
  const { offre, limites } = o;
  const rien = !limite ? "avant" : rappel ? "rappel" : limite === "scenes" ? "scene" : "image";
  const leve = limite === "images" ? (["images", "scenes"] as const) : (["scenes", "images"] as const);
  return (
    <Dialogue
      className={styles.dialogue}
      titre={
        limite === "scenes"
          ? t("limite.titreScenes", { n: offre.scenesGratuites })
          : limite === "images"
            ? t("limite.titreImages", { n: offre.imagesGratuites })
            : t("limite.titreGratuit", { scenes: offre.scenesGratuites, images: offre.imagesGratuites })
      }
      fermer={t("plusTard")}
      onFermer={() => setOuvert(null)}
      boutons={
        <>
          <AcheterLePass projetId={o.projetId} offre={offre} />
          <span className={styles.sur}>
            <Icone nom="cadenas" /> {t("stripe")}
          </span>
        </>
      }
    >
      <p className={styles.rien}>
        {t(`limite.${rien}`)}{" "}
        <Bulle question={t("limite.question")}>{t("pass.neComptePas")}</Bulle>
      </p>
      <div className={styles.jauges}>
        <Jauge nom={t("limite.jaugeScenes")} n={limites.scenes} max={limites.scenesGratuites} />
        <Jauge nom={t("limite.jaugeImages")} n={limites.images} max={limites.imagesGratuites} />
      </div>
      <div className={styles.offre}>
        <div className={styles.couverture} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- images servies par l'application */}
          <img src={adresseRepereEnGrand(o.repere, o.projetId)} alt="" decoding="async" />
        </div>
        <div className={styles.offreTexte}>
          <p className={styles.nom}>{t("pass.nom")}</p>
          <p className={styles.offreTitre}>{t("pass.titre", { titre: o.titre })}</p>
          <ul className={styles.offreLeve}>
            {leve.map((l) => (
              <li key={l}>
                <Icone nom="coche" /> {t(`pass.${l}`)}
              </li>
            ))}
            {offre.etoilesDuPass > 0 ? (
              <li>
                <Icone nom="coche" /> {t("pass.etoiles", { n: offre.etoilesDuPass })}
              </li>
            ) : null}
          </ul>
          <p className={styles.offrePrix}>{t.rich("pass.prix", { prix: enEuros(offre.prixDuPass, langue), strong: (m) => <strong>{m}</strong> })}</p>
        </div>
      </div>
    </Dialogue>
  );
}

/**
 * Au retour du pass payé (F14-AC18) : un merci, l'image du livre, son étiquette reçue, le solde
 * d'étoiles qui vient d'être garni et ce qu'il sert à payer. Une fois, puis l'adresse se nettoie.
 */
export function MerciDuPass({
  titre, offre, repere, projetId, recuLe, solde,
}: {
  titre: string;
  offre: Offre;
  repere: { imageId: string | null; visuelChoisi: string | null; visuelDefaut: string | null };
  projetId: string;
  recuLe: string;
  solde: number | null;
}) {
  const t = useTranslations("etoiles");
  const [ouvert, setOuvert] = useState(true);
  // L'adresse se nettoie sans relire la page : relue sans « message », elle retirerait ce merci
  useEffect(() => {
    window.history.replaceState(window.history.state, "", window.location.pathname);
  }, []);
  if (!ouvert) return null;
  const fermer = () => setOuvert(false);
  return (
    <Dialogue
      titre={t("merciPass.titre")}
      fermer={null}
      onFermer={fermer}
      boutons={
        <button type="button" className="btn btn--primaire" onClick={fermer}>
          {t("merciPass.continuer")}
        </button>
      }
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- images servies par l'application */}
      <img className={styles.image} src={adresseRepereEnGrand(repere, projetId)} alt="" decoding="async" />
      <CarteDuPass titre={titre} offre={offre} recuLe={recuLe} />
      {solde !== null && offre.etoilesDuPass > 0 ? (
        <div className={styles.etoiles}>
          <p>
            <span className={styles.gain}>+{offre.etoilesDuPass} ✦</span> {t.rich("solde", { solde: String(solde), strong: (m) => <strong>{m}</strong> })}
          </p>
          <p className={styles.usage}>{t("merciPass.usage")}</p>
        </div>
      ) : null}
      <p className={styles.rien}>{t("merciPass.facture")}</p>
    </Dialogue>
  );
}
