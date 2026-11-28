"use client";

import { useTranslations } from "next-intl";
import { useId, useState, useTransition } from "react";
import { Agrandissable } from "@/composants/Agrandissable";
import { Bulle } from "@/composants/Bulle";
import { ChoisirImage, type ChoixImage } from "@/composants/ChoisirImage";
import { Dialogue } from "@/composants/Dialogue";
import { useAidesIa } from "@/composants/AidesIa";
import { Icone } from "@/composants/Icone";
import { DansLaTete } from "@/composants/DansLaTete";
import { ImageRepere } from "@/composants/ImageRepere";
import { ChoixDeLaLangueDuLivre } from "@/composants/LangueDuLivre";
import { LivreGratuit } from "@/composants/OffreDuPass";
import type { LangueDuLivre } from "@/langues/livre/langues";
import { AGES, type AgeDesLecteurs } from "@/domaine/aides-ia";
import type { Limites, Offre } from "@/domaine/offre";
import { exempleDuStyle, nomDeFichier, STYLE_AUTRE_MAX, STYLE_PAR_DEFAUT, STYLES, type Style } from "@/domaine/illustration";
import { adresseRepereEnGrand } from "@/domaine/visuels";
import { ClasseDuProjet, type ClasseOfferte } from "../[onglet]/ClasseDuProjet";
import { choisirRepere, reglerProjet } from "../../actions-recit";
import { supprimerProjet } from "../../../projets/actions";
import { ChampTexte } from "@/composants/dictee/ChampDictable";

type ProjetRegle = {
  /** « Projet de classe · Récit à choix » : les deux choix de la création, qui ne se changent pas (F01-AC15) */
  mode: string;
  id: string; titre: string; deClasse: boolean; lectureOuverte: boolean; miseEnFormeEleves: boolean;
  imageId: string | null; visuelChoisi: string | null; visuelDefaut: string | null;
  styleImages: Style; styleAutre: string; herosAbsent: boolean; consigneEcriture: string; ageDesLecteurs: AgeDesLecteurs;
  /** La langue du livre (F16.1) */
  langue: LangueDuLivre;
};

type Reglage = {
  titre?: string; lectureOuverte?: boolean; miseEnFormeEleves?: boolean; styleImages?: Style; styleAutre?: string; herosAbsent?: boolean; consigneEcriture?: string;
  ageDesLecteurs?: AgeDesLecteurs; langue?: LangueDuLivre;
};

/**
 * « Réglages du projet », en page (F06.5, 8 novembre 2026 ; d'abord un panneau) : ses deux choix de
 * départ, son titre, son image de repérage, sa classe, la lecture ouverte aux élèves et leur mise en
 * forme, l'IA, le style des images et le héros absent des images (F06-AC48, F10.1, F04.1, F10.2) ;
 * au pied, la suppression. Chaque changement s'enregistre aussitôt.
 */
export function ReglagesDuProjet({
  projet,
  classe,
  livre = null,
  avecPass = false,
}: {
  projet: ProjetRegle;
  /** La classe d'un projet de classe, qui se change ici tant qu'aucun chapitre n'est attribué (F01-AC24, F06-AC102) */
  classe: { actuelle: { id: string; nom: string; eleves: number } | null; offertes: ClasseOfferte[]; attribue: boolean } | null;
  livre?: { offre: Offre; limites: Limites } | null;
  /** Le projet a son pass : la suppression dit qu'il part avec lui (F14-AC42) */
  avecPass?: boolean;
}) {
  const t = useTranslations("projets.reglages");
  const tp = useTranslations("projets");
  const tl = useTranslations("projets.langueDuLivre");
  const ti = useTranslations("images.choisir");
  const id = useId();
  // Le nom d'un style ; « Autre » attend sa description
  const nomDuStyle = (s: Style): string => (s === "autre" ? t("autreADecrire") : t(`styles.${s}`));
  // Ce qui s'ouvre par-dessus la page : le choix d'une image, de la classe, la suppression
  const [ouvert, setOuvert] = useState<"image" | "supprimer" | "classe" | null>(null);
  // « Supprimer le projet » : le titre retapé, puis la suppression (F14-AC42)
  const [titreRetape, setTitreRetape] = useState("");
  const [erreurSuppression, setErreurSuppression] = useState<string | null>(null);
  const [suppressionEnCours, lancerSuppression] = useTransition();
  const [titre, setTitre] = useState(projet.titre);
  const [enregistre, setEnregistre] = useState(false);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const [style, setStyle] = useState<Style>(projet.styleImages);
  const [styleAutre, setStyleAutre] = useState(projet.styleAutre);
  const [ecriture, setEcriture] = useState(projet.consigneEcriture);
  const [age, setAge] = useState(projet.ageDesLecteurs);
  const [langue, setLangue] = useState(projet.langue);
  // Le style des images, replié sur celui choisi : la grille des neuf ne s'ouvre qu'à la demande
  const [stylesOuverts, setStylesOuverts] = useState(false);
  const { proposer } = useAidesIa();

  const regler = async (valeurs: Reglage) => {
    setErreur(null);
    setEnCours(true);
    const fait = await reglerProjet(projet.id, valeurs);
    setEnCours(false);
    if (fait.ok) setEnregistre(true);
    else setErreur(fait.erreur);
  };

  const choisirImage = async (choix: ChoixImage): Promise<string | null> => {
    if ("locale" in choix) return t("importRate");
    const fait = await choisirRepere("projet", projet.id, choix);
    return fait.ok ? null : fait.erreur;
  };

  return (
    <>
      {/* L'enregistrement, à droite du titre de la page : « Enregistré » après un changement */}
      <DansLaTete>
        {enCours ? (
          <p className="enregistre enregistre--attente" role="status">
            {t("enregistrement")}
          </p>
        ) : enregistre ? (
          <p className="enregistre" role="status">
            <Icone nom="coche" />
            {t("enregistre")}
          </p>
        ) : null}
      </DansLaTete>
      <div className="reglages-projet">
        {/* Le projet lui-même : ses deux choix de départ, son titre et son image, puis son pass quand la vente est ouverte.
            Les deux choix se lisaient sous le titre, dans l'en-tête du projet (F06.5, 8 novembre 2026) */}
        <section className="reglages-projet__feuille" aria-labelledby={`${id}-projet`}>
          <h2 id={`${id}-projet`}>{t("projet")}</h2>
          <p className="reg-mode">{projet.mode}</p>
          <h3>
            <label htmlFor="projet-titre">{t("titreDuProjet")}</label>
          </h3>
          <input
            className="pchamp"
            id="projet-titre"
            type="text"
            value={titre}
            maxLength={120}
            onChange={(e) => {
              setTitre(e.target.value);
              setEnregistre(false);
            }}
            onBlur={() => {
              if (titre.trim() && titre.trim() !== projet.titre) void regler({ titre });
            }}
          />
          {erreur ? (
            <p className="erreur" role="alert">
              {erreur}
            </p>
          ) : null}
          <h3 className="reg-ligne">
            <label htmlFor="projet-langue">{tl("champ")}</label>
            <Bulle question={tl("question")}>{tl("reponse")}</Bulle>
          </h3>
          <ChoixDeLaLangueDuLivre
            id="projet-langue"
            langue={langue}
            disabled={enCours}
            onChoisir={(l) => {
              setLangue(l);
              void regler({ langue: l });
            }}
          />
          <h3>{t("image")}</h3>
          <div className="reg-image">
            <Agrandissable className="reg-image__vue" src={adresseRepereEnGrand(projet, projet.id)} nom={t("imageDe", { titre: projet.titre })} fichier={nomDeFichier(t("fichierImage"), projet.titre)}>
              <ImageRepere repere={projet} graine={projet.id} />
            </Agrandissable>
            <span className="reg-image__gestes">
              <button type="button" className="btn btn--petit" onClick={() => setOuvert("image")}>
                {t("choisirImage")}
              </button>
              {projet.imageId ? (
                <a className="lien cx-discret" href={`/images/${projet.imageId}`} download={nomDeFichier(t("fichierImage"), projet.titre)}>
                  <Icone nom="telecharger" />
                  {t("telecharger")}
                </a>
              ) : null}
            </span>
          </div>
        </section>
        {/* La classe du projet, choisie ou changée tant qu'aucun chapitre n'est attribué (F01-AC24, F06-AC102) */}
        {classe ? (
          <section className="reglages-projet__feuille" aria-labelledby={`${id}-classe`}>
            <h2 id={`${id}-classe`}>{t("classe")}</h2>
            <span className="reg-classe">
              <span>
                {classe.actuelle
                  ? `${classe.actuelle.nom} · ${tp("elevesInscrits", { n: classe.actuelle.eleves })}`
                  : tp("sansClasse")}
              </span>
              {classe.attribue ? null : (
                <button type="button" className="btn btn--petit" onClick={() => setOuvert("classe")}>
                  {classe.actuelle ? t("changerClasse") : t("choisirClasse")}
                </button>
              )}
            </span>
            {classe.attribue ? <p className="reg-note">{t("classeFigee")}</p> : null}
          </section>
        ) : null}
        {/* Le livre gratuit et son pass, quand « Livre payant » est allumé (F14) */}
        {livre ? <LivreGratuit projetId={projet.id} titre={projet.titre} offre={livre.offre} limites={livre.limites} /> : null}

        {/* Les élèves : ce qu'ils lisent et leur mise en forme ; l'explication dans un « i » (21 octobre 2026) */}
        {projet.deClasse ? (
          <section className="reglages-projet__feuille" aria-labelledby={`${id}-eleves`}>
            <h2 id={`${id}-eleves`}>{t("eleves")}</h2>
            <span className="reg-ligne">
              <label className="inter">
                <input type="checkbox" role="switch" checked={projet.lectureOuverte} disabled={enCours} onChange={(e) => void regler({ lectureOuverte: e.target.checked })} />
                <span className="inter__piste" aria-hidden="true" />
                <span>{t("lectureOuverte")}</span>
              </label>
              <Bulle question={t("lectureQuestion")}>{t("lectureReponse")}</Bulle>
            </span>
            <span className="reg-ligne">
              <label className="inter">
                <input type="checkbox" role="switch" checked={projet.miseEnFormeEleves} disabled={enCours} onChange={(e) => void regler({ miseEnFormeEleves: e.target.checked })} />
                <span className="inter__piste" aria-hidden="true" />
                <span>{t("miseEnForme")}</span>
              </label>
              <Bulle question={t("miseEnFormeQuestion")}>{t("miseEnFormeReponse")}</Bulle>
            </span>
          </section>
        ) : null}

        {/* Pour l'IA : le public des aides et la façon d'écrire du livre (F13-AC28, AC29) */}
        {proposer ? (
          <section className="reglages-projet__feuille" aria-labelledby={`${id}-ia`}>
            <h2 id={`${id}-ia`}>{t("ia")}</h2>
            <span className="reg-ligne">
              <span className="reg-nom" id="projet-age">
                {t("age")}
              </span>
              <Bulle question={t("ageQuestion")}>{t(projet.deClasse ? "ageReponseClasse" : "ageReponse")}</Bulle>
            </span>
            <div className="bascule" role="group" aria-labelledby="projet-age">
              {AGES.map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-pressed={age === a}
                  aria-label={a === "adultes" ? t("adultes") : t("ages", { de: a.split("-")[0], a: a.split("-")[1] })}
                  disabled={enCours}
                  onClick={() => {
                    setAge(a);
                    void regler({ ageDesLecteurs: a });
                  }}
                >
                  {a === "adultes" ? t("adultes") : a.replace("-", "–")}
                </button>
              ))}
            </div>
            <span className="reg-ligne reg-ligne--espace">
              <label className="reg-nom" htmlFor="projet-ecriture">
                {t("ecriture")}
              </label>
              <Bulle question={t("ecritureQuestion")}>{t("ecritureReponse")}</Bulle>
            </span>
            <input
              className="pchamp"
              id="projet-ecriture"
              type="text"
              aria-label={t("ecritureChamp")}
              maxLength={300}
              value={ecriture}
              placeholder={t("ecritureExemple")}
              onChange={(e) => {
                setEcriture(e.target.value);
                setEnregistre(false);
              }}
              onBlur={() => {
                if (ecriture !== projet.consigneEcriture) void regler({ consigneEcriture: ecriture });
              }}
            />
          </section>
        ) : null}

        {/* Les images créées : le style, replié sur celui choisi, et le héros (F10.2) */}
        <section className="reglages-projet__feuille" aria-labelledby={`${id}-images`}>
          <h2 id={`${id}-images`}>{t("images")}</h2>
          <span className="reg-ligne">
            <span className="reg-nom" id="projet-style">
              {t("style")}
            </span>
            <Bulle question={t("styleQuestion")}>{t("styleReponse")}</Bulle>
          </span>
          {stylesOuverts ? (
            <div className="styles-images" role="radiogroup" aria-labelledby="projet-style">
              {STYLES.map((s) => (
                <label key={s} className="style-image">
                  <input
                    type="radio"
                    name="projet-style"
                    value={s}
                    checked={style === s}
                    disabled={enCours}
                    onChange={() => {
                      setStyle(s);
                      void regler({ styleImages: s });
                      // « Autre » attend sa description : la grille reste ouverte
                      if (s !== "autre") setStylesOuverts(false);
                    }}
                  />
                  <span className="style-image__exemple" aria-hidden="true">
                    {s === "autre" ? (
                      <Icone nom="crayon" />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element -- exemples livrés avec l'application
                      <img src={exempleDuStyle(s)} alt="" loading="lazy" onError={(e) => (e.currentTarget.hidden = true)} />
                    )}
                  </span>
                  {s !== "autre" ? (
                    // Voir l'exemple en grand, sans choisir le style : un bouton dans l'étiquette ne la coche pas
                    <Agrandissable className="style-image__loupe" src={exempleDuStyle(s, true)} nom={t("exempleDuStyle", { nom: nomDuStyle(s) })}>
                      <Icone nom="loupe" />
                    </Agrandissable>
                  ) : null}
                  <span className="style-image__nom">
                    {nomDuStyle(s)}
                    {s === STYLE_PAR_DEFAUT ? <span className="style-image__defaut"> {t("parDefaut")}</span> : null}
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <div className="reg-image reg-style">
              <span className="reg-style__exemple" aria-hidden="true">
                {style === "autre" ? (
                  <Icone nom="crayon" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element -- exemples livrés avec l'application
                  <img src={exempleDuStyle(style)} alt="" loading="lazy" onError={(e) => (e.currentTarget.hidden = true)} />
                )}
              </span>
              <span className="reg-image__gestes">
                <span className="reg-style__nom">{nomDuStyle(style)}</span>
                <button type="button" className="btn btn--petit" onClick={() => setStylesOuverts(true)} aria-label={t("changerStyle")}>
                  {t("changer")}
                </button>
              </span>
            </div>
          )}
          {style === "autre" ? (
            <ChampTexte
              className="pchamp reg-style-autre"
              aria-label={t("styleAutre")}
              rows={2}
              maxLength={STYLE_AUTRE_MAX}
              value={styleAutre}
              placeholder={t("styleAutreExemple")}
              onChange={(e) => {
                setStyleAutre(e.target.value);
                setEnregistre(false);
              }}
              onBlur={() => {
                if (styleAutre !== projet.styleAutre) void regler({ styleAutre });
              }}
            />
          ) : null}
          <span className="reg-ligne reg-ligne--espace">
            <label className="inter">
              <input type="checkbox" role="switch" checked={projet.herosAbsent} disabled={enCours} onChange={(e) => void regler({ herosAbsent: e.target.checked })} />
              <span className="inter__piste" aria-hidden="true" />
              <span>{t("herosAbsent")}</span>
            </label>
            <Bulle question={t("herosQuestion")}>{t("herosReponse")}</Bulle>
          </span>
        </section>

        {/* À l'écart, en dernier, hors des feuilles : supprimer le projet, après confirmation (F14-AC42) */}
        <p className="reglages-projet__supprimer">
          <button
            type="button"
            className="lien lien--danger"
            onClick={() => {
              setTitreRetape("");
              setErreurSuppression(null);
              setOuvert("supprimer");
            }}
          >
            {t("supprimer")}
          </button>
        </p>
      </div>
      {ouvert === "supprimer" ? (
        <Dialogue
          titre={t("supprimerTitre")}
          onFermer={() => setOuvert(null)}
          boutons={
            <button
              type="button"
              className="btn btn--danger"
              disabled={suppressionEnCours || !titreRetape.trim()}
              aria-busy={suppressionEnCours || undefined}
              onClick={() =>
                lancerSuppression(async () => {
                  const r = await supprimerProjet(projet.id, titreRetape);
                  if (r && !r.ok) setErreurSuppression(r.erreur);
                })
              }
            >
              {t("supprimer")}
            </button>
          }
        >
          <ul className="dialogue__faits">
            <li>{t("supprimerEfface", { titre: projet.titre })}</li>
            <li>{t("supprimerLien")}</li>
            {avecPass ? <li>{t("supprimerPass")}</li> : null}
            {projet.deClasse ? <li>{t("supprimerClasse")}</li> : null}
          </ul>
          <label className="champ champ--plein">
            <span>{t("supprimerConfirmer")}</span>
            <input type="text" value={titreRetape} autoComplete="off" onChange={(e) => setTitreRetape(e.target.value)} />
          </label>
          {erreurSuppression ? (
            <p className="erreur" role="alert">
              {erreurSuppression}
            </p>
          ) : null}
        </Dialogue>
      ) : null}
      {ouvert === "classe" && classe ? (
        <ClasseDuProjet
          projetId={projet.id}
          titre={projet.titre}
          classeId={classe.actuelle?.id ?? null}
          classes={classe.offertes}
          onFermer={() => setOuvert(null)}
        />
      ) : null}
      {ouvert === "image" ? (
        <ChoisirImage projetId={projet.id} actuel={projet} pour={ti("pourLeProjet")} creer={{ sorte: "projet", id: projet.id }} onChoisir={choisirImage} onFermer={() => setOuvert(null)} />
      ) : null}
    </>
  );
}
