"use client";

import { useTranslations } from "next-intl";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Icone } from "@/composants/Icone";
import type { ObjetANoter } from "@/domaine/inventaire";
import type { SigneAction } from "@/domaine/preparation";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { resoudre, seulRenvoi, type BlocLu, type CibleLue, type EnigmeLue, type MorceauDeChoix, type MotLu, type PassageLu } from "@/domaine/lecture";

/**
 * Un passage tel que le lecteur le lit (F09.1, F12.1) : son texte, ses phrases de choix
 * telles que le livre les imprime, activables, et l'encadré de son énigme. Le même pour la
 * lecture d'essai et le lecteur en ligne ; rien ici ne parle de la base ni de l'éditeur.
 */

/**
 * D'où viennent les images : de l'atelier pour la lecture d'essai ; de la version partagée,
 * par son lien, pour le lecteur en ligne, en deux tailles selon l'écran (F12.1).
 */
export type SourceImage = (image: string, symbole: boolean) => { src: string; srcSet?: string; sizes?: string };
export const SourceDesImages = createContext<SourceImage>((image) => ({ src: `/images/${image}?v=1` }));

/** Une image du livre, servie par l'application, qui vérifie qui peut la voir. */
function ImageDuLivre({ image, alt, className }: { image: string; alt?: string; className?: string }) {
  const source = useContext(SourceDesImages)(image, className === "symbole");
  // eslint-disable-next-line @next/next/no-img-element -- servie par l'application, qui vérifie qui peut la voir
  return <img className={className} src={source.src} srcSet={source.srcSet} sizes={source.sizes} alt={alt ?? ""} loading="lazy" />;
}

export function Mots({ mots }: { mots: MotLu[] }) {
  return (
    <>
      {mots.map((m, i) => {
        if ("image" in m) return <ImageDuLivre key={i} className="symbole" image={m.image} alt={m.alt} />;
        let n: ReactNode = m.text;
        if (m.bold) n = <strong>{n}</strong>;
        if (m.italic) n = <em>{n}</em>;
        if (m.underline) n = <u>{n}</u>;
        return <span key={i}>{n}</span>;
      })}
    </>
  );
}

/** Ce qu'un renvoi sans suite lisible dit à la place de son numéro (F09-AC17). */
function Manque({ cible, pourEleve }: { cible: CibleLue; pourEleve: boolean }) {
  const t = useTranslations("lecture.passage");
  const mot = pourEleve ? t("pasEncoreDeSuite") : cible.sorte === "supprimee" ? t("sceneSupprimee") : t("aRelier");
  return (
    <span className="lu-manque">
      <Icone nom="horloge" />
      {mot}
    </span>
  );
}

function DejaLu() {
  const t = useTranslations("lecture.passage");
  return (
    <span className="lu-deja">
      <Icone nom="coche" />
      {t("dejaLu")}
    </span>
  );
}

type Renvoi = Extract<MorceauDeChoix, { renvoi: string }>;
const activable = (c: CibleLue) => c.sorte === "passage" || c.sorte === "ailleurs";

/**
 * Une phrase de choix : à un seul renvoi, elle s'active en entier ; à plusieurs, chaque numéro
 * (F05, F05-AC09). Un renvoi sans suite lisible garde la phrase, avec sa marque, et ne se clique pas.
 */
function PhraseDeChoix({
  bloc, deja, pourEleve, onSuivre,
}: {
  bloc: Extract<BlocLu, { type: "choix" }>; deja: ReadonlySet<string>; pourEleve: boolean; onSuivre: (renvoi: Renvoi) => void;
}) {
  const t = useTranslations("lecture.passage");
  const seul = seulRenvoi(bloc);
  const morceau = (m: MorceauDeChoix, i: number, dedans: boolean) => {
    if ("texte" in m) return <span key={i}>{m.texte}</span>;
    if ("image" in m) return <ImageDuLivre key={i} className="symbole" image={m.image} alt={m.alt} />;
    if (!activable(m.cible)) return <Manque key={i} cible={m.cible} pourEleve={pourEleve} />;
    if (dedans) return <b key={i}>{m.numero}</b>;
    return (
      <button key={i} type="button" className="lu-numero" onClick={() => onSuivre(m)} aria-label={t("allerAu", { numero: m.numero })}>
        {m.numero}
        {deja.has(m.renvoi) ? <span className="vh"> {t("dejaLuEntre")}</span> : null}
      </button>
    );
  };
  if (seul && activable(seul.cible)) {
    return (
      <li>
        <button type="button" className="lu-choix" onClick={() => onSuivre(seul)}>
          <span className="lu-choix__phrase">{bloc.morceaux.map((m, i) => morceau(m, i, true))}</span>
          {deja.has(seul.renvoi) ? <DejaLu /> : null}
          <Icone nom="fleche" />
        </button>
      </li>
    );
  }
  const renvoisLus = bloc.morceaux.filter((m): m is Renvoi => "renvoi" in m && deja.has(m.renvoi));
  return (
    <li>
      <p className="lu-choix lu-choix--fixe">
        <span className="lu-choix__phrase">{bloc.morceaux.map((m, i) => morceau(m, i, false))}</span>
        {renvoisLus.length ? <DejaLu /> : null}
      </p>
    </li>
  );
}

/**
 * L'encadré d'une énigme (F09.1, F12.1) : un numéro à saisir, accepté seulement s'il est celui
 * d'une liaison cachée du passage ; « Passer l'énigme » rejoint la suite prévue, dont l'adulte
 * seul lit le numéro (F09-AC19).
 */
function Enigme({ passage, pourEleve, onSuivre, passer }: { passage: PassageLu; pourEleve: boolean; onSuivre: (e: EnigmeLue) => void; passer: boolean }) {
  const t = useTranslations("lecture.passage");
  const [saisie, setSaisie] = useState("");
  const [faux, setFaux] = useState(false);
  // En ligne, l'énigme ne se passe pas : l'issue d'un échec relève de l'auteur (F12.1)
  const prevue = passer ? passage.enigmes[0] : undefined;
  return (
    <form
      className="lu-enigme"
      onSubmit={(ev) => {
        ev.preventDefault();
        const trouvee = resoudre(passage, saisie);
        if (trouvee && activable(trouvee.cible)) onSuivre(trouvee);
        else setFaux(true);
      }}
    >
      <p className="lu-enigme__titre">
        <Icone nom="cle" />
        {t("enigme")}
      </p>
      <div className="lu-enigme__saisie">
        <label className="vh" htmlFor={`enigme-${passage.id}`}>
          {t("numeroTrouve")}
        </label>
        <input
          id={`enigme-${passage.id}`}
          className="chiffres"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={t("numeroTrouve")}
          maxLength={4}
          value={saisie}
          aria-invalid={faux || undefined}
          aria-describedby={faux ? `enigme-${passage.id}-faux` : undefined}
          onChange={(ev) => {
            setSaisie(ev.target.value.replace(/\D/g, ""));
            setFaux(false);
          }}
        />
        <button type="submit" className="btn btn--primaire" disabled={!saisie}>
          {t("yAller")}
          <Icone nom="fleche" />
        </button>
      </div>
      {faux ? (
        <p className="lu-enigme__faux" id={`enigme-${passage.id}-faux`} role="alert">
          {t("pasCeNumero")}
        </p>
      ) : null}
      {prevue ? (
        activable(prevue.cible) ? (
          <p className="lu-enigme__passer">
            <button type="button" className="lien" onClick={() => onSuivre(prevue)}>
              {t("passer")}
            </button>
            {!pourEleve && prevue.numero ? <span className="lu-enigme__numero">{t("numero", { numero: String(prevue.numero) })}</span> : null}
          </p>
        ) : (
          <p className="lu-enigme__passer">
            <Manque cible={prevue.cible} pourEleve={pourEleve} />
          </p>
        )
      ) : null}
    </form>
  );
}

export function Passage({
  passage, langue, deja, pourEleve, onSuivre, onEnigme, onAction, feuilleOuverte, passerEnigme = true, inventaire,
}: {
  /** La langue du livre (F16) : celle de son texte, non des commandes */
  langue: LangueDuLivre;
  /** « Passer l'énigme » : dans la lecture d'essai seulement */
  passerEnigme?: boolean;
  passage: PassageLu;
  deja: ReadonlySet<string>;
  pourEleve: boolean;
  onSuivre: (renvoi: Renvoi) => void;
  onEnigme: (e: EnigmeLue) => void;
  /**
   * Le livre a une feuille d'aventure : une action de jeu l'ouvre, sur le dé quand elle le
   * porte. Elle ne fait rien d'autre — c'est le lecteur qui note (F04-AC18).
   */
  onAction?: (signe: SigneAction) => void;
  /** La feuille d'aventure est ouverte : une action la range (16 octobre 2026) */
  feuilleOuverte?: boolean;
  /**
   * La feuille a une liste où noter les objets : une action qui en nomme un propose de le noter
   * ou de le rayer d'un geste, que l'on défait d'un second (F04-AC44)
   */
  inventaire?: { contient: (nom: string) => boolean; basculer: (nom: string) => void };
}) {
  const t = useTranslations("lecture.passage");
  const feuilleTitre = feuilleOuverte ? t("rangerLaFeuille") : t("ouvrirLaFeuille");
  // Les blocs dans l'ordre de la scène : le récit par morceaux, et chaque suite de phrases de choix
  // à sa place, comme dans le livre composé (27 octobre 2026, demande du porteur)
  type ChoixLu = Extract<BlocLu, { type: "choix" }>;
  const suites: ({ choix: false; blocs: BlocLu[] } | { choix: true; blocs: ChoixLu[] })[] = [];
  for (const b of passage.blocs) {
    const derniere = suites.at(-1);
    if (b.type === "choix") {
      if (derniere?.choix) derniere.blocs.push(b);
      else suites.push({ choix: true, blocs: [b] });
    } else if (derniere && !derniere.choix) derniere.blocs.push(b);
    else suites.push({ choix: false, blocs: [b] });
  }
  return (
    <>
      {suites.map((suite) => suite.choix ? (
        <ul key={suite.blocs[0].id} className="lu-choix-liste recit" lang={langue} aria-label={t("choix")}>
          {suite.blocs.map((b) => (
            <PhraseDeChoix key={b.id} bloc={b} deja={deja} pourEleve={pourEleve} onSuivre={onSuivre} />
          ))}
        </ul>
      ) : (
        <div key={suite.blocs[0].id} className="lu-texte recit" lang={langue}>
          {suite.blocs.map((b) => {
            if (b.type === "p")
              return (
                <p key={b.id}>
                  <Mots mots={b.mots} />
                </p>
              );
            if (b.type === "action" && b.objets?.length && inventaire)
              return (
                <div key={b.id} className="lu-action-bloc">
                  {onAction ? (
                    <button type="button" className="lu-action lu-action--feuille" title={feuilleTitre} aria-expanded={feuilleOuverte ?? false} aria-controls="feuille-aventure" onClick={() => onAction(b.signe)}>
                      <Icone nom={b.signe} />
                      <span>
                        <Mots mots={b.mots} />
                      </span>
                    </button>
                  ) : (
                    <p className="lu-action">
                      <Icone nom={b.signe} />
                      <span>
                        <Mots mots={b.mots} />
                      </span>
                    </p>
                  )}
                  <ObjetsDeLAction objets={b.objets} inventaire={inventaire} />
                </div>
              );
            if (b.type === "action")
              return onAction ? (
                <button key={b.id} type="button" className="lu-action lu-action--feuille" title={feuilleTitre} aria-expanded={feuilleOuverte ?? false} aria-controls="feuille-aventure" onClick={() => onAction(b.signe)}>
                  <Icone nom={b.signe} />
                  <span>
                    <Mots mots={b.mots} />
                  </span>
                </button>
              ) : (
                <p key={b.id} className="lu-action">
                  <Icone nom={b.signe} />
                  <span>
                    <Mots mots={b.mots} />
                  </span>
                </p>
              );
            if (b.type === "image")
              return (
                <figure key={b.id} className="lu-image" style={{ width: `${b.page ? 100 : b.largeur}%` }}>
                  <ImageDuLivre image={b.image} alt={b.alt} />
                  {b.legende ? <figcaption>{b.legende}</figcaption> : null}
                </figure>
              );
            return null;
          })}
        </div>
      ))}
      {passage.enigmes.length ? <Enigme key={passage.id} passage={passage} pourEleve={pourEleve} onSuivre={onEnigme} passer={passerEnigme} /> : null}
    </>
  );
}

/**
 * Sous une action qui nomme des objets de la liste : un bouton par objet, « + Corde » pour le
 * noter, « − Corde » pour le rayer ; fait, il se coche, et un second appui le défait (F04-AC44).
 * Rien n'est vérifié : le lecteur décide (F04-AC18).
 */
function ObjetsDeLAction({ objets, inventaire }: { objets: ObjetANoter[]; inventaire: { contient: (nom: string) => boolean; basculer: (nom: string) => void } }) {
  const t = useTranslations("lecture.passage");
  return (
    <div className="lu-objets">
      {objets.map((o) => {
        const present = inventaire.contient(o.nom);
        const fait = o.geste === "noter" ? present : !present;
        const nom = o.geste === "noter"
          ? present ? t("noteLeRayer", { nom: o.nom }) : t("noter", { nom: o.nom })
          : present ? t("rayer", { nom: o.nom }) : t("rayeLeRemettre", { nom: o.nom });
        return (
          <button key={o.nom} type="button" className={`lu-objet${fait ? " lu-objet--fait" : ""}${o.geste === "rayer" ? " lu-objet--rayer" : ""}`} aria-label={nom} title={nom} onClick={() => inventaire.basculer(o.nom)}>
            <span aria-hidden="true" className="lu-objet__signe">{fait ? "✓" : o.geste === "noter" ? "+" : "−"}</span>
            <span className="lu-objet__nom">{o.nom}</span>
          </button>
        );
      })}
    </div>
  );
}
