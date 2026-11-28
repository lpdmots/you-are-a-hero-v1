"use client";

import { useLocale, useTimeZone, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { TexteLu } from "@/composants/copie/Blocs";
import type { Livre } from "@/composants/copie/contexte";
import { avantDePartir } from "@/composants/copie/sortie";
import { Panneau } from "@/composants/Panneau";
import { heureEnMots, jourEnMots } from "@/langues/formats";
import { nomPourEleves } from "@/domaine/eleves";
import type { ElevePlan } from "@/domaine/recit";
import { de } from "@/domaine/texte";
import type { TexteDeScene, VersionPrecedente } from "@/serveur/copie";
import { lireVersions, remettreVersion } from "../../../actions-texte";

/** « Avant les modifications d'Alice, mardi 6 octobre » : la personne et le jour (F08.2). */
function useNomDeVersion(eleves: readonly ElevePlan[], deClasse: boolean): (v: VersionPrecedente) => string {
  const t = useTranslations("scene.versions");
  const langue = useLocale();
  const fuseau = useTimeZone();
  return (v) => {
    if (v.sorte === "remplace") return t("remplace", { jour: jourEnMots(langue, v.creeLe, fuseau), heure: heureEnMots(langue, v.creeLe, fuseau) });
    const jour = jourEnMots(langue, v.jour, fuseau);
    if (!deClasse) return t("personnel", { jour });
    if (v.deLAdulte) return t("adulte", { jour });
    const eleve = eleves.find((e) => e.id === v.eleveId);
    if (!eleve) return t("unEleve", { jour });
    const prenom = nomPourEleves(eleve, eleves);
    // « de Bilal », « d’Inès » en français ; le prénom seul ailleurs
    return t("eleve", { dePrenom: langue === "fr" ? de(prenom) : prenom, jour });
  };
}

/**
 * « Versions précédentes » : le texte de la scène tel qu'il était avant qu'une personne le
 * modifie, une fois par personne et par jour. L'adulte seul les lit ; il peut en copier un
 * passage ou remettre le texte dans la scène, par le même échange que pour un texte gardé
 * à part (F08-AC40 à AC43).
 */
export function VersionsPrecedentes({
  sceneId, eleves, deClasse, livre, onFermer, onRemis,
}: {
  sceneId: string; eleves: ElevePlan[]; deClasse: boolean; livre: Livre; onFermer: () => void; onRemis: (scene: TexteDeScene) => void;
}) {
  const t = useTranslations("scene.versions");
  const ts = useTranslations("scene");
  const nomDeVersion = useNomDeVersion(eleves, deClasse);
  const [versions, setVersions] = useState<VersionPrecedente[] | null>(null);
  const [choisie, setChoisie] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [enCours, setEnCours] = useState(false);
  const lue = versions?.find((v) => v.id === choisie) ?? null;

  useEffect(() => {
    let actif = true;
    void lireVersions(sceneId).then((fait) => {
      if (!actif) return;
      if (!fait.ok) return setErreur(fait.erreur);
      setVersions(fait.versions);
      setChoisie(fait.versions[0]?.id ?? null);
    });
    return () => {
      actif = false;
    };
  }, [sceneId]);

  const remettre = async () => {
    if (!lue) return;
    setEnCours(true);
    setErreur(null);
    // Ce qui vient d'être tapé dans la scène s'enregistre d'abord : c'est ce texte qui sera gardé
    if (!(await avantDePartir())) {
      setEnCours(false);
      return setErreur(ts("pasEnregistre"));
    }
    const fait = await remettreVersion(lue.id, sceneId);
    setEnCours(false);
    if (!fait.ok) return setErreur(fait.erreur);
    onRemis(fait.scene);
  };

  return (
    <Panneau
      titre={t("titre")}
      sous={t("sous")}
      onFermer={onFermer}
      pied={
        <>
          {lue ? (
            <button type="button" className="btn btn--primaire btn--grand" disabled={enCours} aria-busy={enCours || undefined} onClick={() => void remettre()}>
              {ts("mettreDansLaScene")}
            </button>
          ) : null}
          <button type="button" className="btn btn--grand" onClick={onFermer}>
            {ts("fermer")}
          </button>
        </>
      }
    >
      {erreur ? (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      ) : null}
      {versions === null && !erreur ? <p role="status">{t("chargement")}</p> : null}
      {versions?.length === 0 ? (
        <p>{t("aucune")}</p>
      ) : null}
      {versions?.length ? (
        <>
          <ul className="versions" aria-label={t("titre")}>
            {versions.map((v) => (
              <li key={v.id}>
                <button type="button" aria-pressed={v.id === choisie} onClick={() => setChoisie(v.id)}>
                  {nomDeVersion(v)}
                </button>
              </li>
            ))}
          </ul>
          {lue ? (
            <div className="version-lue">
              <TexteLu texte={lue.texte} libelle={nomDeVersion(lue)} livre={livre} />
            </div>
          ) : null}
        </>
      ) : null}
    </Panneau>
  );
}
