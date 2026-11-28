"use client";

import { useTranslations } from "next-intl";
import { PlateElement, useSelected, type PlateElementProps } from "platejs/react";
import { Fragment, type ReactNode } from "react";
import { Icone } from "@/composants/Icone";
import { Signes } from "@/composants/Signes";
import {
  estImageLigne, estReserve, morceauxAccordes, renvoisDe, sansRien, signeDe, type Action, type Choix, type ImageBloc, type ImageLigne, type Lettres, type Liaison,
  type Note, type Paragraphe as ParagrapheDeRecit, type Renvoi, type Texte,
} from "@/domaine/copie";
import { phraseDeChoix } from "@/domaine/preparation";
import { ECRITURES } from "@/langues/livre/ecriture";
import { useCopie, type Livre } from "./contexte";
import { nomDeDestination } from "./FicheChoix";

/**
 * Les blocs de la copie (F05.2 ; docs/design.md, « Choix dans la scène ») : paragraphe de
 * récit, phrase de choix entre deux filets, renvoi d'un seul bloc. La marge rouge reçoit ce
 * qui n'est jamais imprimé : la nature du bloc, son repère de prise, son cadenas.
 */

/** Le numéro que montre un renvoi, ou un vide visible comme tel (F05-AC17). */
function Numero({ cible, livre }: { cible: string | null; livre: Livre }) {
  const t = useTranslations("copie.blocs");
  const n = cible ? livre.numeros[cible] : undefined;
  return n ? (
    <span className="renvoi-copie">{n}</span>
  ) : (
    <span className="renvoi-copie renvoi-copie--vide" role="img" aria-label={t("numeroAVenir")} />
  );
}

/** Le repère de destination, hors du récit et jamais imprimé : « S018 Clairière », ou le lieu seul pour un élève (F05-AC42). */
function Destinations({ bloc, livre, pourEleve }: { bloc: Choix; livre: Livre; pourEleve: boolean }) {
  const t = useTranslations("copie.blocs");
  return (
    <span className="copie__dest" contentEditable={false}>
      {renvoisDe(bloc).map((r) => {
        const scene = livre.scenes.find((s) => s.id === r.cible);
        return (
          <span key={r.id}>
            {r.cible === null ? (
              <span className="copie__dest-vide">
                <span className="point-regarder" aria-hidden="true" />
                {t("sansDestination")}
              </span>
            ) : (
              <>
                <Icone nom="fleche" />
                {scene ? nomDeDestination(scene, pourEleve) : livre.ailleurs[r.cible] ? t("autreChapitreNomme", { nomChapitre: livre.ailleurs[r.cible] }) : t("autreChapitre")}
              </>
            )}
          </span>
        );
      })}
    </span>
  );
}

/** La phrase telle qu'elle se lira : son texte, et à la place de chaque renvoi le numéro de sa destination. */
export function Phrase({ bloc, livre }: { bloc: Choix; livre: Livre }) {
  return (
    <span className="recit" lang={livre.langue}>
      {morceauxAccordes(bloc, livre, (cible) => (cible && livre.numeros[cible] ? String(livre.numeros[cible]) : "")).map((m, i) =>
        "texte" in m ? <span key={i} className={/[’']$/.test(m.texte) ? "phrase-elision" : undefined}>{m.texte}</span> : "image" in m ? <Symbole key={i} image={m.image} alt={m.alt} /> : <Numero key={i} cible={m.cible} livre={livre} />,
      )}
    </span>
  );
}

/**
 * La phrase de choix qu'on est en train de créer, à la place qu'elle prendra dans le texte :
 * elle se compose pendant la saisie, dans le panneau, avec un libellé d'exemple tant que rien
 * n'est saisi. Elle n'est pas dans le texte : rien d'elle ne s'enregistre.
 */
function ChoixEnAttente({ remplace }: { remplace: boolean }) {
  const t = useTranslations("copie.blocs");
  const { livre, apercu } = useCopie();
  if (!apercu) return null;
  const MARQUE = "\u0001";
  const exemple = !apercu.libelle && !apercu.suite;
  const [avant, apres = ""] = phraseDeChoix(exemple ? ECRITURES[livre.langue].exemples.attente : apercu.libelle, MARQUE, livre.formule, apercu.construction, livre.langue).split(MARQUE);
  return (
    <span className={`choix-attendu${exemple ? " choix-attendu--exemple" : ""}${remplace ? " choix-attendu--remplace" : ""}`} contentEditable={false} aria-hidden="true">
      <span className="marge">
        <Icone nom="choix" />
      </span>
      <span className="recit">
        {avant}
        <span className="renvoi-copie renvoi-copie--attendu">…</span>
        {apres}
      </span>
      <span className="choix-attendu__mot">{t("nouveauChoix")}</span>
    </span>
  );
}

/**
 * L'action de jeu qu'on est en train de créer, à la place qu'elle prendra : elle montre la
 * formule surlignée dans la liste, ou celle qu'on saisit. Comme la phrase de choix en attente,
 * elle n'est pas dans le texte.
 */
function ActionEnAttente({ remplace }: { remplace: boolean }) {
  const t = useTranslations("copie");
  const { formuleVue } = useCopie();
  return (
    <span className={`action-attendue${formuleVue.texte ? "" : " action-attendue--vide"}${remplace ? " action-attendue--remplace" : ""}`} contentEditable={false} aria-hidden="true">
      <span className="action-attendue__mot">{t("blocs.nouvelleAction")}</span>
      <span className="action-jeu__cadre">
        <Icone nom={formuleVue.signe} />
        <span className="action-jeu__texte">{formuleVue.texte || t("commandes.actionAide")}</span>
      </span>
    </span>
  );
}

/** Ce que portent tous les blocs : leur identité, pour s'y poser, et ce qu'on est en train de créer après eux. */
function useBloc(id: string) {
  const c = useCopie();
  const f = c.fiche;
  // Le choix, ou l'action de jeu, qu'on est en train de créer se lit à sa place, en attente
  const choix = f?.sorte === "creation" && f.apres === id ? f : null;
  const action = f?.sorte === "action" ? f : f?.sorte === "formule-nouvelle" && f.pour.sorte === "action" ? f.pour : null;
  return {
    c,
    attributs: { "data-bloc": id } as Record<string, string>,
    // Là où se poserait le bloc qu'on tire
    pose: c.tire && c.tire.avant === id ? " se-pose-avant" : "",
    attente: choix ? <ChoixEnAttente remplace={choix.remplace} /> : action?.apres === id ? <ActionEnAttente remplace={action.remplace} /> : null,
  };
}

/** L'adresse d'une image du projet : sa réduction d'écran, qui suffit à la copie. */
export const adresseImage = (image: string): string => `/images/${image}?v=1`;

/** Une image sur la ligne, à la hauteur du texte (F10). */
function Symbole({ image, alt }: { image: string; alt?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- servie par l'application, qui vérifie qui peut la voir
  return <img className="symbole" src={adresseImage(image)} alt={alt ?? ""} draggable={false} />;
}

/** Une image en bloc et sa légende, telles qu'elles se lisent dans la copie comme dans le livre. */
function Figure({ bloc }: { bloc: ImageBloc }) {
  return (
    <span className={`figure${bloc.page ? " figure--page" : ""}`} style={{ width: `${bloc.largeur}%` }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- servie par l'application, qui vérifie qui peut la voir */}
      <img src={adresseImage(bloc.image)} alt={bloc.alt ?? bloc.legende ?? ""} draggable={false} />
      {bloc.legende ? <span className="figure__legende">{bloc.legende}</span> : null}
    </span>
  );
}

export const lettresLues = (l: Lettres | ImageLigne | { text: string }, i: number): ReactNode => {
  if (estImageLigne(l)) return <Symbole key={i} image={l.image} alt={l.alt} />;
  let mots: ReactNode = l.text;
  const m = l as Lettres;
  if (m.bold) mots = <strong>{mots}</strong>;
  if (m.italic) mots = <em>{mots}</em>;
  if (m.underline) mots = <u>{mots}</u>;
  return <span key={i}>{mots}</span>;
};

/**
 * Le « + » de la marge : il ouvre un paragraphe au-dessus d'un bloc fermé. La feuille de
 * style ne le montre que là où l'on ne peut pas poser le curseur autrement — au-dessus du
 * premier bloc, ou entre deux blocs fermés (F06.1).
 */
function Plus({ bloc }: { bloc: string }) {
  const t = useTranslations("copie.blocs");
  const c = useCopie();
  return (
    <button
      type="button"
      className="plus-avant"
      contentEditable={false}
      title={t("ecrireAuDessus")}
      aria-label={t("paragrapheAuDessus")}
      onMouseDown={(ev) => ev.preventDefault()}
      onClick={(ev) => {
        // Le clic ne remonte pas à l'éditeur, qui reposerait sa sélection sur le bloc fermé
        ev.stopPropagation();
        c.ecrireAvant(bloc);
      }}
    >
      <Icone nom="plus" />
    </button>
  );
}

/** « Préparé par M. Dupont », ou « ton enseignant(e) » tant qu'aucun nom n'est affiché (F01-AC13). */
function usePreparePar(): (enseignant: string | null) => string {
  const t = useTranslations("copie.blocs");
  return (enseignant) => (enseignant ? t("preparePar", { nom: enseignant }) : t("prepareParEnseignant"));
}

/**
 * Paragraphe de récit. Protégé par l'enseignant, il garde pour lui son crochet et son
 * cadenas dans la marge et reste modifiable ; pour un élève, c'est un bloc fermé, pris
 * comme un tout, autour duquel il écrit (F06-AC50, AC51).
 */
export function Paragraphe(props: PlateElementProps) {
  const t = useTranslations("copie.blocs");
  const preparePar = usePreparePar();
  const bloc = props.element as unknown as ParagrapheDeRecit;
  const { c, attributs, pose, attente } = useBloc(bloc.id);
  const selectionne = useSelected();
  if (!bloc.protege) {
    return (
      <PlateElement {...props} as="p" className={pose.trim() || undefined} attributes={{ ...props.attributes, ...attributs }}>
        {props.children}
        {attente}
      </PlateElement>
    );
  }
  if (!estReserve(bloc, c.droits)) {
    return (
      <PlateElement {...props} as="p" className={`est-protege${pose}`} attributes={{ ...props.attributes, ...attributs }}>
        <span className="marge marge--crochet" contentEditable={false} title={t("paragrapheProtege")}>
          <Icone nom="cadenas" />
        </span>
        {props.children}
        {attente}
      </PlateElement>
    );
  }
  return (
    <PlateElement
      {...props}
      as="div"
      className={`bloc-prepare${selectionne ? " est-choisi" : ""}${pose}`}
     
      attributes={{ ...props.attributes, ...attributs, "data-ferme": "" } as never}
    >
      <Plus bloc={bloc.id} />
      <span className="marge" contentEditable={false}>
        <Icone nom="cadenas" />
      </span>
      <span className="bloc-prepare__texte recit" contentEditable={false}>
        {bloc.children.map(lettresLues)}
      </span>
      {props.children}
      <span className="repere-prepare" contentEditable={false}>
        {preparePar(c.enseignant)}
      </span>
      {attente}
    </PlateElement>
  );
}

/**
 * Action de jeu (F04.2) : un paragraphe encadré d'un filet fin et précédé d'un crayon, la même
 * mise en valeur que dans le livre. Qui peut l'écrire y écrit sur place ; pour les autres,
 * c'est un bloc préparé, pris comme un tout (F04-AC25).
 */
export function ActionDeJeu(props: PlateElementProps) {
  const t = useTranslations("copie.blocs");
  const preparePar = usePreparePar();
  const bloc = props.element as unknown as Action;
  const { c, attributs, pose, attente } = useBloc(bloc.id);
  const selectionne = useSelected();
  const tire = c.tire?.bloc === bloc.id;
  if (estReserve(bloc, c.droits)) {
    return (
      <PlateElement
        {...props}
        as="div"
        className={`action-jeu est-prepare${selectionne ? " est-choisi" : ""}${pose}`}
       
        attributes={{ ...props.attributes, ...attributs, "data-ferme": "" } as never}
      >
        <Plus bloc={bloc.id} />
        <span className="marge" contentEditable={false} title={bloc.protege ? preparePar(c.enseignant) : t("actionPreparee")}>
          <Icone nom="cadenas" />
          <span className="vh">{bloc.protege ? preparePar(c.enseignant) : t("actionPreparee")}</span>
        </span>
        <span className="action-jeu__cadre" contentEditable={false}>
          <Icone nom={signeDe(bloc)} />
          <span className="action-jeu__texte">{bloc.children.map(lettresLues)}</span>
        </span>
        {props.children}
        {/* Une action protégée par l'enseignant le dit, comme un paragraphe (F01-AC13) ; une action préparée,
            que l'encadré distingue déjà, n'a que son cadenas (retouche demandée par le porteur le 15 octobre 2026) */}
        {bloc.protege ? (
          <span className="repere-prepare" contentEditable={false}>
            {preparePar(c.enseignant)}
          </span>
        ) : null}
        {attente}
      </PlateElement>
    );
  }
  const ouvert = c.fiche?.sorte === "formules" && c.fiche.bloc === bloc.id;
  return (
    <PlateElement
      {...props}
      as="div"
      className={`action-jeu${selectionne || ouvert ? " est-active" : ""}${bloc.protege ? " est-protege" : ""}${tire ? " est-tire" : ""}${pose}`}
     
      attributes={{ ...props.attributes, ...attributs }}
    >
      <span className="marge" contentEditable={false}>
        <button
          type="button"
          className="prise prise--bloc"
          title={t("tirer")}
          aria-label={t("deplacerAction")}
          aria-roledescription={t("aDeplacer")}
          onPointerDown={(ev) => c.commencerATirer(bloc.id, ev)}
        >
          <Icone nom="prise" />
        </button>
      </span>
      <span className="action-jeu__legende" contentEditable={false}>
        {t("actionDeJeu")}
        {bloc.protege ? (
          <span className="action-jeu__protegee">
            <Icone nom="cadenas" />
            {t("protegee")}
          </span>
        ) : null}
      </span>
      <span className="action-jeu__cadre">
        <span contentEditable={false} className="action-jeu__crayon">
          <Icone nom={signeDe(bloc)} />
        </span>
        <span className="action-jeu__texte">{props.children}</span>
      </span>
      {selectionne || ouvert ? (
        <span className="action-jeu__cmd" contentEditable={false}>
          {/* Le signe devant l'action : le crayon par défaut, un autre d'un clic */}
          <Signes valeur={signeDe(bloc)} gardeLeCurseur onChange={(signe) => c.reglerSigne(bloc.id, signe)} />
          <button type="button" className="btn btn--petit" aria-expanded={ouvert} onMouseDown={(ev) => ev.preventDefault()} onClick={(ev) => { ev.stopPropagation(); c.ouvrirFormules(bloc.id); }}>
            {t("formules")}
          </button>
          <button type="button" className="btn btn--petit" onMouseDown={(ev) => ev.preventDefault()} onClick={(ev) => { ev.stopPropagation(); c.supprimerBloc(bloc.id); }}>
            <Icone nom="corbeille" />
            {t("supprimer")}
          </button>
        </span>
      ) : null}
      {attente}
    </PlateElement>
  );
}

/**
 * Image en bloc (F10) : prise comme un tout. L'adulte l'active pour la régler et la déplace
 * par son repère ; pour un élève, quel que soit son profil, c'est un bloc préparé (F10-AC28).
 */
export function ImageEnBloc(props: PlateElementProps) {
  const t = useTranslations("copie.blocs");
  const bloc = props.element as unknown as ImageBloc;
  const { c, attributs, pose, attente } = useBloc(bloc.id);
  const selectionne = useSelected();
  const reserve = estReserve(bloc, c.droits);
  const ouvert = c.fiche?.sorte === "image" && c.fiche.bloc === bloc.id;
  const tire = c.tire?.bloc === bloc.id;
  return (
    <PlateElement
      {...props}
      as="div"
      className={`image-bloc${selectionne ? " est-choisi" : ""}${ouvert ? " est-ouvert" : ""}${reserve ? " est-prepare" : ""}${tire ? " est-tire" : ""}${pose}`}
     
      attributes={{ ...props.attributes, ...attributs, "data-ferme": "" } as never}
    >
      <Plus bloc={bloc.id} />
      <span className="marge" contentEditable={false}>
        {reserve ? (
          <Icone nom="cadenas" />
        ) : (
          <button
            type="button"
            className="prise prise--bloc"
            title={t("tirer")}
            aria-label={t("deplacerImage")}
            aria-roledescription={t("aDeplacer")}
            onPointerDown={(ev) => c.commencerATirer(bloc.id, ev)}
          >
            <Icone nom="prise" />
          </button>
        )}
      </span>
      <span
        className="image-bloc__corps"
        contentEditable={false}
        role={reserve ? undefined : "button"}
        aria-label={reserve ? undefined : t("reglerImage")}
        onClick={reserve ? undefined : () => c.ouvrirImage(bloc.id)}
      >
        <Figure bloc={bloc} />
        {bloc.page ? <span className="repere image-bloc__page">{t("pleinePage")}</span> : null}
      </span>
      {props.children}
      {attente}
    </PlateElement>
  );
}

/** Image sur la ligne : un élément d'un seul bloc, à la hauteur du texte ; l'adulte l'active pour dire ce qu'elle montre. */
export function ImageSurLaLigne(props: PlateElementProps) {
  const t = useTranslations("copie.blocs");
  const c = useCopie();
  const image = props.element as unknown as ImageLigne;
  const selectionne = useSelected();
  const adulte = c.droits.role === "adulte";
  return (
    <PlateElement {...props} as="span" className={`symbole-en-ligne${selectionne ? " est-choisi" : ""}`} attributes={{ ...props.attributes, contentEditable: false }}>
      <span role={adulte ? "button" : undefined} aria-label={adulte ? ((image.alt ?? null) !== null ? t("reglerSymbole", { alt: image.alt ?? "" }) : t("reglerSymboleSansNom")) : undefined} onClick={adulte ? () => c.ouvrirSymbole(image.id) : undefined}>
        <Symbole image={image.image} alt={image.alt} />
      </span>
      {props.children}
    </PlateElement>
  );
}

/** Note de l'enseignant : un paragraphe à part, sur papier grisé, que l'adulte seul lit (F05.2). */
export function NoteDeLEnseignant(props: PlateElementProps) {
  const t = useTranslations("copie.blocs");
  const bloc = props.element as unknown as Note;
  const { c, attributs, pose, attente } = useBloc(bloc.id);
  const tire = c.tire?.bloc === bloc.id;
  return (
    <PlateElement {...props} as="div" className={`note-prof${tire ? " est-tire" : ""}${pose}`} attributes={{ ...props.attributes, ...attributs }}>
      <span className="marge" contentEditable={false}>
        <button
          type="button"
          className="prise prise--bloc"
          title={t("tirer")}
          aria-label={t("deplacerNote")}
          aria-roledescription={t("aDeplacer")}
          onPointerDown={(ev) => c.commencerATirer(bloc.id, ev)}
        >
          <Icone nom="prise" />
        </button>
      </span>
      <span className="note-prof__legende" contentEditable={false}>
        {t("note")}
      </span>
      <span className="note-prof__texte">{props.children}</span>
      {attente}
    </PlateElement>
  );
}

/**
 * Phrase de choix : un bloc pris comme un tout, automatique ou modifiée. On l'active pour la
 * régler dans le panneau, où sa phrase s'écrit ; elle se lit ici telle que le livre l'imprimera.
 */
export function PhraseDeChoix(props: PlateElementProps) {
  const t = useTranslations("copie.blocs");
  const bloc = props.element as unknown as Choix;
  const { c, attributs, pose, attente } = useBloc(bloc.id);
  const selectionne = useSelected();
  const reserve = estReserve(bloc, c.droits);
  const ouvert = c.fiche?.sorte === "reglages" && c.fiche.bloc === bloc.id;
  const tire = c.tire?.bloc === bloc.id;
  return (
    <PlateElement
      {...props}
      as="div"
      className={`phrase-choix${ouvert ? " est-ouvert" : ""}${selectionne ? " est-choisi" : ""}${reserve ? " est-prepare" : ""}${tire ? " est-tire" : ""}${pose}`}
      attributes={{ ...props.attributes, ...attributs, "data-ferme": "" } as never}
    >
      <Plus bloc={bloc.id} />
      <span className="marge" contentEditable={false}>
        {reserve ? (
          <span title={t("choixPrepare")}>
            <Icone nom="cadenas" />
            <span className="vh">{t("choixPrepare")}</span>
          </span>
        ) : (
          <button
            type="button"
            className="prise prise--bloc"
            title={t("tirer")}
            aria-label={t("deplacerChoix")}
            aria-roledescription={t("aDeplacer")}
            onPointerDown={(ev) => c.commencerATirer(bloc.id, ev)}
          >
            <Icone nom="prise" />
          </button>
        )}
      </span>
      <span
        className="phrase-choix__corps"
        contentEditable={false}
        role={reserve ? undefined : "button"}
        aria-label={reserve ? undefined : t("reglerChoix")}
        onClick={reserve ? undefined : () => c.ouvrir(bloc.id)}
      >
        <Phrase bloc={bloc} livre={c.livre} />
        <Destinations bloc={bloc} livre={c.livre} pourEleve={c.pourEleve} />
      </span>
      {props.children}
      {attente}
    </PlateElement>
  );
}

/** Un renvoi dans une phrase personnalisée : un élément d'un seul bloc, qui montre le numéro de sa destination. */
export function RenvoiEnLigne(props: PlateElementProps) {
  const { livre } = useCopie();
  const renvoi = props.element as unknown as Renvoi;
  const selectionne = useSelected();
  return (
    <PlateElement {...props} as="span" className={`renvoi-en-ligne${selectionne ? " est-choisi" : ""}`} attributes={{ ...props.attributes, contentEditable: false }}>
      <Numero cible={renvoi.cible} livre={livre} />
      {props.children}
    </PlateElement>
  );
}

/**
 * Le repère d'une liaison cachée (F05.1), hors du récit et jamais imprimé. L'adulte y lit
 * la destination et son numéro ; l'élève, le seul numéro que son énigme doit donner, sans
 * titre ni référence (F05-AC37).
 */
export function RepereDeLiaison({ liaison, livre, pourEleve }: { liaison: Liaison; livre: Livre; pourEleve: boolean }) {
  const t = useTranslations("copie.blocs");
  const numero = liaison.cible ? livre.numeros[liaison.cible] : undefined;
  if (pourEleve) {
    return (
      <span className="lien-cache__mots">
        <Icone nom="cle" />
        {numero ? t.rich("enigme", { numero: String(numero), b: (m) => <b className="lien-cache__n">{m}</b> }) : t("enigmeSansNumero")}
      </span>
    );
  }
  const scene = livre.scenes.find((s) => s.id === liaison.cible);
  return (
    <span className="lien-cache__mots">
      <Icone nom="cle" />
      <b>{t("lienCache")}</b>
      {scene ? (
        <span>
          <Icone nom="fleche" />
          {nomDeDestination(scene, false)}
        </span>
      ) : (
        <span className="copie__dest-vide">{liaison.cible ? t("sceneSupprimee") : t("sansDestination")}</span>
      )}
      {numero ? (
        <span className="repere">
          {liaison.cible === livre.depart ? t("numeroDepart") : liaison.cible && livre.fixes[liaison.cible] ? t("numeroFixe", { numero: String(numero) }) : t("numeroNonFixe", { numero: String(numero) })}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Un texte en lecture : un texte gardé à part, une version précédente, la scène d'un
 * camarade. Les mêmes blocs que dans la copie, sans rien qui se modifie (F05-AC09).
 */
export function TexteLu({
  texte, libelle, livre, pourEleve = false, paragraphe, className,
}: {
  texte: Texte; libelle: string; livre: Livre; pourEleve?: boolean;
  /** Un paragraphe de récit montré autrement : marqué d'une correction, ou modifiable (F13.1) ; null pour le montrer tel quel */
  paragraphe?: (bloc: ParagrapheDeRecit) => ReactNode | null;
  className?: string;
}) {
  const t = useTranslations("copie.blocs");
  return (
    <div className={`copie__texte copie__texte--lu${className ? ` ${className}` : ""}`} aria-label={libelle} lang={livre.langue}>
      {/* Un texte qui n'a que des choix se lit avec ses choix : « vide » s'entend ici de rien du tout */}
      {sansRien(texte) ? (
        <p className="copie__vide">{t("texteVide")}</p>
      ) : (
        texte.map((bloc) =>
          bloc.type === "liaison" ? (
            <p key={bloc.id} className="lien-cache lien-cache--lu">
              <RepereDeLiaison liaison={bloc} livre={livre} pourEleve={pourEleve} />
            </p>
          ) : bloc.type === "action" ? (
            <div key={bloc.id} className="action-jeu">
              <span className="action-jeu__cadre">
                <Icone nom={signeDe(bloc)} />
                <span className="action-jeu__texte">{bloc.children.map(lettresLues)}</span>
              </span>
            </div>
          ) : bloc.type === "image" ? (
            <div key={bloc.id} className="image-bloc">
              <Figure bloc={bloc} />
            </div>
          ) : bloc.type === "note" ? (
            <div key={bloc.id} className="note-prof">
              <span className="note-prof__legende">{t("note")}</span>
              <span className="note-prof__texte">{bloc.children.map(lettresLues)}</span>
            </div>
          ) : bloc.type === "choix" ? (
            <div key={bloc.id} className="phrase-choix">
              <span className="marge">
                <Icone nom="choix" />
              </span>
              <span className="phrase-choix__corps">
                <Phrase bloc={bloc} livre={livre} />
                <Destinations bloc={bloc} livre={livre} pourEleve={pourEleve} />
              </span>
            </div>
          ) : paragraphe?.(bloc) ? (
            <Fragment key={bloc.id}>{paragraphe(bloc)}</Fragment>
          ) : (
            <p key={bloc.id} className={bloc.protege ? "est-protege" : undefined}>
              {bloc.protege ? (
                <span className="marge marge--crochet">
                  <Icone nom="cadenas" />
                </span>
              ) : null}
              {bloc.children.map(lettresLues)}
              {bloc.children.every((l) => "text" in l && l.text === "") ? <br /> : null}
            </p>
          ),
        )
      )}
    </div>
  );
}
