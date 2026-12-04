/** L'offre, le pass du livre, la recharge d'étoiles et le paiement (F14-AC13 à AC20, AC38, AC44). */
export const etoiles = {
  plusTard: "Plus tard",
  stripe: "Paiement par Stripe · facture par courriel",
  /** {solde} est un nombre écrit tel quel */
  solde: "Votre solde : <strong>{solde} ✦</strong>",
  facture: "La facture vous arrive par courriel.",
  /** Les refus d'un achat (`acheterLePass`, `acheterUneRecharge`) */
  paiement: {
    ferme: "Les achats ne sont pas ouverts.",
    pasOuvert: "Le paiement n’a pas pu s’ouvrir. Réessayez dans un moment.",
    projetInconnu: "Projet inconnu.",
    dejaPass: "Ce livre a déjà son pass.",
    pasDansCePays: "Les étoiles ne se vendent pas encore dans votre pays.",
    /** Ce qui part chez Stripe : la case de renonciation, le libellé et la ligne de chaque achat */
    renonciation: "Je demande l’accès immédiat et renonce à mon droit de rétractation.",
    pass: "Pass du livre « {titre} »",
    passDetail: "Scènes et images sans limite pour ce livre, et {n} étoiles ✦ pour les aides IA. Payé une fois.",
    recharge: "Recharge de {n} étoiles pour les aides IA",
    rechargeDetail: "{n} étoiles ✦ ajoutées à votre compte, pour les aides IA de tous vos projets.",
  },
  /** Le pays de l'acheteur, demandé avant la page de paiement (F16-AC30) */
  pays: {
    titre: "Dans quel pays habitez-vous ?",
    libelle: "Votre pays",
    choisir: "Choisissez votre pays",
    continuer: "Continuer vers le paiement",
    pourquoi: "Les taxes dépendent de votre pays.",
    marchand: "Vente par Link, un service de Stripe, qui se charge des taxes de votre pays. Le prix peut s’afficher dans votre monnaie.",
    refus: "Les étoiles ne se vendent pas encore dans ce pays.",
    /** Le pass, là où il ne se vend pas : le livre passe sans limite, sans rien payer (F14-AC79) */
    refusPass: "Le pass ne se vend pas encore dans ce pays. Ce livre reste sans limite, sans rien payer.",
    sansPayer: "Continuer sans payer",
  },
  /** Le pass d'un livre, son étiquette et son dialogue (`OffreDuPass`) */
  pass: {
    nom: "Pass du livre",
    /** Le titre du livre, entre guillemets */
    titre: "« {titre} »",
    scenes: "Scènes sans limite",
    images: "Images sans limite",
    /** {n} est un nombre d'étoiles, toujours plus de zéro */
    etoiles: "{n} étoiles ✦ pour les aides IA",
    /** {date} est déjà écrite : « 20 octobre 2026 » */
    recuLe: "Reçu le {date}",
    /** {prix} est déjà écrit : « 20 € » */
    prix: "<strong>{prix}</strong> une fois, pour ce livre",
    acheter: "Acheter le pass",
    acheterPour: "Acheter le pass · {prix}",
    neComptePas: "Les scènes de la corbeille ne comptent pas, ni les images de repérage et les portraits.",
  },
  /** Le pass dans les réglages du projet (`LivreGratuit`) */
  livre: {
    recuLe: "Reçu le {date} : scènes et images sans limite pour ce livre.",
    recu: "Reçu : scènes et images sans limite pour ce livre.",
    question: "Que donne le pass ?",
    reponse: "Payé une fois, pour ce livre : scènes et images sans limite.",
    reponseEtoiles: "Payé une fois, pour ce livre : scènes et images sans limite, et {n} étoiles ✦ pour les aides IA.",
    scenes: "<strong>{n}</strong> {n, plural, one {scène} other {scènes}} sur {max}",
    images: "<strong>{n}</strong> {n, plural, one {image} other {images}} sur {max}",
  },
  /** Le dialogue d'une limite atteinte, ou de l'offre ouverte avant toute limite */
  limite: {
    titreScenes: "Ce livre a atteint ses {n} scènes gratuites",
    titreImages: "Ce livre a atteint ses {n} images gratuites",
    titreGratuit: "Ce livre est gratuit jusqu’à {scenes} scènes et {images} images",
    scene: "La scène n’a pas été ajoutée. Tout le reste continue : écrire, faire le PDF, partager.",
    image: "L’image n’a pas été posée. Tout le reste continue : écrire, faire le PDF, partager.",
    rappel: "Tout le reste continue : écrire, faire le PDF, partager.",
    avant: "Le pass les lève pour toujours, quand vous voulez. Le PDF et le partage restent gratuits.",
    question: "Qu’est-ce qui compte ?",
    jaugeScenes: "Scènes",
    jaugeImages: "Images",
  },
  /** Au retour du pass payé (`MerciDuPass`) */
  merciPass: {
    titre: "Merci ! Votre livre a son pass",
    continuer: "Continuer l’écriture",
    usage: "Les étoiles paient les aides IA : correction, idées, images. Chacune en use quelques-unes ; le solde se lit dans « Mon compte ».",
    facture: "La facture vous arrive par courriel. Belle écriture !",
  },
  /** Plus d'étoiles, une aide demandée (`PlusDEtoiles`) */
  recharge: {
    titre: "Vous n’avez plus d’étoiles",
    /** {prix} est déjà écrit : « 5 € » */
    recharger: "Recharger · {prix}",
    rien: "Aucune aide n’est partie. Tout le reste continue : écrire, faire le PDF, partager.",
    nom: "Recharge",
    pourQuoi: "pour les aides IA de tous vos projets",
    prix: "<strong>{prix}</strong> une fois",
  },
  /** Au retour d'une recharge payée (`MerciDeLaRecharge`) */
  merciRecharge: {
    titre: "Merci ! Vos étoiles sont arrivées",
    continuer: "Continuer",
    usage: "Pour les aides IA de tous vos projets : correction, idées, images.",
  },
  /** La page de remerciement, tant que Stripe n'a pas confirmé */
  merci: {
    titrePage: "Paiement",
    titre: "Paiement reçu",
    aide: "Stripe confirme le paiement : cela prend quelques secondes.",
    attente: "Cette page se met à jour toute seule.",
  },
  /** La page de paiement simulée, pour les essais seulement */
  simulation: {
    titre: "Paiement simulé",
    marchand: "Vendu par Link, taxes comprises.",
    aide: "Essais seulement : aucune carte n'est débitée.",
    carteRefusee: "Carte refusée",
    cocher: "Cochez la case pour payer.",
    refusee: "Votre carte a été refusée.",
    payer: "Payer",
    retour: "Retour",
  },
};
