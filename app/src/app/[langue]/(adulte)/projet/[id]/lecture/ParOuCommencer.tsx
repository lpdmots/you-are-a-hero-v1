"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Icone } from "@/composants/Icone";
import { chercherScenes, nomSceneDans, referenceScene, scenesDe, type Plan } from "@/domaine/recit";
import { adresseDeQuitter, requeteDeProvenance } from "./LectureAdulte";
import type { Provenance } from "./page";

/**
 * « Par où commencer ? » (F09.1) : depuis le départ du livre, ou depuis une scène trouvée par
 * la recherche des scènes (F05), et non dans une liste.
 */
export function ParOuCommencer({
  projetId, titre, plan, aChoix, departId, provenance,
}: {
  projetId: string; titre: string; plan: Plan; aChoix: boolean; departId: string | null; provenance: Provenance;
}) {
  const t = useTranslations("lecture.essai");
  const langue = useLocale();
  const tc = useTranslations("lecture.commun");
  const [demande, setDemande] = useState("");
  const adresse = (scene: string) => `/projet/${projetId}/lecture?depart=${scene}&${requeteDeProvenance(provenance)}`;
  const depart = aChoix ? scenesDe(plan).find((s) => s.id === departId) : scenesDe(plan)[0];
  const trouvees = chercherScenes(plan, demande);
  return (
    <div className="lecture lecture--accueil">
      {/* Le même en-tête que pendant la lecture */}
      <header className="lu-tete lecture__accueil-tete">
        <div className="lu-tete__nom">
          <h1>{t("titre")}</h1>
          <p>{titre}</p>
        </div>
        <Link className="btn btn--petit btn--discret" href={adresseDeQuitter(projetId, provenance)}>
          <Icone nom="fermer" />
          {tc("quitter")}
        </Link>
      </header>
      <section className="lecture__accueil" aria-labelledby="commencer-t">
        <h2 id="commencer-t">{t("parOuCommencer")}</h2>
        <p className="lecture__chapo">{t("chapo")}</p>
        <div className="lecture__departs">
          <section className="carnet-fiche carnet-fiche--decision" aria-labelledby="depuis-depart">
            <header>
              <Icone nom="drapeau" />
              <h3 id="depuis-depart">{aChoix ? t("depuisLeDepart") : t("depuisLeDebut")}</h3>
            </header>
            <div className="carnet-fiche__corps">
              {depart ? (
                <>
                  <p>{nomSceneDans(langue, depart)}</p>
                  <p>
                    <Link className="btn btn--primaire" href={adresse(depart.id)}>
                      <Icone nom="fleche" />
                      {aChoix ? t("commencerAuDepart") : t("commencerAuDebut")}
                    </Link>
                  </p>
                </>
              ) : (
                <p className="tache__aide">{t("sansDepart")}</p>
              )}
            </div>
          </section>
          <section className="carnet-fiche" aria-labelledby="depuis-scene">
            <header>
              <Icone nom="loupe" />
              <h3 id="depuis-scene">{t("depuisUneScene")}</h3>
            </header>
            <div className="carnet-fiche__corps">
              <label className="vh" htmlFor="chercher-scene">
                {t("rechercher")}
              </label>
              <input
                id="chercher-scene"
                className="pchamp"
                type="search"
                placeholder={t("rechercher")}
                autoComplete="off"
                value={demande}
                onChange={(ev) => setDemande(ev.target.value)}
              />
              {demande.trim() ? (
                trouvees.length ? (
                  <ul className="lecture__trouvees">
                    {trouvees.map(({ chapitre, scenes }) => (
                      <li key={chapitre.id}>
                        <p className="lecture__trouvees-chap">{chapitre.titre}</p>
                        <ul>
                          {scenes.map((s) => (
                            <li key={s.id}>
                              <Link href={adresse(s.id)}>
                                <span className="code">{referenceScene(s.reference)}</span> {s.titre ?? ""}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="tache__aide">{t("aucune")}</p>
                )
              ) : null}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
