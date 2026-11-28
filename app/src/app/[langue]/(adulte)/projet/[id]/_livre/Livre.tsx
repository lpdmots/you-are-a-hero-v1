"use client";

import type { LangueDuLivre } from "@/langues/livre/langues";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { createContext, use, useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { avantDePartir } from "@/composants/copie/sortie";
import type { Plan } from "@/domaine/recit";
import type { DonneesDeLaScene } from "@/serveur/scene";
import { EcranAide } from "@/composants/EcranAide";
import { BoutonTuto } from "@/composants/Tutos";
import { tutosDeLEcran } from "@/domaine/tutos";
import { DansLaTete } from "@/composants/DansLaTete";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import { ETAPES_DU_LIVRE, type EtapeLivre, type MarqueEtape } from "@/domaine/livre";
import { reglerAide } from "../../../actions-compte";
import { accepterAvertissement, annulerPlacement, declarerChemins, declarerMiseEnPage, declarerRelu, deplacerPassage, noterEtapeDuLivre, ouvrirSceneDuLivre, retirerAcceptation } from "../../actions-livre";
import type { PassageOrdonne } from "@/domaine/agencement";
import { marquerFin } from "../../actions-recit";
import { PageScene } from "../scene/[scene]/PageScene";
import { Apercu, useApercu, useDateDuPdf } from "./Apercu";
import { CePassage } from "./CePassage";
import { EtapeImprimer } from "./Imprimer";
import { Bulle } from "@/composants/Bulle";
import { VoletReglages } from "./Reglages";
import type { CheminsAffiches, PointAffiche, RelireAffiche, TacheAffichee, TacheRelireAffichee } from "./points";

/** La clé d'une tâche dans `livre.taches` et `livre.fait` */
const cleDeTache = <T extends TacheAffichee["id"] | TacheRelireAffichee["id"]>(id: T) => (id === "depart-fins" ? "departFins" : id) as T extends "depart-fins" ? "departFins" : T;

/**
 * La destination Livre (F11.6) : la ligne d'étapes et l'étape ouverte. Aux deux premières
 * étapes, la fiche de l'étape en colonne, ou la scène ouverte à sa place, à côté de l'aperçu du
 * livre (F11.2) ; « Mettre en page » et « Imprimer et partager » se construisent ensuite.
 */
export function Livre({
  projet, etape, marques, chemins, relire, pdfDeTravail, empreinte, noms, numeros, miseEnPage, convient, douteOrdre, passages, imprimer, aideMasquee, aideVue,
}: {
  /** `couverture` : celle du projet, que la page de titre peut reprendre (F11-AC114) */
  projet: { id: string; aChoix: boolean; deClasse: boolean; langue: LangueDuLivre; couverture?: string | null };
  etape: EtapeLivre;
  marques: Record<EtapeLivre, MarqueEtape>;
  /** « Vérifier les chemins » ; rien en récit classique, qui n'a pas cette étape */
  chemins: CheminsAffiches | null;
  relire: RelireAffiche;
  /** Le dernier PDF de travail, s'il y en a un (F11.2) */
  pdfDeTravail: PdfAffiche | null;
  /** L'empreinte du contenu du livre : l'aperçu se recalcule quand elle change */
  empreinte: string;
  /** « n° 12 · S042 » : le nom de chaque passage */
  noms: Record<string, string>;
  /** Le numéro imprimé de chaque passage (récit à choix) */
  numeros: Record<string, number>;
  /** « La mise en page me convient » est déclarée (F11.6) */
  convient: boolean;
  /** Un passage a changé de page depuis que l'ordre a été décidé : la déclaration attend (F11-AC86) */
  douteOrdre: boolean;
  /** Récit à choix, « Mettre en page » ouverte : l'ordre imprimé, pour suggérer un passage */
  passages: { ordre: PassageOrdonne[]; liens: Record<string, string[]>; titres: Record<string, string>; nouvellesPages: string[] } | null;
  /** « Imprimer et partager », une fois ouverte : le PDF définitif et les PDF conservés */
  imprimer: Omit<Parameters<typeof EtapeImprimer>[0], "projetId"> | null;
  /** « Mettre en page », quand l'étape est ouverte : ses réglages et ses pages de présentation */
  miseEnPage: Omit<Parameters<typeof VoletReglages>[0], "projet" | "apercu" | "onVoirApercu"> | null;
  aideMasquee: { relire: boolean; chemins: boolean };
  aideVue: boolean;
}) {
  const routeur = useRouter();
  const dire = useMessage();
  const t = useTranslations("livre");
  const tl = useTranslations("livre.livre");
  const tm = useTranslations("metier");
  const etapes = ETAPES_DU_LIVRE.filter((x) => projet.aChoix || x.id !== "chemins");
  const avecAide = etape === "relire" || (etape === "chemins" && Boolean(chemins));
  const masquee = etape === "relire" ? aideMasquee.relire : aideMasquee.chemins;
  const [aide, setAide] = useState(avecAide && !masquee && !aideVue);
  // Rouverte par « Aide » une fois l'étape ouverte, elle se ferme par « Fermer l'aide »
  const [dejaVue, setDejaVue] = useState(aideVue || masquee);
  const rang = etapes.findIndex((x) => x.id === etape) + 1;

  // La dernière étape quittée : le Livre s'y rouvre (F11.6)
  useEffect(() => {
    void noterEtapeDuLivre(projet.id, etape);
  }, [projet.id, etape]);

  // La scène ouverte à côté de l'aperçu, et d'où l'on vient en suivant des renvois (F11-AC83)
  const [ouverte, setOuverte] = useState<SceneOuverte | null>(null);
  const [chargement, setChargement] = useState(false);
  const [aller, setAller] = useState<{ sceneId: string; jeton: number } | null>(null);
  const [panneau, setPanneau] = useState<HTMLElement | null>(null);
  const [vue, setVue] = useState<"scene" | "livre">("scene");
  const relecture = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Un jeton neuf à chaque demande, appelé seulement depuis les gestes (pas pendant le rendu) : un compteur suffit,
  // l'heure n'y apportait rien
  const jetons = useRef(0);
  const nouveauJeton = () => (jetons.current += 1);
  const placer = (sceneId: string) => setAller({ sceneId, jeton: nouveauJeton() });

  const ouvrir = async (sceneId: string, o: { choix?: string; point?: PointAffiche; depuis?: string[] } = {}) => {
    if (!(await avantDePartir())) return dire({ texte: tl("pasEnregistrees") });
    setChargement(true);
    const r = await ouvrirSceneDuLivre(projet.id, sceneId);
    setChargement(false);
    if (!r.ok) return dire({ texte: r.erreur });
    setOuverte({ sceneId, choix: o.choix, point: o.point, depuis: o.depuis ?? [], plan: r.plan, donnees: r.donnees, jeton: nouveauJeton() });
    setVue("scene");
    placer(sceneId);
  };
  const fermer = async () => {
    if (!(await avantDePartir())) return dire({ texte: tl("pasEnregistrees") });
    setOuverte(null);
    routeur.refresh();
  };
  // Le texte ou l'état a changé : la page relit le livre après une pause, l'aperçu suit (F11.2)
  const modifie = () => {
    if (relecture.current) clearTimeout(relecture.current);
    relecture.current = setTimeout(() => routeur.refresh(), 2500);
  };
  useEffect(() => () => {
    if (relecture.current) clearTimeout(relecture.current);
  }, []);

  // Le parcours des problèmes de l'étape (F11-AC59) : l'aperçu se place sur le passage, sa scène s'ouvre
  // À « Mettre en page », aucun défaut ne se traite (F11.6) : pas de parcours des problèmes
  const aParcourir = (etape === "relire" ? relire.taches : etape === "chemins" ? (chemins?.taches ?? []) : []).flatMap((t) => t.points).filter((p) => p.sceneId);
  const rangProbleme = ouverte?.point ? aParcourir.findIndex((p) => p.cle === ouverte.point!.cle) : -1;
  const parcourir = (pas: 1 | -1) => {
    if (!aParcourir.length) return;
    const suivant = aParcourir[(rangProbleme + pas + aParcourir.length) % aParcourir.length];
    void ouvrir(suivant.sceneId!, { choix: suivant.choix, point: suivant });
  };

  // « Mettre en page » en deux volets, toujours visibles (F11.6) ; « Réglages » d'abord
  const [volet, setVolet] = useState<"reglages" | "apercu">("reglages");
  const enPage = etape === "page" && miseEnPage !== null;
  // Chaque volet retrouve l'endroit qu'on y avait quitté (F11-AC92)
  const defilement = useRef<Record<"reglages" | "apercu", number | null>>({ reglages: null, apercu: null });
  const changerDeVolet = (v: "reglages" | "apercu") => {
    if (v === volet) return;
    defilement.current[volet] = window.scrollY;
    setVolet(v);
    const garde = defilement.current[v];
    requestAnimationFrame(() => {
      if (garde !== null) window.scrollTo({ top: garde });
      else document.querySelector(".volets")?.scrollIntoView({ block: "start" });
    });
  };
  // La dernière action faite dans l'aperçu, et « Annuler » (F11-AC45)
  const [derniere, setDerniere] = useState<{ texte: string; annuler: () => Promise<{ ok: boolean }>; jeton: number } | null>(null);
  const [declaration, setDeclaration] = useState(false);
  const declarer = async (oui: boolean) => {
    setDeclaration(true);
    const r = await declarerMiseEnPage(projet.id, oui);
    setDeclaration(false);
    if (!r.ok) dire({ texte: r.erreur });
  };
  const avecApercu = ((etape === "relire" || (etape === "chemins" && chemins)) && !aide) || (enPage && volet === "apercu");
  // L'aperçu reste composé au volet « Réglages », pour la petite double page (étape 6, lot 3)
  // À « Mettre en page », la page se relit après chaque composition : le doute sur l'ordre s'y calcule
  const source = useApercu(projet.id, empreinte, avecApercu || enPage, enPage ? () => routeur.refresh() : undefined);
  const fiche =
    etape === "chemins" && chemins ? (
      <FicheChemins projetId={projet.id} chemins={chemins} fermee={marques.page === "fermee"} />
    ) : etape === "relire" ? (
      <FicheRelire projet={projet} relire={relire} pdfDeTravail={pdfDeTravail} fermee={marques.page === "fermee"} suivante={projet.aChoix ? "chemins" : "page"} />
    ) : null;

  return (
    <OuvrirScene value={(sceneId, choix, point) => void ouvrir(sceneId, { choix, point })}>
      <section className="livre" aria-label={tm("onglets.livre")}>
        <nav className="temps" aria-label={tl("etapesDuLivre")}>
          <ol>
            {etapes.map((x, i) => {
              const marque = marques[x.id];
              const enCours = x.id === etape;
              return (
                <li key={x.id} className="temps__etape">
                  <Link
                    href={`/projet/${projet.id}/livre?etape=${x.id}`}
                    className={`temps__lien${enCours ? " est-en-cours" : ""}`}
                    aria-current={enCours ? "step" : undefined}
                    scroll={false}
                    onClick={() => {
                      setAide(false);
                      setOuverte(null);
                    }}
                  >
                    <span className={`temps__num${marque === "coche" ? " temps__num--faite" : ""}${marque === "fermee" ? " temps__num--fermee" : ""}`}>
                      {marque === "coche" ? <Icone nom="coche" /> : i + 1}
                    </span>
                    <span className="temps__nom">{t(`etapes.${x.id}`)}</span>
                    {marque && marque !== "coche" ? (
                      <span className={`temps__marque temps__marque--${marque}`} title={t(`marques.${marque}`)}>
                        <Icone nom={marque === "reste" ? "alerte" : marque === "attente" ? "horloge" : "cadenas"} />
                        <span className="vh"> — {t(`marques.${marque}`)}</span>
                      </span>
                    ) : marque === "coche" ? (
                      <span className="vh"> — {t("marques.coche")}</span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ol>
          {/* À droite du titre de la page, comme sur chaque onglet (F06.5, 8 novembre 2026) */}
          {avecAide ? (
            <DansLaTete>
              <button type="button" className="aide-bouton" title={tl("aideTitre")} onClick={() => setAide(true)}>
                <Icone nom="aide" />
                {tl("aide")}
              </button>
            </DansLaTete>
          ) : etape === "page" || etape === "sortie" ? (
            // Une étape sans écran d'aide : son tuto, à la place de « Aide » (F14-AC66)
            <DansLaTete>
              <BoutonTuto tuto={tutosDeLEcran(etape === "page" ? "livre-page" : "livre-sortie")[0]} />
            </DansLaTete>
          ) : null}
        </nav>

        {enPage ? (
          <div className="volets" role="tablist" aria-label={t("etapes.page")}>
            <div className="bascule">
              {(["reglages", "apercu"] as const).map((v) => (
                <button key={v} type="button" role="tab" aria-selected={volet === v} data-choisi={volet === v || undefined} onClick={() => changerDeVolet(v)}>
                  <Icone nom={v === "reglages" ? "reglages" : "livre"} />
                  {/* Un nom propre à chaque « Réglages » : ceux du projet sont dans la colonne (F06.5, 8 novembre 2026) */}
                  {v === "reglages" ? tl("reglagesDuLivre") : tl("apercu")}
                  {v === "reglages" && douteOrdre ? (
                    <span className="volets__marque" title={tl("ordreAConfirmer")}>
                      <Icone nom="alerte" />
                      <span className="vh"> — {tl("ordreAConfirmerBas")}</span>
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
            {douteOrdre ? (
              <p className="volets__fait">
                <button
                  type="button"
                  className="lien volets__doute"
                  onClick={() => {
                    changerDeVolet("reglages");
                    requestAnimationFrame(() => document.getElementById("moins-de-blanc")?.scrollIntoView({ block: "center", behavior: "smooth" }));
                  }}
                >
                  <Icone nom="alerte" />
                  {tl("ordreAConfirmer")}
                </button>
                <button type="button" className="btn btn--primaire" disabled>
                  <Icone nom="coche" />
                  {tl("convient")}
                </button>
              </p>
            ) : convient ? (
              <p className="volets__fait">
                <span className="volets__coche">
                  <Icone nom="coche" />
                  {tl("terminee")}
                </span>
                <button type="button" className="lien" disabled={declaration} onClick={() => void declarer(false)}>
                  {tl("reprendre")}
                </button>
                <Link className="btn btn--primaire" href={`/projet/${projet.id}/livre?etape=sortie`} scroll={false}>
                  {t("etapes.sortie")}
                  <Icone nom="fleche" />
                </Link>
              </p>
            ) : (
              <p className="volets__fait">
                <Bulle question={tl("ensuiteQuestion")}>
                  <span>{tl("ensuiteReponse")}</span>
                </Bulle>
                <button type="button" className="btn btn--primaire" disabled={declaration} aria-busy={declaration || undefined} onClick={() => void declarer(true)}>
                  <Icone nom="coche" />
                  {tl("convient")}
                </button>
              </p>
            )}
          </div>
        ) : null}

        {/* Le volet « Réglages » reste monté : il retrouve ses panneaux et son état (F11-AC92) */}
        {enPage ? (
          <div hidden={volet !== "reglages"}>
            <VoletReglages projet={projet} {...miseEnPage} apercu={source} onVoirApercu={() => changerDeVolet("apercu")} />
          </div>
        ) : null}
        {enPage && volet === "reglages" ? null : aide && avecAide ? (
          <AideEtape
            etape={etape === "relire" ? "relire" : "chemins"}
            aChoix={projet.aChoix}
            rang={rang}
            dejaVue={dejaVue}
            masquee={masquee}
            onCommencer={() => {
              setAide(false);
              setDejaVue(true);
            }}
          />
        ) : avecApercu ? (
          <div className={`livre-plan${ouverte ? " livre-plan--scene" : enPage ? " livre-plan--seul" : ""}${enPage ? " livre-plan--page" : ""} livre-plan--vue-${vue}`}>
            {ouverte ? (
              <div className="livre-plan__onglets" role="tablist" aria-label={tl("sceneEtLivre")}>
                <button type="button" role="tab" aria-selected={vue === "scene"} onClick={() => setVue("scene")}>
                  {tl("ongletScene", { ref: noms[ouverte.sceneId]?.split(" · ").pop() ?? "" })}
                </button>
                <button type="button" role="tab" aria-selected={vue === "livre"} onClick={() => setVue("livre")}>
                  {t("dansLeLivre")}
                </button>
              </div>
            ) : null}
            <div className="livre-plan__gauche">
              {ouverte ? (
                <PageScene
                  key={`${ouverte.sceneId}-${ouverte.jeton}`}
                  projet={projet}
                  plan={ouverte.plan}
                  sceneId={ouverte.sceneId}
                  {...ouverte.donnees}
                  ouvrirChoix={ouverte.choix}
                  aCote={{
                    onFermer: () => void fermer(),
                    panneau,
                    onModifie: modifie,
                    dessus: (
                      <>
                        {enPage ? (
                          <CePassage
                            key={ouverte.sceneId}
                            projetId={projet.id}
                            aChoix={projet.aChoix}
                            plan={ouverte.plan}
                            sceneId={ouverte.sceneId}
                            numero={numeros[ouverte.sceneId] ?? null}
                            page={source.charge?.apercu.pageDe[ouverte.sceneId] ?? null}
                            onFait={(f) => setDerniere({ ...f, jeton: nouveauJeton() })}
                          />
                        ) : null}
                        {ouverte.depuis.length ? (
                          <p className="a-cote__venu">
                            <button
                              type="button"
                              className="lien"
                              onClick={() => {
                                const precedente = ouverte.depuis[ouverte.depuis.length - 1];
                                void ouvrir(precedente, { depuis: ouverte.depuis.slice(0, -1) });
                              }}
                            >
                              <Icone nom="fleche-g" />
                              {tl("revenir", { nom: noms[ouverte.depuis[ouverte.depuis.length - 1]]?.split(" · ")[0] ?? tl("passagePrecedent") })}
                            </button>
                          </p>
                        ) : null}
                        {ouverte.point ? (
                          <ul className="points a-cote__point">
                            <CartePoint projetId={projet.id} point={ouverte.point} sansOuvrir sansChemins={etape !== "chemins"} />
                          </ul>
                        ) : null}
                      </>
                    ),
                  }}
                />
              ) : (
                fiche
              )}
              {chargement ? <p className="livre-plan__chargement" role="status">{tl("ouverture")}</p> : null}
            </div>
            <div className="livre-plan__droite">
              <div ref={setPanneau} className="livre-plan__panneau" />
              <Apercu
                source={source}
                limiteAuRecit={!enPage}
                modeParDefaut={enPage ? "double" : "agrandie"}
                choisie={ouverte?.sceneId ?? null}
                aller={aller}
                nommer={(id) => noms[id] ?? tl("cePassage")}
                peuRemplies={enPage}
                suggerer={
                  enPage && passages
                    ? {
                        ...passages,
                        placer: async (sceneId, apres) => {
                          const r = await deplacerPassage(projet.id, sceneId, { sorte: "apres", numero: apres });
                          if (!r.ok) return dire({ texte: r.erreur });
                          setDerniere({ texte: t("deplace", { avant: String(r.avant), apres: String(r.apres) }), annuler: () => annulerPlacement(projet.id, r.annuler), jeton: nouveauJeton() });
                        },
                      }
                    : undefined
                }
                consigne={
                  enPage ? (
                    <p className="apercu__consigne">
                      <Icone nom="main" />
                      {tl("consignePage")}
                    </p>
                  ) : null
                }
                bandeau={
                  enPage && derniere ? (
                    <div className="apercu__fait" role="status">
                      <Icone nom="coche" />
                      <span>{derniere.texte}</span>
                      <button
                        type="button"
                        className="btn btn--petit"
                        onClick={async () => {
                          const r = await derniere.annuler();
                          if (!r.ok) return dire({ texte: t("erreurs.annulationRatee") });
                          setDerniere(null);
                          routeur.refresh();
                        }}
                      >
                        {t("annuler")}
                      </button>
                    </div>
                  ) : null
                }
                onPassage={(id) => void ouvrir(id)}
                onRenvoi={(cible, depuis) => void ouvrir(cible, { depuis: [...(ouverte?.depuis ?? []), depuis] })}
                barre={
                  aParcourir.length ? (
                    // Le triangle prend la couleur du point le plus grave : ambre s'il n'y a qu'à confirmer (septembre sans alerte, F11-AC89)
                    <span className={`parcours${aParcourir.some((p) => p.gravite === "bloque") ? "" : " parcours--avert"}`} role="group" aria-label={tl("parcourir")}>
                      <span className="parcours__nom">
                        <Icone nom="alerte" />
                        {rangProbleme >= 0 ? tl("problemesRang", { rang: rangProbleme + 1, total: aParcourir.length }) : tl("problemes", { total: aParcourir.length })}
                      </span>
                      <button type="button" className="parcours__b" aria-label={tl("problemePrecedent")} onClick={() => parcourir(-1)}>
                        <Icone nom="chevron-haut" />
                      </button>
                      <button type="button" className="parcours__b" aria-label={tl("problemeSuivant")} onClick={() => parcourir(1)}>
                        <Icone nom="chevron-bas" />
                      </button>
                    </span>
                  ) : null
                }
              />
            </div>
          </div>
        ) : etape === "sortie" && imprimer ? (
          <EtapeImprimer projetId={projet.id} {...imprimer} />
        ) : (
          <EtapeFermee projet={projet} etape={etape} chemins={chemins} relire={relire} />
        )}
      </section>
    </OuvrirScene>
  );
}

type SceneOuverte = {
  sceneId: string;
  choix?: string;
  point?: PointAffiche;
  /** Les passages d'où l'on est venu en suivant des renvois : « Revenir au n° 3 » */
  depuis: string[];
  plan: Plan;
  donnees: DonneesDeLaScene;
  jeton: number;
};

/** Ouvrir une scène à côté de l'aperçu, depuis un point d'une fiche (F11-AC85). */
const OuvrirScene = createContext<((sceneId: string, choix?: string, point?: PointAffiche) => void) | null>(null);

// ——— Aide à l'ouverture de l'étape (F11-AC79) ———

/** Les questions de l'écran d'aide d'une étape, dans la langue de l'écran */
function questionsDeLAide(etape: "relire" | "chemins", t: ReturnType<typeof useTranslations<"livre">>): { question: string; reponse: ReactNode }[] {
  if (etape === "relire") {
    return [
      {
        question: t("aide.relire.faireQuestion"),
        reponse: (
          <>
            <p>{t("aide.relire.faireReponse")}</p>
            <ol className="aide-etape__taches">
              <li>{t("taches.ecrire")}</li>
              <li>{t("taches.graves")}</li>
              <li>{t("taches.confirmer")}</li>
              <li>{t("taches.lire")}</li>
            </ol>
          </>
        ),
      },
      { question: t("aide.relire.coquilleQuestion"), reponse: <p>{t("aide.relire.coquilleReponse")}</p> },
      { question: t("aide.relire.finirQuestion"), reponse: <p>{t("aide.relire.finirReponse")}</p> },
      { question: t("aide.relire.pdfQuestion"), reponse: <p>{t("aide.relire.pdfReponse")}</p> },
    ];
  }
  return [
    {
      question: t("aide.chemins.faireQuestion"),
      reponse: (
        <>
          <p>{t("aide.chemins.faireReponse")}</p>
          <ol className="aide-etape__taches">
            <li>{t("taches.departFins")}</li>
            <li>{t("taches.choix")}</li>
            <li>{t("taches.passages")}</li>
            <li>{t("aide.chemins.essai")}</li>
          </ol>
        </>
      ),
    },
    { question: t("aide.chemins.aucunQuestion"), reponse: <p>{t("aide.chemins.aucunReponse")}</p> },
    { question: t("aide.chemins.vouluQuestion"), reponse: <p>{t("aide.chemins.vouluReponse")}</p> },
    { question: t("aide.chemins.finirQuestion"), reponse: <p>{t("aide.chemins.finirReponse")}</p> },
  ];
}

function AideEtape({
  etape, aChoix, rang, dejaVue, masquee, onCommencer,
}: { etape: "relire" | "chemins"; aChoix: boolean; rang: number; dejaVue: boolean; masquee: boolean; onCommencer: () => void }) {
  const t = useTranslations("livre");
  const [, lancer] = useTransition();
  return (
    <EcranAide
      rang={t("aide.etape", { rang })}
      titre={t(`etapes.${etape}`)}
      dejaVue={dejaVue}
      masquee={masquee}
      onCommencer={() => {
        // L'aide ne revient pas avant la visite suivante de la destination Livre (F11.6, 14 octobre 2026)
        document.cookie = "aide-livre=vue; path=/; samesite=lax";
        onCommencer();
      }}
      onMasquer={(m) => lancer(() => reglerAide(`livre-${etape}`, m))}
      questions={questionsDeLAide(etape, t)}
      tutos={tutosDeLEcran(etape === "relire" ? "livre-relire" : "livre-chemins", { aChoix, deClasse: true })}
    />
  );
}

// ——— « Vérifier les chemins » ———

function FicheChemins({ projetId, chemins, fermee }: { projetId: string; chemins: CheminsAffiches; fermee: boolean }) {
  const t = useTranslations("livre");
  const tl = useTranslations("livre.livre");
  const { taches } = chemins;
  const [choisie, setChoisie] = useState<TacheAffichee["id"]>(() => (taches.find((t) => t.points.length) ?? taches[taches.length - 1]).id);
  const cour = taches.find((t) => t.id === choisie) ?? taches[0];
  const i = taches.indexOf(cour);
  const suivante = taches[i + 1];

  return (
    <section className="carnet-fiche carnet-fiche--decision controles" aria-labelledby="controles-t">
      <header>
        <Icone nom="chemins" />
        <h2 id="controles-t">{t("etapes.chemins")}</h2>
      </header>
      <div className="carnet-fiche__corps">
        <ol className="fil-taches" aria-label={tl("tachesDeLEtape")}>
          {taches.map((x, k) => (
            <li key={x.id}>
              <button type="button" className="fil__b" aria-current={x === cour ? "step" : undefined} onClick={() => setChoisie(x.id)}>
                <span className={`fil__n${x.faite ? " fil__n--faite" : ""}`} aria-hidden="true">
                  {x.faite ? <Icone nom="coche" /> : k + 1}
                </span>
                <span className="fil__nom">
                  {t(`taches.${cleDeTache(x.id)}`)}
                  {x.faite ? <span className="vh"> — {tl("faite")}</span> : null}
                </span>
                {x.points.length ? (
                  <span className={`compte compte--${x.avert ? "avert" : "bloque"}`}>
                    {x.points.length}
                    <span className="vh"> {x.avert ? tl("aConfirmer") : tl("aCorriger")}</span>
                  </span>
                ) : x.attente ? (
                  <span className="fil__marque" title={tl("enAttente")}>
                    <Icone nom="horloge" />
                    <span className="vh"> — {t("marques.attente")}</span>
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ol>

        <div className="tache-panneau" role="group" aria-labelledby="tache-t">
          <h3 className="vh" id="tache-t">
            {t(`taches.${cleDeTache(cour.id)}`)}
          </h3>
          {cour.id === "essai" ? (
            <Declaration projetId={projetId} chemins={chemins} />
          ) : (
            <>
              {cour.points.length ? (
                <ul className="points">
                  {cour.points.map((p) => (
                    <CartePoint key={p.cle} projetId={projetId} point={p} />
                  ))}
                </ul>
              ) : cour.attente ? (
                <p className="tache__aide">{tl("rienPourLInstant")}</p>
              ) : (
                <p className="tache__ok">
                  <Icone nom="coche" />
                  {cour.id === "passages" && cour.acceptes.length ? tl("toutConfirme") : t(`fait.${cleDeTache(cour.id)}`)}
                </p>
              )}
              {cour.acceptes.length ? <Acceptes projetId={projetId} points={cour.acceptes} /> : null}
            </>
          )}
        </div>

        {chemins.aSavoir.length ? (
          <details className="asavoir">
            <summary>
              <Icone nom="info" />{tl("aSavoir")} <span className="compte">{chemins.aSavoir.length}</span>
            </summary>
            <ul className="points">
              {chemins.aSavoir.map((p) => (
                <CartePoint key={p.cle} projetId={projetId} point={p} />
              ))}
            </ul>
          </details>
        ) : null}

        {chemins.finir ? (
          <p className="fiche-note">
            <Icone nom="horloge" />
            <span>{tl("finirChemins", { n: chemins.finir })}</span>
          </p>
        ) : null}

        <p className="tache__suite">
          {suivante ? (
            <button type="button" className="btn btn--petit" onClick={() => setChoisie(suivante.id)}>
              {t("continuer")}
              <Icone nom="fleche" />
            </button>
          ) : (
            <Link className={`controles__suite${fermee ? "" : " controles__suite--prete"}`} href={`/projet/${projetId}/livre?etape=page`} scroll={false}>
              {fermee ? <Icone nom="cadenas" /> : null}
              {tl("etapeSuivante", { nom: t("etapes.page") })}
              {fermee ? null : <Icone nom="fleche" />}
            </Link>
          )}
        </p>
      </div>
    </section>
  );
}

/** Un point : sa scène, sa phrase, et de quoi le traiter, sur une seule ligne. */
/**
 * Un point à traiter. Ses gestes tiennent sur une ligne ; « Voir dans les chemins », en signe des chemins au bout de la
 * ligne, n'est proposé qu'à « Vérifier les chemins » : chaque temps n'a que ses commandes (F11.6, révision de novembre 2026).
 */
function CartePoint({ projetId, point, sansOuvrir, sansChemins }: { projetId: string; point: PointAffiche; sansOuvrir?: boolean; sansChemins?: boolean }) {
  const t = useTranslations("livre");
  const tl = useTranslations("livre.livre");
  const dire = useMessage();
  const ouvrirACote = use(OuvrirScene);
  const [occupe, lancer] = useTransition();
  const accepter = () =>
    lancer(async () => {
      const r = await accepterAvertissement(projetId, point.cle);
      dire({ texte: r.ok ? (point.garderAinsi ? tl("noteImage") : tl("notePassage")) : r.erreur });
    });
  const fin = (sceneId: string) =>
    lancer(async () => {
      const r = await marquerFin(sceneId, true);
      dire({ texte: r.ok ? tl("estUneFin", { nom: point.ref ?? tl("laScene") }) : r.erreur });
    });
  return (
    <li className={`point point--${point.gravite}`}>
      {point.ref ? (
        <p className="point__scene">
          <span className="code">{point.ref}</span> {titreDuPoint(point, t)}
        </p>
      ) : null}
      <p className="point__quoi">{t(`points.${point.quoi.cle}`, point.quoi.valeurs)}</p>
      {point.suite ? <p className="point__suite">{t(`points.${point.suite.cle}`, point.suite.valeurs)}</p> : null}
      <p className="point__actions">
        {point.accepter ? (
          <button type="button" className="btn btn--petit" aria-busy={occupe || undefined} disabled={occupe} onClick={accepter}>
            <Icone nom="coche" />
            {point.garderAinsi ? tl("garderAinsi") : tl("cestVoulu")}
          </button>
        ) : null}
        {point.fin ? (
          <button type="button" className="btn btn--petit" aria-busy={occupe || undefined} disabled={occupe} onClick={() => fin(point.fin!)}>
            <Icone nom="fin" />
            {tl("marquerFin")}
          </button>
        ) : null}
        {sansOuvrir ? null : ouvrirACote && point.sceneId ? (
          <button type="button" className="lien" onClick={() => ouvrirACote(point.sceneId!, point.choix, point)}>
            {tl("ouvrirLaScene")}
          </button>
        ) : point.ouvrir ? (
          <Link className="lien" href={point.ouvrir}>
            {tl("ouvrirLaScene")}
          </Link>
        ) : null}
        {point.chemins && !sansChemins ? (
          <Link className="point__chemins" href={point.chemins} title={tl("voirChemins")} aria-label={tl("voirChemins")}>
            <Icone nom="chemins" />
          </Link>
        ) : null}
        {point.lien ? (
          <Link className="lien" href={point.lien.href}>
            {tl(point.lien.texte)}
          </Link>
        ) : null}
      </p>
    </li>
  );
}

/** Le titre d'un point : celui de sa scène, ou le nom de sa page de présentation dans la langue de l'écran. */
const titreDuPoint = (point: PointAffiche, t: ReturnType<typeof useTranslations<"livre">>): string => (point.page ? t(`pages.${point.page}`) : (point.titre ?? ""));

/** Les avertissements acceptés, repliés : ils restent consultables, et l'acceptation se retire. */
function Acceptes({ projetId, points }: { projetId: string; points: PointAffiche[] }) {
  const t = useTranslations("livre");
  const tl = useTranslations("livre.livre");
  const dire = useMessage();
  const [occupe, lancer] = useTransition();
  return (
    <details className="acceptes">
      <summary>
        {tl("acceptes", { n: points.length })}
      </summary>
      <ul>
        {points.map((p) => (
          <li key={p.cle}>
            <span>
              {p.ref ? <span className="code">{p.ref}</span> : null} {titreDuPoint(p, t)} — {t(`points.${p.quoi.cle}`, p.quoi.valeurs)}
            </span>
            <button
              type="button"
              className="lien"
              aria-busy={occupe || undefined}
              disabled={occupe}
              onClick={() =>
                lancer(async () => {
                  const r = await retirerAcceptation(projetId, p.cle);
                  dire({ texte: r.ok ? tl("deNouveauAConfirmer") : r.erreur });
                })
              }
            >
              {t("revoir")}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** « J'ai vérifié les chemins » : la dernière tâche, quand il ne reste rien (F11.6). */
function Declaration({ projetId, chemins }: { projetId: string; chemins: CheminsAffiches }) {
  const t = useTranslations("livre");
  const tl = useTranslations("livre.livre");
  const dire = useMessage();
  const [occupe, lancer] = useTransition();
  const declarer = (oui: boolean) =>
    lancer(async () => {
      const r = await declarerChemins(projetId, oui);
      if (!r.ok) dire({ texte: r.erreur });
    });
  return (
    <>
      <p className="tache__aide">{tl("lisezCommeUnLecteur")}</p>
      <p className="tache__cmd">
        <Link className="btn btn--petit" href={`/projet/${projetId}/lecture?de=livre`}>
          <Icone nom="livre" />
          {t("taches.essai")}
        </Link>
      </p>
      {chemins.terminee ? (
        <>
          <p className="tache__ok">
            <Icone nom="coche" />
            {tl("cheminsVerifies")}
          </p>
          <p className="tache__cmd">
            <button type="button" className="lien" disabled={occupe} onClick={() => declarer(false)}>
              {tl("revenirDeclaration")}
            </button>
          </p>
        </>
      ) : chemins.declaree ? (
        <>
          <p className="tache__aide">
            <Icone nom="horloge" />
            {tl("declare")}
          </p>
          <p className="tache__cmd">
            <button type="button" className="lien" disabled={occupe} onClick={() => declarer(false)}>
              {tl("revenirDeclaration")}
            </button>
          </p>
        </>
      ) : (
        <>
          <p className="tache__cmd">
            <button type="button" className="btn btn--primaire" disabled={!chemins.declarable || occupe} aria-busy={occupe || undefined} onClick={() => declarer(true)}>
              <Icone nom="coche" />
              {tl("jaiVerifie")}
            </button>
          </p>
          {/* Avec des scènes à finir, la ligne à l'horloge du pied de la fiche le dit déjà */}
          {chemins.declarable || chemins.finir ? null : <p className="tache__aide">{tl("possibleTaches")}</p>}
        </>
      )}
    </>
  );
}

// ——— « Relire » ———

/** « Relire » (F11.6) : quatre tâches, en colonne à côté de l'aperçu. */
function FicheRelire({
  projet, relire, pdfDeTravail, fermee, suivante,
}: {
  projet: { id: string; aChoix: boolean };
  relire: RelireAffiche;
  pdfDeTravail: PdfAffiche | null;
  fermee: boolean;
  suivante: "chemins" | "page";
}) {
  const t = useTranslations("livre");
  const tl = useTranslations("livre.livre");
  const { taches } = relire;
  const [choisie, setChoisie] = useState<TacheRelireAffichee["id"]>(() => (taches.find((t) => t.points.length) ?? (relire.finir ? taches[0] : taches[taches.length - 1])).id);
  const cour = taches.find((t) => t.id === choisie) ?? taches[0];
  const i = taches.indexOf(cour);
  const apres = taches[i + 1];
  return (
    <section className="carnet-fiche carnet-fiche--decision controles" aria-labelledby="relire-t">
      <header>
        <Icone nom="loupe" />
        <h2 id="relire-t">{t("etapes.relire")}</h2>
      </header>
      <div className="carnet-fiche__corps">
        <ol className="fil-taches" aria-label={tl("tachesDeLEtape")}>
          {taches.map((x, k) => (
            <li key={x.id}>
              <button type="button" className="fil__b" aria-current={x === cour ? "step" : undefined} onClick={() => setChoisie(x.id)}>
                <span className={`fil__n${x.faite ? " fil__n--faite" : ""}`} aria-hidden="true">
                  {x.faite ? <Icone nom="coche" /> : k + 1}
                </span>
                <span className="fil__nom">
                  {t(`taches.${x.id}`)}
                  {x.faite ? <span className="vh"> — {tl("faite")}</span> : null}
                </span>
                {x.id === "ecrire" && relire.finir ? (
                  <span className="fil__marque" title={tl("enAttente")}>
                    <Icone nom="horloge" />
                    <span className="vh"> — {t("marques.attente")}</span>
                  </span>
                ) : x.points.length ? (
                  <span className={`compte compte--${x.avert ? "avert" : "bloque"}`}>
                    {x.points.length}
                    <span className="vh"> {x.avert ? tl("aConfirmer") : tl("aCorriger")}</span>
                  </span>
                ) : x.attente ? (
                  <span className="fil__marque" title={tl("enAttente")}>
                    <Icone nom="horloge" />
                    <span className="vh"> — {t("marques.attente")}</span>
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ol>

        <div className="tache-panneau" role="group" aria-labelledby="tache-relire-t">
          <h3 className="vh" id="tache-relire-t">
            {t(`taches.${cour.id}`)}
          </h3>
          {cour.id === "ecrire" ? (
            relire.finir ? (
              <p className="tache__cmd">
                <span className="tache__chiffre">{tl.rich("scenesAFinir", { n: relire.finir, b: (m) => <b>{m}</b> })}</span>
                <Link className="btn btn--petit" href={`/projet/${projet.id}/suivi?livre=finir&direct=1`}>
                  {tl("voirSuivi")}
                </Link>
              </p>
            ) : (
              <p className="tache__ok">
                <Icone nom="coche" />
                {t("fait.ecrire")}
              </p>
            )
          ) : cour.id === "lire" ? (
            <LireEtCorriger projet={projet} relire={relire} pdfDeTravail={pdfDeTravail} />
          ) : (
            <>
              {cour.points.length ? (
                <ul className="points">
                  {cour.points.map((p) => (
                    <CartePoint key={p.cle} projetId={projet.id} point={p} sansChemins />
                  ))}
                </ul>
              ) : cour.attente ? (
                <p className="tache__aide">{tl("rienPourLInstant")}</p>
              ) : (
                <p className="tache__ok">
                  <Icone nom="coche" />
                  {cour.id === "confirmer" && cour.acceptes.length ? tl("toutConfirme") : t(`fait.${cour.id}`)}
                </p>
              )}
              {cour.acceptes.length ? <Acceptes projetId={projet.id} points={cour.acceptes} /> : null}
            </>
          )}
        </div>

        {relire.aSavoir.length ? (
          <details className="asavoir">
            <summary>
              <Icone nom="info" />{tl("aSavoir")} <span className="compte">{relire.aSavoir.length}</span>
            </summary>
            <ul className="points">
              {relire.aSavoir.map((p) => (
                <CartePoint key={p.cle} projetId={projet.id} point={p} sansChemins />
              ))}
            </ul>
          </details>
        ) : null}

        <p className="tache__suite">
          {apres ? (
            <button type="button" className="btn btn--petit" onClick={() => setChoisie(apres.id)}>
              {t("continuer")}
              <Icone nom="fleche" />
            </button>
          ) : suivante === "chemins" ? (
            <Link className="controles__suite controles__suite--prete" href={`/projet/${projet.id}/livre?etape=chemins`} scroll={false}>
              {tl("etapeSuivante", { nom: t("etapes.chemins") })}
              <Icone nom="fleche" />
            </Link>
          ) : (
            <Link className={`controles__suite${fermee ? "" : " controles__suite--prete"}`} href={`/projet/${projet.id}/livre?etape=page`} scroll={false}>
              {fermee ? <Icone nom="cadenas" /> : null}
              {tl("etapeSuivante", { nom: t("etapes.page") })}
              {fermee ? null : <Icone nom="fleche" />}
            </Link>
          )}
        </p>
      </div>
    </section>
  );
}

/** « Lire et corriger » : la lecture continue dans l'aperçu, le PDF de travail, puis « J'ai relu le livre » (F11-AC88). */
function LireEtCorriger({ projet, relire, pdfDeTravail }: { projet: { id: string; aChoix: boolean }; relire: RelireAffiche; pdfDeTravail: PdfAffiche | null }) {
  const tl = useTranslations("livre.livre");
  const dire = useMessage();
  const [occupe, lancer] = useTransition();
  const declarer = (oui: boolean) =>
    lancer(async () => {
      const r = await declarerRelu(projet.id, oui);
      if (!r.ok) dire({ texte: r.erreur });
    });
  return (
    <>
      <p className="tache__aide">{tl("lisezApercu")}</p>
      {projet.aChoix ? null : (
        <p className="tache__cmd">
          <Link className="lien" href={`/projet/${projet.id}/lecture?de=livre`}>
            {tl("lireCommeLecteur")}
          </Link>
        </p>
      )}
      <div className="declaration">
        {relire.terminee ? (
          <>
            <p className="tache__ok">
              <Icone nom="coche" />
              {tl("livreRelu")}
            </p>
            <p className="tache__cmd">
              <button type="button" className="lien" disabled={occupe} onClick={() => declarer(false)}>
                {tl("revenirDeclaration")}
              </button>
            </p>
          </>
        ) : relire.declaree ? (
          <>
            <p className="tache__aide">
              <Icone nom="horloge" />
              {tl("declare")}
            </p>
            <p className="tache__cmd">
              <button type="button" className="lien" disabled={occupe} onClick={() => declarer(false)}>
                {tl("revenirDeclaration")}
              </button>
            </p>
          </>
        ) : (
          <>
            <p className="tache__cmd">
              <button type="button" className="btn btn--primaire" disabled={!relire.declarable || occupe} aria-busy={occupe || undefined} onClick={() => declarer(true)}>
                <Icone nom="coche" />
                {tl("jaiRelu")}
              </button>
            </p>
            {relire.declarable ? null : (
              <p className="tache__aide">
                {relire.finir ? tl("possibleScenes") : tl("possibleTaches")}
              </p>
            )}
          </>
        )}
      </div>
      {/* Après la déclaration, qui reste en vue à 768 px : le PDF de travail est un moyen de relire, facultatif (révision de novembre 2026) */}
      <PdfDeTravail projetId={projet.id} dernier={pdfDeTravail} />
    </>
  );
}

/**
 * Un PDF du livre tel que l'écran le nomme : `etat`, « état du 13 novembre, 17 h 50 », en français ; avec
 * `etatDu`, l'heure de l'état, la date se dit dans la langue de l'écran (F16).
 */
export type PdfAffiche = { id: string; etat: string; pages: number; etatDu?: string };

/**
 * Le PDF de travail (F11.2), pour relire sur papier : composé sur le serveur en quelques
 * secondes, puis téléchargé. Seul le dernier est gardé.
 */
function PdfDeTravail({ projetId, dernier }: { projetId: string; dernier: PdfAffiche | null }) {
  const t = useTranslations("livre");
  const tl = useTranslations("livre.livre");
  const dateDuPdf = useDateDuPdf();
  const [pdf, setPdf] = useState(dernier);
  const [calcul, setCalcul] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  async function creer() {
    setCalcul(true);
    setErreur(null);
    try {
      const reponse = await fetch(`/livre/${projetId}/pdf`, { method: "POST" });
      const r = (await reponse.json()) as { ok: true; id: string; etat: string; etatDu?: string; pages: number; adresse: string } | { ok: false; erreur: string };
      if (!r.ok) {
        setErreur(r.erreur);
        return;
      }
      setPdf({ id: r.id, etat: r.etat, etatDu: r.etatDu, pages: r.pages });
      window.location.assign(r.adresse);
    } catch {
      setErreur(t("pdfRate"));
    } finally {
      setCalcul(false);
    }
  }
  return (
    <div className="pdf-travail">
      <h4 className="pdf-travail__titre">
        {tl("pdfDeTravail")}
        <Bulle question={tl("pdfQuestion")}>
          <span>{tl("pdfReponse")}</span>
        </Bulle>
      </h4>
      <p className="pdf-travail__cmd">
        <button type="button" className="btn" onClick={creer} disabled={calcul} aria-describedby={calcul ? "pdf-travail-etat" : undefined}>
          <Icone nom="papier" />
          {calcul ? t("creationPdf") : tl("creerPdfTravail")}
        </button>
        {pdf && !calcul ? (
          <a className="lien" href={`/livre/pdf/${pdf.id}`}>
            {tl("telechargerCeluiDu", { date: dateDuPdf(pdf) })}
          </a>
        ) : null}
      </p>
      <p id="pdf-travail-etat" className="pdf-travail__etat" role="status">
        {calcul ? t("quelquesSecondes") : erreur ?? ""}
      </p>
    </div>
  );
}

/** Une étape fermée dit pourquoi, et mène au temps où cela se traite (F11.6). */
function EtapeFermee({
  projet, etape, chemins, relire,
}: {
  projet: { id: string; aChoix: boolean };
  etape: EtapeLivre;
  chemins: CheminsAffiches | null;
  relire: RelireAffiche;
}) {
  const t = useTranslations("livre");
  const tf = useTranslations("livre.fermee");
  const nom = t(`etapes.${etape}`);
  const resteRelire = relire.taches.reduce((n, t) => n + t.points.length, 0);
  const reste = chemins
    ? [chemins.taches.reduce((n, t) => n + (t.avert ? 0 : t.points.length), 0), chemins.taches.reduce((n, t) => n + (t.avert ? t.points.length : 0), 0)]
    : [0, 0];
  return (
    <section className="porte" aria-labelledby="fermee-t">
      <p className="porte__cadenas">
        <Icone nom="cadenas" />
      </p>
      <h2 id="fermee-t" tabIndex={-1}>
        {tf("titre", { nom })}
      </h2>
      <p className="porte__phrase">{etape === "page" ? (projet.aChoix ? tf("pageChoix") : tf("page")) : tf("sortie")}</p>
      <ul className="porte__reste">
        <li>
          {tf.rich("ligne", {
            nom: t("etapes.relire"),
            reste: relire.terminee
              ? tf("terminee")
              : [
                  relire.finir ? tf("finir", { n: relire.finir }) : "",
                  resteRelire ? tf("points", { n: resteRelire }) : "",
                  !relire.finir && !resteRelire && !relire.declaree ? tf("relu") : "",
                ]
                  .filter(Boolean)
                  .join(" · ") || tf("enAttente"),
            lien: (m) => (
              <Link href={`/projet/${projet.id}/livre?etape=relire`} scroll={false}>
                {m}
              </Link>
            ),
          })}
        </li>
        {chemins ? (
          <li>
            {tf.rich("ligne", {
              nom: t("etapes.chemins"),
              reste: chemins.terminee
                ? tf("terminee")
                : [reste[0] ? tf("aCorriger", { n: reste[0] }) : "", reste[1] ? tf("aConfirmer", { n: reste[1] }) : "", !reste[0] && !reste[1] && !chemins.declaree && !chemins.finir ? tf("verifie") : ""]
                    .filter(Boolean)
                    .join(" · ") || tf("attenteEcriture"),
              lien: (m) => (
                <Link href={`/projet/${projet.id}/livre?etape=chemins`} scroll={false}>
                  {m}
                </Link>
              ),
            })}
          </li>
        ) : null}
      </ul>
      {relire.finir ? <p className="tache__aide">{t("livre.exclure")}</p> : null}
    </section>
  );
}
