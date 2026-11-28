import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Icone } from "@/composants/Icone";
import { libelleAnnee } from "@/domaine/annee";
import { nomPourEleves, trier } from "@/domaine/eleves";
import { exigerEnseignant, nomPourLesEleves } from "@/serveur/adulte";
import { adresseDeLaClasse } from "@/serveur/langues";
import { classeDe } from "@/serveur/lectures";
import { CATALOGUES } from "@/langues/catalogues";
import { voirCodes, voirMotDePasse } from "../../actions";
import { Imprimer } from "./Imprimer";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("affiche.page"))("titre") };
}

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ quoi?: string; qui?: string }> };

/**
 * Étiquettes des élèves et affiche de la classe (F06-AC67, AC69, AC70). Cette page
 * montre les codes et le mot de passe : on n'y vient que pour imprimer.
 */
export default async function PageImprimer({ params, searchParams }: Props) {
  const enseignant = await exigerEnseignant();
  const [{ id }, { quoi, qui }] = await Promise.all([params, searchParams]);
  const classe = await classeDe(enseignant, id);
  if (!classe) notFound();
  // Une classe passée garde « Lire » : ses étiquettes et son affiche s'impriment encore (F01-AC26, 27 novembre 2026)

  const [codes, motDePasse, entetes, t] = await Promise.all([voirCodes(classe.id), voirMotDePasse(classe.id), headers(), getTranslations("affiche.page")]);
  if (!codes.ok || !motDePasse.ok) notFound();
  const eleves = trier(classe.eleves).map((e) => ({
    id: e.id,
    prenom: e.prenom,
    nom: e.nom,
    couleur: e.couleur,
    affiche: nomPourEleves(e, classe.eleves),
    code: codes.codes[e.id] ?? "",
  }));

  return (
    <div className="page">
      <nav className="fil hors-impression">
        <Link href={`/classes/${classe.id}`}>
          <Icone nom="fleche-g" />
          {t("retour", { nom: classe.nom })}
        </Link>
      </nav>
      <header className="entete hors-impression">
        <div>
          <h1>{t("titre")}</h1>
          <p>
            {classe.nom} · {libelleAnnee(classe.anneeDebut, classe.anneeCivile)}
          </p>
        </div>
      </header>
      <Imprimer
        classe={{ nom: classe.nom, identifiant: classe.identifiant, motDePasse: motDePasse.motDePasse }}
        adresse={adresseDeLaClasse(classe.langue, entetes.get("host"))}
        enseignant={enseignant.nomAffiche}
        pourLesEleves={nomPourLesEleves(enseignant.nomAffiche, classe.langue)}
        // Ce qui s'imprime, dans la langue de la classe (F16-AC04)
        feuilles={CATALOGUES[classe.langue].affiche.feuilles}
        langueDeLaClasse={classe.langue}
        fuseauDeLaClasse={classe.fuseau}
        papier={enseignant.papier}
        eleves={eleves}
        departQuoi={quoi === "affiche" ? "affiche" : "etiquettes"}
        departQui={eleves.some((e) => e.id === qui) ? (qui as string) : ""}
      />
    </div>
  );
}
