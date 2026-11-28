"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Bulle } from "@/composants/Bulle";
import { PointsASavoir } from "./PointsASavoir";
import { Icone } from "@/composants/Icone";
import type { RaisonDeRefus } from "@/domaine/livre";
import { formaterNombre } from "@/langues/formats";
import type { Langue } from "@/langues/langues";
import { useDateDuPdf } from "./Apercu";
import { supprimerPdf } from "../../actions-livre";
import { VoletPartager, type PartageAffiche } from "./Partager";
import type { CouvertureDuProjet } from "@/serveur/images-creees";
import { BlocCouverture } from "./Couverture";

/**
 * « Imprimer et partager », volet « Imprimer » (F11.2, F11.6) : le PDF définitif, refusé tant
 * que la règle unique ne le permet pas, sans contournement (F09-AC10) ; les avertissements
 * rappelés à sa demande ; les PDF définitifs conservés, le plus récent en tête (F11-AC101) ;
 * le volet « Partager » est dans `Partager.tsx`. « La couverture » (F11.4, 26 octobre 2026) est à
 * droite des deux volets, puisqu'elle sert à l'imprimeur et à la bibliothèque.
 */

/** `etat` en français ; avec `etatDu`, l'heure de l'état, la date se dit dans la langue de l'écran (F16) */
export type DefinitifAffiche = { id: string; etat: string; etatDu?: string; pages: number; taille: number; aJour: boolean };

export function EtapeImprimer({
  projetId, titre, possible, raisons, rappels, definitifs, placeOccupee, partager, voletDemande, couverture,
}: {
  projetId: string;
  /** Le titre du livre : la couverture vide le montre, son fichier le porte */
  titre: string;
  couverture: CouvertureDuProjet | null;
  /** Le volet « Partager » (étape 7) */
  partager: PartageAffiche;
  /** Le volet ouvert d'abord : « Partager » quand l'adresse le demande */
  voletDemande?: "imprimer" | "partager";
  possible: boolean;
  raisons: RaisonDeRefus[];
  /** « S014 · Image peu définie. » : avertissements et points « à savoir », rappelés avant de créer le PDF */
  rappels: string[];
  definitifs: DefinitifAffiche[];
  placeOccupee: number;
}) {
  const t = useTranslations("livre");
  const ti = useTranslations("livre.imprimer");
  const [volet, setVolet] = useState<"imprimer" | "partager">(voletDemande ?? "imprimer");
  return (
    <>
      <div className="volets" role="tablist" aria-label={t("etapes.sortie")}>
        <div className="bascule">
          {(["imprimer", "partager"] as const).map((v) => (
            <button key={v} type="button" role="tab" aria-selected={volet === v} data-choisi={volet === v || undefined} onClick={() => setVolet(v)}>
              <Icone nom={v === "imprimer" ? "imprimer" : "partager"} />
              {v === "imprimer" ? ti("imprimer") : ti("partager")}
              {v === "partager" && partager.partage && !partager.partage.aJour ? (
                <span className="volets__marque" title={ti("changeDepuisPartage")}>
                  <Icone nom="alerte" />
                  <span className="vh"> — {ti("changeDepuisPartageBas")}</span>
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>
      <div className="sortie">
        {volet === "imprimer" ? (
          <VoletImprimer projetId={projetId} possible={possible} raisons={raisons} rappels={rappels} definitifs={definitifs} placeOccupee={placeOccupee} />
        ) : (
          <VoletPartager projetId={projetId} p={partager} rappels={rappels} />
        )}
        {couverture ? <BlocCouverture projetId={projetId} titre={titre} initiale={couverture} /> : null}
      </div>
    </>
  );
}

function VoletImprimer({
  projetId, possible, raisons, rappels, definitifs, placeOccupee,
}: {
  projetId: string;
  possible: boolean;
  raisons: RaisonDeRefus[];
  rappels: string[];
  definitifs: DefinitifAffiche[];
  placeOccupee: number;
}) {
  const t = useTranslations("livre");
  const ti = useTranslations("livre.imprimer");
  const dateDuPdf = useDateDuPdf();
  const routeur = useRouter();
  const [rappel, setRappel] = useState(false);
  const [calcul, setCalcul] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [travail, setTravail] = useState(false);
  const dernier = definitifs[0] ?? null;
  const fait = possible && dernier?.aJour;

  const creer = async () => {
    setCalcul(true);
    setErreur(null);
    try {
      const reponse = await fetch(`/livre/${projetId}/definitif`, { method: "POST" });
      const r = (await reponse.json()) as { ok: true; adresse: string } | { ok: false; erreur: string };
      if (!r.ok) return setErreur(r.erreur);
      setRappel(false);
      routeur.refresh();
      window.location.assign(r.adresse);
    } catch {
      setErreur(t("pdfRate"));
    } finally {
      setCalcul(false);
    }
  };
  const demander = () => (rappels.length ? setRappel(true) : void creer());
  const creerTravail = async () => {
    setTravail(true);
    setErreur(null);
    try {
      const reponse = await fetch(`/livre/${projetId}/pdf`, { method: "POST" });
      const r = (await reponse.json()) as { ok: true; adresse: string } | { ok: false; erreur: string };
      if (!r.ok) return setErreur(r.erreur);
      window.location.assign(r.adresse);
    } catch {
      setErreur(t("pdfRate"));
    } finally {
      setTravail(false);
    }
  };

  return (
    <div className="imprimer">
      <div className="imprimer__principal">
        <section className="imprimer__pdf" aria-labelledby="definitif-t">
          <h2 id="definitif-t" className="imprimer__titre">
            {ti("definitif")}
            <Bulle question={ti("definitifQuestion")}>
              <span>{ti("definitifReponse")}</span>
            </Bulle>
          </h2>

          {!possible ? (
            <div className="imprimer__refus">
              <p className="imprimer__etat imprimer__etat--refus">
                <Icone nom="bloque" />
                {ti("pasPossible")}
              </p>
              <ul className="imprimer__raisons">
                {raisons.map((r) => (
                  <li key={`${r.etape}-${r.texte}`}>
                    <Link className="lien" href={`/projet/${projetId}/livre?etape=${r.etape}`} scroll={false}>
                      {t(`etapes.${r.etape}`)}
                    </Link>{" "}
                    · {r.texte}
                  </li>
                ))}
              </ul>
              <p className="imprimer__travail">
                <button type="button" className="btn" disabled={travail} aria-busy={travail || undefined} onClick={() => void creerTravail()}>
                  <Icone nom="papier" />
                  {travail ? t("creationPdf") : ti("travailALaPlace")}
                </button>
              </p>
            </div>
          ) : fait ? (
            <p className="imprimer__etat imprimer__etat--fait">
              <Icone nom="coche" />
              <span>{ti.rich("fait", { date: dateDuPdf(dernier), b: (m) => <b>{m}</b> })}</span>
            </p>
          ) : (
            <>
              {dernier ? (
                <p className="imprimer__etat imprimer__etat--change">
                  <Icone nom="alerte" />
                  <span>{ti.rich("change", { date: dateDuPdf(dernier), b: (m) => <b>{m}</b> })}</span>
                </p>
              ) : (
                <p className="imprimer__etat imprimer__etat--pret">
                  <Icone nom="coche" />
                  <span>{ti.rich("pret", { b: (m) => <b>{m}</b> })}</span>
                </p>
              )}
              {rappel ? (
                <div className="imprimer__rappel" role="group" aria-labelledby="rappel-t">
                  <p id="rappel-t" className="imprimer__rappel-titre">
                    {ti("aSavoir")}
                  </p>
                  <PointsASavoir rappels={rappels} />
                  <p className="imprimer__cmd">
                    <button type="button" className="btn btn--primaire" disabled={calcul} aria-busy={calcul || undefined} onClick={() => void creer()}>
                      <Icone nom="papier" />
                      {calcul ? t("creationPdf") : ti("creer")}
                    </button>
                    <button type="button" className="lien" disabled={calcul} onClick={() => setRappel(false)}>
                      {t("annuler")}
                    </button>
                  </p>
                </div>
              ) : (
                <p className="imprimer__cmd">
                  <button type="button" className="btn btn--primaire" disabled={calcul} aria-busy={calcul || undefined} onClick={demander}>
                    <Icone nom="papier" />
                    {calcul ? t("creationPdf") : dernier ? ti("nouveauPoints") : ti("creerPoints")}
                  </button>
                </p>
              )}
            </>
          )}
          <p className="imprimer__statut" role="status">
            {calcul ? t("quelquesSecondes") : erreur ?? ""}
          </p>

          {dernier ? (
            <div className="imprimer__suite">
              <h3>{ti("maintenant")}</h3>
              <ol>
                <li>
                  {ti("couverture")}
                  <Bulle question={ti("couvertureQuestion")}>
                    <span>{ti("couvertureReponse")}</span>
                  </Bulle>
                </li>
                <li>{ti("envoyer")}</li>
              </ol>
            </div>
          ) : null}
        </section>

        {definitifs.length ? <PdfConserves definitifs={definitifs} placeOccupee={placeOccupee} /> : null}
      </div>

    </div>
  );
}

/** « 48 Ko », « 1,2 Mo », « 34 Mo » : la place d'un fichier, à la manière d'un explorateur de fichiers. */
const enMo = (octets: number, langue: Langue, ti: ReturnType<typeof useTranslations<"livre.imprimer">>) =>
  octets < 1_000_000
    ? ti("ko", { n: String(Math.max(1, Math.round(octets / 1000))) })
    : ti("mo", { n: formaterNombre(langue, octets / 1_000_000, { maximumFractionDigits: octets < 10_000_000 ? 1 : 0 }) });

/** Les PDF définitifs conservés : tous, le plus récent en tête ; chacun se supprime après confirmation sur place. */
function PdfConserves({ definitifs, placeOccupee }: { definitifs: DefinitifAffiche[]; placeOccupee: number }) {
  const t = useTranslations("livre");
  const ti = useTranslations("livre.imprimer");
  const langue = useLocale();
  const dateDuPdf = useDateDuPdf();
  const [aSupprimer, setASupprimer] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const supprimer = async (id: string) => {
    const r = await supprimerPdf(id);
    setASupprimer(null);
    if (!r.ok) setErreur(r.erreur);
  };
  return (
    <section className="conserves" aria-labelledby="conserves-t">
      <h2 id="conserves-t" className="imprimer__titre">
        {ti("conserves")}
      </h2>
      <ul className="conserves__liste">
        {definitifs.map((d, i) => (
          <li key={d.id} className="conserve">
            <Icone nom="papier" />
            <span className="conserve__texte">
              <b>{ti("definitifDu", { date: dateDuPdf(d) })}</b>
              <small>{ti("mesure", { pages: d.pages, taille: enMo(d.taille, langue, ti) })}</small>
              {d.aJour ? <small className="conserve__a-jour">{ti("aJour")}</small> : null}
            </span>
            {aSupprimer === d.id ? (
              <span className="conserve__confirmer" role="group" aria-label={ti("confirmer")}>
                <span>{ti("supprimerQuestion")}</span>
                <button type="button" className="btn btn--petit btn--danger" onClick={() => void supprimer(d.id)}>
                  {ti("supprimer")}
                </button>
                <button type="button" className="lien" onClick={() => setASupprimer(null)}>
                  {t("annuler")}
                </button>
              </span>
            ) : (
              <span className="conserve__cmd">
                <a className={`btn btn--petit${i === 0 && d.aJour ? " btn--primaire" : ""}`} href={`/livre/pdf/${d.id}`}>
                  {ti("telecharger")}
                </a>
                <button type="button" className="lien lien--danger conserve__supprimer" onClick={() => setASupprimer(d.id)} aria-label={ti("supprimerAria", { date: dateDuPdf(d) })}>
                  {ti("supprimer")}
                </button>
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="conserves__place">
        {ti("place", { n: definitifs.length, taille: enMo(placeOccupee, langue, ti) })}
      </p>
      {erreur ? (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      ) : null}
    </section>
  );
}
