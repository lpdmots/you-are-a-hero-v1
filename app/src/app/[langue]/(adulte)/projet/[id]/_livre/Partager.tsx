"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { appelerUneAide } from "@/composants/PlusDEtoiles";
import { Bulle } from "@/composants/Bulle";
import { ChampQuiGrandit } from "@/composants/ChampQuiGrandit";
import { PointsASavoir } from "./PointsASavoir";
import { Icone } from "@/composants/Icone";
import { useMessage } from "@/composants/Messages";
import { useAidesIa } from "@/composants/AidesIa";
import { usePapier } from "@/composants/Papier";
import { PRESENTATION_MAX } from "@/domaine/bibliotheque";
import type { RaisonDeRefus } from "@/domaine/livre";
import type { Papier } from "@/domaine/papier";
import { couponDeLaLettre } from "@/domaine/ressources";
import { langueOuSource } from "@/langues/langues";
import { EDITEUR } from "@/domaine/textes-publics";
import { commeLeLivre, type NomsDuPartage } from "@/domaine/partage";
import { couperUnCanal, mettreAJour, noms as reglerNoms, nouveauLien, ouvrirUnCanal, proposer, retirer } from "../../actions-partage";

/**
 * « Imprimer et partager », volet « Partager » (F12.1, F12.3, F15 ; revu le 17 novembre 2026,
 * « Lien pour les familles et bibliothèque mise en avant ») : la bibliothèque d'abord, dans la
 * plus grande carte, avec ses trois avantages et l'adresse que le livre aurait ; puis « Privé »,
 * deux interrupteurs indépendants, les comptes des élèves (« À mes classes ») et le lien pour les
 * familles. Rien n'est coché d'avance, et le privé reste aussi simple. Après le premier partage
 * privé d'un livre jamais proposé, une ligne invite, une fois, à le proposer. Un seul panneau
 * ouvert à la fois ; seul son bouton de confirmation est plein. Les noms affichés valent pour
 * toutes les façons.
 */

export type PublicationAffichee = {
  etat: "aucune" | "attente" | "refusee" | "publiee" | "retiree";
  /** Retiré : par l'adulte lui-même, ou par l'éditeur avec son motif (F15-AC09, AC10) */
  retirePar: "adulte" | "porteur" | null;
  /** « 12 novembre », la date de l'état */
  le: string | null;
  motif: string | null;
  /** L'adresse du livre dans la bibliothèque, une fois publié */
  adresse: string | null;
  /** Publié : sa mise à jour en attente ou refusée */
  miseAJour: { sorte: "attente" | "refusee"; le: string; motif: string | null } | null;
  /** Publié : le livre n'a pas changé depuis la version publiée */
  aJour: boolean;
  /** La présentation publiée ou proposée en dernier, point de départ de la suivante */
  presentation: string;
};

export type PartageAffiche = {
  deClasse: boolean;
  /** Le papier du compte (F16-AC17), pour le coupon à imprimer ; celui du navigateur tant qu'il n'en a pas choisi */
  papier: Papier | null;
  /** La règle unique le permet (F11.2) */
  possible: boolean;
  raisons: RaisonDeRefus[];
  /** Le compte a une classe en cours : « Comptes des élèves » est possible (F12-AC24) */
  classes: boolean;
  noms: NomsDuPartage;
  /** Les pages publiques que l'écran ouvre, dans la langue du compte (F16, lot 12) */
  pages: { conditions: string; information: string };
  /** Ce que le livre imprime des auteurs, pour les réglages des noms */
  livre: { titreEnImage: boolean; ligne: string; annee: string; auteurs: { enImage: boolean; nombre: number } | null };
  /** L'adresse que le livre aurait dans la bibliothèque, tirée de son titre ; fixée à la première publication */
  adresseEnBibliotheque: string;
  partage: {
    /** Le lien pour les familles est ouvert */
    parLien: boolean;
    auxClasses: boolean;
    adresse: string;
    /** « 18 juin, 16 h 45 » */
    etatDu: string;
    aJour: boolean;
    /** Le dernier PDF définitif et la version ont-ils le même texte ? « inconnu » pour un PDF d'avant le partage */
    pdf: { etatDu: string; memeTexte: boolean | "inconnu" } | null;
  } | null;
  publication: PublicationAffichee;
  /** La couverture du projet (F11-AC113) : le panneau « Proposer » en montre la vignette */
  couverture: { id: string } | null;
};

type Ouvert = "classes" | "lien" | "maj" | "couper-classes" | "couper-lien" | "changer-lien" | "proposer" | "retirer" | null;
type Reponse = { ok: true } | { ok: false; erreur: string; raisons?: RaisonDeRefus[] };

/** Une adresse lisible, sans « https:// » : celle qu'on dit ou qu'on recopie. */
const lisible = (adresse: string) => adresse.replace(/^https?:\/\//, "");

export function VoletPartager({ projetId, p, rappels }: { projetId: string; p: PartageAffiche; rappels: string[] }) {
  const t = useTranslations("partage.partager");
  const coupon = useCoupon(p.papier);
  const dire = useMessage();
  const [ouvert, setOuvert] = useState<Ouvert>(null);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<{ texte: string; raisons?: RaisonDeRefus[] } | null>(null);
  // L'invitation à la bibliothèque, une fois, juste après le premier partage privé (F15-AC23)
  const [invitation, setInvitation] = useState(false);
  const partage = p.partage;
  const auxClasses = partage?.auxClasses ?? false;
  const parLien = partage?.parLien ?? false;
  const jamaisPropose = p.publication.etat === "aucune";

  const ouvrir = (o: Ouvert) => {
    setErreur(null);
    setOuvert(o);
  };
  const faire = async (action: () => Promise<Reponse>, message: string, apres?: () => void) => {
    setEnCours(true);
    setErreur(null);
    const r = await action();
    setEnCours(false);
    if (!r.ok) return setErreur({ texte: r.erreur, raisons: r.raisons });
    setOuvert(null);
    dire({ texte: message });
    apres?.();
  };
  // Le premier partage privé : aucune version encore, et un livre jamais proposé
  const premierPartage = !partage && jamaisPropose;
  const partagerEnPrive = (canal: "classes" | "lien", message: string) =>
    void faire(() => ouvrirUnCanal(projetId, canal, true), message, premierPartage ? () => setInvitation(true) : undefined);
  const leRefus = erreur ? (
    <div className="erreur" role="alert">
      <p>{erreur.texte}</p>
      {erreur.raisons?.length ? <Raisons projetId={projetId} raisons={erreur.raisons} /> : null}
    </div>
  ) : null;
  // Une version privée lisible : le livre se reprend tel quel ; sinon il faut que la règle le permette
  const ouvrable = Boolean(partage) || p.possible;
  const proposerDepuisLInvitation = () => {
    setInvitation(false);
    ouvrir("proposer");
    requestAnimationFrame(() => document.getElementById("public-t")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <div className="partager">
      <section className="partager__principal" aria-labelledby="partage-t">
        <h2 id="partage-t" className="imprimer__titre">
          {t("titre")}
          <Bulle question={t("facons.question")}>
            <span>{t("facons.reponse")}</span>
          </Bulle>
        </h2>

        {!partage && !p.possible ? (
          <div className="imprimer__refus">
            <p className="imprimer__etat imprimer__etat--refus">
              <Icone nom="bloque" />
              {t("pasEncore")}
            </p>
            <Raisons projetId={projetId} raisons={p.raisons} />
          </div>
        ) : null}

        {/* Public : la bibliothèque du site, en premier et en plus grand (F15-AC15) */}
        <section className="partager__carte facon facon--vitrine" aria-labelledby="public-t">
          <h3 id="public-t" className="facon__titre">
            <span className="facon__signe" aria-hidden="true">
              <Icone nom="livre" />
            </span>
            {t("public")}
            <small>{t("publicDetail")}</small>
          </h3>
          {jamaisPropose && ouvert !== "proposer" ? (
            <>
              <ul className="vitrine__avantages">
                <li>
                  <Icone nom="eleves" />
                  <span>{t.rich("avantages.lu", { b: (m) => <b>{m}</b> })}</span>
                </li>
                <li>
                  <Icone nom="loupe" />
                  <span>{t.rich("avantages.retrouver", { b: (m) => <b>{m}</b> })}</span>
                </li>
                <li>
                  <Icone nom="coeur" />
                  <span>{t.rich("avantages.coeurs", { b: (m) => <b>{m}</b> })}</span>
                </li>
              </ul>
              <p className="vitrine__adresse">
                <span>{t("sonAdresse")}</span> <b>{lisible(p.adresseEnBibliotheque)}</b>
              </p>
            </>
          ) : null}
          <Publication
            projetId={projetId}
            p={p}
            rappels={rappels}
            ouvert={ouvert === "proposer"}
            enCours={enCours}
            onOuvrir={() => ouvrir("proposer")}
            onFermer={() => setOuvert(null)}
            onProposer={(presentation, atteste) =>
              void faire(() => proposer(projetId, presentation, atteste), t("propose"), () => setInvitation(false))
            }
            retrait={
              ouvert === "retirer" ? (
                <Couper
                  question={p.publication.etat === "publiee" ? t("retrait.questionPublie") : t("retrait.questionPropose")}
                  effet={p.publication.etat === "publiee" ? t("retrait.effetPublie") : t("retrait.effetPropose")}
                  action={p.publication.etat === "publiee" ? t("retrait.actionPublie") : t("retrait.actionPropose")}
                  enCours={enCours}
                  onConfirmer={() => void faire(() => retirer(projetId), p.publication.etat === "publiee" ? t("retrait.faitPublie") : t("retrait.faitPropose"))}
                  onAnnuler={() => setOuvert(null)}
                />
              ) : (
                <button type="button" className="lien lien--danger facon__suite" onClick={() => ouvrir("retirer")}>
                  {p.publication.etat === "publiee" ? t("retrait.ouvrirPublie") : t("retrait.ouvrirPropose")}
                </button>
              )
            }
          />
          {ouvert === "proposer" || ouvert === "retirer" ? leRefus : null}
        </section>

        {/* Privé : les comptes des élèves (F12.3) et le lien pour les familles (F15-AC21) */}
        <section className="partager__carte facon" aria-labelledby="prive-t">
          <h3 id="prive-t" className="facon__titre">
            <span className="facon__signe" aria-hidden="true">
              <Icone nom="cadenas" />
            </span>
            {t("prive")}
            <small>{p.classes || auxClasses ? t("priveClasse") : t("priveProches")}</small>
          </h3>
          <div className="facon__canaux">
            {p.classes || auxClasses ? (
              <Canal
                nom={t("comptes")}
                detail={t("comptesDetail")}
                actif={auxClasses}
                desactive={!auxClasses && !ouvrable}
                onChanger={(oui) => ouvrir(oui ? "classes" : "couper-classes")}
              />
            ) : null}
            <Canal
              nom={t("lien")}
              detail={t("lienDetail")}
              actif={parLien}
              desactive={!parLien && !ouvrable}
              onChanger={(oui) => ouvrir(oui ? "lien" : "couper-lien")}
            />
          </div>

          {ouvert === "classes" ? (
            <Rappel rappels={partage ? [] : rappels} action={t("partagerAuxComptes")} enCours={enCours}
              onConfirmer={() => partagerEnPrive("classes", t("partageAuxComptes"))} onAnnuler={() => setOuvert(null)} />
          ) : ouvert === "lien" ? (
            <Rappel rappels={partage ? [] : rappels} action={t("creerLeLien")} enCours={enCours}
              onConfirmer={() => partagerEnPrive("lien", t("lienCree"))} onAnnuler={() => setOuvert(null)} />
          ) : ouvert === "couper-classes" ? (
            <Couper
              question={t("couperComptes.question")}
              effet={parLien ? t("couperComptes.effetAvecLien") : t("couperComptes.effet")}
              action={t("couperComptes.action")}
              enCours={enCours}
              onConfirmer={() => void faire(() => couperUnCanal(projetId, "classes"), t("couperComptes.fait"))}
              onAnnuler={() => setOuvert(null)}
            />
          ) : ouvert === "couper-lien" ? (
            <Couper
              question={t("couperLien.question")}
              effet={auxClasses ? t("couperLien.effetAvecComptes") : t("couperLien.effet")}
              action={t("couperLien.action")}
              enCours={enCours}
              onConfirmer={() => void faire(() => couperUnCanal(projetId, "lien"), t("couperLien.fait"))}
              onAnnuler={() => setOuvert(null)}
            />
          ) : null}

          {partage && parLien && ouvert !== "couper-lien" ? (
            <LienPourLesFamilles
              adresse={partage.adresse}
              bibliotheque={p.publication.etat === "publiee" ? p.publication.adresse : null}
              changer={ouvert === "changer-lien"}
              enCours={enCours}
              onChanger={() => ouvrir("changer-lien")}
              onConfirmerChanger={() => void faire(() => nouveauLien(projetId), t("nouveauLien"))}
              onAnnuler={() => setOuvert(null)}
            />
          ) : null}

          {partage && (auxClasses || parLien) && !["classes", "lien", "couper-classes", "couper-lien"].includes(ouvert ?? "") ? (
            <EtatPrive projetId={projetId} p={p} majOuverte={ouvert === "maj"} onMettreAJour={() => ouvrir("maj")} />
          ) : null}
          {ouvert === "maj" ? (
            <Rappel rappels={rappels} action={t("mettreAJour")} enCours={enCours}
              onConfirmer={() => void faire(() => mettreAJour(projetId, true), t("misAJour"))} onAnnuler={() => setOuvert(null)} />
          ) : null}

          {invitation && jamaisPropose && ouvert === null ? (
            <p className="invitation" role="status">
              <Icone nom="livre" />
              <span>{t("invitation")}</span>
              <button type="button" className="lien" onClick={proposerDepuisLInvitation}>
                {t("proposerALaBibliotheque")}
              </button>
              <button type="button" className="invitation__fermer" aria-label={t("fermer")} onClick={() => setInvitation(false)}>
                <Icone nom="fermer" />
              </button>
            </p>
          ) : null}
          {ouvert && ["classes", "lien", "couper-classes", "couper-lien", "changer-lien", "maj"].includes(ouvert) ? leRefus : null}
        </section>

        <Noms projetId={projetId} p={p} />

        {/* Pour les familles, à faire signer de préférence dès la rentrée : le coupon d'autorisation de la lettre aux
            familles, seul, trois par feuille (F14-AC33, AC61), et le modèle d'information des familles */}
        {p.deClasse && ouvert !== "proposer" ? (
          <section className="partager__carte partager__familles" aria-labelledby="familles-t">
            <h3 id="familles-t" className="partager__carte-titre">
              {t("familles.titre")}
            </h3>
            <p>{t("familles.texte")}</p>
            <ul>
              <li>
                <a className="lien" href={coupon} target="_blank" rel="noopener">
                  <Icone nom="telecharger" />
                  {t("familles.coupon")}
                </a>
              </li>
              <li>
                <a className="lien" href={p.pages.information} download>
                  <Icone nom="telecharger" />
                  {t("familles.information")}
                </a>
              </li>
            </ul>
          </section>
        ) : null}

        <p className="partager__voir">
          <Link className="btn" href={`/previsualiser/${projetId}`}>
            <Icone nom="oeil" />
            {t("previsualiser")}
          </Link>
          {p.deClasse ? (
            <span className="partager__jamais">
              <Icone nom="cadenas" />
              {t("jamais")}
            </span>
          ) : null}
        </p>
      </section>
    </div>
  );
}

/** Le coupon d'autorisation de la lettre aux familles, dans la langue de l'écran et sur le papier de l'adulte (F16-AC17, AC33) */
const useCoupon = (duCompte: Papier | null): string => couponDeLaLettre(langueOuSource(useLocale()), usePapier(duCompte));

/** Un canal privé et son interrupteur, sans rien de coché d'avance (F15-AC15). */
function Canal({ nom, detail, actif, desactive, onChanger }: { nom: string; detail: string; actif: boolean; desactive: boolean; onChanger: (oui: boolean) => void }) {
  const t = useTranslations("partage.partager");
  return (
    <div className="canal facon__canal">
      <span className="canal__texte">
        <b>{nom}</b>
        <small>{detail}</small>
      </span>
      <label className="inter canal__inter">
        <input type="checkbox" role="switch" checked={actif} disabled={desactive} onChange={(e) => onChanger(e.target.checked)} aria-label={nom} />
        <span className="inter__piste" aria-hidden="true" />
        <span>{actif ? t("active") : t("desactive")}</span>
      </label>
    </div>
  );
}

/**
 * Le lien pour les familles (F12.1, F15-AC21, AC24) : copié ou ouvert ; changé sans interrompre
 * le partage ; une fois le livre publié, l'adresse de la bibliothèque est conseillée, plus facile
 * à retenir.
 */
function LienPourLesFamilles({ adresse, bibliotheque, changer, enCours, onChanger, onConfirmerChanger, onAnnuler }: {
  adresse: string; bibliotheque: string | null; changer: boolean; enCours: boolean;
  onChanger: () => void; onConfirmerChanger: () => void; onAnnuler: () => void;
}) {
  const t = useTranslations("partage.partager");
  const dire = useMessage();
  const copier = async () => {
    try {
      await navigator.clipboard.writeText(adresse);
      dire({ texte: t("lienCopie") });
    } catch {
      dire({ texte: t("lienPasCopie") });
    }
  };
  return (
    <div className="lien-de-lecture">
      <p className="lien-de-lecture__ligne">
        <input className="champ lien-de-lecture__adresse" readOnly value={adresse} aria-label={t("lien")} onFocus={(e) => e.currentTarget.select()} />
        <button type="button" className="btn btn--petit" onClick={() => void copier()}>
          <Icone nom="copier" />
          {t("copierLeLien")}
        </button>
        <a className="btn btn--petit" href={adresse} target="_blank" rel="noreferrer">
          {t("ouvrir")}
        </a>
      </p>
      {bibliotheque ? (
        <small className="lien-de-lecture__note">{t.rich("plusSimple", { adresse: lisible(bibliotheque), b: (m) => <b>{m}</b> })}</small>
      ) : null}
      {changer ? (
        <div className="partager__couper" role="group" aria-label={t("changerDeLien.question")}>
          <p>
            <b>{t("changerDeLien.question")}</b> {t("changerDeLien.effet")}
          </p>
          <p className="imprimer__cmd">
            <button type="button" className="btn" disabled={enCours} aria-busy={enCours || undefined} onClick={onConfirmerChanger}>
              {t("changerDeLien.action")}
            </button>
            <button type="button" className="lien" disabled={enCours} onClick={onAnnuler}>
              {t("annuler")}
            </button>
          </p>
        </div>
      ) : (
        <button type="button" className="lien lien-de-lecture__changer" onClick={onChanger}>
          {t("changerDeLien.ouvrir")}
        </button>
      )}
    </div>
  );
}

/** La version privée : à jour, ou changée depuis, avec sa mise à jour (F12-AC09, F11-AC72). */
function EtatPrive({ projetId, p, majOuverte, onMettreAJour }: { projetId: string; p: PartageAffiche; majOuverte: boolean; onMettreAJour: () => void }) {
  const t = useTranslations("partage.partager");
  const partage = p.partage!;
  const b = (m: ReactNode) => <b>{m}</b>;
  return (
    <div className="facon__etat">
      {partage.aJour ? (
        <p className="facon__ligne facon__ligne--fait">
          <Icone nom="coche" />
          <span>{t("aJourDepuis", { date: partage.etatDu })}</span>
        </p>
      ) : (
        <p className="facon__ligne facon__ligne--change">
          <Icone nom="alerte" />
          <span>{t.rich("aChangeDepuis", { date: partage.etatDu, b })}</span>
        </p>
      )}
      {!partage.aJour && !majOuverte ? (
        p.possible ? (
          <p className="imprimer__cmd">
            <button type="button" className="btn" onClick={onMettreAJour}>
              <Icone nom="refaire" />
              {t("mettreAJourOuvrir")}
            </button>
          </p>
        ) : (
          <div className="imprimer__refus">
            <p className="partager__impossible">{t("majImpossible", { date: partage.etatDu })}</p>
            <Raisons projetId={projetId} raisons={p.raisons} />
          </div>
        )
      ) : null}
      {partage.pdf ? (
        <p className="partager__pdf">
          {partage.pdf.memeTexte === "inconnu"
            ? t("pdfInconnu", { date: partage.pdf.etatDu })
            : partage.pdf.memeTexte
              ? t("pdfMeme", { date: partage.pdf.etatDu })
              : t("pdfDifferent", { date: partage.pdf.etatDu })}
        </p>
      ) : null}
    </div>
  );
}

/**
 * La bibliothèque (F15, « Côté enseignant ») : l'état de la relecture en une ligne, la couleur de
 * son rôle (ambre : cela attend ; vert : c'est fait ; brique : à refaire), puis le geste qui suit.
 * Aucun délai n'est promis.
 */
function Publication({ projetId, p, rappels, ouvert, enCours, onOuvrir, onFermer, onProposer, retrait }: {
  projetId: string; p: PartageAffiche; rappels: string[]; ouvert: boolean; enCours: boolean;
  onOuvrir: () => void; onFermer: () => void; onProposer: (presentation: string, atteste: boolean) => void;
  /** « Retirer de la bibliothèque… », ou « Retirer la proposition… » avant toute publication, et sa confirmation (F15-AC09) */
  retrait: ReactNode;
}) {
  const t = useTranslations("partage.partager.publication");
  const b = (m: ReactNode) => <b>{m}</b>;
  const pub = p.publication;
  const formulaire = (action: string) =>
    ouvert ? (
      <Proposer projetId={projetId} deClasse={p.deClasse} papier={p.papier} conditions={p.pages.conditions} couverture={p.couverture} rappels={rappels} initiale={pub.presentation} action={action} enCours={enCours} onProposer={onProposer} onAnnuler={onFermer} />
    ) : null;
  const ouvrirLe = (libelle: string, discret = false) =>
    ouvert ? null : p.possible ? (
      discret ? (
        <button type="button" className="lien facon__suite" onClick={onOuvrir}>
          {libelle}
        </button>
      ) : (
        <p className="imprimer__cmd">
          <button type="button" className="btn" onClick={onOuvrir}>
            <Icone nom="livre" />
            {libelle}
          </button>
        </p>
      )
    ) : null;

  if (pub.etat === "aucune")
    return (
      <>
        <p className="facon__note">{t("note")}</p>
        {ouvrirLe(t("proposerOuvrir"))}
        {formulaire(t("proposerLeLivre"))}
      </>
    );
  if (pub.etat === "attente")
    return (
      <>
        <p className="facon__ligne facon__ligne--attente">
          <Icone nom="sablier" />
          <span>{t.rich("attente", { date: pub.le ?? "", b })}</span>
        </p>
        {retrait}
      </>
    );
  if (pub.etat === "retiree")
    return (
      <>
        {pub.retirePar === "porteur" ? (
          <Refus le={pub.le!} motif={pub.motif ?? ""} titre={t("retireParLEditeur")} question />
        ) : (
          <p className="facon__ligne facon__ligne--neutre">
            <Icone nom="livre" />
            <span>{t.rich("retireParVous", { date: pub.le ?? "", b })}</span>
          </p>
        )}
        {ouvrirLe(t("deNouveauOuvrir"))}
        {formulaire(t("deNouveau"))}
      </>
    );
  if (pub.etat === "refusee")
    return (
      <>
        <Refus le={pub.le!} motif={pub.motif!} titre={t("refuse")} />
        {ouvrirLe(t("deNouveauOuvrir"))}
        {formulaire(t("deNouveau"))}
      </>
    );
  const maj = pub.miseAJour;
  return (
    <>
      <p className="facon__ligne facon__ligne--fait">
        <Icone nom="coche" />
        <span>{t.rich("publie", { date: pub.le ?? "", b })}</span>
      </p>
      <AdresseDuLivre adresse={pub.adresse!} />
      {maj?.sorte === "attente" ? (
        <p className="facon__ligne facon__ligne--attente">
          <Icone nom="sablier" />
          <span>{t.rich("majEnAttente", { date: maj.le, b })}</span>
        </p>
      ) : maj?.sorte === "refusee" ? (
        <Refus le={maj.le} motif={maj.motif!} titre={t("majRefusee")} suite={t("majRefuseeSuite")} />
      ) : !pub.aJour ? (
        <p className="facon__ligne facon__ligne--change">
          <Icone nom="alerte" />
          <span>{t.rich("aChange", { b })}</span>
        </p>
      ) : null}
      {maj?.sorte !== "attente" ? (pub.aJour && !maj ? ouvrirLe(t("proposerUneMaj"), true) : ouvrirLe(t("proposerLaMajOuvrir"))) : null}
      {formulaire(t("proposerLaMaj"))}
      {ouvert ? null : retrait}
    </>
  );
}

function Refus({ le, motif, titre, suite, question = false }: { le: string; motif: string; titre: string; suite?: string; question?: boolean }) {
  const t = useTranslations("partage.partager.refus");
  return (
    <div className="facon__refus" role="group" aria-label={titre}>
      <p className="facon__refus-tete">
        <Icone nom="bloque" />
        <span>
          {t.rich("le", { titre, date: le, b: (m) => <b>{m}</b> })}
          {suite ? ` ${suite}` : ""}
        </span>
      </p>
      <p className="facon__motif">
        <b>{t("motif")}</b> {motif}
      </p>
      <p className="facon__motif-suite">
        {t("corriger")}
        {/* Un retrait par l'éditeur se discute : l'adresse de contact, à portée */}
        {question ? (
          <>
            {" "}
            {t("question")} <a className="lien" href={`mailto:${EDITEUR.contact}`}>{EDITEUR.contact}</a>
          </>
        ) : null}
      </p>
    </div>
  );
}

/** L'adresse du livre dans la bibliothèque : le lien direct à donner aux familles (F15-AC04). */
function AdresseDuLivre({ adresse }: { adresse: string }) {
  const t = useTranslations("partage.partager");
  const dire = useMessage();
  const copier = async () => {
    try {
      await navigator.clipboard.writeText(adresse);
      dire({ texte: t("lienCopie") });
    } catch {
      dire({ texte: t("lienPasCopie") });
    }
  };
  return (
    <p className="lien-de-lecture__ligne">
      <input className="champ lien-de-lecture__adresse" readOnly value={adresse} aria-label={t("adresseDuLivre")} onFocus={(e) => e.currentTarget.select()} />
      <button type="button" className="btn btn--petit" onClick={() => void copier()}>
        <Icone nom="copier" />
        {t("copierLeLien")}
      </button>
      <a className="btn btn--petit" href={adresse} target="_blank" rel="noreferrer">
        {t("ouvrir")}
      </a>
    </p>
  );
}

/**
 * Proposer à la bibliothèque, sur place (F15-AC01, AC17) : la présentation, deux ou trois
 * phrases, avec « ✦ Proposer » ; les points à relire ; l'attestation selon le mode, seule case à
 * cocher ; la clause des conditions d'utilisation. Sans la coche, rien ne part.
 */
function Proposer({ projetId, deClasse, papier, conditions, couverture, rappels, initiale, action, enCours, onProposer, onAnnuler }: {
  projetId: string; deClasse: boolean; papier: Papier | null; conditions: string; couverture: { id: string } | null; rappels: string[]; initiale: string; action: string; enCours: boolean;
  onProposer: (presentation: string, atteste: boolean) => void; onAnnuler: () => void;
}) {
  const t = useTranslations("partage.partager");
  const coupon = useCoupon(papier);
  const tm = useTranslations("metier");
  const aides = useAidesIa();
  const dire = useMessage();
  const [texte, setTexte] = useState(initiale);
  const [atteste, setAtteste] = useState(false);
  const [demande, setDemande] = useState(false);
  const longueur = texte.trim().length;

  const proposerIa = async () => {
    setDemande(true);
    try {
      const reponse = await appelerUneAide("/ia/presentation", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projet: projetId, actuelle: texte }),
      });
      const r = (await reponse.json()) as { ok: true; presentation: string; reste: string | null } | { ok: false; message: string };
      if (!r.ok) return dire({ texte: r.message });
      const avant = texte;
      setTexte(r.presentation);
      dire({ texte: r.reste ?? t("proposer.presentationProposee"), annuler: () => setTexte(avant) });
    } catch {
      dire({ texte: tm("ia.pasDeReponse") });
    } finally {
      setDemande(false);
    }
  };

  return (
    <div className="proposer" role="group" aria-labelledby="proposer-t">
      <p id="proposer-t" className="imprimer__rappel-titre">
        {t("proposerALaBibliotheque")}
      </p>
      {/* La couverture que la bibliothèque montrera : elle se fait dans « La couverture », à côté (F11-AC113) */}
      <div className="proposer__couverture">
        {couverture ? (
          // Une image du projet, servie par l'application : pas d'optimisation de Next
          // eslint-disable-next-line @next/next/no-img-element
          <img className="proposer__vignette" src={`/images/${couverture.id}?v=1`} alt={t("proposer.couvertureProposee")} />
        ) : null}
        <span>{couverture ? t("proposer.avecCouverture") : t("proposer.sansCouverture")}</span>
        <button
          type="button"
          className="lien"
          onClick={() => {
            const bloc = document.querySelector<HTMLElement>("aside.couverture");
            bloc?.scrollIntoView({ behavior: "smooth", block: "start" });
            bloc?.querySelector<HTMLElement>("textarea")?.focus({ preventScroll: true });
          }}
        >
          {couverture ? t("proposer.changer") : t("proposer.faireLaCouverture")}
        </button>
      </div>

      <div className="proposer__champ">
        <span className="proposer__etiquette">
          <label htmlFor="presentation-livre">{t("proposer.presentation")}</label>
          {aides.proposer ? (
            <button type="button" className="btn btn--petit btn--ia" disabled={demande} aria-busy={demande || undefined} onClick={() => void proposerIa()}>
              <Icone nom="ia" />
              {demande ? t("proposer.unInstant") : longueur ? t("proposer.autreVersion") : t("proposer.ecrire")}
            </button>
          ) : null}
        </span>
        <ChampQuiGrandit
          id="presentation-livre"
          className="champ"
          rows={3}
          value={texte}
          maxLength={PRESENTATION_MAX}
          placeholder={t("proposer.exemple")}
          onChange={(e) => setTexte(e.target.value)}
        />
        <small className="proposer__compte" aria-live="polite">
          {longueur} / {PRESENTATION_MAX}
        </small>
      </div>

      {rappels.length ? (
        <ul className="proposer__a-savoir" aria-label={t("proposer.aSavoir")}>
          {rappels.map((x) => (
            <li key={x}>
              <Icone nom="alerte" />
              {x}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="proposer__attester">
        <label className="partager__relu proposer__atteste">
          <input type="checkbox" checked={atteste} onChange={(e) => setAtteste(e.target.checked)} />
          <span>
            {deClasse ? t("proposer.attestationClasse") : t("proposer.attestationAuteur")}
            <Bulle question={t("proposer.verifierQuestion")}>
              <span>{t("proposer.verifierReponse")}</span>
            </Bulle>
          </span>
        </label>
        {deClasse ? (
          <a className="lien proposer__modele" href={coupon} target="_blank" rel="noopener">
            <Icone nom="telecharger" />
            {t("proposer.autorisation")}
          </a>
        ) : null}
      </div>
      <small className="proposer__clause">
        {t("proposer.clause")}{" "}
        <a className="lien" href={conditions} target="_blank" rel="noreferrer">
          {t("proposer.conditions")}
        </a>
      </small>

      <p className="imprimer__cmd">
        <button type="button" className="btn btn--primaire" disabled={!atteste || !longueur || enCours} aria-busy={enCours || undefined} onClick={() => onProposer(texte, atteste)}>
          <Icone nom="livre" />
          {enCours ? t("proposer.unInstant") : action}
        </button>
        <button type="button" className="lien" disabled={enCours} onClick={onAnnuler}>
          {t("annuler")}
        </button>
      </p>
    </div>
  );
}

function Raisons({ projetId, raisons }: { projetId: string; raisons: RaisonDeRefus[] }) {
  const t = useTranslations("partage.partager.etapes");
  return (
    <ul className="imprimer__raisons">
      {raisons.map((r) => (
        <li key={`${r.etape}-${r.texte}`}>
          <Link className="lien" href={`/projet/${projetId}/livre?etape=${r.etape}`} scroll={false}>
            {t(r.etape)}
          </Link>{" "}
          · {r.texte}
        </li>
      ))}
    </ul>
  );
}

/** Le rappel avant le partage privé et sa mise à jour (F12-AC17), à cocher sur place. */
function Rappel({ rappels, action, enCours, onConfirmer, onAnnuler }: {
  rappels: string[]; action: string; enCours: boolean; onConfirmer: () => void; onAnnuler: () => void;
}) {
  const t = useTranslations("partage.partager");
  const [relu, setRelu] = useState(false);
  return (
    <div className="imprimer__rappel partager__rappel" role="group" aria-labelledby="rappel-partage-t">
      <p id="rappel-partage-t" className="imprimer__rappel-titre">
        {t("rappel.titre")}
      </p>
      <PointsASavoir rappels={rappels} />
      <ul>
        <li>{t("rappel.noms")}</li>
        <li>{t("rappel.photos")}</li>
        <li>{t("rappel.droits")}</li>
      </ul>
      <label className="partager__relu">
        <input type="checkbox" checked={relu} onChange={(e) => setRelu(e.target.checked)} />
        {t("rappel.relu")}
      </label>
      <p className="imprimer__cmd">
        <button type="button" className="btn btn--primaire" disabled={!relu || enCours} aria-busy={enCours || undefined} onClick={onConfirmer}>
          <Icone nom="partager" />
          {enCours ? t("proposer.unInstant") : action}
        </button>
        <button type="button" className="lien" disabled={enCours} onClick={onAnnuler}>
          {t("annuler")}
        </button>
      </p>
      <small className="partager__detecte">{t("rappel.detecte")}</small>
    </div>
  );
}

/** Couper, confirmé sur place : ce qui change est dit avant (F12-AC10). */
function Couper({ question, effet, action, enCours, onConfirmer, onAnnuler }: {
  question: string; effet: string; action: string; enCours: boolean; onConfirmer: () => void; onAnnuler: () => void;
}) {
  const t = useTranslations("partage.partager");
  return (
    <div className="partager__couper" role="group" aria-label={question}>
      <p>
        <b>{question}</b> {effet}
      </p>
      <p className="imprimer__cmd">
        <button type="button" className="btn btn--danger" disabled={enCours} aria-busy={enCours || undefined} onClick={onConfirmer}>
          {action}
        </button>
        <button type="button" className="lien" disabled={enCours} onClick={onAnnuler}>
          {t("annuler")}
        </button>
      </p>
    </div>
  );
}

/**
 * Ce que le livre montre des auteurs, en privé comme en public (F12.1, révisé le 16 octobre 2026 ;
 * F15, « Ce que voit le public ») : la ligne de la page de titre, retirée ou remplacée ; la page
 * des auteurs, affichée ou non. Un réglage par façon reste différé.
 */
function Noms({ projetId, p }: { projetId: string; p: PartageAffiche }) {
  const t = useTranslations("partage.partager.noms");
  const [ouverts, setOuverts] = useState(false);
  const [noms, setNoms] = useState(p.noms);
  const [texte, setTexte] = useState(p.noms.texte ?? "");
  const [erreur, setErreur] = useState<string | null>(null);
  const nomDeLaLigne = p.deClasse ? t("ligneDeClasse") : t("nomDeLAuteur");
  const garder = async (n: NomsDuPartage) => {
    setNoms(n);
    setErreur(null);
    const r = await reglerNoms(projetId, n);
    if (!r.ok) setErreur(r.erreur);
  };
  const livre = [p.livre.ligne, p.livre.annee].filter(Boolean).join(", ");
  return (
    <section className="partager__carte partager__noms" aria-labelledby="noms-t">
      <h3 id="noms-t" className="partager__carte-titre">
        {t("titre")}
      </h3>
      {!ouverts ? (
        <p className="partager__noms-ligne">
          {commeLeLivre(noms) ? t("commeLeLivre") : t("modifies")}{" "}
          <button type="button" className="lien" onClick={() => setOuverts(true)}>
            {t("modifier")}
          </button>
        </p>
      ) : (
        <div className="partager__noms-reglages">
          <p className="partager__noms-ligne">
            {t("reglages")}{" "}
            <button type="button" className="lien" onClick={() => setOuverts(false)}>
              {t("replier")}
            </button>
          </p>
          <div className="nom-partage">
            <span className="canal__texte">
              <b>{nomDeLaLigne}</b>
              <small>{p.livre.titreEnImage ? t("titreEnImage") : t("sousLeTitre")}</small>
            </span>
            {!p.livre.titreEnImage ? (
              <>
                <label className="inter canal__inter">
                  <input type="checkbox" role="switch" checked={noms.ligne} onChange={(e) => void garder({ ...noms, ligne: e.target.checked })} aria-label={nomDeLaLigne} />
                  <span className="inter__piste" aria-hidden="true" />
                  <span>{noms.ligne ? t("affichee") : t("retiree")}</span>
                </label>
                {noms.ligne ? (
                  <label className="nom-partage__texte">
                    <span>{t("texteAffiche")}</span>
                    <input
                      className="champ"
                      value={texte}
                      placeholder={p.livre.ligne || t("commeDansLeLivre")}
                      maxLength={120}
                      onChange={(e) => setTexte(e.target.value)}
                      onBlur={() => void garder({ ...noms, texte: texte.trim() || null })}
                    />
                    <small>{texte.trim() ? t("livreImprime", { ligne: livre }) : t("vide")}</small>
                  </label>
                ) : null}
              </>
            ) : null}
          </div>
          <div className="nom-partage">
            <span className="canal__texte">
              <b>{t("pageDesAuteurs")}</b>
              <small>
                {p.livre.auteurs
                  ? p.livre.auteurs.enImage
                    ? t("auteursEnImage")
                    : t("prenoms", { n: p.livre.auteurs.nombre })
                  : t("sansAuteurs")}
              </small>
            </span>
            {p.livre.auteurs ? (
              <label className="inter canal__inter">
                <input type="checkbox" role="switch" checked={noms.auteurs} onChange={(e) => void garder({ ...noms, auteurs: e.target.checked })} aria-label={t("pageDesAuteurs")} />
                <span className="inter__piste" aria-hidden="true" />
                <span>{noms.auteurs ? t("affichee") : t("retiree")}</span>
              </label>
            ) : null}
          </div>
          {p.partage || p.publication.etat === "publiee" ? (
            <small className="partager__prochaine">{t("prochaine")}</small>
          ) : null}
        </div>
      )}
      {erreur ? (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      ) : null}
    </section>
  );
}
