"use client";

import { useColonneCollee } from "@/composants/colonneCollee";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { TexteLu } from "@/composants/copie/Blocs";
import { Copie } from "@/composants/copie/Copie";
import type { Services } from "@/composants/copie/contexte";
import { avantDePartir } from "@/composants/copie/sortie";
import type { EtatTexte } from "@/composants/copie/useEnregistrementTexte";
import { TamponEncouragement } from "@/composants/Encouragements";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { Menu } from "@/composants/Menu";
import { useMessage } from "@/composants/Messages";
import { TamponScene } from "@/composants/TamponScene";
import { nomPourEleves, type Eleve } from "@/domaine/eleves";
import type { Categorie } from "@/domaine/encouragements";
import { sEcrit } from "@/domaine/etats";
import { couleurDeChapitre, referenceScene } from "@/domaine/recit";
import { de, majuscule } from "@/domaine/texte";
import type { SceneOuverte } from "@/serveur/recit-eleve";
import {
  annulerGeste, cocherElement, creerSceneDepuisChoix, prendreScenes, reglerVoisines, relireNumeros, relireVoisines, remarqueLue, remettreScene, rendreScene, retirerRemise, supprimerScene,
} from "../../actions";
import styles from "../../travail.module.css";
import { ListeACocher } from "@/composants/verification/Liste";
import { restants } from "@/domaine/verification";
import { IdeeDImage } from "./IdeeDImage";
import { FicheRemarque, RemarqueEnGrand } from "./Remarque";
import { souder } from "@/langues/souder";

/** Ce que l'élève vient de faire de « qui s'en occupe », dit sur place avec « Annuler » (F06-AC66). */
type Geste = { sorte: "pris"; avant: Eleve | null } | { sorte: "rendu" };

/**
 * La scène d'un élève (docs/design.md, « Côté élève repris après critique » et « Conflit
 * de sauvegarde »). Le pied de la copie reste à l'écran : il dit où en est
 * l'enregistrement, porte « Remettre », et dit quoi faire quand rien ne s'enregistre
 * (F07.1, F08-AC04, AC05). Selon l'état, la scène s'écrit ou se lit, et l'écran dit pourquoi.
 */
export function SceneEleve({
  scene, prof, nomDonne, eleves, encouragements = [], venuDesChemins = false,
}: {
  /** Ouverte depuis « Chemins », qui s'ouvre en premier dans un chapitre à choix : on y revient ; sinon, aux cartes */
  venuDesChemins?: boolean;
  scene: SceneOuverte; prof: string; eleves: Eleve[];
  /** L'adulte a-t-il écrit le nom que lisent les élèves ? */
  nomDonne: "oui" | "non";
  /** Les tampons que cet élève a reçus sur cette scène ; ceux d'un camarade n'arrivent jamais ici (F07-AC80, AC82) */
  encouragements?: Categorie[];
}) {
  const t = useTranslations("eleveScene.scene");
  const tc = useTranslations("eleveScene.commun");
  const tm = useTranslations("metier.categories");
  const tv = useTranslations("composants.verification");
  const langue = useLocale();
  // « d’Inès », « de Bilal » en français ; ailleurs, le nom seul
  const deNom = (e: Eleve) => (langue === "fr" ? de(nomPourEleves(e, eleves)) : nomPourEleves(e, eleves));
  const routeur = useRouter();
  const dire = useMessage();
  const colonneCollee = useColonneCollee();
  const c = couleurDeChapitre(scene.chapitre.couleur);
  const ref = referenceScene(scene.reference);
  const [vide, setVide] = useState(scene.vide);
  const [revenu, setRevenu] = useState(false);
  const [etat, setEtat] = useState<EtatTexte>({ etat: "enregistre" });
  // Où en est la remise demandée : en attente de l'enregistrement, en échec, ou faite (F07-AC28, AC29)
  const [envoi, setEnvoi] = useState<"" | "attente" | "echec" | "fait">("");
  const [geste, setGeste] = useState<Geste | null>(null);
  const [occupe, setOccupe] = useState(false);
  const [lue, setLue] = useState(false);
  // Le panneau de droite : les réglages de la copie s'y ouvrent, à la place de la consigne
  const [panneau, setPanneau] = useState<HTMLElement | null>(null);
  const [reglages, setReglages] = useState(false);
  // « J'ai pensé à » (F07.2) : les coches de la liste, gardées avec la scène ; le rappel à la remise
  const [cochees, setCochees] = useState(scene.verification?.cochees ?? []);
  const [rappel, setRappel] = useState(false);
  const elements = scene.verification?.elements ?? [];
  const aVerifier = restants(elements, cochees);
  const cocher = async (element: string, coche: boolean) => {
    const avant = cochees;
    setCochees(coche ? [...cochees, element] : cochees.filter((c) => c !== element));
    setRappel(false);
    const fait = await cocherElement(scene.id, element, coche);
    if (!fait.ok) {
      setCochees(avant);
      dire({ texte: t("caseNonEnregistree") });
    }
  };
  // La version du texte que la page vient d'enregistrer : c'est elle que la remise présente
  const versionLue = useRef(scene.version);
  const retour = `/travail/chapitre/${scene.chapitre.id}${venuDesChemins ? "" : "?vue=scenes"}`;
  const laProf = majuscule(prof);
  const duChapitre = scene.profil !== null;
  const mien = scene.prise?.par === "moi";
  const camarade = scene.prise?.par === "eleve" ? scene.prise.eleve : null;
  const sEcritEncore = sEcrit(scene.etat);
  // « avec les corrections de Mme Laurent » seulement si le texte a changé depuis la remise
  const corrige = mien && scene.etat === "reprendre" && !!scene.remise && JSON.stringify(scene.remise.texte) !== JSON.stringify(scene.texte);

  // Ce que l'enregistrement vient de rendre décide de la suite (F08.2)
  useEffect(() => {
    // L'accès s'est fermé, ou l'élève n'a plus ce chapitre : la page revient à ce qu'il peut voir (F08-AC37)
    if (etat.etat === "ferme") routeur.replace("/travail");
    else if (etat.etat === "garde" && (etat.motif === "acces" || etat.motif === "supprimee")) routeur.replace("/travail?texte=garde");
    // Plus le droit d'écrire ici, et rien de neuf à garder : la page se relit en lecture
    else if (etat.etat === "refuse") routeur.refresh();
  }, [etat, routeur]);

  // « J'ai lu, j'écris » : le curseur va dans le texte (F07.3)
  useEffect(() => {
    if (lue) document.querySelector<HTMLElement>('.copie__texte[contenteditable="true"]')?.focus();
  }, [lue]);

  /** « Remettre à Mme Laurent » : la dernière saisie s'enregistre d'abord, puis la base conserve ce texte (F07-AC28). */
  const remettre = async () => {
    // Des éléments de « J'ai pensé à » restent sans coche : un rappel d'abord, sans bloquer (F07.2)
    if (aVerifier > 0 && !rappel) return setRappel(true);
    setRappel(false);
    setEnvoi("attente");
    if (!(await avantDePartir())) return setEnvoi("echec");
    const fait = await remettreScene(scene.id, versionLue.current);
    if (!fait.ok) {
      // Rien n'est remis : un conflit se lit dans le pied, une scène qui ne s'écrit plus se relit (F07-AC29)
      setEnvoi("");
      if (fait.motif !== "conflit" && fait.motif !== "arrete") routeur.refresh();
      return;
    }
    setEnvoi("fait");
    setGeste(null);
    const avant = eleves.find((e) => e.id === fait.avant);
    if (avant) dire({ texte: t("aLaPlaceDe", { deNom: deNom(avant) }) });
    routeur.refresh();
    window.scrollTo(0, 0);
  };

  /** « Modifier encore mon texte » : la remise est retirée, la scène s'écrit de nouveau (F07-AC09). */
  const modifierEncore = async () => {
    setOccupe(true);
    const fait = await retirerRemise(scene.id);
    setOccupe(false);
    if (!fait.ok) dire({ texte: fait.erreur });
    else {
      setEnvoi("");
      dire({ texte: mien || !scene.prise ? t("peutEcrire") : t("peutEtreModifie") });
    }
    routeur.refresh();
  };

  /** « M'occuper de cette scène » : l'élève la reprend à son camarade, après l'avoir lu (F06-AC42). */
  const prendre = async () => {
    setOccupe(true);
    const fait = await prendreScenes([{ scene: scene.id, vu: camarade?.id ?? null }]);
    setOccupe(false);
    if (!fait.ok) dire({ texte: fait.erreur });
    else if (fait.prises.length) setGeste({ sorte: "pris", avant: camarade });
    else dire({ texte: t("vientDeChanger") });
    routeur.refresh();
  };
  /** « Je ne m'en occupe plus » : le texte reste dans la scène (F06-AC64). */
  const rendre = async () => {
    setOccupe(true);
    // Ce qu'il vient d'écrire s'enregistre d'abord : son texte reste dans la scène
    if (!(await avantDePartir())) {
      setOccupe(false);
      return dire({ texte: t("pasEncoreEnregistre") });
    }
    const fait = await rendreScene(scene.id);
    setOccupe(false);
    if (!fait.ok) dire({ texte: fait.erreur });
    else setGeste({ sorte: "rendu" });
    routeur.refresh();
  };
  const annuler = async () => {
    setOccupe(true);
    const fait = await annulerGeste(scene.id);
    setOccupe(false);
    setGeste(null);
    if (!fait.ok) dire({ texte: fait.erreur });
    routeur.refresh();
  };

  const services: Services = {
    creerScene: (chapitreId, titre) => creerSceneDepuisChoix(chapitreId, titre, scene.projetId),
    supprimerScene: (id) => supprimerScene(id),
    relireNumeros: () => relireNumeros(scene.projetId),
    relireVoisines: () => relireVoisines(scene.id),
    reglerVoisines: (affiche) => reglerVoisines(affiche),
  };

  // Pourquoi la scène se lit sans s'écrire, dit à la place des trois boutons
  const lecture: string | null = scene.ecriture
    ? null
    : scene.arrete
      ? t("lecture.arrete")
      : scene.prise?.par === "enseignant"
        ? t("lecture.enseignant", { prof })
        : scene.etat === "valider"
          ? t("lecture.valider", { prof })
          : scene.etat === "valide" || scene.etat === "prete"
            ? t("lecture.valide")
            : t("lecture.autre");

  // La note, le pied ou le message de l'arrêt disent déjà pourquoi : la mention ne le redit pas
  const dejaDit = scene.arrete || !!camarade || scene.prise?.par === "enseignant" || (duChapitre && ["valider", "valide", "prete"].includes(scene.etat));

  // La remarque montrée seule, à la première ouverture d'une scène à reprendre, pour l'élève qui s'en occupe
  const remarqueSeule = scene.etat === "reprendre" && mien && !!scene.ecriture && scene.remarque && !scene.remarque.lue && !lue;

  let copie: ReactNode;
  if (scene.ecriture) {
    copie = (
      <Copie
        texte={scene.texte}
        version={scene.version}
        cible={{ ecriture: scene.ecriture }}
        livre={scene.livre}
        droits={scene.droits}
        lieu={{ projetId: scene.projetId, sceneId: scene.id, chapitreId: scene.chapitre.id }}
        pourEleve
        enseignant={prof}
        jeu={scene.jeu}
        voisines={scene.voisines}
        voisinesAffichees={scene.voisinesAffichees}
        lienDeScene={(id) => `/travail/scene/${id}`}
        panneau={panneau}
        onPanneau={setReglages}
        services={services}
        marques={scene.marques}
        libelle={t("libelleTexte", { ref })}
        invite={t("invite")}
        tete={<span className="copie__titre">{corrige ? souder(langue, t("tonTexteCorrige", { prof, nomDonne })) : t("tonTexte")}</span>}
        onEtat={setEtat}
        onVide={setVide}
        onVersion={(v) => {
          versionLue.current = v;
        }}
        apresRetour={() => setRevenu(true)}
        pied={({ etat: e, vide: sansTexte }) => {
          if (e.etat === "garde") {
            return (
              <p className="pied-alerte" role="alert">
                <Icone nom="apart" />
                {e.motif === "scene"
                  ? t("pied.sceneChangee", { prof })
                  : e.motif === "arrete"
                    ? tc("arret", { prof: laProf })
                    : t("pied.conflit", { prof })}
              </p>
            );
          }
          // Une seule indication à la fois, à gauche ; « Remettre » à droite, où il ne bouge pas
          let dit: ReactNode;
          if (e.etat === "echec") {
            dit = (
              <p className="pied-alerte" role="alert">
                <Icone nom="alerte" />
                {envoi === "echec"
                  ? t("pied.pasRemis", { prof })
                  : t("pied.pasEnregistre")}
              </p>
            );
          } else if (rappel && aVerifier > 0) {
            dit = (
              <p className="pied-alerte pied-alerte--attend" role="alert">
                <Icone nom="alerte" />
                {tv("rappel", { n: aVerifier })}
              </p>
            );
          } else if (envoi === "attente") {
            dit = (
              <p className="sauv sauv--attente" role="status">
                <Icone nom="horloge" />
                {t("pied.derniere")}
              </p>
            );
          } else if (sansTexte) {
            // Un texte vide ne se remet pas : le bouton attend la première phrase (F07-AC67)
            dit = (
              <p className="sauv sauv--attente" role="status">
                <Icone nom="crayon" />
                {t("pied.ecrisDabord")}
              </p>
            );
          } else if (e.etat === "enregistre" && revenu) {
            dit = (
              <p className="pied-alerte pied-alerte--ok" role="status">
                <Icone nom="coche" />
                {t("pied.caYEst")}
              </p>
            );
          } else if (e.etat === "enregistre") {
            dit = (
              <p className="sauv" role="status">
                <Icone nom="coche" />
                {t("pied.enregistre")}
              </p>
            );
          } else {
            dit = (
              <p className="sauv sauv--attente" role="status">
                {t("pied.enregistrement")}
              </p>
            );
          }
          return (
            <>
              {dit}
              <button type="button" className="btn btn--primaire btn--grand" disabled={sansTexte || envoi === "attente" || occupe} onClick={() => void remettre()}>
                {rappel && aVerifier > 0 ? t("pied.remettreQuandMeme") : souder(langue, t("pied.remettre", { prof, nomDonne }))}
                <Icone nom="fleche" />
              </button>
            </>
          );
        }}
      />
    );
  } else {
    const remisPar = scene.remise && !scene.remise.deMoi && scene.remise.par ? nomPourEleves(scene.remise.par, eleves) : null;
    copie = (
      <div className="copie copie--lecture">
        <div className="copie__barre">
          <span className="copie__titre">
            {camarade ? t("texteDe", { dePrenom: deNom(camarade) }) : mien && !scene.arrete ? t("tonTexte") : t("texteDeLaScene")}
          </span>
          {dejaDit ? null : (
            <span className="copie__lecture">
              <Icone nom="oeil" />
              {lecture}
            </span>
          )}
        </div>
        <TexteLu texte={scene.texte} libelle={t("libelleLu", { ref })} livre={scene.livre} pourEleve />
        {scene.arrete ? (
          <div className="copie__pied">
            <p className="pied-alerte">
              <Icone nom="apart" />
              {tc("arret", { prof: laProf })}
            </p>
            <Link className="btn" href="/travail">
              {tc("retourTravail")}
            </Link>
          </div>
        ) : scene.prise?.par === "enseignant" || !duChapitre ? null : scene.etat === "valider" ? (
          <div className="copie__pied">
            <p className="copie__etat">
              <Icone nom="sablier" />
              {t(mien && !remisPar ? "relitTon" : "relitCe", { prof: laProf })}
              {remisPar ? ` ${t("remisPar", { nom: remisPar })}` : ""}
            </p>
            <button type="button" className="btn" disabled={occupe} onClick={() => void modifierEncore()}>
              <Icone nom="crayon" />
              {mien ? t("modifierMon") : t("modifierCe")}
            </button>
          </div>
        ) : scene.etat === "valide" || scene.etat === "prete" ? (
          <div className="copie__pied">
            <p className="copie__etat copie__etat--valide">
              <Icone nom="coche" />
              {souder(langue, t(scene.etat === "prete" ? "validePrete" : "validePar", { prof, nomDonne }))}
            </p>
            {/* Toute demande se fait à l'oral en première livraison (F07-AC66) */}
            <p className="copie__apres">{souder(langue, t("pourChanger", { prof, nomDonne }))}</p>
          </div>
        ) : null}
      </div>
    );
  }

  // « Tu t'en occupes », dans le bandeau du titre, ouvre « Je ne m'en occupe plus » tant que la scène s'écrit (F06-AC64,
  // AC65) ; pour un camarade ou l'enseignante, la note sous le titre le dit (F06-AC04)
  const peutRendre = mien && duChapitre && sEcritEncore && !scene.arrete;

  return (
    <div className="sur-chapitre" style={{ "--dos": c.dos, "--bandeau": c.bandeau, "--teinte": c.teinte } as CSSProperties}>
      <nav className="fil" aria-label={tc("filAriane")}>
        <Link href={retour}>
          <Icone nom="fleche-g" />
          {t("retourA", { titre: scene.chapitre.titre })}
        </Link>
      </nav>
      <header className={styles.sceneTete}>
        <span className="fiche__ref">{ref}</span>
        <h1>{scene.titre ?? t("sansTitre")}</h1>
        {mien ? (
          peutRendre ? (
            <div className={styles.sceneQui}>
              <Menu agauche libelle={t("menuQui")} bouton={<><b>{tc("tuTenOccupes")}</b><Icone nom="chevron-bas" /></>}>
                {(fermer) => (
                  <>
                    <button type="button" disabled={occupe} onClick={() => { fermer(); void rendre(); }}>
                      {t("neMenOccupePlus")}
                    </button>
                    <p className="menu__note">{t("resteDans")}</p>
                  </>
                )}
              </Menu>
            </div>
          ) : (
            <p className={styles.sceneQui}>
              <b>{tc("tuTenOccupes")}</b>
            </p>
          )
        ) : null}
        <TamponScene etat={scene.etat} vide={vide} />
      </header>
      {envoi === "fait" && scene.etat === "valider" ? (
        <div className="note note--ok" role="status">
          <Icone nom="coche" />
          <p>
            {t.rich("remis", { prof, b: (m) => <b>{m}</b> })}
          </p>
        </div>
      ) : null}
      {geste?.sorte === "pris" && mien ? (
        <div className="note note--pec" role="status">
          <Icone nom="main" />
          <p>
            {geste.avant ? t.rich("prisALaPlace", { deNom: deNom(geste.avant), b: (m) => <b>{m}</b> }) : t.rich("pris", { b: (m) => <b>{m}</b> })}
          </p>
          <span className="note__cmd">
            <button type="button" className="btn btn--petit" disabled={occupe} onClick={() => void annuler()}>
              {tc("defaire")}
            </button>
          </span>
        </div>
      ) : geste?.sorte === "rendu" && !scene.prise ? (
        <div className="note note--pec" role="status">
          <Icone nom="main" />
          <p>
            {t.rich("rendu", { b: (m) => <b>{m}</b> })}
          </p>
          <span className="note__cmd">
            <button type="button" className="btn btn--petit" disabled={occupe} onClick={() => void annuler()}>
              {tc("defaire")}
            </button>
          </span>
        </div>
      ) : camarade ? (
        <div className="note note--pec">
          <Gommette prenom={camarade.prenom} couleur={camarade.couleur} taille="s" />
          {/* Pendant l'arrêt, rien ne propose de prendre la scène : le bouton promettrait l'écriture (F08-AC31) */}
          {duChapitre && sEcritEncore && !scene.arrete ? (
            <>
              <p>
                {t("camaradePrendre", { nom: nomPourEleves(camarade, eleves), prof, nomDonne })}
              </p>
              <span className="note__cmd">
                <button type="button" className="btn btn--petit" disabled={occupe} onClick={() => void prendre()}>
                  <Icone nom="main" />
                  {t("mOccuper")}
                </button>
              </span>
            </>
          ) : (
            <p>{t("camarade", { nom: nomPourEleves(camarade, eleves) })}</p>
          )}
        </div>
      ) : scene.prise?.par === "enseignant" ? (
        <div className="note note--pec">
          <Icone nom="main" />
          <p>{t("enseignant", { prof: laProf })}</p>
        </div>
      ) : null}

      {remarqueSeule && scene.remarque ? (
        <RemarqueEnGrand
          prof={prof}
          nomDonne={nomDonne}
          remarque={scene.remarque}
          occupe={occupe}
          onLu={() => {
            setLue(true);
            void remarqueLue(scene.id);
          }}
        />
      ) : null}

      {/* La copie reste montée sous la remarque montrée seule : rien ne s'ouvre deux fois pour écrire */}
      <div className={styles.sceneColonnes} hidden={!!remarqueSeule}>
        <section aria-label={t("sectionTexte")}>{copie}</section>
        {scene.consigne !== null || scene.ecriture || encouragements.length || scene.idee?.trim() ? (
          <aside className="cote-copie">
            <div className="cote-copie__colle" ref={colonneCollee}>
              <div ref={setPanneau} />
              <div className="cote-copie__fiches" hidden={reglages}>
                {scene.etat === "reprendre" && scene.remarque ? (
                  <FicheRemarque
                    prof={prof}
                    nomDonne={nomDonne}
                    remarque={scene.remarque}
                    pour={mien ? { moi: true } : camarade ? { moi: false, prenom: nomPourEleves(camarade, eleves) } : null}
                    remis={scene.remise ? { par: scene.remise.deMoi || !scene.remise.par ? null : nomPourEleves(scene.remise.par, eleves), le: scene.remise.le, texte: scene.remise.texte } : null}
                    livre={scene.livre}
                  />
                ) : null}
                {scene.consigne !== null ? (
                  <section className={`carnet-fiche${rappel && aVerifier > 0 ? " carnet-fiche--rappel" : ""}`} aria-labelledby="consigne-t">
                    <header>
                      <h2 id="consigne-t">{t("consigne")}</h2>
                    </header>
                    <div className="carnet-fiche__corps">
                      {scene.consigne.trim() ? <p className={styles.consigne}>{scene.consigne}</p> : <p className="sans-consigne">{t("sansConsigne", { prof })}</p>}
                      {elements.length ? <ListeACocher elements={elements} cochees={cochees} modifiable={scene.ecriture !== null} onCocher={(e, c) => void cocher(e, c)} /> : null}
                    </div>
                  </section>
                ) : null}
                {scene.idee !== null ? <IdeeDImage sceneId={scene.id} idee={scene.idee} modifiable={scene.ecriture !== null} /> : null}
                {/* Le tampon reçu, et rien quand il n'y en a pas : ni emplacement vide, ni les trois catégories en attente */}
                {encouragements.length ? (
                  <section className="carnet-fiche carnet-fiche--encre" aria-labelledby="encouragements-t">
                    <header>
                      <h2 id="encouragements-t">
                        {t("encourage", { prof: laProf })}
                      </h2>
                    </header>
                    <ul className="carnet-fiche__corps encres-recues">
                      {encouragements.map((c) => (
                        <li key={c}>
                          <TamponEncouragement categorie={c} taille="g" />
                          {tm(c)}
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null}
                {/* Après une nouvelle remise, la dernière remarque reste lisible, repliée (F07.3) */}
                {scene.etat === "valider" && scene.remarque ? (
                  <FicheRemarque prof={prof} nomDonne={nomDonne} remarque={scene.remarque} pour={null} remis={null} replie livre={scene.livre} />
                ) : null}
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
