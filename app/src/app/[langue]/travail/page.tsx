import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Icone } from "@/composants/Icone";
import { ImageRepere } from "@/composants/ImageRepere";
import { ecrireHeureEn, finDePlage } from "@/domaine/horaires";
import { majuscule } from "@/domaine/texte";
import { ouvertureProchaine, valeursDOuverture } from "@/domaine/travail";
import type { Categorie } from "@/domaine/encouragements";
import { nomPourLesEleves } from "@/serveur/adulte";
import { mesEncouragements } from "@/serveur/encouragements";
import { contexteDeTravail, histoiresDuPoste } from "@/serveur/recit-eleve";
import { monTravail } from "@/serveur/travail-eleve";
import { Encouragements } from "./Encouragements";
import { EnteteEleve } from "./EnteteEleve";
import { Histoire } from "./Histoire";
import { MesScenes } from "./MesScenes";
import { RechercheEleve } from "./RechercheEleve";
import styles from "./travail.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("eleves.travail"))("titre") };
}

/**
 * Accueil de l'élève identifié : où il en est, si le travail est ouvert (F06-AC27), les
 * scènes dont il s'occupe, par urgence (F06-AC95), puis toute l'histoire en cartes — les
 * siennes s'ouvrent, les autres montrent leur titre et leur image (F03-AC15).
 */
export default async function MonTravail({ searchParams }: { searchParams: Promise<{ texte?: string }> }) {
  const contexte = await contexteDeTravail();
  const { langue, fuseau } = contexte.poste;
  const t = await getTranslations("eleves.travail");
  const prof = nomPourLesEleves(contexte.nomAffiche, langue);
  const profMaj = majuscule(prof);
  // Ce que la page d'une scène vient de faire du texte en la quittant (F06-AC29, F08-AC28)
  const { texte } = await searchParams;
  // Hors des horaires, la base ne rend rien du récit : la page dit seulement quand il rouvre
  const [histoires, travail] = contexte.ouvert ? await Promise.all([histoiresDuPoste(contexte), monTravail(contexte)]) : [[], null];
  // Ses encouragements, histoire par histoire ; ceux d'un camarade n'arrivent jamais jusqu'ici (F07-AC82)
  const encouragements = await Promise.all(histoires.map(async (h) => ({ id: h.id, titre: h.titre, recu: await mesEncouragements(contexte, h.id) })));
  const tampons: Record<string, Categorie[]> = {};
  for (const recu of encouragements.flatMap((h) => h.recu.tampons)) tampons[recu.sceneId] = [...(tampons[recu.sceneId] ?? []), recu.categorie];
  const miens = histoires.flatMap((h) => h.parties.flatMap((p) => p.chapitres.filter((c) => c.profil).map((c) => ({ chapitre: c, partie: p.titre }))));
  const maintenant = new Date();
  const rouvre = contexte.ouvert ? null : ouvertureProchaine(contexte.plages, maintenant, fuseau);
  const fin = contexte.ouvert ? finDePlage(contexte.classe.horairesLimites, contexte.plages, maintenant, fuseau) : null;
  const premiere = histoires[0];
  // L'image de son chapitre quand il n'en a qu'un ; sinon celle de l'histoire
  const repere = miens.length === 1 ? miens[0].chapitre : premiere;

  return (
    <>
      <EnteteEleve contexte={contexte} />
      <main className="page page--eleve">
        <section className={styles.accueil}>
          <div className={styles.image}>
            <ImageRepere repere={repere ?? { imageId: null, visuelChoisi: null, visuelDefaut: "foret" }} graine={repere?.id ?? "accueil"} grande prioritaire />
          </div>
          <div className={styles.texte}>
            <p className={styles.bonjour}>{t("bonjour", { prenom: contexte.moi.prenom })}</p>
            <h1>{t("titre")}</h1>
            {contexte.ouvert ? (
              <>
                {miens.length === 0 ? (
                  <>
                    <p>{t("sansChapitre")}</p>
                    <p className={styles.acces}>
                      <Icone nom="main" />
                      {t("vaDonner", { prof, profMaj })}
                    </p>
                  </>
                ) : miens.length === 1 ? (
                  <p>{t.rich("tonChapitre", { chapitre: miens[0].chapitre.titre, partie: miens[0].partie, b: (m) => <b>{m}</b> })}</p>
                ) : (
                  <p>{t.rich("tesChapitres", { chapitres: miens.map((m) => m.chapitre.titre).join(", "), b: (m) => <b>{m}</b> })}</p>
                )}
                {fin ? (
                  <p className={styles.acces}>
                    <Icone nom="horloge" />
                    <span>{t.rich("ouvertJusqua", { heure: ecrireHeureEn(langue, fin), chiffres: (m) => <span className="chiffres">{m}</span> })}</span>
                  </p>
                ) : null}
              </>
            ) : (
              <p className={`${styles.acces} ${styles.ferme}`}>
                <Icone nom="horloge" />
                {rouvre ? (
                  <span>{t.rich("fermeJusqua", { ...valeursDOuverture(langue, rouvre), chiffres: (m) => <span className="chiffres">{m}</span> })}</span>
                ) : (
                  t("ferme")
                )}
              </p>
            )}
            {texte === "garde" ? (
              <p className={`${styles.acces} ${styles.ferme}`}>
                <Icone nom="apart" />
                {t("garde", { prof, profMaj })}
              </p>
            ) : texte === "enregistre" && !contexte.ouvert ? (
              <p className={styles.acces}>
                <Icone nom="coche" />
                {t("enregistre")}
              </p>
            ) : null}
          </div>
        </section>
        {/* Hors des horaires, « Mon travail » ne liste rien (F06.4) ; sans chapitre, rien non plus à lister */}
        {travail && miens.length > 0 ? <MesScenes travail={travail} prof={prof} tampons={tampons} /> : null}
        <Encouragements histoires={encouragements} eleves={contexte.eleves} moi={contexte.moi} />
        {histoires.some((h) => h.parties.length) ? (
          <div className={styles.recherche}>
            <RechercheEleve />
          </div>
        ) : null}
        {histoires.filter((h) => h.parties.length).map((h) => (
          <Histoire key={h.id} histoire={h} avecTitre={histoires.length > 1} />
        ))}
      </main>
    </>
  );
}
