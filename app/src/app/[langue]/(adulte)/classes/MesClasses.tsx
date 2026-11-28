"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Gommette, PlacesVides } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { MessageAuChargement } from "@/composants/MessageAuChargement";
import { Panneau } from "@/composants/Panneau";
import { formerIdentifiant, identifiantPourClasse } from "@/domaine/acces";
import { anneesOffertes, libelleAnnee } from "@/domaine/annee";
import { anneeCivileDuFuseau, fuseauDuNavigateur } from "@/domaine/fuseaux";
import { trier } from "@/domaine/eleves";
import { textePlageEn } from "@/domaine/horaires";
import type { Langue } from "@/langues/langues";
import type { Classe } from "@/serveur/lectures";
import { AideClasses } from "./AideClasses";
import { LangueEtFuseau, useLigneLangueEtFuseau } from "./LangueEtFuseau";
import { creerClasse } from "./actions";
import styles from "./classes.module.css";

/** Les horaires d'une classe, une ligne par plage ; `sansLimite` dit « Pas de limite d'horaire » dans la langue de l'écran. */
export const horairesEnTexte = (c: Pick<Classe, "horairesLimites" | "plages">, langue: Langue, sansLimite: string): string[] =>
  c.horairesLimites && c.plages.length ? c.plages.map((p) => textePlageEn(langue, p)) : [sansLimite];

export function MesClasses({
  classes, langueDuCompte, fuseauDuCompte, aujourdhui, aideMasquee, aideVue, nouvelle, message,
}: {
  classes: Classe[];
  /** La langue proposée pour les élèves, celle de l'adulte (F16.1) */
  langueDuCompte: Langue;
  /** Le fuseau proposé tant que le navigateur n'a pas dit le sien (F16.6) */
  fuseauDuCompte: string;
  /** L'instant de la page, pour que le serveur et le navigateur proposent les mêmes années */
  aujourdhui: string;
  aideMasquee: boolean;
  aideVue: boolean;
  nouvelle: boolean;
  message: string | null;
}) {
  const t = useTranslations("classes");
  const te = useTranslations("classes.erreurs");
  const langue = useLocale();
  const routeur = useRouter();
  const [aide, setAide] = useState(!aideMasquee && !aideVue && !nouvelle && !message);
  const [vue, setVue] = useState(aideVue);
  const [panneau, setPanneau] = useState(nouvelle);
  const [nom, setNom] = useState("");
  // La langue et l'heure de la classe, proposées (F16-AC23, AC24) : celle de l'adulte, celle de son navigateur
  const [langueClasse, setLangueClasse] = useState<Langue>(langueDuCompte);
  const [fuseau, setFuseau] = useState(fuseauDuCompte);
  const [fuseauChoisi, setFuseauChoisi] = useState(false);
  const [reglages, setReglages] = useState(false);
  // Les années suivent le fuseau : « 2026-2027 », ou « 2027 » dans l'hémisphère sud (F16-AC25)
  const civile = anneeCivileDuFuseau(fuseau);
  const annees = anneesOffertes(new Date(aujourdhui), fuseau);
  const [anneeChoisie, setAnnee] = useState<number | null>(null);
  const annee = anneeChoisie !== null && annees.includes(anneeChoisie) ? anneeChoisie : annees[0];
  const ligne = useLigneLangueEtFuseau(langueClasse, fuseau);
  // Le fuseau du navigateur, lu une fois la page ouverte, tant que l'adulte n'en a pas choisi un autre
  useEffect(() => {
    if (fuseauChoisi) return;
    const propose = fuseauDuNavigateur();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lu dans le navigateur seulement, après l'hydratation
    if (propose) setFuseau(propose);
  }, [fuseauChoisi]);
  // L'identifiant suit le nom tant que l'enseignant ne l'a pas écrit lui-même (F06-AC85)
  const [identifiant, setIdentifiant] = useState("");
  const [identifiantEcrit, setIdentifiantEcrit] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [erreurIdentifiant, setErreurIdentifiant] = useState<string | null>(null);
  const [enCours, lancer] = useTransition();

  if (aide) {
    return (
      <div className="page">
        <h1 className="vh">{t("titre")}</h1>
        <AideClasses dejaVue={vue} masquee={aideMasquee} onCommencer={() => { setVue(true); setAide(false); }} />
      </div>
    );
  }

  const creer = () => {
    if (enCours) return;
    if (!nom.trim()) {
      setErreur(te("nomManquant"));
      return;
    }
    setErreur(null);
    setErreurIdentifiant(null);
    lancer(async () => {
      const resultat = await creerClasse(nom, annee, identifiant, langueClasse, fuseau);
      if (!resultat.ok) {
        if (resultat.champ === "identifiant") setErreurIdentifiant(resultat.erreur);
        else setErreur(resultat.erreur);
        return;
      }
      // Proposé, jamais d'office : une classe d'une année antérieure encore en cours (F01-AC20)
      const ancienne = classes.find((c) => c.enCours && c.anneeDebut < annee);
      routeur.push(`/classes/${resultat.id}?message=creee${ancienne ? `&terminer=${ancienne.id}` : ""}`);
    });
  };

  const boutonAide = (
    <button type="button" className="aide-bouton" onClick={() => setAide(true)} title={t("aideQuestion")}>
      <Icone nom="aide" />
      {t("aideBouton")}
    </button>
  );
  const cours = classes.filter((c) => c.enCours);
  const passees = classes.filter((c) => !c.enCours);

  return (
    <div className="page">
      {message ? <MessageAuChargement texte={message} /> : null}
      <header className="page-tete">
        <h1>{t("titre")}</h1>
        <div className="page-tete__cmd">
          {boutonAide}
          {classes.length ? (
            <button type="button" className="btn" onClick={() => setPanneau(true)}>
              <Icone nom="plus" />
              {t("liste.nouvelle")}
            </button>
          ) : null}
        </div>
      </header>

      {!classes.length ? (
        <section className={styles.vide} aria-labelledby="vide-t">
          <div className={styles.places} aria-hidden="true">
            <PlacesVides nombre={7} />
          </div>
          <h2 id="vide-t">{t("liste.videTitre")}</h2>
          <p>{t("liste.videTexte")}</p>
          <button type="button" className="btn btn--primaire btn--grand" onClick={() => setPanneau(true)}>
            <Icone nom="plus" />
            {t("liste.creerMa")}
          </button>
        </section>
      ) : (
        <>
          {cours.length ? (
            <ul className={styles.cartes}>
              {cours.map((c, i) => {
                const n = c.eleves.length;
                return (
                  <li key={c.id}>
                    <article className={styles.carte}>
                      <div className={styles.carteTexte}>
                        <h2>{c.nom}</h2>
                        <p className={styles.annee}>{libelleAnnee(c.anneeDebut, c.anneeCivile)}</p>
                        <ul className={styles.faits}>
                          <li>
                            <b>{t("liste.eleves", { n })}</b>
                          </li>
                          {/* Le projet s'ouvre depuis sa classe (F06-AC102), au-dessus du lien de la carte */}
                          <li className={styles.projetsDeLaClasse}>
                            {c.projets.length
                              ? c.projets.map((p, k) => (
                                  <span key={p.id}>
                                    {k ? " · " : ""}
                                    <Link className="lien" href={`/projet/${p.id}`}>
                                      {p.titre}
                                    </Link>
                                  </span>
                                ))
                              : t("liste.aucunProjet")}
                          </li>
                          <li>{horairesEnTexte(c, langue, t("sansLimite")).join(t("separateurHoraires"))}</li>
                        </ul>
                      </div>
                      <div className={styles.gommettes} aria-hidden="true">
                        {n ? trier(c.eleves).map((e) => <Gommette key={e.id} prenom={e.prenom} couleur={e.couleur} />) : <PlacesVides nombre={9} />}
                      </div>
                      {/* Après les gommettes dans le code : au téléphone, le bouton finit la carte */}
                      <Link
                        className={`btn ${i ? "" : "btn--primaire"} ${styles.ouvrir}`}
                        href={`/classes/${c.id}`}
                        aria-label={t("liste.ouvrirLaClasse", { nom: c.nom, annee: libelleAnnee(c.anneeDebut, c.anneeCivile) })}
                      >
                        {t("liste.ouvrir")}
                      </Link>
                    </article>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className={styles.aucune}>{t("liste.aucuneEnCours")}</p>
          )}
          {passees.length ? (
            <>
              <h2 className={styles.titre2}>{t("liste.passees")}</h2>
              <ul className={styles.passees}>
                {passees.map((c) => (
                  <li key={c.id}>
                    <Link className={styles.passee} href={`/classes/${c.id}`}>
                      <b>{c.nom}</b>
                      <span>{libelleAnnee(c.anneeDebut, c.anneeCivile)}</span>
                      <span>{t("liste.passee", { eleves: c.eleves.length, projets: c.projets.length })}</span>
                      <span className={styles.passeeOuvrir}>
                        {t("liste.ouvrir")}
                        <Icone nom="fleche" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </>
      )}

      {panneau ? (
        <Panneau
          titre={t("liste.nouvelle")}
          onFermer={() => setPanneau(false)}
          pied={
            <button type="button" className="btn btn--primaire btn--grand" disabled={enCours} aria-busy={enCours || undefined} onClick={creer}>
              {t("nouvelle.creer")}
            </button>
          }
        >
          <section>
            <h3>
              <label htmlFor="classe-nom">{t("nouvelle.nom")}</label>
            </h3>
            <input
              className="pchamp"
              id="classe-nom"
              type="text"
              value={nom}
              maxLength={60}
              placeholder={t("nouvelle.exemple")}
              aria-invalid={erreur ? true : undefined}
              onChange={(e) => {
                setNom(e.target.value);
                if (e.target.value.trim()) setErreur(null);
                if (!identifiantEcrit) setIdentifiant(e.target.value.trim() ? identifiantPourClasse(e.target.value, langueClasse) : "");
              }}
              onKeyDown={(e) => { if (e.key === "Enter") creer(); }}
              data-focus
            />
            {erreur ? (
              <p className="erreur" role="alert">
                <Icone nom="alerte" />
                {erreur}
              </p>
            ) : null}
          </section>
          <section>
            <h3>
              <label htmlFor="classe-identifiant">{t("nouvelle.identifiant")}</label>
            </h3>
            <input
              className={`pchamp ${styles.champIdentifiant}`}
              id="classe-identifiant"
              type="text"
              value={identifiant}
              maxLength={30}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-describedby="classe-identifiant-aide"
              aria-invalid={erreurIdentifiant ? true : undefined}
              onChange={(e) => { setIdentifiantEcrit(true); setErreurIdentifiant(null); setIdentifiant(formerIdentifiant(e.target.value)); }}
              onKeyDown={(e) => { if (e.key === "Enter") creer(); }}
            />
            {erreurIdentifiant ? (
              <p className="erreur" role="alert">
                <Icone nom="alerte" />
                <span>{erreurIdentifiant}</span>
              </p>
            ) : null}
            <p id="classe-identifiant-aide">{t("nouvelle.identifiantAide")}</p>
          </section>
          <section>
            <h3 id="classe-annee">{t("nouvelle.annee")}</h3>
            <div className={styles.jours} role="radiogroup" aria-labelledby="classe-annee">
              {annees.map((a) => (
                <label key={a} className={`${styles.jour} ${styles.jourLarge}`}>
                  <input type="radio" name="annee" value={a} checked={annee === a} onChange={() => setAnnee(a)} />
                  <span>{libelleAnnee(a, civile)}</span>
                </label>
              ))}
            </div>
          </section>
          {/* La langue et l'heure, proposées ; derrière « Modifier », pour ne pas alourdir le cas courant (F16.6) */}
          {reglages ? (
            <LangueEtFuseau
              id="classe"
              langue={langueClasse}
              fuseau={fuseau}
              onLangue={(l) => { setLangueClasse(l); if (!identifiantEcrit && nom.trim()) setIdentifiant(identifiantPourClasse(nom, l)); }}
              onFuseau={(f) => { setFuseauChoisi(true); setFuseau(f); }}
            />
          ) : (
            <section>
              <p>
                {ligne}{" "}
                <button type="button" className="lien" onClick={() => setReglages(true)}>
                  {t("langueEtFuseau.modifier")}
                </button>
              </p>
            </section>
          )}
          <section>
            <p>{t("nouvelle.motDePasse")}</p>
          </section>
        </Panneau>
      ) : null}
    </div>
  );
}
