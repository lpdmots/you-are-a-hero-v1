import { nomApresLeMot } from "@/domaine/acces";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { Icone } from "@/composants/Icone";
import { BoutonTuto } from "@/composants/Tutos";
import { tutosDeLEcran } from "@/domaine/tutos";
import { MessageAuChargement } from "@/composants/MessageAuChargement";
import { ImageRepere } from "@/composants/ImageRepere";
import { exigerEnseignant } from "@/serveur/adulte";
import { avancementDesProjets, mesProjets, type Projet } from "@/serveur/lectures";
import { projetsAvecPass } from "@/serveur/offre";
import styles from "./projets.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("projets.mesProjets"))("titre") };
}

/** « Mes projets » : peu de projets, donc de grandes cartes (F06.5). */
export default async function MesProjets({ searchParams }: { searchParams: Promise<{ projet?: string }> }) {
  const enseignant = await exigerEnseignant();
  const [t, tp, tm] = await Promise.all([getTranslations("projets.mesProjets"), getTranslations("projets"), getTranslations("metier")]);
  const meta = (p: Projet): string =>
    `${p.organisation === "personnel" ? tm("organisation.personnel") : p.classe ? t("classe", { nom: nomApresLeMot(p.classe.nom, enseignant.langue) }) : tp("sansClasse")} · ${tm(`recit.${p.recit}`)}`;
  // Au retour d'une suppression (F14-AC42), une phrase, puis l'adresse se nettoie
  const supprime = (await searchParams).projet === "supprime" ? <MessageAuChargement texte={t("supprime")} /> : null;
  const [projets, avancements, avecPass] = await Promise.all([
    mesProjets(enseignant),
    avancementDesProjets(enseignant),
    projetsAvecPass(enseignant.supabase, enseignant.createur, enseignant.langue),
  ]);

  if (!projets.length) {
    return (
      <div className="page">
        {supprime}
        <header className="page-tete">
          <h1>{t("titre")}</h1>
        </header>
        <section className={styles.vide} aria-labelledby="vide-t">
          <div className={styles.cahier} aria-hidden="true">
            <div className={styles.couverture}>
              <div className={styles.vignette}>
                <Image src="/illustrations/defaut-montagne.jpg" alt="" fill sizes="260px" />
              </div>
              <div className={styles.etiquette}>
                <span />
                <span />
              </div>
            </div>
          </div>
          <div className={styles.videTexte}>
            <h2 id="vide-t">{t("videTitre")}</h2>
            <p>{t("videTexte")}</p>
            <Link className="btn btn--primaire btn--grand" href="/projets/nouveau">
              <Icone nom="plus" />
              {t("creer")}
            </Link>
            {/* Le tuto de la création d'un projet, pour qui arrive (F14-AC66) */}
            <div>
              <BoutonTuto tuto={tutosDeLEcran("projets-vide")[0]} forme="lien" />
            </div>
            <p className={styles.videPlus}>{t("videPlus")}</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      {supprime}
      <header className="page-tete">
        <h1>{t("titre")}</h1>
        <Link className="btn" href="/projets/nouveau">
          <Icone nom="plus" />
          {t("nouveau")}
        </Link>
      </header>
      <ul className={styles.projets}>
        {projets.map((p) => {
          const dernier = p.id === enseignant.dernierProjetId;
          const { aValider, pourCent } = avancements.get(p.id) ?? { aValider: 0, pourCent: 0 };
          return (
            <li key={p.id}>
              <div className={styles.projet}>
                <span className={styles.image}>
                  <ImageRepere repere={p} graine={p.id} grande />
                </span>
                <span className={styles.texte}>
                  <b>{p.titre}</b>
                  <span>{meta(p)}</span>
                </span>
                <span className={styles.faits}>
                  {/* L'information d'un côté, le lien de l'autre : « Voir » ouvre le Suivi sur ces scènes, sans son écran d'aide (F06-AC58, AC60) */}
                  {aValider ? (
                    <span className={styles.aValider}>
                      <Icone nom="sablier" />
                      <span>{t("aValider", { n: aValider })}</span>
                      <Link className="lien" href={`/projet/${p.id}/suivi?etat=valider&direct=1`} aria-label={t("voirAValider", { titre: p.titre })}>
                        {t("voir")}
                      </Link>
                    </span>
                  ) : null}
                  <span className={styles.livre}>
                    <span className={styles.jauge} role="img" aria-label={t("jauge", { pourCent })}>
                      <span style={{ width: `${pourCent}%` }} />
                    </span>
                    <span>{t.rich("pretes", { pourCent, b: (m) => <b>{m}</b> })}</span>
                  </span>
                </span>
                <span className={styles.pied}>
                  <Link
                    className={`btn ${dernier ? "btn--primaire" : ""} ${styles.ouvrir}`}
                    href={`/projet/${p.id}/${p.dernierOnglet}`}
                    aria-label={t(dernier ? "continuerTitre" : "ouvrirTitre", { titre: p.titre })}
                  >
                    {t(dernier ? "continuer" : "ouvrir")}
                  </Link>
                  {/* Une marque discrète, sur le seul projet qui a son pass : rien sur les autres (F14-AC41) */}
                  {avecPass.has(p.id) ? <span className={styles.pass}>{t("pass")}</span> : null}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
