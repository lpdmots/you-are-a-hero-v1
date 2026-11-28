"use client";

import { closestCenter, DndContext, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove, rectSortingStrategy, SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AideDesChemins, Chemins } from "@/composants/Chemins";
import { Dialogue } from "@/composants/Dialogue";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { ImageRepere } from "@/composants/ImageRepere";
import { Menu } from "@/composants/Menu";
import { TamponScene } from "@/composants/TamponScene";
import { useMessage } from "@/composants/Messages";
import { Prise, useAnnoncesDuTirer, useCapteurs } from "@/composants/Tirer";
import type { LienDeChemin } from "@/domaine/chemins";
import { nomPourEleves, type Eleve } from "@/domaine/eleves";
import { sEcrit } from "@/domaine/etats";
import { couleurDeChapitre, referenceScene } from "@/domaine/recit";
import { majuscule } from "@/domaine/texte";
import type { ChapitreEleve as Chapitre, SceneEleve } from "@/serveur/recit-eleve";
import { ajouterScene, annulerGeste, placerScene, prendreScenes, supprimerScene, titrerScene } from "../../actions";
import styles from "../../travail.module.css";

export function ChapitreEleve({
  chapitre, prof, nomDonne, moi, eleves, vue = "scenes",
}: {
  chapitre: Chapitre; prof: string; moi: string; eleves: Eleve[];
  /** L'adulte a-t-il écrit le nom que lisent les élèves ? */
  nomDonne: "oui" | "non";
  /** Deux vues du même chapitre, en récit à choix : ses fiches, ou ses chemins (F03-AC18) */
  vue?: "scenes" | "chemins";
}) {
  const t = useTranslations("eleveScene.chapitre");
  const tc = useTranslations("eleveScene.commun");
  const tirer = useAnnoncesDuTirer();
  const dire = useMessage();
  const routeur = useRouter();
  const capteurs = useCapteurs();
  const organise = chapitre.profil === "organisation";
  const [local, setLocal] = useState<{ base: Chapitre; scenes: SceneEleve[] } | null>(null);
  const [attente, setAttente] = useState(false);
  const [renomme, setRenomme] = useState<{ id: string; titre: string } | null>(null);
  const [aSupprimer, setASupprimer] = useState<SceneEleve | null>(null);
  // Les scènes cochées pour s'en occuper : une ou plusieurs, sans que les suivantes s'y ajoutent (F06-AC38, AC39)
  const [choisies, setChoisies] = useState<string[]>([]);
  // La fiche qu'on vient de poser ne s'ouvre pas : le relâchement de la souris n'est pas un clic
  const vientDeTirer = useRef(false);
  const scenes = local?.base === chapitre ? local.scenes : chapitre.scenes;
  const c = couleurDeChapitre(chapitre.couleur);
  const enChemins = vue === "chemins" && chapitre.aChoix && scenes.length > 0;
  // Les chemins tels que l'élève les lit : le départ quand la lecture est ouverte, les fins, sans lien caché tracé
  // ni chemin venu d'ailleurs (F03-AC50 révisé)
  const chemins = useMemo(
    () => ({
      noeuds: scenes.map((s) => ({
        id: s.id, reference: s.reference, titre: s.titre, etat: s.etat, vide: s.texteVide, lien: `/travail/scene/${s.id}?de=chemins`,
        depart: chapitre.reperes?.depart === s.id, fin: chapitre.reperes?.fins.includes(s.id) ?? false,
        suiteCachee: chapitre.reperes?.suitesCachees.includes(s.id) ?? false,
        // Qui écrit la scène, dit à l'élève (F03-AC66) : « Toi » sur la sienne, le prénom d'un camarade, le nom de l'enseignant
        qui: s.prise === null ? undefined : s.prise.par === "moi" ? t("toi") : s.prise.par === "eleve" ? nomPourEleves(s.prise.eleve, eleves) : majuscule(prof),
      })),
      liens: chapitre.liens.map(
        (l, i, tous): LienDeChemin => ({
          id: l.renvoiId, de: l.sceneId, libelle: l.libelle, cache: false, vers: l.cibleId,
          // Une phrase qui mène à plusieurs scènes : ses renvois se suivent, avec le même libellé, et gardent un seul onglet
          choix: `${l.sceneId}:${tous.findLastIndex((m, j) => j <= i && (j === 0 || tous[j - 1].sceneId !== m.sceneId || tous[j - 1].libelle !== m.libelle))}`,
          ailleurs: l.chapitreCible ? { chapitre: l.chapitreCible } : undefined,
          manque: l.manque ?? undefined,
        }),
      ),
      entrees: [],
    }),
    [scenes, chapitre.liens, chapitre.reperes, eleves, prof, t],
  );

  const ajouter = async () => {
    setAttente(true);
    const fait = await ajouterScene(chapitre.id);
    setAttente(false);
    // La première scène d'un chapitre à choix : on reste sur « Scènes », où l'on continue d'ajouter, plutôt que
    // de basculer d'office sur « Chemins », qui n'a pas « Ajouter une scène »
    if (fait.ok && scenes.length === 0 && chapitre.aChoix) routeur.replace(`/travail/chapitre/${chapitre.id}?vue=scenes`, { scroll: false });
    // Le titre se demande tout de suite sur la nouvelle fiche, plutôt que dans le menu « ··· »
    if (fait.ok) setRenomme({ id: fait.id, titre: "" });
    dire({ texte: fait.ok ? t("ajoutee", { ref: referenceScene(fait.reference) }) : fait.erreur });
  };
  const renommer = async () => {
    if (!renomme) return;
    const fait = await titrerScene(renomme.id, renomme.titre);
    if (!fait.ok) return dire({ texte: fait.erreur });
    setRenomme(null);
  };
  const supprimer = async (scene: SceneEleve) => {
    setAttente(true);
    const fait = await supprimerScene(scene.id);
    setAttente(false);
    setASupprimer(null);
    dire({ texte: fait.ok ? t("supprimee", { ref: referenceScene(scene.reference) }) : fait.erreur });
  };
  const finDeplacement = ({ active, over }: DragEndEvent) => {
    const de = chapitre.scenes.findIndex((s) => s.id === active.id);
    const vers = over ? chapitre.scenes.findIndex((s) => s.id === over.id) : -1;
    if (de < 0 || vers < 0 || de === vers) return;
    const suite = arrayMove(chapitre.scenes, de, vers);
    setLocal({ base: chapitre, scenes: suite });
    const scene = chapitre.scenes[de];
    void placerScene(scene.id, vers).then((fait) => {
      if (!fait.ok) {
        setLocal(null);
        return dire({ texte: fait.erreur });
      }
      const apres = suite[vers + 1];
      dire({
        texte: apres ? t("placeeAvant", { ref: referenceScene(scene.reference), autre: referenceScene(apres.reference) }) : t("placeeFin", { ref: referenceScene(scene.reference) }),
        annuler: () => void placerScene(scene.id, de),
      });
    });
  };

  // Ce que l'élève fera en ouvrant la scène : écrire s'il le peut, lire sinon (F03-AC17, F06-AC20).
  // « Reprendre » ne désigne que la correction après une remarque de l'enseignant.
  const ouvrir = (s: SceneEleve): string =>
    !chapitre.profil || s.arrete || s.prise?.par === "enseignant" || s.prise?.par === "eleve" || !sEcrit(s.etat)
      ? t("ouvrir.lire")
      : s.etat === "reprendre"
        ? t("ouvrir.reprendre")
        : s.texteVide
          ? t("ouvrir.ecrire")
          : t("ouvrir.continuer");

  // Une scène se prend tant qu'elle s'écrit : libre, ou celle d'un camarade, après l'avoir prévenu (F06.3).
  // Ni la sienne, ni celle de l'enseignant, ni celle où l'élève est arrêté (F06-AC62, F08-AC31).
  const prenable = (s: SceneEleve): boolean => !!chapitre.profil && sEcrit(s.etat) && !s.arrete && s.prise?.par !== "moi" && s.prise?.par !== "enseignant";
  const cochees = scenes.filter((s) => choisies.includes(s.id) && prenable(s));
  const dejaPrises = cochees.filter((s) => s.prise?.par === "eleve");
  const nomDe = (s: SceneEleve): string => (s.prise?.par === "eleve" ? nomPourEleves(s.prise.eleve, eleves) : "");
  const prendre = async (lesquelles: SceneEleve[]) => {
    if (lesquelles.length === 0) return;
    setAttente(true);
    const fait = await prendreScenes(lesquelles.map((s) => ({ scene: s.id, vu: s.prise?.par === "eleve" ? s.prise.eleve.id : null })));
    setAttente(false);
    setChoisies([]);
    if (!fait.ok) return dire({ texte: fait.erreur });
    const prises = lesquelles.filter((s) => fait.prises.includes(s.id));
    const reprises = prises.filter((s) => s.prise?.par === "eleve");
    // Une scène qui a changé de main pendant qu'il choisissait : il reçoit les autres, et lit laquelle ne l'était plus
    const changees = lesquelles.filter((s) => fait.changees.some((x) => x.scene === s.id));
    const phrases = [
      prises.length ? t("prises", { refs: prises.map((s) => referenceScene(s.reference)).join(", ") }) : "",
      reprises.length ? t("aLaPlace", { liste: reprises.map((s) => `${referenceScene(s.reference)} (${nomDe(s)})`).join(", ") }) : "",
      changees.length
        ? t("changees", { refs: changees.map((s) => referenceScene(s.reference)).join(", "), n: changees.length })
        : "",
    ];
    dire({
      texte: phrases.filter(Boolean).join(" "),
      annuler: prises.length ? () => void Promise.all(prises.map((s) => annulerGeste(s.id))) : undefined,
    });
  };
  const fiche = (s: SceneEleve, prise: ReactNode) => (
    <article className={`fiche fiche--ouvrable${prise ? " se-tire" : ""}${s.prise?.par === "moi" ? " fiche--mienne" : ""}`}>
      <Link
        className="fiche__cible"
        href={`/travail/scene/${s.id}`}
        aria-label={s.titre ? t("ouvrirSceneTitre", { action: ouvrir(s), ref: referenceScene(s.reference), titre: s.titre }) : t("ouvrirScene", { action: ouvrir(s), ref: referenceScene(s.reference) })}
        draggable={false}
      />
      <div className="fiche__tete">
        {prise}
        {prenable(s) ? (
          <label className="fiche__choisir">
            <input
              type="checkbox"
              aria-label={t("choisir", { ref: referenceScene(s.reference) })}
              checked={choisies.includes(s.id)}
              onChange={(e) => setChoisies((avant) => (e.target.checked ? [...avant, s.id] : avant.filter((id) => id !== s.id)))}
            />
          </label>
        ) : null}
        <span className="fiche__ref">{referenceScene(s.reference)}</span>
        <TamponScene etat={s.etat} vide={s.texteVide} />
        {organise ? (
          <Menu libelle={t("autresCommandes", { ref: referenceScene(s.reference) })} discret>
            {(fermer) => (
              <>
                <button type="button" onClick={() => { fermer(); setRenomme({ id: s.id, titre: s.titre ?? "" }); }}>
                  {s.titre ? t("changerTitre") : t("donnerTitre")}
                </button>
                {/* Un élève supprime la scène qu'il a créée lui-même, pas celle de l'enseignant (F06-AC87) */}
                {s.creeParMoi ? (
                  <button type="button" onClick={() => { fermer(); setASupprimer(s); }}>
                    {t("supprimer")}
                  </button>
                ) : null}
              </>
            )}
          </Menu>
        ) : null}
      </div>
      {renomme?.id === s.id ? (
        <form
          className={styles.renommer}
          onSubmit={(e) => {
            e.preventDefault();
            void renommer();
          }}
        >
          <label className="vh" htmlFor={`titre-${s.id}`}>
            {t("titreScene")}
          </label>
          <input id={`titre-${s.id}`} className="pchamp" type="text" maxLength={120} placeholder={t("titreScene")} autoFocus value={renomme.titre} onChange={(e) => setRenomme({ id: s.id, titre: e.target.value })} />
          <button type="submit" className="btn btn--petit btn--primaire">
            {t("enregistrer")}
          </button>
          <button type="button" className="btn btn--petit" onClick={() => setRenomme(null)}>
            {tc("annuler")}
          </button>
        </form>
      ) : (
        <p className={`fiche__titre${s.titre ? "" : " fiche__titre--vide"}`}>{s.titre ?? t("sansTitre")}</p>
      )}
      {s.consigne ? <p className="fiche__consigne">{s.consigne}</p> : null}
      {s.arrete ? (
        <p className="fiche__arret">
          <Icone nom="apart" />
          {tc("arret", { prof: majuscule(prof) })}
        </p>
      ) : null}
      <div className="fiche__pied">
        {s.prise ? (
          s.prise.par === "moi" ? (
            // Sa scène se repère d'un coup d'œil : le liseré et le ruban de « Ton chapitre », sur « Mon travail »
            <p className="fiche__qui">
              <span className="cahier__ruban">
                <Icone nom="crayon" />
                {tc("tuTenOccupes")}
              </span>
            </p>
          ) : (
            <p className="fiche__qui">
              {s.prise.par === "eleve" ? <Gommette prenom={s.prise.eleve.prenom} couleur={s.prise.eleve.couleur} taille="s" /> : null}
              <b>{t("sEnOccupe", { nom: s.prise.par === "eleve" ? nomPourEleves(s.prise.eleve, eleves) : majuscule(prof) })}</b>
            </p>
          )
        ) : (
          <span />
        )}
        <span className="fiche__ouvrir" aria-hidden="true">
          {ouvrir(s)}
          <Icone nom="fleche" />
        </span>
      </div>
    </article>
  );

  return (
    <div
      className="sur-chapitre"
      // La barre de sélection, collée en bas, ne recouvre pas les dernières fiches
      style={{ "--dos": c.dos, "--bandeau": c.bandeau, "--teinte": c.teinte, paddingBottom: cochees.length && vue !== "chemins" ? 140 : undefined } as CSSProperties}
    >
      <nav className="fil" aria-label={tc("filAriane")}>
        <Link href="/travail">
          <Icone nom="fleche-g" />
          {tc("retourTravail")}
        </Link>
      </nav>
      {/* Un bandeau bas dès que le chapitre a ses deux vues : le schéma remplit la hauteur de la fenêtre, et la bascule
          ne bouge pas de « Scènes » à « Chemins » (F03.1, « Chemins en atelier ») */}
      <header className={`chap-bandeau${chapitre.aChoix && scenes.length > 0 ? " chap-bandeau--compact" : ""}`}>
        <div className="chap-bandeau__image">
          <ImageRepere repere={chapitre} graine={chapitre.id} prioritaire />
        </div>
        <div className="chap-bandeau__texte">
          <h1>{chapitre.titre}</h1>
          <p className="chap-meta">
            {t("meta", { partie: chapitre.partie, n: chapitre.scenes.length })}
          </p>
          {chapitre.camarades.length ? (
            <ul className="chap-eleves" aria-label={t("elevesDuChapitre")}>
              {chapitre.camarades.map((e) => (
                <li key={e.id}>
                  <Gommette prenom={e.prenom} couleur={e.couleur} taille="s" />
                  {e.id === moi ? t("toi") : nomPourEleves(e, eleves)}
                </li>
              ))}
            </ul>
          ) : null}
          {chapitre.resume ? (
            <details className="chap-resume">
              <summary>{t("ouSePasse")}</summary>
              <p>{chapitre.resume}</p>
            </details>
          ) : null}
        </div>
        {organise || (chapitre.aChoix && scenes.length > 0) ? (
          <div className="chap-actions">
            {/* La bascule dans le bandeau, avec son « i », comme chez l'adulte */}
            {chapitre.aChoix && scenes.length > 0 ? (
              <span className="chap-actions__vue">
                <div className="bascule" role="group" aria-label={t("vue")}>
                  <button type="button" aria-pressed={vue === "chemins"} onClick={() => routeur.replace(`/travail/chapitre/${chapitre.id}`, { scroll: false })}>
                    <Icone nom="chemins" />
                    {t("chemins")}
                  </button>
                  <button type="button" aria-pressed={vue === "scenes"} onClick={() => routeur.replace(`/travail/chapitre/${chapitre.id}?vue=scenes`, { scroll: false })}>
                    <Icone nom="feuille" />
                    {t("scenes")}
                  </button>
                </div>
                {enChemins ? <AideDesChemins pourEleve /> : null}
              </span>
            ) : null}
            {organise && !enChemins && scenes.length > 0 ? (
              <button type="button" className="btn btn--primaire" disabled={attente} aria-busy={attente || undefined} onClick={() => void ajouter()}>
                <Icone nom="plus" />
                {t("ajouterScene")}
              </button>
            ) : null}
          </div>
        ) : null}
      </header>

      {!chapitre.profil ? (
        <div className={`${styles.outils} chap-note`}>
          <p>{t("pasLeTien")}</p>
        </div>
      ) : null}

      {enChemins ? (
        <Chemins pourEleve sansRegard={!chapitre.profil} {...chemins} />
      ) : scenes.length === 0 ? (
        <div className="vide-chap">
          <p>{organise ? t("videOrganise") : t("videProf", { prof: majuscule(prof) })}</p>
          {/* Le bouton sous sa phrase, pas en haut à droite de la page */}
          {organise ? (
            <button type="button" className="btn btn--primaire" disabled={attente} aria-busy={attente || undefined} onClick={() => void ajouter()}>
              <Icone nom="plus" />
              {t("ajouterScene")}
            </button>
          ) : null}
        </div>
      ) : organise && scenes.length > 1 ? (
        <DndContext
          id="chapitre-eleve"
          sensors={capteurs}
          collisionDetection={closestCenter}
          accessibility={{
            announcements: tirer.annonces((id) => {
              const s = scenes.find((x) => x.id === id);
              return s ? referenceScene(s.reference) : t("laScene");
            }),
            screenReaderInstructions: tirer.consignes,
          }}
          onDragStart={() => {
            vientDeTirer.current = true;
          }}
          onDragCancel={() => {
            setTimeout(() => (vientDeTirer.current = false), 80);
          }}
          onDragEnd={(e) => {
            setTimeout(() => (vientDeTirer.current = false), 80);
            finDeplacement(e);
          }}
        >
          <SortableContext items={scenes.map((s) => s.id)} strategy={rectSortingStrategy}>
            <ul
              className="fiches"
              style={{ marginTop: 22 }}
              onClickCapture={(e) => {
                if (!vientDeTirer.current) return;
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              {scenes.map((s) => (
                <FicheTiree key={s.id} id={s.id} nom={referenceScene(s.reference)}>
                  {(prise) => fiche(s, prise)}
                </FicheTiree>
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      ) : (
        <ul className="fiches" style={{ marginTop: 22 }}>
          {scenes.map((s) => (
            <li key={s.id}>{fiche(s, null)}</li>
          ))}
        </ul>
      )}

      {/* La sélection : ce qu'on vient de cocher, qui s'en occupe déjà, et le geste (F06-AC38, AC41) */}
      {cochees.length && vue !== "chemins" ? (
        <div className="selection" role="region" aria-label={t("selection")}>
          <p className="selection__compte">
            {t.rich("compte", { n: cochees.length, refs: cochees.map((s) => referenceScene(s.reference)).join(", "), b: (m) => <b>{m}</b> })}
          </p>
          {dejaPrises.length ? (
            <p className="selection__avert">
              <Icone nom="main" />
              <span>
                {dejaPrises.map((s) => t("dejaPrise", { ref: referenceScene(s.reference), nom: nomDe(s) })).join(" · ")}.{" "}
                {t("parle", { n: new Set(dejaPrises.map(nomDe)).size, prof, nomDonne })}
              </span>
            </p>
          ) : null}
          <div className="selection__actions">
            {dejaPrises.length && dejaPrises.length < cochees.length ? (
              <button type="button" className="btn" disabled={attente} onClick={() => void prendre(cochees.filter((s) => !s.prise))}>
                {t("seulementLibres")}
              </button>
            ) : null}
            <button type="button" className="btn btn--primaire" disabled={attente} aria-busy={attente || undefined} onClick={() => void prendre(cochees)}>
              <Icone nom="main" />
              {t("jeMenOccupe", { n: cochees.length })}
            </button>
            <button type="button" className="btn btn--discret" onClick={() => setChoisies([])}>
              {tc("annuler")}
            </button>
          </div>
        </div>
      ) : null}

      {aSupprimer ? (
        <Dialogue
          titre={t("supprimerTitre", { ref: referenceScene(aSupprimer.reference) })}
          onFermer={() => setASupprimer(null)}
          boutons={
            <button type="button" className="btn btn--danger" disabled={attente} aria-busy={attente || undefined} onClick={() => void supprimer(aSupprimer)}>
              {t("supprimerScene")}
            </button>
          }
        >
          <ul className="dialogue__faits">
            <li>{t("pasRetrouver")}</li>
            <li>{t("profRemettra", { prof: majuscule(prof) })}</li>
          </ul>
        </Dialogue>
      ) : null}
    </div>
  );
}

function FicheTiree({ id, nom, children }: { id: string; nom: string; children: (prise: ReactNode) => ReactNode }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id });
  return (
    <li ref={setNodeRef} className={isDragging ? "est-tiree" : undefined} style={{ transform: CSS.Translate.toString(transform), transition }} {...listeners}>
      {children(<Prise nom={nom} ref={setActivatorNodeRef} {...attributes} />)}
    </li>
  );
}
