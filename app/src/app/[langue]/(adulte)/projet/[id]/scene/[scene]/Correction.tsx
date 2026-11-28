"use client";

import { useLocale, useTranslations } from "next-intl";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useAidesIa } from "@/composants/AidesIa";
import { TexteLu } from "@/composants/copie/Blocs";
import type { AutreTexte } from "@/composants/copie/Copie";
import type { Livre } from "@/composants/copie/contexte";
import { Icone } from "@/composants/Icone";
import { Menu } from "@/composants/Menu";
import { useMessage } from "@/composants/Messages";
import { DEGRES, marquesDansLaCopie, type Degre } from "@/domaine/aides-ia";
import {
  cibleDe, changementsDe, compterMots, FACTEURS, longueurReglable, MEME_LONGUEUR, MOTS_DEMANDES, segmentsParParagraphe, type Longueur, type Proposition,
} from "@/domaine/correction";
import type { Texte } from "@/domaine/copie";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { formaterNombre } from "@/langues/formats";
import type { TexteDeScene } from "@/serveur/copie";
import type { ReponseCorrection } from "@/serveur/correction";
import { annulerLaCorrection, garderLaCorrection } from "../../../actions-correction";
import { appelerUneAide } from "@/composants/PlusDEtoiles";

/**
 * L'aide à la correction, dans la page de scène (F13.1) : « Corriger » et son degré dans
 * l'en-tête de la copie ; aux degrés 1 à 3, les changements marqués au stylo dans la copie,
 * chacun gardé ou refusé d'un clic ; aux degrés 4 et 5, le texte et la proposition côte à
 * côte. Rien ne s'applique sans « Garder les changements » ou « Mettre ce texte dans la
 * scène » (F13-AC02) ; ensuite, « Annuler » quelques secondes. L'état de la scène, ses choix et
 * ses remises ne changent pas (F13-AC03, AC04).
 */

type Revue = {
  degre: Degre;
  /** La version et le texte sur lesquels se fonde la proposition, relus par le serveur */
  version: number;
  texte: Texte;
  propositions: Proposition[];
  /** Degrés 1 à 3 : les changements refusés, par leur numéro */
  refuses: number[];
  /** Degrés 4 et 5 : ce que montre un téléphone, qui n'a la place que d'un texte */
  onglet: "scene" | "proposition";
  /** Degrés 4 et 5 : la longueur demandée */
  longueur: Longueur;
  reste: string | null;
};

type Phase = null | { sorte: "demande"; degre: Degre } | { sorte: "change" } | ({ sorte: "revue" } & Revue);

/** « ×1,5 », « ≈ 300 mots », ou rien pour la même longueur : `nomDeLongueur` du domaine, dans la langue de l'écran. */
function useNomDeLongueur(): (l: Longueur) => string | null {
  const t = useTranslations("scene");
  const langue = useLocale();
  return (l) => ("mots" in l ? t("environMots", { mots: String(l.mots) }) : l.facteur === 1 ? null : t("correction.facteur", { facteur: formaterNombre(langue, l.facteur) }));
}

export function useCorrection({
  sceneId, version, selection, livre, consigne, mots, avantDePartir, enAttente, relire, onRemplace,
}: {
  sceneId: string;
  /** Les mots du récit et de la sélection, lus quand la liste des degrés s'ouvre */
  mots: () => { tout: number; selection: number };
  /** La consigne de la scène, montrée au-dessus du côte à côte au degré 5 */
  consigne: string;
  /** La version que la page montre, à jour à chaque enregistrement */
  version: () => number;
  /** Les paragraphes que touche la sélection de l'adulte : « Corriger la sélection » */
  selection: string[] | null;
  livre: Livre;
  /** Ce que l'adulte vient de taper s'enregistre d'abord : la demande part sur ce texte */
  avantDePartir: () => Promise<boolean>;
  /** Une frappe pas encore enregistrée : le texte a changé depuis la demande */
  enAttente: () => boolean;
  /** Le texte a changé ailleurs : la page relit la scène avant de redemander */
  relire: () => Promise<void>;
  onRemplace: (suite: TexteDeScene) => void;
}) {
  const t = useTranslations("scene.correction");
  const ts = useTranslations("scene");
  const tm = useTranslations("metier");
  const nomDeLongueur = useNomDeLongueur();
  const aides = useAidesIa();
  const dire = useMessage();
  const [degre, setDegre] = useState<Degre>(aides.degre);
  // Aux degrés 4 et 5 : la même longueur par défaut, pour cette demande seulement (F13.1)
  const [longueur, setLongueur] = useState<Longueur>(MEME_LONGUEUR);
  const [phase, setPhase] = useState<Phase>(null);
  const [occupe, setOccupe] = useState(false);

  const corriger = async (pour: Degre = degre, sur: string[] | null = selection) => {
    if (phase?.sorte === "demande") return;
    setPhase({ sorte: "demande", degre: pour });
    if (!(await avantDePartir())) {
      setPhase(null);
      return dire({ texte: ts("pasEnregistre") });
    }
    const depuis = version();
    let r: ReponseCorrection;
    try {
      const reponse = await appelerUneAide("/ia/correction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scene: sceneId, version: depuis, degre: pour, selection: sur, longueur: longueurReglable(pour) ? longueur : undefined }),
      });
      r = reponse.status === 401 ? { ok: false, message: tm("ia.reconnecter") } : ((await reponse.json()) as ReponseCorrection);
    } catch {
      r = { ok: false, message: ts("aideMuette") };
    }
    if (!r.ok) {
      if (r.change) return setPhase({ sorte: "change" });
      setPhase(null);
      return dire({ texte: r.message });
    }
    // L'adulte a écrit pendant la demande : la proposition ne vaut plus pour ce texte
    if (version() !== depuis || enAttente()) return setPhase({ sorte: "change" });
    const n = changementsDe(r.propositions);
    if (n === 0) {
      setPhase(null);
      return dire({ texte: `${t("rien", { degre: pour })}${r.reste ? ` ${r.reste}` : ""}` });
    }
    setPhase({ sorte: "revue", degre: pour, version: r.version, texte: r.texte, propositions: r.propositions, refuses: [], onglet: "proposition", reste: r.reste, longueur: longueurReglable(pour) ? longueur : MEME_LONGUEUR });
  };

  const redemander = async () => {
    setPhase(null);
    await relire();
    void corriger();
  };

  const garder = async (revue: Revue) => {
    setOccupe(true);
    const fait = await garderLaCorrection(sceneId, revue.version, revue.propositions, revue.refuses);
    setOccupe(false);
    if (!fait.ok) {
      if (fait.change) return setPhase({ sorte: "change" });
      return dire({ texte: fait.message });
    }
    setPhase(null);
    onRemplace(fait.scene);
    const gardes = marquesDansLaCopie(revue.degre) ? changementsDe(revue.propositions) - revue.refuses.length : null;
    const apres = fait.scene.version;
    dire({
      texte: gardes === null ? t("propositionMise") : t("gardes", { n: gardes }),
      annuler: () => void annuler(revue.texte, apres),
    });
  };

  const annuler = async (texte: Texte, apres: number) => {
    if (!(await avantDePartir())) return dire({ texte: ts("changeEntreTemps") });
    const fait = await annulerLaCorrection(sceneId, apres, texte);
    if (!fait.ok) return dire({ texte: fait.message });
    onRemplace(fait.scene);
    dire({ texte: t("retrouve") });
  };

  const revue = phase?.sorte === "revue" ? phase : null;
  const regler = (suite: Partial<Revue>) => setPhase((p) => (p?.sorte === "revue" ? { ...p, ...suite } : p));

  // Le bouton et le degré, dans l'en-tête de la copie ; rien quand les aides sont éteintes (F13)
  const barre = aides.proposer ? (
    <span className="corriger">
      <button
        type="button"
        className="outil outil--texte outil--ia"
        title={t("demander")}
        disabled={phase?.sorte === "demande"}
        aria-busy={phase?.sorte === "demande"}
        // Le bouton ne prend pas le curseur à la copie : la sélection reste
        onMouseDown={(ev) => ev.preventDefault()}
        onClick={() => void corriger()}
      >
        <Icone nom="ia" />
        {/* Seul le libellé du moment s'affiche : la pastille, calée à droite, grandit vers la gauche et le degré ne bouge pas */}
        <span className="outil__deux">
          <span aria-hidden={!!selection || phase?.sorte === "demande"} className={selection || phase?.sorte === "demande" ? "est-cache" : undefined}>{t("corriger")}</span>
          <span aria-hidden={!selection || phase?.sorte === "demande"} className={selection && phase?.sorte !== "demande" ? undefined : "est-cache"}>{t("corrigerSelection")}</span>
          <span aria-hidden={phase?.sorte !== "demande"} className={phase?.sorte === "demande" ? undefined : "est-cache"}>{t("enCours")}</span>
        </span>
      </button>
      <Menu
        fixe
        libelle={
          longueurReglable(degre) && nomDeLongueur(longueur)
            ? t("libelleLongueur", { degre, nom: tm(`degres.d${degre}`), longueur: nomDeLongueur(longueur)! })
            : t("libelle", { degre, nom: tm(`degres.d${degre}`) })
        }
        // Le nom du degré se lit dans la liste et en tête de la proposition : l'en-tête de la copie n'a la place que du numéro
        bouton={
          <span title={t("degreNom", { degre, nom: tm(`degres.d${degre}`) })}>
            {longueurReglable(degre) && nomDeLongueur(longueur) ? t("degreLongueur", { degre, longueur: nomDeLongueur(longueur)! }) : t("degre", { degre })}
            <Icone nom="chevron-bas" />
          </span>
        }
      >
        {(fermer) => (
          <div role="group" aria-label={t("degres")}>
            {DEGRES.map((d) => (
              <button
                key={d}
                type="button"
                className="corriger__degre"
                role="menuitemradio"
                aria-checked={d === degre}
                onMouseDown={(ev) => ev.preventDefault()}
                onClick={() => {
                  setDegre(d);
                  // Aux degrés 4 et 5, la liste reste ouverte : la longueur se règle dessous
                  if (!longueurReglable(d)) fermer();
                }}
              >
                <b>
                  {t("degreNom", { degre: d, nom: tm(`degres.d${d}`) })}
                  {d === aides.degre ? <small>{t("parDefaut")}</small> : null}
                </b>
                <span>{t(`roles.d${d}`)}</span>
                {d === degre ? <Icone nom="coche" /> : null}
              </button>
            ))}
            {longueurReglable(degre) ? (
              <ReglageLongueur longueur={longueur} actuels={selection ? mots().selection : mots().tout} sur={selection ? "selection" : "texte"} onChoisir={setLongueur} fermer={fermer} />
            ) : null}
          </div>
        )}
      </Menu>
    </span>
  ) : null;

  const note =
    phase?.sorte === "change" ? (
      <div className="note note--attend" role="status">
        <Icone nom="horloge" />
        <p>{tm("ia.texteChange")}</p>
        <span className="note__cmd">
          <button type="button" className="btn btn--petit btn--ia" onClick={() => void redemander()}>
            <Icone nom="ia" />
            {ts("redemander")}
          </button>
          <button type="button" className="lien" onClick={() => setPhase(null)}>
            {ts("laisser")}
          </button>
        </span>
      </div>
    ) : null;

  let autre: AutreTexte | null = null;
  if (revue) {
    const enLigne = <EnTete degre={revue.degre} longueur={revue.longueur} />;
    if (marquesDansLaCopie(revue.degre)) {
      const total = changementsDe(revue.propositions);
      const refuses = revue.refuses.length;
      autre = {
        barre: enLigne,
        corps: (
          <Marques
            revue={revue}
            livre={livre}
            onBasculer={(n) => regler({ refuses: revue.refuses.includes(n) ? revue.refuses.filter((x) => x !== n) : [...revue.refuses, n] })}
          />
        ),
        pied: (
          <>
            <p className="corr-compte" role="status">
              {t("compte", { n: total - refuses, total: String(total) })}
              <span> {t("cliquez")}</span>
              {revue.reste ? <span className="corr-reste"> {revue.reste}</span> : null}
            </p>
            <span className="corr-cmd">
              <button type="button" className="btn" disabled={occupe} onClick={() => setPhase(null)}>
                {ts("laisser")}
              </button>
              <button type="button" className="btn btn--primaire" disabled={occupe || refuses === total} onClick={() => void garder(revue)}>
                <Icone nom="coche" />
                {t("garder")}
              </button>
            </span>
          </>
        ),
      };
    } else {
      autre = {
        barre: enLigne,
        corps: (
          <CoteACote
            revue={revue}
            livre={livre}
            consigne={consigne}
            onOnglet={(onglet) => regler({ onglet })}
            onModifier={(id, apres) => regler({ propositions: revue.propositions.map((p) => (p.id === id ? { ...p, apres } : p)) })}
          />
        ),
        pied: (
          <>
            <p className="corr-compte">
              {t("mots", { avant: String(compterMots(revue.propositions.map((p) => p.avant).join(" "))), apres: String(compterMots(revue.propositions.map((p) => p.apres).join(" "))) })}
              <span> {ts("seModifie")}</span>
              {revue.reste ? <span className="corr-reste"> {revue.reste}</span> : null}
            </p>
            <span className="corr-cmd">
              <button type="button" className="btn" disabled={occupe} onClick={() => setPhase(null)}>
                {ts("laisser")}
              </button>
              <button
                type="button"
                className="btn btn--primaire"
                disabled={occupe || revue.propositions.some((p) => !p.apres.trim())}
                onClick={() => void garder(revue)}
              >
                <Icone nom="coche" />
                {ts("mettreDansLaScene")}
              </button>
            </span>
          </>
        ),
      };
    }
  }

  return { barre, note, autre, large: !!revue && !marquesDansLaCopie(revue.degre), enCours: phase !== null };
}

function EnTete({ degre, longueur }: { degre: Degre; longueur: Longueur }) {
  const t = useTranslations("scene.correction");
  const tm = useTranslations("metier");
  const nomDeLongueur = useNomDeLongueur();
  const l = longueurReglable(degre) ? nomDeLongueur(longueur) : null;
  return (
    <span className="copie__lecture corr-tete">
      <Icone nom="ia" />
      {t("enTete", { degre, nom: tm(`degres.d${degre}`) })}
      {l ? ` · ${l}` : ""}
    </span>
  );
}

/**
 * La longueur de la proposition, aux degrés 4 et 5 : « Même longueur », « ×1,5 », « ×2 », ou
 * un nombre de mots approximatif. Chaque facteur dit ce qu'il donne en mots.
 */
function ReglageLongueur({
  longueur, actuels, sur, onChoisir, fermer,
}: { longueur: Longueur; actuels: number; /** Le texte entier ou la sélection */ sur: "texte" | "selection"; onChoisir: (l: Longueur) => void; fermer: () => void }) {
  const t = useTranslations("scene.correction");
  const ts = useTranslations("scene");
  const nomDeLongueur = useNomDeLongueur();
  const [saisie, setSaisie] = useState("mots" in longueur ? String(longueur.mots) : "");
  return (
    <div className="corriger__longueur" role="group" aria-label={t("longueurProposition")}>
      <div className="corriger__facteurs">
        <b>{t("longueur")}</b>
        {FACTEURS.map((f) => {
          const choisi = !("mots" in longueur) && longueur.facteur === f;
          const cible = cibleDe({ facteur: f }, actuels);
          return (
            <button
              key={f}
              type="button"
              aria-pressed={choisi}
              title={cible ? t("environ", { mots: String(cible) }) : t(sur === "selection" ? "commeSelection" : "commeTexte", { mots: String(actuels) })}
              onMouseDown={(ev) => ev.preventDefault()}
              onClick={() => {
                setSaisie("");
                onChoisir({ facteur: f });
                fermer();
              }}
            >
              {f === 1 ? t("memeLongueur") : nomDeLongueur({ facteur: f })}
            </button>
          );
        })}
      </div>
      <label className="corriger__mots">
        {t("ouEnviron")}
        <input
          type="number"
          inputMode="numeric"
          min={MOTS_DEMANDES.min}
          max={MOTS_DEMANDES.max}
          step={10}
          value={saisie}
          placeholder={t("exemple")}
          aria-label={ts("nombreDeMots")}
          onChange={(ev) => {
            setSaisie(ev.target.value);
            const n = Number(ev.target.value);
            onChoisir(ev.target.value.trim() && Number.isFinite(n) && n > 0 ? { mots: Math.min(MOTS_DEMANDES.max, Math.max(MOTS_DEMANDES.min, Math.round(n))) } : MEME_LONGUEUR);
          }}
          onKeyDown={(ev) => {
            if (ev.key === "Enter") {
              ev.preventDefault();
              fermer();
            }
          }}
        />
        {t("motsUnite")} <span className="corriger__compte">{t(sur === "selection" ? "selectionActuelle" : "texteActuel", { mots: String(actuels) })}</span>
      </label>
    </div>
  );
}

/** Un changement dit à voix haute : ses mots, ou, pour la ponctuation et les espaces, chaque espace en « ␣ ». */
const enClair = (t: string): string => (/[\p{L}\p{N}]/u.test(t) ? t.trim() : t.replace(/[ \u00a0\u202f]/g, "␣"));

/** Degrés 1 à 3 : la copie, en lecture, avec les changements au stylo. */
function Marques({ revue, livre, onBasculer }: { revue: Revue; livre: Livre; onBasculer: (n: number) => void }) {
  const t = useTranslations("scene.correction");
  const segments = segmentsParParagraphe(revue.propositions);
  return (
    <TexteLu
      texte={revue.texte}
      libelle={t("dansLeTexte")}
      livre={livre}
      className="corr-texte"
      paragraphe={(bloc) => {
        const s = segments.get(bloc.id);
        if (!s) return null;
        return (
          <p className="corr-p">
            {s.map((seg, k) => {
              if (seg.sorte === "pareil") return <span key={k}>{seg.avant}</span>;
              const refuse = revue.refuses.includes(seg.n);
              const avant = enClair(seg.retire);
              const apres = enClair(seg.ajoute);
              const nom = !avant ? t("ajouter", { apres }) : !apres ? t("retirer", { avant }) : t("devient", { avant, apres });
              return (
                <button
                  key={k}
                  type="button"
                  className={`corr${refuse ? " corr--refuse" : ""}`}
                  aria-pressed={!refuse}
                  aria-label={t(refuse ? "refuse" : "garde", { n: String(seg.n + 1), nom })}
                  title={refuse ? t("retablir") : t("refuser")}
                  onClick={() => onBasculer(seg.n)}
                >
                  {refuse ? (
                    seg.retire ? <span className="corr__laisse">{seg.retire}</span> : <span className="corr__vide" aria-hidden="true">‸</span>
                  ) : (
                    <>
                      {seg.retire ? <del>{seg.retire}</del> : null}
                      {seg.ajoute ? <ins>{seg.ajoute}</ins> : null}
                    </>
                  )}
                </button>
              );
            })}
          </p>
        );
      }}
    />
  );
}

/** Degrés 4 et 5 : le texte de la scène et la proposition, côte à côte ; un onglet chacun sur téléphone. */
function CoteACote({
  revue, livre, consigne, onOnglet, onModifier,
}: { revue: Revue; livre: Livre; consigne: string; onOnglet: (o: Revue["onglet"]) => void; onModifier: (id: string, apres: string) => void }) {
  const t = useTranslations("scene.correction");
  const parId = new Map(revue.propositions.map((p) => [p.id, p]));
  return (
    <div className="corr-cote" data-onglet={revue.onglet}>
      {/* Au degré 5, la proposition se juge d'après la consigne : elle reste sous les yeux, la colonne de droite étant repliée */}
      {revue.degre === 5 && consigne.trim() ? (
        <p className="corr-consigne">
          <b>{t("consigne")}</b> {consigne.trim()}
        </p>
      ) : null}
      <div className="corr-cote__onglets" role="tablist" aria-label={t("comparer")}>
        <button type="button" role="tab" aria-selected={revue.onglet === "scene"} onClick={() => onOnglet("scene")}>
          {t("texteActuelTitre")}
        </button>
        <button type="button" role="tab" aria-selected={revue.onglet === "proposition"} onClick={() => onOnglet("proposition")}>
          <Icone nom="ia" />
          {t("proposition")}
        </button>
      </div>
      <section className="corr-cote__col" data-col="scene" aria-labelledby="corr-scene-t">
        <h3 id="corr-scene-t">{t("texteActuelTitre")}</h3>
        <TexteLu texte={revue.texte} libelle={t("telQuIlEst")} livre={livre} />
      </section>
      <section className="corr-cote__col corr-cote__col--prop" data-col="proposition" aria-labelledby="corr-prop-t">
        <h3 id="corr-prop-t">
          <Icone nom="ia" />
          {t("proposition")}
        </h3>
        <TexteLu
          texte={revue.texte}
          libelle={t("modifiable")}
          livre={livre}
          paragraphe={(bloc) => {
            const p = parId.get(bloc.id);
            return p ? <Champ langue={livre.langue} valeur={p.apres} change={p.apres !== p.avant} onChange={(v) => onModifier(p.id, v)} /> : null;
          }}
        />
      </section>
    </div>
  );
}

/** Un paragraphe de la proposition, modifiable, qui grandit avec son texte. */
export function Champ({ valeur, change, langue, onChange }: { valeur: string; change: boolean; /** La langue du livre, pour l'orthographe du navigateur */ langue: LangueDuLivre; onChange: (v: string) => void }): ReactNode {
  const t = useTranslations("scene.correction");
  const ref = useRef<HTMLTextAreaElement>(null);
  // La hauteur suit le texte, et la largeur : un champ mesuré caché, ou avant que l'écran tourne, se remesure
  useLayoutEffect(() => {
    const t = ref.current;
    if (!t) return;
    const mesurer = () => {
      t.style.height = "auto";
      t.style.height = `${t.scrollHeight}px`;
    };
    mesurer();
    const observe = new ResizeObserver(mesurer);
    observe.observe(t);
    return () => observe.disconnect();
  }, [valeur]);
  return (
    <textarea
      ref={ref}
      className={`corr-champ${change ? " corr-champ--change" : ""}`}
      aria-label={t("paragraphe")}
      rows={1}
      value={valeur}
      spellCheck
      lang={langue}
      onChange={(ev) => onChange(ev.target.value.replace(/\n/g, " "))}
    />
  );
}
