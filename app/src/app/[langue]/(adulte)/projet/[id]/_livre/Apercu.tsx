"use client";

import { useLocale, useTimeZone, useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { Bulle } from "@/composants/Bulle";
import { Icone } from "@/composants/Icone";
import type { Apercu as DonneesApercu } from "@/serveur/livre/apercu";
import type { BlocPlace } from "@/serveur/livre/dans-la-page";
import { candidats, mesuresDuModele, type PassageOrdonne } from "@/domaine/agencement";
import { abonnerAuMode, garderLeMode, modeGarde, type ModeApercu } from "./modeApercu";
import { FUSEAU_PAR_DEFAUT, heureEnMots, jourCourt } from "@/langues/formats";

/**
 * L'aperçu du livre (F11.2) : les pages que le Chromium du serveur a composées, affichées telles
 * quelles par pdf.js — les mêmes sur tout navigateur, iPad compris (ADR 0003). Un clic sur un
 * passage ouvre sa scène ; un clic sur un renvoi suit le choix (F11-AC83). La carte des blocs,
 * rendue par la composition, dit ce qui se trouve sous le clic.
 */

export type { ModeApercu };
/** « état du 13 novembre, 17 h 50 » devient « état de 17 h 50 » le jour même : la ligne reste courte (étape 6, « état de 16 h 40 »). */
const duJour = (etat: string): string => {
  const aujourdhui = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", timeZone: FUSEAU_PAR_DEFAUT });
  return etat.replace(`état du ${aujourdhui}, `, "état de ");
};

/** « 13 novembre, 17 h 50 » : la date d'un PDF, dans la langue de l'écran quand on connaît son heure. */
export function useDateDuPdf(): (pdf: { etat: string; etatDu?: string }) => string {
  const t = useTranslations("livre");
  const langue = useLocale();
  const fuseau = useTimeZone();
  return (pdf) => (pdf.etatDu ? t("date", { jour: jourCourt(langue, pdf.etatDu, fuseau), heure: heureEnMots(langue, pdf.etatDu, fuseau) }) : pdf.etat.replace(/^état du /, ""));
}

const LARGEUR_MM = 148;
const HAUTEUR_MM = 210;

type Charge = { apercu: DonneesApercu; doc: PDFDocumentProxy };
export type SourceApercu = { charge: Charge | null; calcul: boolean; erreur: string | null; calculer: () => Promise<void> };

/**
 * L'aperçu composé, tenu par le Livre : le volet « Aperçu » et la petite double page des
 * réglages lisent le même (étape 6, lot 3). Il se recalcule quand l'empreinte du contenu change ;
 * pendant une saisie, après un court répit, pour ne pas composer à chaque mot.
 */
export function useApercu(projetId: string, empreinte: string, actif: boolean, onCalcule?: () => void): SourceApercu {
  const t = useTranslations("livre.apercu");
  const [charge, setCharge] = useState<Charge | null>(null);
  const [calcul, setCalcul] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const demande = useRef(0);

  const calculer = useCallback(async () => {
    const n = ++demande.current;
    setCalcul(true);
    setErreur(null);
    try {
      const reponse = await fetch(`/livre/${projetId}/apercu`, { method: "POST" });
      const r = (await reponse.json()) as { ok: true; apercu: DonneesApercu } | { ok: false; erreur: string };
      if (n !== demande.current) return;
      if (!r.ok) {
        setErreur(r.erreur);
        return;
      }
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
      const doc = await pdfjs.getDocument({ url: r.apercu.adresse, isEvalSupported: false }).promise;
      if (n !== demande.current) return void doc.destroy();
      setCharge((avant) => {
        void avant?.doc.destroy();
        return { apercu: r.apercu, doc };
      });
      onCalcule?.();
    } catch {
      if (n === demande.current) setErreur(t("rate"));
    } finally {
      if (n === demande.current) setCalcul(false);
    }
    // onCalcule est relu à chaque appel, et les textes ne changent pas : ils n'entrent pas dans les dépendances
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projetId]);

  // Le contenu a changé depuis l'aperçu montré : il se recalcule, les pages précédentes restant lisibles
  const empreinteMontree = charge?.apercu.empreinte;
  const dejaCharge = charge !== null;
  useEffect(() => {
    if (!actif || empreinteMontree === empreinte) return;
    const minuteur = setTimeout(() => void calculer(), dejaCharge ? 1200 : 0);
    return () => clearTimeout(minuteur);
  }, [actif, empreinte, empreinteMontree, dejaCharge, calculer]);

  return { charge, calcul, erreur, calculer };
}

export function Apercu({
  source, limiteAuRecit, modeParDefaut, choisie, aller, onPassage, onRenvoi, nommer, barre, peuRemplies, bandeau, consigne, suggerer,
}: {
  /** L'aperçu composé, tenu par le Livre */
  source: SourceApercu;
  /** « Relire » et « Vérifier les chemins » : l'aperçu commence au premier passage (F11-AC80) */
  limiteAuRecit: boolean;
  modeParDefaut: ModeApercu;
  /** Le passage dont la scène est ouverte : entouré de canard */
  choisie: string | null;
  /** Placer l'aperçu sur un passage ; le jeton change à chaque demande */
  aller: { sceneId: string; jeton: number } | null;
  onPassage: (sceneId: string) => void;
  onRenvoi: (cible: string, depuis: string) => void;
  /** « n° 12 · S042 » : le nom d'un passage pour un lecteur d'écran */
  nommer: (sceneId: string) => string;
  /** Ce que l'étape ajoute à la barre : le parcours des problèmes */
  barre?: ReactNode;
  /** « Mettre en page » : le parcours des pages peu remplies (F11.3, F11-AC44) */
  peuRemplies?: boolean;
  /** Sous la barre : ce qui vient d'être fait, avec « Annuler » */
  bandeau?: ReactNode;
  /** Au-dessus de la barre : ce qu'on fait ici */
  consigne?: ReactNode;
  /** Récit à choix : de quoi suggérer un passage pour combler la page visée, et le placer (F11.3) */
  suggerer?: {
    ordre: PassageOrdonne[];
    liens: Record<string, string[]>;
    titres: Record<string, string>;
    nouvellesPages: string[];
    placer: (sceneId: string, apres: number) => Promise<void>;
  };
}) {
  const { charge, calcul, erreur, calculer } = source;
  const t = useTranslations("livre");
  const ta = useTranslations("livre.apercu");
  const langue = useLocale();
  const fuseau = useTimeZone();
  // « état de 17 h 50 » le jour même, « état du 13 novembre, 17 h 50 » sinon ; un aperçu gardé d'avant les langues n'a que son texte français
  const etatMontre = (a: DonneesApercu): string => {
    if (!a.etatDu) return duJour(a.etat);
    const heure = heureEnMots(langue, a.etatDu, fuseau);
    return jourCourt(langue, a.etatDu, fuseau) === jourCourt(langue, new Date(), fuseau) ? ta("etatDe", { heure }) : ta("etatDu", { jour: jourCourt(langue, a.etatDu, fuseau), heure });
  };
  // Le serveur rend la présentation par défaut ; le navigateur reprend ensuite celle qu'on avait choisie
  const mode = useSyncExternalStore(abonnerAuMode, () => modeGarde(modeParDefaut), () => modeParDefaut);
  const conteneur = useRef<HTMLDivElement>(null);
  const choisirMode = (m: ModeApercu) => garderLeMode(modeParDefaut, m);

  const apercu = charge?.apercu ?? null;
  const premiere = apercu && limiteAuRecit ? Math.max(1, Math.min(...Object.values(apercu.pageDe), apercu.pages)) : 1;
  const folios = apercu ? Array.from({ length: Math.max(0, apercu.pages - premiere + 1) }, (_, i) => premiere + i) : [];
  const parPage = useMemo(() => {
    const m = new Map<number, BlocPlace[]>();
    for (const b of apercu?.carte ?? []) m.set(b.page, [...(m.get(b.page) ?? []), b]);
    return m;
  }, [apercu]);

  // Placer l'aperçu sur un passage demandé
  useEffect(() => {
    if (!aller || !apercu) return;
    const folio = apercu.pageDe[aller.sceneId];
    const page = folio ? conteneur.current?.querySelector<HTMLElement>(`[data-folio="${folio}"]`) : null;
    page?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [aller, apercu]);

  const etalees = mode === "double" ? doublesPages(folios) : folios.map((f) => [f]);

  // Les pages peu remplies, de l'une à la suivante : l'aperçu se place sur la page, entourée
  const blancs = useMemo(() => (peuRemplies ? (apercu?.peuRemplies ?? []) : []), [peuRemplies, apercu]);
  const [visee, setVisee] = useState<number | null>(null);
  const rangVise = visee !== null && visee < blancs.length ? visee : null;
  const viser = (pas: 1 | -1) => {
    if (!blancs.length) return;
    const i = rangVise === null ? (pas > 0 ? 0 : blancs.length - 1) : (rangVise + pas + blancs.length) % blancs.length;
    setVisee(i);
    conteneur.current?.querySelector<HTMLElement>(`[data-folio="${blancs[i].page}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" });
  };
  const blancVise = rangVise !== null ? blancs[rangVise] : null;
  const suggestion = useMemo(() => {
    if (!blancVise || !suggerer || !apercu?.mesures) return null;
    return candidats(blancVise, {
      ordre: suggerer.ordre, nouvellesPages: new Set(suggerer.nouvellesPages), mesures: mesuresDuModele(apercu.mesures, 0), pageDe: apercu.pageDe, liens: suggerer.liens,
    });
  }, [blancVise, suggerer, apercu]);
  const [place, setPlace] = useState<string | null>(null);

  return (
    <section className={`apercu apercu--${mode}${calcul && charge ? " apercu--calcul" : ""}`} aria-label={ta("titre")}>
      {consigne}
      <div className="apercu__barre">
        {barre}
        {peuRemplies ? (
          <span className="parcours parcours--pages" role="group" aria-label={ta("peuRemplies")}>
            <span className="parcours__nom">
              <Icone nom="livre" />
              {ta("peuRemplies")}{" "}
              <span className="parcours__compte">
                {!apercu ? "" : !blancs.length ? ta("aucune") : rangVise !== null ? ta("visee", { rang: rangVise + 1, total: blancs.length, page: blancs[rangVise].page }) : blancs.length}
              </span>
            </span>
            <button type="button" className="parcours__b" aria-label={ta("precedente")} disabled={!blancs.length} onClick={() => viser(-1)}>
              <Icone nom="chevron-haut" />
            </button>
            <button type="button" className="parcours__b" aria-label={ta("suivante")} disabled={!blancs.length} onClick={() => viser(1)}>
              <Icone nom="chevron-bas" />
            </button>
            <Bulle question={ta("peuRemplieQuestion")}>
              <span>{ta("peuRemplieReponse")}</span>
            </Bulle>
          </span>
        ) : null}
        <span className="apercu__etat" role="status">
          {calcul ? ta("miseAJour") : erreur ? erreur : apercu ? ta("etat", { n: apercu.passages, pages: apercu.pages, etat: etatMontre(apercu) }) : ""}
          {erreur && !calcul ? (
            <button type="button" className="lien" onClick={() => void calculer()}>
              {t("reessayer")}
            </button>
          ) : null}
        </span>
        <span className="segments" role="group" aria-label={ta("presentation")}>
          <button type="button" aria-pressed={mode === "agrandie"} onClick={() => choisirMode("agrandie")}>
            {ta("agrandie")}
          </button>
          <button type="button" aria-pressed={mode === "double"} onClick={() => choisirMode("double")}>
            {ta("double")}
          </button>
        </span>
        {blancVise && suggerer && suggestion ? (
          <section className="suggestion" aria-label={ta("suggestion", { page: blancVise.page, mm: blancVise.mm })}>
            <p className="suggestion__tete">
              {ta.rich("suggestionTete", { page: blancVise.page, mm: blancVise.mm, b: (m) => <b>{m}</b> })}
              {suggestion.candidats.length ? ` · ${ta("candidats", { n: suggestion.candidats.length })}` : ""}
            </p>
            {suggestion.candidats.length ? (
              <ul className="suggestion__liste">
                {suggestion.candidats.map((c) => (
                  <li key={c.sceneId} className="suggestion__candidat">
                    <span className="suggestion__numero">{c.numero}</span>
                    <span className="suggestion__texte">
                      <b>{suggerer.titres[c.sceneId] || nommer(c.sceneId)}</b>
                      <small>{ta("mesure", { h: c.h, reste: c.reste })}</small>
                    </span>
                    <button
                      type="button"
                      className="btn btn--petit"
                      disabled={place !== null}
                      aria-busy={place === c.sceneId || undefined}
                      onClick={async () => {
                        const apres = suggerer.ordre.find((x) => x.sceneId === blancVise.apres)?.numero;
                        if (!apres) return;
                        setPlace(c.sceneId);
                        await suggerer.placer(c.sceneId, apres);
                        setPlace(null);
                      }}
                    >
                      {ta("placerIci")}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="suggestion__aucun">
                {suggestion.raison === "dedans" ? ta("dedans", { nom: nommer(blancVise.apres ?? "").split(" · ")[0] }) : ta("aucun")}
                {blancVise.apres ? (
                  <button type="button" className="lien" onClick={() => onPassage(blancVise.apres!)}>
                    {nommer(blancVise.apres) === t("livre.cePassage") ? ta("ouvrirCePassage") : ta("ouvrirLe", { nom: nommer(blancVise.apres).split(" · ")[0] })}
                  </button>
                ) : null}
              </p>
            )}
          </section>
        ) : null}
      </div>
      {bandeau}
      <div className="apercu__pages" ref={conteneur}>
        {!charge ? <p className="apercu__attente">{erreur ?? ta("serveur")}</p> : null}
        {charge
          ? etalees.map((etalee) => (
              <div className="apercu__etalee" key={etalee.join("-")}>
                {etalee.map((folio, i) =>
                  folio === 0 ? (
                    <div key={`vide-${i}`} className="apercu__page apercu__page--absente" aria-hidden="true" />
                  ) : (
                    <PageDuLivre
                      key={`${folio}-${charge.apercu.empreinte}`}
                      folio={folio}
                      doc={charge.doc}
                      rang={charge.apercu.horsPagination + folio}
                      blocs={parPage.get(folio) ?? []}
                      choisie={choisie}
                      blanc={blancVise && blancVise.page === folio ? blancVise : null}
                      onPassage={onPassage}
                      onRenvoi={onRenvoi}
                      nommer={nommer}
                    />
                  ),
                )}
              </div>
            ))
          : null}
      </div>
    </section>
  );
}

/** Les doubles pages : la page paire à gauche, l'impaire à droite ; une page sans vis-à-vis montré reste seule de son côté. */
function doublesPages(folios: number[]): number[][] {
  const etalees = new Map<number, number[]>();
  for (const f of folios) {
    const e = etalees.get(Math.floor(f / 2)) ?? [0, 0];
    e[f % 2 === 0 ? 0 : 1] = f;
    etalees.set(Math.floor(f / 2), e);
  }
  return [...etalees.values()];
}

const dedans = (b: BlocPlace, x: number, y: number, marge = 0) => x >= b.x - marge && x <= b.x + b.l + marge && y >= b.y - marge && y <= b.y + b.h + marge;

function PageDuLivre({
  folio, doc, rang, blocs, choisie, blanc, onPassage, onRenvoi, nommer,
}: {
  folio: number;
  doc: PDFDocumentProxy;
  rang: number;
  blocs: BlocPlace[];
  choisie: string | null;
  /** La page peu remplie visée : son blanc se voit, à l'écran seulement */
  blanc: { mm: number; x: number; y: number; l: number; h: number } | null;
  onPassage: (sceneId: string) => void;
  onRenvoi: (cible: string, depuis: string) => void;
  nommer: (sceneId: string) => string;
}) {
  const ta = useTranslations("livre.apercu");
  const [visible, setVisible] = useState(false);
  const [survol, setSurvol] = useState(false);
  const { boite, toile } = useToile<HTMLDivElement>(doc, rang, visible);

  useEffect(() => {
    const el = boite.current;
    if (!el) return;
    const obs = new IntersectionObserver(([x]) => x.isIntersecting && setVisible(true), { rootMargin: "800px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [boite]);

  const enMm = (ev: { clientX: number; clientY: number }) => {
    const r = boite.current!.getBoundingClientRect();
    return { x: ((ev.clientX - r.left) / r.width) * LARGEUR_MM, y: ((ev.clientY - r.top) / r.height) * HAUTEUR_MM };
  };
  const sous = (ev: { clientX: number; clientY: number }) => {
    const { x, y } = enMm(ev);
    const renvoi = blocs.find((b) => b.cible && dedans(b, x, y, 0.8));
    if (renvoi) return { renvoi };
    const bloc = blocs.find((b) => !b.cible && dedans(b, x, y));
    return bloc ? { bloc } : null;
  };

  // Le passage ouvert, entouré : un cadre par page, autour de ses blocs
  const siens = choisie ? blocs.filter((b) => b.scene === choisie && !b.cible) : [];
  const cadre = siens.length
    ? {
        x: Math.min(...siens.map((b) => b.x)) - 1.6,
        y: Math.min(...siens.map((b) => b.y)) - 1.6,
        l: Math.max(...siens.map((b) => b.x + b.l)) - Math.min(...siens.map((b) => b.x)) + 3.2,
        h: Math.max(...siens.map((b) => b.y + b.h)) - Math.min(...siens.map((b) => b.y)) + 3.2,
      }
    : null;
  const pc = (v: number, total: number) => `${(v / total) * 100}%`;

  return (
    <div
      ref={boite}
      className={`apercu__page${survol ? " apercu__page--survol" : ""}${blanc ? " apercu__page--visee" : ""}`}
      data-folio={folio}
      onClick={(ev) => {
        const touche = sous(ev);
        if (touche?.renvoi) onRenvoi(touche.renvoi.cible!, touche.renvoi.scene);
        else if (touche?.bloc) onPassage(touche.bloc.scene);
      }}
      onMouseMove={(ev) => setSurvol(Boolean(sous(ev)))}
      onMouseLeave={() => setSurvol(false)}
    >
      <canvas ref={toile} aria-label={ta("page", { page: folio })} role="img" />
      {cadre ? <span className="apercu__choisie" style={{ left: pc(cadre.x, LARGEUR_MM), top: pc(cadre.y, HAUTEUR_MM), width: pc(cadre.l, LARGEUR_MM), height: pc(cadre.h, HAUTEUR_MM) }} /> : null}
      {/* Pour le clavier et les lecteurs d'écran : chaque passage de la page s'ouvre aussi par un bouton */}
      <span className="vh">
        {[...new Set(blocs.filter((b) => !b.cible).map((b) => b.scene))].map((s) => (
          <button key={s} type="button" onClick={() => onPassage(s)}>
            {ta("ouvrir", { nom: nommer(s) })}
          </button>
        ))}
        {blocs.filter((b) => b.cible).map((b, i) => (
          <button key={`${b.cible}-${i}`} type="button" onClick={() => onRenvoi(b.cible!, b.scene)}>
            {ta("depuis", { de: nommer(b.scene).split(" · ")[0], vers: nommer(b.cible!).split(" · ")[0] })}
          </button>
        ))}
      </span>
      {blanc ? (
        <span className="apercu__blanc" style={{ left: pc(blanc.x, LARGEUR_MM), top: pc(blanc.y, HAUTEUR_MM), width: pc(blanc.l, LARGEUR_MM), height: pc(blanc.h, HAUTEUR_MM) }}>
          <span>{ta("mmDeBlanc", { mm: blanc.mm })}</span>
        </span>
      ) : null}
      <span className="apercu__folio">{ta("folio", { page: folio })}</span>
    </div>
  );
}

/** Dessine une page du PDF dans une toile, à la largeur de sa boîte. */
function useToile<B extends HTMLElement>(doc: PDFDocumentProxy, rang: number, visible: boolean): { boite: RefObject<B | null>; toile: RefObject<HTMLCanvasElement | null> } {
  const boite = useRef<B>(null);
  const toile = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!visible || !toile.current || !boite.current) return;
    let annule = false;
    let tache: { cancel: () => void } | null = null;
    void (async () => {
      const page = await doc.getPage(rang);
      if (annule || !toile.current || !boite.current) return;
      const largeur = boite.current.clientWidth * (window.devicePixelRatio || 1);
      const vue = page.getViewport({ scale: largeur / page.getViewport({ scale: 1 }).width });
      const t = toile.current;
      t.width = Math.round(vue.width);
      t.height = Math.round(vue.height);
      const rendu = page.render({ canvasContext: t.getContext("2d")!, viewport: vue, canvas: t });
      tache = rendu;
      await rendu.promise.catch(() => undefined);
    })();
    return () => {
      annule = true;
      tache?.cancel();
    };
  }, [visible, doc, rang]);
  return { boite, toile };
}

/**
 * La petite double page des réglages (étape 6, 15 octobre 2026) : les deux pages en vis-à-vis
 * autour d'une page du livre, telles que l'aperçu les a composées. Elle suit la saisie : chaque
 * enregistrement change l'empreinte, et l'aperçu se recompose.
 */
export function PetiteDoublePage({ source, folio, legende }: { source: SourceApercu; folio: number | null; legende: string }) {
  const { charge, calcul, erreur } = source;
  const ta = useTranslations("livre.apercu");
  const apercu = charge?.apercu ?? null;
  const etalee = apercu && folio ? (folio % 2 === 0 ? [folio, folio + 1] : [folio - 1, folio]).map((f) => (f >= 1 && f <= apercu.pages ? f : 0)) : null;
  return (
    <figure className={`petite-double${calcul && charge ? " petite-double--calcul" : ""}`}>
      <div className="petite-double__pages" aria-hidden={!etalee || undefined}>
        {charge && etalee
          ? etalee.map((f, i) =>
              f ? <PetitePage key={`${f}-${charge.apercu.empreinte}`} doc={charge.doc} rang={charge.apercu.horsPagination + f} folio={f} /> : <span key={`vide-${i}`} className="petite-double__page petite-double__page--absente" />,
            )
          : [0, 1].map((i) => <span key={i} className="petite-double__page petite-double__page--attente" />)}
      </div>
      <figcaption className="petite-double__legende" role="status">
        {calcul ? ta("miseAJour") : erreur ? erreur : !charge ? ta("serveurCourt") : folio ? legende : ta("absente")}
      </figcaption>
    </figure>
  );
}

function PetitePage({ doc, rang, folio }: { doc: PDFDocumentProxy; rang: number; folio: number }) {
  const ta = useTranslations("livre.apercu");
  const { boite, toile } = useToile<HTMLSpanElement>(doc, rang, true);
  return (
    <span ref={boite} className="petite-double__page">
      <canvas ref={toile} role="img" aria-label={ta("page", { page: folio })} />
    </span>
  );
}
