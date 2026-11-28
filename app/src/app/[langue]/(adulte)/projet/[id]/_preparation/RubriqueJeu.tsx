"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useEnregistrement } from "@/composants/Enregistrement";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import {
  nouvelleSection, resumeFeuille, TYPES_SECTION, type Feuille, type Formule, type Objet, type Preparation, type Section, type SigneAction, type TypeSection,
} from "@/domaine/preparation";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { Signes } from "@/composants/Signes";
import { useAidesIa } from "@/composants/AidesIa";
import { Panneau, PiedFermer } from "@/composants/Panneau";
import { reglerFicheDeLObjet } from "../../actions-personnages";
import { PourLesImages } from "./Personnages";
import { enregistrerFormule, enregistrerObjet, reglerJeu, supprimerFormule, supprimerObjet } from "../../actions-preparation";
import type { ProjetDuCarnet } from "./Etape";
import styles from "./preparation.module.css";
import { ChampTexte } from "@/composants/dictee/ChampDictable";
import { Bulle } from "@/composants/Bulle";

/**
 * L'étape facultative « Le jeu » (F04.2) : les objets de l'histoire et, dans un récit à choix,
 * les formules d'action, la feuille d'aventure, le dé et les règles du jeu. En récit classique,
 * « Les objets » : les objets seuls.
 */
export function RubriqueJeu({ projet, preparation }: { projet: ProjetDuCarnet; preparation: Preparation }) {
  const t = useTranslations("preparation.jeu");
  const aChoix = projet.recit === "choix";
  const deClasse = projet.organisation === "classe";
  const titre = aChoix ? t("objetsEtFormules") : t("objetsDeLHistoire");
  return (
    <section className={styles.facultatif__corps} aria-label={titre}>
      <div className={styles.jeu}>
        <div className={aChoix ? styles.cols : undefined}>
          <Objets projetId={projet.id} objets={preparation.objets} deClasse={deClasse} />
          {aChoix ? <Formules projetId={projet.id} formules={preparation.formules} /> : null}
        </div>
        {aChoix ? (
          <>
            <details className={styles.pli}>
              <summary>
                <Icone nom="feuille" />
                {t("feuille")}
                <span className={styles.pli__etat}>
                  {preparation.feuille.sections.length === 0
                    ? t("feuilleFacultative")
                    : preparation.feuille.on
                      ? resumeFeuille(preparation.feuille, t("compteur")) || t("feuilleComposee")
                      : t("feuilleNonImprimee")}
                </span>
              </summary>
              <EditionFeuille projetId={projet.id} depart={preparation.feuille} langue={projet.langue} />
            </details>
            <details className={styles.pli}>
              <summary>
                <Icone nom="noter" />
                {t("regles")}
                <span className={styles.pli__etat}>{preparation.regles.trim() ? t("reglesEcrites") : t("reglesFacultatives")}</span>
              </summary>
              <Regles projetId={projet.id} depart={preparation.regles} />
            </details>
          </>
        ) : null}
      </div>
    </section>
  );
}

/** Identifiant d'une section ou d'un compteur ajoutés à la feuille. */
const identifiant = (prefixe: string): string => `${prefixe}${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;

function Objets({ projetId, objets, deClasse }: { projetId: string; objets: Objet[]; deClasse: boolean }) {
  const t = useTranslations("preparation.jeu");
  const dire = useMessage();
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [neufNom, setNeufNom] = useState("");
  const [neufDescription, setNeufDescription] = useState("");
  const [ajout, setAjout] = useState(false);
  const courant = objets.find((o) => o.id === ouvert) ?? null;

  const ajouter = async () => {
    const fait = await enregistrerObjet(projetId, null, neufNom, neufDescription);
    if (!fait.ok) return dire({ texte: fait.erreur });
    setNeufNom("");
    setNeufDescription("");
  };

  return (
    <section className={styles.col} aria-labelledby="jeu-objets">
      <h3 id="jeu-objets">
        <Icone nom="sac" />
        {t("objetsDeLHistoire")} <span className={styles.compte}>{objets.length}</span>
      </h3>
      <p className={styles.aide}>
        {t("article")}{" "}
        <Bulle question={t("quiVoit")}>{deClasse ? t("voitClasse") : t("voitSeul")}</Bulle>
      </p>
      <ul className={styles.liste}>
        {objets.map((o) => (
          <li key={o.id}>
            <span className={`recit ${styles.liste__nom}`}>
              {o.imageId ? (
                // eslint-disable-next-line @next/next/no-img-element -- image de référence, déjà réduite
                <img className={styles.liste__vignette} src={`/images/${o.imageId}?v=1`} alt="" loading="lazy" />
              ) : null}
              <span>{o.nom}</span>
            </span>
            <span className={styles.liste__desc}>{o.description}</span>
            <button type="button" className={styles.modifier} aria-label={t("modifierObjet", { nom: o.nom })} title={t("modifier")} onClick={() => setOuvert(o.id)}>
              <Icone nom="crayon" />
            </button>
          </li>
        ))}
      </ul>
      {objets.length === 0 && !ajout ? <p className={styles.vide}>{t("aucunObjet")}</p> : null}
      {ajout ? (
        <form
          className={styles.ajout}
          onSubmit={(e) => {
            e.preventDefault();
            void ajouter();
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setAjout(false);
          }}
        >
          <label className={styles.champ}>
            <span>{t("nouvelObjet")}</span>
            <input className="pchamp" type="text" maxLength={60} autoFocus placeholder={t("objetExemple")} value={neufNom} onChange={(e) => setNeufNom(e.target.value)} />
          </label>
          <label className={styles.champ}>
            <span>{t("description")}</span>
            <input className="pchamp" type="text" maxLength={120} placeholder={t("roleExemple")} value={neufDescription} onChange={(e) => setNeufDescription(e.target.value)} />
          </label>
          <button type="submit" className="btn" disabled={!neufNom.trim()}>
            <Icone nom="plus" />
            {t("ajouter")}
          </button>
        </form>
      ) : (
        <p className={styles.ouvrirAjout}>
          <button type="button" className="btn btn--petit" onClick={() => setAjout(true)}>
            <Icone nom="plus" />
            {t("ajouterObjet")}
          </button>
        </p>
      )}
      {courant ? (
        <PanneauObjet
          key={courant.id}
          projetId={projetId}
          objet={courant}
          onFermer={() => setOuvert(null)}
          onSupprime={() => {
            setOuvert(null);
            dire({ texte: t("objetSupprime", { nom: courant.nom }), annuler: () => void enregistrerObjet(projetId, null, courant.nom, courant.description) });
          }}
        />
      ) : null}
    </section>
  );
}

/**
 * Un objet de l'histoire, dans le panneau des réglages, comme un personnage : son nom, sa
 * description, puis « Pour les images » (F10.2) ; chaque champ s'enregistre après une courte pause.
 */
function PanneauObjet({ projetId, objet, onFermer, onSupprime }: { projetId: string; objet: Objet; onFermer: () => void; onSupprime: () => void }) {
  const { proposer } = useAidesIa();
  const t = useTranslations("preparation.jeu");
  const dire = useMessage();
  const e = useEnregistrement();
  const [nom, setNom] = useState(objet.nom);
  const [description, setDescription] = useState(objet.description);
  const [fiche, setFiche] = useState(objet.fiche ?? "");
  const regler = (n: string, d: string) => {
    if (n.trim()) e.prevoir(() => enregistrerObjet(projetId, objet.id, n, d), 700, "objet");
  };
  const fermer = () => {
    void e.partir();
    onFermer();
  };
  return (
    <Panneau titre={nom.trim() || objet.nom} sous={t("objet")} onFermer={fermer} pied={<PiedFermer enregistre={e.enregistre} enCours={e.enCours} onFermer={fermer} />}>
      <section>
        <h3>
          <label htmlFor="objet-nom">{t("nomArticle")}</label>
        </h3>
        <input
          className="pchamp"
          id="objet-nom"
          data-focus=""
          type="text"
          maxLength={60}
          value={nom}
          onChange={(ev) => {
            setNom(ev.target.value);
            regler(ev.target.value, description);
          }}
          onBlur={() => void e.partir()}
        />
        <p>{t("renommer")}</p>
      </section>
      <section>
        <h3>
          <label htmlFor="objet-desc">{t("descriptionAuteurs")}</label>
        </h3>
        <input
          className="pchamp"
          id="objet-desc"
          type="text"
          maxLength={120}
          value={description}
          onChange={(ev) => {
            setDescription(ev.target.value);
            regler(nom, ev.target.value);
          }}
          onBlur={() => void e.partir()}
        />
      </section>
      <PourLesImages
        sorte="objet"
        id={objet.id}
        projetId={projetId}
        nom={nom.trim() || objet.nom}
        fiche={fiche}
        referenceId={objet.imageId ?? null}
        proposer={proposer}
        avantDeDemander={() => e.partir()}
        onFiche={(v) => {
          setFiche(v);
          e.prevoir(() => reglerFicheDeLObjet(objet.id, v), 700, "fiche");
        }}
      />
      <p className={styles.finDuPanneau}>
        <button
          type="button"
          className={`lien ${styles.supprimerCarte}`}
          onClick={async () => {
            await e.partir();
            const fait = await supprimerObjet(projetId, objet.id);
            if (fait.ok) onSupprime();
            else dire({ texte: fait.erreur });
          }}
        >
          <Icone nom="corbeille" />
          {t("supprimerDeLaListe")}
        </button>
      </p>
    </Panneau>
  );
}

function Formules({ projetId, formules }: { projetId: string; formules: Formule[] }) {
  const t = useTranslations("preparation.jeu");
  const tc = useTranslations("composants");
  const dire = useMessage();
  const [edite, setEdite] = useState<string | null>(null);
  const [texte, setTexte] = useState("");
  const [signe, setSigne] = useState<SigneAction>("crayon");
  const [neuf, setNeuf] = useState("");
  const [signeNeuf, setSigneNeuf] = useState<SigneAction>("crayon");
  const [ajout, setAjout] = useState(false);
  return (
    <section className={styles.col} aria-labelledby="jeu-formules">
      <h3 id="jeu-formules">
        <Icone nom="noter" />
        {t("formules")} <span className={styles.compte}>{formules.length}</span>
      </h3>
      <p className={styles.aide}>
        {t("formulesAide")}{" "}
        <Bulle question={t("ouServent")}>{t("ouServentReponse")}</Bulle>
      </p>
      <ul className={styles.liste}>
        {formules.map((f) =>
          edite === f.id ? (
            <li key={f.id} className={styles.edition}>
              <label className={styles.champ}>
                <span>{t("formule")}</span>
                <input className="pchamp" type="text" maxLength={140} value={texte} onChange={(e) => setTexte(e.target.value)} />
              </label>
              <div className={styles.champ}>
                <span>{t("signe")}</span>
                <Signes valeur={signe} onChange={setSigne} libelle={t("signe")} />
              </div>
              <p className={styles.aide}>{t("modifierFormuleAide")}</p>
              <div className={styles.actions}>
                <button
                  type="button"
                  className="btn btn--petit btn--primaire"
                  onClick={async () => {
                    const fait = await enregistrerFormule(projetId, f.id, texte, signe);
                    if (fait.ok) setEdite(null);
                    else dire({ texte: fait.erreur });
                  }}
                >
                  {t("enregistrer")}
                </button>
                <button type="button" className="btn btn--petit" onClick={() => setEdite(null)}>
                  {tc("annuler")}
                </button>
                <button
                  type="button"
                  className="btn btn--petit"
                  onClick={async () => {
                    const fait = await supprimerFormule(projetId, f.id);
                    setEdite(null);
                    dire(fait.ok ? { texte: t("formuleSupprimee"), annuler: () => void enregistrerFormule(projetId, null, f.texte, f.signe) } : { texte: fait.erreur });
                  }}
                >
                  <Icone nom="corbeille" />
                  {t("supprimer")}
                </button>
              </div>
            </li>
          ) : (
            <li key={f.id}>
              <span className={`recit ${styles.formule_action}`}>
                <Icone nom={f.signe} />
                {f.texte}
              </span>
              <button
                type="button"
                className={styles.modifier}
                aria-label={t("modifierFormule", { texte: f.texte })}
                title={t("modifier")}
                onClick={() => {
                  setTexte(f.texte);
                  setSigne(f.signe);
                  setEdite(f.id);
                }}
              >
                <Icone nom="crayon" />
              </button>
            </li>
          ),
        )}
      </ul>
      {formules.length === 0 && !ajout ? <p className={styles.vide}>{t("aucuneFormule")}</p> : null}
      {ajout ? (
        <form
          className={`${styles.ajout} ${styles.ajout_une}`}
          onSubmit={async (e) => {
            e.preventDefault();
            const fait = await enregistrerFormule(projetId, null, neuf, signeNeuf);
            if (fait.ok) {
              setNeuf("");
              setSigneNeuf("crayon");
            }
            else dire({ texte: fait.erreur });
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setAjout(false);
          }}
        >
          <label className={styles.champ}>
            <span>{t("nouvelleFormule")}</span>
            <input className="pchamp" type="text" maxLength={140} autoFocus placeholder={t("formuleExemple")} value={neuf} onChange={(e) => setNeuf(e.target.value)} />
          </label>
          <Signes valeur={signeNeuf} onChange={setSigneNeuf} libelle={t("signeNouvelle")} />
          <button type="submit" className="btn" disabled={!neuf.trim()}>
            <Icone nom="plus" />
            {t("ajouter")}
          </button>
        </form>
      ) : (
        <p className={styles.ouvrirAjout}>
          <button type="button" className="btn btn--petit" onClick={() => setAjout(true)}>
            <Icone nom="plus" />
            {t("ajouterFormule")}
          </button>
        </p>
      )}
    </section>
  );
}

function EditionFeuille({ projetId, depart, langue }: { projetId: string; depart: Feuille; langue: LangueDuLivre }) {
  const t = useTranslations("preparation.jeu");
  const tc = useTranslations("composants");
  const [feuille, setFeuille] = useState<Feuille>(depart);
  const e = useEnregistrement();
  const changer = (suite: Feuille, delai = 600) => {
    setFeuille(suite);
    e.prevoir(() => reglerJeu(projetId, { feuille: suite }), delai);
  };
  const section = (id: string, maj: (s: Section) => Section) => changer({ ...feuille, sections: feuille.sections.map((s) => (s.id === id ? maj(s) : s)) });
  const bouger = (i: number, pas: number) => {
    const suite = [...feuille.sections];
    [suite[i], suite[i + pas]] = [suite[i + pas], suite[i]];
    changer({ ...feuille, sections: suite }, 0);
  };

  return (
    <div className={styles.feuille}>
      <label className="inter">
        <input type="checkbox" role="switch" checked={feuille.on} onChange={(ev) => changer({ ...feuille, on: ev.target.checked }, 0)} />
        <span className="inter__piste" aria-hidden="true" />
        <span>{t("inclure")}</span>
      </label>
      {feuille.sections.length === 0 ? <p className={styles.aide}>{t("sansSection")}</p> : null}
      <ol className={styles.sections} aria-label={t("sections")}>
        {feuille.sections.map((s, i) => (
          <li key={s.id}>
            <div className={styles.section__tete}>
              <span className={styles.section__type}>{t(`types.${s.type}.nom`)}</span>
              <label className={styles.section__titre}>
                <span className="vh">{t("titreSection")}</span>
                <input className="pchamp" type="text" maxLength={40} placeholder={t("titreSection")} value={s.titre} onChange={(ev) => section(s.id, (x) => ({ ...x, titre: ev.target.value }))} />
              </label>
              <button type="button" className="btn btn--discret btn--petit" disabled={i === 0} aria-label={t("monter", { titre: s.titre })} onClick={() => bouger(i, -1)}>
                <Icone nom="chevron-haut" />
              </button>
              <button type="button" className="btn btn--discret btn--petit" disabled={i === feuille.sections.length - 1} aria-label={t("descendre", { titre: s.titre })} onClick={() => bouger(i, 1)}>
                <Icone nom="chevron-bas" />
              </button>
              <button
                type="button"
                className="btn btn--discret btn--petit"
                aria-label={t("supprimerSection", { titre: s.titre })}
                onClick={() => changer({ ...feuille, sections: feuille.sections.filter((x) => x.id !== s.id) }, 0)}
              >
                <Icone nom="corbeille" />
              </button>
            </div>
            {s.type === "compteurs" ? (
              <>
                <ul className={styles.compteurs}>
                  {s.compteurs.map((c) => (
                    <li key={c.id}>
                      <label className={styles.champ}>
                        <span>{t("nom")}</span>
                        <input
                          className="pchamp"
                          type="text"
                          maxLength={24}
                          value={c.nom}
                          onChange={(ev) => section(s.id, (x) => (x.type === "compteurs" ? { ...x, compteurs: x.compteurs.map((y) => (y.id === c.id ? { ...y, nom: ev.target.value } : y)) } : x))}
                        />
                      </label>
                      <label className={`${styles.champ} ${styles.nombre}`}>
                        <span>{t("valeurInitiale")}</span>
                        <input
                          className="pchamp"
                          type="number"
                          min={0}
                          max={99}
                          value={c.depart}
                          onChange={(ev) =>
                            section(s.id, (x) =>
                              x.type === "compteurs" ? { ...x, compteurs: x.compteurs.map((y) => (y.id === c.id ? { ...y, depart: Math.min(99, Math.max(0, Number(ev.target.value) || 0)) } : y)) } : x,
                            )
                          }
                        />
                      </label>
                      {s.compteurs.length > 1 ? (
                        <button
                          type="button"
                          className="btn btn--discret btn--petit"
                          aria-label={t("supprimerCompteur", { nom: c.nom })}
                          onClick={() => section(s.id, (x) => (x.type === "compteurs" ? { ...x, compteurs: x.compteurs.filter((y) => y.id !== c.id) } : x))}
                        >
                          <Icone nom="corbeille" />
                        </button>
                      ) : null}
                    </li>
                  ))}
                </ul>
                {s.compteurs.length < 8 ? (
                  <button
                    type="button"
                    className="lien"
                    onClick={() => section(s.id, (x) => (x.type === "compteurs" ? { ...x, compteurs: [...x.compteurs, { id: identifiant("c"), nom: "", depart: 0 }] } : x))}
                  >
                    {t("ajouterCompteur")}
                  </button>
                ) : null}
              </>
            ) : s.type === "liste" ? (
              <label className={`${styles.champ} ${styles.nombre} ${styles.enLigne}`}>
                <span>{t("lignes")}</span>
                <input
                  className="pchamp"
                  type="number"
                  min={3}
                  max={14}
                  value={s.lignes}
                  onChange={(ev) => section(s.id, (x) => (x.type === "liste" ? { ...x, lignes: Math.min(14, Math.max(3, Number(ev.target.value) || 3)) } : x))}
                />
              </label>
            ) : (
              <p className={styles.aide}>{t("notesAide")}</p>
            )}
          </li>
        ))}
      </ol>
      {feuille.sections.length < 12 ? (
        <div className={styles.actions}>
          <span className={styles.aide}>{t("ajouterSection")}</span>
          {(Object.keys(TYPES_SECTION) as TypeSection[]).map((type) => (
            <button key={type} type="button" className="btn btn--petit" title={t(`types.${type}.aide`)} onClick={() => changer({ ...feuille, sections: [...feuille.sections, nouvelleSection(type, identifiant("s"), langue)] }, 0)}>
              <Icone nom="plus" />
              {t(`types.${type}.nom`)}
            </button>
          ))}
        </div>
      ) : null}
      <fieldset className={styles.des}>
        <legend>{t("des")}</legend>
        {([0, 1, 2] as const).map((n) => (
          <label key={n}>
            <input type="radio" name="feuille-des" checked={feuille.des === n} onChange={() => changer({ ...feuille, des: n }, 0)} />
            <span>{n === 0 ? t("aucunDe") : n === 1 ? t("unDe") : t("deuxDes")}</span>
          </label>
        ))}
      </fieldset>
      <p className={styles.etat} role="status">
        {e.enCours ? tc("enregistrement") : e.erreur ? e.erreur : e.enregistre ? tc("enregistre") : ""}
      </p>
    </div>
  );
}

function Regles({ projetId, depart }: { projetId: string; depart: string }) {
  const t = useTranslations("preparation.jeu");
  const tc = useTranslations("composants");
  const [texte, setTexte] = useState(depart);
  const e = useEnregistrement();
  return (
    <div className={styles.feuille}>
      <label className={styles.aide} htmlFor="regles-du-jeu">
        {t("reglesAide")}
      </label>
      <ChampTexte
        id="regles-du-jeu"
        className={`pchamp ${styles.texte}`}
        rows={6}
        maxLength={6000}
        value={texte}
        onChange={(ev) => {
          setTexte(ev.target.value);
          e.prevoir(() => reglerJeu(projetId, { regles: ev.target.value }));
        }}
        onBlur={() => void e.partir()}
      />
      <p className={styles.etat} role="status">
        {e.enCours ? tc("enregistrement") : e.erreur ? e.erreur : e.enregistre ? tc("enregistre") : ""}
      </p>
    </div>
  );
}
