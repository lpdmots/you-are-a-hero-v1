import type { Metadata } from "next";
import { limitesDuProjet } from "@/serveur/offre";
import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { formaterDate, heureEnMots, jourCourt } from "@/langues/formats";
import { langueOuSource, type Langue } from "@/langues/langues";
import { MessageAuChargement } from "@/composants/MessageAuChargement";
import { MerciDuPass } from "@/composants/OffreDuPass";
import { offreActuelle } from "@/serveur/offre";
import { estOnglet, ongletsDe, type Onglet } from "@/domaine/projets";
import { referenceScene } from "@/domaine/recit";
import { avertissementsAcceptes, conditionsDuLivre, estEtapeLivre, etatChemins, etatRelire, type EtapeLivre, type MarqueEtape, type RaisonDeRefus } from "@/domaine/livre";
import { filtresDepuis } from "@/domaine/suivi";
import { exigerEnseignant } from "@/serveur/adulte";
import { textesGardesDuProjet } from "@/serveur/copie";
import { etatDuLivre } from "@/serveur/controles";
import { encouragementsDuProjet } from "@/serveur/encouragements";
import { projetDe } from "@/serveur/lectures";
import { elevesDeLaClasse, planDe, preparationDe } from "@/serveur/recit";
import { EnteteProjet } from "../_commun/EnteteProjet";
import { Plan } from "../_plan/Plan";
import { Suivi } from "../_suivi/Suivi";
import { PagePreparation } from "../_preparation/Preparation";
import { estEtapePreparation, etapeDOuverture, etapesDe } from "@/domaine/preparation";
import { Livre } from "../_livre/Livre";
import { afficherChemins, afficherRelire, rappelDe } from "../_livre/points";
import { instantaneDuLivre } from "@/serveur/livre/livre";
import { etatDeLOrdre, ordreDuContenu } from "@/serveur/livre/ordre";
import { contenuDuLivre } from "@/serveur/livre/contenu";
import { nomPourEleves } from "@/domaine/eleves";
import { pdfDuProjet } from "@/serveur/livre/pdf";
import { aDesClassesEnCours, partageDuProjet, versionsDe } from "@/serveur/partage";
import { couvertureDuProjet } from "@/serveur/images-creees";
import { publicationDuProjet, type PublicationLue } from "@/serveur/publication";
import type { PublicationAffichee } from "../_livre/Partager";
import { NOMS_COMME_LE_LIVRE } from "@/domaine/partage";
import { adresseDepuisTitre } from "@/domaine/bibliotheque";
import { pagePubliquePour, siteDeLAdulte } from "@/serveur/langues";
import { codeAffiche, etatDuPartage, sortieAJour } from "@/domaine/partage";
import styles from "./projet.module.css";

// La relecture d'un livre proposé à la bibliothèque part après la réponse de « Proposer » (F15) : un livre entier se relit en plus d'une minute
export const maxDuration = 300;

type Props = { params: Promise<{ id: string; onglet: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, onglet } = await params;
  const projet = await projetDe(await exigerEnseignant(), id);
  const [t, tm] = await Promise.all([getTranslations("projet"), getTranslations("metier")]);
  return { title: projet && estOnglet(onglet) ? t("titreDeLOnglet", { onglet: tm(`onglets.${onglet}`), titre: projet.titre }) : t("titreParDefaut") };
}

// Ce que cet onglet deviendra, et à quelle étape du plan de réalisation.
const A_VENIR: Partial<Record<Onglet, string>> = {};

export default async function PageProjet({ params, searchParams }: Props) {
  const { id, onglet } = await params;
  const { message } = (await searchParams) as { message?: string };
  const enseignant = await exigerEnseignant();
  const projet = await projetDe(enseignant, id);
  if (!projet || !estOnglet(onglet) || !ongletsDe().includes(onglet)) notFound();
  const deClasse = projet.organisation === "classe";
  const aChoix = projet.recit === "choix";
  const [t, tm, langue] = await Promise.all([getTranslations("projet"), getTranslations("metier"), getLocale().then(langueOuSource)]);
  // « 6 octobre, 10 h 42 » : le moment d'une version, dans la langue de la page (`etatEnMots` du serveur, sans « état du »)
  const moment = (iso: string) => t("moment", { jour: jourCourt(langue, iso, enseignant.fuseau), heure: heureEnMots(langue, iso, enseignant.fuseau) });

  let contenu;
  if (onglet === "plan") {
    const [plan, eleves, magasin, preparation, limites] = await Promise.all([
      planDe(enseignant, projet.id), elevesDeLaClasse(enseignant, projet.classe?.id ?? null), cookies(), preparationDe(enseignant, projet.id),
      limitesDuProjet(enseignant.supabase, projet.id),
    ]);
    contenu = (
      <Plan
        orientation={preparation?.orientations.etapes ?? ""}
        projet={{
          id: projet.id, titre: projet.titre, deClasse, aChoix, classe: projet.classe ? { id: projet.classe.id, nom: projet.classe.nom } : null,
          scenesGratuites: limites?.limite ? limites.scenesGratuites : null,
        }}
        plan={plan}
        eleves={eleves}
        aideMasquee={enseignant.aidesMasquees.includes("plan")}
        aideVue={magasin.get("aide-plan")?.value === "vue"}
      />
    );
  } else if (onglet === "preparation") {
    // Les élèves de la classe : supprimer une partie écrite le dit avant, comme dans « Parties et chapitres » (F03-AC13)
    const [preparation, plan, eleves, magasin, demande] = await Promise.all([
      preparationDe(enseignant, projet.id), planDe(enseignant, projet.id), elevesDeLaClasse(enseignant, projet.classe?.id ?? null), cookies(), searchParams,
    ]);
    if (!preparation) notFound();
    // L'étape demandée, sinon la première étape de l'histoire sans texte retenu (F02, 17 octobre 2026)
    const etape = estEtapePreparation(demande.etape) && etapesDe(projet.recit).includes(demande.etape) ? demande.etape : etapeDOuverture(preparation, plan.parties.length);
    contenu = (
      <PagePreparation
        projet={{ id: projet.id, titre: projet.titre, organisation: projet.organisation, recit: projet.recit, langue: projet.langue, herosAbsent: projet.herosAbsent }}
        preparation={preparation}
        plan={plan}
        eleves={eleves}
        etape={etape}
        onglet={typeof demande.heros === "string" ? demande.heros : null}
        aideMasquee={enseignant.aidesMasquees.includes("preparation")}
        aideVue={magasin.get("aide-preparation")?.value === "vue"}
      />
    );
  } else if (onglet === "suivi") {
    const [plan, eleves, gardes, magasin, demande, encouragements] = await Promise.all([
      planDe(enseignant, projet.id), elevesDeLaClasse(enseignant, projet.classe?.id ?? null), textesGardesDuProjet(enseignant, projet.id), cookies(), searchParams,
      // Un projet personnel n'a ni encouragements ni classement (F07.5)
      deClasse ? encouragementsDuProjet(enseignant, projet.id) : undefined,
    ]);
    contenu = (
      <Suivi
        projet={{ id: projet.id, deClasse }}
        plan={plan}
        eleves={eleves}
        gardes={gardes}
        encouragements={encouragements}
        filtres={filtresDepuis(demande)}
        vue={demande.vue === "eleves" ? "eleves" : "scenes"}
        aideMasquee={enseignant.aidesMasquees.includes("suivi")}
        aideVue={magasin.get("aide-suivi")?.value === "vue"}
        direct={demande.direct === "1"}
        revenu={demande.revenu === "1"}
      />
    );
  } else if (onglet === "livre") {
    const [livre, plan, magasin, demande, pdf, instantane] = await Promise.all([
      etatDuLivre(enseignant, projet.id), planDe(enseignant, projet.id), cookies(), searchParams, pdfDuProjet(enseignant, projet.id), instantaneDuLivre(enseignant, projet.id),
    ]);
    if (!livre || !instantane) notFound();
    const travail = pdf.find((x) => x.sorte === "travail");
    const acceptes = avertissementsAcceptes(livre.problemes, livre.acceptations, livre.changements);
    const chemins = aChoix ? etatChemins(livre.problemes, acceptes, livre.cheminsVerifies) : null;
    const relire = etatRelire(livre.problemes, acceptes, livre.livreRelu);
    // « Mettre en page » s'ouvre quand les deux premières étapes sont terminées, déclarations comprises, puis ne se referme plus (F11.6)
    const pageOuverte = livre.miseEnPageOuverte || (relire.terminee && (chemins?.terminee ?? true));
    if (pageOuverte && !livre.miseEnPageOuverte) await enseignant.supabase.from("projets").update({ mise_en_page_ouverte_le: new Date().toISOString() }).eq("id", projet.id);
    // « Mettre en page » est cochée par sa déclaration ; « Imprimer et partager » s'ouvre à la
    // première, ne se referme plus, et dit « il reste à faire » si une étape d'avant le dit (F11-AC62, AC77)
    const sortieOuverte = livre.imprimerOuvert || livre.miseEnPageConvient;
    const avantTermine = relire.terminee && (chemins?.terminee ?? true);
    // L'ordre des passages et son doute (F11.6) : seulement une fois « Mettre en page » ouverte
    const ordre = aChoix && pageOuverte ? await etatDeLOrdre(enseignant, projet.id, instantane.empreinte) : null;
    const douteOrdre = Boolean(ordre?.doute);
    // La règle unique du PDF définitif (F11.2) ; l'étape d'arrivée est cochée quand il est à jour
    const tLivre = await getTranslations("livre");
    // Les raisons du refus, dans la langue de l'écran ; le français est celui du domaine
    const enMotsDuLivre = (r: RaisonDeRefus): RaisonDeRefus => ({ ...r, texte: r.morceaux.map((m) => tLivre(`raisons.${m.cle}`, { n: m.n ?? 0 })).join(tLivre("raisons.joindre")) });
    const conditions = conditionsDuLivre(livre.problemes, { aChoix, convient: livre.miseEnPageConvient, doute: douteOrdre, imprimerOuvert: sortieOuverte });
    const definitifs = pdf.filter((x) => x.sorte === "definitif");
    const aJour = conditions.pdf.possible && definitifs[0]?.empreinte === instantane.empreinte;
    // La version partagée (F12.1) : comparée à ce que le lecteur verrait aujourd'hui, et au dernier PDF définitif
    const [partage, classesEnCours, publication, couverture] = sortieOuverte
      ? await Promise.all([partageDuProjet(enseignant, projet.id), aDesClassesEnCours(enseignant), publicationDuProjet(enseignant, projet.id), couvertureDuProjet(enseignant, projet.id)])
      : [null, false, null, null];
    const actuelle = partage ? versionsDe(instantane, partage.noms) : null;
    // La version publiée (F15) : comparée à ce que le public verrait aujourd'hui, avec les mêmes noms
    const publiable = publication?.empreinte ? (actuelle ?? versionsDe(instantane, NOMS_COMME_LE_LIVRE)).empreinte : null;
    // Le lien des familles et l'adresse en bibliothèque, sur le site de la langue de son compte (F16-AC43)
    const hote = (await headers()).get("host");
    // Une page publique ouverte d'ici : dans la langue du compte, sur son site ; un compte français garde l'adresse relative
    const pageDuCompte = (interne: string) => (enseignant.langue === "fr" ? interne : pagePubliquePour(enseignant.langue, interne, hote));
    const enBibliotheque = (adresse: string) => pagePubliquePour(enseignant.langue, `/bibliotheque/${adresse}`, hote);
    const etatPartage = etatDuPartage(partage?.version ?? null, { empreinte: actuelle?.empreinte ?? "" }, definitifs[0] ?? null);
    const marques: Record<EtapeLivre, MarqueEtape> = {
      relire: relire.marque,
      chemins: chemins?.marque ?? null,
      page: !pageOuverte ? "fermee" : douteOrdre ? "reste" : livre.miseEnPageConvient ? "coche" : null,
      // Cochée quand tout ce qui a été produit est à jour : PDF définitif, version partagée (F11-AC108)
      sortie: !sortieOuverte
        ? "fermee"
        : !avantTermine || (etatPartage.sorte === "partage" && !etatPartage.aJour)
          ? "reste"
          : sortieAJour({ existe: definitifs.length > 0, aJour }, { existe: etatPartage.sorte === "partage", aJour: etatPartage.sorte === "partage" && etatPartage.aJour }) ? "coche" : null,
    };
    const contenuLivre = await contenuDuLivre(enseignant, projet.id);
    const eleves = await elevesDeLaClasse(enseignant, projet.classe?.id ?? null);
    // L'étape demandée, sinon la dernière quittée, sinon « Relire » la première fois (F11.6)
    const valide = (x: unknown): x is EtapeLivre => estEtapeLivre(x) && (aChoix || x !== "chemins");
    const etape: EtapeLivre = valide(demande.etape) ? demande.etape : valide(livre.derniereEtape) ? livre.derniereEtape : "relire";
    const noms = Object.fromEntries(
      plan.parties.flatMap((p) => p.chapitres.flatMap((c) => c.scenes.map((s) => {
        const numero = instantane.livre.passages.find((x) => x.sceneId === s.id)?.numero;
        return [s.id, numero ? t("numeroDePassage", { numero: String(numero), reference: referenceScene(s.reference) }) : referenceScene(s.reference)];
      }))),
    );
    contenu = (
      <Livre
        projet={{ id: projet.id, aChoix, deClasse, langue: projet.langue, couverture: instantane.couverture?.id ?? null }}
        etape={etape}
        marques={marques}
        chemins={chemins ? afficherChemins(chemins, plan, projet.id) : null}
        relire={afficherRelire(relire, plan, projet.id)}
        pdfDeTravail={travail ? { id: travail.id, etat: t("etatDu", { moment: moment(travail.etatDu) }), etatDu: travail.etatDu, pages: travail.pages } : null}
        empreinte={instantane.empreinte}
        noms={noms}
        numeros={Object.fromEntries(instantane.livre.passages.flatMap((x) => (x.numero ? [[x.sceneId, x.numero]] : [])))}
        convient={livre.miseEnPageConvient}
        douteOrdre={douteOrdre}
        passages={
          aChoix && pageOuverte && contenuLivre
            ? {
                ...ordreDuContenu(contenuLivre),
                titres: Object.fromEntries(plan.parties.flatMap((p) => p.chapitres.flatMap((c) => c.scenes.map((x) => [x.id, x.titre ?? ""])))),
                nouvellesPages: plan.parties.flatMap((p) => p.chapitres.flatMap((c) => c.scenes.filter((x) => x.nouvellePage).map((x) => x.id))),
              }
            : null
        }
        imprimer={
          sortieOuverte
            ? {
                titre: projet.titre,
                couverture,
                possible: conditions.pdf.possible,
                raisons: conditions.pdf.raisons.map(enMotsDuLivre),
                rappels: conditions.rappels.map((p) => rappelDe(p, noms, (cle, valeurs) => tLivre(cle as never, valeurs as never))),
                definitifs: definitifs.map((x) => ({ id: x.id, etat: t("etatDu", { moment: moment(x.etatDu) }), etatDu: x.etatDu, pages: x.pages, taille: x.taille, aJour: x.empreinte === instantane.empreinte })),
                placeOccupee: definitifs.reduce((n, x) => n + x.taille, 0),
                voletDemande: demande.volet === "partager" ? "partager" : undefined,
                partager: {
                  deClasse,
                  papier: enseignant.papier,
                  possible: conditions.partage.possible,
                  raisons: conditions.partage.raisons.map(enMotsDuLivre),
                  classes: classesEnCours,
                  // L'adresse que le livre aurait, montrée avant de proposer ; fixée à la première publication (F15)
                  adresseEnBibliotheque: enBibliotheque(adresseDepuisTitre(projet.titre)),
                  pages: { conditions: pageDuCompte("/conditions"), information: `${pageDuCompte("/modeles/information-des-familles")}/fichier` },
                  noms: partage?.noms ?? { ligne: true, texte: null, auteurs: true },
                  livre: {
                    titreEnImage: contenuLivre?.pages.titre.forme === "image",
                    ligne: contenuLivre?.pages.titre.ligne ?? "",
                    annee: contenuLivre?.pages.titre.annee ?? "",
                    auteurs: contenuLivre?.pages.auteurs.presente ? { enImage: contenuLivre.pages.auteurs.forme === "image", nombre: contenuLivre.pages.auteurs.noms.length } : null,
                  },
                  partage: partage?.version && etatPartage.sorte === "partage"
                    ? {
                        parLien: partage.parLien,
                        auxClasses: partage.auxClasses,
                        adresse: `${siteDeLAdulte(enseignant.langue, hote)}/lire/${codeAffiche(partage.code)}`,
                        etatDu: moment(partage.version.etatDu),
                        aJour: etatPartage.aJour,
                        pdf: definitifs[0] && etatPartage.memeTexteQueLePdf !== null
                          ? { etatDu: moment(definitifs[0].etatDu), memeTexte: etatPartage.memeTexteQueLePdf }
                          : null,
                      }
                    : null,
                  publication: publicationAffichee(publication, publiable, enBibliotheque, langue, enseignant.fuseau),
                  couverture: couverture?.image ? { id: couverture.image.id } : null,
                },
              }
            : null
        }
        miseEnPage={
          pageOuverte && contenuLivre
            ? {
                titre: projet.titre, reglages: contenuLivre.reglages, pages: contenuLivre.pages,
                des: contenuLivre.preparation?.feuille?.on ? contenuLivre.preparation.feuille.des : 0,
                feuille: aChoix && contenuLivre.preparation?.feuille?.on && contenuLivre.preparation.feuille.sections.length ? contenuLivre.preparation.feuille.sections.map((x) => x.titre) : null,
                prenoms: eleves.map((x) => nomPourEleves(x, eleves)),
                aDesEnigmes: plan.liens.some((l) => l.cache),
                regles: contenuLivre.preparation?.regles ?? "",
                ordre,
                parties: aChoix
                  ? plan.parties.map((p) => {
                      const ids = new Set(p.chapitres.flatMap((c) => c.scenes.map((x) => x.id)));
                      const lesNumeros = instantane.livre.passages.filter((x) => ids.has(x.sceneId) && x.numero && !x.numeroFixe).map((x) => x.numero!);
                      return { id: p.id, titre: p.titre, avecPrecedente: p.groupeAvecPrecedente, numeros: lesNumeros.length ? ([Math.min(...lesNumeros), Math.max(...lesNumeros)] as [number, number]) : null };
                    })
                  : null,
              }
            : null
        }
        aideMasquee={{ relire: enseignant.aidesMasquees.includes("livre-relire"), chemins: enseignant.aidesMasquees.includes("livre-chemins") }}
        aideVue={magasin.get("aide-livre")?.value === "vue"}
      />
    );
  } else {
    contenu = (
      <>
        <section className={styles.aVenir} aria-labelledby="a-venir">
          <h2 id="a-venir">{tm(`onglets.${onglet as Onglet}`)}</h2>
          <p>{A_VENIR[onglet]}</p>
        </section>
      </>
    );
  }

  // Au retour du pass payé (F14-AC18) : son merci, avec l'offre et la date du pass
  const merci = message === "pass" ? await Promise.all([offreActuelle(enseignant.langue), limitesDuProjet(enseignant.supabase, projet.id)]) : null;

  return (
    <div className="page">
      {message === "cree" ? <MessageAuChargement texte={t("cree", { titre: projet.titre })} /> : null}
      {merci?.[1]?.pass ? (
        <MerciDuPass
          titre={projet.titre} offre={merci[0]} projetId={projet.id} solde={enseignant.etoiles}
          repere={{ imageId: projet.imageId, visuelChoisi: projet.visuelChoisi, visuelDefaut: projet.visuelDefaut }}
          recuLe={merci[1].passLe ?? new Date().toISOString()}
        />
      ) : null}
      {message === "cree-sans-image" ? (
        <MessageAuChargement texte={t("creeSansImage", { titre: projet.titre })} />
      ) : null}
      <EnteteProjet enseignant={enseignant} projet={projet} onglet={onglet} />
      {contenu}
    </div>
  );
}

/** Où en est le livre dans la bibliothèque, tel que « Imprimer et partager » le dit (F15, « Côté enseignant »). */
function publicationAffichee(pub: PublicationLue | null, empreinteActuelle: string | null, enBibliotheque: (adresse: string) => string, langue: Langue, fuseau: string): PublicationAffichee {
  // « 1 octobre », sans « 1er » : la date telle qu'Intl l'écrit, dans la langue de la page
  const jourEnMots = (iso: string) => formaterDate(langue, new Date(iso), { day: "numeric", month: "long" }, fuseau);
  const e = pub?.etat ?? { sorte: "aucune" as const };
  const base = { le: null, motif: null, adresse: null, miseAJour: null, aJour: true, presentation: pub?.presentation ?? "", retirePar: null };
  if (e.sorte === "aucune") return { ...base, etat: "aucune" };
  if (e.sorte === "attente") return { ...base, etat: "attente", le: jourEnMots(e.depuis) };
  if (e.sorte === "refusee") return { ...base, etat: "refusee", le: jourEnMots(e.le), motif: e.motif };
  if (e.sorte === "retiree") return { ...base, etat: "retiree", le: jourEnMots(e.le), motif: e.motif, retirePar: e.par };
  return {
    ...base,
    etat: "publiee",
    le: jourEnMots(e.le),
    adresse: enBibliotheque(e.adresse),
    aJour: !empreinteActuelle || empreinteActuelle === pub?.empreinte,
    miseAJour: e.miseAJour
      ? e.miseAJour.sorte === "attente"
        ? { sorte: "attente", le: jourEnMots(e.miseAJour.depuis), motif: null }
        : { sorte: "refusee", le: jourEnMots(e.miseAJour.le), motif: e.miseAJour.motif }
      : null,
  };
}
