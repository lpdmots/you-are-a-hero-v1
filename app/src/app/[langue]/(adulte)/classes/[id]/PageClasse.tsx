"use client";

import Link from "next/link";
import { useLocale, useTimeZone, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAttente } from "@/composants/Attente";
import { Dialogue } from "@/composants/Dialogue";
import { Gommette, PlacesVides } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { Menu } from "@/composants/Menu";
import { MessageAuChargement } from "@/composants/MessageAuChargement";
import { useMessage } from "@/composants/Messages";
import { formerIdentifiant, identifiantConvient, identifiantPourClasse } from "@/domaine/acces";
import { libelleAnnee } from "@/domaine/annee";
import { villeDuFuseau } from "@/domaine/fuseaux";
import { de } from "@/domaine/texte";
import { trier } from "@/domaine/eleves";
import type { AgeDesLecteurs } from "@/domaine/aides-ia";
import { formaterDate } from "@/langues/formats";
import type { Langue } from "@/langues/langues";
import type { Classe } from "@/serveur/lectures";
import { AideClasses } from "../AideClasses";
import { horairesEnTexte } from "../MesClasses";
import {
  annulerRetrait, changerMotDePasse, proposerMotDePasse, reglerLangueEtFuseau, renommerClasse, retirerEleve, rouvrirClasse,
  supprimerClasse, supprimerClassePassee, terminerAnnee, voirCodes, voirMotDePasse, reglerBibliotheque,
} from "../actions";
import styles from "../classes.module.css";
import { LangueEtFuseau, nomDeLaLangue } from "../LangueEtFuseau";
import { PanneauEleve } from "./PanneauEleve";
import { PanneauHoraires } from "./PanneauHoraires";
import { AdresseACouper } from "@/composants/AdresseACouper";

type Ancienne = { id: string; nom: string; annee: string; projets: number };
type Ouvert =
  | { sorte: "eleve"; id: string }
  | { sorte: "horaires"; allumer?: boolean }
  | { sorte: "terminer"; id: string; nom: string; annee: string; projets: number }
  | { sorte: "motDePasse"; neuf: string }
  | { sorte: "renommer" }
  | { sorte: "langue"; langue: Langue; fuseau: string }
  | { sorte: "supprimer-passee" }
  | null;

// « 6 octobre 2026 », à l'heure du compte
const dateLongue = (langue: Langue, iso: string, fuseau?: string): string => formaterDate(langue, new Date(iso), { day: "numeric", month: "long", year: "numeric" }, fuseau);

/** Une classe : ses élèves à gauche, ses trois fiches à droite (F01.1, F06.4). */
export function PageClasse({
  classe, adresse, aideMasquee, ancienne, message,
}: {
  classe: Classe; adresse: string; aideMasquee: boolean; ancienne: Ancienne | null; message: string | null;
}) {
  const t = useTranslations("classes");
  const tc = useTranslations("classes.classe");
  const tm = useTranslations("metier");
  const langue = useLocale();
  const fuseauDuCompte = useTimeZone();
  const routeur = useRouter();
  const dire = useMessage();
  const { attente, lancer } = useAttente();
  const [aide, setAide] = useState(false);
  const [ouvert, setOuvert] = useState<Ouvert>(null);
  // Codes et mot de passe masqués à l'ouverture : l'écran est souvent projeté (F06-AC71)
  const [codes, setCodes] = useState<Record<string, string> | null>(null);
  const [motDePasse, setMotDePasse] = useState<string | null>(null);
  const [proposition, setProposition] = useState(ancienne);
  const [nom, setNom] = useState(classe.nom);
  // L'identifiant suit le nouveau nom tant que l'enseignant ne l'a pas écrit lui-même (F06-AC84, AC85)
  const [identifiant, setIdentifiant] = useState(classe.identifiant);
  const [identifiantEcrit, setIdentifiantEcrit] = useState(false);
  const [erreurIdentifiant, setErreurIdentifiant] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);

  const annee = libelleAnnee(classe.anneeDebut, classe.anneeCivile);
  const n = classe.eleves.length;
  const liste = trier(classe.eleves);
  const enCours = classe.enCours;
  const echec = (texte: string) => dire({ texte });

  if (aide) {
    return (
      <div className="page">
        <h1 className="vh">{t("titre")}</h1>
        {/* Rouverte par « Aide » : elle a déjà été vue */}
        <AideClasses dejaVue masquee={aideMasquee} onCommencer={() => setAide(false)} />
      </div>
    );
  }

  const basculerCodes = () => {
    if (codes) {
      setCodes(null);
      return;
    }
    lancer("codes", async () => {
      const r = await voirCodes(classe.id);
      if (r.ok) setCodes(r.codes);
      else echec(r.erreur);
    });
  };
  const basculerMotDePasse = () => {
    if (motDePasse) {
      setMotDePasse(null);
      return;
    }
    lancer("voir", async () => {
      const r = await voirMotDePasse(classe.id);
      if (r.ok) setMotDePasse(r.motDePasse);
      else echec(r.erreur);
    });
  };
  const retirer = (inscriptionId: string, prenom: string) => {
    // Personne n'a encore écrit : le retrait se fait d'un geste, avec « Annuler » (F01.1)
    lancer("retirer", async () => {
      const r = await retirerEleve(classe.id, inscriptionId);
      if (!r.ok) return echec(r.erreur);
      setOuvert(null);
      routeur.refresh();
      dire({
        texte: tc("retire", { prenom }),
        annuler: () =>
          lancer("annuler", async () => {
            const a = await annulerRetrait(classe.id, inscriptionId);
            if (!a.ok) return echec(a.erreur);
            routeur.refresh();
            dire({ texte: tc("deRetour", { prenom }) });
          }),
      });
    });
  };
  const terminer = (id: string, nomClasse: string, anneeClasse: string) =>
    lancer("terminer", async () => {
      const r = await terminerAnnee(id);
      if (!r.ok) return echec(r.erreur);
      setOuvert(null);
      setProposition(null);
      setCodes(null);
      setMotDePasse(null);
      routeur.refresh();
      dire({ texte: tc("terminee", { nom: nomClasse, annee: anneeClasse }) });
    });
  const rouvrir = () =>
    lancer("rouvrir", async () => {
      const r = await rouvrirClasse(classe.id);
      if (!r.ok) return echec(r.erreur);
      routeur.refresh();
      dire({ texte: tc("rouverte", { nom: classe.nom, annee }) });
    });
  const demanderMotDePasse = () =>
    lancer("proposer", async () => {
      setOuvert({ sorte: "motDePasse", neuf: await proposerMotDePasse(classe.id) });
    });
  const confirmerMotDePasse = (neuf: string) =>
    lancer("motDePasse", async () => {
      const r = await changerMotDePasse(classe.id, neuf);
      if (!r.ok) return echec(r.erreur);
      setOuvert(null);
      setMotDePasse(null);
      dire({ texte: tc("motDePasseChange") });
    });
  const ouvrirRenommer = () => {
    setNom(classe.nom);
    setIdentifiant(classe.identifiant);
    setIdentifiantEcrit(false);
    setErreur(null);
    setErreurIdentifiant(null);
    setOuvert({ sorte: "renommer" });
  };
  // L'identifiant suit le nom s'il en était tiré ; celui que l'enseignant a choisi autrement reste
  const tireDuNom = classe.identifiant.startsWith(identifiantPourClasse(classe.nom, classe.langue));
  const ecrireNom = (valeur: string) => {
    setNom(valeur);
    if (identifiantEcrit || !tireDuNom) return;
    setErreurIdentifiant(null);
    setIdentifiant(valeur.trim() && !identifiantConvient(classe.identifiant, valeur, classe.langue) ? identifiantPourClasse(valeur, classe.langue) : classe.identifiant);
  };
  const renommer = () => {
    setErreur(null);
    setErreurIdentifiant(null);
    lancer("renommer", async () => {
      const r = await renommerClasse(classe.id, nom, identifiant);
      if (!r.ok) return r.champ === "identifiant" ? setErreurIdentifiant(r.erreur) : setErreur(r.erreur);
      setOuvert(null);
      routeur.refresh();
      if (r.identifiant) dire({ texte: tc("nouvelIdentifiant", { identifiant: r.identifiant }) });
    });
  };
  // La langue et l'heure de la classe (F16-AC23, AC24)
  const reglerLangue = (choisie: Langue, fuseau: string) => {
    setErreur(null);
    lancer("langue", async () => {
      const r = await reglerLangueEtFuseau(classe.id, choisie, fuseau);
      if (!r.ok) return setErreur(r.erreur);
      setOuvert(null);
      routeur.refresh();
      const ville = villeDuFuseau(fuseau, langue);
      dire({ texte: t("langueEtFuseau.fait", { langue: nomDeLaLangue(langue, choisie), ville, deVille: de(ville) }) });
    });
  };
  const supprimer = () =>
    lancer("supprimer", async () => {
      const r = await supprimerClasse(classe.id);
      if (!r.ok) return echec(r.erreur);
      routeur.push("/classes?message=supprimee");
    });

  const supprimerPassee = () =>
    lancer("supprimer-passee", async () => {
      const r = await supprimerClassePassee(classe.id);
      if (!r.ok) return echec(r.erreur);
      routeur.push("/classes?message=supprimee");
    });

  const eleveOuvert = ouvert?.sorte === "eleve" ? classe.eleves.find((e) => e.id === ouvert.id) : undefined;

  return (
    <div className="page">
      {message ? <MessageAuChargement texte={message} /> : null}
      <nav className="fil">
        <Link href="/classes">
          <Icone nom="fleche-g" />
          {tc("retour")}
        </Link>
      </nav>
      <header className={styles.entete}>
        <h1>{classe.nom}</h1>
        <div className="page-tete__cmd">
          <button type="button" className="aide-bouton" onClick={() => setAide(true)} title={t("aideQuestion")}>
            <Icone nom="aide" />
            {t("aideBouton")}
          </button>
          {enCours ? (
            <Menu libelle={tc("autresCommandes")}>
              {(fermer) => (
                <>
                  <button type="button" onClick={() => { fermer(); ouvrirRenommer(); }}>
                    {tc("renommer")}
                  </button>
                  <button type="button" onClick={() => { fermer(); setErreur(null); setOuvert({ sorte: "langue", langue: classe.langue, fuseau: classe.fuseau }); }}>
                    {t("langueEtFuseau.titre")}
                  </button>
                  {!n && !classe.projets.length ? (
                    <button type="button" onClick={() => { fermer(); supprimer(); }}>
                      {tc("supprimer")}
                    </button>
                  ) : null}
                </>
              )}
            </Menu>
          ) : null}
        </div>
        <p className={styles.enteteSous}>
          {annee}
          {n ? ` · ${t("nEleves", { n })}` : ""}
        </p>
      </header>

      {!enCours && classe.termineeLe ? (
        <div className={`note note--ok ${styles.bande}`}>
          <Icone nom="coche" />
          <div>
            <p>{tc.rich("anneeTerminee", { date: dateLongue(langue, classe.termineeLe, fuseauDuCompte), b: (m) => <b>{m}</b> })}</p>
          </div>
          <span className={styles.bandeCmd}>
            <button type="button" className="btn" disabled={attente === "rouvrir"} aria-busy={attente === "rouvrir" || undefined} onClick={rouvrir}>
              {tc("rouvrir")}
            </button>
            {/* Seule une classe passée se supprime avec ses élèves (F14-AC27) */}
            <button type="button" className="btn btn--danger" onClick={() => setOuvert({ sorte: "supprimer-passee" })}>
              {tc("supprimer")}
            </button>
          </span>
        </div>
      ) : proposition ? (
        <div className={`alerte ${styles.proposition}`}>
          <Icone nom="horloge" />
          <span>{tc.rich("encoreEnCours", { nom: proposition.nom, annee: proposition.annee, b: (m) => <b>{m}</b> })}</span>
          <button type="button" className="btn" onClick={() => setOuvert({ sorte: "terminer", ...proposition })}>
            {tc("terminerSon")}
          </button>
          <button type="button" className="btn btn--discret" onClick={() => setProposition(null)}>
            {tc("plusTard")}
          </button>
        </div>
      ) : null}

      {n ? (
        <p className={styles.sommaire}>
          {tc("allerA")} <a href="#fiche-acces">{tc("connexion")}</a>
          {enCours ? <a href="#fiche-horaires">{tc("horaires")}</a> : null}
          <a href="#fiche-projets">{tc("projets")}</a>
        </p>
      ) : null}

      <div className={styles.grille}>
        <section className={styles.liste} aria-labelledby="titre-eleves">
          <header className={styles.listeTete}>
            <h2 id="titre-eleves">{tc("eleves")}</h2>
            {n ? (
              <div className={styles.listeCmd}>
                <button type="button" className="btn btn--discret" aria-pressed={!!codes} disabled={attente === "codes"} aria-busy={attente === "codes" || undefined} onClick={basculerCodes}>
                  <Icone nom="oeil" />
                  <span className={styles.basculeCodes}>
                    <span aria-hidden={codes ? true : undefined}>{tc("afficherCodes")}</span>
                    <span aria-hidden={codes ? undefined : true}>{tc("masquerCodes")}</span>
                  </span>
                </button>
                <Link className="btn" href={`/classes/${classe.id}/imprimer`}>
                  <Icone nom="imprimer" />
                  {tc("imprimerEtiquettes")}
                </Link>
                {enCours ? (
                  <Link className="btn" href={`/classes/${classe.id}/inscrire`}>
                    <Icone nom="plus" />
                    {tc("inscrire")}
                  </Link>
                ) : null}
              </div>
            ) : null}
          </header>
          {n ? (
            <ol className={styles.eleves}>
              {liste.map((e) => {
                const identite = (
                  <span className={styles.eleveNom}>
                    <b>{e.prenom}</b>
                    {e.nom ? ` ${e.nom}` : ""}
                  </span>
                );
                return (
                  <li key={e.id}>
                    {/* Une classe passée s'ouvre aussi : la fiche y montre le code, en lecture (F01-AC26) */}
                    <button
                      type="button"
                      className={styles.eleve}
                      aria-current={eleveOuvert?.id === e.id ? "true" : undefined}
                      onClick={() => setOuvert({ sorte: "eleve", id: e.id })}
                    >
                      <Gommette prenom={e.prenom} couleur={e.couleur} taille="s" />
                      {identite}
                      <span className={styles.eleveCode} aria-hidden={codes ? undefined : true}>
                        {codes ? (codes[e.id] ?? "") : "••••"}
                      </span>
                      <Icone nom="chevron" />
                    </button>
                  </li>
                );
              })}
            </ol>
          ) : (
            <div className={styles.listeVide}>
              <div className={styles.places} aria-hidden="true">
                <PlacesVides nombre={7} />
              </div>
              <p>{tc("aucunEleve")}</p>
              {enCours ? (
                <>
                  <Link className="btn btn--primaire btn--grand" href={`/classes/${classe.id}/inscrire`}>
                    <Icone nom="plus" />
                    {tc("inscrire")}
                  </Link>
                  <p className={styles.listeAide}>{tc("aucunEleveAide")}</p>
                </>
              ) : null}
            </div>
          )}
        </section>

        <aside className={styles.cote} aria-label={tc("reglages")}>
          {/* Une classe passée garde « Lire » : ses informations se relisent et s'impriment, sans se changer */}
          <section className={`carnet-fiche ${styles.fiche}`} aria-labelledby="fiche-acces">
            <header>
              <h2 id="fiche-acces">{tc("acces")}</h2>
            </header>
            <div className="carnet-fiche__corps">
              <p className={styles.ficheAide}>
                {enCours
                  ? tc("accesAide")
                  : tc("accesAidePassee")}
              </p>
              <dl className={styles.acces}>
                <div>
                  <dt>{tc("adresse")}</dt>
                  <dd><AdresseACouper adresse={adresse} /></dd>
                </div>
                <div>
                  <dt>{tc("identifiant")}</dt>
                  <dd>{classe.identifiant}</dd>
                </div>
                <div>
                  <dt>{tc("motDePasse")}</dt>
                  <dd>
                    <span aria-hidden={motDePasse ? undefined : true}>{motDePasse ?? "••••••••••"}</span>
                    <button
                      type="button"
                      className={styles.oeil}
                      aria-pressed={!!motDePasse}
                      aria-label={motDePasse ? tc("masquerMotDePasse") : tc("afficherMotDePasse")}
                      disabled={attente === "voir"}
                      aria-busy={attente === "voir" || undefined}
                      onClick={basculerMotDePasse}
                    >
                      <Icone nom="oeil" />
                    </button>
                  </dd>
                </div>
              </dl>
              <div className={styles.ficheCmd}>
                <Link className="btn" href={`/classes/${classe.id}/imprimer?quoi=affiche`}>
                  <Icone nom="imprimer" />
                  {tc("imprimerAffiche")}
                </Link>
                {enCours ? (
                  <button type="button" className="lien" disabled={attente === "proposer"} aria-busy={attente === "proposer" || undefined} onClick={demanderMotDePasse}>
                    {tc("changerMotDePasse")}
                  </button>
                ) : null}
              </div>
            </div>
          </section>

          {enCours ? (
            <section className={`carnet-fiche ${styles.fiche}`} aria-labelledby="fiche-horaires">
              <header>
                <h2 id="fiche-horaires">{tc("horaires")}</h2>
              </header>
              <div className="carnet-fiche__corps">
                <ul className={`${styles.horaires} ${classe.horairesLimites ? styles.horairesRegles : ""}`}>
                  {horairesEnTexte(classe, langue, t("sansLimite")).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className={styles.ficheAide}>
                  {classe.horairesLimites ? tc("horairesLimites") : tc("horairesLibres")}
                </p>
                <div className={styles.ficheCmd}>
                  <button type="button" className="btn" onClick={() => setOuvert({ sorte: "horaires", allumer: !classe.horairesLimites })}>
                    {classe.horairesLimites ? tc("changerHoraires") : tc("limiterHoraires")}
                  </button>
                </div>
              </div>
            </section>
          ) : null}

          <BibliothequeDansLire classe={classe} />

          <section className={`carnet-fiche ${styles.fiche}`} aria-labelledby="fiche-projets">
            <header>
              <h2 id="fiche-projets">{tc("projetsDeLaClasse")}</h2>
            </header>
            <div className="carnet-fiche__corps">
              {classe.projets.length ? (
                <ul className={styles.projets}>
                  {classe.projets.map((p) => (
                    <li key={p.id}>
                      <Link href={`/projet/${p.id}`}>{p.titre}</Link>
                      <span>{tm(`recit.${p.recit}`)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.ficheAide}>{tc("aucunProjet")}</p>
              )}
            </div>
          </section>

          {enCours ? (
            <p className={styles.finLien}>
              {tc("anneeFinie")}{" "}
              <button
                type="button"
                className="lien"
                onClick={() => setOuvert({ sorte: "terminer", id: classe.id, nom: classe.nom, annee, projets: classe.projets.length })}
              >
                {tc("terminer")}
              </button>
            </p>
          ) : null}
        </aside>
      </div>

      {eleveOuvert ? (
        <PanneauEleve
          key={eleveOuvert.id}
          classe={classe}
          eleve={eleveOuvert}
          onFermer={() => setOuvert(null)}
          onCodeChange={(code) => setCodes((c) => (c ? { ...c, [eleveOuvert.id]: code } : c))}
          onRetirer={() => retirer(eleveOuvert.inscriptionId, eleveOuvert.prenom)}
          retraitEnCours={attente === "retirer"}
          lecture={!enCours}
        />
      ) : null}
      {ouvert?.sorte === "horaires" ? <PanneauHoraires classe={classe} allumer={ouvert.allumer} onFermer={() => setOuvert(null)} /> : null}

      {ouvert?.sorte === "supprimer-passee" ? (
        <Dialogue
          titre={tc.rich("supprimerTitre", { nom: classe.nom, annee, insecable: (m) => <span className={styles.insecable}>{m}</span> })}
          onFermer={() => setOuvert(null)}
          boutons={
            <button type="button" className="btn btn--danger" disabled={attente === "supprimer-passee"} aria-busy={attente === "supprimer-passee" || undefined} onClick={supprimerPassee}>
              {tc("supprimer")}
            </button>
          }
        >
          <ul className="dialogue__faits">
            <li>{tc("supprimerProfils")}</li>
            <li>{tc("supprimerTextes")}</li>
          </ul>
        </Dialogue>
      ) : null}
      {ouvert?.sorte === "terminer" ? (
        <Dialogue
          titre={tc.rich("terminerTitre", { nom: ouvert.nom, annee: ouvert.annee, insecable: (m) => <span className={styles.insecable}>{m}</span> })}
          onFermer={() => setOuvert(null)}
          boutons={
            <button type="button" className="btn btn--primaire" disabled={attente === "terminer"} aria-busy={attente === "terminer" || undefined} onClick={() => terminer(ouvert.id, ouvert.nom, ouvert.annee)}>
              {tc("terminer")}
            </button>
          }
        >
          <ul className="dialogue__faits">
            <li>{tc("terminerEcrire")}</li>
            <li>{tc("terminerRien", { projets: ouvert.projets })}</li>
            <li>{tc("terminerRouvrir")}</li>
          </ul>
        </Dialogue>
      ) : null}

      {ouvert?.sorte === "motDePasse" ? (
        <Dialogue
          titre={tc("motDePasseTitre")}
          onFermer={() => setOuvert(null)}
          boutons={
            <button type="button" className="btn btn--primaire" disabled={attente === "motDePasse"} aria-busy={attente === "motDePasse" || undefined} onClick={() => confirmerMotDePasse(ouvert.neuf)}>
              {tc("changerMotDePasse")}
            </button>
          }
        >
          <p className={styles.motDePasseNeuf}>{tc.rich("nouveauMotDePasse", { motDePasse: ouvert.neuf, b: (m) => <b>{m}</b> })}</p>
          <ul className="dialogue__faits">
            <li>{tc("motDePasseOrdinateur")}</li>
            <li>{tc("motDePasseCodes")}</li>
            <li>{tc("motDePasseAffiche")}</li>
          </ul>
        </Dialogue>
      ) : null}

      {ouvert?.sorte === "langue" ? (
        <Dialogue
          titre={t("langueEtFuseau.titre")}
          onFermer={() => setOuvert(null)}
          boutons={
            <button type="button" className="btn btn--primaire" disabled={attente === "langue"} aria-busy={attente === "langue" || undefined} onClick={() => reglerLangue(ouvert.langue, ouvert.fuseau)}>
              {tc("enregistrer")}
            </button>
          }
        >
          <LangueEtFuseau
            id="classe-reglee"
            langue={ouvert.langue}
            fuseau={ouvert.fuseau}
            onLangue={(l) => setOuvert({ ...ouvert, langue: l })}
            onFuseau={(f) => setOuvert({ ...ouvert, fuseau: f })}
          />
          {erreur ? (
            <p className="erreur" role="alert">
              <Icone nom="alerte" />
              {erreur}
            </p>
          ) : null}
        </Dialogue>
      ) : null}
      {ouvert?.sorte === "renommer" ? (
        <Dialogue
          titre={tc("renommer")}
          onFermer={() => setOuvert(null)}
          boutons={
            <button type="button" className="btn btn--primaire" disabled={attente === "renommer"} aria-busy={attente === "renommer" || undefined} onClick={renommer}>
              {tc("enregistrer")}
            </button>
          }
        >
          <label className="champ champ--plein">
            <span>{tc("nom")}</span>
            <input type="text" value={nom} maxLength={60} onChange={(e) => ecrireNom(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") renommer(); }} />
          </label>
          {erreur ? (
            <p className="erreur" role="alert">
              <Icone nom="alerte" />
              {erreur}
            </p>
          ) : null}
          <label className={`champ champ--plein ${styles.champSuivant}`}>
            <span>{tc("identifiant")}</span>
            <input
              className={styles.champIdentifiant}
              type="text"
              value={identifiant}
              maxLength={30}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={erreurIdentifiant ? true : undefined}
              onChange={(e) => { setIdentifiantEcrit(true); setErreurIdentifiant(null); setIdentifiant(formerIdentifiant(e.target.value)); }}
              onKeyDown={(e) => { if (e.key === "Enter") renommer(); }}
            />
          </label>
          {erreurIdentifiant ? (
            <p className="erreur" role="alert">
              <Icone nom="alerte" />
              <span>{erreurIdentifiant}</span>
            </p>
          ) : null}
          <p className={styles.ficheAide}>
            {identifiant === classe.identifiant ? (
              tc("identifiantGarde")
            ) : (
              <>
                {tc("identifiantAReimprimer")}{" "}
                <button type="button" className="lien" onClick={() => { setIdentifiantEcrit(true); setErreurIdentifiant(null); setIdentifiant(classe.identifiant); }}>
                  {tc("garder", { identifiant: classe.identifiant })}
                </button>
              </>
            )}
          </p>
        </Dialogue>
      ) : null}
    </div>
  );
}

/**
 * « Lire » dans les réglages de la classe (F15-AC20) : après les livres de l'enseignant, les élèves
 * trouvent ceux de la bibliothèque de leur âge ; allumée par défaut, elle s'éteint d'un geste. Une
 * classe terminée garde « Lire » : le réglage vaut pour elle aussi.
 */
// Les âges de la bibliothèque, sous leurs clés du catalogue
const CLES_DES_AGES: Record<Exclude<AgeDesLecteurs, "adultes">, "de6a8" | "de8a10" | "de10a12" | "de12a15"> = {
  "6-8": "de6a8",
  "8-10": "de8a10",
  "10-12": "de10a12",
  "12-15": "de12a15",
};

function BibliothequeDansLire({ classe }: { classe: Classe }) {
  const t = useTranslations("classes.lire");
  const dire = useMessage();
  const routeur = useRouter();
  const [oui, setOui] = useState(classe.bibliothequeDansLire);
  const basculer = async (v: boolean) => {
    setOui(v);
    const r = await reglerBibliotheque(classe.id, v);
    if (!r.ok) {
      setOui(!v);
      return dire({ texte: r.erreur });
    }
    routeur.refresh();
  };
  return (
    <section className={`carnet-fiche ${styles.fiche}`} aria-labelledby="fiche-lire">
      <header>
        <h2 id="fiche-lire">{t("titre")}</h2>
      </header>
      <div className="carnet-fiche__corps">
        <label className="inter">
          <input type="checkbox" role="switch" checked={oui} onChange={(e) => void basculer(e.target.checked)} aria-label={t("bibliotheque")} />
          <span className="inter__piste" aria-hidden="true" />
          <span>{t("bibliotheque")}</span>
        </label>
        <p className={styles.ficheAide}>
          {oui
            ? classe.ageDeLaBibliotheque === "adultes"
              ? t("adultes")
              : classe.projetDeLAge
                ? t("ageDuProjet", { age: t(`ages.${CLES_DES_AGES[classe.ageDeLaBibliotheque]}`), titre: classe.projetDeLAge })
                : t("age", { age: t(`ages.${CLES_DES_AGES[classe.ageDeLaBibliotheque]}`) })
            : t("sansBibliotheque")}
        </p>
      </div>
    </section>
  );
}
