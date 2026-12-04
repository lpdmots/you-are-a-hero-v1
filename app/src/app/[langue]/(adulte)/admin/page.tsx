import type { Metadata } from "next";
import Link from "next/link";
import { NePasCompterCeNavigateur } from "@/composants/Mesure";
import { enEuros } from "@/domaine/offre";
import { LANGUES, NOMS_DES_LANGUES, type Langue } from "@/langues/langues";
import { livresAChoisir } from "@/serveur/accueil";
import { SEUIL_DE_L_UNION, codeDuLien, exigerLePorteur, partageDuLien, tableau } from "@/serveur/administration";
import { imagesARelire } from "@/serveur/bibliotheque";
import { nombreDeLivresARelire } from "@/serveur/relecture-des-livres";
import { nombreDeSignalements } from "@/serveur/signalements";
import {
  basculerLeLivrePayant, basculerLeLivrePayantHorsDuFrancais, basculerLeMarchand, basculerLePaiement, chercherLePartage, choisirPourLAccueilAdmin, echangerLesLivresAdmin, retirerPartage,
} from "./actions";
import styles from "./admin.module.css";
import { FUSEAU_PAR_DEFAUT } from "@/langues/formats";

export const metadata: Metadata = { title: "Administration" };

const jour = (iso: string | null) =>
  iso ? new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: FUSEAU_PAR_DEFAUT }).format(new Date(iso)) : "jamais";
const mois = () => new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: FUSEAU_PAR_DEFAUT }).format(new Date());
const nombre = (n: number, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

const FAITS: Record<string, string> = {
  retire: "Le partage est retiré, et l’enseignant en est averti par courriel.",
  "retire-sans-courriel": "Le partage est retiré. Le courriel n’est pas parti : prévenez l’enseignant vous-même.",
  refus: "Rien n’a été fait.",
  "accueil-pose": "Le livre est sur l’accueil.",
  "accueil-retire": "Le livre a quitté l’accueil.",
  "accueil-ordre": "Les deux livres ont changé de place.",
};

/** Ce qui n'a pas pu se faire, en brique : la raison, et que faire */
const REFUS: Record<string, string> = {
  "accueil-plein": "Deux livres de cette langue sont déjà sur l’accueil : retirez-en un d’abord.",
};

/**
 * L'administration du porteur (F14-AC22, AC23, AC25), sans maquette : une page de travail, dense
 * et sobre. Le mois en une ligne, l'interrupteur, un lien signalé à retirer, puis les comptes.
 */
export default async function Administration({ searchParams }: { searchParams: Promise<{ partage?: string; fait?: string }> }) {
  const porteur = await exigerLePorteur();
  const [t, demande, aRelire, livres, livresARelire, signales] = await Promise.all([tableau(), searchParams, imagesARelire(), livresAChoisir(), nombreDeLivresARelire(), nombreDeSignalements()]);
  // Deux livres par langue du site (F16-AC46) : la langue se dit dès qu'il y en a une autre que le français
  const surLAccueil = (langue: Langue | null) => livres.filter((l) => l.surLAccueil && l.langue === langue).length;
  const plusieursLangues = livres.some((l) => l.langue !== "fr");
  const signale = demande.partage && demande.partage !== "introuvable" && codeDuLien(demande.partage) ? await partageDuLien(demande.partage) : null;
  const fait = demande.fait ? FAITS[demande.fait] : null;
  const refus = demande.fait ? REFUS[demande.fait] : null;

  return (
    <div className={`page ${styles.admin}`}>
      {/* Ce navigateur est celui du porteur : ses visites de l'accueil ne se comptent plus (F14-AC49) */}
      <NePasCompterCeNavigateur />
      <header className="page-tete">
        <h1>Administration</h1>
      </header>
      {fait ? (
        <p className={styles.fait} role="status">
          {fait}
        </p>
      ) : null}
      {refus ? (
        <p className={`${styles.fait} ${styles.refus}`} role="alert">
          {refus}
        </p>
      ) : null}

      <section className={styles.mois} aria-labelledby="adm-mois">
        <h2 id="adm-mois">En {mois()}</h2>
        <dl className={styles.chiffres}>
          <div>
            <dt>Dépense d’IA</dt>
            <dd>
              {nombre(t.depenseUsd)} $ <span>≈ {nombre(t.depenseEuros)} € · {t.appels} demande{t.appels > 1 ? "s" : ""}</span>
            </dd>
          </div>
          <div>
            <dt>Ventes</dt>
            <dd>
              {enEuros(t.ventes.montant)}{" "}
              <span>
                {t.ventes.pass} pass · {t.ventes.recharges} recharge{t.ventes.recharges > 1 ? "s" : ""}
                {t.ventes.marchand ? ` · dont ${enEuros(t.ventes.marchand)} par le marchand, ${enEuros(t.ventes.taxe)} de taxe retenue` : ""}
              </span>
            </dd>
          </div>
          <div>
            <dt>Comptes</dt>
            <dd>{t.comptes.length}</dd>
          </div>
        </dl>
        <form action={basculerLePaiement.bind(null, !t.paiementOuvert)} className={styles.interrupteur}>
          <span>
            Paiement ouvert : <strong>{t.paiementOuvert ? "allumé" : "éteint"}</strong>
            <small>{t.paiementOuvert ? " — les étoiles se vendent." : " — rien ne se vend."}</small>
          </span>
          <button type="submit" className="btn btn--petit">
            {t.paiementOuvert ? "Éteindre" : "Allumer"}
          </button>
        </form>
        {/* Le marchand officiel ne s'allume qu'une fois Managed Payments ouvert chez Stripe (F16-AC30) */}
        <form action={basculerLeMarchand.bind(null, !t.marchandHorsUnion)} className={styles.interrupteur}>
          <span>
            Ventes hors de l’Union : <strong>{t.marchandHorsUnion ? "allumé" : "éteint"}</strong>
            <small>
              {t.marchandHorsUnion
                ? " — vendues par le marchand officiel de Stripe, qui se charge des taxes."
                : " — à allumer quand Managed Payments est ouvert chez Stripe."}
            </small>
          </span>
          <button type="submit" className="btn btn--petit">
            {t.marchandHorsUnion ? "Éteindre" : "Allumer"}
          </button>
        </form>
        {/* Le livre payant ne vaut qu'avec la vente ouverte ; les projets nés gratuits restent sans limite (F14-AC54) */}
        <form action={basculerLeLivrePayant.bind(null, !t.livrePayant)} className={styles.interrupteur}>
          <span>
            Livre payant : <strong>{t.livrePayant ? "allumé" : "éteint"}</strong>
            <small>
              {!t.livrePayant
                ? " — livre gratuit, sans limite ; le pass ne se vend pas."
                : t.paiementOuvert
                  ? " — limites et pass pour les nouveaux projets."
                  : " — sans effet tant que le paiement est éteint."}
            </small>
          </span>
          <button type="submit" className="btn btn--petit">
            {t.livrePayant ? "Éteindre" : "Allumer"}
          </button>
        </form>
        {/* Hors du français : les comptes d'une autre langue ; les projets déjà créés gardent leur marque (F14-AC79) */}
        <form action={basculerLeLivrePayantHorsDuFrancais.bind(null, !t.livrePayantHorsDuFrancais)} className={styles.interrupteur}>
          <span>
            Livre payant hors du français : <strong>{t.livrePayantHorsDuFrancais ? "allumé" : "éteint"}</strong>
            <small>
              {t.livrePayant
                ? " — sans effet de plus : le livre est payant partout."
                : !t.livrePayantHorsDuFrancais
                  ? " — livre gratuit pour les comptes de toutes les langues."
                  : t.paiementOuvert
                    ? " — limites et pass pour les nouveaux projets des comptes anglais, allemands, espagnols et italiens."
                    : " — sans effet tant que le paiement est éteint."}
            </small>
          </span>
          <button type="submit" className="btn btn--petit">
            {t.livrePayantHorsDuFrancais ? "Éteindre" : "Allumer"}
          </button>
        </form>
        {t.ventesDansLUnion ? (
          <p className={styles.note}>
            Cette année, dans l’Union hors de France : {enEuros(t.ventesDansLUnion)} sur {nombre(SEUIL_DE_L_UNION / 100, 0)} €.
          </p>
        ) : null}
        {t.aVerifier.length ? (
          <>
            <p className={styles.note}>Ventes dont le pays lu par Stripe n’est pas celui attendu : à garder ou à rembourser chez Stripe.</p>
            <ul className={styles.liste}>
              {t.aVerifier.map((v) => (
                <li key={v.session}>
                  <span className={styles.titre}>
                    {jour(v.le)} · {enEuros(v.montant)}
                  </span>
                  <span className={styles.note} title={v.session}>
                    {v.voie === "direct" ? "vente directe" : "par le marchand"} · carte : {v.pays}
                    {v.declare ? ` · déclaré : ${v.declare}` : ""} · Stripe …{v.session.slice(-8)}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </section>

      {/* La bibliothèque des livres (F15) : les livres proposés à relire, sur leur page */}
      <section className={`${styles.bloc} ${styles.lienBloc}`} aria-labelledby="adm-livres">
        <h2 id="adm-livres">Bibliothèque</h2>
        <Link className="btn" href="/admin/livres">
          {[
            signales ? `${signales} signalement${signales > 1 ? "s" : ""}` : "",
            livresARelire ? `${livresARelire} livre${livresARelire > 1 ? "s" : ""} à relire` : "",
          ].filter(Boolean).join(" · ") || "Ouvrir"}
        </Link>
      </section>

      {/* La bibliothèque d'images (F10.1) : les images à relire, sur leur page */}
      <section className={`${styles.bloc} ${styles.lienBloc}`} aria-labelledby="adm-bibliotheque">
        <h2 id="adm-bibliotheque">Bibliothèque d’images</h2>
        <Link className="btn" href="/admin/bibliotheque">
          {aRelire.length ? `${aRelire.length} image${aRelire.length > 1 ? "s" : ""} à relire` : "Ouvrir"}
        </Link>
      </section>

      {/* Les livres de l'accueil (F14-AC40, F15-AC19) : deux au plus, parmi tous les livres de la bibliothèque */}
      <section className={styles.bloc} id="adm-accueil" aria-labelledby="adm-accueil-t">
        <h2 id="adm-accueil-t">Livres de l’accueil</h2>
        {livres.length === 0 ? (
          <p className={styles.note}>La bibliothèque n’a encore aucun livre. Publiez-en un depuis la file « Bibliothèque ».</p>
        ) : (
          <>
            <p className={styles.note}>
              Deux au plus par langue, parmi les livres de la bibliothèque. Chacun montre la couverture que son auteur a faite, ou sa page de titre.
            </p>
            <ul className={styles.liste}>
              {livres.map((l) => (
                <li key={l.projet} className={styles.livreAccueil}>
                  {l.surLAccueil ? (
                    <span className={styles.couverture}>
                      {l.couverture ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={l.couverture} alt={`Couverture de « ${l.titre} »`} />
                      ) : (
                        <span>Page de titre</span>
                      )}
                    </span>
                  ) : null}
                  <span className={styles.titre}>{l.titre}</span>
                  {plusieursLangues ? <span className={styles.note}>{l.langue ? NOMS_DES_LANGUES[l.langue] : "autre langue"}</span> : null}
                  <span className={styles.note}>{l.courriel ?? "compte sans adresse"}</span>
                  <a href={`/bibliotheque/${l.adresse}`} target="_blank" rel="noreferrer">
                    Ouvrir
                  </a>
                  <span className={styles.partage}>
                    {l.surLAccueil ? (
                      <>
                        <form action={choisirPourLAccueilAdmin.bind(null, l.projet, false)}>
                          <button type="submit" className="btn btn--petit">
                            Retirer de l’accueil
                          </button>
                        </form>
                      </>
                    ) : (
                      <form action={choisirPourLAccueilAdmin.bind(null, l.projet, true)}>
                        <button type="submit" className="btn btn--petit" disabled={!l.langue || surLAccueil(l.langue) >= 2} title={!l.langue ? "L’accueil n’existe pas dans cette langue" : surLAccueil(l.langue) >= 2 ? "Deux livres de cette langue sont déjà sur l’accueil" : undefined}>
                          Mettre sur l’accueil
                        </button>
                      </form>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            {LANGUES.filter((x) => surLAccueil(x) === 2).map((x) => (
              <form key={x} action={echangerLesLivresAdmin.bind(null, x)} className={styles.ligne}>
                <button type="submit" className="btn btn--petit">
                  Échanger leur place{plusieursLangues ? ` (${NOMS_DES_LANGUES[x]})` : ""}
                </button>
              </form>
            ))}
          </>
        )}
      </section>

      <section className={styles.bloc} aria-labelledby="adm-partage">
        <h2 id="adm-partage">Un livre signalé</h2>
        <form action={chercherLePartage} className={styles.ligne}>
          <label className={`${styles.champ} ${styles.large}`}>
            <span>Lien de lecture</span>
            <input name="lien" type="text" className="pchamp" placeholder="https://iletaituneclasse.com/lire/…" defaultValue={demande.partage && demande.partage !== "introuvable" ? demande.partage : ""} required />
          </label>
          <button type="submit" className="btn">
            Chercher
          </button>
        </form>
        {demande.partage === "introuvable" ? <p className={styles.note}>Aucun livre partagé derrière ce lien.</p> : null}
        {signale ? (
          <div className={styles.trouve}>
            <p>
              <strong>« {signale.titre} »</strong> · {signale.courriel ?? "compte sans adresse"} ·{" "}
              <a href={`/lire/${signale.code}`} target="_blank" rel="noreferrer">
                Lire
              </a>
            </p>
            <form action={retirerPartage.bind(null, signale.projetId, "/admin")}>
              <button type="submit" className="btn btn--danger btn--petit">
                Retirer ce partage
              </button>
            </form>
          </div>
        ) : null}
      </section>

      <section className={styles.bloc} aria-labelledby="adm-comptes">
        <h2 id="adm-comptes">Comptes</h2>
        <div className={styles.table}>
          <table>
            <thead>
              <tr>
                <th scope="col">Adresse</th>
                <th scope="col">Inscription</th>
                <th scope="col">Dernière connexion</th>
                <th scope="col" className={styles.nb}>
                  Étoiles
                </th>
                <th scope="col" className={styles.nb}>
                  Projets
                </th>
                <th scope="col" className={styles.nb}>
                  Pass
                </th>
              </tr>
            </thead>
            <tbody>
              {t.comptes.map((c) => (
                <tr key={c.id}>
                  <th scope="row">
                    <Link href={`/admin/compte/${c.id}`}>{c.courriel}</Link>
                    {c.createur ? <span className={styles.marque}>vous</span> : null}
                    {!c.confirme ? <span className={styles.marque}>non confirmé</span> : null}
                  </th>
                  <td>{jour(c.inscritLe)}</td>
                  <td>{jour(c.connecteLe)}</td>
                  <td className={styles.nb}>{c.createur ? "—" : `${c.etoiles} ✦`}</td>
                  <td className={styles.nb}>{c.projets}</td>
                  <td className={styles.nb}>{c.pass}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
