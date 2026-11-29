"use client";

import { useLocale, useTranslations } from "next-intl";
import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { DICTEE, duree, raccorder, seDicte, type RefusDictee } from "@/domaine/dictee";
import type { Langue } from "@/langues/langues";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { Icone } from "../Icone";
import { useLangueDuProjet } from "../LangueDuProjet";
import { useMessage } from "../Messages";
import { useProjetCourant } from "../ProjetCourant";

/**
 * La dictée de l'adulte (F07.4) : un micro dans les champs qu'il remplit et dans la barre de la
 * copie. Un clic enregistre, avec le temps qui défile ; un second clic arrête, et le texte entendu
 * se pose au curseur, le temps de la transcription. Échap annule sans rien envoyer. Cinq minutes au
 * plus : l'enregistrement s'arrête alors de lui-même et part à la transcription.
 *
 * Le micro n'existe que dans l'espace de l'adulte, qui pose `DicteeDeLAdulte` : l'espace des
 * élèves ne le montre nulle part. Une seule dictée à la fois sur la page.
 */

const Active = createContext(false);

export function DicteeDeLAdulte({ children }: { children: ReactNode }) {
  return <Active value>{children}</Active>;
}

/** La langue dictée (F16.5) : celle du livre dans un projet, celle de l'adulte ailleurs. */
export function useLangueDictee(): LangueDuLivre {
  const projet = useLangueDuProjet();
  const ecran = useLocale() as Langue;
  return projet ?? (ecran === "en" ? "en-GB" : ecran);
}

/** Le texte entendu, raccordé à ce qui l'entoure, dans la langue dictée. */
export function useRaccord(): (avant: string, entendu: string, apres: string) => string {
  const langue = useLangueDictee();
  return useCallback((avant, entendu, apres) => raccorder(avant, entendu, apres, langue), [langue]);
}

/** Le micro peut-il se montrer ici ? Dans l'espace de l'adulte, et si la langue du livre se dicte. */
export function useDicteeActive(): boolean {
  const langue = useLangueDictee();
  return useContext(Active) && seDicte(langue);
}

// Une seule dictée à la fois : les autres micros de la page attendent qu'elle finisse
let enCours: symbol | null = null;
const abonnes = new Set<() => void>();
const prendre = (qui: symbol | null) => {
  enCours = qui;
  abonnes.forEach((f) => f());
};
const sAbonner = (f: () => void) => {
  abonnes.add(f);
  return () => abonnes.delete(f);
};

type Etat = "repos" | "prepare" | "enregistre" | "transcrit";

/** La clé de chaque refus du serveur dans le catalogue (`composants.dictee.refus`) */
const CLE_DU_REFUS: Record<RefusDictee, "absente" | "plafond" | "echec" | "rien" | "tropLong"> = {
  absente: "absente",
  plafond: "plafond",
  echec: "echec",
  rien: "rien",
  "trop-long": "tropLong",
};
type ReponseDictee = { ok: boolean; texte?: string; refus?: string } | null;

/** Le format que le navigateur sait enregistrer : Opus dans WebM (Chrome, Edge, Firefox), sinon AAC dans MP4 (Safari) */
const formatDuNavigateur = (): string => {
  for (const f of ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"]) if (MediaRecorder.isTypeSupported(f)) return f;
  return "";
};

/**
 * Le moteur d'une dictée. `inserer` pose le texte entendu ; `avantDeCommencer` peut refuser, par
 * une phrase à dire (dans la copie, le curseur n'est pas dans un paragraphe).
 */
export function useDictee({ inserer, avantDeCommencer }: { inserer: (texte: string) => void; avantDeCommencer?: () => string | null }) {
  const dire = useMessage();
  const t = useTranslations("composants.dictee.refus");
  const tm = useTranslations("metier");
  // Hors des pages d'un projet, la dictée est celle de l'adulte, même si la colonne montre encore son dernier projet
  const { projet: courant } = useProjetCourant();
  const projet = useLangueDuProjet() ? courant : null;
  // Le serveur dit son refus par un code, que l'écran écrit dans sa langue ; sans session, il faut se reconnecter
  const motDuRefus = useCallback(
    (r: Response, json: ReponseDictee): string =>
      r.status === 401 ? tm("ia.reconnecter") : json?.refus && Object.hasOwn(CLE_DU_REFUS, json.refus) ? t(CLE_DU_REFUS[json.refus as RefusDictee]) : t("echec"),
    [t, tm],
  );
  const [moi] = useState(() => Symbol("dictee"));
  const [etat, setEtat] = useState<Etat>("repos");
  const [secondes, setSecondes] = useState(0);
  const occupe = useSyncExternalStore(sAbonner, () => enCours !== null && enCours !== moi, () => false);
  const enregistreur = useRef<MediaRecorder | null>(null);
  const flux = useRef<MediaStream | null>(null);
  const minuterie = useRef<ReturnType<typeof setInterval> | null>(null);
  const annulee = useRef(false);
  // Les fonctions de la page changent à chaque rendu : on garde la dernière
  const insererTenu = useRef(inserer);
  useEffect(() => {
    insererTenu.current = inserer;
  });

  const liberer = useCallback(() => {
    if (minuterie.current) clearInterval(minuterie.current);
    minuterie.current = null;
    flux.current?.getTracks().forEach((t) => t.stop());
    flux.current = null;
    enregistreur.current = null;
    if (enCours === moi) prendre(null);
  }, [moi]);

  const envoyer = useCallback(
    async (audio: Blob) => {
      setEtat("transcrit");
      try {
        const corps = new FormData();
        corps.append("audio", audio, "dictee");
        if (projet?.id) corps.append("projet", projet.id);
        const r = await fetch("/dictee", { method: "POST", body: corps });
        const json = (await r.json().catch(() => null)) as ReponseDictee;
        if (json?.ok && json.texte) insererTenu.current(json.texte);
        else dire({ texte: motDuRefus(r, json) });
      } catch {
        dire({ texte: t("echec") });
      } finally {
        setEtat("repos");
        if (enCours === moi) prendre(null);
      }
    },
    [dire, moi, motDuRefus, projet?.id, t],
  );

  const arreter = useCallback(() => {
    const e = enregistreur.current;
    if (e && e.state !== "inactive") e.stop();
  }, []);

  const annuler = useCallback(() => {
    annulee.current = true;
    arreter();
  }, [arreter]);

  const commencer = useCallback(async () => {
    if (typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      dire({ texte: t("sansMicro") });
      return;
    }
    const refus = avantDeCommencer?.();
    if (refus) {
      dire({ texte: refus });
      return;
    }
    if (enCours) return;
    prendre(moi);
    setEtat("prepare");
    annulee.current = false;
    // La dictée est-elle possible (installée, mois non épuisé) ? On le sait pendant que le navigateur ouvre le micro
    const possible = fetch("/dictee", { cache: "no-store" })
      .then(async (r) => {
        const json = (await r.json().catch(() => null)) as ReponseDictee;
        return json?.ok ? { ok: true, message: "" } : { ok: false, message: motDuRefus(r, json) };
      })
      .catch(() => ({ ok: false, message: t("echec") }));
    let micro: MediaStream;
    try {
      micro = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (e) {
      setEtat("repos");
      prendre(null);
      dire({ texte: e instanceof DOMException && e.name === "NotFoundError" ? t("sansMicro") : t("micro") });
      return;
    }
    flux.current = micro;
    const verdict = await possible;
    if (!verdict.ok) {
      liberer();
      setEtat("repos");
      dire({ texte: verdict.message });
      return;
    }
    const format = formatDuNavigateur();
    const e = new MediaRecorder(micro, { ...(format ? { mimeType: format } : {}), audioBitsPerSecond: DICTEE.debit });
    const morceaux: Blob[] = [];
    e.ondataavailable = (ev) => {
      if (ev.data.size) morceaux.push(ev.data);
    };
    e.onstop = () => {
      const type = e.mimeType || format || "audio/webm";
      liberer();
      if (annulee.current) {
        setEtat("repos");
        return;
      }
      prendre(moi);
      void envoyer(new Blob(morceaux, { type }));
    };
    enregistreur.current = e;
    e.start(1000);
    const debut = Date.now();
    setSecondes(0);
    setEtat("enregistre");
    minuterie.current = setInterval(() => {
      const s = (Date.now() - debut) / 1000;
      setSecondes(s);
      if (s >= DICTEE.secondesMax) arreter();
    }, 250);
  }, [arreter, avantDeCommencer, dire, envoyer, liberer, moi, motDuRefus, t]);

  // Échap annule l'enregistrement, avant toute autre fermeture de la page
  useEffect(() => {
    if (etat !== "enregistre") return;
    const touche = (ev: KeyboardEvent) => {
      if (ev.key !== "Escape") return;
      ev.preventDefault();
      ev.stopPropagation();
      annuler();
    };
    window.addEventListener("keydown", touche, true);
    return () => window.removeEventListener("keydown", touche, true);
  }, [etat, annuler]);

  // Le champ disparaît pendant l'enregistrement : rien ne part
  useEffect(
    () => () => {
      annulee.current = true;
      const e = enregistreur.current;
      if (e && e.state !== "inactive") e.stop();
      else liberer();
    },
    [liberer],
  );

  const basculer = useCallback(() => {
    if (etat === "repos") void commencer();
    else if (etat === "enregistre") arreter();
  }, [arreter, commencer, etat]);

  return { etat, secondes, occupe, basculer };
}

/**
 * Le bouton du micro. `variante` « champ » : un petit rond dans le coin bas du champ ; « outil » :
 * dans la barre de la copie, avec son mot. Il ne prend pas le curseur au champ : le texte se pose
 * là où il était.
 */
export function BoutonDictee({
  dictee, variante = "champ",
}: {
  dictee: ReturnType<typeof useDictee>;
  variante?: "champ" | "outil";
}) {
  const { etat, secondes, occupe, basculer } = dictee;
  const t = useTranslations("composants.dictee");
  const enregistre = etat === "enregistre";
  const attend = etat === "prepare" || etat === "transcrit";
  const titre = enregistre ? t("arreter") : etat === "transcrit" ? t("transcription") : t("dicter");
  return (
    <button
      type="button"
      className={`${variante === "outil" ? "outil outil--texte dictee-outil" : "dictee"}${enregistre ? " est-enregistre" : ""}${attend ? " est-attente" : ""}`}
      // Le nom ne change pas : « enfoncé » dit l'enregistrement en cours, le titre comment l'arrêter
      aria-label={t("dicter")}
      title={titre}
      aria-pressed={enregistre}
      aria-busy={attend || undefined}
      disabled={occupe || attend}
      onMouseDown={(ev) => ev.preventDefault()}
      onClick={basculer}
      data-dictee
    >
      <Icone nom={enregistre ? "arreter" : "micro"} />
      {enregistre ? <span className="dictee__temps">{duree(secondes)}</span> : variante === "outil" ? (etat === "transcrit" ? t("transcriptionCourte") : t("dicter")) : null}
    </button>
  );
}
