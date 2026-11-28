"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore, useTransition, type CSSProperties, type ReactNode } from "react";
import { ChoisirImage, type ChoixImage } from "@/composants/ChoisirImage";
import { Etapes } from "@/composants/Etapes";
import { Icone } from "@/composants/Icone";
import { ChoixDeLaLangueDuLivre, useNomDeLaLangueDuLivre } from "@/composants/LangueDuLivre";
import { deposer, type ImageReduite } from "@/composants/importer";
import { couleurDe, initiales } from "@/domaine/eleves";
import { adresseVisuel } from "@/domaine/visuels";
import { langueOuSource } from "@/langues/langues";
import { langueProposee, type LangueDuLivre } from "@/langues/livre/langues";
import { choisirRepere } from "../../projet/actions-recit";
import { creerProjet } from "../actions";
import styles from "./nouveau.module.css";

const sansAbonnement = () => () => undefined;

type ClasseOfferte = { id: string; nom: string; annee: string; eleves: number };
type Qui = "classe" | "personnel";
type Recit = "choix" | "classique";

const Fichette = ({ x, y }: { x: number; y: number }) => (
  <>
    <rect x={x} y={y} width="34" height="24" rx="4" />
    <path className={styles.filet} d={`M${x + 5} ${y + 8}h24`} />
  </>
);

// Les choix sont dessinés avec les objets du système : des gommettes pour la classe,
// des fiches reliées pour le récit à choix, des fiches en ligne pour le récit classique.
const DESSINS: Record<Qui | Recit, ReactNode> = {
  classe: (
    <span className={styles.ronde}>
      {["Alice", "Bilal", "Chloé", "Dylan", "Emma", "Farah", "Gabin"].map((prenom, i) => (
        <span key={prenom} className="gommette" style={{ "--g": couleurDe(i) } as CSSProperties}>
          {initiales(prenom)}
        </span>
      ))}
    </span>
  ),
  personnel: (
    <span className={styles.ronde}>
      <span className="gommette" style={{ "--g": "#4A5157" } as CSSProperties}>
        <Icone nom="crayon" />
      </span>
    </span>
  ),
  choix: (
    <svg className={styles.plan} viewBox="0 0 190 84" aria-hidden="true">
      <path className={styles.trait} d="M36 42h18M54 42c12 0 10-26 24-26M54 42c12 0 10 26 24 26M112 16h20M112 68c14 0 8-26 20-26M112 16c14 0 8 26 20 26M112 68h20" />
      <Fichette x={2} y={30} />
      <Fichette x={78} y={4} />
      <Fichette x={78} y={56} />
      <Fichette x={132} y={4} />
      <Fichette x={132} y={30} />
      <Fichette x={132} y={56} />
    </svg>
  ),
  classique: (
    <svg className={styles.plan} viewBox="0 0 190 84" aria-hidden="true">
      <path className={styles.trait} d="M36 42h14M84 42h14M132 42h14" />
      <Fichette x={2} y={30} />
      <Fichette x={50} y={30} />
      <Fichette x={98} y={30} />
      <Fichette x={146} y={30} />
    </svg>
  ),
};

function Choix<T extends Qui | Recit>({
  groupe, valeur, choisi, titre, texte, onChoisir,
}: {
  groupe: string; valeur: T; choisi: boolean; titre: string; texte: string; onChoisir: (v: T) => void;
}) {
  return (
    <label className={styles.choix}>
      <input type="radio" name={groupe} value={valeur} checked={choisi} onChange={() => onChoisir(valeur)} />
      <span className={styles.dessin} aria-hidden="true">
        {DESSINS[valeur]}
      </span>
      <span className={styles.texte}>
        <b>{titre}</b>
        <span>{texte}</span>
      </span>
      <span className={styles.coche} aria-hidden="true">
        <Icone nom="coche" />
      </span>
    </label>
  );
}

/** Le livre gratuit, dit à la création quand la vente est ouverte (F14-AC43) : ses limites et le prix du pass */
type LivreGratuit = { scenes: number; images: number; prix: string };

export function NouveauProjet({ classes, visuelDefaut, gratuit = null }: { classes: ClasseOfferte[]; visuelDefaut: string; gratuit?: LivreGratuit | null }) {
  const tl = useTranslations("projets.langueDuLivre");
  const nomDeLaLangue = useNomDeLaLangueDuLivre();
  const ecran = langueOuSource(useLocale());
  const idLangue = useId();
  const t = useTranslations("projets.nouveau");
  const tp = useTranslations("projets");
  const tm = useTranslations("metier");
  const ti = useTranslations("images.choisir");
  const routeur = useRouter();
  const [etape, setEtape] = useState(1);
  // L'image de la carte (F10-AC21) : rien de choisi, un visuel proposé, ou une image qui attend le projet
  const [image, setImage] = useState<{ visuel: string } | { locale: ImageReduite } | null>(null);
  const [choixImage, setChoixImage] = useState(false);
  const [qui, setQui] = useState<Qui | null>(null);
  const [recit, setRecit] = useState<Recit | null>(null);
  const [titre, setTitre] = useState("");
  // Une seule classe en cours : elle est proposée ; sinon « Choisir plus tard »
  const [classe, setClasse] = useState<string>(classes.length === 1 ? classes[0].id : "");
  // La langue du livre, proposée dans celle de l'adulte (F16.1) ; derrière « Modifier », pour ne pas alourdir le cas courant
  const navigateur = useSyncExternalStore(sansAbonnement, () => navigator.language, () => undefined);
  const [langueChoisie, setLangueChoisie] = useState<LangueDuLivre | null>(null);
  const [langueOuverte, setLangueOuverte] = useState(false);
  const langue = langueChoisie ?? langueProposee(ecran, navigateur);
  const [erreur, setErreur] = useState<string | null>(null);
  const [enCours, lancer] = useTransition();
  const question = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    question.current?.focus();
  }, [etape]);

  const creer = () => {
    if (!qui || !recit || enCours) return;
    setErreur(null);
    lancer(async () => {
      const locale = image && "locale" in image ? image.locale : null;
      const resultat = await creerProjet({
        organisation: qui, recit, titre, langue, classeId: qui === "classe" && classe ? classe : null,
        visuelDefaut, visuelChoisi: image && "visuel" in image ? image.visuel : null, avecImage: !!locale,
      });
      if (!resultat) return;
      if ("erreur" in resultat) return setErreur(resultat.erreur);
      // Le projet existe : l'image choisie pendant la création y est maintenant déposée
      let message = "cree";
      if (locale) {
        const depot = await deposer(resultat.id, locale);
        const pose = depot.ok ? await choisirRepere("projet", resultat.id, { image: depot.id }) : depot;
        if (!pose.ok) message = "cree-sans-image";
      }
      routeur.push(`/projet/${resultat.id}/preparation?message=${message}`);
    });
  };

  const retenirImage = (choix: ChoixImage): string | null => {
    if (image && "locale" in image) URL.revokeObjectURL(image.locale.apercu);
    setImage("locale" in choix ? { locale: choix.locale } : "visuel" in choix ? { visuel: choix.visuel } : null);
    return null;
  };
  const adresseImage = image ? ("locale" in image ? image.locale.apercu : adresseVisuel(image.visuel)) : adresseVisuel(visuelDefaut);

  return (
    <>
      <Etapes noms={[t("etapeQui"), t("etapeRecit"), t("etapeTitre")]} enCours={etape} />
      <section className="etape" aria-labelledby="question">
        <h2 id="question" tabIndex={-1} ref={question}>
          {etape === 1 ? t("etapeQui") : etape === 2 ? t("etapeRecit") : t("questionTitre")}
        </h2>

        {etape === 1 ? (
          <>
            <div className={styles.grille} role="radiogroup" aria-labelledby="question">
              <Choix groupe="qui" valeur="classe" choisi={qui === "classe"} titre={t("classe")} texte={t("classeTexte")} onChoisir={setQui} />
              <Choix groupe="qui" valeur="personnel" choisi={qui === "personnel"} titre={t("personnel")} texte={t("personnelTexte")} onChoisir={setQui} />
            </div>
            <p className={styles.fixe}>{t("fixeQui")}</p>
          </>
        ) : null}

        {etape === 2 ? (
          <>
            <div className={styles.grille} role="radiogroup" aria-labelledby="question">
              <Choix groupe="recit" valeur="choix" choisi={recit === "choix"} titre={t("choix")} texte={t("choixTexte")} onChoisir={setRecit} />
              <Choix groupe="recit" valeur="classique" choisi={recit === "classique"} titre={t("classique")} texte={t("classiqueTexte")} onChoisir={setRecit} />
            </div>
            <p className={styles.fixe}>{t("fixe")}</p>
          </>
        ) : null}

        {etape === 3 ? (
          <div className={styles.avecCarte}>
           <div>
            <label className={styles.champ}>
              <span className="vh">{t("titreDuProjet")}</span>
              <input
                className={styles.titre}
                type="text"
                value={titre}
                maxLength={120}
                placeholder={t("titreExemple")}
                autoComplete="off"
                onChange={(e) => setTitre(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && titre.trim()) creer(); }}
              />
              <span className={styles.aide}>{t("titreChangeable")}</span>
            </label>
            {langueOuverte ? (
              <div className={styles.langue}>
                <label htmlFor={idLangue}>{tl("champ")}</label>
                <ChoixDeLaLangueDuLivre id={idLangue} langue={langue} onChoisir={setLangueChoisie} />
                <span className={styles.aide}>{tl("aide")}</span>
              </div>
            ) : (
              <p className={styles.langue}>
                <span>{tl("ligne", { langue: nomDeLaLangue(langue) })}</span>
                <button type="button" className="lien" onClick={() => setLangueOuverte(true)}>
                  {tl("modifier")}
                  <span className="vh"> — {tl("champ")}</span>
                </button>
              </p>
            )}
            {qui === "classe" ? (
              classes.length ? (
                <fieldset className={styles.classes}>
                  <legend>{t("classeLegende")}</legend>
                  {classes.map((c) => (
                    <label key={c.id} className={styles.classe}>
                      <input type="radio" name="classe" value={c.id} checked={classe === c.id} onChange={() => setClasse(c.id)} />
                      <span>
                        <b>{c.nom}</b>
                        <span>
                          {c.annee} · {tp("elevesInscrits", { n: c.eleves })}
                        </span>
                      </span>
                    </label>
                  ))}
                  <label className={styles.classe}>
                    <input type="radio" name="classe" value="" checked={classe === ""} onChange={() => setClasse("")} />
                    <span>
                      <b>{t("plusTard")}</b>
                      <span>{t("plusTardTexte")}</span>
                    </span>
                  </label>
                </fieldset>
              ) : (
                <p className={styles.sansClasse}>{t("aucuneClasse")}</p>
              )
            ) : null}
            <p className={styles.recap}>
              <span className="repere">{tm(qui === "personnel" ? "organisation.personnel" : "organisation.classe")}</span>
              <span className="repere">{tm(recit === "classique" ? "recit.classique" : "recit.choix")}</span>
              <span>{t(qui === "personnel" ? "recapPersonnel" : "recapClasse")}</span>
            </p>
            {/* Pour ne pas découvrir la limite au milieu du livre ; pas d'achat ici, le projet n'existe pas encore */}
            {gratuit ? (
              <p className={styles.gratuit}>{t("gratuit", { scenes: gratuit.scenes, images: gratuit.images, prix: gratuit.prix })}</p>
            ) : null}
            {erreur ? (
              <p className="erreur" role="alert">
                <Icone nom="alerte" />
                <span>{erreur}</span>
              </p>
            ) : null}
           </div>
            <aside className={styles.apercu} aria-label={t("carte")}>
              <div className={styles.carte}>
                <span className={styles.carte__image}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- visuel livré avec l'application, ou image qui attend le projet */}
                  <img className="image-couvrante" src={adresseImage} alt="" />
                </span>
                <span className={styles.carte__texte}>
                  <b className={titre.trim() ? undefined : styles.carte__vide}>{titre.trim() || t("titreExemple")}</b>
                  <span>
                    {qui === "personnel" ? tm("organisation.personnel") : (classes.find((c) => c.id === classe)?.nom ?? tp("sansClasse"))} · {tm(`recit.${recit ?? "choix"}`)}
                  </span>
                </span>
              </div>
              <button type="button" className="lien" onClick={() => setChoixImage(true)}>
                {t("choisirImage")}
              </button>
              <span className={styles.aide}>{t("imageFacultative")}</span>
            </aside>
          </div>
        ) : null}

        <footer className={styles.pied}>
          {etape > 1 ? (
            <button type="button" className="btn btn--grand" onClick={() => setEtape(etape - 1)}>
              {t("retourEtape")}
            </button>
          ) : (
            <span />
          )}
          {etape < 3 ? (
            <button type="button" className="btn btn--primaire btn--grand" disabled={etape === 1 ? !qui : !recit} onClick={() => setEtape(etape + 1)}>
              {t("continuer")}
              <Icone nom="fleche" />
            </button>
          ) : (
            <button type="button" className="btn btn--primaire btn--grand" disabled={!titre.trim() || enCours} aria-busy={enCours || undefined} onClick={creer}>
              {t("creer")}
            </button>
          )}
        </footer>
      </section>
      {choixImage ? (
        <ChoisirImage
          projetId={null}
          actuel={{ imageId: null, visuelChoisi: image && "visuel" in image ? image.visuel : null, locale: !!image && "locale" in image }}
          pour={ti("pourLeProjet")}
          onChoisir={retenirImage}
          onFermer={() => setChoixImage(false)}
        />
      ) : null}
    </>
  );
}
