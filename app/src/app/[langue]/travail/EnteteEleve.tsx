import Link from "next/link";
import { useTranslations } from "next-intl";
import { Gommette } from "@/composants/Gommette";
import { Icone } from "@/composants/Icone";
import { Logo } from "@/composants/Logo";
import { VeillePoste } from "@/composants/VeillePoste";
import { nomApresLeMot } from "@/domaine/acces";
import { nomPourEleves } from "@/domaine/eleves";
import { de } from "@/domaine/texte";
import type { ContexteEleve } from "@/serveur/recit-eleve";
import { changer } from "../classe/actions";
import styles from "./travail.module.css";

/** La barre de l'espace élève : sa classe, son prénom, « Changer d'élève ». */
export function EnteteEleve({ contexte, auTravail, ici = "travail" }: {
  contexte: ContexteEleve;
  /** La page où l'on est, dans la barre : « Mon travail » ou « Lire » (F09.1, F12.3) */
  ici?: "travail" | "lecture";
  /** La page montre le récit : elle se quitte quand la plage horaire se termine */
  auTravail?: boolean;
}) {
  const t = useTranslations("eleves");
  const nom = contexte.nomAffiche;
  return (
    <>
      <VeillePoste attendu="eleve" auTravail={auTravail} />
      <header className={styles.barre}>
        <Logo href={contexte.lectureSeule ? "/travail/lecture" : "/travail"} />
        <nav className={styles.nav} aria-label={t("entete.nav")}>
          {/* L'année terminée : « Lire » seul (F15-AC16) */}
          {contexte.lectureSeule ? null : (
            <Link href="/travail" aria-current={ici === "travail" ? "page" : undefined}>
              {t("entete.travail")}
            </Link>
          )}
          <Link href="/travail/lecture" aria-current={ici === "lecture" ? "page" : undefined}>
            {t("entete.lire")}
          </Link>
        </nav>
        <span className={styles.classe}>
          <Icone nom="eleves" />
          {t("classe", { nomDonne: nom ? "oui" : "non", classe: nomApresLeMot(contexte.classe.nom, contexte.poste.langue), prof: nom ?? "", deProf: nom ? de(nom) : "" })}
        </span>
        <div className={styles.droite}>
          <span className={styles.identite}>
            <Gommette prenom={contexte.moi.prenom} couleur={contexte.moi.couleur} />
            <span className="main">{nomPourEleves(contexte.moi, contexte.eleves)}</span>
          </span>
          <form action={changer}>
            <button type="submit" className="btn btn--discret">
              {t("entete.changer")}
            </button>
          </form>
        </div>
      </header>
    </>
  );
}
