"use client";

import { useLocale, useTranslations } from "next-intl";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { Menu } from "@/composants/Menu";
import { useMessage } from "@/composants/Messages";
import { nomPourEleves } from "@/domaine/eleves";
import { nomSceneDans, referenceScene, type Chapitre, type ElevePlan, type Scene } from "@/domaine/recit";
import { confierScene } from "../../actions-recit";

export type TextesQui = ReturnType<typeof useTranslations<"plan.qui">>;

/** `motSansEleve` dans la langue de l'écran : « Pas encore prise » dans un chapitre attribué, « Aucun élève » sinon. */
const motSansEleveDans = (t: TextesQui, c: Chapitre): string => (c.attributions.length ? t("pasEncorePrise") : t("aucunEleve"));

/** Ce qu'une scène dit de qui s'en occupe, pour l'enseignant : « Alice s'en occupe », « Vous vous en occupez », « Pas encore prise ». */
export function libelleQui(t: TextesQui, scene: Scene, chapitre: Chapitre, eleves: ElevePlan[]): string {
  if (scene.priseParEnseignant) return t("vous");
  // Parti du chapitre ou de la classe : la scène qu'il a remise ou finie garde son prénom (F01-AC22)
  if (scene.ancien) return t("occupait", { prenom: scene.ancien.prenom });
  const eleve = eleves.find((e) => e.id === scene.priseParEleve);
  return eleve ? t("occupe", { nom: nomPourEleves(eleve, eleves) }) : motSansEleveDans(t, chapitre);
}

/**
 * « Qui s'en occupe » (F06.3) : l'enseignant désigne un élève du chapitre, se l'attribue
 * (« Moi ») ou retire la prise en charge. Le même menu sur la carte de la scène et dans sa
 * page. La prise en charge d'un élève informe, sans rien interdire aux autres ; celle de
 * l'enseignant lui réserve la scène.
 */
export function QuiSenOccupe({ scene, chapitre, eleves }: { scene: Scene; chapitre: Chapitre; eleves: ElevePlan[] }) {
  const t = useTranslations("plan.qui");
  const langue = useLocale();
  const dire = useMessage();
  const duChapitre = chapitre.attributions.flatMap((a) => eleves.filter((e) => e.id === a.eleveId));
  const actuel = scene.priseParEnseignant ? "moi" : (duChapitre.find((e) => e.id === scene.priseParEleve)?.id ?? null);
  const eleve = duChapitre.find((e) => e.id === actuel);

  const confier = async (a: string | null) => {
    if (a === actuel) return;
    const fait = await confierScene(scene.id, a);
    if (!fait.ok) return dire({ texte: fait.erreur });
    const choisi = duChapitre.find((e) => e.id === a);
    const nom = nomSceneDans(langue, scene);
    dire({
      texte:
        a === "moi"
          ? t("messageMoi", { scene: nom })
          : choisi
            ? t("messageEleve", { eleve: nomPourEleves(choisi, eleves), scene: nom })
            : t("messagePersonne", { scene: nom }),
      annuler: () => void confierScene(scene.id, actuel),
    });
  };

  const coche = (a: string | null) => (a === actuel ? <Icone nom="coche" /> : <span />);
  return (
    <Menu
      agauche
      libelle={t("libelle", { ref: referenceScene(scene.reference), qui: libelleQui(t, scene, chapitre, eleves) })}
      bouton={
        <>
          {eleve ? <Gommette prenom={eleve.prenom} couleur={eleve.couleur} taille="s" /> : null}
          {scene.ancien ? <Gommette prenom={scene.ancien.prenom} couleur={scene.ancien.couleur} taille="s" /> : null}
          <span className={actuel || scene.ancien ? undefined : "qui__libre"}>{libelleQui(t, scene, chapitre, eleves)}</span>
          <Icone nom="chevron-bas" />
        </>
      }
    >
      {(fermer) => (
        <>
          {duChapitre.map((e) => (
            <button key={e.id} type="button" className="qui__choix" aria-pressed={actuel === e.id} onClick={() => { fermer(); void confier(e.id); }}>
              <Gommette prenom={e.prenom} couleur={e.couleur} taille="s" />
              <span>{nomPourEleves(e, eleves)}</span>
              {coche(e.id)}
            </button>
          ))}
          {duChapitre.length ? <hr /> : <p className="menu__note">{t("sansEleve")}</p>}
          <button type="button" className="qui__choix" aria-pressed={actuel === "moi"} onClick={() => { fermer(); void confier("moi"); }}>
            <span />
            <span>{t("moi")}</span>
            {coche("moi")}
          </button>
          <button type="button" className="qui__choix" aria-pressed={actuel === null} onClick={() => { fermer(); void confier(null); }}>
            <span />
            <span>{motSansEleveDans(t, chapitre)}</span>
            {coche(null)}
          </button>
        </>
      )}
    </Menu>
  );
}
