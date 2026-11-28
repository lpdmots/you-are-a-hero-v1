"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, useTransition, type ReactNode } from "react";
import { choisirLaLangue, choisirLePapier, enregistrerNomAffiche, reglerAidesIa, supprimerMonCompte } from "@/app/[langue]/(adulte)/actions-compte";
import { acheterUneRecharge } from "@/app/[langue]/(adulte)/projet/actions-paiement";
import { Bulle } from "@/composants/Bulle";
import { Dialogue } from "@/composants/Dialogue";
import { Icone } from "@/composants/Icone";
import { MessageAuChargement } from "@/composants/MessageAuChargement";
import { VignettesDeTuto } from "@/composants/Tutos";
import { Connexion } from "./Connexion";
import { DEGRES, QUALITES, enEtoiles, type Degre, type ReglagesIa } from "@/domaine/aides-ia";
import { PAPIERS, papierDuNavigateur, type Papier } from "@/domaine/papier";
import { EDITEUR } from "@/domaine/textes-publics";
import { VIDEO_IA } from "@/domaine/tutos";
import { LANGUES, NOMS_DES_LANGUES, type Langue } from "@/langues/langues";
import styles from "./compte.module.css";

type Props = {
  nomAffiche: string | null;
  courriel: string | null;
  reglagesIa: ReglagesIa;
  /** Le solde d'étoiles (F14-AC07) ; null pour le compte du porteur */
  etoiles: number | null;
  /** « Recharger · 5 € pour 100 ✦ », quand on peut acheter des étoiles ; sinon rien (F14-AC19) */
  recharge: string | null;
  /** Le compte du porteur : ni solde ni suppression d'ici (F14-AC11, AC26) */
  porteur: boolean;
  /** Le compte a un mot de passe ; ouvert par Google seul, il n'en a pas encore */
  motDePasse: boolean;
  /** La nouvelle adresse demandée, tant que ses liens n'ont pas été ouverts */
  adresseEnAttente: string | null;
  /** Ce qu'on vient de faire ailleurs : une recharge payée, un lien de changement d'adresse ouvert */
  message?: string;
  /** La langue du compte (F16-AC02) */
  langue: Langue;
  /** Le papier choisi (F16-AC17) ; null, celui que propose le navigateur */
  papier: Papier | null;
};

/**
 * « Mon compte », en page : ce que lisent les élèves, les étoiles, les aides IA, puis, au pied, le
 * contact et la suppression. Chaque réglage s'enregistre aussitôt, et le dit au bout de sa ligne. Une ligne par réglage, son nom à gauche, sa commande à droite, l'aide dans un « i ».
 */
export function MonCompte({ nomAffiche, courriel, reglagesIa, etoiles, recharge, porteur, motDePasse, adresseEnAttente, message, langue, papier }: Props) {
  const t = useTranslations("compte");
  const tm = useTranslations("metier");
  const id = useId();
  const routeur = useRouter();
  const [nom, setNom] = useState(nomAffiche ?? "");
  // L'enregistrement se dit au bout de la ligne qu'on vient de changer, pas en tête de page
  const [etat, setEtat] = useState<{
    cle: string;
    sorte: "attente" | "fait" | "echec";
    fois?: number;
    reprendre?: () => void;
  } | null>(null);
  const [, lancer] = useTransition();
  // Montrés aussitôt, gardés ensuite : un réglage ne doit pas attendre le serveur pour changer
  const [ia, setIa] = useState(reglagesIa);
  const [rechargeEnCours, lancerRecharge] = useTransition();
  const [erreurRecharge, setErreurRecharge] = useState<string | null>(null);
  // « Supprimer mon compte » : l'adresse retapée, puis la suppression (F14-AC26)
  const [supprimer, setSupprimer] = useState<string | null>(null);
  const [erreurSuppression, setErreurSuppression] = useState<string | null>(null);
  const [suppressionEnCours, lancerSuppression] = useTransition();
  // Le papier que propose le navigateur, tant que l'adulte n'en a choisi aucun (F16-AC17) ; lu une fois la page ouverte
  const [papierChoisi, setPapierChoisi] = useState<Papier | null>(papier);
  const [papierPropose, setPapierPropose] = useState<Papier>("a4");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- la langue du navigateur ne se lit qu'une fois la page ouverte
    setPapierPropose(papierDuNavigateur(navigator.languages?.length ? navigator.languages : [navigator.language]));
  }, []);
  const papierMontre = papierChoisi ?? papierPropose;
  const [langueChoisie, setLangueChoisie] = useState<Langue>(langue);

  const garder = (cle: string, envoi: () => Promise<void>) => {
    setEtat({ cle, sorte: "attente" });
    lancer(async () => {
      try {
        await envoi();
        // « fois » relance l'effacement de « Enregistré » à chaque nouveau réglage de la même ligne
        setEtat({ cle, sorte: "fait", fois: Date.now() });
        routeur.refresh();
      } catch {
        setEtat({ cle, sorte: "echec", reprendre: () => garder(cle, envoi) });
      }
    });
  };
  const reglerIa = (cle: string, changes: Partial<ReglagesIa>) => {
    setIa((r) => ({ ...r, ...changes }));
    garder(cle, () => reglerAidesIa(changes));
  };
  const garderNom = () => {
    if (nom.trim() === (nomAffiche ?? "").trim()) return;
    garder("nom", () => enregistrerNomAffiche(nom));
  };
  /** Au bout d'une ligne : « Enregistrement… », « ✓ Enregistré », ou l'échec et « Réessayer » */
  const etatDe = (cle: string): ReactNode => (
    <span className={styles.etat} role="status">
      {etat?.cle !== cle ? null : etat.sorte === "attente" ? (
        <span className={styles.attente}>{t("enregistrement")}</span>
      ) : etat.sorte === "fait" ? (
        <span className={styles.fait} key={etat.fois}>
          <Icone nom="coche" />
          {t("enregistre")}
        </span>
      ) : (
        <span className={styles.echec}>
          {t("pasEnregistre")}{" "}
          <button type="button" className="lien" onClick={etat.reprendre}>
            {t("reessayer")}
          </button>
        </span>
      )}
    </span>
  );
  // « Gagner du temps avec l'IA », près du solde ; le compte du porteur, sans solde, l'a en tête des aides (F14-AC69)
  const videoIa = VIDEO_IA.pose ? (
    <div className={styles.videoIa}>
      <VignettesDeTuto tutos={[VIDEO_IA]} />
    </div>
  ) : null;
  const recharger = () =>
    lancerRecharge(async () => {
      setErreurRecharge(null);
      const r = await acheterUneRecharge(`${window.location.pathname}${window.location.search}`);
      if (r.ok) window.location.assign(r.adresse);
      else setErreurRecharge(r.erreur);
    });

  return (
    <div className={`page ${styles.page}`}>
      {message ? <MessageAuChargement texte={message} /> : null}
      <header className={`page-tete ${styles.tete}`}>
        <h1>{t("titre")}</h1>
      </header>

      <section className={styles.bloc} aria-labelledby={`${id}-eleves`}>
        <h2 id={`${id}-eleves`}>{t("eleves.titre")}</h2>
        <div className={styles.lignes}>
          <div className={styles.ligne}>
            <label className={styles.nomReglage} htmlFor="compte-nom">
              {t("eleves.nom")}
            </label>
            <div className={styles.commande}>
              <input
                className={`pchamp ${styles.champ}`}
                id="compte-nom"
                type="text"
                value={nom}
                maxLength={60}
                placeholder={t("eleves.exemple")}
                autoComplete="off"
                onChange={(e) => {
                  setNom(e.target.value);
                  if (etat?.cle === "nom") setEtat(null);
                }}
                onBlur={garderNom}
                onKeyDown={(e) => {
                  if (e.key === "Enter") e.currentTarget.blur();
                }}
              />
              {etatDe("nom")}
              <p className={styles.apercu}>
                {nom.trim() ? t("eleves.apercu", { nom: nom.trim() }) : t("eleves.sansNom")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Le solde, seul prix que l'enseignant voit ; le compte du porteur n'en a pas (F14-AC07, AC11) */}
      {etoiles !== null ? (
        <section className={styles.bloc} aria-labelledby={`${id}-etoiles`}>
          <div className={styles.titre}>
            <h2 id={`${id}-etoiles`}>{t("etoiles.titre")}</h2>
            <Bulle question={t("etoiles.question")}>{t("etoiles.reponse")}</Bulle>
          </div>
          <div className={styles.solde}>
            <p>{t.rich("etoiles.reste", { solde: enEtoiles(etoiles), strong: (morceaux) => <strong>{morceaux}</strong> })}</p>
            {recharge ? (
              <button type="button" className="btn" onClick={recharger} disabled={rechargeEnCours} aria-busy={rechargeEnCours || undefined}>
                {recharge}
              </button>
            ) : null}
          </div>
          {erreurRecharge ? (
            <p className="erreur" role="alert">
              {erreurRecharge}
            </p>
          ) : null}
          {videoIa}
        </section>
      ) : null}

      <section className={styles.bloc} aria-labelledby={`${id}-ia`}>
        <div className={styles.titre}>
          <h2 id={`${id}-ia`}>{t("ia.titre")}</h2>
          <Bulle question={t("ia.question")}>{t("ia.reponse")}</Bulle>
          <span className={styles.interTitre}>
            {etatDe("proposer")}
            <label className="inter">
              <input
                type="checkbox"
                role="switch"
                checked={ia.proposer}
                onChange={(e) => reglerIa("proposer", { proposer: e.target.checked })}
              />
              <span className="inter__piste" aria-hidden="true" />
              <span>{t("ia.proposer")}</span>
            </label>
          </span>
        </div>
        {ia.proposer ? null : <p className={styles.note}>{t("ia.aucune")}</p>}
        {etoiles === null ? videoIa : null}

        {ia.proposer ? (
          <>
            <h3 className={styles.sousTitre}>{t("ia.textes")}</h3>
            <div className={styles.lignes}>
              <div className={styles.ligne}>
                <span className={styles.nomReglage}>
                  <label htmlFor={`${id}-degre`}>{t("ia.degre")}</label>
                  <Bulle question={t("ia.degreQuestion")}>{t("ia.degreReponse")}</Bulle>
                </span>
                <div className={styles.commande}>
                  <select
                    id={`${id}-degre`}
                    className={`pchamp ${styles.champ}`}
                    value={ia.degre}
                    onChange={(e) =>
                      reglerIa("degre", {
                        degre: Number(e.target.value) as Degre,
                      })
                    }
                  >
                    {DEGRES.map((d) => (
                      <option key={d} value={d}>
                        {t("ia.degreOption", { degre: d, nom: tm(`degres.d${d}`) })}
                      </option>
                    ))}
                  </select>
                  {etatDe("degre")}
                </div>
              </div>
            </div>

            <h3 className={styles.sousTitre}>{t("ia.images")}</h3>
            <div className={styles.lignes}>
              <div className={styles.ligne}>
                <span className={styles.nomReglage}>
                  <span id={`${id}-nombre`}>{t("ia.nombre")}</span>
                  <Bulle question={t("ia.nombreQuestion")}>{t("ia.nombreReponse")}</Bulle>
                </span>
                <div className={styles.commande}>
                  <div className="bascule" role="group" aria-labelledby={`${id}-nombre`}>
                    {([1, 2] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        aria-pressed={ia.imagesParCreation === n}
                        onClick={() => reglerIa("nombre", { imagesParCreation: n })}
                      >
                        {n === 1 ? t("ia.une") : t("ia.deux")}
                      </button>
                    ))}
                  </div>
                  {etatDe("nombre")}
                </div>
              </div>

              <div className={styles.ligne}>
                <span className={styles.nomReglage}>
                  <span id={`${id}-qualite`}>{t("ia.qualite")}</span>
                  <Bulle question={t("ia.qualiteQuestion")}>{t("ia.qualiteReponse")}</Bulle>
                </span>
                <div className={styles.commande}>
                  <div className="bascule" role="group" aria-labelledby={`${id}-qualite`}>
                    {QUALITES.map((q) => (
                      <button key={q} type="button" aria-pressed={ia.qualite === q} onClick={() => reglerIa("qualite", { qualite: q })}>
                        {q === "auto" ? t("ia.automatique") : q === "normale" ? t("ia.normale") : t("ia.haute")}
                      </button>
                    ))}
                  </div>
                  {etatDe("qualite")}
                </div>
              </div>

              <div className={styles.ligne}>
                <span className={styles.nomReglage}>
                  <span>{t("ia.ajout")}</span>
                  <Bulle question={t("ia.ajoutQuestion")}>{t("ia.ajoutReponse")}</Bulle>
                </span>
                <div className={styles.commande}>
                  <label className="inter">
                    <input
                      type="checkbox"
                      role="switch"
                      aria-label={t("ia.ajoutLibelle")}
                      checked={ia.imageALAjout}
                      onChange={(e) => reglerIa("ajout", { imageALAjout: e.target.checked })}
                    />
                    <span className="inter__piste" aria-hidden="true" />
                  </label>
                  {etatDe("ajout")}
                </div>
              </div>

              {/* La bibliothèque d'images (F10.1, 21 octobre 2026) : allumé par défaut, décision du porteur */}
              <div className={styles.ligne}>
                <span className={styles.nomReglage}>
                  <span>{t("ia.bibliotheque")}</span>
                  <Bulle question={t("ia.bibliothequeQuestion")}>{t("ia.bibliothequeReponse")}</Bulle>
                </span>
                <div className={styles.commande}>
                  <label className="inter">
                    <input
                      type="checkbox"
                      role="switch"
                      aria-label={t("ia.bibliothequeLibelle")}
                      checked={ia.bibliotheque}
                      onChange={(e) => reglerIa("bibliotheque", { bibliotheque: e.target.checked })}
                    />
                    <span className="inter__piste" aria-hidden="true" />
                  </label>
                  {etatDe("bibliotheque")}
                </div>
              </div>
            </div>
          </>
        ) : null}
      </section>

      {/* La langue et le papier (F16-AC02, AC17) : chacun s'enregistre aussitôt, comme le reste */}
      <section className={styles.bloc} aria-labelledby={`${id}-affichage`}>
        <h2 id={`${id}-affichage`}>{t("affichage.titre")}</h2>
        <div className={styles.lignes}>
          <div className={styles.ligne}>
            <span className={styles.nomReglage}>
              <label htmlFor={`${id}-langue`}>{t("affichage.langue")}</label>
              <Bulle question={t("affichage.langueQuestion")}>{t("affichage.langueReponse")}</Bulle>
            </span>
            <div className={styles.commande}>
              <select
                id={`${id}-langue`}
                className={`pchamp ${styles.champ}`}
                value={langueChoisie}
                onChange={(e) => {
                  const choisie = e.target.value as Langue;
                  setLangueChoisie(choisie);
                  garder("langue", async () => {
                    const r = await choisirLaLangue(choisie);
                    if (!r.ok) throw new Error("langue");
                  });
                }}
              >
                {LANGUES.map((l) => (
                  <option key={l} value={l} lang={l}>
                    {NOMS_DES_LANGUES[l]}
                  </option>
                ))}
              </select>
              {/* Les écrans passent dans la nouvelle langue au rafraîchissement, « Enregistré » compris */}
              {etatDe("langue")}
            </div>
          </div>
          <div className={styles.ligne}>
            <span className={styles.nomReglage}>
              <span id={`${id}-papier`}>{t("affichage.papier")}</span>
              <Bulle question={t("affichage.papierQuestion")}>{t("affichage.papierReponse")}</Bulle>
            </span>
            <div className={styles.commande}>
              <div className="bascule" role="group" aria-labelledby={`${id}-papier`}>
                {PAPIERS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={papierMontre === p}
                    onClick={() => {
                      setPapierChoisi(p);
                      garder("papier", async () => {
                        const r = await choisirLePapier(p);
                        if (!r.ok) throw new Error("papier");
                      });
                    }}
                  >
                    {t(`affichage.${p}`)}
                  </button>
                ))}
              </div>
              {etatDe("papier")}
            </div>
          </div>
        </div>
      </section>

      <Connexion courriel={courriel} motDePasse={motDePasse} adresseEnAttente={adresseEnAttente} />

      <footer className={styles.pied}>
        {/* Le support : un courriel, sans délai promis (F14-AC36) */}
        <p>
          {t("pied.question")}{" "}
          <a className="lien" href={`mailto:${EDITEUR.contact}`}>
            {t("pied.ecrire")}
          </a>
        </p>
        {porteur ? null : (
          <button
            type="button"
            className="lien lien--danger"
            onClick={() => {
              setSupprimer("");
              setErreurSuppression(null);
            }}
          >
            {t("pied.supprimer")}
          </button>
        )}
      </footer>

      {supprimer !== null ? (
        <Dialogue
          titre={t("suppression.titre")}
          onFermer={() => setSupprimer(null)}
          boutons={
            <button
              type="button"
              className="btn btn--danger"
              disabled={suppressionEnCours || !supprimer.trim()}
              aria-busy={suppressionEnCours || undefined}
              onClick={() =>
                lancerSuppression(async () => {
                  const r = await supprimerMonCompte(supprimer);
                  if (r && !r.ok) setErreurSuppression(r.erreur);
                })
              }
            >
              {t("suppression.bouton")}
            </button>
          }
        >
          <ul className="dialogue__faits">
            <li>{t("suppression.efface")}</li>
            <li>{t("suppression.liens")}</li>
            {etoiles !== null && etoiles > 0 ? <li>{t("suppression.perdues", { solde: enEtoiles(etoiles) })}</li> : null}
          </ul>
          <label className="champ champ--plein">
            <span>{t("suppression.confirmer")}</span>
            <input type="email" value={supprimer} autoComplete="off" onChange={(e) => setSupprimer(e.target.value)} />
          </label>
          {erreurSuppression ? (
            <p className="erreur" role="alert">
              {erreurSuppression}
            </p>
          ) : null}
        </Dialogue>
      ) : null}
    </div>
  );
}
