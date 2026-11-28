"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAttente } from "@/composants/Attente";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import { Panneau, PiedFermer } from "@/composants/Panneau";
import { chiffresEspaces, codeValide } from "@/domaine/acces";
import { libelleAnnee } from "@/domaine/annee";
import { de } from "@/domaine/texte";
import type { Classe, EleveInscrit } from "@/serveur/lectures";
import { changerCode, modifierEleve, proposerCode, voirCode } from "../actions";
import styles from "../classes.module.css";

/**
 * Fiche d'un élève : c'est l'écran du code oublié (F06-AC69). Elle ne montre que son
 * code, pas ceux des autres (F06-AC71).
 */
export function PanneauEleve({
  classe, eleve, onFermer, onCodeChange, onRetirer, retraitEnCours, lecture = false,
}: {
  classe: Classe;
  eleve: EleveInscrit;
  onFermer: () => void;
  onCodeChange: (code: string) => void;
  onRetirer: () => void;
  retraitEnCours: boolean;
  /** Classe passée : le code et l'étiquette, sans rien changer (F01-AC26, 27 novembre 2026) */
  lecture?: boolean;
}) {
  const t = useTranslations("classes.eleve");
  const routeur = useRouter();
  const dire = useMessage();
  const { attente, lancer } = useAttente();
  const [code, setCode] = useState<string | null>(null);
  const [neuf, setNeuf] = useState<string | null>(null);
  const [erreurCode, setErreurCode] = useState(false);
  const [prenom, setPrenom] = useState(eleve.prenom);
  const [nom, setNom] = useState(eleve.nom ?? "");
  const [erreurNom, setErreurNom] = useState<string | null>(null);
  const [enregistre, setEnregistre] = useState(false);

  useEffect(() => {
    let actif = true;
    voirCode(classe.id, eleve.id).then((r) => {
      if (actif && r.ok) setCode(r.code);
    });
    return () => {
      actif = false;
    };
  }, [classe.id, eleve.id]);

  const proposer = () =>
    lancer("proposer", async () => {
      setErreurCode(false);
      setNeuf(await proposerCode());
    });

  const enregistrerCode = () => {
    if (!neuf || !codeValide(neuf)) {
      setErreurCode(true);
      return;
    }
    lancer("code", async () => {
      const r = await changerCode(classe.id, eleve.id, neuf);
      if (!r.ok) {
        setErreurCode(true);
        return;
      }
      setCode(neuf);
      onCodeChange(neuf);
      setNeuf(null);
      setEnregistre(true);
      dire({ texte: t("codeChange", { prenom: eleve.prenom, dePrenom: de(eleve.prenom) }) });
    });
  };

  const enregistrerNom = () => {
    if (prenom.trim() === eleve.prenom && nom.trim() === (eleve.nom ?? "")) return;
    lancer("nom", async () => {
      const r = await modifierEleve(classe.id, eleve.id, prenom, nom);
      if (!r.ok) {
        setErreurNom(r.erreur);
        return;
      }
      setErreurNom(null);
      setEnregistre(true);
      routeur.refresh();
    });
  };

  return (
    <Panneau
      titre={
        <span className={styles.qui}>
          <Gommette prenom={prenom || eleve.prenom} couleur={eleve.couleur} taille="l" />
          <span>{prenom || eleve.prenom}</span>
        </span>
      }
      sous={`${classe.nom} · ${libelleAnnee(classe.anneeDebut, classe.anneeCivile)}`}
      onFermer={onFermer}
      pied={<PiedFermer enregistre={enregistre} enCours={attente === "nom"} onFermer={onFermer} />}
    >
      <section>
        <h3>{neuf !== null ? <label htmlFor="code-neuf">{t("nouveauCode")}</label> : t("sonCode")}</h3>
        {neuf !== null ? (
          <div className={styles.changement}>
            <input
              className="pchamp"
              id="code-neuf"
              inputMode="numeric"
              maxLength={4}
              value={neuf}
              aria-describedby="code-neuf-aide"
              aria-invalid={erreurCode ? true : undefined}
              onChange={(e) => { setNeuf(e.target.value.replace(/\D/g, "")); setErreurCode(false); }}
              onKeyDown={(e) => { if (e.key === "Enter") enregistrerCode(); }}
              autoFocus
            />
            <p id="code-neuf-aide">{code ? t("proposeAncien", { code }) : t("propose")}</p>
            {erreurCode ? (
              <p className="erreur" role="alert">
                <Icone nom="alerte" />
                {t("quatreChiffres")}
              </p>
            ) : null}
            <div className={styles.rang}>
              <button type="button" className="btn btn--primaire" disabled={attente === "code"} aria-busy={attente === "code" || undefined} onClick={enregistrerCode}>
                {t("enregistrerCode")}
              </button>
              <button type="button" className="btn" onClick={() => setNeuf(null)}>
                {t("annuler")}
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className={styles.codeGrand} aria-label={code ? t("code", { code: chiffresEspaces(code) }) : t("lecture")}>
              {code ? chiffresEspaces(code) : "· · · ·"}
            </p>
            <div className={styles.rang}>
              {lecture ? null : (
                <button type="button" className="btn" disabled={attente === "proposer"} aria-busy={attente === "proposer" || undefined} onClick={proposer}>
                  {t("changerCode")}
                </button>
              )}
              <Link className="btn" href={`/classes/${classe.id}/imprimer?qui=${eleve.id}`}>
                <Icone nom="imprimer" />
                {t("imprimerEtiquette")}
              </Link>
            </div>
          </>
        )}
      </section>
      {lecture ? (
        <section>
          <p>{t("terminee")}</p>
        </section>
      ) : (
        <>
        <section>
          <h3>
            <label htmlFor="eleve-prenom">{t("prenom")}</label>
          </h3>
          <input className="pchamp" id="eleve-prenom" type="text" value={prenom} maxLength={40} onChange={(e) => { setPrenom(e.target.value); setEnregistre(false); }} onBlur={enregistrerNom} />
          {erreurNom && !prenom.trim() ? erreurDuNom(erreurNom) : null}
          <h3 className={styles.champSuivant}>
            <label htmlFor="eleve-nom">{t("nom")}</label> <span className="facultatif">{t("facultatif")}</span>
          </h3>
          <input className="pchamp" id="eleve-nom" type="text" value={nom} maxLength={60} onChange={(e) => { setNom(e.target.value); setEnregistre(false); }} onBlur={enregistrerNom} />
          {erreurNom && prenom.trim() ? erreurDuNom(erreurNom) : null}
          <p>{t("prenomSeul")}</p>
        </section>
        <section>
          <button type="button" className="btn btn--danger" disabled={retraitEnCours} aria-busy={retraitEnCours || undefined} onClick={onRetirer}>
            {t("retirer")}
          </button>
          <p>{t("textesGardes")}</p>
        </section>
        </>
      )}
    </Panneau>
  );
}

const erreurDuNom = (texte: string) => (
  <p className="erreur" role="alert">
    <Icone nom="alerte" />
    <span>{texte}</span>
  </p>
);
