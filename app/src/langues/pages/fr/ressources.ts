/**
 * La page « Ressources » (F14, « Page « Ressources » » ; F16, lot 9) : ses textes, ceux de ses documents et de leurs
 * boutons. Les documents, leurs fichiers et leur ordre sont dans `domaine/ressources.ts`.
 */
export const ressources = {
  /**
   * Titre d'onglet, grand titre et description, celle-ci sous 160 signes (Bing, 20 novembre 2026) (F14, « Titre et niveaux ») : le grand titre dit qu'on est sur les
   * ressources, et la page ne borne pas les niveaux (revus par le porteur le 20 novembre 2026).
   */
  titre: "Production d’écrit et projet d’écriture\u00a0: le livre-jeu en classe",
  grandTitre: "Ressources pour un projet d’écriture en classe",
  description:
    "Leçons, fiches de recherche, affiches et lettre aux familles à imprimer pour un projet d’écriture de livre dont vous êtes le héros en classe. Gratuit.",
  chapeau:
    "Les leçons, les fiches et les affiches d’un projet de production d’écrit\u00a0: la classe découvre le livre dont vous êtes le héros, puis écrit le sien. Les documents sont à imprimer et servent aussi aux classes qui n’utilisent pas Il était une classe.",
  /** La ligne d'usage : `avant`, le lien de la licence, `apres`, la date, `fin` */
  usage: {
    avant: "Libres de photocopier et de partager pour la classe, sans les vendre, en citant Il était une classe (licence ",
    licence: "https://creativecommons.org/licenses/by-nc/4.0/deed.fr",
    apres: "). Mis à jour le ",
    fin: ".",
  },
  altDragon: "Bouquin, le dragon du site, déroule un parchemin où un chemin mène à un livre",
  sommaire: "Sommaire",
  surCettePage: "Sur cette page",
  /** Sur téléphone, à côté de « Sommaire » : le temps qu'on lit */
  tempsEnCours: (n: number) => `· temps ${n}`,
  /** Sous la vignette, quand elle ne montre pas la version du premier bouton */
  apercu: (version: string) => `Aperçu\u00a0: ${version}`,
  premierePage: (titre: string) => `Première page : ${titre}`,
  telecharger: (titre: string) => `Télécharger « ${titre} »`,
  /** Après le nom d'un bouton, pour les lecteurs d'écran ; puis celui d'un lien ordinaire */
  nouvelOnglet: " (PDF, nouvel onglet)",
  nouvelOngletLien: " (nouvel onglet)",
  /** Le papier d'un bouton, dans une langue dont les documents se tirent aussi en Letter (F16.4) ; vide si un seul papier */
  papiers: { a4: "", letter: "" },
  avecLOutil: "Avec Il était une classe",
  lireLeLivre: "Lire le livre en ligne",
  /** Les boutons : une feuille par version, celle de l'élève d'abord */
  versions: {
    ouvrir: "Ouvrir le PDF",
    lettre: "Lettre et autorisation",
    coupon: "Coupon seul",
    fiche: "Fiche de l’élève",
    corrige: "Corrigé",
    exemples: "Exemples de réponses",
    aCompleter: "Version à compléter",
    complete: "Version complète",
    vierge: "Feuille vierge",
    exempleRempli: "Exemple rempli",
    obstacle: "Feuille «\u00a0Un obstacle\u00a0»",
    /** Anglais seulement : le document des programmes a une feuille par pays (F16-AC33) */
    angleterre: "",
    etatsUnis: "",
  },
  temps: {
    "mener-le-projet": { titre: "Pour mener le projet", phrase: "Deux documents pour l’enseignant, du premier jour au livre imprimé." },
    "decouvrir-le-genre": {
      titre: "Découvrir le genre",
      phrase: "La lettre aux familles part dès le début. Puis on lit des livres-jeux, on cherche comment ils marchent avec la feuille de recherche du livre lu, et une leçon range ce qu’on a trouvé.",
    },
    "preparer-l-histoire": { titre: "Préparer l’histoire", phrase: "La classe invente ensemble l’univers et le héros\u00a0; chaque élève prépare ensuite son chapitre." },
    "ecrire-et-relire": { titre: "Écrire et relire", phrase: "Chacun écrit ses scènes, les relit et les reprend, puis teste les chemins, à son rythme." },
    "fabriquer-et-faire-vivre": { titre: "Fabriquer le livre et le faire vivre", phrase: "On met le livre en page, on l’imprime, on le lit en ligne et on le fait lire, à sa classe ou à une autre." },
  },
  /** Au temps 4, le renvoi vers la partie du guide sur la fabrication */
  renvoi: { avant: "Le guide explique comment ", lien: "illustrer, imprimer et partager le livre", apres: "." },
  documents: {
    "deroule-du-projet": { titre: "Le déroulé du projet", phrase: "Les quatre temps et les quatorze étapes du projet, avec ce qui sert à chacune.", format: "A4 recto verso" },
    programmes: {
      titre: "Le livre-jeu et les programmes",
      phrase: "Ce que le projet fait travailler, en regard des programmes de français des cycles 2 et 3, cités mot pour mot.",
      format: "A4 recto verso\u00a0: cycle 3 au recto, cycle 2 au verso",
    },
    "lettre-aux-familles": { titre: "Lettre aux familles", phrase: "Au début du projet, la lettre qui le présente aux familles, avec le coupon d’autorisation en bas.", format: "A4, une page\u00a0; coupon seul, trois par feuille" },
    "recherche-bouquin": {
      titre: "Recherche sur «\u00a0Bouquin mène l’enquête\u00a0»",
      phrase: "Si la classe lit ce livre d’exemple, en ligne sur le site, l’élève le joue, puis cherche comment il est construit\u00a0: choix, indices, hasard, fins.",
      format: "4 pages A4",
    },
    "recherche-passeurs": { titre: "Recherche sur «\u00a0Les passeurs de brume\u00a0»", phrase: "La même recherche pour cet autre livre d’exemple, plus long, raconté au passé.", format: "4 pages A4" },
    "recherche-livre-jeu": {
      titre: "Recherche pour tout livre-jeu",
      phrase: "La même recherche pour tout autre livre dont vous êtes le héros, de la classe, de l’école ou de la bibliothèque du site.",
      format: "4 pages A4",
    },
    "lecon-1-livre-jeu": { titre: "Leçon 1 · Le livre dont tu es le héros", phrase: "Les scènes numérotées, les chemins et les fins, les règles du jeu, qui raconte et à quel temps.", format: "3 pages A4" },
    "lecon-2-choix": { titre: "Leçon 2 · Les choix", phrase: "Inventer des choix qui font réfléchir le lecteur, sans dévoiler la suite.", format: "3 pages A4" },
    "mon-chapitre": { titre: "Mon chapitre", phrase: "L’élève prépare ce qui arrive au héros dans son chapitre, ses obstacles et ce qu’il peut gagner ou perdre.", format: "Feuilles A4 recto verso" },
    "lecon-3-scene": { titre: "Leçon 3 · Écrire une scène", phrase: "Les quatre moments d’une scène à choix, développer, rester fidèle au livre, glisser un indice, se relire.", format: "3 pages A4" },
    affiches: { titre: "Quatre affiches pour la classe", phrase: "Une scène de livre-jeu, les chemins, inventer des choix, écrire sa scène\u00a0: les leçons en grand, lisibles de loin.", format: "4 affiches A4, à agrandir en A3" },
    "sur-le-site": { titre: "J’écris sur le site", phrase: "Pour l’élève\u00a0: entrer dans la classe, trouver sa scène, l’écrire, la remettre, la reprendre et tester son chapitre.", format: "A4 recto verso, avec les écrans du site" },
    "bon-de-precommande": { titre: "Bon de précommande", phrase: "Quand le livre est prêt et son prix connu\u00a0: les familles le commandent si elles le souhaitent, l’achat restant facultatif.", format: "A5, deux par feuille A4 posée en largeur" },
  },
  /**
   * Dans une langue où les livres d'exemple n'existent pas encore (lot 11), la phrase de la recherche générale, qui n'est
   * alors « la même » qu'aucune autre, et celle du temps 1 ; vides en français
   */
  sansLivres: { tempsDecouvrir: "", rechercheGenerale: "" },
  /** L'encart « Les programmes » (F14-AC58) : les citations, mot pour mot, restent dans le PDF */
  programmes: {
    titre: "Les programmes, en bref",
    texte:
      "Au cycle 3, des écrits longs et collaboratifs, améliorés à partir des pistes de l’enseignant et des pairs. Au cycle 2, la lecture de livres-jeux en classe, puis une écriture d’abord collective, ensuite personnelle. Le détail, cité mot pour mot, est dans la feuille ci-dessus.",
    textes: "Cycle 2\u00a0: arrêté du 22 octobre 2024, Bulletin officiel n° 41 du 31 octobre 2024. Cycle 3\u00a0: arrêté du 10 avril 2025, Bulletin officiel n° 16 du 17 avril 2025.",
  },
  /** La feuille de fin */
  fin: {
    titre: "Et pour écrire le livre\u00a0?",
    texte:
      "Avec Il était une classe, chaque élève écrit ses scènes sur l’ordinateur, l’enseignant les relit et les relie, et le livre se met en page pour l’impression et la lecture en ligne.",
    compte: "Créer un compte",
    guide: "Lire le guide",
    altDragon: "Bouquin endormi sur un livre",
  },
};
