"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Bulle } from "@/composants/Bulle";
import { poser } from "@/composants/flottant";
import { PageImprimee, usePapier } from "@/composants/Papier";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import { TamponScene } from "@/composants/TamponScene";
import type { Papier } from "@/domaine/papier";
import { nomPourEleves } from "@/domaine/eleves";
import {
  compteDesFeuilles, completer, elevesACompleter, feuilles, horsFiche, repartir, surAucuneFeuille, type Feuille, type HorsFiche, type Partage, type ReglagesFiches,
} from "@/domaine/fiches";
import { couleurDeChapitre, referenceScene, type Chapitre, type ElevePlan, type Plan, type Scene } from "@/domaine/recit";
import { de } from "@/domaine/texte";
import type { ContenuDeFiche } from "@/serveur/fiches";
import { annulerRepartition, reglerFiches, repartirScenes, type SceneDonnee } from "../../actions-fiches";

const vars = (rang: number): CSSProperties => {
  const c = couleurDeChapitre(rang);
  return { "--dos": c.dos, "--bandeau": c.bandeau, "--teinte": c.teinte } as CSSProperties;
};
/** La clé de `fiches.pourquoi` et `fiches.hors` de chaque raison */
const POURQUOI: Record<HorsFiche, "sansConsigne" | "enseignant" | "rienAEcrire"> = {
  "sans-consigne": "sansConsigne",
  enseignant: "enseignant",
  "ne-s-ecrit-plus": "rienAEcrire",
};
const SANS_PARTAGE: Partage = { propositions: new Map(), sansEleve: [] };
/** Ce qui s'ajoute d'un geste à la sélection : chaque scène qui peut être choisie est dans une de ces trois sortes. */
const SORTES: { nom: "cours" | "vides" | "reprendre"; de: (s: Scene) => boolean }[] = [
  { nom: "cours", de: (s) => s.etat === "cours" && !s.texteVide },
  { nom: "vides", de: (s) => s.etat === "cours" && s.texteVide },
  { nom: "reprendre", de: (s) => s.etat === "reprendre" },
];

/** La case d'un groupe de scènes — tout le livre, ou un chapitre : cochée, vide, ou en partie. Un clic coche tout, le suivant décoche tout. */
function CaseDeGroupe({ scenes, choisies, nom, onCocher }: { scenes: Scene[]; choisies: ReadonlySet<string>; nom: string; onCocher: (ids: string[], oui: boolean) => void }) {
  const n = scenes.filter((s) => choisies.has(s.id)).length;
  return (
    <input
      type="checkbox"
      className="case"
      aria-label={nom}
      checked={n > 0 && n === scenes.length}
      ref={(el) => {
        if (el) el.indeterminate = n > 0 && n < scenes.length;
      }}
      disabled={scenes.length === 0}
      onChange={(e) => onCocher(scenes.map((s) => s.id), e.target.checked)}
    />
  );
}

/**
 * Fiches de rédaction (F07.4 ; docs/design.md, « Suivi repris après critique », « Page des
 * fiches ») : à gauche, les scènes à travailler sur papier ; à droite, comment les feuilles
 * se font, ce qui va sortir, et la feuille. Ce qui est affiché est ce qui s'imprime. En
 * « par élève », les scènes que personne n'a prises peuvent être réparties entre les élèves
 * de leur chapitre : ce n'est qu'une proposition, donnée à l'impression, après un message.
 */
export function Fiches({
  projet, plan, eleves, contenus, reglages: habitude, depart, retour, papier: papierDuCompte,
}: {
  projet: { id: string; titre: string };
  plan: Plan; eleves: ElevePlan[];
  contenus: Record<string, ContenuDeFiche>;
  /** Les réglages gardés avec le compte : l'habitude de l'enseignant (F07.4) */
  reglages: ReglagesFiches;
  /** Ce que le Suivi listait en ouvrant les fiches : les scènes cochées, l'élève choisi (F06-AC57) ; « Tout son chapitre » demande la feuille du chapitre */
  depart: { choisies: string[]; eleve: string | null; par?: "chapitre" | null };
  /** L'adresse du Suivi d'où l'on vient, avec ses filtres */
  retour: string;
  /** Le papier du compte (F16-AC17) ; null, celui du navigateur */
  papier: Papier | null;
}) {
  const t = useTranslations("fiches");
  const papier = usePapier(papierDuCompte);
  const dire = useMessage();
  const [choisies, setChoisies] = useState(() => new Set(depart.choisies));
  const [eleveId, setEleveId] = useState(depart.eleve);
  // L'habitude gardée avec le compte ; par chapitre pour cette fois, sans l'effacer, quand le Suivi demande « Tout son chapitre »
  // ou qu'aucune scène cochée n'a d'élève, où « par élève » ne donnerait aucune feuille
  const [par, setPar] = useState<"chapitre" | "eleve">(() => {
    if (depart.par) return depart.par;
    if (depart.eleve) return "eleve";
    const cochees = new Set(depart.choisies);
    const unEleve = plan.parties.some((p) => p.chapitres.some((c) => c.scenes.some((x) => cochees.has(x.id) && x.priseParEleve)));
    return unEleve ? habitude.par : "chapitre";
  });
  const [suite, setSuite] = useState(habitude.suite);
  const [repartit, setRepartit] = useState(false);
  const [plafond, setPlafond] = useState<number | null>(habitude.plafond);
  // Ce qui est gardé pour la fois suivante : ce que l'enseignant a réglé, non ce que la page a choisi pour cette fois
  const garde = useRef(habitude);
  const minuterie = useRef<number | null>(null);
  const garder = (changes: Partial<ReglagesFiches>) => {
    garde.current = { ...garde.current, ...changes };
    if (minuterie.current) window.clearTimeout(minuterie.current);
    minuterie.current = window.setTimeout(() => void reglerFiches(garde.current), 400);
  };
  const [reglages, setReglages] = useState(false);
  const [completes, setCompletes] = useState<string[]>([]);
  const [vue, setVue] = useState(0);
  const [confirme, setConfirme] = useState(false);
  // Le partage fait à la confirmation : il s'annule tant qu'on reste sur la page (F07-AC73)
  const [faites, setFaites] = useState<SceneDonnee[]>([]);
  const [occupe, setOccupe] = useState(false);
  const titreMessage = useRef<HTMLParagraphElement>(null);
  const boutonImprimer = useRef<HTMLButtonElement>(null);
  const barre = useRef<HTMLDivElement>(null);
  const fleches = useRef<HTMLDivElement>(null);
  const cadreReglages = useRef<HTMLSpanElement>(null);
  const panneauReglages = useRef<HTMLDivElement>(null);

  const nom = (e: ElevePlan) => nomPourEleves(e, eleves);
  const eleve = eleves.find((e) => e.id === eleveId) ?? null;
  const parEleve = par === "eleve";
  const chapitres = plan.parties.flatMap((p) => p.chapitres);
  const toutes = chapitres.flatMap((c) => c.scenes);
  const montree = (s: Scene) => !eleve || s.priseParEleve === eleve.id;

  // Le partage n'existe qu'en « par élève », tous élèves affichés (F07-AC60)
  const partageable = parEleve && !eleve;
  const partage: Partage = !partageable
    ? SANS_PARTAGE
    : repartit
      ? repartir(plan, eleves, choisies, plafond)
      : plafond !== null && completes.length
        ? completer(plan, eleves, choisies, plafond, completes)
        : SANS_PARTAGE;
  // Ce qui vient d'être donné reste sur les feuilles, que la page ait relu le plan ou non
  const propositions = new Map(partage.propositions);
  for (const d of faites) if (!toutes.find((s) => s.id === d.scene)?.priseParEleve) propositions.set(d.scene, d.eleve);
  const reglage = { par, eleve: eleveId, propositions };
  const lesFeuilles = feuilles(plan, eleves, choisies, reglage);
  const aucune = surAucuneFeuille(plan, choisies, reglage);
  const attribuable = (s: Scene) => (chapitres.find((c) => c.id === s.chapitreId)?.attributions.length ?? 0) > 0;
  const aRepartir = partageable && !repartit ? aucune.filter(attribuable).length : 0;
  const aCompleter = partageable && !repartit ? elevesACompleter(plan, eleves, choisies, plafond) : [];
  // Un prénom ne se clique que s'il reste une scène libre à lui proposer
  const recevrait = (id: string): boolean =>
    plafond !== null && [...completer(plan, eleves, choisies, plafond, [...completes, id]).propositions.values()].includes(id);
  const nProp = partage.propositions.size;
  const feuille = lesFeuilles[Math.min(vue, Math.max(0, lesFeuilles.length - 1))] ?? null;
  const nomDeFeuille = (f: Feuille): string => (f.eleve ? nom(f.eleve) : f.chapitres[0].chapitre.titre);
  const { scenes: nScenes, feuilles: nFeuilles } = compteDesFeuilles(lesFeuilles);
  // « 4 scènes sur 3 feuilles », « 4 scènes en 3 parties à découper », « Aucune feuille » (`decompte` du domaine)
  const decompteDesFeuilles =
    nScenes === 0 ? t("decompte.aucune") : t(suite && nFeuilles > 1 ? "decompte.aDecouper" : "decompte.feuilles", { scenes: nScenes, feuilles: nFeuilles });

  useEffect(() => {
    if (!confirme) return;
    titreMessage.current?.scrollIntoView({ block: "center" });
    titreMessage.current?.focus({ preventScroll: true });
  }, [confirme]);
  // Les réglages s'ouvrent sous la barre, sur la feuille, sans rien déplacer : le décompte et « Imprimer » restent
  // en vue pendant qu'on règle. Un clic ailleurs ou « Échap » les referme
  // Sous les flèches de la feuille quand il y en a, pour ne pas les cacher
  useLayoutEffect(() => {
    const repere = fleches.current ?? barre.current;
    if (!reglages || !repere || !panneauReglages.current) return;
    return poser(repere, panneauReglages.current, { cote: "bottom-end", ecart: 8 });
  }, [reglages]);
  useEffect(() => {
    if (!reglages) return;
    // Au moment où l'on appuie, et non au clic : un bouton du panneau que le clic fait disparaître (« Ne pas répartir »)
    // ne serait plus dans le panneau quand le clic arrive, et le refermerait
    const dehors = (e: PointerEvent) => {
      if (!cadreReglages.current?.contains(e.target as Node) && !(e.target as Element).closest?.("[data-ouvre-reglages]")) setReglages(false);
    };
    const touche = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setReglages(false);
      cadreReglages.current?.querySelector("button")?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", dehors);
    document.addEventListener("keydown", touche);
    return () => {
      document.removeEventListener("pointerdown", dehors);
      document.removeEventListener("keydown", touche);
    };
  }, [reglages]);
  // Le message refermé sans rien donner : le clavier revient au bouton qui l'avait ouvert
  const refermer = () => {
    setConfirme(false);
    window.requestAnimationFrame(() => boutonImprimer.current?.focus({ preventScroll: true }));
  };

  const cocher = (ids: string[], oui: boolean) => {
    setConfirme(false);
    setChoisies((avant) => {
      const suivant = new Set(avant);
      for (const id of ids) {
        if (oui) suivant.add(id);
        else suivant.delete(id);
      }
      return suivant;
    });
  };
  // Ce qui peut être choisi, parmi ce que la liste montre
  const cochables = toutes.filter((s) => montree(s) && horsFiche(s) === null);
  const nCochees = cochables.filter((s) => choisies.has(s.id)).length;
  const changerDeTirage = (suivant: "chapitre" | "eleve") => {
    setPar(suivant);
    garder({ par: suivant });
    // Une feuille par chapitre : plus d'élève choisi, la liste redevient entière
    if (suivant === "chapitre") setEleveId(null);
    setVue(0);
    setConfirme(false);
  };
  const choisirEleve = (id: string | null) => {
    setEleveId(id);
    setVue(0);
    setConfirme(false);
  };

  const imprimer = () => {
    // Des scènes sont proposées : un message demande d'abord de le confirmer (F07-AC59)
    if (nProp) return setConfirme(true);
    window.print();
  };
  const repartirEtImprimer = async () => {
    setOccupe(true);
    const fait = await repartirScenes(projet.id, [...partage.propositions].map(([scene, e]) => ({ scene, eleve: e })));
    setOccupe(false);
    setConfirme(false);
    if (!fait.ok) return dire({ texte: fait.erreur });
    setFaites((avant) => [...avant, ...fait.donnees]);
    setRepartit(false);
    setCompletes([]);
    const manque = nProp - fait.donnees.length;
    if (manque) dire({ texte: t("messages.dejaPrises", { n: manque }) });
    // La fenêtre d'impression s'ouvre une fois les feuilles à jour
    window.setTimeout(() => window.print(), 150);
  };
  const annuler = async () => {
    setOccupe(true);
    const fait = await annulerRepartition(projet.id, faites);
    setOccupe(false);
    if (!fait.ok) return dire({ texte: fait.erreur });
    const gardees = faites.length - fait.rendues;
    setFaites([]);
    dire({ texte: `${t("messages.rendues", { n: fait.rendues })}${gardees ? ` ${t("messages.gardees", { n: gardees })}` : ""}` });
  };

  // ——— La liste : par partie et chapitre, ce qui se choisit et ce qui ne se choisit pas ———
  const ligne = (s: Scene) => {
    const raison = horsFiche(s);
    const tenue = eleves.find((e) => e.id === s.priseParEleve);
    const proposee = eleves.find((e) => e.id === propositions.get(s.id));
    const ref = referenceScene(s.reference);
    return (
      <label key={s.id} className={`lot-scene${raison ? " lot-scene--hors" : ""}`}>
        <input
          type="checkbox"
          className="case"
          aria-label={`${ref}${s.titre ? ` ${s.titre}` : ""}${raison ? `, ${t(`pourquoi.${POURQUOI[raison]}`)}` : ""}`}
          checked={!raison && choisies.has(s.id)}
          disabled={!!raison}
          onChange={(e) => cocher([s.id], e.target.checked)}
        />
        <span className="fiche__ref">{ref}</span>
        <span className="lot-scene__titre">
          {s.titre ?? <span className="sans-consigne">{t("sansTitre")}</span>}
          {raison ? <span className="sans-consigne">{t(`pourquoi.${POURQUOI[raison]}`)}</span> : null}
        </span>
        {tenue ? (
          <span className="lot-scene__qui" title={t("sEnOccupe", { eleve: nom(tenue) })}>
            <Gommette prenom={tenue.prenom} couleur={tenue.couleur} taille="s" />
          </span>
        ) : proposee ? (
          // L'élève proposé, en pointillé : rien ne lui est donné avant l'impression
          <span className="lot-scene__qui lot-scene__qui--propose" title={t("proposee", { eleve: nom(proposee) })}>
            <Gommette prenom={proposee.prenom} couleur={proposee.couleur} taille="s" />
            <span className="vh">{t("proposeeVh", { eleve: nom(proposee) })}</span>
          </span>
        ) : null}
        <TamponScene etat={s.etat} vide={s.texteVide} />
      </label>
    );
  };
  // Les scènes d'un chapitre qui ne peuvent pas être choisies : repliées sous une ligne, qui dit pourquoi
  const horsDe = (c: Chapitre): Scene[] => c.scenes.filter((x) => montree(x) && horsFiche(x) !== null);
  const phraseHors = (scenes: Scene[]): string => {
    const n = scenes.length;
    const raisons = new Set(scenes.map((x) => horsFiche(x)));
    const une = raisons.size === 1 ? [...raisons][0] : null;
    return une ? t(`hors.${POURQUOI[une]}`, { n }) : t("hors.melees", { n });
  };
  const liste = plan.parties.flatMap((p) => {
    const lesChapitres = p.chapitres.filter((c) => c.scenes.some(montree));
    return lesChapitres.length
      ? [
          <section key={p.id} className="lot-partie">
            <h3>{p.titre}</h3>
            {lesChapitres.map((c) => (
              <fieldset key={c.id} className="lot-chap" style={vars(c.couleur)}>
                <legend>
                  {/* Le chapitre se coche d'un geste : c'est souvent lui qu'on travaille pendant une séance */}
                  <label>
                    <CaseDeGroupe scenes={cochables.filter((x) => x.chapitreId === c.id)} choisies={choisies} nom={t("toutesLesScenesDe", { nom: c.titre })} onCocher={cocher} />
                    {c.titre}
                  </label>
                  {cochables.some((x) => x.chapitreId === c.id) ? (
                    <small>
                      {t("surTotal", { n: cochables.filter((x) => x.chapitreId === c.id && choisies.has(x.id)).length, total: cochables.filter((x) => x.chapitreId === c.id).length })}
                    </small>
                  ) : null}
                </legend>
                {c.scenes.filter((x) => montree(x) && horsFiche(x) === null).map(ligne)}
                {horsDe(c).length ? (
                  <details className="lot-hors">
                    <summary>{phraseHors(horsDe(c))}</summary>
                    {horsDe(c).map(ligne)}
                  </details>
                ) : null}
              </fieldset>
            ))}
          </section>,
        ]
      : [];
  });

  // ——— Ce que la page dit du tirage, à la place où le message de demande s'ouvrira ———
  const versChapitre = (
    <button type="button" className="lien" onClick={() => changerDeTirage("chapitre")}>
      {t("versChapitre")}
    </button>
  );
  const lesRepartir = aRepartir ? (
    <>
      <button type="button" className="lien" onClick={() => { setRepartit(true); setCompletes([]); setVue(0); }}>
        {t("repartir", { n: aRepartir })}
      </button>
    </>
  ) : null;
  const une = nProp === 1 ? [...partage.propositions][0] : null;
  const nomDe = (id: string) => {
    const e = eleves.find((x) => x.id === id);
    return e ? nom(e) : t("unEleve");
  };
  const refDe = (id: string) => referenceScene(toutes.find((s) => s.id === id)?.reference ?? 0);
  const nomDeScene = (id: string) => {
    const laScene = toutes.find((x) => x.id === id);
    return laScene?.titre ? t("nomScene", { ref: referenceScene(laScene.reference), titre: laScene.titre }) : refDe(id);
  };
  // Pourquoi des scènes restent sans élève après un partage : le nombre fixé, quand leur chapitre a des élèves
  const aucunePlafond = repartit && plafond !== null && aucune.length > 0 && aucune.every(attribuable);

  const demande =
    confirme && nProp ? (
      <div
        className="lot-confirme"
        role="alertdialog"
        aria-labelledby="lot-confirme-t"
        onKeyDown={(e) => {
          if (e.key === "Escape" && !occupe) refermer();
        }}
      >
        <p id="lot-confirme-t" tabIndex={-1} ref={titreMessage}>
          <b>{une ? t("demande.une", { eleve: nomDe(une[1]), scene: nomDeScene(une[0]) }) : t("demande.plusieurs", { n: nProp })}</b>
        </p>
        <p>{une ? t("demande.uneSuite") : t("demande.plusieursSuite")}</p>
        <div>
          <button type="button" className="btn btn--primaire" disabled={occupe} aria-busy={occupe || undefined} onClick={() => void repartirEtImprimer()}>
            {t("demande.repartir")}
          </button>
          <button type="button" className="btn" disabled={occupe} onClick={refermer}>
            {t("demande.annuler")}
          </button>
        </div>
      </div>
    ) : null;

  const nePasRepartir = repartit ? (
    <button type="button" className="lien" onClick={() => { setRepartit(false); setVue(0); }}>
      {t("nePasRepartir")}
    </button>
  ) : null;
  let note = null;
  if (nProp) {
    note = (
      <p className="lot-note lot-note--prop" role="status">
        {une
          ? t("note.une", { scene: refDe(une[0]), eleve: nomDe(une[1]) })
          : t(repartit ? "note.reparties" : "note.proposees", { n: nProp })}
        {aucune.length ? (
          <span className="lot-note__reste">
            {" "}
            {aucunePlafond ? t("note.restePlafond", { n: aucune.length, plafond: plafond ?? 0 }) : t("note.reste", { n: aucune.length })}
          </span>
        ) : null}{" "}
        {nePasRepartir}
      </p>
    );
  } else if (aucune.length && repartit) {
    // Le partage demandé ne donne rien : le nombre fixé, ou un chapitre sans élève
    note = (
      <p className="lot-note">
        {aucunePlafond ? t("note.aucunePlafond", { plafond: plafond ?? 0 }) : t("note.aucune")}{" "}
        {nePasRepartir}
      </p>
    );
  } else if (aucune.length) {
    note = (
      <p className="lot-note">
        {t("note.sansEleve", { n: aucune.length, total: nScenes + aucune.length })} {lesRepartir}
      </p>
    );
  }
  // Ce que la barre en dit, en deux mots, et qui mène aux réglages
  const mention = !partageable
    ? ""
    : [nProp ? t("mention.proposees", { n: nProp }) : "", aucune.length && lesFeuilles.length ? t("mention.sansEleve", { n: aucune.length }) : ""].filter(Boolean).join(" · ");

  const rien = eleve && liste.length === 0
    ? null
    : aucune.length && !lesFeuilles.length
      ? (
        <>
          {t("rien.sansEleve")} {lesRepartir}
          {lesRepartir ? " · " : ""}
          {versChapitre}
        </>
      )
      : eleve
        ? t("rien.pourEleve", { eleve: nom(eleve) })
        : depart.choisies.length === 0 && choisies.size === 0
          ? t("rien.rienAEcrire")
          : t("rien.aucuneChoisie");

  return (
    <div className="page--fiches">
      <nav className="fil hors-impression" aria-label={t("filDAriane")}>
        <Link href={retour}>
          <Icone nom="fleche-g" />
          {t("retour")}
        </Link>
      </nav>
      {/* La ligne de titre des onglets du projet, à la même taille (révision de novembre 2026) */}
      <header className="page-tete page-tete--onglet hors-impression">
        <div>
          <h1>{t("titre")}</h1>
          <p className="lot-intro">
            {t("intro")}
            <Bulle question={t("question")}>
              <span>{t("reponse")}</span>
            </Bulle>
          </p>
        </div>
      </header>

      <div className="lot">
        <div className="lot-liste hors-impression">
          <h2 className="lot-titre">
            {eleve ? t("liste.titreDe", { eleve: nom(eleve), deEleve: de(nom(eleve)) }) : t("liste.titre")}
            {/* La liste est réduite à l'élève choisi dans le tirage : elle le dit, et s'en défait ici */}
            {eleve ? (
              <button type="button" className="lien" onClick={() => choisirEleve(null)}>
                {t("liste.toutLeLivre")}
              </button>
            ) : null}
          </h2>
          {/* Tout cocher, tout décocher, ou ajouter une sorte de scènes : chaque geste dit ce qu'il ajouterait */}
          <div className="lot-choix">
            <label className="lot-tout">
              {/* La liste réduite à un élève : la case ne coche que les siennes, et le dit */}
              <CaseDeGroupe scenes={cochables} choisies={choisies} nom={eleve ? t("liste.toutesSes") : t("liste.toutes")} onCocher={cocher} />
              <span>{eleve ? t("liste.toutesSes") : t("liste.toutes")}</span>
              <small role="status">{t("liste.cochees", { n: nCochees, total: cochables.length })}</small>
            </label>
            <p className="lot-raccourcis">
              {t("liste.ajouter")}
              {SORTES.map(({ nom: sorte, de }) => {
                const aAjouter = cochables.filter((x) => !choisies.has(x.id) && de(x));
                return (
                  <button key={sorte} type="button" className="lien" disabled={aAjouter.length === 0} onClick={() => cocher(aAjouter.map((x) => x.id), true)}>
                    {t(`sortes.${sorte}`)}
                    {aAjouter.length ? <b> +{aAjouter.length}</b> : null}
                  </button>
                );
              })}
            </p>
          </div>
          {liste.length ? (
            liste
          ) : eleve ? (
            <p className="suivi-aucun">
              {t(chapitres.some((c) => c.attributions.some((a) => a.eleveId === eleve.id)) ? "liste.aucuneScene" : "liste.aucunChapitre", { eleve: nom(eleve) })}{" "}
              <button type="button" className="lien" onClick={() => choisirEleve(null)}>
                {t("liste.tousLesEleves")}
              </button>
            </p>
          ) : (
            <p className="suivi-aucun">{t("liste.sansScene")}</p>
          )}
        </div>

        <div className="lot-apercu">
          {/* Ce qui sortira, la feuille montrée, « Imprimer » : le cas courant n'a rien à régler. Le reste est derrière « Réglages », à côté du titre */}
          <div className="lot-entete hors-impression">
            <h2 className="lot-titre">{t("reglages.titre")}</h2>
            <span className="lot-reglages" ref={cadreReglages}>
              <button type="button" className="btn" aria-expanded={reglages} aria-controls="lot-reglages" onClick={() => setReglages((o) => !o)}>
                <Icone nom="reglages" />
                <span>{t("reglages.bouton")}</span>
              </button>
              {reglages ? (
                <div id="lot-reglages" className="lot-reglages__panneau flottant" role="dialog" aria-label={t("reglages.bouton")} ref={panneauReglages}>
                  <div className="lot-reglage">
                    <span id="lot-reglage">{t("reglages.uneFeuille")}</span>
                    <div className="seg-mini" role="group" aria-labelledby="lot-reglage">
                      <button type="button" aria-pressed={!parEleve} onClick={() => changerDeTirage("chapitre")}>
                        {t("reglages.parChapitre")}
                      </button>
                      <button type="button" aria-pressed={parEleve} onClick={() => changerDeTirage("eleve")}>
                        {t("reglages.parEleve")}
                      </button>
                    </div>
                  </div>
                  {/* Tous les élèves, ou un seul : sa feuille, et ses scènes dans la liste (F07-AC56) */}
                  {parEleve ? (
                    <label className="lot-reglage">
                      <span>{t("reglages.pour")}</span>
                      <span className="suivi-champ__select lot-qui">
                        <select aria-label={t("reglages.eleve")} value={eleveId ?? ""} onChange={(e) => choisirEleve(e.target.value || null)}>
                          <option value="">{t("reglages.tousLesEleves")}</option>
                          {eleves.map((e) => (
                            <option key={e.id} value={e.id}>
                              {nom(e)}
                            </option>
                          ))}
                        </select>
                        <Icone nom="chevron-bas" />
                      </span>
                    </label>
                  ) : null}
                  <label className="lot-suite">
                    <input
                      type="checkbox"
                      className="case"
                      checked={suite}
                      onChange={(e) => {
                        setSuite(e.target.checked);
                        garder({ suite: e.target.checked });
                      }}
                    />
                    {t("reglages.suite")}
                  </label>
                  {/* Les scènes cochées que personne n'a prises : les répartir, sous un nombre, ou compléter un élève (F07-AC74, AC75) */}
                  {partageable && (aucune.length > 0 || nProp > 0) ? (
                    <div className="lot-sans-eleve">
                      <p className="lot-reglages__st">{t("reglages.sansEleve")}</p>
                      {note}
                      <div className="lot-plafond">
                        <label className="lot-plafond__phrase">
                          {t("reglages.auPlus")}
                          <input
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={99}
                            aria-label={t("reglages.auPlusNom")}
                            value={plafond ?? ""}
                            onChange={(e) => {
                              const n = Math.floor(Number(e.target.value));
                              const nombre = e.target.value !== "" && Number.isFinite(n) && n >= 1 ? Math.min(n, 99) : null;
                              setPlafond(nombre);
                              garder({ plafond: nombre });
                              setCompletes([]);
                              setConfirme(false);
                            }}
                          />
                          {t("reglages.aEcrire", { n: plafond ?? 2 })}
                        </label>
                        <Bulle question={t("reglages.question")}>
                          <span>{t("reglages.reponse1")}</span>
                          <span>{t("reglages.reponse2")}</span>
                        </Bulle>
                      </div>
            {/* Compléter un élève, à la suite de « répartir » : la même question, les scènes sans élève (F07-AC75) */}
                      {plafond !== null && aCompleter.length ? (
                        <div className="lot-completer" role="group" aria-labelledby="lot-completer-t">
                          <span id="lot-completer-t">
                            {t(aRepartir && !nProp ? "reglages.ouCompleter" : "reglages.completer", { n: plafond })}
                          </span>
                          {aCompleter.map(({ eleve: e, reste }) => {
                            const complete = completes.includes(e.id);
                            const recu = [...partage.propositions.values()].filter((id) => id === e.id).length;
                            const possible = complete || recevrait(e.id);
                            return (
                              <button
                                key={e.id}
                                type="button"
                                className="lot-eleve"
                                aria-pressed={complete}
                                aria-label={complete ? t("reglages.eleveNomPlus", { eleve: nom(e), n: reste, recu }) : t("reglages.eleveNom", { eleve: nom(e), n: reste })}
                                disabled={!possible || confirme}
                                onClick={() => {
                                  setCompletes((avant) => (complete ? avant.filter((id) => id !== e.id) : [...avant, e.id]));
                                  setVue(0);
                                }}
                              >
                                <Gommette prenom={e.prenom} couleur={e.couleur} taille="s" />
                                <span>{nom(e)}</span>
                                <b>
                                  {reste}
                                  <i data-vu={complete && recu ? "oui" : "non"}> + {recu || 1}</i>
                                </b>
                              </button>
                            );
                          })}
                          {aCompleter.some(({ eleve: e }) => !completes.includes(e.id) && !recevrait(e.id)) ? <small>{t("reglages.plusDeLibre")}</small> : null}
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </span>
          </div>
          <div className="lot-apercu__barre hors-impression" ref={barre}>
            <div className="lot-apercu__quoi">
              <p role="status">{decompteDesFeuilles}</p>
              {mention ? (
                <button
                  type="button"
                  className="lot-mention"
                  data-ouvre-reglages
                  data-attend={aucune.length ? "" : undefined}
                  onClick={() => {
                    setReglages(true);
                    // Sur petit écran, le bouton des réglages est plus bas que la barre : il vient à l'écran avec son panneau
                    cadreReglages.current?.scrollIntoView({ block: "nearest" });
                  }}
                >
                  {mention}
                </button>
              ) : null}
            </div>
            {/* Le message de demande porte alors le seul bouton plein de l'écran */}
            <button type="button" ref={boutonImprimer} className={`btn${confirme ? "" : " btn--primaire"} lot-imprimer`} disabled={!lesFeuilles.length || confirme || occupe} onClick={imprimer}>
              <Icone nom="imprimer" />
              {!lesFeuilles.length ? t("imprimer") : suite && lesFeuilles.length > 1 ? t("imprimerALaSuite") : t("imprimerN", { n: lesFeuilles.length })}
            </button>
          </div>

          <div className="lot-notes hors-impression">
            {demande}
            {faites.length && !confirme ? (
              <p className="lot-note lot-note--fait" role="status">
                <Icone nom="coche" />
                <span>{t("reparties", { n: faites.length })}</span>
                <button type="button" className="lien" disabled={occupe} onClick={() => void annuler()}>
                  {t("annulerRepartition")}
                </button>
                <small>{t("tantQue")}</small>
              </p>
            ) : null}
          </div>

          {/* Les flèches tiennent à l'aperçu, et non à la barre : leur place ne dépend pas de la longueur d'un titre */}
          {lesFeuilles.length > 1 && !suite ? (
            <div className="lot-pager hors-impression" ref={fleches}>
              <button type="button" className="btn btn--petit" aria-label={t("precedente")} disabled={vue === 0} onClick={() => setVue((v) => Math.max(0, v - 1))}>
                <Icone nom="fleche-g" />
              </button>
              <span className="lot-pager__ou" title={feuille ? nomDeFeuille(feuille) : undefined}>
                {feuille ? <b>{nomDeFeuille(feuille)}</b> : null}
                {feuille ? " · " : ""}
                {Math.min(vue, lesFeuilles.length - 1) + 1} / {lesFeuilles.length}
              </span>
              <button type="button" className="btn btn--petit" aria-label={t("suivante")} disabled={vue >= lesFeuilles.length - 1} onClick={() => setVue((v) => Math.min(lesFeuilles.length - 1, v + 1))}>
                <Icone nom="fleche" />
              </button>
            </div>
          ) : null}
          <PageImprimee papier={papier} />
          {!feuille ? (
            rien ? <p className="suivi-aucun hors-impression">{rien}</p> : null
          ) : suite ? (
            <article className="fr-feuille fr-feuille--suite" aria-label={t("apercuSuite")}>
              {lesFeuilles.map((f, i) => (
                <div key={f.cle}>
                  {i > 0 ? (
                    <p className="fr-coupe">
                      <span>{t("feuille.decouper")}</span>
                    </p>
                  ) : null}
                  <PartieDeFeuille projet={projet.titre} feuille={f} contenus={contenus} plan={plan} nom={nom} />
                </div>
              ))}
              <p className="fr-pied">{t("piedSuite")}</p>
            </article>
          ) : (
            lesFeuilles.map((f) => (
              <article
                key={f.cle}
                className="fr-feuille"
                data-vue={f === feuille ? "oui" : "non"}
                aria-label={f.eleve ? t("apercuEleve", { eleve: nom(f.eleve) }) : t("apercuChapitre", { nom: f.chapitres[0].chapitre.titre })}
              >
                <PartieDeFeuille projet={projet.titre} feuille={f} contenus={contenus} plan={plan} nom={nom} />
                <p className="fr-pied">{t("pied")}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Une feuille, ou la part d'un élève ou d'un chapitre quand elles se suivent : le projet,
 * le chapitre et le prénom ; puis chaque scène sous sa référence, avec sa consigne, ce qui
 * est déjà écrit, la reprise demandée et les choix de fin. Aucune place pour écrire :
 * l'élève écrit sur son cahier (F07-AC52).
 */
function PartieDeFeuille({
  projet, feuille, contenus, plan, nom,
}: {
  projet: string; feuille: Feuille; contenus: Record<string, ContenuDeFiche>; plan: Plan; nom: (e: ElevePlan) => string;
}) {
  const t = useTranslations("fiches.feuille");
  const tc = useTranslations("composants");
  const premiere = feuille.chapitres[0];
  const choixDe = (s: Scene): string[] => plan.liens.filter((l) => l.sceneId === s.id && !l.cache && l.libelle.trim()).map((l) => l.libelle);
  const scene = (s: Scene, chapitre: Chapitre) => {
    const c = contenus[s.id];
    const choix = choixDe(s);
    return (
      <li key={s.id} className="fr-scene">
        <span className="fr-num">{referenceScene(s.reference)}</span>
        <div className="fr-corps">
          <h3>{s.titre ?? chapitre.titre}</h3>
          <p className="fr-consigne">{s.consigne}</p>
          {/* La liste de vérification, avec une case à cocher sur le papier en se relisant (F07.4, 9 novembre 2026) */}
          {s.verification?.length ? (
            <>
              <p className="fr-lib">{tc("verification.titreEleve").replace(/\s*:$/, "")}</p>
              <ul className="fr-verif">
                {s.verification.map((v) => (
                  <li key={v}>
                    <span className="fr-case" aria-hidden="true" />
                    {v}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {c?.texte.length ? (
            <>
              <p className="fr-lib">{t("dejaEcrit")}</p>
              <div className="fr-texte">
                {c.texte.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </>
          ) : null}
          {c?.remarque !== null && c?.remarque !== undefined ? (
            <>
              <p className="fr-lib">{t("aReprendre")}</p>
              <p className="fr-reprise">{c.remarque || t("sansRemarque")}</p>
            </>
          ) : null}
          {choix.length ? <p className="fr-choix">{t("choix", { phrases: choix.join(" · ") })}</p> : null}
        </div>
        {c?.image ? (
          <span className="fr-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/${c.image}?v=1`} alt="" />
          </span>
        ) : null}
      </li>
    );
  };
  return (
    <section className="fr-partie" style={vars(premiere.chapitre.couleur)}>
      <header className="fr-tete">
        <p>
          {projet} · <b>{feuille.chapitres.map((x) => x.chapitre.titre).join(", ")}</b>
        </p>
        <p>
          {t("prenom")} {feuille.eleve ? <b>{nom(feuille.eleve)}</b> : "______________"}
        </p>
      </header>
      <p className="fr-mode">{t("mode", { reference: referenceScene(premiere.scenes[0].reference) })}</p>
      {feuille.chapitres.map(({ chapitre, scenes }) => (
        <div key={chapitre.id}>
          {/* Un élève de plusieurs chapitres : ses scènes rangées par chapitre (F07-AC72) */}
          {feuille.chapitres.length > 1 ? <p className="fr-chapitre">{chapitre.titre}</p> : null}
          <ol className="fr-liste">{scenes.map((s) => scene(s, chapitre))}</ol>
        </div>
      ))}
    </section>
  );
}
