"use client";

import { useTranslations } from "next-intl";
import { unstable_rethrow, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type ClipboardEvent, type KeyboardEvent } from "react";
import { Etapes } from "@/composants/Etapes";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import {
  construireLot, lireLignes, lirePersonne, nomPourEleves, pointsARegler, trier,
  type Eleve, type LigneLot, type Personne, type PointARegler, type ProfilConnu,
} from "@/domaine/eleves";
import { majuscule } from "@/domaine/texte";
import { inscrireEleves } from "../../actions";
import styles from "./inscrire.module.css";

const prenomDe = (l: LigneLot): string => (l.type === "connu" ? l.eleve.prenom : l.prenom);
const nomDe = (l: LigneLot): string => (l.type === "connu" ? (l.eleve.nom ?? "") : l.nom);

/** Une ligne de la feuille de saisie : deux cases, prénom et nom (décision du 9 octobre 2026). */
type Rang = { cle: number; prenom: string; nom: string };
const LIGNES_AU_DEPART = 5;
const ecrit = (r: Rang): boolean => !!(r.prenom.trim() || r.nom.trim());
let numero = 0;
const ligne = (prenom = "", nom = ""): Rang => ({ cle: (numero += 1), prenom, nom });

export function Inscrire({ classeId, inscrits, connus }: { classeId: string; inscrits: Eleve[]; connus: ProfilConnu[] }) {
  const t = useTranslations("classes.inscrire");
  const tn = useTranslations("classes");
  const routeur = useRouter();
  const avecConnus = connus.length > 0;
  const [etape, setEtape] = useState(avecConnus ? 1 : 2);
  const [coches, setCoches] = useState<Set<string>>(new Set());
  const [rangs, setRangs] = useState<Rang[]>(() => Array.from({ length: LIGNES_AU_DEPART }, () => ligne()));
  const [oubli, setOubli] = useState<number | null>(null);
  const [lignes, setLignes] = useState<LigneLot[]>([]);
  const [edition, setEdition] = useState<{ rang: number; prenom: string; nom: string } | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [enCours, lancer] = useTransition();
  const titre = useRef<HTMLHeadingElement>(null);
  const aRegler = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    titre.current?.focus();
  }, [etape]);

  const noms = avecConnus ? [t("etapeConnus"), t("etapeNouveaux"), t("etapeVerifier")] : [t("etapeVos"), t("etapeVerifier")];
  const rang = avecConnus ? etape : etape - 1;
  const nb = rangs.filter((r) => r.prenom.trim()).length;

  // La feuille finit toujours par une ligne vide : écrire dans la dernière en ajoute une
  const ranger = (suivants: Rang[]): Rang[] => {
    const garde = [...suivants];
    while (garde.length && !ecrit(garde[garde.length - 1])) garde.pop();
    garde.push(ligne());
    while (garde.length < LIGNES_AU_DEPART) garde.push(ligne());
    return garde;
  };
  const ecrire = (i: number, morceau: Partial<Rang>) => {
    setOubli(null);
    setRangs((r) => ranger(r.map((x, k) => (k === i ? { ...x, ...morceau } : x))));
  };
  // Une liste collée remplit les lignes à partir de celle où l'on colle
  const coller = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    const colle = e.clipboardData.getData("text");
    if (!/[\n\t]/.test(colle)) return;
    e.preventDefault();
    const personnes: Personne[] = lireLignes(colle);
    if (!personnes.length) return;
    setOubli(null);
    setRangs((r) =>
      ranger([
        ...r.slice(0, i),
        ...(ecrit(r[i]) ? [r[i]] : []),
        ...personnes.map((p) => ligne(p.prenom, p.nom ?? "")),
        ...r.slice(i + 1),
      ]),
    );
  };
  const ligneSuivante = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    document.getElementById(`eleve-prenom-${i + 1}`)?.focus();
  };

  const suite = () => {
    if (etape === 2) {
      const sansPrenom = rangs.findIndex((r) => !r.prenom.trim() && r.nom.trim());
      if (sansPrenom >= 0) {
        setOubli(sansPrenom);
        document.getElementById(`eleve-prenom-${sansPrenom}`)?.focus();
        return;
      }
      const nouveaux = rangs.map((r) => lirePersonne(r.prenom, r.nom)).filter((x): x is Personne => x !== null);
      setLignes(construireLot(connus, coches, nouveaux));
      setEdition(null);
      setErreur(null);
    }
    setEtape(etape + 1);
  };
  const retour = () => setEtape(etape - 1);
  const basculer = (id: string, coche: boolean) =>
    setCoches((avant) => {
      const apres = new Set(avant);
      if (coche) apres.add(id);
      else apres.delete(id);
      return apres;
    });
  const remplacer = (i: number, ligne: LigneLot) => setLignes((l) => l.map((x, k) => (k === i ? ligne : x)));

  const inscrire = () => {
    setErreur(null);
    lancer(async () => {
      let r: Awaited<ReturnType<typeof inscrireEleves>>;
      try {
        r = await inscrireEleves(
          classeId,
          lignes.filter((l) => l.type === "connu").map((l) => (l.type === "connu" ? l.eleve.id : "")),
          lignes.filter((l) => l.type === "neuf").map((l) => ({ prenom: prenomDe(l), nom: nomDe(l) || null })),
          lignes.flatMap((l) => (l.type === "connu" && l.nomDonne ? [{ id: l.eleve.id, nom: l.eleve.nom ?? "" }] : [])),
        );
      } catch (incident) {
        // L'envoi n'est pas arrivé : la liste préparée reste à l'écran, au lieu de l'écran d'incident
        unstable_rethrow(incident);
        setErreur(t("envoiRate"));
        return;
      }
      if (!r.ok) {
        setErreur(r.erreur);
        return;
      }
      routeur.push(`/classes/${classeId}?message=inscrits&nombre=${r.nombre}`);
    });
  };

  let corps;
  if (etape === 1) {
    const groupes = [...new Set(connus.map((e) => e.de))];
    corps = (
      <>
        <h2 id="lot-t" tabIndex={-1} ref={titre}>
          {t("retrouvez")}
        </h2>
        <p className={styles.aide}>{t("cocheAide")}</p>
        {groupes.map((groupe) => {
          const membres = trier(connus.filter((e) => e.de === groupe));
          const tous = membres.every((e) => coches.has(e.id));
          return (
            <section key={groupe} className={styles.connus}>
              <header>
                <h3>{groupe}</h3>
                <button type="button" className="lien" onClick={() => membres.forEach((e) => basculer(e.id, !tous))}>
                  {tous ? t("toutDecocher") : t("toutCocher")}
                </button>
              </header>
              <ul>
                {membres.map((e) => (
                  <li key={e.id}>
                    <label className={styles.connu}>
                      <input type="checkbox" className="case" checked={coches.has(e.id)} onChange={(ev) => basculer(e.id, ev.target.checked)} />
                      <Gommette prenom={e.prenom} couleur={e.couleur} taille="s" />
                      <span>
                        <b>{e.prenom}</b> {e.nom}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <footer className={styles.pied}>
          <p>{t.rich("coches", { n: coches.size, b: (m) => <b>{m}</b> })}</p>
          <button type="button" className="btn btn--primaire btn--grand" onClick={suite}>
            {t("continuer")}
            <Icone nom="fleche" />
          </button>
        </footer>
      </>
    );
  } else if (etape === 2) {
    corps = (
      <>
        <h2 id="lot-t" tabIndex={-1} ref={titre}>
          {avecConnus ? t("lesNouveaux") : t("vos")}
        </h2>
        <p className={styles.aide}>{t("saisieAide")}</p>
        <div className={styles.saisie} role="group" aria-labelledby="lot-t">
          <p className={styles.saisieTete} aria-hidden="true">
            <span />
            <span>{t("prenom")}</span>
            <span>
              {t("nom")} <span className="facultatif">{t("facultatif")}</span>
            </span>
          </p>
          <ol>
            {rangs.map((r, i) => (
              <li key={r.cle}>
                <span className={styles.saisieRang} aria-hidden="true">
                  {i + 1}
                </span>
                <input
                  className="pchamp"
                  id={`eleve-prenom-${i}`}
                  type="text"
                  value={r.prenom}
                  aria-label={t("prenomLigne", { n: i + 1 })}
                  aria-invalid={oubli === i ? true : undefined}
                  maxLength={40}
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(e) => ecrire(i, { prenom: e.target.value })}
                  onPaste={(e) => coller(i, e)}
                  onKeyDown={(e) => ligneSuivante(i, e)}
                />
                <input
                  className="pchamp"
                  type="text"
                  value={r.nom}
                  aria-label={t("nomLigne", { n: i + 1 })}
                  maxLength={60}
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(e) => ecrire(i, { nom: e.target.value })}
                  onPaste={(e) => coller(i, e)}
                  onKeyDown={(e) => ligneSuivante(i, e)}
                />
                {ecrit(r) ? (
                  <button type="button" className={styles.recapCmd} aria-label={t("effacerLigne", { n: i + 1 })} onClick={() => { setOubli(null); setRangs((x) => ranger(x.filter((_, k) => k !== i))); }}>
                    <Icone nom="fermer" />
                  </button>
                ) : (
                  <span className={styles.recapCmd} aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </div>
        {oubli !== null ? (
          <p className={`erreur ${styles.erreur}`} role="alert">
            <Icone nom="alerte" />
            <span>{t("oubli", { n: oubli + 1 })}</span>
          </p>
        ) : null}
        <footer className={styles.pied}>
          <p>
            <b>{nb}</b> <span>{avecConnus ? t("nouveaux", { n: nb }) : t("eleves", { n: nb })}</span>
          </p>
          {avecConnus ? (
            <button type="button" className="btn btn--grand" onClick={retour}>
              {t("precedent")}
            </button>
          ) : null}
          <button type="button" className="btn btn--primaire btn--grand" disabled={!nb && !coches.size} onClick={suite}>
            {t("continuer")}
            <Icone nom="fleche" />
          </button>
        </footer>
      </>
    );
  } else {
    const points = pointsARegler(inscrits, lignes);
    // Les lignes d'un point à régler se repèrent dans la liste (deux Lucas parmi vingt-cinq)
    const lignesARegler = new Set(points.map((p) => p.rang));
    const nc = lignes.filter((l) => l.type === "connu").length;
    const nn = lignes.length - nc;
    const n = lignes.length;
    const ordre = lignes.map((l, i) => [l, i] as const).sort((a, b) => prenomDe(a[0]).localeCompare(prenomDe(b[0]), "fr"));

    const unPoint = (p: PointARegler) => {
      if (p.sorte === "meme" && p.ligne.meme) {
        const meme = p.ligne.meme;
        return (
          <li key={p.ligne.cle} className={styles.point}>
            <p>{t.rich("dejaDans", { prenom: p.ligne.prenom, nom: p.ligne.nom, de: meme.de, b: (m) => <b>{m}</b> })}</p>
            <div className={styles.rang}>
              <button type="button" className="btn" onClick={() => remplacer(p.rang, { type: "connu", eleve: meme })}>
                {t("oui")}
              </button>
              <button type="button" className="btn" onClick={() => remplacer(p.rang, { ...p.ligne, meme: null })}>
                {t("non")}
              </button>
            </div>
          </li>
        );
      }
      if (p.sorte !== "double") return null;
      const ligne = p.ligne;
      const prenom = prenomDe(ligne);
      const neuf = ligne.type === "neuf";
      const autre: Eleve = { id: "autre", prenom: p.autre.prenom, nom: p.autre.nom, couleur: 0 };
      const lu = nomPourEleves(autre, [autre, { id: "neuf", prenom, nom: null, couleur: 0 }]);
      const donner = (nom: string) =>
        remplacer(p.rang, ligne.type === "neuf" ? { ...ligne, nom } : { ...ligne, eleve: { ...ligne.eleve, nom }, nomDonne: true });
      return (
        <li key={ligne.type === "neuf" ? ligne.cle : ligne.eleve.id} className={styles.point}>
          <p>{t.rich(neuf ? "doubleNeuf" : "doubleConnu", { prenom, lu, b: (m) => <b>{m}</b> })}</p>
          <label className={styles.pointChamp}>
            {neuf ? t("nomDuNouveau", { prenom }) : t("nomDeConnu", { prenom })}
            <input
              className="pchamp"
              type="text"
              placeholder={t("exempleNom")}
              maxLength={60}
              onBlur={(e) => { const v = e.target.value.trim(); if (v) donner(v); }}
              onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
            />
          </label>
        </li>
      );
    };

    corps = (
      <>
        <h2 id="lot-t" tabIndex={-1} ref={titre}>
          {t("verifiez")}
        </h2>
        {points.length ? (
          <section className={styles.regler} aria-labelledby="regler-t">
            <h3 id="regler-t" tabIndex={-1} ref={aRegler}>
              <Icone nom="alerte" />
              {t("aRegler")}
            </h3>
            <ul>{points.map(unPoint)}</ul>
          </section>
        ) : null}
        <ul className={styles.recap}>
          {ordre.map(([l, i]) =>
            edition?.rang === i && l.type === "neuf" ? (
              <li key={l.cle} className={styles.recapEdition}>
                <input className="pchamp" type="text" value={edition.prenom} aria-label={t("prenom")} maxLength={40} onChange={(e) => setEdition({ ...edition, prenom: e.target.value })} autoFocus />
                <input className="pchamp" type="text" value={edition.nom} aria-label={t("nomFacultatif")} placeholder={t("nomFacultatif")} maxLength={60} onChange={(e) => setEdition({ ...edition, nom: e.target.value })} />
                <button
                  type="button"
                  className="btn btn--petit"
                  onClick={() => {
                    const prenom = edition.prenom.trim().replace(/\s+/g, " ");
                    if (prenom) remplacer(i, { ...l, prenom: majuscule(prenom), nom: edition.nom.trim().replace(/\s+/g, " "), meme: null });
                    setEdition(null);
                  }}
                >
                  {t("valider")}
                </button>
              </li>
            ) : (
              <li key={l.type === "connu" ? l.eleve.id : l.cle} className={lignesARegler.has(i) ? styles.recapARegler : undefined}>
                <Gommette prenom={prenomDe(l)} couleur={l.type === "connu" ? l.eleve.couleur : (inscrits.length + i) % 10} taille="s" />
                <span className={styles.recapNom}>
                  <b>{prenomDe(l)}</b>
                  {nomDe(l) ? ` ${nomDe(l)}` : ""}
                </span>
                {nc && nn ? <span className={styles.recapQuoi}>{l.type === "connu" ? t("gardeSonCode") : t("nouveau")}</span> : null}
                {l.type === "neuf" ? (
                  <button type="button" className={styles.recapCmd} aria-label={t("corriger", { prenom: l.prenom })} onClick={() => setEdition({ rang: i, prenom: l.prenom, nom: l.nom })}>
                    <Icone nom="crayon" />
                  </button>
                ) : (
                  <span className={styles.recapCmd} aria-hidden="true" />
                )}
                <button type="button" className={styles.recapCmd} aria-label={t("retirerDeLaListe", { prenom: prenomDe(l) })} onClick={() => { setEdition(null); setLignes((x) => x.filter((_, k) => k !== i)); }}>
                  <Icone nom="fermer" />
                </button>
              </li>
            ),
          )}
        </ul>
        {erreur ? (
          <p className={`erreur ${styles.erreur}`} role="alert">
            <Icone nom="alerte" />
            <span>{erreur}</span>
          </p>
        ) : null}
        <footer className={styles.pied}>
          <p>
            <b>{tn("nEleves", { n })}</b>
            {points.length ? (
              <>
                {" · "}
                <button type="button" className="lien" onClick={() => { aRegler.current?.scrollIntoView({ block: "center" }); aRegler.current?.focus(); }}>
                  {t("points", { n: points.length })}
                </button>
                {t("avantDInscrire")}
              </>
            ) : nc && nn ? (
              t("repartition", { connus: nc, nouveaux: nn })
            ) : null}
          </p>
          <button type="button" className="btn btn--grand" onClick={retour}>
            {t("precedent")}
          </button>
          <button type="button" className="btn btn--primaire btn--grand" disabled={!!points.length || !n || enCours} aria-busy={enCours || undefined} onClick={inscrire}>
            {t("inscrireN", { n })}
          </button>
        </footer>
      </>
    );
  }

  return (
    <>
      <Etapes noms={noms} enCours={rang} />
      <section className="etape" aria-labelledby="lot-t">
        {corps}
      </section>
    </>
  );
}
