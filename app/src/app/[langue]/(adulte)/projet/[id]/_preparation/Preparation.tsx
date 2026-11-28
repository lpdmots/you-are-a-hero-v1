"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ChoisirImage, type ChoixImage } from "@/composants/ChoisirImage";
import { DansLaTete } from "@/composants/DansLaTete";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import {
  estEtapeDeLHistoire, etapeFaite, etapesDe, ETAPES_FACULTATIVES, questionDeLEtape, type EtapePreparation, type Preparation,
} from "@/domaine/preparation";
import { raisonDuReperage } from "@/domaine/illustration";
import type { ElevePlan, Partie, Plan } from "@/domaine/recit";
import { choisirRepere, restaurer, supprimer } from "../../actions-recit";
import { ReglagesPartie } from "../_plan/Panneaux";
import { useConfirmerSuppression } from "../_plan/suppression";
import { AidePreparation } from "./AidePreparation";
import { EtapeHistoire, Question, type ProjetDuCarnet } from "./Etape";
import { RubriqueJeu } from "./RubriqueJeu";
import { RubriquePhrases } from "./RubriquePhrases";
import styles from "./preparation.module.css";

/**
 * La Préparation en étapes (F02, décision du 17 octobre 2026) : une ligne d'étapes comme au
 * Livre, un écran par étape. Rien n'est bloqué ; une étape de l'histoire est cochée quand
 * « Nous retenons » n'est pas vide. « Les choix » et « Le jeu » sont facultatives.
 */
export function PagePreparation({
  projet, preparation, plan, eleves, etape, onglet, aideMasquee, aideVue,
}: {
  projet: ProjetDuCarnet;
  preparation: Preparation;
  plan: Plan;
  eleves: ElevePlan[];
  etape: EtapePreparation;
  /** Dans l'étape Personnages, l'onglet ouvert : un héros ou les autres personnages */
  onglet?: string | null;
  aideMasquee: boolean;
  aideVue: boolean;
}) {
  const t = useTranslations("preparation.page");
  const te = useTranslations("preparation.etapes");
  const tg = useTranslations("preparation.guidage");
  const tm = useTranslations("metier");
  const dire = useMessage();
  const deClasse = projet.organisation === "classe";
  // « Le jeu » ne réunit que les objets en récit classique : il s'y appelle « Les objets »
  const nomEtape = (x: EtapePreparation) => te(x === "jeu" && projet.recit !== "choix" ? "objets" : x);
  const [aide, setAide] = useState(!aideMasquee && !aideVue);
  const [vue, setVue] = useState(aideVue);
  const [reglee, setReglee] = useState<{ id: string; image: boolean } | null>(null);
  const confirmer = useConfirmerSuppression({ plan, eleves });
  const etapes = etapesDe(projet.recit);
  const rang = etapes.indexOf(etape);
  const suivante = etapes[rang + 1];
  const adresse = (x: EtapePreparation) => `/projet/${projet.id}/preparation?etape=${x}`;

  if (aide) {
    return (
      <AidePreparation
        deClasse={deClasse}
        aChoix={projet.recit === "choix"}
        dejaVue={vue}
        masquee={aideMasquee}
        onCommencer={() => {
          setVue(true);
          setAide(false);
        }}
      />
    );
  }

  const supprimerPartie = async (p: Partie) => {
    const fait = await supprimer("partie", p.id);
    if (!fait.ok) return dire({ texte: fait.erreur });
    dire({ texte: t("partieSupprimee", { titre: p.titre }), annuler: () => void restaurer("partie", p.id) });
  };
  const choisirImage = async (id: string, choix: ChoixImage): Promise<string | null> => {
    if ("locale" in choix) return t("imageNonImportee");
    const fait = await choisirRepere("partie", id, choix);
    return fait.ok ? null : fait.erreur;
  };
  const partieReglee = reglee ? plan.parties.find((p) => p.id === reglee.id) : undefined;

  return (
    <section className={styles.preparation} aria-label={tm("onglets.preparation")}>
      <nav className={`temps ${styles.ligne}`} aria-label={t("etapesDeLaPreparation")}>
        <ol>
          {etapes.map((x, i) => {
            const enCours = x === etape;
            const faite = estEtapeDeLHistoire(x) && etapeFaite(x, preparation, plan.parties.length);
            const facultative = ETAPES_FACULTATIVES.includes(x);
            return (
              <li key={x} className={`temps__etape${facultative ? ` ${styles.facultative}` : ""}${x === "choix" || (x === "jeu" && projet.recit !== "choix") ? ` ${styles.premiereFacultative}` : ""}`}>
                <Link href={adresse(x)} className={`temps__lien${enCours ? " est-en-cours" : ""}`} aria-current={enCours ? "step" : undefined}>
                  <span className={`temps__num${faite ? " temps__num--faite" : ""}${facultative ? ` ${styles.num_facultative}` : ""}`}>
                    {faite ? <Icone nom="coche" /> : i + 1}
                  </span>
                  <span className="temps__nom">{nomEtape(x)}</span>
                  <span className="vh">{faite ? t("fait") : facultative ? t("facultative") : ""}</span>
                </Link>
              </li>
            );
          })}
        </ol>
        {/* « Aide » et « Projeter » à droite du titre de la page : la ligne d'étapes garde toute sa
            largeur (F06.5, 8 novembre 2026) */}
        <DansLaTete>
          <button
            type="button"
            className="aide-bouton"
            title={t("aideTitre")}
            onClick={() => {
              setVue(true);
              setAide(true);
            }}
          >
            <Icone nom="aide" />
            {t("aide")}
          </button>
          {/* À toutes les étapes, pour l'adulte seul : la fiche que chaque élève garde près de lui (F02.1) */}
          <Link className="btn" href={`/projet/${projet.id}/fiche-de-l-histoire`}>
            <Icone nom="imprimer" />
            {t("imprimerLaFiche")}
          </Link>
          {deClasse ? (
            <Link
              className={`btn ${styles.projeter}`}
              href={`/atelier/${projet.id}/${estEtapeDeLHistoire(etape) ? etape : "univers"}`}
              // Devant la classe, tout l'écran (porteur, 18 octobre 2026) ; refusé par le navigateur, rien ne change
              onClick={() => void document.documentElement.requestFullscreen?.().catch(() => undefined)}
            >
              <Icone nom="oeil" />
              {t("projeter")}
            </Link>
          ) : null}
        </DansLaTete>
      </nav>

      <div className={styles.page}>
        {estEtapeDeLHistoire(etape) ? (
          <EtapeHistoire
            key={`${etape}-${onglet ?? ""}`}
            projet={projet}
            etape={etape}
            onglet={onglet}
            preparation={preparation}
            plan={plan}
            parties={{
              regler: (p) => setReglee({ id: p.id, image: false }),
              supprimer: (p) => confirmer.demander("partie", p.id, t("cite", { titre: p.titre }), () => void supprimerPartie(p)),
            }}
          />
        ) : (
          <div className={styles.etape}>
            <Question question={questionDeLEtape(etape, projet.organisation, projet.recit, tg)} />
            {etape === "choix" ? <RubriquePhrases projetId={projet.id} preparation={preparation} langue={projet.langue} /> : <RubriqueJeu projet={projet} preparation={preparation} />}
          </div>
        )}

        <footer className={styles.pied}>
          {ETAPES_FACULTATIVES.includes(etape) ? <span className={styles.pied__note}>{t("facultatif")}</span> : <span />}
          {suivante ? (
            <Link className="btn btn--primaire" href={adresse(suivante)}>
              {t("suivante", { nom: nomEtape(suivante) })}
              {ETAPES_FACULTATIVES.includes(suivante) ? <span className={styles.pied__facultative}>{t("suivanteFacultative")}</span> : null}
              <Icone nom="fleche" />
            </Link>
          ) : (
            <Link className="btn btn--primaire" href={`/projet/${projet.id}/plan`}>
              {t("versLePlan")}
              <Icone nom="fleche" />
            </Link>
          )}
        </footer>
      </div>

      {confirmer.dialogue}
      {partieReglee && reglee && !reglee.image ? (
        <ReglagesPartie key={partieReglee.id} partie={partieReglee} neuf={false} onImage={() => setReglee({ id: partieReglee.id, image: true })} onFermer={() => setReglee(null)} />
      ) : null}
      {partieReglee && reglee?.image ? (
        <ChoisirImage
          projetId={projet.id}
          actuel={partieReglee}
          pour={t("imageDe", { titre: partieReglee.titre })}
          creer={{ sorte: "partie", id: partieReglee.id, raison: raisonDuReperage(partieReglee) }}
          onChoisir={(choix) => choisirImage(partieReglee.id, choix)}
          onFermer={() => setReglee({ id: partieReglee.id, image: false })}
        />
      ) : null}
    </section>
  );
}
