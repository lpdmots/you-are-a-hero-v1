"use client";

import { ouvrirOffreDuPass } from "@/composants/OffreDuPass";
import stylesPass from "@/composants/OffreDuPass.module.css";
import {
  closestCenter, DndContext, DragOverlay, pointerWithin, useDroppable, type CollisionDetection, type DragEndEvent, type DragOverEvent,
} from "@dnd-kit/core";
import { arrayMove, rectSortingStrategy, SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BoutonDouble } from "@/composants/BoutonDouble";
import { ChoisirImage, type ChoixImage } from "@/composants/ChoisirImage";
import { Dialogue } from "@/composants/Dialogue";
import { Gommette } from "@/composants/Gommette";
import { DansLaTete } from "@/composants/DansLaTete";
import { Icone } from "@/composants/Icone";
import { TamponScene } from "@/composants/TamponScene";
import { ImageRepere } from "@/composants/ImageRepere";
import { AttenteDImage, useImagesALAjout } from "@/composants/ImagesALAjout";
import { Menu } from "@/composants/Menu";
import { useEnregistrement } from "@/composants/Enregistrement";
import { useMessage } from "@/composants/Messages";
import { Prise, useAnnoncesDuTirer, useCapteurs } from "@/composants/Tirer";
import {
  aCompleter, chercherScenes, couleurDeChapitre, departDe, ecritParLEnseignant, entreGuillemets, nomSceneDans, referenceScene, sansEleve, scenesDe,
  type Chapitre, type ElevePlan, type Manque, type Partie, type Plan as PlanDuRecit, type Supprime,
} from "@/domaine/recit";
import { cleDeLaRaisonDuReperage } from "@/domaine/illustration";
import {
  choisirRepere, creerChapitre, creerPartie, designerDepart, exclureDuLivre, placerChapitre, placerPartie, restaurer, supprimer, supprimerPourDeBon, viderLaCorbeille,
} from "../../actions-recit";
import { orienterLIa } from "../../actions-preparation";
import { AidePlan } from "./AidePlan";
import { AjoutChapitre } from "./AjoutChapitre";
import { PanneauIdeesDeParties, useAjouterDesParties, useIdeesDeParties } from "./IdeesDeParties";
import { AttribuerEleves, ChoisirDepart, Corbeille, ReglagesChapitre, ReglagesPartie } from "./Panneaux";
import { libelleQui } from "./QuiSenOccupe";
import { useConfirmerSuppression } from "./suppression";

export type ProjetDuPlan = {
  id: string; titre: string; deClasse: boolean; aChoix: boolean; classe: { id: string; nom: string } | null;
  /** La taille du livre gratuit, quand elle vaut pour ce projet : « 38 scènes sur 40 » (F14) */
  scenesGratuites?: number | null;
};

type Ouvert =
  | { sorte: "chapitre"; id: string; neuf: boolean }
  | { sorte: "partie"; id: string; neuf: boolean }
  | { sorte: "image"; pour: "chapitre" | "partie"; id: string; neuf: boolean }
  | { sorte: "attribuer"; id: string }
  | { sorte: "exclure"; id: string }
  | { sorte: "corbeille" }
  | { sorte: "depart" }
  | { sorte: "idees" }
  | null;

export const varsCouleur = (rang: number): CSSProperties => {
  const c = couleurDeChapitre(rang);
  return { "--dos": c.dos, "--bandeau": c.bandeau, "--teinte": c.teinte } as CSSProperties;
};

const cleDe = (id: string | number): string => String(id).slice(2);
const sorteDe = (id: string | number): string => String(id)[0];

/** Un chapitre se pose sur une carte, ou dans la partie qui les contient ; une partie, sur une partie. */
const collision: CollisionDetection = (args) => {
  const partie = sorteDe(args.active.id) === "p";
  const parmi = (sortes: string[]) => args.droppableContainers.filter((c) => sortes.includes(sorteDe(c.id)));
  if (partie) return closestCenter({ ...args, droppableContainers: parmi(["p"]) });
  const cartes = pointerWithin({ ...args, droppableContainers: parmi(["c"]) });
  if (cartes.length) return cartes;
  const zones = pointerWithin({ ...args, droppableContainers: parmi(["z"]) });
  if (zones.length) return zones;
  return closestCenter({ ...args, droppableContainers: parmi(["c"]) });
};

/** « Parties et chapitres » : le plan de l'histoire (F03.1). Le chapitre est le plan, le Suivi est le travail. */
export function Plan({
  projet, plan, eleves, aideMasquee, aideVue, orientation: orientationGardee,
}: {
  projet: ProjetDuPlan; plan: PlanDuRecit; eleves: ElevePlan[]; aideMasquee: boolean; aideVue: boolean;
  /** L'orientation de « Grandes étapes » : celle des idées de parties, dans les deux vues (F13.5) */
  orientation: string;
}) {
  const t = useTranslations("plan.plan");
  const tc = useTranslations("plan.commun");
  const ti = useTranslations("images.choisir");
  const tr = useTranslations("images.reperage");
  /** Pourquoi l'image ne se crée pas encore (pas de résumé), dans la langue de l'écran (`raisonDuReperage`) */
  const raisonDuReperageDite = (element: Parameters<typeof cleDeLaRaisonDuReperage>[0]) => {
    const cle = cleDeLaRaisonDuReperage(element);
    return cle ? tr(cle) : null;
  };
  const tq = useTranslations("plan.qui");
  const langue = useLocale();
  const dire = useMessage();
  /** « 2 chapitres sans scène », « pas de départ du livre » : ce qui manque au plan (`libelleManque`, dans la langue de l'écran) */
  const libelleDuManque = (m: Manque): string =>
    m.sorte === "sans-depart" ? t("manques.sansDepart") : t(`manques.${m.sorte === "sans-scene" ? "sansScene" : m.sorte === "sans-eleve" ? "sansEleve" : "elevesSansChapitre"}`, { n: m.nombre });
  const imagesALAjout = useImagesALAjout();
  const suppression = useConfirmerSuppression({ plan, eleves });
  const capteurs = useCapteurs();
  const tirer = useAnnoncesDuTirer();
  const [aide, setAide] = useState(!aideMasquee && !aideVue);
  const [vue, setVue] = useState(aideVue);
  const [ouvert, setOuvert] = useState<Ouvert>(null);
  const [demande, setDemande] = useState("");
  const [montree, setMontree] = useState<string | null>(null);
  const [attente, setAttente] = useState<string | null>(null);
  // L'ordre montré pendant et juste après un déplacement, jusqu'à ce que le plan enregistré revienne
  const [local, setLocal] = useState<{ base: PlanDuRecit; parties: Partie[] } | null>(null);
  const [tire, setTire] = useState<string | null>(null);
  const seulRefuse = useRef<string | null>(null);
  // « À compléter » : un même manque cliqué de nouveau passe à la carte suivante, puis revient à la première
  const dernierMontre = useRef<{ sorte: string; rang: number } | null>(null);

  // ——— Idées de parties (F13.5) : l'orientation gardée avec « Grandes étapes », les ensembles tenus ici ———
  const enregistrement = useEnregistrement();
  const [orientation, setOrientation] = useState(orientationGardee);
  const idees = useIdeesDeParties(projet.id, orientation, () => enregistrement.partir());
  // Les parties ajoutées viennent sous les yeux dès que le plan les montre
  const aMontrer = useRef<string | null>(null);
  const montrerPartie = () => {
    const titre = aMontrer.current ? document.getElementById(`partie-${aMontrer.current}`) : null;
    if (!titre) return;
    titre.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    aMontrer.current = null;
  };
  const ajoutIdees = useAjouterDesParties(projet.id, idees, (id) => {
    aMontrer.current = id;
    requestAnimationFrame(montrerPartie);
  });
  useEffect(montrerPartie, [plan]);

  const parties = local?.base === plan ? local.parties : plan.parties;
  const chapitres = parties.flatMap((p) => p.chapitres);
  const eleveDe = new Map(eleves.map((e) => [e.id, e]));
  const depart = departDe(plan);
  const manques = aCompleter(plan, { deClasse: projet.deClasse, aChoix: projet.aChoix, eleves });
  const nbScenes = scenesDe(plan).length;

  if (aide) {
    return (
      <AidePlan
        deClasse={projet.deClasse}
        aChoix={projet.aChoix}
        dejaVue={vue}
        masquee={aideMasquee}
        onCommencer={() => {
          setVue(true);
          setAide(false);
        }}
      />
    );
  }

  const nomDe = (id: string | number): string => {
    const cle = cleDe(id);
    if (sorteDe(id) === "p" || sorteDe(id) === "z") return tc("nomPartie", { titre: parties.find((p) => p.id === cle)?.titre ?? "" });
    return tc("nomChapitre", { titre: chapitres.find((c) => c.id === cle)?.titre ?? "" });
  };

  const lancer = async (cle: string, suite: () => Promise<void>) => {
    setAttente(cle);
    try {
      await suite();
    } finally {
      setAttente(null);
    }
  };

  // ——— Ajouter ———
  const ajouterPartie = () =>
    lancer("partie", async () => {
      const fait = await creerPartie(projet.id);
      if (!fait.ok) return dire({ texte: fait.erreur });
      setOuvert({ sorte: "partie", id: fait.partieId, neuf: true });
    });
  const ajouterChapitre = (partieId: string) =>
    lancer(`chapitre-${partieId}`, async () => {
      const fait = await creerChapitre(partieId);
      if (!fait.ok) return dire({ texte: fait.erreur });
      setOuvert({ sorte: "chapitre", id: fait.id, neuf: true });
    });

  /** Un chapitre proposé par l'IA et accepté, à la fin de sa partie (F13.5) : il vient sous les yeux, « Annuler » le met à la corbeille. */
  const ajouterChapitrePropose = async (partie: Partie, c: { titre: string; resume: string }, remettre: () => void): Promise<boolean> => {
    const fait = await creerChapitre(partie.id, c);
    if (!fait.ok) {
      dire({ texte: fait.erreur });
      return false;
    }
    // Son image, créée d'office d'après le résumé, remplacera le visuel par défaut (F10.1)
    imagesALAjout("chapitre", [fait.id]);
    dire({
      texte: t("chapitreAjoute", { titre: c.titre, nomPartie: partie.titre }),
      // Le chapitre va à la corbeille, et sa proposition retourne dans la série
      annuler: () => {
        void supprimer("chapitre", fait.id);
        remettre();
      },
    });
    setMontree(null);
    setTimeout(() => {
      setMontree(fait.id);
      document.getElementById(`chapitre-${fait.id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 120);
    return true;
  };

  // ——— Supprimer, restaurer (F03-AC22, F03-AC27) ———
  const supprimerElement = (sorte: "partie" | "chapitre", id: string, titre: string) =>
    suppression.demander(sorte, id, entreGuillemets(langue, titre), () => void retirerElement(sorte, id, titre));
  const retirerElement = async (sorte: "partie" | "chapitre", id: string, titre: string) => {
    const dedans = sorte === "partie" ? (parties.find((p) => p.id === id)?.chapitres ?? []) : chapitres.filter((c) => c.id === id);
    const emporteLeDepart = !!depart && dedans.some((c) => c.id === depart.chapitreId);
    const fait = await supprimer(sorte, id);
    if (!fait.ok) return dire({ texte: fait.erreur });
    dire({
      texte: tc(sorte === "partie" ? (emporteLeDepart ? "partieSupprimeeSansDepart" : "partieSupprimee") : emporteLeDepart ? "chapitreSupprimeSansDepart" : "chapitreSupprime", { titre }),
      annuler: () => void restaurer(sorte, id),
      autre: emporteLeDepart ? { libelle: tc("autreDepart"), faire: () => setOuvert({ sorte: "depart" }) } : undefined,
    });
  };
  const restaurerElement = (element: Supprime) =>
    lancer(element.id, async () => {
      const fait = await restaurer(element.sorte, element.id);
      if (!fait.ok) return dire({ texte: fait.erreur });
      dire({ texte: t(element.sorte === "chapitre" ? "restaureChapitre" : "restaureAutre", { nom: element.nom, eleves: fait.eleves }) });
    });

  // ——— Exclure du livre (F11.2) ———
  const reintegrer = async (c: Chapitre) => {
    const fait = await exclureDuLivre("chapitre", c.id, false);
    dire({ texte: fait.ok ? tc(fait.aLaSuite ? "chapitreReintegreALaSuite" : "chapitreReintegre", { titre: c.titre }) : fait.erreur });
  };
  const exclure = (c: Chapitre) =>
    lancer("exclure", async () => {
      const fait = await exclureDuLivre("chapitre", c.id, true);
      setOuvert(null);
      if (!fait.ok) return dire({ texte: fait.erreur });
      dire({ texte: tc("chapitreExclu", { titre: c.titre }), annuler: () => void exclureDuLivre("chapitre", c.id, false, true) });
    });

  // ——— Départ du livre (F03-AC40) ———
  const choisirDepart = async (sceneId: string) => {
    const fait = await designerDepart(projet.id, sceneId);
    if (!fait.ok) return dire({ texte: fait.erreur });
    setOuvert(null);
    const scene = scenesDe(plan).find((s) => s.id === sceneId);
    const nom = scene ? nomSceneDans(langue, scene) : t("cetteScene");
    dire({ texte: tc("estLeDepart", { nom }), annuler: () => void designerDepart(projet.id, fait.ancien?.id ?? null) });
  };

  // ——— Image de repérage (F10.1) ———
  const choisirImage = async (pour: "chapitre" | "partie", id: string, choix: ChoixImage): Promise<string | null> => {
    if ("locale" in choix) return tc("imageNonImportee");
    const fait = await choisirRepere(pour, id, choix);
    return fait.ok ? null : fait.erreur;
  };

  // ——— « À compléter » : un manque cliqué montre sa première carte, sans rien filtrer (F03-AC24) ———
  const montrer = (m: Manque) => {
    if (m.sorte === "sans-depart") return setOuvert({ sorte: "depart" });
    if (m.sorte === "eleves-sans-chapitre") return;
    const rang = dernierMontre.current?.sorte === m.sorte ? (dernierMontre.current.rang + 1) % m.chapitreIds.length : 0;
    dernierMontre.current = { sorte: m.sorte, rang };
    const id = m.chapitreIds[rang];
    setMontree(null);
    requestAnimationFrame(() => {
      setMontree(id);
      document.getElementById(`chapitre-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  // ——— Glisser-déposer (F03-AC34 à AC38) ———
  const partieDe = (liste: Partie[], chapitreId: string) => liste.find((p) => p.chapitres.some((c) => c.id === chapitreId));

  const surDeplacement = ({ active, over }: DragOverEvent) => {
    if (!over || sorteDe(active.id) !== "c") return;
    const id = cleDe(active.id);
    const source = partieDe(parties, id);
    const cible = sorteDe(over.id) === "c" ? partieDe(parties, cleDe(over.id)) : parties.find((p) => p.id === cleDe(over.id));
    if (!source || !cible || source.id === cible.id) return;
    // Le seul chapitre d'une partie n'en sort pas (F03-AC36)
    if (source.chapitres.length === 1) {
      seulRefuse.current = source.titre;
      return;
    }
    const chapitre = source.chapitres.find((c) => c.id === id)!;
    const rang = sorteDe(over.id) === "c" ? cible.chapitres.findIndex((c) => c.id === cleDe(over.id)) : cible.chapitres.length;
    setLocal({
      base: plan,
      parties: parties.map((p) =>
        p.id === source.id
          ? { ...p, chapitres: p.chapitres.filter((c) => c.id !== id) }
          : p.id === cible.id
            ? { ...p, chapitres: [...p.chapitres.slice(0, rang), { ...chapitre, partieId: cible.id }, ...p.chapitres.slice(rang)] }
            : p,
      ),
    });
  };

  const finDeplacement = ({ active, over }: DragEndEvent) => {
    setTire(null);
    const refuse = seulRefuse.current;
    seulRefuse.current = null;
    const id = cleDe(active.id);

    if (sorteDe(active.id) === "p") {
      const de = plan.parties.findIndex((p) => p.id === id);
      const vers = over ? plan.parties.findIndex((p) => p.id === cleDe(over.id)) : -1;
      if (de < 0 || vers < 0 || de === vers) return setLocal(null);
      const suite = arrayMove(plan.parties, de, vers);
      setLocal({ base: plan, parties: suite });
      const titre = plan.parties[de].titre;
      void placerPartie(id, vers).then((fait) => {
        if (!fait.ok) {
          setLocal(null);
          return dire({ texte: fait.erreur });
        }
        const apres = suite[vers + 1];
        dire({
          texte: apres ? t("partiePlaceeAvant", { titre, apres: apres.titre }) : t("partiePlaceeFin", { titre }),
          annuler: () => void placerPartie(id, de),
        });
      });
      return;
    }

    // Un chapitre : sa partie est celle où il se trouve à l'écran ; son rang, celui de la carte survolée
    let suite = parties;
    const ici = partieDe(suite, id);
    if (over && sorteDe(over.id) === "c" && ici?.chapitres.some((c) => c.id === cleDe(over.id))) {
      const de = ici.chapitres.findIndex((c) => c.id === id);
      const vers = ici.chapitres.findIndex((c) => c.id === cleDe(over.id));
      if (de !== vers) suite = suite.map((p) => (p.id === ici.id ? { ...p, chapitres: arrayMove(p.chapitres, de, vers) } : p));
    }
    const avant = partieDe(plan.parties, id);
    const maintenant = partieDe(suite, id);
    if (!avant || !maintenant) return setLocal(null);
    const rangAvant = avant.chapitres.findIndex((c) => c.id === id);
    const rang = maintenant.chapitres.findIndex((c) => c.id === id);
    if (avant.id === maintenant.id && rang === rangAvant) {
      setLocal(null);
      if (refuse) dire({ texte: t("seulChapitreReste", { nomPartie: refuse }) });
      return;
    }
    setLocal({ base: plan, parties: suite });
    const titre = maintenant.chapitres[rang].titre;
    void placerChapitre(id, maintenant.id, rang).then((fait) => {
      if (!fait.ok) {
        setLocal(null);
        return dire({ texte: fait.erreur });
      }
      const apres = maintenant.chapitres[rang + 1];
      dire({
        texte:
          avant.id !== maintenant.id
            ? t("chapitreDans", { titre, nomPartie: maintenant.titre })
            : apres
              ? t("chapitrePlaceAvant", { titre, apres: apres.titre })
              : t("chapitrePlaceFin", { titre, nomPartie: maintenant.titre }),
        annuler: () => void placerChapitre(id, avant.id, rangAvant),
      });
    });
  };

  const trouvees = demande.trim() ? chercherScenes(plan, demande) : null;
  const nbTrouvees = trouvees?.reduce((n, g) => n + g.scenes.length, 0) ?? 0;
  const chapitreOuvert = ouvert && "id" in ouvert ? chapitres.find((c) => c.id === ouvert.id) : undefined;
  const partieOuverte = ouvert && "id" in ouvert ? parties.find((p) => p.id === ouvert.id) : undefined;
  const chapitreTire = tire && sorteDe(tire) === "c" ? chapitres.find((c) => c.id === cleDe(tire)) : undefined;
  const partieTiree = tire && sorteDe(tire) === "p" ? parties.find((p) => p.id === cleDe(tire)) : undefined;

  return (
    <>
      {/* Plan vide : la bande n'a rien à dire, la feuille du plan vide porte le seul bouton ;
          « Aide » passe par la ligne du titre (DansLaTete) et reste visible */}
      <section className={`reste${parties.length === 0 ? " reste--vide" : ""}`} aria-label={t("lePlan")}>
        <div className="reste__texte">
          {parties.length === 0 ? null : (
          <p className="reste__titre">
            {t("compteParties", { n: parties.length })} · {t("compteChapitres", { n: chapitres.length })} ·{" "}
            {projet.scenesGratuites && nbScenes >= projet.scenesGratuites ? (
              // La taille du livre gratuit atteinte : l'ambre, et le pass à portée (F14-AC13)
              <>
                <span className={stylesPass.limite}>{t("scenesSurLimite", { n: nbScenes, limite: projet.scenesGratuites })}</span>
                {" · "}
                <button type="button" className="lien" onClick={() => ouvrirOffreDuPass(projet.id, "scenes", true)}>
                  {t("passDuLivre")}
                </button>
              </>
            ) : (
              <>
                {t("compteScenes", { n: nbScenes })}
                {projet.scenesGratuites ? (
                  // Le pass à portée avant la limite aussi : qui sait déjà qu'il écrira plus loin l'achète d'ici (F14-AC43)
                  <>
                    {` ${t("surLimite", { limite: projet.scenesGratuites })} · `}
                    <button type="button" className="lien" onClick={() => ouvrirOffreDuPass(projet.id, null, true)}>
                      {t("passDuLivre")}
                    </button>
                  </>
                ) : null}
              </>
            )}
          </p>
          )}
          {manques.length ? (
            <p className="reste__manques">
              <b>{t("aCompleter")}</b>
              {manques.map((m, i) => (
                <span key={m.sorte}>
                  {m.sorte === "eleves-sans-chapitre" ? (
                    <Link className="lien" href={`/projet/${projet.id}/suivi?vue=eleves`}>
                      {libelleDuManque(m)}
                    </Link>
                  ) : (
                    <button type="button" className="lien" onClick={() => montrer(m)}>
                      {libelleDuManque(m)}
                    </button>
                  )}
                  {i < manques.length - 1 ? (
                    <span className="reste__sep" aria-hidden="true">
                      {" ·"}
                    </span>
                  ) : null}
                </span>
              ))}
            </p>
          ) : null}
        </div>
        <div className="reste__actions">
          {nbScenes ? (
            <label className="recherche">
              <span className="vh">{t("rechercherToutLeLivre")}</span>
              <Icone nom="loupe" />
              <input type="search" placeholder={tc("rechercherScene")} value={demande} onChange={(e) => setDemande(e.target.value)} />
            </label>
          ) : null}
          {/* À droite du titre de la page, comme sur chaque onglet (F06.5, 8 novembre 2026) */}
          <DansLaTete>
            <button
              type="button"
              className="aide-bouton"
              title={t("aideQuestion")}
              onClick={() => {
                // Rouverte par « Aide », elle se referme par « Fermer l'aide »
                setVue(true);
                setAide(true);
              }}
            >
              <Icone nom="aide" />
              {t("aide")}
            </button>
          </DansLaTete>
          {parties.length ? (
            <BoutonDouble
              primaire
              libelle={t("ajouterPartie")}
              nomIa={t("ideesIa")}
              desactive={attente === "partie"}
              onMain={ajouterPartie}
              onIa={() => setOuvert({ sorte: "idees" })}
            />
          ) : null}
        </div>
      </section>

      {trouvees ? (
        nbTrouvees === 0 ? (
          <p className="aucun" aria-live="polite">
            {t("aucuneTrouvee", { demande: demande.trim() })}{" "}
            <button type="button" className="lien" onClick={() => setDemande("")}>
              {tc("effacerRecherche")}
            </button>
          </p>
        ) : (
          <section className="trouves" aria-live="polite" aria-label={t("trouvees")}>
            <p className="trouves__compte">
              <span>{t.rich("nombreTrouvees", { n: nbTrouvees, demande: demande.trim(), b: (m) => <b>{m}</b> })}</span>
              <button type="button" className="lien" onClick={() => setDemande("")}>
                {tc("effacerRecherche")}
              </button>
            </p>
            {trouvees.map(({ chapitre, scenes }) => (
              <div key={chapitre.id} className="trouves__chap" style={varsCouleur(chapitre.couleur)}>
                <h3>
                  <Link href={`/projet/${projet.id}/chapitre/${chapitre.id}`}>{chapitre.titre}</Link>
                  <span>{parties.find((p) => p.id === chapitre.partieId)?.titre}</span>
                </h3>
                <ul>
                  {scenes.map((s) => (
                    <li key={s.id} className="trouve trouve--etat">
                      <span className="fiche__ref">{referenceScene(s.reference)}</span>
                      <span className="trouve__titre">{s.titre ?? <span className="sans-consigne">{tc("sansTitre")}</span>}</span>
                      <TamponScene etat={s.etat} vide={s.texteVide} />
                      {projet.deClasse ? <span className="fiche__qui">{libelleQui(tq, s, chapitre, eleves)}</span> : null}
                      <span className="trouve__ouvrir" aria-hidden="true">
                        {tc("ouvrir")}
                        <Icone nom="fleche" />
                      </span>
                      <Link
                        className="trouve__cible"
                        href={`/projet/${projet.id}/scene/${s.id}`}
                        aria-label={s.titre ? tc("ouvrirSceneTitre", { ref: referenceScene(s.reference), titre: s.titre }) : tc("ouvrirScene", { ref: referenceScene(s.reference) })}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )
      ) : parties.length === 0 ? (
        <div className="vide-chap">
          <p>{t("vide")}</p>
          <BoutonDouble
            primaire
            libelle={t("ajouterPartie")}
            nomIa={t("ideesIa")}
            desactive={attente === "partie"}
            onMain={ajouterPartie}
            onIa={() => setOuvert({ sorte: "idees" })}
          />
        </div>
      ) : (
        <DndContext
          id="plan"
          sensors={capteurs}
          collisionDetection={collision}
          accessibility={{ announcements: tirer.annonces(nomDe), screenReaderInstructions: tirer.consignes }}
          onDragStart={({ active }) => {
            seulRefuse.current = null;
            setTire(String(active.id));
            setLocal({ base: plan, parties });
          }}
          onDragOver={surDeplacement}
          onDragEnd={finDeplacement}
          onDragCancel={() => {
            setTire(null);
            setLocal(null);
          }}
        >
          <SortableContext items={parties.map((p) => `p:${p.id}`)} strategy={verticalListSortingStrategy}>
            <div className="parties">
              {parties.map((p, i) => (
                <SectionPartie
                  key={p.id}
                  partie={p}
                  rang={i}
                  deClasse={projet.deClasse}
                  unique={parties.length === 1}
                  ajoutEnCours={attente === `chapitre-${p.id}`}
                  onAjouter={() => ajouterChapitre(p.id)}
                  onAjouterPropose={(c, remettre) => ajouterChapitrePropose(p, c, remettre)}
                  onReglages={() => setOuvert({ sorte: "partie", id: p.id, neuf: false })}
                  onSupprimer={() => void supprimerElement("partie", p.id, p.titre)}
                >
                  {p.chapitres.map((c) => (
                    <CarteChapitre
                      key={c.id}
                      projetId={projet.id}
                      chapitre={c}
                      deClasse={projet.deClasse}
                      eleves={c.attributions.flatMap((a) => (eleveDe.has(a.eleveId) ? [eleveDe.get(a.eleveId)!] : []))}
                      seul={p.chapitres.length === 1}
                      montree={montree === c.id}
                      onReglages={() => setOuvert({ sorte: "chapitre", id: c.id, neuf: false })}
                      onAttribuer={() => setOuvert({ sorte: "attribuer", id: c.id })}
                      onExclure={() => (c.horsLivre ? void reintegrer(c) : setOuvert({ sorte: "exclure", id: c.id }))}
                      onSupprimer={() => void supprimerElement("chapitre", c.id, c.titre)}
                    />
                  ))}
                </SectionPartie>
              ))}
            </div>
          </SortableContext>
          <DragOverlay>
            {chapitreTire ? (
              <div className="tiree">
                <Cahier chapitre={chapitreTire} deClasse={projet.deClasse} eleves={[]} />
              </div>
            ) : partieTiree ? (
              <div className="tiree" style={{ background: "var(--feuille)", padding: "10px 16px" }}>
                <b>{partieTiree.titre}</b>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      <p className="corbeille-lien">
        <button type="button" className="lien" onClick={() => setOuvert({ sorte: "corbeille" })}>
          <Icone nom="corbeille" />
          {plan.corbeille.length ? t("corbeilleAvec", { n: plan.corbeille.length }) : tc("corbeille")}
        </button>
      </p>

      {ouvert?.sorte === "chapitre" && chapitreOuvert ? (
        <ReglagesChapitre
          key={chapitreOuvert.id}
          chapitre={chapitreOuvert}
          neuf={ouvert.neuf}
          lisibleParLesEleves={projet.deClasse}
          entrer={`/projet/${projet.id}/chapitre/${chapitreOuvert.id}`}
          onImage={() => setOuvert({ sorte: "image", pour: "chapitre", id: chapitreOuvert.id, neuf: false })}
          onFermer={() => setOuvert(null)}
        />
      ) : null}
      {ouvert?.sorte === "partie" && partieOuverte ? (
        <ReglagesPartie
          key={partieOuverte.id}
          partie={partieOuverte}
          neuf={ouvert.neuf}
          onImage={() => setOuvert({ sorte: "image", pour: "partie", id: partieOuverte.id, neuf: false })}
          onFermer={() => setOuvert(null)}
        />
      ) : null}
      {ouvert?.sorte === "image" && (ouvert.pour === "chapitre" ? chapitreOuvert : partieOuverte) ? (
        <ChoisirImage
          projetId={projet.id}
          actuel={(ouvert.pour === "chapitre" ? chapitreOuvert : partieOuverte)!}
          pour={ti("pourLElement", { titre: (ouvert.pour === "chapitre" ? chapitreOuvert : partieOuverte)!.titre })}
          creer={{ sorte: ouvert.pour, id: ouvert.id, raison: raisonDuReperageDite(ouvert.pour === "chapitre" ? chapitreOuvert : partieOuverte) }}
          onChoisir={(choix) => choisirImage(ouvert.pour, ouvert.id, choix)}
          onFermer={() => setOuvert({ sorte: ouvert.pour, id: ouvert.id, neuf: false })}
        />
      ) : null}
      {ouvert?.sorte === "attribuer" && chapitreOuvert ? (
        <AttribuerEleves key={chapitreOuvert.id} chapitre={chapitreOuvert} plan={plan} eleves={eleves} classe={projet.classe} onFermer={() => setOuvert(null)} />
      ) : null}
      {ouvert?.sorte === "corbeille" ? (
        <Corbeille
          corbeille={plan.corbeille}
          attente={attente}
          onRestaurer={restaurerElement}
          onSupprimer={(x) =>
            lancer(x.id, async () => {
              const fait = await supprimerPourDeBon(x.sorte, x.id);
              dire({ texte: fait.ok ? t("supprimePourDeBon", { nom: x.nom }) : fait.erreur });
            })
          }
          onVider={() =>
            lancer("vider", async () => {
              const fait = await viderLaCorbeille(projet.id);
              dire({ texte: fait.ok ? tc("corbeilleVide") : fait.erreur });
            })
          }
          onFermer={() => setOuvert(null)}
        />
      ) : null}
      {ouvert?.sorte === "depart" ? <ChoisirDepart plan={plan} onChoisir={(id) => void choisirDepart(id)} onFermer={() => setOuvert(null)} /> : null}
      {ouvert?.sorte === "idees" ? (
        <PanneauIdeesDeParties
          idees={idees}
          orientation={orientation}
          onOrienter={(v) => {
            setOrientation(v);
            enregistrement.prevoir(() => orienterLIa(projet.id, "etapes", v), 700, "orientation");
          }}
          ajout={ajoutIdees.ajout}
          onAjouter={(choisis) =>
            void ajoutIdees.ajouter(choisis).then((fait) => {
              if (fait) setOuvert(null);
            })
          }
          onFermer={() => setOuvert(null)}
        />
      ) : null}
      {suppression.dialogue}
      {ouvert?.sorte === "exclure" && chapitreOuvert ? (
        <Dialogue
          titre={tc("exclureTitre", { titre: chapitreOuvert.titre })}
          onFermer={() => setOuvert(null)}
          boutons={
            <button type="button" className="btn btn--primaire" disabled={attente === "exclure"} aria-busy={attente === "exclure" || undefined} onClick={() => void exclure(chapitreOuvert)}>
              {tc("exclure")}
            </button>
          }
        >
          <ul className="dialogue__faits">
            <li>{t("exclureScenes", { n: chapitreOuvert.scenes.length })}</li>
            {projet.deClasse ? <li>{tc("exclureEleves")}</li> : null}
            <li>{tc("exclureRemettre")}</li>
          </ul>
        </Dialogue>
      ) : null}
    </>
  );
}

function SectionPartie({
  partie, rang, deClasse, unique, ajoutEnCours, onAjouter, onAjouterPropose, onReglages, onSupprimer, children,
}: {
  partie: Partie; rang: number; deClasse: boolean; unique: boolean; ajoutEnCours: boolean;
  onAjouter: () => void; onAjouterPropose: (c: { titre: string; resume: string }, remettre: () => void) => Promise<boolean>; onReglages: () => void; onSupprimer: () => void;
  children: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: `p:${partie.id}` });
  const { setNodeRef: poserZone, isOver: accueille } = useDroppable({ id: `z:${partie.id}` });
  const t = useTranslations("plan.plan");
  const tc = useTranslations("plan.commun");
  const nbScenes = partie.chapitres.reduce((n, c) => n + c.scenes.length, 0);
  const nbEleves = new Set(partie.chapitres.flatMap((c) => c.attributions.map((a) => a.eleveId))).size;
  const meta = [t("partieRang", { rang: rang + 1 }), t("compteChapitres", { n: partie.chapitres.length }), t("compteScenes", { n: nbScenes })];
  if (deClasse) meta.push(tc("compteEleves", { n: nbEleves }));
  return (
    <section
      ref={setNodeRef}
      className={`partie${isDragging ? " est-tiree" : ""}${accueille ? " accueille" : ""}`}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      aria-labelledby={`partie-${partie.id}`}
    >
      <header className={`partie__tete${unique ? "" : " se-tire"}`} {...(unique ? {} : listeners)}>
        {unique ? <span /> : <Prise nom={tc("nomPartie", { titre: partie.titre })} ref={setActivatorNodeRef} {...attributes} />}
        <div className="partie__vignette">
          <ImageRepere repere={partie} graine={partie.id} />
          <AttenteDImage id={partie.id} />
        </div>
        <div className="partie__titres">
          <h2 id={`partie-${partie.id}`}>{partie.titre}</h2>
          <p>{meta.join(" · ")}</p>
        </div>
        <Menu libelle={t("autresCommandesPartie", { titre: partie.titre })} discret>
          {(fermer) => (
            <>
              <button type="button" onClick={() => { fermer(); onReglages(); }}>
                {tc("reglages")}
              </button>
              <button type="button" onClick={() => { fermer(); onSupprimer(); }}>
                {tc("supprimer")}
              </button>
            </>
          )}
        </Menu>
      </header>
      <SortableContext items={partie.chapitres.map((c) => `c:${c.id}`)} strategy={rectSortingStrategy}>
        <ul className="cahiers" ref={poserZone}>
          {children}
          <AjoutChapitre partie={partie} enCours={ajoutEnCours} onAjouter={onAjouter} onAjouterPropose={onAjouterPropose} />
        </ul>
      </SortableContext>
    </section>
  );
}

function CarteChapitre({
  projetId, chapitre, deClasse, eleves, seul, montree, onReglages, onAttribuer, onExclure, onSupprimer,
}: {
  projetId: string; chapitre: Chapitre; deClasse: boolean; eleves: ElevePlan[]; seul: boolean; montree: boolean;
  onReglages: () => void; onAttribuer: () => void; onExclure: () => void; onSupprimer: () => void;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: `c:${chapitre.id}` });
  const tc = useTranslations("plan.commun");
  return (
    <li ref={setNodeRef} id={`chapitre-${chapitre.id}`} className={isDragging ? "est-tiree" : undefined} style={{ transform: CSS.Translate.toString(transform), transition }} {...listeners}>
      <Cahier
        chapitre={chapitre}
        deClasse={deClasse}
        eleves={eleves}
        montree={montree}
        lien={`/projet/${projetId}/chapitre/${chapitre.id}`}
        prise={<Prise nom={tc("nomChapitre", { titre: chapitre.titre })} ref={setActivatorNodeRef} {...attributes} />}
        menu={
          <Menu libelle={tc("autresCommandesChapitre", { titre: chapitre.titre })} agauche>
            {(fermer) => (
              <>
                <button type="button" onClick={() => { fermer(); onReglages(); }}>
                  {tc("reglages")}
                </button>
                {deClasse ? (
                  <button type="button" onClick={() => { fermer(); onAttribuer(); }}>
                    {tc("attribuer")}
                  </button>
                ) : null}
                <button type="button" onClick={() => { fermer(); onExclure(); }}>
                  {chapitre.horsLivre ? tc("reintegrer") : tc("exclure")}
                </button>
                <hr />
                <button type="button" disabled={seul} onClick={() => { fermer(); onSupprimer(); }}>
                  {tc("supprimer")}
                </button>
                {seul ? <p className="menu__note">{tc("seulChapitre")}</p> : null}
              </>
            )}
          </Menu>
        }
      />
    </li>
  );
}

/**
 * Où en est un chapitre, sous le titre de sa carte, avec les mots du Suivi : les jalons après
 * le nombre de scènes, puis, s'il y en a, ce qui attend l'adulte (décidé le 6 octobre 2026).
 */
function LigneDesEtats({ scenes }: { scenes: Chapitre["scenes"] }) {
  const tc = useTranslations("plan.commun");
  const compte = (etat: string) => scenes.filter((s) => s.etat === etat).length;
  const [validees, pretes, aValider, aReprendre] = [compte("valide"), compte("prete"), compte("valider"), compte("reprendre")];
  const attend = [aValider ? tc("aValider", { n: aValider }) : null, aReprendre ? tc("aReprendre", { n: aReprendre }) : null].filter(Boolean);
  return (
    <>
      <p className="cahier__ligne cahier__ligne--compte">
        <span>
          {tc("compteScenes", { n: scenes.length })}
          {validees ? <span className="cahier__jalon"> · {tc("validees", { n: validees })}</span> : null}
          {pretes ? <span className="cahier__jalon"> · {tc("pretes", { n: pretes })}</span> : null}
        </span>
      </p>
      {attend.length ? <p className="cahier__ligne cahier__ligne--attend">{attend.join(" · ")}</p> : null}
    </>
  );
}

/**
 * La carte-cahier d'un chapitre : toute la carte entre dans le chapitre, l'action la plus fréquente
 * (F03-AC21 ; un essai du 18 octobre 2026, où la carte ouvrait les réglages, est revenu en arrière
 * le 19 à la demande du porteur). Les réglages s'ouvrent par le menu à trois points.
 */
export function Cahier({
  chapitre, deClasse, eleves, montree, lien, prise, menu,
}: {
  chapitre: Chapitre; deClasse: boolean; eleves: ElevePlan[]; montree?: boolean; lien?: string; prise?: React.ReactNode; menu?: React.ReactNode;
}) {
  const t = useTranslations("plan.plan");
  const tc = useTranslations("plan.commun");
  // Un chapitre que l'enseignant écrit seul n'attend pas d'élève (F03.1)
  const manques = [chapitre.scenes.length === 0 ? t("aucuneScene") : null, deClasse && sansEleve(chapitre) ? t("aucunEleve") : null].filter(Boolean);
  return (
    <article className={`cahier${lien ? " cahier--ouvrable se-tire" : ""}${montree ? " est-montree" : ""}`} style={varsCouleur(chapitre.couleur)}>
      {lien ? <Link className="cahier__cible" href={lien} aria-label={tc("ouvrirTitre", { titre: chapitre.titre })} draggable={false} /> : null}
      {/* Le repère de prise sur l'image, en haut à gauche ; le menu au pied, à gauche, en face d'« Ouvrir » */}
      {prise}
      <div className="cahier__couv">
        <div className="cahier__vignette">
          <ImageRepere repere={chapitre} graine={chapitre.id} />
          <AttenteDImage id={chapitre.id} />
        </div>
        <div className="etiquette">
          <h3>{chapitre.titre}</h3>
        </div>
        <div className="cahier__couv-bas" />
      </div>
      <div className="cahier__pied">
        {chapitre.scenes.length ? <LigneDesEtats scenes={chapitre.scenes} /> : null}
        {deClasse && ecritParLEnseignant(chapitre) && !eleves.length ? <p className="cahier__ligne">{t("vousLEcrivez")}</p> : null}
        {eleves.length ? (
          <p className="cahier__ligne">
            <span className="gommettes">
              {eleves.slice(0, 6).map((e) => (
                <Gommette key={e.id} prenom={e.prenom} couleur={e.couleur} taille="s" />
              ))}
            </span>
            {tc("compteEleves", { n: eleves.length })}
          </p>
        ) : null}
        {manques.length ? (
          <p className="manque">
            <Icone nom="vide" />
            {manques.join(" · ")}
          </p>
        ) : null}
        {chapitre.horsLivre ? (
          <p className="cahier__ligne">
            <span className="repere">{tc("horsDuLivre")}</span>
          </p>
        ) : null}
        <div className="cahier__actions">
          {menu}
          <span className="cahier__ouvrir" aria-hidden="true">
            {tc("ouvrir")}
            <Icone nom="fleche" />
          </span>
        </div>
      </div>
    </article>
  );
}
