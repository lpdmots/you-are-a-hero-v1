/**
 * La page pour les professeurs de langue (F16.8 ; F16, lot 8, 29 novembre 2026) : écrire un livre-jeu dans la langue
 * qu'on enseigne. Comme la page de l'auteur seul, jamais mise en avant : un lien au pied et un sous sa question de l'« Aide ».
 * Rien à la première personne : le porteur enseigne en élémentaire.
 */
export const professeurs = {
  titre: "Écrire un livre-jeu en anglais avec sa classe",
  grandTitre: "Écrire un livre-jeu en anglais avec sa classe",
  description: "Vos élèves écrivent un livre dont vous êtes le héros en anglais, en allemand, en espagnol ou en italien. Écrans en français, livre dans la langue. Gratuit.",
  chapeau: "Ou en allemand, en espagnol, en italien : le livre s’écrit dans la langue que vous enseignez, les écrans restent en français.",
  /** Au pied des pages publiques */
  lien: "Écrire en langue étrangère",
  creerUnCompte: "Créer un compte",
  /** Le même passage en quatre langues, sous le titre */
  specimens: "Le même passage, en quatre langues",
  pourquoi: {
    titre: "Une forme faite pour une langue qu’on apprend",
    points: [
      { nom: "Des textes courts", phrase: "Un passage tient en quelques phrases : un débutant en écrit un entier, et il compte dans le livre." },
      { nom: "Des tournures qui reviennent", phrase: "La condition, le présent et l’impératif reviennent à chaque choix, jusqu’à devenir naturels." },
      { nom: "Une vraie raison de relire", phrase: "Pour essayer tous les chemins, on relit les passages des autres, plusieurs fois, sans qu’on le demande." },
      { nom: "Chacun à son niveau", phrase: "Une rencontre de trois lignes ou un chapitre entier : les scènes n’ont pas besoin de la même longueur." },
    ],
  },
  outil: {
    titre: "Ce que fait l’application",
    points: [
      { nom: "La langue du livre", phrase: "Elle se choisit en créant le projet. Les renvois, la feuille d’aventure et la fin s’écrivent dans cette langue, et le PDF suit sa typographie." },
      { nom: "Les écrans de la classe", phrase: "Ils gardent la langue de vos élèves : un débutant sait toujours où cliquer." },
      { nom: "La relecture", phrase: "Vous relisez chaque scène, laissez une remarque, faites reprendre ou validez. Vous voyez où en est chacun." },
      { nom: "L’IA, si vous le voulez", phrase: "Pour vous seul : elle formule une consigne ou corrige une scène dans la langue du livre. Vos élèves n’y ont pas accès." },
    ],
    /** Les huit langues du livre */
    langues: "Huit langues pour le livre : français, anglais, allemand, espagnol, italien, portugais, néerlandais et polonais.",
  },
  niveaux: {
    titre: "Selon le niveau",
    lignes: [
      { niveau: "A1", titre: "Un livre court, écrit ensemble", phrase: "Une situation en une ou deux phrases, deux choix, un lexique fixé d’avance : les lieux, les objets, les animaux." },
      { niveau: "A2", titre: "Chacun ses scènes", phrase: "Décrire un lieu, écrire un dialogue bref, proposer deux ou trois choix au présent." },
      { niveau: "B1", titre: "Un chapitre par groupe", phrase: "Raconter au passé, glisser des indices, imaginer les conséquences de chaque choix." },
    ],
  },
  deroule: {
    titre: "Un projet, pas à pas",
    etapes: [
      { titre: "Jouer", phrase: "Un livre-jeu court lu à voix haute, dans la langue : la classe vote à chaque choix." },
      { titre: "Préparer", phrase: "Le monde, le héros, l’enjeu, et le lexique de l’histoire, affiché pendant tout le projet." },
      { titre: "Écrire", phrase: "Chacun ses scènes, sur papier puis à l’écran ; vous relisez, il reprend." },
      { titre: "Faire lire", phrase: "Le livre s’imprime, et un lien l’ouvre à une autre classe ou à vos correspondants, sans compte." },
    ],
  },
  commencer: {
    titre: "Pour commencer",
    texte: "En créant le projet, choisissez la langue du livre. Le reste se passe comme pour un livre en français.",
    /** `lien` mène au guide */
    guide: { avant: "La méthode, question par question, est dans ", lien: "le guide", apres: "." },
  },
  fin: { titre: "À vos élèves d’écrire", aide: "Voir l’aide", bibliotheque: "Feuilleter la bibliothèque" },
};
