/**
 * Les mots du métier que plusieurs écrans partagent (F16, lot 2) : états et tampons d'une scène, onglets d'un
 * projet, sortes de projet et de récit, catégories d'encouragement, degrés de correction, refus des aides IA.
 * Le français est mot pour mot celui de `domaine/` (un test le vérifie), que les écrans des élèves et du livre
 * lisent encore jusqu'à leurs lots.
 */
export const metier = {
  /** Un seul nom par état, partout où il se lit (F11.1), et « Texte vide » sur le tampon (F06.5) */
  etats: {
    cours: "En cours",
    reprendre: "À reprendre",
    valider: "À valider",
    valide: "Validé",
    prete: "Prête",
    vide: "Texte vide",
  },
  /** Ce que l'état change, dit là où il se choisit (`ligneEtat`) */
  lignesEtat: {
    coursVideSeul: "Le texte est encore vide.",
    coursVide: "Les élèves peuvent écrire. Le texte est encore vide.",
    coursSeul: "Le texte n’est pas fini.",
    cours: "Les élèves peuvent écrire.",
    reprendre: "Les élèves reprennent, avec votre remarque.",
    valider: "À vous de relire. Les élèves ne peuvent plus écrire.",
    valideSeul: "Le texte est fini. Reste à finir la scène.",
    valide: "L’élève a fini. À vous de finir la scène.",
    prete: "Elle entre dans le livre telle quelle.",
  },
  /** Le message qui suit un changement d'état (`messageEtat`) : {nom} est la scène, « S004 « La forêt » » */
  messagesEtat: {
    coursEleves: "{nom} est de nouveau en cours. Les élèves peuvent y écrire.",
    cours: "{nom} est de nouveau en cours.",
    validerEleves: "{nom} est à valider. Les élèves ne peuvent plus y écrire.",
    valider: "{nom} est à valider.",
    reprendre: "Reprise demandée pour {nom}.",
    valide: "{nom} est validée. Pour changer d’état : le tampon, en haut.",
    prete: "{nom} est prête pour le livre. Pour changer d’état : le tampon, en haut.",
  },
  /** Les défauts d'écriture rappelés avant « Prête » (`defautsDEcriture`) */
  defauts: {
    vide: "Le texte est vide.",
    niChoixNiFin: "Cette scène n’a ni choix ni fin.",
    choixSansDestination: "Un choix n’a pas de destination.",
  },
  onglets: {
    preparation: "Préparation",
    plan: "Parties et chapitres",
    suivi: "Suivi",
    livre: "Livre",
  },
  organisation: {
    classe: "Projet de classe",
    personnel: "Projet personnel",
  },
  recit: {
    choix: "Récit à choix",
    classique: "Récit classique",
  },
  categories: {
    effort: "Effort",
    plume: "Fine plume",
    creativite: "Créativité",
  },
  degres: {
    d1: "Orthographe",
    d2: "Orthographe et grammaire",
    d3: "Phrases plus claires",
    d4: "Style",
    d5: "D'après la consigne",
  },
  /** Les refus des aides IA (`MESSAGES_IA`, `resteDEtoiles`) ; {etoiles} est déjà écrit « 30 ✦ » */
  ia: {
    pasDeReponse: "L'aide n'a pas répondu. Le texte n'a pas changé.",
    pasDImage: "L'image n'a pas pu être créée. Rien n'a changé.",
    texteChange: "Le texte a changé depuis la demande. Redemander ?",
    etoiles: "Vous n'avez plus d'étoiles. Tout le reste fonctionne.",
    absentes: "Les aides IA ne sont pas installées sur ce site. Tout le reste fonctionne.",
    reste: "Il vous reste {etoiles}.",
    plusAucune: "Il ne vous reste plus d'étoiles.",
    reconnecter: "Connectez-vous de nouveau.",
  },
};
