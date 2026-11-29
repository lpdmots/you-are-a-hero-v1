"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Dragon } from "@/composants/Dragon";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import {
  commencer, feuilleDeDepart, reprendre, revenir, suivre, type EtatFeuille, type LectureGardee,
} from "@/domaine/lecture";
import { chapitresLus, livreLuDe, premiersMots, type ChapitreLu, type PresentationPartagee, type VersionPartagee } from "@/domaine/partage";
import type { TexteLeger } from "@/domaine/pages";
import { BarreDeLaFeuille, Feuille, useAuDessusDuClavier } from "./Feuille";
import { cheminDansLaLangue } from "@/langues/adresses";
import { remplir, textesDuLivre } from "@/langues/livre/textes";
import { basculerDansLaListe, dansLaListe, listeDesObjets } from "@/domaine/inventaire";
import { NOM_DU_SITE, type Langue } from "@/langues/langues";
import { Mots, Passage, SourceDesImages, type SourceImage } from "./Passage";

/**
 * Le lecteur en ligne (F12.1) : la version partagée, lue sans compte par le lien, par un élève
 * depuis « Lire », ou prévisualisée par l'adulte. La page blanche du livre étendue à l'écran,
 * en Vollkorn, sans barre d'application, sans couleur de chapitre ni référence : ce qui le
 * distingue de la lecture d'essai et de l'aperçu (design, « Partage et lecteur en ligne »).
 *
 * La lecture est retenue sur l'appareil pour le lien, avec le profil pour un élève, et pas du
 * tout en prévisualisation. Elle suit les passages par leur identité : après une mise à jour,
 * elle reprend où elle était si le passage existe encore (F12-AC25).
 */

export type Memoire =
  | { sorte: "appareil"; cle: string }
  | { sorte: "profil"; initiale: unknown; garder: (l: LectureGardee) => void }
  | { sorte: "aucune" };

type Ecran = { sorte: "accueil" } | { sorte: "comment" } | { sorte: "lecture" };

const lireAppareil = (cle: string): unknown => {
  try {
    const brut = localStorage.getItem(cle);
    return brut ? JSON.parse(brut) : null;
  } catch {
    return null;
  }
};
const garderAppareil = (cle: string, l: LectureGardee | null) => {
  try {
    if (l) localStorage.setItem(cle, JSON.stringify(l));
    else localStorage.removeItem(cle);
  } catch {
    // Sans stockage, la lecture tient le temps de la page
  }
};

/** Un texte court de page de présentation : des paragraphes de lettres. */
function TexteCourt({ texte }: { texte: TexteLeger }) {
  return (
    <>
      {texte.filter((p) => p.some((l) => l.text.trim())).map((p, i) => (
        <p key={i}>
          <Mots mots={p} />
        </p>
      ))}
    </>
  );
}

function ImagePleinePage({ image, source, alt }: { image: string; source: SourceImage; alt: string }) {
  const s = source(image, false);
  // eslint-disable-next-line @next/next/no-img-element -- servie par l'application, d'après la version partagée
  return <img className="lecteur__pleine-page" src={s.src} srcSet={s.srcSet} sizes={s.sizes} alt={alt} />;
}

/**
 * « Aller au passage n° » (F12-AC27) : le seul numéro, sans autre indication, pour retourner à une
 * situation qu'une feuille de recherche fait étudier. Un numéro absent du livre se dit, et l'on reste.
 */
function AllerAuPassage({ trouver, onAller, focus = false }: { trouver: (n: number) => string | null; onAller: (id: string) => void; focus?: boolean }) {
  const t = useTranslations("lecture.enLigne");
  const [saisie, setSaisie] = useState("");
  const [absent, setAbsent] = useState<string | null>(null);
  return (
    <form
      className="lecteur__aller"
      onSubmit={(ev) => {
        ev.preventDefault();
        const id = trouver(Number(saisie));
        if (id) onAller(id);
        else setAbsent(saisie);
      }}
    >
      <label htmlFor="aller-au-passage">{t("allerAuPassage")}</label>
      <div className="lecteur__aller-saisie">
        <input
          id="aller-au-passage"
          className="chiffres"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          autoFocus={focus}
          value={saisie}
          aria-invalid={absent ? true : undefined}
          aria-describedby={absent ? "aller-au-passage-absent" : undefined}
          onChange={(ev) => {
            setSaisie(ev.target.value.replace(/\D/g, ""));
            setAbsent(null);
          }}
        />
        <button type="submit" className="btn btn--primaire" disabled={!saisie} aria-label={t("yAller")}>
          <Icone nom="fleche" />
        </button>
      </div>
      {absent ? (
        <p className="lecteur__aller-absent" id="aller-au-passage-absent" role="alert">
          {t("absent", { numero: absent })}
        </p>
      ) : null}
    </form>
  );
}

function PageDesAuteurs({ p, source }: { p: NonNullable<PresentationPartagee["auteurs"]>; source: SourceImage }) {
  const t = useTranslations("lecture.enLigne");
  return (
    <section className="lecteur__presentation lecteur__auteurs recit" aria-label={t("lesAuteurs")}>
      {p.image ? (
        <ImagePleinePage image={p.image} source={source} alt={t("auteursDuLivre")} />
      ) : (
        <>
          {p.introduction ? <p className="lecteur__auteurs-intro">{p.introduction}</p> : null}
          <ul className="lecteur__noms">
            {p.noms.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {p.conclusion ? <p className="lecteur__auteurs-intro">{p.conclusion}</p> : null}
        </>
      )}
    </section>
  );
}

function PageDeFin({ p, source }: { p: NonNullable<PresentationPartagee["fin"]>; source: SourceImage }) {
  const t = useTranslations("lecture.enLigne");
  return (
    <section className="lecteur__presentation recit" aria-label={t("pageDeFin")}>
      {p.image ? <ImagePleinePage image={p.image} source={source} alt={t("pageDeFinDuLivre")} /> : <TexteCourt texte={p.texte} />}
    </section>
  );
}

/** « Comment lire ce livre » à l'écran : le texte de l'application, puis les règles de l'adulte (F12.1, amendement du 2 octobre 2026). */
function CommentLire({ version, retour }: { version: VersionPartagee; retour: ReactNode }) {
  const t = useTranslations("lecture");
  // Une page du livre, dans sa langue ; elle nomme les boutons tels que l'écran les écrit (F16)
  const ecran = useLocale();
  const langue = version.langue ?? "fr";
  const { commentLire, lecteur, regles } = textesDuLivre(langue);
  const c = version.presentation?.commentLire;
  return (
    <article className="lecteur__page recit lecteur__comment" aria-labelledby="comment-t" lang={langue}>
      <h1 id="comment-t" className="lecteur__titre-page">
        {commentLire.titre}
      </h1>
      <p>{lecteur.traite}</p>
      <p>{lecteur.choisir}</p>
      <p>{remplir(lecteur.revenir, { parcours: t("commun.parcours") })}</p>
      {c?.enigmes ? <p>{lecteur.enigme}</p> : null}
      {version.feuille ? <p>{remplir(lecteur.feuille, { maFeuille: t("commun.maFeuille") })}</p> : null}
      <p>{lecteur.fins}</p>
      {c?.regles.trim() ? (
        <section className="lecteur__regles" aria-labelledby="regles-t">
          <h2 id="regles-t">{regles}</h2>
          {c.regles.split(/\n+/).map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </section>
      ) : null}
      <p className="lecteur__retour" lang={ecran}>{retour}</p>
    </article>
  );
}

/**
 * « Écrit avec Il était une classe » (F14-AC34) : au pied de la page de titre et après la fin, pour
 * le lecteur par lien seulement ; jamais pendant la lecture, jamais dans le PDF. Elle mène à
 * l'accueil.
 */
function EcritAvec({ site }: { site: Langue }) {
  const t = useTranslations("lecture.enLigne");
  return (
    <p className="lecteur__mention">
      <Link href={cheminDansLaLangue(site, "/")}>{t("ecritAvec", { site: NOM_DU_SITE[site] })}</Link>
    </p>
  );
}

export function LecteurEnLigne({
  version, source, memoire, bandeau, mention = false, site, ouvrirA = null, retour = null, apresLaFin = null,
}: {
  version: VersionPartagee;
  source: SourceImage;
  memoire: Memoire;
  /** Ouvrir la lecture sur ce passage, sans passer par la page de titre : la file de relecture du porteur (F15) */
  ouvrirA?: string | null;
  /** Un retour en tête de la barre, à la place du dragon : la bibliothèque, d'où le livre s'ouvre (F15) */
  retour?: { href: string; nom: string } | null;
  /** Après la fin, jamais pendant la lecture : le cœur d'un livre de la bibliothèque (F15-AC13) */
  apresLaFin?: ReactNode;
  /** Au-dessus du livre : la prévisualisation de l'adulte, le retour aux lectures de l'élève */
  bandeau?: ReactNode;
  /** Le lien de lecture : la mention « Écrit avec Il était une classe » (F14-AC34) */
  mention?: boolean;
  /** La langue du site où l'on est, pour son nom : par le lien, celle de l'adresse, les commandes suivant le livre (F16-AC39) */
  site?: Langue;
}) {
  const t = useTranslations("lecture");
  const langue = useLocale() as Langue;
  const nomDuSite = site ?? langue;
  const dire = useMessage();
  // La langue du livre, pour ce qui est à lui ; les commandes gardent celle de la page (F16)
  const langueDuLivre = version.langue ?? "fr";
  const textes = textesDuLivre(langueDuLivre);
  const livre = useMemo(() => livreLuDe(version), [version]);
  const chapitres = useMemo(() => (version.aChoix ? [] : chapitresLus(version)), [version]);
  const debut = version.aChoix ? livre.departId : (chapitres[0]?.passages[0]?.id ?? null);
  const neuve = (): LectureGardee | null => (debut ? { parcours: commencer(debut), deja: [], feuille: feuilleDeDepart(livre.feuille), des: null } : null);

  // La lecture retenue n'est lue qu'une fois la page montée : l'appareil n'est connu que là
  const [pret, setPret] = useState(memoire.sorte !== "appareil");
  const [retenue, setRetenue] = useState<{ lecture: LectureGardee | null; perdue: boolean }>(() =>
    memoire.sorte === "profil" ? reprendre(memoire.initiale, livre) : { lecture: null, perdue: false },
  );
  useEffect(() => {
    if (memoire.sorte !== "appareil") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- l'appareil n'est lisible qu'une fois la page montée
    setRetenue(reprendre(lireAppareil(memoire.cle), livre));
    setPret(true);
  }, [memoire, livre]);

  // Récit classique : un passage se lit dans l'écran de son chapitre
  const cible = ouvrirA && !version.aChoix ? (chapitres.find((c) => c.passages.some((p) => p.id === ouvrirA))?.passages[0].id ?? null) : ouvrirA;
  const [ecran, setEcran] = useState<Ecran>({ sorte: cible ? "lecture" : "accueil" });
  const [g, setG] = useState<LectureGardee | null>(() =>
    cible ? { parcours: commencer(cible), deja: [], feuille: feuilleDeDepart(livre.feuille), des: null } : null,
  );
  const [parcoursOuvert, setParcoursOuvert] = useState(false);
  const [allerOuvert, setAllerOuvert] = useState(false);
  const [feuilleOuverte, setFeuilleOuverte] = useState(false);
  const aside = useRef<HTMLElement>(null);
  useAuDessusDuClavier(aside, feuilleOuverte);
  const haut = useRef<HTMLDivElement>(null);

  // Ce qui change se garde : sur l'appareil, ou pour le profil de l'élève
  const premier = useRef(true);
  useEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    if (!g) return;
    if (memoire.sorte === "appareil") garderAppareil(memoire.cle, g);
    if (memoire.sorte === "profil") memoire.garder(g);
  }, [g, memoire]);

  const id = g ? g.parcours.etapes[g.parcours.position] : null;
  const montre = g ? `${ecran.sorte}/${g.parcours.position}/${g.parcours.etapes.length}` : ecran.sorte;
  const avant = useRef(montre);
  useEffect(() => {
    if (avant.current === montre) return;
    avant.current = montre;
    window.scrollTo({ top: 0 });
    haut.current?.focus({ preventScroll: true });
  }, [montre]);

  useEffect(() => {
    if (!feuilleOuverte) return;
    const fermer = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setFeuilleOuverte(false);
    };
    window.addEventListener("keydown", fermer);
    return () => window.removeEventListener("keydown", fermer);
  }, [feuilleOuverte]);

  if (!debut) {
    return <p className="lecteur__vide">{t("enLigne.vide")}</p>;
  }

  const lancer = (l: LectureGardee) => {
    setG(l);
    setEcran({ sorte: "lecture" });
  };
  const recommencer = () => {
    const ancienne = g ?? retenue.lecture;
    lancer(neuve()!);
    setRetenue({ lecture: null, perdue: false });
    if (ancienne && ancienne.parcours.etapes.length > 1) dire({ texte: t("commun.repriseAuDebut"), annuler: () => lancer(ancienne) });
  };
  const aller = (vers: string, renvoi?: string) =>
    setG((x) => (x ? { ...x, parcours: suivre(x.parcours, vers), deja: renvoi && !x.deja.includes(renvoi) ? [...x.deja, renvoi] : x.deja } : x));
  const precedent = () => setG((x) => (x ? { ...x, parcours: revenir(x.parcours, x.parcours.position - 1) } : x));
  // « Aller au passage » (F12-AC27) : le saut compte comme un choix ; depuis la page de titre, il
  // poursuit la lecture retenue, ou en commence une à ce numéro
  const parNumero = (n: number) => version.passages.find((p) => p.numero === n)?.id ?? null;
  const sauter = (vers: string) => {
    setParcoursOuvert(false);
    setAllerOuvert(false);
    if (ecran.sorte === "lecture" && g) return aller(vers);
    const base = enCours;
    lancer(base ? { ...base, parcours: suivre(base.parcours, vers) } : { ...neuve()!, parcours: commencer(vers) });
  };
  const ouvrirFeuille = (versLeDe = false) => {
    setFeuilleOuverte(true);
    requestAnimationFrame(() => {
      const cible = versLeDe ? aside.current?.querySelector<HTMLElement>("#feuille-de") : null;
      if (cible) cible.scrollIntoView({ block: "nearest" });
      else aside.current?.scrollTo({ top: 0 });
    });
  };

  const passage = id && version.aChoix ? version.passages.find((p) => p.id === id) ?? null : null;
  const chapitre: ChapitreLu | null = id && !version.aChoix ? chapitres.find((c) => c.passages[0].id === id) ?? null : null;
  const rangChapitre = chapitre ? chapitres.indexOf(chapitre) : -1;
  const present = version.presentation;
  const commentLire = Boolean(version.aChoix && present?.commentLire);
  // La lecture en cours, ou celle retenue : « Continuer » y ramène
  const enCours = g ?? retenue.lecture;
  const reprise = enCours && enCours.parcours.etapes.length > 1 ? enCours : null;
  const ouReprendre = (l: LectureGardee) => {
    const pid = l.parcours.etapes[l.parcours.position];
    if (version.aChoix) return t("enLigne.continuerAuPassage", { numero: String(version.passages.find((p) => p.id === pid)?.numero ?? "") });
    return t("enLigne.continuerAuChapitre", { numero: String(chapitres.find((c) => c.passages[0].id === pid)?.numero ?? "") });
  };
  const nomDe = (pid: string) => {
    const p = version.passages.find((x) => x.id === pid);
    if (!p) return t("commun.passage");
    if (!version.aChoix) {
      const c = chapitres.find((x) => x.passages[0].id === pid);
      if (!c) return t("enLigne.chapitreSeul");
      return c.titre ? t("enLigne.chapitreEtTitre", { numero: String(c.numero), titre: c.titre }) : t("enLigne.chapitre", { numero: String(c.numero) });
    }
    return `${p.numero ?? ""} · ${premiersMots(p)}`;
  };

  // « Retour à la bibliothèque » : le nom en minuscules, sauf en allemand, où un nom garde sa majuscule
  const retourA = retour ? t("enLigne.retourA", { nom: langue === "de" ? retour.nom : retour.nom.toLowerCase() }) : "";
  // La liste où se notent les objets nommés par une action (F04-AC44)
  const liste = listeDesObjets(livre.feuille, langueDuLivre);
  const inventaire = liste && g
    ? {
        contient: (nom: string) => dansLaListe(g.feuille.listes[liste], nom),
        basculer: (nom: string) => setG((x) => (x ? { ...x, feuille: basculerDansLaListe(x.feuille, liste, nom) } : x)),
      }
    : undefined;

  const feuille = livre.feuille && g ? (
    <Feuille
      feuille={livre.feuille}
      etat={g.feuille}
      onChange={(f: EtatFeuille) => setG((x) => (x ? { ...x, feuille: f } : x))}
      des={g.des}
      onDes={(des) => setG((x) => (x ? { ...x, des } : x))}
      regles={livre.regles}
    />
  ) : null;

  return (
    <SourceDesImages value={source}>
      <div lang={langue} className={`lecteur${livre.feuille && ecran.sorte === "lecture" ? " lecteur--feuille" : ""}${bandeau ? " lecteur--bandeau" : ""}`}>
        {/* Le bandeau et la barre restent ensemble en haut de l'écran : la feuille se pose dessous */}
        <div className="lecteur__haut">
        {bandeau}
        <header className="lecteur__barre">
          {/* Le lien de lecture : le dragon-livre seul, qui ramène à l'accueil du site, avant le titre
              du livre, qui reste le nom de la barre (demandé par le porteur le 23 octobre 2026) */}
          {retour ? (
            // À la place du dragon, dans la même case, séparée du titre par le même filet : la flèche seule
            <Link href={retour.href} className="lecteur__site lecteur__vers-bibliotheque" aria-label={retourA} title={retourA}>
              <Icone nom="fleche-g" />
            </Link>
          ) : mention ? (
            <Link href={cheminDansLaLangue(nomDuSite, "/")} className="lecteur__site" aria-label={t("enLigne.accueilDuSite", { site: NOM_DU_SITE[nomDuSite] })} title={NOM_DU_SITE[nomDuSite]}>
              <Dragon className="lecteur__dragon" />
            </Link>
          ) : null}
          {/* Le titre ramène à la page de titre (continuer, recommencer) ; sur elle, il n'est qu'un nom */}
          {ecran.sorte === "accueil" ? (
            <span className="lecteur__nom recit">{version.titre}</span>
          ) : (
            <button type="button" className="lecteur__nom recit" title={t("enLigne.pageDeTitre")} onClick={() => setEcran({ sorte: "accueil" })}>
              {version.titre}
            </button>
          )}
          <nav className="lecteur__outils" aria-label={t("enLigne.outils")}>
            {commentLire ? (
              <button type="button" className="lecteur__outil" aria-pressed={ecran.sorte === "comment"} onClick={() => setEcran(ecran.sorte === "comment" ? { sorte: g ? "lecture" : "accueil" } : { sorte: "comment" })}>
                <Icone nom="aide" />
                <span>{t("enLigne.commentLire")}</span>
              </button>
            ) : null}
            {livre.feuille && g && ecran.sorte === "lecture" ? (
              <button type="button" className="lecteur__outil lecteur__feuille-b" aria-expanded={feuilleOuverte} aria-controls="feuille-aventure" onClick={() => (feuilleOuverte ? setFeuilleOuverte(false) : ouvrirFeuille())}>
                <Icone nom="feuille" />
                <span>{t("commun.maFeuille")}</span>
              </button>
            ) : null}
            {g && ecran.sorte === "lecture" ? (
              <div className="lecteur__parcours">
                <button type="button" className="lecteur__outil" aria-expanded={parcoursOuvert} onClick={() => setParcoursOuvert((o) => !o)}>
                  <Icone nom={version.aChoix ? "chemins" : "cahier"} />
                  <span>{version.aChoix ? t("commun.parcours") : t("enLigne.sommaire")}</span>
                  {version.aChoix ? <span className="lecteur__compte">{g.parcours.position + 1}</span> : null}
                </button>
                {parcoursOuvert ? (
                  <div className="lecteur__menu">
                  {version.aChoix ? <AllerAuPassage trouver={parNumero} onAller={sauter} /> : null}
                  <ol className="lecteur__etapes" aria-label={version.aChoix ? t("enLigne.passagesLus") : t("enLigne.sommaire")}>
                    {version.aChoix
                      ? g.parcours.etapes.map((e, i) => (
                          <li key={`${i}-${e}`}>
                            <button
                              type="button"
                              aria-current={i === g.parcours.position ? "step" : undefined}
                              onClick={() => {
                                setG((x) => (x ? { ...x, parcours: revenir(x.parcours, i) } : x));
                                setParcoursOuvert(false);
                              }}
                            >
                              {nomDe(e)}
                            </button>
                          </li>
                        ))
                      : chapitres.map((c) => (
                          <li key={c.passages[0].id}>
                            <button
                              type="button"
                              aria-current={c === chapitre ? "step" : undefined}
                              onClick={() => {
                                aller(c.passages[0].id);
                                setParcoursOuvert(false);
                              }}
                            >
                              <b>{c.numero}</b> {c.titre || t("enLigne.chapitre", { numero: String(c.numero) })}
                            </button>
                          </li>
                        ))}
                  </ol>
                  </div>
                ) : null}
              </div>
            ) : null}
          </nav>
        </header>
        </div>

        <div ref={haut} tabIndex={-1} className="lecteur__ancre" aria-label={ecran.sorte === "lecture" && id ? nomDe(id) : version.titre} />

        <main className="lecteur__corps">
          {ecran.sorte === "accueil" ? (
            <>
              <article className="lecteur__page lecteur__accueil">
                {present?.titre.image ? (
                  <ImagePleinePage image={present.titre.image} source={source} alt={version.titre} />
                ) : (
                  <div className="lecteur__titre recit" lang={langueDuLivre}>
                    <h1>{version.titre}</h1>
                    {present?.titre.sousTitre ? <p className="lecteur__sous-titre">{present.titre.sousTitre}</p> : null}
                    {present?.titre.illustration ? (
                      <ImagePleinePage image={present.titre.illustration} source={source} alt="" />
                    ) : null}
                    <svg className="lecteur__ornement" viewBox="0 0 120 10" aria-hidden="true">
                      <path d="M0 5h52M68 5h52" />
                      <path d="M60 1.5l3.5 3.5L60 8.5 56.5 5z" />
                    </svg>
                    {present?.titre.ligne ? <p className="lecteur__ligne">{present.titre.ligne}</p> : null}
                    {present?.titre.annee ? <p className="lecteur__annee">{present.titre.annee}</p> : null}
                  </div>
                )}
                <div className="lecteur__depart">
                  {/* Dit avant le bouton : le lecteur sait pourquoi il repart du début (F12-AC25) */}
                  {pret && retenue.perdue && !g ? <p className="lecteur__perdue">{t("enLigne.misAJour")}</p> : null}
                  {!pret ? null : reprise ? (
                    <>
                      <button type="button" className="btn btn--primaire btn--grand" onClick={() => lancer(reprise)}>
                        <Icone nom="fleche" />
                        {ouReprendre(reprise)}
                      </button>
                      <button type="button" className="btn" onClick={recommencer}>
                        <Icone nom="refaire" />
                        {t("commun.recommencerAuDebut")}
                      </button>
                    </>
                  ) : (
                    <button type="button" className="btn btn--primaire btn--grand" onClick={() => lancer(neuve()!)}>
                      <Icone nom="fleche" />
                      {t("enLigne.commencer")}
                    </button>
                  )}
                  {commentLire ? (
                    <button type="button" className="lien" onClick={() => setEcran({ sorte: "comment" })}>
                      <span lang={langueDuLivre}>{textes.commentLire.titre}</span>
                    </button>
                  ) : null}
                  {pret && version.aChoix ? (
                    allerOuvert ? (
                      <AllerAuPassage trouver={parNumero} onAller={sauter} focus />
                    ) : (
                      <button type="button" className="lien" onClick={() => setAllerOuvert(true)}>
                        {t("enLigne.allerAUnPassage")}
                      </button>
                    )
                  ) : null}
                </div>
                {mention ? <EcritAvec site={nomDuSite} /> : null}
              </article>
              {present?.auteurs && present.auteurs.place === "debut" ? <PageDesAuteurs p={present.auteurs} source={source} /> : null}
            </>
          ) : ecran.sorte === "comment" ? (
            <CommentLire
              version={version}
              retour={
                <button type="button" className="btn" onClick={() => setEcran({ sorte: g ? "lecture" : "accueil" })}>
                  <Icone nom="fleche-g" />
                  {g && id ? t("enLigne.reprendreAuPassage", { numero: String(version.passages.find((p) => p.id === id)?.numero ?? "") }) : t("enLigne.premierePage")}
                </button>
              }
            />
          ) : passage ? (
            <>
              <article className="lecteur__page" aria-label={t("commun.numeroDuPassage", { numero: String(passage.numero ?? "") })}>
                {passage.partie ? <p className="lecteur__partie recit" lang={langueDuLivre}>{passage.partie}</p> : null}
                {passage.numero ? <p className="lu-numero-passage">{passage.numero}</p> : null}
                <Passage
                  passage={livre.passages[passage.id]}
                  deja={new Set(g?.deja ?? [])}
                  pourEleve
                  langue={langueDuLivre}
                  passerEnigme={false}
                  onSuivre={(r) => (r.cible.sorte === "passage" ? aller(r.cible.id, r.renvoi) : undefined)}
                  onEnigme={(e) => (e.cible.sorte === "passage" ? aller(e.cible.id, e.id) : undefined)}
                  onAction={livre.feuille ? (signe) => (feuilleOuverte ? setFeuilleOuverte(false) : ouvrirFeuille(signe === "de" && livre.feuille!.des > 0)) : undefined}
                  feuilleOuverte={feuilleOuverte}
                  inventaire={inventaire}
                />
                {passage.fin ? (
                  <div className="lu-fin">
                    <p className="lu-fin__marque" lang={langueDuLivre}>{version.marqueFin}</p>
                    <button type="button" className="btn" onClick={recommencer}>
                      <Icone nom="refaire" />
                      {t("commun.recommencer")}
                    </button>
                  </div>
                ) : null}
              </article>
              {passage.fin && present?.auteurs && present.auteurs.place === "fin" ? <PageDesAuteurs p={present.auteurs} source={source} /> : null}
              {passage.fin && present?.fin ? <PageDeFin p={present.fin} source={source} /> : null}
              {passage.fin ? apresLaFin : null}
              {passage.fin && mention ? <EcritAvec site={nomDuSite} /> : null}
              {g && g.parcours.position > 0 ? (
                <p className="lecteur__precedent">
                  <button type="button" className="lien" onClick={precedent}>
                    <Icone nom="fleche-g" />
                    {t("commun.precedent")}
                  </button>
                </p>
              ) : null}
            </>
          ) : chapitre ? (
            <>
              <article className="lecteur__page" aria-label={chapitre.titre || t("enLigne.chapitre", { numero: String(chapitre.numero) })}>
                {chapitre.partie ? <p className="lecteur__partie recit" lang={langueDuLivre}>{chapitre.partie}</p> : null}
                {chapitre.imprime ? (
                  <h2 className="lecteur__chapitre recit" lang={langueDuLivre}>
                    <span>{remplir(textes.chapitre, { n: chapitre.numero })}</span>
                    {chapitre.titre}
                  </h2>
                ) : null}
                {chapitre.passages.map((p) => (
                  <div key={p.id} className="lecteur__scene">
                    {p.separateur ? (
                      <svg className="lecteur__filet" viewBox="0 0 120 10" aria-hidden="true">
                        <path d="M0 5h52M68 5h52" />
                        <path d="M60 1.5l3.5 3.5L60 8.5 56.5 5z" />
                      </svg>
                    ) : null}
                    {p.partie && p !== chapitre.passages[0] ? <p className="lecteur__partie recit" lang={langueDuLivre}>{p.partie}</p> : null}
                    <Passage passage={livre.passages[p.id]} langue={langueDuLivre} deja={new Set()} pourEleve passerEnigme={false} onSuivre={() => undefined} onEnigme={() => undefined} />
                  </div>
                ))}
              </article>
              {rangChapitre === chapitres.length - 1 ? (
                <>
                  {present?.auteurs && present.auteurs.place === "fin" ? <PageDesAuteurs p={present.auteurs} source={source} /> : null}
                  {present?.fin ? <PageDeFin p={present.fin} source={source} /> : null}
                  {apresLaFin}
                  {mention ? <EcritAvec site={nomDuSite} /> : null}
                </>
              ) : null}
              <p className="lecteur__chapitres">
                {rangChapitre > 0 ? (
                  <button type="button" className="btn" onClick={() => aller(chapitres[rangChapitre - 1].passages[0].id)}>
                    <Icone nom="fleche-g" />
                    {t("enLigne.chapitrePrecedent")}
                  </button>
                ) : (
                  <span />
                )}
                {rangChapitre < chapitres.length - 1 ? (
                  <button type="button" className="btn btn--primaire" onClick={() => aller(chapitres[rangChapitre + 1].passages[0].id)}>
                    {t("enLigne.chapitreSuivant")}
                    <Icone nom="fleche" />
                  </button>
                ) : (
                  <button type="button" className="btn" onClick={recommencer}>
                    <Icone nom="refaire" />
                    {t("enLigne.relire")}
                  </button>
                )}
              </p>
            </>
          ) : null}
        </main>

        {feuille && ecran.sorte === "lecture" ? (
          <aside ref={aside} id="feuille-aventure" className={`lecteur__feuille${feuilleOuverte ? " est-ouverte" : ""}`} aria-label={t("commun.feuilleDAventure")}>
            <header>
              <h2 className="recit" lang={langueDuLivre}>{textes.feuille.titre}</h2>
              <button type="button" className="lien lecture__ranger" onClick={() => setFeuilleOuverte(false)}>
                <Icone nom="fermer" />
                {t("commun.ranger")}
              </button>
            </header>
            {feuille}
          </aside>
        ) : null}

        {livre.feuille && g && ecran.sorte === "lecture" ? (
          <div className="lecteur__barre-basse">
            <BarreDeLaFeuille
              feuille={livre.feuille}
              etat={g.feuille}
              ouverte={feuilleOuverte}
              onFeuille={() => (feuilleOuverte ? setFeuilleOuverte(false) : ouvrirFeuille())}
              des={g.des}
              onDes={(des) => setG((x) => (x ? { ...x, des } : x))}
            />
          </div>
        ) : null}
      </div>
    </SourceDesImages>
  );
}
