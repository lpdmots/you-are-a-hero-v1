# Plan de réalisation V1

Document de référence pour l'ordre de construction. Les règles restent dans
les [spécifications](specifications.md) et les choix techniques dans
[l'architecture](architecture.md) ; ce plan y renvoie sans les recopier.

## Statut au 8 octobre 2026

Plan validé dans son ensemble par le porteur le 8 octobre 2026, à l'issue de
l'entretien des 7 et 8 octobre. Cette validation porte sur le cadre, les
deux seuils, l'ordre et le périmètre des neuf étapes ; elle ne tranche
aucune des questions listées « à régler avant de commencer », qui gardent
leur statut.

**Avancement au 10 octobre 2026 :** l'étape 1 est terminée (voir
[Étape 1](#étape-1--sinstaller--compte-projets-classes-accès-des-élèves)).
L'étape 2, autorisée par le porteur le 10 octobre 2026 pour elle seule, est
terminée le même jour : entretien, construction, mise en ligne, essai du
porteur (voir [Étape 2](#étape-2--préparer-et-organiser-le-récit)).
L'étape 3 est autorisée le 10 octobre 2026, pour elle seule : son entretien
est fait et validé dans son ensemble le même jour, sa construction est faite
en local le même jour et mise en ligne le 11 octobre 2026, sa revue par le
porteur étant en cours (voir
[Étape 3](#étape-3--écrire-une-scène-et-relier-les-choix)).
L'étape 4 est autorisée le 13 octobre 2026, pour elle seule : son entretien
est fait et validé dans son ensemble le même jour, sa construction commence
le même jour, en local, lot par lot (voir
[Étape 4](#étape-4--faire-travailler-la-classe--prendre-remettre-relire-valider-suivre)).
L'étape 5 n'est ni autorisée ni commencée.

Ce plan n'autorise par lui-même ni développement, ni prototype, ni achat :
chaque étape demande une instruction du porteur. La V1
repart de zéro : aucun code de la V0 ni des deux prototypes n'est repris,
leurs verdicts seuls servent. La maquette de synthèse montre les écrans, qui
restent des propositions. Les règles validées ne sont pas rouvertes : un trou
de règle révélé par le plan est noté comme question ouverte, non décidé.

## Cadre de réalisation

**Décidé par le porteur le 8 octobre 2026 :**

- **Qui construit :** l'IA écrit le code ; le porteur dirige, essaie et
  décide. C'est un développement personnel, sans calendrier ni engagement
  financier : le plan ordonne les étapes et ne leur donne pas de date.
- **Un seul critère d'ordre :** construire l'application entière de la façon
  la plus efficace. Chaque domaine se construit une fois, complet, avec ses
  variantes de mode, sans version réduite à reprendre plus tard.
- **Les points non vérifiés sont supposés tenir.** Chaque vérification se
  lève dans l'application, à l'étape qui en a besoin, sans nouveau prototype
  et sans réordonner le plan autour d'un risque.
- **Deux seuils :** « ma classe », où le porteur est le seul adulte, sans
  inscription publique ni paiement ; puis « ouverture », où d'autres
  enseignants s'inscrivent, ce qui demande F14 et l'examen des obligations
  envers d'autres écoles. Ces seuils sont des moments du plan ; ils n'en
  retirent ni une règle ni l'une des quatre combinaisons.
- **Premier usage :** le vrai livre de l'année, à choix, écrit par sa classe,
  avec dessins d'élèves, objets et dé ; souhaité pour janvier 2027. C'est un
  souhait, non une échéance : si l'application n'est pas prête, la classe
  travaille sur la V0.
- **En ligne :** l'application est servie à l'adresse que donne Vercel, sans
  nom de domaine.

**Les deux seuils dans l'ordre des étapes :**

- **« Ma classe »** est atteint à la fin de l'étape 4, une restauration de la
  base ayant réussi : les élèves se connectent, écrivent, remettent, et
  l'enseignant valide et suit. L'aperçu du livre n'en fait plus partie :
  d'abord prévu à ce seuil dans une forme réduite, il arrive entier à
  l'étape 6, puisqu'aucun domaine n'est construit en deux fois.
- **« Ouverture »** est l'étape 9.

**Avis du chef de projet, non une décision :** la vitesse d'écriture du code
n'est pas ce qui limite — chacun des deux prototypes a tenu en une journée.
Ce qui limite est le temps du porteur : arbitrer les questions qui bloquent
une étape, essayer ce qui est livré, et constater en salle informatique ce
qu'aucun test ne montre. Chaque étape se termine donc par un essai qu'il fait
lui-même.

## Périmètre de la première livraison

Relevé des spécifications au 7 octobre 2026. « Écrit » signale que les mots
« première livraison » figurent dans la section ; ailleurs, la règle est
décidée dans un parcours validé sans que ces mots y soient.

| F | Ce qui est retenu | Statut |
| --- | --- | --- |
| [F01](specifications.md#f01--projet-et-responsabilité-de-ladulte), [F01.1](specifications.md#f011--classes-années-et-éventuel-espace-école) | Projets dans les quatre combinaisons, modes fixes, un seul enseignant responsable ; classes par année, inscription en lot, profils réutilisés, fin d'année, retrait d'un élève. | Écrit. |
| [F02](specifications.md#f02--préparer-le-récit-et-les-décisions-communes) | Carnet de préparation saisi par l'adulte seul, plan commun aux deux vues, atelier projeté. | Écrit pour la saisie ; le reste décidé. |
| [F03](specifications.md#f03--organiser-le-récit) | Parties, chapitres et scènes ; cartes et menus, corbeille du projet sans durée limite, « Chemins », recherche des scènes, départ et fins. | Décidé. |
| [F04](specifications.md#f04--rédaction-dans-léditeur) | Mise en forme légère et collage nettoyé ; objets, feuille d'aventure, actions de jeu et dé, sans vérification par l'application ; scènes voisines. | Écrit pour F04.2 ; F04.1 et F04.3 décidés. |
| [F05](specifications.md#f05--retrouver-les-scènes-et-relier-les-choix) | Référence et recherche des scènes, phrase de choix et renvoi, choix créés et modifiés dans la scène, liaison cachée. | Écrit pour le socle ; F05.1 et F05.2 décidés. |
| [F06](specifications.md#f06--attributions-accès-et-organisation-de-lécriture) | Attribution par chapitre, deux profils, paragraphe protégé, prise en charge, accès de classe et code personnel, affiche et étiquettes, horaires, Suivi par projet. | Écrit pour F06.1 ; le reste décidé. |
| [F07](specifications.md#f07--révision-et-validation) | États de la scène, remarques liées à la scène, demandes de l'élève à l'oral, fiches de rédaction, encouragements. | Écrit pour F07.2, F07.3 et F07.5 ; parcours de F07.5 arbitré le 13 octobre 2026. |
| [F08](specifications.md#f08--sauvegarde-et-récupération) | Détection d'un conflit, texte gardé à part, récupération par l'enseignant. | Écrit. Historique des versions et incidents sans conflit non spécifiés. |
| [F09](specifications.md#f09--test-de-lecture-et-cohérence-du-récit) | Lecture d'essai, contrôles des chemins et leur gravité. | Décidé. |
| [F10](specifications.md#f10--illustrations) | Import et placement par l'adulte, image en ligne, images de repérage, aide à l'illustration par prompts. | Écrit. |
| [F11](specifications.md#f11--composition-et-préparation-du-livre) | Format A5 unique, aperçu, PDF de travail et PDF définitif, règles de composition, pages de présentation, ordre imprimé et « Réordonner les passages », parcours guidé, passage suggéré. | Écrit pour le format et l'agencement ; le reste décidé. Le passage suggéré (F11.3) est conditionné par les spécifications à un essai des hauteurs ; le plan le suppose concluant. |
| [F12](specifications.md#f121--partager-une-version-du-récit) | Version partagée, lien de lecture, lecteur en ligne, lecture par les classes de l'enseignant. | Écrit. |
| [F13](specifications.md#f13--assistance-ia-facultative) | Correction en trois intentions (F13.1), aide aux choix et à leurs destinations (F13.3). | Écrit pour ces deux aides seulement. F13.2, F13.4 et F13.5, retenues sans échéance dans les spécifications, sont placées à l'étape 8 par la validation du plan. |
| [F14](specifications.md#f14--ouverture-offre-et-exploitation) | Inscription publique, étoiles, limites gratuites et pass, paiement derrière un interrupteur, administration, suppressions et comptes inactifs, sauvegarde nocturne, pages publiques et textes juridiques. | Écrit et validé le 20 octobre 2026 (étape 9). |

**Ordre de grandeur :** les spécifications numérotent environ 460 critères
d'acceptation de F01 à F13, dont 95 pour F11 et près de 80 pour F06. Ce compte mesure
l'étendue du périmètre, pas une durée.

**Critères à écarter ou à accorder avant de servir de fin d'étape :**
F07-AC06, conservé mais inapplicable en première livraison (demandes à
l'oral) ; F03-AC02, qui porte sur le déplacement d'une scène vers un autre
chapitre, différé. F11-AC63 et F11-AC84 sont accordés le 15 octobre 2026
avec la déclaration requise en F11.6.

## Vérifications techniques à lever

Aucune ne demande un prototype séparé : chacune se lève dans l'application, à
l'étape indiquée, et le plan la suppose concluante. Deux demandent une
autorisation du porteur le moment venu : l'envoi d'un fichier à l'imprimeur
(V6), qui est une commande réelle, et l'évaluation des aides IA (V17), qui a
un coût d'usage. La dernière colonne dit ce que coûterait un échec, sans que
le plan s'organise autour. Le détail est dans
[l'architecture](architecture.md#vérifications-avant-décision-technique).

| N° | Vérification | Ce qu'elle bloque | Étape | Si elle échoue |
| --- | --- | --- | --- | --- |
| V1 | Chromium de Linux : mêmes pages que sur macOS, durée et mémoire réelles. Réserve de l'[ADR 0003](adr/0003-pagedjs-chromium-apercu-cote-serveur.md). | Tout le livre : F11.2 à F11.6, F11-AC30. | 6 | L'ADR 0003 se rouvre. |
| V2 | Production du PDF chez Vercel : démarrage à froid, espace temporaire, fichier déposé dans le stockage. Levée le 25 octobre 2026 : PDF définitif obtenu en ligne sur les deux livres d'essai. | Aperçu, PDF de travail et PDF définitif. | 6 | Le PDF sort d'un traitement séparé, Render par exemple : un coût d'exploitation de plus, sans reprise de la composition. |
| V3 | Aperçu calculé côté serveur : affichage, délai ressenti, coût de chaque recalcul, éditeur de la scène ouvert à côté. Levée le 25 octobre 2026 : en ligne, mise à jour dans un temps correct. | « Mettre en page » (F11.6), F11.2, F11-AC27. | 6 | L'ADR 0003 se rouvre si l'aperçu est trop lent à l'usage. |
| V4 | Modèle approché des hauteurs, « la part la plus incertaine » selon F11.5. | « Réordonner les passages » (F11-AC64 à AC66, AC81, AC82) ; passage suggéré (F11-AC67, AC68). | 6 | Le passage suggéré est reporté, comme le prévoit F11.3 ; l'agencement demande un arbitrage. Le livre s'imprime sans eux. |
| V5 | Règles de composition que l'essai PDF n'a pas couvertes (césure restreinte, alignement à gauche, folio absent, dés imprimés, feuille de plusieurs pages, page de présentation en image, marges modifiées, contenu hors des marges, page peu remplie). | F11.3, F11.4. | 6 | La règle concernée revient en entretien. |
| V6 | Premier envoi chez l'imprimeur : page de 420 × 595 points, marges de départ, rognage. | Le PDF définitif déclaré prêt à imprimer (F11.3, F11.4). | 6 | Marges ou export avec rognage à revoir (F11.3). |
| V7 | Sauvegarde concurrente sur la vraie base : contrôle de version d'un seul tenant, texte gardé à part conservé au moment du refus, échange d'un seul tenant, arrêt de l'élève tenu d'un poste à l'autre. | Toute écriture à plusieurs : F08.1, F07-AC26, AC28, AC29. | 3 | Aucun repli : c'est une exigence de qualité du brief. |
| V8 | Contrôle des droits côté serveur (comparaison de deux documents, chapitre de chaque destination) et règles RLS. | L'écriture des élèves : F06.1, F05.2. | 1 pour les accès, 3 pour le texte | Aucun repli. |
| V9 | Accès de classe sans adresse électronique : session de classe puis profil, codes et mot de passe chiffrés par l'application, limitation des essais, durée des accès, postes déjà ouverts ; règles décidées le 8 octobre 2026 (F06-AC73 à AC81). | La connexion des élèves (F06.4). | 1 | La conception des accès revient en entretien ([architecture](architecture.md#protection-des-accès-de-classe-et-des-codes-élèves)). |
| V10 | Horaires : heure de Paris et changements d'heure (F06-AC80), enregistrement final après l'échéance. | F06-AC27 à AC31. | 1, puis 3 pour l'enregistrement final | — |
| V11 | Cadence de l'enregistrement automatique et versions précédentes, décidées le 10 octobre 2026 en F08.2 : leur tenue dans l'application (frappe non interrompue, envoi à la fermeture de la page). | F08. | 3 | La cadence revient en entretien. |
| V12 | Images dans l'éditeur, en bloc et en ligne, non éprouvées par le prototype. | F10 dans l'éditeur. | 3 | — |
| V13 | Collage depuis Word, LibreOffice et Google Docs réels ; Firefox. | F04-AC04. | 3, à la main | — |
| V14 | Tablettes réelles, clavier virtuel, lecteur d'écran. | L'usage sur tablette ; pourrait rouvrir l'[ADR 0002](adr/0002-plate-pour-l-editeur.md). | Mis de côté par le porteur le 3 octobre 2026. | — |
| V15 | Graphe chargé : lisibilité et performances. | La vue « Chemins » (F03.1). | 3, sur un récit de la taille d'un vrai livre | — |
| V16 | Reprise de lecture liée au profil de l'élève. | F12-AC19, F04-AC22. | 7 | Repli prévu sur l'appareil. |
| V17 | IA : fournisseur, qualité sur des exemples réels, coût, plafonds. | F13, F10.2. | 8 | L'aide concernée est retirée ; l'application fonctionne sans IA. |
| V18 | Sauvegarde à la main et restauration de la base ; le porteur garde les originaux des images. | Le seuil « ma classe ». | 1 pour la commande de sauvegarde, 4 pour la restauration réussie | — |
| V19 | Tenue des contournements aux montées de version de Plate, Slate, Paged.js et Chromium. | La maintenance. | 3 et 6 | Versions figées ; scénarios de test des prototypes réécrits comme filet. |

## Décisions de fournisseur

Les tarifs et limites relevés dans l'architecture datent du 27 septembre et
du 3 octobre 2026 ; ils sont à revérifier au moment du choix.

| Sujet | État | Devient bloquant |
| --- | --- | --- |
| Hébergement de l'application | **Vercel**, à son adresse par défaut et sans nom de domaine, décidé le 8 octobre 2026, sur un forfait Pro déclaré par le porteur et non vérifié. | Décidé. |
| Base, comptes et fichiers | **Supabase**, en souscription directe, décidé le 8 octobre 2026 ([ADR 0004](adr/0004-vercel-et-supabase.md)). | Décidé. |
| Offre de la base | **Offre gratuite tant que l'usage le permet, Supabase Pro vers 70 % d'un plafond**, révisé le 23 octobre 2026 (F14), à la place de Pro dès le premier collègue (20 octobre) ; le porteur lit l'usage chaque mois. | Décidé. |
| Sauvegarde | **Chaque nuit vers un seau S3 du compte AWS du porteur, à Paris,** par GitHub Actions, base et images, quatre-vingt-dix jours, décidé le 20 octobre 2026 (F14). | Étape 9, lot 8. |
| Domaines et courriels | `iletaituneclasse.com` (adresse principale, choisie le 20 octobre 2026), `iletaituneclasse.fr` et `onceuponaclassroom.com` en renvoi, chez OVH, enregistrés le 20 octobre 2026 ; courriels de l'application par Amazon SES. | Étape 9, lot 1. |
| Région des données | Paris, pour la base (Supabase, `eu-west-3`) comme pour les fonctions (Vercel, `cdg1`), depuis le 9 octobre 2026. | Fait. |
| Production du PDF et de l'aperçu | Chaîne retenue (ADR 0003), exécutée chez Vercel par hypothèse ; Render si V2 échoue. | Étape 6. |
| Imprimeur | epubli sert de premier cas de vérification, sans exclusivité. | Étape 6 (V6). |
| IA | Images par OpenAI ; textes par Claude (API d'Anthropic), choisi par le porteur le 17 octobre 2026 après l'essai V17 ; traitement aux États-Unis accepté le même jour. | Décidé. |
| Paiement | **Stripe Checkout**, achats uniques par carte (pass et recharges), décidé le 20 octobre 2026 (F14), en mode d'essai jusqu'à l'interrupteur « Paiement ouvert ». | Étape 9, lot 5. |

## Avant de saisir des prénoms d'élèves réels

**Décidé par le porteur le 8 octobre 2026, pour « ma classe » :**

- les codes personnels et le mot de passe de la classe sont chiffrés par
  l'application, avec une clé gardée hors de la base, et les essais erronés
  sont limités : la recommandation de l'architecture est retenue ;
- le nom de famille reste facultatif, comme le veut F01.1 ;
- aucun texte d'élève n'est envoyé à une IA tant que F13 n'a pas dit ce qui
  est transmis ;
- la base reste en offre gratuite, sans sauvegarde automatique : le porteur
  la sauvegarde lui-même de temps en temps, par une commande fournie à
  l'étape 1, et une restauration a réussi avant la première séance (V18) ;
- rien ne s'efface seul et le porteur supprime à la main ; la règle générale
  de conservation est écrite en F14 le 20 octobre 2026.

Le porteur estime qu'aucune donnée sensible n'est en jeu et ne demande pas
d'autre préalable. L'examen des obligations envers d'autres écoles est fait à
l'entretien de l'étape 9, le 20 octobre 2026 : l'application fournit ce
qu'une école peut demander (page « Confidentialité », liste des services,
modèles pour les familles, contrat de sous-traitance type), sans analyse
d'impact, qui revient au responsable de traitement (F14).

## Étapes

Neuf étapes, dans l'ordre des dépendances, qui est aussi celui d'une année
de livre : s'installer, préparer, écrire, faire travailler la classe, lire,
imprimer, partager. Chacune construit son domaine en entier, pour les quatre
combinaisons, et livre quelque chose que le porteur utilise à l'adresse
Vercel.

**Avant chaque étape :** un entretien court arbitre ses questions
bloquantes, et les passages des spécifications en retard sur les décisions
(voir [Écarts entre documents](#écarts-entre-documents)) sont accordés dans
les sections qu'elle couvre. L'IA construit d'après les spécifications : une
règle remplacée et restée dans le texte serait construite telle quelle.

**Fin d'étape, partout :** les critères d'acceptation cités passent en tests
automatiques, et le porteur a fait lui-même l'essai décrit.

Les listes de critères viennent du relevé du 7 octobre 2026 ; un critère
cité à deux étapes se ferme à la seconde.

### Avant la première ligne

Rien ne se construit ici. Le développement demande une instruction du
porteur, que ce plan ne donne pas. Décidé le 8 octobre 2026, et fait le 9 :

- **Où vit le code :** un dépôt Git créé dans `V1/`, qui contient les
  documents, la maquette et le code, celui-ci dans `V1/app/`. Le dépôt est
  privé sur GitHub, d'où Vercel déploie. La V0 garde son propre dépôt,
  intact : les deux versions restent séparées. Créer le dépôt sur GitHub et
  le relier à Vercel revient au porteur.
- **Ce que l'application reprend de la maquette :** ses couleurs, polices,
  espacements, illustrations et textes d'écran, réécrits en composants ; pas
  son code. Les écrans restés sans retour du porteur sont construits tels
  que dessinés, et retouchés à l'essai de l'étape.
- **Questions de l'étape 1 :** arbitrées en F06.4.

### Étape 1 — S'installer : compte, projets, classes, accès des élèves

- **Ce qu'elle permet :** créer son compte, créer un projet dans chacune des
  quatre combinaisons, créer sa classe, inscrire ses élèves en lot, imprimer
  l'affiche et les étiquettes ; depuis un autre poste, ouvrir la classe puis
  entrer comme un élève avec son code.
- **Périmètre :** F01-AC01 à AC04, AC08, AC09, AC14 à AC17, AC24 ; F01.1
  (F01-AC05 à AC07, AC10 à AC13, AC18 à AC21, AC26) ; F06.4 (F06-AC15, AC16,
  AC23 à AC28, AC31, AC43, AC44, AC67 à AC81) ; barre du haut, « Mes
  projets » et arrivée dans le dernier projet ouvert (F06.5, F06-AC53). Le
  système « Cahiers d'aventure » y devient la base des écrans
  ([design](design.md)).
- **Dépend de :** rien.
- **Vérifications levées :** V9, V10, V8 pour les accès, V18 pour la mise en
  place.
- **À régler avant de commencer :** rien. Les seuils d'essais, la durée des
  accès, les postes déjà ouverts, l'heure de référence et le format des
  informations de classe sont décidés le 8 octobre 2026 en F06.4 (F06-AC73 à
  AC81), qui s'ajoutent au périmètre de l'étape.
- **Terminée quand :** le porteur a créé son vrai projet et sa vraie classe,
  et s'est connecté comme élève depuis un second poste ; un code faux est
  refusé ; un élève ne voit rien d'une autre classe.
- **Terminée le 10 octobre 2026 :** construite et mise en ligne le
  9 octobre à `https://you-are-a-hero-v1.vercel.app` ; le porteur a fait son
  essai, créé en ligne son vrai projet et sa vraie classe, et déclare l'étape
  terminée.
  - **Décidé avant de construire, le 9 octobre :** le compte de l'adulte
    (F01-AC27 à AC30), l'heure de la fermeture nocturne et les essais faux
    par adresse réseau (F06-AC82, AC83).
  - **Ajouté le même jour, sur décision du porteur :** la connexion par
    Google (F01-AC31, AC32), d'abord recommandée pour l'étape 9. Son
    passage réel chez Google ne se teste pas en local : il se vérifie par le
    porteur, une fois Google réglé dans Supabase.
  - **Tests automatiques :** 110 passent — 25 sur les règles et le
    chiffrement, 50 contre une base PostgreSQL de Supabase lancée en local,
    35 parcours joués dans un navigateur. Chacun porte l'identifiant de son
    critère. Le test « un élève ne lit rien d'une autre classe » en fait
    partie. Une revue de sécurité et une revue de code ont été faites, et
    leurs points corrigés.
  - **Vérifié en ligne le 9 octobre 2026 (V9) :** le porteur a importé la
    clé de signature, fermé les inscriptions publiques et créé son compte ;
    `npm run verifier:production` confirme que Supabase accepte l'accès de
    classe signé par l'application, qu'un poste sans classe ouverte ne lit
    rien et qu'il ne lit pas les codes.
  - **Critères qui ne se ferment qu'à une étape suivante,** faute de
    chapitres, de textes ou de livre : F01-AC03, AC05, AC08, AC09, AC24
    (seconde moitié), F06-AC16 et AC28 (chapitres attribués) à l'étape 2 ;
    F01-AC01, AC13 (paragraphe protégé), F06-AC26, AC27 (contenu de
    travail) et le texte enregistré de F06-AC76 à AC78 à l'étape 3 ; F01-AC02
    (jusqu'au PDF), AC18, AC19 (textes, livre) et F06-AC31 (version
    partagée) aux étapes 6 et 7. L'étape 1 teste ce qu'ils disent des accès.
  - **Vérifications :** V8 levée pour les accès, en local ; V9 levée, en
    local pour le parcours entier et en ligne pour l'acceptation du jeton ;
    V10 levée pour l'heure de Paris et les
    changements d'heure, par des instants choisis et non par une vraie
    horloge ; V18 : sauvegarde essayée sur la vraie base, restauration
    essayée sur la base locale seulement.
  - **Construit sans écran dessiné,** à juger à l'essai : l'entrée
    enseignant, « Mot de passe oublié », « Mon compte », « Changer de
    classe » sous le titre d'un projet, « Renommer la classe », les quatre
    onglets vides du projet, l'accueil de l'élève sans chapitre
    ([design](design.md#étape-1-construite-9-octobre-2026)).
  - **Essai du porteur, 9 et 10 octobre 2026 :** ses retouches sont faites
    au fur et à mesure, sur le serveur local, puis mises en ligne, et
    listées dans le [design](design.md#étape-1-construite-9-octobre-2026).
    Trois règles en sortent : le prénom et le nom en deux cases à
    l'inscription (F01-AC33, AC34) ; l'identifiant de la classe que
    l'enseignant choisit, proposé d'après le nom de la classe seul
    (F06-AC85), et qui suit ce nom quand on la renomme (F06-AC84) ; l'image
    de repérage choisie dès la création d'un projet ou d'un chapitre, sans
    obligation, à construire à l'étape 2 (F10.1).
  - **Resté sans explication :** un incident à l'inscription, « Quelque
    chose n'a pas marché », vu une fois en ligne et jamais reproduit ;
    aucune trace côté serveur. Un incident d'écran est désormais noté au
    journal du serveur, et un envoi manqué à l'inscription garde la liste.

### Étape 2 — Préparer et organiser le récit

- **Ce qu'elle permet :** remplir le carnet de préparation, le projeter en
  atelier, créer parties, chapitres et scènes avec leurs consignes, poser le
  départ et les fins, attribuer les élèves aux chapitres, supprimer et
  restaurer ; un élève voit les cartes des chapitres et ce qui lui est
  attribué.
- **Périmètre :** F02-AC01 à AC20, hors aides IA ; F03.1 (F03-AC01, AC07 à
  AC17, AC21 à AC24, AC26 à AC31, AC34 à AC39, AC41, AC42) ; F03.2 (F03-AC03
  à AC06, AC32, AC33, AC40) ; F10.1 (F10-AC03 à AC06, AC21 à AC26) ;
  attribution et profils de F06.1 (dont F06-AC86 à AC90) ; lecture des
  chapitres de F06.2 (F06-AC20 à AC22, AC48, AC49) ; consigne d'écriture de
  F07.1 ; rubriques de la feuille d'aventure, du dé, des règles du jeu et
  des phrases de choix dans la préparation (F02, F04.2) ; depuis le
  10 octobre 2026, à la demande du porteur, la part de l'enseignant dans
  F06.3 : dire qui s'occupe d'une scène, ou s'en occuper lui-même (F06-AC04,
  AC06, AC07, et AC62 pour ce qui n'est pas l'écriture). Les critères qui
  parlent d'un texte écrit (dialogue de suppression d'une scène écrite,
  scène « contenant du travail », lecture d'une scène) testent ici les
  droits et le plan ; ils se ferment à l'étape 3, quand l'éditeur existe.
- **Dépend de :** étape 1. Les images de repérage par défaut sont générées
  par le porteur d'après des prompts, avant la fin de l'étape.
- **À régler avant de commencer :** rien. Arbitré en entretien le
  10 octobre 2026 : le glisser-déposer pour l'ordre des parties, des
  chapitres et des scènes, qui remplace « Monter » et « Descendre », et le
  chapitre posé dans une autre partie (F03.1) ; ce que « Restaurer » rend,
  liens et élèves compris (F03.1) ; la suppression de la scène de départ et
  le sélecteur « Choisir le départ du livre » (F03.2) ; les opérations du
  profil « écriture et organisation » et la scène « contenant du travail »
  (F06.1) ; une seule page du chapitre, avec ses variantes du mode personnel
  et de l'élève (F03.1) ; les textes du guidage de la préparation (F02) ;
  l'image choisie à la création d'un projet, d'une partie et d'un chapitre,
  et le sélecteur « Choisir une image » (F10.1).
- **Terminée quand :** le porteur a préparé son vrai projet jusqu'aux
  consignes et aux attributions, et a refait le même parcours dans un projet
  personnel et dans un récit classique.
- **Terminée le 10 octobre 2026 :** construite et mise en ligne le jour
  même, sur autorisation du porteur ; il fait son essai, demande ses
  retouches, puis déclare l'étape terminée (« pour moi tout est bon »).
  Il ne dit pas s'il a refait le parcours dans un projet personnel et dans
  un récit classique, que demande le « Terminée quand » : ces deux variantes
  sont jouées par les tests automatiques.
  - **Sorti de l'essai, le 10 octobre, et mis en ligne :** « Phrases de
    choix » en une seule liste à cocher, et la flèche qui ne garde que la
    première phrase (F05-AC43) ; dix-huit visuels de plus et leurs
    vignettes ; l'enseignant qui dit qui s'occupe d'une scène dès la
    préparation (F06.3), avec la règle confirmée qu'un élève retiré d'un
    chapitre ne s'occupe plus de ses scènes ; un écran d'aide à l'ouverture
    de la Préparation (F02) ; sur la carte de chapitre, le repère de prise
    sur l'image et le menu à trois points au pied ; côté élève, les
    chapitres des autres en cahiers fermés. Détail :
    [design](design.md#étape-2-construite-10-octobre-2026).
  - **Tests automatiques :** 225 passent — 48 sur les règles, 89 contre la
    base locale, 88 parcours joués dans un navigateur —, chacun au nom de
    son critère. Choix techniques :
    [architecture](architecture.md#réalisation-de-létape-2-10-octobre-2026).
  - **Schéma de la base :** `20261010150000_preparer_organiser.sql`,
    appliquée à la vraie base le 10 octobre 2026 à la demande du porteur,
    après une sauvegarde, puis le code mis en ligne ;
    `npm run verifier:production` trouve tout en ordre. Une seconde,
    `20261010170000_qui_s_occupe.sql`, écrite le même jour pour « qui s'en
    occupe », est appliquée à la vraie base le soir même, après une
    sauvegarde, à la demande du porteur, avec la mise en ligne du lot du
    jour (visuels, « Phrases de choix », « qui s'en occupe », aide de la
    Préparation).
  - **Critères qui ne se ferment qu'à l'étape 3,** faute de texte : le
    dialogue de suppression d'un élément qui a du texte (F03-AC13, AC22 pour
    sa confirmation), la scène « contenant du travail » (F06-AC14, AC88), la
    lecture du texte d'un camarade (F06-AC20) et l'écriture d'un élève
    (F03-AC17, F07-AC19). L'étape 2 teste ce qu'ils disent du plan et des
    droits. F03-AC08, AC09 et AC12 se ferment avec le lecteur et le PDF.
  - **Construit sans écran dessiné,** à juger à l'essai : les réglages du
    projet (titre, image, lecture ouverte), la page d'une scène réduite à
    son titre et à sa consigne, le chapitre ouvert par un élève, la fiche
    d'un chapitre qui n'est pas le sien
    ([design](design.md#étape-2-construite-10-octobre-2026)).
  - **Visuels par défaut :** vingt-trois — les cinq du 30 septembre et
    dix-huit fournis par le porteur le 10 octobre 2026, d'après les prompts
    du jour.

### Étape 3 — Écrire une scène et relier les choix

- **Ce qu'elle permet :** écrire dans l'éditeur, en adulte comme en élève,
  avec enregistrement automatique ; créer et modifier les choix, les liaisons
  cachées, les paragraphes protégés ; poser des images, des objets et des
  actions de jeu ; voir les numéros de passage, les chemins et les scènes
  voisines ; régler un conflit de sauvegarde.
- **Périmètre :** F04.1 (F04-AC01 à AC05) ; F04.2 dans l'éditeur (F04-AC15 à
  AC18, AC20, AC25 à AC30) ; F04.3 (F04-AC06 à AC14) ; F05 (F05-AC01 à AC03,
  AC09 à AC12) ; F05.1 (F05-AC05 à AC07) ; F05.2 (F05-AC13 à AC42) ;
  protections de F06.1 (F06-AC13, AC45, AC46, AC50 à AC52) ; F06-AC17, AC29,
  AC30, et l'enregistrement du texte avant la fermeture d'un poste
  (F06-AC76 à AC78) ; F08.1 (F08-AC01 à AC31) ; import et image en ligne de F10 (F10-AC01,
  AC02, AC16, AC20) ; ordre imprimé et numéros de F11.5 (F11-AC16 à AC20,
  AC22, AC23), que F05-AC34 demande dès le premier choix ; vues « Scènes » et
  « Chemins » (F03-AC18 à AC20, AC25). Les lots se suivent dans cet ordre :
  enregistrement et texte simple ; phrase de choix, renvoi, numéros et
  chemins ; liaison cachée, note de l'enseignant et protections ; objets et
  actions de jeu ; images ; scènes voisines.
- **Dépend de :** étape 2.
- **Vérifications levées :** V7, V8 pour le texte, V11, V12, V13, V15, V19.
- **À régler avant de commencer :** rien. Arbitré en entretien le
  10 octobre 2026 et validé dans son ensemble par le porteur le même jour :
  la cadence de l'enregistrement, les refus hors conflit et les versions
  précédentes (F08.2, F08-AC32 à AC43) ; la commande qui fixe un numéro de
  passage (F11.5, F11-AC96 à AC98) ; les trois comportements laissés par le
  prototype (F05.2, F05-AC44 à AC46) ; ce que la recherche montre à un
  élève (F05, F05-AC47, AC48) ; la note de l'enseignant (F05.2, F05-AC49 à
  AC52) ; l'effet d'une désactivation de la mise en forme et les collages
  complexes (F04.1, F04-AC34 à AC36) ; la liaison cachée hors périmètre et
  la lecture ouverte dans les scènes voisines (F04.3, F04-AC37, AC38) ; la
  pose d'une image, les formats, le texte de remplacement et le collage par
  un élève (F10, F10-AC27 à AC33). Décidé par le porteur au même entretien :
  une légende facultative sous l'image en bloc (F10-AC34), et le
  glisser-déposer des blocs de la copie à la place de « Monter » et
  « Descendre » (F05.2, F05-AC40 révisé). Ces critères s'ajoutent au
  périmètre de l'étape. Écrans :
  [design](design.md#étape-3--écrans-arrêtés-avant-de-construire-10-octobre-2026).
- **Autorisée le 10 octobre 2026,** pour elle seule, en deux temps :
  l'entretien, fait et validé ; la construction, faite le même jour, en
  local. Le schéma de la base change : les migrations s'appliquent à la
  vraie base sur accord du porteur, après une sauvegarde.
- **Construction : les six lots sont construits, en local, le 10 octobre
  2026.** Un commit local par lot.
  - **Mise en ligne le 11 octobre 2026, à la demande du porteur, avant la
    fin de sa revue,** pour essayer l'étape en ligne sur l'histoire d'essai :
    vraie base sauvegardée (`npm run sauvegarder`), migrations appliquées
    (`npm run production:schema -- --oui`), code poussé jusqu'au commit
    `7ce4c96`, vérification passée (`npm run verifier:production`). Sept
    migrations sont appliquées, et non six : `signe_des_formules`, née de la
    revue le même jour, se trouvait dans le dossier. Elle ne se modifie donc
    plus ; un changement demande une nouvelle migration. Les retouches
    faites ensuite, la vue « Chemins » refaite comprise, sont poussées le
    13 octobre 2026 à la demande du porteur, sans migration, après une
    série complète des tests ; il les essaie en ligne. Le même jour suivent
    le sens des flèches de « Chemins » et Node fixé à `22.x` : en ligne
    jusqu'au commit `2d98c4e`.
  - **Histoire d'essai :** « Les passeurs de brume », l'histoire de la
    maquette, se charge par `npm run histoire:essai`
    ([commandes](../app/README.md)) : sa classe d'essai et ses vingt-cinq
    élèves fictifs, la préparation, le plan, les consignes, les textes et
    les choix. Chargée le 11 octobre 2026 dans la base locale et dans la
    vraie base, sur le compte du porteur, à côté de ses projets.
  - **Terminée le 13 octobre 2026 :** le porteur valide l'étape (« c'est ok
    on valide ») après sa revue, dit V13 fait de son côté et demande de
    pousser le lot ; il poursuit ses essais en ligne. Ce qu'ils feraient
    apparaître se reprend en retouches, sans rouvrir l'étape.
  - **V13, faite à la main par le porteur, qui le dit le 13 octobre 2026 :**
    coller dans une scène un
    texte venu de Word, de LibreOffice et de Google Docs réels, avec du gras,
    de l'italique, du souligné, une liste, un titre et un tableau ; refaire
    l'essai dans Firefox. Les parcours automatiques jouent ces collages avec
    le contenu que ces logiciels mettent dans le presse-papiers, dans
    Chromium seulement.
  - **Tests automatiques :** 468 passent — 119 sur les règles, 156 contre
    la base locale, 193 parcours joués dans un navigateur —, chacun au
    nom de son critère (453 avant la reprise de la vue « Chemins »). Les neuf premières migrations se rejouent depuis
    une base vide et donnent le schéma de la base locale ; la dixième,
    `signe_des_formules`, a été ajoutée à la base locale sans la remettre à
    zéro.
  - **Reprise du 11 octobre 2026 — panneau des réglages :** sur le premier
    retour du porteur, qui écarte la fiche posée dans le texte, tout ce qui
    a des champs s'ouvre dans un panneau à droite du texte, à la place de la
    consigne, et les listes d'objets et de formules s'ouvrent au curseur
    (F05.2, F05-AC53 et AC54 ; F04.2). Construit en local le même jour, sans
    changement de schéma. Précisions prises en construisant, à lui faire
    confirmer : celles listées dans le
    [design](design.md#panneau-des-réglages-à-droite-du-texte-11-octobre-2026).
  - **Revue du 11 octobre 2026, première série de retours :** les menus
    s'ouvrent du côté où la fenêtre a la place, sans sortir de l'écran ni
    allonger le cadre du texte, règle étendue par le porteur à tous les
    menus de l'application ; « Nouveau choix » ne demande d'abord que le
    libellé, puis la destination, le lien caché devenant un lien discret et
    l'aide passant dans deux « i » ; la phrase du choix se lit en attente à
    sa place dans le texte pendant la saisie (F05-AC55) ; « feuille
    d'aventure » dans le menu « / ». Construit en local le même jour, sans
    changement de schéma ; une dépendance de plus, `@floating-ui/dom`.
    Formes et précisions à lui faire confirmer :
    [design](design.md#menus-qui-tiennent-dans-la-fenêtre-11-octobre-2026)
    et [Nouveau choix](design.md#nouveau-choix-en-étapes-11-octobre-2026).
    Ensuite, le même jour : l'action de jeu en attente dans le texte
    pendant qu'on choisit sa formule (F04-AC39) ; un signe devant l'action,
    crayon par défaut, dé, sac ou cœur au choix (F04-AC40), gardé dans le
    texte de la scène, sans changement de schéma, et que le livre devra
    imprimer à l'étape 6 ; la ligne surlignée au clavier qui reste à
    l'écran dans les listes ; les réglages d'une image ouverts dès qu'elle
    est posée. Puis : un signe par formule, choisi dans la préparation ou
    depuis la scène, que l'action reprend (F04-AC41 ; migration
    `signe_des_formules`, déjà appliquée à la vraie base) ; pour « Nouveau
    choix », le libellé d'abord confirmé par le porteur, et « Scène
    existante » reprise sur ses trois décisions : scènes proposées d'après
    l'action en tête d'une seule liste, y compris quelques scènes d'autres
    chapitres avec leur repère, filtre sur tout le livre, bouton des
    chapitres (F05-AC56). Enfin, sur décision du porteur après discussion,
    les réglages d'un choix sont repris : la phrase s'écrit dans le panneau
    et non plus dans le texte, où toute phrase de choix devient un bloc ;
    plus de « Personnaliser », une flèche ronde pour l'automatique ; les
    destinations en liste, avec un « + » et un ordre qui se change
    (F05-AC22, AC23, AC25, AC45 révisés, AC46 retiré, AC57) ; pas d'image
    sur la ligne dans une phrase de choix pour cette livraison (F10) ; le
    titre d'une scène sans sa référence près d'un choix. Dix-huit parcours
    réécrits. Le même jour, après ces reprises, le porteur dit l'éditeur
    bon de son côté (« pour l'éditeur c'est bon ») ; les précisions des six
    lots, non présentées une à une, sont confirmées en bloc (« ok pour tes
    décisions »), et il garde la référence des scènes telle qu'elle est
    hors des choix. Il n'est pas convaincu par la
    vue « Chemins », jugée sur des chemins très simples : sa tenue sur un
    chapitre d'une trentaine de scènes n'est pas éprouvée (V15 n'a mesuré
    que le temps d'affichage). Décidé le même jour : la vue est refaite
    avec React Flow et dagre, de haut en bas, sur toute la largeur, cartes
    réduites à l'essentiel et choix sur les flèches
    ([F03.1](specifications.md#f031--histoire-parties-chapitres-et-scènes)) ;
    construite le 12 octobre 2026, voir la reprise qui suit.
    Restent à juger à l'essai les formes des reprises de ce jour, listées
    dans le design.
  - **Reprise du 12 octobre 2026 — vue « Chemins » :** refaite en local
    avec React Flow et dagre, versions figées, chargés seulement à
    l'ouverture de « Chemins » sur un écran large (F03.1, F03-AC43 à AC51).
    Un schéma de haut en bas sur toute la largeur, la page défilant
    normalement ; des cartes réduites au titre et à l'état ; les choix sur
    les flèches ; la ligne « À regarder » ; « Tout voir », la taille en
    boutons et une mini-carte au-delà de deux écrans ; la même vue pour
    l'élève, la liste sur téléphone. Sans changement de schéma ; deux
    dépendances de plus. Un chapitre d'essai de trente-deux scènes et
    quarante-neuf choix, « Le marais des feux follets », s'ajoute à
    l'histoire d'essai de la base locale par `npm run chemins:essai`
    ([commandes](../app/README.md)) ; il n'est pas dans la vraie base.
    - **V15, refaite avec la lisibilité :** sur ce chapitre, en 1 366 points
      de large, 9 croisements au lieu de 30, aucun trait sous une carte au
      lieu de 3 traits sous 10 cartes, plus de défilement de côté ; quarante
      scènes dans un livre de deux cents s'affichent en moins d'une seconde.
      Détail et limites :
      [architecture](architecture.md#réalisation-de-létape-3-10-octobre-2026).
    - **Retour du porteur le 13 octobre 2026 :** « pas mal du tout » ; deux
      reprises faites le même jour (libellé entier qui garde sa largeur,
      « À regarder » parcouru avec un compteur, F03-AC45 et AC46). Il
      confirme trois précisions : ce que voit un élève, les libellés sur
      deux lignes, les scènes que rien ne relie rangées sous le schéma. Les
      autres précisions de F03.1, « Vue Chemins reprise », et les formes du
      [design](design.md#vue--chemins--reprise-12-octobre-2026), qui dit
      aussi ce qui reste perfectible, restent sans retour. Déplacer les
      cartes le temps de la visite, qu'il propose : non décidé.
    - **Non vérifié :** une tablette réelle (le tactile est seulement
      simulé), Firefox et Safari.
  - **V19 :** les versions de Plate et de Slate sont figées dans
    `package.json` ; les quatorze scénarios du prototype de l'éditeur sont
    réécrits dans `tests/parcours/` (`choix`, `proteger`, `jeu`) et servent
    de filet à toute montée de version.
  - **Lot 1 — enregistrement et texte simple : construit le 10 octobre
    2026.** L'éditeur Plate (paragraphes, gras, italique, souligné, collage
    nettoyé) ; l'enregistrement deux secondes après la frappe et quinze au
    plus, avant toute sortie par l'application et à la fermeture de la page ;
    le texte gardé à part, son onglet et ses deux gestes, l'élève arrêté ; les
    versions précédentes ; la ligne de rappel dans l'onglet Suivi ; le dernier
    enregistrement à la fermeture d'un poste ; le réglage « mise en forme des
    élèves » ; « Texte vide » et « En cours » partout ; le dialogue de
    suppression d'un élément qui a du texte ; la page de scène de l'élève.
    Schéma : `20261010210000_ecrire_enregistrer.sql`. Choix techniques :
    [architecture](architecture.md#réalisation-de-létape-3-10-octobre-2026).
    - **Vérifications levées :** V7 (dix enregistrements partis ensemble de
      la même version : un seul devient le texte, les neuf autres sont gardés
      à part ; deux échanges demandés ensemble ne perdent rien ; l'arrêt tient
      d'un poste à l'autre), V11 (frappe non interrompue, envoi à la
      fermeture de la page), V10 pour l'enregistrement final, V8 pour le
      texte que lit et écrit un poste.
    - **Critères qui attendent une étape suivante,** faute d'états, de
      remises ou de livre : F08-AC19, AC20 et AC25 (scène remise, état
      choisi), la seconde moitié de F08-AC21 (validation suspendue),
      F08-AC31 (prise en charge par l'élève) et F07-AC26, AC28, AC29 à
      l'étape 4 ; F08-AC27 à l'étape 6. F08-AC26 se ferme au lot 2, avec les
      choix.
    - **Lectures de règles, confirmées par le porteur le 11 octobre 2026**
      (la première, selon lui, n'arrivera jamais) **:** un élève retiré de
      la classe pendant qu'il tape voit sa dernière phrase gardée à part sur
      la scène, comme le dit F08.2, et non écrite dans la scène, comme le
      laissait entendre F06-AC78 ; la scène dont un camarade s'occupe se lit
      sans s'écrire depuis sa page, comme dans la maquette, « M'occuper de
      cette scène » venant à l'étape 4, la base ne refusant pas l'écriture
      puisque la prise en charge reste informative (F06.3).
  - **Lot 2 — phrase de choix, renvoi, numéros et chemins : construit le
    10 octobre 2026.** Créer un choix par « /choix » ou le bouton « Choix »
    (scène existante, nouvelle scène, à décider plus tard) ; le régler
    (libellé, destination, « Régénérer », « Personnaliser » et retour à
    l'automatique, renvoi de plus ou de moins) ; les règles de suppression,
    de fusion et de presse-papiers ; le glisser-déposer des phrases par leur
    repère et Alt avec une flèche ; les droits des deux profils d'élève,
    contrôlés aussi par le serveur ; les numéros du livre, « Fixer son
    numéro… » et « Libérer le numéro » ; la vue « Chemins » de l'adulte et de
    l'élève ; « Rechercher une scène » de l'élève ; le lien annoncé avant de
    supprimer une scène. Schéma : `20261010220000_choix_numeros.sql`.
    - **Vérifications levées :** V15 (quarante scènes dans un livre de deux
      cents : « Chemins » en moins de trois secondes ; mesure refaite le
      12 octobre 2026 avec la lisibilité, que celle-ci ne regardait pas) ;
      V8 pour ce qu'un
      poste lit des destinations, des liens et des numéros. Les scénarios 1
      à 7, 12 et 13 du prototype de l'éditeur sont réécrits dans
      `tests/parcours/choix.spec.ts`. Le glisser-déposer des blocs tient
      avec l'éditeur.
    - **Critères qui attendent :** F05-AC05 à AC08, AC26, AC27, AC37 et
      F11-AC98 au lot 3 (liaison cachée) ; F05-AC38 et le blocage du PDF à
      l'étape 6 ; F05-AC04 (titre proposé par l'IA) à l'étape 8 ; F03-AC19
      (prises en charge) à l'étape 4.
    - **Choix d'écran sans dessin, confirmés en bloc le 11 octobre 2026,**
      la règle du « / » l'étant expressément **:** la fiche ouverte au
      clavier prend le curseur, celle ouverte à la souris non ; « / » ouvre
      les commandes au début d'une ligne, après une espace ou une
      ponctuation ; sur téléphone, « Chemins » est une liste verticale ; la
      recherche de l'élève montre la référence des scènes, comme ses autres
      écrans.
  - **Lot 3 — liaison cachée, note de l'enseignant et protections :
    construit le 10 octobre 2026.** « Lien caché (énigme) » dans la fiche de
    création, pour l'adulte seul, avec le numéro gardé ou saisi ; la zone
    « Hors du récit · jamais imprimé » sous le texte, ses réglages (numéro,
    « Proposer comme choix », retrait) ; « Cacher ce choix (énigme) » ; pour
    l'élève, « Ton énigme doit conduire au numéro 38 ». La note de
    l'enseignant, par « /note » ou le bouton « Note », dont l'élève ne
    reçoit rien et que la base remet à sa place quand il enregistre. Le
    paragraphe protégé (« Protéger », « Retirer la protection »), fermé pour
    les élèves avec « Préparé par Mme Laurent », et le « + » qui ouvre un
    paragraphe au-dessus d'un bloc fermé. Schéma :
    `20261010230000_notes_de_l_enseignant.sql`.
    - **Vérifications levées :** V8 pour les notes (ni la page, ni les
      réponses, ni la recherche d'un poste ne les contiennent). Les
      scénarios 8 à 11 du prototype de l'éditeur sont réécrits dans
      `tests/parcours/proteger.spec.ts`.
    - **Critères qui attendent :** F05-AC05, AC08 et AC38 (contrôles des
      chemins, blocage du PDF, scène « à vérifier ») à l'étape 6 ; la moitié
      de F05-AC51 qui parle de « Remettre » à l'étape 4, et de la lecture
      d'essai à l'étape 6.
    - **Précisions prises en construisant, confirmées en bloc par le porteur
      le 11 octobre 2026 :**
      une liaison cachée ne mène qu'à une scène existante, et se crée sans
      libellé ; « Proposer comme choix » pose la phrase à la fin du texte ;
      un lien retiré peut se rétablir par « Annuler », le numéro restant
      fixé dans tous les cas ; une copie collée d'un paragraphe protégé
      n'est pas protégée ; Entrée à la fin d'un paragraphe protégé ouvre un
      paragraphe qui ne l'est pas ; une note glissée par un poste dans un
      texte par ailleurs inchangé est écartée sans rien garder à part.
  - **Lot 4 — objets et actions de jeu : construit le 10 octobre 2026.**
    « /objet » et le bouton « Objets », pour toute personne qui écrit, récit
    classique compris : la liste, la recherche, le nom écrit au curseur comme
    du texte ordinaire ; l'adulte ajoute un objet sans quitter la scène,
    l'élève lit « Liste tenue par Mme Laurent ». « /action » et le bouton
    « Action de jeu », pour l'adulte et l'élève « écriture et
    organisation » : paragraphe vide ou formule de la liste, « … »
    sélectionné dans une formule à compléter, « Formules… » et « Supprimer »
    sous l'action où l'on écrit ; bloc préparé pour l'élève « écriture et
    propositions », protégeable par l'enseignant ; presse-papiers et
    suppression selon les règles des choix. Schéma :
    `20261010240000_objets_et_actions.sql`.
    - **Scénario 14 du prototype** réécrit dans `tests/parcours/jeu.spec.ts`.
    - **Critères qui attendent :** la mise en valeur de l'action dans le
      livre et le lecteur (F04-AC17, AC18), la liste cachée au lecteur
      (F04-AC20), la feuille, le dé et les règles (F04-AC19, AC21 à AC24,
      AC31 à AC33) aux étapes 6 et 7.
    - **Défaut corrigé au passage,** qui datait du lot 2 : dans une scène
      vide, la fiche d'un choix ne se posait pas sous le bon bloc, le
      paragraphe vide n'ayant pas la même identité côté serveur et côté
      navigateur.
    - **Précisions prises en construisant, confirmées en bloc par le porteur
      le 11 octobre 2026 :**
      une action de jeu n'a pas de mise en forme (le livre la met en valeur
      lui-même) ; coupée en entier, elle part avec son bloc ; ajouter un
      objet ou une formule depuis la scène ouvre la rubrique « Objets et
      formules » de la préparation ; l'objet ajouté n'est pas écrit d'office
      dans le texte, il se retient ensuite dans la liste ; hors de son
      chapitre, un élève ne reçoit pas la liste des objets.
  - **Lot 5 — images, en bloc et sur la ligne : construit le 10 octobre
    2026.** « /image » et le bouton « Image », pour l'adulte seul : importer
    ou reprendre une image du projet, puis « Dans le texte » ou « Sur la
    ligne ». L'image en bloc : largeur en segments et en pourcentage, pleine
    page, « Remplacer l'image », « Ce que montre l'image », légende,
    « Supprimer », repère de prise ; préparée pour tous les élèves. L'image
    sur la ligne, à la hauteur du texte, dans un paragraphe de récit, une
    action de jeu ou une phrase personnalisée ; « [lune] » en texte simple.
    Fond transparent gardé, formats refusés nommés, import interrompu sans
    rien poser. Schéma : `20261010250000_images_dans_la_scene.sql`.
    - **Vérification levée :** V12 (images dans l'éditeur, en bloc et sur la
      ligne, que le prototype n'avait pas éprouvées) ; V8 pour les images
      qu'un poste peut lire. Parcours : `tests/parcours/images-scene.spec.ts`.
    - **Critères qui attendent :** l'image dans le livre, l'aperçu, le PDF
      et le lecteur (F10-AC16 pour l'impression, AC17 à AC19, la seconde
      moitié de AC20) aux étapes 6 et 7.
    - **Précisions prises en construisant, confirmées en bloc par le porteur
      le 11 octobre 2026 :**
      « petite » vaut 40 % de la page, « moyenne » 65 %, et le pourcentage
      libre va de 15 à 100 ; une image à fond transparent est gardée en
      WebP, ou en PNG si le navigateur ne sait pas l'écrire ; une image
      supprimée du texte reste parmi les images du projet ; pour un élève,
      « une image qui n'y était pas » se juge d'après les images que la
      scène a déjà portées, si bien qu'il peut y recopier un symbole déjà
      présent ; l'image en bloc d'une phrase copiée par un élève est écartée
      avec un message, comme l'action de jeu.
  - **Lot 6 — scènes voisines : construit le 10 octobre 2026.** Avant le
    texte, la fin de la scène d'où arrive le lecteur, avec la phrase de choix
    qui mène ici ; après, le début de celle où il repart, avec le libellé du
    choix ; une voisine à la fois, des onglets, « Ouvrir » ; une ligne pour
    une voisine sans texte ou d'un autre chapitre ; « lien caché » ; l'ordre
    du plan en récit classique. La case « Scènes voisines », cochée par
    défaut, tenue par le compte de l'adulte et par le profil de l'élève.
    Schéma : `20261010260000_scenes_voisines.sql`.
    - **Critères qui attendent :** la moitié de F04-AC10 qui parle de la
      remise et du livre (étapes 4 et 6) ; l'affichage pendant la relecture
      d'un texte remis, question ouverte de F04.3.
    - **Précisions prises en construisant, confirmées en bloc par le porteur
      le 11 octobre 2026 :**
      la case est à droite du titre de la copie, et non parmi les outils,
      trop nombreux ; les extraits ne s'affichent pas pendant qu'on lit un
      texte gardé à part ; une liaison cachée ne se montre à un élève que si
      l'autre scène est dans un chapitre qui lui est attribué, lecture
      ouverte ou non ; un extrait ne montre que du récit, ni action de jeu
      ni image en bloc.
- **Terminée quand :** sur deux postes, le porteur et un compte d'élève ont
  écrit des scènes reliées, avec images, objets et action de jeu ; un conflit
  provoqué exprès a été récupéré sans perte ; les scénarios des tests du
  prototype de l'éditeur, réécrits, passent.

### Étape 4 — Faire travailler la classe : prendre, remettre, relire, valider, suivre

- **Ce qu'elle permet :** l'élève voit « Mon travail », s'occupe d'une scène,
  la remet et la reprend ; l'enseignant relit, écrit une remarque, change
  l'état, encourage, suit l'avancement, imprime les fiches de rédaction ;
  l'auteur d'un projet personnel suit ses propres scènes.
- **Périmètre :** F06.3 (F06-AC04, AC06, AC07, AC10, AC38 à AC42, AC47, AC61,
  AC62, AC64 à AC66) ; F06.5 (F06-AC32 à AC37, AC54 à AC60, AC63) ; F07.1 ;
  F07.2 (F07-AC66, AC68) ; F07.3 (F07-AC15, AC16, AC24, AC25) ; F07.4
  (F07-AC17, AC18, AC21, AC22, AC52 à AC60) ; F07.5 (F07-AC50, AC51) ; F11.1
  (F11-AC01, AC02, AC13, AC14, AC24, AC25, AC93 à AC95) ; retrait d'un élève
  et ses scènes (F01-AC22, AC23, AC25).
- **Dépend de :** étape 3.
- **Vérifications levées :** V18, par une restauration réussie.
- **À régler avant de commencer :** rien. Arbitré en entretien le
  13 octobre 2026 et validé dans son ensemble par le porteur le même jour :
  le Suivi d'un projet personnel et ce que liste « Mon travail » (F06.5,
  F06-AC91, AC92, AC95 à AC97) ; les deux états du mode personnel (F11.1,
  F11-AC99) ; la scène de l'enseignant au Suivi (F06.3, F06-AC93, AC94) ;
  pas de fiches en mode personnel ni pour la scène de l'enseignant, la
  scène de trop, l'élève de plusieurs chapitres, le partage à défaire
  (F07.4, F07-AC69 à AC73) ; le parcours des encouragements (F07.5,
  F07-AC51 précisé, AC76 à AC86). Demandé par le porteur au même
  entretien : un plafond de scènes à écrire par élève, avec le complément
  d'un élève (F07.4, F07-AC74, AC75) ; l'élève ne voit un tampon que s'il
  en a un ; le classement entier chez l'enseignant seul. Ces critères
  s'ajoutent au périmètre de l'étape.
- **Autorisée le 13 octobre 2026,** pour elle seule, en deux temps :
  l'entretien, fait et validé ; la construction, sur cette validation, en
  local. Le schéma de la base change : les migrations s'appliquent à la
  vraie base sur accord du porteur, après une sauvegarde.
- **Construction : commencée le 13 octobre 2026, en local,** sur
  l'instruction du porteur, qui retient le découpage proposé. Sept lots, un
  commit local par lot ; les lots 1 à 4 sont construits, les trois autres
  restent à faire. Rien n'est poussé ni appliqué à la vraie base.
  1. états et relecture, côté enseignant — état sur le tampon, fiche de
     décision, remarque, validation suspendue, « Prête », scènes sans élève
     et mode personnel (schéma : état, remises, remarques) ;
  2. côté élève — remettre, modifier encore, lire selon l'état, la
     remarque ; prendre, rendre, reprendre à un camarade, annuler ; les
     critères de F08.1 reportés de l'étape 3 (schéma : gestes de l'élève) ;
  3. « Mon travail » et retrait d'un élève ;
  4. Suivi — vues « Scènes » et « Élèves », aide, retour au Suivi, scène
     suivante à valider, carte du projet, Suivi personnel ;
  5. fiches de rédaction — page, feuilles, partage, plafond, complément ;
  6. encouragements (schéma) ;
  7. essai de séance et restauration (V18).
  - **Lot 1 — états et relecture, côté enseignant : construit le
    13 octobre 2026.** Le tampon de l'en-tête ouvre « État de la scène » :
    cinq états quand un élève s'occupe de la scène, trois sans élève, deux
    dans un projet personnel, chacun avec ce qu'il change. La fiche « Votre
    relecture » ou « Pour le livre » porte l'étape suivante : valider,
    demander une reprise avec sa remarque facultative, « Prête pour le
    livre », le rappel des défauts d'écriture avant « prête », le second
    clic ignoré. La validation suspendue quand le texte ou l'état a changé
    depuis la lecture ; l'état qui attend l'enregistrement des
    corrections ; les onglets « Remis le… » et la fiche « Remises » ; les
    cinq tampons dans le chapitre, la recherche, les chemins et les scènes
    voisines. Schéma : `20261013100000_etats_et_relecture.sql`, appliqué à
    la base locale seulement. Choix techniques :
    [architecture](architecture.md#réalisation-de-létape-4-13-octobre-2026) ;
    écrans et écarts :
    [design](design.md#étape-4-construite-13-octobre-2026).
    - **Critères fermés :** F07-AC02 à AC05, AC08, AC14, AC15, AC23, AC25
      à AC27, AC31, AC61 à AC65 ; F11-AC01, AC02, AC13, AC14, AC93, AC94,
      AC99, et la première moitié de AC24 ; F06-AC47, AC55 pour les cinq
      états, AC94 pour l'état gardé ; F08-AC20, AC25 et la seconde moitié
      de AC21.
    - **Critères qui attendent :** ce que l'élève lit et fait d'une scène
      remise, relue ou validée, et la remise elle-même (F07-AC07, AC09 à
      AC13, AC16, AC24, AC28 à AC30, F08-AC19, AC31), au lot 2 — ici, une
      remise est posée dans la base telle que le lot 2 la posera ; la scène
      suivante à valider (F06-AC63) et la scène de l'enseignant au Suivi
      (F06-AC93), au lot 4 ; la même commande d'état à côté de l'aperçu
      (F11-AC95), le PDF définitif bloqué (seconde moitié de F11-AC24) et
      le changement de police (F11-AC25), à l'étape 6.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      la consigne se replie d'elle-même quand la scène ne s'écrit plus ;
      seule la dernière remise a son onglet, les précédentes s'ouvrant
      depuis « Remises », et deux remises du même jour portent l'heure ;
      « citez la sélection » n'est pas construit ; une scène sans élève ne
      peut être mise ni « À valider » ni « À reprendre », mais garde l'un
      de ces états si elle le portait quand l'enseignant se l'est
      attribuée ; chaque reprise demandée est gardée, même sans remarque
      écrite ; le rappel avant « prête » se fait d'après le texte qui vient
      d'être enregistré ; le message d'une validation suspendue dit ce qui
      a changé, sans nommer l'élève ni l'heure ; un élève qui tapait encore
      quand la scène est passée « À valider » ou « Validé » voit sa phrase
      gardée à part et est arrêté, comme pour tout refus (F08-AC19).
    - **Tests automatiques :** 512 passent — 127 sur les règles, 179 contre
      la base locale, 206 parcours joués dans un navigateur —, dont 44 pour
      ce lot (8, 23 et 13), chacun au nom de son critère. Captures :
      `npm run captures -- etape4` (401 à 417).
  - **Lot 2 — côté élève : construit le 13 octobre 2026.** Dans la scène :
    « Remettre à Mme Laurent » dans le pied de la copie, inactif tant que
    le texte est vide, la dernière phrase enregistrée d'abord ; « Modifier
    encore mon texte » ; ce que l'élève lit selon l'état (« Mme Laurent
    relit ce texte », « Validé par Mme Laurent », « Pour changer quelque
    chose, demande à Mme Laurent ») ; la remarque, seule et en grand à la
    première ouverture d'une reprise (« J'ai lu, j'écris »), puis à côté du
    texte, et repliée après la remise suivante ; « M'occuper de cette
    scène » sur celle d'un camarade, « Je ne m'en occupe plus », et
    « Annuler » sur place. Dans le chapitre : une case sur chaque scène
    qui peut se prendre, et la barre « Je m'en occupe », qui annonce celles
    d'un camarade. Schéma : `20261013110000_gestes_de_l_eleve.sql`, appliqué
    à la base locale seulement.
    - **Critères fermés :** F06-AC04, AC06, AC07, AC10, AC38 à AC42, AC62,
      AC64 à AC66 ; F07-AC01, AC07 à AC13, AC16, AC19, AC24, AC28 à AC30,
      AC66 à AC68 ; F08-AC19 et AC31 ; F03-AC19 ; la moitié de F05-AC51
      qui parle de « Remettre ».
    - **Critères qui attendent :** la répartition des fiches, non
      exclusive (F06-AC61), au lot 5.
    - **Précisions prises en construisant, confirmées par le porteur le 17 octobre 2026 :**
      dans une scène que personne n'a prise, l'élève écrit sans s'en
      occuper, et c'est la remise qui la met à son nom ; la page de la
      scène ne propose donc de prendre que la scène d'un camarade, le
      chapitre restant l'endroit où l'on prend une scène libre ; une case
      n'apparaît que sur les scènes qu'on peut prendre (ni la sienne, ni
      celle de l'enseignant, ni une scène remise ou validée) ; « Annuler »
      est proposé tant qu'on reste sur la page, la base le refusant après
      une demi-heure ou si la scène a changé de main entre-temps ; le
      texte remis est conservé sans les notes de l'enseignant ; la
      remarque se lit pendant la reprise et après la remise qui la suit,
      plus une fois la scène validée, et par les seuls élèves du chapitre,
      lecture ouverte ou non ; « J'ai lu, j'écris » est retenu par la base,
      si bien que la fiche ne revient pas sur un autre poste ; « Modifier
      encore ce texte » n'est proposé ni à l'élève arrêté ni sur la scène
      de l'enseignant ; sur la carte d'une scène à reprendre, le bouton dit
      « Reprendre » ; sans remarque écrite, la fiche dit « Pas de remarque
      écrite. Si tu ne sais pas quoi changer, demande à Mme Laurent. »,
      sans « Elle ».
    - **Tests automatiques :** 552 passent — 127 sur les règles, 204 contre
      la base locale, 221 parcours —, dont 40 pour ce lot (25 et 15).
      Captures 421 à 432.
  - **Lot 3 — « Mon travail » et retrait d'un élève : construit le
    13 octobre 2026.** « Mon travail » liste les scènes dont l'élève
    s'occupe, par urgence — à reprendre, en cours, texte vide, remises,
    validées —, une seule portant le bouton plein ; sous la liste, les
    scènes qui restent à prendre dans son chapitre, et « Choisir une
    scène » quand rien ne l'attend. « Retirer de la classe » retire l'élève
    de ses chapitres : ce qu'il écrivait redevient « En cours », « Pas
    encore prise » ; ce qu'il a remis ou fini garde son prénom (« Bilal
    s'en occupait ») ; sa scène « À valider », renvoyée, devient « En
    cours », sans élève ; son profil reste proposé à l'inscription s'il a
    écrit. Schéma : `20261013120000_retrait_d_un_eleve.sql`, appliqué à la
    base locale seulement.
    - **Critères fermés :** F06-AC95 à AC97, AC33 pour « Mon travail » ;
      F01-AC22, AC23, AC25 ; F08-AC17 pour la ligne de « Mon travail ».
    - **Changement de règle, dit au porteur avant de poursuivre, confirmé
      par lui le 14 octobre 2026 :** un élève retiré d'un chapitre, et non
      de la classe, garde lui aussi son prénom sur les scènes qu'il a
      remises ou finies. La règle du 10 octobre 2026 lui retirait toutes
      ses scènes ; elle date d'avant les états. F06.3 accordée.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      « Mon travail » est une liste, une ligne par scène, et non la grille
      de cartes de la maquette ; une scène où l'élève est arrêté s'y range
      après ce qu'il peut écrire, avant ce qu'il a remis ; la ligne d'une
      scène à reprendre dit « Mme Laurent te demande de reprendre ton
      texte. », qu'une remarque soit écrite ou non ; une scène validée sans
      élève ne compte pas parmi les scènes à prendre ; « Annuler », après un
      retrait, rend à l'élève ses chapitres et les scènes qu'il écrivait si
      personne ne les a prises, pendant une heure au plus ; réinscrit plus
      tard, il retrouve son code, pas ses chapitres ; un profil retiré
      n'est proposé à l'inscription que s'il a enregistré ou remis un
      texte ; l'entrée « Tester la lecture » de la maquette attend
      l'étape 5.
    - **Tests automatiques :** 570 passent — 133 sur les règles, 210 contre
      la base locale, 227 parcours —, dont 18 pour ce lot (6, 6 et 6).
      Captures 441 à 447.
  - **Lot 4 — Suivi : construit le 13 octobre 2026.** L'onglet Suivi d'un
    projet : l'écran d'aide à l'ouverture, « Ne plus afficher » et le bouton
    « Aide » ; le rappel des élèves sans chapitre et celui des textes gardés
    à part ; la vue « Scènes », par chapitre, avec les filtres Chapitre et
    Élève (« Moi » compris), les deux sélections par élève, les tampons
    d'état en filtres et leur légende ; la vue « Élèves » ; l'aucun-résultat
    qui nomme les filtres ; « Retour au Suivi », qui rend les filtres et
    l'endroit quitté ; la scène suivante à valider ; sur la carte du projet,
    les scènes à valider avec « Voir » et la part des scènes prêtes ; le
    Suivi d'un projet personnel, le même écran sans ce qui concerne les
    élèves. Sans changement de schéma.
    - **Critères fermés :** F06-AC32, AC34 à AC37, AC54 à AC56, AC58 à
      AC60, AC63, AC91 à AC93.
    - **Critères qui attendent :** le bouton des fiches de rédaction et les
      fiches des scènes listées (F06-AC57), au lot 5 ; la colonne
      « Encouragements » et le classement de la vue « Élèves », au lot 6 ; le
      Suivi filtré sur les scènes à finir, ouvert depuis le Livre
      (F11-AC78), à l'étape 6.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      les filtres vivent dans l'adresse de la page, si bien qu'ils tiennent
      d'eux-mêmes pendant la visite et repartent de « Toutes » à chaque
      entrée par l'onglet ; l'endroit quitté est retenu par l'onglet du
      navigateur, non par le compte ; dans la vue « Élèves », les élèves
      sans chapitre viennent en tête, puis l'ordre des prénoms ; « Aucune
      scène modifiable » se dit d'un élève dont aucun chapitre n'a de scène
      « En cours » ou « À reprendre » que l'enseignant ne s'est pas
      attribuée ; la part des scènes prêtes, sur la carte du projet, ne
      compte pas les scènes hors du livre ; la scène suivante à valider
      n'est proposée qu'après une décision prise sur une scène « À
      valider » ; une scène dont l'élève a quitté le chapitre porte « Bilal
      s'en occupait » dans « Qui s'en occupe » ; la légende dit « L'élève
      écrit, ou vous écrivez » pour « En cours », la critique ayant relevé
      que l'adulte écrit aussi.
    - **Tests automatiques :** 589 passent — 144 sur les règles, 210 contre
      la base locale, 235 parcours —, dont 19 pour ce lot (11 et 8).
      Captures 461 à 476.
  - **Lot 5 — fiches de rédaction : construit le 13 octobre 2026.** Le
    bouton « Imprimer les fiches de rédaction » du Suivi, ouvert sur les
    scènes listées ; la page des fiches, avec sa liste à cocher, « Ajouter
    les textes vides », « à reprendre », « Tout décocher » ; la feuille
    compacte (consigne, texte déjà écrit, image, reprise demandée, choix de
    fin, aucune place pour écrire) ; une feuille par chapitre ou par élève,
    la seule feuille d'un élève choisi, « À la suite, à découper » ; le
    partage des scènes sans élève entre les élèves de leur chapitre, donné à
    « Répartir et imprimer » après un message, annulable sur place ; « Au
    plus n scènes à écrire par élève » et le complément d'un élève. Sans
    changement de schéma.
    - **Critères fermés :** F06-AC57, AC61 ; F07-AC17, AC18, AC21, AC22,
      AC52 à AC60, AC69 à AC75.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      une scène remise, validée ou prête ne se choisit pas (« plus rien à
      écrire »), comme la scène sans consigne et celle de l'enseignant ; la
      page s'ouvre en « par élève » quand le Suivi était réduit aux scènes
      dont un élève s'occupe, en « par chapitre » sinon ; sans filtre au
      Suivi, toutes les scènes qui peuvent l'être sont cochées ; les scènes
      d'un partage sont données dans l'ordre du chapitre, part après part,
      pour que chacun garde des scènes voisines ; à égalité complète,
      l'ordre des prénoms départage ; le nombre se règle dans le panneau
      « Réglages », en « par élève », tous élèves affichés, quand des
      scènes cochées sont sans élève ; il vaut 4 sans rien régler (F07.4,
      « Réglages par défaut », décidé par le porteur le 13 octobre) ; ne sont signalés à compléter que
      les élèves d'un chapitre où une scène cochée est encore libre ;
      plusieurs élèves complétés sont servis dans l'ordre où on les clique ;
      répartir et compléter ne se cumulent pas, le dernier demandé
      l'emporte ; la feuille d'un élève de plusieurs chapitres range ses
      scènes par chapitre ; l'image imprimée est la première posée dans la
      scène ; la fenêtre d'impression est celle du navigateur, et
      l'application ne sait pas si la feuille est sortie.
    - **Tests automatiques :** 616 passent — 157 sur les règles, 211 contre
      la base locale, 248 parcours —, dont 27 pour ce lot (13, 1 et 13).
      Captures 481 à 491.
  - **Lot 6 — encouragements et classement : construit le 13 octobre
    2026.** Sur la page d'une scène, la fiche « Encouragements pour
    Bilal » et ses trois tampons, « Effort », « Fine plume »,
    « Créativité » : un clic donne, un second retire ; le tampon d'un élève
    d'avant, « Effort, pour Alice » ; rien à donner sans élève, sur la scène
    de l'enseignant ou sur un texte vide. Côté élève, le tampon reçu sur sa
    scène et sur sa ligne de « Mon travail », ses totaux, et, si
    l'enseignant le montre, les trois premiers de chaque catégorie et son
    propre total. Au Suivi, vue « Élèves », la colonne « Encouragements »,
    le classement, « Montrer le classement aux élèves » et « Voir la
    suite ». Migration `encouragements`, appliquée à la base locale
    seulement : la table des tampons, le réglage du projet, la fonction de
    l'enseignant et celle du poste.
    - **Critères fermés :** F07-AC50, AC51, AC76 à AC86.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      le tampon d'un élève d'avant se lit sur la fiche et ne s'y retire
      pas ; un tampon déjà donné se retire toujours, même si le texte a été
      vidé depuis ; un tampon reste compté quand sa scène est dans la
      corbeille, et disparaît avec elle si elle est supprimée pour de bon ;
      l'élève qui ne s'occupe plus d'une scène y voit encore le tampon
      qu'il y a reçu ; une ligne du classement commence par le nombre de
      tampons, non par un rang ; l'élève qui est parmi les trois premiers y
      lit son prénom en gras, sans ligne « Toi » ; une catégorie où
      personne n'a de tampon n'a pas de colonne ; quand la classe a plusieurs
      histoires, « Mon travail » range les encouragements par histoire ; la colonne du
      Suivi reste vide pour l'élève sans aucun tampon ; les trois
      signes sont des marches, une plume et une ampoule, à l'encre graphite.
    - **Tests automatiques :** 639 passent — 164 sur les règles, 219 contre
      la base locale, 256 parcours —, dont 23 pour ce lot (7, 8 et 8).
      Captures 501 à 513.
  - **Lot 7 — essai de séance et restauration : préparé le 13 octobre
    2026, l'essai du porteur restant à faire.** Un parcours joue une séance
    entière à trois postes, sans rien semer en cours de route : deux élèves
    prennent chacun une scène, écrivent, remettent ; l'enseignante relit
    depuis le Suivi, demande une reprise, valide, encourage, déclare prête
    (`tests/parcours/seance.spec.ts`). Le mode d'emploi de la séance d'essai
    et de la restauration est dans `app/README.md`, « Jouer une séance
    d'essai, puis restaurer ». Sans changement de schéma.
    - **V18, en local :** sauvegarde de la base locale au schéma de
      l'étape 4, écritures d'une séance, restauration : la base revient à
      l'identique (comptes, classes, récit, textes, remises, remarques,
      encouragements), le compte reste connecté, le mot de passe et les
      codes de la classe d'essai se relisent, les tests contre la base
      passent sur la base restaurée. Défaut trouvé et corrigé : la remise
      à zéro de la base locale effaçait la liste des fichiers importés,
      les fichiers restant sur le disque ; la restauration locale la met
      de côté et la remet. Les fichiers eux-mêmes ne sont toujours pas dans
      la sauvegarde : le porteur garde ses originaux.
    - **À dire au porteur :** la restauration vers la vraie base porte
      d'abord le schéma de l'application dans cette base, donc les quatre
      migrations de l'étape 4 tant qu'elles n'y sont pas ; elle n'a jamais
      été jouée. Recommandé : jouer l'essai et la restauration en local,
      et restaurer la vraie base au moment de mettre l'étape 4 en ligne,
      après une sauvegarde.
    - **Tests automatiques :** 640 passent — 164 sur les règles, 219 contre
      la base locale, 257 parcours —, dont 1 pour ce lot ; 641 avec le
      parcours des cases « Toutes les scènes » et de chapitre, ajouté le
      même jour à la page des fiches, reprise sur deux retours du porteur
      (`docs/design.md`, « Étape 4 construite », lot 5) : le second range
      tous les réglages derrière un bouton.
    - **Réglages gardés, le 14 octobre 2026, à sa demande :** ils sont
      gardés avec le compte (F07.4). Migration
      `20261014100000_reglages_des_fiches` : une colonne `reglages_fiches`
      au compte de l'enseignant, que lui seul modifie. Appliquée à la vraie
      base par le porteur le 14 octobre 2026, après sa sauvegarde
      (`sauvegardes/2026-10-14-13-24`), puis le code poussé : en ligne
      jusqu'au commit `d1c89b0`.
  - **Mise en ligne, le 13 octobre 2026, à la demande du porteur, qui
    veut essayer en ligne :** vraie base sauvegardée par lui
    (`sauvegardes/2026-10-13-19-46`), les quatre migrations de l'étape
    (`etats_et_relecture`, `gestes_de_l_eleve`, `retrait_d_un_eleve`,
    `encouragements`) appliquées par lui, puis le code poussé : en ligne
    jusqu'au commit `fa166df`. Ne plus modifier ces migrations : toute
    reprise du schéma passe par une nouvelle. La restauration de la vraie
    base n'a pas été jouée.
- **Lectures prises pour construire, annoncées au porteur, sans objection
  à la validation :** de plusieurs scènes cochées dont une vient d'être
  prise, l'élève reçoit les libres et lit laquelle ne l'était plus ;
  « Annuler », après avoir pris ou rendu une scène, tient tant qu'il reste
  sur la page ; la remarque montrée seule à la première ouverture (« J'ai
  lu, j'écris ») se construit comme dans la maquette et se juge en séance.
- **Terminée quand :** le porteur a joué une séance entière avec plusieurs
  comptes d'élèves, de la prise d'une scène à sa validation, puis restauré la
  base depuis une sauvegarde. **C'est le seuil « ma classe ».**
- **Terminée le 14 octobre 2026, sur décision du porteur :** il tient les
  essais côté élève pour bons et ne veut pas jouer la séance maintenant ; le
  parcours automatique d'une séance entière à trois postes en tient lieu
  (`tests/parcours/seance.spec.ts`). V18 est levée en local (restauration
  réussie à l'identique, le 13 octobre). Reste dû avant la première séance
  avec de vrais élèves, au titre de « Avant de saisir des prénoms d'élèves
  réels » : une restauration réussie de la vraie base. **Faite le
  15 octobre 2026,** en mettant l'étape 5 en ligne : la vraie base restaurée
  depuis la sauvegarde `2026-10-15-14-18`, prise après les migrations, revient
  avec le même nombre de lignes dans chaque table, et `npm run
  verifier:production` passe. V18 est levée pour la vraie base.

### Étape 5 — Lire le récit à l'essai et contrôler les chemins

- **Ce qu'elle permet :** lire le récit depuis son départ en suivant les
  choix, avec la feuille d'aventure et le dé ; jouer une énigme ; voir la
  liste des problèmes de chemins et leur gravité.
- **Périmètre :** F09.1 (F09-AC01 à AC03, AC11 à AC14) ; F09.2 (F09-AC04 à
  AC10, AC15, AC16), le blocage du PDF définitif se fermant à l'étape 6 ;
  feuille et dé à l'écran (F04-AC21, AC31, AC32).
- **Dépend de :** étape 3 ; indépendante de l'étape 4.
- **À régler avant de commencer :** rien de bloquant. Arbitré en entretien
  le 14 octobre 2026, réponse par réponse, en trois séries, et validé dans
  son ensemble par le porteur le même jour (« ok ») :
  - ce que la lecture rencontre — choix sans destination ou vers une scène
    supprimée, scène vide, scène exclue lue par l'adulte avec « Hors du
    livre », scène sans choix ni fin ; le numéro d'une énigme saisi, avec
    « Passer l'énigme » (F09.1, F09-AC17 à AC20, F05.1) ;
  - lecture d'essai, contrôles et PDF : la destination Livre, sa ligne
    d'étapes et « Vérifier les chemins » entière se construisent ici,
    l'aperçu et les trois autres étapes à l'étape 6, la gravité calculée
    par une seule règle que le PDF reprendra (F09.1) ;
  - les branches déjà lues, marquées le temps de la page ; les entrées de
    l'adulte et de l'élève ; le départ de l'élève ; ce que reçoit son
    poste ; une seule lecture avec le lecteur en ligne, construite ici pour
    l'étape 7 (F09.1, F09-AC21 à AC23) ;
  - « À regarder » de Chemins gardé pour l'écriture, relié au Livre par
    « Voir dans les chemins » ; « Sans destination » en ambre dans
    l'éditeur ; départ, fins et « Sans suite » montrés à l'élève (F09.2,
    F03.1, F03-AC50 révisé) ; précisions de « Vue Chemins reprise »
    confirmées en bloc, mini-carte repliable, cartes non déplaçables
    (F03.1) ;
  - dans « Vérifier les chemins », la tâche vide sans coche tant qu'il
    reste des scènes à finir, l'aide qui ne revient pas avant la visite
    suivante, le rappel « à savoir » replié (F11.6, F04.2).

  Ces critères s'ajoutent au périmètre de l'étape, avec ceux de F11.6 qui
  portent sur « Vérifier les chemins » : F11-AC73, AC75, AC79 et, pour ce
  qui touche cette étape, AC89.
- **Autorisée le 14 octobre 2026,** pour elle seule, en deux temps : un
  entretien court sur les points ouverts de F09 (destination absente,
  branches déjà parcourues, articulation entre lecture d'essai, contrôles et
  PDF, deux propositions non arbitrées), puis la construction, après sa
  validation. Entretien fait et validé le 14 octobre 2026 ; la
  construction, autorisée par cette validation, se fait en local dans une
  nouvelle conversation, commencée le 14 octobre 2026 (plus bas).
- **Découpage retenu par le porteur le 14 octobre 2026 :** cinq lots, un
  commit local par lot.
  Le schéma change deux fois ; le contenu de chaque migration est dit au
  porteur avant d'être écrit, et rien ne s'applique à la vraie base sans
  son accord, après une sauvegarde.
  1. **Contrôles du livre** — la règle unique de F09.2 sur le livre entier :
     départ, scène sans issue, choix sans destination, vers une scène
     supprimée ou exclue, scène prête vide, passage inaccessible, fin hors
     d'atteinte, sortie non assurée, numéro fixé devenu impossible, rappel
     « actions de jeu sans feuille » ; gravité ; défauts d'écriture d'une
     scène à finir reportés. Sans écran ni schéma (F09-AC04 à AC08, AC15,
     AC16 ; F05-AC05).
  2. **Destination Livre et « Vérifier les chemins »** — ligne d'étapes,
     trois étapes fermées jusqu'à l'étape 6, aide à l'ouverture, quatre
     tâches, points avec « Ouvrir la scène » (sur le choix, panneau
     ouvert), « Marquer comme fin », « C'est voulu » et sa durée, « Voir
     dans les chemins » ; acceptés repliés ; « J'ai vérifié les chemins »,
     gardée quand une scène est rouverte ; « Retour au Livre » depuis la
     scène. Schéma : avertissements acceptés et déclaration de l'étape
     (F11-AC73, AC75, AC79, AC89 pour cette étape ; F09-AC10 pour ce qui
     ne dépend pas du PDF).
  3. **Lecture d'essai de l'adulte** — la lecture commune avec le futur
     lecteur en ligne (passage, phrases du livre, énigme, feuille, dé,
     parcours), « Par où commencer ? », bandeau de l'essai, « déjà lu »,
     « Lire à l'essai d'ici », 390 px (F09-AC03, AC13, AC14, AC17 à AC21 ;
     F05-AC09 pour la lecture ; F04-AC21, AC31, AC32).
  4. **Lecture d'essai de l'élève** — la fonction de la base qui lui donne
     ce qu'il peut lire, son entrée, son départ, la sortie de périmètre, la
     lecture ouverte ; départ, fins et « Sans suite » dans ses chemins.
     Schéma : cette fonction, sans table (F09-AC01, AC02, AC11, AC12, AC22,
     AC23 ; F06-AC48 pour la lecture ; F03-AC50 révisé).
  5. **Chemins, retouches et essai** — mini-carte repliable, « Sans
     destination » en ambre dans l'éditeur, scène désignée à l'arrivée par
     « Voir dans les chemins » ; un parcours joué de bout en bout et le mode
     d'emploi de l'essai du porteur dans `app/README.md`.
- **Construction, commencée le 14 octobre 2026,** en local, un commit par
  lot ; rien n'est poussé ni appliqué à la vraie base.
  - **Lot 1 — contrôles du livre : construit le 14 octobre 2026.** Une
    seule règle, `controler` (`app/src/domaine/controles.ts`), sur le livre
    entier : chaque point avec sa gravité, son étape, sa tâche, sa clé et
    sa phrase courte ; le serveur lui donne le plan, la feuille et les
    scènes qui portent une action de jeu (`app/src/serveur/controles.ts`).
    Ni écran ni schéma. Choix techniques :
    [architecture](architecture.md#réalisation-de-létape-5-14-octobre-2026).
    Essayée sur « Les passeurs de brume » chargé en local, marais compris.
    - **Critères fermés pour la règle,** leur affichage attendant le
      lot 2 : F09-AC05 à AC08, AC15 pour l'avertissement, AC16 pour ce qui
      est présenté, la moitié de AC04 (le point désigne le choix, rien
      n'est redirigé) ; F05-AC05 ; F05-AC08 pour le point bloquant ;
      F04-AC33 pour le rappel, qui ne paraît que dans les contrôles.
    - **Critères qui attendent :** l'affichage de ces points, au lot 2 ;
      le PDF définitif refusé, le PDF de travail et sa page des problèmes
      (F09-AC04, AC09, AC10, F05-AC08), le rappel à la demande du PDF
      définitif (F04-AC33), à l'étape 6 ; le rappel au partage (F09-AC15),
      à l'étape 7. Les contrôles d'images et de marges (F10, F11.2)
      s'ajouteront à la même règle à l'étape 6.
    - **Précisions prises en construisant, confirmées par le porteur le
      14 octobre 2026 :** la fin hors d'atteinte est un groupe de scènes accessibles qui se
      renvoient l'une à l'autre sans chemin vers une fin ni vers une autre
      scène — une boucle fermée, ou une scène qui ne mène qu'à elle-même —,
      signalé une fois, sur la première scène qu'on y rencontre ; une scène
      seule sans suite reste une impasse ; une telle boucle dont un chemin
      reste à relier n'est pas signalée, sa sortie étant sans doute ce
      chemin ; sans départ, ou un départ hors du livre, seul le départ
      manquant se dit, chaque scène étant sinon inaccessible ; une scène
      vide n'est contrôlée que comme vide, sans être dite impasse ; une fin
      dont la seule suite est une énigme n'est pas une sortie non assurée ;
      un choix vers une scène supprimée ou exclue est, comme le choix sans
      destination, un défaut d'écriture reporté tant que sa scène est à
      finir ; la sortie non assurée et le numéro impossible ne le sont pas ;
      un numéro fixé sans énigme qui y mène se dit « Un numéro fixé
      n'existe plus. », et deux scènes fixées au même numéro « Deux scènes
      doivent porter le même numéro. ».
    - **Décidé par le porteur le 14 octobre 2026, sur recommandation :**
      sur l'histoire d'essai, une scène que rien ne relie (S025, au gué)
      rendait inaccessibles les trente-deux scènes du marais qui en
      dépendent, trente-trois avertissements pour une seule cause. Une
      seule carte par scène où aucun chemin ne mène, qui dit le nombre de
      scènes qui n'ont pas d'autre accès ; un seul « C'est voulu » pour le
      groupe (F09.2, « Passage inaccessible, un seul point par cause »).
      Migration du lot 2 acceptée le même jour.
    - **Tests automatiques :** 21 de plus, chacun au nom de son critère —
      19 sur la règle, 2 contre la base locale.
  - **Lot 2 — destination Livre et « Vérifier les chemins » : construit le
    14 octobre 2026.** La ligne d'étapes et ses marques, l'aide à
    l'ouverture, les quatre tâches et leurs points, « Marquer comme fin »,
    « C'est voulu » et « 2 acceptés · Revoir », « Voir dans les chemins »,
    « Ouvrir la scène » sur le choix à relier, son panneau ouvert, « Retour
    au Livre » depuis la scène et le chapitre, le rappel « à savoir »,
    « J'ai vérifié les chemins ». « Relire » montre ses scènes à finir et
    ses erreurs graves, l'étape 6 lui donnant l'aperçu ; « Mettre en page »
    et « Imprimer et partager » sont fermées. Schéma :
    `20261014110000_verifier_les_chemins.sql`, appliqué à la base locale
    seulement — un journal daté des changements de chemins plutôt que deux
    compteurs par scène, pour qu'aucun enregistrement ne verrouille une
    autre scène
    ([architecture](architecture.md#réalisation-de-létape-5-14-octobre-2026)).
    Écrans et écarts :
    [design](design.md#étape-5-construite-14-octobre-2026). Livre d'essai
    où figure chaque cas : `npm run livre:essai`.
    - **Critères fermés :** F11-AC73, AC75, AC79, AC89 ; F09-AC24 ;
      l'affichage de F09-AC05 à AC08, AC15, AC16 ; F04-AC33 pour les
      contrôles ; F09-AC10 pour ce qui ne dépend pas du PDF (aucune commande
      ne passe outre un point bloquant).
    - **Critères qui attendent :** « Tester la lecture », au lot 3 ; la
      scène désignée à l'arrivée par « Voir dans les chemins », au lot 5 ;
      le PDF définitif refusé et la dernière étape quittée, retrouvée à
      l'ouverture du Livre, à l'étape 6.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      « J'ai vérifié les chemins » attend que toutes les scènes soient
      prêtes, comme « J'ai relu le livre » (F11-AC88) — la maquette la
      laissait poser en septembre ; posée, elle est gardée quand une scène
      est rouverte, avec une ligne qui le dit ; « Relire » s'ouvre, avec sa
      marque, sur une ligne qui dit qu'elle arrive avec l'aperçu, sans
      cadenas ; la phrase d'un point nomme le choix ; l'action propre d'une
      carte en petit bouton, sur la même ligne que les deux liens ; sans
      départ, « Choisir le départ » mène à « Parties et chapitres » ; une
      acceptation tient tant que les chemins de ses propres scènes n'ont pas
      changé, un changement plus haut dans le récit ne la rouvrant pas ; le
      Livre s'ouvre sur « Vérifier les chemins » tant que l'étape 6 n'est
      pas construite ; sur téléphone, la ligne ne garde que les pastilles.
    - **Tests automatiques :** 30 de plus, chacun au nom de son critère —
      8 sur les règles, 4 contre la base locale, 5 parcours, et la mise à
      jour de ceux du lot 1.
  - **Lot 3 — lecture d'essai de l'adulte : construit le 14 octobre 2026.**
    La lecture commune, construite une fois pour l'essai et le futur lecteur
    en ligne (`app/src/composants/lecture/`, règles dans
    `app/src/domaine/lecture.ts`) : le passage sur la page blanche du livre,
    les phrases de choix du livre activables, l'encadré d'énigme, la feuille
    d'aventure et le dé, « Parcours · n » qui ouvre la liste, « Passage
    précédent », « Recommencer », « Quitter ». La lecture d'essai y ajoute
    son bandeau, sur le fond à la teinte du chapitre. Entrées : « Par où
    commencer ? » (départ, ou scène trouvée par la recherche), « Tester la
    lecture » à la dernière tâche de « Vérifier les chemins », « Lire à
    l'essai d'ici » dans le menu ⋯ de la scène. Sans schéma.
    - **Critères fermés :** F09-AC03, AC13, AC14, AC20, AC21 ; la part de
      l'adulte de F09-AC17, AC18, AC19 ; F05-AC09 pour la lecture ;
      F04-AC21, AC31, AC32.
    - **Critères qui attendent :** la part de l'élève de F09-AC17, AC18,
      AC19, au lot 4 ; le lecteur en ligne, qui reprendra la même lecture, à
      l'étape 7.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      l'encadré d'énigme porte « Énigme », le champ « Numéro trouvé », « Y
      aller », puis « Passer l'énigme » avec, pour l'adulte, le numéro
      attendu ; « Ouvrir la scène » puis « Retour à la lecture d'essai »
      retrouve le parcours, les « déjà lu » et la feuille, que « Quitter »
      efface ; « Quitter » ramène au Livre ou à la scène d'où l'on est parti ;
      une fin qui porte des choix les montre, puis la marque de fin et
      « Recommencer » ; un choix vers une scène hors du livre se lit avec
      « … » à la place du numéro et se suit ; le parcours nomme chaque
      passage par son numéro, sa référence et son titre ; la feuille est à
      droite du texte à partir de 1 100 points, en barre basse en dessous ;
      en récit classique, « Scène suivante » suit l'ordre du plan, sans marque
      de fin.
    - **Tests automatiques :** 14 de plus, chacun au nom de son critère —
      8 sur les règles, 6 parcours.
  - **Lot 4 — lecture d'essai de l'élève : construit le 14 octobre 2026.**
    Migration acceptée par le porteur le même jour : une seule fonction,
    `lecture_du_poste(projet)`, que seul le poste d'un élève appelle — les
    chapitres qu'il lit (les siens, ou tous quand la lecture est ouverte),
    pour chacune de leurs scènes le titre, le texte sans les notes, le repère
    de fin et la place dans le plan, ni consigne, ni état, ni « hors du
    livre » ; pour les choix qui sortent de ses chapitres, seulement si la
    scène visée existe ; le départ du livre quand la lecture est ouverte ; de
    la préparation, la feuille, le dé, les règles du jeu, la formule de
    renvoi et la marque de fin. Les numéros viennent de la fonction qui
    existe déjà ; une scène exclue du livre se lit sans numéro.
    **Construit le 14 octobre 2026.** « Lire à l'essai » dans la barre de
    l'élève, à côté de « Mon travail » ; l'écran de départ, conçu avec
    impeccable puis critiqué en deux lectures séparées sur captures
    (28/40 informée, 25/40 indépendante ; corrigé aussitôt, sans nouvelle
    mesure) ; la lecture commune, sans référence, ni état, ni « Hors du
    livre », avec la sortie de périmètre ; la lecture ouverte ; dans ses
    chemins, « Départ du livre », « Fin de l'histoire » et « Sans suite ».
    Schéma : `20261014120000_lecture_du_poste.sql`, base locale seulement.
    - **Critères fermés :** F09-AC01, AC02, AC11, AC12, AC22, AC23 ; la
      part de l'élève de F09-AC17, AC18, AC19 ; F06-AC48 pour la lecture ;
      F03-AC50 révisé.
    - **Critères qui attendent :** aucun de ce lot.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      l'entrée est un lien de la barre, « Lire à l'essai », qui va droit à
      l'histoire quand l'élève n'en a qu'une ; les titres disent tous
      « Depuis… » — « Depuis le départ du livre » (« Commencer le livre »),
      « Depuis le début de ton chapitre » (le cahier, « Commencer au
      début »), « Depuis une scène » (« Chercher une scène à lire », qui
      montre l'extrait trouvé) ; le départ d'un chapitre est sa première
      scène, dans l'ordre du plan, où aucun choix du chapitre ne mène ;
      l'élève sans chapitre lit « Demande à Mme Laurent de t'en donner un. »
      et « Retour à Mon travail » ; la sortie garde la teinte du passage
      d'où l'on vient et porte « Revenir au passage précédent » en bouton ;
      pour tous, adulte compris : « Parcours · 2 passages », « Recommencer »
      discret, absent au premier passage, suivi d'un message « Annuler »,
      et « pas encore de suite » ou « à relier » avec un sablier plutôt
      qu'un triangle ; sur téléphone, la barre de l'élève tient sur une
      ligne et, sous 480 points, sa gommette remplace son prénom.
    - **Tests automatiques :** 9 de plus — 3 contre la base locale, 5
      parcours, et F03-AC50 révisé sur la règle des chemins. Captures :
      `npm run captures -- etape5` (501 à 513).
  - **Lot 5 — Chemins, retouches et essai : construit le 14 octobre 2026.**
    La mini-carte de « Chemins » se replie d'une croix dans son coin, en un
    bouton « Mini-carte » qui la rouvre, et reste repliée sur ce poste ;
    « Sans destination » est en ambre dans l'éditeur — le point ambre de
    « Chemins », et la case du numéro vide hachurée d'ambre ; la scène d'un
    point ouvert par « Voir dans les chemins » est désignée et amenée à
    l'écran, par le mécanisme de F03-AC25 que le Livre emploie. Un parcours
    joue l'essai de bout en bout (`tests/parcours/essai-etape5.spec.ts`) ;
    le mode d'emploi de l'essai du porteur est dans `app/README.md`,
    « Essayer l'étape 5 ». Sans schéma.
    - **Critères fermés :** les reprises du 14 octobre en F03.1 (mini-carte
      repliable, « Sans destination » en ambre) ; la scène désignée de
      F09.2, « Récupération ».
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      la mini-carte repliée le reste sur ce navigateur, d'un chapitre et
      d'une visite à l'autre, et non avec le compte ; la case du numéro
      d'un choix sans destination passe aussi à l'ambre.
    - **Tests automatiques :** le repli de la mini-carte et la scène
      désignée s'ajoutent aux parcours existants ; un parcours de plus, de
      bout en bout. Captures : `npm run captures -- etape5` (521 à 523).
  - **Repris sur décision du porteur, le 14 octobre 2026, après avoir vu la
    lecture :** la feuille d'aventure est fermée au départ, ouverte par
    « Ma feuille » (avec le résumé de ses compteurs) ou par une action de
    jeu, dans la marge droite sur grand écran, sans déplacer le texte ;
    pour l'adulte, l'élève et le futur lecteur en ligne
    ([design](design.md#étape-5-construite-14-octobre-2026)).
- **Construite le 14 octobre 2026,** en local, ses cinq lots commités, deux
  migrations (`verifier_les_chemins`, `lecture_du_poste`). **En ligne le
  15 octobre 2026,** à la demande du porteur, jusqu'au commit `6ed2816` : vraie
  base sauvegardée, les deux migrations appliquées, 200 tests unitaires,
  228 contre la base et 278 parcours passés avant de pousser, puis la vraie
  base restaurée depuis une sauvegarde (étape 4, « Reste dû »). Ne plus
  modifier ces migrations. **Terminée le 15 octobre 2026,** après l'essai du
  porteur (« étape 5 terminée »).
- **Terminée quand :** le porteur a lu son récit de bout en bout et corrigé
  ce que les contrôles signalaient ; un élève a lu ses chapitres.

### Étape 6 — Composer et imprimer le livre

- **Ce qu'elle permet :** voir le livre en pages, le relire, vérifier ses
  chemins, le mettre en page, régler les pages de présentation, réordonner
  les passages, produire le PDF de travail et le PDF définitif, envoyer le
  fichier à l'imprimeur.
- **Périmètre :** F11.2 à F11.6 (F11-AC03 à AC12, AC15, AC21, AC26 à AC92) ; contrôles et placement des images de F10
  (F10-AC13 à AC15, AC17 à AC19) ; feuille d'aventure, règles du jeu et dés
  imprimés (F04-AC19, AC24, AC33) ; F05-AC08. Les lots se suivent dans cet
  ordre : composition, aperçu calculé côté serveur et PDF de travail ; règles
  de composition, images, pages de présentation ; parcours guidé et PDF
  définitif ; « Réordonner les passages » et passage suggéré.
- **Dépend de :** étapes 4 et 5.
- **Vérifications levées :** V1 à V6, V19. V6 demande l'autorisation
  d'envoyer un fichier à l'imprimeur.
- **À régler avant de commencer :** le livre en récit classique — forme du
  séparateur de scènes, impression des titres de chapitre, en-tête courant,
  tâches de « Relire » —, sans critère d'acceptation aujourd'hui (F11.5,
  F11.6) ; ce qui bloque le PDF définitif et le partage, dit différemment en
  F11.2, F11.6 et F12.1 ; déclaration requise pour ouvrir « Mettre en page »
  (F11-AC63, AC84) ; gabarits des pages de présentation (F11.3) ; nombre de
  lignes d'une section de liste de la feuille d'aventure (F04.2) ; seuil de
  résolution et définition conservée des images (F10) ; conservation des PDF
  définitifs successifs (F11.2) ; accès des élèves à l'aperçu (F11.2).
  **Arbitré en entretien le 15 octobre 2026,** réponse par réponse, en
  trois séries, et validé dans son ensemble par le porteur le même jour :
  - les deux déclarations requises pour ouvrir « Mettre en page » (F11.6,
    F11-AC63 et AC84 accordés) ; une seule règle pour le PDF définitif et le
    partage, la coche de « Mettre en page » en plus pour le PDF définitif,
    l'image manquante bloquant aussi le partage (F11.2, F12.1, F11-AC99,
    AC100) ; tous les PDF définitifs gardés, supprimés à la main, le
    dernier PDF de travail seul (F11.2, F11-AC101) ;
  - le récit classique : filet au losange, titres de scène non imprimés,
    titres de chapitre activés par défaut et numérotés, titre du livre et
    du chapitre en en-tête, « Relire » à quatre tâches avec « Lire comme un
    lecteur » (F11.5, F11.6, F11-AC102 à AC104) ; les gabarits des cinq
    pages de présentation (F11.4, F11-AC105 à AC107) ; les listes de la
    feuille qui remplissent leur page, sans réglage (F04.2, F04-AC42) ;
  - le seuil de 200 points par pouce à la taille imprimée, la définition de
    2 600 points gardée (F10, F10-AC35) ; ni aperçu ni PDF pour les élèves
    (F11.2) ; la composition essayée chez Vercel dès le lot 1, sur une
    branche à part (`essai-vercel`, jamais `main`), dans une préversion
    protégée qui compose un livre intégré au code, sans la base ni aucune
    donnée d'élève ;
  - pour les écrans (recommandations acceptées, détail dans le
    [design](design.md#étape-6--écrans-arrêtés-avant-de-construire-15-octobre-2026)) :
    l'image se glisse dans la scène ouverte à côté de l'aperçu, comme dans
    la page de scène, ce qui accorde F11.2 et F11-AC46 au glisser-déposer
    décidé le 10 octobre ; page agrandie par défaut aux deux premières
    étapes ; polices montrées par un exemple ; marges repliées ; page de
    présentation modifiée dans le panneau à droite ; étape d'arrivée allégée
    (« Nouveau PDF définitif » seulement si le livre a changé, liste sans
    doublon, aide à la couverture sans prompt avant l'étape 8, volet
    « Partager » à l'étape 7) ; moins de texte autour de l'aperçu.

  Ces critères s'ajoutent au périmètre de l'étape.
- **Autorisée le 15 octobre 2026,** pour elle seule, en deux temps : un
  entretien court, puis la construction, après sa validation. Entretien
  fait et validé le même jour (« Je valide, tu peux coder ») ; la
  construction se fait en local, dans la même conversation, un commit par
  lot ; rien n'est poussé sur `main` ni appliqué à la vraie base sans sa
  demande ; aucun fichier n'est envoyé à un imprimeur et aucun service
  payant n'est engagé.
- **Découpage retenu par le porteur le 15 octobre 2026 :** sept lots, un
  commit local par lot. Le contenu de chaque migration lui est dit au début
  de son lot ; les écrans sans maquette se conçoivent avec impeccable et se
  critiquent en deux lectures séparées sur captures.
  1. **Composition et PDF de travail** — le livre composé d'après un
     instantané de la base, Paged.js et Chromium aux versions figées (celui
     de Playwright en local, `@sparticuz/chromium` chez Vercel), polices
     embarquées, césure posée à la composition et contournement du
     prototype réécrit ; numéros, renvois, en-tête, titres de partie ;
     marques du PDF de travail posées après la mise en page, récapitulatif
     pair ; carte des blocs ; « PDF de travail » à « Relire », déposé dans
     le stockage ; Linux comparé à macOS sous Docker ; branche
     `essai-vercel` et sa page de diagnostic. Migration `pdf_du_livre` : la
     table des PDF produits et un stockage privé `livres` (F11-AC03, AC09,
     AC15, AC16 à AC20, AC22, AC23, AC26, AC33, AC34, AC58 ; F09-AC09 ;
     F05-AC08 et F10-AC14 pour le PDF de travail ; F04-AC17).
  2. **Aperçu et scène ouverte à côté** — aperçu allégé affiché page par
     page, page agrandie ou double page, son état ; clic sur un passage,
     éditeur complet à côté, « Annuler » et « Tout annuler » ; renvoi
     suivi, « Revenir au n° » ; parcours des problèmes ; « Relire » et ses
     quatre tâches, « J'ai relu le livre » ; « Vérifier les chemins » en
     colonne à côté de l'aperçu ; dernière étape quittée. Migration
     `relire` (F11-AC27, AC30, AC46, AC47, AC59, AC61 pour « Relire »,
     AC69, AC71, AC78, AC80 pour « Relire », AC83, AC85, AC87, AC88, AC90,
     AC91).
  3. **Règles de composition, images, pages de présentation** — coupures,
     césure restreinte, alignement à gauche ; images à leur place, largeur
     réglée réduite, seuil de résolution, contenu hors des marges, « À
     confirmer » et « Garder ainsi » ; récit classique ; sections « Texte et
     pages » et « Pages de début et de fin » ; feuille, dés et numéro de
     page imprimés ; règles du jeu à portée de main dans la lecture.
     Migration `mise_en_page` (F11-AC08, AC12, AC28, AC29, AC35 à AC41, AC48
     à AC55, AC57, AC60, AC84, AC102 à AC107 ; F10-AC13, AC15, AC17 à AC19,
     AC35 ; F04-AC19, AC24, AC42).
  4. **Mettre en page** — ouverture selon la règle, deux volets, aperçu du
     livre entier, « Ce passage dans le livre » (monter, descendre, placer
     après, nouvelle page, « Annuler »), pages peu remplies, groupes de
     mélange, « La mise en page me convient ». Migration `mettre_en_page`
     (F11-AC10, AC11, AC31, AC32, AC42 à AC45, AC61, AC62, AC63, AC76,
     AC77, AC80, AC92).
  5. **Imprimer : PDF définitif** — la règle unique, refus motivé et
     rappels, PDF définitif sur un instantané, PDF conservés, suppression,
     place occupée, « le livre a changé depuis », aide à la couverture. Sans
     migration prévue (F11-AC04 à AC07, AC56, AC72, AC99 à AC101 ; F09-AC04,
     AC10 ; F10-AC14 ; F04-AC33).
  6. **Ordre des passages** — « Réordonner les passages » sur les hauteurs
     de la vraie composition, écart d'une double page, « Garder cet
     ordre », doute sur l'ordre, passage suggéré, blanc dans un passage.
     Migration `ordre_des_passages` (F11-AC21, AC64 à AC68, AC74, AC81,
     AC82, AC86).
  7. **Essai de bout en bout** — deux livres d'essai, à choix en classe et
     classique, où figure chaque cas ; un parcours de « Relire » au PDF
     définitif ; mesures chez Vercel (V1 à V3, V5) ; captures ; mode
     d'emploi de son essai dans `app/README.md`. L'envoi à l'imprimeur (V6)
     et l'exemplaire reçu reviennent au porteur.
- **Construction, commencée le 15 octobre 2026,** en local, un commit par
  lot ; rien n'est poussé sur `main` ni appliqué à la vraie base.
  - **Lot 1 — composition et PDF de travail : construit le 15 octobre
    2026.** Le livre composé d'après un instantané de la base
    (`app/src/domaine/composition.ts` : ce qu'il imprime, dans quel ordre,
    en HTML, la césure posée d'avance), mis en pages par Paged.js 0.4.3 dans
    Chromium (`app/src/serveur/livre/`) ; les marques du PDF de travail
    posées après la mise en page ; la page récapitulative ; la carte des
    blocs ; « Créer le PDF de travail » à « Relire », déposé dans un seau
    privé, téléchargé par une adresse signée ; le dernier seul gardé. Le
    récit classique est composé dès ce lot (filet, titres de chapitre,
    en-tête). Migration `20261015100000_pdf_du_livre.sql` (la table des PDF
    et le seau `livres`), base locale seulement. Choix techniques et
    mesures : [architecture](architecture.md#réalisation-de-létape-6-15-octobre-2026).
    - **Critères fermés :** F11-AC03, AC09, AC15, AC16 à AC20, AC22, AC23,
      AC33, AC34, AC58 ; F09-AC09 ; F05-AC08 et F10-AC14 pour le PDF de
      travail ; F04-AC17 pour le PDF ; F11-AC26 pour l'instantané et son
      empreinte. Fermés plus tôt que prévu, la composition les portant
      déjà : F11-AC54, AC55, AC102 à AC104 (récit classique), F10-AC13, et
      la part de F11-AC40, AC41 qui tient à la césure posée d'avance.
    - **Critères qui attendent :** l'aperçu, qui reprendra cette
      composition, et F11-AC30 entre l'aperçu et le PDF, au lot 2 (le PDF
      de travail et le PDF définitif ont déjà les mêmes lignes aux mêmes
      places) ; le signalement « le livre a changé depuis » de F11-AC26, au
      lot 5 ; F04-AC17 dans le lecteur en ligne, à l'étape 7.
    - **Vérifications levées :** V1 — le Chromium de Vercel
      (`@sparticuz/chromium` 153, Linux, essayé sous Docker dans l'image
      Lambda d'Amazon) donne, sur un livre de 107 pages, les mêmes 3 035
      lignes aux mêmes places, au centième de point, que le Chromium 156
      de macOS ; V19 en partie (versions figées). V2 pour la composition,
      le 15 octobre 2026, sur une préversion de la branche `essai-vercel`
      (région `cdg1`) : le même livre de 107 pages, la même empreinte des
      pages qu'en local, composé en 5,8 s au premier appel (7,4 s vus du
      poste, Chromium décompressé en 2,8 s) puis en 3,0 à 3,1 s (3,4 s vus
      du poste), 0,2 Go de mémoire pour le serveur. Le dépôt dans le
      stockage, que la préversion ne peut pas faire sans la base, et V3
      (l'aperçu ressenti) attendent la mise en ligne. Deux corrections nées
      de l'essai : le diagnostic passe hors du relais d'authentification, et
      tout `playwright-core` part avec les fonctions. Pour lire la
      préversion protégée, `vercel curl` a créé, avec l'accord du porteur, un
      secret de contournement dans les réglages du projet Vercel
      (« Protection Bypass for Automation ») ; il peut le retirer.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      les marques du PDF de travail — « Version de travail · état du
      15 octobre, 10 h 02 » en haut, côté reliure ; la référence « S042 » à
      gauche du numéro, et dessous « énigme → 38 » ou « n° fixé » ; chaque
      point des contrôles en marge extérieure, dans sa phrase courte et sa
      couleur ; « À finir » en gris à côté d'une scène pas encore prête ;
      « p. 12 » en bas, côté extérieur ; la page récapitulative dit le
      nombre de scènes à finir, puis les points par gravité, chacun avec son
      numéro, sa référence et sa page. Le livre : Vollkorn en 12 points ;
      numéro de passage centré, en gras ; phrase de choix en italique
      derrière un tiret, son numéro en gras ; action de jeu encadrée, son
      signe devant ; « Fin » en petites capitales entre deux filets. Récit
      classique : en-tête centré, numéro de page en bas, côté extérieur. Le
      fichier téléchargé perd ses accents (« Les passeurs de brume - version
      de travail.pdf ») : le stockage n'écrit le nom qu'en caractères
      simples.
    - **Tests automatiques :** 16 unitaires, 13 de composition par Chromium
      (`npm run test:livre`, nouveau projet de tests), 4 contre la base,
      1 parcours.
  - **Lot 2 — aperçu et scène ouverte à côté : construit le 15 octobre
    2026.** L'aperçu (`app/src/serveur/livre/apercu.ts`) est la composition
    du PDF de travail, images allégées à 900 points, gardée dans le seau
    privé sous l'empreinte du contenu, et affichée page par page par pdf.js
    (`_livre/Apercu.tsx`) ; un clic sur un passage ouvre sa scène à côté —
    la page de scène elle-même, dans un mode « à côté de l'aperçu » —, un
    clic sur un renvoi suit le choix, avec « Revenir au n° » ; la page relit
    le livre deux secondes et demie après un enregistrement, et l'aperçu se
    recalcule quand l'empreinte change. « Annuler » et « Tout annuler » au
    pied de la copie. « Relire » a ses quatre tâches et « J'ai relu le
    livre » ; « Vérifier les chemins » passe en colonne, son « Ouvrir la
    scène » ouvre la scène à côté ; le parcours des problèmes ; le Suivi
    filtré sur les scènes à finir (`?livre=finir`) ; l'aide de « Relire » ;
    le Livre rouvert sur la dernière étape quittée. Migration
    `20261015110000_relire.sql`, base locale seulement : deux colonnes du
    projet (`livre_relu_le`, `derniere_etape_livre`), et le seau `livres`
    qui accepte la carte des blocs en JSON.
    - **Critères fermés :** F11-AC27, AC30 (l'aperçu et le PDF, images
      allégées comprises, ont les mêmes lignes aux mêmes places), AC46,
      AC47, AC59, AC61 pour « Relire », AC69 (sauf l'image manquante, au
      lot 3), AC71, AC78, AC80 pour « Relire », AC83, AC85, AC87, AC88,
      AC90, AC91 ; la dernière étape quittée, qui attendait depuis
      l'étape 5.
    - **Critères qui attendent :** l'image manquante signalée à « Relire »
      (F11-AC69), au lot 3, avec les contrôles d'images ; AC61 et AC80 pour
      « Mettre en page », au lot 4.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      la scène à côté porte sa référence, son titre (qui se change dans sa
      page), son tampon d'état, le menu ⋯ de sa page et « Fermer » ;
      dessous, le chapitre et « Consigne, remises et relecture : page de la
      scène » ; le rappel avant « prête » et la remarque de reprise
      s'ouvrent au-dessus de la copie ; « Tout annuler » ne s'active
      qu'après une modification et se confirme sur place (« Revenir au texte
      de l'ouverture ? ») ; les réglages d'un bloc s'ouvrent à droite du
      texte, par-dessus l'aperçu ; un renvoi suivi ouvre la scène de sa
      destination ; le compteur « Problèmes 1 / 8 » parcourt les points de
      l'étape en cours et ouvre leur scène avec la carte du point ; à
      « Relire », la tâche ouverte d'abord est la première qui a un point,
      sinon « Ce qui reste à écrire » s'il reste des scènes à finir, sinon
      « Lire et corriger » ; en récit classique, « Étape suivante : Mettre en
      page » ; le Suivi filtré garde les filtres chapitre et élève, sans
      tampons ni vue « Élèves », et dit « Plus de scène à finir pour le
      livre. » avec « Retour au Livre » en bouton quand la liste est vide ;
      une page de scène ouverte depuis ce Suivi dit « Retour aux scènes à
      finir » ; sous 1 100 points, « Scène S014 » et « Dans le livre » en
      onglets.
    - **Tests automatiques :** 5 unitaires, 1 de composition (F11-AC30),
      7 parcours.
  - **Lot 3 — règles de composition, réglages et pages de présentation :
    construit le 15 octobre 2026.** Les règles de coupure tenues par la
    composition (veuves et orphelines, numéro jamais seul en bas de page,
    groupe de choix gardé avec la fin de son passage, césure du français
    avec ses exceptions) ; les images à leur largeur imprimée, contrôlées
    (introuvable, peu définie sous 200 points par pouce, réduite pour tenir
    dans la page) ; ce qui dépasse des marges, lu dans le dernier aperçu ;
    la tâche « À confirmer » de « Relire » et « Garder ainsi » ; l'ouverture
    de « Mettre en page » selon la règle de F11.6, avancée du lot 4 et dite
    au porteur au début du lot, avec ses deux volets ; le volet
    « Réglages » (police, Andika comprise, taille, alignement, bas de page,
    titres et nouvelles pages, marges) et les cinq pages de présentation,
    chacune en modèle ou en image pleine page, modifiées dans le panneau à
    droite ; les dés imprimés ; « Règles du jeu » dans la lecture. Migration
    `20261015120000_mise_en_page.sql`, base locale seulement : trois
    colonnes du projet, `mise_en_page` et `pages_du_livre` (objets JSON,
    lus et complétés par l'application) et `mise_en_page_ouverte_le`,
    modifiables par l'adulte.
    - **Critères fermés :** F11-AC08, AC12, AC28, AC29, AC35 à AC41, AC48
      à AC53, AC57, AC60, AC84, AC105 à AC107 ; F10-AC15 à AC19, AC35 ;
      F04-AC19, AC24, AC42 ; F11-AC69 pour l'image introuvable, qui
      attendait du lot 2 (F10-AC14) ; F11-AC63, prévu au lot 4, avec
      l'ouverture de l'étape.
    - **Critères qui attendent :** au lot 4, AC61 et AC80 pour « Mettre en
      page » et le reste de son volet « Aperçu » ; le texte qui dépasse des
      marges se signale d'après le dernier aperçu composé, donc après lui.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      les marges repliées en une ligne « Haut 16 · Bas 20 · Extérieur 15 ·
      Intérieur 20 mm », dépliées en quatre champs à côté d'un schéma de
      double page où la marge qu'on modifie se colore ; une marge refusée
      garde dans son champ la valeur précédente, avec « 8 mm refusé : 10 mm
      au moins. » dessous ; la colonne de droite est réservée : sans page
      ouverte, la petite double page du début du récit, le nombre de pages
      et « Voir l'aperçu » ; une page ouverte y met son panneau, avec la
      petite double page de cette page, recomposée un peu plus d'une seconde
      après chaque enregistrement ; une page mise « Dans le livre » s'ouvre
      aussitôt dans le panneau, et « Modifier » reste actif sur une page
      hors du livre ; une page des auteurs sans prénom se signale en ambre
      (« Aucun prénom ») ; sans nom affiché de l'adulte, sa dernière ligne
      est vide plutôt que « avec » seul ; le titre se lit dans le panneau de
      la page de titre, un « i » disant qu'il se change par le menu ⋯ du
      projet ; deux colonnes de réglages seulement au-delà de 1 400 points.
    - **Tests automatiques :** 12 unitaires, 16 de composition, 4 parcours ;
      captures `npm run captures -- etape6`.
  - **Lot 4 — « Mettre en page », volet « Aperçu » : construit le
    15 octobre 2026.** Le volet « Aperçu » montre le livre entier ; un clic
    sur un passage ouvre sa scène à côté, au-dessus de laquelle la fiche « Ce
    passage dans le livre » donne son numéro, sa page, « Monter »,
    « Descendre », « Placer après le n° … » et « Commencer sur une nouvelle
    page » ; chaque action se dit au-dessus de l'aperçu, avec « Annuler ».
    Les pages peu remplies se parcourent depuis la barre de l'aperçu, la
    page entourée et son blanc hachuré, sa hauteur dite en millimètres. Le
    volet « Réglages » reçoit « Ordre des passages » : le mélange par partie
    et « Mélanger les parties 1 et 2 ». « La mise en page me convient », au
    bout de la barre des volets, coche l'étape et ouvre « Imprimer et
    partager », qui ne se referme plus ; « Reprendre » la retire. Une scène
    réintégrée prend la suite de sa partie, et le message dit son numéro.
    Migration `20261015130000_mettre_en_page.sql`, base locale seulement :
    `scenes.nouvelle_page`, le droit de modifier `rang_livre` et
    `nouvelle_page` (l'adulte seul, par la politique des scènes),
    `projets.mise_en_page_convient_le` et `imprimer_ouvert_le`, et la
    fonction `placer_passages`, qui récrit des rangs gardés d'un coup.
    - **Critères fermés :** F11-AC10, AC17 (à l'écran), AC32, AC42, AC43,
      AC44, AC45, AC61, AC62, AC77, AC80 pour « Mettre en page », AC92 ;
      F11-AC63 l'était au lot 3. F11-AC11 tient par les points qui disent
      un ajustement devenu impossible : la largeur d'image réduite
      (« à savoir », lot 3) et le numéro fixé plus grand que le livre
      (bloquant) ; une nouvelle page reste toujours applicable.
    - **Critères qui attendent :** F11-AC76 (scène rouverte après la mise
      en page : « Relire » perd sa coche, « Mettre en page » reste
      accessible ; le refus du PDF définitif, au lot 5) ; le doute sur
      l'ordre et son effet sur la déclaration (AC86), au lot 6 ;
      « Imprimer et partager » n'a encore qu'une phrase, jusqu'au lot 5.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      la fiche du passage tient en une ligne (« n° 22 · page 17 »,
      « Monter », « Descendre », « Placer après le n° » et son champ, un
      « i » qui dit les numéros possibles, l'interrupteur de la nouvelle
      page) ; un passage qui ne bouge pas le dit d'une phrase (« Il ouvre
      sa partie : il reste en tête. ») ; un refus se dit sous la fiche
      (« Choisissez un numéro de sa partie, du 4 au 6. ») ; la
      confirmation : « Passé du n° 6 au n° 5 · les renvois suivent. »,
      avec « Annuler », gardée tant qu'on reste dans le Livre et qu'aucune
      autre action ne la remplace ; « Monter » saute un numéro fixé ;
      « Placer après » un numéro fixé place le passage juste après les
      numéros qui le précèdent ; les plages de numéros des parties ne
      comptent pas les numéros fixés ; les parties se réunissent sans
      confirmation, les numéros changeant et les renvois suivant ; l'«
      Annuler » d'une exclusion qui vient d'être faite rend sa place au
      passage ; sur téléphone, seuls les deux onglets restent en haut de
      l'écran, la déclaration défile.
    - **Tests automatiques :** 5 unitaires, 3 de composition, 3 contre la
      base, 4 parcours.
  - **Lot 5 — PDF définitif : construit le 15 octobre 2026.** Une seule
    règle de l'application (`conditionsDuLivre`, `domaine/livre.ts`) dit si
    le PDF définitif et le partage sont possibles, et ce qui reste, étape
    par étape ; le serveur la vérifie sur l'instantané même qu'il compose,
    sans contournement. L'étape « Imprimer et partager » montre l'état du
    livre (« pas encore possible » avec ses raisons et « Créer un PDF de
    travail à la place », « Le livre est prêt. », « Le livre a changé depuis
    le PDF définitif du … », « Le livre est fait. »), rappelle les
    avertissements et les points « à savoir » avant de créer le PDF, garde
    tous les PDF définitifs (date, pages, taille, place occupée,
    « Correspond au livre actuel. »), les supprime après une confirmation
    sur place, et dit ce qu'il faut préparer pour la couverture chez
    l'imprimeur. L'étape est cochée quand le dernier PDF définitif est à
    jour. Sans migration.
    - **Critères fermés :** F11-AC04, AC05, AC07 (le PDF définitif sans la
      scène exclue, par la composition), AC26, AC56, AC72, AC76, AC100,
      AC101 ; F09-AC04, AC10 ; F10-AC14 ; F04-AC33 ; F11-AC99 pour sa
      règle, le doute venant au lot 6.
    - **Critères qui attendent :** le doute sur l'ordre qui refuse le PDF
      définitif à l'écran (AC99), au lot 6 ; le partage et sa mise à jour
      refusée (AC72, seconde moitié), à l'étape 7.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      sans PDF définitif possible, aucune commande pour le créer, seulement
      « Créer un PDF de travail à la place » et un lien par étape ; le
      rappel s'ouvre sur place (« À savoir avant de créer le PDF », la liste,
      « Créer le PDF définitif » et « Annuler »), et seulement s'il y a quelque
      chose à rappeler ; le PDF se télécharge dès qu'il est créé ; le dernier
      PDF définitif à jour porte seul le bouton principal « Télécharger » dans
      la liste ; « Et maintenant ? » garde deux lignes, le partage venant à
      l'étape 7 ; la taille se dit en Ko sous 1 Mo ; le fichier s'appelle
      « Le phare - livre.pdf ».
    - **Tests automatiques :** 5 unitaires, 3 contre la base, 3 parcours ;
      captures 621 à 625.
  - **Lot 6 — ordre des passages : construit le 15 octobre 2026.** Dans
    « Ordre des passages », sous le mélange par partie, « Moins de blanc » :
    « Réordonner les passages » et « Garder cet ordre », puis « Annuler » et
    « Réordonner à nouveau », qui avertit avant d'abandonner les
    déplacements faits à la main. L'agencement est calculé sur les hauteurs
    mesurées par la dernière composition (`domaine/agencement.ts`), puis
    l'ordre proposé est composé une fois : il n'est gardé que s'il laisse
    moins de blanc, sinon l'écran le dit et rien ne change. Le doute sur
    l'ordre naît quand un passage change de page depuis la décision ; il
    marque la section, l'onglet « Réglages » et l'étape, rend la déclaration
    inactive (« Ordre des passages à confirmer ») et refuse le PDF
    définitif. Sur une page peu remplie, trois passages au plus sont
    suggérés, avec « Placer ici » ; un blanc à l'intérieur d'un passage le
    dit et propose d'ouvrir la scène. Migration
    `20261015140000_ordre_des_passages.sql`, base locale seulement : quatre
    colonnes du projet (`ordre_decision`, `ordre_pages`,
    `ordre_retouche_le`, `ordre_agence_le`), modifiables par l'adulte.
    - **Critères fermés :** F11-AC21, AC64, AC65 (les rangs gardés ne
      bougent pas avec le texte), AC66, AC67, AC68, AC74, AC81, AC82 (un PDF
      définitif ne change plus, lot 5), AC86, AC99.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      l'ordre proposé n'est appliqué que s'il laisse moins de blanc, une fois
      composé (« Aucun autre ordre ne laisse moins de blanc : l'ordre actuel
      est gardé tel quel. ») ; le gain se dit (« Passages réordonnés :
      environ 46 mm de blanc en moins. ») ; « Réordonner » retire la
      déclaration « La mise en page me convient », « Garder cet ordre » la
      garde ; un déplacement fait à la main, une nouvelle page ou un mélange
      de parties relèvent de nouveau les pages, sans faire naître de doute ;
      les passages suggérés tiennent en une ligne (numéro, titre, hauteur et
      blanc restant, « Placer ici »), le plus haut d'abord ; les deux blocs
      de la section l'un sous l'autre.
    - **Question tranchée le 15 octobre 2026 :** une image pleine page posée
      en tête d'un passage laissait son numéro seul en bas de la page
      d'avant. Décidé par le porteur : le numéro s'imprime en haut de la
      page de l'image, au-dessus d'elle, l'image réduite d'autant (F10,
      F10-AC36) ; le numéro en tête de la page qui suit l'image, d'abord
      recommandé, est écarté sur sa remarque — le lecteur qui le trouve lit
      et manque l'image. F11-AC74 est révisé en conséquence.
    - **Tests automatiques :** 8 unitaires, 5 parcours. Un parcours du lot 2
      (F11-AC27) a échoué une fois dans une série complète et passé seul :
      instable, à surveiller.
  - **Lot 7 — essai de bout en bout : fait en local le 15 octobre 2026.**
    `npm run livres:essai` charge deux livres finis pour le compte local :
    « La lanterne du passeur », récit à choix de la classe d'essai
    (quatorze passages en deux parties, une énigme au numéro fixé, un passage
    atteint par la règle du jeu, des actions de jeu, la feuille d'aventure et
    son dé, une image pleine page en tête d'un passage, un dessin peu défini,
    une image réglée trop large, des pages peu remplies), et « Le grand
    voyage », récit classique (deux parties, trois chapitres, une image).
    Deux parcours mènent un livre de « Relire » au PDF définitif, à l'écran
    seulement. Le mode d'emploi de l'essai est dans `app/README.md`,
    « Essayer l'étape 6 ». Captures 601 à 609 (lot 3), 621 à 625 (lot 5),
    641 à 644 (lot 6).
    - **Mesures locales :** « La lanterne du passeur », 18 pages ; l'aperçu
      repris du stockage en 0,05 à 0,12 s ; le PDF de travail (20 pages,
      images entières) en 1,2 s ; sur « Les passeurs de brume » (72 passages,
      28 pages), « Réordonner les passages » rend environ 46 mm de blanc en
      moins et une page de moins, vérifié par une composition.
    - **Vérifications :** V4 levée en partie — le modèle approché annonçait
      95 mm de blanc en moins là où la composition en donne 46 : l'ordre
      proposé est donc vérifié par une composition avant d'être appliqué, et
      le passage suggéré, lu sur les mesures réelles de la page, tient
      (F11-AC67, AC68). V5 levée par les tests de composition (césure
      restreinte, aligné à gauche, folio absent, dés imprimés, feuille de
      plusieurs pages, page de présentation en image, marges modifiées,
      contenu hors des marges, page peu remplie). Restent au porteur, à sa
      demande : la mise en ligne de l'étape, V2 pour le dépôt dans le
      stockage et V3 (l'aperçu ressenti en ligne), puis V6, l'envoi d'un PDF
      définitif à l'imprimeur et l'exemplaire reçu.
    - **Tests automatiques :** 2 parcours ; la série complète passe.
  - **Retouches du 15 octobre 2026, après le lot 7 :** l'image pleine page
    en tête de passage partage sa page avec le numéro (F10-AC36, ci-dessus) ;
    avec les dés, aucune page ne porte de numéro, pas même la marque
    « p. 12 » du PDF de travail et de l'aperçu, qui se cachait derrière eux,
    et la page récapitulative ne renvoie à aucune page — décidé par le
    porteur (« soit l'un, soit l'autre »), F11.4. Un aperçu gardé avant ces
    retouches se recompose. Tests : 2 de composition ; F11-AC74 rejoué sur
    une image posée après le premier paragraphe.
- **Mise en ligne, le 15 octobre 2026, à la demande du porteur** (« tu peux
  migrer ») : vraie base sauvegardée (`sauvegardes/2026-10-15-20-33`), les
  cinq migrations de l'étape appliquées, `npm run verifier:production`
  passé ; la série complète passait juste avant (251 unitaires, 238 contre la
  base, 35 de composition, 304 parcours). Le `git push` sur `main` a été
  refusé à Claude par le contrôle des permissions de la session : le porteur
  le lance. Restent V2 (dépôt dans le stockage en ligne), V3 (aperçu
  ressenti en ligne) et V6.
- **Panne de la mise en ligne, réparée le 16 octobre 2026 :** après le
  `git push`, les pages d'un projet ne s'ouvraient plus chez Vercel
  (Playwright chargé par les pages, ses fichiers absents hors des routes du
  livre). Cause, correction et test de garde :
  [architecture](architecture.md#réalisation-de-létape-6-15-octobre-2026).
  La base n'y était pour rien. Le correctif attend d'être poussé par le
  porteur.
- **Terminée quand :** le PDF définitif du livre de la classe sort de
  Vercel, identique à son aperçu, et un exemplaire imprimé a été reçu.
- **Terminée le 16 octobre 2026, sur décision du porteur**, après ses essais
  en ligne (« l'ensemble fonctionne ») : il veut d'abord finir le site, puis
  essayer l'ensemble sur un projet complet avec ses élèves. V2 (dépôt du PDF
  définitif dans le stockage en ligne), V3 (aperçu ressenti en ligne) et V6
  (envoi à l'imprimeur, exemplaire reçu) sont reportées à cet essai ; ce
  qu'il fera apparaître se reprendra en retouches. Le même jour, il
  confirme en bloc les précisions prises en construisant les sept lots
  (« ok ») : ne plus les lui soumettre. Retouches du 16 octobre, en ligne
  avec la fin de l'étape : Chromium hors des pages du projet, l'horloge
  pour ce qui attend l'écriture, un second clic sur une action qui range la
  feuille d'aventure.

### Étape 7 — Partager et lire en ligne

- **Ce qu'elle permet :** partager une version terminée par un lien de
  lecture, l'ouvrir aux classes de l'enseignant, la mettre à jour, la
  retirer ; lire en ligne avec la feuille d'aventure et le dé.
- **Périmètre :** F12.1 (F12-AC01 à AC05, AC08 à AC11, AC13 à AC20) ; F12.3
  (F12-AC06, AC07, AC12) ; feuille conservée en ligne (F04-AC22, AC23).
- **Dépend de :** étapes 5 et 6.
- **Vérifications levées :** V16.
- **À régler avant de commencer :** lecture par les classes d'un livre écrit en mode
  personnel (F12.3). L'image manquante, qui bloque aussi le partage, est
  réglée le 15 octobre 2026 en F12.1, à l'entretien de l'étape 6.
  **Arbitré en entretien le 16 octobre 2026,** réponse par réponse, en
  trois séries, et validé dans son ensemble par le porteur le même jour
  (« je valide l'ensemble ») :
  - « À mes classes » aussi pour un récit personnel, dès que le compte a une
    classe en cours (F12.3, F12-AC24) ; la version partagée fige ce que le
    lecteur voit, sans les réglages d'impression, « le livre a changé » et
    la comparaison au PDF définitif portant sur ce seul contenu (F12.1,
    F12-AC21 à AC23) ; « Imprimer et partager » cochée quand tout ce qui a
    été produit est à jour, PDF définitif ou version partagée (F11.6,
    F11-AC108) ;
  - après une mise à jour, la lecture en cours et la feuille suivent les
    passages, sections et compteurs par leur identité (F04.2, F12.1,
    F04-AC43, F12-AC25) ; la lecture d'un élève gardée par la base pour son
    profil (V16, F12-AC26) ; seule la ligne de classe reçoit un texte propre
    au partage, la page des auteurs n'ayant qu'un interrupteur (F12.1) ;
    l'adresse publique réglée dans l'application, un second nom gratuit en
    `.vercel.app` à ajouter par le porteur avant le premier lien donné aux
    familles, un code de lien court à recopier, essais faux limités (F12.1) ;
  - pour les écrans (recommandations acceptées, détail dans le
    [design](design.md#étape-7--écrans-arrêtés-avant-de-construire-16-octobre-2026)) :
    une seule entrée « Lire » chez l'élève, en deux parties ; le volet
    « Partager » allégé (rappel sur place, retrait par le dernier
    interrupteur, « Prévisualiser » puis « Ouvrir ») ; le lecteur qui suit
    le livre et les décisions prises depuis la maquette.

  Ces critères s'ajoutent au périmètre de l'étape.
- **Autorisée le 16 octobre 2026,** pour elle seule, en deux temps : un
  entretien court, puis la construction, après sa validation, donnée le même
  jour. La construction se fait en local, un commit par lot ; rien n'est
  poussé sur `main` ni appliqué à la vraie base sans sa demande ; aucun
  service payant n'est engagé.
- **Découpage retenu par le porteur le 16 octobre 2026 :** quatre lots. Le
  contenu de chaque migration lui est dit au début de son lot ; les écrans
  sans maquette se conçoivent avec impeccable et se critiquent en deux
  lectures séparées sur captures.
  1. **Partager (côté adulte)** — la version partagée tirée du contenu du
     livre, la règle unique et la coche de l'étape d'arrivée, le volet
     « Partager » (état, deux canaux, rappel, mise à jour, retrait,
     changement de lien, noms, prévisualisation), la comparaison avec le PDF
     définitif. Migration `partage` (F12-AC02 à AC05, AC08 à AC11, AC15 à
     AC17, AC20 à AC22, AC24 pour l'adulte ; F11-AC72 seconde moitié,
     F11-AC108).
  2. **Lecteur en ligne par le lien, sans compte** — page de titre,
     « Comment lire ce livre » et règles, passages et choix, énigmes,
     parcours, fin et pages de présentation, feuille et dé, récit classique,
     reprise sur l'appareil et après une mise à jour, page neutre, page
     « momentanément indisponible », non-indexation, essais faux limités ;
     essai sur une fenêtre de téléphone. Sans migration (F12-AC01, AC13,
     AC14, AC18, AC19, AC23, AC25 ; F04-AC17 à AC21, AC23, AC24, AC31, AC32,
     AC43 ; F11-AC46 pour le lecteur).
  3. **Lire, côté élève** — l'entrée unique « Lire », les livres ouverts aux
     classes, la lecture et la feuille gardées par profil. Migration
     `lectures_des_eleves` (F12-AC06, AC07, AC12, AC24 pour l'élève, AC26 ;
     F04-AC22 ; V16).
  4. **Essai de bout en bout** — un livre à choix et un récit classique
     partagés en local, un parcours du partage à la lecture sur téléphone
     sans compte puis par un élève, captures, mode d'emploi de son essai
     dans `app/README.md`.
- **Construction, commencée le 16 octobre 2026,** en local, un commit par
  lot ; rien n'est poussé sur `main` ni appliqué à la vraie base.
  - **Lot 1 — partager, côté adulte : construit le 16 octobre 2026.** La
    version partagée est tirée du livre composé (`domaine/partage.ts`) : son
    ordre, ses numéros, ses titres, ses pages de présentation avec les noms du
    partage, sa feuille et son dé, sans rien de l'impression ni du travail.
    Le serveur (`serveur/partage.ts`) revérifie la règle unique sur
    l'instantané qu'il fige, exige le rappel à chaque ouverture de canal et à
    chaque mise à jour, garde le code du lien d'un retrait à l'autre et le
    remplace à « Changer de lien ». « Imprimer et partager » a deux volets ;
    « Partager » porte l'état, la comparaison au PDF définitif, « Qui peut
    lire », le rappel sur place, la confirmation de la coupure et les noms.
    Migration `20261016100000_partage.sql`, base locale seulement : la table
    `partages` (l'adulte seul) et `pdf_du_livre.empreinte_lecture`.
    - **Critères fermés :** F12-AC02, AC03, AC04, AC05, AC08, AC09, AC10,
      AC11, AC15, AC16, AC17, AC20, AC21, AC22, AC23 ; F12-AC24 pour
      l'adulte ; F11-AC72 (seconde moitié) ; F11-AC108.
    - **Critères qui attendent :** ce que voit le lecteur du lien, la page
      neutre d'un lien retiré ou changé (F12-AC03, AC10, AC11 côté lecteur),
      au lot 2 ; la lecture par les élèves (F12-AC06, AC07, AC12, AC24 côté
      élève), au lot 3. « Prévisualiser » et « Ouvrir » mènent au lecteur du
      lot 2.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      le volet « Imprimer » s'ouvre d'abord, « Partager » quand l'adresse le
      demande (`?volet=partager`), et son onglet porte le triangle quand le
      livre a changé depuis la version partagée ; l'étape d'arrivée porte
      alors aussi le triangle ; « Livre partagé, à jour depuis le 16 octobre,
      17 h 37. » ; « Le livre a changé depuis la version partagée du … » et
      « Mettre à jour le partage… », ou « Mise à jour impossible pour
      l'instant : les lecteurs gardent la version du … » avec ses raisons ;
      sous l'état, « Même texte que le PDF définitif du … », « Texte
      différent du … » ou, pour un PDF d'avant l'étape 7, « Comparaison
      impossible avec le PDF définitif du … » ; le rappel liste d'abord les
      points « à savoir » du livre, séparés, puis les quatre phrases (trois
      en mode personnel, sans les autorisations des familles), la case
      « J'ai relu le livre sur ces points. », « Partager » ou « Mettre à
      jour » et « Annuler » ; ouvrir le second canal reprend la version
      déjà partagée sans en figer une nouvelle (F12-AC20), même si le livre
      a changé ; « Couper le lien ? » ou « Retirer le partage ? » selon
      qu'un canal reste ouvert, avec ce que le lien affichera ; le lien
      s'affiche avec son code en trois groupes (`/lire/5uuk-hcj-km7`), « Copier
      le lien », « Ouvrir » et une phrase sur ce qu'il a de transmissible ;
      les noms se règlent avant comme après le partage, enregistrés aussitôt
      (le texte en quittant le champ), « Nom de l'auteur » en mode personnel,
      et une ligne « Un changement vaut pour la prochaine mise à jour du
      partage. » une fois le livre partagé.
    - **Tests automatiques :** 11 unitaires, 12 contre la base, 3 parcours.
  - **Lot 2 — lecteur en ligne par le lien : construit le 16 octobre 2026.**
    `/lire/<code>` lit la version partagée sans compte, par la clé de
    service et le seul code (`serveur/lecteur.ts`), et l'affiche dans le
    lecteur en ligne (`composants/lecture/LecteurEnLigne.tsx`), qui reprend
    le passage de la lecture d'essai (`Passage.tsx`) sans « Passer
    l'énigme » : page de titre et page des auteurs du début, « Commencer la
    lecture » ou « Continuer au passage n » et « Recommencer au début »,
    « Comment lire ce livre » et les règles, le passage, ses choix, son
    énigme, le parcours, la fin, la page des auteurs de la fin et la page de
    fin ; la feuille et les dés, fermés au départ ; le récit classique un
    chapitre par écran, avec « Sommaire ». La lecture est retenue sur
    l'appareil et reprise par l'identité des passages, la feuille par celle
    des sections et des compteurs. Un code inconnu, coupé ou changé mène à la
    page neutre ; une base qui ne répond pas, à « Le livre est
    momentanément indisponible. ». « Prévisualiser » ouvre le même lecteur
    (`/previsualiser/<projet>`), sous un bandeau, sans rien retenir. Sans
    migration.
    - **Critères fermés :** F12-AC01, AC13, AC14, AC18, AC19, AC25 ;
      F12-AC03, AC10, AC11 côté lecteur ; F04-AC17 (lecteur en ligne), AC18,
      AC20, AC21, AC23, AC24, AC31, AC32, AC43 ; F11-AC46 pour le lecteur.
    - **Critères qui attendent :** F12-AC23 se vérifie contre la base (lot 1)
      ; la lecture par les élèves et F04-AC22, au lot 3. Les écrans sans
      maquette (page « momentanément indisponible », phrase de reprise après
      une mise à jour) se critiquent au lot 3 avec l'entrée « Lire » de
      l'élève.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      le titre de l'onglet est celui du livre, sans le nom de l'application ;
      la barre fine porte le titre (qui ramène à la première page),
      « Comment lire », « Ma feuille » (grand écran) et « Parcours » avec le
      nombre de passages lus, ou « Sommaire » ; sur téléphone, les outils en
      icônes seules et « Ma feuille » dans la barre basse avec son résumé ;
      la page des auteurs « au début » se lit sous la page de titre, « à la
      fin » après la marque de fin, puis la page de fin ; le parcours nomme
      un passage « 7 · La barque toucha la rive… » ; aucune phrase ne dit
      où la lecture est gardée (retirée le 16 octobre 2026 sur la remarque du
      porteur, qui ne la comprenait pas : « Continuer au passage n » le
      montre de lui-même) ;
      « Recommencer » propose « Annuler » quelques secondes ; le texte de
      « Comment lire ce livre » à l'écran, tutoyant le lecteur comme le livre
      imprimé, ses phrases sur les énigmes et la feuille seulement si le
      livre en a, puis « Règles du jeu » ; en récit classique, « Chapitre
      précédent », « Chapitre suivant », et « Relire depuis le début » au
      dernier chapitre ; la page neutre ajoute « Si quelqu'un vous a donné
      ce lien, demandez-lui le nouveau. » ; un code se lit avec ou sans
      tirets ni majuscules ; dix codes faux de suite depuis une adresse
      réseau (ou cent en cinq minutes, comptés avec l'entrée des classes)
      font montrer la page neutre cinq minutes, même pour un bon code.
    - **Tests automatiques :** 3 unitaires, 5 parcours (sur une fenêtre de
      téléphone, sans compte) ; le test `pages-sans-chromium` suit aussi les
      nouvelles pages.
  - **Lot 3 — lire, côté élève : construit le 16 octobre 2026.** Une seule
    entrée « Lire » dans la barre de l'élève, à la place de « Lire à
    l'essai » : « Notre histoire en cours » (la lecture d'essai, en rangée
    basse, fermée hors des horaires) puis « Livres à lire » (les versions
    ouvertes aux classes, celui de la classe en grand avec « Écrit par ta
    classe », les autres avec la ligne de leur page de titre). Un livre
    s'ouvre dans le lecteur du lot 2, sous un bandeau « Retour à Lire », à
    toute heure ; la lecture et la feuille sont gardées par la base pour
    l'élève, une seconde après son dernier geste et au départ de la page.
    Migration `20261016110000_lectures_des_eleves.sql`, base locale
    seulement : la table `lectures_en_cours` (aucun accès direct) et quatre
    fonctions réservées aux postes (`livres_du_poste`, `livre_du_poste`,
    `garder_lecture_du_poste`, `image_d_un_livre_du_poste`).
    - **Critères fermés :** F12-AC06, AC07, AC12, AC24 (pour l'élève), AC26 ;
      F04-AC22 ; F06-AC31 pour la lecture des livres partagés ; V16 levée
      (reprise liée au profil de l'élève, d'un poste à l'autre).
    - **Critique des écrans sans maquette :** « Lire », la page
      « momentanément indisponible » et la phrase de reprise après une mise à
      jour, en deux lectures séparées sur captures : 28/40 (informée) et
      26/40 (indépendante) au premier dessin, corrigés aussitôt, sans
      nouvelle mesure (design, « Étape 7 construite », lot 3).
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      « Lire » remplace « Lire à l'essai » dans la barre, et la liste des
      histoires à lire à l'essai ne mène plus d'office à la seule histoire ;
      hors des horaires, « La lecture à l'essai rouvre demain, 8 h 30, avec
      le travail. », sans le titre de l'histoire, que la base ne rend pas
      hors des horaires ; « Pas encore fini : lis-le à l'essai, pour voir si
      tout s'enchaîne. » ; « Pas encore de livre. Quand Mme Laurent en
      proposera un, il sera ici. » ; l'explication des livres à lire derrière
      un « i » ; le livre de la classe en grand seulement quand il est
      partagé, les autres en cartes égales, un livre seul sur toute la
      largeur ; la couverture d'un livre reprend l'image de sa page de titre ;
      aucune phrase sur la lecture gardée, pas plus que par le lien ; le
      bandeau « Retour à Lire » ; un livre retiré des classes rend la page
      introuvable.
    - **Tests automatiques :** 5 contre la base, 2 parcours ; deux parcours
      de l'étape 5 passent par « Lire ».
  - **Lot 4 — essai de bout en bout : fait en local le 16 octobre 2026.**
    `npm run partages:essai` mène les deux livres de `npm run livres:essai`
    (« La lanterne du passeur », à choix, de la classe d'essai ; « Le grand
    voyage », classique, personnel) jusqu'à « Imprimer et partager », ouverte,
    sans les partager. Un parcours (`partage-de-bout-en-bout`) joue l'étape
    entière : la mise en page déclarée, le partage par les deux canaux et la
    coche de l'étape, la lecture d'une famille sur un téléphone sans compte
    jusqu'à la fin, celle d'Alice depuis « Lire », une coquille corrigée qui
    n'arrive qu'à la mise à jour, puis le retrait (page neutre, livre sorti de
    « Lire »). Le mode d'emploi de l'essai est dans `app/README.md`,
    « Essayer l'étape 7 ». Captures 701 à 713 (`npm run captures -- etape7`).
    Vérifié aussi sur le serveur local, avec la classe d'essai, en 390 points.
    - **Série complète :** 273 unitaires, 255 contre la base, 35 de
      composition, 314 parcours passent avant ce lot ; le parcours de bout en
      bout s'y ajoute.
    - **Reste au porteur :** l'essai sur un vrai téléphone et par ses élèves,
      qui terminera l'étape. Le second nom `il-etait-une-classe.vercel.app`
      est ajouté par lui le 16 octobre 2026, avec `ADRESSE_SITE` chez Vercel et
      l'adresse de retour chez Supabase ; l'ancienne adresse répond toujours.
- **Essayée en local par le porteur le 16 octobre 2026** (« c'est bien ») ;
  deux retouches en sortent : le rappel d'une image de page de présentation
  nomme sa page, et la phrase sur la lecture gardée est retirée du lecteur.
- **Mise en ligne, le 16 octobre 2026, à la demande du porteur** (« tu peux
  pousser en ligne ») : vraie base sauvegardée (`sauvegardes/2026-10-16-18-12`),
  les deux migrations de l'étape appliquées, `npm run verifier:production`
  passé, code poussé jusqu'à `32956d8` ; le lien de lecture répond en ligne.
  Ne plus modifier ces migrations.
- **Terminée quand :** le lien s'ouvre sur un téléphone sans compte, et un
  élève lit un livre terminé depuis son espace.
- **Terminée le 16 octobre 2026, sur décision du porteur,** après son essai en
  ligne (« cela fonctionne ») : les deux livres d'essai chargés dans la vraie
  base (`npm run livres:essai -- --production adresse --oui`, puis
  `partages:essai`), partagés par le lien et « À mes classes », lus sur son
  téléphone et par un élève de la classe d'essai. V16 est levée. Les livres
  d'essai se retirent de la vraie base par `--retirer`. Sorti de l'essai : le
  lien du lecteur vers le site, question notée à l'étape 9.

### Étape 8 — Aides IA

- **Ce qu'elle permet :** l'aide à la correction, à la consigne, aux choix, à
  la préparation et aux parties, et l'aide à l'illustration par prompts,
  toutes facultatives et plafonnées.
- **Périmètre :** F13.1 à F13.5 (F13-AC01 à AC16) ; F10.2 (F10-AC07 à AC12) ;
  titre de scène (F05-AC04) ; prompt d'illustration de couverture (F11.4).
- **Dépend de :** étapes 2 à 4 pour les écrans où les aides s'ouvrent.
- **Vérifications levées :** V17, avec un budget d'essai à autoriser.
- **À régler avant de commencer :** fournisseur et modèle ; ce qui est
  transmis au fournisseur, textes d'élèves compris ; plafonds ; présentation
  de la comparaison et application des corrections (F13.1) ; destinations,
  chapitre des nouvelles scènes et annulation des ajouts (F13.3) ; aides en
  mode personnel (F13.1, F13.2) ; liste des styles d'illustration (F10.2).
  Arbitré les 16 et 17 octobre 2026, voir plus bas.
- **Périmètre élargi à l'entretien,** à la demande du porteur : la
  Préparation en étapes (F02), les idées de chapitres, les personnages et les
  images créées (F10.1, F10.2).
- **Autorisée le 16 octobre 2026,** pour elle seule, en deux temps : un
  entretien court, puis la construction après sa validation. Construction en
  local, un commit par lot ; rien n'est poussé sur `main` ni appliqué à la
  vraie base sans sa demande. Budget d'essai V17 : 100 € d'appels pour toute
  l'étape, ramené à 10 € par le porteur le 19 octobre 2026, essais de qualité compris, le
  porteur prévenu avant la moitié ;
  aucun autre service payant. Les clés d'API sont fournies par le porteur dans
  `.env.local`, jamais lues ni affichées.
- **Arbitré en entretien les 16 et 17 octobre 2026,** réponse par réponse
  (détail dans les spécifications, qui font foi) :
  - fournisseur des textes choisi par l'essai V17 entre Claude Sonnet 5.5 et
    Opus 5.5 (API d'Anthropic, sur les crédits mensuels du forfait Max du
    porteur, séparés de Claude Code) et GPT-5.6 Terra et Sol (OpenAI), avec
    Haiku 4.5 et Luna pour la correction, les titres et les prompts ; critères :
    jugement à l'aveugle aide par aide, puis coût ; images par OpenAI ;
    traitement aux États-Unis accepté ; liste de ce qui est transmis ; journal
    des appels sans contenu ; plafonds par aide, par jour et par mois, le
    financement attendant F14 ; rubrique « Aides IA » de « Mon compte » ;
    champ pour orienter l'IA ; mode personnel (F13) ;
  - correction en cinq degrés nommés, défaut propre à l'adulte, sélection
    étendue aux paragraphes, marques dans la copie aux degrés 1 à 3, côte à
    côte aux degrés 4 et 5, « Proposer des pistes » dans la reprise (F13.1) ;
    consigne sur un modèle fixe, « Décris : » (F13.2) ; dix idées de choix en
    une demande, montrées trois par trois (F13.3) ; titre de scène par ✦
    (F05) ;
  - la Préparation refaite en parcours d'étapes, carnet et atelier fondus,
    questions, idées et « Nous retenons » enrichis à la main ou par l'IA par un
    bouton double, Grandes étapes réduites aux parties (F02, F13.4) ; idées de
    parties et de chapitres, résumé proposé (F13.5) ;
  - styles d'illustration, prompts en français, personnages de l'histoire et
    objets avec fiche visuelle et portrait de référence, images créées pour le
    repérage et pour une scène, une ou deux par création, qualité normale ou
    haute (F10.1, F10.2) ; la couverture reste un prompt (F11.4).
  `/personnage` insère le nom en texte ordinaire, comme `/objet` ; l'idée de
  personnages et d'objets liés dans le texte est laissée de côté (F10.2).
- **Jeu d'essai V17 :** textes d'élèves inventés par Claude, de niveau CE2 à
  CM2, avec des fautes typiques relues par le porteur, pour construire et
  calibrer ; idées de choix, consignes et préparation tirées d'un ancien projet
  du porteur ; jugement final sur des textes de sa classe de cette année, remplacés
  le 19 octobre 2026, à sa demande, par une classe fictive inventée par Claude (lot 9).
- **Validé dans son ensemble par le porteur le 17 octobre 2026** (« ok je suis
  d'accord »), avec `/personnage` en texte ordinaire et l'idée des éléments
  liés laissée de côté.
- **Découpage retenu par le porteur le 17 octobre 2026 :** neuf lots. Au début
  de chaque lot : ce qu'il construit, le contenu de sa migration et ce qui
  paraît perfectible dans la maquette ; les écrans sans maquette se conçoivent
  avec impeccable et se critiquent en deux lectures séparées sur captures. Les
  tests n'appellent jamais le vrai fournisseur.
  1. **Socle et essai de qualité** — appels côté serveur aux deux
     fournisseurs, tableau « aide → modèle », réponse simulée pour les tests,
     journal des appels et plafonds, rubrique « Aides IA » de « Mon compte »,
     `env:local` qui garde les clés ; jeu d'essai, passage sur les modèles
     candidats et page locale de jugement à l'aveugle ; le porteur choisit le
     fournisseur des textes. Migration `aides_ia` (journal, réglages du compte).
  2. **Correction** — « Corriger », degré, sélection, marques dans la copie,
     côte à côte, application et « Annuler », texte changé pendant la demande,
     « Proposer des pistes ».
  3. **Consigne et titre** — modèle de consigne, note d'intention en mode
     personnel, ✦ du titre.
  4. **Idées de choix** — panneau, dix idées, destinations, ajout et
     « Annuler ».
  5. **La Préparation en étapes** — parcours, projection, questions, idées et
     « Nous retenons » à la main ou par l'IA, orientation, écran d'aide.
     Migration `preparation_en_etapes` (questions, origine des idées,
     orientation).
  6. **Parties, chapitres et résumés** — boutons doubles dans Grandes étapes
     et « Parties et chapitres », résumé proposé.
  7. **Personnages et objets** — cartes des personnages, fiche visuelle,
     portrait, « Repérer les personnages », fiches des objets, style et réglage
     du héros dans les options du projet. Migration `personnages`.
     Ajouté le 18 octobre 2026 (F10.2, F02) : plusieurs cartes marquées « héros »
     possibles, sans limite, leur liste dans le contexte des aides, pas de badge
     de héros automatique quand il y en a plusieurs, et la relance « Un seul
     héros, ou plusieurs au choix du lecteur ? » à l'étape Personnages.
  8. **Images créées** — repérage d'après le résumé, image d'une scène
     (cadrages, badges, prompt, création), prompt à copier, idée
     d'illustration de l'élève, prompt de couverture.
     Ajouté le 18 octobre 2026 (F10.1) : l'image créée d'office, une seule,
     pour une partie ou un chapitre ajouté depuis une proposition de l'IA, avec
     son signe d'attente sur la carte, le réglage « Créer l'image des parties et
     chapitres ajoutés par l'IA » (allumé par défaut) dans « Mon compte », et sa
     mention « ✦ Image créée à l'ajout · Régler » dans la carte et le panneau.
  9. **Essai de bout en bout** — parcours, captures, mode d'emploi dans
     `app/README.md`, jugement final sur des textes d'élèves fictifs (décidé le
     19 octobre 2026, à la place des textes de sa classe).
- **Construction, en local, lot par lot :**
  - **Lot 1 — socle et essai de qualité : construit et terminé le 17 octobre
    2026.** Le porteur, sans le temps de tout juger, trouve les résultats
    satisfaisants dans l'ensemble, choisit Claude pour les textes (crédits
    d'API de son forfait) et laisse le choix des modèles à l'analyse : Opus
    5.5 pour les idées de choix, les questions et idées de la Préparation, les
    parties et les chapitres ; Sonnet 5.5 pour tout le reste ; Haiku 4.5 nulle
    part, ses erreurs de l'essai valant plus que l'écart de coût (détail dans
    `serveur/ia/modeles.ts` et l'architecture). Les images restent chez OpenAI.
    Révisé le même jour sur sa remarque (F13.1, F13-AC17) : une terminaison
    fautive dont l'intention est claire (« dormé » pour « dormait »), les
    accords et les homophones se corrigent dès le degré 1 ; le degré 2 ajoute
    la ponctuation, les majuscules et les tournures mal construites. Consignes
    au modèle reprises, vérifiées sur Sonnet 5.5, qu'il garde pour la
    correction. Les
    appels partent du serveur seul, par les bibliothèques officielles
    d'Anthropic et d'OpenAI (`serveur/ia/fournisseurs.ts`), en réponse JSON
    conforme à un schéma ; un tableau unique dit le modèle de chaque aide et
    les prix (`serveur/ia/modeles.ts`). Chaque aide de texte a sa consigne au
    modèle, son schéma, la relecture sans confiance de sa réponse et une
    réponse simulée (`serveur/ia/aides/`, quatorze aides, de la correction à
    la description d'une image). `demanderUneAide` tient les plafonds, la
    demande unique, les soixante secondes et le journal ; `IA_SIMULEE`
    remplace le fournisseur pour tous les essais automatiques, qui reçoivent
    aussi des clés vides. « Aides IA » dans « Mon compte ». `env:local` garde
    les deux clés. Jeu d'essai de 29 cas (`scripts/essai-ia/jeu.ts`),
    lanceur `npm run ia:essai` avec plafond de dépense, page locale
    `/essai-ia` de jugement à l'aveugle, absente chez Vercel. Migration
    `20261017100000_aides_ia.sql`, base locale seulement : la table
    `appels_ia` (l'adulte lit ses lignes, le serveur seul écrit), la colonne
    `enseignants.reglages_ia`, et deux fonctions réservées au serveur,
    `commencer_appel_ia` (plafonds et demande unique d'un seul tenant, sous le
    verrou de la ligne de l'adulte) et `terminer_appel_ia`.
    - **Critères fermés :** F13-AC01 (degré par défaut, gardé avec le
      compte) ; le cadre commun de F13 pour les plafonds, la demande unique,
      le délai, le journal sans contenu, les aides éteintes, les messages.
    - **Critères qui attendent :** F13-AC17, AC05, AC18 (qualité, jugée sur
      l'essai, puis à l'écran aux lots 2 et 3) ; toutes les autres
      F13-AC, F05-AC04 et F10-AC07 à AC12, aux lots 2 à 8.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      les aides de texte se jugent sur les candidats de l'entretien et GPT-6
      (Claude Sonnet 5.5 et Opus 5.5, GPT-5.6 Terra et Sol, GPT-6.1 Sol ;
      Claude Haiku 4.5, GPT-5.6 Luna et GPT-6 Luna en plus pour la correction,
      les titres, la fiche visuelle et la description d'image) ; effort de raisonnement bas pour toutes les aides ; une
      demande abandonnée depuis 75 secondes ne retient plus l'adulte ; une
      demande échouée ou sans réponse compte dans le plafond du jour, puisqu'elle
      peut avoir été facturée ; pour les images, rien ne s'affiche au-dessus
      des quatre dernières du jour (« Encore 2 images aujourd'hui. ») ; à la
      limite du mois, « Les images reviennent le mois prochain. Tout le reste
      fonctionne. » ; une autre demande en cours : « Une autre demande attend
      encore sa réponse. » ; le plafond du mois est de 30 € au taux approché
      de 1,15 dollar pour un euro, rangé avec les plafonds ; dans « Mon
      compte », la rubrique est une section unique, l'interrupteur en tête,
      ses réglages repliés quand il est éteint ; « Degré de correction par
      défaut » en liste, « Modifiable à chaque correction. » ; niveaux en
      pastilles, « Sans niveau coché : des mots simples, pour tout
      l'élémentaire. » ; « Images créées » : « Une » ou « Deux », « Normale »
      ou « Haute ». La différence mot à mot qui marquera les corrections du
      lot 2 (`domaine/difference.ts`) sépare la ponctuation des mots et tient
      une apostrophe courbe pour la même qu'une droite ; le lot 2 recompose un
      changement refusé avec l'espace du texte d'origine.
    - **Essai V17 :** liaison vérifiée avec les six modèles candidats, puis un
      passage de mise au point (un cas par aide, deux modèles) qui a fait
      corriger quatre consignes (étiquette « Partie : », carte « Le héros » en
      double, accessoire inventé dans une fiche visuelle, majuscule des points
      de consigne) ; 0,18 dollar. Décidé par le porteur le 17 octobre 2026 :
      GPT-6.1 Sol et GPT-6 Luna s'ajoutent aux candidats, et l'essai part sur
      le contexte de « Les passeurs de brume », ses textes de cette année
      servant au jugement final (lot 9). Passage complet le même jour :
      183 appels, aucun échec, 0,96 dollar ; dépense de l'étape à ce jour,
      environ 1,14 dollar (1 €) sur les 100 € du budget.
    - **Tests automatiques :** 21 unitaires, 14 contre la base, 2 parcours.
  - **Lot 2 — correction : construit le 17 octobre 2026, et terminé le même
    jour :** le porteur l'essaie sur le serveur local avec de vrais appels
    (« satisfaisant ») et confirme en bloc ses précisions, retouches comprises,
    les versions précédentes restant réglées comme F08.2 (une par personne et
    par jour, sans version propre à la correction) ; ne plus les lui soumettre.
    Construit en local, sans
    migration. « Corriger » et le degré dans l'en-tête de la copie de la page
    de scène, « Corriger la sélection » quand une sélection touche un paragraphe
    de récit ; aux degrés 1 à 3, la copie passe en lecture, les changements
    marqués au stylo (barré brique, ajout vert), chacun refusé ou rétabli d'un
    clic, puis « Garder les changements » ou « Laisser » ; aux degrés 4 et 5, le
    texte actuel et la proposition côte à côte sur toute la largeur, la
    proposition modifiable paragraphe par paragraphe, un onglet chacun sur
    téléphone, puis « Mettre ce texte dans la scène » ou « Laisser » ;
    « Annuler » dans le message qui suit (huit secondes) ; « Le texte a changé
    depuis la demande. Redemander ? » si la scène change avant, pendant ou après
    la demande ; « Proposer des pistes » sous la remarque de reprise, en mode
    classe. La demande passe par l'adresse `/ia/correction` (et `/ia/pistes`) ;
    « Garder » et « Annuler » sont des actions serveur. Le serveur relit le
    texte lui-même et recompose la correction d'après ce qu'il a relu.
    - **Critères fermés :** F13-AC02, AC03, AC04 ; F13-AC20 pour la marque et
      le refus ; F13-AC21 pour la demande et le compte des mots ; F13-AC01 à l'écran (le
      degré choisi pour une scène ne change pas le défaut) ; F13-AC17 pour la
      forme (deux marques au degré 1 sur la réponse simulée), la qualité restant
      à juger ; le message du texte changé ; les aides éteintes, sans
      « Corriger » ni pistes ; les pistes, absentes en mode personnel.
    - **Critères qui attendent :** F13-AC05, AC17, AC20 et AC21 pour la qualité réelle, au
      jugement du lot 9 sur des textes de sa classe.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      pas de « Corriger » dans la scène ouverte à côté de l'aperçu du livre,
      trop étroite pour le côte à côte ; dans l'en-tête, « Degré 2 ▾ » sans le
      nom, faute de place à côté des onglets (le nom se lit dans la liste, avec
      « par défaut » sur le degré du compte, et en tête de la proposition) ; ce
      qui ne se voit pas ne s'applique pas : une apostrophe ou un espace changés
      seuls gardent la forme de l'auteur, et un refus rend le texte d'origine
      avec son espace ; un mot qui reste garde son gras ou son italique, un mot
      ajouté prend la forme du précédent, une image sur la ligne reste devant
      la lettre qui la suivait (elle ne s'affiche pas pendant la relecture des
      marques) ; « Rien à corriger au degré 2. » quand la proposition ne change
      rien, sans passer en revue ; pendant la revue, la fiche de décision dit
      « Gardez ou laissez la correction proposée : l'état se choisira
      ensuite. », sans bouton ; « Annuler » ne défait rien si quelqu'un a écrit
      depuis (« Le texte a changé entre-temps : rien n'a été annulé. ») ; un
      texte changé pendant la demande ne passe jamais par l'enregistrement, pour
      ne pas créer de texte gardé à part ; « Redemander » relit d'abord la
      scène ; au degré 5, la consigne se lit au-dessus du côte à côte ; seuls
      les paragraphes changés sont teintés dans la proposition ; une correction
      appliquée compte comme une modification de l'adulte pour les versions
      précédentes de F08.2 (une par personne et par jour) ; les personnages ne
      partent pas encore parmi les noms propres, seulement les objets : ils
      s'ajouteront avec leurs cartes au lot 7 ; la réponse simulée corrige
      quelques fautes fixes (« dormé », « grote », « révéyer »…) pour les
      parcours et les captures.
    - **Écrans critiqués** en deux lectures sur les captures 813 à 827 : 27/40
      et 27/40, corrigés aussitôt (voir le design).
    - **Dépense :** quatre appels de vérification à Sonnet 5.5 (espaces et
      longueur), 0,021 dollar ; dépense de l'étape, environ 1,16 dollar (1 €).
    - **Tests automatiques :** 15 unitaires, 13 contre la base, 11 parcours ;
      le test de F13-AC17 attend « dormait » au degré 1 (F13.1 révisé le
      17 octobre 2026).
    - **Retouche du même jour, sur sa remarque (F13.1, F13-AC20) :** les fautes
      d'espacement et la majuscule en début de phrase se corrigent dès le
      degré 1. La différence découpe désormais le texte en mots et en
      séparateurs (espaces et ponctuation d'un seul tenant) : une faute
      d'espacement devient un changement marqué et refusable, alors qu'elle
      passait jusque-là pour « pareil » et ne s'appliquait pas (« quai.Le »
      restait tel quel). Consigne du degré 1 reprise et vérifiée sur Sonnet 5.5
      par deux vrais appels (cas `correction-1` et `correction-1b` du jeu
      d'essai) : 0,008 dollar ; dépense de l'étape, environ 1,15 dollar.
    - **Longueur de la proposition, décidée par le porteur le même jour
      (F13.1, F13-AC21) :** aux degrés 4 et 5, « Même », « ×1,5 », « ×2 » ou
      « environ N mots », sous la liste des degrés ; le bouton du degré dit
      « Degré 4 · ×2 » ; « 34 → 70 mots » au pied du côte à côte. La cible se
      compte sur le texte que relit le serveur ; la réponse peut aller jusqu'à
      1 500 mots. Essayé sur Sonnet 5.5 : « ×2 » sur 80 mots en rend 167, « environ
      150 mots » 130, sans événement nouveau (cas `correction-4-x2` et
      `correction-5-mots`) ; 0,013 dollar. Précisions confirmées : la liste
      reste ouverte au degré 4 ou 5 ; chaque facteur dit ce qu'il donne en mots
      dans sa bulle ; un nombre saisi se ramène entre 5 et 1 500 mots ; le
      réglage dure tant que la page est ouverte, comme le degré.
  - **Lot 3 — consigne et titre : construit le 17 octobre 2026, et terminé le
    même jour :** le porteur l'essaie sur le serveur local avec de vrais appels
    (« le tout me semble bon ») et confirme ses précisions, celles d'« Écrire »
    comprises ; ne plus les lui soumettre. Construit en local,
    sans migration (le journal accepte déjà les aides « consigne » et
    « titre »). Dans la page de scène : « ✦ Formuler » sous le champ de la
    consigne, qui part de ce que l'adulte y a écrit, même en trois mots, et
    rend une « Consigne proposée » modifiable sur place, sur le modèle fixe en
    classe, une note d'intention en mode personnel, avec « Utiliser » ou
    « Laisser » ; « Utiliser » remplace la consigne, « Annuler » dans le
    message. Un ✦ juste après le titre de la scène : trois titres en une
    demande, montrés ensemble dans une liste ouverte sous le titre (révisé à
    l'essai, voir plus bas). Les demandes passent par
    `/ia/consigne` et `/ia/titre` ; la page enregistre d'abord ce que l'adulte a
    tapé, puis le serveur relit la consigne et le début du texte.
    - **Critères fermés :** F13-AC06, F13-AC07 et F05-AC04 ; F13-AC18 pour la
      forme (une ou deux phrases, « Décris : », deux ou trois points, sur la
      réponse simulée et la relecture de toute réponse) ; les aides éteintes,
      sans ✦ ni « Formuler » ; la note d'intention du mode personnel.
    - **Critères qui attendent :** F13-AC18 pour la qualité réelle (aucun
      personnage inventé), jugée sur l'essai V17 et au jugement du lot 9 sur des
      consignes de sa classe.
    - **Précisions prises en construisant, à faire confirmer au porteur :**
      l'indication est la consigne elle-même, sans champ à part : « Formuler »
      sur un champ vide dit « Écrivez d'abord en quelques mots ce que la scène
      doit raconter. » et place le curseur dans le champ, dont l'exemple devient
      « Ce que la scène doit raconter, même en quelques mots. » ; la consigne
      proposée se retouche dans son cadre avant « Utiliser », et « Utiliser » la
      met dans la consigne, que les élèves lisent aussitôt ; un nouveau clic sur
      « Formuler » remplace la proposition ; le même nom, « Consigne proposée »,
      en mode personnel, où la fiche s'appelle aussi « Consigne » ; partent
      l'indication (1 500 signes au plus), l'univers, les personnages et l'enjeu
      de la Préparation, le titre et le résumé du chapitre, les titres et
      consignes des six scènes les plus proches dans le chapitre ; pour un titre,
      la consigne et le début du texte (les premiers paragraphes de récit,
      800 signes environ, sans note ni choix), les titres des autres scènes du
      chapitre, le titre actuel ; sans consigne ni texte, « Écrivez d'abord une
      consigne ou le début du texte. » ; un titre déjà pris dans le chapitre
      n'est pas reproposé ; « Un autre », dans la bande, fait comme le ✦ :
      le titre suivant, puis une nouvelle demande quand les trois ont été vus ;
      écrire le titre soi-même, ou demander une consigne, referme la bande ;
      « Utiliser » un titre donne « Titre changé. » avec « Annuler » ; pas de ✦
      du titre dans la scène ouverte à côté de l'aperçu, où le titre ne se
      modifie pas ; un envoi du titre ou de la consigne qui échoue repart au
      suivant au lieu d'être perdu, et une aide attend l'envoi en cours avant de
      partir.
    - **Écrans critiqués** en deux lectures sur les captures 832 à 839 : 26/40
      et 26/40, corrigés aussitôt (voir le design).
    - **Retouches du même jour, sur son retour :** une couleur propre à l'IA, le
      prune, ajoutée à la règle « une couleur, un rôle » (son choix, sur
      recommandation, contre le canard pâle) ; le signe des étincelles à la
      place de l'étoile seule (son choix parmi trois) ; « Corriger » et son
      degré en une pastille, sans place réservée ; la barre d'outils de la
      copie, mise en forme et « Protéger » à gauche, commandes à droite (sa
      demande) ; les trois titres ensemble dans une liste ouverte sous le
      titre, un clic sur l'un l'utilisant, au lieu d'une bande qui les montrait
      un à un (F05 révisé) ; la consigne, et la consigne proposée, à la hauteur
      de leur texte, sans défilement ; « Encouragements » sous la consigne. Voir
      le design, lot 3.
    - **« ✦ Écrire » une scène vide (F13.6), décidé par le porteur le même jour**
      sur trois recommandations (toujours quand le texte est vide, l'adulte
      prévenu si un élève s'en occupe ; environ 150 mots, réglables ; ce qui
      mène à la scène transmis) : construit dans le lot, sans migration.
      « Écrire » et « ≈ 150 mots » prennent la place de « Corriger » et du degré
      dans la pastille ; la proposition, modifiable par paragraphe, s'affiche
      dans la copie, avec « Mettre ce texte dans la scène » ou « Laisser » ; la
      scène d'un élève passe à l'adulte quand il garde le texte, « Annuler » la
      lui rend. Adresse `/ia/ecriture`. Critères fermés : F13-AC22 à AC25, sur
      la réponse simulée ; la qualité attend le jugement du lot 9. Modèle :
      Sonnet 5.5, après un vrai appel sur chacun des deux (cas `ecriture-1`) :
      Opus est passé au « tu » au présent derrière une scène au passé simple et a
      inventé un détail, Sonnet a tenu la personne, le temps et la consigne ;
      0,027 dollar ; dépense de l'étape, environ 1,19 dollar. Précisions à
      confirmer : l'aide de la fiche de décision pendant la revue (« Gardez ou
      laissez le texte proposé : l'état se choisira ensuite. ») ; sans consigne,
      le champ de la consigne s'ouvre et prend le curseur ; une scène sans élève,
      ou déjà à l'adulte, ne change pas de main ; jusqu'à deux scènes d'où l'on
      arrive, dans l'ordre des choix. Captures 840 à 843. Tests : 5 contre la
      base, 3 parcours.
    - **Dépense :** aucun appel réel (les consignes au modèle sont celles de
      l'essai V17) ; dépense de l'étape, environ 1,16 dollar (1 €).
    - **Tests automatiques :** 2 unitaires, 11 contre la base, 5 parcours.
      Deux parcours anciens repris : celui des aides éteintes (lot 1) rechargeait
      la page avant l'enregistrement du réglage et échouait déjà ; celui de
      « /choix » (F05-AC13) posait le curseur par la touche « Fin », qui ne le
      bouge plus dans le navigateur des parcours dès que la page défile (la
      consigne un peu plus haute la fait défiler en 1366 × 768) : il le pose
      désormais à la fin du paragraphe. Le comportement de « Fin » dans un vrai
      navigateur, sur une page qui défile, reste à vérifier.
  - **Lot 4 — idées de choix : construit le 17 octobre 2026, et terminé le
    18 octobre :** le porteur l'essaie sur le serveur local avec de vrais appels
    (« la proposition de choix semble fonctionner et est assez pertinente »),
    valide le lot et confirme ses précisions, ainsi que les retouches et les deux
    points de règle du 18 octobre ; ne plus les lui soumettre. Construit en local, sans
    migration (le journal accepte déjà l'aide `idees-choix` ; les liens se
    déduisent du texte). « ✦ Idées de choix », pastille prune à droite de
    « Corriger » dans l'en-tête de la copie, pour l'adulte seul, en récit à choix,
    quand les aides sont proposées ; pas dans la scène ouverte à côté de
    l'aperçu. Le panneau à droite du texte demande aussitôt dix idées et en montre
    trois : une case, le libellé, une ligne d'intention, la destination (« Nouvelle
    scène » et son titre, ou « Scène existante » et son nom), tout modifiable sur
    place ; « Changer » ouvre le menu de destination de « Nouveau choix ». « D'autres
    idées » montre les trois suivantes sans appel, puis redemande en écartant les
    idées déjà vues ; « Orienter l'IA » jette celles qui n'ont pas été montrées.
    « Ajouter 2 choix et 1 scène » crée d'abord les scènes par
    `creerSceneDepuisChoix` (qui reçoit désormais une consigne), l'intention pour
    consigne de départ, puis écrit les choix dans la copie, à la fin de la scène ;
    le message qui suit porte « Annuler ». Adresse `/ia/idees-choix`.
    - **Critères fermés :** F13-AC08, AC09, AC10, AC11 (les critères de F13.3 ;
      AC12 et AC13 sont ceux de la Préparation, F13.4, au lot 5) ; les aides
      éteintes et le récit classique, sans bouton ; la demande unique, les dix
      idées montrées trois par trois, l'orientation et « Annuler ».
    - **Critères qui attendent :** la qualité réelle des idées (choix vraiment
      différents, contraintes de la scène tenues), au jugement du lot 9 sur un
      chapitre de sa classe.
    - **Précisions prises en construisant, confirmées par le porteur le 18 octobre 2026 :** la
      première ouverture demandait aussitôt (révisé le 18 octobre : voir plus bas) ;
      refermer le panneau garde les idées, et le rouvrir les montre sans nouvel
      appel, tant que la page reste ouverte ; les idées cochées restent en tête
      quand « D'autres idées » remplace les autres ; retoucher une idée la coche ;
      la dernière page d'une demande peut montrer moins de trois idées ; une idée
      dont le libellé ou le titre est vidé bloque l'ajout ; une scène où la scène
      mène déjà n'est pas reproposée, ni un libellé déjà dans la scène (une
      demande peut ainsi rendre huit idées au lieu de dix) ; l'IA ne désigne que
      des scènes du chapitre, l'adulte peut en choisir une ailleurs par « Changer » ;
      une nouvelle scène créée depuis une idée n'a ni texte ni élève, et va à la
      fin de son chapitre ; les choix se posent après le dernier bloc qui n'est pas
      une ligne vide, si bien qu'une scène vide garde sa ligne où écrire au-dessus ;
      si une scène ne se crée pas, celles déjà créées sont retirées et aucun choix
      n'est écrit ; après l'ajout, le panneau se referme et le premier choix vient
      sous les yeux ; « Annuler » retire les choix, met les scènes créées dans la
      corbeille (comme « Supprimer aussi la scène » de F05-AC44) et remet les
      idées dans le panneau, cochées ; ce qui part : la consigne, la fin du texte
      (6 000 signes au plus, en paragraphes entiers, sans note), les libellés des
      choix déjà là, le titre et le résumé du chapitre, les titres et consignes de
      ses scènes (soixante au plus), les objets, la Préparation, l'orientation et
      les libellés déjà montrés.
    - **Deux points de règle, décidés le 18 octobre 2026 (voir plus bas) :** une scène vide
      qui reçoit des choix n'est plus vide (F07.1), et « ✦ Écrire » (F13.6) ne s'y
      propose plus ; recommandé : proposer « Écrire » tant que la scène n'a aucun
      paragraphe de récit écrit, le texte s'écrivant au-dessus des choix. Et
      « Annuler » met les scènes créées dans la corbeille plutôt que de les
      effacer, faute de suppression définitive sans migration ; recommandé : s'en
      tenir là.
    - **Écrans critiqués** en deux lectures sur les captures 844 à 854 : 27/40
      (informée) et 26/40 (indépendante), corrigés aussitôt (voir le design).
    - **Dépense :** deux vrais appels à Opus 5.5 sur une scène de l'histoire
      d'essai, en local (le second lancé par une page d'idées épuisée), 9,5 s et
      0,026 dollar chacun ; idées variées, tenues par la situation (la carte déjà
      prise n'est pas reproposée), titres dans la forme du chapitre ; une idée de
      la seconde demande frôle une idée déjà vue (« Regarder dans la casquette »
      après « Mettre la casquette de son père »). Dépense de l'étape, environ
      1,24 dollar (1,1 €).
    - **Tests automatiques :** 2 unitaires, 7 contre la base, 6 parcours. Suite
      complète des parcours avant le commit : 342 sur 343 ; le parcours de bout en
      bout du partage (étape 7) a dépassé son délai sur « Partager », puis passe
      seul, avec ceux des choix et des idées (45 sur 45).
  - **Retouches du 18 octobre 2026, sur le retour du porteur :** l'IA revient au
    canard (le prune n'a pas convaincu) et ses boutons prennent une seule forme,
    une pastille de 34 px ; dans le panneau des idées, « D'autres idées » passe
    sous la liste et le pied ne garde que « Ajouter… » (voir le design). « Qualité
    des images » reçoit « Automatique », par défaut, sur son idée : haute pour une
    image de scène en pleine page, normale ailleurs, repérage et portraits compris
    (F10.2, F10-AC37, `qualiteDeLImage` dans `domaine/aides-ia.ts`, appliquée par
    la création d'images au lot 8). Sans migration : un compte qui avait enregistré
    « Normale » la garde, à changer dans « Mon compte ». Tests : 315 unitaires,
    62 parcours des aides.
  - **Retouche du 18 octobre 2026, sur sa remarque** (« on ne peut pas orienter
    l'IA la première fois ») : la première ouverture des idées de choix ne demande
    plus rien ; le panneau montre « Orienter l'IA » (facultatif), le curseur dans
    le champ, et « ✦ Proposer des idées » : deux clics au lieu d'un, l'orientation
    dès le premier appel. Ensuite, inchangé : les idées gardées, le champ resté
    ouvert tant qu'il a un texte, sinon replié en lien. À sa demande, les tests ne
    sont pas repris pour l'instant : le parcours `idees-choix` et les captures du
    lot 4 attendent encore l'ouverture qui demandait aussitôt, à mettre à jour
    avant la prochaine suite complète.
  - **Les deux points de règle du lot 4, décidés par le porteur le 18 octobre
    2026** (« ok pour ces recos ») : « ✦ Écrire » se propose tant que la scène n'a
    aucun paragraphe de récit écrit, choix compris (F13.6 révisé, F13-AC26) ; le
    texte écrit se pose au-dessus des blocs déjà là (`texteEcrit`), et « Annuler »
    rend le texte d'avant, choix compris (`mettreUneEcriture` le renvoie), avec
    « Le texte écrit est retiré ; le reste de la scène est inchangé. » ; la page
    choisit « Écrire » ou « Corriger » d'après le compte des mots du récit. Et
    « Annuler » des idées de choix laisse les scènes créées dans la corbeille,
    sans migration. Tests existants d'« Écrire » repassés (16 contre la base,
    9 parcours), puis, à sa demande, le test de F13-AC26 écrit (contre la base) et
    le parcours `idees-choix` et les captures du lot 4 remis à jour pour
    l'ouverture en deux clics (captures 844 à 855, « idees-ouverture » en tête).
  - **Retouche du 18 octobre 2026, sur sa remarque (F04.3) :** deux choix
    supprimés restaient dans « Juste après » des scènes voisines jusqu'au
    rechargement de la page, la liste étant lue à l'ouverture seulement. Elle se
    relit désormais après l'enregistrement d'un choix ajouté ou retiré, comme les
    numéros du livre (`relireVoisines`, service facultatif de la copie, donné par
    la page de scène de l'adulte ; pour un élève, la liste reste celle de
    l'ouverture). Sans migration ; parcours des scènes voisines et des choix
    repassés.
  - **Suite complète des parcours avant le commit de clôture :** 343 sur 343.
  - **Lot 5 — la Préparation en étapes : construit le 18 octobre 2026,** en local,
    sur instruction du porteur, dans une nouvelle conversation. Le carnet en
    rubriques et l'atelier projeté laissent place à un parcours : une ligne
    d'étapes comme au Livre (Univers, Personnages, Enjeu, Grandes étapes, puis
    « Les choix » et « Le jeu », marquées facultatives, « Les objets » en récit
    classique), un écran par étape, adresse `…/preparation?etape=personnages`, la
    page ouverte sur la première étape de l'histoire sans texte retenu. Une étape
    de l'histoire montre sa question en grand et « Voir un exemple » ; à gauche les
    questions pour la classe (les relances, puis celles qu'on ajoute) et les idées
    (cocher retient, « Écarter », ×, les écartées repliées) ; à droite « Nous
    retenons », sur une page de cahier, et « ✦ Rédiger d'après les idées ». Boutons
    doubles « Ajouter une question │ ✦ » et « Noter une idée │ ✦ » (`BoutonDouble`,
    réutilisable au lot 6) : six éléments par demande, un par clic, réserve jetée
    quand l'étape change ; « Orienter l'IA », gardé par étape. Grandes étapes : les
    parties seules (image, titre, nombre de chapitres), qui mènent à « Parties et
    chapitres ». « Projeter » (`/atelier/{projet}/{etape}`) montre le même écran en
    grand, sans la barre de l'application. Écran d'aide réécrit. Adresse
    `/ia/preparation`. Migration `20261018100000_preparation_en_etapes.sql`, base
    locale seulement : la table `questions` (projet, étape de l'histoire, texte,
    origine « main » ou « ia », l'adulte seul y a droit), `pistes.origine`,
    `preparations.orientations` (une orientation par étape, 4 000 octets au plus).
    - **Critères fermés :** la décision du 17 octobre 2026 de F02 (parcours, étape
      d'ouverture, coche, rien de bloqué, « Projeter », Grandes étapes réduites aux
      parties, écran d'aide qui dit le contexte donné aux aides) ; F02-AC01, AC02,
      AC04, AC05, AC07 à AC14, AC17 à AC20, rejoués sur le nouvel écran ; F13-AC12,
      AC13, AC14, AC19 ; les aides éteintes (boutons simples, aucun ✦, ni
      orientation ni « Rédiger ») ; la demande unique et ce qui part, sans élève ni
      adulte.
    - **Critères qui attendent :** la qualité réelle des questions, des idées et
      des textes rédigés, au jugement du lot 9 ; les idées de parties (bouton double
      de Grandes étapes, F13-AC15, AC16), au lot 6 ; les cartes des personnages, au
      lot 7.
    - **Précisions prises en construisant, confirmées par le porteur le 18 octobre
      2026 (« ok ») ; ne plus les lui soumettre :** les
      relances restent les premières questions, fixes, celles qu'on ajoute viennent
      après et se suppriment ; la réserve de l'IA est jetée aussi quand on change
      d'étape ; les deux clics (orienter, puis « Proposer ») valent la première fois
      par étape et par visite, sauf si une orientation est déjà écrite, et jamais en
      projection, où l'orientation, consigne de l'adulte, ne s'affiche pas ;
      « Utiliser ce texte » remplace le texte retenu, message avec « Annuler » ;
      « Rédiger » sans idée retenue ni texte ne demande rien et le dit ; pas de
      « Rédiger » dans Grandes étapes, dont « Nous retenons » est la liste des
      parties ; une partie s'ajoute par une ligne de titre, une à la fois, et se
      règle ou se supprime par son menu ; les résumés de chapitres ne sont plus dans
      la Préparation (F02-AC14 se vérifie dans « Parties et chapitres ») ; « Les
      choix » et « Le jeu » n'ont pas de coche et plus d'invitation « Ajouter cette
      rubrique » (la colonne `rubrique_jeu` reste, sans effet à l'écran) ; la
      projection ne montre que les quatre étapes de l'histoire, « Projeter » depuis
      une étape facultative ouvre Univers, et le bouton n'est pas sur téléphone ;
      « Écarter » et × se montrent au survol ou au clavier (toujours sur écran
      tactile) ; en mode personnel, « Ce que je décide. » dans le champ vide ; sur
      téléphone, l'étape en cours garde son nom et la ligne défile si elle dépasse.
      **Ajout issu de la critique, décidé par le porteur le 18 octobre 2026 sur
      recommandation (« ok reco ») :** « Reprendre les idées retenues », lien sans
      IA sous « Nous retenons », met à la fin du texte les idées retenues qu'il ne
      contient pas, une par ligne, avec « Annuler » : sans lui, l'adulte sans IA
      recopiait ses idées à la main.
    - **Premier essai du porteur, le 18 octobre 2026 :** il juge la nouvelle mise
      en page « beaucoup plus claire ». Ses demandes de questions, d'idées et de
      texte répondaient « L'aide n'a pas répondu » : son serveur local, lancé avant
      le lot, gardait l'ancienne lecture de la préparation (erreur avant tout
      appel, rien au journal). Redémarré, il répond ; un appel de vérification
      (six questions sur Univers, 4,3 s) a suivi son orientation. Dépense de
      l'étape, environ 1,25 dollar.
    - **Écrans critiqués** en deux lectures séparées sur les captures 856 à 871 :
      28/40 (informée) et 26/40 (indépendante), corrigés aussitôt (voir le design).
    - **Dépense :** aucun appel réel (consignes au modèle de l'essai V17, réponses
      simulées pour les écrans) ; dépense de l'étape, environ 1,24 dollar (1,1 €).
    - **Tests automatiques :** 9 unitaires, 7 contre la base, 17 parcours (celui de
      la Préparation réécrit) ; deux parcours anciens repris (« Le jeu » pour
      l'objet créé depuis la scène, l'ordre des chapitres relu dans « Parties et
      chapitres »).
    - **Suite complète des parcours avant le commit :** 347 sur 348 ; le
      parcours de bout en bout du partage (étape 7), déjà instable au lot 4,
      échouait aussi seul : il cliquait « La mise en page me convient » puis
      changeait de page avant l'enregistrement, et « Imprimer et partager »
      restait fermée. Il attend désormais « Mise en page terminée », et passe.
  - **Lot 6 — parties, chapitres et résumés : construit le 18 octobre 2026, et terminé
    le même jour** après l'essai du porteur (« le reste est bon pour moi »), ses
    précisions et ses reprises confirmées ; ne plus les lui soumettre. Construit en
    local, sur instruction du porteur, dans une nouvelle conversation, sans
    migration. « Ajouter une partie │ ✦ » (`BoutonDouble`, plein dans l'en-tête de
    « Parties et chapitres », cerné dans Grandes étapes et dans le plan vide) ouvre le
    panneau « ✦ Idées de parties », le même dans les deux vues : à la première
    ouverture, « Orienter l'IA » et « ✦ Proposer des parties » (deux clics) ; dix
    ensembles en une demande (titre de partie, premier chapitre, résumé), montrés
    trois par trois, chacun une case et trois champs retouchables sur place ;
    « D'autres idées » sous la liste ; « Ajouter 2 parties » au pied, qui les place
    à la fin du plan, chacune avec son premier chapitre et son résumé, ni scène ni
    élève ; le message nomme les parties, avec « Annuler ». Dans chaque partie, la
    carte « Ajouter un chapitre » coupée d'une bande ✦ : six chapitres par demande,
    livrés un par clic à la fin de la partie, titre et résumé, avec « Voir le
    résumé » et « Annuler » dans le message. Dans les réglages d'un chapitre,
    « ✦ Proposer un résumé » : une proposition modifiable, « Utiliser ce texte »,
    « Un autre » ou « Laisser ». Adresse `/ia/plan` ; ajout par `ajouterDesParties`
    et `creerChapitre`, qui accepte un titre et un résumé.
    - **Critères fermés :** F13-AC15, F13-AC16, F13-AC27 (reprise plus bas) ; les décisions des 16 et
      17 octobre 2026 de F13.5 (bouton double dans les deux vues, orientation, dix
      ensembles trois par trois, ajout à la fin du plan sans scène ni élève,
      « Annuler » ; six chapitres livrés un par clic à la fin de la partie ;
      « Proposer un résumé » comme une proposition) ; F02-AC08 pour des parties
      ajoutées par l'IA ; les aides éteintes (boutons simples, aucun ✦) ; ce qui
      part, sans texte d'élève, prénom ni adulte.
    - **Critères qui attendent :** la qualité réelle des parties, des chapitres et
      des résumés, au jugement du lot 9 (l'essai V17 les a déjà jugés tenus par la
      Préparation et le plan, sans doublon).
    - **Précisions prises en construisant, confirmées par le porteur le 18 octobre
      2026 :** l'orientation des idées de parties est celle de l'étape Grandes étapes,
      gardée avec le projet, la même dans les deux vues (elle oriente aussi les
      questions et les idées de l'étape) ; celle des chapitres est propre à chaque
      partie et ne dure que le temps de la page, comme celle des idées de choix,
      dans l'espace de l'IA de la carte (reprise du 18 octobre, plus bas) ; un
      chapitre de l'IA s'ajoute aussitôt, sans aperçu (décision de
      F13.5), et son résumé se lit par « Voir le résumé » ; la réserve des chapitres
      est jetée quand la partie change sans l'IA ou que son orientation change ;
      une partie déjà dans le plan, ou déjà montrée, et un chapitre déjà dans la
      partie ne sont pas reproposés ; « Annuler » met les parties ou le chapitre
      ajoutés à la corbeille, faute de suppression définitive sans migration (règle
      du lot 4) ; si une partie ne se crée pas, celles déjà créées vont à la
      corbeille et rien n'est annoncé comme ajouté ; une retouche coche l'ensemble ;
      le panneau refermé garde ses ensembles tant que la page reste ouverte ; en
      projection, le panneau demande dès l'ouverture, sans orientation ; partent la
      Préparation (univers, personnages, enjeu), le plan avec les résumés, et pour
      un résumé les titres et consignes des scènes du chapitre (soixante au plus),
      jamais leur texte ; une proposition de résumé identique au résumé en place se
      dit (« L'IA n'a rien à changer à ce résumé. ») ; le bouton principal de
      « Parties et chapitres » prend la forme du bouton double (pastille).
    - **Écrans critiqués** en deux lectures séparées sur les captures 872 à 887 :
      28/40 (informée) et 26/40 (indépendante), corrigés aussitôt (voir le design).
    - **Dépense :** aucun appel réel (consignes au modèle de l'essai V17, qui a jugé
      ces trois aides ; réponses simulées pour les écrans) ; dépense de l'étape,
      environ 1,25 dollar (1,1 €).
    - **Tests automatiques :** 8 contre la base, 6 parcours.
    - **Suite complète des parcours avant le commit :** 353 sur 354 ; le parcours
      de F04-AC29 (objet ajouté depuis la scène, étape 3) a trouvé le texte frappé
      après l'objet au lieu d'avant, un curseur mal posé dans l'éditeur, que ce lot
      ne touche pas ; il passe seul.
  - **Reprise du 18 octobre 2026, sur le retour du porteur** (« pas satisfait de la
    façon de faire » pour ajouter un chapitre) : la bande ✦ passe au pied de la carte
    « Ajouter un chapitre » ; un clic l'étend à toute la carte, avec « Orienter l'IA »,
    une croix, et le ✦ devenu « Proposer un chapitre », à sa place. Amélioration
    prise en plus de son idée : tant que l'espace reste ouvert, chaque clic ajoute un
    chapitre, et la croix le referme en gardant l'orientation ; le cadre ouvert sous
    la partie et le lien « Orienter l'IA pour cette partie » disparaissent. Chaque
    ouverture demande donc deux clics pour le premier chapitre, puis un par chapitre.
    Sans migration ; parcours des chapitres repris (6 parcours du lot).
    Suite complète des parcours avant le commit : 354 sur 354.
  - **Chapitres proposés avant d'être ajoutés, décidé par le porteur le 18 octobre
    2026** (F13.5 révisé, F13-AC27) : un chapitre ajouté d'office l'obligeait à le
    supprimer et encombrait la corbeille. L'espace de l'IA de la carte montre
    désormais les six chapitres de la demande un à un (‹ 2 / 6 ›), titre et résumé
    modifiables ; « Ajouter ce chapitre » crée celui qu'on voit et passe au suivant ;
    « D'autres idées » et « Orienter l'IA » en liens discrets ; « Annuler » met le
    chapitre à la corbeille et rend sa proposition à la série. Recommandé et retenu :
    six plutôt que trois, sans cases à cocher, dans la carte plutôt qu'en fausse carte
    de chapitre ou dans le panneau des parties. Sans migration. Décidé le même jour,
    pour le lot 8 (F10.1) : une image créée d'office, une seule, pour une partie ou un
    chapitre ajouté depuis l'IA, avec un réglage allumé par défaut dans « Mon
    compte » et une mention discrète là où l'on ajoute. Critère fermé : F13-AC27.
    Précisions : un titre vidé empêche l'ajout ; une proposition dont le
    titre est déjà dans la partie ne se montre plus ; « D'autres idées » remplace la
    série entière ; le message ne porte plus « Voir le résumé », le résumé se lisant
    avant l'ajout. Confirmées par le porteur le même jour. Retouche du même jour, sur
    sa remarque : la carte ouverte garde une hauteur fixe, pour que les flèches ne
    bougent pas d'une proposition à l'autre ; un long résumé défile dans son champ.
    Et, en changeant de proposition, le résumé repart de son début. Décidé aussi le
    même jour : la suite complète des parcours et le commit ne se font plus qu'une
    fois, à la clôture d'un lot ; pendant les reprises, seuls les tests du lot.
    Suite complète des parcours à la clôture : 354 sur 354.
  - **Lot 7 — personnages et objets : construit le 18 octobre 2026,** en local, sur
    instruction du porteur, dans une nouvelle conversation. Dans l'étape Personnages,
    sous « Nous retenons », « Personnages de l'histoire » : une fiche par personnage
    (portrait en 2:3 ou sa place en pointillé, nom, tampon « héros », autres noms,
    description), qui ouvre son panneau (nom, autres noms, interrupteur « Héros »,
    description, puis « Pour les images » : fiche visuelle, « ✦ Préciser pour les
    images », portrait de référence) ; « Ajouter un personnage │ ✦ », dont la partie ✦
    repère les personnages d'après le texte retenu et les idées retenues, proposés
    cochés, retouchables, ajoutés par « Ajouter 2 personnages ». Plusieurs héros, sans
    limite : « 2 héros : le lecteur choisit le sien au début du livre. ». La relance
    « Un seul héros, ou plusieurs au choix du lecteur ? », en récit à choix. Les objets
    de « Le jeu » s'ouvrent dans le même panneau (nom, description, fiche, image de
    référence). Le style d'illustration et « Héros absent des images » dans les
    réglages du projet. `/personnage` dans l'éditeur, pour l'adulte et l'élève. Les
    personnages partent dans le contexte des aides et parmi les noms propres de la
    correction. Première création d'images de l'application : `demanderDesImages`
    (plafonds du jour et du mois, journal), GPT Image 2.5 Flare. Adresses `/ia/personnages`
    et `/images/proposition/{projet}/{image}`. Migration
    `20261018110000_personnages.sql`, base locale seulement : la table `personnages`
    (l'adulte seul), `objets.fiche` et `objets.image_id`, `projets.style_images`,
    `style_autre` et `heros_absent` (allumé), `jeu_de_la_scene` qui rend aussi les noms
    des personnages au poste.
    - **Critères fermés :** F10-AC38 à AC45 (ajoutés au lot, voir F10.2) ; F10-AC37 pour
      les portraits et les images d'objet (normale sous « Automatique ») et pour la
      qualité demandée selon l'usage ; F10-AC12 pour le réglage par défaut d'un nouveau
      projet ; F10-AC09 pour le style repris par les portraits ; les décisions des 17 et
      18 octobre 2026 de F10.2 pour les personnages, plusieurs héros, la fiche visuelle,
      le portrait de référence, les objets ; F02 pour la relance des héros ; le plafond
      des images (vingt par jour, chaque image d'une création comptée) ; les aides
      éteintes.
    - **Critères qui attendent :** F10-AC07, AC08, AC10, AC11 et le reste de AC09 et AC12
      (prompts et images de scène), au lot 8 ; la qualité réelle du repérage et des
      fiches, au jugement du lot 9.
    - **Précisions prises en construisant, confirmées par le porteur le 18 octobre
      2026 (« ok pour tes recos »), le portrait seulement avec une fiche et les deux
      minutes des images compris ; ne plus les lui soumettre :** les
      personnages repérés arrivent cochés (ils viennent de ce que la classe a retenu),
      à décocher, contrairement aux idées de choix ; une carte déjà là, sous son nom ou
      un autre nom, n'est pas reproposée ; « tu » n'est jamais une carte ; un
      personnage ajouté à la main s'ouvre aussitôt dans son panneau, et le premier est
      marqué héros ; les autres noms s'écrivent sur une ligne, séparés par des virgules,
      cinq au plus ; supprimer une carte la retire aussitôt, avec « Annuler », son
      portrait restant parmi les images du projet ; **le portrait ne se crée qu'avec une
      fiche visuelle écrite** (le bouton reste éteint et le dit), décidé après la
      critique ; l'image gardée passe par le même chemin qu'une image importée (réduite
      à 2 600 points et vignette), les propositions écartées ou laissées sont effacées,
      et celles d'une page fermée s'effacent passé un jour, à la création suivante ;
      portrait en hauteur (1024 × 1536), image d'objet carrée (1024 × 1024), sur fond uni
      très clair, en pied ; pour un héros quand « Héros absent » est allumé, le panneau
      dit « Le héros n'est pas dessiné dans les images de scène (Réglages du projet). »,
      sans empêcher son portrait (utile au choix du héros, ou si le réglage change) ;
      la qualité « normale » est *medium* chez OpenAI, « haute » *high*, et la phrase de
      « Mon compte » dit désormais « Une image haute coûte environ quatre fois plus. » ;
      une création d'images attend **deux minutes** avant d'abandonner, au lieu des
      soixante secondes des aides de texte (`PLAFONDS.secondesImage`), mesure de
      prudence pour la haute qualité et les créations par deux ; en projection, les
      cartes se voient sans s'ouvrir ; `/personnage` montre les autres noms en retrait
      sous leur personnage, et n'a pas de bouton dans la barre d'outils (« / »
      seulement) ; les objets, ouverts jusque-là sur place par « Modifier », s'ouvrent
      désormais dans le panneau, comme un personnage.
    - **Écrans critiqués** en deux lectures séparées sur les captures 890 à 907 : 27/40
      (informée) et 26/40 (indépendante), corrigés aussitôt (voir le design).
    - **Dépense :** un vrai appel d'image, un portrait de Lou en qualité normale, pour
      juger la qualité : 10,9 s, 182 jetons de texte et 343 d'image, 0,011 dollar ;
      portrait fidèle à la fiche (ciré moutarde, pull marine, bottes vertes, lanterne de
      cuivre), en pied sur fond uni, dans le style « Illustration 2D lumineuse ». Aucun
      appel de texte réel (consignes au modèle de l'essai V17, qui a jugé le repérage et
      la fiche visuelle). Dépense de l'étape, environ 1,26 dollar (1,1 €).
    - **Tests automatiques :** 9 unitaires, 14 contre la base (dont F10-AC44 dans la
      correction), 8 parcours. Trois parcours anciens comptaient les commandes « / » et
      reçoivent « Personnage » ; celui de « Le jeu » renomme l'objet dans le panneau ;
      celui des objets du poste attend aussi la liste des personnages. Un parcours du lot
      a trouvé un vrai défaut, corrigé : un clic sur « Créer son image » juste après la
      fiche tapée partait avant que la fiche soit enregistrée (l'envoi lancé à la sortie
      du champ était encore en route) ; `partir()` de `useEnregistrement` attend
      désormais aussi les envois déjà partis, ce qui vaut pour toutes les aides.
    - **Suite complète des parcours avant le commit :** 358 sur 362 ; trois parcours
      anciens comptaient encore les commandes « / » ou les relances de Personnages
      (« Personnage » et la relance des héros en plus), repris ; le quatrième (la formule
      surlignée au clavier, étape 3) passe seul, comme les fichiers des choix, du jeu et
      de la Préparation rejoués entiers (66 sur 66).
  - **Reprise décidée par le porteur le 18 octobre 2026, après son essai du lot 7, et
    construite le même jour sur son instruction** (F10.2, F10-AC46, AC47) : un onglet par
    héros dans l'étape Personnages, chacun avec ses questions, ses idées et son « Nous
    retenons », qui est sa description ; les autres personnages en liste simple, dans le
    dernier onglet ; « tu » et « toi » refusés comme autres noms. Adresse
    `…/preparation?etape=personnages&heros={héros|autres}`, et en projection
    `/atelier/{projet}/personnages?heros=…`. Migration
    `20261018120000_heros_par_onglet.sql`, base locale seulement : `questions.personnage_id`
    et `pistes.personnage_id` (le personnage du même projet, supprimés avec lui), la
    description d'une carte portée à 6 000 signes ; pour les projets existants, le texte
    retenu commun et les idées de l'étape vont au héros que ce texte nomme en premier, sinon
    au premier héros, et une carte « Le héros » est créée pour qui n'en avait pas.
    - **Critères fermés :** F10-AC46, F10-AC47 ; F10-AC38 rejoué dans « Autres
      personnages » ; F02-AC18 (la relance des héros dans le premier onglet).
    - **Précisions prises en construisant :** le texte commun va au héros que ce texte nomme
      en premier (José était la première carte du projet du porteur, le texte parlait de
      Lou) ; sans carte, l'onglet s'appelle « Le héros », sa carte se crée au premier mot
      écrit (texte retenu, idée ou question) et reçoit le texte commun et les idées d'avant,
      et « Donner un nom au héros » la crée et l'ouvre ; « + Un autre héros » n'apparaît
      qu'une fois le premier héros créé, demande un nom sur place et ouvre son onglet ; le
      panneau d'un héros n'a plus de champ « Description » (c'est son « Nous retenons ») ;
      une carte ajoutée dans « Autres personnages » n'est pas un héros, et un personnage
      marqué héros dans son panneau prend son onglet ; supprimer un héros emporte ses
      questions et ses idées, que « Annuler » rend ; l'orientation de l'IA reste celle de
      l'étape, commune aux onglets ; la carte du héros, sous « Nous retenons », dit « Fiche
      visuelle écrite · portrait gardé » ou ce qui manque ; les relances gardent « il »
      (« Quel âge a-t-il ? ») pour une héroïne, à reprendre sur un mot du porteur.
    - **Écrans critiqués** en deux lectures séparées sur les captures 890 à 904 refaites :
      27/40 et 27/40, corrigés aussitôt (voir le design).
    - **Retouches demandées par le porteur le même jour, après son essai, construites :**
      moins d'espace entre les onglets et la question ; la question d'un onglet tient sur une
      ligne (« Qui est José ? », « Qui est notre héros ? » sans nom ; recommandé et retenu :
      le prénom plutôt que « Qui est le héros ? », pour dire lequel) ; les relances nomment le
      héros, sans pronom (« Quel âge a Mina, et que sait faire ce héros ? », « Qu'est-ce qui
      fait peur à Mina ? », « Qui va aider Mina, qui va lui barrer la route ? ») ; la fiche
      visuelle s'intitule « À quoi ressemble José ? », un ✦ à sa droite l'écrit ou la
      précise, sans ligne d'aide ni grand bouton ; « Son portrait » : la place du portrait
      (silhouette en pointillé) et, à sa droite, « ✦ Créer son portrait », éteint sans
      apparence avec « Décrivez d'abord son apparence. » ; « Projeter » met l'écran en plein
      écran, « Quitter la projection » en sort, un bouton « Plein écran » le propose si l'on
      arrive autrement ; en projection, la carte du héros s'ouvre (apparence et portrait,
      pour que les élèves participent), sans « Supprimer » ; une poubelle discrète à côté
      de la carte du héros (« Supprimer José et son onglet », avec « Annuler ») ; un
      personnage qui devient héros, ou ne l'est plus, ouvre l'onglet où il va ; « 3 héros :
      le lecteur choisit le sien… » passe dans une bulle « i » au bout des onglets.
    - **Suite complète des parcours avant le commit de clôture :** 364 sur 364 ; 337 tests
      contre la base, 335 unitaires.
    - **Seconde série de retouches, demandée par le porteur le même jour :** la poubelle
      du héros à droite de « Qui est José ? » ; en projection, la page prend toute la
      hauteur de l'écran, la carte de chaque personnage s'ouvre (autres personnages
      compris, ajout et repérage aussi), et l'on peut supprimer, comme hors projection ;
      sortir du plein écran par Échap quitte la projection, sauf si un panneau ou une
      image agrandie est ouvert (le navigateur garde Échap pour le plein écran : il
      referme alors le plein écran, et « Plein écran » le propose de nouveau) ; un clic
      sur le portrait gardé ou sur une proposition l'agrandit ; plusieurs héros ne
      supposent plus le choix du lecteur (bulle retirée, relance « Un seul héros, ou
      plusieurs ? », phrase retirée de ce que reçoivent les aides) ; « Pour l'IA, notre
      façon d'écrire », une ligne dans les réglages du projet, part avec toutes les aides
      (F13-AC28) ; les formules « rendez-vous au 12 » et « allez au 12 », avec « Si vous
      voulez… » (F05-AC58). Migration `20261018130000_ecriture_et_renvois.sql`, base
      locale seulement : `projets.consigne_ecriture` (300 signes), et les deux formules
      admises par `preparations.formule_renvoi`. Tests : 2 unitaires, parcours du lot
      repris (projection, agrandissement, réglage de l'écriture). Suite complète des parcours avant le commit
      de clôture : 364 sur 364 ; 337 contre la base, 337 unitaires.
    - **Tests automatiques :** 2 unitaires, 3 contre la base, 9 parcours (F10-AC46, AC47 et
      ceux du lot repris) ; deux parcours de la Préparation lisent désormais le texte
      retenu des personnages dans la carte du héros.
  - **Lot 8 — images créées : construit le 18 octobre 2026, et terminé le 19 octobre,** en local, sur instruction
    du porteur, dans une nouvelle conversation. « ✦ Créer une image d'après le résumé » dans
    « Choisir une image » du projet, d'une partie et d'un chapitre : une ou deux propositions,
    celle gardée devient l'image de l'élément, parmi les images du projet. L'image d'une scène,
    depuis « Image » de la copie (« Importer une image », puis « ✦ Créer une image ») : le
    panneau « Créer une image » à droite du texte, « Ce que montre l'image » (l'idée de l'élève
    s'il en a écrit une), quatre cadres dessinés, les badges des personnages et objets nommés,
    retirés d'un clic, ajoutés par « + », « ✦ Proposer la description », puis « ✦ Créer l'image »,
    faite avec les portraits des badges en référence, posée au curseur, ou « Copier le prompt ».
    Aides éteintes : « Préparer le prompt d'une image », le prompt seul. « Mon idée d'image »
    côté élève, repliée, sans aucune commande d'IA. « Le prompt de l'image de face » dans « La
    couverture, chez l'imprimeur ». L'image créée d'office pour une partie ou un chapitre ajouté
    depuis une proposition de l'IA, son signe d'attente sur la carte, le réglage « Créer l'image
    des parties et chapitres ajoutés par l'IA » dans « Mon compte » (allumé), la mention « ✦ Image
    créée à l'ajout · Régler ». Adresse `/ia/images`. Migrations, base locale seulement :
    `20261018140000_images_creees.sql` (`scenes.idee_image` que le poste lit et écrit par
    `eleve_noter_idee_image` avec les droits du texte, `scenes.description_image` pour l'adulte,
    `projets.idee_couverture` et `description_couverture`, `commencer_appel_ia` remplacée pour une
    demande à la fois par sorte) et `20261018150000_idee_et_description_de_l_image.sql` (l'écriture
    de ces deux colonnes de scène pour l'adulte, oubliée par la première).
    - **Point de règle annoncé au début du lot, avec sa recommandation, confirmé par le porteur le
      18 octobre 2026 (« ok pour tes recos ») :** une demande à la fois **par sorte** (F13) : un texte
      et une image peuvent attendre ensemble, jamais deux images ; sinon l'image d'office d'un
      chapitre ajouté retenait 10 à 20 s le clic suivant sur « Proposer un chapitre ».
    - **Critères fermés :** F10-AC07, AC08, AC09, AC10, AC11, AC12 (pour les prompts et images de
      scène), F10-AC37 (la pleine page en haute qualité, le repérage et les autres cadrages en normale), F10-AC48 à AC52 (ajoutés au
      lot) ; F11.4 pour le prompt de couverture ; les aides éteintes (pas de ✦, le prompt se copie,
      pas d'image d'office) ; ce qui part (le résumé, la scène, l'idée, les fiches et portraits des
      badges, le style, jamais un prénom d'élève).
    - **Critères qui attendent :** la qualité réelle des descriptions et des images, au jugement du
      lot 9 (un seul vrai appel d'image ici, voir plus bas).
    - **Précisions prises en construisant, confirmées par le porteur le 18 octobre 2026, le
      renommage « Lu à voix haute » compris ; ne plus les lui soumettre :** l'image de repérage se
      crée sans modèle de texte, d'après le résumé (un lieu et son ambiance, sans personnage au
      premier plan) : moins cher et plus rapide ; sans résumé, le bouton est éteint et le dit
      (partie : un résumé d'un de ses chapitres ; projet : l'univers ou l'enjeu) ; « Ce que montre
      l'image » est un seul champ, que la description proposée remplace, l'idée restant gardée
      (« Revenir à l'idée de départ »), décidé après la critique ; le prompt part de la
      description, sinon de l'idée, et sans l'une ni l'autre « Créer l'image » et « Copier le
      prompt » sont éteints avec leur raison ; un nom d'objet compte sans son article (« sa lanterne
      de cuivre » nomme « la lanterne de cuivre ») ; un héros absent des images n'a jamais de badge,
      ni d'office, ni par « + », et la ligne qui le rappelle le nomme (« Lou n'est pas dessiné : au
      plus des mains ») ; au plus quatre images de référence jointes ; l'image gardée se pose en
      « Pleine page » au cadrage pleine page, en pleine largeur aux autres, avec l'idée pour texte
      lu à voix haute ; le texte lu à voix haute d'une image s'appelle désormais « Lu à voix haute »,
      pour ne pas porter le même nom que le champ de création (F10, étape 3) ; la création d'une
      image ne se referme pas quand on se remet à écrire, pour ne pas perdre une image en route ;
      l'idée et la dernière description restent avec la scène (et avec le projet pour la
      couverture) ; l'élève écrit son idée sur une scène qu'il peut écrire, avec les droits du
      texte, la lit seulement sinon, et ses camarades d'autres chapitres ne la voient pas ;
      l'image d'office : une par partie, d'après le résumé de son premier chapitre, la partie
      seule (son premier chapitre garde son visuel) ; les éléments passent l'un après l'autre côté
      serveur, même si la page se ferme ; une image choisie entre-temps n'est pas remplacée ; elle
      s'inscrit parmi les images du projet sans réduction, l'image et sa vignette étant le même JPEG
      (pas de bibliothèque d'images côté serveur) ; « Régler » referme le panneau des idées de
      parties et ouvre « Mon compte » sur le réglage ; le prompt de couverture est au format A5.
    - **Écrans critiqués** en deux lectures séparées sur les captures 910 à 932 : 25/40 (informée)
      et 25/40 (indépendante), corrigés aussitôt (voir le design).
    - **Dépense :** un vrai appel d'image, une scène 3:2 en qualité normale avec le portrait de Lou
      en référence : 11,7 s, 290 jetons de texte, 1 536 d'image en entrée, 343 en sortie, 0,024 dollar ;
      portrait tenu (ciré moutarde, pull marine, bottes, lanterne de cuivre), le style « Illustration
      2D lumineuse » aussi ; une barque à moteur, que la description n'excluait pas. Le second appel
      autorisé n'a pas servi. Dépense de l'étape, environ 1,28 dollar (1,1 €) sur 100 €.
    - **Tests automatiques :** 13 unitaires, 13 contre la base, 9 parcours ; parcours voisins
      repassés (plan, préparation, images, personnages, aides : 49 sur 49) ; le parcours des images de
      scène lit « Lu à voix haute ».
    - **Retouches demandées par le porteur le même jour, en essayant le lot (construites, tests
      pas encore relancés à sa demande) :** dans les réglages d'un chapitre, le résumé passe avant
      l'image, qui se crée d'après lui (le résumé tapé s'enregistre avant d'ouvrir « Choisir une
      image ») ; les résumés que l'IA propose décrivent le lieu et son ambiance, une ou deux phrases,
      quarante mots au plus, sans intrigue (consignes de « resume », « parties » et « chapitres »,
      réponses simulées refaites ; F13.5) ; la ligne sous le champ et le titre côté élève (« Où se
      passe ce chapitre ») suivent ; une image proposée par l'IA (« Choisir une image », « Créer une
      image ») et l'image choisie d'un projet, d'une partie ou d'un chapitre (dans ses réglages)
      s'agrandissent d'un clic, comme un portrait (`composants/Agrandissable.tsx`, sorti de la
      Préparation) ; « Entrer dans le chapitre » et « Fermer » au bas des réglages d'un chapitre ; la
      carte d'un chapitre a ouvert ses réglages le 18 octobre, puis, le 19, à la demande du porteur,
      elle ouvre de nouveau le chapitre, l'action la plus fréquente (F03-AC21) ; le ✦ du résumé d'un
      chapitre devient un petit bouton rond au niveau du libellé, le résumé proposé prend place dans
      le champ avec « Annuler », trois points battent pendant la demande ; le 19, à sa demande, le
      champ « Lu à voix haute » quitte les réglages d'une image en bloc (une image créée le reçoit de
      son idée), celui d'une image sur la ligne devenant « Nom du symbole » (« [lune] » à la copie) ; dans les réglages du projet, « Style des images » devient une grille de cartes,
      une image d'exemple par style, le même sujet partout (un ponton au bord d'un lac, une barque,
      une lanterne, le matin), « Autre, à décrire » en carte au crayon ; les images, carrées, sont
      dans `public/illustrations/styles/{style}.jpg` (`exempleDuStyle`, `SUJET_DES_EXEMPLES`) ; une
      image manquante laisse sa place vide. Les six exemples sont créés le même jour à sa demande
      par GPT Image 2.5 Flare, carrés, en qualité normale, réduits à 360 points : six appels, 11 à
      14 s chacun, 0,082 dollar ; dépense de l'étape, environ 1,36 dollar (1,2 €).
    - **On demande, puis on continue son chemin, décidé par le porteur le même jour sur
      recommandation (F10.1, F13) :** une image demandée se crée côté serveur après la réponse
      (`after` de Next.js), suivie par une table `demandes_d_images` (migration
      `20261018160000_images_en_route.sql`, base locale seulement : ce qui reçoit l'image, le bloc
      où la poser pour une scène, l'état, les propositions, l'image posée, l'image ou le visuel de
      l'élément au moment de la demande ; une seule en route par élément ; `commencer_appel_ia` ne
      retient plus que les textes). Le repérage se pose d'office (la seconde proposition attend en
      tête de « Choisir une image ») ; l'image d'une scène attend avec la scène, « La poser » au-dessus
      de la copie ; une image choisie entre-temps n'est pas remplacée. Les cartes portent le signe
      d'attente d'après la base (`SuiviDesImages`, sur chaque onglet du projet et la page d'un
      chapitre, qui relit la page à l'arrivée). Précision : les propositions d'une demande prête ne
      s'effacent plus passé un jour. Le portrait d'un personnage reste comme au lot 7, le panneau
      ouvert. Dans l'en-tête du projet, le menu à trois points, qui n'avait que « Réglages du projet »,
      devient un bouton « Réglages » visible (remarque du porteur : des réglages comme ceux de l'IA
      s'oubliaient). Tests réécrits, pas encore relancés, à sa demande.
    - **Télécharger une image, demandé par le porteur le même jour :** « Télécharger » sous « Choisir une
      image » dans les réglages du projet, d'une partie et d'un chapitre quand une image est choisie
      (« Image de La lisière.jpg »), et dans toute image agrandie d'un clic (propositions, portraits,
      image choisie).
    - **Le style « Illustration 2D lumineuse » réécrit, décidé par le porteur le même jour :** les images
      créées étaient pastel et délavées à côté des visuels de l'application (la consigne demandait des
      « aplats de couleurs claires, peu de détails », et le résumé brumeux assombrissait l'ensemble).
      Nouvelle description : dessin animé contemporain en plein jour, ciel bleu, couleurs vives et
      saturées, ombrages doux, profondeur, les couleurs restant vives même dans la brume
      (`STYLES_DES_IMAGES.lumineuse`). Révisé le 27 octobre 2026 à sa demande : plus de « plein jour »
      ni de ciel bleu dans aucun style (aquarelle, photo et volume compris), l'heure et la lumière venant
      de la scène (F10.2). Jugé sur deux essais réels avec les résumés de ses chapitres
      « La rive marécageuse » et « La forêt de champignons géants » (0,023 dollar), puis l'exemple du
      style refait (0,014 dollar) ; les images déjà créées ne changent pas. Dépense de l'étape, environ
      1,40 dollar (1,2 €).
    - **Styles, demandé par le porteur le même jour :** chaque exemple se voit en grand par une loupe
      sur sa carte, sans choisir le style (`exempleDuStyle(style, true)`, images de 900 points ; l'image
      agrandie s'ouvre désormais dans le corps de la page, pour qu'un clic dedans ne coche pas
      l'étiquette) ; « Gouache d'album jeunesse », devenue trop proche de l'illustration 2D réécrite,
      laisse sa place à « Photo réaliste » (migration `20261018170000_style_photo.sql`, base locale
      seulement : un projet en gouache revient au style de l'application, la contrainte admet `photo`) ;
      son exemple créé (0,014 dollar). Dépense de l'étape, environ 1,41 dollar. Puis, à sa demande,
      « Papier découpé », dont l'exemple ressemblait à l'illustration 2D, laisse sa place à « Dessin
      animé en volume », décrit par sa technique, sans nom de studio (migration
      `20261018180000_style_volume.sql`, base locale seulement) ; trois styles candidats essayés pour
      les deux places libres de la grille (bande dessinée à la ligne claire, pâte à modeler, pixel art),
      quatre exemples, 0,055 dollar. Dépense de l'étape, environ 1,47 dollar. Retenus par lui : la bande
      dessinée à la ligne claire et le pixel art (migration `20261018190000_styles_bd_pixel.sql`, base
      locale seulement) ; la pâte à modeler, trop proche du dessin animé en volume, est écartée. La
      grille des styles fait trois lignes de trois, « Autre » compris.
    - **Le cadre « Détourée », décidé par le porteur le même jour sur recommandation :** un cinquième
      cadre dans « Créer une image » d'une scène (dessiné en damier), pour le sujet seul, simplifié,
      sans décor, sur fond transparent : l'image se crée en PNG (`background: "transparent"`), garde sa
      transparence quand elle est gardée (comme une image importée dans une scène, F10-AC31) et se pose
      en petite largeur ; les propositions se montrent sur un damier. Plutôt qu'un style du projet, le
      fond transparent valant pour tous les styles. Deux vrais appels (une lanterne de cuivre, 0,029
      dollar) : PNG à canal alpha, fond bien transparent ; le premier faisait tenir la lanterne par
      deux mains, d'où la ligne « Le sujet seul, sans main ni personnage autour » et « au plus ses
      mains… et seulement si la scène montre son geste » pour le héros absent. Migration
      `20261018200000_cadrage_detouree.sql`, base locale seulement (le cadrage d'une demande). Dépense
      de l'étape, environ 1,50 dollar (1,3 €).
    - **Quitter vaut accord, décidé par le porteur le même jour :** l'image prête d'une scène se pose
      d'elle-même dans le texte, par la copie de l'adulte, dès que le panneau « Créer une image » est
      fermé (à son retour sur la scène s'il l'a quittée), après le bloc d'alors ; une seconde
      proposition attend, « La voir », et « Mettre celle-ci à la place » remplace l'image posée
      (`noterLaPremierePosee`, `poserLaPremiere`, props `aPoser`, `onPosee`, `onCreationDImage` de la
      copie). Essayé en local avec un vrai appel (une image carrée, environ 1,1 centime) sur la scène
      S097 de l'histoire d'essai, panneau refermé pendant la création : l'image s'est posée et
      enregistrée seule.
    - **Panneau « Créer une image » repris sur ses remarques, le même jour :** « Détourée » devient une
      case à cocher sous les cadres (le sujet seul sur fond transparent, à tout cadrage ; migration
      `20261018210000_image_detouree.sql`, base locale seulement : la demande la retient à part) ; le ✦,
      rond et sans mot, au niveau de « Ce que montre l'image », qui remplace « Proposer la
      description » ; pendant la demande, le ✦ scintille et trois points battent dans le champ, au lieu
      de la ligne « L'IA décrit l'image… » ; « Copier le prompt » devient le petit signe « copier » au
      coin du champ, qui passe à la coche une fois copié ; « proposée · modifiable » retiré ; les cadres
      alignés (dessin dans une hauteur fixe, nom sur une ligne) ; au-dessus de la copie, « Image en
      création… ». Le prompt de couverture prend les mêmes formes.
    - **Le style par défaut rapproché des visuels de l'application, demandé par le porteur le 19 octobre :**
      les images restaient plus détaillées et plus « peintes » que ses visuels par défaut. Comparaison
      sur deux scènes (une rive, un moulin), quatre appels, 0,061 dollar : (A) la consigne réécrite —
      formes simples et arrondies, contours nets, grands aplats vifs à dégradés doux, peu de détails,
      feuillages en grandes masses, ciel bleu franc à gros nuages blancs, couleurs claires même dans la
      brume ou au crépuscule, sans texture ni rendu de peinture détaillée ; (B) la même, avec un de ses
      visuels joint comme référence de style. A se rapproche nettement de ses visuels ; B à peine plus,
      pour environ 0,8 centime de plus par image : A est retenu (`STYLES_DES_IMAGES.lumineuse`), B reste
      possible à sa demande. Exemple du style refait (0,014 dollar). Dans la copie, « Télécharger » à
      côté de « Remplacer l'image » dans les réglages d'une image en bloc, et le signe de
      téléchargement en haut à droite de toute image agrandie. Dépense de l'étape, environ 1,58 dollar
      (1,4 €) sur 100 €.
    - **Mise en ligne de l'étape 8, demandée par le porteur le 19 octobre 2026, à la clôture du lot 8,
      pour l'essayer :** suite complète passée (374 parcours ; dix tests accordés aux écrans du lot :
      « Réglages » exact, le bouton des réglages du projet portant aussi ce mot, résumés de lieux,
      idée d'image repliée), vraie base sauvegardée (`sauvegardes/2026-10-19-08-26`), les treize
      migrations de l'étape (`aides_ia` à `image_detouree`) appliquées et la vérification passée — ne
      plus les modifier. Le `git push` de `main`, refusé à Claude par le contrôle des permissions, est
      lancé par lui le même jour : en ligne jusqu'à `837bb84` ; les aides demandent `ANTHROPIC_API_KEY` et `OPENAI_API_KEY` dans
      l'environnement de Vercel, qu'il y met lui-même.
  - **Lot 9 — essai de bout en bout : construit le 19 octobre 2026,** en local, sur instruction
    du porteur ; une migration à la reprise du même jour (`portraits_en_route`, base locale
    seulement). Décidé par lui au début du lot : le jugement final ne se fait
    pas sur des textes de sa classe, mais sur des textes d'élèves fictifs que Claude invente
    (« débrouille-toi »), et le budget de l'étape passe de 100 € à 10 €,
    prévenu avant 5 €.
    - **Parcours de bout en bout** (`tests/parcours/aides-de-bout-en-bout.spec.ts`, réponse
      simulée) : avec les aides, de la Préparation au prompt de couverture (idée retenue et
      texte rédigé, chapitre proposé et son image d'office, consigne formulée, Alice qui écrit
      et note son idée d'image, correction au degré 1, reprise avec des pistes, titre, idée de
      choix ajoutée, image de la scène d'après l'idée d'Alice) ; sans les aides, éteintes dans
      « Mon compte », le même trajet à la main, sans un signe de l'IA ni une ligne au journal ;
      fournisseur en panne, puis clés absentes : la phrase, rien ne change, la scène s'écrit.
    - **Clés absentes, signalé au début du lot et construit :** sans la clé du fournisseur,
      une aide répond « Les aides IA ne sont pas installées sur ce site. Tout le reste
      fonctionne. » avant tout appel, sans rien noter au journal ni compter dans les plafonds
      (`clePosee` dans `serveur/ia/demander.ts`, refus `absentes`). Avant, chaque ✦ échouait
      en « L'aide n'a pas répondu » et comptait dans le plafond du jour. Pour les parcours,
      `/ia/simulation` change le mode simulé du serveur d'essai le temps d'un test (`echec`,
      `sans-cle`) ; l'adresse n'existe que si `IA_SIMULEE` est posée, donc jamais chez Vercel.
    - **Captures :** `npm run captures -- etape8` refait les dix séries (lots 1 à 9, 801 à
      960), deux scripts accordés aux écrans repris depuis (résumé proposé, page de jugement,
      qui ne note plus rien : noter écrivait dans `essais-ia/jugements.json`, les notes du
      porteur). Relues à 1366 et à 390 : aucune erreur, image cassée ni texte anglais ; les
      écrans perfectibles sont listés plus bas.
    - **Jugement final (V17), sur une classe fictive :** « La ville aux horloges arrêtées »
      (`scripts/essai-ia/classe.ts`), histoire, personnages et sept textes d'élèves neufs, du
      CE2 au CM2, rien de commun avec le jeu sur lequel les consignes ont été réglées ;
      25 cas, chacun chez le seul modèle retenu (`npm run ia:essai -- --jeu classe`), aucun
      échec, 0,20 dollar. Analyse donnée au porteur, en bref : la correction tient ses degrés
      (le degré 1 ne touche ni à la ponctuation ni aux répétitions, un bon texte de CM2 ne
      reçoit qu'« qu'Inès », le degré 3 ponctue le dialogue et garde « Inès pense qu'il
      ment ») ; les idées de choix respectent les contraintes cachées (pas de code connu, Tic
      absent) et visent des scènes existantes à bon escient ; questions, idées, parties,
      chapitres et repérage n'inventent rien contre la préparation. Défauts vus : une fiche
      visuelle ajoute un collier à clochette au chat, que ni la description ni l'univers ne
      donnent mot pour mot (la consigne l'interdit déjà) ; une consigne de CE2 commence par
      « Tu es sur la place » puis parle d'Inès ; une piste écrit « ce que Inès » ; le degré 4
      enrichit peu ; le texte écrit par « ✦ Écrire » est d'un niveau au-dessus d'un CM2.
      Dépense de l'étape, environ 1,8 dollar (1,55 €) sur 10 €.
    - **Critères fermés :** la qualité réelle attendue des lots 2 à 8 (F13-AC05, AC17, AC18,
      AC20, AC21, les idées de choix, la Préparation, les parties, les chapitres, le repérage
      et les fiches), sur la classe fictive, au lieu des textes de la classe du porteur ; F13
      cadre commun pour les clés absentes (test contre la base `aides-ia.test.ts`, parcours).
    - **Repris le 19 octobre 2026, sur ses retours (« ok » pour les écrans perfectibles) :**
      - quatre écrans relevés sur les captures : en 390 px, le titre de la scène plus petit et
        fini par des points de suspension, les onglets et leur « i » sur une ligne, les deux
        pastilles de l'IA sur la suivante ; la colonne de droite de la copie qui suit la place
        restant dans la fenêtre (`useColonneCollee`), si bien que le pied du panneau « Idées de
        choix » reste en vue ; sur écran large, le message en bas de l'écran, où il ne couvre plus
        le titre du projet ni la carte « Chapitre proposé » (au téléphone, il reste en haut) ;
      - **doublon :** « Garder » une image de scène, panneau ouvert, la posait deux fois en ligne.
        Reproduit en local avec un serveur ralenti et la proposition servie par le cache du
        navigateur : après « Garder », la page croyait encore la demande prête, la pose d'office
        repartait et reprenait l'image dans le cache. Une proposition se réserve maintenant au
        serveur avant de se poser (`reserverLaProposition`, une seule voie l'emporte), et la page
        oublie la demande dès qu'elle change ;
      - **portrait posé d'office, demandé par lui :** le portrait d'un personnage et l'image de
        référence d'un objet suivent le repérage d'un chapitre (F10.2, F10-AC41 révisé) : la
        demande part, la première image devient la référence à son arrivée, même panneau refermé,
        la seconde attend dans le panneau. Migration `20261019100000_portraits_en_route.sql`, base
        locale seulement : `demandes_d_images.cible` accepte `personnage` et `objet`.
    - **Écran perfectible laissé :** en 390 px, l'en-tête du projet serré à côté de « Réglages »,
      antérieur à l'étape 8.
    - **Terminé le 19 octobre 2026 :** le porteur juge les aides utilisables telles quelles sur
      l'analyse de la classe fictive (« oui c'est bon »), sans reprise de la consigne de la fiche
      visuelle, clôt le lot et demande sa mise en ligne.
    - **Mis en ligne le 19 octobre 2026, à sa demande :** suite complète passée (379 parcours,
      354 tests contre la base), vraie base sauvegardée (`sauvegardes/2026-10-19-10-53`), migration
      `portraits_en_route` appliquée par lui (le contrôle des permissions l'a refusée à Claude) —
      ne plus la modifier —, code poussé jusqu'à `96cbd07`, vérification de la production passée.
- **Terminée quand :** le porteur a jugé les aides, sur l'analyse d'une classe fictive
  (décidé le 19 octobre 2026, à la place des textes de sa classe), et l'application reste
  entièrement utilisable sans elles.
- **Terminée le 19 octobre 2026,** sur le jugement du porteur ; les parcours sans les aides et
  en panne disent que l'application reste entièrement utilisable sans elles.

### Étape 9 — Ouverture à d'autres enseignants

- **Ce qu'elle permet :** l'inscription d'autres enseignants, avec une offre
  gratuite, des étoiles pour l'IA, un pass par livre et le paiement, prêts à
  ouvrir.
- **Autorisée le 19 octobre 2026,** pour elle seule, en deux temps : un
  entretien, puis la construction après validation. **Entretien fait les 19 et
  20 octobre 2026 et validé dans son ensemble le 20** (« Je valide
  l'entretien ») ; les règles sont dans
  [F14](specifications.md#f14--ouverture-offre-et-exploitation), qui fait foi,
  avec ses critères F14-AC01 à AC36. Il révise F01-AC32 (Google crée le
  compte), les plafonds de F13 (remplacés par les étoiles) et la sauvegarde à
  la main du 8 octobre 2026 (remplacée par une sauvegarde nocturne vers S3).
  Les faits relevés pour l'entretien (tarifs de Supabase, Vercel, Stripe,
  React Flow et OVH ; registres de domaines et de marques ; textes sur la
  protection des données à l'école) datent du 19 octobre 2026.
- **Décidé par le porteur, en bref** (le détail et les alternatives écartées
  sont en F14) : tout est construit en une fois, paiement compris, derrière
  un interrupteur « Paiement ouvert » éteint par défaut ; inscription libre ;
  l'outil gratuit, sauf deux limites par projet (40 scènes, 10 images du
  livre) qui ne s'appliquent qu'interrupteur allumé ; un pass par livre, payé
  une fois, et des recharges d'étoiles, par Stripe Checkout et par carte ;
  des étoiles débitées au coût réel, 30 offertes à un nouveau compte, à la
  place de tout quota ; Supabase Pro dès le premier utilisateur autre que le
  porteur (révisé le 23 octobre 2026 : l'offre gratuite tant que l'usage le
  permet) ; une sauvegarde chaque nuit vers un seau S3 du porteur ; un nom
  par langue, une seule application ; des pages publiques ; des pages
  d'administration pour le porteur ; suppression du compte, d'une classe
  passée, de la corbeille, et des comptes inactifs depuis cinq ans.
- **Domaines enregistrés par le porteur le 20 octobre 2026,** chez OVH :
  `iletaituneclasse.fr` (jusqu'en 2029), `iletaituneclasse.com` et
  `onceuponaclassroom.com` (jusqu'en 2028), avec DNSSEC et une boîte Zimbra
  gratuite par domaine. Aucune marque n'est déposée (F14, « Marque :
  attendre »).
- **Construction, autorisée par la validation de l'entretien :** en local, un
  commit par lot, rien poussé sur `main` ni appliqué à la vraie base sans sa
  demande ; une migration ne se modifie jamais ; chaque critère a son test ;
  suite complète des parcours à la clôture d'un lot. Rien ne s'achète, ne se
  réserve ni ne s'ouvre chez un fournisseur (Stripe, AWS, Supabase Pro,
  Google) sans sa demande : les réglages chez un fournisseur lui sont dictés,
  il les fait.
- **Lots, découpage validé le 20 octobre 2026 :**
  1. **Domaine et courriels :** l'application à `iletaituneclasse.com`
     (choisi par le porteur le 20 octobre 2026 à la place du `.fr`, pour les
     francophones hors de France), `iletaituneclasse.fr` et
     `onceuponaclassroom.com` en renvoi ; Amazon SES pour les courriels du compte (le
     service de Supabase n'écrit qu'à son équipe, deux fois par heure) ;
     `contact@iletaituneclasse.com` redirigé vers la boîte du porteur ; vérification de la marque
     chez Google. **Construit le 20 octobre 2026 pour sa part de code,** sans
     migration : courriels du compte en français (confirmation, mot de passe
     oublié, changement d'adresse, `app/supabase/templates/`) et mode d'emploi
     des réglages du porteur, dans l'ordre (`app/README.md`, « Étape 9,
     lot 1 ») ; la vérification de la marque chez Google attend les pages du
     lot 9.
  2. **Inscription publique,** par adresse avec confirmation et par Google
     (F14-AC01 à AC04). **Construit le 20 octobre 2026,** sans migration :
     « Créer un compte » depuis l'entrée, Google qui crée le compte, phrase
     des conditions ; le lien de confirmation s'ouvre sur tout appareil (son
     jeton est dans le lien ; « Mot de passe oublié » reste lié à
     l'ordinateur de la demande) ; une adresse déjà prise reçoit « Vous avez
     déjà un compte » par le modèle du lien magique de Supabase, sans lien de
     connexion ; entrer avant de confirmer le dit, avec « Renvoyer le
     courriel ». En local, inscription et confirmation allumées, courriels
     essayés dans Mailpit ; réglages de la vraie base dans `app/README.md`,
     « Étape 9, lot 2 ».
  3. **Étoiles :** solde, débit au coût réel, étoiles offertes après
     confirmation, solde épuisé, fin des quotas, compte du porteur sans solde
     (F14-AC05 à AC11). Migration. **Construit le 20 octobre 2026,** migration `etoiles`
     en base locale seulement : réglages de l'offre en une ligne
     (`reglages_application`), solde et mouvements datés, étoiles offertes à la
     confirmation, débit par la base à la fin d'une demande réussie, plus de
     plafond ni de demande unique ; le solde dans « Mon compte » et, sous
     10 ✦, après chaque aide ; le compte du porteur marqué par
     `npm run createur`, sans solde.
  4. **Limites gratuites et pass** (F14-AC12 à AC17), conçus avec impeccable
     et critiqués en deux lectures. Migration. **Construit le 20 octobre 2026,** migration
     `limites_et_pass` en base locale seulement : l'interrupteur, les limites
     et les prix dans `reglages_application`, la table des pass, le refus par
     la base d'une 41e scène ou d'une 11e image posée dans le livre (scènes du
     livre et pages de présentation), `donner_le_pass` qui ajoute les étoiles ;
     le dialogue du pass, ouvert d'où qu'on soit, la section « Pass du livre »
     des réglages du projet, le décompte en ambre ; écrans critiqués en deux
     lectures (26/40 et 24/40) et corrigés (`design.md`, « Étape 9
     construite »). « Restaurer » reste libre à la limite ; une image en trop
     venue d'un collage s'enregistre sans elle.
  5. **Paiement :** Stripe Checkout en mode d'essai, avis de paiement reçu une
     seule fois, facture, case de rétractation, interrupteur (F14-AC18 à
     AC21). **Construit le 20 octobre 2026,** migration `paiements` en
     base locale seulement : table des ventes (gardée si le compte disparaît),
     `enregistrer_paiement` d'un seul tenant ; l'API de Stripe appelée
     directement, sans sa bibliothèque ; un paiement s'inscrit par l'avis
     signé ou par la page de remerciement, qui relit la session (l'essai local
     n'a pas besoin d'avis) ; « Recharger » dans « Mon compte » ; un abandon
     ramène à la page d'où l'on part ; Stripe simulé dans les essais. Réglages
     chez Stripe dictés dans `app/README.md`, « Étape 9, lot 5 ».
  6. **Administration :** comptes, offrir des étoiles ou un pass, retirer un
     partage, dépense d'IA et ventes du mois (F14-AC22 à AC25) ; conçue avec
     impeccable, sans les deux lectures de critique, exception accordée par
     le porteur : elle ne sert qu'à lui. **Construit le 20 octobre 2026,** migration
     `administration` en base locale seulement (liste des comptes par la clé
     de service, partages retirés) : `/admin` (le mois, l'interrupteur
     « Paiement ouvert », ajouté pour l'essai local, un lien signalé à
     retirer, la table des comptes) et la fiche d'un compte (offrir des
     étoiles ou un pass, ses projets et partages, l'histoire de ses étoiles),
     refusées à tout autre compte comme une page inexistante ; « Administration »
     dans « Mon compte » du porteur. L'application écrit désormais ses propres
     courriels (`nodemailer`, par le SMTP de SES ; en local, Mailpit) ; sans
     serveur d'envoi, le retrait se fait et la page le dit.
  7. **Supprimer pour de bon :** compte, classe passée, corbeille, comptes
     inactifs (F14-AC26 à AC29). **Construit le 20 octobre 2026,** migration
     `supprimer_pour_de_bon` en base locale seulement : « Supprimer pour de
     bon » et « Vider la corbeille », après confirmation ; « Supprimer la
     classe » pour une classe passée (codes, inscriptions, attributions,
     tampons et lectures effacés, l'élève sans autre classe réduit à son
     prénom, la classe gardée vide tant qu'un projet s'y rattache, la page des
     auteurs figée avant) ; « Supprimer mon compte » en retapant l'adresse,
     stockage compris ; la tournée quotidienne des comptes inactifs par le cron
     de Vercel (`/taches/comptes-inactifs`, `CRON_SECRET`), l'activité comptant
     les passages notés une fois par jour, pas seulement les connexions.
  8. **Sauvegarde nocturne vers S3** par GitHub Actions, qui dispose de
     Docker et reprend `npm run sauvegarder`, et restauration depuis S3
     (F14-AC30, AC31). Le cron de Vercel est écarté : ses fonctions n'ont ni
     l'outil de copie de la base ni Docker. **Construit le 20 octobre 2026,** sans
     migration : `npm run sauvegarde:nuit` (la base en trois fichiers SQL et
     les images du stockage, dans un dossier), le workflow
     `.github/workflows/sauvegarde-nocturne.yml` (deux déclenchements, à 1 h
     et 2 h en temps universel, dont seul celui de 3 h à Paris sauvegarde ;
     dépôt par l'outil d'AWS, avec un accès qui ne fait que déposer),
     `npm run restaurer:s3` (la base par `npm run restaurer`, puis les images
     remontées à leurs chemins) ; réglages chez AWS et GitHub dictés dans
     `app/README.md`, « Étape 9, lot 8 ». Il tourne une fois le code poussé.
  9. **Pages publiques et textes juridiques,** « Écrit avec Il était une
     classe », mention React Flow, support (F14-AC32 à AC36), conçus avec
     impeccable et critiqués en deux lectures. **Construit le 20 octobre 2026,**
     sans migration : l'accueil (une double page de livre en preuve, les cinq
     temps, deux sortes de livres, qui fait quoi, l'origine, ce que cela
     coûte, les prix lus dans les réglages), « Aide », « Confidentialité »,
     « Conditions d'utilisation », « Mentions légales », trois modèles en page
     et en `.rtf` (autorisation de diffusion, information des familles,
     contrat de sous-traitance type), aussi dans « Imprimer et partager » pour
     un projet de classe ; « Écrit avec Il était une classe » dans le lecteur
     par lien ; la mention React Flow ; « Écrire au créateur ». Écrans critiqués
     en deux lectures (environ 28/40 et 26/40) et corrigés (`design.md`,
     « Étape 9 construite »). Le nom du porteur est écrit dans les mentions
     légales le 21 octobre 2026 ; la relecture des textes par un juriste est
     reportée par lui le même jour, tant qu'on ne sait pas si le site
     intéressera.
  10. **Essai de bout en bout,** et mode d'emploi de la mise en ligne. **Construit le 20 octobre 2026,**
     sans migration : le parcours `ouverture-de-bout-en-bout` (inscription par
     adresse et courriel, petit livre, étoiles usées puis offertes, partage et
     mention, pass et recharge payés par Stripe simulé, suppression du compte),
     `npm run essai:etape9` qui porte un projet local à 40 scènes, et le mode
     d'emploi de l'essai et de la mise en ligne, dans l'ordre (`app/README.md`,
     « Essayer l'étape 9, puis la mettre en ligne »). La mise en ligne se fait à
     la demande du porteur ; l'étape se termine sur son essai.
- **Terminée quand,** validé le 20 octobre 2026 :
  - essai en ligne du porteur, « Paiement ouvert » éteint : avec une seconde
    adresse, il crée un compte sur `iletaituneclasse.com` par adresse puis par
    Google, reçoit les courriels, écrit un petit livre personnel, use ses
    30 étoiles jusqu'au message, en reçoit depuis l'administration, fait le
    PDF et partage le livre, dont la mention mène à l'accueil ;
  - le même compte en local, interrupteur allumé : bloqué à 40 scènes, il
    achète le pass avec une carte d'essai de Stripe, les limites sautent, il
    achète une recharge, la facture arrive ;
  - l'écran de Google affiche « Il était une classe » ;
  - une nuit de sauvegarde a tourné, et une restauration depuis S3 a réussi
    en local ;
  - la suppression du compte d'essai efface tout.
  Les classes ne se rejouent pas : elles sont éprouvées aux étapes 1 à 7.
  Supabase Pro ne se prend que lorsqu'un plafond de l'offre gratuite
  approche (F14, révisé le 23 octobre 2026).
- **Essai et mise en ligne, 21 et 22 octobre 2026,** dans l'ordre de
  `app/README.md`, élément par élément, avec le porteur :
  - **En local, « Paiement ouvert » allumé :** compte d'une seconde adresse,
    confirmé par Mailpit, 30 ✦ ; blocage à 40 scènes ; deux pass et deux
    recharges payés avec la carte d'essai de Stripe ; facture ; administration
    (ventes du mois, fiche du compte). Corrigé en chemin : l'API de Stripe
    refuse désormais `payment_method_types` (les moyens de paiement se règlent
    dans son tableau de bord, la carte seule) et un refus de Stripe écrit sa
    raison au journal. Retouches demandées par le porteur : la page de Stripe
    rappelle ce que donne l'achat, avec l'image du livre ; un dialogue de
    remerciement au retour du pass ; le dialogue du pass refait en offre
    (couverture du livre, jauges, prix en grand) ; dans l'administration, les
    aides qui se suivent en une ligne dépliable. Gardés sur sa décision : la
    case de renonciation non cochée (F14-AC18, l'accord exprès l'exige) ; la
    règle de F10 (pas de visuels de l'application dans une scène). Les
    mentions du vendeur (nom, adresse, SIRET, franchise de TVA) sont au bas
    de page par défaut de la facture, réglé par lui chez Stripe dans les deux
    modes, et non dans le code.
  - **Mise en ligne :** réglages de SES, de Supabase (adresses de retour,
    SMTP de SES, modèles de courriel) et de Vercel ; vraie base sauvegardée,
    sept migrations appliquées (les cinq de l'étape et `age_des_lecteurs`,
    `bibliotheque_d_images` de l'autre conversation, ne plus les modifier),
    `npm run createur` aussitôt ; variables chez Vercel (SMTP, courriels,
    `CRON_SECRET`) ; code poussé à sa demande ; inscriptions ouvertes après
    le push ; `verifier:production` entièrement passé. Sauvegarde de la nuit :
    seau `iletaituneclasse-sauvegardes` à Paris, règle des 90 jours, accès
    qui ne fait que déposer, secrets chez GitHub ; deux corrections du
    workflow (une clé de signature jetable, l'outil de Supabase la demandant ;
    une sauvegarde à chaque déclenchement, GitHub ayant lancé la tâche de la
    nuit avec trois heures et demie de retard, F14-AC30 révisé avec son
    accord) ; sauvegardes des 21 et 22 octobre déposées. Marque envoyée à la
    vérification de Google le 22 octobre, domaine validé dans Search Console ;
    refusée (domaine « pas à votre nom » : le compte de la Search Console
    n'était pas propriétaire du projet Cloud), l'application restée en état
    « Test » (connexion Google réservée aux utilisateurs de test). Repris le
    9 novembre 2026 : application publiée, les deux comptes du porteur
    propriétaires du projet Cloud ; **marque validée le 10 novembre 2026**.
  - **En ligne, « Paiement ouvert » éteint :** comptes créés par Google et par
    adresse (courriel reçu chez La Poste) ; 30 ✦ usées jusqu'au message ;
    100 ✦ offertes depuis l'administration ; PDF, partage, mention menant à
    l'accueil sur téléphone ; les six adresses des trois domaines mènent à
    l'accueil ; suppression du compte d'essai, sans rien laisser (vérifié
    dans la vraie base) ; restauration du 22 octobre depuis S3 en local,
    mêmes chiffres que la vraie base et images revenues (la base locale
    d'avant est gardée dans `app/sauvegardes/`). Retouches demandées : le
    solde du menu relu à chaque ouverture ; la détourée qui rendait l'image
    entière (prompt repris, vérifié par de vrais appels) ; décidé par lui, à
    0 ✦ et « Paiement ouvert » allumé, un dialogue de recharge (F14-AC38).
  - **Courriels :** authentification complète (SPF, DKIM, DMARC alignés,
    domaine d'envoi `envoi.iletaituneclasse.com`, DMARC en `quarantine`),
    9,3/10 chez mail-tester, seul point négatif « domaine de moins de sept
    jours ». La confirmation arrive chez La Poste, en indésirables chez
    Outlook, et nulle part dans la messagerie académique (filtres de
    l'Éducation nationale). Courriels du compte retouchés (lien en clair, pied
    qui nomme l'expéditeur), recollés chez Supabase. Mot d'aide à l'écran pour
    les adresses académiques proposé, refusé par le porteur.
- **Terminée le 22 octobre 2026 sur décision du porteur** (« on déclare
  l'étape 9 terminée »). Restent à constater, sans rouvrir l'étape : l'écran
  de Google qui affiche « Il était une classe » (vérification en cours chez
  Google) ; une nuit de sauvegarde partie seule, à voir le 23 octobre ; la
  messagerie académique, à réessayer vers le 29 octobre puis mi-novembre, le
  compte académique non confirmé gardé pour cela.
- **Reste à construire avant d'allumer « Paiement ouvert »** (demandé par le
  porteur le 23 octobre 2026) : une petite marque grise « Pass du livre » sur
  la carte d'un projet qui a son pass, dans « Mes projets » ; rien sur les
  autres, ni « gratuit » ni « premium » (un seul mot pour la chose, le pass),
  rien tant que l'interrupteur est éteint ni sur les projets du porteur.
  **Construit le 23 octobre 2026,** sans migration (F14-AC41) : la marque au
  pied de la carte, à droite du bouton, où elle ne décale ni la jauge ni le
  bouton d'une carte à l'autre (`projetsAvecPass`, `serveur/offre.ts`).
  Ajoutés le même jour sur sa demande, sans migration : « Supprimer le projet »
  au bas des réglages du projet, le titre retapé, pour de bon (F14-AC42 ; la
  barre du haut quitte aussitôt le projet supprimé) ; le pass à portée avant
  la limite, « Pass du livre » près du décompte des scènes, et la phrase du
  livre gratuit à la création (F14-AC43). Puis, pendant le vrai achat : le merci
  de la recharge, sur la page d'où l'on a rechargé (F14-AC44).
- **Reste à la charge du porteur, hors de la construction :** créer le compte
  Stripe (mode d'essai), le seau S3 et son accès limité, les réglages SES et
  DNS, la vérification chez Google ; pour allumer « Paiement ouvert », l'entité
  qui facture, le médiateur de la consommation (reporté par lui le
  23 octobre 2026, le site n'en parlant pas) et la relecture des textes
  (avis extérieur), les prix étant décidés le 23 octobre 2026 (F14) ; chez Stripe, en mode réel, les
  moyens de paiement (la carte, Apple Pay et Google Pay), les coordonnées
  publiques de la micro-entreprise (nom, adresse, téléphone) et le bas de
  page de la facture, vérifiés comme en mode d'essai.
  **Vérifié avec lui en mode réel le 23 octobre 2026 :** compte validé
  (identité, compte bancaire) ; la carte, Apple Pay et Google Pay seuls ;
  informations publiques ; reçus et factures envoyés, pied de facture de la
  micro-entreprise. Vrai achat d'un pass et d'une recharge, remboursés, en mode
  d'emploi dans `app/README.md` (« Essayer l'étape 9 », point 4).
  **Vrai achat fait le 23 octobre 2026,** par le porteur, avec sa carte, les
  prix ramenés le temps de l'essai à 1 € (`npm run prix`) : un pass et une
  recharge payés, le pass et les étoiles crédités, deux avis de Stripe reçus
  (réponse 200), reçu et facture envoyés avec le pied de la micro-entreprise,
  ventes du mois dans l'administration. Apple Pay ne paraît que dans Safari
  avec une carte dans Cartes, Google Pay dans Chrome. La facture de Stripe dit
  « Montant dû » et « Payer en ligne » même payée (son fonctionnement) ; le
  reçu, au même numéro, dit « payé ». Vu en chemin : l'objet anglais du
  modèle « Magic Link » de la vraie base, à recoller chez Supabase.
- **« Paiement ouvert » allumé en ligne le 23 octobre 2026, sur décision du
  porteur** (« Je laisse allumé »), après le vrai achat et les prix remis à
  20 € et 5 € : la vente est ouverte, les limites gratuites valent. Sans
  médiateur de la consommation, qu'il a reporté, contre la recommandation de
  l'attendre (F14, questions ouvertes). Restent à sa charge : rembourser les
  paiements d'essai et supprimer le compte acheteur ; recoller l'objet du
  modèle « Magic Link » ; la couleur `#0B6A73` et le dragon-livre dans la
  personnalisation de marque de Stripe, mode réel (la coche verte du paiement
  réussi ne se règle pas) ; le médiateur ; lire chaque mois l'usage de
  Supabase (F14, « Hébergement de la base »).
- **Le livre gratuit, l'IA payante, décidé par le porteur le 8 novembre
  2026** (F14, F14-AC54), pour faire découvrir l'outil aux collègues, en
  gardant l'idée d'un livre payant pour plus tard. Un second interrupteur,
  « Livre payant », éteint, commande le pass et les limites gratuites ;
  « Paiement ouvert » ne commande plus que la vente, donc la seule recharge
  de 100 ✦ à 5 €. Un projet né pendant la gratuité reste sans limite pour
  toujours (marque `sans_limite`, posée d'office, que l'enseignant ne change
  pas) ; tous les projets existants la reçoivent. L'accueil dit « Gratuit. »
  et « Offert aux collègues tant que les frais d'hébergement restent
  supportables. S'ils devenaient trop lourds, une formule payante
  facultative pourrait s'ajouter. », sans rien promettre de plus, l'IA en
  aparté plus petit (« Et l'IA ? ») ; les conditions d'utilisation disent de
  même. Construit
  en local le même jour, migration `livre_payant` en base locale seulement,
  sans commit ; la mise en ligne, à sa demande : sauvegarde, migration,
  `git push`. Pour essayer les limites en local : allumer les deux
  interrupteurs, puis créer un projet, ou ôter sa marque (`livrePayant` des
  parcours).

### Après l'étape 9 — Référencement, IA et mesure

Demandé par le porteur le 24 octobre 2026, décisions en F14 (« Référencement,
réponses des IA et mesure d'audience », AC45 à AC51), sans entretien d'étape :
un audit, trois questions, ses réponses (« ok reco »). Audit du même jour,
contre le site en ligne : `robots.txt`, plan du site et `llms.txt` absents ;
site encore indexé nulle part ; les adresses `vercel.app` en double, sans
adresse canonique hors de l'accueil ; Lighthouse mobile 77, LCP 5,3 s sur le
titre de l'accueil, dix fichiers de police préchargés (ordinateur : 98,
1,1 s ; CLS et TBT nuls) ; accueil calculé à chaque visite (0,3 à 0,4 s
avant le premier octet, 1,1 s à froid) ; aucune donnée structurée ; aucune
mesure. Quatre lots, en local, un commit par lot, rien poussé sans sa
demande ; les réglages chez Vercel, Google et Bing lui sont dictés.

1. **Se faire trouver :** `robots.ts` et `sitemap.ts` ; adresse canonique sur
   chaque page publique ; redirection des deux adresses `vercel.app` dans
   `next.config.ts`, la tâche de la nuit exceptée ; polices préchargées
   réduites à celles du premier écran (AC45, AC46). **Construit le
   24 octobre 2026** (`c6a5bff`) : deux fichiers de police préchargés au lieu
   de dix ; les entrées, `/classe` et `/lire` restent lisibles par les
   moteurs, pour que leur « noindex » soit vu.
2. **Ce que lisent les IA :** `llms.txt` aux prix lus dans les réglages,
   recomposé au plus toutes les heures ; les questions de l'« Aide » en
   données structurées (AC48). **Construit le 24 octobre 2026** (`afb0e6b`) ;
   les données de l'accueil (organisation, site, application et offre,
   visite en vidéo) sont prêtes dans `DonneesDeLAccueil.tsx`, posées au lot 3.
   Google ne montre plus de résultat enrichi pour ces questions : elles
   servent aux autres moteurs.
3. **L'accueil en cache :** un visiteur sans témoin de session ni de poste
   reçoit, par une réécriture du proxy, une copie de l'accueil gardée en
   cache et régénérée par les actions de l'administration (et au plus toutes
   les heures) ; l'accueil d'aujourd'hui, qui renvoie l'adulte connecté et le
   poste d'une classe ouverte, reste pour les autres (AC47). Un renvoi fait
   par le proxy lui-même, essayé d'abord, est écarté : après « Se
   connecter » ou « Se déconnecter », une action serveur qui renvoie à `/`
   passe par le proxy sans que l'adresse change (F06-AC53 et F14-AC39 en
   échec). **Construit le 25 octobre 2026** : le contenu de l'accueil dans
   `Accueil.tsx`, `page.tsx` qui renvoie comme avant, `vitrine/page.tsx`
   gardée en cache et recomposée toutes les cinq minutes au plus (un prix
   changé par `npm run prix` y paraît donc dans ce délai), `/vitrine` qui
   renvoie à `/` ; les parcours éteignent le cache (`ACCUEIL_SANS_CACHE`),
   la réécriture ayant son test unitaire. Les données structurées de
   l'accueil et de la visite en vidéo (son affiche `visite-fr.webp`, 1 min 33)
   y sont posées. La police cursive du titre, que Google ne découpe pas et
   que `next/font/google` ne précharge donc pas, est servie depuis
   `src/polices/` et préchargée (Lighthouse mobile, après le lot 1 :
   LCP 4,9 s, contre 5,3 s avant).
4. **Mesurer :** Web Analytics et Speed Insights sur les pages publiques et
   les entrées seulement, un point d'envoi `mesurer()` pour les quatre
   conversions, la page « Confidentialité » réécrite simplement (AC49 à
   AC51). **Construit le 24 octobre 2026** (`30796d8`) : un compte compte à
   la confirmation de son adresse, ou à sa première entrée par Google.

**En ligne le 25 octobre 2026, à sa demande, jusqu'à `ad35886`** (suite
complète passée), avec les entrées en livre-jeu de l'autre conversation,
close : accueil servi depuis le cache (premier octet 0,1 à 0,25 s), données
structurées vérifiées, Lighthouse mobile 81-82 (LCP de laboratoire 4,7 à
4,9 s, sur une 4G lente simulée ; ordinateur 98, 1,0 s). Le LCP mobile reste
à juger sur les mesures réelles de Speed Insights. Ajouté à sa demande : un
navigateur où il ouvre l'administration ne compte plus ses visites.
Fait par lui le 25 octobre : Web Analytics et Speed Insights activés, plan du
site déclaré dans Search Console et l'accueil soumis, site importé dans Bing
(plan du site lu, 8 URL). Les mots-clés sont remis à plus tard, puis
arrêtés le 28 octobre 2026 avec lui (F14, « Mots-clés et pages ») : le même
jour, en local, titres, descriptions et premières phrases de l'accueil, de la
bibliothèque et de l'« Aide » repris, quatre questions ajoutées à l'« Aide »,
`llms.txt` et données structurées alignés (définition du genre). Le guide
s'écrit dans une autre conversation ; la page pédagogique vient ensuite.

À la charge du porteur, dans l'ordre : activer Web Analytics et Speed
Insights (gratuit, sans « Plus ») et une alerte de dépense chez Vercel ;
après la mise en ligne, déclarer le plan du site dans Search Console,
demander l'indexation de l'accueil, importer le site dans Bing Webmaster
Tools.

### Suite recommandée après l'ouverture

Ordre approximatif proposé le 25 octobre 2026 et validé par le porteur, sans
calendrier ; il ne vaut pas instruction : chaque élément demande la sienne,
et un entretien court quand une règle change. Sa classe de cette année est un
CE2-CM1-CM2.

En continu, avant le reste : ses retours d'usage sur le vrai livre de sa
classe, en retouches ; les constats de l'étape 9 (une nuit de sauvegarde partie seule,
messagerie académique ; l'écran de Google, marque validée le 10 novembre
2026) ; le LCP mobile jugé sur les
mesures réelles de Speed Insights. V2 et V3 sont levées le 25 octobre 2026 :
avec les deux livres d'essai chargés dans la vraie base, il obtient le PDF
définitif chez Vercel, et l'aperçu se met à jour dans un temps correct ; reste
V6, le premier envoi à l'imprimeur.

1. **Bibliothèque publique (F15) :** finir l'entretien, commencé le
   25 octobre 2026, puis la construire. Les livres d'exemple (point 3) seront
   ses premiers livres.
2. **Dictée à l'adulte (F07.4) :** précisé par le porteur le 25 octobre 2026,
   c'est l'adulte qui lit à voix haute le texte d'un élève (écrit sur le
   cahier ou dicté à l'adulte) pour ne pas le taper ; pas l'élève lui-même,
   dont le résultat serait médiocre. Ce n'est donc pas un accès des élèves à
   l'IA (F13). À trancher en entretien : la place (page de scène de
   l'adulte), le service (transcription côté serveur, payée en étoiles, les
   noms des personnages donnés comme indice), la ponctuation, l'enchaînement
   avec la correction. Recommandé avant l'entretien : essayer la dictée du
   système (Windows + H, ou celle de macOS) dans l'éditeur ; si elle suffit,
   un tutoriel suffit aussi. Placée tôt : c'est une aide de l'outil, et elle
   sert dès la recopie des cahiers de sa classe. Décidé par le porteur le
   même jour : elle se construit dans l'outil, dans la page de scène
   seulement ; gratuite pour tous les comptes, sans étoile (exception à
   écrire en F14), avec un plafond de 3 heures par compte et par mois,
   garde-fou et non élément de l'offre (une durée maximale par
   enregistrement, 5 minutes, reste proposée) ; par ElevenLabs (Scribe), dont
   il a un forfait, sans essai comparatif, avec une clé à part pour le site
   et sa propre limite de consommation. ElevenLabs s'inscrit parmi les
   sous-traitants (page « Confidentialité » et contrat de sous-traitance
   type) en construisant la dictée, accepté par le porteur après qu'il l'a
   jugé inutile : les deux textes listent les services qui reçoivent des
   données, et le contrat promet d'informer l'école de tout changement.
   Un encart du guide « Comment écrire un livre dont vous êtes le héros »
   (partie 5), décidé le 28 octobre 2026, est abandonné le 9 novembre 2026
   par le porteur : les encarts sont cinq au plus (F14-AC52), et le guide en
   parle déjà (partie 13, phrase de la partie 5) ; F07.4 est accordé le
   30 octobre 2026.
   **Étendue le 9 novembre 2026 par le porteur à tous les champs que
   l'adulte remplit,** la copie comprise, et construite le même jour en
   local, sans lot ([F07.4, « Dictée à l'adulte »](specifications.md#dictée-à-ladulte),
   F07-AC87 à AC99) : un micro dans le coin haut de chaque champ, « Dicter »
   dans la barre de la copie, le texte posé à la fin de l'enregistrement,
   au curseur, comme une frappe ; ElevenLabs `scribe_v2`, les noms du projet
   en indices ; le micro ouvert par l'en-tête `Permissions-Policy` pour le
   site, fermé côté élève et dans le lecteur ; migration `dictee` (journal
   des durées, sans son ni texte) en base locale seulement. Clé
   `ELEVENLABS_API_KEY` posée par lui dans `.env.local` ; à poser chez
   Vercel avant la mise en ligne. Restait son essai avec de vrais appels.
   **Liste de vérification sous la consigne, décidée par le porteur le
   9 novembre 2026** et construite en local le même jour, dans la foulée
   ([F13.2](specifications.md#f132--formuler-une-consigne-et-sa-liste-de-vérification),
   F13-AC18 révisé, F13-AC33, F07-AC100 à AC105) : « ✦ Formuler » rend la
   consigne et deux à quatre éléments à l'infinitif à la place de
   « Décris : » ; l'adulte écrit, récrit, ajoute et retire les éléments ;
   l'élève coche « J'ai pensé à », ses coches gardées avec la scène, et un
   rappel sans blocage à la remise s'il en manque ; l'adulte voit les coches ;
   les fiches impriment une case par élément. Ses trois réponses suivent les
   recommandations (coches gardées et rappel, liste sur les fiches,
   conversion des consignes « Décris : »). Migration `liste_de_verification`
   en base locale seulement ; un vrai appel de « Formuler » essayé. L'encart
   de la partie 13 du guide, qui montrait la dictée et la liste avant qu'elles
   existent, devient exact une fois les deux en ligne.
   **En ligne le 9 novembre 2026 à sa demande**, avec la barre de la copie
   allégée (« Choix », « + Insérer », « Dicter ») et le correctif du logo de
   la colonne : vraie base sauvegardée, migrations `dictee` et
   `liste_de_verification` appliquées, code jusqu'à `f72f68a`. La clé
   `ELEVENLABS_API_KEY` est posée par le porteur chez Vercel (Production).
3. **Livres d'exemple,** écrits par Claude avec les aides de l'application
   (premier essai des aides sur un livre entier), dans les limites
   gratuites (40 scènes et 10 images au plus) : un petit livre à choix de
   cycle 2, un petit récit classique de cycle 2, et « Les passeurs de
   brume » fini pour le cycle 3 (vingt-quatre scènes écrites, une commencée,
   quinze vides à ce jour). Présentés comme des livres d'exemple du site,
   jamais comme le travail d'une vraie classe. Décidé par le porteur le
   25 octobre 2026 : chaque livre se définit d'abord avec lui dans une
   conversation à part (sujet, longueur, images et leur budget), puis
   s'écrit en local avant d'aller dans la vraie base.
   - **« Les passeurs de brume », entretien validé le 25 octobre 2026**
     (« ok pour tout, budget 5 € validé ») :
     - **Textes :** les vingt-quatre textes de la maquette gardés comme base
       (3ᵉ personne, passé simple), passés à la correction de l'application
       et portés à 90 à 140 mots ; les scènes vides écrites par « ✦ Écrire »
       d'après leur consigne, reprises par Claude comme un enseignant ;
       vocabulaire simple, réglage « 8 à 10 ans ».
     - **Plan corrigé :** S025 (la loutre, reliée à rien) et le chapitre vide
       « Les racines » à la corbeille ; S029 mène au sanctuaire, S031 vaut
       depuis les deux chemins ; trois parties, huit chapitres, 40 scènes
       hors corbeille, la limite gratuite.
     - **Jeu :** une vraie fin et trois mauvaises (perdu dans la brume, la
       chute, plus de volonté), chacune renvoyant au départ ; la volonté
       compte (5 au départ, environ cinq pertes et deux gains, un passage à
       numéro fixe quand elle tombe à 0) ; quatre objets qui servent
       (lanterne de secours, carte du passeur, clé d'argent, clochette) ;
       le dé du 52 décide par une phrase de choix ; l'énigme « quatre lunes
       fois neuf étoiles, plus deux clés » mène au 38.
     - **Auteurs :** projet de classe sans classe ni élève (les aides
       servent comme pour un enseignant), sans page des auteurs ; ligne de
       la page de titre « Un livre d'exemple d'Il était une classe » ; la
       page de fin disait qu'il a été écrit par une IA, Claude, avec les
       aides de l'application, et relu par le porteur ; mention retirée des
       trois livres d'exemple le 25 novembre 2026, à sa demande (« c'est pas
       nécessaire ») : il reste « Ce livre est un livre d'exemple du site Il
       était une classe. » et la question au lecteur. Fait dans les
       instantanés et en local ; en ligne, la page de fin et la version
       publiée de « Bouquin mène l'enquête » et des « Passeurs de brume »
       se mettent à jour dans l'application, par lui.
     - **Images :** les dix du livre créées par les aides (page de titre,
       trois pleines pages en haute qualité aux 14, 50 et 61, six dans le
       texte), les portraits de Lou, Marius et la chouette en référence ;
       budget de 5 € pour tout le livre, textes compris, le porteur prévenu
       à 2,50 €.
     - **Méthode :** un script appelle les aides de l'application pour le
       gros (écriture, correction, images), le navigateur intégré sert un
       exemplaire de chaque aide à l'écran et tout le parcours du Livre,
       jusqu'au PDF définitif ; une analyse courte au porteur (qualité de
       chaque aide, frictions).
     - **Chargement :** contenu final et images sous Git
       (`app/scripts/exemples/`), rechargé sans nouvel appel d'IA par
       `npm run livres:exemple -- passeurs` (local), puis, à sa demande,
       `-- --production adresse` (à blanc) et `--oui` ; le livre arrive à
       « Imprimer et partager », ordre et numéros fixes compris. L'histoire
       d'essai (`histoire:essai`) reste intacte.
     - **Écrit en local les 25 et 26 octobre 2026,** rien dans la vraie base :
       40 passages de 88 à 147 mots, 39 pages A5, 10 images, PDF définitif
       refait après rechargement de l'instantané. Dépense des aides : environ
       0,76 dollar (84 appels, dont une image refaite). Mode d'emploi :
       `app/README.md`, « Les livres d'exemple ». Constats de l'essai : la
       correction ne recevait pas les cartes des personnages et mettait le
       héros au féminin (10 textes sur 24) ; « ✦ Écrire » suppose un seul
       chemin d'arrivée et change parfois de temps ; une correction au degré
       5 a donné la réponse de l'énigme ; les aides écrivent des apostrophes
       droites, que le livre imprimait telles quelles. Décidé par le porteur
       et construit en local le 26 octobre 2026, sans migration : les cartes
       des personnages partent avec la correction (F13-AC30) ; le livre
       composé imprime l'apostrophe courbe, PDF, aperçu et version partagée,
       le texte enregistré restant tel quel (F11-AC109).
     - **Repris de zéro, décidé par le porteur le 26 octobre 2026** après sa
       lecture : choix bizarres, explications manquantes (le père, la
       lanterne), volonté perdue sans choix, enchaînements douteux (la nuit,
       puis le plein jour). Cause : les textes de la maquette, jamais pensés
       comme une histoire, rapiécés au lieu d'une logique d'ensemble.
       L'instantané committé est caduc ; un nouveau projet de travail est
       créé dans le site local, où le porteur valide ou modifie la
       Préparation. Décidé les 26 et 27 octobre 2026 :
       - **Monde :** le Gardien de la Lanterne, charge transmise des
         parents aux enfants, ranime à chaque pleine lune la Première
         Lanterne, en haut de la Tour des Brumes, d'où toutes les lanternes
         tirent leur flamme ; seule sa famille connaît le chant ; les
         lanternes brûlent de l'huile de lune ; sans lumière, la brume prend
         la voix ; les feux follets, farceurs, ont peur des lanternes. Le
         lecteur découvre ces règles en chemin. Si la Première Lanterne
         s'éteint, plus aucune lanterne, plus de traversée, une brume qui ne
         se lève plus et prend la voix de tous : « le pays du silence ».
       - **Histoire, une seule nuit :** Marius, le Gardien, décroche la
         lanterne de sa barque pour l'escalier ; elle s'y éteint, la brume
         lui prend la voix ; en bas, la barque restée dans le noir, les
         feux follets la dénouent. Lou ne sait rien : les lanternes
         faiblissent, Plume revient seule ; il trouve en chemin la barque
         vide de son père ; il le retrouve, sans voix, en haut de la tour,
         chante, et Marius raconte. La barque de Lou reste à trouver, une
         épreuve.
       - **Jeu :** une seule valeur, la « Réserve d'huile » (départ 3, à
         affiner selon le nombre d'obstacles) : la lanterne a juste assez
         d'huile pour le voyage, on ne compte que ce qu'on gaspille. Chaque
         perte se vérifie dans son passage (« Raye une réserve. S'il ne t'en
         restait plus, rends-toi au … »), si bien qu'on ne lit jamais sans
         savoir qu'on a perdu. Un seul choix d'économie, dans un passage sans
         brume : garder la lanterne allumée (une réserve) ou l'éteindre, et
         un tour des feux follets qui, non déjoué, coûte une réserve (ils
         égarent Lou dans la brume ; pas la barque dénouée, déjà le tour fait
         au père), en deux scènes : la lumière s'éloigne et disparaît ;
         insister et la suivre oblige à rallumer, une réserve perdue pour
         rien. L'huile de lune ne se recueille qu'à la pleine lune, quand la
         Première Lanterne est ranimée : ce soir-là, tout le pays vit sur ses
         réserves. Retenus : une réserve donnée au passeur en panne,
         récompensée plus loin ; une réserve regagnée dans la barque vide du
         père. Pas de dé ni d'objet. Trois fins : la bonne, et la
         lanterne vide avant la tour ou dans la tour (Lou retrouve son père,
         sans voix). Pertes proposées, chacune d'un choix : temps perdu,
         huile renversée, lanterne allumée pour rien, lanterne mouillée,
         feux follets.
       - **Parcours et épreuves, arrêtés le 27 octobre 2026.** Une erreur
         mène à une courte scène d'échec qui rejoint la suite (on progresse
         toujours) ; chaque décision a deux ou trois options tentantes, la
         bonne se trouve en réfléchissant, d'après un indice amené plus tôt
         sans être flagrant. Pas d'épreuve de l'huile au départ (laissée de
         côté) ; réserve de départ à équilibrer sur les chemins.
         1. **Ouverture :** les lanternes faiblissent, Plume revient seule ;
            Lou part à pied, par peur de l'eau. La règle de la voix est sue
            dès là, phrase de Marius à chaque départ : « Ne reste jamais dans
            la brume sans lumière : elle te prendrait ta voix. » Autre phrase
            de Marius, qui servira : « L'eau qui frissonne cache des dents. »
            Plume, au fil des textes, montre le chemin et rassure Lou.
         2. **Le raccourci :** par la tourbière (court, mais la brume naît
            sur l'eau qui dort, conseil de son père qui lui revient : monter
            la flamme, −1) ou par le chemin des saules (rien).
         3. **Le vieil homme,** qui revient du pont effondré par la crue (un
            tronc emporté) : lui donner une dose (−1 ; il raconte la lueur
            bleutée des feux follets et parle d'une barque échouée à l'est du
            pont, que Lou craint être celle de son père ; il dit qu'il veut
            bien finir sans voix, il est seul, mais craint les feux follets)
            ou refuser poliment (rien, « Alors dépêche-toi »).
         4. **Le pont effondré :** longer la rive vers l'est (seulement si
            l'on a entendu le vieil homme) jusqu'à la barque de Marius ; Lou
            surmonte sa peur, monte à bord, trouve sous le banc une réserve
            (+1) et continue avec elle ; ou sauter sur les restes du pont, les
            planches claires et sèches tiennent, les sombres et luisantes
            glissent (chute, lanterne mouillée, −1) ; image pleine page de
            l'énigme faite par le porteur, le texte seul à écrire. Après le
            pont, le chemin est inondé par la crue (endroit souvent inondé) :
            barque de secours au ponton des Gardiens ; sur le lac, on voit au
            loin la barque vide du père.
         5. **Sur la barque, le courant (après la crue) :** suivre le bras où
            vole Plume (bon) ; monter la flamme pour lire les balises des
            passeurs (bonne direction, mais −1 pour rien) ; ou le bras le plus
            large, plus facile à ramer (le plus long, −1).
         6. **Encore sur la barque :** couper par l'eau qui frissonne, tout
            droit (rochers, la barque racle, −1) ou contourner par l'eau calme
            et noire, qui fait peur (bon).
         7. **L'îlot sans brume,** près de l'arrivée et du phare : garder la
            lanterne allumée (−1, on passe tranquille) ou l'éteindre (rien,
            mais les feux follets).
         8. **Les feux follets,** si l'on a éteint, en deux scènes : une
            lumière comme une lanterne ; appeler « Papa ? » et la suivre (elle
            recule et disparaît), ou rester l'observer (bleutée, elle tremble :
            avec l'indice du vieil homme, Lou la reconnaît, rien de perdu) ;
            puis, dans la brume, insister et rallumer (−1 pour rien) ou
            revenir à l'îlot (rien).
         9. **La tour, l'escalier :** la lanterne de Marius, cassée, sur une
            marche, provoque la panique et l'envie de courir, qu'il faut
            réfréner : courir éteint la flamme, il faut la rallumer (−1) ;
            se calmer et abriter sa flamme (rien).
         10. **Le sommet et les fins :** Lou chante, rejoint par son père qui
             retrouve sa voix, une sorte de passation (la bonne fin) ; ou Lou
             arrive sans lumière, donc sans voix, et ils rentrent ensemble,
             rassurés (réserve vide dans la tour) ; la troisième fin, plus
             tôt, si la réserve se vide avant la tour.
       - **Réalisation, décidée par le porteur le 27 octobre 2026 :** sans
         intervention de sa part avant la fin ; feu vert pour les aides IA
         et les images. Organisation : un seul rédacteur pour tous les
         textes, deux relecteurs (liaisons entre scènes ; lecteur de
         9 ans), un agent des images, le plan vérifié par script.
       - **Écrit en local le 27 octobre 2026,** rien dans la vraie base ni
         poussé. La Préparation du porteur est recopiée telle quelle dans la
         conception (`app/scripts/exemples/passeurs-de-brume.ts`), vérifiée
         champ par champ avant que `--brouillon --refaire` remplace son
         projet. 31 passages (30 prévus ; un passage pour la bonne réponse de
         l'énigme, demandé par le lecteur de 9 ans), trois parties, sept
         chapitres ; bonne fin au numéro fixe 31 ; réserve de départ 3 (la
         règle du porteur), vérifiée par
         `npx tsx scripts/exemples/verifier-reserve.ts passeurs` sur les 474
         chemins : chaque scène atteinte, une vérification dans six passages
         (ceux où la réserve peut être vide), aucune dans les trois premières
         pertes ; deux erreurs passent toujours, la réserve lâche à la
         troisième (don au vieil homme puis le pont) ou à la quatrième (refus,
         ou don puis la barque). Arbitré par Claude en chemin : la phrase de
         vérification devient « Si tu n'avais plus de réserve à rayer,
         rends-toi au … » (« S'il ne t'en restait plus », lu par un enfant
         après avoir rayé, envoyait à la fin avec une réserve en main) ; la
         barque échouée offerte par « Si le vieil homme t'a dit ce qu'il a vu
         près du pont » ; « de pilier en pilier » et « Monter marche après
         marche » pour ne pas souffler la réponse ; au 25, l'huile renversée
         dans la chute ; Marius voit d'en haut les feux follets autour de sa
         barque. Textes de 67 à 192 mots, écrits par un seul agent, deux
         relectures et un dernier passage. Neuf images par les aides (huit de
         scène, dont S27 en pleine page, et l'image du projet en page de
         titre), trois portraits ; l'énigme du pont (S8) est la dixième, à
         faire par le porteur, qui refera ensuite « Mettre en page » et le PDF
         (son image pleine page décale les pages). Bon passage : de pilier en
         pilier, sur les planches claires ; la rambarde et la poutre ont des
         planches sombres et luisantes. Dépense de l'atelier : 0,75 dollar
         (37 appels, dont deux images refaites deux fois). PDF définitif refait
         après rechargement de l'instantané : A5, 31 pages ; une page peu
         remplie laissée en fin de partie 2. Constat : une idée d'image de
         plus de 400 caractères était refusée par la base sans message ;
         l'atelier le dit désormais.
       - **Repris après la relecture du porteur, les 27 et 28 octobre 2026,** en
         local : ses corrections appliquées directement (sa demande). Ouverture
         réécrite sur son déroulé (la chouette qui frappe, la brume anormale,
         « Il était arrivé quelque chose à son père ») ; les indices quittent
         l'ouverture (la planche du quai retirée, l'énigme lui revenant ;
         « L'eau qui frissonne cache des dents » rappelé en prenant les rames) ;
         le vieil homme comprend Lou s'il refuse, et parle des feux follets par
         une anecdote ; « Retire une réserve d'huile » à la place de « Raye »
         (lecture en ligne) ; l'énigme du pont, faite par lui (image et trois
         pierres à 1 m 22, 1,5 m et 135 cm), avec une scène d'échec par mauvaise
         pierre (S032) ; plus d'îlot ni d'attente de Plume : Lou aborde l'île de
         la tour et traverse une vaste clairière où la brume ne pénètre pas.
         Décidé le 28 octobre : un passage d'introduction du monde au n° 1 (S033,
         sans image ni indice de décision ; sa Préparation révisée en ce sens),
         l'ouverture au n° 2, la bonne fin au n° 33. Images refaites dans le style
         par défaut, qu'il préfère, en 16:9 dans le texte (portraits compris ;
         S027 en pleine page) ; il a fait la couverture. 33 passages, 10 images
         (dont son énigme et l'illustration de la page de titre), 32 pages A5 ;
         jeu vérifié sur les vrais liens (`essais-ia/outils/livre-depuis-la-base.ts`,
         hors Git). Dépense de l'atelier : 1,57 dollar (77 appels). Instantané
         exporté et rechargé, PDF définitif refait ; le chargeur pose désormais
         la couverture avec les images (la base refusait le projet avant elle).
         Corrections de l'application trouvées en chemin : les styles d'image ne
         disent plus l'heure (F10.2) ; la lecture montre les choix à leur place
         (F09.1) ; un curseur dans une phrase de choix écrite à la main ne fait
         plus d'erreur ; une idée d'image trop longue est signalée. Méthode
         consignée dans le skill `livres-d-exemple`. Chargé dans la vraie base le
         28 octobre 2026, à sa demande, sur son compte (33 scènes, 14 images) ; le
         PDF définitif s'y refait dans « Imprimer et partager » ; pas encore
         proposé à la bibliothèque.
   - **Petit livre à choix de cycle 2, entretien validé le 26 octobre 2026**
     (clé `dragon`, « Bouquin mène l'enquête », d'abord « Qui a pris le livre ? ») :
     - **Personnages :** les deux mascottes, sans nom propre (« le dragon »,
       « la souris »), exception décidée par le porteur : elles peuvent être
       les personnages des livres d'exemple du site, jamais d'un livre de
       classe ([design](design.md#fantaisie-et-mascotte-22-octobre-2026),
       « Ce qu'ils ne font jamais »). La souris ne parle pas.
     - **Histoire, idée du porteur :** chaque soir la maîtresse laisse sur son
       bureau le livre à couverture rouge qu'elle lira le lendemain, et le
       dragon, mascotte de la classe, figurine le jour, le lit quand tout le
       monde est parti. Ce soir le livre a disparu : il doit retrouver la
       souris avant qu'elle ne le grignote. Six décisions, chacune avec une
       bonne réponse qui se trouve en réfléchissant (indice du texte ou ce
       qu'un enfant sait) : le suspect (le chat du concierge, qui vit dans sa
       loge ; la pie, qui l'appelle « ma poule » parce qu'il vole mal ; la
       souris, d'après le long trait de sa queue entre les traces) ; la porte
       (passer dessous, cracher du feu, voler en lançant le dé — 1 ou 2,
       c'est raté —, la chaise) ; le couloir noir, où la télévision du
       concierge fait une lueur (allumer ou avancer doucement) ; le carrefour,
       où la trace du livre traîné exclut l'escalier et où la loge est celle
       du chat ; l'ombre géante de la souris près de la lampe de la
       bibliothèque ; trois traînées (confettis bleus, feuilles de classeur,
       confettis rouges comme le livre). Une erreur ne ramène jamais en
       arrière : le dragon comprend, et l'on continue avec du temps perdu.
       Dénouement du porteur : dispute, le dragon arrache le livre, la souris
       boude, il lit, elle s'approche et découvre que les livres se lisent
       aussi ; elle le rapporte, et au matin la maîtresse trouve un coin
       grignoté.
     - **Jeu :** une seule valeur, « Temps », de 0 ; chaque erreur porte
       « Ajoute 1 à ton temps. » et la phrase « Si ton temps est à 3, va au
       20. Sinon, va au … » ; au 20 (numéro fixe), trop tard : la souris a
       mangé la fin, le dragon en invente une et la glisse dans le livre,
       puis « recommencer » ; un dé, une fois. Révise le « sans dé ni feuille
       » de la demande. Pas d'énigme.
     - **Taille :** 24 passages, une partie sans titre imprimé, trois
       chapitres (la classe, le couloir, la bibliothèque) ; présent,
       troisième personne ; « 6 à 8 ans ». Révisé par le porteur après sa
       relecture : des phrases vivantes et variées, sans « il » répété, plutôt
       que des phrases de douze mots au plus, « pas très intéressant » ; 40 à
       130 mots par passage.
     - **Livre :** Andika, taille « grande », aligné à gauche (sans césure) ;
       « va au 12 » et la seule construction « libellé, puis renvoi » ;
       « Comment lire ce livre » en trois phrases. L'interligne fixe (1,36) se
       juge sur le PDF ; s'il est serré, une taille « très grande » (15 points,
       interligne 1,5) sera proposée en changement de règle de F11.3.
     - **Images :** style « Autre », un texte proche du rendu des mascottes,
       qui garde la nuit lisible, jugé sur les deux premières images ; les
       planches de référence des mascottes posées par le script comme
       portraits ; dix images (page de titre ; la classe le soir, le bureau
       vide, le couloir, les trois traînées, la dispute, le matin, « trop
       tard » ; l'ombre et la lecture en pleine page, haute qualité). Budget
       de 3 € pour tout le livre, le porteur prévenu à 1,50 €.
     - **Atelier :** chaque consigne dit d'où l'on arrive et demande un début
       qui ne suppose pas le passage d'avant ; `textes` liste les passages qui
       mènent à chacun ; « Pour l'IA, notre façon d'écrire » fixe le présent ;
       un passage de décision donne l'indice, jamais la conclusion ; les
       phrases du temps et du dé, et les rappels qui servent au raisonnement,
       sont écrits par Claude. Aucune aide ne titre un livre (« titre » ne
       propose que des titres de scène) : « Qui a pris le livre ? » est gardé
       par Claude, à changer à la relecture du porteur.
     - **Écrit en local le 26 octobre 2026,** rien dans la vraie base : 24
       passages de 43 à 102 mots écrits par « ✦ Écrire », au présent tenu
       partout, puis corrigés au degré 2 (trois retouches) et repris par
       Claude sur dix passages (rappels du chat et de « ma poule », reprises
       entre passages enchaînés, la découverte de la souris dite) ; 24 pages
       A5 en Andika ; dix images, dont deux refaites (la souris trop grande
       dans la dispute ; une lanterne à la place de la lampe), la page de titre
       prenant l'image du projet (les trois lieux, sans personnage) ; PDF
       définitif refait après rechargement de l'instantané
       (`app/scripts/exemples/qui-a-pris-le-livre/`). Dépense des aides : 0,77
       dollar (71 appels). Le panneau « Comment lire ce livre » ne se laisse pas
       remplacer d'un geste au clavier du navigateur intégré : ses textes et
       ceux de la page de fin sont posés dans la base locale.
     - **Repris le 26 octobre 2026, après la relecture du porteur :** noms
       décidés par lui, Bouquin (le dragon), Miette (la souris), Pacha (le
       chat), Jacasse (la pie), la maîtresse et le concierge sans nom ; à
       confirmer, recommandé : les mêmes noms pour les mascottes sur tout le
       site. Il complète les textes, puis demande à Claude de les réécrire
       lui-même, sans les aides, « sans enlever les informations » ; trois
       indices qu'un choix demande sont remis (le long trait entre les traces
       au bureau, les chaises près de la porte, la trace balayée au bout du
       couloir) ; les pistes de la bibliothèque deviennent des miettes de
       papier. Les illustrations sont refaites à part par le porteur, d'après
       les prompts donnés dans la conversation.
     - **Chargé dans la vraie base le 26 octobre 2026,** à sa demande, sur son
       compte (24 scènes, 13 images), arrivé à « Imprimer et partager » ; pas
       encore proposé à la bibliothèque. Renommé par lui « Bouquin mène
       l'enquête » (clé `dragon`, dossier `app/scripts/exemples/bouquin-mene-l-enquete/`) ;
       la première copie en ligne venait d'un instantané exporté avant ses
       dernières retouches locales : réexporté et rechargé (`--refaire`) le
       même jour. Avant tout chargement en production, réexporter le livre
       local (`--exporter`).
   - **Un livre d'exemple écrit en « tu », décidé par lui le 16 novembre
     2026, pour plus tard :** court, au présent, le lecteur étant le héros,
     forme la plus courante du genre, qu'aucun des deux livres ne montre
     (Bouquin : « il » au présent, le lecteur guidant le héros ; Passeurs :
     « il » au passé). Il donnerait trois formes à comparer pour la partie 6
     de la leçon 1. Bouquin n'est pas converti, sur mon avis : mascotte du
     site, et sa feuille de recherche s'appuie sur la distinction du héros et
     du lecteur. À écrire avec le skill `livres-d-exemple`.
4. **Tutoriels :** une courte vidéo par moment de l'outil, qui s'ouvre avec
   l'écran d'aide de ce moment, idée du porteur ; `/aide` les rassemble, avec
   une page par parcours, qui tient lieu des guides remis à plus tard pour le
   référencement. Puis un courriel d'accueil après l'inscription, qui y
   renvoie. Écarté le même jour : un projet d'exemple ouvert dans chaque
   nouveau compte. *Fait en partie :* la série de onze tutos, un par étape
   du projet, est posée le 21 novembre 2026 en local sur la page « Aide »,
   refaite, et dans les écrans d'aide (F14, [« Tutos vidéo »](specifications.md#f14-tutos-poses),
   F14-AC62 à AC67), sans page par parcours ; restent le courriel d'accueil
   et les tutos hors série, à la demande.
5. **Matériel pédagogique :** page « Ressources » (déroulé type d'un projet,
   affiches, grille de relecture, lettre aux familles…), rédigé par Claude
   d'après son expérience et corrigé par lui ; le lien aux programmes
   vérifié sur le Bulletin officiel en vigueur.
   Commencé le 13 novembre 2026, document par document, à sa demande.
   Une liste d'une trentaine de documents, classés par moment du projet
   (cadrer, découvrir le genre, préparer, écrire et relire, tester et
   fabriquer, faire vivre), lui a été proposée, avec une première série de
   onze ; le reste n'est ni validé ni écarté. Les documents se fabriquent dans [`ressources/`](../ressources/)
   (une page HTML par document, `ressources/commun/` pour la feuille de
   style, les polices et les dessins ; PDF par
   `node ressources/composer.mjs <nom>`, avec le Chromium de l'application,
   écrit dans `app/public/ressources/` depuis le 19 novembre 2026) ;
   la page « Ressources » du site est cadrée le 19 novembre 2026 (plus bas,
   « Page « Ressources » »).
   **Terminés, d'après le porteur le 17 novembre 2026 :** les leçons 1, 2 et 3,
   les trois feuilles de recherche, « Mon chapitre » avec sa feuille
   « Un obstacle », et « Le déroulé du projet ».
   **Validés par le porteur le 19 novembre 2026, après relecture :** la fiche
   de l'élève « J'écris sur le site », les quatre affiches et « Le livre-jeu
   et les programmes ». Tous les documents sont donc validés ; la page
   « Ressources » est cadrée en F14 ([page « Ressources »](specifications.md#f14-ressources)). Les mentions « premier jet » et « à relire » ci-dessous
   datent de leur écriture.
   **Déroulé du projet, validé par le porteur le 17 novembre 2026 après relecture et corrections**
   (`ressources/deroule-du-projet/`) : une fiche de deux pages pour
   l'enseignant, tirée du guide, sans nombre de séances ni d'heures (« cela
   varie d'un livre à l'autre », sa demande) ; quatre temps et quatorze
   étapes, chacune avec ce qui sert, marqué par un signe (à imprimer, sur le
   site, dans l'outil, à venir). Les documents à venir y figurent sans lien,
   à sa demande. Les documents à imprimer ne sont liés que lorsque la page
   est servie par le site (`data-pdf`), faute d'adresse publique : le PDF ne
   porte que les liens du site (bibliothèque, modèle d'autorisation, guide).
   Le lien aux programmes n'y est pas, il reste à faire, vérifié au Bulletin
   officiel. La fiche de référence de l'histoire est
   notée « à venir », comme la fonction prévue de l'outil. L'étape de commande
   et de diffusion reste après la mise en page, quand le prix est connu.
   Repris le même jour sur sa relecture : notes des versions retirées, « un
   seul mécanisme de jeu suffit souvent » (un conseil, non une règle),
   « l'orthographe » plutôt que « la langue », la liste « J'ai pensé à »
   nommée, la lecture « dans votre classe ou dans une autre ». Décidé par lui,
   sur mon avis : le signe ✦ de l'application devant les fonctions de l'outil
   qui passent par l'IA (idées de la Préparation, scènes proposées dans
   « Chemins », « Formuler », correction, images créées), sans ligne de plus,
   et en légende « Avec l'IA, facultative ; les élèves n'y ont pas accès » ;
   « payante » n'y figure pas. Nouveau dessin d'en-tête, généré par lui
   d'après mon prompt (Bouquin qui déroule un rouleau dont le chemin mène au
   livre) : retourné pour regarder vers la feuille, à sa suggestion, recadré
   (`commun/images/dragon-deroule.webp`).
   Cinq corrections approuvées et appliquées le même jour après analyse :
   les obstacles sont sélectionnés avant de développer leurs choix, comme
   dans « Mon chapitre » ; la relecture après remise mène à une validation
   ou à une reprise ciblée ; une phrase précise que l'écriture, la relecture
   et les essais se répètent au rythme de chacun ; l'étape 12 devient
   « Préparer la commande et la diffusion » ; l'impression distingue la
   réception de l'exemplaire d'essai, les corrections et la livraison finale,
   sans délai chiffré. Source HTML et PDF actualisés, format de deux pages
   conservé.
   **Leçon 3 « Écrire une scène », validée et clôturée par le porteur le
   17 novembre 2026 après analyse et corrections** (`ressources/lecon-3-scene/`), trois pages, en
   version complète et à compléter. Décidé avec lui avant d'écrire : la
   leçon n'enseigne pas l'outil (valable pour toute classe, une feuille
   imprimée vieillit mal, l'outil a ses aides) ; la scène modèle prolonge la
   rivière des leçons 1 et 2 (le 8, la barque) ; la ponctuation du dialogue
   en simple rappel ; les actions de jeu posées par l'enseignant, si bien que
   l'élève ne les écrit pas. Contenu : d'où part la scène et où elle s'arrête
   (12, ma scène, les choix « ajoutés par l'enseignant, avec ce que le
   lecteur gagne ou perd ») ; quatre moments, à repérer par numéro dans la
   scène 8 (arriver, découvrir, il se passe quelque chose, préparer le
   choix) ; développer : un lieu par les sens, un personnage (le pêcheur de
   la leçon 2), une émotion montrée plutôt que nommée ; « Je m'entraîne »
   (la grotte) ; rester fidèle au livre (façon de raconter et temps, noms de la fiche,
   demander avant d'ajouter) ; glisser un indice ; se relire (consigne et
   « J'ai pensé à », l'histoire, puis l'orthographe). Pris sans lui être
   soumis : la lanterne trouvée à bord (la leçon 2 résume ainsi le 8), la
   forêt plus courte mais inquiétante contre le moulin, deux petits
   exercices en page 3 (réécrire une phrase au « tu » et au présent, un
   indice devant deux portes). Dessin d'en-tête généré par lui
   d'après mon prompt (Bouquin qui écrit dans un cahier, la langue tirée),
   recadré sans être retourné, déjà tourné vers la page
   (`commun/images/dragon-ecrit.webp`).
   Repris le même jour sur sa relecture : les moments de la scène 8 dans
   l'ordre A, C, B, D (l'exercice était trop facile), avec « L'ordre des
   moments peut changer, mais la scène finit toujours au moment de
   choisir » ; « checklist » écarté sur mon avis, accepté par lui : l'élève
   coche « les cases « J'ai pensé à » qui sont dessous » (le titre qu'il voit
   dans l'outil et sur la fiche), l'enseignant lit « la liste de vérification
   de sa consigne » dans le déroulé. Puis, sur son retour (l'ordre mélangé
   ne se voyait pas, le cadre touchait le pied de page) et son idée du
   papier découpé : dans la version à compléter seulement, la scène 8 en
   quatre morceaux à bord pointillé, légèrement de travers, mélangés ; les
   choix restent à la fin, « ajoutés par l'enseignant ». Repris aussitôt à
   sa demande : une seule chose à remplir. Les moments sont numérotés de 1
   à 4 dans leur ordre (arriver, découvrir, il se passe quelque chose,
   préparer le choix), la scène 8 les suit de nouveau dans cet ordre (la
   phrase « L'ordre des moments peut changer » est retirée), et l'élève écrit
   dans un seul rond par morceau le numéro de son moment (morceaux dans
   l'ordre 3, 4, 1, 2). La version complète garde la scène remise dans
   l'ordre, numérotée. Le déroulé la relie.
   Corrections proposées après analyse et appliquées à sa demande le même
   jour : les quatre moments deviennent un modèle de scène à choix, avec
   les ouvertures, fins et suites directes distinguées ; lecture de la
   consigne avant d'écrire, raccords avec toutes les arrivées et exemple du
   pont ou de la barque ; chaque réponse sur le personnage est associée à
   un extrait ; développer signifie ajouter des détails utiles, montrer
   une émotion reste une possibilité, et la colère remplace la fatigue ;
   la forêt et le moulin conduisent tous deux au village, à rejoindre avant
   la nuit ; « façon de raconter » remplace « voix », et la grotte demande
   « au moins deux sens ». Les deux PDF sont recomposés et vérifiés sur trois
   pages, sans débordement, avec la taille du texte et les lignes d'écriture
   conservées. Les deux versions sont validées et la fiche est clôturée par
   le porteur le 17 novembre 2026.
   **Lettre aux familles, validée et clôturée par le porteur le
   18 novembre 2026 après analyse et correction** (`ressources/lettre-aux-familles/`) : deux feuilles en un
   PDF, des pointillés à remplir à la main (pas de version modifiable pour
   l'instant). Décidé par lui : la lettre au début du projet et le bon de
   précommande à la fin, quand le prix est connu ; règlement par chèque à
   l'ordre de la coopérative scolaire. La lettre présente le projet (ce que
   font les élèves, pourquoi, le calendrier, comment aider, le livre) et
   annonce comme joints l'autorisation de diffusion et l'information des
   familles du site, sans les recopier. Le bon : titre, pages et
   illustrations, les deux formules et leur prix, l'achat facultatif (lecture
   en ligne, exemplaire de la classe, aide possible de la coopérative), un
   coupon à découper. Pris sans lui être soumis : aucun renvoi aux
   programmes, un exemplaire qui « reste dans la classe », la mascotte en
   tête (le dragon au livre ouvert, retourné ; le dragon assis). Le déroulé
   la relie.
   **Regroupée le 18 novembre 2026 à sa demande** (« trop de documents, 3 à
   donner ») : au début, une seule feuille recto verso. Au recto la lettre,
   où un paragraphe « L'outil en ligne » résume l'information des familles
   (pas de compte, prénom et code, prénom et textes hébergés en Europe,
   l'IA pour l'enseignant seul et sans prénom, renvoi à la page
   Confidentialité) ; au verso l'autorisation de diffusion, reprise mot pour
   mot du modèle du site (à reprendre si le modèle change). Pris sans lui
   être soumis : la famille rend la feuille entière signée, l'autorisation ne
   pouvant se découper au dos de la lettre sans l'abîmer, si bien que
   l'enseignant garde l'information et l'accord sur la même feuille. Le
   déroulé place la lettre à l'étape 1 et le bon à l'étape 12, où le modèle
   d'autorisation du site n'est plus cité.
   **Réduite à une page le même jour, sur sa relecture** (« enlève tout le
   blabla ») : plus de ligne « au début du projet » ni « au dos de la
   lettre », plus de calendrier (un engagement inutile, les projets durant
   souvent plus que prévu), plus de « Comment vous pouvez aider », plus de
   paragraphe sur l'outil (la démarche tient dans une puce : écrire sur une
   feuille, puis recopier sur le site qui rassemble les scènes). En bas, un
   coupon d'autorisation à découper, la famille gardant la lettre : le livre
   est fait pour être lu par les familles, les proches et peut-être d'autres
   écoles, imprimé et en ligne, « avec un lien réservé aux familles » ou
   « dans la bibliothèque publique du site », l'enseignant rayant avant de
   photocopier ce qui ne sert pas (dit dans le pied de page) ; aucune donnée
   personnelle en dehors du prénom ; une seule autorisation, « J'accepte » ou
   « Je refuse », un refus laissant l'enfant participer au projet sans
   publication de ses textes ni de ses dessins (précisé à la clôture). Le verso et sa reprise du modèle du site sont retirés ; la
   lettre ne suit donc plus ce modèle, qui garde deux autorisations
   distinctes. Repris ensuite sur sa relecture : « éventuels dessins » dans le
   coupon ; dans le bon, plus de nombre de pages ni d'illustrations, plus
   d'aide de la coopérative, le chèque « à l'ordre de … » à remplir ; le bon
   en A5, deux exemplaires côte à côte sur une feuille A4 posée en largeur
   (le second recopié du premier dans la page), le dragon assis à côté de
   la signature. La lettre de début reste en A4, son texte ne tenant pas en
   A5 sans nouvelles coupes.
   **Clôturée le 18 novembre 2026**, après la seule correction retenue lors
   de l'analyse : « En cas de refus, votre enfant participera au projet,
   mais ses textes et ses éventuels dessins ne seront pas publiés. » La
   reformulation annoncée auparavant est abandonnée ; les passages concernés
   sont remplacés par de nouveaux textes. PDF recomposé et vérifié sur deux
   pages, avec les deux bons A5 conservés sur la seconde feuille.
   **Feuille de lecture d'essai, demandée par lui le 18 novembre 2026,
   premier jet à relire** (`ressources/lecture-d-essai/`), « Je teste mon
   chapitre ». Décidé par lui sur trois questions : l'élève désigne une scène
   par son titre (les numéros ne sont fixés qu'à la fin) ; A5, deux par
   feuille A4 posée en largeur ; son seul chapitre, le reste du livre se
   découvrant à la lecture. Contenu : jouer comme un lecteur (trois étapes,
   un rond à colorier par chemin essayé) ; ce qui ne va pas, en lettres
   rangées selon qui répare, d'après le guide (l'élève corrige R raccord,
   N nom ou objet, F faute ; il prévient l'enseignant pour B bloqué,
   M mauvais endroit, A autre), puis un tableau titre de la scène, lettre,
   réglé ; son avis de lecteur, trop facile, bien ou trop difficile, pour
   juger la difficulté du livre. Pris sans lui être soumis : les lettres
   plutôt que des cases (la largeur de l'A5), Bouquin à la loupe en tête,
   sept lignes. **Retirée le même jour à sa demande** (« pas vraiment
   utile ») : dossier supprimé, plus de lien dans le déroulé. Il lui
   préfère une fiche qui dit en deux ou trois lignes comment vérifier, et
   surtout comment le faire sur le site, captures à l'appui (proposée, non
   décidée). Décidé par lui le même jour : la page « Ressources » peut
   proposer aussi des fiches propres à l'outil, à condition de distinguer
   clairement les ressources communes (valables pour toute classe) de
   celles qui servent avec Il était une classe ; seul le guide reste neutre.
   **Fiche de l'élève « J'écris sur le site », demandée par lui le même
   jour, premier jet à relire** (`ressources/sur-le-site/`) : tout le
   parcours de l'élève, sa portée choisie par lui (« tout le parcours »),
   un recto verso. Sept étapes, le texte à gauche et la capture de la vraie
   application à droite : entrer dans la classe, dire qui l'on est, trouver
   sa scène, l'écrire (consigne, « J'ai pensé à », scène d'avant), la
   remettre, reprendre après une remarque, tester son chapitre ; puis un
   encadré « Je vérifie mon chapitre » en trois lignes (tous les choix ; je
   corrige un raccord, un nom, une faute ; je dis à l'enseignant ce qui
   bloque). Marquée « Avec Il était une classe » et du petit dragon. Les
   captures, déjà cadrées, se refont contre le serveur local par
   `npx playwright test --config playwright.local.config.ts fiche-eleve`
   (`app/tests/captures/fiche-eleve.spec.ts`), qui les écrit dans
   `ressources/sur-le-site/captures/` : une série de parcours efface
   `test-results/`. Pris sans lui être soumis : Alice, profil ordinaire,
   plutôt que Bilal, profil d'organisation ; un identifiant de classe
   lisible le temps de la capture ; l'écran « Lire » recadré sur « Notre
   histoire en cours », pour qu'aucun livre réel de la bibliothèque locale
   n'apparaisse. Le déroulé la relie à l'étape 8.
   **Reprise le même jour d'après une relecture de GPT qu'il a transmise**
   (« ajuste avec les différents points »), chaque point vérifié dans le
   code avant de l'appliquer : captures cadrées par le script sur les
   éléments utiles, le bouton à cliquer entouré d'un repère orangé ;
   l'étape 5 montre « Remettre » et « Modifier encore mon texte » (la
   remise se reprend, elle n'oblige pas à attendre) ; l'étape 6 finit par
   « je corrige mon texte en suivant la remarque, puis je clique de nouveau
   sur Remettre » ; l'étape 7 montre « Lire », « Commencer au début »,
   « Revenir au passage précédent » et « Parcours » ; l'adresse
   `iletaituneclasse.com/classe` à l'étape 1 ; une étape 8, « Je laisse la
   place » (« Changer d'élève ») ; dans l'encadré, une scène déjà validée se
   signale à l'enseignant. L'écriture et la lecture d'essai passent sur
   toute la largeur. Pour la capture, la scène de l'essai reçoit un choix
   (sinon « ni choix ni fin » s'afficherait).
   **Affiches pour la classe, demandées par lui le 18 novembre 2026,
   premier jet à relire** (`ressources/affiches/`) : quatre affiches A4
   portrait, une idée chacune, tirées des leçons, lisibles de loin. Décidé
   par lui : ces quatre-là, en A4 (tout est dessiné en formes, la mascotte
   exceptée, si bien qu'elles s'agrandissent en A3 à la photocopieuse),
   toutes faites, sans version à compléter. Une scène de livre-jeu (la
   rivière, ses cinq parties numérotées : numéro, récit, indice, choix,
   renvoi) ; les chemins (branches, carrefour, détour, les schémas de la
   leçon 1) ; inventer des choix (les cinq questions et leurs pistes, un
   choix clair contre un choix qui dévoile) ; j'écris ma scène (les quatre
   moments de la leçon 3, je développe par les sens, je montre l'émotion).
   Écartée sur mon avis : une affiche « Je me relis », que doublerait la
   liste « J'ai pensé à ». Le déroulé les relie à l'étape 8.
   **Reprises le même jour d'après une relecture de GPT qu'il a transmise :**
   affiche 1, repères en lettres A à E (les chiffres se mêlaient aux numéros
   12, 31 et 8), comme dans la leçon 1, le repère de l'indice dans la marge
   à la hauteur du passage souligné, « le renvoi : le numéro de la scène à
   lire ensuite » ; affiche 2, « Trois façons d'organiser les chemins » (et
   non une règle générale), une légende « une scène / un choix », « les
   chemins se séparent, puis rejoignent une même scène » ; affiche 3, sous
   chaque question un exemple de la leçon 2 plutôt que le nom de la piste,
   et la règle « Je dis ce que le héros décide de faire, sans dévoiler ce
   qui lui arrivera » ; affiche 4, « J'écris une scène à choix », l'élève
   auteur partout (« Je raconte l'arrivée du héros », « Je décris ce qu'il
   découvre », « Je raconte ce qui se passe », « Je prépare le prochain
   choix »). Décidé par lui le même jour : la leçon 3 suit les affiches,
   dans ses deux légendes (la scène modèle et les morceaux découpés). Conseil de la relecture,
   non vérifié sur papier : l'A3 au mur, l'A4 près des élèves.
   **Liens avec les programmes, demandés par lui le 19 novembre 2026, premier
   jet à relire** (`ressources/programmes/`, « Le livre-jeu et les
   programmes ») : une feuille A4 recto verso pour l'enseignant, le cycle 3
   au recto, le cycle 2 au verso, rangée en six moments du projet (lire des
   livres-jeux, inventer l'histoire ensemble, écrire, relire et reprendre,
   écrire un livre à plusieurs, faire vivre le livre). À gauche notre voix,
   à droite les programmes de français cités mot pour mot avec leur niveau
   (la phrase du chapeau disant que les programmes ne parlent pas de
   livre-jeu, retirée à sa demande le même jour ; reprise le même jour sur une relecture qu'il a fait faire : progression du CP au CE2 au verso, part écrite de chaque élève dans le livre à plusieurs, cohérence entre les scènes, livre-jeu nommé format et non genre, coupures marquées « […] », « En fin d'année » pour les six ou sept phrases du CE1, une étiquette de niveau par ligne ; le vocabulaire, proposé par cette relecture, n'est pas ajouté, le projet n'en faisant pas un travail à part). Textes officiels lus le même jour (cycle 2 : arrêté du
   22 octobre 2024, BO n° 41 du 31 octobre 2024, annexe 3, en vigueur à la
   rentrée 2025 ; cycle 3 : arrêté du 10 avril 2025, BO n° 16 du 17 avril
   2025, CM1 à la rentrée 2025, CM2 à la rentrée 2026) ; les tableaux en
   colonnes relus avec la position de chaque ligne, pour ne pas citer un
   exemple de réussite comme un objectif ; les 48 citations retrouvées mot
   pour mot par un script dans les textes. Périmètre : le français seul
   (ni EMC, ni numérique, ni 6e). Le déroulé y renvoie dans son chapeau ;
   ses étapes y sont un peu resserrées (la page 2 dépassait après des
   ajouts), et sa ligne de la fiche de l'histoire dit « personnages,
   parties, objets ».
   **« Avant d'imprimer », faite puis écartée par lui le 19 novembre 2026**
   (« pas sûr que cette feuille apporte grand chose ») : une liste à cocher
   de l'enseignant, de la précommande à la commande finale, qui redisait le
   guide (partie 12) et l'étape « Imprimer et partager ». Retirée, avec sa
   ligne dans le déroulé ; ne pas la reproposer.
   **Grille d'évaluation, faite puis écartée par lui le 18 novembre 2026**
   (« pas trop utile ») : une grille de classe, six critères reliés au
   programme du cycle 3. Retirée, avec sa ligne dans le déroulé ; ne pas la
   reproposer.
   Proposés le même jour, non décidés : des affiches tirées des leçons. Déconseillés comme doublons de l'outil : une
   fiche de l'histoire sur papier, un brouillon ou une grille de relecture
   par scène, une feuille pour inventer l'univers.
   - **Découvrir le genre en trois temps, décidé par lui le 13 novembre
     2026 :** découverte (lecture de livres-jeux, « Ma première aventure »
     par exemple), recherche (une feuille que l'élève remplit après avoir lu
     n'importe quel livre de ce type, pour comprendre comment il marche :
     choix, mécanismes, fins), puis leçon, qui structure ce qu'on a trouvé.
     La leçon se fait d'abord ; la feuille de recherche se construit
     ensuite pour faire trouver chacun de ses points.
   - **Deux leçons, demandées par lui le 14 novembre 2026** sur la première
     version (une page, jugée « pas mal » mais trop légère), en premier jet,
     à relire. Chacune existe **en version complète et en version à
     compléter**, tirées d'une même source : les mots à trouver sont marqués
     dans la page (`commun/a-completer.js`), et `composer.mjs` sort les deux
     PDF. Ses demandes, appliquées : « généralement » découpé en scènes
     numérotées (pas « Ma première aventure ») ; les trois formes de chemins
     du guide, en schémas annotés avec leur intérêt ; les choix développés
     en leçon à part ; plusieurs héros aux compétences, en exemple imagé ;
     les sauvegardes, brièvement.
     - **Leçon 1 « Le livre dont tu es le héros »**
       (`ressources/lecon-1-livre-jeu/`), reprise le 14 novembre 2026 sur
       son retour, trois pages : le livre et une scène annotée ; les chemins
       (l'arbre d'abord, défini à sa demande comme le dessin de tous les
       chemins, avec l'avertissement pour un arbre dont rien ne se rejoint ;
       puis les branches, le carrefour et le détour, pour qu'il reste petit) et les fins, avec la sauvegarde, possible et non obligatoire ;
       les règles du jeu (objets, points, dé, le héros, qui peut être
       plusieurs au choix), puis, demandé par lui le 14 novembre 2026, une
       partie 6 « Qui raconte ? À quel temps ? » (le héros est le lecteur,
       « tu », ou un personnage que l'on suit ; présent ou passé ; on garde
       les mêmes dans tout le livre). Version à compléter, à sa demande : les mots à
       placer en italique sous chaque titre, dans le désordre ; des blancs et
       des lignes assez hauts pour écrire à la main ; dans la scène, des
       ronds blancs où l'élève écrit la lettre (A à E, en majuscules) ; dans
       les chemins, seuls les noms des cartes à compléter ; aucune
       définition ni aucun exemple qui nomme la réponse. « Les scènes sont
       mélangées » (pas les numéros). Corrigé : les versions à compléter
       sortaient avec une page grise de trop par feuille (`composer.mjs`
       imprime désormais toujours en mode impression et compte les pages).
     - **Leçon 2 « Les choix »** (`ressources/lecon-2-choix/`), trois
       pages : les règles d'un bon choix ; les cinq pistes du guide, plus
       l'énigme ; quatre sortes de conséquences (bon, mauvais, risqué,
       coûteux) et pourquoi les mélanger ; une situation, la rivière de la
       leçon 1, avec ses quatre choix, chacun avec sa sorte et son indice ;
       une méthode en six étapes ; une liste « Je vérifie mes choix » ;
       « Je prépare un obstacle », rempli en exemple (le garde du château)
       dans la version complète, vide dans l'autre.
       Ajouts de ma part, sans demande : l'énigme, la méthode, la liste de
       vérification et l'entraînement de la page 3.
       Mise en page reprise le 14 novembre 2026 à sa demande, avant le
       contenu : quatre pages (règles et pistes ; conséquences ; la
       rivière et la méthode ; vérification et obstacle à préparer), texte
       à 12 pt, mots à placer sous chaque titre, blancs et lignes à la
       hauteur d'une écriture d'enfant, comme la leçon 1. Le contenu reste
       à relire avec lui.
       Décidé par lui le même jour : l'énigme n'est plus une carte à part ;
       « Observer et réfléchir » devient une grande carte sur deux rangées,
       l'indice vu plus tôt ou l'énigme à résoudre (dans le texte ou dans
       une image), pour revenir aux cinq pistes du guide.
       Décidé par lui le même jour, sur mon avis : la leçon repasse à trois
       pages. Les parties 3 et 4 sont réunies : on part de la situation de
       la rivière, et chaque suite porte sa sorte de choix, sa définition et
       l'indice qui la laissait deviner ; dans la version à compléter,
       l'élève écrit le numéro du choix qui y mène (les numéros ne sont plus
       visibles), la sorte et l'indice. La méthode « Pour inventer mes
       choix » reste dans la leçon. Retirées de la leçon pour la future
       fiche « Mon chapitre », à reprendre là : la liste « Je vérifie mes
       choix » (une raison de choisir ; une phrase qui ne dévoile pas la
       suite ; des conséquences variées ; jamais de punition au hasard ;
       chaque choix mène à une scène qui existe), qui doublait les règles
       de la partie 1, et « Je prépare un obstacle » (un obstacle, trois
       façons de réagir, chacune avec sa conséquence et sa sorte, en
       schéma ; exemple : le garde du château, qui bâille avant la relève).
       Le 14 novembre 2026, il fait réviser le contenu par GPT dans une
       copie, puis la fait substituer à la leçon (copie supprimée) : règles
       reformulées (« risque » au lieu de « au hasard »), rencontre du
       pêcheur placée avant la scène 12, consigne de l'exercice en trois
       étapes, numéros des choix permutés (barque au 8, nage au 44),
       encadré « Donner envie d'hésiter » après la méthode.
   - **Feuilles de recherche, demandées par lui le 14 novembre 2026 :**
     trois feuilles sur le fonctionnement d'un livre-jeu (pas son
     histoire), lu seul ou en classe, dont les questions mènent aux leçons
     (arbre, choix, système de jeu, narration) ; rien encore sur le livre
     que la classe écrira. Ordre retenu sur mon avis : « Bouquin mène
     l'enquête », puis une feuille valable pour tout livre-jeu, puis « Les
     passeurs de brume ».
     - **« Bouquin mène l'enquête »** (`ressources/recherche-bouquin/`),
       quatre pages, quatre temps de recherche (explorer les chemins,
       examiner les choix, des indices et du hasard, jouer avec les
       règles), vingt-trois questions numérotées. Écrite le 14 novembre
       2026 sur ses retours, puis révisée par GPT et reprise le 15 : les
       classes lisent le livre en ligne et y retournent, on cite des
       passages (la mise en page du livre, choix compris) ; l'arbre du
       début à compléter avec des scènes nommées clairement par lui ; qui
       est le héros, « dans cette histoire » ; la scène du bout du couloir
       (choix soulignés, numéros entourés, indices surlignés, avis bon ou
       mauvais justifié) ; les indices du bureau, de la lampe et de la
       lumière ; la faiblesse du héros et le dé ; le compteur de temps ;
       les deux fins ; son avis de joueur. Neuf points visés, donnés par
       lui le 14 novembre. Quatre pages gardées par lui (impression recto
       verso).
     - **« Les passeurs de brume »** (`ressources/recherche-passeurs/`),
       faite le 15 novembre 2026 sur le même modèle, puis révisée par GPT
       le même jour pour ne pas reprendre les mêmes questions que Bouquin
       (sa copie a remplacé l'original, une question en doublon retirée) :
       quatre pages, vingt et une questions ; mise en page commune aux deux
       feuilles dans `ressources/commun/recherche.css`. Ce que la feuille
       apporte en plus : un passage à reconstruire où un chemin n'est
       possible que sous condition (la barque de papa, si Lou a donné une
       fiole au vieil homme) ; « je prévois, puis je vérifie » (choisir avec
       les seuls indices lus, puis explorer les trois suites et noter les
       réserves perdues) ; une énigme de distances à convertir en
       centimètres ; un indice lu plus tôt (« L'eau qui frissonne cache des
       dents ») ; le feu follet reconnu en choisissant d'observer ; la
       faiblesse du héros et ce qui lui permet de réussir (le chant) ; une
       réserve d'huile qui diminue ; trois fins comparées (père retrouvé,
       Lou peut-il chanter). La place des choix, la suite et la raison des
       chemins qui se rejoignent ne se font ici qu'à l'oral, choix accepté
       par lui ; les sortes de choix n'y sont pas demandées.
     - **Numéro de la scène à relire**, ajouté le 15 novembre 2026 à sa
       demande, pour les classes qui lisent en ligne (le lecteur permet
       désormais d'aller vite à un numéro) : sur les deux feuilles, une
       petite étiquette grise « n° 24 » à la fin des questions, des repères
       et des citations qui renvoient à un passage précis, en Andika (zéro
       sans barre). Pas d'étiquette là où elle donnerait la réponse (« quel
       passage nous l'apprend ? », « quelle phrase lue plus tôt ? »), ni
       sur les extraits qui portent déjà leur numéro.
     - **Une image par page, prise dans l'histoire**, demandée par lui le
       15 novembre 2026 : un personnage ou un objet seul, sur fond
       transparent, dans `ressources/commun/images/`. Bouquin est le dragon
       du site : « dragon-regarde », « bouquin-hesite », « bouquin-loupe »,
       puis Miette (« souris-fiere »). Passeurs : Lou et sa lanterne,
       Plume sur un roseau, le feu follet, la lanterne et ses trois fioles.
       Les six nouvelles images sont générées par lui d'après mes prompts,
       recadrées sur leur contenu.
     - **Feuille générale, pour n'importe quel livre-jeu**
       (`ressources/recherche-livre-jeu/`), faite le 15 novembre 2026 sur
       le modèle des deux autres : quatre pages, vingt-sept questions, la
       fiche de l'élève et une version « Ce qu'on attend » pour l'enseignant
       (les réponses dépendent du livre lu ; numéros laissés vides). Mêmes
       quatre temps et mêmes neuf points : le livre, un passage dessiné par
       l'élève (ronds numérotés, flèches) et les chemins qui s'y
       rejoignent ; une scène choisie, la place et le nombre de ses choix,
       la façon de trouver la suite, un avis justifié sur chaque choix (bon,
       risqué, coûteux, mauvais) ; un indice et un choix de réflexion ; les
       règles (points, objets, dé), un choix qui dépend de quelque chose, ce
       qu'on perd ; le héros (qui, temps du récit, force ou faiblesse) ; les
       fins en tableau ; l'avis du joueur. Elle remplace le carnet de lecteur
       du 13 novembre, supprimé le 17 novembre 2026 à sa demande.
       **Révisée les 15 et 16 novembre 2026 dans une copie**, par GPT puis
       par Claude à sa demande ; la copie a remplacé l'originale le
       16 novembre à sa demande (copie supprimée), si bien que le premier
       état décrit ci-dessus n'existe plus. De GPT, pour que la feuille vaille vraiment pour tout
       livre : « Je n'en ai pas trouvé » pour toute la fiche, une scène
       désignée par son numéro ou un petit titre, un exemple de schéma où
       deux chemins se rejoignent et « chaque scène une seule fois »,
       « Je prévois, puis je vérifie » (Avant, Après) à la place des quatre
       sortes de choix, le lien entre l'indice et le choix, « je / tu /
       il, elle », les fins en « oui / en partie / non », le héros en
       page 4, « Repères pour l'enseignant ». De Claude : questions redites
       en mots d'élève (celle de Bouquin pour les chemins qui se
       rejoignent, « Dans cette histoire, qui est le héros ? ») ; « Que
       doit-il réussir ? », dont dépend la colonne « A-t-il réussi ? » des
       fins ; deux choix étudiés au lieu de trois, sur des lignes de 8 mm ;
       aucun texte de l'élève sous 10 pt ; deux questions « À l'oral »
       (les prévisions étaient-elles justes ; un choix qui tourne mal
       fait-il toujours finir l'aventure) ; « autre : » sur la ligne des
       cases ; vingt-huit questions, une quarantaine de lignes à écrire.
       Version enseignant : en cursive, des exemples de réponses tirés de
       Bouquin et des Passeurs ; en petit gris, ce qu'on regarde, dont le
       classement à l'oral des réponses « Après », matière des quatre
       sortes de choix de la leçon 2. Les sortes de choix ne sont donc
       plus demandées à l'élève sur cette feuille.
       **Reprise le même jour sur sa relecture :** « titre » et non « petit
       titre » ; « Choisis une scène qui propose au moins deux choix » dans
       la partie 3, plus au-dessus ; les parties 4 (« Je prévois, puis je
       vérifie ») et 5 (« Je relie un indice à un choix ») fondues à sa
       demande en une seule, « Je cherche des choix différents » : dans
       tout le livre, un choix à trouver si possible pour chacune des cinq
       questions des pistes de la leçon 2 (« Où aller ? », « Comment
       agir ? », « Quel indice utiliser ? », « Que sacrifier ? », « Comment
       réagir ? », sans le nom des pistes, que la leçon donne), et pour
       chacun sa scène, sa phrase et deux rangées de cases (un indice aide à
       choisir : dans la scène, plus tôt dans le livre, je n'en vois pas ;
       après ce choix, le héros : avance, perd quelque chose, tente sa
       chance ; plusieurs cases possibles). Pris sans lui être soumis : la
       seconde rangée de cases, qui prépare les sortes de choix ; huit
       parties au lieu de neuf, donc le héros revenu en page 3 (« Les règles
       et le héros ») et la page 4 aux fins et à l'avis, de nouveau en deux
       questions ; vingt-sept questions, trente-sept lignes à écrire, dont
       douze dans le tableau des fins.
       L'avant et l'après, l'indice recopié et la question de l'énigme ne
       sont plus demandés à part.
       **Dernière reprise, le 16 novembre 2026, sur sa relecture** (après
       une retouche faite entre-temps dans la source : seconde rangée en
       « Ce choix : fait avancer, coûte quelque chose, dépend du hasard »,
       gardée). Plus de consigne générale (« Je n'en ai pas trouvé », scène
       par numéro ou titre) : chaque question concernée le dit. Partie 1 :
       « Ton livre a … pages et … scènes numérotées », pour distinguer pages
       et numéros. Partie 2 : partir du début de l'histoire, consigne d'une
       phrase, exemple qui part du 1 (1 → 15 ou 8 → 23) avec une légende
       (un rond, une scène et son numéro ; une flèche, un choix), sans « … »
       ni « fin » ; « Colorie les scènes où plusieurs chemins se rejoignent,
       s'il y en a » ; « Dans ton livre, les chemins se rejoignent : souvent,
       parfois, jamais » puis « À ton avis, pourquoi l'auteur a-t-il fait
       ainsi ? ». Partie 4 : trois questions seulement (« Où aller ? »,
       « Comment agir ? », « Comment réagir ? »), annoncées par la consigne
       (un choix qui fait décider le héros) ; « Ce qui aide à choisir : un
       indice, le bon sens, un objet, autre, rien » ; puis la question de
       l'indice, venue de la partie 5 (« Souvent, un indice aide à
       choisir… »). Partie 5 de nouveau « Je découvre les règles du jeu »,
       avec la case « choisir son héros et ses compétences » et la
       compétence parmi ce dont la suite peut dépendre. Question 23 : « oui /
       non », puis « Si oui, donne un exemple ». « Rien » parmi ce qui aide
       à choisir est de Claude (repérer un choix au hasard, que la leçon 1
       juge injuste). Vingt-huit questions.
   - **« Mon chapitre », demandée par lui le 15 novembre 2026**
     (`ressources/mon-chapitre/`), premier jet, à relire : la feuille où
     l'élève prépare son chapitre avant d'écrire, sans rien rédiger, et d'où
     l'enseignant tire les arbres et les consignes (guide, parties 5 et 7).
     Deux pages. Page 1, « Mon chapitre » : le chapitre en bref (où, qui,
     ce que le héros doit réussir) ; le chemin du héros, du début à la fin
     décidés avec la classe, avec quatre obstacles en une ligne chacun ; ce
     que le héros peut gagner ou perdre, en lignes libres, les règles
     changeant d'un livre à l'autre. Page 2, « Un obstacle », à photocopier
     une fois par obstacle : ce qui empêche le héros d'avancer, puis trois
     façons de réagir, chacune dans sa fiche (« Si le héros… », « alors… »,
     ce qu'il gagne ou perd, l'indice, la sorte de choix à cocher), et la
     liste « Je vérifie mes choix », reprise de la leçon 2 et réduite à
     quatre points. Décidé par lui le même jour, sur trois questions : les
     trois choix en blocs sur toute la largeur, l'un sous l'autre (ni
     colonnes, ni tableau) ; après la conséquence, des cases à cocher,
     l'élève ne traçant aucun lien ; une feuille vierge (version à
     compléter) et un exemple rempli à la main (version complète : « La
     route du château », l'obstacle du garde), tirés de la même source.
     Pris sans lui être soumis : document valable pour tout livre ; le
     rappel des cinq pistes en une ligne ; « Il gagne / perd » et
     « L'indice » dans chaque choix ; pas de notice pour l'enseignant sur la
     feuille.
     Repris le même jour sur sa relecture (« du très bon travail ») :
     « Prénom(s) » ; quatre obstacles en page 1, le nombre gardé dépendant
     de ce qui est demandé (« J'imagine plusieurs obstacles. Ensuite, nous
     choisirons ceux que je garde. ») ; « c'est une fin » retirée, une fin
     n'arrivant guère qu'après un dé raté ou un point perdu : « Ensuite »
     garde les deux suites courantes (« il continue », « il revient à
     l'obstacle ») et une ligne « autre : » pour le reste (lancer de dé,
     scène qui en découle, fin), sans prétendre couvrir tout l'arbre, que
     l'enseignant construit ; dans la liste, « Un indice ou le bon sens aide
     à choisir. ». Dans l'exemple, le troisième choix devient un choix
     risqué, où le dé décide (les deux cases cochées).
     Demandé par lui ensuite : un troisième PDF,
     `mon-chapitre-obstacles.pdf`, la feuille « Un obstacle » vierge deux
     fois, à imprimer en recto verso ; tiré de la même source (la page
     l'annonce par une balise « tirage », que `composer.mjs` lit).
     Page « Un obstacle » révisée par GPT dans la source, puis reprise le
     même jour sur mon avis, qu'il accepte (« Oui, fais-le ») : gardés de
     GPT, les choix A, B, C dans la marge, sans trait entre eux (« Le
     lecteur en choisira une ») ; « Ce qui change » à la place de « Il
     gagne / perd » ; « Suite » avec une case et une petite ligne par issue
     (« continue », « revient ici », « autre »), où l'on écrit quand ou où
     (« 4 à 6 », « 1 à 3 ») ; la liste de vérification en cinq points ;
     l'exemple sans points de volonté. Repris : lignes d'écriture de 8 mm
     (7 chez GPT), cases et textes à leur taille d'avant, « Ce qui aide à
     choisir » sur une ligne, ligne « autre » d'environ 5 cm, « Les
     conséquences sont variées » remise dans la liste, « avant la nuit »
     remis dans le but du chapitre, une seule sorte cochée par choix dans
     l'exemple (bon, coûteux, risqué) et « (plusieurs cases possibles) »
     retiré, source et feuille de style réécrites en une seule couche.
     Décidé par lui ensuite, sur son idée : « Suite » donne le numéro de
     l'obstacle — « continue au n° __ », « recommence ici », « autre : » —,
     les petites lignes sans étiquette n'étant pas claires. Retenu sur mon
     avis : « recommence ici » (« recommence » seul pouvant se lire « le
     chapitre ») ; avec un dé, les deux cases cochées, la condition étant
     déjà dans « alors » ; au dernier obstacle, « autre : fin du
     chapitre », à dire à l'oral. Demandé par lui aussi : le numéro de
     l'obstacle dans un grand carré en haut à droite, à la place de la
     souris ; le champ « Obstacle n° » de la ligne du chapitre est retiré.
6. **Cycle 2, idées non décidées :** écoute à voix haute de la consigne et du
   livre par la synthèse vocale du navigateur ; connexion simplifiée des
   élèves par QR code ou carte (F06.4, question ouverte). Les tablettes,
   fréquentes en cycle 2, restent non vérifiées (V14).
7. **Faire connaître le site :** effort commercial, pas de développement ;
   décidé par le porteur, une fois l'outil complet avec ses aides.
8. **Version anglaise :** en dernier, quand le français est stabilisé par
   l'usage. *(Révisé le 28 novembre 2026 : l'anglais, l'allemand,
   l'espagnol et l'italien s'ouvrent ensemble, sans attendre,
   [plus bas](#langues-f16-28-novembre-2026).)*

Ajouté hors de cet ordre, souhaité par le porteur dans un futur proche :

- **Fiche récapitulative de l'histoire :** demandée le 28 octobre 2026
  (guide « Comment écrire un livre dont vous êtes le héros », partie 8). Une
  fiche construite à partir de la Préparation (univers, enjeu, personnages et
  leur description, lieux, objets), à afficher ou à imprimer, qui fixe les
  noms et les détails pour toute la classe. Rien n'est spécifié : contenu,
  place, mise à jour quand un élève ajoute un personnage ou un objet, ce que
  l'élève en voit, à régler par un entretien court.

### Bibliothèque publique (F15)

- **Autorisée le 25 octobre 2026,** pour elle seule, après l'entretien validé
  le même jour (`90b6b5e`) ; les règles sont dans
  [F15](specifications.md#f15--bibliothèque-publique-des-livres), qui fait
  foi, avec ses critères F15-AC01 à AC20, et ses révisions en F01.1, F12.1,
  F12.3 et F14.
- **Construction :** en local, un commit par lot, rien poussé sur `main`, ni
  migration appliquée à la vraie base, ni donnée de production modifiée sans
  sa demande ; aucun service payant. Au début de chaque lot : ce qu'il
  construit, le contenu de sa migration, ce qui paraît perfectible ; un
  changement de règle se dit avant de coder. Les écrans sans maquette se
  conçoivent avec impeccable et se critiquent en deux lectures sur des
  captures du serveur local ; les pages d'administration, avec impeccable
  seul.
- **Lots, découpage proposé le 25 octobre 2026,** revu sur celui du porteur :
  ses lots 1 et 2 réunis, parce qu'ils font un seul écran, « Imprimer et
  partager », qui se conçoit et se critique une fois ; la fin d'année
  déplacée avec la bibliothèque côté élève, parce que les deux changent les
  mêmes fonctions de la base qui servent les postes.
  1. **Partager en privé ou en public :** le volet « Partager » en deux
     façons, « Privé » (les comptes des élèves) et « Public » (la
     bibliothèque), sans création d'un lien seul (un lien déjà ouvert se
     coupe, rien de plus) ; « Proposer à la bibliothèque » : la version
     publiée figée à part, la règle des conditions du partage, la
     présentation et « ✦ Proposer », l'attestation selon le mode, une seule
     proposition en attente par projet, les états (en attente, publié,
     refusé, mise à jour en attente) ; le modèle d'autorisation réduit à la
     ligne « dans la bibliothèque du site » et la clause des conditions
     d'utilisation (F15-AC01, AC02, AC06, AC08, AC15, AC17, AC18).
     Migration `bibliotheque_des_livres`. **Construit le 25 octobre 2026,**
     migration en base locale seulement : table `publications`, lue par
     l'adulte, écrite par le serveur seul ; `domaine/bibliotheque.ts`
     (adresse, présentation, états), `serveur/publication.ts`, l'aide
     « presentation » (Sonnet 5.5) ; écran dans
     [design](design.md#bibliothèque-publique-f15-construite-25-octobre-2026).
     Précisions prises en construisant : une seule case, l'attestation, les
     points à relire dans sa bulle ; la présentation obligatoire, 400
     caractères ; la dernière présentation gardée après un refus
     (`derniere_presentation`), pour la corriger plutôt que la réécrire ;
     « Noms affichés » vaut pour les deux façons ; le rappel du partage privé
     ne parle plus des autorisations des familles, qui ne visent que la
     bibliothèque ; un lien ouvert avant le 25 octobre se coupe, « Changer de
     lien » disparaît (le test de F12-AC11 avec lui) ; les parcours du lecteur
     ouvrent un tel lien en base. Le modèle d'autorisation, sa ligne de
     l'aide, les conditions (« La bibliothèque du site ») et la réponse de
     l'aide sur les familles sont réécrits. Pour la critique,
     `playwright.local.config.ts` prend les captures contre le serveur local
     déjà lancé, sans recompiler.
  2. **Relecture :** l'analyse par l'IA (Sonnet 5.5, dans `modeles.ts`),
     lancée à chaque proposition, payée par le porteur sans étoile débitée,
     comptée dans la dépense de l'administration ; la page « Bibliothèque »
     de l'administration et sa ligne « 2 livres à relire » ; « Publier »,
     « Refuser » avec motif et trois phrases prêtes, les courriels ; les
     passages changés d'une mise à jour, chaque point ouvrant son passage
     (F15-AC03 à AC05, AC07). Coût réel mesuré sur un livre d'essai.
     Migration. **Construit le 25 octobre 2026,** migration
     `relecture_des_livres` en base locale seulement (rapport, son état, sa
     date, son coût) ; `serveur/relecture-des-livres.ts`, l'aide
     « relecture » (Sonnet 5.5), la page `/admin/livres` et son lecteur
     ouvert sur le passage d'un point. **Coût réel,** mesuré sur « Le
     labyrinthe oublié » en local : 213 passages et 20 images, 49 900 jetons
     lus, 0,104 dollar, 8,5 secondes. Précisions prises en construisant :
     l'analyse part après la réponse de « Proposer » (`after`, 300 s au
     plus), « Relancer l'analyse » sur un échec ; ni la page des auteurs ni
     la ligne de la page de titre ne partent (la promesse « jamais un prénom
     d'élève » de F13 tient), une photo de classe en page des auteurs n'est
     donc relue que par le porteur ; 20 images au plus, en vignette ; un
     point sur une image ouvre le passage qui la montre ; le rapport ne
     s'écrit que sur la proposition qu'il a lue ; le refus combine une des
     trois phrases prêtes et une précision ; la page « Confidentialité » dit
     ce qui part. Premier essai réel : quatre points, tous « texte dans une
     image » (une faute sur une pancarte, un code de cadenas qui ne
     correspond pas à l'énigme), utiles au porteur.
  3. **La page `/bibliotheque` :** cartes, tiroir, adresse de chaque livre
     tirée du titre à la première publication ; « Les plus récents » et
     « Les plus aimés », filtres d'âge et de type, recherche ; la lecture par
     le lecteur existant, sous `/lire` ; plan du site, `llms.txt`,
     `robots.txt`, les adresses des livres fermées aux moteurs ; la mesure
     sur `/bibliotheque` seule ; le lien « Bibliothèque » de l'accueil et du
     pied des pages publiques (F15-AC11, AC12). **Construit le 26 octobre
     2026,** sans migration : `domaine/bibliotheque-publique.ts` (demande,
     tri, filtres, recherche sans accents), `serveur/bibliotheque-publique.ts`
     (la clé de service, rien d'autre que la version publiée),
     `(public)/bibliotheque/` et son tiroir, `/lire/bibliotheque/[adresse]`,
     les images par `/images/publie/` ; écrans dans
     [design](design.md#bibliothèque-publique-f15-construite-25-octobre-2026).
     Précisions : la recherche, les filtres et le tri vivent dans l'adresse
     (une recherche se partage, le formulaire marche sans JavaScript) ;
     « Bibliothèque » dans l'en-tête des pages publiques, l'accueil compris,
     et une colonne « Lire » au pied ; les robots des IA lisent
     `/bibliotheque$` seule ; la mesure écarte toute adresse qui ne se mesure
     pas, même atteinte sans recharger ; une adresse inconnue dit « Ce livre
     n'est plus dans la bibliothèque. » et mène aux autres livres ; le lecteur
     garde la lecture sur l'appareil et porte un retour « Bibliothèque ».
  4. **Les cœurs :** dans le tiroir et après la fin, un par navigateur sans
     compte, une limite par adresse réseau, le nombre caché à zéro
     (F15-AC13). Migration. **Construit le 26 octobre 2026,** migration
     `coeurs_des_livres` en base locale seulement : table `coeurs` lue et
     écrite par le serveur seul, nombre tenu sur `publications`, fonction
     `donner_un_coeur` ; `serveur/coeurs.ts`, l'adresse `/coeurs`, le
     composant `Coeur`. Précisions : l'identifiant du navigateur et l'adresse
     réseau ne sont gardés qu'en empreinte, salée par la clé de l'application ;
     une limite atteinte ne dit rien au lecteur ; le cœur donné est plein de
     canard (« ce qui est coché »), non rouge ; la carte porte « · ♥ 12 », sauf
     à zéro ; après la fin, « Ce livre t'a plu ? » et le cœur, en récit
     classique au bout du dernier chapitre ; la page « Confidentialité » dit
     l'identifiant et la limite.
  5. **Retirer et signaler :** « Retirer de la bibliothèque » par
     l'enseignant, le retrait par le porteur avec motif et courriel, la page
     neutre, les cœurs retrouvés ; « Signaler ce livre » dans le tiroir,
     l'accusé de réception, la ligne « 1 signalement » (F15-AC09, AC10,
     AC14). Migration. **Construit le 26 octobre 2026,** migration
     `retrait_et_signalements` en base locale seulement : trois colonnes de
     retrait sur `publications`, table `signalements` lue et écrite par le
     serveur seul ; `serveur/signalements.ts`, le formulaire du tiroir, les
     sections « Signalements » et « Dans la bibliothèque » de `/admin/livres`.
     Précisions : avant toute publication, le même geste retire la
     proposition (« Retirer la proposition… ») ; un retrait efface aussi la
     mise à jour en attente et le dernier refus ; l'adresse de réponse est
     demandée (sans elle, ni accusé ni réponse) ; cinq signalements par heure
     au plus depuis une même connexion ; le retrait du porteur traite les
     signalements du livre ; un livre republié remonte en tête des « Plus
     récents » ; les conditions d'utilisation et la page « Confidentialité »
     disent le signalement.
  6. **« Lire » côté élève :** une classe terminée garde « Lire » seul
     jusqu'à sa suppression ; après les livres de l'enseignant, ceux de la
     bibliothèque de l'âge de la classe, jamais « Adultes » ; le réglage de
     la classe ; les cœurs par profil (F15-AC16, AC20, F01-AC18 révisé).
     Migration. **Construit le 26 octobre 2026,** migration
     `lire_cote_eleve` en base locale seulement : des fonctions « lisibles »
     qui admettent une classe terminée (le travail reste gardé par
     `classe_du_poste`, inchangée), les règles de lecture du poste réécrites
     avec elles, `ouvrir_poste` et `etat_poste` (qui dit l'année terminée),
     `classes.bibliotheque_dans_lire`, et quatre fonctions du poste pour la
     bibliothèque (liste, livre, lecture gardée, cœur par profil). Côté
     application : `contexteDeTravail` renvoie à « Lire » toute page de
     travail d'une classe terminée, la barre n'y a plus « Mon travail » ;
     « La bibliothèque » sous « Livres à lire » ; `/travail/lire/bibliotheque/` ;
     la fiche « Lire » de la page de la classe. Précisions : les livres que
     l'enseignant propose déjà ne se répètent pas dans la bibliothèque ;
     « À mes classes » reste proposé avec une classe en cours (F12-AC24),
     une classe terminée continuant de lire ce qui lui était ouvert ; les
     lectures d'élèves dans les livres de la bibliothèque restent après la
     suppression de leur classe (peu de données) ; « Terminer l'année » le
     dit dans son dialogue.
  7. **Accueil, conversion et essai :** « Livres de l'accueil » choisis parmi
     les livres publiés (F14-AC40 révisé, F15-AC19) ; la conversion des deux
     livres du porteur, en local seulement, en ligne à sa demande ; un essai
     de bout en bout et le mode d'emploi « Essayer la bibliothèque » dans
     `app/README.md`. Migration. **Construit le 26 octobre 2026,** migration
     `accueil_depuis_la_bibliotheque` en base locale seulement : chaque livre
     de l'accueil se désigne par son projet ; l'administration propose tous
     les livres publiés, de tous les comptes ; l'accueil mène à
     `/lire/bibliotheque/…`, et la couverture déposée sert aussi dans la
     bibliothèque. `npm run bibliotheque:accueil` publie les deux livres du
     porteur avec leur présentation (dans le script, à lui faire valider) et
     coupe leur lien, dont le code mène désormais à leur adresse ; essayé en
     local. Parcours `bibliotheque-de-bout-en-bout` ; mode d'emploi dans
     `app/README.md`, « Essayer la bibliothèque (F15) ». Précision : le texte
     du passage 27 de l'accueil ne garde « mes élèves » que pour des livres du
     porteur. **En ligne le 26 octobre 2026, à sa demande :** vraie base
     sauvegardée, les six migrations appliquées par Claude (ne plus les
     modifier), code poussé jusqu'à `9a18596`, vérification passée ; la
     conversion (`bibliotheque:accueil -- --production --oui`), refusée à
     Claude par le contrôle des permissions, lancée par lui : les deux livres
     publiés, l'accueil les montre de nouveau après la régénération de sa
     copie en cache (cinq minutes au plus). Parcours Playwright non rejoués
     avant la mise en ligne (types, lint, tests unitaires et de base passés).

### Couverture faite sur le site (F11.4, F15)

- **Autorisée le 26 octobre 2026,** pour elle seule, après l'entretien validé
  le même jour (« je valide l'ensemble ») ; les règles sont dans
  [F11.4](specifications.md#f114--intérieur-du-livre-pages-de-présentation-et-couverture),
  « Couverture faite sur le site », qui fait foi, avec ses critères F11-AC110
  à AC117, et ses révisions en F10.2, F14-AC40 et F15.
- **Construction :** en local, un commit par lot, rien poussé sur `main`, ni
  migration appliquée à la vraie base, ni donnée de production modifiée sans
  sa demande ; aucun service payant de plus. Au début de chaque lot : ce qu'il
  construit, le contenu de sa migration, ce qui paraît perfectible ; un
  changement de règle se dit avant de coder. Les tests n'appellent jamais la
  vraie IA ; un seul vrai appel, au lot 1, mesure le coût d'une couverture.
  Les écrans sans maquette se conçoivent avec impeccable et se critiquent en
  deux lectures sur des captures de `npm run captures` ; la page
  d'administration, avec impeccable seul.
- **Lots, découpage proposé le 26 octobre 2026 :**
  1. **La couverture du projet :** le bloc « La couverture » dans la colonne de
     droite de « Imprimer et partager », dans les deux volets, à la place de
     « La couverture, chez l'imprimeur » ; « Écrire sur la couverture » (cases
     et textes modifiables, flèche ronde, aide « Dites où placer le
     texte… ») ; « Pour imprimer » ou « Pour le site » ; « ✦ Créer la
     couverture », une image à 1824 × 2560 ou 1024 × 1440, avec le style, le
     héros absent, les portraits retenus et les textes mot pour mot, créée
     côté serveur pendant qu'on continue, posée d'office avec « Annuler » ;
     « Copier le prompt » et « ✦ Proposer la description » avec les textes ;
     « Importer une couverture », la couverture entière coupée à sa face
     avant ; le téléchargement JPEG, avec l'avertissement d'une image peu
     définie (F11-AC110 à AC113 pour le bloc, AC116). Migration
     `couverture` : dans `projets`, l'image de couverture (une image du
     projet, `on delete set null`), ses textes demandés (`jsonb`, vide pour
     une couverture importée), son usage (`imprimer` ou `site`) ; la cible
     `couverture` des demandes d'images. **Coût réel d'une couverture
     « pour imprimer » mesuré par un vrai appel**, donné en une ligne.
     **Construit le 26 octobre 2026,** migration `couverture` en base locale
     seulement (dans `projets` : `couverture_id`, une image du projet par la
     même clé que l'image de repérage, et `couverture_cases` ; dans `images` :
     `textes_demandes` ; la cible `couverture`) ; `domaine/couverture.ts`, la
     partie « couverture » de `serveur/images-creees.ts`, l'aide d'image
     `couverture`, `_livre/Couverture.tsx` à la place de
     `PromptCouverture.tsx`. **Coût réel :** 0,084 dollar et 22 secondes pour
     une couverture « pour imprimer », environ 8 ✦ (estimée à 20 à 25). Écran
     critiqué en deux lectures (28/40 et 25/40) et corrigé : l'import sous la
     vignette, « Trop floue pour l'imprimeur » avec sa bulle et « La recréer
     pour imprimer », « Assez fine pour l'imprimeur » sinon, le bouton qui dit
     « Création en cours… », le lien avec le PDF dans la bulle du titre.
     Précisions prises en construisant : avec des textes cochés, le prompt ne
     rappelle plus le titre du livre (le modèle l'écrirait à la place d'un
     titre retouché) ; « Retirer » la couverture et « Importer une autre »,
     avec « Annuler » ; une couverture créée a sa vignette réduite côté
     serveur (sharp) ; jamais proposée à la bibliothèque d'images ; une
     demande de couverture ne met pas le signe d'attente sur la carte du
     projet ; quatre minutes au plus pour la créer ; le sous-titre ne se
     propose que si la page de titre en a un ; le prix par demande reste
     caché (F14), malgré les deux lectures qui le demandaient.
  2. **La couverture dans les versions et la relecture :** la couverture
     figée dans la version partagée et dans la version publiée (son image,
     ses dimensions, ses textes demandés), servie avec les images de la
     version ; son changement compte dans « le livre a changé » ; la vignette
     et « Changer » du panneau « Proposer à la bibliothèque », ou « Sans
     couverture, la bibliothèque montre la page de titre. » ; l'IA de la
     relecture lit la couverture en premier, avec les textes demandés, et
     signale celui qui en diffère ou qui est mal écrit ; « Seule la
     couverture a changé » dans la file (F11-AC113, AC115). Sans migration
     prévue, la version étant un `jsonb`. **Construit le 27 octobre 2026,**
     sans migration : `couverture` dans la version (`domaine/partage.ts`),
     lue par `contenuDuLivre` et portée par l'instantané, ajoutée par
     `versionsDe` avec son image ; l'empreinte de lecture, que garde le PDF,
     l'ignore (le PDF ne contient pas la couverture) ; la relecture la met en
     tête des images, « en couverture », et dit au modèle ses textes demandés,
     ou qu'une couverture importée porte ses textes ; la file dit « Seule la
     couverture a changé », ou « La couverture a changé aussi » ; le panneau
     « Proposer » montre sa vignette et « Changer », ou « Sans couverture… » et
     « Faire la couverture », qui ramènent au champ du bloc ; la page
     « Confidentialité » dit que la couverture part à la relecture avec ses
     textes. Précision : une version figée avant ce lot n'a pas de couverture,
     ce qui revient à « sans couverture ».
  3. **Où elle se montre, et l'accueil :** la carte et le tiroir de
     `/bibliotheque`, l'accueil, « Lire » côté élève (livres de l'enseignant
     et de la bibliothèque), l'aperçu de partage de
     `/bibliotheque/[adresse]` (og:image) ; « Reprendre la couverture » dans
     la forme « Image pleine page » de la page de titre ; le dépôt de face
     avant retiré de l'administration, et `npm run couvertures:accueil`, qui
     pose chaque face avant déjà déposée en couverture de son projet et de sa
     version publiée, à blanc puis `--oui`, `--production` à sa seule demande
     (F11-AC114, AC117). Migration seulement si la conversion la demande ;
     la colonne de la face avant déposée reste jusqu'à la conversion en
     ligne, retirée ensuite par une migration à part. **Construit le
     27 octobre 2026,** migration `couverture_dans_lire` en base locale
     seulement (`livres_du_poste` et `bibliotheque_du_poste` refaites, avec
     la couverture de la version) ; la bibliothèque, son tiroir et l'accueil
     lisent `version->couverture`, servie par `/images/publie/…` ; l'adresse
     d'un livre la donne en `og:image` ; « Lire » la montre seule, bord à
     bord, à la place de la page de titre ; « Reprendre la couverture » dans
     la forme « Image pleine page » de la page de titre ; le dépôt de
     l'administration, son adresse et `/images/accueil/…` retirés ;
     `npm run couvertures:accueil` (à blanc en `--production`, puis `--oui`)
     inscrit chaque face avant en JPEG parmi les images de son projet, la
     pose en couverture du projet et de sa version publiée, sans relecture
     (elle était déjà en public), puis l'oublie et l'efface ; un projet qui a
     déjà sa couverture la garde. Essayé en local : « Électro Nick » et
     « Bouquin mène l'enquête » ont reçu leur face avant. Précision : les
     faces avant déposées font 666 points de large, assez pour le site, trop
     peu pour l'imprimeur (l'avertissement le dit). La colonne
     `livres_de_l_accueil` garde ses entrées sans la face avant.
  4. **Essai de bout en bout :** un parcours de la création à la
     bibliothèque, sans vraie IA ; les captures des écrans touchés à 1366 et
     à 390 ; le mode d'emploi « Essayer la couverture » dans `app/README.md`,
     avec l'ordre de la mise en ligne (sauvegarde, migration, code,
     conversion). **Construit le 27 octobre 2026,** sans migration ni code de
     l'application : `couverture-de-bout-en-bout` (décrire sans rien écrire,
     créer, partager, proposer avec la vignette, publier, retrouver la
     couverture dans la bibliothèque, en `og:image` et dans « Lire ») ; les
     captures 1701 à 1734 (`npm run captures -- couverture`) ; le mode
     d'emploi « Essayer la couverture (F11.4) » dans `app/README.md`. La suite
     complète n'est pas rejouée : le code n'a pas changé depuis celle du lot 3
     (443 parcours passés, la séance d'essai rejouée seule).
- **État au 27 octobre 2026 :** les quatre lots et le lot « Aides sans
  indication » construits en local, un commit par lot ; deux migrations,
  `couverture` et `couverture_dans_lire`, en base locale seulement ; rien
  poussé sur `main` ni appliqué à la vraie base ; la conversion des faces
  avant essayée en local seulement. Coût réel d'une couverture « pour
  imprimer » : 0,084 dollar, environ 8 ✦. **En ligne le 27 octobre 2026, à sa
  demande :** vraie base sauvegardée (`sauvegardes/2026-10-27-10-42`), les deux
  migrations appliquées par Claude (ne plus les modifier), code poussé jusqu'à
  `650439d` (avec trois commits du passage 27 de l'accueil, d'une autre
  conversation), puis `couvertures:accueil -- --production --oui` : « Électro
  Nick » et « Bouquin mène l'enquête » ont leur face avant pour couverture ;
  la bibliothèque, l'aperçu de partage et l'accueil (après sa copie en cache,
  cinq minutes) les montrent.
- **Aides sans indication (F13, « Jamais de refus faute de texte »),**
  décidé par le porteur le 27 octobre 2026, lot à part après le lot 1 : les
  aides qui refusent aujourd'hui quand rien n'est écrit proposent d'après le
  contexte — description d'une image de scène, « ✦ Formuler » la consigne,
  ✦ du titre, idées de choix, « ✦ Écrire » une scène vide, « Repérer les
  personnages », fiche visuelle ; les boutons qui créent une image restent
  éteints sans prompt écrit (deux clics, d'abord le prompt). La couverture
  l'applique déjà au lot 1. Un test par aide, contre la base et l'IA simulée.
  **Construit le 27 octobre 2026,** sans migration : les refus « Écrivez
  d'abord… » retirés côté serveur (consigne, titre, écriture, idées de choix,
  description d'une image de scène, repérage des personnages, fiche visuelle)
  et côté page (« Formuler », « Écrire ») ; la consigne et le titre reçoivent
  les phrases des choix qui mènent à la scène, l'écriture et la description
  le titre de la scène, la description aussi sa consigne, le repérage des
  personnages le plan et ses résumés ; la consigne et l'écriture sans
  indication restent au plus près du titre et des choix, sans inventer la
  suite (F13-AC32 ; F13-AC07 et AC23 révisés).
- **Motifs du découpage :** le bloc est un seul écran, conçu et critiqué une
  fois, avec ce qui le fait marcher ; les versions et la relecture changent
  les mêmes fonctions du partage et de la publication ; tout ce qui montre la
  couverture se change ensemble, la conversion de l'accueil avec, puisqu'elle
  retire l'ancienne source.

### Colonne de navigation de l'adulte (F06.5, 8 novembre 2026)

- **Décidée et autorisée le 8 novembre 2026** (« Je valide et tu peux aussi
  coder »), après un point sur la navigation une fois connecté : règle en
  [F06.5](specifications.md#f065--suivi-du-travail-et-accès-aux-scènes),
  F06-AC98 à AC104, qui fait foi ; formes dans `design.md`, « Colonne de
  navigation de l'adulte ». Construction en local, un seul lot, rien poussé
  sur `main` ni appliqué à la vraie base sans sa demande.
- **Contenu :** la colonne à gauche remplace la barre du haut et l'en-tête
  du projet ; l'onglet d'où l'on vient désigné dans le chapitre et la scène ;
  le nombre de scènes à valider sur « Suivi » ; la classe ouverte depuis le
  projet et le projet depuis la classe, « Changer de classe » dans les
  réglages du projet ; « Mes projets » rangé par dernière ouverture ; le
  bouton « Aide » toujours à droite du titre de la page ; les trois
  « Réglages » nommés.
- **Migration** `ouverture_des_projets` (base locale seulement) : une date de
  dernière ouverture sur chaque projet, posée quand l'adulte l'ouvre ; au
  départ, seul le dernier projet ouvert de chaque compte en reçoit une.
- **Précision prise en construisant :** le repli de la colonne est gardé sur
  l'ordinateur (un témoin du navigateur), non sur le compte : l'enseignant
  passe d'un portable d'école à un grand écran chez lui, et le repli dépend
  de l'écran.
- **Construit le 8 novembre 2026,** en local, migration appliquée à la base
  locale seulement, rien poussé : `EspaceAdulte` (la colonne et la barre mince),
  `ColonneDuProjet` posé par chaque page du projet avec l'onglet d'où l'on
  vient, `DansLaTete` qui met « Aide » (et « Projeter » dans la Préparation)
  dans la ligne de titre, parcours `colonne.spec.ts` (F06-AC98 à AC104).
  Autres précisions prises en construisant : la colonne est un bloc et non un
  `aside`, les panneaux restant les seuls compléments de la page ; le titre du
  projet, dans la colonne, mène à son dernier onglet ; « Réglages du projet »,
  hors des pages du projet (« Mes projets », une classe), ouvre le projet sur
  son dernier onglet, réglages ouverts ; « Lire à l'essai » utilise le signe
  de l'œil (voir), le livre restant à l'onglet Livre ; la scène ouverte
  depuis le Suivi note « Suivi » comme dernier onglet du projet (elle notait
  « Parties et chapitres ») ; le fil de la scène perd « / S001 », sa
  référence étant juste dessous ; le bouton de la page des fiches devient
  « Réglages des feuilles », comme son panneau, et le volet de « Mettre en
  page » « Réglages du livre » ; une classe passée supprimée ne se lit plus
  sous le titre du projet (« Sans classe »), sa page n'existant plus ; toute
  modification d'une classe relit la colonne. Suite complète des parcours
  passée le 8 novembre 2026 (455, dont les reprises des sélecteurs liés à
  l'ancienne barre) ; commitée le 9 novembre 2026 à sa demande, puis mise en
  ligne le même jour à sa demande : vraie base sauvegardée,
  `ouverture_des_projets` appliquée (ne plus la modifier), code jusqu'à
  `582ce3b`, vérification de la vraie base passée.
  Repris le même jour à sa demande : « Réglages du projet » en page
  (`/projet/…/reglages`), et le schéma « Chemins », qui passait sur la
  colonne, mesuré sur la page et non sur la fenêtre ; décidé par lui sur
  recommandation, F03-AC43 révisé : un chapitre aussi large que « Le marais
  des feux follets » tient en 1 366 points la colonne repliée, et défile un
  peu de côté colonne ouverte, sans repli d'office ni seuil de lecture
  abaissé.
- **À faire après la construction, avant ou avec la mise en ligne :**
  - refaire celles des captures du guide « Écrire un livre dont vous êtes le
    héros » (`app/public/guide/`) qui montrent la barre du haut ou l'en-tête
    du projet ;
  - de même pour les captures de l'interface sur l'accueil
    (`app/public/accueil/`) ;
  - reprendre la vidéo de visite du site (skill `video-du-site`), qui montre
    l'ancienne navigation ;
  - mettre à jour les captures de critique (`npm run captures`) qui
    passent par la barre du haut.

### Construire dans « Chemins » et bloc de scènes (F03.1, F13.7, 10 novembre 2026)

- **Décidé le 10 novembre 2026,** après un entretien validé dans son
  ensemble (« ok je valide ») ; **lots 1 et 2 autorisés le même jour,** pour
  eux seuls, en local, un commit par lot, rien poussé sur `main` ni appliqué
  à la vraie base sans sa demande. Il y met de la ressource : Fable 5.2,
  effort « xhigh ». **Lots 3 et 4 autorisés le 11 novembre 2026,** aux mêmes
  conditions, dans une conversation à part (Opus 5.5, effort « high »).
  Règles, qui font foi :
  [F03.1, « Construire dans Chemins »](specifications.md#f03-construire)
  (F03-AC52 à AC57), [F13.7](specifications.md#f137--bloc-de-scènes-depuis-le-schéma)
  (F13-AC34 à AC42) et [F08.1, « Ajout venu du plan »](specifications.md#f08-ajout-du-plan)
  (F08-AC44).
- **Contenu :** l'adulte construit le plan d'un chapitre à choix dans
  « Chemins » (ajouter une scène, relier, titre et consigne, supprimer),
  et demande à l'IA un bloc de scènes qu'il relit dessiné en pointillé avant
  de l'ajouter. Les idées de choix de la copie ne changent pas.
- **Découpage proposé, quatre lots,** à lui dire de nouveau au début de la
  construction, en local, un commit par lot :
  1. **Ajout venu du plan** — le serveur pose un choix à la fin d'une scène
     sans l'ouvrir, et celui qui l'écrit n'est pas arrêté (F08-AC44). Placé
     en premier : c'est le seul point non vérifié, et les trois autres lots
     en dépendent. Changement de schéma probable, à lui dire avant de
     l'écrire. S'il ne tient pas, le lui dire avant tout repli.
  2. **Les gestes à la main** — « + », lien tiré, panneau du titre et de la
     consigne, suppression ; l'écran qui ne bouge pas (F03-AC52 à AC57).
  3. **Le bloc de scènes** — la demande, écrite ou dictée, la proposition en
     pointillé, l'ajout et « Annuler », les deux réglages gardés avec le
     compte (F13-AC34, AC35, AC38, AC39, AC41, AC42).
  4. **Clarifier et recadrer, puis l'essai** — les questions, « L'IA
     complète », la demande trop large, les formes en exemple (F13-AC36,
     AC37, AC40) ; critique des écrans en deux lectures ; essai sur de
     vraies demandes, coût d'un tour mesuré.
- **Écrans :** sans maquette ; conçus avec le skill impeccable, critiqués en
  deux lectures avant de lui être montrés. Les formes en exemple sont
  retirées si la critique les juge de remplissage.
- **À relire avec la mise en ligne :** l'écran d'aide de « Parties et
  chapitres », le guide et la vidéo de visite, là où ils présentent
  « Chemins » comme une vue qu'on lit sans la modifier.
- **Reste ouvert :** la vue qui s'ouvre en premier dans un chapitre à choix,
  à décider après usage (tranché le 11 novembre 2026 : « Chemins », voir
  « Chemins » en atelier, plus bas).
- **Lot 1 construit le 10 novembre 2026,** en local (effort « high », sur
  son accord, la session n'offrant pas « xhigh ») ; migration `ajout_du_plan`
  en base locale seulement, rien poussé. **Le mécanisme tient :** vérifié
  contre la base locale et à l'écran, sans repli.
  - *Ce qui est construit :* la base note chaque retouche du plan (table
    `retouches_du_plan`) ; un enregistrement en retard seulement de retouches
    du plan n'est plus un conflit, elles sont rejouées sur le texte reçu
    (`prive.ecrire_texte`) et rendues à la page, qui les pose dans la copie
    ouverte ; `public.retoucher_depuis_le_plan`, pour l'adulte, pose des
    choix à la fin d'une scène ou en retire sans l'ouvrir
    ([architecture](architecture.md#construire-dans--chemins--10-novembre-2026)).
  - *Critère fermé :* F08-AC44 (`tests/base/ajout-du-plan.test.ts`, onze cas ;
    `tests/unitaires/copie.test.ts`, deux cas), dont dix ajouts et dix
    enregistrements partis ensemble sans un seul texte gardé à part. Vérifié
    aussi à la main dans le navigateur : un choix posé pendant que la scène
    est ouverte apparaît dans la copie à l'enregistrement suivant, nommé et
    numéroté, sans message.
  - *Correctif du même jour, trouvé à une relecture du mécanisme* (migration
    `retouches_dans_l_ordre`, base locale seulement) : un choix supprimé
    depuis « Chemins » puis remis par « Annuler » sortait de la copie de
    celui qui écrivait la scène ; les retouches se lisent désormais dans
    l'ordre, le dernier geste comptant pour chaque choix. Un onzième cas de
    test le tient.
  - *Trois écueils trouvés en lisant le code, et traités :* le contrôle des
    droits de l'élève, fait sur le serveur avant la base, aurait pris les
    choix du plan pour des blocs préparés supprimés ; « Remettre à… » refusait
    toute version ancienne, donc l'élève qui remet juste après un ajout sans
    avoir retapé ; « Annuler » dans la copie aurait pu défaire le choix venu
    du plan.
  - *Précisions prises en construisant, confirmées en bloc par lui le 10 novembre 2026 (« je confirme les précisions en bloc ») — ne plus les lui soumettre :*
    1. le même mécanisme couvre un choix **retiré** depuis « Chemins »
       (lot 2) : sinon supprimer un choix arrêterait celui qui écrit ;
    2. les choix se posent après la dernière ligne écrite, avant les lignes
       vides de la fin et les liens cachés, comme le font les idées de choix
       (F13.3) ; une scène que personne n'a ouverte reçoit d'abord sa ligne
       où écrire, au-dessus ;
    3. l'adulte qui a la scène ouverte dans un autre onglet est traité comme
       l'élève ;
    4. les choix apparaissent dans la copie ouverte à l'enregistrement
       suivant, pas à l'instant (aucune mise à jour en direct n'existe) ; une
       page où l'on ne tape rien ne les montre qu'une fois rouverte ;
    5. « Remettre à… » juste après un ajout du plan remet le texte avec ces
       choix, même si l'élève ne les a pas encore à l'écran ;
    6. quand des choix arrivent du plan, « Annuler » (Ctrl+Z) dans cette
       copie ne remonte plus avant ce moment : rejouer d'anciens gestes sur
       un texte qui a changé sous eux pouvait l'abîmer ;
    7. une retouche du plan garde une « version précédente » de la scène
       écrite, comme une correction de l'adulte (F08.2) ; elle ne change ni
       l'état, ni qui s'en occupe, ni qui y a écrit ;
    8. un autre changement survenu entre-temps (un camarade, une correction)
       reste un conflit, texte gardé à part, comme avant ;
    9. « Validé » ou « Prête » demandés par l'adulte depuis une page de scène
       ouverte avant sa propre retouche lui demandent encore de relire le
       texte, qui a changé (F07, inchangé) ;
    10. une page restée ouverte plus de trente jours sans rien enregistrer
        retrouve le conflit ordinaire (les notes de retouche plus anciennes
        sont effacées).
- **Lot 2 construit le 10 novembre 2026,** en local ; migration
  `construire_dans_chemins` en base locale seulement (une fonction,
  `ajouter_au_plan`, aucune table), rien poussé.
  - *Ce qui est construit :* le « + » sous la carte, cliqué (une nouvelle
    scène et le choix qui y mène, d'un seul tenant) ou tiré jusqu'à une autre
    carte (un choix) ; la bulle qui demande « Ce que fait le lecteur » ; le
    panneau de la scène cliquée (titre, consigne avec le micro, « Ses
    choix », « Supprimer la scène », « Ouvrir ») ; la suppression d'un choix
    ou d'une scène ; l'écran qui ne bouge pas
    ([architecture](architecture.md#lot-2--les-gestes-à-la-main-f03-ac52-à-ac57),
    [design](design.md#construire-dans--chemins---écrans-construits-10-novembre-2026)).
  - *Critères fermés :* F03-AC52 à AC57 — `tests/base/construire-chemins.test.ts`
    (huit cas, contre la base locale) et `tests/unitaires/chemins.test.ts`
    (cinq cas). F03-AC54 est tenu par le calcul (la carte d'origine revient
    exactement à sa place, sur le chapitre de trente-deux scènes) et constaté
    à l'écran : avant et après un ajout, la carte est au même point au
    centième près, à la même taille. Aucun parcours Playwright n'est écrit,
    à sa demande ; il peut en demander un.
  - *Vérifié de bout en bout à l'écran :* un « + » fait dans « Chemins »
    pendant que la scène est ouverte dans un autre onglet ; le choix y
    apparaît à l'enregistrement suivant, sans message (F08-AC44).
  - *Écrans critiqués en deux lectures* (26 captures) : 23/40 pour la lecture
    informée, 23/40 pour la lecture indépendante, aucun point bloquant ;
    corrigés aussitôt, sans nouvelle mesure. Captures :
    `npx playwright test --config playwright.local.config.ts construire-chemins`.
  - *Règle révisée le 10 novembre 2026, sur son accord (« Oui, corrige ») :*
    une phrase de choix n'est plus du texte de la scène. Une scène qui n'a
    que des choix reste « Texte vide », ne se remet pas, compte parmi les
    textes vides du Suivi et des fiches, et se supprime sans confirmation
    depuis le schéma ([F06.5](specifications.md#f06-texte-vide), F06-AC105).
    Les deux lectures l'avaient relevé. Construit le même jour : migration
    `texte_vide_sans_les_choix`, base locale seulement (elle recalcule les
    scènes déjà en base), `estVide` dans le domaine. Confirmé par lui le même
    jour : cela vaut pour toute phrase de choix, automatique ou réécrite à la
    main ; là où un texte est gardé pour ne rien perdre (version précédente,
    « Ancien texte » d'un échange, texte montré en lecture), « vide » reste
    strict. **Corrigé à sa demande :** une action de jeu et une image ne sont
    pas du texte non plus (« non ce n'est pas du texte ») ; seul le récit
    compte (migration `texte_vide_recit_seul`, base locale seulement).
    Précision prise en corrigeant, confirmée en bloc par lui le même jour : les contrôles du
    Livre ne disent « vide », et ne bloquent le PDF définitif, que pour une
    scène qui n'a rien à imprimer — ni récit, ni action de jeu, ni image ;
    sans cela, un passage fait d'une image pleine page aurait empêché
    d'imprimer. Tests : `tests/base/textes.test.ts`,
    `tests/unitaires/copie.test.ts`, `controles.test.ts` (F06-AC105).
  - *Précisions prises en construisant, confirmées en bloc par lui le 10 novembre 2026 (« je confirme les précisions en bloc ») — ne plus les lui soumettre :*
    1. un seul « + », deux gestes : cliqué, il ajoute ; tiré, il relie. Il se
       montre sous la carte survolée ou cliquée, et reste sous une scène
       « Sans suite », là où le récit attend sa suite ;
    2. la bulle du « + » offre aussi « Relier plutôt à une scène
       existante », avec la liste des scènes du chapitre : tirer un lien vers
       une scène deux écrans plus bas est pénible, et impossible au clavier.
       C'est un ajout au texte de F03.1 ;
    3. le titre de la nouvelle scène est proposé d'après le choix et se
       remplace en l'écrivant (F05-AC12, comme dans la copie) ;
    4. une phrase au-dessus du schéma dit les deux gestes, à la place de
       « rien ne se règle ici » ; l'aide complète est dans le « i » ;
    5. chaque geste se dit par le message habituel, avec « Annuler » ; un
       ajout annulé retire le choix et met la scène créée à la corbeille ;
    6. un choix se supprime dans le panneau de sa scène, sans confirmation ;
       cliquer son libellé sur la flèche le désigne dans le panneau ; son
       libellé et sa destination ne se modifient pas d'ici (on ouvre la
       scène) — les deux lectures le regrettent, à décider ;
    7. une phrase de choix écrite à la main qui mène à plusieurs scènes, et
       un lien caché, ne se suppriment pas d'ici ;
    8. depuis le schéma, une scène sans texte se supprime sans confirmation
       même si un choix y mène ou en part (F03-AC56, F06-AC105) ; le choix qui
       y menait reste, marqué « Scène supprimée » ; depuis la vue « Scènes »,
       la confirmation d'avant demeure quand un choix y mène ;
    9. un choix ne se tire que vers une autre scène : celui qui ramène à sa
       propre scène se fait dans la copie ;
    10. après « Tout voir », les « + » ne s'offrent plus (les cartes ne se
        lisent pas) ; le panneau et son « Ajouter un choix » restent ;
    11. la taille se fige au premier geste ; « Recentrer » apparaît quand le
        schéma a dû être poussé dans son cadre pour garder la carte en place ;
    12. un chapitre qui tient à gauche du panneau s'y centre, pour que le
        panneau ne couvre rien ; la mini-carte s'efface tant qu'il est
        ouvert ;
    13. « Ajouter une scène », en haut du chapitre, désigne sous le schéma la
        scène qu'il vient d'ajouter, que rien ne relie encore ;
    14. « Scène existante » est une liste ordinaire du navigateur, non celle
        de la copie (triée, avec un filtre, F05-AC56).
  - *Ce qui reste perfectible, dit au porteur :*
    - **Le reste du schéma peut se réorganiser.** La carte d'où l'on part ne
      bouge pas et les autres glissent, mais dagre recalcule tout : sur le
      chapitre de trente-deux scènes, cinq ajouts sur trente-deux
      réordonnent une grande partie du schéma. Lui donner la disposition
      d'avant pour repère a été essayé : c'était pire
      ([architecture](architecture.md#lot-2--les-gestes-à-la-main-f03-ac52-à-ac57)).
      À juger à l'usage ; c'est le défaut de la V0 qu'il ne veut pas revivre.
    - **Le panneau couvre le bord droit d'un grand chapitre** à chaque carte
      cliquée, même pour seulement lire ses chemins.
    - **La taille des cartes d'un grand chapitre** (vue d'avant, inchangée) :
      les deux lectures jugent les titres petits à la taille lisible.
    - **Non montré aux lectures :** l'échec d'un geste, la tournée « À
      regarder » le panneau ouvert.
    - **Parcours non relancés.** Aucun parcours Playwright n'a été joué
      depuis ces lots, à sa demande. Ceux de « Chemins »
      (`tests/parcours/chemins.spec.ts`) datent de la vue en lecture seule :
      une attente y est accordée à la main (« Texte vide » pour une scène à
      choix), d'autres peuvent demander une retouche quand il les fera jouer.
      **Rejoués et accordés les 26 et 27 novembre 2026,** [plus bas](#parcours-playwright-rejoués-et-accordés-26-et-27-novembre-2026).
- **Retouches du 10 novembre 2026, à sa demande** (après la construction) :
  cadre des chemins de 480 points au moins ; bulle d'aide plus coupée sous
  l'en-tête ; dans le panneau, « Ses choix » sous le titre, puis la consigne
  avec « ✦ Formuler » et, en classe, la liste de vérification ; bandeau du
  chapitre en une ligne basse dans « Chemins » ; la poussée de F03-AC54 qui
  se rend (sans mouvement au défilement, sinon en glissant le geste fini) ;
  plus de barre de défilement pour un chapitre qui tient à gauche du
  panneau. ELK mesuré contre dagre et écarté
  ([architecture](architecture.md#lot-2--les-gestes-à-la-main-f03-ac52-à-ac57)).
- **Lots 1 et 2 en ligne le 10 novembre 2026, à sa demande :** suites
  unitaires (440) et contre la base (441) passées, vraie base sauvegardée,
  les cinq migrations (`ajout_du_plan`, `construire_dans_chemins`,
  `retouches_dans_l_ordre`, `texte_vide_sans_les_choix`,
  `texte_vide_recit_seul`) appliquées par Claude — ne plus les modifier —,
  code poussé jusqu'à `f64c26e`, déploiement Vercel réussi, `npm run
  verifier:production` passé. Le même envoi
  porte la révision de l'ergonomie du 10 novembre (Parties et chapitres,
  page de scène, page du chapitre). Restent à relire : l'aide de « Parties
  et chapitres », le guide et la vidéo de visite, qui présentent encore
  « Chemins » comme une vue en lecture seule. Poussé ensuite, à sa demande,
  le même soir : le même bandeau bas dans « Scènes » et « Chemins », pour que
  les onglets ne bougent plus (en ligne jusqu'à `f4fb4c8`, sans migration).

- **Lot 3 construit le 11 novembre 2026,** en local (Opus 5.5, effort
  « high ») ; migration `bloc_de_scenes` en base locale seulement (une
  colonne, `enseignants.reglages_bloc`), rien poussé.
  - *Ce qui est construit :* « ✦ Construire avec l'IA » dans le panneau d'une
    scène, et « ✦ Construire avec l'IA » à côté de « Ajouter une scène » dans
    un chapitre vide, ouvrent le panneau du bloc à droite du schéma : la
    demande, écrite ou dictée, « ✦ Proposer » ; la proposition d'Opus 5.5 se
    dessine en pointillé sous la scène d'origine et se retouche dans le
    panneau, en arbre ; « Ajouter 3 scènes et 3 choix », la ligne « Le
    chapitre aura 6 scènes. » et « Annuler » ; « Réglages » et ses deux
    réglages, gardés avec le compte
    ([architecture](architecture.md#lot-3--le-bloc-de-scènes-f137),
    [design](design.md#bloc-de-scènes--écrans-construits-11-novembre-2026)).
  - *Critères fermés :* F13-AC34, AC35, AC38, AC39, AC41, AC42 —
    `tests/base/bloc-de-scenes.test.ts` (onze cas, IA simulée, dont l'élève
    qui écrit la scène d'origine pendant l'ajout, F08-AC44) et
    `tests/unitaires/bloc-de-scenes.test.ts` (treize cas). Aucun parcours
    Playwright, à sa demande ; captures :
    `npx playwright test --config playwright.local.config.ts bloc-de-scenes`,
    contre le serveur local lancé en IA simulée (configuration
    « application-ia-simulee » de `.claude/launch.json`, aucun appel payé).
  - *Écrans critiqués en deux lectures* (14 captures) : 28/40 pour la lecture
    informée, 24/40 pour la lecture indépendante, sans point bloquant ;
    corrigés aussitôt, sans nouvelle mesure
    ([design](design.md#bloc-de-scènes--écrans-construits-11-novembre-2026)).
  - *Précisions prises en construisant, confirmées en bloc par lui le 11 novembre 2026 (« ok pour les précisions ») — ne plus les lui soumettre :*
    1. l'entrée est dans le panneau de la scène cliquée (« ✦ Construire avec
       l'IA », d'abord « Construire la suite », pas pour une scène « Fin de l'histoire »), et dans
       l'invitation d'un chapitre vide. Révisé le 11 novembre 2026 sur son
       retour (« je ne vois pas de bouton ») : « ✦ Construire avec l'IA » est
       aussi dans la barre du schéma, toujours en vue, à côté de « Tout
       voir » ; sans scène cliquée, le panneau demande de la cliquer ;
    2. les retouches se font dans le panneau, le bloc en arbre dans l'ordre
       où le schéma le dessine, de gauche à droite : les cartes en pointillé
       sont trop petites pour qu'on y écrive. Une carte en pointillé cliquée
       ouvre sa ligne ; la consigne de chaque scène y est repliée ;
    3. une scène retirée emporte les choix qui y mènent ou en partent, et
       les scènes qui ne tenaient au bloc que par elle ; le message a son
       « Annuler ». « Laisser » abandonne la proposition, avec « Annuler »
       aussi (les deux lectures trouvaient le geste sans retour) ;
    4. la consigne proposée pour la scène d'origine est en tête de la
       proposition, décochée : elle modifie une scène existante. Cochée, le
       bouton le dit (« Ajouter 2 scènes, 3 choix et 1 consigne ») ; elle ne
       se pose que si la scène n'a toujours pas de consigne, et « Annuler »
       l'efface ;
    5. « Proposer de nouveau » n'apparaît que si la demande a changé : la
       nouvelle proposition remplace la précédente et ses retouches ;
    6. tant que le panneau du bloc est ouvert, les « + » des cartes ne
       s'offrent pas ; une carte cliquée devient la scène d'origine tant que
       rien n'est proposé ;
    7. la proposition tient entière à l'écran : la page défile juste assez,
       et le schéma se réduit au besoin, jamais sous la taille où les
       libellés se lisent ; une scène du chapitre qu'un chemin du bloc
       rejoint compte dans ce qui doit se voir ;
    8. la proposition reste en passant par « Scènes » et en fermant le
       panneau (elle revient pour la même scène d'origine) ; un rechargement
       la perd, la page étant refermée ;
    9. l'application borne elle aussi le bloc : huit nouvelles scènes au
       plus, sur deux niveaux sous la scène d'origine (une de plus, le
       début, dans un chapitre vide), les choix partant seulement de la
       scène d'origine ou d'une nouvelle scène ;
    10. dans un chapitre vide, la première nouvelle scène est son début ;
        elle ne devient pas le départ du livre ;
    11. l'ajout fait, le pointillé reste jusqu'à l'arrivée des vraies
        cartes, la scène d'origine à la même place ; le message dit
        « 2 scènes et 3 choix ajoutés. » avec « Annuler » ;
    12. part vers l'IA, en plus de ce que F13.7 liste, le libellé de chaque
        choix des scènes du chapitre et la scène où il mène (« titres,
        consignes et choix de ses scènes ») ; soixante scènes au plus ;
    13. les réglages se lisent « Ce qui manque à ma demande : Me le demander
        / L'IA complète » et « Consignes : Avec leur liste de vérification /
        Sans : les titres seuls » (les deux lectures trouvaient les mots
        nus obscurs).
  - *Ce qui reste perfectible :* dagre peut encore réordonner le reste du
    schéma autour de la proposition, et une scène existante peut passer sous
    le panneau (limite connue des lots 1 et 2) ; le panneau d'une grande
    proposition se fait défiler.

- **Lot 4 construit le 11 novembre 2026,** en local, sans migration, rien
  poussé.
  - *Ce qui est construit :* sous la proposition, « Pour mieux répondre »
    (trois questions au plus, facultatives, un champ chacune, « ✦ Redessiner
    avec mes réponses », puis « Vos précisions : … ») ; « L'IA complète »,
    qui invente sans question et marque « Imaginée, à vérifier » sur la carte
    et dans le panneau ; la demande trop large, recadrée à huit nouvelles
    scènes sur deux niveaux, avec la phrase de l'IA au-dessus du bloc et,
    après l'ajout, le reste dans le champ, « Cliquez dans le schéma la scène
    d'où continuer » et les scènes ajoutées cerclées
    ([design](design.md#bloc-de-scènes--écrans-construits-11-novembre-2026)).
  - *Critères fermés :* F13-AC36, AC37, AC40 —
    `tests/base/bloc-de-scenes.test.ts` (quinze cas en tout) et
    `tests/unitaires/bloc-de-scenes.test.ts` (dix-huit cas). Les questions,
    l'invention et le recadrage tiennent dans la consigne au modèle (vérifiée
    par les tests) et dans la relecture de sa réponse (questions retirées
    quand l'IA complète, trois au plus, huit scènes au plus) ; leur qualité
    réelle se juge à l'essai.
  - *Formes en exemple retirées,* comme la règle le prévoyait : les deux
    lectures les jugent de remplissage (un clic n'écrivait que quatre mots et
    effaçait l'exemple complet du champ). À la place, l'exemple du champ vide
    change d'une ouverture à l'autre : trois chemins, deux chemins qui se
    rejoignent, un choix qui mène à une fin.
  - *Écrans critiqués en deux lectures* (21 captures, lots 3 et 4) : 28/40
    (informée) et 25/40 (indépendante), sans point bloquant ; corrigés
    aussitôt : « Laisser » devenu « Abandonner » (ambigu à côté de
    « Ajouter », relevé par les quatre lectures), le choix de la scène d'où
    continuer guidé, les précisions gardées, l'invention marquée à part, les
    titres et libellés qui passent à la ligne.
  - *L'essai, sur de vraies demandes* (Opus 5.5, huit cas de
    `scripts/essai-ia/jeu.ts`, « bloc-… », 0,25 $ en tout, environ
    0,22 €) :
    - **un tour coûte 3 à 4 centimes,** soit 3 ou 4 ✦ (4 000 jetons en
      entrée, 600 à 1 150 en sortie), et prend 8 à 11 secondes ;
    - **ce qui va :** le compte demandé est tenu (« une scène dans la forêt
      avec trois choix » donne quatre scènes et quatre choix), titres dans la
      forme du chapitre (« Grotte — l'entrée sombre »), consignes et listes
      à la mesure d'un CE2, rien d'inventé hors de la demande ; « L'IA
      complète » invente un troisième chemin cohérent (« Suivre les plumes
      argentées », la chouette de la Préparation) et le marque ; « Me le
      demander » pose une seule question, sur le chemin non décrit ; la
      demande trop large est coupée après la forêt et ses trois chemins, le
      reste dit en une phrase ; le chapitre vide démarre sur la scène
      demandée ;
    - **à surveiller :** « le héros arrive dans la forêt, où trois chemins…
      » depuis une scène qui n'est pas la forêt donne quatre scènes, la forêt
      comprise — lecture défendable ; « la grotte, qui rejoint le pont »
      donne une scène « Grotte » qui mène au pont, et non un choix qui y mène
      tout droit ; « une scène avec trois choix » sans les décrire donne
      « Premier chemin »… et deux questions ; la demande trop large n'use que
      quatre des huit scènes permises.
  - *Précisions prises en construisant, confirmées en bloc par lui le 11 novembre 2026 — ne plus les lui soumettre :*
    1. les questions sont en tête de la proposition, dans le panneau (sur le
       schéma, la proposition est au-dessus d'elles) ; y répondre redessine en
       envoyant la proposition retouchée, que l'IA garde, et « Vos
       précisions » dit ensuite ce qui a été pris en compte ;
    2. après un ajout qui laisse un reste, aucune scène n'est choisie
       d'office : celles qu'on vient d'ajouter sont cerclées, on clique celle
       d'où continuer ;
    3. « Abandonner » à la place de « Laisser » dans ce panneau, avec
       « Annuler » ;
    4. ce que l'IA invente porte « Imaginée, à vérifier », en pastille
       cernée, distincte de « Proposée ».

- **Panneau large, décidé par lui le 11 novembre 2026** (« l'espace de
  travail est vraiment petit, il faut scroller »), sur recommandation, contre
  sa première idée d'un espace pleine largeur avec le seul bloc en
  miniature, qui aurait perdu l'accroche au chapitre et révisé F13.7 : le
  temps du bloc, le panneau prend toute la hauteur et 44 % de la largeur, la
  colonne de navigation se replie pour un temps, les scènes proposées sont
  des fiches côte à côte, consignes et listes visibles d'emblée. Le panneau
  d'une scène cliquée reste étroit. Reste possible, s'il le demande après
  essai : un « Agrandir » qui étend le panneau à toute la largeur le temps de
  relire. Construit le même jour, sans migration. Précisé à sa demande le
  même jour : le panneau reste étroit tant qu'on écrit la demande, et ne
  s'élargit (la colonne avec) qu'une fois la proposition dessinée.

- **« Chemins » en atelier, décidé par lui le 11 novembre 2026** après
  l'essai du bloc (« ok pour les trois, tu peux coder le lot ») : règles en
  [F03.1](specifications.md#f03-atelier). Un lot, construit dans une
  conversation à part (Fable 5.2), en local, un commit, rien poussé sur
  `main` ni appliqué à la vraie base sans sa demande ; écrans critiqués en
  deux lectures avant de lui être montrés. Il remplace la page qui défile,
  la poussée de F03-AC54 et « Recentrer » par un cadre qu'on tire.

- **« Chemins » en atelier construit le 11 novembre 2026,** en local (Fable
  5.2), sans migration, un commit, rien poussé.
  - *Ce qui est construit :* le cadre qu'on tire (fond, molette, deux doigts ;
    Ctrl + molette, pincement et boutons pour la taille), qui remplit la
    hauteur de la fenêtre, la page ne défilant plus ; les deux états, le plan
    et le travail, l'espace de travail large à côté du schéma, pour la scène
    comme pour le bloc, la colonne repliée pour ce temps-là ; l'en-tête en une
    bande (bascule et « i » dans le bandeau, prénoms cliquables, « + Nouvelle
    scène » en dernière carte de « Scènes ») ; les commandes posées sur le
    cadre ; « Chemins » ouvert en premier, pour l'adulte et pour l'élève. La
    poussée de F03-AC54 et « Recentrer » sont retirés : la vue se décale
    ([architecture](architecture.md#-chemins--en-atelier-11-novembre-2026),
    [design](design.md#-chemins--en-atelier--écrans-construits-11-novembre-2026)).
  - *Critères fermés :* F03-AC58 à AC61, F03-AC54 révisé —
    `tests/unitaires/chemins.test.ts` (dix cas pour ce lot : les calculs de la
    vue, sur le chapitre de trente-deux scènes) ; les gestes eux-mêmes (tirer,
    molette, clic, Échap) sont constatés à l'écran et sur les captures, aucun
    parcours n'étant écrit. Suites entières vertes : 464 unitaires, 456 contre
    la base.
  - *Écrans critiqués en deux lectures* (38 captures) : 28/40 (informée) et
    26/40 (indépendante), sans point qui empêche la tâche ; corrigés aussitôt,
    sans nouvelle mesure. Captures : `npm run captures -- chemins-atelier`.
  - *La demande seule dans le grand espace* (il l'avait jugée « bizarre ») :
    retenu un champ de quatre lignes, les deux réglages en vue dessous, sans
    cadre, une phrase (« Les scènes se dessinent en pointillé sur le schéma.
    Rien n'est ajouté avant votre accord. ») et « ✦ Proposer » ; sans scène
    choisie, la consigne « Cliquez dans le schéma la scène d'où continuer »
    en tête. La lecture informée la juge « à sa place, pas perdue », le vide
    dessous se lisant comme la place de la proposition ; elle trouvait le
    champ et le cadre des réglages trop lourds : réduits.
  - *Précisions prises en construisant, confirmées en bloc par lui le 11 novembre 2026 (« Je confirme tes treize précisions ») — ne plus les lui soumettre :*
    1. un clic dans le vide referme le panneau d'une scène, pas le bloc de
       l'IA, qui tient un travail en cours : il se referme par sa croix ou
       par Échap (la demande et la proposition sont gardées) ;
    2. la scène cliquée vient au milieu du schéma un peu au-dessus du milieu
       (sa suite se construit dessous), sans montrer de vide pour rien : la
       première scène d'un chapitre ne descend pas au milieu du cadre, et un
       petit chapitre reste simplement au milieu de la largeur ;
    3. au retour au plan, et à l'ouverture du bloc sans scène choisie, ce qui
       était au milieu du cadre y reste ;
    4. la mini-carte s'affiche au plan dès que le schéma dépasse du cadre
       (avant : au-delà de deux écrans), et pas au travail, où elle couvrait
       les cartes voisines de la scène ouverte ; repliée, elle le reste ;
    5. « Taille lisible » prend la place de « Tout voir » tant qu'on est en
       dessous de cette taille ; au travail, « − », « + » et « Taille
       lisible » changent la taille autour de la scène ouverte ;
    6. on tire aussi le schéma en partant d'une carte ; un clic sans glissé la
       choisit ; le schéma ne peut pas être tiré entièrement hors du cadre ;
    7. « ✦ Construire avec l'IA » est sur le cadre au plan seulement ; au
       travail, le panneau de la scène porte le même bouton ;
    8. « + Nouvelle scène » vaut aussi en récit classique, et ne s'affiche pas
       parmi les résultats d'une recherche ; depuis « Chemins », une scène que
       rien ne relie ne s'ajoute plus (on passe par « Scènes ») ;
    9. sans élève, la phrase du bandeau est suivie du lien « Attribuer des
       élèves » ; avec des élèves, leurs prénoms forment un seul bouton, suivi
       d'un petit crayon ;
    10. **pour l'élève,** « Chemins » s'ouvre en premier, mais les liens de
        « Mon travail » qui servent à prendre une scène (« Voir », « Choisir
        une scène ») ouvrent « Scènes », et sa bascule est dans un bandeau
        bas, comme chez l'adulte ;
    11. une scène ouverte depuis « Scènes » ramène à « Scènes », depuis
        « Chemins » à « Chemins », pour l'adulte et pour l'élève ;
    12. la bulle d'un geste se pose à gauche de la carte quand l'espace de
        travail est ouvert, « Ajouter un choix » compris, et le message d'un
        geste se lit au-dessus du schéma : ni l'une ni l'autre ne couvrent
        l'espace ;
    13. sous 600 points de cadre (écran de 1 024 points, au travail), seuls
        les boutons de taille restent sur le schéma.
  - *Ce qui reste perfectible, dit au porteur :*
    - **Les parcours Playwright ne sont pas accordés.** Dix-sept fichiers de
      `tests/parcours/` ouvrent la page d'un chapitre ; ceux qui y cliquent
      « Ajouter une scène » ou « Attribuer des élèves », ou attendent les
      cartes à l'ouverture d'un chapitre à choix, échoueront tant qu'ils ne
      sont pas repris (`chemins.spec.ts` en entier : il mesure le défilement
      de la page). Aucun n'a été joué, à sa demande ; à faire avant une mise
      en ligne s'il veut la suite verte. **Fait les 26 et 27 novembre 2026,**
      [plus bas](#parcours-playwright-rejoués-et-accordés-26-et-27-novembre-2026).
    - **Relevé par les deux lectures, hors de ce lot :** un choix « Sans
      destination » ou « Scène supprimée » n'offre que sa corbeille dans le
      panneau (pas de geste pour le réparer d'ici) ; le compteur « – / 6 » de
      « À regarder » ; tirer le « + » pour relier ne se lit que dans le
      « i » ; « Ce qui manque à ma demande » reste obscur à qui découvre ; les
      titres d'un grand chapitre sont petits à la taille lisible.
    - **Les commandes posées sur le cadre couvrent toujours un coin** (les
      boutons de taille, « ✦ Construire avec l'IA », la mention de React
      Flow) : c'est le propre d'une carte routière ; on tire.
    - **Captures prises sur un serveur à part :** le serveur local du port
      4840 appartenait à une autre conversation et n'a pas pu être relancé en
      IA simulée ; `npm run captures` a servi, sans y toucher.
  - *Retouches du 11 novembre 2026, sur son retour d'essai :* le cadre
    s'arrêtait avant le bas de la fenêtre (« l'espace bottom n'est pas bon ») —
    sa hauteur ne se mesure plus, la page du chapitre tient dans la fenêtre et
    le plan y prend ce qui reste ; l'en-tête du panneau de la scène n'avait pas
    de bord à gauche et se confondait avec le fond du schéma — il est sur le
    blanc du volet, derrière un vrai trait ; l'espace qui entre en glissant ne
    fait plus surgir une barre de défilement. **Le passage au travail se
    faisait en deux saccades** (son diagnostic était le bon : la largeur du
    cadre changeait pendant le glissement) : le cadre prend maintenant sa
    largeur en une seule fois — la colonne se replie dans la même image que
    l'espace s'ouvre, et la largeur du plan ne se mesure plus —, et le
    glissement est un seul mouvement, mené image par image, qui relit le cadre
    à chaque pas au lieu d'être relancé. Constaté à l'écran : la carte cliquée
    suit une seule courbe, de sa place jusqu'au milieu, sans retour en
    arrière (un cas de plus dans `tests/unitaires/chemins.test.ts`,
    465 tests unitaires).
  - *Ajustements du 11 novembre 2026, à sa demande (une conversation à part,
    sans migration, rien commité avant sa demande) :* un chapitre vide
    construit par le bloc gardait la proposition dessinée à côté des scènes
    ajoutées (la page remontait le schéma, qui perdait les scènes attendues :
    elles sont gardées avec l'état du bloc, et l'espace se referme) ; l'ordre
    des choix proposés se change en tirant leurs fiches, et le schéma range
    partout les suites d'une scène dans l'ordre du texte (F13-AC43 ; dagre les
    rangeait à rebours, retourné en miroir — lui donner les liens à rebours
    gâtait le chapitre de quarante scènes) ; bascule « Chemins / Scènes » ;
    étape « Jeu » de la Préparation espacée. Constaté à l'écran sur un
    chapitre vide avec de vrais appels, ajouts annulés ensuite ; deux cas de
    plus dans les tests unitaires (`chemins`, `bloc-de-scenes`).
  - *« Affiner », décidé par lui le 11 novembre 2026 sur son idée (« ok pour
    les trois ») et construit le même jour, sans migration :* sous la
    proposition, « Ajouter » ou « ✦ Affiner », qui ouvre une précision libre
    et jusqu'à trois questions de l'IA à réponses toutes prêtes ; l'IA modifie
    la proposition à l'écran, retouches gardées ; le réglage « Ce qui manque »
    est retiré, l'IA complète toujours (règles :
    [F13.7](specifications.md#f13-affiner), F13-AC36 et AC37 révisés,
    F13-AC44). Les questions viennent avec la proposition, dans le même tour.
    Constaté à l'écran avec trois vrais tours (une proposition, deux
    affinages) : la réponse cliquée et la précision sont suivies, le reste
    gardé. Corrigé en route : une liste de vérification gardait son premier
    contenu quand l'IA renvoyait une proposition (défaut déjà là avec
    « Redessiner avec mes réponses ») ; une réponse choisie passait en gras
    et faisait sauter sa rangée ; la consigne de l'IA demande qu'une scène
    changée change en entier, et que ce que l'adulte a décidé ne soit plus
    marqué « Imaginée » (ce dernier point non revérifié par un vrai tour).
    Tests : 467 unitaires, 14 contre la base pour le bloc ; l'essai de
    l'IA (`scripts/essai-ia/jeu.ts`) fond « Me le demander » et « L'IA
    complète » en un seul cas.
  - *Idée du porteur du 11 novembre 2026, décidée par lui le même jour
    ([« Choix en onglets »](#choix-en-onglets-f031-11-novembre-2026), plus
    bas) :* les choix en onglets au pied de la carte, chacun avec son point de
    sortie, à la place des libellés sur les flèches ; retours en arrière et
    sorties écrits sur l'onglet ; prénom de l'élève à côté de l'état. Avis
    donné d'abord : favorable (elle règle les libellés qui se chevauchent sur
    un grand chapitre), à borner en largeur et à juger sur « Le marais des
    feux follets ». Retouche du même jour : les titres des cartes ne perdent
    plus le bas de leurs g et p.

### Choix en onglets (F03.1, 11 novembre 2026)

**Décidé par le porteur le 11 novembre 2026,** sur des maquettes de plusieurs
représentations du schéma ; il retient la variante « choix en onglets »
(`maquettes/chemins/choix-en-onglets.png`), la fait relire par une autre
conversation, puis accepte toutes ses recommandations et répond à trois
questions d'affinage. Cela révise sa décision du 11 octobre 2026 (« choix
notés sur les flèches », carte « sans référence ni choix »). Règles :
[F03.1](specifications.md#f03-onglets), F03-AC62 à AC69, et
[F08.1](specifications.md#f08-ajout-du-plan) pour le choix relié. Ne pas lui
reposer : un onglet par choix, partout, élève compris ; des onglets rangés
pour que les traits ne se croisent pas sous la carte, l'ordre du texte se
lisant dans l'espace de travail (révisé par lui le même jour, voir plus
bas) ; le retour, la sortie et ce qui manque écrits dans l'onglet ; le
tampon et le prénom de qui écrit, sans attribution depuis la carte ; l'onglet
« Sans destination » qui se tire ; l'onglet borné, les points de sortie de
loin ; la voix du récit pour les phrases.

**Construit en local le 11 novembre 2026** (Fable 5.2), dans une
conversation à part, sans prototype, un commit, rien poussé.

- **Ce qui est construit.** Dans `disposer.ts` : un onglet par choix, la
  carte qui s'élargit, le trait qui part du milieu de son onglet, les retours
  en arrière sortis de la disposition et tracés à part. Dans `Schema.tsx` et
  `recit.css` : la carte (tampon et prénom, onglets, onglet ambre, sortie en
  lien, lien caché), la phrase entière pour la scène survolée ou cliquée, la
  vue de loin, « À regarder » qui encadre un onglet, la proposition de l'IA
  en onglets pointillés. Le geste : tirer un onglet « Sans destination »
  jusqu'à une scène. La liste du téléphone ne change pas.
- **Une migration, non prévue au départ : `relier_depuis_le_plan`** (base
  locale seulement). Le mécanisme des retouches du plan ne savait que poser
  un choix à la fin du texte ou en retirer un : relier avec lui aurait fait
  passer le choix, et son onglet, en dernière position. La migration note la
  liaison comme une troisième sorte de retouche, la pose à sa place dans le
  texte et la rejoue sur le texte d'une page en retard ; dit au porteur
  avant de l'écrire ([architecture](architecture.md#choix-en-onglets-11-novembre-2026)).
- **Vérifié.** `tsc`, le lint, 476 tests unitaires (dont les critères
  F03-AC62 à AC69, et F03-AC43, AC44, AC25 et AC46 accordés), 459 tests
  contre la base locale (dont `relier-depuis-le-plan`, quatre cas : le choix
  relié à sa place, la phrase écrite à la main, l'élève qui écrit la scène et
  n'est pas arrêté, ce qui est refusé). À l'écran, à deux pages : la copie
  ouverte d'une scène reçoit la destination posée depuis « Chemins » à son
  enregistrement suivant, sans conflit ni texte gardé à part.
- **Sur le marais :** quatre retours en arrière (vers le ponton, la cabane,
  le cercle, le récit de la passeuse), les mêmes que dagre trouvait ; schéma
  de 1 657 points de large (1 565 avant) et 2 473 de haut (2 271 avant), à
  la mesure sans navigateur.
- **Parcours Playwright : non accordés,** comme ceux de l'atelier.
  `tests/parcours/chemins.spec.ts` cherche encore les libellés sur les
  flèches et les étiquettes « Sans destination » ; à reprendre à sa demande.
  **Repris les 26 et 27 novembre 2026,** [plus bas](#parcours-playwright-rejoués-et-accordés-26-et-27-novembre-2026).
- **Un vrai appel d'IA, par erreur.** En prenant les captures contre le
  serveur local, qui n'était pas en IA simulée, la capture de la proposition
  a demandé un vrai bloc de scènes (un tour, 3 à 4 ✦, sur un compte d'essai
  supprimé ensuite). Le script ne demande plus cette capture que si
  `AVEC_IA=1` le dit.

**Précisions prises en construisant, à lui faire confirmer** (trois au plus
par échange ; les points que sa décision laissait ouverts sont tranchés par
le plus simple) :

1. *Le haut de la carte dit d'où l'on vient, son pied où l'on va :* « Départ
   du livre » et « Rien n'y mène » en tête ; au pied les onglets, à défaut
   « Fin de l'histoire » ou « Sans suite ». « Rien n'y mène » quitte donc le
   pied de la carte, et « Fin de l'histoire » sa tête.
2. *Un retour en arrière ne pèse plus dans la disposition :* c'est un choix
   qui ramène à une scène par laquelle le lecteur est passé pour arriver là.
   Sa ligne paraît pour la carte d'où il part comme pour celle où il
   revient ; elle longe les cartes et entre de côté. Son signe est la flèche
   vers le haut, déjà celle du retour dans « Chemins », et non « ↩ », réservé
   à « À reprendre ».
3. *Relier en tirant un onglet :* sans bulle, puisque la phrase existe ; le
   message dit le résultat avec « Annuler » ; vers une scène du chapitre
   seulement ; un onglet « Scène supprimée » ne se tire pas (restaurer la
   scène rétablit son chemin) ; un choix qui a déjà sa destination se change
   dans la scène.
4. *Le « + »* à cheval sur le bord droit de la carte, à la hauteur de ses
   onglets, et *« Ouvrir »* en pastille sur son coin haut droit, pour la
   carte survolée : dans la carte, « Ouvrir » couvrait le prénom ; sous la
   carte, le « + » couvrait le départ des traits (critique).
5. *Quatre choix ou plus :* la carte s'élargit d'un onglet par choix, sur un
   seul rang ; un seul choix prend la largeur de la carte.
6. *Lien caché :* un onglet « Lien caché » marqué de la clé, dans la voix de
   l'outil, après les choix du texte ; son trait en pointillé.
7. *Cliquer un onglet,* c'est cliquer sa carte ; pour l'adulte, la ligne du
   choix est désignée un instant dans le panneau. **Révisée par le porteur le
   11 novembre 2026 :** pour l'adulte, le clic ouvre le choix
   ([« Modifier un choix depuis Chemins »](#modifier-un-choix-depuis--chemins--f031-11-novembre-2026)).
8. *Qui écrit, en mots :* le prénom (l'initiale pour deux mêmes prénoms),
   « Vous » pour la scène de l'enseignant ; pour l'élève « Toi » sur la
   sienne et le nom de l'enseignant sur celle que celui-ci écrit ; le prénom
   d'un élève retiré reste sur la scène qu'il a remise ou finie.
9. *Un choix qui ramène à sa propre scène* dit « revient à cette scène »,
   sans ligne (il faisait une boucle sur le côté de la carte).
10. *« À regarder » ne part plus tout seul :* un cas réglé quitte la liste
    sans que la vue glisse vers le suivant ; le compteur revient à « – ».
11. *De loin,* les points de sortie deviennent des points pleins, gris, et
    un onglet à regarder garde son ambre, sans ses mots. **Retiré par le
    porteur le 11 novembre 2026 :** les onglets gardent leurs phrases et
    leurs ronds à toute taille (F03-AC68 révisé).
12. *« Fin de l'histoire » en bande sombre,* comme sur la maquette : claire,
    au pied de la carte, les deux lectures la confondaient avec « Sans
    suite ». J'avais d'abord annoncé garder la bande claire.
13. *« Relier à… » dans le panneau,* au bout de « Sans destination » : le
    même geste que l'onglet tiré, sans tirer ; et le repère de prise sur
    l'onglet qui se tire.
14. *Survoler un onglet* ne fait ressortir que son trait ; *le lien caché*
    a un trait en points ronds gris, les tirets canard restant à l'IA et au
    lien qu'on tire.
15. *L'onglet fait 128 points et sa phrase 14,* un peu plus que les
    « environ 120 » décidés : la critique jugeait les phrases trop petites.

**Écrans critiqués en deux lectures** (24/40 et 24/40), sur seize captures
du marais, et corrigés aussitôt, sans nouvelle mesure
([design](design.md#choix-en-onglets--écrans-construits-11-novembre-2026)).
Le marais fait alors 1 657 points de large : à 1 366 points, colonne
repliée, il tient à 74 % ; colonne ouverte, il défile un peu de côté, comme
F03-AC43 le prévoit.

**Révisé par le porteur le 11 novembre 2026, après son essai du lot** (« ce
n'est pas grave si les choix ne sont pas dans l'ordre, si cela évite les
croisements dans les liaisons ; par contre, quand on clique sur la scène,
dans l'espace de travail, ils doivent l'être ») : les onglets d'une carte se
rangent comme partent leurs traits, au lieu de garder l'ordre du texte ; un
onglet sans trait (retour, sortie, choix à regarder) garde sa place ; « Ses
choix », dans le panneau, restent dans l'ordre du texte, comme ils l'étaient.
F03-AC62 et AC69 révisés, construit le même jour, sans migration, un commit.
Dit au porteur : sur le marais, aucune carte ne change, la disposition
suivant déjà l'ordre du texte partout ; la règle ne joue que là où elle n'y
parvient pas (deux scènes qui mènent aux deux mêmes suites dans des ordres
contraires), et l'ordre des onglets peut alors changer après un ajout.

**À lui dire, sans décision de ma part :** à la taille lisible (70 % sur le
marais), une phrase d'onglet fait environ 10 points à l'écran. Relever le
plancher à 85 % la porterait à 12, au prix d'un marais qui défile de côté
dans tous les cas : c'est le seuil de lecture qu'il a fixé le 8 novembre
(F03-AC43), donc sa décision. Le liseré de la couleur du chapitre, ocre
dans le marais, se lit comme l'ambre de ce qui attend (les deux lectures).

**Retouches du 11 novembre 2026, à sa demande, dans une conversation à part
(Opus 5.5), un commit local chacune, rien poussé :** la tête de la carte suit
son titre, sans seconde ligne vide (59 points pour une ligne, 76 pour deux) ;
la molette change la taille du schéma autour du pointeur, on se déplace en
tirant le fond (F03-AC58 révisé, deux doigts sur un pavé tactile zoomant
aussi, conséquence acceptée) ; la carte regardée grandit tout entière quand
une phrase ou une note coupée se lit en entier, au lieu d'un onglet qui
dépassait seul (« pas joli »). Les scripts de captures cherchent une carte
par son titre seul et se déplacent en tirant le fond ; celui de l'atelier
(`chemins-atelier`) n'a pas été relancé jusqu'au bout.

### Modifier un choix depuis « Chemins » (F03.1, 11 novembre 2026)

**Idée du porteur, règle proposée et validée le 11 novembre 2026** (« écris
les règles »), avec les trois recommandations : le clic sur l'onglet ouvre le
choix ; la modification venue de « Chemins » l'emporte sur celle du même
choix faite entre-temps dans la copie ; l'écran complet du choix, sans
version réduite. Règles : [F03.1](specifications.md#f03-modifier-un-choix),
F03-AC70 à AC76, et [F08.1](specifications.md#f08-ajout-du-plan). Ne pas lui
reposer : le tirage d'un onglet qui a déjà une destination, écarté.

**Vérifié avant d'écrire la règle, sans rien construire :**

- `FicheReglagesChoix` (`app/src/composants/copie/FicheChoix.tsx`) ne dépend
  pas de l'éditeur Plate : il reçoit le bloc `Choix`, des `GestesDeChoix`
  (régler, écrire, automatiser, ajouter, changer et ordonner les
  destinations, supprimer, cacher) et le contexte de la copie (`useCopie` :
  le livre, `pourEleve`). Le réutiliser dans l'espace de travail de
  « Chemins » demande de lui fournir ce contexte et des gestes qui écrivent
  dans le plan.
- Les retouches du plan (`retouches_du_plan`) savent trois sortes :
  `ajoute` (un bloc à la fin), `retire` (un bloc par son identité), `relie`
  (la destination d'un renvoi, migration `relier_depuis_le_plan`). Modifier
  un choix demande une quatrième sorte, le remplacement d'un bloc à sa
  place (la dernière retouche compte pour un même bloc), rejouée comme les
  autres sur le texte d'une page en retard : **une migration**, à dire au
  porteur avant de l'écrire, en base locale seulement.

**Construit en local le 11 novembre 2026** (Fable 5.2), dans une
conversation à part : un lot, un commit local, rien poussé sur `main` ni
appliqué à la vraie base. Sans maquette : conçu avec impeccable, regardé sur
des captures, sans critique en deux lectures (faite le 27 novembre 2026 :
voir la fin de cette section).

**La migration, `modifier_un_choix_depuis_le_plan`,** en base locale
seulement ([architecture](architecture.md#modifier-un-choix-depuis--chemins--11-novembre-2026)) :

- une colonne `pose` sur `retouches_du_plan` — la quatrième sorte de
  retouche : le bloc entier d'une phrase de choix et ses deux voisins ;
- `prive.poser_dans_le_texte` : la phrase prend la place du bloc de même
  identité ; s'il n'y est plus, elle se pose après son voisin d'avant, sinon
  avant son voisin d'après, sinon à la fin du récit ;
- une liaison cachée s'ajoute, tout à la fin du texte, et se retire comme un
  choix (`prive.poser_a_la_fin`, `prive.retoucher_texte`) ;
- `public.retoucher_depuis_le_plan` reçoit `p_pose` (la fonction à trois
  paramètres est remplacée ; les appels qui ne posent rien restent valables) ;
- `prive.plan_depuis` remplace `retouches_depuis` et `liaisons_depuis` : pour
  chaque bloc le dernier geste compte, et une liaison plus ancienne qu'une
  pose du même choix n'est pas rejouée ;
- `prive.ecrire_texte` rejoue aussi les poses ; `ecriture_lire` les donne au
  contrôle des droits de l'élève.

**Ce qui est construit.**

- *Ouvrir (F03-AC70, AC76) :* l'onglet d'un choix, ou sa ligne dans « Ses
  choix », ouvre le choix à la place de la scène ; l'onglet et son trait
  restent désignés ; ni l'élève, ni le téléphone, ni la vue de loin.
- *Les réglages de la copie, en entier (F03-AC71 à AC73) :*
  `FicheReglagesChoix` tel quel — libellé, destinations (« + », « Changer… »,
  « Retirer », ordre), nouvelle scène, phrase et flèche ronde, « Cacher ce
  choix (énigme) », « Supprimer ce choix » ; enregistrement sans bouton. Les
  gestes sont des règles du texte (`domaine/modifier-choix.ts`), que la copie
  emploie aussi.
- *Revenir (F03-AC74) :* « ← » et le titre de la scène, Échap, une autre
  carte ; la suppression dit son résultat avec « Annuler », qui rend le choix
  à sa place.
- *Pendant qu'on écrit la scène (F03-AC75) :* la copie ouverte reçoit la
  phrase modifiée à son enregistrement suivant, sans texte gardé à part.
- *Le lien caché :* ouvert par son onglet ou sa ligne, avec la fiche de la
  copie.

**Vérifié.** `npm run types`, `npm run lint` ; `npm test` (483 essais, dont
`modifier-choix` : F03-AC70 à AC76, et `chemins`, `copie`) ;
`npm run test:base` (468 essais, dont `modifier-un-choix` : neuf cas contre
la base locale, F03-AC75 compris, et les suites `ajout-du-plan`,
`relier-depuis-le-plan`, `construire-chemins`, `bloc-de-scenes`, inchangées
sauf un message) ; l'écran dans le navigateur, sur le marais, par
`npx playwright test --config playwright.local.config.ts modifier-un-choix`
(seize captures, puis deux pages ouvertes ensemble : la copie de celui qui
écrit reçoit la phrase modifiée, perd le choix supprimé et le retrouve à sa
place après « Annuler »). **Aucun parcours Playwright n'est écrit ni
rejoué** pour ce lot ; ceux de « Chemins » ne sont toujours pas accordés
(écrits et accordés les 26 et 27 novembre 2026, [plus bas](#parcours-playwright-rejoués-et-accordés-26-et-27-novembre-2026)).

**Précisions prises en construisant, toutes réglées avec le porteur le
11 novembre 2026** — onze confirmées, la neuvième remplacée par sa décision ;
ne plus les lui soumettre :

1. *L'onglet porte ce que fait le lecteur,* comme partout dans « Chemins » :
   changer « Ce que fait le lecteur » change l'onglet ; réécrire « La
   phrase » à la main la note « modifiée » et laisse l'onglet tel quel.
   **Confirmé par le porteur le 11 novembre 2026** (« on laisse « Ce que fait
   le lecteur » ») ; F03-AC72, qui disait « l'onglet porte la nouvelle
   phrase », est révisé. Ne pas lui reposer.
2. *« Annuler » rend un choix supprimé à sa place,* entre ses voisins — aussi
   pour la corbeille de « Ses choix », qui le remettait à la fin du texte
   depuis le lot 2. **Confirmé par le porteur le 11 novembre 2026.**
3. *Le lien caché entre dans ce lot :* la règle dit qu'il « s'ouvre de même ».
   Son numéro, « Proposer comme choix » et « Retirer ce lien caché » se font
   donc depuis « Chemins », avec « Annuler », et « Cacher ce choix (énigme) »
   aussi ; cela a demandé que les liens cachés passent par les retouches du
   plan. « Libérer le numéro », que la copie propose après un retrait, n'est
   pas repris ici : il reste dans le menu de la scène. **Confirmé par le
   porteur le 11 novembre 2026,** « Libérer le numéro » compris (« pas
   besoin ») : ne pas le lui reproposer dans le message du retrait.
4. *« Annuler » après « Cacher ce choix »* rend la phrase à sa place ; le
   numéro de la destination reste fixé, comme dans la copie. **Confirmé par
   le porteur le 11 novembre 2026.**
5. *Un choix supprimé dans la copie, pendant qu'on le modifie depuis
   « Chemins »,* y revient à sa place au prochain enregistrement : la version
   de « Chemins » l'emporte, comme pour une phrase changée des deux côtés.
   À l'inverse, modifier un choix qui n'est plus dans le texte enregistré est
   refusé (« Ce choix n'est plus dans la scène. »). **Confirmé par le porteur
   le 11 novembre 2026.**
6. *« Supprimer ce choix », depuis l'écran du choix, emporte la phrase
   entière,* avec toutes ses destinations ; la corbeille de « Ses choix »
   refuse toujours une phrase à plusieurs destinations, et dit désormais
   « ouvrez ce choix pour la modifier ». **Confirmé par le porteur le
   11 novembre 2026.** Dépassé le même jour pour la corbeille : depuis « un
   choix, un onglet » (précision 9), la ligne de « Ses choix » est le choix
   entier, toutes ses destinations en vue, et sa corbeille l'emporte entier
   elle aussi (`82827e8`).
7. *Un seul niveau :* pas de croix sur l'écran du choix ; « ← », Échap ou
   une autre carte ramènent à la scène, un second Échap au plan. Cliquer la
   carte déjà choisie ne referme pas le choix ; cliquer le fond du schéma
   revient au plan. **Confirmé par le porteur le 11 novembre 2026 :** ne pas
   lui reproposer de croix sur l'écran du choix.
8. *La scène attend sous le choix :* son panneau garde ce qu'on y tapait, et
   au retour la ligne du choix est désignée un instant. **Confirmé par le
   porteur le 11 novembre 2026.**
9. *Une phrase à deux destinations :* j'avais construit deux onglets
   désignés et deux lignes de « Ses choix ». **Remplacé sur décision du
   porteur le 11 novembre 2026,** construite dans une conversation parallèle
   (`82827e8`) : un choix, un onglet ; s'il mène à plusieurs scènes, un seul
   onglet d'où part un trait par destination, et une seule ligne dans « Ses
   choix », ses destinations dessous. Le choix ouvert garde donc son onglet
   cerné et tous ses traits allumés ; vérifié à l'écran avec ce lot. Ne pas
   lui reproposer un onglet par destination. Les règles de « Choix en
   onglets » (F03-AC62, design) le disent depuis le 27 novembre 2026.
10. *L'enregistrement :* aussitôt pour une destination, l'ordre, la flèche
    ronde ; à la sortie du champ ou à Entrée pour « Ce que fait le lecteur »,
    comme dans la copie ; 0,7 s après la frappe pour « La phrase ». Chaque
    enregistrement est une version de la scène, comme tout geste du plan.
    **Confirmé par le porteur le 11 novembre 2026.**
11. *Une nouvelle scène créée depuis « Changer… »* peut l'être dans un autre
    chapitre, comme dans la copie ; elle se crée à la fin du chapitre choisi.
    **Confirmé par le porteur le 11 novembre 2026.**
12. *Les mots :* « Modifier ce choix » et « Régler ce lien caché » en bulle
    sur les lignes de « Ses choix » ; « Revenir à la scène (Échap) » sur la
    flèche ; « Ouverture du choix… » si la lecture tarde. **Confirmé par le
    porteur le 11 novembre 2026.**

**À lui dire, sans décision de ma part**
([design](design.md#modifier-un-choix-depuis--chemins---écran-construit-11-novembre-2026)) :
« Supprimer ce choix » (cerné de brique, venu de la copie) et « Supprimer la
scène » (gris, de « Chemins ») n'ont pas la même forme au même pied de
volet.

**Essai :** `app/README.md`, « Essayer « Modifier un choix depuis
Chemins » ».

**Retouche du 11 novembre 2026, à sa demande, dans la même conversation :**
dans « Chemins », les boutons « Tout voir », « − », « + » passent sous la
mini-carte (« c'est mieux je trouve ») ; dans le coin du cadre, ils ne
bougent plus quand elle paraît ou se replie. Ne pas les remettre au-dessus.

**Retouche du 11 novembre 2026, à sa demande, après la mise en ligne :** les
phrases des onglets ne disparaissent plus quand le schéma est réduit
(« c'est bizarre ») ; onglets et ronds de sortie restent tels quels à toute
taille (F03-AC68 révisé). Ne pas les masquer de nouveau. En ligne le même
jour à sa demande, sans migration : code jusqu'à `06e5cd8`, déploiement
réussi.

**En ligne le 11 novembre 2026, à sa demande** (« tu peux commit le tout et
mettre en ligne si tout est bon ») : avec ce lot partent tous les commits
locaux de « Chemins » depuis `f4fb4c8`, qui se suivent — le bloc de scènes
(lots 3 et 4, « Affiner »), « Chemins » en atelier, les choix en onglets et
leurs retouches, « un choix, un onglet ». Avant de pousser : types, lint,
484 essais unitaires, 468 essais contre la base locale et la compilation
complète. Vraie base sauvegardée (`app/sauvegardes/2026-11-11-19-00`), trois
migrations appliquées par Claude — `bloc_de_scenes`, `relier_depuis_le_plan`,
`modifier_un_choix_depuis_le_plan`, **à ne plus modifier** —,
`verifier:production` passé, code poussé jusqu'à `403eeba`, déploiement
réussi chez Vercel, le site répond. Non vérifié en ligne : les écrans de
« Chemins » une fois connecté, que seul son compte ouvre. Restent en local,
non commités, seize fichiers de `app/tests/parcours/` d'une autre
conversation ; les parcours Playwright de « Chemins » ne sont toujours pas
accordés (ils le sont depuis les 26 et 27 novembre 2026, [plus bas](#parcours-playwright-rejoués-et-accordés-26-et-27-novembre-2026)),
et la critique en deux lectures de l'écran du choix n'est pas faite (faite
le 27 novembre 2026, ci-dessous).

**Critique en deux lectures, faite le 27 novembre 2026** à sa demande, dans
une conversation à part : 27/40 (lecture informée) et 26/40 (lecture
indépendante de 25 captures) ; points d'ergonomie corrigés aussitôt, sans
nouvelle mesure, un commit local, sans migration, rien poussé. Détail, ce
qui est corrigé et ce qui est laissé :
[design](design.md#critique-en-deux-lectures-27-novembre-2026). Deux
recommandations en sortent, acceptées par le porteur le même jour (« Oui
pour les deux recommandations, construis-les ») et construites dans un
second commit local, sans migration, rien poussé : la phrase qui reçoit une
deuxième destination prend « ou au » avant sa ponctuation (F05.2,
F05-AC66) ; les lignes de « Ses choix » nomment leurs destinations par le
titre seul (F03.1). **En ligne le 27 novembre 2026 à sa demande** (« Mets en
ligne »), sans migration, avec les commits de l'autre conversation sur les
classes, qu'il a accepté de pousser ensemble : types, lint, unitaires,
477 essais contre la base locale et la compilation complète passés, code
poussé jusqu'à `2e0e3a1`, déploiement réussi, le site répond.

### Fiche de l'histoire à imprimer (F02.1, 18 novembre 2026)

**Révisée par le porteur le 19 novembre 2026** (« 1 oui, 2 oui, 3 oui ») :
la liste « Lieux » est retirée, chaque partie reçoit une description
facultative à la place (l'endroit, l'ambiance), et les règles du jeu sortent
de la fiche ; reconstruite le même jour (plus bas, « Reprise du 19 novembre
2026 »). Ce qui suit sur les lieux décrit la première construction, remplacée.

Décidée par le porteur le 18 novembre 2026, à la place d'une fiche de
référence sur papier prévue pour la page « Ressources » : l'application
compose la fiche depuis la Préparation, remplie, prête à imprimer
([F02.1](specifications.md#f021--fiche-de-lhistoire-à-imprimer), F02-AC21
à AC26). Ses réponses, sur recommandation : une liste « Lieux » ajoutée à
l'étape « Univers » (oui) ; le contenu proposé, sans les grandes étapes ni
résumé par l'IA (oui) ; l'impression seule, sans version à l'écran pour
l'élève. **Construction autorisée le même jour,** à sa demande dans une
conversation à part, en local, un commit, rien poussé sur `main` ni appliqué
à la vraie base sans sa demande. Une migration est attendue (les lieux).
Écran sans maquette : impeccable et deux lectures avant de le lui montrer.
Une fois construite, le déroulé du projet (`ressources/deroule-du-projet/`,
étape 4) la signale comme fonction de l'outil, à la place de « Fiche de
référence de l'histoire · à venir ».

**Construite en local le 18 novembre 2026,** dans une conversation à part,
un commit, rien poussé sur `main` ni appliqué à la vraie base :

- **Migration `lieux`,** base locale seulement : la table des lieux (nom de
  60 caractères, phrase de 160, rang), réservée à l'adulte comme la
  Préparation, et `ordonner_lieux`, qui range la liste d'un geste.
- **Les lieux,** sous « Nous retenons » de l'étape « Univers », projection
  comprise : ajouter, modifier sur la ligne (« OK », Entrée ou un clic
  ailleurs gardent ; « Annuler » ou Échap rendent), supprimer avec
  « Annuler », qui remet le lieu à sa place, ordre tiré au repère de prise.
  Ils entrent dans le contexte des aides de l'IA (bloc `lieux`), dans les
  noms que la correction ne touche pas et dans les indices de la dictée.
- **La fiche,** `/projet/…/fiche-de-l-histoire`, ouverte par « Imprimer la
  fiche de l'histoire » à droite du titre de la Préparation, à toutes les
  étapes : la feuille A4 telle qu'elle s'imprimera, le nombre de pages, un
  pointillé « page 2 » là où l'impression coupera, et « Imprimer » ; au-delà
  d'un recto verso, le message nomme la rubrique la plus longue. Allure des
  feuilles du site (Andika, titre en cursive, dragon, filets graphite qui
  tiennent à la photocopie), la date de la version au pied.
- **Tests :** F02-AC21 à AC26 en unitaires (`fiche-de-l-histoire.test.ts`) et
  contre la base (`lieux.test.ts`) ; aucun parcours Playwright. Captures :
  `npx playwright test --config playwright.local.config.ts fiche-de-l-histoire`,
  contre le serveur 4840, qui compte aussi les pages du vrai PDF.
- **Écrans critiqués en deux lectures** (28/40 et 24/40) et corrigés : place
  des jambages de la cursive sous le titre, coupure de page montrée, feuille
  réduite sur un téléphone, même forme pour ajouter et modifier un lieu,
  phrase dans un champ qui grandit, « i » sur les lieux.

Précisions prises en construisant, **confirmées en bloc par lui le 19 novembre 2026** (« ok pour les six précisions ») — ne plus les lui soumettre :

1. Phrase d'un lieu de 160 caractères (120 pour un objet) — tombée avec les
   lieux le 19 novembre 2026.
2. Sans carte de héros, le texte retenu de l'étape « Personnages » s'imprime
   sous « Les personnages » ; une carte « Le héros » encore vide n'apparaît
   pas.
3. La feuille d'aventure n'entre que si elle s'imprime dans le livre ; elle
   s'y lit en lignes (« Volonté : 5 au départ », « Inventaire », « Un dé »).
4. « Notre façon d'écrire » (« Ma façon d'écrire » en projet personnel) est
   imprimée telle quelle, bien qu'écrite pour l'IA.
5. « Imprimer » est éteint sur une fiche vide ; la commande de la
   Préparation reste visible.
6. La date « à jour du… » au pied de la fiche, pour reconnaître une copie
   dépassée.

**Reprise du 19 novembre 2026,** construite en local le même jour dans la
même conversation, un commit, rien poussé sur `main` ni appliqué à la vraie
base :

- **Migration remplacée :** `lieux`, jamais poussée, disparaît (table,
  fonction et ligne de l'historique retirées de la base locale, sans la
  remettre à zéro) ; `description_des_parties` ajoute aux parties une
  description de 300 signes au plus, que le poste d'un élève ne lit pas.
- **Les lieux sont retirés partout :** écran de l'Univers, commandes,
  contexte de l'IA, correction, dictée, tests.
- **La description d'une partie** s'écrit sous sa carte à l'étape « Grandes
  étapes » (directement, comme « Nous retenons ») et dans ses réglages depuis
  « Parties et chapitres », avec un « i » qui dit à quoi elle sert. Elle part
  avec les aides demandées sur une scène de la partie : consigne, idées de
  choix, bloc de scènes, écriture d'une scène et description d'une image de
  scène (bloc `partie`, avant le chapitre).
- **La fiche** remplace « Les lieux » par « Les parties de l'aventure » et ne
  reprend plus les règles du jeu.
- **Tests :** F02-AC21 à AC26 en unitaires (`fiche-de-l-histoire.test.ts`) et
  contre la base (`tests/base/fiche-de-l-histoire.test.ts`, qui remplace
  `lieux.test.ts`) ; aucun parcours Playwright. Écran vérifié sur le serveur
  4840 et par les captures ; retouche d'un écran existant, sans critique en
  deux lectures.

Précisions prises en construisant, **confirmées en bloc par lui le 19 novembre 2026** (« Oui, en bloc ») — ne plus les lui soumettre :

1. Seules les parties qui ont une description figurent sur la fiche : leurs
   titres seuls redonneraient le plan, que la fiche ne reprend pas. —
   **Révisée par lui le 19 novembre 2026** (« ok fais-le », plus bas).
2. La description d'une partie part aussi avec la description d'une image de
   scène, en plus des quatre aides nommées.
3. La description tient sur une ligne qui s'allonge (un retour à la ligne
   devient une espace), 300 signes au plus.

**En ligne le 19 novembre 2026, à sa demande (« Mets en ligne ») :** types,
503 essais unitaires, 475 sur 476 essais contre la base et la compilation
complète passés sur une copie propre des seuls commits poussés (l'essai
F14-AC30 de la sauvegarde de la nuit n'échoue que dans cette copie, et passe
dans le dossier du projet ; il ne touche pas à ce lot). Vraie base
sauvegardée (`app/sauvegardes/2026-11-19-14-53`), migration
`description_des_parties` appliquée par Claude (**à ne plus modifier**),
`verifier:production` passé, code poussé jusqu'à `1cea03f`, déploiement
réussi chez Vercel, le site répond. Non vérifié en ligne : la fiche une fois
connecté, que seul son compte ouvre.

**Retouche du 19 novembre 2026, décidée par lui (« ok fais-le ») :** toutes
les parties figurent sur la fiche, dans l'ordre du livre, chacune avec son
image de repérage en vignette de 2,5 cm, son titre et sa description si elle
en a une ; pas les chapitres. Une partie a toujours une image de repérage (la
sienne ou un visuel de l'application, F10.1) : il n'y a donc jamais de case
vide. Construite en local le même jour, sans migration, un commit, rien
poussé ; F02.1 et F02-AC21 à AC23 révisés, tests repris. Sur l'histoire
d'essai (quatre parties, trois personnages, quatre objets), la fiche tient
toujours en recto verso, au PDF comme à l'écran.

**Rubriques à cocher, décidées par lui le 19 novembre 2026** (« Oui, comme
ça ») et construites en local le même jour, un commit, rien poussé : une case
par rubrique (jamais par élément), derrière « Réglages » sur l'écran de la
fiche, le panneau flottant de la page des fiches de rédaction ; tout coché par
défaut, la fiche qui suit à mesure, le choix gardé avec le projet. Migration
`rubriques_de_la_fiche` (base locale seulement) : `projets.fiche_masquee`, la
liste des rubriques décochées, limitée aux huit rubriques, que le poste d'un
élève ne lit pas. F02-AC27 ajouté, testé en unitaires et contre la base ; le
script de captures décoche deux rubriques et vérifie qu'elles restent
décochées après rechargement. Précisions **confirmées par lui le 19 novembre
2026** (« ok pour les trois précisions ») — ne plus les lui soumettre : toutes
décochées, « Imprimer » s'éteint ; sans carte de héros, le texte retenu des
personnages suit la case du héros ; les cases portent le titre de la rubrique
tel qu'il s'imprime (« Le héros » ou « Les héros », « Ma façon d'écrire » en
projet personnel).

**En ligne le 19 novembre 2026, à sa demande (« ok pour les trois
précisions, mets en ligne ») :** les suites complètes passées (504 essais
unitaires, 477 contre la base), vraie base sauvegardée
(`app/sauvegardes/2026-11-19-15-21`), migration `rubriques_de_la_fiche`
appliquée par Claude (**à ne plus modifier**), `verifier:production` passé,
code poussé jusqu'à `e61fdc7` (avec `1f0980f`, les tutos de l'Aide d'une autre
conversation, sans code de l'application), déploiement réussi chez Vercel, le
site répond. Non vérifié en ligne : la fiche une fois connecté, que seul son
compte ouvre.

### Page « Ressources » (F14, 19 novembre 2026)

Entretien du 19 novembre 2026, règles en F14,
[« Page « Ressources » »](specifications.md#f14-ressources), critères
F14-AC55 à AC61 ; documents tous validés par le porteur (« Matériel
pédagogique », plus haut). **Validé dans son ensemble par le porteur le
19 novembre 2026** (« je valide »), avec le coupon seul de la lettre ;
construction autorisée le même jour en trois lots, en local, un commit par lot, rien poussé
sur `main` sans sa demande ; aucune migration ; aucun parcours Playwright
sans sa demande (tsc, lint, tests unitaires et l'écran).

1. **Les fichiers :** `composer.mjs` écrit les PDF et la vignette JPEG de la
   première page de la version complète dans `app/public/ressources/`, et
   les PDF quittent les dossiers sources (une seule copie dans Git) ; les
   `data-pdf` du déroulé deviennent les adresses du site, son PDF recomposé ;
   le tirage « coupon seul » de la lettre, trois par feuille ;
   la liste des documents (temps, titre, phrase, format, versions,
   étiquette) dans un module du domaine, avec le test qui vérifie chaque
   fichier (F14-AC56, AC60).
2. **La page `/ressources` :** conçue avec impeccable, textes avec
   copywriting, critiquée en deux lectures sur des captures avant de lui
   être montrée ; chapeau, ligne d'usage, sommaire, encart des programmes,
   métadonnées et données de la page (F14-AC55, AC57, AC58).
3. **Les liens et l'autorisation :** en-tête, pied, accueil, « Aide », guide
   (document du guide puis `npm run guide:texte`), plan du site,
   `robots.txt`, `llms.txt` ; retrait du modèle d'autorisation, renvoi de
   son adresse, liens de l'« Aide » et de « Imprimer et partager » vers le
   coupon de la lettre (F14-AC59, AC61, AC33 révisé).

**Lot 1 construit le 19 novembre 2026** (sans migration) : `composer.mjs` écrit
dans `app/public/ressources/` les PDF et, pour la version complète, la vignette
JPEG de la première feuille (556 points de large, 50 à 100 Ko) ; les PDF des
dossiers sources sont retirés ; la lettre a son tirage « coupon seul »
(`lettre-aux-familles-coupon.pdf`, trois par feuille, le premier sans trait de
coupe) ; les liens du déroulé mènent à `iletaituneclasse.com/ressources/…`, son
PDF recomposé ; la liste des documents est dans `app/src/domaine/ressources.ts`
(le bloc « Pour mener le projet » et les quatre temps ; le temps 4 n'a pas de
document à lui, sa phrase renvoie au bon de précommande, seconde feuille de la
lettre), et `tests/unitaires/ressources.test.ts` vérifie les fichiers, l'étiquette
et les liens du déroulé. Pris sans lui être soumis : les libellés des boutons
(« Version complète », « Version à compléter », « Fiche de l'élève »,
« Corrigé », « Exemples de réponses » pour la recherche générale, « Exemple
rempli », « Feuille vierge », « Coupon seul ») ; tous les documents recomposés
(environ 19 Mo de plus dans l'historique, une fois).

**Lot 2 construit le 19 novembre 2026** (`5592571`, sans migration) : la page
`(public)/ressources/`, sœur du guide (table chaude, page de titre sur papier où
Bouquin déroule son chemin, titre en cursive, sommaire collant qui marque le temps
qu'on lit) ; chaque document posé par la vignette de sa première feuille, un peu
de travers, qui se redresse au survol ; l'encart « Les programmes » sur une fiche
à filet bristol ; une feuille de fin, « Et pour écrire le livre ? », avec le seul
bouton plein (« Créer un compte ») et le dragon endormi ; données de page
(`CollectionPage`, un `LearningResource` par document). Le proxy ne passe plus par
les fichiers de `/ressources/`. Conçue avec impeccable, critiquée en deux lectures
sur 18 captures en 1440 et 390 points (28/40 informée, 24/40 indépendante) et
corrigée aussitôt : le sommaire suit la lecture ; une seule règle pour l'ordre
des boutons, la feuille de l'élève d'abord ; « Ouvrir le PDF » pour un document à
une version ; la phrase du temps 1 nomme la lettre aux familles ; « Lire le livre
en ligne » sous les deux recherches sur un livre d'exemple ; l'encart ne cite
plus le CP ; le chapeau dit « aux classes qui n'utilisent pas Il était une
classe » au lieu de « sans l'outil » ; sur téléphone, les boutons sous la
vignette, sur toute la largeur ; de l'air sous la cursive de la fin. Écartés de
la critique, contre ses décisions : une durée ou un nombre de séances par temps,
la lettre rangée hors du temps 1, un « Tout télécharger » en archive. Captures :
`npx playwright test --config playwright.local.config.ts ressources`.

**Lot 3 construit le 19 novembre 2026** (sans migration) : « Ressources » dans
l'en-tête entre « Guide » et « Aide » (grand écran), « Leçons et fiches à
imprimer » au pied sous le guide, une ligne de choix sur l'accueil sous celle du
guide ; dans l'« Aide », « Voir les documents à imprimer » sous la question du
matériel, dont la réponse le dit en une phrase, et « Lettre aux familles et
autorisation » en tête des modèles ; plan du site, `robots.txt` (`/ressources/`
ouvert aux robots des IA) et `llms.txt` (la page, puis chaque PDF avec sa
phrase). Le guide renvoie à la page dans « Avant de commencer », dans les parties
3 (feuilles de recherche et deux leçons), 5 (leçon 3), 7 (leçon 2 et « Mon
chapitre ») et 12 (la lettre et son coupon), et à sa fin (« Les documents à
imprimer ») ; `SANS_RESSOURCES` est retiré de `scripts/guide-texte.ts`. Le modèle
d'autorisation de diffusion est retiré de `MODELES` ; son adresse et son fichier
renvoient (308) à `/ressources#lettre-aux-familles` ; « Imprimer et partager »
mène au coupon seul (« Autorisation (coupon) », « Autorisation à faire
signer »). Tests unitaires accordés (guide, redirections, coupon de la lettre) :
508 passés ; `tsc` et le lint propres. Les parcours `pages-publiques.spec.ts` et
la capture `etape9.spec.ts` sont accordés au retrait du modèle, sans avoir été
lancés. Précisions à lui faire confirmer : les phrases ajoutées à son guide
(cinq renvois) ; les libellés du pied (« Leçons et fiches à imprimer ») et de
l'accueil (« Si vous cherchez des leçons et des fiches à imprimer, ouvrez les
ressources ») ; la feuille de fin de la page et son bouton « Créer un compte ».

**Repris le 20 novembre 2026, d'après une relecture de GPT qu'il a transmise**
(« améliore en fonction de ce qui te semble pertinent ») ; tout est retenu, sans
changement de règle : « Commencer par le déroulé du projet » en bouton cerné sous
le chapeau, si bien que le premier écran du téléphone a un PDF ; sur téléphone, le
titre en trois lignes au lieu de six (dragon plus petit, espacements et chapeau
resserrés) ; le temps 4 reçoit un document, le bon de précommande seul, nouveau
tirage de la lettre (`lettre-aux-familles-bon.pdf`, avec sa vignette en largeur,
`data-vignette` dans `composer.mjs`), et sa phrase renvoie à la partie 12 du guide
au lieu de la lettre ; sous la vignette, « Aperçu : corrigé » (ou « version
complète », « exemple rempli ») quand elle ne montre pas la version du premier
bouton ; la phrase du temps 1 dit qu'on prend la feuille de recherche du livre lu,
et celles des trois recherches le redisent ; « Les programmes, en bref » raccourci
à deux phrases et les textes, aligné sous sa feuille ; l'ancre en double
(`programmes`) devient `les-programmes` pour l'encart, un test vérifie que chaque
ancre est unique ; sur tablette et téléphone, un bouton « Sommaire » fixe une fois
le sommaire passé, qui dit le temps qu'on lit, comme dans le guide. 509 tests
unitaires passés. Son constat que `/ressources` n'existe pas en ligne est attendu :
rien n'est poussé.

**Revu par lui le même jour :** le grand titre devient « Ressources pour un projet
d'écriture en classe » (on ne savait pas tout de suite qu'on était sur les
ressources) ; plus de « du CE1 au CM2 (7 à 11 ans) », ni dans le chapeau, ni dans
la description, ni dans les données de page ou `llms.txt` (« des collégiens
peuvent très bien utiliser le site ») ; la lettre aux familles et le bon de
précommande sont deux PDF (la lettre d'une page avec son coupon, au temps 1 ; le
bon au temps 4), le déroulé liant le bon à son propre PDF.
Puis, à sa demande : « Tout est gratuit » retiré du chapeau (« inutile de le
préciser ») ; la description pour les moteurs garde « Gratuit. », son choix. Le
bouton « Commencer par le déroulé du projet » est retiré à sa demande (« inutile
puisque c'est le premier doc proposé par la suite ») : ne pas le reproposer.

**En ligne le 20 novembre 2026, à sa demande** (« tu peux mettre en ligne »), sans
migration : code poussé jusqu'à `ed8e0bb`, avec quatre commits d'autres
conversations (tutos 3 et 4, documents de `ressources/`, relance du héros sans
pronom) ; dates de mise à jour du guide et de la page au 20 novembre 2026 (plan du
site, données de page). Constaté en ligne : la page, ses PDF et vignettes, le
renvoi (308) de l'ancien modèle vers la lettre, le plan du site (`/ressources` et
le guide datés du 20, plus de modèle d'autorisation), `robots.txt` (`/ressources/`
ouvert aux robots des IA), `llms.txt`, l'adresse canonique et les données de page.
Le lint signale deux erreurs dans `Livre.tsx`, déjà en ligne, d'une autre
conversation. À sa charge : demander l'indexation de `/ressources` et du guide dans
Search Console, et soumettre `/ressources` dans Bing Webmaster Tools.
Sur l'inspection de Bing le même jour : description ramenée de 187 à 150 signes,
un texte de remplacement aux treize vignettes et aux deux dragons. Restent au-dessus
de 160 signes, sans signalement de Bing à ce jour : l'« Aide » (171) et la
bibliothèque (176).

### Pages publiques pour les deux sortes de récit (F14, 23 novembre 2026)

Organisation validée par le porteur le 23 novembre 2026
([F14](specifications.md#f14-deux-recits)). Cinq parts, dans cet ordre,
chacune sur son instruction :

1. **Les textes de l'accueil et de l'« Aide » — posés en local le 23 novembre
   2026,** un commit, sans migration, rien poussé (F14-AC72 à AC75) : premier
   écran (titre d'onglet, description, grand titre, phrase dessous), troisième
   temps du passage 12, une phrase du passage 52, pied des pages publiques,
   deux questions de l'« Aide », `llms.txt`, image de partage refaite. Les
   textes sont dans `app/src/domaine/presentation.ts` et
   `textes-publics.ts`, où leurs tests les lisent. Contrôles : `tsc`, lint,
   tests unitaires (524), l'accueil et l'« Aide » vus sans compte en
   1440 × 900 et 390 × 664. Trois parcours qui cherchent le grand titre sont
   accordés (`pages-publiques`, `lecteur`, `ouverture-de-bout-en-bout`) sans
   être lancés : aucun parcours Playwright sans sa demande.
   Repris le 24 novembre 2026 sur son premier retour, un commit local : la
   phrase du passage 52 dit que l'histoire classique est venue avant l'outil
   (« c'était plus tôt ») ; le texte du premier écran passe à trois lignes
   (« trop de texte ») ; le titre d'onglet à 73 signes, sans le nom du site
   (« fais plus court ») ; image de partage refaite. Les libellés restent à
   lui, qui les affine en les lisant.
2. **Une histoire classique d'exemple — écrite et chargée en local le
   25 novembre 2026,** un commit, sans migration, rien poussé, rien dans la
   vraie base, aucun appel payant. Entretien court le même jour
   ([F14](specifications.md#f14-histoire-d-exemple)) : « Le hérisson qui
   voulait voir la mer » (clé `herisson`), sujet choisi par le porteur contre
   une histoire avec les mascottes ; CP-CE1, une partie sans titre imprimé,
   six chapitres de trois scènes, dix-huit scènes, 1 435 mots, au présent.
   - *Écriture :* par Claude lui-même, puis deux relecteurs en parallèle
     (liaisons et langue ; une lectrice de 7 ans et son enseignante), leurs
     rapports arbitrés en une liste, un dernier passage du premier. Ce
     qu'ils ont trouvé : le coquillage « contre l'oreille » alors qu'il est
     attaché sur le dos ; la mouette et le chat qui répondent à ce que Pépin
     n'a pas dit ; la rivière quittée sans raison au village ; la mare, seule
     image de la mer sans grandeur ; le refrain absent de la dernière page ;
     « dune », « dévale », « Allons donc », « en voilà une tête », trop durs
     à 7 ans.
   - *Chargeur :* une conception dit sa sorte de récit (`RECIT`), et une
     histoire classique se crée sans départ, sans numéros ni ordre à
     établir ; la conception pose elle-même les espaces insécables de la
     ponctuation, que l'application ne pose pas.
   - *Bibliothèque :* « Histoire classique » sur la carte et dans le tiroir,
     « Histoires classiques » dans le filtre (F14-AC77).
   - *Filet entre les scènes, à sa première lecture le même jour :* il
     demande ce que sont « ces traits de séparation partout ». Décidé par
     lui sur recommandation, construit aussitôt, un commit, sans migration :
     « Séparer les scènes par un filet », réglage de « Mettre en page » pour
     le récit classique, éteint au départ (F11.5 révisé, F11-AC102 révisé,
     F11-AC119) ; le premier paragraphe d'une scène qui en suit une autre
     prend l'alinéa des autres. Le parcours `lecteur.spec.ts` est accordé
     sans être lancé.
   - *Précisions prises en écrivant, confirmées par lui le 27 novembre 2026
     (« c'est ok ») — ne plus les lui soumettre :* l'image du
     dernier chapitre vient en tête de la scène où Pépin voit la mer, non en
     tête du chapitre, pour ne pas la montrer avant le texte ; un chapitre par
     page nouvelle, les pages numérotées. La page de fin, à sa demande le
     25 novembre 2026 (« c'est pas nécessaire »), ne dit plus que le livre a
     été écrit et illustré par une intelligence artificielle : il reste « Ce
     livre est un livre d'exemple du site Il était une classe. », puis « Et
     toi, avec ta classe, quelle histoire écriras-tu ? ».
   - *Images, faites par lui le 25 novembre 2026* d'après les neuf prompts
     de la conversation, et posées le même jour, un commit : six dans le
     récit (`IMAGES_DU_PORTEUR`), l'illustration de la page de titre et la
     couverture (`LIVRE`, que le chargeur pose désormais avec la mise en
     page et les pages de présentation), la planche du héros gardée à côté
     (`images-du-porteur/`). L'illustration du titre, sur fond crème, faisait
     un rectangle sur la page blanche : recadrée sur le coquillage, fond
     blanchi, 1 024 points de large pour rester au-dessus de 200 points par
     pouce. La couverture fait 1 024 × 1 536 : bonne pour le site, « trop
     floue pour l'imprimeur » selon l'application. Livre mené jusqu'au PDF
     définitif (15 pages), instantané exporté puis rechargé avec succès
     (`npm run livres:exemple -- herisson --refaire`).
   - *Vraie base, le 25 novembre 2026, à sa demande (« Oui, en ligne ») :*
     contrôles relancés (types, lint, 531 tests unitaires, 477 tests contre
     la base), vraie base sauvegardée, aucune migration en attente, livre
     chargé sur son compte par `npm run livres:exemple -- herisson
     --production … --oui` (18 scènes, 8 images) ; le PDF définitif s'y
     refait dans « Imprimer et partager ».
   - *Code en ligne le 25 novembre 2026, sur son accord (« Oui, pousse
     tout ») :* `main` poussé jusqu'à `c2a69d7`, avec trois commits de code
     d'une autre conversation (accueil allégé, « Comment lire ce livre » au
     « vous »), déploiement réussi, `verifier:production` passé, la
     bibliothèque en ligne dit « Histoires classiques ».
   - *Publié par lui le 25 novembre 2026,* dans la bibliothèque et en
     seconde place du passage 27. Il relève aussitôt que le texte du passage
     est faux (« Deux livres écrits par une classe. Écrits par mes
     élèves… ») et que le lien vers la bibliothèque a disparu : le texte se
     choisissait d'après les nombres de passages, qu'une histoire classique
     n'a pas. Corrigé en local, un commit, sans migration (F14-AC78) : les
     deux livres nommés, sans dire qui a écrit l'exemple, à sa demande
     (« un exemple du site », proposé, retiré par lui) ; « Histoire classique » sous sa
     couverture ; « Lire un exemple » dans l'« Aide ». Pour le voir en
     local, le livre a été proposé puis publié dans la bibliothèque locale :
     cette proposition a déclenché la relecture par l'IA, un vrai appel de
     0,041 dollar, non prévu et dit au porteur. **En ligne le 25 novembre
     2026 à sa demande** (« tu peux ensuite pousser en ligne ») : code
     poussé jusqu'à `9f20fcd`, déploiement réussi, le passage 27 et le lien
     de l'« Aide » relus sur `iletaituneclasse.com`.
   - *Reste, d'avant sa publication :* ses gestes : proposer le livre à la
     bibliothèque depuis « Partager », le publier dans `/admin/livres`, le
     poser en seconde place du passage 27 dans `/admin` ; enfin le lien
     « Lire un exemple » de l'« Aide », quand le livre a son adresse
     publique.
3. **La voix de la vidéo de visite, trois phrases, et son carton de fin —
   faits en local le 24 novembre 2026,** un commit, sans migration, rien
   poussé. Phrases validées par le porteur (« ok je valide ») et enregistrées
   par lui chez ElevenLabs (sections 1, 3 et 5 entières), posées par
   `transcrire.mjs` ; la page du passage 1 écrit la nouvelle phrase (choix
   descendus de 60 points) ; carton « Votre classe écrit son livre. » ;
   sous-titres refaits, une coupe trop longue reprise dans `preparer.mjs`
   (après une virgule ou avant « et », « ou », « puis ») ; rendu v24,
   1 min 28, posé dans `app/public/accueil/` avec sa durée et sa date dans
   `VIDEO_POUR_LES_MOTEURS`. Texte : `video/visite/SCRIPT.md`.
4. **La partie « Et pour une histoire classique ? » du guide — posée en local
   le 24 novembre 2026,** un commit, sans migration, rien poussé, après un
   court entretien sur son histoire classique (CP-CE1, un mois, texte à
   trous). Partie 15, en dernier, pour ne pas renuméroter les quatorze
   premières ; les sept parties valables pour tout livre y sont nommées en
   renvois courts (numéros cerclés), et « Avant de commencer » y mène ; le
   texte à trous s'ajoute à la carte CP-CE1 de la partie 2 ; pas d'encart de
   l'outil, le guide ayant déjà ses cinq. Texte et notes :
   [document du guide](guide-ecrire-un-livre-dont-vous-etes-le-heros.md),
   partie 15. Contrôles : `tsc`, lint, tests unitaires (525), la page vue en
   grand et en 390 points.
5. **Une page pour l'auteur seul, au pied du site — posée en local le
   24 novembre 2026,** un commit, sans migration, rien poussé, après un court
   entretien (« Je valide les trois ») : `/creer-un-livre-dont-vous-etes-le-heros`,
   mot-clé « créer un livre dont vous êtes le héros », limitée au livre-jeu ;
   un lien au pied (« Commencer ») et un sous la question de l'« Aide » sur
   l'auteur seul, rien ailleurs ([F14](specifications.md#f14-auteur-seul),
   F14-AC76). Écran sans maquette, conçu avec impeccable dans la famille des
   ressources (page de titre sur papier, Bouquin qui tient son livre, trois
   captures déjà publiées par le guide, dont une recadrée sur l'écriture de la
   scène, `public/guide/copie-la-lanterne*.webp`). Contrôles : `tsc`, lint,
   tests unitaires (528), la page vue sans compte en 1440 × 900 et 390 × 844.
   Sans critique en deux lectures, le porteur ne l'ayant pas demandée pour
   cette page. Reprise le même jour sur sa lecture, avant le commit de la
   reprise : sans dragon, l'IA un peu en avant, plus de « pensé d'abord pour
   la classe », et les captures d'un livre-jeu pour adultes écrit pour elle,
   « La dernière traversée du Cormoran » (`scripts/exemples/cormoran.ts`,
   gravures du porteur ; le chargeur des livres d'exemple accepte désormais
   un projet personnel et des images déjà faites), prises par
   `tests/captures/auteur-seul.spec.ts` sur l'aperçu dessiné d'après le PDF
   définitif (sans les marques de la version de travail). Puis trois
   retouches d'une seconde lecture : « Créer un compte » sous l'introduction,
   « Découvrir le livre-jeu en solo » dans l'« Aide », une phrase sur
   l'histoire classique en solo dans « Pour commencer », ramenée ensuite à
   une seule phrase pour les deux ; la vidéo des aides retirée de la page.
   « Entrée enseignant » renommée « Se connecter » le même jour. **En ligne
   le 24 novembre 2026 à sa demande** (« met en ligne ») : sans migration,
   code poussé jusqu'à `600c439`, déploiement réussi, page, plan du site et
   `llms.txt` vérifiés sur `iletaituneclasse.com`.

### Parcours Playwright rejoués et accordés (26 et 27 novembre 2026)

À la demande du porteur, qui veut la suite verte avant son premier vrai
projet de classe (janvier 2027) : aucun parcours n'avait été joué depuis le
10 novembre 2026, alors que « Chemins » en atelier, les choix en onglets,
« Modifier un choix », « La suite », « Aller au passage », la fiche de
l'histoire, « Ressources », la colonne de navigation et la révision
d'ergonomie page par page étaient partis en ligne. Fait en local, un commit
(`5c78994`), sans migration ; aucun appel payant (les parcours tournent en IA
simulée, clés vidées par `playwright.config.ts`). **En ligne le 27 novembre
2026 à sa demande** (« Oui, en ligne ») : code poussé jusqu'à `5c78994`, avec
deux commits d'une autre conversation qui attendaient (documents, et la page
de fin des deux livres d'exemple dans leurs instantanés), déploiement réussi.

- **Première série, le 26 novembre :** 471 parcours, 439 passés, 32 échoués
  (37 minutes). Chaque échec est trié contre la spécification avant d'être
  touché : écran changé sur une décision du porteur, ou défaut de
  l'application.
- **Un vrai défaut de l'application, corrigé**
  (`app/src/composants/Chemins.tsx`) : le parcours de « À regarder »
  (F03-AC46) tournait en rond quand une même scène comptait deux fois — une
  scène où rien ne mène et qui n'a pas de suite, ce qu'est toute scène neuve
  pas encore reliée. « Suivant » passait alors du cinquième cas au
  « quatrième », sans jamais atteindre les autres, et le compteur disait
  « 4 / 6 » pour le sixième. Né avec « Choix en onglets » (`ce03b05`), donc
  en ligne depuis le 11 novembre 2026 : le pas retenait le cas par sa seule
  scène ; il retient maintenant sa sorte et sa scène. Correctif en ligne le
  27 novembre 2026.
- **Parcours accordés à une décision du porteur,** sans changer aucune
  règle :
  - *« Chemins »* (`chemins`, `choix`, `images-scene`) : les choix en onglets
    sous la carte et plus rien sur les traits (F03-AC62 à AC65, AC68) ;
    42 traits au repos sur le marais au lieu de 50 — les quatre retours, les
    deux sorties et les deux choix à regarder s'écrivent dans leur onglet ;
    la taille lisible à 70 % (F03.1) ; la molette qui change la taille
    (F03-AC58 révisé) ; « Ouvrir » porté par le panneau de la scène cliquée ;
    les deux bandes « Rien n'y mène » et « Sans suite » d'une même carte ;
    l'espace de travail qui s'arrête à la place gardée pour la barre de
    défilement (`scrollbar-gutter`, révision d'ergonomie de novembre 2026).
  - *« Partager »* (`partager`, `partage-de-bout-en-bout`, `lecteur`,
    `lire-eleve`, `ouverture-de-bout-en-bout`, `couverture-de-bout-en-bout`) :
    l'écran du 17 novembre 2026 — « Public » d'abord, « Comptes des élèves »
    et « Lien pour les familles », « Changer de lien… », « Retirer le lien »
    (F15-AC15 révisé, F15-AC22, F12-AC11).
  - *Bibliothèque* (`bibliotheque-des-livres`,
    `bibliotheque-de-bout-en-bout`) : le nombre de cœurs montré à partir de 5
    (F15-AC13, 24 novembre 2026).
  - *Livre* (`apercu`, `livre`) : « état de 22 h 19 » le jour même ; la ligne
    à l'horloge au pied de la fiche à la place de « Possible quand… »
    (F11-AC89, révision d'ergonomie du Livre).
  - *Lecture d'essai* (`lecture`) : « Recommencer au début » au pied du
    « Parcours » (révision d'ergonomie de la lecture).
  - *Étoiles* (`etoiles`) : l'invitation à la vidéo des aides dit « 30 ✦ pour
    essayer » dans la colonne (F14-AC70) ; « aucun prix » se vérifie dans la
    page, hors de la colonne.
  - *Guide* (`pages-publiques`) : quinze questions, et le renvoi vers
    « Ressources » (F14-AC52 révisé).
  - *Écrans d'aide* (`plan`, `preparation`, `suivi`, `livre`) : la case « Ne
    plus afficher » désignée par son rôle, la croix de l'invitation portant
    « Ne plus afficher cette vidéo ».
- **Sept parcours ajoutés,** pour ce qui n'en avait aucun :
  - `chemins.spec.ts`, « Construire dans Chemins » : le « + » cliqué puis
    tiré, le panneau, les suppressions (F03-AC52, AC53, AC55, AC56) ; l'onglet
    « Sans destination » tiré, « Annuler », « Relier à… » (F03-AC67) ; le
    choix ouvert par son onglet, son libellé, sa destination, le retour, la
    suppression et « Annuler », la vue de loin (F03-AC70 à AC74, AC76) ; la
    suite en onglet et « Juste la suite » dans la bulle (F03-AC77) ;
  - `partager.spec.ts` : le lien pour les familles seul et l'invitation à la
    bibliothèque (F15-AC21, AC23) ;
  - `lecteur.spec.ts` : « Aller au passage » (F12-AC27) ;
  - `choix.spec.ts` : la suite dans la copie (F05-AC59, AC62, AC64).
- **Résultat :** 478 parcours, tous passés, deux séries complètes de suite le
  27 novembre 2026 (21 minutes chacune) ; `npm run verifier` et
  `npm run test:base` passent.
- **Sans parcours à ce jour,** leurs règles étant tenues par les tests
  unitaires et contre la base : F03-AC54 (l'écran qui ne bouge pas),
  F03-AC66 (qui écrit), F03-AC69 et F13-AC34 à AC45 (le bloc de scènes),
  F03-AC75 (pendant qu'un élève écrit la scène), F05-AC60, AC61, AC63 et
  AC65, F02-AC25 à AC27 (la fiche de l'histoire), F11-AC119 côté « Mettre en
  page » (le réglage du filet ; le lecteur en ligne est couvert), et, dans
  F14, la page « Ressources », les tutos, la vidéo des aides et les textes
  des deux sortes de récit (F14-AC55 à AC78, hors AC61, vérifié avec
  l'autorisation des familles, et ce que les parcours des pages publiques
  touchent sans le nommer). Les scripts de `tests/captures/` ne sont pas des tests : ceux d'avant les
  onglets peuvent chercher d'anciens repères.
- **Pour rejouer :** Docker lancé, `npm run base:demarrer`, puis
  `npm run test:parcours` depuis `app/`. Une série interrompue laisse ses
  comptes d'essai : `npm run base:purger-essais`.

### Langues (F16, 28 novembre 2026)

- **Décidé par le porteur le 28 novembre 2026 :** ouvrir l'anglais,
  l'allemand, l'espagnol et l'italien en une fois, sur
  `onceuponaclassroom.com` ; règles dans
  [F16](specifications.md#f16--langues), qui fait foi, critères F16-AC01 à
  AC38. Plan ambitieux, sans langue pilote, sans ouverture réduite ni étape
  « par sécurité » ; il estime le travail à environ une semaine avec l'IA.
  **Entretien validé dans son ensemble par le porteur le 28 novembre 2026 (« Je valide l'ensemble ») ;
  lots 1 à 4 autorisés le même jour, lots 5 à 9 le 29 novembre, lot 10 le 30, lots 11 et 12 le 1er décembre, chacun pour
  lui seul, et construits en local (plus bas) ; la mise en ligne attend sa demande.**
- **Construction, quand il l'autorisera :** en local, un commit par lot, rien
  poussé sur `main`, ni migration appliquée à la vraie base, ni service ouvert
  chez un fournisseur (Stripe Managed Payments, Paddle, SES, Search Console,
  Vercel) sans sa demande ; les réglages chez un fournisseur lui sont dictés.
  Au début de chaque lot : ce qu'il construit, le contenu de sa migration, ce
  qui paraît perfectible. Un changement de règle se dit avant de coder. Aucun
  parcours Playwright sans sa demande ; à chaque lot, `npm run verifier`, les
  tests unitaires et contre la base, et les deux tests de F16.10. Les
  parcours français existants restent la référence : un lot qui les casse
  n'est pas fini.
- **Ordre :** le socle d'abord, parce que tout le reste s'y range ; puis
  chaque domaine une fois et complet ; les contenus publics, qui capturent
  les écrans traduits, après eux.

1. **Socle des langues.** `next-intl`, le français pour langue source, la
   langue de l'adulte (gardée avec le compte et dans ses métadonnées
   d'authentification, F16-AC01 à AC03), les deux domaines et les préfixes
   `/de`, `/es`, `/it` dans `proxy.ts`, les mots des adresses publiques
   traduits, `hreflang` et le choix de la langue au pied (F16-AC04 à AC07) ;
   le glossaire en fichier de code (F16.3, F16-AC36) ; les dates, nombres et
   pluriels par `Intl` ; les messages de la base en codes (F16-AC32) ; les
   deux tests de F16.10 (F16-AC37, AC38). Migration `langues` (langue du
   compte, codes des messages). *Preuve :* l'application française inchangée
   (vérification et tests verts) ; une page de test rendue en anglais sans
   aucun mot français repère.
   **Construit en local le 28 novembre 2026** (autorisé le même jour pour ce
   lot seul), un commit, rien poussé ni appliqué à la vraie base :
   - *Structure :* `next-intl` 4.15.1. Toutes les pages passent sous un
     segment interne `src/app/[langue]/` (`git mv`, sans autre changement de
     leur code) ; `proxy.ts` le pose sans changer l'adresse vue : la langue de
     l'adresse pour une page publique (domaine, préfixe `/de`, `/es`, `/it`,
     mots traduits), celle du compte, lue dans le jeton, pour une page de
     l'application. Les pages publiques restent gardées en cache dans chaque
     langue. Les routes sans page (`ia`, `images`, `livre`…) restent à la
     racine, sans langue. Code dans `app/src/langues/` (langues, adresses,
     glossaire, catalogues `messages/*.ts`, formats, messages de la base,
     mots repères).
   - *Migration `langues`* (base locale seulement) : `enseignants.langue`
     (`fr` par défaut, cinq valeurs), reprise des métadonnées à l'inscription,
     recopiée dans `raw_user_meta_data.langue` à chaque changement, comptes
     existants en français dans les deux. `signUp` passe la langue de la page
     (F16-AC01) ; `choisirLaLangue` (action de « Mon compte », sans écran
     avant le lot 2) la change et renouvelle le jeton (F16-AC02).
   - *Preuve :* la page introuvable et l'incident traduits, rendus dans les
     quatre langues sans aucun mot repère (`tests/unitaires/langues.test.ts`) ;
     vus aussi dans le navigateur sur `onceuponaclassroom.localhost:4840`.
     Tests : `langues.test.ts` et `proxy-langues.test.ts` (unitaires),
     `tests/base/langues.test.ts` (F16-AC01 à AC03), un test par critère.
   - **Précisions prises en construisant, confirmées en bloc par le
     porteur le 28 novembre 2026** (« Je confirme ») — ne plus les lui
     soumettre :
     1. *Messages de la base :* aucune fonction réécrite. La phrase
        française de chaque `raise exception` sert de code ; l'application
        la reconnaît et la traduit (`src/langues/base.ts`). Un test refuse
        un message de migration absent du catalogue ; une migration future
        envoie directement un code. Réécrire la quarantaine de fonctions
        aurait fait courir un risque à l'application française.
     2. *Interrupteur `LANGUES_OUVERTES` :* éteint dans une application
        compilée (production, parcours), allumé en développement. Éteint, le
        site reste celui d'aujourd'hui : ni domaine des langues, ni
        `hreflang`, ni choix au pied, même si une retouche part en ligne entre
        deux lots. À allumer chez Vercel à l'ouverture (lot 12).
     3. *Adresses :* les mots traduits valent pour les pages publiques, les
        entrées de l'adulte (`/sign-up`, `/registrieren`…) et l'entrée des
        élèves seule ; l'espace des élèves, `/lire` et les pages de l'adulte
        gardent leurs mots. Une page de l'application sous un préfixe renvoie
        à son adresse unique (`/de/projets` → `/projets`) ; une page publique
        en mots français sur le domaine des langues, à ses mots (`/aide` →
        `/help`). Les mots du guide et de la page de l'auteur seul pourront
        être affinés au lot 8 (`src/langues/adresses.ts`).
     4. *Choix de la langue au pied :* les cinq noms, chacun dans sa langue,
        dans la barre basse ; il mène à la même page dans l'autre langue.
     5. *Compte Google :* un compte que Google crée prend la langue de la
        page d'où l'on part, au retour (`/entree/confirmer?langue=`) ; le
        français garde l'adresse de retour d'avant. L'adresse de retour des
        autres langues est à déclarer chez Supabase au lot 6.
     6. *Pluriels et dates :* `src/langues/formats.ts` (`Intl`) remplace les
        dates de `domaine/dates.ts`, à l'identique en français ; les 113
        pluriels et les dates écrites dans les écrans passent en ICU avec
        leurs écrans, au lot 2.
     7. *Glossaire :* `src/langues/glossaire.ts`, avec les mots refusés
        (« Punkte », « Credits », « student »…) et le tutoiement ; « pupil »
        pour l'élève en anglais britannique, « section » et « paragrafo » pour
        le passage imprimé.
     8. *Parcours Playwright :* non lancés, selon sa règle. Le déplacement des
        pages touche tout l'arbre : la suite complète (21 minutes) est
        recommandée avant toute mise en ligne, sur sa demande.
2. **Écrans de l'adulte traduits.** Les quelque 170 fichiers d'écran, les
   messages d'erreur et les libellés d'accessibilité, dans les quatre langues,
   avec le tutoiement du glossaire et les variantes des écrans (F16.3) ;
   « Mon compte » : langue et format du papier (F16-AC02, AC17). Sans
   migration. *Dépend de 1. Preuve :* le test des textes complets passe ; la
   relecture indépendante par langue (un agent qui joue un enseignant du
   pays) lit les écrans rendus et ses points sont corrigés.
   **Construit en local le 28 novembre 2026** (autorisé le même jour pour ce
   lot seul, « Oui, lance le lot 2 »), un commit, rien poussé ni appliqué à la
   vraie base :
   - *Écrans :* les écrans de l'adulte, leurs messages d'erreur et libellés
     d'accessibilité, leurs pluriels et leurs dates (ICU, `Intl`), et ce que les
     élèves partagent avec lui (copie, « Chemins », lecteur), soit environ
     3 400 textes français, chacun dans les quatre langues. Un fichier par espace
     et par langue (`src/langues/messages/<langue>/<espace>.ts`, 22 espaces) ;
     l'espace `metier` (états, onglets, sortes de projet et de récit,
     catégories, degrés, refus de l'IA) est le français du domaine, mot pour mot
     (test). Le serveur rend ses refus dans la langue de l'adulte
     (`traducteur`, `src/langues/serveur.ts`) ; les pages de l'application
     emportent leurs textes (`TextesDesEcrans`), le lecteur public les siens
     seulement, les pages publiques ceux des composants communs et des tutos.
   - *« Mon compte » :* « Langue et papier » : la langue (F16-AC02) et le format
     du papier, A4 ou Letter, proposé d'après le navigateur tant que l'adulte
     n'a rien choisi (F16-AC17, réglage seulement ; son usage à l'impression
     vient aux lots 3 et 9).
   - *Migration `format_du_papier`* (base locale seulement), contre le « sans
     migration » prévu : `enseignants.papier`, `a4` ou `letter`, vide tant que
     rien n'est choisi. Le ranger dans les réglages des fiches, en JSON, l'aurait
     évitée, mais le papier sert aussi à l'affiche, aux étiquettes et aux
     ressources.
   - *Preuve :* le français identique au caractère près — chaque texte retiré
     du code se retrouve tel quel dans le catalogue français (contrôle par
     script), et chaque texte français mis en forme par `next-intl` rend son
     texte écrit (test) ; `npm run verifier` et `npm run test:base` verts ;
     F16-AC36, AC37, AC38 étendus aux 22 espaces. Relecture indépendante par
     langue sur 54 captures du serveur local
     (`npx playwright test --config playwright.local.config.ts langues-ecrans`,
     un compte et un projet semés dans la langue du pays) : un enseignant de
     Leeds, de Munich, de Madrid et de Bologne, 7, 6,5, 7 et 7 sur 10 ; tous
     leurs points corrigés, sauf ceux qui tiennent au livre ou aux lots
     suivants. Parcours Playwright non lancés, selon sa règle : la suite
     complète est recommandée avant une mise en ligne.
   - **Précisions prises en construisant, confirmées en bloc par le porteur
     le 28 novembre 2026** (« ok pour les précisions ») — ne plus les lui
     soumettre :
     1. *Migration `format_du_papier`*, ci-dessus.
     2. *Administration et `/essai-ia` en français :* le créateur seul les ouvre.
     3. *Restés en français, pour leurs lots :* ce qui appartient au livre
        (phrases de choix et renvois dans la copie, « Le héros » posé dans la
        base, notes de marge du PDF de travail : « À finir », « Cette scène est
        une impasse », « VERSION DE TRAVAIL ») — ces notes, qui ne s'adressent
        qu'à l'adulte, suivront la langue de l'écran, comme les quatre relecteurs
        le voulaient (recommandation acceptée avec les précisions) : à construire
        au lot 4 ; l'adresse `/classe` et l'identifiant proposé d'une
        classe (lot 3) ; la dictée envoyée en français (lot 5) ; ce qui part chez
        Stripe (lot 7) ; les vidéos (lot 10).
     4. *Prix au format du pays* hors du français (« €5 », « 5 € »), avancé du
        lot 7 ; le français garde « 5 € ».
     5. *Mots retenus après relecture* (glossaire accordé) : en anglais « Not
        started », « Praise », « AI tools », « opening scene », « Game
        instructions » ; en allemand « Druckfertig », « Arbeitsblätter », « Noch
        leer », « Anfangsszene » ; en espagnol « Por retocar », « Sellos »,
        « Frases de acción » ; en italien « Approvata », « Da approvare »,
        « Frasi d’azione » ; « section », « Abschnitt », « sección »,
        « paragrafo » gardés pour le passage numéroté.
     6. *Petits gestes propres à chaque langue :* les lettres des boutons de
        mise en forme (B/I/U, F/K/U, N/K/S, G/C/S, raccourcis inchangés) ; les
        commandes du « / » se cherchent aussi par leur nom traduit ; les heures
        « 08:30 » hors du français.
     7. *Fautes du français existant :* gardées au caractère près pendant le
        lot, puis **corrigées le même jour à sa demande** (« corrige les fautes
        de français, inutile de les laisser traîner »), un commit, avec leurs
        traductions et le parcours `partager.spec.ts` accordé : « 3 scènes ajoutés » (bloc de scènes) ; « 1 scène
        proposés » ; « La partie disparaît… On ne pourra plus le restaurer » ;
        « « La forêt » (partie) est supprimée. Vous le retrouvez » ; « Ses 1
        scène sera hors du livre » ; « Les 1 éléments de la corbeille » ; « vers
        La scène » ; « Ouvrir le ce passage » ; « Ils ne le verront plus dans
        « Lire ». La bibliothèque non plus. », ambigu.
     8. *Tests de langue :* les variables lues par l'analyseur ICU (une branche
        d'un seul mot n'est pas une variable ; une traduction peut se passer
        d'une variable qui ne fait que choisir une forme, comme le tutoiement ;
        l'élision française `{dePrenom}` a pour sœur `{prenom}`) ; l'allemand
        compose ses mots (« Klassenprojekt » garde « Klasse »).
3. **La classe et les élèves.** Langue et fuseau de la classe proposés
   d'après le navigateur (F16-AC23, AC24), écrans des élèves, affiche,
   étiquettes et cursive du pays (F16-AC16), mots de passe par langue
   (F16-AC26), deux colonnes collées (F16-AC27), année scolaire de
   l'hémisphère sud (F16-AC25), fuseaux à la place des 36 « Europe/Paris »,
   quotas à l'heure du compte (F16-AC28). Migration
   `langue_et_fuseau_des_classes` (langue de la classe ; quotas et fermeture
   de la nuit par le fuseau). *Dépend de 1. Preuve :* une classe allemande
   jouée en local, de l'affiche à la scène écrite par un élève.
   **Construit en local le 28 novembre 2026** (autorisé le même jour pour ce lot
   seul, « lance le lot 3 dans un autre chat »), un commit, rien poussé ni
   appliqué à la vraie base :
   - *Classe :* à la création, une ligne « Écrans des élèves en français · heure
     de Paris » et « Modifier » ; langue proposée dans celle de l'adulte, fuseau
     dans celui de son navigateur ; « Langue et heure de la classe » au menu de la
     classe. Année « 2027 » là où elle est civile. Mots de passe d'une centaine
     de mots par langue, vérifiés contre la liste de la classe ; identifiant sans
     mot français.
   - *Élèves :* 259 textes (`eleves`, `eleveScene`) et 30 de l'affiche et des
     étiquettes (`affiche`), dans les quatre langues, l'élève tutoyé. Un poste
     suit la langue de sa classe : témoin `langue-classe`, lu par `proxy.ts`,
     remis à jour par `/langue-du-poste` quand l'enseignant la change.
   - *Feuilles :* adresse de l'entrée dans la langue de la classe (F16-AC04),
     cursive du pays (`polices/cursives.ts`), A4 ou Letter pour l'affiche, les
     étiquettes, les fiches de rédaction et la fiche de l'histoire (F16-AC17).
   - *Heures :* celle de la classe pour les horaires, la nuit et les dates des
     élèves ; celle du compte pour les quotas et les dates de l'adulte. L'heure
     de Paris ne s'écrit plus qu'une fois dans le code et une fois dans la base.
   - *Migration `langue_et_fuseau_des_classes`* (base locale seulement) :
     `classes.langue`, `classes.annee_civile`, `enseignants.fuseau` ; le fuseau
     d'une classe se change, un fuseau inconnu est refusé (`fuseau_inconnu`) ;
     `creer_classe` et `etat_poste` étendues ; quotas du jour et dictée du mois à
     l'heure du compte.
   - *Preuve :* `npm run verifier` (617 tests), `npm run test:base` (497) et la
     compilation de production verts ; `langue-de-la-classe.test.ts` (unitaire et
     base), un test par critère ; le français identique (contrôle par script). Une
     classe jouée dans chacune des quatre langues, de l'affiche à la scène remise
     (`npx playwright test --config playwright.local.config.ts langues-eleves`,
     captures, sans mot français repère). Relecture indépendante par langue sur
     38 captures : allemand 8, anglais 7,5, espagnol 8, italien 7,5 sur 10 ;
     points corrigés, sauf ceux ci-dessous. Parcours Playwright non lancés,
     selon sa règle.
   - **Précisions prises en construisant, confirmées en bloc par le porteur
     le 28 novembre 2026** (« Ok pour tes précisions ») — ne plus les lui
     soumettre :
     1. *Fuseau du compte* pris du navigateur sans rien demander, et suivi s'il
        change ; aucun réglage dans « Mon compte ».
     2. *Année civile* d'après une liste de fuseaux (Amérique du Sud, Australie,
        Nouvelle-Zélande, Afrique australe, Nouvelle-Calédonie), non d'après
        l'hémisphère : La Réunion, Mayotte et Tahiti gardent le calendrier
        français. Elle se fixe à la création.
     3. *Cursive anglaise :* US Trad pour un fuseau des Amériques, sinon GB J.
        Les fiches de rédaction n'ont pas de cursive ; la fiche de l'histoire
        prend celle de la classe pour son titre.
     4. *Entrée des élèves :* dans la langue de son adresse ; sur le domaine des
        langues, `/classe` rouvre celle de la dernière classe du poste. La langue
        changée par l'enseignant vaut au prochain chargement d'une page, jamais
        pendant que l'élève écrit.
     5. *Plafond mensuel commun à tous les comptes :* à l'heure du site.
     6. *Prépositions soudées* devant le nom de l'enseignant (« alla maestra
        Rossi », « del maestro Pérez »), `src/langues/souder.ts`.
     7. *Mots retenus après relecture :* « Improve » côté élève en anglais,
        « Deine Szene », « Your scene » pour « Tu t'en occupes », « Dein Code »,
        « Bei Frau Becker abgeben », « Try it out » pour la lecture à l'essai.
   - **Ses deux recommandations acceptées par lui le même jour** (« ok pour tes
     recommandations »), construites dans un second commit local, sans
     migration : les prénoms des élèves, à l'écran, dans la cursive du pays de
     leur classe, le logo gardant la sienne (`--f-identite`) ; en anglais, la
     reprise se dit « improve » partout, adulte compris (« To improve », « Ask
     for improvements »), « revise » voulant dire réviser pour un contrôle.
     Vérification (618 tests) verte, les quatre classes rejouées à l'écran.
   - *Vu, laissé à son lot :* la bibliothèque montre des livres français à une
     classe étrangère (lot 11) ; l'adulte et l'élève lisent les phrases de choix
     en français (lot 4).
4. **Le livre dans chaque langue.** Langue du livre dans « Nouveau projet »
   et les réglages (F16-AC08, AC09) ; formules de renvoi et leur grammaire,
   dont l'élision italienne et la destination ajoutée (F16-AC10, AC11) ;
   typographie, césure (F16-AC12, AC13) ; textes que l'application pose dans
   le livre, défauts de la base (« Fin », « Le héros ») et feuille d'aventure
   par langue (F16-AC14) ; les huit langues du second rang (F16-AC15). Migration
   `langue_du_livre` (langue du projet ; défauts de la base rendus par
   l'application). *Dépend de 1. Preuve :* un PDF définitif par langue
   complète et un en catalan, relus à l'écran.
   **Construit en local le 28 novembre 2026** (autorisé le même jour pour ce lot
   seul, « lance le lot 4 dans un autre chat »), un commit, rien poussé ni
   appliqué à la vraie base :
   - *Langue du livre :* quatorze choix (treize langues, l'anglais en deux). Dans
     « Nouveau projet », une ligne « Livre en français · Modifier » sous le titre,
     proposée dans la langue de l'adulte ; dans les réglages du projet, une liste.
   - *Phrases de choix* (`src/langues/livre/ecriture.ts`) : annonces, formes,
     destination ajoutée, guillemets et exemples de chaque langue ; accord devant
     le numéro à l'affichage (« all’11 », catalan « a l’11 », espagnol « u 8 »).
   - *Textes du livre* (`src/langues/livre/textes.ts`) : marque de fin, héros sans
     nom, « Comment lire ce livre », énigmes, dés, règles, feuille d'aventure,
     auteurs, ligne de la classe, chapitre, et « Comment lire » du lecteur en
     ligne. L'objet noté depuis l'action (F04-AC44) se reconnaît dans les cinq
     langues complètes.
   - *Composition :* césure par les motifs de la langue, tiret des choix,
     en-têtes et typographie de chaque langue. Notes de marge, récapitulatif et
     nom du fichier du PDF de travail dans la langue de l'écran, à l'heure du
     compte ; l'aperçu gardé se recompose si cette langue change.
   - *Migration `langue_du_livre`* (base locale seulement) : `projets.langue` ;
     `preparations.marque_fin` vide par défaut, les « Fin » d'origine vidés ;
     `scene_du_poste` et `lecture_du_poste` rendent la langue du livre (F16-AC23).
   - *Preuve :* sept PDF définitifs (français, English UK, English US, allemand,
     espagnol, italien, catalan), composés par l'application en local et relus
     page à page (`npx playwright test --config playwright.local.config.ts
     langues-livre`, captures). Le français identique : les neuf livres de la base
     locale ont mêmes empreintes, même HTML imprimé et même lecture avant et
     après. Un test par critère (`langue-du-livre.test.ts`, unitaire et base ;
     `tests/livre/langues.test.ts`). Relecture indépendante sur captures :
     anglais 8, allemand 8, espagnol 8, italien 8,5, catalan 9 sur 10, et une
     relecture linguistique des sept autres langues ; leurs points corrigés, sauf
     ceux ci-dessous. Parcours Playwright non lancés, selon sa règle.
   - **Précisions prises en construisant, confirmées par le porteur le
     28 novembre 2026** (la première par « Oui, recomposer », les six autres par
     « Oui, aux deux ») — ne plus les lui soumettre :
     1. *Changer de langue* recompose les phrases automatiques, comme un
        changement de formule ; récits, libellés et phrases écrites à la main ne
        bougent pas.
     2. *Textes de départ non retouchés* (« Comment lire ce livre », auteurs, ligne
        de la classe) : ils suivent la langue du livre ; la page de fin seulement
        tant qu'elle n'est pas dans le livre.
     3. *Libellé hors de l'infinitif* (« Öffne die Tür ») : la phrase prend la forme
        simple, sauf en anglais, breton et corse.
     4. *Formes de phrase propres à une langue :* « Vuoi… ? », « ¿Quieres… ? »,
        « Willst du… ? » plutôt que l'infinitif nu du français ; pas de « Pour… »
        en basque.
     5. *Allemand :* césure dans les mots à majuscule ; demi-cadratin devant les
        choix, en allemand et en espagnol ; « 3–5 » sans espaces en en-tête hors du
        français.
     6. *Lecteurs :* le texte, « Comment lire ce livre », la feuille et le titre de
        chapitre sont dans la langue du livre ; les commandes gardent celle de la
        page. **Décidé par lui
        le 29 novembre 2026 (« Oui, construis »), construit le même jour,** un
        commit, sans migration : par le lien des familles, les commandes dans la
        langue du livre quand c'est une langue de l'outil (F16-AC39), vérifié sur
        les deux domaines avec un livre espagnol et un livre catalan.
     7. *Mots d'écran repris après relecture :* en anglais, « turn-to » disparaît
        des écrans (« the choices follow », « How to send the reader on ») ; en
        espagnol, « enigma » partout et « tirar el dado ».
   - *Vu, non repris :* les pages « Ce livre n’est plus partagé » et « momentanément
     indisponible » du lien et de la bibliothèque sont encore en français sur le
     site des langues (recommandé : lot 8) ; dans la copie, « 11 » en chiffres elzéviriens se lit « II »,
     en français aussi ; les sept langues du second rang autres que le catalan ne
     sont relues que par leurs textes, sans certitude sur quelques mots bretons,
     occitans, basques et corses.
5. **Les aides de l'IA dans chaque langue.** Cadre commun et prompt de
   correction réécrits par langue, validations par la langue du livre,
   réponses simulées (F16-AC18 à AC20, AC22) ; dictée dans la langue du livre
   ou de l'adulte ; mots-clés de la bibliothèque d'images dans les trois autres
   langues ; essais sur des textes d'élèves fictifs de chaque langue et
   court essai des huit autres langues, aides masquées là où il est mauvais
   (F16-AC21). Migration `mots_cles_des_images` (trois colonnes). Budget : 10 €
   pour le lot, le prévenir avant la moitié. *Dépend de 4. Preuve :* son
   analyse courte, langue par langue.
   **Construit en local le 29 novembre 2026** (autorisé le même jour pour ce lot
   seul, « lance le lot 5 »), un commit, rien poussé ni appliqué à la vraie
   base :
   - *Prompts :* le français identique au caractère près (1 937 empreintes prises
     avant le lot, `tests/unitaires/empreintes/`). Les huit autres langues du
     livre partagent une rédaction en anglais (`app/src/serveur/ia/aides/autres-langues/`),
     que complète la fiche de chaque langue (`app/src/serveur/ia/langues.ts`) :
     typographie, tutoiement, variante, exemples, et pour les complètes les
     règles de correction degré par degré. Aucun ne parle de la France (F16-AC22).
   - *Langue des réponses :* celle du livre (F16-AC18), questions du bloc et de la
     Préparation comprises, le guidage d'une étape partant dans la même langue
     (en anglais au second rang) ; celle de l'adulte pour la description d'une
     image et la fiche visuelle, qui font le prompt montré et copiable ; les
     prompts d'image assemblés dans les cinq langues
     (`app/src/langues/prompts-images.ts`). Le rapport de relecture d'un livre
     proposé reste en français, pour le porteur.
   - *Validations :* phrase de choix recopiée dans le récit, étiquette « Teil 3: »,
     mots du lecteur, majuscule d'un élément de liste, article d'un nom dans le
     texte (« der Laterne »), chacun dans la langue du livre ; « Décris : » ne se
     coupe qu'en français. Réponses simulées dans les cinq langues de l'outil,
     l'anglais au second rang.
   - *Dictée :* dans un projet, la langue du livre ; ailleurs, celle de l'adulte ;
     mots courants de chaque langue. ElevenLabs reconnaît toutes celles du livre
     (sa documentation, 29 novembre 2026).
   - *Migration `mots_cles_des_images`* (base locale seulement) :
     `bibliotheque.mots_de`, `mots_es`, `mots_it`, vides au départ, vingt mots au
     plus. L'IA donne les mots d'une image acceptée dans les cinq langues ;
     `npm run bibliotheque:mots` (à blanc, puis `--oui`) complète les images
     acceptées avant, sans toucher aux mots déjà là, environ 0,2 centime par
     image. La migration s'applique avant le code.
   - *Essai réel :* 155 cas (`npm run ia:essai -- --jeu langues`), textes d'élèves
     fictifs, jugés par Claude ; **dépense d'environ 1,70 dollar (1,50 €), prompts
     rejoués compris.** Par langue :
     - *Anglais (UK et US), allemand, espagnol, italien :* toutes les aides
       justes et naturelles. « colour », « color », « computadora », le voseo,
       « Jänner », « cocomero » gardés. Repris d'après l'essai : virgules ajoutées
       au degré 1 en allemand, guillemets changés de sorte. Reste : au degré 1,
       l'espagnol ajoute parfois le « ¿ » qui manque, et l'italien refait une
       tournure en plus.
     - *Portugais, néerlandais, polonais :* justes ; la variante est
       gardée (« ônibus »). Au degré 1, le néerlandais laisse parfois
       un verbe fautif (« loopte »).
     - *Masquées : aucune.* Le mécanisme de F16-AC21 est construit et testé
       (`LANGUES_SANS_AIDES`) : une langue qui décevrait à l'usage s'y ajoute en
       une ligne.
     - *Catalan, breton, occitan, basque, corse :* essayés, puis retirés (plus bas).
   - *Preuve :* `npm run verifier` (697 tests) et `npm run test:base` (514) verts ;
     `ia-langues.test.ts` (unitaire et base) et `prompts-francais.test.ts`, un test
     par critère ; écrans vus en local dans quatre langues du livre
     (`npx playwright test --config playwright.local.config.ts langues-ia`, aucun ✦
     cliqué). Parcours Playwright non lancés, selon sa règle.
   - **Précisions confirmées par lui le 29 novembre 2026** (« Je confirme ») — ne
     plus les lui soumettre :
     1. *Une rédaction anglaise commune* hors du français, plutôt que dix-neuf
        prompts dans cinq langues : une retouche d'un prompt se fait en deux
        textes, non en cinq.
     2. *La fiche visuelle dans la langue de l'adulte,* comme la description de
        l'image, parce qu'elle est reprise mot pour mot dans le prompt qu'il lit.
     3. *Les questions de l'IA dans la langue du livre,* même quand l'adulte lit
        une autre langue.
   - **Langues du livre réduites, décidé par lui le même jour** (« Des langues de
     pays principaux uniquement suffiront ») : restent le français, l'anglais (UK
     et US), l'allemand, l'espagnol, l'italien, le portugais, le néerlandais et le
     polonais. Le catalan, le breton, l'occitan, le basque et le corse sont retirés
     du code et des tests, avec ce qui n'existait que pour eux (Opus par langue,
     micro absent, forme basque du numéro) ; un second commit local, migration
     `langues_du_livre_principales` en base locale seulement. Il demande de ne pas
     se prendre la tête sur les langues : ne pas lui reproposer de langue régionale.
     Vérification (689 tests) et tests contre la base (513) verts.
   - *Vu, non repris :* en polonais, un nom décliné n'est pas reconnu dans le texte
     pour le badge d'une image (il s'ajoute par « + ») ; le lanceur des essais de
     l'IA ne démarrait plus hors de Next depuis le lot 2 (`next-intl`), corrigé par
     `use-intl/core`, dépendance désormais déclarée.
6. **Courriels et comptes.** Les quatre gabarits de Supabase avec leurs
   conditions sur la langue du compte, les sept courriels du site, le domaine
   d'envoi de `onceuponaclassroom.com` chez SES (DKIM, DMARC), les adresses de
   retour de Supabase et le domaine autorisé de la connexion par Google ; tout
   réglage chez un fournisseur dicté au porteur (F16-AC31). Sans migration.
   *Dépend de 1. Preuve :* chaque courriel reçu dans chaque langue en local.
   **Construit en local le 29 novembre 2026** (autorisé le même jour pour ce lot
   seul, « lance le lot 6 dans un nouveau chat »), un commit, sans migration, rien
   poussé ni réglé chez un fournisseur, aucun vrai courriel :
   - *Courriels du site :* toujours sept (signalement reçu, avis à l'éditeur, livre
     publié, refusé, retiré, partage retiré, compte inactif), neuf textes avec les
     mises à jour ; dans la langue du compte, l'accusé d'un signalement dans celle
     de la page ; liens vers le bon domaine et ses mots
     (`app/src/serveur/courriels-du-site.ts`, textes dans l'espace `courriels`).
   - *Courriels du compte :* une composition (`courriels-du-compte.ts`), qui écrit
     les quatre gabarits de Supabase et leurs sujets
     (`npm run courriels:gabarits`) : la langue choisie par `{{ .Data.langue }}`
     tient, objets compris, dans la base locale ; une langue absente ou inconnue
     donne le français.
   - *Expéditeur :* Supabase n'a qu'un expéditeur par projet et pas de `Reply-To`.
     Recommandé, dit au porteur avant de coder et construit éteint : le hook
     d'envoi de Supabase (offert en gratuit), `app/src/app/courriels/compte/`.
     F16-AC31 ne change pas ; allumé, les courriels du compte français passent
     aussi par l'application, les mêmes ; éteint, les gabarits reprennent. Joué
     avec le vrai service d'authentification en local : les quatre courriels,
     signature, double confirmation d'adresse.
   - *Retours :* confirmation, mot de passe, adresse et Google reviennent sur le
     domaine d'où part la demande, la page d'un lien périmé dans sa langue
     (`retourDuCompte`, `pageDuRetour`) ; joué à l'écran dans les cinq langues.
   - *Preuve :* le français identique au caractère près (empreintes prises avant le
     lot : textes, sujets, expéditeur, gabarits rendus par la base) ; chaque
     courriel dans chaque langue reçu dans la boîte locale et relu à l'écran ;
     relecture indépendante (anglais 7,5, allemand 6,5, espagnol 7,5, italien 7,5
     sur 10), points de langue corrigés. Vérification (711 tests) et tests contre
     la base (541) verts.
   - **Précisions prises en construisant, confirmées par le porteur le 29 novembre
     2026** (« Oui aux cinq ») — ne plus les lui soumettre :
     1. *Hook d'envoi :* à allumer chez Supabase à l'ouverture, plutôt qu'un
        expéditeur commun aux langues.
     2. *Langue d'un courriel :* celle du compte ; le lien revient sur le domaine
        d'où part la demande, dont le témoin vaut seul (un compte espagnol qui
        demande depuis le site français reçoit un courriel espagnol et revient au
        site français).
     3. *Motif d'un refus ou d'un retrait :* les phrases prêtes sont traduites ; ce
        qu'il écrit à la main reste dans ses mots. L'avis à l'éditeur reste en
        français et dit la langue où répondre.
     4. *Hors du français, un peu plus que le français,* né des relectures : le
        double courriel du changement d'adresse dit d'ouvrir les deux liens, la
        mise à jour publiée a son propre sujet, quelques sauts de ligne. Porté en
        français le même jour à sa demande (« Fais de même en fr »), second commit ;
        les empreintes du français sont celles d'après ces retouches.
     5. *Google :* l'écran garde « Il était une classe » dans toutes les langues,
        un projet Google n'ayant qu'une marque.
   - *À faire chez les fournisseurs :* `app/README.md`, « Langues, lot 6 » ; SES, DNS,
     contact, gabarits et adresses de retour peuvent se poser avant l'ouverture.
   - *Vu, non repris :* les refus de « Signaler ce livre » sont encore en français
     (lot 8) ; le refus gardé dans l'application garde sa phrase française ; le
     retour d'un paiement suit toujours le site français (lot 7) ; un avis de
     compte inactif sans date, deux présentations (texte simple et carte) comme en
     français. Un serveur local lancé avant le lot garde l'ancienne adresse de
     retour (port 3000) : le redémarrer. Parcours Playwright non lancés, selon sa
     règle.
7. **Paiement.** D'abord vérifier que le compte Stripe de la micro-entreprise
   peut ouvrir Managed Payments ; sinon, l'avis du porteur avant d'ouvrir un
   compte Paddle ; sinon la vente dans l'Union seulement. Page de paiement
   dans la langue de l'adulte, texte de renonciation traduit, ventes hors de
   l'Union par le marchand officiel retenu (F16-AC29, AC30). Migration si la
   vente garde le pays ou le marchand de chaque paiement. *Dépend de 2.
   Preuve :* un achat en mode d'essai dans chaque langue.
   **Construit en local le 29 novembre 2026** (autorisé le même jour pour ce lot
   seul, « lance le lot 7 dans un autre chat »), un commit, rien poussé, rien appliqué
   à la vraie base, rien ouvert ni réglé chez Stripe, Stripe jamais appelé :
   - *Vérification de Managed Payments* (documentation lue le 29 novembre 2026) :
     - Documenté : la France parmi les pays du vendeur, intégration directe seulement
       ([éligibilité](https://docs.stripe.com/payments/managed-payments/eligibility)) ;
       ouvert à tous le 22 avril 2026
       ([journal](https://docs.stripe.com/payments/managed-payments/changelog)) ; 3,5 % du
       montant, taxe comprise, en plus des frais habituels
       ([prix](https://support.stripe.com/questions/managed-payments-pricing)) ; Checkout
       hébergé, `managed_payments[enabled]` par session, API `2025-03-31.basil` au moins,
       produit décrit en ligne admis avec un code de taxe, et les paramètres refusés
       (facture, moyens de paiement, taxe automatique, `adaptive_pricing`)
       ([Checkout](https://docs.stripe.com/payments/managed-payments/update-checkout)) ;
       reçu et facture envoyés par Link, remboursement par le vendeur, ou par Link dans
       les 60 jours, litiges tenus par Stripe
       ([fonctionnement](https://docs.stripe.com/payments/managed-payments/how-it-works)) ;
       taxe prise en charge dans plus de 80 pays, sans le Chili, la Colombie, le Brésil ni
       l'Argentine ([taxes](https://docs.stripe.com/payments/managed-payments/tax-compliance)) ;
       l'avis garde le montant en euros quand l'acheteur paie dans sa monnaie
       ([Adaptive Pricing](https://docs.stripe.com/payments/currencies/localize-prices/adaptive-pricing)) ;
       autofacturation de la micro-entreprise par Link, refus de la « monnaie virtuelle »
       ([conditions](https://stripe.com/legal/ssa-services-terms#stripe-managed-payments)).
     - Non documenté : les clés restreintes ; la micro-entreprise en particulier (les
       conditions générales admettent l'entrepreneur individuel) ; la renonciation au droit
       de rétractation ; les étoiles face à la « monnaie virtuelle » (l'exemple de la
       documentation vend « 1000 tokens »).
     - Seulement dans le tableau de bord : l'accès de ce compte (`app/README.md`,
       « Langues, lot 7 », point 1).
     - Paddle n'a donc pas été étudié : il ne servirait que si ce point est refusé.
   - *Page de paiement :* dans la langue du compte (`en-GB`, `de`, `es`, `it`), libellé,
     description et renonciation traduits, prix inchangé en euros, jamais converti dans
     l'Union ; retour sur le site d'où l'achat est parti (renvoyé ici par le lot 6).
   - *Deux voies* (`app/src/domaine/pays-de-vente.ts`, `serveur/vente.ts`,
     `composants/Achat.tsx`) : directe ou par le marchand, d'après le pays de l'acheteur ;
     règle en F16.7. La page du marchand ne reçoit ni case de renonciation ni facture de
     notre part : il tient les siennes. L'avis de Stripe, le solde et la page de
     remerciement servent aux deux.
   - *Administration :* interrupteur « Ventes hors de l'Union », éteint ; part du marchand et
     taxe retenue dans les ventes du mois ; ventes de l'année dans l'Union hors de France
     sur 10 000 € ; ventes dont le pays lu par Stripe contredit la voie.
   - *Migration `voie_des_paiements`* (base locale seulement) : `paiements.voie`, `pays`,
     `pays_declare`, `taxe` ; `reglages_application.marchand_hors_union`, éteint ;
     `enregistrer_paiement` recréée avec quatre valeurs facultatives, si bien que le code
     déjà en ligne continue d'inscrire. Elle s'applique avant le code.
   - *Migration `ventes_a_verifier`* (base locale seulement, second commit) :
     `paiements.a_verifier`, jugé quand le paiement s'inscrit, d'après la langue du compte
     (celle de la page de Stripe, lue dans la session, rien de plus ne lui est envoyé) et ce qui
     est ouvert alors. Sans elle, allumer le marchand rendait douteuses les ventes
     d'avant ; `voie_des_paiements` n'est pas modifiée.
   - *Français :* les paramètres envoyés à Stripe pour une recharge et pour un pass sont
     ceux d'avant, un à un (test) ; parcours identique dans l'Union.
   - *Preuve :* un achat simulé joué dans les cinq langues, puis hors de l'Union (refus,
     marchand, compte français en Suisse et au Maroc, administration), captures relues
     (`LANGUES_OUVERTES=1 npm run captures -- langues-paiement`). Simulé et non en mode
     d'essai : la clé locale n'étant pas lue, rien ne dit qu'elle est d'essai. Vérification
     (728 tests) et tests contre la base (547) verts. Parcours non lancés, selon sa règle.
   - **Précisions 1, 2, 4 et 5 confirmées par lui le 29 novembre 2026** (« Oui, les quatre »),
     la 3 décidée par lui le même jour — ne plus les lui soumettre :
     1. *Monnaie locale chez le marchand,* imposée : l'acheteur britannique lit des livres ;
        le prix reste fixé à 5 €, taxe comprise (au Royaume-Uni, environ 4,17 € avant frais).
     2. *Pays que le marchand ne couvre pas* (Amérique latine hors Mexique, Maghreb, une
        grande partie de l'Afrique) : refusés, plutôt que vendus sans que personne ne collecte
        la taxe ; sauf à un compte français (point 3).
     3. *Compte français hors de l'Union :* décidé par lui le 29 novembre 2026 (« Oui, en
        direct »), au Maroc ou au Sénégal il achète encore en direct, au lieu d'être refusé ;
        en Suisse ou au Canada, rien ne change à ce qui était construit, il passe par le
        marchand. Construit le même jour, second commit. **Simples lectures de sa réponse, non
        confirmées :** le marchand éteint, un compte français achète en direct partout ; la
        question du pays ne lui est pas posée là où sa vente serait directe de toute façon ;
        une telle vente n'est ni « à vérifier », ni comptée dans l'Union hors de France.
     4. *Territoires français et Monaco en vente directe,* Nouvelle-Calédonie et Polynésie
        comprises.
     5. *Le pays déclaré décide,* un pays de carte contraire se signale après coup sans rien
        bloquer ni retenir les étoiles.
   - *Vu, non repris :* un remboursement ne retire ni étoiles ni chiffre, dans les deux
     voies, comme aujourd'hui, et Link peut rembourser seul pendant 60 jours ; le nom de la
     page de Stripe reste « Il était une classe » dans toutes les langues, et son lien vers
     les conditions mène à la page française (un seul par compte) ; la page
     Confidentialité ne dit pas encore que l'achat garde le pays (lot 8) ; en anglais,
     « No request was sent on your part » se dirait mieux « No request was sent. »
8. **Pages publiques.** Accueil, « Aide », le guide adapté par pays, la page
   de l'auteur seul, la page pour les professeurs de langue, les textes
   juridiques (la version française faisant foi), `llms.txt`, plan du site,
   données structurées ; propriété Search Console de `onceuponaclassroom.com`,
   enregistrement DNS dicté. Sans migration. *Dépend de 2. Preuve :* chaque
   page lue dans les quatre langues ; `hreflang` vérifié sur le plan du site.
   **Construit en local le 29 novembre 2026** (autorisé le même jour pour ce lot seul,
   « lance le lot 8 dans un autre chat »), un commit, sans migration, rien poussé, rien
   ouvert ni réglé chez un fournisseur, aucun appel d'IA :
   - *Textes :* un fichier par page et par langue, `app/src/langues/pages/<langue>/`
     (accueil, « Aide », guide, auteur seul, professeurs de langue, textes juridiques et
     modèles, en-tête et pied, `llms.txt` et données structurées) ; le type commun refuse
     un texte sans ses quatre traductions. La bibliothèque, ses fiches, « Signaler ce
     livre » et ses refus, les pages d'un livre absent ou indisponible, dans le catalogue
     `bibliotheque`. Le guide est adapté à chaque pays (niveaux, calendrier compté depuis
     la fin des cours, programme officiel lu et lié, lectures ouvertes), la première
     personne et le vécu du porteur inchangés. Chaque lien d'une page garde sa langue, ceux
     des entrées compris (ils menaient au site anglais), et un livre de la bibliothèque
     s'ouvre dans la langue de la page d'où l'on vient (`/de/lire/…`).
   - *Page des professeurs de langue,* dans les cinq langues
     (`/livre-jeu-en-langue-etrangere`, F16-AC40), conçue avec impeccable, sans critique ni
     vidéo : le même passage sur quatre feuillets, un par langue
     ([design](design.md#page-des-professeurs-de-langue-29-novembre-2026)).
   - *Juridique :* la version française fait foi, chaque traduction le dit et y mène. Ajoutés
     en français aussi : l'achat garde le pays ; Link vend dans certains pays hors de
     l'Union, deux phrases qui ne paraissent que l'interrupteur « Ventes hors de l'Union »
     allumé (`documentDuJour`). Rien de faux ne se lit donc avant l'ouverture.
   - *Référencement :* titres et descriptions dans les mots de chaque pays, `hreflang` sur les
     pages et les deux plans de site, `robots.txt`, `sitemap.xml` et `llms.txt` propres au
     domaine des langues, données structurées avec `inLanguage`, image de partage par
     langue, mesure d'audience sur les adresses traduites (elle ne les reconnaissait pas).
     Réglages à faire par le porteur : `app/README.md`, « Langues, lot 8 ».
   - *Frontières :* une vidéo, un document ou un livre français ne paraît pas sous une autre
     langue. Vidéos masquées ; « Ressources » dit en une phrase que les documents sont en
     français, hors du plan et des menus ; l'accueil montre les deux livres imprimés, dits en
     français ; la bibliothèque le dit aussi. Chacun reparaît seul quand il est déclaré dans
     sa langue (lots 9 à 11).
   - *Captures :* 31 par langue (124 en tout) et l'image de partage, prises sur une histoire
     d'essai écrite dans chaque langue et sur « La dernière traversée du Cormoran » traduite,
     en base locale ; toute adresse d'IA y est coupée, la correction montrée étant fabriquée
     dans le navigateur.
   - *Français :* rendu comparé avant et après, page par page (texte, liens, métadonnées,
     données structurées) : inchangé, hors du lien de la page des professeurs au pied, de sa
     question dans l'« Aide », de la ligne « le pays de l'acheteur » et de sa date.
   - *Preuve :* `tests/unitaires/pages-publiques-langues.test.ts` (F16-AC05, AC36, AC37, AC38,
     AC40) ; chaque page rendue dans les quatre langues sans mot français repère, sans lien
     qui sorte de la langue, sans débordement à 1366 ni à 390
     (`langues-pages-publiques`) ; relecture indépendante par langue sur captures (8 sur 10 dans les quatre langues, environ 375 retouches),
     corrigée. Vérification (762 tests) et tests contre la base (547) verts. Aucun
     parcours Playwright lancé, selon sa règle.
   - **Précisions prises en construisant, confirmées par lui le 29 novembre 2026** (« Je
     valide les précisions ») — ne plus les lui soumettre :
     1. *Page des professeurs :* liée au pied (« Écrire en langue étrangère », sous « Écrire
        seul un livre-jeu ») et sous une question de l'« Aide », « Peut-on écrire un livre dans
        une autre langue ? », nulle part ailleurs, comme la page de l'auteur seul.
     2. *Passage 27 de l'accueil hors du français :* ses deux livres imprimés, dits écrits en
        français par ses élèves, leurs couvertures menant à leur fiche, plutôt que le passage
        retiré.
     3. *« Ressources » sans documents :* une courte page hors des moteurs, plutôt qu'une page
        introuvable ; les modèles juridiques restent dans l'« Aide ».
     4. *Couvertures du guide et bibliothèque :* les livres français s'y montrent, une ligne
        disant qu'ils sont en français, jusqu'au lot 11.
     5. *Vécu du porteur :* ses classes et ses âges français gardés, avec l'âge des élèves ;
        seuls les conseils généraux s'adaptent au pays.
     6. *Conditions traduites :* sans « un modèle est fourni dans l'aide », faux tant que la
        lettre aux familles n'existe pas dans la langue (lot 9).
     7. *« Il était une classe » hors du français :* nommé par son adresse seulement
        (`iletaituneclasse.com`), la marque étant « Once Upon a Classroom ».
     8. *« Professeur des écoles français » :* décidé par lui le 29 novembre 2026 (« écris
        français »), à la place de « en France », à la signature, au guide et dans les données
        structurées ; second commit. Les textes ne disent pas où est sa classe (les couvertures
        montrées disent « Müllheim »). En anglais, « primary teacher from France », « French
        teacher » s'y lisant « professeur de français ».
   - *Vu, non repris :* la description française du guide dit encore « 14 questions » (il en a
     15) ; dans l'application, un adulte d'une autre langue voit les tutos français (lot 10) ;
     la page introuvable garde `/` sur son logo ; la photo des livres et la feuille d'aventure
     d'« Électro Nick » sont des documents français, dits tels ; « Librogame® » est peut-être
     une marque de l'éditeur EL en Italie, le mot étant aussi celui du genre, au glossaire ;
     les liens repris du français (Larousse, diagrams.net) n'ont pas été rouverts ; en français
     comme ailleurs, un paragraphe collé sous une liste (Confidentialité) et les deux signatures
     du contrat type sur une ligne.
9. **Ressources.** Les 22 documents dans chaque langue, au format A4 et
   Letter, « Le livre-jeu et les programmes » par pays et pour les États-Unis
   (F16-AC33). Sans migration. *Dépend de 2, 3 et 4. Preuve :* le test des
   fichiers de `ressources.ts` passe dans les cinq langues.
   **Construit en local les 29 et 30 novembre 2026** (autorisé le 29 pour ce lot seul, « lance le
   lot 9 dans un autre chat »), un commit, sans migration, rien poussé, aucun service payant, aucun
   appel d'IA payant :
   - *Documents :* une seule source de mise en page, la page française, inchangée à l'impression ;
     un catalogue de textes par document et par langue (`ressources/langues/<langue>/`), que le
     compositeur applique (`textes.mjs`, `composer.mjs --langue`) et refuse incomplet. Les fichiers
     vont dans `app/public/ressources/<langue>/`, nommés dans la langue
     (`src/domaine/ressources-noms.json`) : 107 PDF et leurs vignettes. Aucun PDF français n'est
     recomposé.
   - *Adaptés, non calqués :* formule du renvoi de chaque langue, élisions italiennes, dialogue
     comme l'école du pays l'enseigne, prénoms, lettre (registre, « parent or carer »,
     « Erziehungsberechtigte »…), paiement laissé en blanc à la place du chèque à la coopérative,
     durées du guide de la langue ; sans monnaie imprimée en anglais et en espagnol.
   - *« Le livre-jeu et les programmes » par pays,* cinq feuilles propres (`ressources/programmes-*`),
     textes officiels lus à la source le 29 novembre 2026 : Angleterre (National Curriculum, English,
     key stages 1 et 2, 50 citations), États-Unis (Common Core ELA, grades 1 à 5, 41 et la notice de
     droits, demandée par la licence), Allemagne (Bildungsstandards de la KMK dans leur version de
     2022 et cinq plans pour six Länder, 49), Espagne (Real Decreto 157/2022, et 217/2022 pour 1.º et
     2.º de ESO, 41), Italie (Indicazioni 2012 de la 2ª à la 5ª, Indicazioni 2025 pour les classes
     prime, 40). **Chaque citation est retrouvée mot pour mot,** une première fois par le rédacteur,
     une seconde dans une copie reprise à part sur le site officiel ; registre dans
     `citations.json`. Cinq citations de Basse-Saxe ne se comparent qu'aux lettres sans accents, le
     PDF officiel codant mal ses umlauts.
   - *« J'écris sur le site » :* ses captures refaites dans chaque langue, sur la même histoire
     d'essai (`langues-fiche-eleve`).
   - *Page « Ressources » :* dans les cinq langues, textes dans `langues/pages/<langue>/ressources.ts`
     et structure dans `domaine/ressources.ts` ; encart des programmes du pays ; boutons A4 et Letter
     accolés, deux liens ; `hreflang`, plan, `llms.txt` (ses PDF), données structurées avec
     `inLanguage`. Ce que le lot 8 masquait reparaît (menus, pied, accueil, « Aide », renvois du guide, phrase
     des conditions). Le coupon de « Imprimer et partager » s'ouvre dans la langue et sur le papier de
     l'adulte.
   - *Poids :* 19 Mo ajoutés pour les quatre langues (le français en pèse 19 à lui seul), grâce aux images et
     au logo réduits à leur taille imprimée (les affiches passent de 1,9 Mo à 0,2) ; 3 Mo de captures et
     de polices en plus dans les sources.
   - *Français :* la page comparée à celle en ligne — texte, liens, métadonnées, données structurées —
     inchangée ; PDF et vignettes non touchés.
   - *Preuve :* `ressources.test.ts` dans les cinq langues (fichiers annoncés et aucun oublié, rédaction
     complète, aucun mot français repère, fiches des livres masquées) ; vérification (775 tests) et
     tests contre la base (547) verts ; chaque feuille composée sans débordement, relue en image ;
     relecture indépendante par langue sur une soixantaine d'images (8 à 8,5 sur 10 avant corrections,
     9 à 9,3 après), corrigée ; page relue en 1366 et 390 points. Aucun parcours Playwright lancé.
   - **À accorder au lot 11 :** ajouter la langue à `src/domaine/livres-traduits.json` — elle fait paraître
     les deux fiches de recherche, la bibliothèque et les livres dans le déroulé et au pied de la
     recherche générale (lignes `<langue>-livres`), et leurs phrases sur la page — après avoir accordé, dans
     `langues/<langue>/recherche-bouquin.txt` et `recherche-passeurs.txt`, titres, passages, citations et
     numéros au livre traduit (textes rédigés, titres provisoires : « Bouquin Investigates », « The Mist
     Ferry »…, qui se lisent aussi dans les captures de « J'écris sur le site ») ; puis recomposer ces documents.
     Au guide allemand, « Ein Erkundungsblatt » passe au pluriel.
   - **Précisions prises en construisant, confirmées par le porteur le 30 novembre 2026** (« Oui, les
     sept ») — ne plus les lui soumettre :
     1. *Letter :* en plus de l'A4 pour l'anglais et l'espagnol, la même feuille réduite de 6 % et centrée ;
        l'A4 seul pour l'allemand et l'italien.
     2. *Anglais :* un seul texte, britannique, pour les deux papiers ; seule la feuille du Common Core est en
        anglais américain, en Letter seul.
     3. *Cursive :* celle de l'école du pays sur toutes les feuilles, lettre et déroulé compris : le « S » de
        Playwrite FR Trad s'y lit « P » (« Svolgimento », « ESO »). Le logo garde la sienne. Cela étend F16.4.
     4. *Paiement du livre :* un blanc à remplir à la place du chèque à la coopérative, sans monnaie imprimée en
        anglais et en espagnol.
     5. *Programmes :* une feuille par pays, deux boutons en anglais ; six Länder cités en plus de la KMK ; l'ESO
        et la première année de collège italienne en fin de verso.
     6. *Recherche générale :* ses exemples de réponses, tirés des livres d'exemple, sont gardés sans nommer
        les livres.
     7. *Adresses des fichiers :* `/ressources/<langue>/`, noms de fichiers dans la langue.
   - *Vu, non repris :* le National Curriculum révisé, annoncé pour consultation le 30 novembre 2026,
     s'enseignerait en 2028, et l'Italie passe une classe de plus aux Indicazioni 2025 à chaque rentrée
     (feuilles à reprendre à l'été 2027) ; la licence du Common Core se lit dans une copie archivée, la page
     d'origine répondant 404 ; LehrplanPLUS ne porte pas de date ; « El rodeo » évoque le spectacle
     équestre en Amérique latine et « remisión », « turn-to », « Verweis » restent savants pour un enfant (mots du
     guide et du glossaire) ; en français aussi, la croix d'un exemple barré est elle-même barrée, la carte « Les branches » de la
     leçon 1 donne des mots voisins de la banque, et une page de leçon finit sur un tiers de blanc ; dans « Imprimer et
     partager », le modèle d'information des familles garde son adresse française.
10. **Vidéos.** Captures des écrans traduits, puis la visite, la vidéo des
    aides de l'IA et les onze tutos dans chaque langue (52 vidéos — le plan disait
    douze et 56 ; voix
    ElevenLabs de son forfait, sa voix s'il veut pour l'anglais), avec les
    skills `video-du-site` et `tutos-de-l-aide` ; sous-titres de toutes, en
    français compris (F16-AC34). Sans migration. *Dépend de 2 à 5. Preuve :*
    il juge dans le studio, sans rendu entre deux versions.
    **Autorisé le 30 novembre 2026, pour lui seul ; commencé en local le même jour.**
    - *Inventaire :* onze tutos, la visite et la vidéo des aides de l'IA, soit treize vidéos par
      langue ; les treize françaises ont déjà leurs sous-titres, servis par le site.
    - *Chaîne :* une seule source par vidéo, le dossier français ; par langue,
      `video/langues/<langue>/<video>/texte.json` (voix, textes d'écran, mots-repères) et les captures, le
      reste recopié par `video/outils/langue.mjs`, qui refuse un texte ou un repère oublié
      (`LANGUE=de VIDEO=… node outils/preparer.mjs`, `mixer.mjs`, `images.mjs`, `rendre.sh`, sans studio) ;
      la musique française, dont le tempo s'ajuste de 6 % au plus ; `outils/a-traduire.mjs` liste ce
      qu'une vidéo demande ; `outils/voir.html` (serveur « video-fichiers », port 4851) joue
      toutes les vidéos dans toutes les langues, sans rendu. Captures : le même script par tuto,
      `LANGUE=de npx playwright test --config playwright.local.config.ts tuto-…`, par
      `app/tests/captures/langue-des-tutos.ts`, qui lit les libellés dans les catalogues.
    - *Décidé par lui le 30 novembre 2026 (« Oui pour les trois ») :* tout faire ce mois-ci, les voix conseillées
      (Archer, Stephan, Emilio, MarcoTrox), sans sa voix pour l'anglais, un plafond de 2 € pour l'IA ; et la V4
      d'ElevenLabs si elle n'est pas hors de prix : même prix que la V2 mesuré (0,44 crédit par signe dit), elle est
      retenue pour les quatre langues, le français ne changeant pas.
    - ***Les 52 vidéos sont montées en local le 30 novembre 2026,*** treize par langue, vraies voix, vrais écrans traduits
      (la visite garde ses écrans redessinés), sous-titres, musique : à juger par lui sur `outils/voir.html`, sans rendu. La
      vidéo des aides de l'IA, avec de vraies réponses : dix étoiles dans chaque langue, comme en français.
      Durées à 5 % du français, sauf la visite (97 à 102 s pour 88), qui a sa musique (`langues/musiques/visite.mp3`).
    - *Preuve :* chaque passage comparé à sa transcription (`outils/verifier-voix.mjs`) ; chaque composition chargée sans erreur ;
      le français inchangé (chronologies comparées à `HEAD` tuto par tuto, aucune capture française rejouée) ; textes
      relus par langue (environ 125 corrections), puis planches des treize vidéos relues par un second lecteur du pays
      (notes `lot10-relecture-finale-<langue>.md`), points corrigés sauf ceux qui tiennent à l'application.
    - *Précisions confirmées par lui le 1er décembre 2026 (« Oui, toutes ») — ne plus les lui soumettre :* l'écriture manuscrite des vidéos dans la cursive du pays, le logo gardant la sienne ;
      l'enseignante espagnole « Marta López » ; en allemand, la visite finit sur « Es war einmal ~~ein König~~ eine Klasse » ; la photo des
      livres imprimés de la visite reste celle des vrais livres français ; deux titres de tutos changés dans l'application, d'après le nom de l'étape
      (« Das Layout gestalten », « Verifica i percorsi ») ; `/lire` gardé dans toutes les langues ; « Chiara Rossi » à la place de « Maestra Rossi ».
    - *Rendus faits le 1er décembre 2026 à sa demande (« Oui, fais les rendus »)* dans `video/rendus/` (hors de Git) : 52 `<video>-<langue>-web.mp4`
      (399 Mo, 4,5 à 16,6 Mo), leurs affiches `.webp` et leurs `.vtt` ; `verifier-rendu.py` : aucune image isolée, durées égales aux compositions,
      son de −16,3 à −17,6 LUFS ; images des onze tutos revues dans les quatre langues avant les rendus.
    - ***Posées sur le site en local le 1er décembre 2026 à sa demande (« Oui, pose-les »)* :** `app/public/tutos/<langue>/` et
      `app/public/accueil/visite-<langue>.*` (400 Mo), `POSEES` (`domaine/tutos.ts`), `VISITES` (`Accueil.tsx`), la date de l'« Aide » par langue
      dans le plan du site, les tutos cités dans `llms.txt` ; vu dans le navigateur : « Aide » en allemand, visite en espagnol, « Mes classes » et « Mon compte »
      d'une enseignante allemande. Dépôt : environ 1,2 Go (GitHub conseille moins de 1 Go, fortement moins de 5).
    - *Reste :* la mise en ligne, à sa demande. Voix dans Git à sa demande (« Oui, les voix aussi », prises brutes comprises, qui servent à régler les pauses), avec
      `propre/` et `langues/musiques/` ; les captures et les essais de voix restent hors de Git.
    - *Défauts de l'application vus dans les vidéos, corrigés le 1er décembre 2026 à sa demande (« Oui, corrige »), puis écrans recapturés et
      vidéos remontées :* le lien des familles et l'adresse de la bibliothèque dans la langue du compte (F16-AC43 ; `/lire` garde son mot, comme au lot 8) ;
      les demandes parties du site des langues, refusées en local (403), comparées à l'hôte (F16-AC44, `serveur/origine.ts`, dix-neuf routes) ;
      « Annuler » d'un message (« Undo ») distinct de celui d'un formulaire (« Cancel », `composants.defaire`) ; adresse coupée avant son dernier mot
      (`AdresseACouper`) ; pastilles et onglets trop longs ; un seul nom par étape du Livre ; accords et tournures des quatre langues ;
      consignes anglaises de l'IA sans « Tell what… » (fiche des prompts) ; scènes qui ressemblent à l'action et extraits coupés entre deux mots. Enseignante italienne
      « Chiara Rossi ». Un seul passage de voix refait (tuto 9 anglais). Aides de l'IA : un second jeu de vraies réponses dans les quatre langues, 0,74 € en tout sur 2.
    - *Laissés :* le « T » de Playwrite FR Trad, « Écarter » (« Set aside », « Zurückstellen »), « Read » pour « Relire » au Suivi ; côté français, le tuto 7
      montre au début quatre scènes sans lien et annonce « composer le livre », le tuto 8 s'appelant « Relire le livre ».
    - *Site :* F16-AC42 ; une vidéo se pose dans `POSEES` (`app/src/domaine/tutos.ts`), avec sa durée ;
      plus aucun tuto français sous une autre langue dans l'application.
    - *Mesures :* voix, environ 32 000 crédits dépensés pour les 52, essais et reprises compris (le forfait en rend
      121 162 le 19 décembre) ; poids, 196 Mo en français, soit 784 Mo pour quatre langues au
      débit actuel, environ 400 Mo à `-crf 28` (texte aussi net, SSIM 0,995), le débit des autres langues dans
      `rendre.sh`. Vercel : 100 Go de transfert par mois en offre gratuite, sans taille de fichier
      dite ; la limite de 100 Mo de sources n'est écrite que pour l'envoi par sa commande. GitHub : 100 Mo par
      fichier, dépôt sous 1 Go conseillé et sous 5 Go fortement (741 Mo aujourd'hui). Documentations lues le 30 novembre 2026.
11. **Livres d'exemple et bibliothèque.** Les trois livres traduits, par le
    skill `livres-d-exemple`, leurs couvertures refaites (douze images,
    quelques dizaines de centimes) ; un rayon par langue et le filtre
    « Autres langues » (F16-AC35). Migration `langue_des_livres_publies`.
    *Dépend de 4 et 8. Preuve :* chaque rayon lu en local, avec ses livres.
    **Construit en local le 1er décembre 2026** (autorisé le même jour pour ce lot seul, « on passe au lot 11 ? »), quatre commits, rien
    poussé, rien appliqué à la vraie base, migration `langue_des_livres_publies` en base locale seulement :
    - *Livres :* « The Mist Ferry », « Die Nebelfähre », « El barco de la niebla », « Il traghetto della nebbia » ; « Bouquin
      Investigates / ermittelt / investiga / indaga » ; « The Hedgehog Who Wanted to See the Sea », « Der Igel, der das Meer sehen
      wollte », « El erizo que quería ver el mar », « Il riccio che voleva vedere il mare ». Réécrits pour l'âge visé, non calqués, un
      rédacteur par langue. Une seule structure et un seul jeu d'images par livre, ceux de l'instantané français ; par langue, les textes
      dans `app/scripts/exemples/<livre>/langues/<langue>.json` et la couverture (2,6 Mo pour les douze). Mêmes liens et mêmes numéros.
      Consignes, Préparation, pages, feuille et formules traduites ; restent dans la langue du compte ce qui sert à dessiner (idées,
      descriptions, fiches visuelles, style). « Électro Nick » reste en français.
    - *Relecture :* deux lecteurs indépendants par langue (liaisons et langue ; un enfant de l'âge visé qui joue tous les chemins : 474 pour
      les Passeurs, 246 pour Bouquin), notes de 8 à 9,5 sur 10, environ 320 corrections appliquées. Aucune image intérieure ne porte de texte.
    - *Couvertures :* douze, par l'aide de l'application, « Pour le site », toutes justes du premier coup ; regardées une à une (titre,
      accents, rien qui dévoile la fin).
    - *Bibliothèque :* rayon de la langue de la page et « Autres langues » (F16-AC35) ; langue dite sur la carte, dans la fiche et côté élève
      (AC45) ; recherche sans accents dans toute langue. Migration : `publications.langue`, calculée par la base depuis la version publiée
      (le français quand elle n'en dit pas, donc les livres déjà publiés) ; `bibliotheque_du_poste` la rend ; dix livres d'accueil au plus au lieu de
      deux. Accueil : deux livres par langue (AC46), choisis dans l'administration, qui dit leur langue.
    - *Reparu :* `livres-traduits.json` (quatre langues) ; passage 27, « Lire un exemple », couverture de Bouquin au guide, phrases « en
      français pour l'instant » retirées (guide, `llms.txt`, bibliothèque) ; les deux fiches de recherche accordées et recomposées (24 PDF et 8
      vignettes ajoutés), « Erkundungsblätter » au guide allemand. Les titres provisoires étaient les bons : captures de « J'écris sur le site » et vidéos inchangées.
    - *Mise en ligne préparée :* `npm run livres:traduits` charge, publie et pose à l'accueil les douze livres, à blanc par défaut dans la vraie base ;
      marche à suivre dans `app/README.md`, « Langues, lot 11 ».
    - *Preuve :* `livres-traduits.test.ts` (textes complets, sans mot français ni typographie française, mêmes plans, liens et numéros, mots du jeu et
      refrain constants, adresses et présentations), `langue-des-livres-publies.test.ts` (AC35, AC45, AC46) ; les douze livres menés au PDF définitif,
      exportés, rechargés et comparés à leur instantané sans différence ; rayons, « Autres langues », fiches, lecteurs et passage 27 vus en 1366 et 390
      points dans les cinq langues (`langues-bibliotheque`), « Lire » d'un élève allemand. Vérification (818 tests) et tests contre la base (551)
      verts. Aucun parcours Playwright lancé. Le français est inchangé : livres, publications et PDF non touchés ; la bibliothèque française
      gagne le filtre « Autres langues » dès qu'un livre d'une autre langue est publié.
    - *Dépense :* 0,36 dollar, les douze couvertures ; aucun autre appel payant.
    - *Écart à dire :* la commande groupée a été essayée une fois avec `--production` à blanc et une adresse fictive ; elle a lu la liste des comptes de
      la vraie base, sans rien écrire. La consigne était de ne pas y toucher.
    - **Précisions prises en construisant, confirmées par le porteur le 1er décembre 2026** (« Oui, les huit ») — ne plus les lui soumettre :
      1. *Noms :* titres des fiches et des vidéos, Bouquin, Miette, Lou et Marius gardés ; les autres noms refaits (la chouette Plume / Daune / Pluma / Piuma ;
         Pépin devient Pip / Strubbel / Pepín / Puntino ; Jacasse, Chatter / Quassel / Cháchara / Ciarla).
      2. *« Autres langues »* remplace le rayon au lieu de s'y ajouter, et paraît aussi dans la bibliothèque française.
      3. *Côté élève :* la langue de ses écrans décide ; les livres d'autres langues restent lisibles, repliés.
      4. *Accueil des autres langues :* « Les passeurs » et le hérisson, l'un à choix, l'autre classique ; la photo des livres français reste, dite en français.
      5. *Bouquin* annonce ses numéros par « turn to », « lies weiter bei », « ve al », « vai al » (le français dit « va au »), comme ses fiches.
      6. *Publication groupée* sans relecture de l'IA ni file, comme `bibliotheque:accueil` (livres du site, déjà relus).
      7. *Plus clair que le français,* sans changer l'histoire : la condition du pont (« ce qu'il a vu un peu plus loin que le pont ») et « Si tu n'avais pas de
         réserve à retirer » ; consignes accordées au récit actuel.
      8. *Hérisson allemand* aux marges plus étroites (13 et 15 mm), deux pages y étant presque vides.
    - *Vu, non repris :* **la fiche française « Recherche sur Les passeurs de brume » porte d'anciens numéros** (21, 15, 24, 31, 20, extrait n° 4 pour 15…) : le
      livre publié, vérifié sur le site, donne 9, 7, 22, 26, 32 — **recomposée en local à sa demande le même jour** (« Oui, recompose » : numéros seuls, chacun vérifié sur le livre publié, citations
      comprises ; deux PDF et la vignette, non poussés). Dans les livres français : « Si tu n'avais plus de réserve »
      trompe l'enfant qui retire la dernière ; la condition du pont vaut aussi pour qui a refusé l'huile (le vieil homme parle du pont à tous) ; de 16 à 27
      la lanterne, éteinte, est de nouveau allumée ; « le premier saut était le plus long » après l'énigme de la pierre la plus proche ; le temps n'est pas remis à 0 quand Bouquin
      recommence ; l'alternative de l'image du 2 (Bouquin) dit « souris » avant le lecteur, quelques alternatives sont coupées ; des consignes décrivent un ancien
      état du récit. La visite en vidéo des quatre langues cite des extraits d'une rédaction antérieure (« Plume » pour Daune en allemand, « Cross off » en anglais,
      « brazo » en espagnol) : rien de faux, quatre rendus à refaire s'il le veut, sauf une phrase italienne (« vi legò la sua »). « Die Nebelfähre » a pour
      adresse `die-nebelfahre` (la règle d'adresse ôte le tréma). À 1366 points, les filtres de la bibliothèque passent sur deux lignes.
12. **Essai de bout en bout.** Les vingt parcours de F16.10, écrits et lancés
    sur sa demande ; la recherche de la marque dans les bases USPTO, EUIPO et
    WIPO ; une dernière relecture indépendante par langue ; le mode d'emploi
    de la mise en ligne dans `app/README.md` (migrations, domaines, réglages
    dictés). *Dépend de tous.* La mise en ligne se fait à sa demande.
    **Construit en local le 1er décembre 2026** (autorisé le même jour, « Oui, avec les parcours »), commits locaux, sans migration, rien poussé, rien lu ni
    appliqué dans la vraie base, rien ouvert chez un fournisseur, aucun appel d'IA, Stripe jamais appelé :
    - *Suite française,* langues fermées comme en production : 478 parcours, deux séries complètes vertes de suite (22 minutes chacune), la première avant la relecture finale, la seconde après. Première série, 472 sur 478 : six parcours à accorder, aucun défaut de l'application. Quatre ne
      tenaient qu'en novembre (« décembre » et son accent, « 1er ») ; deux lisaient comme une fuite un exemple des textes que la page emporte depuis le lot 2 (« point de volonté », « Le pont »).
    - *Vingt parcours des langues* (F16.10), une seule écriture jouée dans les quatre langues, libellés lus dans les catalogues, chaque écran traversé vérifié sans mot français repère, courriel et PDF compris
      (`tests/parcours-langues/langues.spec.ts`) ; l'achat par la simulation. Douze de plus pour l'ouverture (`ouverture.spec.ts`) : chaque page publique à son adresse, `hreflang` réciproques, adresses du voisin introuvables,
      fichiers des moteurs, un compte de chaque langue par l'un et l'autre domaine. Commande à part, `npm run test:parcours:langues` (deux minutes, langues ouvertes), pour ne pas alourdir la suite : 32 parcours, deux séries vertes de suite après la relecture ; `npm run verifier` (818 tests) et `npm run test:base` (551) verts.
    - *Fermé,* l'application compilée comparée page à page à celle en ligne : mêmes textes, liens, balises et données structurées, hors de ce qui est inscrit au plan (page des professeurs de langue, sa question, le pays de
      l'acheteur, la date) ; aucune adresse, aucun lien ni `hreflang` des langues. Dans l'application, trois réglages des lots 2 à 4 paraissent quand même en français (« Langue et papier », langue du livre, langue de la classe). Une fois
      refermées, un compte allemand entre par le site français et garde ses écrans.
    - *Les neuf migrations,* sur une base locale à part, au schéma de la production, remplie par les livres d'exemple, l'histoire d'essai et cinquante-sept parcours du code en ligne sans nettoyage : appliquées dans l'ordre en moins
      d'une seconde ; 2 099 lignes comparées colonne à colonne, deux changements, voulus : la langue ajoutée aux métadonnées des comptes, « Fin » vidé des préparations (trois textes de fin choisis, gardés). Les
      empreintes des quatre livres sont les mêmes avant, après avec le code en ligne, après avec le nouveau. **Le code en ligne tient sur la base migrée :** ses 478 parcours et 477 tests de base y passent, hors de quatre écarts
      de l'essai lui-même (bibliothèque vide, nom du conteneur, dossier absent, « Fin » vidé, attendu). Base à part retirée, base locale intacte.
    - *Défauts de l'application corrigés :*
      1. **`/essai-ia` embarquait tout `public/` dans sa fonction serveur** (660 Mo avec les vidéos, pour 250 permis par Vercel ; 231 aujourd'hui, juste dessous) : le premier
         déploiement risquait fort d'échouer. Plus aucune fonction ne l'embarque, la plus grosse pèse 98 Mo (`next.config.ts`, `donnees.ts`).
      2. « Partager » menait un compte allemand, espagnol ou italien à la page **anglaise** des conditions et du modèle pour les familles.
      3. « 1 décembre » au lieu de « 1er décembre » dans quatre dates françaises (année terminée, fiche de l'histoire, « Ressources », pass).
      4. Adresse d'un livre : « Straße » donnait « stra-e », « Złota » « z-ota ». 5. Le logo de la page introuvable menait à l'anglais depuis `/de`. 6. La description du guide français disait « 14 questions ».
    - *Marque « Once Upon a Classroom »,* consultée le 1er décembre 2026, sans compte : **aucune marque identique** à l'USPTO (recherche officielle, actives et mortes), dans TMview (« Contient » : once upon a classroom, once upon our class, onceuponaclass, 0), à
      l'EUIPO, à l'INPI (`once upon ET class*`, 0) et dans la base de l'OMPI. La plus proche, « Once Upon a Classic » (série télévisée, classe 41, USPTO 73143151), est annulée depuis 1985 ; plus loin, « Once Upon a Time Academy » (classe 41, annulée) et « Once
      Upon » (albums photo, Suède, classes 16, 35, 40, 42, UE 018465326). Usages sans marque trouvée : la boutique « Once Upon A Classroom » de Teachers Pay Teachers (Ontario, environ 160 ressources) et un cours d'écriture américain de ce nom.
      Non consultés : UKIPO (contrôle anti-robot), Justia et uspto.report (refus) ; c'est une recherche à l'identique et en contenu, non de similitude.
    - *Dernière relecture,* un enseignant du pays par langue, environ 76 captures de l'accueil aux conditions : anglais 8,5, allemand 9, espagnol 8,5, italien 9 sur 10, rien de bloquant,
      environ 300 retouches (un même objet sous deux noms, calques, durées et points de suspension allemands, « capoverso » pour l'alinéa italien). Repris aussi : le tampon « Zu überarbeiten » qui recouvrait sa phrase, la colonne italienne qui
      débordait, le prénom double coupé sur l'étiquette, « Klasse Klasse 4b », le titre du livre qui renvoyait à un menu disparu le 8 novembre (français compris), et « écrits par des classes » retiré de la bibliothèque et du passage 1 dans les quatre langues, où le rayon
      n'aura d'abord que les livres d'exemple (F16-AC46). Écrans de paiement relus par leurs textes et par les parcours, non en captures.
    - *Mise en ligne écrite, non faite :* `app/README.md`, « Langues : mettre en ligne », seule marche à suivre. Pesée : 536 Mo à envoyer (plus gros fichier 17 Mo ; GitHub admet 2 Gio par envoi, 100 Mio par fichier, dépôt sous 5 Go conseillé) ; 660 Mo par
      déploiement, pour 231 aujourd'hui. Vercel n'écrit de limite de 100 Mo que pour son outil de commande, mais **garde 10 Go de déploiements** en offre gratuite et bloque au-delà : rétention d'un jour conseillée. Un seul envoi de `main`, l'offre
      gratuite ne revenant qu'au déploiement précédent. Documentations lues le 1er décembre 2026.
    - *« Vu, non repris » des lots 1 à 11, passés en revue :* corrigés ci-dessus (2, 4, 5, 6) ou devenus sans objet (« No request was sent », liens extérieurs du guide rouverts, tous vivants). Demandent une décision ou une autre autorisation, et restent : les
      fautes d'histoire des livres français (à retoucher dans leurs cinq langues et à republier) ; la phrase italienne « vi legò la sua » et les extraits anciens de la visite (quatre rendus) ; « 11 » en chiffres elzéviriens, français compris ; l'adresse `die-nebelfahre`, lisible ; deux
      lignes de filtres à 1366 points ; l'écran Google et la page de Stripe, au nom français.
    - *À décider par lui, rien ne bloque l'ouverture :* (1) pour une histoire classique, l'aperçu compte « 3 passages » dans toutes les langues, français compris — recommandé : compter les scènes ; (2) le bouton « Project » (Projeter) anglais se lit « projet » —
      recommandé : « Show on board », deux vidéos anglaises montrant l'ancien mot ; (3) les livres d'exemple français et leurs fautes d'histoire — recommandé : les reprendre dans les cinq langues avant de publier les quatre autres, par le skill `livres-d-exemple` ; (4) les
      conditions disent que les élèves n'ont pas de compte, le partage « comptes des élèves » — recommandé : garder, le sens est clair à l'écran ; (5) l'hébergement des vidéos si la place de Vercel coince.
    - *Vu, non repris :* « 2026-2027 » en allemand (l'usage est « 2026/2027 ») ; « Riddle » au guide et « puzzle » dans l'outil anglais ; la barre de la copie allemande, « Diktieren » seul sur une seconde ligne ; les jambages de la cursive au ras de la ligne suivante ; l'image de
      l'accueil anglais dit encore « Working copy » ; une adresse que rien ne porte (404) s'affiche d'abord vide, le navigateur écrivant la page, là où le code en ligne l'envoyait écrite ; la sauvegarde de la nuit télécharge désormais un dépôt de 1,3 Go ; `/essai-ia`, locale, pourrait
      être retirée.

- **Langue dans l'en-tête, décidée et construite en local le 5 décembre 2026** (« Oui, en local » ; [F16](specifications.md), F16.2,
  F16-AC06 révisé) : un menu « globe + FR » avant « Se connecter » sur les pages publiques, les cinq langues dans la leur, sans
  drapeau ; le globe seul sur un téléphone, la rangée resserrée sous 400 points pour garder « Anmelden » entier à 375 ; le choix du
  pied reste. Un commit, sans migration, rien poussé ; vérifié à l'écran (1280, 900, 375, 360 et 320 points, français et allemand).
- **Coûts :** IA 10 € au plus pour les lots 5 et 11 ; couvertures, quelques
  dizaines de centimes ; voix dans son forfait ElevenLabs ; 3,5 % de plus par
  vente hors de l'Union si Managed Payments ; aucun domaine acheté.
- **À régler avant d'ouvrir :** les cases « Avant » de `app/README.md`, « Langues : mettre en ligne », et sa demande pour chacun des deux moments.

### Livre payant hors du français (F14, 4 décembre 2026)

Demandé par le porteur le soir de l'ouverture des langues (« en français ça
reste gratuit, mais à l'étranger, c'est payant avec le pass ») ; entretien
court, ses trois réponses sur recommandation (« ok reco ») ; règle en
[F14](specifications.md#f14-livre-payant-hors-du-francais), F14-AC79.
**Construit en local le 4 décembre 2026,** un commit, rien poussé :

- migration `livre_payant_hors_du_francais` (base locale seulement) : le
  second interrupteur, allumé par la migration ; la marque « sans limite »
  posée d'après la langue du compte à la création du projet ; les limites
  valent avec l'un des deux livres payants ; les marques déjà posées gardées ;
- l'offre se lit pour une langue (`offreActuelle(langue)`, `lireOffre`) :
  celle de la page publique, ou celle du compte de l'adulte ;
- l'interrupteur dans l'administration ;
- là où le pass ne se vend pas, « Continuer sans payer » : le projet reçoit
  la marque, sans paiement (`acheterLePass`, `Achat.tsx`) ;
- le pass part chez Stripe avec `txcd_10103000` (SaaS, usage personnel,
  vérifié dans la documentation de Stripe le 4 décembre 2026), les
  recharges avec `txcd_10105001` ;
- textes : les conditions d'utilisation disent le livre gratuit ou gratuit
  jusqu'à 40 scènes avec son pass, selon ce qui vaut là où elles se lisent
  (daté du 4 décembre 2026 dans ce cas) ; hors du français, la description
  de l'accueil, sa ligne de garanties, la description de la page des
  professeurs de langue et `llms.txt` disent « gratuit pour commencer » au
  lieu de « gratuit » ; l'accueil, l'« Aide » et la page de l'auteur seul
  basculent d'eux-mêmes sur leurs textes du pass, déjà traduits.

Tests : `npm run verifier`, `npm run test:base` (F14-AC79 contre la base).
Aucun parcours Playwright, faute de demande.

**En ligne le 5 décembre 2026, à sa demande** (« Oui, en ligne ») : vraie
base sauvegardée, migration `livre_payant_hors_du_francais` appliquée par
Claude (ne plus la modifier ; elle allume l'interrupteur), code poussé
jusqu'à `e990ba90` avec deux commits de documents d'une autre conversation,
déploiement réussi. Constaté en ligne : l'accueil anglais et allemand
annonce le pass et « gratuit pour commencer », les conditions anglaises la
version payante, l'accueil français garde « Offert aux collègues… ».

## Hors de la première livraison

- **F01 :** conversion des modes d'un projet ; plusieurs enseignants sur un
  projet ; changement de classe après des attributions.
- **F01.1 :** espace partagé entre enseignants d'une école ; import avec
  correspondance de colonnes et synchronisation avec un annuaire.
- **F02 :** outil de collecte d'idées ou de vote.
- **F03.1 :** déplacement d'une scène vers un autre chapitre ; ajout de
  scènes en lot.
- **F04.2 :** action de jeu à effet déclaré ; lancer de dé à l'endroit du
  passage ; objet suivi dans le texte ; autres dés ; conditions vérifiées,
  calculs, combats et moteur de jeu, écartés.
- **F05.2 :** récit et renvoi dans un même paragraphe ; passage du livre
  caché aux élèves pendant l'écriture.
- **F06 :** troisième profil ; droits à la scène ; binôme outillé ;
  calendrier par partie, chapitre ou élève ; suivi de plusieurs projets,
  retiré.
- **F07 :** demande écrite de l'élève dans l'application (F07.2) ;
  annotations attachées aux mots et réponse écrite de l'élève (F07.3) ;
  dictée vocale, différée sans décision d'inclusion ni d'exclusion (F07.4).
- **F08.1 :** session d'écriture exclusive ; coédition simultanée ;
  comparaison et fusion de deux textes.
- **F10 :** import
  d'images par les élèves.
- **F11 :** autres formats que l'A5 ; assemblage de la couverture ; commande
  et livraison de livres ; pages supplémentaires ; modification du fichier
  PDF et import de ses annotations ; export avec marge de rognage, à décider
  après un premier envoi.
- **F12 :** retour à une version partagée antérieure ; auteurs réglés par
  canal ; classes destinataires choisies une à une ; droits de diffusion,
  vitrine et bibliothèque (F12.2), mis de côté.
- **F13 :** réécriture créative complète d'un texte écrit (l'écriture d'une scène vide d'après sa consigne y entre le 17 octobre 2026, F13.6) ; accès des élèves à l'IA ;
  relecture des coquilles du livre entier, idée non décidée.
- **F14 :** abonnement ; paiement sur bon de commande ou par mandat
  administratif ; dépôt de la marque, reporté.
- **F16 :** écrans dans les langues du second rang ; Brésil ; autres
  monnaies que l'euro ; écritures non latines ; textes juridiques par pays.
- **Hors identifiant :** logiciel natif ; hors ligne complet ; import de la V0.

## Coûts

- **Développement :** aucun achat ; le temps du porteur, dit plus haut.
- **Exploitation :** rien pour la base tant que l'usage tient dans l'offre
  gratuite, puis Supabase Pro (25 dollars par mois au 19 octobre 2026) ;
  l'usage de Vercel au-delà de ce que couvre le forfait existant, chaque
  recalcul de l'aperçu étant un rendu côté serveur ; un traitement séparé pour
  le PDF si V2 échoue ; les appels aux aides IA, payés en étoiles par les
  comptes et, pour les étoiles offertes (trente par compte, environ 0,30 euro
  de coût), par le porteur, bornés par une limite mensuelle chez chaque
  fournisseur ; le stockage des images, que le livre gratuit sans limite
  (8 novembre 2026) ne fait plus payer, et qui fera venir Supabase Pro ; les domaines (environ 72 euros TTC payés le 20 octobre 2026
  pour deux à trois ans) ; les courriels par Amazon SES et le seau S3, de
  quelques centimes par mois à l'échelle attendue ; les frais de Stripe sur
  chaque vente ; un exemplaire imprimé pour V6. Ordres de grandeur d'après les
  tarifs publics, non des mesures.
- **Effort commercial :** à l'étape 9, des pages publiques, un support par
  courriel sans délai promis, et, pour allumer « Paiement ouvert », l'entité
  qui facture, un médiateur de la consommation et une relecture juridique.
  Aucune démarche de vente n'est prévue ; les revenus sont souhaitables, non
  un préalable.

## Risques

- **L'étendue.** Environ 460 critères et neuf domaines, qu'une seule
  personne essaie et arbitre. Le plan n'en retire rien, à la demande du
  porteur ; le seul repli est la V0.
- **Les règles qui manquent.** Une trentaine de questions bloquent une
  étape. Chacune demande une décision du porteur avant que l'étape commence.
- **Des spécifications qui gardent leur histoire.** Elles disent ce que les
  règles ont remplacé ; l'IA peut construire une règle abandonnée si le texte
  n'est pas accordé avant l'étape.
- **Des écrans proposés, non validés.** La plupart n'ont pas reçu de retour
  du porteur ; ses retouches viendront à l'essai de chaque étape.
- **Des sauvegardes faites à la main, jusqu'à l'étape 9.** Ce qui est écrit
  entre deux sauvegardes n'est pas protégé ; le porteur l'accepte. Une
  sauvegarde après chaque séance d'écriture borne la perte à une séance.
  L'étape 9 la remplace par une sauvegarde chaque nuit vers S3, images
  comprises, que ni la sauvegarde à la main ni Supabase ne copiaient.
- **Le livre de la classe sur un outil neuf.** Entre le seuil « ma classe »
  et la fin de l'étape 6, les textes sont dans la V1 sans que le livre puisse
  en sortir. Si l'étape 6 n'aboutit pas à temps pour l'impression, repasser
  sur la V0 veut dire y reporter les textes à la main.
- **Le PDF chez Vercel.** Jamais exécuté ; supposé tenir. Son échec coûte un
  service de plus, pas une reprise.
- **« Réordonner les passages ».** Son modèle des hauteurs est la part la
  plus incertaine du périmètre ; le livre s'imprime sans lui.
- **Des briques peu maintenues ou contournées.** Paged.js n'a pas de version
  stable depuis 2023 ; l'éditeur repose sur six contournements de Slate.
  Versions figées et tests comme filet.
- **La tablette.** Non vérifiée, mise de côté par le porteur.

## Questions ouvertes

Celles qui bloquent une étape figurent à cette étape, sous « À régler avant
de commencer ». Celles-ci n'en bloquent aucune.

- **F01, F01.1 :** classement des projets d'une année sur l'autre ; élève
  qui change de classe en cours d'année. La suppression définitive d'une
  classe passée est réglée en F14 le 20 octobre 2026.
- **F03.1 :** scènes communes à plusieurs chapitres, pour lesquelles un
  chapitre ordinaire est recommandé sans retour ; arrivées regroupées dans
  « Chemins » quand de nombreux chapitres mènent au même ; vue ouverte en
  premier dans un chapitre à choix, « Scènes » ou « Chemins », à décider
  après usage des gestes du schéma (10 novembre 2026).
- **F06.3 :** changements simultanés de prise en charge ; durée pendant
  laquelle une reprise reste annulable.
- **F06.4 :** exceptions ponctuelles aux horaires ; raccourcis par lien ou
  QR. La sauvegarde inachevée au changement d'élève est décidée le
  10 octobre 2026 en F08.2.
- **F07.3 :** le verbe de la remise, « remettre » ou « donner », à entendre
  auprès d'élèves ; « J'ai lu, j'écris », à l'essai.
- **F08.1 :** texte gardé sur le poste après une coupure, proposition non
  décidée ; nombre de textes gardés à part par scène.
- **F10 :** conversion d'un PDF de scanner ou d'une photo HEIC dans
  l'application ; images dans les consignes.
- **F10.2 :** langue du prompt ; personnages récurrents autres que le héros.
- **F11 :** marge maximale ; parties regroupées non consécutives ; pages
  supplémentaires.
- **F12 :** réglage des auteurs par canal ; choix des classes une à une.
- **Dispositions de la maquette restées sans retour**, listées dans le
  [design](design.md) : elles se jugent à l'essai de chaque étape.

## Écarts entre documents

Signalés sans être tranchés ; à accorder avant l'étape qui s'appuie dessus.

- **Périmètre :** le brief dit que « le périmètre exact de la première
  livraison » reste ouvert, alors que les spécifications le marquent section
  par section.
- **F13 :** deux aides portent « première livraison », trois autres sont
  « retenues » sans échéance (étape 8).
- **F11.3 et F11.5 :** le passage suggéré dépend d'un essai des hauteurs ;
  l'agencement est retenu sans condition, alors qu'il repose sur le même
  modèle, non éprouvé (étape 6).
- **Textes en retard sur les décisions :** « Statut et périmètre » des
  spécifications (choix et fidélité de l'aperçu « à vérifier », aucun
  prototype autorisé) ; brief, dont le fond date du 3 octobre (demandes de changements
  protégés encore listées comme ouvertes, « Graphe » pour « Chemins ») ;
  architecture titrée « Statut au 27 septembre ».
