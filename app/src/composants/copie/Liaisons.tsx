"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Icone } from "@/composants/Icone";
import type { Liaison } from "@/domaine/copie";
import { RepereDeLiaison } from "./Blocs";
import { useCopie, type Services } from "./contexte";
import { nomDeDestination } from "./FicheChoix";

/**
 * « Hors du récit · jamais imprimé » : la zone sous le texte où se rappellent les liaisons
 * cachées de la scène (F05.1, F05.2). Le pointillé et la clé désignent le lien caché, comme
 * dans la lecture d'essai. L'adulte y règle chaque lien ; l'élève y lit le numéro que son
 * énigme doit donner, sans commande (F05-AC37).
 */

export type GestesDeLiaison = {
  /** « Proposer comme choix » : une phrase automatique reprend le lien (F05-AC26) */
  proposer: (liaison: Liaison, libelle: string) => void;
  retirer: (liaison: Liaison) => void;
};

export function HorsRecit({ liaisons, lecture }: { liaisons: Liaison[]; /** La copie ne s'écrit plus : les liens se lisent, sans réglage */ lecture: boolean }) {
  const t = useTranslations("copie.liaisons");
  const { livre, pourEleve, droits, fiche, ouvrirLiaison } = useCopie();
  if (liaisons.length === 0) return null;
  const regle = droits.role === "adulte" && !lecture;
  return (
    <section className="hors-recit" aria-label={t("horsRecit")}>
      <p className="hors-recit__titre">{t("horsRecitTitre")}</p>
      {liaisons.map((liaison) => {
        const ouverte = fiche?.sorte === "liaison" && fiche.liaison === liaison.id;
        return regle ? (
          <div key={liaison.id} className={`lien-cache${ouverte ? " est-ouvert" : ""}`}>
            <button type="button" className="lien-cache__corps" aria-expanded={ouverte} onClick={() => ouvrirLiaison(liaison.id)}>
              <RepereDeLiaison liaison={liaison} livre={livre} pourEleve={false} />
              <span className="lien-cache__regler">{t("regler")}</span>
            </button>
          </div>
        ) : (
          <p key={liaison.id} className="lien-cache lien-cache--lu">
            <RepereDeLiaison liaison={liaison} livre={livre} pourEleve={pourEleve} />
          </p>
        );
      })}
    </section>
  );
}

/** Les réglages d'une liaison cachée : son numéro, « Proposer comme choix », son retrait. */
export function FicheLiaison({ liaison, services, gestes, onFermer }: { liaison: Liaison; services: Services; gestes: GestesDeLiaison; onFermer: () => void }) {
  const t = useTranslations("copie.liaisons");
  const { livre } = useCopie();
  const [saisie, setSaisie] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [attente, setAttente] = useState(false);
  const [libelle, setLibelle] = useState<string | null>(null);
  const scene = livre.scenes.find((s) => s.id === liaison.cible);
  const nom = nomDeDestination(scene, false);
  const numero = liaison.cible ? livre.numeros[liaison.cible] : undefined;
  const fixe = liaison.cible ? livre.fixes[liaison.cible] : undefined;
  const estDepart = !!liaison.cible && liaison.cible === livre.depart;
  const voulu = Number.parseInt(saisie, 10);

  const fixer = async (n: number | null) => {
    if (!liaison.cible || !services.fixerNumero) return;
    setAttente(true);
    setErreur(null);
    const fait = await services.fixerNumero(liaison.cible, n);
    setAttente(false);
    if (!fait.ok) return setErreur(fait.erreur);
    setSaisie("");
  };

  return (
    <section
      className="cx"
      aria-label={scene ? t("titreNomme", { nom }) : t("titre")}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.preventDefault();
        onFermer();
      }}
    >
      <header className="cx__tete">
        <Icone nom="cle" />
        <h3>{scene ? t("titreNomme", { nom }) : t("titre")}</h3>
        <button type="button" className="btn btn--discret cx__fermer" onClick={onFermer} aria-label={t("fermer")}>
          <Icone nom="fermer" />
        </button>
      </header>
      <div className="cx__corps">
        <p className="cx-aide">{t("aide")}</p>
        {scene ? (
          <div className="cx-numero">
            <p className="cx-titre">{t("numeroTitre")}</p>
            <p>
              {estDepart
                ? t("depart", { nom })
                : numero
                  ? t(fixe ? "fixe" : "nonFixe", { nom, numero: String(numero) })
                  : t("horsDuLivre", { nom })}
            </p>
            {estDepart ? null : (
              <form
                className="fiche-numero__autre"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (Number.isInteger(voulu) && voulu >= 1) void fixer(voulu);
                }}
              >
                {numero && !fixe ? (
                  <button type="button" className="btn" disabled={attente} onClick={() => void fixer(null)}>
                    {t("fixerCeluiCi", { numero: String(numero) })}
                  </button>
                ) : null}
                <label className="champ">
                  <span>{t("autreNumero")}</span>
                  <input className="pchamp" type="text" inputMode="numeric" pattern="[0-9]*" maxLength={4} value={saisie} onChange={(e) => setSaisie(e.target.value.replace(/\D/g, ""))} />
                </label>
                <button type="submit" className="btn" disabled={attente || !Number.isInteger(voulu) || voulu < 1}>
                  {t("fixer")}
                </button>
              </form>
            )}
            {erreur ? (
              <p className="erreur" role="alert">
                {erreur}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="cx-note cx-note--bloque">
            <Icone nom="bloque" />
            <span>{t("supprimee")}</span>
          </p>
        )}
        {scene ? (
          libelle === null ? (
            <p className="cx__cmd">
              <button
                type="button"
                className="btn btn--petit"
                onClick={() => {
                  // Le libellé que portait le choix avant d'être caché ; à défaut, on le demande
                  if (!liaison.libelle) return setLibelle("");
                  onFermer();
                  gestes.proposer(liaison, liaison.libelle);
                }}
              >
                {t("proposer")}
              </button>
              <span className="cx-aide">{t("proposerAide")}</span>
            </p>
          ) : (
            <form
              className="fiche-numero__autre"
              onSubmit={(e) => {
                e.preventDefault();
                if (!libelle.trim()) return;
                onFermer();
                gestes.proposer(liaison, libelle.trim());
              }}
            >
              <label className="champ champ--plein">
                <span>{t("libelle")}</span>
                <input className="pchamp" type="text" maxLength={200} value={libelle} autoFocus placeholder={t("exemple")} onChange={(e) => setLibelle(e.target.value)} />
              </label>
              <button type="submit" className="btn" disabled={!libelle.trim()}>
                {t("proposer")}
              </button>
            </form>
          )
        ) : null}
      </div>
      <footer className="cx__pied">
        <button
          type="button"
          className="btn btn--danger cx__suppr"
          onClick={() => {
            onFermer();
            gestes.retirer(liaison);
          }}
        >
          <Icone nom="corbeille" />
          {t("retirer")}
        </button>
      </footer>
    </section>
  );
}
