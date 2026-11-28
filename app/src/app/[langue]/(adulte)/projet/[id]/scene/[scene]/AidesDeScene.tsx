"use client";

import { useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent as ToucheReact } from "react";
import { ListeAModifier } from "@/composants/verification/Liste";
import { listePropre } from "@/domaine/verification";
import { poser } from "@/composants/flottant";
import { useAidesIa } from "@/composants/AidesIa";
import { ChampQuiGrandit } from "@/composants/ChampQuiGrandit";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import type { ReponseConsigne, ReponseTitres } from "@/serveur/aides-de-la-scene";
import type { ReponseIdees } from "@/serveur/idees-de-choix";
import type { ServicesImage } from "@/composants/copie/contexte";
import { demanderAuxImages, garderLaProposition } from "@/composants/imagesCreees";
import type { TextesDesImages } from "@/composants/importer";
import type { DemandeDImage } from "@/serveur/images-creees";
import { demandeDImage, fermerUneDemande, noterLImage, ouvrirLImage, promptDeLImage, propositionPosee, rendreUneProposition, reserverUneProposition, suivreLaDemande } from "../../../actions-images-creees";
import { appelerUneAide } from "@/composants/PlusDEtoiles";

/**
 * Le ✦ du titre de scène (F05) et « ✦ Formuler » sous la consigne (F13.2), dans la page de
 * scène. Chacun rend une proposition qui ne change rien tant que l'adulte ne choisit pas
 * « Utiliser » ; « Laisser » la retire, le titre et la consigne restant ce qu'ils étaient
 * (F05-AC04, F13-AC07). Avant la demande, la page enregistre ce que l'adulte vient de taper :
 * le serveur relit lui-même la consigne et le texte. Rien ne s'affiche quand les aides sont
 * éteintes (F13).
 */

/** Ce qu'une demande dit quand elle n'aboutit pas : la session finie, ou l'aide muette ; lu par la page dans sa langue */
export type MessagesDeLAide = { reconnecter: string; pasDeReponse: string };

/** Les messages d'une demande qui n'aboutit pas, dans la langue de l'écran. */
export function useMessagesDeLAide(): MessagesDeLAide {
  const tm = useTranslations("metier");
  return { reconnecter: tm("ia.reconnecter"), pasDeReponse: tm("ia.pasDeReponse") };
}

async function demander<R extends { ok: boolean }>(adresse: string, scene: string, messages: MessagesDeLAide): Promise<R | { ok: false; message: string }> {
  try {
    const reponse = await appelerUneAide(adresse, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ scene }) });
    if (reponse.status === 401) return { ok: false, message: messages.reconnecter };
    return (await reponse.json()) as R;
  } catch {
    return { ok: false, message: messages.pasDeReponse };
  }
}

/**
 * L'image d'une scène (F10.2), pour la copie : ouvrir, noter l'idée et la description, proposer la
 * description et créer l'image par `/ia/images`, copier le prompt sans IA, garder une proposition
 * comme une image importée.
 */
export function imageDeScene(
  projetId: string, sceneId: string, ia: boolean,
  /** Les messages dans la langue de l'écran : « Cette image est déjà posée dans la scène. », et ceux de `useTextesDesImages` */
  textes: { dejaPosee: string; images: TextesDesImages },
): ServicesImage {
  return {
    ia,
    ouvrir: () => ouvrirLImage(sceneId),
    noter: (note) => noterLImage(sceneId, note),
    proposer: (d) => demanderAuxImages({ demande: "description", scene: sceneId, ...d }, false, textes.images),
    creer: async (d) => {
      const r = await demanderAuxImages<{ ok: true; demande: string } | { ok: false; message: string }>({ demande: "image-scene", scene: sceneId, ...d }, true, textes.images);
      window.dispatchEvent(new Event("image-de-scene"));
      return r;
    },
    suivre: (id) => suivreLaDemande(id),
    prompt: (d) => promptDeLImage(sceneId, d),
    adresse: (p) => `/images/proposition/${projetId}/${p}`,
    garder: (p, demandeId) => garderReservee(projetId, demandeId, p, textes.dejaPosee, textes.images),
    fermer: async (id) => {
      await fermerUneDemande(id);
      window.dispatchEvent(new Event("image-de-scene"));
    },
  };
}

/**
 * L'image demandée pour une scène (reprise du 18 octobre 2026) : en route, elle se suit toutes les
 * trois secondes ; prête, la page la pose d'elle-même dans le texte, sauf quand le panneau « Créer
 * une image » est ouvert, où l'adulte choisit (« quitter vaut accord »). Rend la demande en cours.
 */
export function useImageDemandee(sceneId: string, suivre: boolean): DemandeDImage | null {
  const [demande, setDemande] = useState<DemandeDImage | null>(null);
  useEffect(() => {
    if (!suivre) return;
    let vivant = true;
    let minuterie: ReturnType<typeof setTimeout> | null = null;
    // Seule la dernière lecture compte : une réponse partie avant « Garder » ne ramène pas une demande fermée
    let derniere = 0;
    const lire = () => {
      const numero = ++derniere;
      void demandeDImage("scene", sceneId)
        .then((d) => {
          if (!vivant || numero !== derniere) return;
          setDemande(d);
          if (d?.etat === "en_route") minuterie = setTimeout(lire, 3000);
        })
        .catch(() => {});
    };
    lire();
    // Quand une demande part, se pose ou se ferme, la page la relit ; l'ancienne ne vaut plus d'ici là
    const relire = () => {
      if (minuterie) clearTimeout(minuterie);
      setDemande(null);
      lire();
    };
    window.addEventListener("image-de-scene", relire);
    return () => {
      vivant = false;
      if (minuterie) clearTimeout(minuterie);
      window.removeEventListener("image-de-scene", relire);
    };
  }, [sceneId, suivre]);
  return demande;
}

/**
 * Garde une proposition d'une demande de scène : réservée d'abord, pour qu'elle ne se pose qu'une
 * fois, que l'adulte la garde dans le panneau ou que la page la pose d'office ; puis déposée comme une
 * image importée, et notée posée. Rend l'image, que la copie écrit dans le texte.
 */
async function garderReservee(
  projetId: string, demandeId: string, proposition: string, dejaPosee: string, images?: TextesDesImages,
): Promise<{ ok: true; id: string } | { ok: false; erreur: string }> {
  if (!(await reserverUneProposition(demandeId, proposition))) return { ok: false, erreur: dejaPosee };
  const fait = await garderLaProposition(projetId, proposition, [], images);
  if (!fait.ok) {
    await rendreUneProposition(demandeId, proposition);
    return fait;
  }
  await propositionPosee(demandeId, proposition, fait.id);
  return fait;
}

/** Pose d'office la première image d'une demande prête, quand l'adulte a quitté le panneau. */
export async function poserLaPremiere(projetId: string, demande: DemandeDImage): Promise<{ ok: true; image: string } | { ok: false }> {
  const premiere = demande.propositions[0];
  if (!premiere) return { ok: false };
  // Un refus n'est pas montré ici : la page n'en dit rien
  const fait = await garderReservee(projetId, demande.id, premiere, "");
  return fait.ok ? { ok: true, image: fait.id } : { ok: false };
}

/**
 * « ✦ Idées de choix » (F13.3) : le panneau des idées, dans la copie, demande par cette adresse.
 * La page n'envoie que l'orientation et les libellés déjà montrés ; le serveur relit le reste.
 */
export async function demanderDesIdees(scene: string, demande: { orientation: string; dejaMontrees: string[] }, messages: MessagesDeLAide): Promise<ReponseIdees> {
  try {
    const reponse = await appelerUneAide("/ia/idees-choix", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scene, orientation: demande.orientation, dejaMontrees: demande.dejaMontrees }),
    });
    if (reponse.status === 401) return { ok: false, message: messages.reconnecter };
    return (await reponse.json()) as ReponseIdees;
  } catch {
    return { ok: false, message: messages.pasDeReponse };
  }
}

type Commun = {
  sceneId: string;
  /** Enregistre ce qui attend ; faux si cela n'a pas pu l'être */
  avantDePartir: () => Promise<boolean>;
};

/**
 * Le ✦ du titre : trois titres en une demande, montrés ensemble dans une liste ouverte sous le
 * titre, pour les comparer (décidé par le porteur le 17 octobre 2026). Un clic sur un titre
 * l'utilise ; « D'autres titres » redemande ; Échap, un clic ailleurs ou « Laisser » ne
 * changent rien (F05-AC04).
 */
export function useTitreIa({
  sceneId, avantDePartir, actuel, onUtiliser, champ,
}: Commun & { actuel: string; onUtiliser: (titre: string) => void; /** Le champ du titre, sous lequel la liste s'ouvre */ champ: () => HTMLElement | null }) {
  const t = useTranslations("scene.aides");
  const ts = useTranslations("scene");
  const messages = useMessagesDeLAide();
  const aides = useAidesIa();
  const dire = useMessage();
  const [titres, setTitres] = useState<string[] | null>(null);
  const [demande, setDemande] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);
  const liste = useRef<HTMLDivElement>(null);
  const ouverte = titres !== null;

  const proposer = async () => {
    if (demande) return;
    setDemande(true);
    if (!(await avantDePartir())) {
      setDemande(false);
      return dire({ texte: t("pasEnregistre") });
    }
    const r = await demander<ReponseTitres>("/ia/titre", sceneId, messages);
    setDemande(false);
    if (!r.ok) return dire({ texte: r.message });
    setTitres(r.titres);
    if (r.reste) dire({ texte: r.reste });
  };

  const fermer = () => setTitres(null);
  const utiliser = (titre: string) => {
    const avant = actuel;
    fermer();
    onUtiliser(titre);
    dire({ texte: t("titreChange"), annuler: () => onUtiliser(avant) });
  };

  // Sous le titre, dans la fenêtre ; le premier titre prend le clavier
  useLayoutEffect(() => {
    const ancre = champ();
    if (!ouverte || !ancre || !liste.current) return;
    return poser(ancre, liste.current, { cote: "bottom-start", fixe: true });
  }, [ouverte, champ]);
  useEffect(() => {
    if (ouverte) liste.current?.querySelector<HTMLButtonElement>(".ia-titres__choix")?.focus();
  }, [ouverte, titres]);
  // Échap ou un clic ailleurs : on laisse
  useEffect(() => {
    if (!ouverte) return;
    const dehors = (e: MouseEvent) => {
      const cible = e.target as Node;
      if (!liste.current?.contains(cible) && !bouton.current?.contains(cible)) fermer();
    };
    const touche = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      fermer();
      bouton.current?.focus();
    };
    document.addEventListener("mousedown", dehors);
    document.addEventListener("keydown", touche);
    return () => {
      document.removeEventListener("mousedown", dehors);
      document.removeEventListener("keydown", touche);
    };
  }, [ouverte]);

  // Flèches haut et bas entre les titres
  const parcourir = (e: ToucheReact) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const boutons = [...(liste.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])") ?? [])];
    const ici = boutons.indexOf(document.activeElement as HTMLButtonElement);
    if (ici < 0) return;
    e.preventDefault();
    boutons[(ici + (e.key === "ArrowDown" ? 1 : boutons.length - 1)) % boutons.length]?.focus();
  };

  if (!aides.proposer) return { bouton: null, proposition: null, fermer };
  const signe = (
    <button
      ref={bouton}
      type="button"
      className="btn btn--discret ia-titre"
      aria-label={t("proposerTitres")}
      aria-expanded={ouverte}
      title={t("demanderTitres")}
      disabled={demande}
      aria-busy={demande}
      onClick={() => (ouverte ? fermer() : void proposer())}
    >
      <Icone nom="ia" />
    </button>
  );
  const proposition = titres ? (
    <div ref={liste} className="menu__liste flottant ia-titres" style={{ position: "fixed" }} role="group" aria-label={t("titresProposes")} onKeyDown={parcourir}>
      <p className="ia-propose__tete">
        <Icone nom="ia" />
        {t("titresProposes")}
        <span>{t("cliquez")}</span>
      </p>
      {titres.map((titre) => (
        <button key={titre} type="button" className="ia-titres__choix" onClick={() => utiliser(titre)}>
          {titre}
        </button>
      ))}
      <span className="ia-titres__pied">
        <button type="button" className="btn btn--petit btn--ia" disabled={demande} aria-busy={demande} onClick={() => void proposer()}>
          <Icone nom="ia" />
          {t("autresTitres")}
        </button>
        <button type="button" className="btn btn--petit btn--discret" onClick={fermer}>
          {ts("laisser")}
        </button>
      </span>
    </div>
  ) : null;
  return { bouton: signe, proposition, fermer };
}

/**
 * « ✦ Formuler », sous la consigne : d'après les mots de l'adulte, la consigne sur le modèle
 * fixe en classe (« Décris : » et deux ou trois points), une note d'intention en mode personnel.
 * La proposition se retouche sur place avant « Utiliser » (F13-AC07).
 */
export function useConsigneIa({
  sceneId, avantDePartir, deClasse, actuelle, actuelleListe, onUtiliser, onDemande,
}: Commun & {
  deClasse: boolean;
  actuelle: string;
  /** La liste de vérification de la scène, rendue par « Annuler » (F13.2) */
  actuelleListe: string[];
  onUtiliser: (consigne: string, liste: string[]) => void;
  /** Une demande part : l'autre proposition ouverte se referme */
  onDemande: () => void;
}) {
  const t = useTranslations("scene.aides");
  const ts = useTranslations("scene");
  const messages = useMessagesDeLAide();
  const aides = useAidesIa();
  const dire = useMessage();
  // En classe, la consigne et sa liste de vérification ; en mode personnel, la note seule (F13.2)
  const [propose, setPropose] = useState<string | null>(null);
  const [listeProposee, setListeProposee] = useState<string[]>([]);
  const [tirage, setTirage] = useState(0);
  const [demande, setDemande] = useState(false);
  // La proposition arrive au bas d'une colonne qui défile : elle se montre
  const cadre = useRef<HTMLDivElement>(null);
  const arrivee = propose !== null;
  useEffect(() => {
    if (arrivee) cadre.current?.scrollIntoView({ block: "nearest" });
  }, [arrivee]);

  const formuler = async () => {
    if (demande) return;
    setDemande(true);
    onDemande();
    if (!(await avantDePartir())) {
      setDemande(false);
      return dire({ texte: t("pasEnregistre") });
    }
    const r = await demander<ReponseConsigne>("/ia/consigne", sceneId, messages);
    setDemande(false);
    if (!r.ok) return dire({ texte: r.message });
    setPropose(r.consigne);
    setListeProposee(r.liste);
    setTirage((n) => n + 1);
    if (r.reste) dire({ texte: r.reste });
  };

  const utiliser = () => {
    const texte = propose?.trim();
    if (!texte) return;
    const avant = actuelle;
    const listeAvant = actuelleListe;
    setPropose(null);
    onUtiliser(texte, deClasse ? listePropre(listeProposee) : []);
    dire({ texte: deClasse ? t("consigneEtListe") : t("consigneRemplacee"), annuler: () => onUtiliser(avant, listeAvant) });
  };

  if (!aides.proposer) return { bouton: null, proposition: null };
  const bouton = (
    <button
      type="button"
      className="btn btn--petit btn--ia ia-formuler"
      title={deClasse ? t("formulerClasse") : t("formulerPersonnel")}
      disabled={demande}
      aria-busy={demande}
      onClick={() => void formuler()}
    >
      <Icone nom="ia" />
      {t("formuler")}
    </button>
  );
  const proposition =
    propose !== null ? (
      <div ref={cadre} className="ia-propose ia-propose--consigne" role="group" aria-labelledby="ia-consigne-t">
        <p className="ia-propose__tete" id="ia-consigne-t">
          <Icone nom="ia" />
          {deClasse ? t("proposeesClasse") : t("proposee")}
          <span>{t("modifiable")}</span>
        </p>
        <ChampQuiGrandit
          className="pchamp"
          aria-label={t("proposee")}
          rows={3}
          maxLength={4000}
          value={propose}
          onChange={(e) => setPropose(e.target.value)}
        />
        {deClasse ? (
          <ListeAModifier key={tirage} depart={listeProposee} onChange={setListeProposee} titre={t("listeProposee")} etiquette={t("elementPropose")} cases={false} />
        ) : null}
        <span className="ia-propose__gestes">
          <button type="button" className="btn btn--petit" disabled={!propose.trim()} onClick={utiliser}>
            {t("utiliser")}
          </button>
          <button type="button" className="btn btn--petit btn--discret" onClick={() => setPropose(null)}>
            {ts("laisser")}
          </button>
        </span>
      </div>
    ) : null;
  return { bouton, proposition };
}
