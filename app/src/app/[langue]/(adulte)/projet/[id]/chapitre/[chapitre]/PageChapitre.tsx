"use client";

import { ouvrirOffreDuPass } from "@/composants/OffreDuPass";
import { closestCenter, DndContext, DragOverlay, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove, rectSortingStrategy, SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Bulle } from "@/composants/Bulle";
import { ChoisirImage, type ChoixImage } from "@/composants/ChoisirImage";
import { AideDesChemins, Chemins } from "@/composants/Chemins";
import type { Construire } from "@/composants/chemins/Construire";
import { Dialogue } from "@/composants/Dialogue";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { TamponScene } from "@/composants/TamponScene";
import { SuiviDesImages } from "@/composants/ImagesALAjout";
import { ImageRepere } from "@/composants/ImageRepere";
import { Menu } from "@/composants/Menu";
import { useMessage } from "@/composants/Messages";
import { Prise, useAnnoncesDuTirer, useCapteurs } from "@/composants/Tirer";
import { cheminsDuPlan } from "@/domaine/chemins";
import { cleDeLaRaisonDuReperage } from "@/domaine/illustration";
import { nomPourEleves } from "@/domaine/eleves";
import { chapitresDe, departDe, ecritParLEnseignant, entreGuillemets, nomSceneDans, referenceScene, type ElevePlan, type Plan, type Scene } from "@/domaine/recit";
import { cle } from "@/domaine/texte";
import {
  ajouterBlocDepuisLeSchema, ajouterSceneDepuisLeSchema, annulerAjoutDuSchema, annulerBlocDuSchema, cacherChoixDuSchema, lireChoixDuSchema, modifierChoixDuSchema, proposerLiaisonDuSchema,
  reglerLeBloc, relierChoixDuSchema, relierDepuisLeSchema, remettreChoixDuSchema, remettreLiaisonDuSchema, retirerLiaisonDuSchema, supprimerChoixDuSchema,
} from "../../../actions-chemins";
import { chercherDestinations, creerSceneDepuisChoix, fixerPourLiaison, libererNumero, numeroDeLaScene, relireNumeros } from "../../../actions-texte";
import { numerosDuPlan } from "@/domaine/numeros";
import { scenesDe } from "@/domaine/recit";
import type { ServicesDuChoix } from "@/composants/chemins/Choix";
import { useAidesIa } from "@/composants/AidesIa";
import type { ReglagesBloc } from "@/domaine/bloc-de-scenes";
import { leChoixTraduit, supprimeDitTraduit } from "@/domaine/copie";
import { choisirRepere, creerScene, exclureDuLivre, placerScene, reglerScene, restaurer, supprimer } from "../../../actions-recit";
import { useCommandesScene } from "../../_plan/commandes";
import { useConfirmerSuppression } from "../../_plan/suppression";
import { AttribuerEleves, ChoisirDepart, ReglagesChapitre } from "../../_plan/Panneaux";
import { QuiSenOccupe } from "../../_plan/QuiSenOccupe";
import { varsCouleur, type ProjetDuPlan } from "../../_plan/Plan";

type Ouvert = "reglages" | "image" | "attribuer" | "exclure" | "depart" | null;

/**
 * La page d'un chapitre (F03.1) : quelles scènes existent, dans quel ordre. Le chapitre
 * est le plan, le Suivi est le travail : ni filtres d'état ni sélection ici.
 */
export function PageChapitre({
  projet, plan, chapitreId, eleves, vue = "scenes", designee, venuDuLivre, reglagesBloc, blocAuDepart,
}: {
  projet: ProjetDuPlan; plan: Plan; chapitreId: string; eleves: ElevePlan[];
  /** Deux vues du même chapitre, en récit à choix : ses cartes, ou ses chemins (F03-AC18) */
  vue?: "scenes" | "chemins";
  /** La scène où mène le choix qu'on vient de suivre depuis un autre chapitre (F03-AC25) */
  designee?: string;
  /** Arrivé par « Voir dans les chemins », depuis un point du Livre : on y revient (F09.2) */
  venuDuLivre?: boolean;
  /** Les deux réglages du bloc de scènes, gardés avec le compte (F13.7) */
  reglagesBloc: ReglagesBloc;
  /** Arrivé d'un chapitre vide par « ✦ Construire avec l'IA » : le panneau du bloc s'ouvre d'office */
  blocAuDepart?: boolean;
}) {
  const aides = useAidesIa();
  const t = useTranslations("plan.chapitre");
  const tc = useTranslations("plan.commun");
  const ti = useTranslations("images.choisir");
  const tr = useTranslations("images.reperage");
  /** Pourquoi l'image ne se crée pas encore (pas de résumé), dans la langue de l'écran (`raisonDuReperage`) */
  const raisonDuReperageDite = (element: Parameters<typeof cleDeLaRaisonDuReperage>[0]) => {
    const cle = cleDeLaRaisonDuReperage(element);
    return cle ? tr(cle) : null;
  };
  const langue = useLocale();
  const nomScene = (s: { reference: number; titre: string | null }) => nomSceneDans(langue, s);
  const tcopie = useTranslations("copie");
  /** « Le choix « Traverser » mène à S004 », « La suite mène à S004 » */
  const meneA = (l: { libelle: string }, scene: string) => t("meneA", { leChoix: leChoixTraduit(l, tcopie), scene });
  const supprimeDit = (l: { libelle: string }) => supprimeDitTraduit(l, tcopie);
  const tirer = useAnnoncesDuTirer();
  const dire = useMessage();
  const routeur = useRouter();
  const capteurs = useCapteurs();
  const [ouvert, setOuvert] = useState<Ouvert>(null);
  const [attente, setAttente] = useState<string | null>(null);
  const [demande, setDemande] = useState("");
  const [montree, setMontree] = useState<string | null>(null);
  // Une scène ajoutée vient sous les yeux dès que sa carte existe (révision de novembre 2026)
  const aAmener = useRef<string | null>(null);
  useEffect(() => {
    if (!aAmener.current) return;
    const carte = document.querySelector(".fiche.est-montree");
    if (!carte) return;
    carte.scrollIntoView({ behavior: "smooth", block: "center" });
    aAmener.current = null;
  });
  const [local, setLocal] = useState<{ base: Plan; scenes: Scene[] } | null>(null);
  const [tiree, setTiree] = useState<string | null>(null);
  const commandes = useCommandesScene({ projetId: projet.id, plan, eleves, onChoisirDepart: () => setOuvert("depart") });
  // Les chemins ne se recalculent pas à chaque geste : le schéma se redessinerait
  const chemins = useMemo(() => (vue === "chemins" ? cheminsDuPlan(plan, chapitreId, projet.id, eleves, langue) : null), [vue, plan, chapitreId, projet.id, eleves, langue]);

  const chapitre = chapitresDe(plan).find((c) => c.id === chapitreId)!;
  const partie = plan.parties.find((p) => p.id === chapitre.partieId)!;
  const scenes = local?.base === plan ? local.scenes : chapitre.scenes;
  const depart = departDe(plan);
  const attribues = chapitre.attributions.flatMap((a) => {
    const eleve = eleves.find((e) => e.id === a.eleveId);
    return eleve ? [{ eleve, profil: a.profil }] : [];
  });
  const seul = partie.chapitres.length === 1;
  const filtre = cle(demande);
  const montrees = filtre ? scenes.filter((s) => cle(`${referenceScene(s.reference)} ${s.titre ?? ""}`).includes(filtre)) : scenes;

  // « Chemins » s'ouvre en premier dans un chapitre à choix : son adresse est celle du chapitre (F03.1, « Chemins en atelier »)
  const adresse = (v: "scenes" | "chemins") => `/projet/${projet.id}/chapitre/${chapitre.id}${v === "scenes" && projet.aChoix ? "?vue=scenes" : ""}`;

  const ajouter = async () => {
    setAttente("scene");
    const fait = await creerScene(chapitre.id);
    setAttente(null);
    // La limite gratuite atteinte : le dialogue du pass dit ce qui se passe et la suite (F14-AC13)
    if (!fait.ok && fait.limite) return ouvrirOffreDuPass(projet.id, fait.limite);
    if (!fait.ok) return dire({ texte: fait.erreur });
    setDemande("");
    setMontree(fait.id);
    aAmener.current = fait.id;
    // La première scène d'un chapitre à choix arrive dans « Chemins », qui s'ouvre en premier : on y clique sa carte
    if (vue === "chemins") return dire({ texte: t("ajouteeChemins", { ref: referenceScene(fait.reference) }) });
    // « Ouvrir » dans le message : la carte est en bas de la grille, la page de la scène donne son titre (révision de novembre 2026)
    dire({
      texte: t("ajouteeFin", { ref: referenceScene(fait.reference) }),
      autre: { libelle: tc("ouvrir"), faire: () => routeur.push(`/projet/${projet.id}/scene/${fait.id}`) },
    });
  };

  // ——— Modifier un choix depuis « Chemins » (F03-AC70 à AC75) : le livre autour du chapitre, tel que la copie le lit ———
  const livre = useMemo<ServicesDuChoix["livre"] | null>(
    () =>
      vue === "chemins" && projet.aChoix
        ? {
            aChoix: true,
            numeros: Object.fromEntries(numerosDuPlan(plan).de),
            scenes: plan.parties.flatMap((p) =>
              p.chapitres.flatMap((c) =>
                c.scenes.map((s) => ({ id: s.id, reference: s.reference, titre: s.titre, chapitreId: c.id, chapitre: c.titre, partie: p.titre, vide: s.texteVide, consigne: s.consigne })),
              ),
            ),
            ailleurs: {},
            chapitres: plan.parties.flatMap((p) => p.chapitres.map((c) => ({ id: c.id, titre: c.titre, partie: p.titre }))),
            fixes: Object.fromEntries(scenesDe(plan).flatMap((s) => (s.numeroFixe ? [[s.id, s.numeroFixe]] : []))),
            depart: plan.departSceneId,
          }
        : null,
    [vue, projet.aChoix, plan],
  );
  const nomDe = (sceneId: string | null): string => {
    const s = scenesDe(plan).find((x) => x.id === sceneId);
    return s ? nomScene(s) : t("laScene");
  };
  const defaire = (annulation: Promise<{ ok: true } | { ok: false; erreur: string }>) => void annulation.then((defait) => defait.ok || dire({ texte: defait.erreur }));
  const choixDuSchema: ServicesDuChoix | undefined = livre
    ? {
        projetId: projet.id,
        chapitreId: chapitre.id,
        livre,
        // Ce que les réglages d'un choix demandent au serveur, comme dans la copie
        services: {
          chercher: (demande) => chercherDestinations(projet.id, demande),
          creerScene: async (chapitreIci, titreScene, consigneScene) => {
            const fait = await creerSceneDepuisChoix(chapitreIci, titreScene, consigneScene);
            // La limite gratuite atteinte : la fiche dit que rien n'est créé, le dialogue dit la suite (F14-AC13)
            if (!fait.ok && fait.limite) ouvrirOffreDuPass(projet.id, fait.limite);
            return fait;
          },
          supprimerScene: async (id) => {
            const reponse = await supprimer("scene", id);
            return reponse.ok ? { ok: true } : { ok: false, erreur: reponse.erreur };
          },
          relireNumeros: async () => (await relireNumeros(projet.id)).numeros,
          numeroDe: (id) => numeroDeLaScene(id),
          fixerNumero: (id, n) => fixerPourLiaison(id, n),
          libererNumero: (id) => libererNumero(id),
        },
        lire: (sceneId, lienId) => lireChoixDuSchema(sceneId, lienId),
        modifier: (sceneId, bloc) => modifierChoixDuSchema(sceneId, bloc),
        // Chaque geste qui fait partir le choix se dit en une phrase, avec « Annuler », qui le rend à sa place (F03-AC74)
        supprimer: async (sceneId, bloc) => {
          const fait = await supprimerChoixDuSchema(sceneId, bloc.id, true);
          if (!fait.ok) {
            dire({ texte: fait.erreur });
            return fait;
          }
          dire({ texte: supprimeDit(bloc), annuler: () => defaire(remettreChoixDuSchema(sceneId, fait.bloc, fait.place)) });
          return { ok: true };
        },
        cacher: async (sceneId, bloc, cible) => {
          const fait = await cacherChoixDuSchema(sceneId, bloc.id, cible);
          if (!fait.ok) {
            dire({ texte: fait.erreur });
            return fait;
          }
          dire({
            // Court : le message passe sur le bas du schéma
            texte: t("devientCache", { scene: nomDe(cible), numero: fait.numero ? String(fait.numero) : "…" }),
            annuler: () => defaire(remettreChoixDuSchema(sceneId, fait.bloc, fait.place, fait.liaison)),
          });
          return { ok: true };
        },
        proposer: async (sceneId, liaison, libelle) => {
          const fait = await proposerLiaisonDuSchema(sceneId, liaison.id, libelle);
          if (!fait.ok) {
            dire({ texte: fait.erreur });
            return fait;
          }
          dire({ texte: t("devenuPhrase"), annuler: () => defaire(remettreLiaisonDuSchema(sceneId, fait.liaison, fait.choix)) });
          return { ok: true };
        },
        retirerLiaison: async (sceneId, liaison) => {
          const fait = await retirerLiaisonDuSchema(sceneId, liaison.id);
          if (!fait.ok) {
            dire({ texte: fait.erreur });
            return fait;
          }
          // La scène garde son numéro : une énigme peut rester dans un texte (F11-AC98)
          const fixe = liaison.cible ? livre.fixes[liaison.cible] : undefined;
          dire({
            texte: fixe ? t("cacheRetireFixe", { scene: nomDe(liaison.cible), numero: String(fixe) }) : t("cacheRetire"),
            annuler: () => defaire(remettreLiaisonDuSchema(sceneId, fait.liaison)),
          });
          return { ok: true };
        },
      }
    : undefined;

  // ——— Construire dans « Chemins » (F03.1) : chaque geste est enregistré aussitôt, et se dit en une phrase ———
  const construire: Construire | undefined = !projet.aChoix
    ? undefined
    : {
        deClasse: projet.deClasse,
        ajouterScene: async (de, libelle, titre) => {
          const fait = await ajouterSceneDepuisLeSchema(chapitre.id, de, libelle, titre);
          if (!fait.ok && fait.limite) ouvrirOffreDuPass(projet.id, fait.limite);
          if (!fait.ok) return fait;
          dire({ texte: t("ajoutee", { scene: nomScene(fait.scene) }), annuler: () => void annulerAjoutDuSchema([fait.choix], [fait.scene.id]).then((defait) => defait.ok || dire({ texte: defait.erreur })) });
          return { ok: true };
        },
        relier: async (de, vers, libelle) => {
          const fait = await relierDepuisLeSchema(chapitre.id, de, vers, libelle);
          if (!fait.ok) return fait;
          const cible = chapitre.scenes.find((s) => s.id === vers);
          dire({
            texte: meneA({ libelle }, cible ? nomScene(cible) : t("laSceneDansUnePhrase")),
            annuler: () => void annulerAjoutDuSchema([fait.choix], []).then((defait) => defait.ok || dire({ texte: defait.erreur })),
          });
          return { ok: true };
        },
        reglerScene: (sceneId, valeurs) => reglerScene(sceneId, valeurs),
        // L'onglet d'un choix « Sans destination », tiré jusqu'à une scène : sans bulle, sa phrase existe (F03-AC67)
        relierChoix: async (lien, vers) => {
          const fait = await relierChoixDuSchema(lien.de, lien.id, vers);
          if (!fait.ok) {
            dire({ texte: fait.erreur });
            return fait;
          }
          const cible = chapitre.scenes.find((s) => s.id === vers);
          dire({
            texte: meneA(lien, cible ? nomScene(cible) : t("laSceneDansUnePhrase")),
            annuler: () => void relierChoixDuSchema(lien.de, lien.id, null).then((defait) => defait.ok || dire({ texte: defait.erreur })),
          });
          return { ok: true };
        },
        supprimerChoix: async (lien) => {
          // La ligne du panneau est le choix entier : ses destinations partent avec sa phrase
          const fait = await supprimerChoixDuSchema(lien.de, lien.id, true);
          if (!fait.ok) {
            dire({ texte: fait.erreur });
            return fait;
          }
          dire({
            texte: supprimeDit(lien),
            // « Annuler » rend le choix à sa place dans le texte, entre ses voisins (F03-AC74)
            annuler: () => void remettreChoixDuSchema(lien.de, fait.bloc, fait.place).then((defait) => defait.ok || dire({ texte: defait.erreur })),
          });
          return { ok: true };
        },
        supprimerScene: (sceneId) => {
          const scene = chapitre.scenes.find((s) => s.id === sceneId);
          if (scene) commandes.supprimerScene(scene, true);
        },
        choix: choixDuSchema,
        // Le bloc de scènes (F13.7) : un seul ajout, dit en une phrase avec « Annuler »
        bloc: {
          chapitreId: chapitre.id,
          nombreDeScenes: chapitre.scenes.length,
          reglages: reglagesBloc,
          auDepart: blocAuDepart,
          quitter: () => routeur.replace(adresse("chemins"), { scroll: false }),
          regler: (r) => reglerLeBloc(r),
          ajouter: async (p, prendre) => {
            const fait = await ajouterBlocDepuisLeSchema(chapitre.id, p, prendre);
            if (!fait.ok && fait.limite) ouvrirOffreDuPass(projet.id, fait.limite);
            if (!fait.ok) return fait;
            const consigne = fait.consignePrise && p.origine ? { scene: p.origine, texte: fait.consignePrise } : undefined;
            // « 4 scènes et 3 choix ajoutés » (`ceQuiSAjoute`, dans la langue de l'écran)
            const valeurs = { scenes: fait.scenes.length, nbChoix: fait.choix.length, consigne: consigne ? t("blocConsigne") : "" };
            dire({
              texte: t(valeurs.scenes && valeurs.nbChoix ? "blocScenesEtChoix" : valeurs.scenes ? "blocScenes" : "blocChoix", valeurs),
              annuler: () => void annulerBlocDuSchema(fait.choix, fait.scenes.map((x) => x.id), consigne).then((defait) => defait.ok || dire({ texte: defait.erreur })),
            });
            // Le début d'un chapitre vide : la page quitte son adresse d'arrivée, le bloc ne se rouvre pas d'office
            if (blocAuDepart) routeur.replace(adresse("chemins"), { scroll: false });
            return { ok: true, scenes: fait.scenes.map((x) => x.id) };
          },
        },
      };

  const suppression = useConfirmerSuppression({ plan, eleves });
  const supprimerChapitre = () => suppression.demander("chapitre", chapitre.id, entreGuillemets(langue, chapitre.titre), () => void retirerChapitre());
  const retirerChapitre = async () => {
    const emporteLeDepart = depart?.chapitreId === chapitre.id;
    const fait = await supprimer("chapitre", chapitre.id);
    if (!fait.ok) return dire({ texte: fait.erreur });
    routeur.push(`/projet/${projet.id}/plan`);
    dire({
      texte: tc(emporteLeDepart ? "chapitreSupprimeSansDepart" : "chapitreSupprime", { titre: chapitre.titre }),
      annuler: () => void restaurer("chapitre", chapitre.id),
    });
  };

  const exclure = async () => {
    setAttente("exclure");
    const fait = await exclureDuLivre("chapitre", chapitre.id, true);
    setAttente(null);
    setOuvert(null);
    dire(fait.ok ? { texte: tc("chapitreExclu", { titre: chapitre.titre }), annuler: () => void exclureDuLivre("chapitre", chapitre.id, false, true) } : { texte: fait.erreur });
  };
  const reintegrer = async () => {
    const fait = await exclureDuLivre("chapitre", chapitre.id, false);
    dire({ texte: fait.ok ? tc(fait.aLaSuite ? "chapitreReintegreALaSuite" : "chapitreReintegre", { titre: chapitre.titre }) : fait.erreur });
  };

  const choisirImage = async (choix: ChoixImage): Promise<string | null> => {
    if ("locale" in choix) return tc("imageNonImportee");
    const fait = await choisirRepere("chapitre", chapitre.id, choix);
    return fait.ok ? null : fait.erreur;
  };

  // Glisser-déposer des scènes dans leur chapitre (F03-AC23)
  const finDeplacement = ({ active, over }: DragEndEvent) => {
    setTiree(null);
    const de = chapitre.scenes.findIndex((s) => s.id === active.id);
    const vers = over ? chapitre.scenes.findIndex((s) => s.id === over.id) : -1;
    if (de < 0 || vers < 0 || de === vers) return setLocal(null);
    const suite = arrayMove(chapitre.scenes, de, vers);
    setLocal({ base: plan, scenes: suite });
    const scene = chapitre.scenes[de];
    void placerScene(scene.id, vers).then((fait) => {
      if (!fait.ok) {
        setLocal(null);
        return dire({ texte: fait.erreur });
      }
      const apres = suite[vers + 1];
      dire({
        texte: apres
          ? t("placeeAvant", { ref: referenceScene(scene.reference), apres: referenceScene(apres.reference) })
          : t("placeeFin", { ref: referenceScene(scene.reference) }),
        annuler: () => void placerScene(scene.id, de),
      });
    });
  };

  const sceneTiree = tiree ? scenes.find((s) => s.id === tiree) : undefined;
  const menuScene = (s: Scene) => (
    <Menu libelle={t("autresCommandesScene", { ref: referenceScene(s.reference) })} discret>
      {(fermer) => (
        <>
          {projet.aChoix ? (
            <>
              <button type="button" onClick={() => { fermer(); if (depart?.id === s.id) commandes.retirerDepart(); else commandes.designer(s); }}>
                {depart?.id === s.id ? t("retirerDepart") : tc("departDuLivre")}
              </button>
              <button type="button" onClick={() => { fermer(); commandes.basculerFin(s); }}>
                {s.fin ? t("retirerFin") : tc("finDeLHistoire")}
              </button>
              <hr />
            </>
          ) : null}
          <button type="button" onClick={() => { fermer(); commandes.basculerHorsLivre(s); }}>
            {s.horsLivre ? tc("reintegrer") : tc("exclure")}
          </button>
          <button type="button" onClick={() => { fermer(); commandes.supprimerScene(s); }}>
            {tc("supprimer")}
          </button>
        </>
      )}
    </Menu>
  );

  return (
    <div className="sur-chapitre" style={varsCouleur(chapitre.couleur)}>
      <SuiviDesImages projetId={projet.id} />
      {/* Un seul retour, de la même forme que celui de la scène (F06.5, 8 novembre 2026) */}
      <nav className="fil" aria-label={t("filAriane")}>
        <Link href={venuDuLivre ? `/projet/${projet.id}/livre` : `/projet/${projet.id}/plan`}>
          <Icone nom="fleche-g" />
          {venuDuLivre ? t("retourLivre") : t("retourPlan")}
        </Link>
      </nav>

      {/* Un en-tête réduit à une seule bande (F03.1, « Chemins en atelier », 11 novembre 2026) : le chapitre, ses
          élèves, et la bascule « Scènes / Chemins » avec son « i », là où étaient « Ajouter une scène » et
          « Attribuer des élèves ». Le schéma se voit sans faire défiler, les onglets ne bougent pas d'une vue à l'autre. */}
      {/* Compact aussi pour un chapitre vide : à la première scène, rien ne se déplace (révision de novembre 2026) */}
      <header className="chap-bandeau chap-bandeau--compact">
        <div className="chap-bandeau__image">
          <ImageRepere repere={chapitre} graine={chapitre.id} prioritaire />
        </div>
        <div className="chap-bandeau__texte">
          <h1>{chapitre.titre}</h1>
          <p className="chap-meta">
            {partie.titre} · {langue === "de" ? tc("compteScenes", { n: chapitre.scenes.length }) : tc("compteScenes", { n: chapitre.scenes.length }).toLocaleLowerCase(langue)}
            {/* Où en est le chapitre, avec les mots de sa carte et du Suivi (révision de novembre 2026) */}
            {etatsDuChapitre(tc, chapitre.scenes).map((etat) => ` · ${etat}`)}
            {chapitre.horsLivre ? ` · ${tc("horsDuLivre")}` : ""}
          </p>
          {attribues.length ? (
            // Les prénoms ouvrent « Attribuer des élèves », qui reste aussi dans le menu « … »
            // Au-delà de cinq élèves, les gommettes seules et leur nombre : les prénoms passaient sur deux à quatre lignes
            // et repoussaient les cartes (révision de novembre 2026) ; ils restent au survol et pour le lecteur d'écran
            <button
              type="button"
              className={`chap-eleves chap-eleves--bouton${attribues.length > 5 ? " chap-eleves--groupe" : ""}`}
              title={attribues.length > 5 ? t("elevesEtAttribuer", { noms: attribues.map(({ eleve }) => nomPourEleves(eleve, eleves)).join(", ") }) : tc("attribuer")}
              onClick={() => setOuvert("attribuer")}
            >
              <span className="vh">{t("elevesDuChapitre")}</span>
              {attribues.length > 5 ? (
                <>
                  <span className="chap-eleves__gommettes" aria-hidden="true">
                    {/* Huit au plus : le nombre dit le reste, la rangée tient sur une ligne au téléphone */}
                    {attribues.slice(0, 8).map(({ eleve }) => (
                      <Gommette key={eleve.id} prenom={eleve.prenom} couleur={eleve.couleur} taille="s" />
                    ))}
                  </span>
                  <span className="vh">{attribues.map(({ eleve }) => nomPourEleves(eleve, eleves)).join(", ")}</span>
                  <span className="chap-eleves__nombre" aria-hidden="true">
                    {t("nombreEleves", { n: attribues.length })}
                  </span>
                </>
              ) : (
                attribues.map(({ eleve }) => (
                  <span key={eleve.id} className="chap-eleves__un">
                    <Gommette prenom={eleve.prenom} couleur={eleve.couleur} taille="s" />
                    {nomPourEleves(eleve, eleves)}
                  </span>
                ))
              )}
              <span className="vh">{t("attribuerSuite")}</span>
              <Icone nom="crayon" />
            </button>
          ) : projet.deClasse ? (
            <p className="chap-meta">
              {ecritParLEnseignant(chapitre) ? t("vousEcrivez") : t("aucunEleve")}{" "}
              <button type="button" className="lien" onClick={() => setOuvert("attribuer")}>
                {tc("attribuer")}
              </button>
            </p>
          ) : null}
        </div>
        <div className="chap-actions">
          {projet.aChoix && chapitre.scenes.length ? (
            <>
              <div className="bascule" role="group" aria-label={t("vue")}>
                <button type="button" aria-pressed={vue === "chemins"} onClick={() => routeur.replace(adresse("chemins"), { scroll: false })}>
                  <Icone nom="chemins" />
                  {t("chemins")}
                </button>
                <button type="button" aria-pressed={vue === "scenes"} onClick={() => routeur.replace(adresse("scenes"), { scroll: false })}>
                  <Icone nom="feuille" />
                  {t("scenes")}
                </button>
              </div>
              {vue === "chemins" ? (
                <AideDesChemins construit />
              ) : (
                <Bulle question={t("ordreQuestion")}>{t("ordreReponse")}</Bulle>
              )}
            </>
          ) : null}
          <Menu libelle={tc("autresCommandesChapitre", { titre: chapitre.titre })}>
            {(fermer) => (
              <>
                <button type="button" onClick={() => { fermer(); setOuvert("reglages"); }}>
                  {tc("reglages")}
                </button>
                {projet.deClasse ? (
                  <button type="button" onClick={() => { fermer(); setOuvert("attribuer"); }}>
                    {tc("attribuer")}
                  </button>
                ) : null}
                <button type="button" onClick={() => { fermer(); if (chapitre.horsLivre) void reintegrer(); else setOuvert("exclure"); }}>
                  {chapitre.horsLivre ? tc("reintegrer") : tc("exclure")}
                </button>
                <hr />
                <button type="button" disabled={seul} onClick={() => { fermer(); void supprimerChapitre(); }}>
                  {tc("supprimer")}
                </button>
                {seul ? <p className="menu__note">{tc("seulChapitre")}</p> : null}
              </>
            )}
          </Menu>
        </div>
      </header>

      {chapitre.scenes.length === 0 && vue === "chemins" && blocAuDepart && chemins && construire ? (
        // Un chapitre vide, le bloc demandé : le schéma attend sa proposition (F13.7)
        <Chemins key={chapitre.id} {...chemins} construire={construire} />
      ) : chapitre.scenes.length === 0 ? (
        <div className="vide-chap">
          <p>{t("vide")}</p>
          <span className="vide-chap__gestes">
            <button type="button" className="btn btn--primaire" disabled={attente === "scene"} aria-busy={attente === "scene" || undefined} onClick={() => void ajouter()}>
              <Icone nom="plus" />
              {t("ajouterScene")}
            </button>
            {/* Plusieurs scènes d'un coup, en récit à choix : par l'IA seule (F13.7) */}
            {projet.aChoix && aides.proposer ? (
              <button type="button" className="btn btn--ia" onClick={() => routeur.replace(`/projet/${projet.id}/chapitre/${chapitre.id}?bloc=debut`, { scroll: false })}>
                <Icone nom="ia" />
                {t("construireIa")}
              </button>
            ) : null}
          </span>
        </div>
      ) : (
        <>
          {/* Sous la bande, dans « Scènes » seulement, et toujours là : le Suivi de ce chapitre en projet de classe (F03.1,
              « le chapitre est le plan, le Suivi est le travail »), ce que dit l'ordre en récit classique, et la recherche */}
          {vue === "scenes" ? (
            <div className="chap-outils">
              {projet.deClasse ? (
                <Link className="chap-suivi" href={`/projet/${projet.id}/suivi?chapitre=${chapitre.id}&direct=1`}>
                  {t("voirSuivi")}
                  <Icone nom="fleche" />
                </Link>
              ) : null}
              {projet.aChoix ? null : <p>{t("ordreLecture")}</p>}
              {chapitre.scenes.length > 3 ? (
                <label className="recherche" style={{ marginLeft: "auto" }}>
                  <span className="vh">{t("chercherTitre")}</span>
                  <Icone nom="loupe" />
                  <input type="search" placeholder={t("chercherExemple")} value={demande} onChange={(e) => setDemande(e.target.value)} />
                </label>
              ) : null}
            </div>
          ) : null}
          {chemins ? (
            <Chemins key={chapitre.id} {...chemins} designee={designee} construire={construire} />
          ) : montrees.length === 0 ? (
            <p className="aucun" aria-live="polite">
              {t("aucuneTitre", { demande: demande.trim() })}{" "}
              <button type="button" className="lien" onClick={() => setDemande("")}>
                {tc("effacerRecherche")}
              </button>
            </p>
          ) : (
            <DndContext
              id="chapitre"
              sensors={capteurs}
              collisionDetection={closestCenter}
              accessibility={{
                announcements: tirer.annonces((id) => {
                  const s = scenes.find((x) => x.id === id);
                  return s ? referenceScene(s.reference) : t("laSceneDansUnePhrase");
                }),
                screenReaderInstructions: tirer.consignes,
              }}
              onDragStart={({ active }) => setTiree(String(active.id))}
              onDragEnd={finDeplacement}
              onDragCancel={() => setTiree(null)}
            >
              <SortableContext items={montrees.map((s) => s.id)} strategy={rectSortingStrategy} disabled={!!filtre}>
                <ul className="fiches">
                  {montrees.map((s) => (
                    <FicheTiree key={s.id} id={s.id} fixe={!!filtre || scenes.length < 2} nom={referenceScene(s.reference)}>
                      {(prise) => (
                        <FicheScene
                          scene={s}
                          depart={depart?.id === s.id}
                          montree={montree === s.id}
                          lien={`/projet/${projet.id}/scene/${s.id}`}
                          prise={prise}
                          menu={menuScene(s)}
                          qui={projet.deClasse ? <QuiSenOccupe scene={s} chapitre={chapitre} eleves={eleves} /> : null}
                        />
                      )}
                    </FicheTiree>
                  ))}
                  {/* « Ajouter une scène », en dernière carte de la grille (F03.1, « Chemins en atelier ») ; pas parmi les résultats d'une recherche */}
                  {filtre ? null : (
                    <li>
                      <button type="button" className="fiche-ajout" disabled={attente === "scene"} aria-busy={attente === "scene" || undefined} onClick={() => void ajouter()}>
                        <Icone nom="plus" />
                        {t("nouvelleScene")}
                      </button>
                    </li>
                  )}
                </ul>
              </SortableContext>
              <DragOverlay>
                {sceneTiree ? (
                  <div className="tiree">
                    <FicheScene scene={sceneTiree} depart={depart?.id === sceneTiree.id} />
                  </div>
                ) : null}
              </DragOverlay>
            </DndContext>
          )}
        </>
      )}

      {ouvert === "reglages" ? (
        <ReglagesChapitre chapitre={chapitre} neuf={false} lisibleParLesEleves={projet.deClasse} onImage={() => setOuvert("image")} onFermer={() => setOuvert(null)} />
      ) : null}
      {ouvert === "image" ? (
        <ChoisirImage
          projetId={projet.id}
          actuel={chapitre}
          pour={ti("pourLElement", { titre: chapitre.titre })}
          creer={{ sorte: "chapitre", id: chapitre.id, raison: raisonDuReperageDite(chapitre) }}
          onChoisir={choisirImage}
          onFermer={() => setOuvert("reglages")}
        />
      ) : null}
      {ouvert === "attribuer" ? <AttribuerEleves chapitre={chapitre} plan={plan} eleves={eleves} classe={projet.classe} onFermer={() => setOuvert(null)} /> : null}
      {ouvert === "depart" ? (
        <ChoisirDepart
          plan={plan}
          onChoisir={(id) => {
            const scene = chapitresDe(plan).flatMap((c) => c.scenes).find((x) => x.id === id);
            setOuvert(null);
            if (scene) commandes.designer(scene);
          }}
          onFermer={() => setOuvert(null)}
        />
      ) : null}
      {ouvert === "exclure" ? (
        <Dialogue
          titre={tc("exclureTitre", { titre: chapitre.titre })}
          onFermer={() => setOuvert(null)}
          boutons={
            <button type="button" className="btn btn--primaire" disabled={attente === "exclure"} aria-busy={attente === "exclure" || undefined} onClick={() => void exclure()}>
              {tc("exclure")}
            </button>
          }
        >
          <ul className="dialogue__faits">
            <li>{t("exclureScenes", { n: chapitre.scenes.length })}</li>
            {projet.deClasse ? <li>{tc("exclureEleves")}</li> : null}
            <li>{tc("exclureRemettre")}</li>
          </ul>
        </Dialogue>
      ) : null}
      {commandes.dialogue}
      {suppression.dialogue}
    </div>
  );
}

function FicheTiree({ id, fixe, nom, children }: { id: string; fixe: boolean; nom: string; children: (prise: ReactNode) => ReactNode }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id, disabled: fixe });
  return (
    <li ref={setNodeRef} className={isDragging ? "est-tiree" : undefined} style={{ transform: CSS.Translate.toString(transform), transition }} {...(fixe ? {} : listeners)}>
      {children(fixe ? null : <Prise nom={nom} ref={setActivatorNodeRef} {...attributes} />)}
    </li>
  );
}

/** La fiche d'une scène dans son chapitre : référence, repères, titre, « Ouvrir ». */
export function FicheScene({
  scene, depart, montree, lien, prise, menu, qui,
}: {
  scene: Scene; depart: boolean; montree?: boolean; lien?: string; prise?: ReactNode; menu?: ReactNode;
  /** « Qui s'en occupe », en projet de classe */
  qui?: ReactNode;
}) {
  const ref = referenceScene(scene.reference);
  const t = useTranslations("plan.chapitre");
  const tc = useTranslations("plan.commun");
  return (
    <article className={`fiche${lien ? " fiche--ouvrable" : ""}${prise ? " se-tire" : ""}${montree ? " est-montree" : ""}`}>
      {lien ? <Link className="fiche__cible" href={lien} aria-label={scene.titre ? tc("ouvrirSceneTitre", { ref, titre: scene.titre }) : tc("ouvrirScene", { ref })} draggable={false} /> : null}
      <div className="fiche__tete">
        {prise}
        <span className="fiche__ref">{ref}</span>
        <TamponScene etat={scene.etat} vide={scene.texteVide} />
        {menu}
      </div>
      <p className={`fiche__titre${scene.titre ? "" : " fiche__titre--vide"}`}>{scene.titre ?? tc("sansTitre")}</p>
      <p className="fiche__meta">
        {depart ? (
          <span className="repere repere--depart">
            <Icone nom="drapeau" />
            {tc("departDuLivre")}
          </span>
        ) : null}
        {scene.fin ? (
          <span className="repere repere--fin">
            <Icone nom="fin" />
            {tc("finDeLHistoire")}
          </span>
        ) : null}
        {scene.horsLivre ? <span className="repere">{tc("horsDuLivre")}</span> : null}
        {/* Seulement avant l'écriture : la consigne sert à qui commence la scène ; une fois le récit écrit,
            son absence ne compte plus (révision de novembre 2026). Choix, actions et images ne sont pas du texte. */}
        {scene.consigne || !scene.texteVide ? null : <span className="sans-consigne">{t("sansConsigne")}</span>}
      </p>
      {lien ? (
        <div className="fiche__pied">
          {qui ?? <span />}
          <span className="fiche__ouvrir" aria-hidden="true">
            {tc("ouvrir")}
            <Icone nom="fleche" />
          </span>
        </div>
      ) : null}
    </article>
  );
}

/** « 2 validées · 1 prête · 1 à valider · 1 à reprendre » : seulement ce qui existe. */
function etatsDuChapitre(tc: ReturnType<typeof useTranslations<"plan.commun">>, scenes: Scene[]): string[] {
  const compte = (etat: string) => scenes.filter((s) => s.etat === etat).length;
  const [validees, pretes, aValider, aReprendre] = [compte("valide"), compte("prete"), compte("valider"), compte("reprendre")];
  return [
    validees ? tc("validees", { n: validees }) : null,
    pretes ? tc("pretes", { n: pretes }) : null,
    aValider ? tc("aValider", { n: aValider }) : null,
    aReprendre ? tc("aReprendre", { n: aReprendre }) : null,
  ].filter((t): t is string => t !== null);
}
