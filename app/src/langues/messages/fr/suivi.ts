/**
 * Le Suivi d'un projet (F06.5, F07.5) : la vue « Scènes », la vue « Élèves », le classement des
 * encouragements, son écran d'aide et la légende des états. Les noms des états et des onglets sont ceux de
 * `metier`. {deEleve} est « de Bastien » ou « d’Alice », pour le français seul : les autres langues
 * prennent {eleve}.
 */
export const suivi = {
  /** Ce que veut dire « Qui s'en occupe », dans l'aide comme dans la bulle de la colonne */
  quiSEnOccupe: "L’élève qui a pris la scène, ou qui a remis son texte. Les élèves d’un chapitre se répartissent ses scènes. « Pas encore prise » : elle attend un élève.",
  /** La légende des états, dans l'ordre du chemin d'une scène */
  legende: {
    vide: "Rien n’est saisi. Le travail peut être sur papier.",
    coursClasse: "L’élève écrit, ou vous écrivez.",
    coursSeul: "Vous écrivez.",
    valider: "L’élève a remis son texte. <b>À vous</b> de le relire.",
    reprendre: "Vous avez demandé une reprise. <b>À l’élève</b> de retravailler.",
    valide: "Travail de l’élève terminé. <b>À vous</b> de finir la scène pour le livre.",
    prete: "Bonne pour le livre.",
  },
  /** L'écran d'aide du Suivi (F06-AC59) */
  aide: {
    ici: "Que fait-on ici ?",
    iciClasse: "On voit où en est chaque scène, et on ouvre celles qui attendent une relecture.",
    /** {etat} est le nom de l'état « À valider » */
    relire: "Relire les scènes « {etat} »",
    /** {vue} est le nom de la vue « Élèves » */
    voir: "Voir ce que fait chaque élève, dans la vue « {vue} »",
    imprimer: "Imprimer les fiches de rédaction",
    iciSeul: "On voit où en est chaque scène du livre, et celles qu’il reste à écrire ou à finir.",
    etats: "Que veulent dire les états ?",
    qui: "Qui s’occupe d’une scène ?",
    fiches: "Que sont les fiches de rédaction ?",
    fichesReponse: "Une feuille par chapitre ou par élève : les scènes à écrire ou à reprendre, sous leur référence, avec leur consigne. Les élèves écrivent sur leur cahier, puis recopient. Une scène sans consigne n’est pas imprimée.",
    bouton: "Aide",
  },
  classement: {
    titre: "Classement des encouragements",
    montrer: "Montrer le classement aux élèves",
    question: "Que voient les élèves ?",
    reponse1: "Chaque élève voit ses propres encouragements, jamais ceux d’un camarade.",
    reponse2: "Si vous montrez le classement, il voit aussi, dans « Mon travail », les trois premiers de chaque catégorie et son propre total. Jamais la suite.",
    reponse3: "Un élève sans encouragement y lit quand même les prénoms des premiers.",
    vide: "Aucun encouragement donné pour l’instant. Ils se donnent sur la page d’une scène.",
    revenir: "Revenir aux trois premiers",
    voirSuite: "Voir la suite",
    suiteGrise: "La suite, en gris, n’est montrée qu’à vous.",
  },
  /** Les états en petit, dans la vue « Élèves » : « 2 à valider » */
  mini: {
    valider: "{n} à valider",
    reprendre: "{n} à reprendre",
    cours: "{n} en cours",
    vide: "{n} texte vide",
    valide: "{n} validé",
    prete: "{n} prête",
  },
  toutSonChapitre: "Tout son chapitre",
  tousSesChapitres: "Tous ses chapitres",
  vous: "Vous",
  /** Un élève retiré de la classe ou du chapitre */
  sEnOccupait: "{eleve} s’en occupait",
  pasEncorePrise: "Pas encore prise",
  aucunEleve: "Aucun élève",
  toutAfficher: "Tout afficher",
  sansChapitreDe: "{eleve} n’a aucun chapitre. Le travail sur papier reste possible.",
  attribuer: "Attribuer un chapitre",
  /** Les filtres en cause, dans « Aucune scène pour : … » */
  vosScenes: "vos scènes",
  toutLeChapitreDe: "tout le chapitre {deEleve}",
  sansScene: "Ce projet n’a pas encore de scène.",
  aucuneScene: "Aucune scène.",
  /** {filtres} : « La lisière · Prête » */
  aucuneScenePour: "Aucune scène pour : {filtres}.",
  /** {onglet} est le nom de l'onglet « Parties et chapitres » */
  ouvrirPlan: "Ouvrir « {onglet} »",
  filtres: {
    chapitre: "Chapitre : {nom}. Changer",
    tousLesChapitres: "Tous les chapitres",
    eleve: "Élève : {eleve}. Changer",
    tousLesEleves: "Tous les élèves",
    moi: "Moi",
    etat: "État",
    parEtat: "Filtrer par état",
    toutes: "Toutes",
    etats: "Que veulent dire ces états ?",
  },
  colonnes: {
    reference: "Réf.",
    scene: "Scène",
    etat: "État",
    qui: "Qui s’en occupe",
    quiQuestion: "Que veut dire « Qui s’en occupe » ?",
    action: "Action",
  },
  chapitre: {
    eleves: "Élèves du chapitre : {noms}",
    /** Au-delà de cinq élèves : toujours plus d'un */
    nombre: "{n} élèves",
    nonAttribue: "Chapitre non attribué",
    scenes: "{n, plural, one {# scène} other {# scènes}}",
    validees: "{n, plural, one {# validée} other {# validées}}",
    pretes: "{n, plural, one {# prête} other {# prêtes}}",
    aValider: "{n} à valider",
    aReprendre: "{n} à reprendre",
  },
  sansTitre: "sans titre",
  sansConsigne: "sans consigne",
  relire: "Relire",
  ouvrir: "Ouvrir",
  /** {ref} : « S004 » */
  relireRef: "Relire {ref}",
  ouvrirRef: "Ouvrir {ref}",
  /** La vue « Élèves » */
  eleves: {
    eleve: "Élève",
    chapitres: "Chapitres",
    sEnOccupe: "S’en occupe",
    encouragements: "Encouragements",
    aRegler: "À régler",
    voirSonChapitre: "{nom} : voir les scènes de son chapitre",
    voirSesChapitres: "{nom} : voir les scènes de ses chapitres",
    voirSonChapitreN: "{nom} : voir les {n, plural, one {# scène} other {# scènes}} de son chapitre",
    voirSesChapitresN: "{nom} : voir les {n, plural, one {# scène} other {# scènes}} de ses chapitres",
    scenes: "{n, plural, one {# scène} other {# scènes}}",
    aucune: "Aucune",
    sansChapitre: "Sans chapitre",
    aucuneModifiable: "Aucune scène modifiable",
  },
  /** Depuis « Relire » du Livre : les seules scènes à finir (F11-AC78) */
  aFinir: {
    ouvrez: "Ouvrez une scène pour la finir et la déclarer prête, ou pour l’exclure du livre (menu ⋯ de la scène).",
    plusRien: "Plus de scène à finir pour le livre.",
    question: "Une scène validée est-elle finie ?",
    reponse: "Non : elle reste à finir tant qu’elle n’est pas déclarée prête pour le livre, par exemple parce que son image manque encore.",
    retour: "Retour au Livre",
  },
  sansChapitreRappel: "{n, plural, one {# élève sans chapitre} other {# élèves sans chapitre}}",
  voir: "Voir",
  vue: "Vue du suivi",
  vueScenes: "Scènes",
  vueEleves: "Élèves",
  scenesDe: "Scènes {deEleve}",
  dont: "Dont {eleve} s’occupe",
  difference: "Quelle différence entre ces deux sélections ?",
  differenceUn: "« Dont {eleve} s’occupe » : les scènes à son nom, à écrire ou à corriger. « Tout son chapitre » : toutes les scènes de son chapitre, celles de ses camarades comprises.",
  differencePlusieurs: "« Dont {eleve} s’occupe » : les scènes à son nom, à écrire ou à corriger. « Tous ses chapitres » : toutes les scènes de ses chapitres, celles de ses camarades comprises.",
  nombres: "Que comptent ces nombres ?",
  nombresReponse: "« S’en occupe » compte les scènes à son nom, à écrire ou à corriger. Ces nombres ne mesurent pas ce que l’élève a écrit. Son chapitre ouvre toutes les scènes qu’il peut lire, celles de ses camarades comprises. Un élève sans chapitre peut toujours travailler sur papier.",
  fiches: {
    imprimer: "Imprimer les fiches de rédaction",
    court: "Fiches",
    question: "Que sont les fiches de rédaction ?",
    reponse: "Ce sont des feuilles à imprimer, une par élève ou par chapitre. Elles donnent les scènes à écrire ou à reprendre, avec leur consigne. Les élèves écrivent sur leur cahier, puis recopient leur texte. Une scène sans consigne n’est pas imprimée. Vous choisirez les scènes avant d’imprimer.",
  },
};
