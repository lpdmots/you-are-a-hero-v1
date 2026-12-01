/**
 * L'accueil (F14, « Pages publiques » ; F14-AC72, AC73). Le titre et la description visent « écrire un livre avec
 * sa classe », les deux sortes de récit nommées, le livre dont vous êtes le héros d'abord.
 */
export const accueil = {
  // Sans le nom du site, que les moteurs affichent à part : 73 signes, « livre dont vous êtes le héros » avant la coupe
  titre: "Écrire un livre avec sa classe : livre dont vous êtes le héros ou histoire",
  description:
    "Créez gratuitement un livre avec votre classe : livre dont vous êtes le héros ou histoire classique. Écriture des élèves, PDF, lecture en ligne. IA facultative.",
  /** Le grand titre, repris au pied de chaque page et par l'image de partage */
  promesse: "Votre classe écrit son livre.",
  deuxRecits: "Un livre dont vous êtes le héros ou une histoire classique.",
  /** Suit `deuxRecits`, sur la même ligne */
  vousGuide: "L’application vous guide et vous aide, de la première idée au livre.",
  garanties: "Écriture, PDF et lecture en ligne gratuits. Aides IA facultatives.",
  /** Les choix : la phrase et son renvoi (« rendez-vous au 12 ») ; le numéro suit le texte */
  choix: {
    /** Achevée par le bouton « Créez un compte » */
    commencer: "Pour commencer un projet avec votre classe,",
    projet: "Pour voir comment se passe un projet, rendez-vous au",
    lireUnLivre: "Pour lire un livre écrit par une classe, rendez-vous au",
    resultat: "Si vous voulez voir le résultat, rendez-vous au",
    dansVotreClasse: "Pour voir comment l’utiliser dans votre classe, rendez-vous au",
    cout: "Si vous vous demandez ce que cela coûte, rendez-vous au",
    guide: "Si vous voulez la méthode pas à pas, lisez le guide",
    ressources: "Si vous cherchez des leçons et des fiches à imprimer, ouvrez les ressources",
    essayer: "Si vous voulez essayer,",
    origine: "Si vous voulez savoir d’où vient cet outil, rendez-vous au",
    leVotre: "Si vous voulez commencer le vôtre,",
    /** Le bouton, à l'impératif : il achève la phrase du choix */
    creezUnCompte: "Créez un compte",
  },
  /** Les mots à ne pas couper en fin de ligne dans les choix (« rendez-vous ») ; vide : aucun */
  insecable: "rendez-vous",
  dragonAssis: "Le dragon de la classe, assis à côté du livre",
  visite: {
    lancer: "Découvrir l’outil en vidéo",
    fenetre: "Le tour de l’outil, en vidéo",
    fermer: "Fermer",
  },
  temps: {
    titre: "Un projet, en trois temps.",
    chapeau: "Quelques semaines ou quelques mois, selon l’histoire que vous voulez.",
    prepare: { tete: "On prépare ensemble.", texte: "Projeté au tableau, étape par étape : le monde, les héros, l’enjeu. La classe propose, vous retenez." },
    ecrit: { tete: "Chacun écrit ses scènes.", texte: "Sur le cahier ou directement à l’écran, chacun écrit ses scènes. Vous relisez, faites retravailler et validez." },
    livre: { tete: "Le livre prend forme.", texte: "L’application compose le PDF. Pour un livre-jeu, elle vérifie aussi les chemins et numérote les passages. Vous relisez et ajustez." },
  },
  /** Les captures du passage 12 : ce que montre l'image, et la note à la main dessous */
  captures: {
    heros: { alt: "Le héros, Lou, et ce que la classe a retenu de lui, après le monde et avant l’enjeu", note: "La classe définit son histoire : le monde, le héros, l’enjeu." },
    chapitres: { alt: "Deux cartes de chapitre, « La lisière » et « Le gué des saules », et deux cartes de scène", note: "Les chapitres et les scènes, prêts à écrire." },
    fiche: { alt: "Une fiche de rédaction imprimée : la consigne de chaque scène", note: "Chacun écrit d’abord sur son cahier, d’après sa fiche." },
    correction: { alt: "La scène recopiée par l’élève, avec la correction proposée par l’IA : chaque changement visible, que l’enseignant garde ou refuse", note: "Les élèves recopient leur scène sur l’ordinateur, puis vous corrigez." },
    pages: { alt: "La mise en page : une page peu remplie, signalée avec ce qu’on peut y faire", note: "L’outil repère les pages à ajuster avant l’impression." },
    lecture: { alt: "« Électro Nick », lu en ligne : un passage, son illustration et ses trois choix", note: "Et un lien pour le lire en ligne, en famille." },
    agrandir: (alt: string) => `Agrandir : ${alt}`,
    enGrand: "Capture en grand",
    fermer: "Fermer",
    lireLeLivre: "Lire le livre →",
    lireEnLigne: (titre: string) => `Lire « ${titre} » en ligne`,
  },
  /** Le passage 27 : les livres à feuilleter de la bibliothèque */
  livres: {
    titreUn: "Un livre à feuilleter.",
    titreDeux: "Deux livres à feuilleter.",
    titreUnDeClasse: "Un livre écrit par une classe.",
    titreDeuxDeClasse: "Deux livres écrits par une classe.",
    /** Après les phrases de l'exemple ; `lien` mène à la bibliothèque */
    lesDeux: { avant: "Les deux se lisent gratuitement dans ", lien: "la bibliothèque", apres: "." },
    unSeul: { avant: "Il se lit gratuitement dans ", lien: "la bibliothèque", apres: "." },
    /** Une langue qui a ses livres d’exemple les nomme un par un (F16-AC46) : le français garde ses phrases de `EXEMPLES_A_L_ACCUEIL` */
    exemples: {
      passeurs: (titre: string) => `« ${titre} » est une aventure dont on est le héros, dès 8 ans.`,
      dragon: (titre: string) => `« ${titre} » est une enquête dont on est le héros, dès 6 ans.`,
      herisson: (titre: string) => `« ${titre} » est une histoire classique pour les plus jeunes.`,
    },
    grandEtPetit: {
      avant: "Le grand a été écrit par mes élèves, scène par scène, puis imprimé et lu par leurs familles. Le petit s’adresse aux plus jeunes. Les deux sont à lire en ligne, gratuitement, dans ",
      lien: "la bibliothèque",
      apres: ".",
    },
    unDeMesEleves: "Écrit par mes élèves, scène par scène, puis imprimé et lu par leurs familles.",
    deuxDeMesEleves: "Écrits par mes élèves, scène par scène, puis imprimés et lus par leurs familles.",
    unDEleves: "Écrit par des élèves, scène par scène, et publié dans la bibliothèque du site.",
    deuxDEleves: "Écrits par des élèves, scène par scène, et publiés dans la bibliothèque du site.",
    /** Dans une langue qui n'a pas de livre sur l'accueil : les deux livres imprimés de la photo, dits en français ; `lien` mène à la bibliothèque */
    enFrancais: { titre: "Deux livres écrits par une classe.", avant: "Écrits par mes élèves, scène par scène, puis imprimés et lus par leurs familles. À lire en ligne dans ", lien: "la bibliothèque", apres: "." },
    /** Sous la couverture d'un livre-jeu */
    passages: (n: number) => `${n} passages`,
    histoireClassique: "Histoire classique",
    feuilleter: "Feuilleter",
    feuilleterLeLivre: (titre: string, contenu: string) => `Feuilleter « ${titre} », ${contenu}`,
    photo: "Les livres imprimés : « Électro Nick », relié, et « Le labyrinthe oublié », ouvert sur sa fiche aventure et son premier passage, avec un crayon et un dé",
    notePhoto: "Les vrais livres, imprimés pour chaque élève.",
    /** Sous la photo des livres imprimés, à côté de livres d’une autre langue */
    notePhotoEnFrancais: "Les livres de mes élèves, en français, imprimés pour chacun d’eux.",
  },
  classe: {
    titre: "Dans votre classe.",
    lignes: [
      "Dès 6 ans, en écriture accompagnée ou sous la dictée à l’adulte.",
      "Rien à installer, et quelques postes suffisent.",
      "Vous ouvrez la classe ; chaque élève entre avec son prénom et son code, sans e-mail.",
      "Des fiches de rédaction nominatives, pour écrire à l’école ou à la maison.",
      "Des tampons pour encourager après la relecture.",
      "Une histoire interactive à choix, ou un récit classique.",
      "Un suivi des textes à écrire, relire ou reprendre.",
    ],
    ia: "Si vous le voulez, un coup de pouce de l’IA : idées, corrections, illustrations.",
    pile: "Une pile d’écrans de l’outil : les deux sortes de récit, les étiquettes des élèves, le code secret de l’un d’eux et ses encouragements",
  },
  cout: {
    titre: "Ce que cela coûte.",
    gratuit: "Gratuit.",
    sansLimite: "L’écriture, le PDF et la lecture en ligne sont gratuits, sans limite de scènes ni d’images.",
    collegue: "Offert aux collègues tant que les frais d’hébergement restent supportables. S’ils devenaient trop lourds, une formule payante facultative pourrait s’ajouter.",
    ia: {
      titre: "Et l’IA ?",
      texte:
        "Facultative et réservée à l’adulte, elle fait gagner beaucoup de temps et relance l’imagination : corrections, idées de choix, illustrations de vos héros. Chaque demande ayant un coût, elle ne peut pas être offerte comme le reste :",
      /** Suivi du signe des étoiles */
      etoiles: (n: number) => `${n} étoiles`,
      essayer: "vous permettent de l’essayer",
      achat: ", d’autres s’achètent",
      fin: ".",
    },
    animal: "Changer de livre : un livre jusqu’à 40 scènes ou un grand livre",
    souris: "La souris, fière de son petit livre",
    /** « Livre payant » allumé : les deux tailles de livre */
    tailles: {
      groupe: "La taille de votre livre",
      petit: (scenes: number) => `Un livre jusqu’à ${scenes} scènes`,
      petitImages: (images: number) => `et ${images} images`,
      gratuit: "Gratuit",
      grand: "Un grand livre",
      grandPass: "sans limite, avec le pass du livre",
      parLivre: "par livre",
    },
    fiche: {
      titre: "Fiche aventure",
      aventurier: "Aventurier :",
      vous: "vous",
      bourse: "Bourse",
      etoiles: "Étoiles",
      scenes: "Scènes",
      images: "Images",
      rien: "0 €",
      parLivre: "par livre",
      offertes: "offertes",
      dontPass: (n: number) => `dont ${n} du pass`,
      illimitees: "illimitées",
      auPlus: "au plus",
      inventaire: "Inventaire",
      objets: ["Vos classes et vos élèves", "Vos projets", "Les fiches de rédaction", "Le livre en PDF, à imprimer", "La lecture en ligne"],
      recharge: (prix: string, n: number) => `Plus d’étoiles : ${prix} les ${n}.`,
    },
  },
  origine: {
    titre: "D’où vient cet outil.",
    enfance: "Enfant, je dévorais les « livres dont vous êtes le héros ». Il y a sept ans, j’ai appris seul à programmer, avec une idée : que mes élèves écrivent le leur.",
    // L'histoire classique est venue avant l'outil ; des outils successifs, pas celui-ci depuis le début (porteur, 24 et 25 novembre 2026)
    outils:
      "Tout a commencé avec une histoire classique que j’ai écrite avec mes élèves. Depuis six ans, ma classe crée des livres-jeux. Au fil des projets, j’ai fait évoluer mes outils jusqu’à la version actuelle, qui accompagne les élèves de la première idée au livre terminé.",
    question: "Une question, une idée ? Écrivez-moi :",
    signature: "Nicolas, professeur des écoles",
    fin: "FIN",
    souris: "Une souris grignote le coin de la page",
    dragonEndormi: "Le dragon s’est endormi sur son livre",
  },
};
