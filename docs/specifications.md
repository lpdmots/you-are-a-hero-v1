# Spécifications fonctionnelles V1

Document de référence pour les règles détaillées. Le [brief](../BRIEF-V1.md)
conserve la synthèse et les identifiants F01–F16 ; le
[glossaire](../CONTEXT.md) définit les termes métier.

## Statut et périmètre

**État au 27 novembre 2026 :** ces règles décrivent une application construite
et en ligne. Chaque critère d'acceptation doit avoir son test, nommé par son
identifiant (règle de la construction) ; ce que le [plan](plan.md) dit construit suit les règles
ci-dessous, qui font foi. Ce qui reste proposé ou ouvert est signalé comme tel
à sa place, et les questions qui ne bloquent rien sont rassemblées dans le
[plan](plan.md#questions-ouvertes). Les paragraphes qui suivent gardent
l'histoire du cadrage, de septembre et d'octobre 2026 : leurs mentions
« n'autorise ni développement ni prototype » datent de ces validations.

Au 27 septembre 2026, les décisions du cadrage du parcours principal sont
consolidées ci-dessous et distinguées des propositions et des questions ouvertes.
Le cadrage d'ensemble est clôturé à la demande du porteur, après consolidation
des derniers accords. Cette clôture porte sur les décisions confirmées et les
approfondissements identifiés ; elle ne valide pas les propositions encore
ouvertes et n'autorise ni développement ni prototype.
La gestion des classes par enseignant et l'aide IA aux embranchements sont
retenues en F01.1 et F13.3. La réutilisation annuelle des profils élèves,
la lecture volontaire des livres terminés par les autres classes et le
repérage des scènes sont également confirmés ci-dessous.

**Validation du premier parcours le 28 septembre 2026 :** le porteur valide
l'ensemble du parcours « préparer un projet de classe et ouvrir la première
séance d'écriture », de la création du projet à l'accès effectif aux scènes,
avec ses variantes et les décisions de présentation confirmées. Cette validation
ne vaut pas spécification exhaustive de la V1 : les propositions, détails
locaux différés et inconnues techniques gardent leur statut. La conception
visuelle est décrite dans le [design](design.md).

**Validation du deuxième parcours le 28 septembre 2026 :** le porteur valide
l'ensemble du parcours « rédiger une scène, la faire relire, la reprendre
et la valider », avec ses variantes et les points explicitement différés.
Il autorise la suite de sa conception visuelle. Les dispositions de maquette
restent proposées ; cette validation n'autorise ni développement de
l'application ni prototype technique.

**Validation du troisième parcours le 30 septembre 2026 :** le porteur valide
l'ensemble du parcours « tester la lecture et composer le livre », de la
vérification des chemins au PDF définitif prêt à imprimer, avec ses variantes
et ses points différés. Ses règles sont en F05.1, F09, F10 et F11, avec les
contraintes notées pour F12. Cette validation n'autorise ni développement de
l'application ni prototype ; la fidélité entre aperçu et PDF et la forme des
choix dans l'éditeur restent à vérifier techniquement.

Scénario de référence : projet de classe à choix, de la préparation au PDF prêt
à imprimer. Les quatre combinaisons personnel/classe et classique/choix sont
retenues dès la première livraison selon F01. Ce document n'autorise par
lui-même ni développement ni prototype : la réalisation suit le
[plan](plan.md), étape par étape, sur instruction du porteur. Les mentions
« n'autorise ni développement » des validations ci-dessus datent de ces
validations ; depuis, deux prototypes ont été autorisés puis, le 8 octobre
2026, l'étape 1 du plan.

## F01 — Projet et responsabilité de l'adulte

**Décision confirmée :** un projet de classe est géré par un seul enseignant
responsable pour la première livraison. La préparation, l'accompagnement,
les validations et la fabrication du livre relèvent de cet enseignant,
avec les délégations aux élèves définies en F06. Le travail de plusieurs
enseignants sur un même projet n'entre pas dans ce périmètre initial.

**Critère d'acceptation :**

- **F01-AC01 — Responsable du projet :** étant donné un enseignant créant un
  projet de classe, lorsque des élèves y participent, alors le projet conserve
  cet enseignant comme seul adulte responsable et les élèves n'acquièrent
  que les droits de participation qui leur sont attribués.

La création d'un projet est décidée le 6 octobre 2026, plus bas
(« Créer un projet »). Le classement des projets d'une année sur l'autre
reste à préciser ; leur organisation par classe et année est définie en F01.1.
Le mode personnel reste celui d'un auteur adulte gérant son propre récit.

**Décisions confirmées pour la première livraison :**

- Les quatre combinaisons personnel/classe et classique/choix sont utilisables,
  avec le socle commun de préparation, rédaction, finitions, PDF et partage
  facultatif. Les fonctions scolaires s'appliquent au mode classe et les
  fonctions d'embranchement au récit à choix. Le projet de classe à choix
  reste le scénario de référence pour organiser l'approfondissement.
- L'adulte choisit l'organisation et le type de récit à la création ; ces
  modes restent fixes pour le projet dans la première livraison. Aucune
  conversion intégrée entre personnel et classe ou entre classique et à
  choix n'est prévue dans cette livraison. Cette limite ne fige pas le
  contenu du projet ni les ajustements autorisés dans son mode.
- Un enseignant peut préparer seul un projet créé en mode classe avant
  d'ajouter les élèves et de leur attribuer du travail. Il n'a pas besoin
  de commencer en mode personnel pour préparer son futur projet de classe.
- Le rattachement à une classe est facultatif à la création d'un projet en
  mode classe. L'enseignant peut préparer le récit puis choisir la classe
  ultérieurement, avant les attributions aux élèves. Ce rattachement sert à
  organiser le projet ; il ne donne à lui seul aucun accès aux scènes.
  L'enseignant peut continuer à préparer seul après rattachement tant qu'il
  n'attribue pas de chapitre. L'accès par attribution est défini en F06.1.

**Justification :** les quatre parcours partagent des fonctions, mais leurs
différences doivent être conçues et vérifiées. Le report de la conversion
évite d'ajouter dès le départ des arbitrages sur les branches à conserver
dans un récit devenu classique ou sur les accès et le suivi pédagogique
d'un projet de classe devenu personnel. Une conversion future n'est pas
définitivement exclue ; elle n'est pas nécessaire au parcours retenu.

**Critères d'acceptation sur les modes :**

- **F01-AC02 — Quatre parcours disponibles :** étant donné chacune des quatre
  combinaisons personnel/classique, personnel/à choix, classe/classique et
  classe/à choix, lorsqu'un adulte crée puis prépare son projet dans la
  première livraison, alors le parcours correspondant lui permet d'aller
  jusqu'au PDF et au partage facultatif selon les règles applicables.
- **F01-AC03 — Préparer la classe en amont :** étant donné un projet créé
  en mode classe sans élèves ajoutés, lorsque l'enseignant prépare le récit,
  alors il peut conserver cette préparation puis ajouter ses élèves et
  attribuer les chapitres dans le même projet, sans changement de mode.
- **F01-AC04 — Modes fixes :** étant donné un projet existant, lorsque
  l'adulte consulte ses possibilités de modification dans la première
  livraison, alors il ne peut pas convertir son organisation personnel/classe
  ni son type classique/à choix. L'édition du contenu autorisée par le mode
  choisi reste disponible.
- **F01-AC08 — Classe choisie après préparation :** étant donné un enseignant
  préparant pendant l'été un projet en mode classe sans classe choisie,
  lorsqu'il reprend le projet puis le rattache à sa classe de septembre,
  alors sa préparation est conservée dans le même projet et il peut ensuite
  attribuer les chapitres aux élèves inscrits dans cette classe.
- **F01-AC09 — Rattachement sans attribution :** étant donné un projet
  rattaché à une classe mais sans chapitre attribué aux élèves, lorsqu'un
  élève de cette classe tente d'accéder à une scène de ce projet, alors le
  rattachement ne lui donne pas accès à cette scène.

Le changement ou le retrait d'une classe après des attributions et des
contributions reste à approfondir ; le rattachement différé ne l'autorise
pas implicitement. Le choix d'une classe est un préalable à l'attribution.

**Décisions confirmées le 6 octobre 2026 — créer un projet :**

- **Trois questions, l'une après l'autre, et rien d'autre.** « Qui
  écrit ? » : ma classe, ou moi (projet de classe ou projet personnel).
  « Quel récit ? » : à choix, ou classique. Puis le titre et, pour un projet
  de classe, la classe, avec « Choisir plus tard ». Depuis le 10 octobre
  2026, la troisième question montre aussi la carte du projet et permet d'y
  choisir une image, sans obligation
  ([F10.1](#f101--images-de-repérage-du-projet)) ; le style d'illustration
  et le reste se règlent ensuite, dans le projet.
- **Deux choix définitifs, dits deux fois.** L'écran dit, au moment de
  chaque choix, qu'il ne se change pas ensuite, et le rappelle avant « Créer
  le projet » : c'est la règle des modes fixes ci-dessus, rendue visible là
  où elle engage.
- **Arrivée sur la Préparation.** Le projet créé s'ouvre sur son onglet
  Préparation et devient le dernier projet ouvert de
  [F06.5](#f065--suivi-du-travail-et-accès-aux-scènes). Quitter avant
  « Créer le projet » ne crée rien.
- **Le projet d'abord, la classe ensuite.** Une personne qui n'a ni projet
  ni classe arrive sur « Mes projets », vide, qui ne propose que « Créer mon
  premier projet ». Elle crée sa classe quand elle veut faire écrire les
  élèves ; rien ne l'y oblige avant. L'alternative écartée, la classe
  d'abord, faisait saisir vingt-cinq prénoms avant d'avoir rien vu.

- **F01-AC14 — Créer un projet de classe sans classe :** étant donné une
  enseignante sans projet ni classe, lorsqu'elle choisit « Ma classe »,
  « À choix », saisit le titre « Les passeurs de brume », garde « Choisir
  plus tard » et crée le projet, alors elle arrive sur la Préparation d'un
  projet de classe à choix sans classe, et la colonne de navigation porte
  son titre (F06.5, révisé le 8 novembre 2026).
- **F01-AC15 — Modes annoncés comme définitifs :** étant donné la troisième
  question de la création, lorsque l'adulte lit le rappel avant « Créer le
  projet », alors il y trouve « Projet de classe » ou « Projet personnel »,
  « Récit à choix » ou « Récit classique », et la mention que ces deux choix
  ne se changent pas ; « Retour » lui permet encore de les changer.
- **F01-AC16 — Projet personnel :** étant donné un adulte qui répond
  « Moi », lorsqu'il arrive à la troisième question, alors aucune classe ne
  lui est demandée.
- **F01-AC17 — Rien sans confirmation :** étant donné un titre saisi à la
  troisième question, lorsque l'adulte quitte la page sans « Créer le
  projet », alors aucun projet n'apparaît dans « Mes projets ».

**Décisions confirmées le 7 octobre 2026**, d'abord proposées par la
maquette :

- **Titre demandé.** Un projet ne se crée pas sans titre ; le titre se
  change ensuite.
- **Classe d'un projet.** Elle se choisit et se change tant qu'aucun
  chapitre n'est attribué. Dès qu'un chapitre l'est, la commande n'est plus
  offerte, en première livraison ; ce qu'il faudrait pour changer de classe
  après des contributions reste à approfondir.

- **F01-AC24 — Changer la classe avant d'attribuer :** étant donné un
  projet rattaché à « CM1-CM2 » sans chapitre attribué, lorsque
  l'enseignant choisit une autre classe en cours, alors le projet est
  rattaché à celle-ci ; dès qu'un chapitre est attribué à un élève, le
  changement de classe n'est plus proposé.

**Décisions confirmées le 9 octobre 2026 — le compte de l'adulte**, avant
la réalisation de l'étape 1 du [plan](plan.md), aucune règle n'existant
jusque-là :

- **Une adresse électronique et un mot de passe.** L'adulte entre par
  la page « Se connecter » (« Entrée enseignant » jusqu'au 24 novembre
  2026, renommée pour l'auteur seul, qui y entre aussi), distincte de
  l'entrée des élèves de
  [F06.4](#f064--classe-de-référence-et-postes-partagés). « Mot de passe
  oublié » lui envoie un courriel, dont le lien lui fait choisir un nouveau
  mot de passe.
- **Pas d'inscription publique avant l'ouverture.** Jusqu'à l'étape 9 du
  plan, aucun écran ne crée de compte : le porteur crée le sien depuis la
  console de Supabase, avec son adresse et son mot de passe.
  L'inscription d'autres enseignants est décidée le 20 octobre 2026 en
  [F14](#f14--ouverture-offre-et-exploitation) (F14-AC01 à AC04).
- **« Mon compte ».** Le nom de l'adulte, au pied de la colonne de
  navigation (F06.5, révisé le 8 novembre 2026), ouvre un
  menu court : son nom et son adresse, son solde d'étoiles (F14),
  « Mon compte », « Administration » pour le porteur seul, « Se
  déconnecter ». « Mon compte » est une page : le nom affiché aux élèves de
  F01.1, les étoiles et « Recharger » (F14), les « Aides IA » (F13), en
  deux parties, « Textes » et « Images », la « Connexion » (adresse et mot de
  passe, chacun derrière « Changer », demandé par le porteur le même jour),
  puis « Écrire au créateur » et « Supprimer mon compte ». **Révisé le
  21 octobre 2026 à la demande du porteur :** d'abord un panneau, devenu
  illisible avec les réglages des étapes 8 et 9 ; une recharge payée revient
  sur cette page, qui dit « Vos étoiles sont arrivées. ».

- **F01-AC27 — Entrée de l'enseignant :** étant donné un compte existant,
  lorsque l'adulte saisit son adresse et son mot de passe, alors il arrive
  dans son dernier projet ouvert, ou sur « Mes projets » (F06-AC53) ; avec
  une adresse ou un mot de passe faux, il lit « L'adresse ou le mot de
  passe n'est pas le bon. », sans savoir lequel des deux.
- **F01-AC28 — Aucun compte créé depuis l'application :** étant donné une
  personne sans compte, lorsqu'elle ouvre la page « Se connecter », alors aucune
  commande ne lui propose de s'inscrire ; lorsqu'elle ouvre l'adresse de
  « Mes projets » sans être connectée, alors elle est ramenée à l'entrée. **Révisé le 20 octobre 2026 (F14-AC01) :** l'entrée
  propose « Créer un compte » ; la seconde moitié tient.
- **F01-AC29 — Mot de passe oublié :** étant donné une adresse saisie à
  « Mot de passe oublié », lorsque l'adulte confirme, alors il lit la même
  phrase que l'adresse soit connue ou non ; si elle l'est, le lien reçu lui
  fait choisir un nouveau mot de passe, et l'ancien est refusé.
- **F01-AC30 — Mon compte :** étant donné Mme Laurent connectée, lorsqu'elle
  ouvre « Mon compte » et écrit « Mme Laurent » comme nom affiché, alors
  l'entrée des élèves dit « Classe CM1-CM2 de Mme Laurent » ; lorsqu'elle
  choisit « Se déconnecter », alors « Mes projets » redemande son adresse et
  son mot de passe sur ce poste.
- **F01-AC35 — Changer d'adresse (21 octobre 2026) :** étant donné Mme
  Laurent connectée, lorsqu'elle écrit une nouvelle adresse dans « Mon
  compte », alors un lien part vers la nouvelle adresse, et un autre vers
  l'actuelle quand le fournisseur demande les deux confirmations ; rien ne
  change avant ; le premier lien ouvert dit « Lien accepté. Ouvrez aussi
  celui envoyé à l'autre adresse. », le second « Votre nouvelle adresse est
  confirmée. », et elle entre ensuite avec la nouvelle ; son adresse
  actuelle ou une adresse qui a déjà un compte sont refusées.
- **F01-AC36 — Changer de mot de passe (21 octobre 2026) :** étant donné Mme
  Laurent connectée, lorsqu'elle change son mot de passe dans « Mon
  compte », alors l'actuel est demandé et vérifié, le nouveau compte huit
  caractères au moins, la session de ce poste reste ouverte et l'ancien
  mot de passe est ensuite refusé ; un compte ouvert par Google, sans mot de
  passe, en choisit un sans en donner d'actuel, puis le change comme les
  autres.

**Décision du porteur le 9 octobre 2026 — connexion par Google, dès
maintenant.** L'adulte entre aussi par « Continuer avec Google ». La
recommandation était de l'attendre jusqu'à l'ouverture (étape 9 du plan),
avec le nom de domaine que la validation de l'application par Google
demande ; le porteur la veut tout de suite et de toute façon. Facebook,
déconseillé, n'est pas retenu.

- **Elle s'ajoute, sans rien remplacer.** L'adresse et le mot de passe
  restent ; les deux façons ouvrent le même compte.
- **Elle n'ouvre qu'un compte existant.** Le compte Google doit porter la
  même adresse que le compte de l'adulte. Avant l'ouverture, un compte
  Google inconnu est refusé et ne crée rien : c'est F01-AC28.
- **Google demande toujours quel compte utiliser,** pour un ordinateur
  partagé où un autre compte Google serait resté ouvert.

- **F01-AC31 — Entrer par Google :** étant donné Mme Laurent, dont le
  compte porte l'adresse de son compte Google, lorsqu'elle choisit
  « Continuer avec Google » et ce compte, alors elle arrive dans son
  dernier projet ouvert, ou sur « Mes projets », comme avec son mot de
  passe (F06-AC53).
- **F01-AC32 — Compte Google inconnu :** étant donné une personne dont
  l'adresse Google n'est celle d'aucun compte, lorsqu'elle choisit
  « Continuer avec Google », alors elle revient à la page « Se connecter », lit
  « Aucun compte ne correspond à cette adresse Google. », et aucun compte
  n'est créé. **Révisé le 20 octobre 2026 (F14-AC02) :** avec l'inscription
  publique, « Continuer avec Google » crée le compte.

**Réglé à l'entretien de l'étape 9, le 20 octobre 2026 (F14) :** Google crée
le compte d'un nouvel enseignant ; la connexion ne demandant que l'adresse et
le profil, Google n'exige aucune validation de l'application ni ne limite le
nombre d'utilisateurs ; la vérification de la marque, qui fait afficher « Il
était une classe » sur son écran, se fait avec le domaine `iletaituneclasse.com`,
une page d'accueil et une politique de confidentialité au même domaine.

**Présentation proposée le 9 octobre 2026, sans retour du porteur :**
« Continuer avec Google » est en tête de la carte, en bouton à contour, puis
« ou », puis l'adresse et le mot de passe, dont « Entrer » reste le seul
bouton plein.
La page « Se connecter » reprend la disposition d'« Ouvrir la classe », image à
gauche et formulaire à droite ; le mot de passe a huit caractères au moins ;
il ne se change que par le lien de « Mot de passe oublié », ouvert sur
l'ordinateur d'où il a été demandé : une session laissée ouverte sur un
poste ne suffit pas à le changer.

**Propositions de la maquette du 6 octobre 2026, sans retour du porteur :**

- un projet de classe sans classe le dit sous son titre (« Sans classe »),
  avec « Choisir une classe », dans ses réglages (depuis le 8 novembre 2026,
  F06.5 ; d'abord dans son en-tête) comme sur sa carte de « Mes
  projets » ; « Attribuer des élèves », tenté avant ce choix, demande la
  classe au lieu de lister des élèves ;
- seules les classes en cours de F01.1 sont proposées.

### F01.1 — Classes, années et éventuel espace école

**Besoin exprimé :** retrouver plusieurs histoires,
des classes parallèles et les projets des années précédentes. Le porteur
estime qu'un enseignant réalise généralement une histoire par an compte tenu
de la charge du projet ; il s'agit de son appréciation, pas d'une limite du
produit ni d'une fréquence de marché vérifiée.

**Distinction à conserver :** l'accès de classe de F06.4 est une étape de
connexion rapide des élèves sur un poste. Il ne signifie pas qu'un enseignant
doive créer un nouveau compte personnel pour chaque classe ou chaque livre.
Un éventuel espace école serait un regroupement institutionnel ; il ne doit
pas être confondu avec l'identité de l'enseignant ou un identifiant commun
partagé par tous les adultes.

**Décision confirmée pour la première livraison :** permettre à
l'enseignant, depuis son compte personnel, de retrouver ses classes repérées
par année scolaire et ses projets. Une classe peut participer à plusieurs
histoires ; les élèves sont inscrits dans la classe concernée et leurs
attributions restent définies par chapitre dans chaque histoire, selon
F06. Une nouvelle année ne réutilise pas implicitement les permissions des
anciens projets. Les projets personnels restent accessibles sans école
ou classe obligatoire. L'espace institutionnel partagé entre enseignants
n'est pas retenu pour cette première livraison.

**École — évolution éventuelle, hors première livraison :** si plusieurs enseignants
doivent ultérieurement partager un espace d'établissement,
l'école aurait des enseignants membres, des classes par année et des projets,
avec des comptes adultes individuels. Elle ne serait pas simplement un élément
appartenant à un enseignant dans une hiérarchie. Il faudrait déterminer qui
administre cet espace, ce que chaque collègue voit et ce qui se passe lors
du départ d'un enseignant. Ce périmètre ajoute du développement, du support
et un parcours d'adoption à plusieurs adultes ; son utilité doit être distinguée
du seul rangement des anciens livres.

**Compatibilité avec les décisions existantes :** un espace partagé entre
enseignants peut contenir des projets ayant chacun un enseignant responsable.
Il n'impose pas la collaboration de plusieurs enseignants sur le même projet,
qui n'est pas retenue pour la première livraison. L'accès à une histoire ne
remplace pas les attributions par chapitre ni les limites de lecture de F06.

**Critère d'acceptation sur l'organisation confirmée :**

- **F01-AC05 — Plusieurs années et histoires :** étant donné un enseignant
  ayant une classe 2026–2027 avec deux histoires, lorsqu'il prépare une classe
  2027–2028, alors il retrouve ces projets depuis son même compte et la
  nouvelle classe n'hérite pas de leurs attributions de travail.

**Décision confirmée — réutiliser un profil, renouveler l'inscription :** distinguer
le profil de l'élève, son inscription dans une classe annuelle et ses permissions
dans chaque histoire. L'enseignant peut sélectionner des élèves déjà connus
pour les inscrire dans la nouvelle classe, et créer seulement les nouveaux
profils. Alice présente deux années de suite conserve un seul profil,
avec deux inscriptions successives ; les anciens textes restent attribués
à leur auteur sans recopier les permissions dans la nouvelle histoire.
Le code personnel est conservé lors de la réinscription, sauf modification
explicite selon F06.4 ; l'accès de classe change avec la classe. Le code ne
définit pas l'identité.
Deux élèves portant le même nom ne sont jamais fusionnés automatiquement.

Cette réutilisation est retenue dans l'espace d'un même enseignant. Un profil
partagé entre collègues ou écoles demanderait une gestion des transferts qui
n'est pas retenue implicitement. La création d'une nouvelle classe ne doit pas
être confondue avec la fin de l'ancienne : la fin d'une année et le départ
d'un élève sont décidés le 6 octobre 2026, plus bas ; la durée de
conservation est réglée le 20 octobre 2026 en F14 (« Supprimer pour de bon »,
« Compte inactif »).

**Critères d'acceptation :**

- **F01-AC06 — Réinscription sans doublon :** étant donné Alice déjà inscrite
  dans une ancienne classe, lorsque l'enseignant sélectionne son profil pour
  l'inscrire dans sa nouvelle classe, alors un seul profil subsiste avec ses
  inscriptions successives, sans transfert implicite des permissions de récit.
- **F01-AC07 — Homonymes :** étant donné deux élèves différents de même nom,
  lorsque l'enseignant crée le second profil, alors le système ne le fusionne
  pas automatiquement avec le premier et conserve leurs travaux distincts.

**Décision confirmée — inscription initiale en lot :** depuis la classe
annuelle, l'enseignant sélectionne les profils déjà connus à réinscrire,
puis écrit les nouveaux élèves, un par ligne, le prénom et le nom dans deux
cases ; il peut aussi coller une liste, qui remplit ces lignes (forme
révisée le 9 octobre 2026, voir plus bas). Il vérifie
une liste récapitulative et corrige les erreurs avant confirmation. Les
homonymes sont signalés sans fusion automatique. L'ajout individuel reste
possible. La première livraison n'inclut pas d'import complexe avec
correspondance de colonnes ni de synchronisation avec un annuaire.

La confirmation crée les inscriptions dans la classe choisie et seulement
les nouveaux profils nécessaires. Cette opération n'attribue aucun
chapitre et ne reprend pas les anciennes permissions. Les règles de
conservation du code personnel restent celles ci-dessus ; une réinscription
ne le renouvelle pas automatiquement. Ce parcours concerne uniquement le
mode classe, pour les récits classiques comme à choix ; un projet personnel
ne demande aucune inscription d'élève.

**Critères d'acceptation :**

- **F01-AC10 — Constitution d'une classe de 25 élèves :** étant donné
  15 profils déjà connus et 10 nouveaux élèves, lorsque l'enseignant
  sélectionne les 15 profils, colle les 10 nouveaux noms puis confirme
  le récapitulatif, alors la classe comporte 25 inscriptions, seuls
  10 profils sont créés et aucune attribution de récit n'est ajoutée.
- **F01-AC11 — Correction avant confirmation :** étant donné un nom mal
  saisi dans la liste préparée, lorsque l'enseignant le corrige avant de
  confirmer, alors le nouveau profil porte le nom corrigé et aucun profil
  supplémentaire ne provient de la saisie abandonnée. Quitter sans confirmer
  ne crée pas les inscriptions présentées dans ce récapitulatif.
- **F01-AC12 — Homonyme repéré dans le lot :** étant donné un profil déjà
  connu portant le même nom qu'une nouvelle ligne, lorsque l'enseignant
  vérifie le récapitulatif, alors cette correspondance est signalée et il
  peut vérifier s'il s'agit du profil à réutiliser ou d'un autre élève ;
  le système ne décide pas d'une fusion sur le seul nom.
- **F01-AC33 — Prénom et nom en deux cases :** étant donné l'enseignant
  qui écrit « Jean Marie » dans la case du prénom et « de la Batellerie »
  dans celle du nom, lorsqu'il confirme le récapitulatif, alors l'élève est
  inscrit avec ce prénom et ce nom ; une ligne qui n'a qu'un nom est
  signalée avant le récapitulatif.
- **F01-AC34 — Liste collée :** étant donné une liste de quatre lignes
  collée dans la première ligne, dont « Jean Marie de la Batellerie »,
  lorsque l'enseignant regarde les cases, alors chaque ligne non vide a
  rempli une ligne, « Jean » dans le prénom et le reste dans le nom, et il
  corrige ces deux cases avant de continuer ; collée depuis un tableur, une
  ligne met sa première colonne dans le prénom et la suivante dans le nom.

**Décisions confirmées le 6 octobre 2026 — la classe, son année et ses
élèves :**

- **Une classe, c'est un nom et une année scolaire** (« CM1-CM2 »,
  « 2026-2027 »). Elle est **en cours** tant que l'enseignant n'a pas
  terminé son année. Les « classes en cours » de
  [F12.3](#f123--lecture-des-anciens-livres-par-les-autres-classes) sont
  celles-là.
- **« Terminer l'année » est un geste de l'enseignant, qui se défait.**
  L'accès de classe de F06.4 ne s'ouvre plus sur les postes, et la classe se
  range sous « Années passées ». Rien n'est supprimé : les projets, les
  textes, les profils, les codes et les attributions restent, et
  l'enseignant garde tout son accès, livre et partage compris. Une classe
  dont l'année est terminée ne reçoit ni élève ni projet nouveau.
  « Rouvrir la classe » rend l'accès, avec les mêmes informations de
  connexion et les mêmes codes. **Révisé le 25 octobre 2026
  ([F15](#f15--bibliothèque-publique-des-livres), F15-AC16) :** l'accès de
  classe reste ouvert pour « Lire », et lui seul, jusqu'à ce que
  l'enseignant supprime la classe ; les élèves lisent ainsi chez eux les
  livres partagés « À mes classes », le lien de lecture seul n'existant
  plus.
- **Jamais d'office.** L'application propose de terminer l'année quand
  l'enseignant crée une classe pour une année suivante ; elle ne le fait pas
  seule, ni à une date. Alternatives écartées : la bascule automatique en
  fin d'année scolaire, qui tombe mal (pays d'usage non fixé, livre fini
  pendant l'été) ; aucun terme, qui laissait valables les anciens accès.
- **Prénom obligatoire, nom facultatif, dans deux cases.** Décidé le
  9 octobre 2026, après l'essai de l'étape 1 : chaque ligne de la saisie en
  lot a une case pour le prénom et une pour le nom, et une ligne vide
  s'ajoute d'elle-même. Un prénom composé (« Jean Marie ») et un nom à
  particule (« de la Batellerie ») s'écrivent ainsi sans ambiguïté. Une
  liste collée remplit les lignes à partir de celle où l'on colle : chaque
  ligne est coupée au premier espace, ou aux colonnes si elle vient d'un
  tableur (la première pour le prénom), et l'enseignant corrige dans les
  cases ce qui est mal tombé. Une ligne qui a un nom sans prénom est
  montrée et rien ne passe. Le récapitulatif laisse encore corriger une
  ligne. Cette forme remplace la règle du 6 octobre, « une ligne de texte,
  "Prénom" ou "Prénom Nom" », qui coupait mal ces prénoms et ces noms.
  Alternative écartée : garder la zone de texte avec un séparateur entre le
  prénom et le nom, plus rapide à faire mais moins claire. Les élèves ne
  voient que des prénoms. Lorsque deux
  élèves d'une même classe portent le même prénom, l'initiale du nom
  s'ajoute pour eux (« Lucas B. », « Lucas M. ») ; si elle manque, la
  classe la demande. Le nom sert à l'enseignant, notamment pour reconnaître
  un profil d'une année à l'autre ; le livre garde les prénoms seuls de
  [F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture).
- **« Retirer de la classe » met fin à l'inscription.** L'élève ne figure
  plus dans le choix des prénoms et perd ses chapitres dans les projets de
  cette classe. Ses textes restent, à son prénom ; ses scènes en cours ou à
  reprendre redeviennent « En cours », « Pas encore prise », et sa scène « À
  valider » lui reste jusqu'à la décision de l'enseignant, selon la
  précision du 7 octobre 2026 plus bas. Son profil reste connu : on
  le réinscrit avec le même code. Un élève inscrit par erreur, qui n'a rien
  écrit ni remis, disparaît complètement. L'alternative écartée gardait ses
  scènes à son prénom, à redonner une à une.

- **F01-AC18 — Terminer l'année :** étant donné la classe « CM1-CM2 »
  2025-2026, deux projets et vingt-cinq élèves, lorsque l'enseignant choisit
  « Terminer l'année », alors la classe passe sous « Années passées », ses
  informations de connexion n'ouvrent plus que « Lire » (révisé le
  25 octobre 2026, F15-AC16), et l'enseignant
  ouvre toujours ses deux projets, leurs textes et leur livre.
- **F01-AC19 — Rouvrir :** étant donné cette classe dont l'année est
  terminée, lorsque l'enseignant choisit « Rouvrir la classe », alors elle
  revient parmi les classes en cours, et Alice entre avec les mêmes
  informations de classe et le même code, dans les mêmes chapitres.
- **F01-AC20 — Proposé, jamais d'office :** étant donné une classe
  2025-2026 en cours, lorsque l'enseignant crée une classe 2026-2027, alors
  l'application lui propose de terminer l'année de la première ; s'il ne
  répond pas, les deux classes restent en cours.
- **F01-AC21 — Deux fois le même prénom :** étant donné « Lucas Bernard »
  déjà inscrit et une nouvelle ligne « Lucas Morel », lorsque l'enseignant
  confirme le récapitulatif, alors les élèves lisent « Lucas B. » et
  « Lucas M. » au choix des prénoms ; avec une ligne « Lucas » sans nom, le
  récapitulatif demande son nom ou son initiale avant de confirmer.
- **F01-AC22 — Retirer un élève qui a écrit :** étant donné Bilal, attribué
  à « La lisière », avec S016 validée et S017 à reprendre, lorsque
  l'enseignant le retire de la classe, alors Bilal n'est plus au choix des
  prénoms ni dans « La lisière », S016 garde son texte et son prénom, S017
  garde son texte et devient « En cours », « Pas encore prise », et son profil peut être
  réinscrit avec le même code.
- **F01-AC23 — Retirer un élève inscrit par erreur :** étant donné un élève
  inscrit ce matin, sans texte ni remise, lorsque l'enseignant le retire de
  la classe, alors son profil n'est plus proposé parmi les profils connus.

**Décisions confirmées le 7 octobre 2026**, d'abord proposées par la
maquette :

- **Scènes d'un élève retiré.** Sa scène « À valider » reste à valider, à
  son prénom, jusqu'à la décision de l'enseignant : validée, elle garde son
  prénom comme repère ; renvoyée, elle devient « En cours », sans élève. Sa
  scène « À reprendre » redevient « En cours », sans élève ; la remarque
  reste lisible avec la remise. Les scènes « Validé » et « Prête » ne
  changent pas.
- **Classe dont l'année est terminée : en lecture.** Elle se consulte sans
  se modifier — ni élève inscrit ou retiré, ni code, ni horaires. Pour y
  changer quelque chose, l'enseignant la rouvre. **Précisé par le porteur le
  27 novembre 2026,** puisque ses élèves gardent « Lire » (F15-AC16) : son
  identifiant, son mot de passe et les codes des élèves s'y relisent, la
  fiche d'un élève montre son code, et l'affiche et les étiquettes
  s'impriment encore ; changer le mot de passe ou un code reste fermé.

- **F01-AC25 — Scènes d'un élève retiré :** étant donné Bilal, avec S016 à
  valider et S017 à reprendre, lorsque l'enseignant le retire de la classe,
  alors S016 reste « À valider » à son prénom et S017 devient « En cours »,
  « Pas encore prise », avec son texte ; lorsque l'enseignant valide S016,
  alors elle porte « Validé » et garde le prénom de Bilal.
- **F01-AC26 — Année terminée, classe en lecture :** étant donné une classe
  dont l'année est terminée, lorsque l'enseignant l'ouvre, alors il lit ses
  élèves et ses projets, son identifiant, son mot de passe et les codes, et
  imprime les étiquettes et l'affiche, sans commande pour inscrire, retirer,
  changer un code, changer le mot de passe ou régler les horaires ;
  « Rouvrir la classe » les lui rend (révisé le 27 novembre 2026).

**Précisions proposées par la maquette, sans retour du porteur :** le
retrait d'un élève qui a écrit demande une confirmation qui dit ces effets,
celui d'un élève qui n'a rien écrit se fait d'un geste, avec « Annuler » ;
l'année scolaire est proposée d'après la date et se corrige ; une classe
sans élève ni projet se supprime, les autres se terminent.

**Questions ouvertes :** l'élève qui change de classe en cours d'année chez le
même enseignant. Les postes où la classe est ouverte au moment où l'année se
termine ou un élève est retiré sont réglés le 8 octobre 2026 en
[F06.4](#f064--classe-de-référence-et-postes-partagés).

**Décision confirmée le 2 octobre 2026 — nom affiché aux élèves :**
l'enseignant choisit dans son compte le nom sous lequel les élèves le voient
(« Mme Laurent », « M. Dupont », « Julie »). Les textes adressés aux élèves
emploient ce nom ; tant qu'il n'est pas renseigné, ils disent « ton
enseignant(e) ». Aucun texte ne dit « ta maîtresse » ni « ton maître » :
l'adulte peut être un homme, et le second degré n'emploie pas ces mots.

- **F01-AC13 — Nom affiché :** étant donné un enseignant ayant choisi
  « M. Dupont », lorsqu'Alice lit le repère d'un paragraphe protégé, alors il
  indique « Préparé par M. Dupont » ; pour un enseignant sans nom affiché, il
  indique « Préparé par ton enseignant(e) ».

**Approfondissements différés :** distinction des homonymes parmi les
profils connus d'années différentes (dans une classe, elle est décidée
ci-dessus), reprise après échec partiel et prévention des inscriptions
répétées lors d'une nouvelle tentative ; distribution et récupération des
accès en F06.4.

Le besoin de lecture des anciens livres par d'autres classes est traité en
F12.3 ; il ne donne aucun droit de rédaction sur les anciens projets.

## F02 — Préparer le récit et les décisions communes

**Objectif confirmé :** aider l'adulte à démarrer le projet et à faire avancer
les décisions en classe, notamment sur l'univers, les personnages, l'enjeu,
les grandes étapes et les premières bifurcations. Le porteur considère cet
accompagnement comme important pour prévenir l'abandon des projets.

**Décision du 17 octobre 2026, entretien de l'étape 8 — la Préparation en
étapes :** le porteur juge la page « très complexe, trop remplie, pas assez
guidée, décourageante » et demande une autre organisation. Recommandations
acceptées :

- **Un parcours en étapes, comme le Livre,** qui fond ensemble le carnet et
  l'atelier projeté : Univers, Personnages, Enjeu, Grandes étapes, puis deux
  étapes facultatives, « Les choix » (récit à choix seulement : formule de
  renvoi, phrases de choix, marque de fin) et « Le jeu » (objets, formules,
  feuille d'aventure, dé, règles). Un écran par étape ; une étape de l'histoire
  est cochée quand « Nous retenons » n'est pas vide ; rien n'est bloqué, la
  préparation pouvant s'abréger ; la page s'ouvre sur la première étape sans
  texte retenu.
- **Une étape de l'histoire** montre sa question, puis trois listes : les
  questions pour la classe (« pour vous » en mode personnel), qui partent des
  relances du guidage et s'allongent ; les idées, avec leurs états (retenue, à
  discuter, écartée) ; « Nous retenons », champ écrit directement.
- **« Projeter »** montre le même écran en grand, sans la barre de
  l'application ; l'atelier séparé disparaît. Pas de projection en mode
  personnel, comme avant.
- **Grandes étapes ne montre que les parties,** proposition du porteur : leur
  titre, leur image, leur nombre de chapitres, qui mène à « Parties et
  chapitres », où les chapitres se créent et se règlent. Ajouter une partie lui
  donne son premier chapitre, comme avant (F03.1) ; le plan reste commun aux
  deux vues (F02-AC08 à AC10).
- **L'écran d'aide de la Préparation** dit, quand les aides IA sont proposées,
  que ce carnet donne leur contexte aux aides de la suite (consignes, idées de
  choix, corrections) : plus il est précis, mieux elles tiennent compte de
  l'histoire.

Les décisions qui suivent, rédigées pour le carnet en rubriques et l'atelier,
restent valables quant au fond ; leur disposition à l'écran est remplacée par
celle-ci. Écrans : [design](design.md), construits au lot 5 de l'étape 8
(18 octobre 2026) ; les précisions prises en construisant ont reçu la
confirmation du porteur ([plan](plan.md#étape-8--aides-ia)), donnée le
18 octobre 2026. **Décidé par le porteur le 18 octobre 2026,** sur
recommandation : « Reprendre les idées retenues », lien sans IA sous « Nous
retenons », qui ajoute au texte les idées retenues qu'il ne contient pas, une
par ligne, avec « Annuler ».

**Décisions confirmées :**

- Proposer une préparation guidée avec des repères et des exemples. Une
  préparation déjà effectuée peut permettre d'abréger ce parcours, selon le brief.
- Présenter un carnet en quatre rubriques souples : univers, personnages,
  enjeu et grandes étapes du récit. Le texte libre, accompagné de questions
  ou d'exemples de guidage, permet de consigner une préparation déjà faite
  oralement ou sur papier. L'adulte peut compléter seulement les rubriques
  utiles puis passer à l'organisation du récit ; aucune fiche détaillée de personnage
  ou de lieu n'est obligatoire. Les grandes étapes présentent le plan commun
  selon les règles ci-dessous.
- **Ajout du 2 octobre 2026 :** une rubrique facultative réunit les objets de
  l'histoire et les formules d'action, selon
  [F04.2](#f042--objets-de-lhistoire). Elle s'ajoute aux quatre rubriques sans
  en changer les règles.
- **Ajouts du 3 octobre 2026 :** dans un récit à choix, cette rubrique
  reçoit aussi la feuille d'aventure, le dé et les règles du jeu, et une
  rubrique « Phrases de choix » réunit la formule de renvoi, ses
  constructions et la marque de fin, selon
  [F11.6](#f116--trois-temps-pour-préparer-le-livre). Ces réglages servent
  dès l'écriture et ne se trouvent plus dans la destination Livre.
- Conserver dans l'application les informations et décisions de préparation,
  utiles à la rédaction et au contexte des aides IA que l'adulte choisit
  d'utiliser. L'IA reste facultative selon F13.
- Expliquer dès le début de la préparation l'utilité de ces informations
  pour la cohérence du récit et pour contextualiser l'aide IA, si l'adulte
  choisit et peut utiliser celle-ci.
- Recueillir les informations progressivement, puis demander les compléments
  utiles au moment d'une aide qui en a besoin. Ne pas imposer de compléter
  toute la préparation avant une aide ponctuelle. Une correction orthographique
  et une aide à construire la trame ne nécessitent pas le même contexte ;
  les informations nécessaires à chaque action restent à détailler.
- La préparation est unique, que l'enseignant la renseigne seul ou pendant
  une discussion collective. Sa page est accessible uniquement à l'enseignant
  en mode classe ; il peut choisir de la projeter. Participer à l'atelier
  ne donne pas aux profils élèves un accès individuel à cette page.
  Il n'existe pas de deuxième version de la préparation à publier ou synchroniser.
- La partie est une enveloppe titrée regroupant les chapitres, avec
  son image de repérage selon F10.1 ; elle ne porte pas de résumé narratif.
  Depuis le 19 novembre 2026, elle reçoit une description facultative et
  courte de l'endroit, de l'ambiance et de ce qu'on y trouve
  ([F02.1](#f021--fiche-de-lhistoire-à-imprimer)), qui n'est pas un résumé :
  ce qui s'y passe reste au chapitre.
  Le résumé et le déroulement préparé se situent au niveau du chapitre.
  L'enseignant peut les approfondir depuis la page des parties et chapitres, sur les
  mêmes éléments que dans la préparation. Le résumé est consultable par les
  élèves attribués selon les règles ci-dessous ; les contenus non attribués
  restent protégés selon F06.
- Pour la première livraison, l'enseignant est seul à saisir et modifier
  la préparation. Les élèves participent aux échanges en classe ; aucun
  profil de participation ne leur donne accès à la page de préparation.
- Le guidage de la préparation soutient ces échanges. La première livraison
  ne comporte pas d'outil dédié de collecte numérique d'idées ou de vote :
  la classe peut échanger et décider oralement, au tableau ou sur papier.
  Les propositions des élèves concernant leurs scènes et chapitres restent
  prévues en F06 et F07.

**Parcours de préparation collective :** l'enseignant s'appuie sur les
repères et exemples de l'application pour guider la discussion ; la classe
retient des éléments du récit, puis l'enseignant les consigne dans la
préparation du projet. Ce travail n'exige pas que les élèves
se connectent chacun à l'application. Les décisions peuvent être complétées
progressivement selon les règles ci-dessus.

**Critères d'acceptation sur les éléments confirmés :**

- **F02-AC01 — Préparation conservée :** étant donné une classe ayant retenu
  un héros et un enjeu, lorsque l'enseignant consigne ces décisions dans la
  préparation du projet puis y revient lors de la rédaction, alors il les
  retrouve sans devoir les ressaisir. Leur usage par l'IA reste soumis au
  contexte pertinent et autorisé pour l'action demandée.
- **F02-AC02 — Utilité expliquée dès la préparation :** étant donné un adulte
  commençant la préparation, lorsqu'il découvre les informations à renseigner,
  alors leur intérêt pour le récit et pour les aides IA facultatives lui est
  expliqué avant sa première demande d'aide IA.
- **F02-AC03 — Contexte progressif :** étant donné une indication de consigne
  suffisante pour l'aide demandée, lorsque l'enseignant sollicite sa formulation,
  alors l'application n'exige pas de compléter les autres rubriques de
  préparation sans rapport avec cette demande. Si des informations utiles
  manquent pour une autre aide, elle peut les lui demander à ce moment-là.
- **F02-AC04 — Page de préparation réservée à l'enseignant :** étant donné
  une préparation projetée pendant l'atelier, lorsqu'Alice se connecte ensuite
  avec son profil élève et tente d'ouvrir cette page, y compris par un lien
  direct, alors son accès est refusé sans exposer le contenu de la préparation.
  L'enseignant retrouve les mêmes données depuis son espace.
- **F02-AC05 — Préparation collective sans connexion de chaque élève :** étant
  donné une classe de 25 élèves ayant choisi son héros oralement et seul
  l'enseignant connecté, lorsqu'il consigne ce choix, alors la préparation
  est enregistrée sans exiger de vote numérique ni d'identification des élèves.
- **F02-AC06 — Profil d'organisation sans accès à la préparation :** étant
  donné un élève ayant le profil « écriture et organisation », lorsqu'il
  tente de lire ou de modifier une rubrique de préparation, alors ces actions
  sont refusées ; ses droits dans le chapitre attribué restent inchangés.
- **F02-AC07 — Carnet renseigné partiellement :** étant donné une préparation
  papier avec un héros et un enjeu, lorsque l'enseignant consigne ces éléments
  dans les rubriques personnages et enjeu puis passe à l'organisation du récit, alors
  leur conservation et la suite du travail ne sont pas bloquées par les
  rubriques univers et grandes étapes encore vides ni par l'absence de fiches
  individuelles détaillées.

**Décision confirmée le 10 octobre 2026 — textes du guidage :** arbitré
avant l'étape 2 du [plan](plan.md#étape-2--préparer-et-organiser-le-récit).

- **Un onglet par héros, décidé le 18 octobre 2026** (F10.2, à construire) :
  l'étape « Personnages » donne à chaque héros ses questions, ses idées et son
  « Nous retenons », les autres personnages en liste simple.
- **Relance ajoutée le 18 octobre 2026,** décision du porteur : à l'étape
  « Personnages », « Un seul héros, ou plusieurs au choix du lecteur ? »
  (F10.2, plusieurs héros), construite avec les cartes des personnages (lot 7
  de l'étape 8), en récit à choix seulement : en récit classique, le lecteur ne
  choisit pas son héros.
- **Une question et des relances par rubrique.** Chaque rubrique porte une
  question principale et deux ou trois relances. Les textes de départ sont
  ceux de la maquette de synthèse ; le porteur, qui mène cet atelier depuis
  quatre ans, les corrige à l'essai comme des retouches d'écran, sans nouvel
  entretien. Leur texte en vigueur est dans le [design](design.md).
- **Un exemple par rubrique,** replié derrière « Voir un exemple », tiré
  d'une même histoire inventée ; rien d'autre n'est à lire.
- **Récit classique.** La rubrique « Grandes étapes » demande ce qui se
  passe du début à la fin, et non par quels lieux passe l'aventure. Les
  rubriques du jeu et des phrases de choix n'y figurent pas (F04.2, F11.6).
- **Mode personnel.** Les questions s'adressent à l'auteur (« votre
  histoire »), la synthèse se lit « Je retiens… », et il n'y a pas d'atelier
  projeté : le carnet seul.
- **Aides IA.** « M'aider à développer » et « Idées de parties » ne sont pas
  à l'écran tant que F13 n'est pas construit (étape 8 du plan) ; aucun
  bouton inactif ne les annonce. L'explication d'ouverture de F02-AC02 ne
  parle de l'aide IA qu'à partir de ce moment. Depuis le lot 5 de l'étape 8
  (18 octobre 2026), les boutons doubles de F13.4 remplacent « M'aider à
  développer », et l'écran d'aide parle de l'IA quand les aides sont proposées.
- **Écran d'aide à l'ouverture (demande du porteur, 10 octobre 2026).** La
  Préparation s'ouvre la première fois sur un écran d'aide, comme « Parties
  et chapitres », le Suivi et le Livre, avec « Commencer », « Ne plus
  afficher » et un bouton « Aide ». Le carnet peut impressionner : l'aide dit
  d'abord que rien n'y est obligatoire et qu'on commence à écrire sans
  l'avoir rempli. Son texte est dans le [design](design.md).

- **F02-AC18 — Guidage et exemple :** étant donné la rubrique
  « Personnages » vide, lorsque l'enseignant l'ouvre, alors il lit sa
  question et ses relances, et « Voir un exemple » montre un exemple sans
  rien écrire dans la rubrique.
- **F02-AC19 — Préparation d'un projet personnel :** étant donné un projet
  personnel, lorsque l'auteur ouvre la Préparation, alors le carnet lui
  parle de son histoire, la synthèse se lit « Je retiens… » et aucune
  commande ne propose de projeter.
- **F02-AC20 — Préparation d'un récit classique :** étant donné un projet de
  classe en récit classique, lorsque l'enseignant ouvre la Préparation,
  alors « Grandes étapes » demande ce qui se passe du début à la fin, et le
  carnet ne montre ni feuille d'aventure, ni dé, ni règles du jeu, ni
  phrases de choix.

**Approfondissements différés :** champs détaillés, informations requises
pour chaque aide et sélection du contexte transmis ; protection
des détails locaux selon les attributions de F06.
En mode personnel, la préparation concerne l'auteur adulte ; en récit classique,
les bifurcations ne sont pas un élément de préparation nécessaire.

**Décision confirmée — un plan commun aux deux vues :** la rubrique des
grandes étapes et la page des parties et chapitres présentent les mêmes parties et
chapitres. Il n'existe plus d'étape narrative indépendante à recopier ou
à synchroniser avec une partie. Ajouter, renommer ou modifier un élément
par une commande autorisée dans une vue se retrouve dans l'autre ; une
suppression effectuée selon les règles applicables concerne le même élément.
Cette décision remplace le passage d'une liste d'étapes indépendante aux
parties et l'édition séparée de cette liste après création.

Les rubriques univers, personnages et enjeu restent des informations au
niveau du projet ; elles ne sont pas dupliquées dans chaque partie. La
présentation guidée aide à élaborer le plan ; la page des parties et chapitres aide à
naviguer et à poursuivre sa préparation. Les titres des parties et
chapitres et les résumés de chapitres peuvent être travaillés
avec l'aide IA facultative, dont les suggestions
restent distinctes des éléments retenus.

**Conséquence de parcours :** ajouter une partie retenue depuis la préparation
crée cette partie et son premier chapitre vide selon F03.1, sans scène,
choix ni élève attribué. Passer ensuite à la page des parties et chapitres est un changement
de vue, sans deuxième action de création. La génération d'idées seule ne
crée aucun élément. Dans le récit à choix, le rangement du plan ne détermine
pas les destinations des choix. Le même plan est utilisé dans les quatre modes.

**Critères d'acceptation :**

- **F02-AC08 — Ajout dans le plan commun :** étant donné un projet en cours
  de préparation, lorsque l'adulte ajoute deux parties retenues dans la vue
  guidée, alors la page des parties et chapitres présente ces mêmes deux parties,
  chacune avec son premier chapitre vide, sans scène, choix ni attribution.
- **F02-AC09 — Modification dans les deux vues :** étant donné « La forêt »
  dans le plan, lorsque l'adulte renomme cette partie « La forêt endormie » depuis la
  page des parties et chapitres, alors la préparation présente ce titre pour la même
  partie. Un renommage depuis la préparation a le même effet réciproque.
- **F02-AC10 — Changement de vue sans duplication :** étant donné un plan
  contenant trois parties, lorsque l'adulte passe plusieurs fois de la
  préparation à la page des parties et chapitres, alors ces trois parties ne sont
  ni recréées ni dupliquées.

- **F02-AC14 — Résumé au même endroit dans les deux vues :** étant donné
  un résumé saisi pour « La lisière », lorsque l'enseignant le développe depuis
  la page des parties et chapitres puis revient au plan de préparation, alors il retrouve
  ce texte pour le même chapitre. Aucun résumé parallèle de la partie
  « La forêt » n'est à maintenir.

**Décision confirmée — résumé de chapitre :** un texte facultatif
consigne l'intention et le déroulement prévu du passage. Il sert surtout à
contextualiser l'aide IA demandée par l'adulte. Il reste consultable par les
élèves attribués au chapitre, sans deuxième version privée/publique ni
réglage de confidentialité par résumé. L'adulte le modifie ; une modification
retenue devient visible aux élèves concernés sans publication supplémentaire.
Le porteur indique que les élèves connaissent déjà les grandes lignes : le
résumé n'est pas une étape de lecture obligatoire avant leur rédaction.
Les consignes des scènes précisent le travail demandé ; le résumé ne les
remplace pas automatiquement. Son absence ne bloque ni l'attribution ni
l'écriture. Les règles de contexte progressif et pertinent s'appliquent à
l'IA ; ce résumé n'est pas exigé pour toute aide et ne garantit pas sa qualité.

- **F02-AC15 — Résumé selon l'attribution :** étant donné Alice attribuée
  à « La lisière » et Bilal non attribué, lorsque l'enseignant enregistre un
  résumé ou sa modification, alors Alice peut consulter le texte retenu
  dans son espace de travail sans accéder à la page de préparation ; Bilal
  ne peut pas le lire, y compris en ouvrant directement le détail. Les deux
  conservent la visibilité des titres et images de cartes prévue en F03.1.
- **F02-AC16 — Résumé facultatif :** étant donné un chapitre sans résumé
  et une scène à rédiger, lorsque l'enseignant l'attribue à Alice et qu'elle
  ouvre cette scène, alors elle peut écrire sans remplir ni valider un résumé.
  La présence d'un résumé n'impose pas non plus d'en confirmer la lecture.

Les protections de retrait du plan sont définies en F03.1 et s'appliquent
aux deux vues ; le plan unique ne donne aucun droit de suppression aux élèves.

**Approfondissements différés :** ordre initial et insertion des nouveaux
éléments, modalités de l'ajout en lot depuis l'IA confirmé en F13.5,
reprise après échec partiel et présentation
des propositions non retenues. Il n'y a plus de correspondance étape/partie
ni d'état « déjà converti » à gérer.

**Décision confirmée — atelier de préparation projeté :** présenter les
quatre rubriques sous forme d'étapes adaptées à la projection et à la discussion
en classe, avec des aides à la réflexion et l'aide IA facultative. Le porteur
menait jusqu'ici cette phase en dehors de l'application ; son efficacité en
séance reste à éprouver. Cette vue utilise les mêmes informations que le
carnet, sans document de présentation séparé à synchroniser.

Chaque étape présente une question principale, des relances facultatives,
les pistes discutées et une synthèse « Nous retenons… » saisie par
l'enseignant. La progression est conseillée : revenir au carnet, sauter une
étape, interrompre ou reprendre l'atelier reste possible. Aucune collecte
numérique des réponses des élèves ni vote intégré n'est ajouté.

**Projection confirmée :** concevoir d'abord pour un écran dupliqué ; les
échanges IA peuvent être visibles et discutés avec la classe, sans relecture
privée obligatoire. La préparation reste accessible depuis le seul espace
enseignant ; la projection est un partage visuel choisi, sans ouverture de
la page ni de l'historique IA aux profils élèves. Les suggestions restent des pistes jusqu'à leur application par
l'enseignant selon F13.4. Les modalités précises du contexte IA utilisable
pendant l'atelier restent à arbitrer.

**Critères d'acceptation :**

- **F02-AC11 — Même préparation dans les deux vues :** étant donné une
  décision consignée par l'enseignant pendant l'atelier, lorsqu'il revient
  au carnet, alors il retrouve cette décision sans transfert ni ressaisie.
- **F02-AC12 — Discussion sans identification des élèves :** étant donné
  l'enseignant connecté et son écran dupliqué devant la classe, lorsqu'il
  affiche une étape et sollicite une aide IA, alors les élèves peuvent
  participer oralement et voir l'échange sans compte ni vote numérique.
- **F02-AC13 — Progression souple :** étant donné un atelier interrompu
  après les personnages, lorsque l'enseignant reprend le projet, alors les
  éléments retenus subsistent et il peut ouvrir une autre rubrique sans
  achever obligatoirement les rubriques précédentes.

**Décision confirmée le 30 septembre 2026 — pistes discutées :** pendant
l'atelier, l'enseignant peut noter les pistes évoquées par la classe et leur
statut (retenue, écartée ou à discuter). Les pistes écartées restent
conservées dans la rubrique correspondante du carnet, repliées, pour y
revenir plus tard ; elles ne font pas partie de la synthèse « Nous retenons… »
et ne servent pas de décision de la classe. Cette consignation reste une
saisie de l'enseignant, sans collecte numérique ni vote.

- **F02-AC17 — Piste écartée conservée :** étant donné « Des jumeaux
  inséparables » noté puis écarté pendant l'étape Personnages, lorsque
  l'enseignant rouvre le carnet, alors cette piste est retrouvée parmi les
  pistes écartées de la rubrique, sans figurer dans le texte retenu.

**Arbitrages nécessaires :** contexte IA précis et sortie de la vue projetée ;
durée de conservation des pistes écartées. Il n'y a pas de version
publique de la préparation à maintenir. Les étapes du guidage sont distinctes des
parties et chapitres du plan narratif.

### F02.1 — Fiche de l'histoire à imprimer

**Décidé par le porteur le 18 novembre 2026, sur recommandation acceptée en
entier (« 1 oui, 2 oui, 3 impression seule ») ; construction autorisée le
même jour. Révisé par lui le 19 novembre 2026 (« 1 oui, 2 oui, 3 oui ») :**
la liste « Lieux » de l'Univers est retirée, une description facultative de
la partie la remplace, et les règles du jeu sortent de la fiche. Le guide
demande une fiche de référence des personnages, des lieux et des objets, dont
chaque élève a un exemplaire et que l'enseignant tient à jour, pour éviter les
contradictions entre chapitres. Plutôt qu'une feuille papier à remplir
(écartée : saisie en double, exemplaires vite dépassés), l'application
compose cette fiche à partir de la Préparation, remplie et prête à imprimer.
Un élément validé en cours de route se saisit dans la Préparation, et une
nouvelle impression donne la fiche à jour.

- **Où :** dans la Préparation, une commande « Imprimer la fiche de
  l'histoire », à toutes les étapes, pour l'adulte seul. Elle ouvre la fiche
  composée, avec « Imprimer ». Les élèves n'y ont pas accès, ni à l'écran ni
  autrement (F02-AC04 inchangé) : décidé par le porteur, l'impression seule
  pour cette livraison, sans version à l'écran pour l'élève.
- **Ce qu'elle reprend, dans cet ordre, sur un A4 recto verso au plus :**
  - le titre du projet ;
  - l'univers et l'enjeu : leur « Nous retenons » ;
  - les héros : nom, autres noms, portrait s'il existe, et leur description
    (le « Nous retenons » de l'onglet du héros) ;
  - les autres personnages : nom, autres noms, portrait s'il existe,
    description ;
  - « Les parties de l'aventure » : toutes les parties, dans l'ordre du
    livre, chacune avec son image de repérage en vignette (environ 2,5 cm),
    son titre et sa description si elle en a une (ci-dessous) ; pas les
    chapitres (décidé par le porteur le 19 novembre 2026, « ok fais-le ») ;
  - les objets de l'histoire : nom, image s'il en a une, description ;
  - « Notre façon d'écrire » (réglages du projet), puis, dans un récit à
    choix, la feuille d'aventure du lecteur, si elle s'imprime dans le livre.
- **Ce qu'elle ne reprend pas :** les chapitres et le reste du plan, que
  « Mon chapitre » couvre, les questions et les idées de l'étape « Grandes
  étapes », les règles du jeu (« pas nécessaire », 19 novembre 2026), les questions, les
  idées et les pistes, les formules d'action, la fiche visuelle des images,
  les scènes.
- **Rien d'inventé :** une rubrique vide n'apparaît pas ; aucun texte n'est
  résumé ni réécrit, ni par l'application ni par l'IA. Pas d'IA, donc pas
  d'étoiles. Un texte long s'imprime entier ; si la fiche dépasse deux pages,
  un message le dit, sans rien couper.
- **Une Préparation vide :** la commande reste visible ; la fiche dit en une
  phrase qu'elle se remplit avec ce que la classe retient.
- **Mise en page :** celle des documents à imprimer du site (ressources) :
  A4, lisible en photocopie noir et blanc, prénoms et noms tels qu'ils sont
  saisis, l'orthographe fixée étant celle de la Préparation.
- **Modes :** en projet personnel, la même fiche (l'auteur peut la garder
  près de lui) ; en récit classique, sans feuille d'aventure (F02-AC20).
- **Rubriques à cocher, décidé par le porteur le 19 novembre 2026** (« Oui,
  comme ça ») : derrière un bouton « Réglages » sur l'écran de la fiche, comme
  sur la page des fiches de rédaction, une case par rubrique, jamais par
  élément (écarté : l'histoire est décidée avec la classe) : l'univers,
  l'enjeu, le héros, les autres personnages, les parties, les objets,
  « Notre façon d'écrire », la feuille d'aventure. Tout est coché par
  défaut ; la fiche suit à mesure qu'on coche, et le projet garde le choix
  pour la réimpression suivante. Une rubrique vide n'a pas de case, puisqu'elle
  n'apparaît pas. Toutes décochées, « Imprimer » s'éteint.

**Description d'une partie, décidée le 19 novembre 2026, à la place d'une
liste « Lieux » :** les parties sont le plus souvent des lieux, et une liste
à part ferait doublon. Chaque partie reçoit une description facultative et
courte (300 signes au plus) : l'endroit, l'ambiance, ce qu'on y trouve. Ce
n'est pas un résumé narratif : ce qui s'y passe reste au résumé du chapitre
(F02). Un lieu qui revient sans être une partie s'écrit dans le « Nous
retenons » de l'Univers.

- **Où elle s'écrit :** sous la carte de la partie, à l'étape « Grandes
  étapes » de la Préparation, et dans les réglages de la partie depuis
  « Parties et chapitres » ; c'est la même description.
- **Pour l'IA :** elle part avec toute aide demandée sur une scène d'un
  chapitre de cette partie (consigne, idées de choix, bloc de scènes,
  écriture d'une scène, description d'une image de scène), jamais en liste de
  toutes les parties.
- **Sur la fiche :** dans « Les parties de l'aventure », à la place des lieux ;
  une partie sans description y figure aussi, avec son titre et son image.
- Comme la Préparation, elle ne regarde que l'adulte : le poste d'un élève ne
  la lit pas.

**Critères d'acceptation :**

- **F02-AC21 — Fiche composée depuis la Préparation :** étant donné un
  projet de classe avec l'univers et l'enjeu retenus, le héros Lou avec son
  portrait, deux autres personnages, trois parties dont une sans
  description, et deux objets, lorsque l'enseignant choisit « Imprimer la
  fiche de l'histoire », alors la fiche montre ces éléments dans l'ordre de
  F02.1, remplis, les trois parties dans l'ordre du livre avec leur image,
  la partie sans description sous son seul titre, sans les chapitres, les
  idées, les formules ni les règles du jeu, et tient sur un A4 recto verso.
- **F02-AC22 — Fiche à jour :** étant donné une fiche déjà imprimée, lorsque
  l'enseignant écrit la description de la partie « Le marais » dans la
  Préparation puis rouvre la fiche, alors sa description y figure, sous son
  titre, à sa place dans l'ordre du livre, sans autre geste.
- **F02-AC23 — Rubriques vides et texte entier :** étant donné un projet sans
  objets ni partie et un héros à la description longue, lorsque
  l'enseignant ouvre la fiche, alors les rubriques des objets et des parties
  n'y figurent pas, la description s'imprime entière, et un message prévient
  si la fiche dépasse deux pages.
- **F02-AC24 — Fiche réservée à l'adulte :** étant donné Alice connectée avec
  son profil élève, lorsqu'elle ouvre l'adresse de la fiche, alors l'accès
  est refusé sans rien montrer de la Préparation ; son poste ne lit pas non
  plus la description d'une partie.
- **F02-AC25 — Description d'une partie :** étant donné les parties « Le
  port » et « Le lac », lorsque l'enseignant écrit la description du « Lac »
  sous sa carte à l'étape « Grandes étapes », alors il la retrouve dans les
  réglages de la partie depuis « Parties et chapitres », elle s'imprime sur
  la fiche, et une aide demandée sur une scène d'un chapitre du « Lac » la
  reçoit, quand une aide demandée sur une scène du « Port » ne la reçoit pas.
- **F02-AC26 — Récit classique :** étant donné un projet en récit classique,
  lorsque l'enseignant ouvre la fiche, alors elle ne montre pas de feuille
  d'aventure.
- **F02-AC27 — Rubriques à cocher :** étant donné une fiche où tout est coché,
  lorsque l'enseignant ouvre « Réglages » et décoche « Les objets » et
  « Notre façon d'écrire », alors ces deux rubriques sortent aussitôt de la
  fiche, les autres gardent leur ordre, et elles restent décochées quand il
  rouvre la fiche ; un élève ni un autre adulte ne lisent ni ne changent ce
  choix.

## F03 — Organiser le récit

### F03.1 — Histoire, parties, chapitres et scènes

**Objectif :** regrouper un ensemble narratif sans imposer un graphe trop
chargé ni un périmètre d'accès unique à tous ses participants.

**Décisions confirmées :**

- Structure fixe : histoire → parties → chapitres → scènes. Chaque
  partie appartient à une histoire, chaque chapitre à une partie et
  chaque scène à un chapitre. Aucun niveau imbriqué supplémentaire et
  aucune scène directement rattachée à la partie ou à l'histoire.
- Chaque partie comporte au moins un chapitre. Son premier
  chapitre vide est créé automatiquement, y compris lors de la création
  depuis la préparation de F02. Il ne comporte pas d'élèves attribués par défaut.
- Les attributions et profils s'appliquent uniquement aux chapitres
  selon F06. La partie regroupe ; elle ne donne pas de droits globaux
  supplémentaires et ne porte pas de résumé narratif selon F02 (sa
  description facultative dit l'endroit et l'ambiance, F02.1). Les images
  de repérage suivent F10.1 et les couleurs de chapitres suivent le design.
- L'ajout d'un deuxième chapitre ne transfère ni ne copie automatiquement
  les attributions du premier. Il ne change pas les droits existants et
  n'ouvre aucun nouvel accès aux élèves sans attribution explicite.
- Avec un seul chapitre, la navigation peut ouvrir directement son
  contenu. L'écran d'attribution rend néanmoins explicite l'unité attribuée,
  afin que l'ajout d'un deuxième chapitre ne change pas le sens des droits.
- Dans le récit à choix, une scène reste un passage adressable du livre,
  comparable à un paragraphe numéroté, et non une page.
- Le rangement et les chemins sont distincts : déplacer une scène ne change
  pas à lui seul les destinations des choix. Les effets sur les droits et
  le travail en cours doivent être précisés avant de permettre un déplacement.
- L'enseignant peut faire commencer un chapitre sans attendre tous les
  raccords ni la préparation du reste du récit. Il n'y a pas de statut
  d'ouverture supplémentaire ; les attributions régissent l'accès.

La justification de ce niveau fixe, préféré à de simples groupes visuels,
est dans [l'ADR sur l'unité d'attribution](adr/0001-chapitre-unite-attribution.md).
Cette structure s'applique aux quatre combinaisons de modes ; les attributions
élèves ne s'appliquent pas au mode personnel.

**Parcours visuel à préciser :** l'adulte peut organiser l'ensemble de la partie
et accéder au détail d'un chapitre ; le graphe demeure complémentaire.
La vue proposée avec des blocs repliables doit respecter les droits de lecture :
un élève ne découvre pas des scènes réservées en ouvrant une vue plus large.
La présentation des blocs, de leurs images et des raccords reste à concevoir.
La lisibilité et les performances d'un graphe chargé resteront à éprouver.

**Propositions conservées :** signalement d'un ensemble sans entrée narrative
sans bloquer sa préparation. Le déplacement par glisser-déposer, d'abord
proposé ici, est décidé le 10 octobre 2026, plus bas. Un ensemble contenant le départ peut légitimement
ne recevoir aucun lien entrant. Ces commandes et signaux restent à détailler.

**Décision confirmée — récit classique :** l'ordre des parties, puis des
chapitres dans chaque partie, puis des scènes dans chaque chapitre
détermine l'ordre de lecture. Déplacer explicitement un chapitre déplace
tout son passage dans cet ordre. Le lecteur et le PDF suivent le même ordre,
sans choix artificiels entre scènes ni déplacement automatique pour remplir
les pages. Les permissions de réorganisation restent à préciser en F06 et
les exclusions relèvent de F11.2. Dans un récit à choix, les destinations
continuent de déterminer les chemins indépendamment du rangement.

**Critères d'acceptation :**

- **F03-AC01 — Structure fixe :** étant donné une histoire, lorsque l'adulte
  crée une partie puis des scènes, alors la partie contient au moins un
  chapitre, chaque scène appartient à un seul chapitre et aucun
  niveau supplémentaire n'est imbriqué.
- **F03-AC02 — Conservation des chemins :** étant donné un choix de A vers B,
  lorsque l'adulte déplace B vers un autre chapitre de la même histoire,
  alors le choix mène toujours à B. Ce critère ne tranche pas les effets du
  déplacement sur les accès ou une prise en charge en cours.
- **F03-AC07 — Travail avant raccords :** étant donné un chapitre attribué
  ne recevant encore aucun choix externe, lorsque l'enseignant y fait commencer
  la rédaction, alors l'absence de raccord et de préparation des parties suivantes
  ne bloque pas ce travail.
- **F03-AC08 — Ordre classique sans choix :** étant donné les parties A puis B,
  chacune avec un seul chapitre, contenant respectivement A1, A2 et B1,
  lorsque le récit est lu ou exporté, alors l'ordre est A1, A2, B1 sans choix
  artificiels.
- **F03-AC09 — Composition sans déplacement narratif :** étant donné l'ordre
  de scènes A1, A2, B1, lorsque la composition est recalculée, alors B1 n'est
  pas déplacée pour remplir une page. Un réordonnancement explicite de A2
  avant A1 modifie l'ordre en A2, A1, B1.
- **F03-AC10 — Premier chapitre automatique :** étant donné une nouvelle
  partie créée depuis la préparation ou la page des parties et chapitres, lorsque sa création réussit,
  alors elle comporte un chapitre vide sans scène ni élève attribué.
- **F03-AC11 — Second chapitre sans héritage :** étant donné Alice
  attribuée à « La lisière » dans « La forêt », lorsque l'adulte y ajoute
  « Le sanctuaire », alors Alice conserve son accès à « La lisière » sans
  obtenir celui du nouveau chapitre.

- **F03-AC12 — Ordre classique des chapitres :** étant donné « La forêt »
  avec « La lisière » puis « Le sanctuaire », lorsque le récit classique est
  lu ou exporté, alors les scènes de la lisière précèdent celles du sanctuaire,
  chacune dans l'ordre de son chapitre. Si l'adulte inverse explicitement
  les deux chapitres, leurs passages sont inversés dans cet ordre.

**Décision confirmée — retrait récupérable des ensembles contenant du travail :**
retirer une partie ou un chapitre applique les mêmes protections depuis
la préparation ou la page des parties et chapitres. Avant confirmation par l'adulte,
l'application annonce le périmètre et les effets sur le travail contenu et
signale les liens affectés. Le retrait conserve la possibilité de récupérer
ce travail ; aucun lien n'est redirigé automatiquement vers une autre scène.
Ces règles s'appliquent à l'auteur personnel comme à l'enseignant, dans les
deux types de récit ; elles n'ajoutent aucun droit de suppression aux élèves.

- **F03-AC13 — Mêmes protections dans les deux vues :** étant donné un
  chapitre contenant des textes d'élèves et recevant un choix depuis
  un autre chapitre, lorsque l'enseignant demande son retrait depuis
  l'une ou l'autre vue, alors le travail concerné et le lien affecté sont
  annoncés avant confirmation. Annuler conserve le chapitre et ses textes.
- **F03-AC14 — Travail récupérable sans réorientation des choix :** étant
  donné ce même chapitre, lorsque l'enseignant confirme son retrait,
  alors ses textes restent récupérables et le choix affecté est signalé
  sans être redirigé vers une autre scène. Retirer la partie applique
  cette protection à l'ensemble du travail qu'elle contient.

**Décision confirmée — première scène dans un chapitre vide :**
l'enseignant ou l'auteur personnel peut ajouter directement une scène vide
dans un chapitre, sans manipuler le graphe ni solliciter l'IA. Un repère
initial permet de la retrouver immédiatement ; le titre peut être précisé
ensuite. La consigne reste facultative selon F07.1. Les élèves du profil
par défaut peuvent ensuite écrire dans cette scène selon leurs droits ;
un chapitre vide ne leur donne pas implicitement le droit d'en créer une.
Cette commande ne crée aucune scène automatiquement à la création d'un
chapitre. L'ajout en lot et les commandes de présentation restent à examiner.

- **F03-AC16 — Première scène sans préparation obligatoire :** étant donné
  un chapitre vide, lorsque l'adulte utilise « Ajouter une scène », alors
  une scène vide munie d'un repère est disponible sans titre personnalisé,
  consigne, manipulation du graphe ni appel IA préalable. La création du
  chapitre seul n'avait créé aucune scène.
- **F03-AC17 — Écriture dans la scène préparée :** étant donné un élève du
  profil par défaut attribué à ce chapitre dans une plage autorisée, lorsque
  l'adulte y ajoute une scène, alors l'élève peut la retrouver et y écrire
  selon F06/F07, sans acquérir le droit de créer lui-même une scène.

**Questions ouvertes :** traitement des saisies en cours lors d'une
suppression (étape 3 du plan) ; effets d'un déplacement vers un autre
chapitre sur attributions, prises en charge, consignes et texte commencé,
ce déplacement étant différé. Les raccords suivent F06.1. Tranchés plus
bas : le 6 octobre 2026, le mot et le lieu de la récupération
(« Supprimer », « Corbeille du projet »), sa durée, la suppression d'un
élément vide, celle du seul chapitre d'une partie ; le 10 octobre 2026, ce
que « Restaurer » rend, l'ordre et le déplacement des parties, des chapitres
et des scènes, la place des nouveaux éléments.

**Décision confirmée — page commune aux parties et chapitres :**
une seule page présente les cartes des chapitres regroupées par partie.
Le titre et l'image de repérage permettent d'identifier chaque regroupement ;
les détails apparaissent à l'activation d'une carte, selon les droits de
l'utilisateur. Le détail n'exige pas un parcours successif par deux listes
séparées, l'une de parties puis l'autre de chapitres. Cette organisation
s'applique aux quatre modes ; la disposition exacte et le contenant du détail
restent à éprouver sur les maquettes.

**Visibilité des cartes :** cette page présente le même
plan que la préparation selon F02. L'enseignant peut sélectionner les éléments,
en ajouter et les modifier dans ses droits. Les élèves du projet peuvent
voir les titres et les images de repérage des parties et chapitres,
même lorsqu'ils n'ont pas d'attribution dans ces derniers. Le porteur accepte
que ces repères évoquent les lieux ou donnent un aperçu de l'ambiance.

La visibilité de ces cartes n'ouvre pas les scènes, les consignes ni le
déroulement d'un chapitre non attribué. Une image n'est pas masquée ou
remplacée par un visuel générique en raison de l'absence d'attribution ;
le visuel par défaut sert lorsqu'aucune image n'a été choisie. Les résumés
suivent F02 : consultables uniquement dans les chapitres attribués pour
un élève. Le signalement d'un contenu inaccessible reste à concevoir.

- **F03-AC15 — Vue regroupée sans accès indu :** étant donné « La forêt »
  contenant « La lisière » et « Le sanctuaire », lorsque l'utilisateur ouvre
  la page d'organisation, alors il retrouve les deux cartes sous le même
  regroupement. Alice, attribuée seulement à « La lisière », peut en ouvrir
  le détail autorisé ; activer l'autre carte ne lui révèle ni résumé,
  consignes ni scènes. L'enseignant peut ouvrir les deux détails.

La préparation guidée et la page des parties et chapitres modifient le même plan selon
F02 ; aucune liste séparée d'étapes éditables n'est conservée. L'aide aux
idées de parties depuis cette page est confirmée en F13.5.

**Décision confirmée — scènes à l'intérieur d'un chapitre :** la vue
« Scènes » s'ouvre par défaut, avec des cartes compactes portant référence,
titre, état de travail et, en mode classe, prise en charge actuelle. Pour
un récit à choix, une vue « Graphe » est directement accessible au même
niveau pour comprendre embranchements et convergences. Les deux vues
ouvrent le même espace de travail de la scène ; leur consultation ou leur
bascule ne change ni contenu, ni chemins, ni prises en charge, ni droits.

En récit classique, les cartes suivent l'ordre de lecture et aucun graphe
n'est nécessaire. En récit à choix, leur rangement ne définit pas un chemin
de lecture. Dans un chapitre attribué, toutes les scènes lisibles restent
retrouvables, avec les prises en charge de l'élève identifiables sans masquer
par défaut celles des camarades. Les restrictions de F06 s'appliquent aussi
au graphe et à ses raccords externes. En mode personnel, les indications et
commandes propres aux élèves sont absentes.

Ouvrir une scène donne accès à la consigne et au texte selon les droits,
avec un retour identifiable au chapitre. Lire une scène ne la prend pas
en charge ; la reprise pour écrire suit F06.3. Les choix de disposition et
les cas à représenter sont dans le
[design](design.md#affichage-des-scènes-dans-un-chapitre).

- **F03-AC18 — Deux vues du même récit à choix :** étant donné un chapitre
  autorisé contenant six scènes, lorsque l'utilisateur l'ouvre, alors il
  retrouve ses cartes dans la vue Scènes. Passer au Graphe montre les liens
  existants et permet d'ouvrir les mêmes scènes, sans modifier le récit ni
  les prises en charge. Révisé le 10 novembre 2026 : passer d'une vue à
  l'autre ne modifie rien, mais l'adulte peut construire le plan dans
  « Chemins » ([F03-AC52 à AC57](#f03-construire)).
- **F03-AC19 — Lecture du travail des camarades :** étant donné Alice et
  Bilal attribués au même chapitre avec des prises en charge distinctes,
  lorsque Alice ouvre ce chapitre, alors les scènes prises par Bilal restent
  consultables et ses propres prises en charge sont identifiables. Consulter
  une scène de Bilal ne transfère pas sa prise en charge à Alice.
- **F03-AC20 — Variante classique :** étant donné un chapitre classique
  dont l'ordre est A, B, C, lorsque l'utilisateur ouvre ses scènes, alors
  les cartes suivent A, B, C sans imposer de graphe ni de choix artificiels.

**Décisions confirmées le 6 octobre 2026 — carte, page du chapitre et
commandes :** après une critique d'ergonomie de l'organisation du récit côté
adulte (23/40 pour la lecture informée, 22/40 pour la lecture indépendante),
le porteur décide :

- **La carte ouvre le chapitre.** Activer la carte d'un chapitre, image et
  titre compris, ouvre sa page : c'est elle, le détail prévu plus haut. La
  fiche latérale « Détails » de l'adulte est retirée : elle répétait la carte
  et la page, et finissait par « Ouvrir le chapitre ». L'élève garde ce que
  F06.2 lui montre d'un chapitre qui n'est pas le sien.
- **Menu du chapitre.** Un menu à trois points, sur la carte et dans le
  bandeau de la page, porte les mêmes commandes : « Réglages » (titre, image,
  couleur, résumé), « Attribuer des élèves », « Exclure du livre » (F11.2) et
  « Supprimer ».
- **Le chapitre est le plan, le Suivi est le travail.** La page d'un chapitre
  montre quelles scènes existent, comment elles se relient et qui y écrit.
  Les filtres par état et par élève, et la sélection de scènes pour les
  fiches, restent au Suivi (F06.5, F07.4), auquel la page renvoie, filtré sur
  ce chapitre. Chaque carte garde son état et « qui s'en occupe », qui se
  change sur place comme dans la page de scène (F06.3). Alternative écartée :
  garder des filtres dans le chapitre, avec les tampons du Suivi ; le porteur
  ne suit pas le travail depuis cette page.
- **Supprimer et corbeille.** Le retrait récupérable décidé plus haut
  s'appelle « Supprimer » à l'écran. Ce qui est supprimé se retrouve dans la
  « Corbeille du projet », d'où il se restaure. Les protections de F03-AC13
  et F03-AC14 ne changent pas.
- **Ordre dans le chapitre.** Le rang d'une scène dans son chapitre se
  change ; en récit classique, c'est l'ordre de lecture. Le geste est le
  glisser-déposer depuis le 10 octobre 2026 (voir « Déplacer une partie, un
  chapitre ou une scène », plus bas) ; il remplace « Monter » et
  « Descendre », décidés ce jour-là dans le menu de la scène.
- **Déplacement vers un autre chapitre : différé.** Le porteur l'a rarement
  fait en quatre ans, et il change qui peut écrire la scène.
- **« À compléter ».** En tête de « Parties et chapitres », une phrase dit ce
  qui manque : chapitres sans scène, chapitres sans élève. Chaque manque est
  un lien vers la première carte concernée, sans état enfoncé ni filtre : la
  règle du Suivi s'applique, un même élément n'informe pas et ne filtre pas
  à la fois. Les scènes sans consigne n'y sont plus comptées, la consigne
  étant facultative (F07.1) : elles portent « sans consigne », comme au
  Suivi. **Révisé par le porteur le 11 novembre 2026,** pour la carte de la
  page du chapitre : « sans consigne » n'y paraît que tant que le texte de la
  scène est vide (le récit seul compte, F06-AC105) ; une fois le récit écrit,
  l'absence de consigne ne compte plus. Le Suivi n'est pas changé. Les élèves sans chapitre y sont rappelés comme au Suivi, par un
  lien. La phrase disparaît quand rien ne manque.
- **Nom de la vue.** La vue « Graphe » s'appelle « Chemins » à l'écran, le
  mot de l'étape « Vérifier les chemins » du Livre ; les deux lectures de la
  critique ne comprenaient pas « Graphe ». Ses règles ne changent pas, et
  « graphe » reste le mot de travail de ces documents.
- **Suivre un chemin.** Dans la vue Chemins, le départ et les fins sont
  écrits en mots. Une scène sans choix ni repère de fin porte « sans suite »,
  repère neutre qui ne signale pas une faute (F03.2). Suivre un choix vers
  un autre chapitre ouvre ce chapitre dans la même vue et y désigne la scène
  d'arrivée ; revenir d'une scène ramène à la vue quittée.
- **Vue Chemins à reprendre (décidé par le porteur le 11 octobre 2026, à
  la revue de l'étape 3 ; construite en local le 12 octobre 2026, voir
  « Vue Chemins reprise », plus bas).** La vue construite à l'étape 3,
  sans bibliothèque de graphe, ne le convainc pas : il ne l'a vue que sur
  des chemins très simples, et rien n'y évite les croisements. Elle est
  refaite avec React Flow et dagre, que la V0 employait à sa satisfaction.
  Ses demandes : toute la largeur de l'écran ; une disposition de haut en
  bas, que l'on parcourt en faisant défiler la page plutôt que de côté ; des
  cartes de scène petites, réduites à l'essentiel ; les choix notés sur les
  flèches plutôt que dans les cartes (révisé par lui le 11 novembre 2026 :
  chaque choix est un onglet sous sa carte, voir
  [« Choix en onglets »](#f03-onglets)) ; une vue d'ensemble seulement, où rien
  ne se modifie, à la différence de la V0, mais agréable (révisé par lui le
  10 novembre 2026 : l'adulte y construit le plan, voir
  [« Construire dans Chemins »](#f03-construire)) ; les problèmes
  visibles rapidement. Sa tenue se juge sur un chapitre composé d'une
  trentaine de scènes. Arrêté le même jour, sur recommandation :
  - **« À regarder », et non « problèmes ».** La décision du 4 octobre
    ([F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif)) ne
    présente pas comme des problèmes les défauts d'une scène à finir. La
    vue marque donc, sans les dire fautifs, ce qui touche les chemins : un
    choix sans destination, un choix vers une scène supprimée, une scène où
    rien ne mène hors le départ, une scène sans suite ni fin. Une ligne en
    tête les compte (« À regarder : 2 choix sans destination · 1 scène où
    rien ne mène ») et un clic y conduit. Le contrôle complet, avec sa
    gravité, reste celui de F09.2, à l'étape 5.
  - **La carte.** Le titre, sans référence ; l'état de la scène ; le repère
    de départ ou de fin ; la marque « à regarder ». Ni consigne ni liste de
    choix. Un clic met en valeur les chemins qui y arrivent et en partent ;
    « Ouvrir » mène à la scène. Un chemin vers un autre chapitre, ou qui en
    vient, est une petite étiquette au nom de ce chapitre, qui s'y rend
    (F03-AC25). Révisé le 11 novembre 2026
    ([« Choix en onglets »](#f03-onglets)) : la carte porte ses choix, en
    onglets, et le prénom de qui écrit ; un chemin vers un autre chapitre se
    lit dans l'onglet du choix, seul un chemin qui en vient garde son
    étiquette.
  - **Les libellés sur les flèches.** Écrits sur la flèche, raccourcis s'ils
    sont longs ; en entier pour la scène survolée ou cliquée ; masqués quand
    on dézoome pour tout voir. Tous les libellés toujours en entier est
    écarté : sur trente scènes ils se recouvriraient. Révisé le 11 novembre
    2026 : plus rien n'est écrit sur un trait ; la phrase est dans l'onglet,
    bornée de la même façon, entière pour la scène survolée ou cliquée.
  - **Défilement et zoom.** Le schéma prend sa hauteur dans la page, que
    l'on fait défiler normalement ; le zoom passe par des boutons et par
    « Tout voir » ; une mini-carte ne s'affiche que si le chapitre dépasse
    deux écrans. Sur téléphone, la liste verticale reste.
- **Vue Chemins reprise (construite en local le 12 octobre 2026).** Les
  demandes et les quatre points arrêtés ci-dessus sont construits ; la vue
  est jugée sur « Le marais des feux follets », chapitre d'essai de
  trente-deux scènes et quarante-neuf choix. Précisions prises en
  construisant. Le porteur confirme le 13 octobre 2026 les deux lignes d'un
  libellé, les scènes que rien ne relie rangées sous le schéma et ce que
  voit un élève, puis les autres en bloc le 14 octobre 2026, à l'entretien
  de l'étape 5, avec les reprises dites à la fin de cette liste. Celles qui
  parlent des libellés, des flèches et des étiquettes sont révisées le
  11 novembre 2026 par [« Choix en onglets »](#f03-onglets), qui dit ce
  qu'elles deviennent ; elles restent ici pour leur raison :
  - **Deux lignes pour un libellé.** Un libellé long tient sur deux lignes
    avant d'être coupé : coupé à une seule ligne, un choix sur deux ne se
    lisait plus. (Depuis le 11 novembre 2026 : trois lignes dans l'onglet.)
  - **Où se lit ce qui est « à regarder ».** Une scène où rien ne mène, ou
    sans suite ni fin, porte ces mots au pied de sa carte (« Rien n'y
    mène », « Sans suite »). Un choix sans destination, ou vers une scène
    supprimée, finit sur une petite étiquette qui le dit, au bout de sa
    flèche. Tout est en ambre, la couleur de ce qui attend, sans le mot
    « problème ». (Depuis le 11 novembre 2026 : « Rien n'y mène » en tête de
    la carte, « Sans suite » à son pied, et l'onglet du choix lui-même en
    ambre, sans étiquette au bout d'une flèche.)
  - **Parcourir ce qui est à regarder (demandé par le porteur le
    13 octobre 2026).** Le premier essai — un clic menait près du cas, qui
    s'entourait un instant — obligeait à chercher, et rien ne disait qu'un
    second clic passait au cas suivant. À sa demande, la ligne se parcourt
    comme les occurrences d'un mot dans un traitement de texte : deux
    flèches, « précédent » et « suivant », et un compteur (« 3 / 6 ») font
    passer d'un cas à l'autre, toutes sortes à la suite, en faisant le
    tour. Le cas désigné vient au milieu de l'écran et reste mis en valeur
    comme une scène cliquée ; pour un choix, c'est la scène d'où il part
    qui est choisie, le bout de sa flèche étant encadré (depuis le
    11 novembre 2026 : son onglet). Un compte cliqué
    mène au premier cas de sa sorte, puis au suivant de la même sorte. Rien
    n'est masqué.
  - **Sens des flèches (repris le 13 octobre 2026, sur son retour).** Les
    pointes de flèche sont plus grandes ; un retour en arrière se
    distingue des autres choix par un trait plus sombre et une petite
    flèche vers le haut sur son libellé, sans couleur de plus. (Depuis le
    11 novembre 2026 : le retour s'écrit dans l'onglet, sa ligne n'est
    tracée qu'à la demande, et tous les traits au repos descendent.)
  - **Libellé en entier (corrigé le 13 octobre 2026, sur son retour).** Pour
    la scène survolée ou cliquée, un libellé long garde sa largeur et gagne
    en hauteur. Il s'élargissait d'abord sur une ligne et recouvrait ses
    voisins. (La règle vaut pour l'onglet.)
  - **Ce qui ne compte pas.** Le départ du livre, une scène où mène un
    choix d'un autre chapitre et une scène atteinte par un lien caché ne
    sont pas des scènes où rien ne mène. Une scène qui n'a qu'un lien caché
    pour suite n'est pas sans suite.
  - **Autres chapitres.** Les choix qui mènent à la même scène d'un autre
    chapitre se rejoignent sur une seule étiquette au nom de ce chapitre ;
    les chemins qui viennent d'un même chapitre ont une seule étiquette
    au-dessus de la scène, « depuis… ». Regrouper les arrivées de nombreux
    chapitres reste à dessiner. (Depuis le 11 novembre 2026 : chaque choix
    qui sort du chapitre le dit dans son onglet, sans étiquette commune ;
    « depuis… » ne change pas.)
  - **Scènes que rien ne relie.** Elles se rangent en lignes sous le
    schéma, dans l'ordre du plan, au lieu de l'étirer sur un seul rang : un
    chapitre préparé avant tout choix reste lisible.
  - **Taille.** Par défaut le schéma tient dans la largeur de la fenêtre,
    sans descendre sous 70 % de sa taille réelle ; un chapitre plus large
    que cela se fait alors défiler de côté, ou se voit entier par « Tout
    voir ». « Deux écrans », pour la mini-carte, se compte en hauteur de
    fenêtre sous la barre du haut. La ligne « À regarder » et les boutons de
    taille restent à l'écran pendant le défilement.
  - **De loin.** Après « Tout voir », les titres ne se lisent plus sur les
    cartes : survoler une carte dit son titre dans une bulle, la cliquer y
    ajoute « Ouvrir ».
  - **Pour un élève.** Le même schéma, sans référence. La base ne lui dit
    ni les chemins venus d'autres chapitres, ni les liens cachés, ni le
    départ, ni les fins : « rien n'y mène » et « sans suite » seraient
    souvent faux, et ne lui sont pas montrés. « À regarder » ne lui dit que
    les choix sans destination ou vers une scène supprimée. Un autre
    chapitre est nommé sans qu'il puisse s'y rendre. Lui montrer le départ
    et les fins demanderait de les lui transmettre : un changement de
    schéma, non fait.
  - **Sur téléphone.** En dessous de 720 points de large, la liste des
    scènes, dans l'ordre où on les rencontre, avec la même ligne « À
    regarder ».
  - **Reprises décidées le 14 octobre 2026 (entretien de l'étape 5).**
    - *Mini-carte repliable :* elle s'affiche toujours d'elle-même au-delà
      de deux écrans, mais se replie d'un clic et reste repliée ensuite ;
      elle recouvrait un coin du schéma.
    - *« Tout voir » inchangé :* sur un long chapitre, il montre la forme
      du récit et ce qui est à regarder, les titres passant par la bulle.
    - *Cartes non déplaçables :* l'idée du porteur de déplacer les cartes
      le temps de la visite n'est pas retenue pour l'instant ; les flèches
      ne sont tracées que pour la disposition calculée, et une carte
      déplacée ferait passer des traits sous les cartes. À reprendre sur un
      chapitre réel s'il y manque.
    - *Ce que voit l'élève :* depuis que son poste reçoit les fins, et le
      départ quand la lecture est ouverte, pour la lecture d'essai
      ([F09.1](#f091--playtest)), sa vue montre « Départ du livre », « Fin
      de l'histoire » et « Sans suite ». « Rien n'y mène » lui reste caché :
      il ne connaît pas les chemins venus des chapitres fermés. Cela révise
      la précision « Pour un élève » ci-dessus.
    - *Avec le Livre :* « À regarder » reste l'aide d'un chapitre pendant
      l'écriture, sans gravité ; les contrôles du livre entier se lisent à
      « Vérifier les chemins », dont chaque point mène ici par « Voir dans
      les chemins » ([F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif)).
    - *Une couleur :* « Sans destination » est en ambre dans l'éditeur
      comme ici ; le brique reste au Livre, quand le point bloque.
- **F03-AC43 — De haut en bas, sans défiler de côté :** étant donné « Le
  marais des feux follets », trente-deux scènes et quarante-neuf choix, sur
  un écran de 1 366 points, lorsque l'enseignant ouvre « Chemins », alors
  chaque choix mène à une scène placée plus bas, sauf les quatre retours en
  arrière, qui remontent et se distinguent des autres ; le schéma tient dans la largeur de la page et
  la page défile de haut en bas (révisé le 11 novembre 2026 : la page ne
  défile plus, le schéma se tire dans son cadre, F03-AC58 ; les quatre
  retours ne sont plus tracés au repos, et tout trait dessiné descend,
  F03-AC64). **Révisé le 8 novembre 2026** (colonne de
  navigation, F06.5) : sur un tel chapitre, en 1 366 points, il tient la
  colonne repliée ; colonne ouverte (1 134 points pour la page), il défile un
  peu de côté plutôt que de descendre sous la taille où les titres se lisent.
  Décidé par le porteur : on replie la colonne d'un clic, rien ne se replie
  tout seul, le seuil de lecture ne baisse pas.
- **F03-AC44 — La carte dit l'essentiel :** étant donné « Île — le saule
  aux lanternes », en cours, lorsque l'enseignant lit sa carte, alors il y
  lit son titre et son état, sans référence, sans consigne ni liste de
  choix ; la scène de départ porte « Départ du livre », une fin « Fin de
  l'histoire ». **Révisé le 11 novembre 2026** : la carte porte aussi ses
  choix, en onglets (F03-AC62), et le prénom de qui écrit (F03-AC66) ;
  toujours ni référence ni consigne.
- **F03-AC45 — Les choix sur les flèches :** étant donné le choix
  « Échanger la plume argentée contre une barque », lorsque l'enseignant
  regarde le schéma, alors ce libellé est écrit sur sa flèche, coupé après
  deux lignes ; survoler ou cliquer la scène d'où il part le donne en
  entier, sans l'élargir ; après « Tout voir », les libellés ne s'affichent
  plus. **Remplacé le 11 novembre 2026** par F03-AC62, AC63 et AC68 : la
  phrase est dans l'onglet du choix.
- **F03-AC46 — « À regarder » :** étant donné un choix sans destination, un
  choix vers une scène supprimée, deux scènes où rien ne mène et deux scènes
  sans suite ni fin, lorsque l'enseignant ouvre « Chemins », alors une ligne
  dit « À regarder : 1 choix sans destination · 1 choix vers une scène
  supprimée · 2 scènes où rien ne mène · 2 scènes sans suite », suivie d'un
  compteur entre deux flèches, vide tant qu'aucun cas n'est désigné (révisé
  le 11 novembre 2026 : « – / 6 » ne disait rien ; il se place après les
  flèches et s'efface au retour au plan) ; cliquer « 2 scènes où rien ne
  mène » choisit la première et l'amène à l'écran (« 3 / 6 »), puis la
  seconde (« 4 / 6 ») ; « suivant » et « précédent » passent d'un cas à
  l'autre et font le tour, sans rien masquer. Le départ du livre, une scène où mène un autre chapitre
  et une scène atteinte par un lien caché n'y comptent pas. Sans rien à
  regarder, la ligne n'existe pas.
- **F03-AC47 — Cliquer une scène montre ses chemins :** étant donné la
  carte de « Clairière », où arrivent deux choix et d'où part un troisième,
  lorsque l'enseignant la clique, alors ces trois flèches ressortent et les
  autres s'effacent ; « Ouvrir » mène à la page de la scène ; « Échap » ne
  montre plus rien ; rien n'est modifié. Depuis le 11 novembre 2026, les
  retours en arrière qui partent de la scène ou y reviennent sont tracés à ce
  moment-là (F03-AC64).
- **F03-AC48 — Tout voir, taille lisible, mini-carte :** étant donné le
  marais, plus haut que deux écrans, lorsque l'enseignant ouvre « Chemins »,
  alors une mini-carte dit où il est et un clic y conduit ; « Tout voir »
  montre le chapitre entier dans la fenêtre ; « Taille lisible » y ramène.
  Un chapitre de quatre scènes n'a pas de mini-carte. Révisé le 11 novembre
  2026 (« Chemins en atelier ») : la mini-carte s'affiche dès que le schéma
  dépasse de son cadre, elle suit la vue pendant qu'on le tire, et « Taille
  lisible » prend la place de « Tout voir » tant qu'on est en dessous de
  cette taille.
- **F03-AC49 — Sur téléphone, la liste :** étant donné un écran de
  390 points de large, lorsque l'enseignant ouvre « Chemins », alors les
  scènes se lisent l'une sous l'autre, chaque choix disant où il mène, avec
  la même ligne « À regarder » ; le schéma ne s'y charge pas.
- **F03-AC50 — Chemins lus par un élève :** étant donné Alice, attribuée à
  « La lisière », lorsqu'elle ouvre « Chemins », alors elle voit le même
  schéma sans référence ni lien caché ; « Le sanctuaire », où mène un choix,
  est nommé sans lien ; « À regarder » ne lui dit que « 1 choix sans
  destination ». Révisé le 14 octobre 2026 : la scène de départ, quand la
  lecture est ouverte, porte « Départ du livre », une fin « Fin de
  l'histoire », et une scène sans choix, sans fin ni lien caché porte
  « Sans suite », que « À regarder » compte aussi ; « rien n'y mène » ne lui
  est jamais dit.
- **F03-AC51 — Scènes que rien ne relie :** étant donné un chapitre de
  vingt scènes sans aucun choix, lorsque l'adulte ouvre « Chemins », alors
  les cartes se rangent en lignes dans l'ordre du plan, sans étirer la page.
- <a id="f03-construire"></a>**Construire dans « Chemins » (décidé par le
  porteur le 10 novembre 2026, après un entretien validé dans son ensemble ;
  les gestes à la main construits en local le même jour, lots 1 et 2 ; les
  blocs de scènes demandent son instruction).** Le porteur
  veut donner au schéma la place centrale pour créer et parcourir un
  chapitre à choix. Cela révise « une vue d'ensemble seulement, où rien ne
  se modifie », qu'il avait demandé le 11 octobre en réaction à la V0. Ce
  qui a changé depuis : les aides IA existent, et monter « une scène et ses
  trois chemins » demande encore d'ouvrir la scène, de créer trois choix, de
  nommer trois scènes, puis de les ouvrir une à une pour leur consigne.
  « Le chapitre est le plan, le Suivi est le travail » tient toujours : le
  schéma est le plan.
  - **Ce que la V0 interdit de refaire,** d'après son retour d'usage : un
    graphe qui mêle plan et écriture ; l'ajout de plusieurs scènes d'un coup
    à la main ; un arbre qui se redessine à chaque ajout et fait perdre la
    vue générale ; des enregistrements incertains.
  - **Quatre gestes à la main, pour l'adulte seul,** en récit à choix, sur
    un écran large :
    - *« + » sous une scène :* il demande le libellé du choix et le titre de
      la nouvelle scène. La scène se crée à la fin du chapitre, sans texte,
      sans consigne ni élève ; le choix se pose à la fin du texte de la scène
      d'où l'on part, avec sa phrase automatique
      ([F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène)).
    - *Tirer un lien* d'une scène vers une scène existante du chapitre : il
      demande le libellé du choix, et ne crée aucune scène.
    - *Un panneau à droite* pour la scène cliquée : son titre et sa
      consigne, modifiables ; « Ouvrir » mène à la scène. Le texte ne s'y
      écrit pas. Ajouté le 10 novembre 2026 à la demande du porteur : en
      projet de classe, la liste de vérification sous la consigne, et
      « ✦ Formuler », comme dans la page de scène
      ([F13.2](#f132--formuler-une-consigne-et-sa-liste-de-vérification)).
    - *Supprimer* une scène, avec les protections et la corbeille de
      F03-AC13 et F03-AC14, ou un choix, dont le bloc quitte le texte de la
      scène d'où il part.
  - **La disposition reste calculée.** Les cartes ne se placent pas à la
    main (confirmé le 14 octobre 2026, plus haut) : chaque ajout deviendrait
    du rangement.
  - **L'écran ne bouge pas.** Après un ajout, la vue reste où elle était, à
    la même taille : la nouvelle carte apparaît, ses voisines glissent, la
    scène d'où l'on part ne change pas de place à l'écran. Précisé le
    10 novembre 2026 à la demande du porteur : quand il a fallu pousser le
    schéma dans son cadre pour cela (la page était déjà en haut), la
    poussée ne reste pas. Elle se rend sans mouvement dès qu'on fait
    défiler, pour la part passée hors de la vue ; sinon le schéma reprend
    sa place en glissant, une fois le geste fini (panneau refermé, pointeur
    sorti du schéma et de son panneau).
  - **Chaque geste est enregistré aussitôt,** sans bouton. Un échec se dit
    en une phrase et le schéma revient à ce qui est enregistré.
  - **Hors du chapitre :** un choix vers un autre chapitre, un lien caché,
    le départ et les fins se règlent où ils se règlent aujourd'hui (la copie,
    le menu de la scène).
  - **Ce qui ne change pas :** l'élève lit le même schéma sans rien y
    modifier ; le téléphone garde la liste ; le récit classique n'a pas de
    « Chemins » ; en mode personnel, l'auteur a les gestes de l'adulte.
  - **Quelqu'un écrit la scène d'où l'on part :** il n'est jamais arrêté
    ([F08.1](#f08-ajout-du-plan)).
  - **Blocs de scènes :** plusieurs scènes d'un coup ne s'ajoutent que par
    l'IA, d'après une demande ([F13.7](#f137--bloc-de-scènes-depuis-le-schéma)).
    Écartés : un bloc rempli à la main, défaut de la V0, guère plus rapide
    qu'un « + » répété ; un schéma dessiné par l'utilisateur, qui serait ce
    même bloc sous une autre forme.
  - **Écrans :** sans maquette ; conçus avec le skill impeccable et
    critiqués en deux lectures avant d'être montrés au porteur
    ([design](design.md#construire-dans--chemins---écrans-construits-10-novembre-2026)).
  - **Précisions prises en construisant, confirmées en bloc par le porteur le
    10 novembre 2026,** listées dans le [plan](plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026) :
    un seul « + » pour ajouter (cliqué) et relier (tiré) ; « Scène
    existante » dans sa bulle, pour relier sans tirer ; sans titre, la
    nouvelle scène prend celui du choix
    ([F05-AC12](#f052--créer-et-modifier-un-choix-dans-la-scène)) ; un choix
    se supprime dans le panneau de sa scène ; chaque geste dit son résultat
    avec « Annuler » ; une phrase écrite à la main qui mène à plusieurs
    scènes, et un lien caché, ne se suppriment pas d'ici ; les gestes ne
    s'offrent qu'à une taille où les cartes se lisent.
  - **Décidé le 10 novembre 2026, après la construction :** une scène qui
    n'a que des choix reste « Texte vide » ([F06.5](#f06-texte-vide),
    F06-AC105). Bâtie depuis le schéma, elle ne porte plus « En cours » sans
    que personne y ait écrit, et se supprime sans confirmation.
  - <a id="f03-atelier"></a>**« Chemins » en atelier (décidé par le porteur le 11 novembre
    2026, sur recommandation, après l'essai du bloc de scènes ; construit en
    local le même jour, F03-AC58 à AC61, précisions dans le
    [plan](plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026)).**
    Cela révise « la page défile, rien ne se déplace » du
    12 octobre 2026, décidé pour une vue qu'on ne faisait que lire.
    - *Un cadre qu'on tire.* Le schéma remplit toute la hauteur disponible
      sous un en-tête réduit ; la page ne défile plus dans « Chemins ». On
      déplace le schéma en tirant le fond ; la molette, les boutons et le
      pincement changent sa taille. **Révisé par le porteur le 11 novembre
      2026 :** la molette zoome autour du pointeur, au lieu de déplacer ;
      conséquence dite et acceptée, glisser à deux doigts sur un pavé
      tactile zoome aussi, le navigateur le transmettant comme la molette.
      Les
      cartes ne se déplacent toujours pas ; le « + » tiré relie toujours.
      La mini-carte reste, et sert davantage. Un ajout garde la carte
      d'origine au même point (F03-AC54), sans « Recentrer ».
    - *Deux états seulement.* Le plan : colonne de navigation ouverte,
      schéma sur toute la largeur. Le travail : un clic sur une carte, ou
      « ✦ Construire avec l'IA », replie la colonne, rétrécit le schéma et
      le centre sur la scène, et ouvre à droite l'espace de travail, large,
      à côté du schéma et non par-dessus — le panneau de la scène comme celui
      du bloc, toujours large (précisé par le porteur le 11 novembre 2026 :
      « l'espace de droite devient systématique », ce qui remplace « le bloc
      ne s'élargit qu'une fois la proposition dessinée »). Le passage glisse,
      une seule fois ; une autre carte cliquée
      ne change que le contenu de l'espace et fait glisser le schéma jusqu'à
      elle. La croix, Échap ou un clic dans le vide (pas un glissé) ramènent
      au plan. L'élève reste au plan, en lecture ; le téléphone garde sa
      liste.
    - *Un en-tête réduit,* une seule bande : la bascule « Scènes /
      Chemins » prend la place de « Ajouter une scène » et « Attribuer des
      élèves » dans le bandeau du chapitre, avec son « i » ; « À regarder »
      dessous, dans « Chemins » seulement. Les prénoms des élèves du bandeau
      sont cliquables et ouvrent « Attribuer des élèves », qui reste aussi
      dans le menu « … ». Dans « Scènes », « Ajouter une scène » devient la
      dernière carte de la grille, « + Nouvelle scène » ; dans « Chemins », le
      « + » suffit. La phrase sur le « + » passe dans le « i » et dans
      l'écran d'aide.
    - *Les commandes sur le cadre,* comme sur une carte routière : en haut à
      droite « ✦ Construire avec l'IA » ; en bas à droite « Tout voir »,
      « − », « + », sous la mini-carte (demandé par le porteur le 11 novembre
      2026 ; ils étaient au-dessus).
    - *« Chemins » s'ouvre en premier* dans un chapitre à choix, ce qui
      tranche la question laissée ouverte « après usage ». « Scènes » garde
      l'ordre des cartes et la vue d'ensemble des états.
    - Écartés : l'attribution des élèves sur les cartes de scène (elle mêlait
      « qui écrit dans ce chapitre » et « qui s'occupe de cette scène ») ; un
      premier clic qui ne ferait que montrer les chemins.
- <a id="f03-onglets"></a>**Choix en onglets (décidé par le porteur le
  11 novembre 2026, sur des maquettes de plusieurs représentations du
  schéma ; la variante retenue a été relue par une autre conversation, dont
  il a accepté toutes les recommandations ; construit en local le même jour,
  F03-AC62 à AC69).** Cela révise sa demande du 11 octobre 2026, « les choix
  notés sur les flèches plutôt que dans les cartes », et la carte « sans
  liste de choix ». Depuis que l'adulte construit le plan dans « Chemins »,
  les choix d'une scène sont ce qu'on y lit et ce qu'on y fait d'abord : ils
  se lisent sur la scène où ils s'écrivent, et non plus le long d'un trait
  qu'il faut suivre. Référence visuelle :
  [`maquettes/chemins/choix-en-onglets.png`](../maquettes/chemins/choix-en-onglets.png),
  dont trois dispositions ne sont pas retenues
  ([design](design.md#choix-en-onglets--écrans-construits-11-novembre-2026)).
  - *Un onglet par choix, sous la carte, partout, élève compris.* Les
    phrases de choix quittent les traits, qui redeviennent de simples
    lignes. Chaque trait part du point de sortie de son onglet. *Un choix,
    un onglet* (décidé par le porteur le 11 novembre 2026) : un choix qui
    mène à plusieurs scènes garde un seul onglet, d'où part un trait par
    destination, chacun de son propre point de sortie ; dans « Ses choix »,
    il n'a qu'une ligne, ses destinations dessous, et sa corbeille emporte
    le choix entier. Ne pas reproposer un onglet par destination. Les
    destinations de « Ses choix » se nomment par leur titre seul, comme près
    des choix dans la copie, la référence en secours d'une scène sans titre
    (décidé par le porteur le 27 novembre 2026, sur recommandation : l'écran
    du choix, juste à côté, donne le numéro du livre, et « S009 » à côté de
    « n° 22 » brouillait) ; les messages et les dialogues gardent
    « S009 « … » ».
  - *Des onglets rangés pour que les traits ne se croisent pas (révisé par
    le porteur le 11 novembre 2026, après l'essai du lot).* Les onglets
    d'une carte se rangent comme partent leurs traits : deux traits d'une
    même carte ne se croisent pas sous elle. L'ordre du texte, lui, se lit
    dans l'espace de travail : quand on clique la scène, « Ses choix » y
    sont dans l'ordre où ils se lisent dans son texte. Sa première
    décision, le même jour, était « l'ordre du texte, toujours », un
    croisement sous la carte étant accepté ; il juge à l'écran que le
    croisement gêne plus que l'ordre (« ce n'est pas grave si les choix ne
    sont pas dans l'ordre, si cela évite les croisements »). Conséquence
    dite : l'ordre des onglets d'une carte peut changer après un ajout, la
    disposition étant recalculée. La disposition cherche toujours à ranger
    les suites d'une scène dans l'ordre du texte (F13-AC43) : les deux
    ordres ne diffèrent que là où elle n'y parvient pas — nulle part sur
    le marais.
  - *Ce qu'un onglet dit à la place d'un trait.* Un retour en arrière
    s'écrit dans l'onglet (« retour à « Digue — les planches pourries » »,
    précédé de son signe) ;
    sa ligne n'apparaît qu'au survol ou au clic de la carte. Une sortie vers
    un autre chapitre s'écrit dans l'onglet (« → Le sanctuaire »), en lien
    pour qui peut s'y rendre, comme l'étiquette qu'elle remplace
    (F03-AC25). Un choix sans destination, ou vers une scène supprimée, se
    lit sur l'onglet lui-même, en ambre.
  - *L'état et qui écrit.* La carte garde le tampon d'état de l'application,
    avec son signe, suivi du prénom de l'élève qui s'occupe de la scène. On
    lit seulement qui écrit : ce n'est pas l'attribution des élèves sur les
    cartes, écartée le même jour (« Chemins en atelier »), et rien ne
    s'attribue d'ici.
  - *Relier en tirant.* Tirer l'onglet d'un choix « Sans destination »
    jusqu'à une scène le relie : pour l'adulte seul, aux conditions des
    autres gestes de « Construire dans Chemins ». Le choix garde sa phrase
    et sa place dans le texte ; celui qui écrit la scène n'est pas arrêté
    ([F08.1](#f08-ajout-du-plan)). Le « + » garde ses deux gestes.
  - *Un onglet borné.* Environ 120 points de large (128 dans l'application),
    trois lignes au plus ;
    la phrase entière se lit pour la scène survolée ou cliquée. De loin,
    sous la taille lisible, il ne reste que les points de sortie.
  - *La voix du récit.* Les phrases des choix sont dans la voix du récit,
    en italique, comme dans la copie ; ce que l'outil y ajoute (retour,
    sortie, « Sans destination », « Lien caché ») reste dans la sienne.
  - *La suite* <a id="f03-suite"></a>(décidé par le porteur le 14 novembre
    2026, [F05.2](#f05-suite), F03-AC77) : un choix sans action a son
    onglet, qui porte « Suite », dans la voix de l'outil et plus discret
    qu'une phrase de choix. Il garde ce que dit un onglet : « retour à… »,
    « → Le sanctuaire », l'ambre sans destination. On le clique pour ouvrir
    la suite (F03-AC70), on le tire s'il est sans destination (F03-AC67).
    Dans la bulle du « + » et du lien tiré, « Juste la suite » se tient
    sous le champ de l'action, comme dans la copie. Écarté : aucun onglet,
    le trait seul, qui ne laisserait rien à cliquer.
  - *Ce qui ne change pas :* la liste du téléphone ; « À regarder », ses
    comptes et son parcours ; les étiquettes « depuis… » d'un chemin venu
    d'un autre chapitre ; les gestes de « Construire dans Chemins » et le
    cadre de l'atelier.
  - **Précisions prises en construisant, à lui faire confirmer,** les
    points que sa décision laissait ouverts étant tranchés par le plus
    simple ([plan](plan.md#choix-en-onglets-f031-11-novembre-2026)) :
    - *Le haut de la carte dit d'où l'on vient, son pied où l'on va.* En
      tête : « Départ du livre », ou « Rien n'y mène » en ambre. Au pied :
      les onglets ; à défaut « Fin de l'histoire », ou « Sans suite » en
      ambre. Une fin qui a pourtant des choix garde sa bande au-dessus
      d'eux.
    - *Lien caché :* un onglet « Lien caché », marqué de la clé, dans la
      voix de l'outil, puisque le texte n'a pas de phrase pour lui ; son
      trait reste en pointillé.
    - *Quatre choix ou plus :* la carte s'élargit d'un onglet par choix,
      sur un seul rang ; jamais deux rangs, dont le premier n'aurait pas de
      sortie. Un seul choix prend la largeur de la carte.
    - *Le « + »* est à cheval sur le bord droit de la carte, à la hauteur de
      ses onglets, où il se lit « un onglet de plus » : sous la carte, il
      couvrait le départ des traits (critique du 11 novembre 2026).
    - *Cliquer un onglet,* c'est cliquer sa carte ; pour l'adulte, la ligne
      de ce choix est en plus désignée un instant dans le panneau, comme le
      faisait le libellé cliqué sur sa flèche. **Révisé par le porteur le
      11 novembre 2026** ([« Modifier un choix »](#f03-modifier-un-choix)) :
      pour l'adulte, cliquer un onglet ouvre ce choix ; pour l'élève, c'est
      toujours cliquer sa carte.
    - *Un retour en arrière ne pèse plus dans la disposition.* C'est un
      choix qui ramène à une scène par laquelle le lecteur est passé pour
      arriver là : il ferme une boucle. Les cartes se placent comme s'il
      n'existait pas, si bien que tout trait dessiné descend. Sa ligne
      paraît pour la carte d'où il part comme pour celle où il revient. Un
      choix qui ramène à sa propre scène dit « revient à cette scène »,
      sans ligne. Le signe du retour est la flèche vers le haut, déjà la
      sienne dans « Chemins » ; « ↩ », écrit dans la décision, est réservé à
      « À reprendre ». Sa note tient sur deux lignes au plus.
    - *Relier en tirant :* sans bulle, puisque la phrase existe ; le message
      dit le résultat avec « Annuler ». Un onglet « Scène supprimée » ne se
      tire pas : restaurer la scène rétablit son chemin. L'onglet qui se tire
      porte le repère de prise ; dans le panneau de la scène, « Relier à… »
      fait de même sans tirer, à côté de « Sans destination ».
    - *« Ouvrir »* paraît au survol, en pastille sur le coin haut droit de la
      carte ; au bout de la ligne de l'état, il couvrait le prénom.
    - *« Fin de l'histoire »* est une bande sombre : claire, au pied de la
      carte, elle se confondait avec « Sans suite » (critique).
    - *Survoler un onglet* ne fait ressortir que son trait ; survoler ou
      cliquer la carte, tous les siens.
    - *Le lien caché* a un trait en points ronds, gris même pour la scène
      regardée : les tirets canard restent à ce qui n'est pas encore là, la
      proposition de l'IA et le lien qu'on tire.
    - *Qui écrit, en mots :* le prénom tel qu'il s'affiche ailleurs
      (l'initiale pour deux mêmes prénoms) ; « Vous » pour la scène que
      l'enseignant s'est attribuée ; pour l'élève, « Toi » sur la sienne et
      le nom de l'enseignant sur celle que celui-ci écrit ; le prénom d'un
      élève retiré reste sur la scène qu'il a remise ou finie (F06.3).
    - *De loin,* un onglet à regarder garde son ambre et ses mots (révisé
      le 11 novembre 2026 : les mots disparaissaient, F03-AC68).
- <a id="f03-modifier-un-choix"></a>**Modifier un choix depuis « Chemins »
  (idée du porteur le 11 novembre 2026, règle proposée sur sa demande et
  validée le même jour, avec les trois recommandations ; construit en local
  le même jour, F03-AC70 à AC76).** Construire le plan dans « Chemins » laissait un
  aller-retour : pour corriger la phrase d'un choix ou changer où il mène, il
  fallait ouvrir la scène et sa copie. C'est pourtant ce qu'on retouche le
  plus en construisant.
  - *Ouvrir un choix.* Pour l'adulte, cliquer l'onglet d'un choix, ou sa
    ligne dans « Ses choix », ouvre ce choix dans l'espace de travail ; la
    carte de sa scène est choisie, et l'onglet et le trait du choix restent
    désignés sur le schéma tant qu'il est ouvert. Cela révise la précision
    « cliquer un onglet, c'est cliquer sa carte » de « Choix en onglets ».
    Survoler un onglet fait toujours ressortir son trait, et tirer un onglet
    « Sans destination » le relie toujours : un clic ouvre, un tirage relie.
  - *L'écran du choix : les réglages de la copie, en entier.* La phrase et sa
    flèche ronde, la ou les destinations avec « + », « Changer… » et leur
    ordre par le repère de prise, « Cacher ce choix (énigme) » et
    « Supprimer » — le panneau des réglages d'un choix de
    [F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène), sans version
    réduite : un choix se modifie de la même façon partout. Une destination
    peut être une nouvelle scène, qui se crée à la fin du chapitre comme avec
    le « + ». Un lien caché s'ouvre de même, par son onglet « Lien caché ».
  - *Le retour vers la scène.* En haut à gauche de l'écran du choix, « ← »
    suivi du titre de la scène ramène à l'espace de travail de la scène ;
    Échap fait de même. Un seul niveau : la scène, puis l'un de ses choix.
    Cliquer une autre carte ouvre cette scène ; cliquer un autre onglet,
    ce choix.
  - *L'enregistrement.* Comme le titre et la consigne dans le panneau de la
    scène : sans bouton, aussitôt la saisie posée. Le schéma suit : la phrase
    de l'onglet, son trait, sa place. Supprimer le choix ramène à la scène et
    dit le résultat avec « Annuler », comme la suppression d'un choix depuis
    « Chemins ».
  - *Celui qui écrit la scène n'est jamais arrêté*
    ([F08.1](#f08-ajout-du-plan)) : le choix modifié reste à sa place dans le
    texte, et la copie ouverte de la scène le reçoit au prochain
    enregistrement. Si l'élève modifie le même choix au même moment dans sa
    copie, la modification venue de « Chemins » l'emporte, sans texte gardé à
    part (recommandation acceptée : rare, et simple à comprendre ; garder
    son texte à part, avec les écrans de conflit, était lourd pour un seul
    bloc).
  - *Pour l'adulte seul,* aux conditions des autres gestes de « Construire
    dans Chemins » : ni l'élève, ni le téléphone, ni la vue de loin. Changer
    en le tirant la destination d'un onglet qui en a déjà une n'est pas
    retenu : le geste serait trop facile à faire par erreur, et rien ne le
    dirait à l'écran.
  - *Précisions prises en construisant, toutes réglées avec le porteur le
    11 novembre 2026*
    ([plan](plan.md#modifier-un-choix-depuis--chemins--f031-11-novembre-2026)) :
    - *L'onglet porte ce que fait le lecteur,* comme partout dans « Chemins »
      et comme le dit la copie (F05.2 : le libellé « sert à nommer ce choix
      dans les chemins »). Changer « Ce que fait le lecteur » change donc
      l'onglet ; réécrire « La phrase » à la main la note « modifiée » et
      laisse l'onglet tel quel. **Confirmé par le porteur le 11 novembre
      2026 ;** F03-AC72 est révisé en ce sens.
    - *« Annuler » rend un choix supprimé à sa place,* entre ses voisins, et
      non plus à la fin du texte — aussi pour la corbeille de « Ses choix »,
      qui le remettait à la fin. **Confirmé par le porteur le 11 novembre
      2026.**
    - *Le lien caché* s'ouvre par son onglet ou sa ligne : son numéro,
      « Proposer comme choix », « Retirer ce lien caché », avec « Annuler ».
      « Cacher ce choix (énigme) » fixe le numéro de la destination, comme
      dans la copie ; « Annuler » rend la phrase à sa place, le numéro
      restant fixé. « Libérer le numéro » n'est pas proposé après un retrait :
      il reste dans le menu de la scène. **Confirmé par le porteur le
      11 novembre 2026,** ce qui révise « un lien caché se règle dans la
      scène » de « Choix en onglets ».
    - *Un choix supprimé dans la copie pendant qu'on le modifie depuis
      « Chemins »* y revient, à sa place : la version de « Chemins »
      l'emporte. Modifier un choix qui n'est plus dans le texte enregistré
      est refusé (« Ce choix n'est plus dans la scène. »). **Confirmé par le
      porteur le 11 novembre 2026.**
    - *Depuis l'écran du choix, « Supprimer ce choix » emporte la phrase
      entière,* avec toutes ses destinations ; la corbeille de « Ses choix »
      refuse toujours une phrase qui mène à plusieurs scènes, et renvoie à
      l'écran du choix. **Confirmé par le porteur le 11 novembre 2026.**
      Dépassé le même jour pour la corbeille : un choix qui mène à plusieurs
      scènes n'a plus qu'un onglet et qu'une ligne dans « Ses choix », toutes
      ses destinations en vue (décision du porteur, construite dans une
      conversation parallèle) ; la corbeille de cette ligne l'emporte donc
      entier, elle aussi.
    - *Le choix ouvert garde désignés son onglet et tous ses traits,* un par
      destination ; au retour, sa ligne est désignée un instant, et la scène
      est telle qu'on l'avait laissée. **Confirmé par le porteur le
      11 novembre 2026.**
    - *L'enregistrement* se fait aussitôt pour une destination, leur ordre et
      la flèche ronde ; à la sortie du champ ou à Entrée pour « Ce que fait le
      lecteur » ; 0,7 seconde après la frappe pour « La phrase ». **Confirmé
      par le porteur le 11 novembre 2026.**
    - *Une nouvelle scène créée depuis « Changer… »* peut l'être dans un
      autre chapitre, comme dans la copie ; elle se crée à la fin du chapitre
      choisi. **Confirmé par le porteur le 11 novembre 2026.**
    - *Cliquer la carte déjà choisie* ne referme pas le choix ; « ← », Échap
      ou une autre carte le font. Cliquer le fond du schéma revient au plan.
      Un seul niveau, sans croix sur l'écran du choix. **Confirmé par le
      porteur le 11 novembre 2026.**
- **F03-AC52 — Ajouter une scène depuis le schéma :** étant donné
  « Clairière » dans « Chemins », lorsque l'adulte active « + » sous sa
  carte, écrit « Suivre le ruisseau » puis « Le ruisseau », alors la scène
  « Le ruisseau » existe à la fin du chapitre, sans texte, consigne ni
  élève ; le choix « Suivre le ruisseau » est à la fin du texte de
  « Clairière » et mène à elle ; sa flèche est dessinée, sans bouton
  d'enregistrement.
- **F03-AC53 — Relier deux scènes :** étant donné « Le ruisseau » et « Le
  vieux pont », lorsque l'adulte tire un lien de la première vers la seconde
  et écrit « Traverser », alors ce choix est à la fin du texte de « Le
  ruisseau » et mène à « Le vieux pont » ; aucune scène n'est créée.
- **F03-AC54 — L'écran ne bouge pas :** étant donné « Le marais des feux
  follets », trente-deux scènes, la vue descendue sur ses dernières scènes,
  lorsque l'adulte ajoute une scène sous l'une d'elles, alors cette carte
  garde sa place à l'écran et la taille du schéma ne change pas ; si le
  schéma a dû être poussé dans son cadre, il reprend sa place une fois le
  geste fini, et ne laisse pas d'espace vide au-dessus des cartes. **Révisé
  le 11 novembre 2026** (« Chemins en atelier ») : la vue se décale pour que
  la carte reste au même point du cadre ; rien n'est poussé ni allongé, et
  « Recentrer » n'existe plus.
- **F03-AC55 — Titre et consigne dans le panneau :** étant donné « Le
  ruisseau » cliquée, lorsque l'adulte change son titre et écrit sa consigne
  dans le panneau, alors ils sont enregistrés et la carte porte le nouveau
  titre ; le texte de la scène ne se modifie pas ici.
- **F03-AC56 — Supprimer depuis le schéma :** étant donné « Le ruisseau »,
  sans texte, lorsque l'adulte la supprime, alors elle rejoint la corbeille
  sans confirmation ; étant donné une scène écrite, alors la confirmation de
  F03-AC13 est demandée ; étant donné le choix « Traverser », lorsqu'il le
  supprime, alors son bloc quitte le texte de « Le ruisseau » et « Le vieux
  pont » reste.
- **F03-AC57 — Réservé à l'adulte, sur écran large :** étant donné Alice,
  attribuée au chapitre, lorsqu'elle ouvre « Chemins », alors elle n'a ni
  « + », ni lien à tirer, ni panneau à remplir ; étant donné un écran de
  390 points, alors l'adulte lit la liste, sans ces gestes.
- **F03-AC58 — Un cadre qu'on tire :** étant donné « Le marais des feux
  follets » sur un écran de 1 366 × 768 points, lorsque l'adulte ouvre
  « Chemins », alors le schéma remplit la hauteur de la fenêtre sous
  l'en-tête, à la taille lisible, et la page ne défile pas ; tirer le fond
  déplace le schéma ; la molette et le pincement changent sa taille autour
  du pointeur, les boutons « − » et « + » autour du milieu du cadre ;
  « Tout voir » le montre entier (**révisé le 11 novembre 2026 :** la
  molette et deux doigts déplaçaient le schéma, Ctrl + molette changeait
  sa taille) ; aucune carte ne se
  déplace à la main, et le schéma ne peut pas être tiré entièrement hors du
  cadre. L'élève a le même cadre, en lecture.
- **F03-AC59 — Deux états, le plan et le travail :** étant donné le plan,
  colonne de navigation ouverte, lorsque l'adulte clique « Digue — les
  planches pourries », alors la colonne se replie, l'espace de travail
  s'ouvre à droite du schéma, sans le couvrir, avec le titre, les choix et la
  consigne de la scène, et le schéma glisse jusqu'à ce que cette carte soit
  au milieu du cadre rétréci, à la même taille ; cliquer une autre carte
  change le contenu de l'espace et fait glisser le schéma jusqu'à elle ; la
  croix, Échap ou un clic dans le vide — pas un glissé — ramènent au plan, la
  colonne revenant comme elle était. « ✦ Construire avec l'IA » ouvre le
  même espace pour le bloc de scènes ; l'élève n'a pas d'espace de travail.
- **F03-AC60 — Un en-tête en une bande :** étant donné « La lisière »,
  attribué à Alice et Bilal, lorsque l'adulte l'ouvre, alors le bandeau
  porte le titre, les élèves, la bascule « Chemins / Scènes » (dans cet ordre,
  la vue ouverte en premier à gauche, demandé par le porteur le 11 novembre
  2026), son « i » et
  le menu « … », sans bouton « Ajouter une scène » ni « Attribuer des
  élèves » ; cliquer les prénoms ouvre « Attribuer des élèves », que le menu
  offre aussi ; dans « Scènes », la dernière carte de la grille est
  « + Nouvelle scène » ; « À regarder » n'apparaît que dans « Chemins »,
  sous le bandeau.
- **F03-AC61 — « Chemins » s'ouvre en premier :** étant donné un chapitre à
  choix qui a des scènes, lorsque l'adulte ou l'élève l'ouvre, alors il voit
  ses chemins, « Scènes » restant à un clic ; un chapitre de récit classique
  s'ouvre sur ses scènes ; une scène ouverte depuis « Scènes » ramène à
  « Scènes », une scène ouverte depuis « Chemins » ramène à « Chemins ».
- **F03-AC62 — Un onglet par choix, sans croisement sous la carte :** étant
  donné « Marais — la barque s'enlise », dont le texte porte « Suivre les
  feux follets », « Longer la vieille digue » et « Appeler à l'aide »,
  lorsque l'adulte ou l'élève ouvre « Chemins », alors sa carte porte ces
  trois onglets côte à côte, chaque phrase dans la voix du récit ; chaque
  trait part du point de sortie de son onglet ; aucun trait ne porte de
  texte. **Révisé le 11 novembre 2026** : si la disposition place la scène
  du deuxième choix à gauche de celle du premier, leurs onglets échangent
  leurs places et les deux traits ne se croisent pas ; un onglet d'où ne
  part aucun trait garde la sienne ; dans l'espace de travail de la scène
  cliquée, « Ses choix » restent dans l'ordre du texte. (Le critère disait
  d'abord : les onglets gardent l'ordre du texte et les deux traits se
  croisent sous la carte.) **Révisé le 11 novembre 2026 (un choix, un
  onglet)** : si « Longer la vieille digue » mène à deux scènes, la carte
  porte deux onglets et non trois ; deux traits partent de l'onglet de la
  digue, chacun de son point de sortie, et « Ses choix » n'a qu'une ligne
  pour lui, ses deux destinations dessous.
- **F03-AC63 — Un onglet borné :** étant donné « Échanger la plume argentée
  contre une barque », l'un des deux choix de « Ponton — le marché du
  héron », lorsque l'adulte regarde le schéma, alors son onglet fait
  128 points de large et trois lignes au plus, une phrase plus longue étant
  coupée ; survoler ou cliquer la carte donne chaque phrase en entier,
  l'onglet gardant sa largeur et gagnant en hauteur ; le seul choix d'une
  scène prend la largeur de sa carte ; une scène de quatre choix a une carte
  large de quatre onglets, sur un seul rang.
- **F03-AC64 — Un retour en arrière s'écrit dans l'onglet :** étant donné
  « Renoncer et revenir au cercle », choix de « Cercle de pierres — l'énigme
  des pierres » qui ramène à « Île — le cercle de pierres », d'où le lecteur
  vient, lorsque l'adulte ouvre « Chemins », alors l'onglet porte sous sa
  phrase « retour à « Île — le cercle de pierres » », précédé du signe du
  retour, et aucun trait n'est tracé pour lui ; survoler ou cliquer l'une de
  ces deux cartes trace sa ligne, de l'onglet au côté de la carte où il
  revient. Le marais compte quatre
  retours ; ses autres traits descendent tous, et ses cartes ont la place
  qu'elles auraient sans ces retours.
- **F03-AC65 — Sortie, choix à regarder et lien caché dans l'onglet :**
  étant donné « Passer l'écluse », qui mène dans « Le sanctuaire », alors
  son onglet porte « → Le sanctuaire », lien vers les chemins de ce chapitre
  pour l'adulte (F03-AC25), simple nom pour l'élève, sans trait ni étiquette
  au bout ; étant donné « Écouter ce que disent les pierres », sans
  destination, et « Prendre la boussole », qui mène à une scène supprimée,
  alors leurs onglets sont en ambre et portent « Sans destination » et
  « Scène supprimée » ; « À regarder » les compte comme avant, et son
  parcours choisit leur carte et encadre l'onglet ; la liaison cachée de
  « l'énigme des pierres » est un onglet « Lien caché » marqué d'une clé,
  son trait en pointillé, que l'élève ne voit pas.
- **F03-AC66 — L'état et qui écrit :** étant donné « Digue — les planches
  pourries », dont Hugo s'occupe, lorsque l'adulte lit sa carte, alors elle
  porte son tampon d'état, avec son signe, suivi de « Hugo » ; « Tourbière —
  le sol qui tremble », dont personne ne s'occupe, ne porte que son tampon ;
  une scène que l'enseignant s'est attribuée porte « Vous » ; Hugo lit
  « Toi » sur les siennes et le prénom de ses camarades sur les leurs ;
  aucun geste de la carte n'attribue une scène.
- **F03-AC67 — Relier en tirant un onglet « Sans destination » :** étant
  donné « Écouter ce que disent les pierres », troisième choix de « Île — le
  cercle de pierres », sans destination, lorsque l'adulte tire son onglet
  jusqu'à « Saule — la lanterne verte », alors ce choix y mène, sans bulle
  ni nouveau choix : sa phrase et sa place dans le texte de la scène ne
  changent pas, l'onglet n'est plus en ambre et son trait est dessiné ; le
  message le dit, avec « Annuler », qui le rend sans destination ; « Relier
  à… », dans le panneau de la scène, fait de même sans tirer ; un élève
  qui écrit « le cercle de pierres » n'est pas arrêté, et son texte garde la
  destination au prochain enregistrement (F08-AC44) ; l'élève, le téléphone
  et la vue de loin n'ont pas ce geste ; le « + » ajoute toujours quand on
  le clique et relie quand on le tire.
- **F03-AC68 — De loin, les onglets gardent leurs phrases :** étant donné le
  marais après « Tout voir », lorsque l'adulte regarde le schéma, alors
  chaque onglet garde sa phrase et son point de sortie, à l'échelle du
  schéma : rien ne disparaît quand on réduit ; « Taille lisible » les rend
  lisibles. **Révisé par le porteur le 11 novembre 2026** (« c'est
  bizarre ») : sous 62 %, les phrases ne s'affichaient plus et il ne restait
  que les points de sortie, grossis. De loin, on ne construit toujours pas
  (F03-AC76), et le titre d'une carte se lit dans une bulle.
- **F03-AC69 — La proposition de l'IA en onglets :** étant donné un bloc
  proposé depuis « Clairière »
  ([F13.7](#f137--bloc-de-scènes-depuis-le-schéma)), alors chaque choix
  proposé est un onglet en pointillé, dans la couleur de l'IA, sous la carte
  d'où il part — avec les choix qu'elle a déjà, pour « Clairière » —, et son
  trait en pointillé part de cet onglet ; les onglets se rangent comme
  partent leurs traits (F03-AC62), les scènes proposées suivant l'ordre des
  fiches (F13-AC43).
- **F03-AC70 — Ouvrir un choix depuis son onglet :** étant donné « Marais —
  la barque s'enlise » dans « Chemins », lorsque l'adulte clique l'onglet
  « Longer la vieille digue », alors l'espace de travail montre les réglages
  de ce choix, avec en haut à gauche « ← Marais — la barque s'enlise » ; la
  carte est choisie, et l'onglet et le trait du choix restent désignés ;
  cliquer la ligne « Longer la vieille digue » dans « Ses choix » fait de
  même ; Hugo, élève, qui clique le même onglet, ne fait que choisir la
  carte.
- **F03-AC71 — Les réglages de la copie, en entier :** étant donné le choix
  ouvert, alors on y trouve ce que donne le panneau du choix dans la copie
  (F05.2) : la phrase et sa flèche ronde, les destinations avec « + »,
  « Changer… » et le repère de prise, « Cacher ce choix (énigme) » et
  « Supprimer » ; choisir « Nouvelle scène » crée la scène à la fin du
  chapitre, sans texte ni élève, et le choix y mène.
- **F03-AC72 — Modifier le libellé, modifier la phrase :** étant donné le
  choix ouvert, lorsque l'adulte remplace « Ce que fait le lecteur » par
  « Suivre la vieille digue jusqu'au bout », alors l'onglet porte ce libellé
  sans autre geste, et la phrase automatique le reprend ; lorsqu'il réécrit
  « La phrase » à la main, elle est notée « modifiée », l'onglet garde le
  libellé, et la copie de la scène, rouverte, montre la même phrase à la même
  place. **Révisé le 11 novembre 2026** (« on laisse « Ce que fait le
  lecteur » ») : le critère disait d'abord que l'onglet portait la phrase
  réécrite.
- **F03-AC73 — Changer de destination :** étant donné « Appeler à l'aide »,
  qui mène à « Ponton — la voix du héron », lorsque l'adulte change sa
  destination pour « Tourbière — le sol qui tremble », alors son trait mène
  à cette carte, le choix garde sa place dans le texte et son onglet sa
  phrase, sauf si elle était automatique : elle suit alors la destination,
  comme dans la copie.
- **F03-AC74 — Revenir à la scène :** étant donné un choix ouvert, lorsque
  l'adulte active « ← » ou appuie sur Échap, alors l'espace de travail
  montre de nouveau la scène, « Ses choix » dans l'ordre du texte ; cliquer
  une autre carte ouvre cette scène ; supprimer le choix ramène à la scène,
  le choix retiré de l'onglet et du texte, avec un message et « Annuler »,
  qui le rend à sa place.
- **F03-AC75 — Pendant qu'un élève écrit la scène :** étant donné Alice
  écrivant « L'orée de la forêt », lorsque Mme Laurent modifie la phrase et
  la destination de l'un de ses choix depuis « Chemins », puis qu'Alice
  continue d'écrire, alors son enregistrement suivant réussit, son texte est
  entier, le choix modifié est à sa place et se lit dans sa copie ; si Alice
  avait changé ce même choix entre-temps, c'est la version de Mme Laurent
  qui reste ; aucun texte n'est gardé à part et Alice n'est pas arrêtée.
- **F03-AC76 — Ni l'élève, ni le téléphone, ni de loin :** étant donné Hugo
  dans « Chemins », un écran de 390 points, ou le schéma après « Tout
  voir », alors aucun choix ne s'ouvre pour être modifié.
- **F03-AC77 — La suite en onglet (décidé le 14 novembre 2026) :** étant
  donné « Clairière », dont le texte finit par « Rends-toi au 18. », suite
  vers « Le ruisseau », lorsque l'adulte ou l'élève ouvre « Chemins »,
  alors la carte porte un seul onglet « Suite », de la largeur de la carte,
  d'où part le trait vers « Le ruisseau » ; lorsque l'adulte active « + »
  sous « Le ruisseau » et choisit « Juste la suite » puis écrit « Le vieux
  pont », alors « Le ruisseau » finit par « Rends-toi au … » vers « Le vieux
  pont » et sa carte porte « Suite ».
- **Aide.** Un écran d'aide s'affiche à la première ouverture de « Parties
  et chapitres », comme au Suivi et au Livre (F06.5, F11.6), avec « Ne plus
  afficher » et un bouton d'aide : parties, chapitres et scènes ; qui peut
  écrire où ; les vues Scènes et Chemins.

Les mots et les signes retenus le même jour sont dans le
[design](design.md#organisation-du-récit-reprise-après-critique-6-octobre-2026).

**Précisions confirmées par le porteur le 6 octobre 2026, après la reprise
de la maquette :**

- La confirmation de « Supprimer » nomme le nombre de scènes, les élèves qui
  y ont écrit et les choix qui y mènent. Un chapitre ou une scène sans texte
  se supprime sans confirmation, avec « Annuler » dans le message.
- La corbeille n'a pas de durée limite en première livraison.
- Le seul chapitre d'une partie ne se supprime pas : on supprime la partie,
  qui garde ainsi toujours un chapitre.
- La partie a son menu à trois points : « Réglages » (titre, image) et
  « Supprimer ».
- Un chapitre dont l'enseignant s'occupe de toutes les scènes (F06.3) ne
  compte pas parmi les chapitres sans élève.

**Précisions confirmées le 6 octobre 2026, après une seconde lecture
indépendante (25/40) :**

- Dans une confirmation ou un message, une scène se nomme par sa référence
  suivie de son titre ; la référence seule ne suffit pas à qui ne l'a pas
  en tête. Sur une carte, une destination garde sa référence pour seul nom.
- Une liaison cachée (F05.1) se lit sur la carte de sa scène et dans la vue
  Chemins, où elle a son trait comme un choix : c'est une suite du récit,
  et la scène ne passe pas pour une impasse. L'élève ne la voit pas.
- La carte d'une scène porte « Ouvrir » en mot, comme celle du chapitre.
- La carte du chapitre compte les scènes validées et les scènes prêtes
  chacune sous son nom, comme le Suivi.
- Dans le menu « qui s'en occupe », l'option sans élève porte le mot que la
  scène affichera ensuite, « Pas encore prise » ou « Aucun élève » (F06.5).
- **Recherche des scènes de tout le livre.** Depuis « Parties et
  chapitres », un champ cherche les scènes du livre entier et les liste
  sous leur chapitre, avec leur état et qui s'en occupe ; un résultat ouvre
  la scène. C'est la recherche de F05 (titres, consignes et textes), sans
  création de choix. La recherche de la page d'un chapitre reste bornée à
  ce chapitre. Alternative écartée : chercher les parties et les chapitres
  par leur nom, alors qu'on les voit tous à l'écran. Ce champ côté élève
  est décidé le 10 octobre 2026 en
  [F05](#f05--retrouver-les-scènes-et-relier-les-choix). Non traité : un
  accès à cette recherche depuis les autres onglets.
- **F03-AC26 — Scène retrouvée sans connaître son chapitre :** étant donné
  un livre de neuf chapitres dont « La lisière » contient S016 « Souche
  creuse — la lanterne de secours » et S017 « Souche — la chouette
  messagère », lorsque l'enseignant écrit « souche » dans le champ de
  « Parties et chapitres », alors ces deux scènes s'affichent sous « La
  lisière », et activer l'une d'elles ouvre sa page.

**Décision confirmée le 10 octobre 2026 — ce que « Restaurer » rend :**
arbitré avant l'étape 2 du [plan](plan.md#étape-2--préparer-et-organiser-le-récit) ;
la proposition de la maquette est retenue et précisée.

- **Tout passe par la corbeille.** Une partie, un chapitre ou une scène
  supprimés s'y retrouvent, y compris un élément sans texte parti sans
  confirmation : « Annuler », dans le message, n'est pas la seule façon de
  le reprendre.
- **Ce qui revient.** « Restaurer » remet l'élément dans sa partie ou son
  chapitre, à son ancien rang, ou à la fin si ce rang n'existe plus, avec
  ses textes, ses consignes, son image, sa couleur, ses états et ses
  références. La référence d'une scène supprimée n'est jamais donnée à une
  autre scène.
- **Liens.** Supprimer ne modifie aucun choix : celui qui menait à une scène
  supprimée se lit « S017 supprimée » et mène de nouveau à elle dès qu'elle
  est restaurée, sans rien refaire. Un choix que l'adulte a dirigé ailleurs
  entre-temps reste où il l'a mis.
- **Élèves.** Les attributions, les profils et « qui s'en occupe »
  reviennent pour les élèves encore inscrits dans la classe ; le message le
  dit (« Le sanctuaire est restauré, avec ses 3 élèves. »). Tant que le
  chapitre est dans la corbeille, ces élèves ne le voient plus et n'y
  écrivent plus ; celui qui n'a pas d'autre chapitre compte parmi les
  élèves sans chapitre. Alternative écartée : restaurer sans les élèves,
  plus prudent contre un accès rouvert par surprise, mais restaurer sert
  d'abord à défaire une erreur et il faudrait tout recocher.
- **Élément dont le parent est aussi supprimé.** Une scène dont le chapitre
  est dans la corbeille, ou un chapitre dont la partie y est, se restaure
  après son parent : la corbeille le dit à la place de la commande.
- **Pas de suppression définitive.** La corbeille ne propose pas de vider ni
  d'effacer pour de bon ; révisé le 20 octobre 2026 en F14 : la corbeille se
  vide, ou un élément s'y supprime pour de bon, après confirmation (F14-AC28).

- **F03-AC27 — Restaurer rend les élèves et les liens :** étant donné « Le
  sanctuaire » supprimé, que lisaient Alice, Bilal et Chloé, et le choix de
  S019 qui se lit « S060 supprimée », lorsque l'enseignant choisit
  « Restaurer », alors le chapitre reprend son rang dans « La forêt », les
  trois élèves y lisent et y écrivent de nouveau avec leur profil, et le
  choix de S019 mène à S060 sans avoir été retouché.
- **F03-AC28 — Chapitre supprimé, élèves sans accès :** étant donné Alice
  attribuée au seul « Sanctuaire », lorsque l'enseignant le supprime, alors
  Alice n'y accède plus, y compris par un lien direct, et compte parmi les
  élèves sans chapitre jusqu'à la restauration.
- **F03-AC29 — Élément vide retrouvé dans la corbeille :** étant donné « Les
  racines », chapitre sans scène supprimé sans confirmation, lorsque le
  message « Annuler » a disparu, alors le chapitre figure dans la corbeille
  du projet et s'y restaure.
- **F03-AC30 — Référence jamais redonnée :** étant donné S017 supprimée,
  lorsque l'adulte ajoute une scène au même chapitre, alors la nouvelle
  scène reçoit une autre référence, et S017 restaurée garde la sienne.
- **F03-AC31 — Restaurer après son parent :** étant donné S017 supprimée
  puis son chapitre « La lisière » supprimé à son tour, lorsque l'adulte
  ouvre la corbeille, alors S017 ne se restaure pas avant « La lisière »,
  et la corbeille le dit ; restaurer « La lisière » ne restaure pas S017.

**Décision confirmée le 10 octobre 2026 — déplacer une partie, un chapitre
ou une scène :** arbitré avant l'étape 2 du plan. Le porteur préfère le
glisser-déposer aux commandes de menu d'abord recommandées (« Monter »,
« Descendre », « Placer avant », « Placer après », « Changer de partie ») :
des cartes posées côte à côte s'attrapent plus naturellement qu'elles ne se
commandent.

- **Un seul geste.** Une partie, un chapitre et une scène se déplacent en
  les tirant, dans « Parties et chapitres » et dans la page d'un chapitre.
  Aucune commande de menu ne double ce geste : « Monter » et « Descendre »
  quittent le menu de la scène. À rétablir si un essai montre que l'on ne
  pense pas à tirer.
- **Ce qui se déplace où.** Une partie change de rang parmi les parties. Un
  chapitre change de rang dans sa partie, ou se pose dans une autre partie,
  avec ses scènes, ses textes et ses élèves : aucun droit ni aucun choix ne
  change, la partie ne donnant pas de droits. Le seul chapitre d'une partie
  n'en sort pas. Une scène change de rang dans son chapitre ; elle ne se
  pose pas dans un autre chapitre, déplacement différé.
- **Qui.** L'adulte, dans les quatre combinaisons. Un élève du profil
  « écriture et organisation » ne déplace que les scènes de son chapitre
  (F06.1) ; le profil par défaut ne déplace rien.
- **Clic et déplacement.** Un clic ouvre toujours la carte ; elle ne se
  déplace qu'une fois tirée. Au clavier, la carte se saisit, se déplace aux
  flèches et se repose. Sur un écran tactile, un appui long la saisit.
- **Annuler.** Chaque déplacement affiche un message qui dit ce qui a
  bougé, avec « Annuler » : un glissement involontaire, qui change l'ordre
  de lecture d'un récit classique, se défait d'un geste.
- **Repère de prise.** À la demande du porteur, la carte porte un repère
  discret qui dit qu'elle se déplace, les petits points habituels, sans
  bande sur toute sa longueur. S'il alourdit l'écran, il est retiré et
  l'écran d'aide reste seul à le dire ; sa forme est dans le
  [design](design.md).
- **Nouveaux éléments.** Une partie se crée à la fin du plan, un chapitre à
  la fin de sa partie, une scène à la fin de son chapitre.
- **Hors de ce geste.** La vue « Chemins », placée par l'application ; la
  liste « Grandes étapes » de la préparation (F02), qui suit l'ordre sans se
  réordonner sur place ; les phrases de choix dans l'éditeur, qui gardent
  leurs commandes de F05.2.

- **F03-AC34 — Chapitre changé de rang :** étant donné « La forêt » avec
  « La lisière » puis « Le sanctuaire », lorsque l'enseignant tire « Le
  sanctuaire » avant « La lisière », alors l'ordre est inversé dans
  « Parties et chapitres » comme dans la préparation, et un message propose
  « Annuler », qui remet l'ordre d'avant.
- **F03-AC35 — Chapitre posé dans une autre partie :** étant donné « Le
  gué », attribué à Alice, dans « La forêt », lorsque l'enseignant le pose
  dans « La montagne », alors il y figure avec ses scènes ; Alice y lit et y
  écrit comme avant, et les choix qui y mènent sont inchangés.
- **F03-AC36 — Le seul chapitre reste dans sa partie :** étant donné « Le
  port », seul chapitre de « Le départ », lorsque l'enseignant tente de le
  poser dans une autre partie, alors il reste à sa place et une phrase dit
  pourquoi.
- **F03-AC37 — Partie changée de rang :** étant donné les parties A puis B
  d'un récit classique, lorsque l'adulte tire B avant A, alors les scènes de
  B précèdent celles de A dans l'ordre de lecture.
- **F03-AC38 — Cliquer n'est pas déplacer :** étant donné la carte de « La
  lisière », lorsque l'enseignant la clique sans la tirer, alors la page du
  chapitre s'ouvre et l'ordre ne change pas.
- **F03-AC39 — Déplacement au clavier :** étant donné la carte de S016
  saisie au clavier, lorsque l'adulte la descend d'un rang aux flèches et la
  repose, alors elle a changé de rang comme à la souris.

**Décision confirmée le 10 octobre 2026 — une seule page du chapitre, et
ses variantes :** arbitré avant l'étape 2 du plan. La page d'un chapitre est
la même pour tous ; on en retire ce qui ne concerne pas la personne.

- **Mode personnel.** La page de l'enseignant, sans « Attribuer des
  élèves », sans « qui s'en occupe » et sans « Voir dans le Suivi ». Elle
  n'a ni filtres ni cases à cocher : la maquette les y avait gardés faute de
  Suivi, mais un chapitre se lit d'un coup d'œil et l'auteur seul n'imprime
  pas de fiches. Alternative écartée : garder des filtres, soit une seconde
  version de la page à tenir. L'auteur retrouve ses scènes à finir dans
  tout le livre par l'onglet Suivi de son projet, décidé le 13 octobre 2026
  ([F06.5](#f065--suivi-du-travail-et-accès-aux-scènes)) ; la page du
  chapitre n'y renvoie pas par un lien, l'onglet suffit.
- **Élève, chapitre attribué.** La même page en lecture : les scènes, leur
  état et qui s'en occupe, sans menu, sans ajout et sans filtres. Un élève
  du profil « écriture et organisation » y trouve « Ajouter une scène », le
  déplacement des scènes et la suppression d'une scène qu'il a créée
  (F06.1). Prendre une scène relève de F06.3.
- **Élève, chapitre non attribué.** La carte s'ouvre sur une fiche courte :
  l'image, le titre et une phrase (« Ce chapitre n'est pas le tien. »).
  Rien d'autre n'est transmis au poste : ni scènes, ni consignes, ni résumé
  (F06-AC22). La lecture ouverte de F06.2 change ce que cette carte ouvre.

- **F03-AC41 — Page du chapitre en mode personnel :** étant donné un projet
  personnel et « La lisière », six scènes, lorsque l'auteur ouvre le
  chapitre, alors il voit ses six scènes avec leur état, « Ajouter une
  scène » et le menu du chapitre, sans commande d'attribution, sans « qui
  s'en occupe », sans lien vers un Suivi, sans filtre ni case à cocher.
- **F03-AC42 — Page du chapitre lue par un élève :** étant donné Alice,
  profil par défaut dans « La lisière », lorsqu'elle ouvre ce chapitre,
  alors elle voit ses scènes, leur état et qui s'en occupe, sans « Ajouter
  une scène », sans menu et sans pouvoir déplacer une carte.

**Usage rapporté par le porteur — scènes communes à plusieurs chapitres :**
certaines scènes ne relèvent d'aucun chapitre en particulier, par exemple
une fin atteinte quand le héros n'a plus de points de vie, ou une scène de
sauvegarde ; il leur créait un chapitre à part, faute de mieux.
Recommandation, sans retour du porteur à ce stade : garder ce chapitre
ordinaire, nommé par l'adulte, sans niveau ni statut de plus. Atteinte par
une règle du jeu, une telle scène reçoit un numéro fixé (F11.3) et le
contrôle « inaccessible depuis le départ » avertit sans bloquer (F09.2) ;
atteinte par des choix, ce sont des raccords, réservés à l'enseignant
(F06.1). Dans la vue Chemins reprise le 12 octobre 2026, chaque chapitre
d'origine a son étiquette au-dessus de la scène ; reste à dessiner : les
arrivées regroupées d'un chapitre où mènent de nombreux chapitres.

- **F03-AC21 — La carte ouvre le chapitre :** étant donné la page « Parties
  et chapitres », lorsque l'enseignant clique l'image ou le titre de « La
  lisière », alors la page de ce chapitre s'ouvre. Ses réglages, ouverts par le
  menu, portent au bas « Entrer dans le chapitre » et « Fermer » (18 octobre
  2026 ; un essai où la carte ouvrait les réglages est revenu en arrière le
  19 octobre à la demande du porteur : entrer est l'action la plus fréquente). Le menu à trois points de
  la carte propose « Réglages », « Attribuer des élèves », « Exclure du
  livre » et « Supprimer », comme celui du bandeau de la page.
- **F03-AC22 — Supprimer puis restaurer :** étant donné « Le sanctuaire »,
  six scènes dont quatre écrites, où mène un choix de S019, lorsque
  l'enseignant choisit « Supprimer » et confirme, alors le chapitre quitte
  le plan et figure dans la « Corbeille du projet » ; le choix de S019 n'est
  redirigé nulle part. « Restaurer » remet le chapitre et ses textes.
- **F03-AC23 — Ordre des scènes par glisser-déposer :** étant donné un
  chapitre classique dont l'ordre est A, B, C, lorsque l'adulte tire la
  carte de C et la pose avant B, alors l'ordre est A, C, B, à l'écran, dans
  le lecteur et dans le PDF. (Révisé le 10 octobre 2026 : le critère portait
  sur « Monter ».)
- **F03-AC24 — « À compléter » sans filtre :** étant donné « Les racines »
  sans scène et deux chapitres sans élève, lorsque l'enseignant clique
  « 2 chapitres sans élève », alors la page se place sur la première de ces
  cartes sans masquer les autres ni garder d'état. Six scènes sans consigne
  ne sont pas comptées dans cette phrase.
- **F03-AC25 — D'un chapitre à l'autre dans la vue Chemins :** étant donné
  la vue Chemins du « Dernier bac », lorsque l'enseignant suit le choix qui
  mène à S014 dans « La lisière », alors « La lisière » s'ouvre dans la vue
  Chemins et S014 y est désignée.


### F03.2 — Départ du récit à choix et fins explicites

**Objectif :** identifier où commence la lecture du livre et distinguer une
conclusion volontaire d'un passage dont les choix ne sont pas encore préparés.

**Décisions confirmées :**

- Le livre à choix possède une scène de départ unique, désignée explicitement
  par l'adulte : l'enseignant en mode classe, l'auteur en mode personnel.
- Ce départ concerne le livre entier. Une partie peut recevoir plusieurs
  entrées narratives ; elle ne doit pas être réduite à un passage linéaire.
- Une scène de fin porte un repère explicite « Fin de l'histoire ». Le récit
  peut comporter plusieurs fins. Une scène sans choix n'est pas considérée
  automatiquement comme une fin.
- Ces repères concernent le récit à choix. Le récit classique suit son ordre
  de lecture défini en F03.1.

**Parcours acquis :** l'adulte désigne le départ du livre ; les conclusions
voulues sont repérées explicitement pendant la préparation du récit. Ces
repères servent à la lecture et à l'examen des chemins. Ils ne valent pas
validation du travail élève ni déclaration de scène prête pour le livre.

**Critères d'acceptation sur les éléments confirmés :**

- **F03-AC03 — Un seul départ :** étant donné une scène A désignée comme
  départ du livre, lorsque l'adulte la remplace par B, alors B est le seul
  départ du livre ; A ne reste pas un second point de départ.
- **F03-AC04 — Plusieurs entrées dans une partie :** étant donné une partie
  contenant A et B, lorsque l'enseignant crée des choix depuis d'autres
  parties vers A et vers B, alors ces deux entrées sont compatibles avec
  le départ unique du livre.
- **F03-AC05 — Absence de choix sans fin déclarée :** étant donné une scène
  sans choix et sans repère de fin, lorsqu'on consulte son rôle dans le récit,
  alors elle n'est pas présentée comme une fin de l'histoire.
- **F03-AC06 — Plusieurs conclusions :** étant donné deux scènes qui
  constituent des conclusions différentes, lorsqu'elles sont explicitement
  repérées comme fins, alors les deux fins peuvent coexister dans le récit.

**Décision confirmée le 6 octobre 2026 — où se posent les repères :** « Départ
du livre » et « Fin de l'histoire » se posent et se retirent dans le menu à
trois points de la scène, depuis sa carte dans le chapitre comme depuis sa
page. Désigner un nouveau départ nomme celui qu'il remplace.

**Décision confirmée le 10 octobre 2026 — départ supprimé ou manquant :**
arbitré avant l'étape 2 du [plan](plan.md#étape-2--préparer-et-organiser-le-récit).

- **La suppression est permise.** La scène de départ se supprime comme une
  autre, de même que le chapitre ou la partie qui la contient ; le dialogue,
  ou le message d'un élément sans texte, dit : « Le livre n'aura plus de
  départ. » Alternative écartée : refuser tant qu'un autre départ n'est pas
  désigné, ce qui bloquerait la suppression d'un chapitre entier par une
  scène à aller chercher, alors qu'un livre sans départ est l'état de tout
  projet neuf.
- **Le manque se lit, sans bloquer.** Dès que le livre a au moins une scène
  et pas de départ, « À compléter » (F03.1) porte « pas de départ du
  livre », en lien. Le départ n'est exigé à aucun moment de la préparation
  ni de l'écriture ; seul le PDF définitif l'attend (F09.2).
- **Restauration.** La scène restaurée retrouve son repère de départ, sauf
  si l'adulte en a désigné un autre entre-temps.
- **Choisir un autre départ.** Un sélecteur « Choisir le départ du livre »
  cherche les scènes du livre entier, comme la recherche de F03.1 ; en
  choisir une la désigne. Il s'ouvre par le lien « pas de départ du livre »
  de « À compléter » et par « Choisir un autre départ », dans le message qui
  suit la suppression. Rien n'oblige à choisir sur le moment, et le
  sélecteur ne crée pas de scène : elle se crée dans son chapitre, puis se
  désigne. « Départ du livre » reste dans le menu de chaque scène.
  Alternatives écartées : imposer le choix au moment de supprimer, qui
  arrête l'adulte au milieu d'un autre geste, parfois avant que la scène
  qui servira de départ existe ; un bouton de départ sur chaque carte, qui
  charge l'écran pour un geste fait une fois.

- **F03-AC32 — Départ supprimé :** étant donné S001, départ du livre, dans
  « Le port », lorsque l'enseignant supprime « Le port » et confirme, alors
  le dialogue a dit que le livre n'aurait plus de départ, « À compléter »
  porte « pas de départ du livre » et les élèves des autres chapitres
  écrivent sans changement.
- **F03-AC33 — Départ rendu à la restauration :** étant donné ce chapitre
  dans la corbeille, lorsque l'enseignant le restaure sans avoir désigné
  d'autre départ, alors S001 est de nouveau le départ du livre ; s'il avait
  désigné S014 entre-temps, S014 reste le seul départ.
- **F03-AC40 — Départ choisi depuis le rappel :** étant donné un livre sans
  départ, lorsque l'enseignant clique « pas de départ du livre », écrit
  « quai » et choisit S002 « Le quai des brumes », alors S002 est le départ
  du livre et le rappel disparaît de « À compléter ».

**Questions ouvertes :**
- Décidés en F11.5 le 30 septembre 2026 : seul l'adulte pose le repère de
  fin dans la première livraison ; une fin peut porter des choix ; la marque
  de fin imprimée et le retrait du repère y sont précisés.
- La numérotation imprimée du départ (n° 1) est décidée en F11.5 et le
  point d'entrée du playtest en F09.1.

## F04 — Rédaction dans l'éditeur

### F04.1 — Mise en forme légère pour les élèves

**Décision confirmée :** l'élève dispose d'une mise en forme légère pour
structurer son texte. La présentation commune du livre relève de l'enseignant
selon F11.3 ; rédiger une scène ne lui demande pas de composer les pages finales.

**Décision confirmée — réglage commun par projet :** dans un projet de classe,
l'enseignant dispose d'un seul réglage pour autoriser ou désactiver ensemble
le gras, l'italique et le souligné pour les élèves. Ces trois commandes sont
autorisées par défaut. Il n'y a pas de réglage distinct par bouton dans la
première livraison. Ce choix permet d'adapter l'écriture à l'objectif
pédagogique avec une seule commande, commune aux élèves de ce projet.

**Décision confirmée — collage depuis un outil extérieur :** lorsqu'un
utilisateur colle un texte depuis Word ou un autre outil, l'application
conserve le texte, les paragraphes et les mises en forme autorisées dans
son contexte d'écriture. Les polices, tailles et couleurs du document
d'origine sont retirées. Les droits sur les images et les choix restent
applicables : le collage ne permet pas de les contourner. Le nettoyage
permet de récupérer un brouillon en conservant une présentation cohérente.

**Critères d'acceptation :**

- **F04-AC01 — Rédaction sans composition des pages :** étant donné un élève
  autorisé à écrire dans un chapitre, lorsqu'il rédige et soumet une scène,
  alors il n'a pas à régler les polices, tailles et pages du livre pour remettre
  son texte. Les règles de soumission restent celles de F07.1.
- **F04-AC02 — Mise en forme autorisée par défaut :** étant donné un nouveau
  projet de classe, lorsque l'enseignant n'a pas modifié le réglage, alors
  les élèves autorisés à écrire disposent du gras, de l'italique et du souligné.
- **F04-AC03 — Réglage commun limité au projet :** étant donné deux projets
  de classe A et B, lorsque l'enseignant désactive la mise en forme élève
  dans A, alors les élèves ne peuvent plus y appliquer ces trois mises en
  forme ; le réglage de B reste inchangé. Aucun réglage par bouton n'est requis.
- **F04-AC04 — Collage nettoyé :** étant donné Alice autorisée à utiliser
  la mise en forme et un texte Word comprenant deux paragraphes, des mots
  en gras et une police rouge de grande taille, lorsqu'elle colle ce texte,
  alors les mots, les deux paragraphes et le gras sont conservés, tandis
  que la police, la taille et la couleur importées ne sont pas reprises.
- **F04-AC05 — Collage respectant le réglage du projet :** étant donné un
  projet où la mise en forme élève est désactivée, lorsqu'Alice colle un
  texte extérieur en gras, italique et souligné, alors les mots et les
  paragraphes sont conservés sans ces mises en forme.

**Variantes et approfondissements différés :** l'auteur adulte du mode personnel
assure rédaction et composition ; le réglage d'autorisation élève n'y a pas
lieu d'être. Le réglage s'applique aux projets de classe classiques comme à
choix et aux deux profils de participation. Le nettoyage des textes collés
s'applique aussi à l'auteur adulte selon ses droits. Les droits
d'import et de placement des images sont définis en F10.

**Décision confirmée le 10 octobre 2026 — désactivation et contenus
complexes :** arbitré à l'entretien de l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix).

- **Où se trouve le réglage :** dans les réglages du projet, en mode classe
  seulement, à côté de la lecture ouverte de l'histoire.
- **Ce qui existe reste :** désactiver ne retire rien des textes, qui
  s'impriment comme avant. Un nettoyage d'office détruirait un travail sans
  que personne l'ait décidé scène par scène.
- **Ce qui change pour l'élève :** les trois boutons et leurs raccourcis
  disparaissent, et ses collages arrivent sans mise en forme (F04-AC05).
  Ce qu'il tape au milieu d'un mot déjà mis en forme en garde la forme ; il
  peut effacer ce mot, pas lui retirer sa mise en forme.
- **L'adulte garde toujours les trois commandes,** et peut retirer lui-même
  une mise en forme d'élève.
- **Pas de contrôle côté serveur pour ce réglage :** c'est un réglage
  pédagogique, non une protection. Le contrôle côté serveur reste celui des
  choix, des blocs protégés, des actions de jeu et des images.
- **Contenus complexes collés,** pour tous : tableau, liste, titre et lien
  deviennent des paragraphes de texte — une cellule ou une puce par
  paragraphe, un titre en paragraphe ordinaire, un lien réduit à son texte.
  Une image collée est écartée avec un message : les images passent par
  l'import de F10.

- **F04-AC34 — Désactivation sans nettoyage :** étant donné S015 où Alice a
  mis trois mots en gras, lorsque l'enseignant désactive la mise en forme
  des élèves, alors ces trois mots restent en gras dans la scène, Alice n'a
  plus les trois boutons ni leurs raccourcis, et l'enseignant, qui les
  garde, peut retirer ce gras.
- **F04-AC35 — Tableau et liste collés :** étant donné un texte Word
  contenant un titre, une liste de trois puces et un tableau de deux
  cellules, lorsqu'il est collé dans une scène, alors la scène reçoit six
  paragraphes de texte ordinaire, sans tableau, puce ni titre.
- **F04-AC36 — Image collée écartée :** étant donné un texte copié d'une
  page web avec une photographie, lorsqu'il est collé dans une scène, alors
  le texte est collé, l'image ne l'est pas et un message le dit.
Les choix intégrés au texte sont régis par
[F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène) et F06.1, notamment
la protection des phrases de choix selon le profil.

### F04.2 — Objets de l'histoire

**Idée du porteur, 1er octobre 2026, traitée dans l'entretien dédié du
2 octobre 2026 et validée dans son ensemble le même jour, avec ses points
différés.** Cette section couvre les objets, la feuille d'aventure, les
actions de jeu et le dé. Les livres dont on est le héros comportent souvent
des objets ; lorsque plusieurs élèves écrivent, un même objet doit porter le
même nom d'une scène à l'autre (« la clé d'argent » de S051).

**Retour d'usage du porteur, 2 octobre 2026 :** ses livres de classe ont
couvert toute l'étendue des règles : choix seuls ; objets conditionnant des
choix ; points de volonté et temps ; attributs, compétences et jets de dés.
La liste des objets était parfois longue et il ne se rappelait pas toujours
les noms exacts : l'incohérence des noms était un problème réel. Les consignes
au lecteur étaient écrites dans le fil du récit, dans un paragraphe à part mis
en valeur. Le livre contenait une feuille d'aventure.

**Décisions confirmées le 2 octobre 2026 :**

- **Liste tenue par l'enseignant :** en mode classe, l'enseignant alimente la
  liste « Objets de l'histoire », notamment pendant la préparation ; les élèves
  la consultent pendant l'écriture sans y ajouter directement. Un objet
  employé dans plusieurs chapitres est une décision commune.
- **Pas de moteur de jeu en ligne :** l'application ne vérifie ni les
  conditions ni les règles. La lecture en ligne doit néanmoins rester une
  expérience intéressante ; le porteur y voit le premier aperçu du produit
  pour de nouveaux utilisateurs, ce qui reste une hypothèse.

**Décisions confirmées le 2 octobre 2026 — périmètre de la première
livraison :** objets, feuille d'aventure, actions de jeu et dé entrent tous
dans la première livraison, sous une forme sans vérification par l'application.

- **Liste « Objets de l'histoire » :** nom et courte description de chaque
  objet, consultable pendant l'écriture. C'est une aide à la conception et à
  la cohérence des noms ; elle n'est jamais montrée au lecteur, ni dans le
  livre ni dans le lecteur en ligne, pour ne pas révéler les objets des
  chemins qu'il n'a pas pris.
- **Commande `/objet` :** elle propose la liste ; l'objet retenu est inscrit
  dans le texte comme du texte ordinaire, sans élément particulier de
  l'éditeur. Conséquences acceptées : renommer un objet dans la liste ne
  modifie pas les textes déjà écrits, et l'application ne sait pas où un
  objet est obtenu ni utilisé ; la recherche de F05 permet de le retrouver.
  Depuis le 17 octobre 2026, `/personnage` fait de même avec les personnages
  de l'histoire (F10.2).
- **Feuille d'aventure composée par l'adulte :** elle est facultative et
  propre à chaque histoire. L'adulte y ajoute, selon les règles de son livre,
  des sections de trois types :
  - *liste* : lignes à remplir par le lecteur (inventaire, compétences) ;
  - *compteurs* : un nom et une valeur de départ par compteur (volonté,
    temps, attributs) ;
  - *notes libres* : numéros découverts, mots de passe, indices.
  Chaque section porte un titre choisi par l'adulte. Une histoire à choix
  seuls n'a pas de feuille.
- **Feuille dans le livre et en ligne :** la même feuille est une page du
  livre imprimé selon
  [F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture) et
  une feuille que le lecteur remplit lui-même dans le lecteur en ligne de
  [F12.1](#f121--partager-une-version-du-récit). Rien n'est vérifié : le
  lecteur écrit ses objets, modifie ses compteurs et prend ses notes à la main.
- **Action de jeu :** paragraphe d'un type propre, distinct du récit et de la
  phrase de choix, dont le texte est libre (« Ajoute le couteau à ton
  inventaire. », « Retire un point de volonté à ton héros. »). Il est mis en
  valeur de la même façon dans le livre et dans le lecteur en ligne.
  L'application n'en connaît pas le sens : il ne porte ni lien, ni référence à
  un objet ou à un compteur, ni effet automatique. Conséquence acceptée : en
  ligne, le lecteur reporte lui-même l'action sur sa feuille et peut se
  tromper, comme sur papier.
- **Signe devant l'action (décidé par le porteur le 11 octobre 2026) :** le
  paragraphe d'action porte un signe, le crayon par défaut. Qui a le droit
  d'écrire l'action peut le changer d'un clic pour le dé, le sac ou le
  cœur, par exemple le dé quand on demande un lancer. Le signe ne dit rien
  à l'application, pas plus que le texte : c'est un repère pour le lecteur,
  le même dans la copie, le livre et le lecteur en ligne (F04-AC40). Une
  formule de la liste porte aussi le sien, choisi avec elle dans la
  préparation ou depuis la scène : l'action née de la formule le reprend,
  et se change ensuite comme toute action (demandé par le porteur le même
  jour, F04-AC41). Changer le signe d'une formule ne touche pas aux actions
  déjà écrites, comme pour son texte.
- **Dé :** outil de la feuille d'aventure du lecteur en ligne, activé par
  l'adulte pour le livre. Le résultat est affiché, jamais interprété : le
  lecteur lit la règle dans le passage et choisit lui-même la suite.

**Révisé le 25 octobre 2026, à la demande du porteur :** dans le lecteur en
ligne, une action de jeu qui nomme un objet de la liste de l'histoire propose
de le noter dans l'inventaire, ou de l'en rayer, d'un geste (F04-AC44). Seuls
les objets que l'action nomme sont proposés, jamais la liste entière, qui
dévoilerait les objets à venir : sa demande d'ouvrir la liste des objets au
lecteur lui a été déconseillée pour cette raison, et il a retenu ce geste.
L'objet est reconnu à la lecture, sans réglage de l'auteur : le verbe le plus
proche dit le geste (« ajoute », « prends », « te donne » notent ; « raye »,
« perds », « donne au passeur », « te prend » rayent) ; une action sans tel
verbe (« Si tu as la corde… ») ne propose rien. Rien n'est vérifié : le geste
se défait d'un second appui. Les listes de la feuille en ligne deviennent des
badges, rayés d'un clic (F04-AC45) ; le livre imprimé garde ses lignes.

**Différé après la première livraison :** action de jeu à effet déclaré pour
les compteurs (« Perds 2 points de volonté »), dont un bouton reporterait
l'effet sur la feuille en ligne ; lancer de dé
proposé à l'endroit du passage ; objet suivi dans le texte ; conditions
vérifiées, calculs automatiques et combats, écartés comme le moteur de jeu du
brief.

**Critères d'acceptation :**

- **F04-AC15 — Nom d'objet repris de la liste :** étant donné la liste
  contenant « la clé d'argent », lorsque Bilal saisit `/objet` dans S051 et
  retient cet objet, alors « la clé d'argent » est inscrit dans son texte
  comme du texte ordinaire, qu'il peut ensuite modifier librement.
- **F04-AC16 — Renommage sans effet sur les textes :** étant donné cet objet
  inscrit dans S051, lorsque l'enseignante le renomme « la clé d'argent
  terni » dans la liste, alors le texte de S051 est inchangé et la recherche
  de F05 permet de retrouver l'ancien nom.
- **F04-AC17 — Action de jeu mise en valeur partout :** étant donné le
  paragraphe d'action « Ajoute le couteau à ton inventaire. » dans S015,
  lorsque le livre est composé puis partagé, alors ce paragraphe est présenté
  à part du récit dans l'aperçu, le PDF et le lecteur en ligne, avec le même
  texte.
- **F04-AC18 — Aucun effet automatique :** étant donné ce paragraphe lu dans
  le lecteur en ligne, lorsque le lecteur ne note rien, alors sa feuille
  d'aventure reste inchangée et aucun choix ne lui est refusé.
- **F04-AC19 — Feuille à la carte :** étant donné un livre à points de
  volonté et objets, lorsque l'adulte compose une feuille avec une section de
  compteurs « Volonté : 5 » et une section de liste « Inventaire », alors le
  livre imprimé et le lecteur en ligne présentent ces deux sections, et
  aucune autre.
- **F04-AC20 — Liste d'objets cachée au lecteur :** étant donné une histoire
  de douze objets, lorsque le lecteur remplit son inventaire en ligne, alors
  aucun nom d'objet de la liste ne lui est proposé, sinon ceux qu'une action
  du passage nomme (F04-AC44, révisé le 25 octobre 2026).
- **F04-AC21 — Dé non interprété :** étant donné un livre où le dé est activé
  et le passage « Si tu fais 4 ou plus, rends-toi au 12 », lorsque le lecteur
  lance le dé et obtient 2, alors le résultat est affiché et les deux choix du
  passage restent activables.

**Décisions confirmées le 2 octobre 2026 — feuille en ligne et règles du
livre :**

- **Conservation de la feuille :** elle suit la reprise de lecture de
  [F12.1](#f121--partager-une-version-du-récit) : liée au profil pour l'élève
  identifié, afin qu'un poste partagé ne mêle pas les feuilles de deux
  élèves ; retenue par l'appareil pour le lecteur venu par le lien, sans
  compte. « Recommencer » remet la feuille à ses valeurs de départ ;
  « reprendre » la retrouve telle qu'elle était. La faisabilité de la
  conservation par profil, à vérifier selon F12.1, pèse davantage : une
  feuille perdue gêne plus qu'un marque-page perdu.
- **Règles du jeu :** la page « Comment lire ce livre » de
  [F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture) peut
  recevoir une partie « Règles du jeu » écrite par l'adulte, la même dans le
  livre imprimé et à l'écran. Il n'y a pas de seconde page « Comment jouer ».
- **Accès permanent en ligne :** dès que la version partagée comporte cette
  page, le lecteur en ligne y donne accès à tout moment, depuis la feuille
  d'aventure et hors d'elle, sans perdre le passage en cours. La présence de
  la page suffit ; aucun réglage de partage distinct n'est ajouté.

**Décisions confirmées le 2 octobre 2026 — droits et variantes :**

- **Qui écrit une action de jeu :** l'adulte, et l'élève au profil « écriture
  et organisation » dans son chapitre. L'élève au profil « écriture et
  propositions » ne dispose pas de la commande ; pour lui, un paragraphe
  d'action de jeu est un bloc protégé d'office, comme une phrase de choix
  selon [F06.1](#f061--attribution-des-chapitres-et-profils-de-participation) :
  il ne le modifie ni ne le supprime et écrit autour.
- **Paragraphe protégé :** l'enseignant peut en outre protéger une action de
  jeu comme tout paragraphe ; elle est alors intouchable pour les deux profils.
- **Mode personnel :** l'auteur adulte dispose de l'ensemble, sans protection.
- **Récit classique :** la liste d'objets et `/objet` y sont disponibles,
  utiles à la cohérence de tout récit ; il n'a ni feuille d'aventure, ni
  action de jeu, ni dé, ni partie « Règles du jeu ».

- **F04-AC22 — Feuilles distinctes sur poste partagé :** étant donné Alice
  et Bilal lisant le même livre partagé sur le même poste, chacun identifié à
  son tour, lorsque Bilal ouvre sa feuille après qu'Alice a noté « couteau »,
  alors sa feuille ne contient pas cet objet. Ce critère dépend de la
  faisabilité réservée en F12.1.
- **F04-AC23 — Recommencer :** étant donné une feuille dont le compteur
  « Volonté », parti de 5, vaut 2, lorsque le lecteur recommence le livre,
  alors « Volonté » vaut 5 et l'inventaire est vide ; lorsqu'il reprend sa
  lecture, alors la feuille est telle qu'il l'avait laissée.
- **F04-AC24 — Règles à portée de main :** étant donné un livre partagé dont
  « Comment lire ce livre » comporte des règles du jeu, lorsque le lecteur
  arrivé au passage 23 ouvre les règles puis les referme, alors il se
  retrouve au passage 23 avec sa feuille inchangée.
- **F04-AC25 — Action de jeu réservée :** étant donné Alice, profil
  « écriture et propositions », et Bilal, profil « écriture et organisation »,
  dans « La lisière », lorsque chacun cherche à ajouter une action de jeu,
  alors Bilal le peut et Alice n'en a pas la commande ; lorsqu'Alice
  sélectionne tout le texte d'une scène qui en contient une et le supprime,
  alors l'action de jeu demeure.
- **F04-AC26 — Récit classique :** étant donné un récit classique, lorsque
  l'auteur écrit une scène, alors `/objet` lui propose la liste et aucune
  commande d'action de jeu ni feuille d'aventure ne lui est proposée.

**Décisions confirmées le 2 octobre 2026 — listes, commandes et
presse-papiers :**

- **Formules d'action :** une liste « Formules d'action » du projet réunit
  les consignes récurrentes (« Retire un point de volonté à ton héros. »).
  Retour d'usage du porteur : son dernier livre en comptait une cinquantaine
  d'occurrences, qu'il fallait aller rechercher dans une autre scène pour les
  recopier. Elle est tenue par l'adulte, comme la liste des objets.
- **Commande `/action` :** `/action` ou le bouton « Action de jeu » créent un
  paragraphe d'action de jeu et proposent les formules de la liste, ou un
  paragraphe vide à écrire. La formule retenue est inscrite comme texte
  libre, modifiable sur place. Conséquence acceptée, comme pour les objets :
  corriger une formule dans la liste ne modifie pas les paragraphes déjà
  écrits ; la recherche de F05 permet de les retrouver.
- **Place des deux listes :** objets et formules sont une rubrique
  facultative de la préparation de
  [F02](#f02--préparer-le-récit-et-les-décisions-communes), où ils se décident
  avec la classe. Les élèves, qui n'accèdent pas à la préparation, consultent
  les objets depuis la page de la scène par `/objet` et un bouton « Objets »,
  en lecture seule ; les formules sont proposées par `/action` à qui en a le
  droit. L'adulte peut ajouter un objet ou une formule depuis la scène, sans
  la quitter. Depuis le 11 octobre 2026, ces deux listes s'ouvrent au
  curseur, celle des objets avec un champ pour la filtrer, et l'ajout se
  fait dans le panneau à droite du texte ([F05.2](#f05-panneau)) : l'objet
  créé s'écrit aussitôt dans le texte, la formule ajoutée est aussitôt
  employée. Pendant qu'on choisit la formule, l'action de jeu se lit en
  attente à la place qu'elle prendra, comme la phrase d'un choix (demandé
  par le porteur le même jour, F04-AC39).
- **Place de la feuille et des règles (révisé le 3 octobre 2026) :** la
  feuille d'aventure, le dé et la partie « Règles du jeu » se règlent dans
  cette même rubrique de la préparation : ils servent aux actions de jeu et
  à la lecture d'essai bien avant la mise en page. Les règles se corrigent
  aussi dans « Mettre en page », sous le texte de « Comment lire ce livre »
  qu'elles suivent à l'impression : c'est le même texte, ouvert à deux
  endroits (décidé par le porteur le 25 octobre 2026, pour corriger ce que
  l'on voit là où on le voit). La forme de leurs pages
  dans le livre (modèle ou image) reste avec les pages de présentation de
  F11.4, à la dernière tâche de « Mettre en page » selon
  [F11.6](#f116--trois-temps-pour-préparer-le-livre). La décision du
  2 octobre les plaçait dans la destination Livre.
- **Article et accord :** l'objet est enregistré tel qu'il s'écrit dans une
  phrase (« la clé d'argent ») et inséré tel quel ; l'auteur corrige à la
  main « de la clé » ou « sa clé ». Aucune grammaire automatique.
- **Presse-papiers et suppression :** les règles de robustesse des phrases de
  choix de [F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène)
  s'appliquent à l'action de jeu. Pour une personne autorisée, couper-coller
  la déplace et copier-coller la duplique. Pour une personne non autorisée,
  le récit est collé et l'action de jeu est écartée avec un message, sans
  être convertie en texte ordinaire ; une suppression épargne l'action. Vers
  l'extérieur, elle sort en texte simple ; un texte venu de l'extérieur ne
  crée jamais d'action de jeu.

- **F04-AC27 — Formule reprise de la liste :** étant donné la formule
  « Retire un point de volonté à ton héros. » dans la liste, lorsque
  l'enseignante saisit `/action` dans S015 et la retient, alors un paragraphe
  d'action de jeu portant ce texte est créé, sans qu'elle ait ouvert une
  autre scène ; elle peut ensuite y remplacer « un point » par « deux points ».
- **F04-AC28 — Objets consultés par l'élève :** étant donné Alice, qui
  n'accède pas à la préparation, lorsqu'elle utilise le bouton « Objets »
  dans sa scène, alors elle lit les noms et descriptions des objets et ne
  peut ni en ajouter ni en modifier.
- **F04-AC29 — Objet ajouté depuis la scène :** étant donné l'enseignante
  dans S051, lorsqu'elle ajoute « la lanterne sourde » par `/objet`, alors
  l'objet figure dans la liste de la préparation et elle n'a pas quitté S051.
- **F04-AC39 — Action en attente :** étant donné le curseur dans le premier
  paragraphe de S015, lorsque l'enseignante saisit `/action`, alors une
  action de jeu en attente se lit sous ce paragraphe, avec l'invite « Ce que
  le lecteur fait sur sa feuille d'aventure » ; lorsqu'elle surligne
  « Retire un point de volonté à ton héros. », alors l'action en attente
  porte cette formule ; lorsqu'elle la retient, alors l'action de jeu prend
  cette place et plus rien n'est en attente.
- **F04-AC40 — Signe devant l'action :** étant donné l'action « Lance le
  dé. » dans S015, précédée du crayon, lorsque l'enseignante choisit le dé
  parmi les quatre signes proposés sous l'action, alors le dé la précède et
  le reste après enregistrement ; lorsqu'elle revient au crayon, alors
  l'action est de nouveau précédée du crayon ; Alice, profil « écriture et
  propositions », ne peut pas changer le signe d'une action.
- **F04-AC41 — Signe d'une formule :** étant donné la formule « Lance le
  dé. » ajoutée à la liste avec le dé pour signe, lorsque Bilal, profil
  « écriture et organisation », la retient par `/action`, alors l'action de
  jeu est précédée du dé ; lorsque l'enseignante change ensuite le signe de
  la formule pour le cœur, alors l'action déjà écrite garde le dé ; une
  formule ajoutée sans signe choisi porte le crayon.
- **F04-AC30 — Collage sans droit :** étant donné Alice, profil « écriture et
  propositions », ayant copié un paragraphe de récit et une action de jeu,
  lorsqu'elle les colle dans sa scène, alors le paragraphe de récit est
  collé, l'action de jeu ne l'est pas et un message le lui indique.

**Limite acceptée :** rien n'empêche un élève d'écrire « Ajoute le couteau à
ton inventaire » dans un paragraphe de récit. Ce texte n'est pas mis en
valeur ; la relecture de F07 le rattrape.

**Décisions confirmées le 2 octobre 2026 — pendant la conception des écrans :**

- **Dé :** l'adulte règle pour son livre aucun dé, un dé ou deux dés à six
  faces. Avec deux dés, le lecteur voit les deux faces et leur total, sans
  interprétation. Les autres dés restent différés.
- **Compteurs en ligne :** le lecteur les modifie par « + » et « − ». Il n'y
  a pas de maximum ; la valeur ne descend pas sous zéro. C'est une borne
  d'affichage, pas une règle de jeu : rien ne se produit à zéro.
- **Place de la feuille imprimée :** la page « Feuille d'aventure » suit
  « Comment lire ce livre » et précède le récit.

- **F04-AC31 — Dé réglé par l'adulte :** étant donné un livre réglé sur deux
  dés, lorsque le lecteur les lance en ligne et obtient 3 et 5, alors il voit
  les deux faces et le total 8, et tous les choix du passage restent
  activables ; réglé sur aucun dé, le lecteur en ligne n'en propose pas.
- **F04-AC32 — Compteur jamais négatif :** étant donné « Volonté » à 0,
  lorsque le lecteur veut encore retirer un point, alors la valeur reste 0,
  aucun message de fin n'apparaît et la lecture continue.

- **Lecture d'essai (décision du 2 octobre 2026) :** la feuille d'aventure et
  le dé sont disponibles dans le playtest de [F09.1](#f091--playtest), pour
  l'adulte comme pour l'élève, sans conservation : chaque nouveau test repart
  des valeurs de départ.
- **Scènes voisines (décision du 2 octobre 2026) :** les extraits de
  [F04.3](#f043--aperçu-des-scènes-voisines-pendant-lécriture) ne montrent
  pas les actions de jeu ; ils servent au raccord du récit.

- **Contrôle de F09.2 (décision du 2 octobre 2026) :** aucun contrôle ne
  porte sur les actions de jeu ni sur la feuille. Un simple rappel « à
  savoir », jamais bloquant, signale un livre contenant des actions de jeu
  sans feuille d'aventure. Il figure dans les contrôles du livre, replié au
  pied de la fiche de « Vérifier les chemins » (précisé le 14 octobre 2026),
  et il est répété dans la demande du PDF définitif et du partage ; il n'apparaît ni
  dans la page de scène ni dans le suivi, car la feuille peut être composée
  à la fin de l'écriture. Les commandes d'action de jeu restent disponibles
  sans feuille.

- **F04-AC33 — Rappel tardif et discret :** étant donné un livre de sept
  actions de jeu sans feuille d'aventure, lorsque l'enseignante écrit dans
  une scène, alors aucun message ne le lui signale ; lorsqu'elle ouvre les
  contrôles du livre ou demande le PDF définitif, alors le rappel est affiché
  et le PDF reste possible.

Les écrans sont proposés dans la
[maquette](design.md#objets-feuille-daventure-actions-de-jeu-et-dé).

**Décidé le 3 octobre 2026 en
[F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture) :**
la feuille imprimée peut être remplacée par une image, une feuille composée
plus longue qu'une page continue sur la suivante sans couper une section, et
des dés peuvent être imprimés en bas des pages de droite du récit.

**Décision confirmée le 15 octobre 2026 — lignes d'une liste sur papier :**
arbitré à l'entretien de l'étape 6 du
[plan](plan.md#étape-6--composer-et-imprimer-le-livre), sans réglage. Sur
la feuille imprimée, les sections de liste et de notes libres se partagent
la place qui reste sur la page, au moins cinq lignes chacune, espacées de
8 mm pour l'écriture d'un enfant ; les notes libres sont un cadre sans
lignes. Une feuille qui ne tient pas sur une page continue sur la suivante
sans couper une section, et chaque liste garde alors huit lignes. En ligne,
une liste n'a pas de nombre de lignes. Alternative écartée : un nombre de
lignes par liste fixé dans la préparation, un réglage de plus.

- **F04-AC42 — Liste qui remplit la page :** étant donné une feuille d'un
  compteur « Volonté : 5 » et d'une liste « Inventaire », lorsque le livre
  est composé, alors « Inventaire » s'étend jusqu'au bas de la page en
  lignes espacées de 8 mm ; avec cinq sections dont la quatrième ne tient
  plus, alors elle commence sur la page suivante et chaque liste porte huit
  lignes.

**Décision confirmée le 16 octobre 2026 — feuille commencée et mise à jour
du partage** (entretien de l'étape 7 du
[plan](plan.md#étape-7--partager-et-lire-en-ligne)) : quand l'adulte met à
jour la version partagée, la feuille d'un lecteur déjà commencée suit les
sections et les compteurs par leur identité. Ceux qui existent encore gardent
les valeurs du lecteur, même renommés ; une section ou un compteur nouveau
part de sa valeur de départ ; une section ou un compteur retiré disparaît. Aucun
message ne le signale. La reprise de lecture suit la même règle en
[F12.1](#f121--partager-une-version-du-récit). Alternative écartée : remettre
toutes les feuilles à zéro à chaque mise à jour, qui aurait effacé celles
d'une classe en pleine lecture pour une coquille corrigée.

- **F04-AC43 — Feuille gardée après une mise à jour :** étant donné Alice
  dont la feuille porte « Volonté : 2 » et « couteau » dans l'inventaire,
  lorsque l'enseignant ajoute un compteur « Temps : 10 » et met à jour le
  partage, alors Alice retrouve « Volonté : 2 », « couteau » et « Temps : 10 » ;
  lorsqu'il retire ensuite la section « Inventaire » et met à jour, alors la
  section disparaît de sa feuille et « Volonté » vaut toujours 2.
- **F04-AC44 — Objet noté depuis l'action :** étant donné la liste « la
  corde », « la lanterne » et l'action « Ajoute la corde à ton inventaire. »,
  lorsque le lecteur en ligne lit le passage, alors un bouton « Corde » suit
  l'action, et aucun pour la lanterne ; lorsqu'il l'appuie, alors « Corde »
  s'inscrit dans la liste de la feuille appelée inventaire, sac ou objets (la
  première liste à défaut) et le bouton se coche ; un second appui la raye.
  Étant donné « Raye la corde de ton inventaire. », alors le bouton la raye ;
  étant donné « Si tu as la corde, rends-toi au 12. », alors rien n'est
  proposé. Le PDF et la version partagée n'en gardent rien.
- **F04-AC45 — Inventaire en badges :** étant donné l'inventaire en ligne de
  Lou, lorsqu'il écrit « pièce d'or » dans le champ et l'ajoute, alors un
  badge « pièce d'or » s'affiche, et un nom déjà noté ne se répète pas ;
  lorsqu'il clique ce badge, alors il est rayé, et « Remettre » le rend.

**Questions ouvertes :** présentation de la feuille et du dé sur téléphone.

### F04.3 — Aperçu des scènes voisines pendant l'écriture

**Idée du porteur, 2 octobre 2026.** Chaque scène est écrite sans que son
auteur voie d'où arrive le lecteur ni où il repart ; les enchaînements d'une
scène à l'autre en souffrent. Montrer, à la demande, la fin de la scène
précédente et le début de la scène suivante aide à soigner ces transitions
sans quitter la page de la scène.

**Acteurs et accès :** toute personne qui ouvre une scène, adulte ou élève,
pour l'écrire, la reprendre ou la relire. Modes personnel et classe, récit
classique et récit à choix.

**Décisions confirmées le 2 octobre 2026 :**

- **Scènes voisines :** dans un récit à choix, les scènes précédentes sont
  celles dont un choix ou une liaison cachée mène à la scène ouverte ; les
  scènes suivantes sont les destinations de ses choix et de ses liaisons
  cachées. Dans un récit classique, ce sont la scène précédente et la scène
  suivante dans l'ordre du plan de
  [F03.1](#f031--histoire-parties-chapitres-et-scènes), y compris d'un
  chapitre à l'autre.
- **Extrait seulement :** l'aperçu montre la fin de la scène précédente et le
  début de la scène suivante, pas leur texte entier.
- **Place :** l'extrait de la scène précédente s'affiche avant le texte de la
  scène ouverte et celui de la scène suivante après, dans la continuité de la
  lecture. Il se distingue du texte de la scène : il est en lecture seule, le
  curseur n'y entre pas, et il ne fait partie ni du texte enregistré, ni d'une
  remise, ni du livre.
- **Une voisine à la fois :** lorsque plusieurs scènes précèdent ou suivent,
  une seule est affichée de chaque côté ; l'auteur passe de l'une à l'autre à
  volonté pour les voir toutes.
- **Seulement s'il y a du texte :** une scène voisine sans texte n'a pas
  d'extrait.
- **Préférence de la personne :** une case « Afficher les scènes voisines »
  est conservée avec le compte de l'adulte ou le profil de l'élève. Elle vaut
  pour toutes ses scènes et tous ses projets, et le suit d'un poste à l'autre.
- **Limites de lecture des élèves :** l'aperçu respecte
  [F06.2](#f062--lecture-et-découverte-du-récit). Un élève ne reçoit aucun
  extrait d'une scène d'un chapitre qui ne lui est pas attribué, y compris
  lorsqu'elle est reliée à sa scène par un raccord ou une liaison cachée.
- **Aucun droit nouveau :** l'aperçu ne permet de modifier ni la scène
  voisine ni le lien qui y mène.

**Précisions confirmées le 2 octobre 2026, sur recommandation :**

- **Valeur par défaut :** la case est cochée par défaut. L'aide ne sert que si
  on la voit, et l'extrait est court ; chacun peut la décocher.
- **Passer d'une voisine à l'autre :** des onglets nommés par la référence de
  chaque scène, plutôt que des flèches seules, pour voir d'emblée combien de
  scènes précèdent ou suivent. Avec une convergence, le risque est d'écrire
  une ouverture qui ne convient qu'à la première scène affichée. Aucun
  défilement automatique. Les onglets des scènes précédentes sont au-dessus de
  leur extrait et ceux des scènes suivantes en dessous, pour que rien ne
  sépare les extraits du texte de la scène.
- **Contenu de l'extrait :** pour la scène précédente, son dernier paragraphe
  de récit suivi de la phrase de choix qui mène à la scène ouverte, soit ce que
  le lecteur lit juste avant d'arriver ; pour la scène suivante, son premier
  paragraphe de récit, accompagné du libellé du choix qui y conduit. La
  référence, le titre de travail et l'état de la scène voisine accompagnent
  l'extrait, qui porte sur son texte courant.
- **Voisine sans texte ou hors périmètre :** une ligne sans extrait, pour
  savoir qu'elle existe : référence et titre si la personne peut la lire,
  « autre chapitre » et son titre public sinon, comme le repère de destination
  de [F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène).

**Décisions confirmées le 10 octobre 2026,** à l'entretien de l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix) ; les trois
premières étaient des propositions du 2 octobre :

- **Lire davantage :** le lien « Ouvrir » mène à la page de la scène
  voisine, selon les droits de la personne ; aucun texte entier n'est déplié
  sur place.
- **Ordre des onglets :** scènes suivantes dans l'ordre des choix de la
  scène ; scènes précédentes dans l'ordre du plan.
- **Liaison cachée dont l'autre bout est hors du périmètre de l'élève :**
  elle n'apparaît pas dans les scènes voisines, ni avant ni après, puisque
  F05.2 ne lui en donne que le numéro. Il garde le repère « Ton énigme doit
  conduire au numéro 38 ».
- **Liaison cachée dans le périmètre de la personne :** la voisine s'affiche
  comme les autres, avec la mention « lien caché » ; l'extrait de la scène
  précédente s'arrête à son dernier paragraphe de récit, sans phrase de
  choix.
- **Lecture de l'histoire ouverte (F06.2) :** l'élève reçoit les extraits
  des voisines des autres chapitres, en lecture seule, avec référence, titre
  et « Ouvrir ». Le réglage refermé, il retrouve la ligne « Autre
  chapitre ».
- **Note de l'enseignant :** elle ne figure dans aucun extrait (F05.2).

**Critères d'acceptation sur les éléments confirmés :**

- **F04-AC06 — Extraits de part et d'autre :** étant donné S015 dont le choix
  mène à S018, et S014 dont un choix mène à S015, toutes trois rédigées,
  lorsque l'enseignante ouvre S015 avec l'aperçu activé, alors elle lit la fin
  de S014 avant le texte de S015 et le début de S018 après, sans pouvoir les
  modifier depuis cette page.
- **F04-AC07 — Plusieurs scènes précédentes :** étant donné S018 atteinte
  depuis S015 et S016, lorsque l'aperçu est affiché, alors un seul extrait
  précède le texte et l'auteur peut afficher l'autre à sa place.
- **F04-AC08 — Préférence conservée :** étant donné Alice ayant décoché
  « Afficher les scènes voisines » sur un poste, lorsqu'elle s'identifie le
  lendemain sur un autre poste et ouvre une autre scène, alors les extraits ne
  sont pas affichés ; la préférence de Bilal est inchangée.
- **F04-AC09 — Voisine hors périmètre :** étant donné Bilal chargé de S017,
  dont le choix mène à S021 dans un chapitre qui ne lui est pas attribué,
  lorsqu'il ouvre S017 avec l'aperçu activé, alors aucun extrait de S021 ne
  lui est montré.
- **F04-AC10 — Extrait hors du texte :** étant donné l'aperçu affiché dans
  S015, lorsqu'Alice remet sa scène ou que le livre est composé, alors la
  remise et le passage imprimé ne contiennent que le texte de S015.
- **F04-AC11 — Voisine vide :** étant donné S018 sans texte, lorsque S015 est
  ouverte avec l'aperçu activé, alors aucun extrait de S018 n'est affiché ;
  une ligne indique sa référence et son titre.
- **F04-AC13 — Activé par défaut :** étant donné une personne qui n'a jamais
  touché à la case, lorsqu'elle ouvre une scène dotée de voisines rédigées,
  alors leurs extraits sont affichés.
- **F04-AC14 — Phrase qui mène ici :** étant donné S014 dont le choix « Suivre
  le chant » mène à S015, lorsque S015 est ouverte avec l'aperçu activé, alors
  l'extrait de S014 se termine par la phrase de ce choix, telle que le livre
  l'affiche.
- **F04-AC12 — Récit classique :** étant donné un récit classique où S015
  suit S014 et précède S016 dans le plan, lorsque l'auteur ouvre S015 avec
  l'aperçu activé, alors il lit la fin de S014 avant son texte et le début de
  S016 après.

- **F04-AC37 — Liaison cachée hors périmètre :** étant donné Sacha chargé
  de S055, dont une liaison cachée mène à S062 dans un chapitre qui ne lui
  est pas attribué, lorsqu'il ouvre S055 avec l'aperçu activé, alors rien
  ne mentionne S062 parmi les scènes voisines ; l'enseignante y lit le
  début de S062 avec la mention « lien caché ».
- **F04-AC38 — Lecture ouverte :** étant donné Bilal chargé de S017, dont
  le choix mène à S021 dans un chapitre qui ne lui est pas attribué, et la
  lecture de l'histoire ouverte, lorsqu'il ouvre S017, alors il lit le
  début de S021 sans pouvoir l'écrire ; le réglage refermé, il lit « Autre
  chapitre » et le titre de ce chapitre, sans extrait.

**Questions ouvertes :** affichage pendant la relecture d'une remise
(étape 4 du plan) ; présentation sur
téléphone ; emploi éventuel de ces extraits comme contexte des aides IA de
F13, qui n'est pas décidé ici.

## F05 — Retrouver les scènes et relier les choix

**Besoin exprimé :** dans une histoire comportant beaucoup de scènes, un
libellé tel que « Faire demi-tour » ne suffit pas à retrouver la destination.
Le porteur utilisait souvent l'action du choix comme titre du passage ; cette
habitude devient ambiguë lorsque l'action se répète ou que plusieurs chemins
convergent. La recherche doit rester utile sans consommer d'IA à chaque usage.

**Décision confirmée le 1er octobre 2026 — phrase de choix et renvoi :**
elle remplace la forme retenue le 30 septembre, où le choix était un passage
du texte auquel la composition ajoutait le renvoi. Cette forme laissait une
phrase incomplète à l'écran lorsque le renvoi en portait le verbe.

- **Renvoi :** un choix est un renvoi inséré dans le texte et relié à une scène
  de destination. Il affiche le numéro de cette scène, calculé par la
  composition et jamais saisi à la main.
- **Phrase de choix :** le renvoi se trouve dans une phrase adressée au
  lecteur, qui occupe un paragraphe à elle seule (précisé le 1er octobre 2026
  en [F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène)). Le livre imprimé, le playtest et le lecteur en ligne affichent le
  même texte ; seul le renvoi change de nature, numéro imprimé sur papier,
  élément activable à l'écran.
- **Phrase automatique :** à la création d'un choix, l'auteur saisit un libellé,
  de préférence une action à l'infinitif, par exemple « Prendre la clé » ;
  sans libellé, le choix est une suite, « Rends-toi au 12. »
  ([F05.2](#f05-suite), 14 novembre 2026). L'application compose la phrase avec une construction et la formule de renvoi
  du livre de [F11.5](#f115--ordre-imprimé-et-numérotation-du-récit-à-choix) :
  « Prendre la clé : rends-toi au 12. » Tant que la phrase reste automatique,
  un changement de formule du livre s'y applique. **Ajouté le 18 octobre 2026,**
  pour un livre écrit au « vous » (F13, « Pour l'IA, notre façon d'écrire ») : les
  formules « rendez-vous au 12 » et « allez au 12 », avec lesquelles « Si tu veux
  prendre la clé » devient « Si vous voulez prendre la clé ».
  - **F05-AC58 — Renvoi au « vous » :** étant donné la formule « rendez-vous au
    12 », lorsque l'auteur crée le choix « Plonger la main » en construction « Si… »,
    alors la phrase est « Si vous voulez plonger la main, rendez-vous au 17. ».
- **Constructions :** les réglages du projet proposent quelques constructions
  à cocher : « Prendre la clé : … », toujours disponible et cochée par défaut,
  « Pour prendre la clé, … », « Si tu veux prendre la clé, … », « Prendre la
  clé ? … ». Si plusieurs sont cochées, l'une est tirée au hasard à la création
  de chaque choix, puis conservée : la phrase ne change pas d'un export à
  l'autre. Modifier ces réglages ne réécrit pas les phrases existantes ; une
  commande permet de régénérer la phrase d'un choix. L'application ne contrôle
  pas la grammaire ; les constructions autres que la première supposent un
  libellé commençant par un verbe.
- **Flèche (décision du 10 octobre 2026) :** avec la formule « → 12 », seule
  la première construction sert : « Prendre la clé → 12 ». Les autres ne se
  lisent pas avec une flèche (« Pour prendre la clé, → 12. ») ; elles sont
  grisées dans la rubrique « Phrases de choix », qui le dit, et restent
  cochées pour le jour où la formule redevient une formule en mots.
- **Phrase personnalisée :** l'auteur peut modifier la phrase automatique ou
  écrire lui-même une phrase et y insérer un ou plusieurs renvois, chacun avec
  sa destination : « Si tu as la clé, va au 12 ; sinon, va au 31. » La formule
  du livre ne s'applique plus à cette phrase.
- **Libellé conservé :** le libellé reste attaché au choix pour le graphe, la
  recherche de destination et l'aide de F13.3. Pour un renvoi inséré dans une
  phrase personnalisée sans libellé saisi, la phrase en tient lieu. Une
  suite, choix sans libellé, se nomme « Suite », même modifiée
  ([F05.2](#f05-suite), 14 novembre 2026).
- **Titre prérempli :** lorsqu'une scène est créée depuis un choix, son titre
  de travail est prérempli avec le libellé. Titre et libellé évoluent ensuite
  séparément, sans synchronisation. Depuis une suite, le titre se demande
  dans un champ vide (F05-AC61).
- **Activation à l'écran :** une phrase de choix à un seul renvoi est
  activable en entier ; dans une phrase à plusieurs renvois,
  chaque numéro est activable.

La protection de la phrase de choix relève de F06.1. La création et la
modification d'un choix dans la scène sont détaillées en
[F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène). L'insertion, la
sélection, le copier-coller et la suppression partielle d'une phrase de choix
dans l'éditeur ont été éprouvées par le prototype du 2 octobre 2026 ; ses
verdicts et réserves sont dans
[l'architecture](architecture.md#résultats-du-prototype-de-léditeur-2-octobre-2026).

- **F05-AC09 — Deux renvois dans une phrase :** étant donné la phrase
  personnalisée « Si tu as la clé d'argent, ouvre la porte au [B] ; sinon,
  déchiffre les symboles au [C]. », B portant le n° 33 et C le n° 36, lorsque
  le livre est composé, alors il imprime « Si tu as la clé d'argent, ouvre la
  porte au 33 ; sinon, déchiffre les symboles au 36. » ; le playtest et le
  lecteur en ligne affichent la même phrase, et activer 33 conduit à B.
- **F05-AC10 — Phrase automatique :** étant donné un livre réglé sur la formule
  « rends-toi au » et la seule construction par défaut, lorsque l'auteur crée
  un choix de libellé « Suivre le chant » vers une scène portant le n° 9, alors
  la phrase « Suivre le chant : rends-toi au 9. » figure dans le texte ; s'il
  choisit ensuite la formule « va au », elle devient « Suivre le chant : va
  au 9. ».
- **F05-AC43 — Flèche et constructions :** étant donné un livre dont la
  formule est « → 12 » et où « Pour… » est cochée, lorsqu'un choix est créé,
  alors sa phrase est « Prendre la clé → 12 », jamais « Pour prendre la clé,
  → 12. » ; lorsque l'adulte revient à « rends-toi au 12 », alors « Pour… »
  est de nouveau cochée et sert aux choix suivants.
- **F05-AC11 — Construction conservée :** étant donné trois constructions
  cochées et un choix créé avec « Si tu veux suivre le chant, rends-toi au 9. »,
  lorsque le livre est réexporté ou qu'une construction est décochée, alors
  cette phrase reste identique tant que l'auteur ne la régénère pas.
- **F05-AC12 — Titre prérempli :** étant donné un choix de libellé « Prendre
  la clé » dont la destination est créée à cette occasion, lorsque la scène
  apparaît, alors son titre proposé est « Prendre la clé » et reste modifiable
  sans changer le libellé.

**Socle confirmé pour la première livraison :**

- Distinguer le libellé du choix, adressé au lecteur, et le titre de travail
  de la scène, qui décrit le passage de destination. Favoriser un titre court
  associant lieu et événement distinctif, sans imposer une syntaxe rigide.
- Présenter partie, chapitre, référence courte stable de scène
  et titre ; cette
  référence n'est pas le numéro attribué lors de la composition imprimée.
  Exemple : « Tour · S042 · Cour — porte condamnée ». Un changement de titre
  ne change pas les liens ; deux titres identiques restent possibles.
- Pour choisir une destination existante, rechercher dans les titres,
  consignes et textes accessibles, filtrer par chapitre et consulter un aperçu
  avant de confirmer le lien. L'accès aux résultats et aperçus respecte F06,
  sans révéler les titres de scènes, consignes, textes ou extraits d'un
  chapitre non attribué. Le titre et l'image de repérage du chapitre
  peuvent rester visibles sur sa carte selon F03.1 ; cela ne donne pas accès
  à ses scènes comme destinations consultables.
- En mode personnel, l'auteur dispose du même repérage. En récit classique,
  les titres et la recherche aident à retrouver les passages sans créer de choix.

**Aide IA confirmée, facultative :** demander ponctuellement une suggestion
de titre à partir de la consigne ou d'un extrait pertinent ; l'adulte peut
la retoucher avant de l'appliquer. Le titre retenu est conservé. La navigation,
la recherche et chaque frappe ne déclenchent pas de génération. Lors de l'aide
aux choix de F13.3, les titres des nouvelles destinations sont proposés dans
la même réponse que les choix, en un seul appel IA pour cette génération.
Le contexte local est privilégié ; envoyer tout le livre à chaque renommage n'est pas
justifié. Le coût réel et la qualité restent à mesurer ultérieurement.

**Décidé le 17 octobre 2026, entretien de l'étape 8 (recommandation
acceptée) :** un ✦ à côté du titre de la scène, pour l'adulte. L'IA propose un
titre d'après la consigne, ou d'après le début du texte s'il existe.
**Révisé par le porteur le 17 octobre 2026,** à l'essai du lot 3 : les trois
titres d'une demande s'affichent ensemble, pour les comparer, dans une liste
ouverte sous le titre (et non un à un dans une bande) ; un clic sur un titre
l'utilise, « D'autres titres » redemande, « Laisser », Échap ou un clic ailleurs
ne changent rien (F05-AC04).

**Critères d'acceptation :**

- **F05-AC01 — Destinations distinctes :** étant donné deux choix « Faire demi-tour » menant respectivement à la cour
  et au carrefour, lorsque l'adulte choisit la destination, alors il distingue
  les passages par leur chapitre, leur titre et leur aperçu, sans appel IA
  (la référence n'y figure plus depuis le 11 octobre 2026, voir F05.2).
- **F05-AC02 — Renommage sans rupture :** étant donné une scène renommée, lorsque ses choix entrants sont suivis,
  alors ils conduisent toujours à cette même scène, sans duplication.
- **F05-AC03 — Recherche autorisée :** étant donné un élève sans accès au chapitre du dénouement et la lecture ouverte de F06.2 désactivée, lorsqu'il cherche
  un mot présent uniquement dans le texte d'une scène de ce chapitre,
  alors aucun résultat ni extrait
  de ses scènes ne lui est révélé. Le titre public de sa carte reste distinct
  des titres et extraits des scènes.
- **F05-AC04 — Refus du titre proposé :** étant donné un titre proposé par l'IA, lorsque l'adulte refuse la proposition,
  alors le titre courant, le texte et les relations du récit restent inchangés.

**Décision confirmée le 10 octobre 2026 — ce que la recherche montre à un
élève :** arbitré à l'entretien de l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix). Le renommage
est décidé le même jour en
[F06.1](#f061--attribution-des-chapitres-et-profils-de-participation) :
l'adulte, et l'élève « écriture et organisation » dans son chapitre.

- **Destination d'un choix :** l'élève « écriture et organisation » ne se
  voit proposer que les scènes du chapitre où il écrit, même si la lecture
  de l'histoire est ouverte (F06.2) : un lien vers un autre chapitre est un
  raccord, réservé à l'enseignant. Chaque résultat donne la référence, le
  titre, l'extrait trouvé et l'état.
- **Champ « Rechercher une scène » de l'élève :** sur sa page d'histoire, le
  même champ que celui de l'adulte dans « Parties et chapitres » (F03.1). Il
  cherche dans les titres et les textes des chapitres que l'élève peut
  lire : les siens, ou tous quand la lecture est ouverte. Les consignes ne
  sont cherchées que dans ses chapitres. Rien d'un chapitre fermé
  n'apparaît, pas même un titre de scène (F05-AC03).
- **Alternative écartée :** aucune recherche générale côté élève, qui
  l'obligerait à ouvrir les scènes une à une pour retrouver un passage.

- **F05-AC47 — Destinations de son chapitre seulement :** étant donné
  Bilal, profil « écriture et organisation » dans « La lisière », et la
  lecture de l'histoire ouverte, lorsqu'il cherche la destination d'un
  choix, alors seules des scènes de « La lisière » lui sont proposées.
- **F05-AC48 — Recherche de l'élève :** étant donné Alice attribuée à « La
  lisière », lorsqu'elle écrit « lanterne » dans « Rechercher une scène »,
  alors les scènes de « La lisière » dont le titre, le texte ou la consigne
  contient ce mot s'affichent sous leur chapitre ; la lecture ouverte y
  ajoute les scènes des autres chapitres trouvées par leur titre ou leur
  texte, jamais par leur consigne.

**Approfondissements différés :** présentation des aperçus. Aucune
recherche sémantique, génération globale
de résumés ni réorganisation automatique du graphe n'est décidée.

### F05.1 — Liaisons cachées par énigme

**Besoin confirmé le 30 septembre 2026 :** dans un récit à choix, une scène
peut conduire à la suite sans choix écrit : le lecteur doit trouver où
poursuivre, par exemple en résolvant une énigme qui donne le numéro du
passage suivant ou l'entrée du chapitre suivant. Cette liaison n'apparaît
pas dans le texte comme une option, mais elle fait partie des chemins du récit.
Elle doit être prise en compte par les contrôles de F09.2, le playtest de
F09.1, le graphe et la composition de F11.

**Décisions confirmées le 30 septembre 2026 :**

- **Liaison cachée :** l'adulte déclare, depuis une scène A, un lien vers une
  scène B qui n'est pas affiché comme un choix. Une scène peut porter à la fois
  des choix et une ou plusieurs liaisons cachées.
- **Chemin à part entière :** la liaison cachée compte dans les contrôles de
  [F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif). B atteinte
  par ce lien n'est pas inaccessible ; une scène dont la seule suite est une
  liaison cachée n'est pas une scène sans issue ; une destination absente,
  supprimée ou exclue bloque le PDF définitif comme pour un choix. Le graphe
  la montre, distinguée visuellement des choix.
- **Numéro fixé de la destination :** le numéro imprimé de B doit rester celui
  que l'énigme permet de trouver. Par défaut, lorsque l'adulte déclare la
  liaison, le numéro actuel de B est fixé et l'adulte écrit son énigme à partir
  de ce numéro. Il peut aussi saisir lui-même le numéro que donne son énigme ;
  la composition place alors B à ce numéro. Ce numéro fixé prime sur le
  mélange de [F11.5](#f115--ordre-imprimé-et-numérotation-du-récit-à-choix).
- **Numéro devenu impossible :** un conflit entre deux numéros fixés, ou un
  numéro supérieur au nombre de passages après des exclusions, bloque le PDF
  définitif. Contrairement à un ajustement de présentation, l'erreur enverrait
  le lecteur vers un mauvais passage.
- **Responsabilité :** seul l'adulte crée, modifie ou retire une liaison cachée,
  comme les autres raccords réservés à l'enseignant en F06.1. En mode personnel,
  l'auteur adulte en dispose.
- **Playtest :** la liaison est jouable par une action distincte des choix,
  selon [F09.1](#f091--playtest) : depuis le 14 octobre 2026, le numéro
  trouvé s'y saisit, comme dans le lecteur en ligne.
- **Lecture en ligne :** le lecteur de F12 permet de rejoindre la suite d'une
  énigme en saisissant le numéro trouvé, selon les règles de
  [F12.1](#f121--partager-une-version-du-récit).

Le récit classique n'est pas concerné : il n'a ni choix ni renvois.

**Critères d'acceptation :**

- **F05-AC05 — Énigme non signalée comme impasse :** étant donné la scène
  « La porte aux symboles », sans choix écrit et dotée d'une liaison cachée
  vers « La salle des brumes », lorsque les contrôles s'exécutent, alors
  aucune des deux n'est signalée comme sans issue ou inaccessible pour ce motif.
- **F05-AC06 — Numéro conservé :** étant donné une liaison cachée vers B qui
  porte le n° 27, lorsque l'adulte ajoute une scène dans la même partie et
  réexporte, alors B reste au n° 27.
- **F05-AC07 — Numéro saisi :** étant donné une énigme dont la réponse est 31,
  lorsque l'adulte saisit ce numéro pour la liaison vers B, alors B porte le
  n° 31 au prochain export.
- **F05-AC08 — Numéro impossible :** étant donné une liaison cachée vers B
  au n° 40 fixé, lorsque l'adulte exclut deux scènes et que le livre ne compte
  plus que 38 passages, alors le PDF définitif est bloqué et le problème désigne
  la liaison ; le PDF de travail le signale à sa place.

**Précisé le 10 octobre 2026 en
[F11.5](#f115--ordre-imprimé-et-numérotation-du-récit-à-choix) :** le numéro
fixé appartient à la scène de destination, qui le garde quand sa dernière
liaison cachée est retirée, jusqu'à « Libérer le numéro » ; la même fiche
fixe le numéro d'une scène où ne mène aucune liaison.

**Questions ouvertes :** passage piège en cas de mauvaise réponse, laissé à
l'auteur ; information de l'élève qui rédige lui-même une énigme sur le numéro
à obtenir, décidée en F05.2. La déclaration depuis la scène et le repère de la liaison
sont décidés en [F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène).

### F05.2 — Créer et modifier un choix dans la scène

**Objectif :** créer, placer et faire évoluer les choix depuis le texte de la
scène, sans seconde saisie dans le graphe et sans rompre les liens.
Parcours validé dans son ensemble le 2 octobre 2026, avec ses points
différés ; les décisions ci-dessous complètent F05 sans en rouvrir les acquis.

**Acteurs et accès :** l'adulte, et l'élève selon son profil de F06.1. Récit à
choix seulement.

**Décisions confirmées le 1er octobre 2026 — créer un choix :**

- **Paragraphe de choix :** un renvoi n'existe que dans une phrase de choix,
  et une phrase de choix occupe un paragraphe à elle seule. Ce paragraphe se
  place à la fin du passage ou entre deux paragraphes de récit, jamais à
  l'intérieur d'un paragraphe de récit. Il porte un ou plusieurs renvois.
  Une phrase mêlant récit et renvoi dans un même paragraphe n'est pas possible
  dans la première livraison.
- **Commande :** `/choix` dans le texte ou le bouton « Choix » visible ouvrent
  la même saisie, libellé puis destination, sans quitter la scène ; le choix
  est créé dès la destination retenue, et le panneau reste ouvert sur ses
  réglages, où sa phrase se lit (11 octobre 2026) ; depuis le
  11 octobre 2026, dans le panneau à droite du texte
  ([où s'ouvrent les réglages](#f05-panneau)). Le même jour, le porteur juge
  cette saisie trop chargée : elle ne demande d'abord que le libellé, et la
  destination dès qu'il y en a un ; pendant la saisie, la phrase se lit à sa
  place dans le texte (F05-AC55). L'ordre inverse, la destination d'abord,
  qu'il évoque, n'est pas retenu : le libellé sert de titre à une nouvelle
  scène, et le titre d'une scène existante ne donne pas une phrase de choix.
  Il le confirme ensuite (« on reste sur l'action d'abord »).
- **Scène existante, décidé par le porteur le 11 octobre 2026 (F05-AC56) :**
  une seule liste. Sans filtre, elle montre les scènes du chapitre ; celles
  dont le titre ou la consigne reprennent un mot du libellé remontent en
  tête, la première surlignée, sans qu'aucune soit choisie d'office. Pour
  l'adulte, quelques scènes d'autres chapitres qui ressemblent au libellé
  remontent aussi, avec un repère simple de leur chapitre : le choix sera un
  raccord. Le filtre cherche dans tout le livre, titres et textes ; un
  bouton, à sa droite, ouvre un autre chapitre, rangé sous sa partie. Un
  élève ne choisit que dans son chapitre (F05-AC47) et n'a pas ce bouton.
  On ne rapproche que des mots, pas le sens : « Fuir » ne propose pas « La
  sortie » ; un rapprochement par le sens relèverait des aides IA de F13.
  Écartés : la proposition seule d'abord, puis le filtre ; partie et
  chapitre en deux menus suivis d'un bouton de recherche.
- **Trois issues pour la destination :**
  1. *scène existante*, avec la recherche et l'aperçu de F05, dans le
     périmètre de la personne ;
  2. *nouvelle scène*, créée vide avec le libellé pour titre proposé, dans le
     chapitre de la scène en cours par défaut ; l'adulte peut désigner un
     autre chapitre, ce qui en fait un raccord selon F06.1. L'auteur reste
     dans la scène en cours ;
  3. *à décider plus tard* : le choix existe sans destination. Sa phrase
     affiche un renvoi vide, visible comme tel, et le contrôle « choix sans
     destination » de [F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif)
     bloque le PDF définitif tant qu'il subsiste.
- **Emplacement :** avec `/choix`, la phrase s'insère comme nouveau paragraphe
  juste après celui du curseur ; sur une ligne vide, elle la remplace. Avec le
  bouton, sans curseur placé dans le texte, elle s'ajoute à la fin de la scène.
- **Plusieurs choix à la suite :** après validation, la saisie propose
  « Ajouter un autre choix », inséré juste en dessous. Les choix consécutifs
  restent des paragraphes distincts.
- **Récit classique :** ni `/choix` ni bouton « Choix ». Les scènes s'y
  enchaînent déjà dans l'ordre du plan selon
  [F03.1](#f031--histoire-parties-chapitres-et-scènes), sans lien à créer.

**Critères d'acceptation :**

- **F05-AC13 — Choix inséré après le paragraphe du curseur :** étant donné
  S015 dont le curseur se trouve dans le premier de deux paragraphes, lorsque
  l'enseignante saisit `/choix`, le libellé « Continuer vers la lumière » et
  la destination S018, alors la phrase de choix forme un nouveau paragraphe
  entre les deux paragraphes de récit, et le graphe montre le lien S015 → S018.
- **F05-AC14 — Bouton sans curseur :** étant donné S015 ouverte sans curseur
  dans le texte, lorsque l'enseignante crée un choix par le bouton, alors la
  phrase s'ajoute après le dernier paragraphe de la scène.
- **F05-AC15 — Pas de renvoi dans un paragraphe de récit :** étant donné le
  curseur au milieu de « Lou fit un pas, puis un autre. », lorsqu'un choix est
  créé, alors ce paragraphe reste entier et sans renvoi ; la phrase de choix
  se trouve dans son propre paragraphe.
- **F05-AC16 — Nouvelle scène sans quitter la page :** étant donné un choix
  « Traverser le pont de brume » créé avec « nouvelle scène », lorsque la
  création réussit, alors une scène vide intitulée « Traverser le pont de
  brume » existe dans le chapitre de la scène en cours, et l'auteur se trouve
  toujours dans la scène où il écrivait.
- **F05-AC17 — Destination à décider plus tard :** étant donné un choix
  « Faire demi-tour » créé sans destination, lorsque le livre est contrôlé,
  alors la phrase affiche un renvoi vide, aucune scène n'a été créée, et le
  PDF définitif est bloqué pour ce choix ; lui donner S014 pour destination
  lève le blocage sans ressaisir le libellé.
- **F05-AC18 — Choix enchaînés :** étant donné un premier choix validé,
  lorsque l'auteur utilise « Ajouter un autre choix », alors le second forme
  un paragraphe distinct placé juste sous le premier.
- **F05-AC19 — Récit classique sans commande de choix :** étant donné un
  récit classique, lorsque l'auteur saisit `/choix` ou cherche le bouton,
  alors aucune création de choix n'est proposée.

**Décisions confirmées le 1er octobre 2026 — modifier un choix :**

- **Panneau « Choix » :** activer une phrase de choix ouvre ses réglages,
  sans quitter la scène : libellé, destination, forme de la phrase,
  suppression. Depuis le 11 octobre 2026, dans le panneau à droite du texte
  ([où s'ouvrent les réglages](#f05-panneau)). Les droits sont ceux de F06.1.
- **La phrase s'écrit dans le panneau (révisé par le porteur le 11 octobre
  2026) :** à l'essai, régler à droite et écrire à gauche ne lui convient
  pas : on ne pense pas à regarder le texte. La phrase se lit et s'écrit
  donc dans les réglages du choix, sous ses destinations ; dans le texte de
  la scène, toute phrase de choix est un bloc pris comme un tout, qu'on
  active pour le régler et qui suit ce qu'on tape à droite. Remplace
  l'écriture sur place d'une phrase personnalisée, décidée le 1er octobre
  et éprouvée par le prototype.
- **Phrase automatique, phrase modifiée :** la phrase est d'abord
  automatique ; corriger le libellé ou changer la destination la recompose.
  La modifier dans le panneau suffit à la détacher de la formule du livre,
  sans commande « Personnaliser » : elle porte alors la mention
  « modifiée », et le libellé ne sert plus qu'au graphe et à la recherche.
  Chaque numéro reste d'un seul bloc : on écrit autour, il ne s'efface pas
  au clavier.
- **Une flèche ronde, deux gestes :** sur une phrase automatique, elle tire
  une autre construction parmi celles cochées dans les réglages du projet ;
  sur une phrase modifiée à une destination, elle remet la phrase
  automatique, sans avertissement ni message d'annulation (« on réécrit si
  on s'est trompé »). Elle ne sert pas avec une seule construction cochée,
  ni avec plusieurs destinations. Remplace « Régénérer » et « Revenir à la
  phrase automatique ».
- **Destinations :** elles sont listées par leur numéro et leur titre.
  Changer une destination propose les issues de la création. Un « + »
  ajoute une destination, et la phrase s'écrit dès lors à la main. Si elle
  finit par sa ponctuation, le numéro se pose juste avant, après le dernier,
  joint par « ou au » (« …rends-toi au 22 ou au 21. » ; « ou » seul avec la
  formule « → 12 ») ; si elle finit par un mot, elle attend son numéro, qui
  se pose à la fin (F05-AC57). Révisé le 27 novembre 2026 sur recommandation
  acceptée par le porteur, après la critique de « Modifier un choix depuis
  Chemins » : le numéro se posait toujours à la fin (« …au 22. 21 »).
  Remplace « Insérer un renvoi à l'endroit du curseur ».
- **Ordre des destinations (F05-AC57) :** à partir de deux, elles se
  déplacent par leur repère de prise ; les numéros de la phrase restent à
  leur place et prennent les destinations dans le nouvel ordre. Qui a choisi
  ses destinations dans le mauvais ordre n'a pas à réécrire la phrase.
  D'abord déconseillé, parce que l'échange ne se verrait pas ; retenu une
  fois la phrase écrite sous la liste, où les numéros s'échangent à vue.
  Écartés : une couleur par destination, chaque couleur ayant déjà un rôle ;
  le déplacement des numéros dans la phrase.
- **Retirer une destination :** proposé à partir de deux ; le lien
  correspondant disparaît du récit et du graphe, le texte qui l'entourait
  reste, à réécrire par l'auteur.
- **Pas de phrase de choix sans renvoi :** la dernière destination ne se
  retire pas ; on supprime le choix, ce que le message permet d'annuler.
- **Le titre plutôt que la référence (11 octobre 2026) :** près d'un choix
  — destinations, liste des scènes à choisir, repère à côté de la phrase,
  lien caché —, une scène se nomme par son titre seul. Le porteur juge la
  référence « S005 » peu utile, personne ne la retenant, et elle double le
  numéro du livre. Elle reste le nom d'une scène sans titre. Les autres
  écrans gardent la règle du 6 octobre : le porteur décide le même jour de
  s'en tenir là (« on garde comme actuellement »).
- **Scène de destination conservée :** supprimer un renvoi ou une phrase ne
  supprime jamais la scène visée. Si elle devient inaccessible, les contrôles
  de F09.2 le signalent.
- **Annulation :** annuler une suppression rétablit la phrase, ses renvois et
  leurs liens.

**Décisions confirmées le 1er octobre 2026 — liaison cachée depuis la scène :**

- **Déclaration :** la saisie ouverte par `/choix` ou le bouton propose à
  l'adulte seul une forme supplémentaire, « Lien caché (énigme) », qui crée la
  liaison cachée de [F05.1](#f051--liaisons-cachées-par-énigme) sans ajouter
  de phrase au texte. Depuis le 11 octobre 2026, à la demande du porteur,
  pour qui cette forme est exceptionnelle, c'est un lien discret au bas de
  la saisie, et non un choix à faire d'abord.
- **Repère dans la scène :** la liaison est rappelée dans la page de la scène
  par un repère extérieur au récit, jamais imprimé, avec le numéro fixé de sa
  destination.
- **Conversion :** sur un choix à un seul renvoi, « Cacher ce choix (énigme) »
  retire la phrase, conserve le lien et fixe le numéro de la destination selon
  F05.1. À l'inverse, « Proposer comme choix » recrée une phrase automatique
  pour une liaison cachée. Ces deux commandes sont réservées à l'adulte.

**Critères d'acceptation :**

- **F05-AC20 — Libellé corrigé dans une phrase automatique :** étant donné
  « Continuer vers la lumière : rends-toi au 21. », lorsque l'enseignante
  remplace le libellé par « Suivre la lumière » dans le panneau, alors la
  phrase devient « Suivre la lumière : rends-toi au 21. », avec la même
  construction et la même destination.
- **F05-AC21 — Destination changée :** étant donné ce choix vers S018,
  lorsque l'enseignante choisit S016 pour destination, alors la phrase affiche
  le numéro de S016, le graphe montre S015 → S016 et S018 n'est pas supprimée.
- **F05-AC22 — Phrase écrite dans le panneau (révisé le 11 octobre 2026) :**
  étant donné une phrase automatique, lorsque l'auteur tente de taper dans
  son texte, dans la scène, alors la phrase reste inchangée ; lorsqu'il
  écrit « Si le chant t'attire : » au début de la phrase, dans le panneau,
  alors elle porte la mention « modifiée », le texte de la scène la montre
  aussitôt, et un changement de formule du livre ne modifie plus cette
  phrase. Le critère portait sur « Personnaliser ».
- **F05-AC23 — Retour à l'automatique (révisé le 11 octobre 2026) :** étant
  donné cette phrase modifiée à une destination, lorsque l'auteur actionne
  la flèche ronde, alors elle est recomposée depuis le libellé, sans
  avertissement. Pour la phrase à deux destinations de S051, la flèche ne
  sert pas.
- **F05-AC24 — Destination retirée :** étant donné la phrase de S051 vers
  S053 et S055, lorsque l'enseignante retire la destination S055, alors le
  lien S051 → S055 disparaît du graphe, S055 existe toujours et le renvoi
  vers S053 est intact.
- **F05-AC25 — Dernière destination (révisé le 11 octobre 2026) :** étant
  donné une phrase à une seule destination, alors rien ne propose de la
  retirer ; lorsque l'auteur supprime le choix, alors la phrase entière est
  supprimée ; lorsqu'il annule l'opération, alors la phrase, son renvoi et
  son lien sont rétablis.
- **F05-AC57 — Destination ajoutée, ordre changé :** étant donné la phrase
  modifiée « Si tu as la clé d'argent, ouvre la porte au 2 ; sinon,
  déchiffre les symboles au », lorsque l'enseignante ajoute par « + » la
  destination « La souche », n° 3, alors le 3 se pose à la fin de la phrase
  et elle écrit le point après lui ; lorsqu'elle tire « La souche »
  au-dessus de « Clairière », alors la phrase devient « …ouvre la porte au
  3 ; sinon, déchiffre les symboles au 2. », sans autre réécriture.
- **F05-AC66 — Destination ajoutée à une phrase finie (27 novembre
  2026) :** étant donné « Si tu veux suivre la digue jusqu'au bout, cours au
  27. », lorsque l'enseignante ajoute par « + » « Ponton — la voix du héron »,
  n° 16, alors la phrase devient « …cours au 27 ou au 16. », sans rien à
  réécrire ; une troisième destination se pose de même (« …au 27 ou au 16 ou
  au 9. ») ; avec la formule « → 12 », « → 27 ou 16. ». Chaque langue du
  livre a sa forme (F16-AC11).
- **F05-AC26 — Choix caché puis proposé :** étant donné le choix « Déchiffrer
  les symboles » de S055 vers S062, qui porte le n° 38, lorsque l'enseignante
  utilise « Cacher ce choix (énigme) », alors la phrase disparaît du texte, la
  liaison cachée S055 → S062 existe et le n° 38 est fixé ; lorsqu'elle utilise
  ensuite « Proposer comme choix », alors une phrase automatique vers S062
  réapparaît.
- **F05-AC27 — Lien caché réservé à l'adulte :** étant donné Bilal disposant
  du profil « écriture et organisation », lorsqu'il ouvre la saisie d'un
  choix, alors la forme « Lien caché (énigme) » ne lui est pas proposée.

**Décisions confirmées le 1er octobre 2026 — numéro affiché et énigme :**

- **Numéro dès la création :** dans la scène, le renvoi affiche le numéro du
  livre. L'ordre imprimé de F11.5 est donc établi dès qu'un numéro doit être
  affiché, et non à la seule ouverture de la destination Livre.
- **Repère de destination :** à côté de la phrase, hors du récit et jamais
  imprimé, figure la référence stable de la destination (« S018 Clairière »).
  Le numéro peut changer d'ici au livre ; la référence ne change pas.
- **Repère vu par un élève (5 octobre 2026) :** pour un élève, quel que soit
  son profil, le repère donne le lieu de la destination sans sa référence
  (« Clairière »). La critique du côté élève relevait deux numéros pour une
  même scène, « rends-toi au 21 » et « S018 » ; l'élève n'en lit plus qu'un,
  celui du livre. L'adulte garde la référence, et l'élève la retrouve là où
  il choisit une destination.
- **Destination hors périmètre :** pour un élève, le repère n'indique que
  « autre chapitre » et son titre public, sans titre ni référence de scène,
  selon F05-AC03.
- **Numéro fixé d'une liaison cachée :** l'adulte garde le numéro actuel de la
  destination ou saisit celui que donne l'énigme, selon F05.1. Un numéro déjà
  fixé pour une autre scène est refusé à la saisie ; la scène concernée est nommée.
- **Élève qui rédige l'énigme :** le repère de la liaison lui indique le
  numéro à obtenir (« Ton énigme doit conduire au numéro 38 »), sans titre ni
  référence d'une destination hors de son périmètre. Il ne peut ni modifier
  ni retirer la liaison.
- **Numéro fixé modifié après coup :** si l'adulte change le numéro fixé d'une
  liaison dont la scène d'origine a déjà un texte, les contrôles de F09.2
  signalent cette scène « à vérifier », sans blocage : l'application ne lit
  pas l'énigme.

- **F05-AC34 — Numéro avant tout export :** étant donné un projet dont la
  destination Livre n'a jamais été ouverte, lorsque l'enseignante crée un choix
  vers S018, alors la phrase affiche un numéro pour S018 et ce numéro est celui
  que portera le premier PDF, sauf changement ultérieur du récit.
- **F05-AC35 — Numéro décalé, référence stable :** étant donné ce choix
  affichant « rends-toi au 21 », lorsque l'ajout de scènes fait passer S018 au
  n° 24, alors la phrase affiche 24 dans la scène et le repère indique toujours
  S018.
- **F05-AC36 — Numéro fixé déjà pris :** étant donné S062 fixée au n° 38,
  lorsque l'adulte saisit 38 pour une liaison cachée vers une autre scène,
  alors la saisie est refusée et S062 est nommée.
- **F05-AC37 — Numéro de l'énigme vu par l'élève :** étant donné Sacha chargé
  de S055, dont la liaison cachée mène à S062 au n° 38 dans un chapitre qui ne
  lui est pas attribué, lorsqu'il ouvre S055, alors il lit que son énigme doit
  conduire au numéro 38, sans voir le titre ni la référence de S062, et aucune
  commande ne lui permet de modifier la liaison.
- **F05-AC38 — Énigme à vérifier :** étant donné S055 rédigée pour le n° 38,
  lorsque l'adulte fixe S062 au n° 31, alors S055 est signalée « à vérifier »
  dans les contrôles, sans bloquer le PDF définitif.

**Décisions confirmées le 1er octobre 2026 — robustesse du texte :**

- **Bloc entier :** dans une sélection, une phrase de choix est prise en
  entier ou pas du tout ; elle ne peut pas être supprimée à moitié. Depuis le
  11 octobre 2026, c'est aussi le cas du curseur : il se pose sur la phrase,
  jamais dedans, et son texte s'écrit dans le panneau.
- **Suppression par une personne autorisée :** une suppression qui contient une
  phrase de choix l'emporte avec ses liens, sans confirmation préalable ; un
  message le signale et propose d'annuler.
- **Suppression par une personne non autorisée :** le texte de récit
  sélectionné est supprimé ; la phrase de choix reste à sa place.
- **Annulation :** elle rétablit en un seul geste le texte, la phrase et ses liens.
  L'annulation vaut pour la scène ouverte (décision du 2 octobre 2026, après
  le prototype) : après un couper-coller entre deux scènes, on annule dans la
  scène d'arrivée puis dans celle de départ, et l'historique d'une scène ne
  survit pas à sa fermeture. Un même choix ne figure jamais dans deux scènes.
- **Couper puis coller :** le même choix est déplacé, dans la scène ou vers
  une autre, avec son libellé, la forme de sa phrase et sa destination ; le
  graphe suit.
- **Copier puis coller :** un nouveau choix est créé, de même libellé et de
  même destination.
- **Collage sans le droit requis :** lorsque le collage ferait créer ou
  déplacer un choix par une personne qui n'en a pas le droit — profil
  « écriture et propositions », ou raccord entre chapitres pour un élève —,
  le texte de récit est collé, la phrase de choix est écartée et un message
  l'indique. Le contrôle est fait côté serveur, selon le brief.
- **Vers l'extérieur :** une phrase de choix copiée hors de l'application
  devient du texte simple, avec le numéro affiché.
- **Depuis l'extérieur :** un texte collé ou tapé ne crée jamais de renvoi ;
  « rends-toi au 12 » saisi à la main reste du texte ordinaire.

**Critères d'acceptation :**

- **F05-AC28 — Sélection à cheval :** étant donné une sélection allant du
  milieu de « Lou fit un pas, puis un autre. » au milieu de la phrase de choix
  suivante, lorsque l'enseignante supprime, alors la fin du paragraphe et la
  phrase de choix entière disparaissent, le lien S015 → S018 est retiré, un
  message indique « 1 choix supprimé » et l'annulation rétablit le tout.
- **F05-AC29 — Tout sélectionner par une élève sans droit sur les choix :**
  étant donné Alice, profil « écriture et propositions », lorsqu'elle
  sélectionne tout le texte de S015 et le supprime ou le remplace, alors les
  paragraphes de récit sont supprimés ou remplacés et la phrase de choix
  demeure, avec son lien.
- **F05-AC30 — Choix déplacé par couper-coller :** étant donné la phrase
  « Continuer vers la lumière : rends-toi au 21. » de S015, lorsque
  l'enseignante la coupe et la colle dans S016, alors S015 ne porte plus ce
  choix, S016 le porte avec la même phrase, et le graphe montre S016 → S018
  à la place de S015 → S018.
- **F05-AC31 — Choix dupliqué par copier-coller :** étant donné la même phrase
  copiée de S015 et collée dans S016, lorsque le collage réussit, alors les
  deux scènes mènent à S018 par deux choix distincts ; modifier le libellé de
  l'un ne change pas l'autre.
- **F05-AC32 — Collage sans droit :** étant donné Bilal, profil « écriture et
  organisation » dans « La lisière », ayant copié deux paragraphes de récit et
  une phrase de choix, lorsqu'il les colle dans une scène d'un autre chapitre,
  alors les deux paragraphes sont collés, la phrase de choix ne l'est pas,
  aucun lien n'est créé et un message le lui indique.
- **F05-AC33 — Numéro tapé à la main :** étant donné un texte collé depuis
  Word contenant « rends-toi au 12 », lorsque le collage réussit, alors ce
  passage est du texte ordinaire : aucun choix ni lien n'est créé.

**Décisions confirmées le 10 octobre 2026 — trois comportements laissés à
confirmer par le prototype :** arbitrés à l'entretien de l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix).

- **Choix créé avec « nouvelle scène », puis annulé :** l'annulation retire
  le choix et ne touche pas à la scène. Le bandeau le dit (« Choix retiré.
  La scène S064 Traverser le pont de brume reste dans le chapitre. ») et
  propose « Supprimer aussi la scène » tant qu'elle ne contient pas de
  travail ; elle va alors à la corbeille du projet (F03.1). L'élève au
  profil « écriture et organisation » a le même bouton pour une scène qu'il
  vient de créer (F06-AC86). Lier l'annulation du texte à la corbeille est
  écarté : un seul geste explicite suffit.
- **Phrase de choix collée dans un paragraphe de récit :** copiée ou coupée,
  elle part entière ; collée au milieu d'un paragraphe, elle forme une
  phrase de choix dans son propre paragraphe, sous celui du curseur ; le
  bandeau dit « 1 choix copié » ou « 1 choix déplacé ». Sans le droit
  requis, elle est écartée avec le message du collage sans droit. Jusqu'au
  11 octobre 2026, un morceau de phrase personnalisée se copiait aussi.
- **Sans objet depuis le 11 octobre 2026 :** la sélection qui couvrait tous
  les renvois d'une phrase personnalisée, le retour arrière contre son
  dernier renvoi et la confirmation qui l'accompagnait. La phrase étant un
  bloc dans le texte, ces gestes n'existent plus ; F05-AC46 est retiré.

- **F05-AC44 — Nouvelle scène, choix annulé :** étant donné le choix
  « Traverser le pont de brume » créé à l'instant avec la nouvelle scène
  S064, lorsque l'auteur annule, alors la phrase disparaît, S064 est
  toujours dans le chapitre et le bandeau propose « Supprimer aussi la
  scène » ; ce bouton l'envoie à la corbeille du projet.
- **F05-AC45 — Phrase collée dans le récit (révisé le 11 octobre 2026) :**
  étant donné la phrase « Si le chant t'attire, suis la lumière au 21. »
  copiée, lorsque l'enseignante la colle au milieu de « Lou fit un pas, puis
  un autre. », alors ce paragraphe reste entier et sans renvoi, et la même
  phrase de choix forme un paragraphe juste en dessous, vers la même
  destination.

<a id="f05-suite"></a>**Décidé par le porteur le 14 novembre 2026 — la suite, un choix sans
action** (sur recommandation, acceptée en entier : « Oui, écris-le » ;
construction autorisée le même jour, « Oui, construis », et faite en local,
un commit, sans migration — la base acceptait déjà un choix sans libellé —,
rien poussé) :

**Besoin exprimé :** il arrive souvent qu'une scène ne propose rien au
lecteur et le mène seulement à la suivante. Jusqu'ici, il fallait écrire un
choix « Continuer », qui donne « Continuer : rends-toi au 12. », phrase
bancale, et un onglet « Continuer » dans « Chemins » ; ou modifier la phrase
à la main, qui ne suivait plus la formule du livre.

- **Un choix sans action.** Une *suite* est un choix dont le libellé est
  vide. Ce n'est pas un autre bloc : sa destination, son panneau, sa phrase
  modifiable, sa suppression, ses contrôles (F09.2), sa conversion en lien
  caché et les droits de F06.1 sont ceux d'un choix.
- **Sa phrase automatique** est le renvoi seul, dans la formule du livre
  (F11.5) : « Rends-toi au 12. », « Va au 12. », « Rendez-vous au 12. »,
  « Allez au 12. », « → 12 ». Un changement de formule s'y applique tant
  qu'elle reste automatique. Elle n'a qu'une forme : les constructions de
  « Phrases de choix » ne la concernent pas.
- **Dans la copie, pas de bouton de plus** (la barre a été allégée le
  9 novembre 2026) : à la première étape de « Nouveau choix », sous le champ
  de l'action, « Juste la suite → » passe directement à la destination, avec
  ses trois issues. Avec « Nouvelle scène », le titre de la scène se demande
  dans un champ vide, puisqu'il n'y a pas de libellé à reprendre ; laissé
  vide, la scène se nomme par sa référence, comme toute scène sans titre.
  Avec « Scène existante », la liste montre les scènes du chapitre dans leur
  ordre, sans scène remontée en tête faute de mots à rapprocher ; le filtre
  et le bouton des chapitres restent (F05-AC56).
- **Dans le panneau,** le champ de l'action est vide et porte « Aucune
  action : la suite ». Y écrire une action fait de la suite un choix
  ordinaire, sa phrase recomposée avec une construction tirée (F05-AC11) ;
  effacer l'action d'une phrase automatique en fait une suite. La phrase se
  modifie comme une autre, ce qui couvre les transitions (« Le lendemain
  matin, rends-toi au 12. ») ; la suite reste une suite tant que l'action est
  vide. La flèche ronde ne sert que sur une suite modifiée, pour remettre
  la phrase automatique ; ailleurs elle reste grisée, comme pour une phrase
  à plusieurs destinations.
- **Une seule destination :** le « + » des destinations n'est pas proposé
  sur une suite. Qui veut deux destinations écrit d'abord une action.
- **Lecture et livre :** rien de propre. Le texte est le même à l'écran et
  sur le papier, et une phrase à un seul renvoi s'active en entier (F05).
- **Dans « Chemins » :** voir [« Choix en onglets »](#f03-onglets) ;
  l'onglet porte « Suite ».
- **L'IA :** le bloc de scènes peut proposer une suite
  ([F13.7](#f137--bloc-de-scènes-depuis-le-schéma)) ; les idées de choix de
  la copie n'en proposent jamais (F13.3).
- **Écartés :** un bouton « Continuer » ou « Page suivante » propre au
  lecteur en ligne, qui séparerait l'écran du papier ; une suite déduite de
  l'ordre des scènes, comme en récit classique, qui casserait au premier
  réordonnancement et mêlerait les deux modes ; un bouton « Suite » dans la
  barre de la copie, à reconsidérer seulement si le clic de plus gêne à
  l'usage ; aucun onglet dans « Chemins », qui ôterait de quoi cliquer la
  suite et la repérer sans destination. Les mots « Continuer » et « Tourner
  la page » sont écartés pour « Suite », plus court et qui ne se lit pas
  comme une action du lecteur.

**Critères d'acceptation :**

- **F05-AC59 — Créer une suite :** étant donné S015 dans un livre à la
  formule « rends-toi au 12 », lorsque l'enseignante ouvre « Nouveau
  choix », choisit « Juste la suite → » puis la scène existante S018, alors
  le paragraphe « Rends-toi au 18. » s'insère après le paragraphe du
  curseur (F05-AC13), le panneau reste ouvert, son champ d'action vide,
  et le graphe montre le lien S015 → S018.
- **F05-AC60 — Formule du livre :** étant donné cette suite automatique,
  lorsque la formule du livre devient « rendez-vous au 12 », alors elle se
  lit « Rendez-vous au 18. » ; avec « → 12 », « → 18 ».
- **F05-AC61 — Nouvelle scène depuis une suite :** étant donné « Juste la
  suite → » puis « Nouvelle scène », lorsque l'enseignante écrit « La
  clairière » dans le champ du titre, alors une scène vide « La clairière »
  existe à la fin du chapitre et la phrase y renvoie ; lorsqu'elle laisse
  le titre vide, alors la scène est créée sans titre et se nomme par sa
  référence.
- **F05-AC62 — D'une suite à un choix, et retour :** étant donné la suite
  « Rends-toi au 18. », lorsque l'enseignante écrit « Suivre la lumière »
  dans le champ de l'action, alors la phrase devient une phrase de choix
  composée avec une construction cochée, « Suivre la lumière : rends-toi au
  18. » par exemple ; lorsqu'elle efface l'action, alors la phrase redevient
  « Rends-toi au 18. ».
- **F05-AC63 — Suite modifiée :** étant donné la suite « Rends-toi au
  18. », lorsque l'enseignante écrit « Le lendemain matin, » devant le
  renvoi dans le panneau, alors la phrase porte la mention « modifiée », le
  champ de l'action reste vide, la flèche ronde apparaît et remet
  « Rends-toi au 18. » ; un changement de formule ne touche pas la phrase
  modifiée.
- **F05-AC64 — Une seule destination :** étant donné une suite, lorsque
  l'enseignante regarde ses destinations, alors aucun « + » n'est proposé ;
  après l'écriture d'une action, le « + » apparaît.
- **F05-AC65 — Suite sans destination :** étant donné une suite créée avec
  « Décider plus tard », alors sa phrase affiche un renvoi vide et le PDF
  définitif est bloqué comme pour un choix sans destination (F05-AC17).

**Précisions prises en construisant (14 novembre 2026), confirmées en bloc
par le porteur le même jour (« je confirme les précisions ») — ne plus les lui
soumettre :**

- le panneau d'une suite s'intitule « Suite », et son bouton « Supprimer
  cette suite » ; les messages disent « La suite est ajoutée. », « La suite
  est supprimée. », « La suite mène à… », et les contrôles du livre « La
  suite ne mène nulle part. » ;
- « Juste la suite → » est un petit bouton à contour dans la copie, où il
  sert souvent, et un lien dans la bulle du « + », à côté de « Relier plutôt
  à une scène existante » ; il disparaît dès qu'une action est écrite ;
- dans la bulle, après « Juste la suite », le curseur passe au titre de la
  nouvelle scène, ou à « Relier » ; le champ de l'action reste là, vide
  (« Aucune action : la suite »), et y écrire refait un choix ;
- dans le bloc de scènes, un choix dont on efface l'action devient une suite,
  comme dans la copie (« Suite : aucune action ») : « Ajouter » ne la refuse
  plus ; de la réponse de l'IA, une seule suite par scène est gardée, deux
  suites vers deux scènes n'ayant pas de sens ;
- une phrase écrite à plusieurs destinations garde son action : l'effacer
  est refusé, le champ reprend l'ancienne ;
- les fiches de rédaction ne listent pas les suites, comme avant pour un
  choix sans libellé : elles n'ont rien à écrire pour l'élève.

**Variantes confirmées le 1er octobre 2026 :**

- **Mode personnel :** l'auteur adulte dispose de toutes les commandes de
  cette section, liaison cachée comprise. Protections et profils n'y ont pas
  lieu d'être ; le paragraphe protégé n'y est pas proposé.
- **Récit classique :** pas de choix (F05-AC19). En mode classe, le paragraphe
  protégé de F06.1 y reste disponible.
- **Tablette :** tout passe par le bouton « Choix » et par un appui sur la
  phrase, qui ouvre le panneau. Aucune action ne dépend du survol ni du clic
  droit. Une phrase se déplace par couper-coller ou par son repère de prise,
  saisi d'un appui long (révisé le 10 octobre 2026, plus bas).
- **Clavier seul :** `/choix` ouvre la saisie ; les flèches parcourent la liste
  des destinations, Entrée valide, Échap referme sans rien créer. Une phrase de
  choix se sélectionne aux flèches comme un bloc ; Entrée ouvre son panneau,
  Suppr. la supprime avec le message d'annulation, Alt et une flèche la
  déplacent.

**Décision du porteur, 10 octobre 2026 — déplacer un bloc de la copie par
glisser-déposer :** à sa demande, à l'entretien de l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix), pour suivre
la règle prise le même jour pour les parties, les chapitres et les scènes
(F03.1) et limiter les boutons. « Monter » et « Descendre », décidés le
1er octobre pour le panneau d'un choix, sont retirés, ainsi que la règle
selon laquelle aucune action ne dépend du glisser-déposer. Ne pas reproposer
de boutons pour l'ordre des blocs.

- **Blocs concernés :** la phrase de choix, l'action de jeu (F04.2), l'image
  en bloc (F10) et la note de l'enseignant. Chacun porte dans la marge de la
  copie le repère de prise des cartes du plan.
- **Paragraphes de récit :** sans repère ; ils se déplacent par
  couper-coller. Un repère devant chaque paragraphe chargerait la marge, et
  un élève qui recopie son texte réordonne rarement ses paragraphes.
- **Qui déplace :** la personne qui a le droit de modifier le bloc. L'élève
  « écriture et propositions » n'a aucun repère ; l'élève « écriture et
  organisation » déplace ses choix internes et ses actions de jeu, jamais
  une image ni un bloc protégé. Le contrôle côté serveur de l'ordre des
  blocs protégés ne change pas.
- **Au clavier :** bloc sélectionné, puis Alt et flèche haut ou bas.
- **Au doigt :** appui long sur le repère, comme pour les cartes ; non
  vérifié sur une tablette réelle, mise de côté le 3 octobre 2026.
- **Non éprouvé par le prototype :** ce geste doit cohabiter avec la
  sélection de texte et les blocs fermés de l'éditeur. S'il ne tient pas, la
  règle revient en entretien avant tout retour à des boutons.

<a id="f05-panneau"></a>
**Décision du porteur, 11 octobre 2026 — où s'ouvrent les réglages d'un
bloc :** à l'essai de l'étape 3, la fiche posée dans le texte, sous son
bloc, comme la dessinait la maquette, ne le convainc pas : elle prend de la
place, crée du défilement, déforme le paragraphe et se cherche, parce que
toute la mise en page bouge. Il propose un panneau à droite ; la
recommandation, qu'il retient, sépare deux cas.

- **Ce qui a des champs s'ouvre à droite du texte :** créer un choix ou un
  lien caché, régler un choix, un lien caché, une image en bloc ou sur la
  ligne, poser une image, créer un objet ou une formule, fixer le numéro de
  la scène. Le panneau prend la place de la consigne, qui revient quand il
  se referme ; il reste à l'écran quand le texte défile. Il n'arrête rien :
  on continue de lire, de sélectionner et de déplacer dans le texte, qui ne
  bouge pas à son ouverture.
- **Ce qui se choisit dans une liste courte s'ouvre au curseur,** par-dessus
  le texte : le menu « / », la liste des objets, celle des formules d'action.
  La liste des objets porte un champ pour la filtrer et, pour l'adulte,
  « Créer un nouvel objet », qui ouvre le panneau de droite ; l'objet créé
  s'écrit aussitôt dans le texte. Il en va de même d'une formule ajoutée.
- **Le bloc réglé reste repéré dans le texte** par son entourage ; pour un
  choix en cours de création, la phrase elle-même se lit à la place qu'elle
  prendra, en attente, avec un libellé d'exemple tant que rien n'est saisi,
  puis celui qu'on tape (demandé par le porteur le 11 octobre 2026, à la
  place d'un simple trait). Elle n'est pas dans le texte : rien d'elle ne
  s'enregistre. Il en va de même d'une action de jeu en cours de création
  (F04-AC39).
- **Une liste ouverte au curseur ne change ni le cadre ni le texte :** elle
  s'ouvre sous la ligne, ou au-dessus quand la fenêtre n'a pas la place
  dessous, et sort du cadre du texte s'il le faut (demandé le même jour).
  La règle vaut pour tous les menus de l'application
  ([design](design.md#menus-qui-tiennent-dans-la-fenêtre-11-octobre-2026)).
- **Fermeture :** la croix, Échap, ou le fait de se remettre à écrire dans
  le texte. Déplacer un bloc ne referme pas le panneau, pour qu'on puisse
  replacer un choix ou une image en continuant de le régler ; écrire la
  phrase d'un choix, qui se fait dans le panneau, non plus.
- **Écran étroit :** sans colonne de droite, le panneau monte du bas de
  l'écran, par-dessus le texte.
- **Alternatives écartées :** la fiche dans le texte, pour les raisons
  ci-dessus ; une bulle accrochée au bloc pour tous les réglages, qui
  masquerait le texte autour d'un bloc qu'on règle en le relisant, et dont
  la fiche d'un choix dépasse la taille.

- **F05-AC53 — Réglages à droite, texte immobile :** étant donné S015 qui
  porte un paragraphe, deux phrases de choix et un paragraphe, lorsque
  l'enseignante active la seconde phrase, alors ses réglages s'ouvrent à
  droite du texte, à la place de la consigne, et aucun bloc du texte ne
  change de place ; lorsqu'elle tire cette phrase au-dessus de la première,
  alors le panneau reste ouvert sur elle ; lorsqu'elle se remet à écrire
  dans le dernier paragraphe, alors le panneau se referme et la consigne
  revient.
- **F05-AC54 — Écran étroit :** étant donné la même scène sur un écran de
  390 px de large, lorsque l'enseignante active une phrase de choix, alors
  ses réglages montent du bas de l'écran sans déplacer le texte.
- **F05-AC55 — Phrase en attente :** étant donné S001 et le curseur dans son
  premier paragraphe, lorsque l'enseignante saisit `/choix`, alors « Traverser
  le pont : rends-toi au … » se lit en attente sous ce paragraphe, et le
  panneau ne demande que « Ce que fait le lecteur » ; lorsqu'elle tape
  « Suivre la lumière », alors la phrase en attente devient « Suivre la
  lumière : rends-toi au … » et le panneau demande où mène le choix, scène
  existante ou nouvelle scène ; lorsqu'elle appuie sur Échap, alors la
  phrase disparaît et le texte enregistré n'en porte rien.
- **F05-AC56 — Scènes proposées d'après l'action :** étant donné S001 dans
  « La lisière », qui compte aussi S002 « Clairière », S003 « La souche » et
  S004 « Le pont », et S005 « Le ponton » dans « Le marais », lorsque
  l'enseignante saisit le libellé « Traverser le pont », alors « Le pont »
  est proposée en tête de la liste, surlignée, avant les autres scènes du
  chapitre ; lorsqu'elle saisit « Sauter sur le ponton », alors « Le
  ponton » est proposée en tête avec le repère de son chapitre, « Le
  marais » ; lorsqu'elle ouvre « Le marais » par le bouton des chapitres,
  alors seules ses scènes sont listées ; lorsqu'elle filtre sur « souche »,
  alors la recherche porte sur tout le livre, sans proposition.

- **F05-AC39 — Création au clavier seul :** étant donné l'enseignante sans
  souris dans S015, lorsqu'elle saisit `/choix`, un libellé, choisit S018 aux
  flèches et valide par Entrée, alors le choix est créé ; lorsqu'elle appuie
  sur Échap pendant la saisie, alors rien n'est créé et le curseur revient
  dans le texte.
- **F05-AC40 — Bloc déplacé (révisé le 10 octobre 2026) :** étant donné deux
  phrases de choix consécutives, lorsque l'auteur tire la seconde par son
  repère au-dessus de la première, ou la sélectionne et appuie sur Alt et
  flèche haut, alors elle passe au-dessus de la première, liens inchangés ;
  un paragraphe de récit n'a pas de repère, et Alice, profil « écriture et
  propositions », n'en voit aucun. Le critère portait sur « Monter ».
- **F05-AC42 — Un seul numéro pour l'élève :** étant donné S015 dont le
  choix mène à S018, numéro 21 du livre, lorsqu'Alice ouvre S015, alors la
  phrase de choix affiche 21 et son repère « Clairière », sans « S018 » ;
  l'enseignante y lit « S018 Clairière ».
- **F05-AC41 — Mode personnel sans protection :** étant donné un projet
  personnel à choix, lorsque l'auteur ouvre une scène, alors aucune commande de
  protection ni repère de bloc protégé ne lui est présenté.

**Décision confirmée le 10 octobre 2026 — note de l'enseignant :** retenue
dans son principe le 1er octobre, spécifiée à l'entretien de l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix). C'est un
paragraphe de la scène visible de l'adulte seul, jamais imprimé ni partagé,
pour un rappel ou la solution d'une énigme.

- **Commande :** `/note` et le bouton « Note », pour l'adulte seul, dans les
  quatre combinaisons ; en mode personnel, c'est un pense-bête qui ne
  s'imprime pas.
- **Forme :** un paragraphe à part dans la copie, là où l'adulte le pose,
  visiblement distinct du récit. Texte libre, avec gras, italique et
  souligné ; ni renvoi ni image.
- **L'élève n'en reçoit rien, pas même l'existence :** il voit les
  paragraphes voisins se suivre. Quand il enregistre, la note est remise
  après le paragraphe qui la précédait ; s'il a supprimé ce paragraphe, elle
  remonte après le précédent, ou en tête de la scène.
- **Nulle part ailleurs :** ni dans le livre, son aperçu et ses PDF, ni dans
  la lecture d'essai, ni dans une version partagée, ni dans les extraits des
  scènes voisines (F04.3), ni dans les fiches de rédaction, ni dans la
  recherche d'un élève. La recherche de l'adulte la trouve. Un texte gardé à
  part pour un élève n'en contient pas ; une version précédente (F08.2), que
  l'adulte seul lit, les garde.
- **Ce n'est pas du texte de la scène :** une scène qui ne porte qu'une note
  reste « Texte vide », ne se remet pas et ne « contient pas de travail »
  (F06.1). Conséquence acceptée : l'élève « écriture et organisation » peut
  supprimer une scène vide qu'il a créée même si l'adulte y a mis une note ;
  elle va à la corbeille du projet avec sa note.
- **Presse-papiers :** pour l'adulte, couper-coller la déplace et
  copier-coller la duplique ; vers l'extérieur, elle sort en texte simple.
- **Alternative écartée :** montrer à l'élève un bloc fermé « Note de Mme
  Laurent » sans son contenu ; un enfant demanderait ce qu'il contient.

- **F05-AC49 — Note invisible pour l'élève :** étant donné S055 où Mme
  Laurent a noté « Solution : 38 » entre deux paragraphes, lorsque Sacha
  ouvre S055, alors il voit les deux paragraphes se suivre, sans note ni
  repère, et ce que son poste reçoit ne contient pas ce texte.
- **F05-AC50 — Note conservée quand l'élève enregistre :** dans la même
  scène, lorsque Sacha ajoute une phrase au premier paragraphe et que son
  texte s'enregistre, alors Mme Laurent retrouve sa note à la même place ;
  s'il supprime le premier paragraphe, elle la retrouve en tête de la scène.
- **F05-AC51 — Note hors du texte de la scène :** étant donné S064 qui ne
  porte qu'une note, lorsque son état se lit, alors elle est « Texte vide »,
  « Remettre » n'est pas proposé à un élève, et sa lecture d'essai ne montre
  aucun texte.
- **F05-AC52 — Note réservée à l'adulte :** étant donné Bilal, profil
  « écriture et organisation », lorsqu'il tape « / » ou regarde la barre de
  la copie, alors ni `/note` ni « Note » ne lui sont proposés ; l'auteur
  d'un projet personnel en dispose.

**Différé :** un passage du livre
caché aux élèves pendant l'écriture. L'enseignant obtient déjà cet effet en
plaçant le passage dans une scène d'un chapitre non attribué, reliée par un
raccord ; F06.2 cache alors la scène entière.

## F06 — Attributions, accès et organisation de l'écriture

### F06.1 — Attribution des chapitres et profils de participation

**Décisions confirmées :**

- L'attribution se fait uniquement au niveau du chapitre, à un ou plusieurs
  élèves. Il n'y a pas d'attribution de droits à la scène ni de règle d'héritage
  entre niveaux imbriqués.
- Plusieurs élèves peuvent travailler dans un même chapitre, chacun rédigeant
  une scène distincte. Il n'y a pas de taille d'équipe imposée ni de mécanisme
  particulier de binôme.
- Le parcours de référence est une rédaction individuelle de chaque scène.
  Dans la pratique décrite par le porteur, les élèves préparent leur texte sur
  papier puis le recopient. Un travail commun préalable sur papier reste
  possible ; il ne demande pas de coédition simultanée dans l'application.
  Cette pratique ne rend pas le passage sur papier obligatoire dans le produit.
- Le profil est choisi pour chaque élève dans chaque chapitre. Une nouvelle
  attribution donne par défaut le profil « écriture et propositions ».
  L'enseignant peut accorder explicitement « écriture et organisation » dans
  ce chapitre, sans modifier le profil de l'élève dans les autres chapitres.
- Le profil « écriture et propositions » protège les choix préparés : la
  phrase de choix entière, texte et renvois compris (précisé le 1er octobre
  2026 selon F05). L'élève ne peut pas la reformuler ni la supprimer directement,
  même si la destination reste inchangée. Il rédige le texte autour de ces
  choix. Aucune proposition de changement d'un choix n'est prévue dans
  l'application (décision du 2 octobre 2026) : l'élève en parle à l'enseignant
  en classe. Une reformulation peut
  modifier le sens du parcours et rendre la suite incohérente sans changer
  la liaison ; elle relève donc aussi des droits de modification des choix.
- Le profil « écriture et organisation » permet de créer des scènes et de
  modifier les choix internes au chapitre, libellés et liens compris.
  Tous les raccords entre chapitres restent réservés à l'enseignant, qu'ils appartiennent à la même
  partie ou à des parties différentes, même si l'élève intervient
  des deux côtés. Les autres opérations d'organisation sont délimitées le
  10 octobre 2026, plus bas.
- **Paragraphe protégé (décision du 1er octobre 2026) :** l'enseignant peut
  protéger un paragraphe entier d'une scène ; un élève ne peut alors ni le
  modifier ni le supprimer, et écrit autour. La protection porte sur le
  paragraphe, pas sur une sélection libre de texte. Les phrases de choix sont
  protégées d'office selon la règle ci-dessus. Le paragraphe protégé fait
  partie de la première livraison ; sa réalisation dans l'éditeur a été
  éprouvée par le prototype du 2 octobre 2026, selon
  [l'architecture](architecture.md#résultats-du-prototype-de-léditeur-2-octobre-2026).
- **Bloc pris comme un tout (décision du 2 octobre 2026) :** « le curseur n'y
  entre pas » signifie qu'un bloc protégé se sélectionne en entier : les
  flèches s'y arrêtent, il s'entoure d'un cadre, aucun curseur n'apparaît dans
  son texte et rien ne s'y écrit. Entrée ouvre un paragraphe dessous ; un
  « + » en ouvre un dessus ou entre deux blocs.
- **Protéger et déprotéger :** l'enseignant place le curseur dans un paragraphe
  et choisit « Protéger ce paragraphe » ; « Retirer la protection » fait
  l'inverse. Il modifie lui-même un paragraphe protégé sans lever la protection.
- **Ce que voit l'élève :** un bloc protégé, phrase de choix ou paragraphe,
  porte un repère discret indiquant qu'il a été préparé par l'enseignant. Le
  curseur n'y entre pas ; l'élève écrit avant et après, et peut insérer un
  paragraphe entre deux blocs protégés. Aucune commande de proposition n'est
  offerte sur un bloc protégé, phrase de choix ou paragraphe : l'élève ne s'en
  occupe pas. Les demandes de F07.2 restent limitées à ce qu'elles couvrent :
  ajout ou suppression d'une scène et modification après validation.
- **Profil « écriture et organisation » et paragraphe protégé :** ce profil
  lève la protection d'office des phrases de choix internes au chapitre, pas
  celle d'un paragraphe protégé par l'enseignant, qui vaut pour tous les élèves.
- **Action de jeu (décision du 2 octobre 2026) :** un paragraphe d'action de
  jeu de [F04.2](#f042--objets-de-lhistoire) est protégé d'office pour le
  profil « écriture et propositions », qui ne peut ni en créer ni en modifier ;
  le profil « écriture et organisation » en crée et en modifie dans son chapitre.
- **Phrase contenant un raccord :** une phrase de choix dont un renvoi mène à
  un autre chapitre est protégée en entier pour les deux profils, même si elle
  contient aussi un renvoi interne.
- Avec ces deux profils, un élève ne peut pas supprimer directement une scène
  contenant du travail ni modifier directement une scène validée. La prise
  en charge informative ne lève pas ces restrictions.
- Les deux profils sont conservés pour la première livraison ; aucun troisième
  profil donnant les droits de l'enseignant sur un chapitre n'est prévu.
  Les élèves peuvent demander les changements protégés selon F07.2, à
  l'oral en première livraison (5 octobre 2026).

**Décision confirmée le 10 octobre 2026 — opérations du profil « écriture
et organisation » :** arbitré avant l'étape 2 du
[plan](plan.md#étape-2--préparer-et-organiser-le-récit). Dans le chapitre où
il a ce profil, et là seulement, l'élève :

- **peut** créer une scène, lui donner ou changer son titre, et changer
  l'ordre des scènes par glisser-déposer (F03.1), récit classique compris :
  l'enseignant lui a confié l'organisation de ce chapitre ;
- **peut supprimer une scène qu'il a créée lui-même**, tant qu'elle ne
  contient pas de travail et que personne d'autre ne s'en occupe. Elle va à
  la corbeille du projet, que seul l'adulte voit et d'où seul il restaure ;
- **ne peut pas** écrire ou modifier une consigne, poser le départ ou une
  fin, exclure du livre, restaurer, supprimer une scène créée par un autre,
  ni rien organiser hors de ce chapitre. Il en parle à l'enseignant (F07.2).

Le profil « écriture et propositions » ne fait aucune de ces opérations.
Limiter la suppression aux scènes que l'élève a créées protège le plan
préparé par l'enseignant sans règle de plus : un élève défait sa propre
erreur, il ne retire pas ce qui lui a été donné à écrire.

**Scène « contenant du travail » (10 octobre 2026) :** une scène contient
du travail quand sa copie porte un texte ou une image, quand un texte est
gardé à part pour elle (F08.1) ou quand elle a déjà été remise. Un texte
entièrement effacé, jamais remis, ne compte plus ; un titre ou une consigne
seuls n'en font pas une scène contenant du travail, ce que couvre la limite
aux scènes créées par l'élève. Une note de l'enseignant n'est pas du texte
de la scène et ne compte pas non plus (F05.2, 10 octobre 2026).

- **F06-AC86 — Scène créée par erreur :** étant donné Bilal, profil
  « écriture et organisation » dans « La lisière », qui vient de créer S064,
  encore vide, lorsqu'il la supprime, alors elle quitte le chapitre et
  figure dans la corbeille du projet de l'enseignant ; Bilal ne voit pas
  cette corbeille.
- **F06-AC87 — Scène préparée par l'enseignant :** étant donné S016, créée
  par l'enseignant et encore vide, lorsque Bilal tente de la supprimer,
  alors elle est conservée, que la commande lui soit proposée ou qu'il
  l'appelle directement.
- **F06-AC88 — Scène qui contient du travail :** étant donné S064, créée par
  Bilal, où Alice a écrit trois lignes, lorsque Bilal tente de la supprimer,
  alors la scène et son texte sont conservés.
- **F06-AC89 — Ordre et titre dans son chapitre :** étant donné ce même
  profil, lorsque Bilal renomme S064 et la tire avant S016, alors le titre
  et l'ordre changent dans « La lisière » ; les mêmes gestes dans « Le
  sanctuaire », où il a le profil par défaut, ne changent rien.
- **F06-AC90 — Consigne et repères réservés :** étant donné ce même profil,
  lorsque Bilal tente d'écrire la consigne de S064, de la désigner comme
  départ ou de l'exclure du livre, alors rien n'est modifié.

**Parcours nominal acquis :** l'enseignant attribue un chapitre à plusieurs
élèves ; chacun y choisit une scène encore non écrite et signale qu'il s'en
occupe ; les élèves préparent puis saisissent leurs textes dans des scènes
distinctes, depuis plusieurs postes. Avec le premier profil, l'élève qui
veut faire évoluer la structure en parle à l'enseignant, à l'oral en
première livraison (F07.2).

**Conséquence métier :** l'attribution définit le chapitre dans lequel l'élève
peut participer. La prise en charge indique la scène dont il s'occupe. Elle ne
réintroduit pas des permissions personnalisables à la scène et ne constitue
ni un transfert de propriété du texte ni une validation.
Prendre en charge plusieurs scènes selon F06.3 ne donne pas de droits
supplémentaires sur leur organisation ou leurs choix.

Les profils définissent les droits d'organisation ; le signalement du travail
relève de F06.3. Le contrôle de sauvegarde de F08.1 s'applique indépendamment
du profil ; le parcours de révision et de validation est décrit en F07.
Les droits sur les choix, y compris leurs libellés, s'appliquent aussi aux
collages et aux suppressions selon les garanties du brief ; ces opérations
ne permettent pas de contourner le profil de participation.

**Décision confirmée — accès par attribution :** ne pas ajouter d'état
« ouvert aux élèves » au projet pour démarrer l'écriture. L'attribution
d'un chapitre rend effectifs les droits de participation de l'élève dans
ce chapitre, sans seconde action d'ouverture. Sans chapitre attribué dans
une histoire, l'élève n'accède à aucune de ses scènes de travail. L'accès de
classe et l'identification individuelle restent requis selon F06.4 ; ils
ne remplacent pas l'attribution. La lecture du chapitre entier est définie
en F06.2.

**Conséquence :** l'enseignant peut préparer sans attribuer de travail aux
élèves. Attribuer un chapitre pendant cette préparation donne immédiatement
les droits correspondants ; il n'y a pas d'attribution préparatoire inactive.
Cette règle ne définit pas les conditions de fermeture de l'accès de classe.
Les plages horaires facultatives de F06.4 limitent le moment d'utilisation
sans retirer les attributions. Sans restriction horaire, ou pendant une plage
autorisée, l'attribution permet l'accès immédiatement ; hors plage, l'élève
retrouve ses droits à la prochaine ouverture prévue, sans action par projet.

Le rattachement différé à une classe est défini en F01. La présence
éventuelle d'une histoire sans attribution dans l'accueil élève reste ouverte.

**Proposition non arbitrée :** garder les déplacements entre chapitres sous
la responsabilité de l'enseignant.

**Justification des deux profils :** l'autonomie d'organisation laisse la
validation et les changements protégés à l'enseignant. Les demandes permettent
aux élèves de prendre des initiatives sans introduire un rôle d'administrateur
de chapitre ni déléguer l'approbation finale de leurs textes.

**Questions ouvertes :**

- Changement de profil pendant une séance.
- Déplacement d'une scène vers un autre chapitre, différé en F03.1. Les
  autres opérations d'organisation et la scène « contenant du travail » sont
  décidées le 10 octobre 2026, plus haut.
- Portée des modifications internes si une scène reçoit un raccord d'un autre
  chapitre ; protection de ce raccord et effets sur la cohérence globale.
- Forme de la proposition et décision de l'enseignant : voir F07.

### F06.2 — Lecture et découverte du récit

**Objectif pédagogique exprimé :** préserver la découverte du livre terminé
en limitant ce qu'un élève peut lire pendant la rédaction. Le porteur décrit
comme référence d'usage un accès limité au chapitre dans la V0. En V1,
la frontière de lecture est le chapitre, regroupement de scènes au sein d'une partie.

**Décision confirmée :** un élève peut tester la lecture dans les limites
strictes de ses autorisations ; le playtest ne donne pas accès à un chapitre
non attribué. La portée du playtest est décidée en F09.1.
La page de préparation reste réservée à l'enseignant selon F02 ; une
attribution n'ouvre pas cet accès. La consultation du résumé local suit F02.

**Décision confirmée — lecture du chapitre entier :** les élèves peuvent
lire toutes les scènes des chapitres attribués, y compris celles prises en
charge par d'autres, mais pas les autres chapitres pendant la rédaction.
Cette règle est commune aux deux profils, sans exception de lecture à la
scène. Elle ne lève aucune restriction de modification ou de validation.

**Critères d'acceptation :**

- **F06-AC20 — Lecture entre camarades du même chapitre :** étant donné
  Alice et Bilal dans le même chapitre et une scène prise en charge par
  Bilal, lorsqu'Alice consulte cette scène, alors elle peut en lire le texte,
  avec chacun des deux profils de participation. Une éventuelle validation
  continue à empêcher sa modification autonome selon F07.
- **F06-AC21 — Lecture limitée aux chapitres attribués :** étant donné
  Alice autorisée dans A mais pas dans B, lorsqu'elle tente d'ouvrir une
  scène de B, alors elle n'en obtient pas le contenu, même si une scène de A
  y conduit par un choix. La présentation du raccord reste à préciser.

- **F06-AC22 — Carte visible sans accès au travail :** étant donné Alice
  sans attribution au chapitre « Le sanctuaire », lorsqu'elle consulte
  les cartes du projet, alors son titre et son image choisie restent visibles.
  Ouvrir la carte ne lui permet pas de consulter ses scènes ou ses consignes.

**Décision confirmée le 30 septembre 2026 — lecture ouverte de l'histoire :**
un réglage de l'histoire permet à l'adulte d'autoriser les élèves à lire
toutes les scènes, y compris celles des chapitres non attribués. Il est
désactivé par défaut et modifiable à tout moment ; la règle ci-dessus
s'applique tant qu'il reste désactivé. Activé, il ouvre en lecture seule le
texte courant de toutes les scènes et leurs choix, la recherche de F05 sur
ces textes et le playtest du livre entier depuis le départ selon F09.1.
L'écriture, les consignes, les retours de révision et les idées d'illustration
restent limités aux chapitres attribués ; la préparation reste réservée à
l'adulte selon F02. Le réglage peut notamment servir à la découverte
collective du livre en fin de projet, ou à donner à une classe la
connaissance de tout le récit pour écrire des raccords cohérents. Il est
sans objet en mode personnel.

- **F06-AC48 — Lecture ouverte :** étant donné Alice attribuée au seul
  chapitre « Le port » et le réglage de lecture ouverte activé, lorsqu'elle
  ouvre une scène du chapitre « Le sanctuaire », alors elle en lit le texte
  et ses choix, sans pouvoir l'écrire ni consulter sa consigne ou ses retours.
- **F06-AC49 — Retour à la lecture limitée :** étant donné le réglage activé
  puis désactivé par l'enseignant, lorsqu'Alice tente de rouvrir une scène
  du « Sanctuaire », alors son contenu ne lui est plus accessible.

**Proposition non arbitrée :** afficher les accès effectifs de façon
compréhensible pour l'enseignant.

**Questions ouvertes :**

- Présentation de la découverte collective en fin de projet, désormais
  possible par la lecture ouverte, et distinction avec la lecture d'une version partagée.
- Destination hors périmètre : informations visibles et consigne de raccord
  narrative ; les droits de modification des liaisons relèvent de F06.1.

### F06.3 — Prise en charge et signalement du travail

**Objectif :** rendre visible le travail déjà pris en charge, y compris avant
la première saisie, et éviter que deux élèves préparent sans le savoir le même
passage. La prise en charge peut correspondre à un travail sur papier ; elle
ne signifie pas que l'élève est connecté ou saisit actuellement le texte.

**Éléments confirmés :**

- La prise en charge est explicite et visible par les élèves autorisés à
  accéder à la scène. Un avatar avec un signe distinctif est un exemple donné
  par le porteur ; le dessin précis du badge n'est pas arrêté.
- Le signalement persiste entre les séances, même si le texte est encore
  vide. La fermeture de la session ne suffit pas à le retirer.
- La validation du travail élève conserve l'élève signalé comme repère de
  suivi. La scène reste retrouvable parmi ses prises en charge, avec l'état
  « Validé » ; elle n'est plus présentée comme un travail de
  rédaction restant à effectuer. Ce repère ne constitue pas une attribution
  exclusive du texte à cet élève.
- L'enseignant peut retirer ou réattribuer la prise en charge. Cela ne supprime
  pas le texte déjà enregistré.
- Un élève arrêté sur une scène après un conflit de sauvegarde ne s'y voit
  proposer ni de la prendre ni de la rendre, jusqu'au geste de
  l'enseignant ([F08.1](#f081--écritures-concurrentes), 7 octobre 2026).
- La prise en charge est informative et ne retire pas le droit d'écrire aux
  autres élèves autorisés dans le chapitre. Un élève absent ne bloque pas
  ses camarades : un élève autorisé peut reprendre lui-même la prise en
  charge après avertissement, sans intervention préalable de l'enseignant,
  selon le parcours ci-dessous. Les restrictions liées à une validation du
  texte restent définies en F07.
- Lorsqu'un élève soumet une scène, il en devient automatiquement l'élève
  prenant en charge le suivi et le destinataire des corrections demandées,
  tant qu'il conserve cette prise en charge. Il remplace le précédent élève signalé pour cette responsabilité. Cette
  règle ne change pas les droits attribués au niveau du chapitre ; voir F07.1.

**Transitions acquises pour le signalement :** sans prise en charge → prise
en charge déclarée ; prise en charge → absence de prise en charge ou changement
d'élève à l'initiative de l'enseignant ; sans prise en charge → prise en
charge donnée à un élève du chapitre par la répartition que l'enseignant
confirme à l'impression des fiches ; prise en charge par Alice → prise en
charge par Bilal après reprise volontaire confirmée par Bilal ; prise en
charge → absence de prise en charge à l'initiative de l'élève signalé, tant
que la scène s'écrit (5 octobre 2026) ; soumission
par un élève → prise en charge par cet élève, qu'une autre prise en charge
existe ou non. Ces transitions ne
valent ni validation du texte ni autorisation de modifier une version déjà validée.

**Décision confirmée — reprise autonome après avertissement :** lorsqu'un
élève autorisé souhaite écrire dans une scène modifiable prise en charge
par un camarade, il est informé de cette prise en charge et peut abandonner
l'intervention ou reprendre la scène à son nom. Confirmer cette reprise
remplace l'élève signalé, sans attendre l'enseignant ni demander une validation
numérique au camarade. Le porteur compte sur la concertation des élèves ;
l'application rend le changement explicite sans organiser cette discussion.

La scène conserve un élève de référence courant ; cette reprise ne crée
pas une liste de coresponsables. C'est la prise en charge qui change, pas
l'attribution du chapitre ni les droits d'écriture des autres élèves.
Le texte courant et les remises conservées ne sont pas remplacés par cette
action. Consulter une scène seule ne transfère pas sa prise en charge.
Les droits sur un texte validé et les garanties de sauvegarde de F08 restent
applicables. Ce parcours remplace la proposition de réserver à l'enseignant
la réattribution avant soumission.

**Critères d'acceptation :**

- **F06-AC41 — Abandon après avertissement :** étant donné une scène prise
  en charge par Alice et Bilal autorisé à la modifier, lorsqu'il demande à
  y écrire, voit qui s'en occupe puis abandonne, alors Alice reste signalée
  et aucun texte n'est modifié par cette action.
- **F06-AC42 — Reprise volontaire sans enseignant :** dans la même situation,
  lorsque Bilal confirme qu'il reprend la scène, alors il remplace Alice
  dans le signalement et dans la sélection « Prises en charge par Bilal ».
  Aucune approbation de l'enseignant n'est requise ; le texte, les remises
  d'Alice et les droits des deux élèves sont conservés. La simple ouverture
  pour lecture n'effectue pas cette reprise.
- **F06-AC47 — Repère conservé après validation :** étant donné une scène
  prise en charge par Alice et soumise à l'enseignant, lorsqu'il valide le
  travail élève, alors Alice reste signalée et la scène reste retrouvable
  dans « Prises en charge par Alice ». Son état « Validé »
  la distingue du travail de rédaction encore à effectuer ; les finitions
  pour le livre restent un avancement distinct.

**Décision confirmée — répartition initiale et plusieurs prises en charge :**
un élève peut prendre en charge plusieurs scènes simultanément, sans limite
fonctionnelle à une seule scène ni quota arbitraire. Les élèves peuvent se
répartir les scènes dès le début du travail, avant de rédiger sur papier ou
dans l'application. Ils peuvent aussi choisir ensemble plusieurs scènes
liées pour préparer un passage cohérent. Chacun reste dans ses chapitres
attribués ; une même partie n'ouvre aucun droit supplémentaire.

La sélection de plusieurs scènes est explicite. Prendre en charge une scène
n'ajoute pas automatiquement celles qui suivent dans l'ordre classique ou
celles atteignables par des choix : une convergence peut déjà être préparée
par un camarade. Cette sélection ne crée ni nouveau groupe narratif à
maintenir, ni réservation exclusive, ni exigence de coédition. La scène
reste l'unité de soumission et de validation ; préparer trois scènes ensemble
ne crée pas de remise ou de validation collective du lot.

**Critères d'acceptation :**

- **F06-AC38 — Plusieurs scènes dès la répartition :** étant donné trois
  scènes non prises en charge d'un chapitre attribué à Alice, lorsque
  celle-ci les sélectionne pour les préparer, alors les trois signalements
  sont conservés même si les textes sont encore vides. Le suivi « Prises en
  charge par Alice » retrouve les trois scènes sans attendre une soumission.
- **F06-AC39 — Sélection sans propagation :** étant donné les scènes A, B,
  C choisies par Alice et un choix de C vers D non sélectionnée, lorsqu'elle
  confirme ses prises en charge, alors D n'est pas ajoutée automatiquement.
  Dans un récit classique, la scène suivant C n'est pas non plus ajoutée.
- **F06-AC40 — Préparation sur papier et droits conservés :** étant donné
  Alice préparant trois scènes sur papier et Bilal autorisé dans le même
  chapitre, lorsqu'ils reviennent dans l'application, alors Alice reste
  signalée sur ces trois scènes sans que Bilal ait perdu ses droits ordinaires.
  Cette répartition ne leur donne aucun accès à un autre chapitre.

**Décision confirmée le 4 octobre 2026 — scènes sans élève réparties par
l'enseignant :** les élèves gardent l'initiative de prendre leurs scènes.
Pour celles que personne n'a prises, l'enseignant peut demander, à
l'impression des fiches « par élève », qu'elles soient réparties à parts
égales entre les élèves du chapitre ; la règle, son moment et son message
sont en [F07.4](#f074--fiches-de-rédaction-pour-le-travail-sur-papier). Une
fois confirmée, la répartition crée des prises en charge ordinaires : elle
évite que deux élèves écrivent la même scène sans le savoir, sans
l'empêcher. Une réservation exclusive est écartée, pour qu'un élève absent
ne bloque pas ses camarades.

- **F06-AC61 — Répartition non exclusive :** étant donné S006 donnée à Emma
  par une répartition confirmée, lorsque Chloé, du même chapitre, veut y
  écrire, alors elle est avertie qu'Emma s'en occupe et peut la reprendre à
  son nom, comme pour toute prise en charge ; l'enseignant peut aussi
  retirer ou changer l'élève.

**Décision confirmée le 4 octobre 2026 — l'enseignant s'attribue une
scène :** l'enseignant peut prendre une scène à son nom, pour l'écrire ou la
finir lui-même. À la différence de la prise en charge d'un élève, celle-ci
est exclusive : un élève ne peut pas la reprendre à son nom ni y écrire, et
garde la lecture que [F06.2](#f062--lecture-et-découverte-du-récit) lui
donne. La prise en charge reste informative et non exclusive entre élèves.

- **Motif du porteur :** l'enseignant écrit lui-même certaines scènes, de
  liaison par exemple, ou finit celle d'un élève absent ; elle ne doit pas
  lui être reprise entre-temps.
- **États :** la scène que l'enseignant s'attribue a ceux d'une scène sans
  élève, « En cours », « Validé » et « Prête »
  ([F11.1](#f111--distinguer-travail-élève-terminé-et-scène-prête-pour-le-livre)).
- **Retour :** l'enseignant peut la rendre, en retirant son nom ou en
  désignant un élève du chapitre ; le texte et les remises sont conservés.
- **Fiches de rédaction :** elle n'est pas une scène sans élève et n'entre
  donc pas dans la répartition de
  [F07.4](#f074--fiches-de-rédaction-pour-le-travail-sur-papier) ; depuis
  le 13 octobre 2026, elle ne figure sur aucune fiche (plus bas).

- **F06-AC62 — Scène de l'enseignant :** étant donné S018 que Mme Laurent
  s'est attribuée dans le chapitre d'Alice, lorsqu'Alice l'ouvre, alors elle
  la lit, voit que Mme Laurent s'en occupe et ne peut ni y écrire ni la
  reprendre à son nom ; lorsque Mme Laurent désigne Alice à sa place, alors
  Alice peut y écrire, comme pour toute prise en charge.

**Décision du porteur, 10 octobre 2026 — l'enseignant dit qui s'occupe des
scènes dès la préparation :** s'il le souhaite, l'enseignant désigne
lui-même, scène par scène, l'élève du chapitre qui s'en occupe, sans attendre
que les élèves prennent leurs scènes. Le menu « qui s'en occupe » est sur la
carte de la scène, dans la page de son chapitre, et dans la page de la
scène : les élèves du chapitre, « Moi », puis « Pas encore prise » ou « Aucun
élève » (F06.5). Rien n'y oblige : une scène sans élève reste à prendre.
Cette partie de F06.3 se construit à l'étape 2 du
[plan](plan.md#étape-2--préparer-et-organiser-le-récit) ; ce que les élèves
font eux-mêmes — prendre, rendre, reprendre à un camarade — reste à
l'étape 4. Confirmé par le porteur le même jour : un élève retiré d'un
chapitre ne s'occupe plus de ses scènes, qui redeviennent « Pas encore
prise » avec tout ce qu'elles contiennent. Révisé le 14 octobre 2026, sur
sa réponse au changement proposé à l'étape 4 : cela ne vaut que pour les
scènes qu'il écrivait (« En cours », « À reprendre », celle-ci redevenant
« En cours ») ; celles qu'il a remises ou qui sont finies (« À valider »,
« Validé », « Prête ») gardent son prénom, comme pour un élève retiré de la
classe (F01.1), et se confient à un autre élève depuis « Qui s'en
occupe ».

**Scène déjà remise (confirmé le 4 octobre 2026) :** une scène qu'un élève
a remise et que l'enseignant s'attribue garde son état et ses remises ;
l'enseignant choisit ensuite l'état qu'il veut.

**Décision du 13 octobre 2026 — la scène de l'enseignant au Suivi, et
l'élève indiqué :** arbitré avant l'étape 4 du plan.

- **Au Suivi :** la colonne « Qui s'en occupe » porte « Vous ». La liste du
  filtre Élève se termine par « Moi », après les élèves, comme le menu « qui
  s'en occupe » ; ce choix liste les scènes au nom de l'enseignant, sans
  les deux sélections de
  [F06.5](#f065--suivi-du-travail-et-accès-aux-scènes). La vue « Élèves »
  n'a pas de ligne pour lui.
- **Hors des fiches :** cette scène ne figure sur aucune fiche de rédaction
  et ne peut pas y être choisie, puisque les fiches vont aux élèves
  ([F07.4](#f074--fiches-de-rédaction-pour-le-travail-sur-papier)).
- **Un seul nom à la fois :** quand l'enseignant prend une scène qu'un
  élève avait remise, cet élève n'est plus indiqué ; ses textes remis
  restent à son prénom, dans leur onglet. Quand l'enseignant rend la scène
  à un élève, c'est lui qui est indiqué.
- **Ce que « Moi » ne retrouve pas :** les scènes « Aucun élève » d'un
  chapitre non attribué, que l'enseignant écrit aussi ; elles se retrouvent
  par le filtre Chapitre.
- **Rappel :** pour finir le texte d'un élève absent sans lui retirer la
  scène, l'enseignant n'a pas à la prendre (F07-AC61) ; « Moi » sert à
  empêcher les élèves d'y écrire.
- **Alternative écartée :** pas d'entrée « Moi » dans le filtre, ces scènes
  se repérant à « Vous » dans la colonne ; sur quarante scènes, on les
  cherche.

- **F06-AC93 — Scène de l'enseignant au Suivi :** étant donné S018 et S031
  que Mme Laurent s'est attribuées, lorsqu'elle ouvre le Suivi, alors ces
  deux scènes portent « Vous » dans « Qui s'en occupe » ; lorsqu'elle
  choisit « Moi » dans le filtre Élève, alors seules S018 et S031 sont
  listées, sans « Dont … s'occupe » ni « Tout son chapitre » ; la vue
  « Élèves » ne compte aucune ligne à son nom.
- **F06-AC94 — Scène remise puis prise par l'enseignant :** étant donné
  S016 « À valider », remise par Bilal, lorsque Mme Laurent se l'attribue,
  alors la scène reste « À valider », porte « Vous », et ne figure plus
  dans « Dont Bilal s'occupe » ; l'onglet du texte remis porte toujours le
  prénom de Bilal.

**Décision confirmée le 5 octobre 2026 — l'élève retire son propre
signalement :** l'élève qui s'occupe d'une scène peut cesser de s'en occuper,
de lui-même, tant que la scène s'écrit (« En cours » ou « À reprendre »). La
scène redevient sans prise en charge ; son texte, ses remises et ses retours
sont conservés, et les droits d'écriture du chapitre ne changent pas. Le
retrait n'est pas proposé quand la scène est « À valider », « Validé » ou
« Prête » : l'élève signalé reste le repère du suivi, et l'enseignant garde
la main pour le changer.

- **Motif :** la critique d'ergonomie du côté élève (5 octobre 2026, 22/40
  et 21/40) relevait qu'un élève qui prend la scène d'un camarade, par
  erreur ou non, n'avait aucun retour en arrière : seul le camarade ou
  l'enseignant pouvait défaire le geste.
- **Reprise annulable :** juste après avoir pris une scène à son nom, ou
  cessé de s'en occuper, l'élève peut annuler ce geste ; la prise en charge
  précédente est rétablie. La forme est décrite dans le
  [design](design.md#côté-élève-repris-après-critique-5-octobre-2026).

- **F06-AC64 — Retrait de son signalement :** étant donné S015 « En cours »,
  dont Alice s'occupe, lorsqu'elle choisit de ne plus s'en occuper, alors
  la scène n'a plus d'élève signalé, son texte est conservé et Alice peut
  toujours y écrire, comme tout élève du chapitre. La scène ne figure plus
  dans « Prises en charge par Alice ».
- **F06-AC65 — Pas de retrait après la remise :** étant donné S016
  « À valider », dont Bilal s'occupe, lorsqu'il ouvre la scène, alors le
  retrait de son signalement ne lui est pas proposé.
- **F06-AC66 — Reprise annulée :** étant donné S017 dont Bilal s'occupe et
  qu'Alice vient de prendre à son nom, lorsqu'elle annule aussitôt, alors
  Bilal est de nouveau signalé et aucun texte n'a changé.

**Propositions non arbitrées :**

- Présenter un indicateur compréhensible sans dépendre du seul dessin d'un
  avatar : élève concerné et sens « prépare ce passage ». La présence en ligne
  et une saisie en cours constituent des informations différentes.

**Questions ouvertes :**

- Changements simultanés de prise en charge, sélection partiellement déjà
  prise et échec partiel ; emplacement exact de l'avertissement à l'entrée
  en écriture. Ne pas confondre ces détails avec un verrou de coédition.
- Éventuelle réattribution par l'enseignant après une soumission et effet
  sur les retours déjà adressés ; durée pendant laquelle une reprise reste
  annulable par l'élève.
  La validation du travail élève ne retire pas le signalement, selon la
  décision ci-dessus.
- Attribution de chapitre retirée ou scène déplacée pendant une prise en
  charge : voir F03.1.

La protection contre un écrasement entre deux sessions relève de F08.1,
indépendamment du signalement de prise en charge.

### Critères d'acceptation sur les éléments confirmés

- **F06-AC01 — Attribution collective :** étant donné trois élèves participant
  à un même chapitre, lorsque l'enseignant leur attribue ce chapitre,
  alors le travail peut concerner ces trois élèves sans imposer des binômes.
- **F06-AC02 — Rédaction sur plusieurs postes :** étant donné deux élèves
  autorisés à rédiger deux scènes distinctes du même périmètre, lorsqu'ils
  écrivent simultanément depuis deux postes, alors chacun retrouve son texte
  dans sa scène et aucun texte ne remplace celui de l'autre.
- **F06-AC03 — Respect du périmètre :** étant donné un élève sans droit de
  participation dans un chapitre, lorsqu'il tente de modifier une scène de
  ce chapitre, alors son action ne modifie pas cette scène.
- **F06-AC04 — Signalement visible :** étant donné un élève ayant déclaré
  préparer une scène, lorsqu'un camarade autorisé consulte cette scène, alors
  il peut identifier l'élève qui la prépare avant de commencer son propre travail.
- **F06-AC06 — Reprise entre séances :** étant donné une prise en charge sur une
  scène encore vide, lorsque l'élève ferme sa session puis revient à la séance
  suivante sans changement intermédiaire, alors le signalement est conservé.
- **F06-AC07 — Retrait par l'enseignant :** étant donné une scène prise en charge
  contenant un texte enregistré, lorsque l'enseignant retire la prise en charge,
  alors ce signalement disparaît et le texte est conservé.
- **F06-AC08 — Profil avec propositions :** étant donné un élève disposant
  seulement de l'écriture et des propositions dans un chapitre, lorsqu'il
  souhaite ajouter une scène, alors il peut proposer cette évolution, à
  l'oral en première livraison (F07.2), mais ne peut pas créer directement
  la scène dans le récit.
- **F06-AC10 — Prise en charge non bloquante :** étant donné une scène encore
  modifiable prise en charge par Alice, lorsqu'un autre élève disposant du
  droit d'écrire dans ce chapitre veut intervenir, alors il peut
  reprendre la prise en charge après avertissement sans demander une
  réattribution à l'enseignant. Son enregistrement reste soumis au contrôle
  de F08.1 ; la prise en charge ne crée pas de droit exclusif sur le texte.
- **F06-AC11 — Profil par défaut :** étant donné un élève nouvellement attribué
  à un chapitre, lorsque l'enseignant n'a pas choisi de profil supérieur, alors
  l'élève dispose de l'écriture et des propositions, sans création directe de
  scènes ni modification directe des choix, libellés et destinations compris.
- **F06-AC12 — Délégation locale :** étant donné Alice autorisée à organiser
  le chapitre A et seulement à écrire et proposer dans B, lorsqu'elle souhaite
  créer une scène, alors elle peut le faire dans A mais pas directement dans B.
- **F06-AC13 — Raccord entre chapitres :** étant donné un élève autorisé
  à organiser deux chapitres, lorsqu'il tente de créer ou modifier un
  choix reliant les deux, alors le changement n'est pas appliqué par son
  action. Le raccord relève de l'enseignant, même sous une même partie.
- **F06-AC14 — Suppression protégée :** étant donné une scène contenant un
  texte rédigé, lorsqu'un élève disposant de l'un des deux profils tente de
  supprimer la scène, alors la scène et son texte sont conservés.
- **F06-AC45 — Phrase de choix protégée pour le profil courant :** étant donné Alice
  disposant du profil « écriture et propositions » dans une scène modifiable,
  lorsqu'elle tente de remplacer « Traverser le pont » par « Nager jusqu'à
  l'autre rive » dans une phrase de choix, à destination inchangée, alors la
  phrase préparée est conservée.
  Elle peut rédiger autour du choix ; aucune commande de proposition ne lui
  est offerte sur cette phrase.
- **F06-AC46 — Phrase modifiable dans le périmètre d'organisation :** étant
  donné Bilal disposant du profil « écriture et organisation » et un choix
  interne à son chapitre dans une scène modifiable, lorsqu'il reformule
  uniquement la phrase de choix, alors la reformulation est permise et la
  destination reste inchangée. Ce droit ne s'étend pas aux raccords entre chapitres.
- **F06-AC50 — Paragraphe protégé pour les deux profils :** étant donné le
  premier paragraphe de S015 protégé par l'enseignante, lorsqu'Alice (écriture
  et propositions) ou Bilal (écriture et organisation) tente de le modifier ou
  de le supprimer, alors il est conservé tel quel ; chacun peut écrire un
  paragraphe avant ou après lui.
- **F06-AC51 — Protection conservée après retouche de l'enseignante :** étant
  donné ce paragraphe protégé, lorsque l'enseignante en corrige un mot, alors
  la correction est enregistrée et le paragraphe reste protégé ; « Retirer la
  protection » le rend modifiable par les élèves autorisés à écrire.
- **F06-AC52 — Phrase mêlant renvoi interne et raccord :** étant donné la
  phrase de S051 vers S053 (même chapitre) et vers une scène d'un autre
  chapitre, lorsque Bilal, profil « écriture et organisation », tente de la
  reformuler, alors la phrase entière est conservée.

- **F06-AC18 — Attribution sans seconde ouverture :** étant donné un élève
  identifié dans sa classe et un chapitre modifiable que l'enseignant vient
  de lui attribuer, lorsqu'il accède à son travail pendant une plage autorisée
  ou sans restriction horaire, alors il dispose du profil
  attribué sans que l'enseignant ait à ouvrir séparément le projet aux élèves.
- **F06-AC19 — Aucun chapitre attribué :** étant donné un élève identifié
  dans sa classe mais sans chapitre attribué dans une histoire, lorsqu'il
  tente d'accéder à une scène de travail de cette histoire, alors il n'accède
  pas à son contenu. Ce critère ne tranche pas l'affichage du titre de
  l'histoire dans l'accueil.

Les critères relatifs à la lecture sont en F06.2. Ceux relatifs aux limites
restantes du profil d'organisation seront précisés après arbitrage. Les
critères de prises en charge multiples sont définis en F06.3.

### Variantes

- **Classe classique :** l'attribution à plusieurs élèves et la rédaction de
  scènes distinctes restent pertinentes. Les règles propres aux destinations
  des choix ne s'appliquent pas ; l'ordre de lecture est défini en F03.1.
- **Personnel :** l'auteur adulte gère son récit ; le parcours d'attribution
  aux élèves n'est pas nécessaire. Le signalement de prise en charge vise ici
  le travail en classe. La protection contre un écrasement entre plusieurs
  sessions du même auteur reste applicable. Le parcours des scènes écrites
  directement par l'adulte est défini en F11.1.

### F06.4 — Classe de référence et postes partagés

**Cas de référence confirmé pour concevoir la V1 :** 25 élèves de cycle 3
et 10 ordinateurs disponibles. Ce cas est choisi par le porteur pour orienter
le produit ; ce n'est ni une limite de capacité ni une affirmation sur la
configuration majoritaire des écoles. Sa propre classe compte actuellement
10 élèves et 10 ordinateurs ; les deux configurations doivent rester possibles.

**Besoin confirmé :** permettre aux élèves de se succéder rapidement sur les
postes disponibles. La préparation sur papier et sa saisie dans l'application
facilitent cette organisation. Un élève ne doit pas avoir besoin d'une adresse
électronique personnelle, conformément au brief. Le pays d'usage, les
caractéristiques des appareils et le rythme des séances restent à préciser.

**Parcours confirmé :**

- Ouvrir l'espace élève de la classe sur chaque poste, puis identifier
  l'élève qui l'utilise par son profil et un code personnel court.
- Proposer un changement d'élève qui termine l'accès individuel précédent
  et revient au choix des profils tout en conservant l'accès à la classe.
  Ne pas imposer de ressaisir les identifiants de classe à chaque rotation.
- Rendre l'identité active visible et appliquer les droits du nouvel élève
  après son identification. Un accès partagé à la classe ne fusionne pas les
  identités, les attributions ni les responsabilités des soumissions.
- Garder l'accès enseignant séparé du parcours de changement d'élève.
  Préserver le texte saisi lors du changement, conformément aux exigences F08.

**Critères d'acceptation sur les éléments confirmés :**

- **F06-AC15 — Rotation sans reconnexion de classe :** étant donné Alice
  utilisant un poste ouvert à sa classe, lorsqu'elle choisit de changer
  d'élève, alors son accès individuel se termine et le choix des profils
  réapparaît. Bilal peut ensuite accéder à son profil avec son code personnel
  sans ressaisir les identifiants de classe.
- **F06-AC16 — Droits du nouvel élève :** étant donné Alice autorisée dans
  le chapitre A et Bilal seulement dans B, lorsque Bilal s'identifie après
  le changement d'élève, alors son identité est affichée, ses droits sont
  ceux de B et les droits d'Alice ne sont pas conservés pour lui. Ce parcours
  ne lui ouvre pas l'espace enseignant.
- **F06-AC17 — Travail conservé au changement :** étant donné un texte
  enregistré par Alice, lorsque Bilal prend ensuite le poste avec son propre
  profil, alors le texte d'Alice reste conservé et un texte soumis par Bilal
  est attribué à Bilal selon F07.1. Le traitement d'une sauvegarde encore
  inachevée au moment du changement reste à détailler selon F08.

**Référence d'usage V0 vérifiée :** la connexion combine un accès de classe
et un profil élève protégé par un PIN. Le parcours de déconnexion examiné
efface les deux accès ; un changement d'élève qui conserverait la classe
n'a pas été retrouvé. Ce constat ne prescrit pas l'architecture V1.

**Décision confirmée — code individuel et remise des accès :** chaque profil
élève dispose d'un code à quatre chiffres, proposé automatiquement à sa
création. Depuis son espace adulte, l'enseignant peut choisir, consulter et
modifier ce code à tout moment. Un support individuel imprimable permet de
le remettre à l'élève ; les profils réinscrits conservent leur code, sauf
modification explicite. Le code est utilisé après l'accès de classe et la
sélection du profil ; il ne donne pas à lui seul accès à une classe.

En cas d'oubli, l'enseignant peut consulter le code ou le remplacer et
imprimer le support correspondant, sans recréer le profil ni changer ses
textes, inscriptions ou attributions. La modification remplace le code pour
les prochaines identifications ; elle ne coupe pas la séance en cours de
l'élève, selon la décision du 8 octobre 2026 plus bas. Aucun accès élève ne permet de consulter ou modifier les
codes des profils par les commandes de gestion réservées à l'enseignant.

**Critères d'acceptation :**

- **F06-AC23 — Remise et consultation du code :** étant donné un nouveau
  profil, lorsque l'enseignant ouvre sa gestion des accès, alors un code à
  quatre chiffres est disponible, consultable, modifiable et imprimable
  sur un support individuel. Réinscrire ce profil dans une nouvelle classe
  ne change pas son code automatiquement.
- **F06-AC24 — Changement sans perte d'identité :** étant donné Alice avec
  des textes et attributions, lorsque l'enseignant remplace son code par
  un autre, alors la prochaine identification d'Alice accepte le nouveau
  code et refuse l'ancien ; son profil et ses travaux restent identiques.
- **F06-AC25 — Séparation des accès :** étant donné une personne connaissant
  le code d'Alice mais sans accès à sa classe, lorsqu'elle tente de s'identifier
  avec ce seul code, alors l'accès est refusé. Une session élève ne permet
  pas non plus de consulter les codes via la gestion réservée à l'enseignant.

**Point technique arbitré le 8 octobre 2026 :** le besoin de consulter le
code est confirmé, et le code n'est pas stocké en clair : il est chiffré par
l'application, selon la recommandation de
[l'architecture](architecture.md#protection-des-accès-de-classe-et-des-codes-élèves).
**Recommandation retenue le même jour :** limiter les essais erronés et
permettre une récupération simple par l'enseignant, sans bloquer toute la
classe pour les erreurs d'un seul élève. Les seuils et délais sont décidés
le même jour, plus bas.

**Décision confirmée — travail numérique à domicile facultatif :** le produit
laisse à l'enseignant le choix de proposer ou non cet usage. Il n'impose pas
que les élèves disposent d'un ordinateur à la maison. Le porteur demande
personnellement une rédaction manuscrite pour les devoirs, en raison des
inégalités d'équipement de ses élèves ; ce retour d'usage ne restreint pas
les autres enseignants au même fonctionnement. Le travail papier puis la
saisie en classe restent possibles selon F07.4.

- **F06-AC26 — Devoirs papier sans ordinateur personnel :** étant donné
  un enseignant choisissant de faire rédiger les devoirs sur papier, lorsque
  l'élève revient en classe, alors il peut saisir puis soumettre son texte
  depuis un poste partagé sans qu'une connexion à domicile ait été requise.

**Décision confirmée — plages horaires d'accès facultatives :** l'enseignant
peut configurer des jours et heures autorisés récurrents au niveau de la
classe, communs à ses projets. Aucune restriction horaire n'est active par
défaut. Il n'y a pas de calendrier par partie, chapitre ou élève.
La restriction porte sur l'accès au contenu de travail, y compris la lecture
et l'écriture, pas uniquement sur le bouton d'édition.

L'attribution reste nécessaire et subsiste hors plage ; une nouvelle plage
ne réattribue rien. Il n'y a pas de nouvel état d'ouverture du projet.
L'enseignant conserve son accès ; cette restriction de l'espace de travail
ne vise pas la lecture plaisir des versions terminées selon F12. Le mode
personnel n'est pas concerné ; les mêmes règles s'appliquent aux récits de
classe classiques et à choix.

Un horaire régit le moment d'accès, pas le lieu : une fermeture à 16 h 30
s'applique aussi à un élève encore présent à l'école. Elle ne promet pas
un accès « école seulement ». Les informations d'accès de classe se
remettent par l'affiche et les étiquettes décidées le 6 octobre 2026, plus
bas ; leur transmission aux familles
est autorisée au choix de l'enseignant selon les règles de connexion ci-dessous.
La présentation du calendrier est décidée le 7 octobre 2026, plus bas ; les
exceptions ponctuelles restent à préciser. Aucune détection du domicile ou du réseau scolaire n'est décidée.

**Décision confirmée — enregistrer à la fin de la plage :** à l'échéance,
l'application enregistre le texte en cours, puis ferme l'accès au travail
jusqu'à la prochaine plage autorisée. La sauvegarde finale reste acceptée
même si elle arrive après l'heure de fermeture. Il n'y a pas de demande de
prolongation ni de mécanisme spécifique destiné à prouver à quelle seconde
chaque caractère a été saisi. L'objectif est de terminer simplement la séance.
Les permissions de l'élève et les protections contre les conflits de F08
restent applicables à cet enregistrement.

Un échec de sauvegarde ne doit pas être présenté comme un enregistrement
réussi ni faire disparaître la saisie. La récupération réutilise les exigences
de F08, sans circuit particulier pour les horaires. L'avertissement avant
fermeture reste une recommandation de présentation ; son délai exact n'est
pas un arbitrage bloquant du parcours.

**Critères d'acceptation :**

- **F06-AC27 — Restriction facultative et commune :** étant donné une classe
  sans horaires configurés, lorsque l'élève s'identifie, alors l'heure ne
  bloque pas ses chapitres attribués. Si l'enseignant active une plage
  du lundi au vendredi de 8 h à 17 h, un accès au contenu de travail à 18 h
  est refusé dans tous les projets de cette classe, sans retirer les attributions.
- **F06-AC28 — Reprise sans réattribution :** étant donné Alice attribuée
  à « La lisière » et un accès fermé par l'horaire, lorsqu'elle revient dans
  une plage autorisée, alors elle retrouve ce chapitre avec les mêmes
  droits sans nouvelle attribution ni ouverture manuelle du projet.
- **F06-AC29 — Dernière saisie enregistrée :** étant donné une scène encore
  ouverte avec une dernière phrase non enregistrée, un service disponible
  et aucun conflit, lorsque la plage se termine, alors cette phrase est
  enregistrée même si la sauvegarde aboutit juste après l'échéance, puis
  l'accès au travail est fermé. Le texte est retrouvé à la reprise.
- **F06-AC30 — Incident sans fausse confirmation :** étant donné une coupure
  pendant la sauvegarde finale, lorsque l'enregistrement échoue, alors
  l'application signale le problème sans annoncer « enregistré » et sans
  effacer la saisie par une fermeture ou un rechargement imposé. La suite
  est en [F08.1](#f081--écritures-concurrentes) : la page réessaie tant
  qu'elle reste ouverte.
- **F06-AC31 — Périmètre des horaires :** étant donné une classe hors plage,
  lorsque l'enseignant ouvre son projet, alors il conserve son accès. La
  lecture d'une version terminée déjà partagée suit F12, indépendamment
  de ces horaires de travail.

La vérification avant la séance fait partie du suivi continu en F06.5,
plutôt que d'une page limitée au premier démarrage. Depuis le 4 octobre
2026, l'état des accès n'est pas rappelé dans le projet : les horaires se
règlent et se consultent dans la classe.

**Décision confirmée — ouvrir la classe sur un nouveau poste :**
l'enseignant dispose d'informations de connexion propres à chaque classe,
indépendantes de son compte adulte : identifiant et mot de passe de classe,
gérés depuis Mes classes. Les entrées enseignant et élève sont distinctes ;
le parcours élève passe par la classe puis l’identification individuelle.
Ces informations de classe permettent d'ouvrir le choix
des profils sur les postes et peuvent être transmises aux familles lorsque
l'enseignant choisit cet usage. « Changer d'élève » conserve l'accès de classe,
comme déjà décidé ; une action distincte « Quitter la classe » ferme cet accès
sur le poste. La durée des accès est décidée le 8 octobre 2026, plus bas ;
les éventuels raccourcis par lien ou QR restent à concevoir et ne sont pas
nécessaires pour valider ce parcours.

- **F06-AC43 — Connexion élève en deux étapes :** étant donné un nouveau
  poste, lorsque les informations de connexion de la classe sont acceptées
  dans l'entrée élève, alors le choix des profils de cette classe s'affiche.
  L'identification par le code personnel est ensuite nécessaire pour accéder
  au travail de l'élève ; les identifiants de classe ne donnent aucun accès
  enseignant et ne remplacent pas les attributions ni les horaires.
- **F06-AC44 — Quitter la classe sur ce poste :** étant donné une classe
  ouverte sur un poste, lorsque l'utilisateur choisit « Quitter la classe »,
  alors ni l'accès individuel ni l'accès de classe ne restent ouverts sur
  ce poste. Une nouvelle connexion de classe est nécessaire, tandis que
  « Changer d'élève » conserve l'accès de classe selon les règles précédentes.

**Décisions confirmées le 6 octobre 2026 — informations de la classe et
supports imprimés :**

- **Proposées, consultables, remplaçables.** À la création d'une classe,
  l'application propose son identifiant et son mot de passe. L'enseignant
  les relit à tout moment depuis la classe et peut les remplacer, comme les
  codes personnels. Le mot de passe reste proposé par l'application ;
  l'écrire librement est écarté (trop simple). Un mot de passe montré une
  seule fois, plus sûr, est écarté aussi : il serait à ressaisir sur tous
  les postes à chaque oubli. Le stockage qui permet cette consultation suit
  la règle des codes, arbitrée le 8 octobre 2026
  ([architecture](architecture.md#protection-des-accès-de-classe-et-des-codes-élèves)).
- **L'identifiant se choisit.** Décidé par le porteur le 9 octobre 2026,
  après l'essai de l'étape 1 : l'application propose le nom de la classe,
  et l'enseignant peut toujours écrire le sien, à la création comme en
  renommant la classe. La case « Identifiant » suit le nom au fil de la
  frappe tant qu'il n'y a pas touché. Un identifiant déjà pris est refusé à
  l'enregistrement, avec un voisin en exemple (« cm2tigre ») : c'est
  l'enseignant qui choisit, l'application n'ajoute rien d'elle-même. Cette
  règle révise l'alternative écartée le 6 octobre, « un identifiant écrit
  librement », dont la seule objection était l'identifiant déjà pris ;
  l'identifiant n'est pas un secret, il est sur l'affiche, et c'est le mot
  de passe qui protège la classe. En renommant une classe, son identifiant
  suit le nouveau nom s'il était tiré de l'ancien, et « Garder » rend
  l'ancien ; celui que l'enseignant avait choisi autrement ne bouge pas.
  Quand l'identifiant change, le mot de passe et les codes restent, l'affiche
  et les étiquettes qui le portent sont à réimprimer, et les postes où la
  classe est déjà ouverte le restent. Limite connue : « déjà pris » apprend
  à un enseignant connecté qu'une classe porte cet identifiant ailleurs,
  sans rien ouvrir. Proposé, non confirmé : la disponibilité n'est vérifiée
  qu'à l'enregistrement, non pendant la frappe.
- **Affiche de la classe.** Une feuille imprimable donne l'adresse de
  l'entrée des élèves, l'identifiant et le mot de passe de la classe, à
  afficher près des ordinateurs.
- **Étiquettes des élèves.** Le support individuel de la décision
  ci-dessus est une étiquette à découper, plusieurs par feuille : le prénom
  et le code. Une option y ajoute les informations de la classe, pour un
  élève qui travaille à la maison. L'enseignant imprime toute la classe,
  ou la seule étiquette d'un élève, par exemple après un code oublié.

- **F06-AC67 — Informations relues :** étant donné une classe créée en
  septembre, lorsque l'enseignant ouvre cette classe en janvier, alors il
  relit son identifiant et son mot de passe et peut imprimer l'affiche.
- **F06-AC68 — Mot de passe remplacé :** étant donné le mot de passe de la
  classe remplacé par l'enseignant, lorsqu'un poste où la classe n'était pas
  ouverte utilise l'ancien, alors l'accès est refusé ; le nouveau l'ouvre,
  et les codes des élèves n'ont pas changé.
- **F06-AC69 — Code oublié :** étant donné Bilal qui a oublié son code,
  lorsque l'enseignant ouvre la classe, alors il lit le code de Bilal, peut
  le remplacer et imprime la seule étiquette de Bilal ; les étiquettes des
  autres élèves ne sont pas réimprimées.
- **F06-AC70 — Étiquette pour la maison :** étant donné l'option « avec les
  informations de la classe », lorsque l'enseignant imprime les étiquettes,
  alors chacune porte aussi l'adresse, l'identifiant et le mot de passe de
  la classe ; sans l'option, elle ne porte que le prénom et le code.

**Décisions confirmées le 7 octobre 2026**, d'abord proposées par la
maquette :

- **Codes et mot de passe masqués à l'ouverture.** L'écran de l'enseignant
  est souvent projeté : la classe s'ouvre sans montrer ni les codes ni le
  mot de passe. « Afficher les codes » les montre tous ; ouvrir la fiche
  d'un élève ne montre que le sien.
- **Forme des horaires.** Des jours cochés et une plage d'heures, commune à
  ces jours ; « Ajouter d'autres horaires » pour un jour qui diffère, par
  exemple le mercredi matin. Cela tranche la présentation du calendrier
  laissée ouverte plus haut ; l'heure de référence est décidée le 8 octobre
  2026, plus bas ; les exceptions ponctuelles restent à préciser.
- **Un zéro sans barre pour l'élève.** Les chiffres qu'un élève lit ou tape
  — son étiquette, l'affiche de la classe, la saisie de son code —
  s'écrivent avec un zéro simple : le zéro barré de la police de l'outil
  peut se lire autrement en CM1. Décision de présentation, consignée dans
  le [design](design.md#mes-classes-et-nouveau-projet-6-octobre-2026).

- **F06-AC71 — Codes masqués :** étant donné une classe de 25 élèves,
  lorsque l'enseignant l'ouvre, alors aucun code ni le mot de passe de la
  classe ne se lit ; lorsqu'il ouvre la fiche de Bilal, alors seul le code
  de Bilal s'affiche ; « Afficher les codes » les montre tous.
- **F06-AC72 — Deux plages :** étant donné des horaires réglés sur lundi,
  mardi, jeudi et vendredi de 8 h 30 à 16 h 30, lorsque l'enseignant ajoute
  d'autres horaires pour le mercredi de 8 h 30 à 11 h 30, alors un élève
  accède à son travail le mercredi à 10 h et non à 14 h.

**Décisions confirmées le 8 octobre 2026**, à l'issue de l'entretien sur le
[plan de réalisation](plan.md), pour ce qui restait à régler avant de
construire les accès :

- **Codes faux.** Après cinq codes faux de suite pour un même élève, ce
  profil attend deux minutes ; les autres profils ne sont pas touchés, et
  l'attente ne s'allonge pas d'une fois sur l'autre. Pour l'entrée de la
  classe, dix essais faux depuis un poste y imposent cinq minutes d'attente.
  Alternative écartée : aucun blocage, un code à quatre chiffres se trouvant
  alors en essayant. Phrase proposée pour l'élève : « Trop d'essais. Attends
  deux minutes, ou demande à Mme Laurent. »
- **Durée de l'accès de classe.** La classe reste ouverte sur un poste
  jusqu'à « Quitter la classe », et se ferme d'elle-même pendant la nuit :
  dans une salle partagée, la classe suivante ne trouve pas la liste des
  élèves. Identifiant et mot de passe se retapent donc à chaque séance, d'où
  l'affiche près des ordinateurs. Alternative écartée : une classe ouverte
  trente jours.
- **Durée de l'accès de l'élève.** Après deux heures sans activité, le texte
  en cours est enregistré, l'accès individuel se termine et le poste revient
  au choix des profils. Trente minutes, d'abord recommandées, sont écartées
  par le porteur : écrire un texte sur feuille avant de le saisir peut
  prendre du temps.
- **Postes déjà ouverts quand quelque chose change.** Un seul mécanisme,
  celui de la fin d'une plage horaire : le texte en cours est enregistré,
  puis l'accès se ferme. Il s'applique à tous les postes de la classe quand
  son mot de passe est remplacé ou que l'année est terminée, et au poste de
  l'élève quand il est retiré de la classe. Un code personnel remplacé ne
  coupe pas la séance en cours de l'élève ; le nouveau code vaut à sa
  prochaine identification.
- **Heure de référence.** Les horaires se lisent à l'heure de Paris, heure
  d'été et heure d'hiver suivies sans réglage. Le fuseau est tenu par la
  classe sans être affiché.
- **Forme des informations de la classe.** L'identifiant est fait de trois
  à trente lettres minuscules et chiffres, sans accent ni espace, et il est
  unique entre tous les enseignants. Celui que l'application propose est le
  nom de la classe seul (« cm1cm2 ») : le nom de l'enseignant, qui le
  suivait depuis le 8 octobre (« cm1cm2laurent »), est retiré le 9 octobre
  2026 à la demande du porteur. Une classe créée avant garde son
  identifiant tant qu'on ne le change pas. Le mot de passe
  est fait de deux mots simples et de deux chiffres, tirés d'une liste sans
  accent ni mot qui prête à confusion. À la saisie, les majuscules et les
  espaces en trop sont ignorés. Le code personnel reste à quatre chiffres ;
  il se remplace par un code proposé, que l'enseignant peut écrire lui-même.

- **F06-AC73 — Cinq codes faux :** étant donné Bilal qui tape cinq codes
  faux de suite, lorsqu'il essaie un sixième code, même le bon, alors il est
  refusé pendant deux minutes ; sur le poste voisin, Alice entre avec son
  code sans attendre ; deux minutes plus tard, le bon code de Bilal est
  accepté.
- **F06-AC74 — Entrée de la classe :** étant donné dix essais faux de
  l'identifiant ou du mot de passe depuis un poste, lorsqu'un onzième essai
  y est fait, alors il est refusé pendant cinq minutes ; un autre poste
  ouvre la classe avec les bonnes informations.
- **F06-AC75 — Classe fermée pendant la nuit :** étant donné une classe
  ouverte sur un poste le lundi et que personne n'a quittée, lorsque le
  poste est rallumé le mardi matin, alors l'entrée des élèves redemande
  l'identifiant et le mot de passe de la classe, et la liste des profils ne
  se lit pas.
- **F06-AC76 — Élève parti sans quitter :** étant donné Alice identifiée,
  un texte en cours, lorsque deux heures passent sans activité sur son
  poste, alors son texte est enregistré, son accès individuel se termine et
  le choix des profils s'affiche ; après une heure sans activité, elle
  retrouve sa scène ouverte.
- **F06-AC77 — Mot de passe remplacé, postes ouverts :** étant donné la
  classe ouverte sur dix postes et Alice en train d'écrire, lorsque
  l'enseignant remplace le mot de passe de la classe, alors le texte d'Alice
  est enregistré, puis les dix postes redemandent les informations de la
  classe ; l'ancien mot de passe est refusé.
- **F06-AC78 — Année terminée ou élève retiré :** étant donné Bilal en
  train d'écrire, lorsque l'enseignant le retire de la classe, alors son
  texte est enregistré et son poste revient au choix des profils, où Bilal
  ne figure plus ; lorsque l'enseignant termine l'année, tous les postes de
  la classe se ferment de la même façon.
- **F06-AC79 — Code remplacé pendant la séance :** étant donné Alice en
  train d'écrire, lorsque l'enseignant remplace son code, alors elle
  continue sans interruption ; à sa prochaine identification, seul le
  nouveau code est accepté.
- **F06-AC80 — Heure d'été :** étant donné des horaires de 8 h 30 à
  16 h 30, lorsque l'heure change en mars ou en octobre, alors l'accès
  ouvre et ferme aux mêmes heures affichées à l'horloge de la classe, sans
  réglage de l'enseignant.
- **F06-AC81 — Saisie tolérante :** étant donné l'identifiant
  « cm1cm2 » et le mot de passe « tigre nuage 42 », lorsqu'un élève tape
  « CM1CM2 » et « Tigre  nuage 42 », alors la classe s'ouvre.

**Décisions confirmées le 9 octobre 2026**, pour deux valeurs que les
règles du 8 ne chiffraient pas :

- **Heure de la fermeture nocturne.** La classe ouverte sur un poste se
  ferme à 3 h, heure de Paris.
- **Essais faux depuis une même adresse réseau.** Les dix essais « depuis
  un poste » se comptent par navigateur, et se contournent en effaçant ses
  données. S'y ajoute donc un second compte : cent essais faux en cinq
  minutes depuis une même adresse réseau lui imposent cinq minutes
  d'attente. Une école, dont tous les postes partagent une adresse, n'y
  arrive pas par erreur.

- **F06-AC82 — Fermeture à 3 h :** étant donné une classe ouverte sur un
  poste à 16 h, lorsqu'il est 2 h 59 à Paris, alors le choix des profils
  s'affiche encore ; à 3 h, l'entrée redemande les informations de la
  classe.
- **F06-AC83 — Essais depuis une même adresse :** étant donné cent essais
  faux de l'identifiant ou du mot de passe en cinq minutes depuis une même
  adresse réseau, quel que soit le navigateur, lorsqu'un essai de plus y
  est fait, même juste, alors il est refusé pendant cinq minutes ; depuis
  une autre adresse, la classe s'ouvre.
- **F06-AC84 — Identifiant remplacé en renommant la classe :** étant donné
  la classe « Loups », d'identifiant « loups », ouverte sur un poste,
  lorsque l'enseignante écrit « Renards » comme nouveau nom, alors la case
  « Identifiant » propose « renards » ; une fois enregistré, « loups » est
  refusé sur un autre poste et « renards » y ouvre la classe avec le même
  mot de passe et les mêmes codes, et le poste déjà ouvert le reste. Si
  elle clique sur « Garder « loups » », ou si l'identifiant n'était pas
  tiré du nom, il ne change pas.
- **F06-AC85 — Identifiant choisi :** étant donné l'enseignant qui crée la
  classe « CE2 des Écureuils », lorsqu'il regarde la case « Identifiant »,
  alors elle propose « ce2desecureuils » ; il peut y écrire le sien, mis en
  minuscules et sans espace à la frappe, et le nom ne le remplace plus.
  S'il écrit un identifiant déjà pris, rien n'est créé et une phrase le
  dit, avec un autre en exemple ; avec un identifiant libre, la classe est
  créée et le porte. Il en va de même en renommant une classe.

**Propositions de la maquette du 6 octobre 2026, sans retour du porteur :**
la classe dit « Pas de limite d'horaire » tant qu'aucun horaire n'est réglé
(« ouvert » reste le mot de l'accès de classe) ; « Terminer l'année » se lit
sur la page de la classe, sous ses fiches, et non dans un menu.

**Présentation proposée après la critique du côté élève (5 octobre 2026),
sans règle nouvelle :** un code refusé se dit en une phrase (« Ce n'est pas
le bon code. Essaie encore, ou demande à Mme Laurent. »), les seuils
d'essais étant décidés le 8 octobre 2026 ; « Quitter la classe » demande une
confirmation, puisqu'il faudra les identifiants de la classe pour revenir ;
hors des horaires, « Mon travail » dit quand le travail rouvre et ne liste
plus les scènes, et le chapitre n'est pas lisible non plus, en application
de la restriction ci-dessus. Voir le
[design](design.md#côté-élève-repris-après-critique-5-octobre-2026).

**Approfondissements différés :** sauvegarde inachevée au changement
d'élève, exceptions ponctuelles aux horaires, raccourcis par lien ou QR ; la
récupération après panne reste à vérifier avant réalisation selon F08. Le
format des informations de classe, les postes déjà ouverts, l'élève qui
oublie de quitter son poste et l'heure de référence sont décidés le
8 octobre 2026, plus haut.

### F06.5 — Suivi du travail et accès aux scènes

**Besoin confirmé :** disposer d'une vision générale du travail fait et
restant à faire, ainsi que d'une lecture par élève, pendant toute la vie du
projet. La vérification avant la première séance est un usage de cette vue,
pas sa seule raison d'être. Le porteur décrit une liste de scènes filtrable
utilisée dans la V0 pour retrouver notamment les scènes à valider ; ce retour
d'usage n'impose aucune reprise de code ou d'architecture.

**Référence V0 vérifiée dans les fichiers, sans exécution :** la page de
[tâches enseignant](../../V0/src/features/teacher/components/TeacherStoryTasksPage.client.tsx)
regroupe les scènes d'une histoire avec filtres chapitre, élève et statut.
Le [filtre élève](../../V0/src/app/teacher/stories/[storyId]/tasks/page.tsx)
repose sur les attributions, pas sur l'auteur du texte. Le
[parcours élève](../../V0/src/app/student/stories/[storyId]/tasks/page.tsx)
présente ses scènes accessibles, y compris celles de ses chapitres attribués.
Les attributions directes à la scène présentes en V0 ne sont pas reprises en
V1 ; la frontière reste le chapitre selon F06.1.

**Éléments confirmés :**

- L'enseignant peut retrouver le travail et son avancement globalement et
  par élève, et repérer ce qui reste à préparer avant la mise au travail.
- Le bilan par élève montre ses chapitres attribués et signale l'absence
  de scène modifiable dans ce périmètre. Ce signal ne bloque pas la séance :
  l'élève peut travailler sur papier. Il n'ajoute ni case « prêt » à cocher
  ni commande obligatoire d'ouverture du projet.
- Le suivi de l'élève reste limité aux scènes de ses chapitres attribués.
  Il n'ouvre aucun accès aux scènes d'autres chapitres. Les titres et
  images publics des cartes demeurent distincts du contenu de travail.
- Les états de rédaction et de validation sont ceux de F07. Le travail élève
  validé et la scène prête pour le livre restent distincts selon F11.1.
  L'accès au contenu respecte les horaires de F06.4.

**Critères d'acceptation sur les besoins confirmés :**

- **F06-AC32 — Oubli d'attribution identifiable :** étant donné une classe
  comprenant Alice avec des scènes modifiables et Bilal sans chapitre
  attribué, lorsque l'enseignant consulte le bilan par élève, alors il peut
  distinguer ces deux situations sans devoir ouvrir chaque scène. Ce bilan
  ne crée pas d'attribution et n'empêche pas Bilal de travailler sur papier.
- **F06-AC33 — Suivi sans élargissement des droits :** étant donné Alice
  attribuée uniquement à « La lisière », lorsqu'elle consulte ou filtre son
  travail, alors les résultats ne révèlent aucune scène, consigne ni extrait
  du « Sanctuaire » non attribué. Ouvrir une scène applique les mêmes droits
  que depuis la page des parties et chapitres.
- **F06-AC34 — Deux avancements distincts :** étant donné une scène dont le
  travail élève est validé mais qui reste à préparer pour le livre, lorsque
  l'enseignant consulte le suivi, alors ces deux situations sont distinguées
  sans présenter le livre comme terminé du seul fait de la validation élève.

**Décision confirmée, révisée le 4 octobre 2026 — un suivi par projet :** le
suivi est celui d'un projet et s'ouvre depuis son onglet. Le suivi
transversal, d'abord confirmé pour retrouver les scènes de plusieurs projets,
est retiré : le porteur travaille sur un projet à la fois, rarement deux, et
ne veut pas les mélanger. Ce qui attend l'enseignant dans un autre projet se
lit sur sa carte, dans « Mes projets ». Les scènes à valider ou à reprendre
restent des sélections filtrées des scènes existantes, sans tâches
indépendantes à clôturer en plus du changement d'état de la scène. Rétablir
un suivi de plusieurs projets ne serait pas coûteux : un filtre de plus sur
les mêmes scènes.

**Présentation proposée :** une vue « Scènes » pour agir et une vue « Élèves »
pour repérer la répartition et les accès. Les filtres envisagés étaient
projet, classe, partie, chapitre, état et élève, avec des raccourcis courants
tels que « À valider ». La maquette du 4 octobre 2026 n'en garde que trois :
le chapitre, l'élève et l'état ; les nombres des états suivent le chapitre et
l'élève choisis.

**Deuxième critique d'ergonomie, le 4 octobre 2026, après la reprise :**
28/40 pour la lecture informée et 25/40 pour une lecture indépendante des
captures, contre 22 et 22 ; le détail est dans le
[design](design.md#suivi-repris-après-critique-4-octobre-2026). Le porteur
décide ensuite l'écran d'aide à l'ouverture du Suivi (ci-dessous), la
feuille du seul élève choisi sur la page des fiches
([F07.4](#f074--fiches-de-rédaction-pour-le-travail-sur-papier)) et une
reprise légère de la maquette avant un essai par une personne qui découvre
l'outil.

**Troisième critique d'ergonomie, le 4 octobre 2026, à la demande du
porteur, après ces ajustements :** 29/40 pour la lecture informée et 28/40
pour une lecture indépendante, soit 1 et 3 points de plus ; le détail est
dans le [design](design.md#suivi-repris-après-critique-4-octobre-2026).
Seule l'aide monte dans les deux lectures ; la cohérence ne bouge pas. Le
porteur décide ensuite que « Voir », sur la carte du projet, n'ouvre pas
l'écran d'aide (ci-dessous), et que les scènes sans élève peuvent être
réparties entre les élèves du chapitre à l'impression des fiches
([F07.4](#f074--fiches-de-rédaction-pour-le-travail-sur-papier)). Il demande
trois retouches, listées plus bas parmi les propositions. La suite est un
essai par une personne qui découvre l'outil, sans quatrième critique.

**Décisions confirmées le 4 octobre 2026 — après une critique d'ergonomie du
Suivi** (22/40 pour chacune des deux lectures, contre 29 et 27 pour le Livre) :

- **Retour au Suivi :** une scène ouverte depuis le Suivi propose d'y revenir
  d'un geste, avec les filtres choisis et à l'endroit quitté, comme
  [F11.6](#f116--trois-temps-pour-préparer-le-livre) le prévoit pour les
  scènes à finir.
- **Élèves sans chapitre :** leur nombre est rappelé en tête du Suivi, avec
  un lien « Voir » vers la vue « Élèves » ; rien n'est affiché quand tous
  ont un chapitre, ni dans le Suivi filtré sur les scènes à finir. C'est un
  lien et non un filtre : le porteur a constaté qu'un même élément ne peut
  pas informer et filtrer sans égarer. Le signal de F06-AC32 est conservé.
- **Textes gardés à part :** une seconde ligne de rappel, de la même forme,
  dit les scènes où un texte est gardé à part après un conflit de
  sauvegarde et ouvre la scène ; règle en
  [F08.1](#f081--écritures-concurrentes) (7 octobre 2026).
- **Scènes sans consigne :** elles ne sont plus signalées en tête du Suivi
  et n'y sont pas un filtre. La mention « sans consigne » suit le titre de
  la scène, ce qui garde l'absence identifiable (F07-AC20). Leur décompte,
  d'abord gardé dans « Parties et chapitres », en est retiré le 6 octobre
  2026 : la consigne est facultative, et la même mention y suit la scène
  ([F03.1](#f031--histoire-parties-chapitres-et-scènes)). Les filtres du Suivi
  sont le chapitre, l'élève et l'état, rien d'autre. Ces deux règles
  remplacent le bandeau de séance, l'alerte et la colonne « Consigne » ;
  une ligne « avant la séance », décidée le matin avec l'état des accès, les
  fiches et un décompte cliquable des scènes sans consigne, est écartée le
  même jour.
- **État des accès :** il n'est pas rappelé dans le projet. Les horaires
  sont un réglage de la classe ([F06.4](#f064--classe-de-référence-et-postes-partagés)),
  que l'enseignant et ses élèves connaissent.
- **Fiches de rédaction depuis le Suivi :** un bouton « Imprimer les fiches
  de rédaction », avec une icône d'information qui dit ce qu'elles sont. Il
  ouvre les fiches sur les scènes listées à ce moment-là qui restent à
  écrire ou à reprendre et qui ont une consigne ; ce choix se corrige avant
  d'imprimer. Si un élève est choisi dans le Suivi, on arrive sur sa feuille
  avec « Dont Alice s'occupe », et sur la feuille du chapitre avec « Tout
  son chapitre », dont la liste montre aussi les scènes des camarades :
  précision confirmée le 4 octobre 2026, ce qui est listé est ce qui
  s'imprime. La forme de
  la fiche est en [F07.4](#f074--fiches-de-rédaction-pour-le-travail-sur-papier).
- **Scène sans texte :** une scène « En cours » dont le texte est vide est
  affichée « Texte vide », d'un tampon neutre. D'abord propre au Suivi, cet
  affichage vaut depuis le 4 octobre 2026 partout où l'état de la scène se
  lit : sa page, le chapitre, le graphe, la scène à côté de l'aperçu, pour
  l'adulte comme pour l'élève. C'est une règle d'affichage : les états et
  les transitions de F07.1 ne changent pas, la liste des états à choisir ne
  compte pas « Texte vide », et une scène vide peut avoir été travaillée sur
  papier.
- <a id="f06-texte-vide"></a>**Ce qui fait un texte (révisé par le porteur
  le 10 novembre 2026) :** le texte d'une scène est vide tant qu'aucun
  paragraphe de récit n'y porte un mot. Seul le récit compte. Une note de
  l'enseignant n'est pas du texte de la scène (F05.2), une liaison cachée non
  plus ; **une phrase de choix non plus,** automatique ou réécrite à la main
  (sur recommandation) ; **une action de jeu et une image non plus**
  (précisé par lui le même jour, contre la première rédaction, qui les
  comptait encore : « ce n'est pas du texte »). Jusque-là tout cela comptait :
  depuis que le plan se construit dans « Chemins »
  ([F03.1](#f03-construire)), les scènes reliées avant d'être écrites
  auraient toutes porté « En cours » sans que personne y ait écrit. Une scène
  qui n'a que des choix, une action de jeu ou une image porte donc « Texte
  vide », compte parmi les textes vides du Suivi et des fiches de rédaction
  (F07.4), ne se remet pas (F07.1), ne « contient pas de travail » (F06.1) et
  se supprime sans confirmation depuis le schéma (F03-AC56).
  - **Le Livre ne bloque que ce qui n'a rien à imprimer.** Pour les contrôles
    (F09.2), une scène est « vide » quand elle n'a ni récit, ni action de
    jeu, ni image : c'est le cas d'une scène qui n'a que des choix, dite
    « Pas encore de texte ». Une scène faite d'une image pleine page, ou d'une
    seule action de jeu, s'imprime telle quelle et ne bloque pas le PDF
    définitif. Précision prise en construisant, confirmée par le porteur le
    10 novembre 2026 : sans
    elle, un passage illustré sans texte aurait empêché d'imprimer le livre.
  - **Rien n'en est perdu pour autant.** Là où l'application garde un texte,
    « vide » garde son sens strict, rien du tout : une scène qui n'a que des
    choix laisse une version précédente quand on y écrit par-dessus
    (F08.2), devient « Ancien texte de la scène » dans un échange (F08.1), et
    se lit avec ses choix partout où un texte se montre. La lecture d'essai
    la traverse comme avant, avec la mention « Cette scène n'a pas encore de
    texte. ».
  - **« ✦ Écrire »** suit désormais la même idée : tant qu'aucun récit n'est
    écrit (F13.6).
  - **Alternatives écartées :** ne compter que les phrases automatiques, et
    garder pour du texte une phrase réécrite à la main ; garder pour du texte
    une action de jeu et une image, d'abord rédigé ainsi. La scène n'a
    toujours pas de récit.
- **Scène suivante à valider (4 octobre 2026) :** juste après avoir validé
  une scène « À valider », ou y avoir demandé une reprise, l'enseignant se
  voit proposer la scène « À valider » suivante, sans repasser par la
  liste : celle du Suivi quand il en vient, avec ses filtres de chapitre et
  d'élève, sinon dans l'ordre du projet. Le retour au Suivi reste proposé ;
  quand il n'en reste plus, la page le dit.
- **Aide à l'ouverture du Suivi (après la deuxième critique) :** à
  l'ouverture de l'onglet, un écran d'aide occupe la page, comme à
  l'ouverture d'une étape du Livre
  ([F11.6](#f116--trois-temps-pour-préparer-le-livre)) : ce qu'on fait ici,
  puis quelques questions repliées — le sens des états, qui s'occupe d'une
  scène, ce que sont les fiches de rédaction —, « Commencer » et la case
  « Ne plus afficher ». Peu de questions, pour ne pas perdre le lecteur. Un
  bouton « Aide », discret, rouvre cet écran ; la légende des états reste
  aussi derrière son icône, à côté des tampons. Sans cette aide, les deux
  lectures confondaient « Validé » et « Prête ». L'écran n'est pas affiché
  quand on vient du Livre finir des scènes, ni quand on arrive par « Voir »,
  sur la carte du projet, pour relire les scènes à valider : décision du
  4 octobre 2026, après la troisième critique, l'aide s'interposant au
  moment le plus fréquent. Ouvert ensuite par son onglet, le Suivi montre
  son aide comme avant. Cette règle remplace, le même
  jour, la légende ouverte une fois en bulle à la première visite, d'abord
  retenue : le porteur préfère une seule façon d'être aidé, celle du Livre.
  Deux alternatives restent écartées : la légende derrière sa seule icône,
  et la légende affichée en permanence sous les tampons. Le moment où
  l'aide revient suit la règle du Livre et sa question ouverte.

**Décisions confirmées le 4 octobre 2026 — navigation de l'adulte :**

- **Colonne de navigation (révisé le 8 novembre 2026, décidé par le
  porteur) :** sur un écran large, toute la navigation de l'adulte tient
  dans une colonne à gauche, qui remplace la barre du haut et l'en-tête du
  projet ; la page commence en haut de l'écran. De haut en bas : le logo,
  qui mène à « Mes projets » ; le projet en cours, sa vignette, son titre
  entier et sa classe, dont le nom ouvre la page de la classe ; ses quatre
  onglets (Préparation, Parties et chapitres, Suivi, Livre), le Suivi
  portant le nombre de scènes à valider, sans rien à zéro ; « Lire à
  l'essai » et « Réglages du projet », une page comme « Mon compte »
  (d'abord un panneau ; ouvrir ses réglages ne devient pas le dernier
  onglet du projet) ; « Mes projets » et « Mes classes » ;
  en bas, le compte (initiales, nom, solde d'étoiles, menu de « Mon
  compte ») et « Replier ». Dans un chapitre ou une scène, l'onglet d'où
  l'on vient reste désigné (Parties et chapitres, ou Suivi pour une scène
  ouverte depuis le Suivi), et le fil de retour reste en tête du contenu.
  Ouverte par défaut, avec les mots ; l'adulte la replie en icônes d'un
  clic, le nom se lisant au survol, et ce choix est gardé sur cet
  ordinateur ; rien ne se replie tout seul, sauf sur un écran de moins de
  1200 px, où elle commence repliée. Sur un écran étroit (moins de 900 px),
  une barre mince en haut porte le titre du projet et un bouton qui ouvre la
  colonne par-dessus la page. Chaque page porte en tête son titre (le nom de
  l'onglet, du chapitre, de la scène…) et, à sa droite, son bouton « Aide »
  quand elle en a un. « Changer de classe » passe dans les réglages du
  projet, avec la même condition (aucun chapitre attribué), comme les deux
  choix de la création (« Projet de classe · Récit à choix »), lus en tête
  de ces réglages ; la classe n'a
  pas d'entrée à elle, l'enseignant l'ouvrant surtout en début d'année.
  Aucune entrée de la colonne ne mène à un suivi de tous les projets.
  **Raison :** sur un portable d'école (1366 × 768), la barre et l'en-tête
  prenaient 208 px, plus du quart de la hauteur, avant le contenu, un tiers
  avec la ligne d'étapes du Livre ou de la Préparation, sur chaque onglet ;
  le chapitre et la scène perdaient les onglets du projet, et la classe ne
  s'ouvrait pas depuis le projet. **Ce qu'elle remplace :** la barre du haut
  globale du 4 octobre 2026, qui portait le nom du dernier projet ouvert,
  « Mes projets » et « Mes classes », sous laquelle chaque onglet répétait
  l'en-tête du projet (image, titre, classe, « Lire à l'essai »,
  « Réglages »). **Écartés :** une colonne d'icônes seules par défaut (une
  icône ne dit pas « Parties et chapitres » à qui découvre l'outil) ; une
  colonne qui se replie d'elle-même sur certaines pages (l'écran ne doit pas
  bouger sans geste) ; une entrée « La classe » dans la colonne.
- **Reprendre sans choisir :** connecté, l'adulte arrive dans le dernier
  projet ouvert, à son dernier onglet utilisé, sans aller jusqu'à une
  scène ; le projet, dans la colonne, y ramène de partout. Cette mémoire
  tient au compte, non au navigateur. Sans projet, ou si ce projet n'existe
  plus, il arrive sur « Mes projets ». L'alternative d'un « projet actuel »
  à choisir est écartée : un réglage à entretenir, faux dès la rentrée
  suivante.
- **Mes projets :** peu de projets, donc de grandes cartes. Chacune montre
  l'image, le titre, la classe et le type de récit, le nombre de scènes à
  valider et le pourcentage des scènes prêtes pour le livre ; le dernier
  projet ouvert porte « Continuer ». Les cartes sont rangées du projet
  ouvert le plus récemment au plus ancien (révisé le 8 novembre 2026 :
  rangées par date de création, la carte « Continuer » pouvait tomber au
  milieu de la deuxième rangée) ; un projet jamais ouvert prend sa date de
  création. Ce bouton s'appelait d'abord
  « Reprendre » ; le porteur le change le 4 octobre 2026, après la deuxième
  critique : le mot voisinait avec l'état « À reprendre », qui désigne le
  travail rendu à l'élève.

- **F06-AC53 — Reprendre sans choisir (révisé le 4 octobre 2026) :** étant
  donné Mme Laurent qui a quitté « Les passeurs de brume » sur son onglet
  Suivi, lorsqu'elle se connecte le lendemain depuis un autre ordinateur,
  alors elle arrive sur le Suivi de ce projet, sans passer par « Mes
  projets » ; le nom du projet, dans la colonne de navigation, l'y ramène
  depuis « Mes projets » (révisé le 8 novembre 2026 : d'abord dans la barre
  du haut).
- **F06-AC54 — Retour au Suivi :** étant donné le Suivi filtré sur « En
  cours » et défilé jusqu'à S034, lorsque l'enseignant ouvre S034 puis choisit
  « Retour au Suivi », alors il retrouve ce filtre et l'endroit de la liste
  qu'il avait quitté.
- **F06-AC55 — Scène sans texte :** étant donné S006 en cours d'écriture et
  sans texte, lorsque l'enseignant consulte le Suivi, alors elle porte
  « Texte vide » et non « En cours » ; dès qu'un texte y est enregistré, elle
  porte « En cours ». Elle porte le même tampon dans sa page, dans le
  chapitre et dans le graphe.
- **F06-AC105 — Scène qui n'a que des choix :** étant donné « Le ruisseau »,
  sans texte, à qui l'adulte vient de poser le choix « Traverser » depuis
  « Chemins », lorsque son état se lit, alors elle porte « Texte vide » et non
  « En cours », un élève ne peut pas la remettre, et elle figure parmi les
  textes vides du Suivi et des fiches ; lorsqu'un texte gardé à part y est
  mis, alors son choix se retrouve dans « Ancien texte de la scène » ; dès
  qu'une phrase de récit y est écrite, elle porte « En cours ». Étant donné
  une scène qui ne porte qu'une image pleine page, ou qu'une action de jeu,
  alors elle porte « Texte vide » elle aussi, et le Livre ne la compte pas
  parmi les scènes vides qui bloquent le PDF définitif.
- **F06-AC63 — Scène suivante à valider :** étant donné le Suivi filtré sur
  « À valider », qui liste S003, S016 et S021, lorsque l'enseignant ouvre
  S003 et la valide, alors « Suivante à valider : S016 » lui est proposé et
  l'y mène, « Retour au Suivi » restant offert ; lorsqu'il a validé la
  dernière, alors il lit qu'il n'en reste plus dans cette liste.
- **F06-AC56 — Élèves sans chapitre (révisé le 4 octobre 2026) :** étant
  donné Adam et Maëlys sans chapitre et six scènes sans consigne, lorsque
  l'enseignant ouvre le Suivi, alors il lit « 2 élèves sans chapitre » et
  « Voir », qui ouvre la vue « Élèves » sans rien filtrer ; les six scènes
  portent « sans consigne » après leur titre, et aucun décompte ni filtre
  ne les isole. L'état des accès n'y figure pas.
- **F06-AC57 — Fiches des scènes listées (corrigé le 4 octobre 2026) :**
  étant donné le Suivi filtré sur « La lisière » et « Texte vide », qui
  liste S018 et S019, celle-ci sans consigne, lorsque l'enseignant choisit
  « Imprimer les fiches de rédaction », alors les fiches s'ouvrent avec S018
  choisie, S019 ne pouvant pas l'être (F07-AC54), et il peut modifier ce
  choix avant d'imprimer. La première rédaction faisait cocher S019, ce que
  F07-AC54 exclut.
- **F06-AC58 — Carte d'un projet :** étant donné un projet de quarante
  scènes dont cinq à valider et une prête pour le livre, lorsque l'enseignant
  ouvre « Mes projets », alors la carte indique « 5 scènes à valider » et
  « 3 % des scènes prêtes pour le livre ».
- **F06-AC59 — Aide à l'ouverture du Suivi (révisé le 4 octobre 2026) :**
  étant donné Mme Laurent qui ouvre l'onglet Suivi, lorsque la page
  s'affiche, alors elle voit « Que fait-on ici ? », trois questions
  repliées, la case « Ne plus afficher » et « Commencer » ; lorsqu'elle
  choisit « Commencer », alors la liste des scènes s'affiche ; lorsqu'elle
  a coché la case, alors le Suivi s'ouvre ensuite directement et le bouton
  « Aide » rouvre cet écran.
- **F06-AC60 — « Voir » sans écran d'aide :** étant donné Mme Laurent, qui
  n'a pas coché « Ne plus afficher », et cinq scènes à valider, lorsqu'elle
  choisit « Voir » sur la carte du projet, alors elle arrive sur ces cinq
  scènes, sans écran d'aide ; lorsqu'elle rouvre plus tard le Suivi par son
  onglet, alors l'écran d'aide s'affiche.
- **F06-AC98 — Colonne de navigation (8 novembre 2026) :** étant donné
  Mme Laurent sur le Suivi de « Les passeurs de brume », projet de la classe
  CM1-CM2, sur un écran de 1366 px, lorsque la page s'affiche, alors la
  colonne à gauche porte le titre entier du projet, « CM1-CM2 », les quatre
  onglets, Suivi désigné, « Lire à l'essai », « Réglages du projet »,
  « Mes projets », « Mes classes » et son nom ; aucune barre ne se trouve
  au-dessus de la page, qui commence par « Suivi » et son bouton « Aide ».
- **F06-AC99 — L'onglet d'où l'on vient :** étant donné le Suivi, lorsque
  Mme Laurent ouvre S001, alors l'onglet Suivi reste désigné dans la
  colonne ; lorsqu'elle ouvre le chapitre « Le dernier bac » depuis
  « Parties et chapitres », puis une de ses scènes, alors c'est « Parties et
  chapitres » qui reste désigné ; de l'une ou de l'autre page, un clic sur
  « Livre » ouvre l'onglet Livre.
- **F06-AC100 — Les scènes à valider dans la colonne :** étant donné une
  scène à valider dans le projet, lorsque Mme Laurent ouvre n'importe quel
  onglet, alors « Suivi » porte « 1 » dans la colonne ; lorsqu'elle valide
  cette scène, alors le chiffre disparaît.
- **F06-AC101 — Replier la colonne :** étant donné la colonne ouverte,
  lorsque Mme Laurent choisit « Replier », alors la colonne ne garde que ses
  icônes, chaque nom se lisant au survol, et la page gagne la largeur
  rendue ; lorsqu'elle rouvre l'application le lendemain sur le même
  ordinateur, alors la colonne est toujours repliée, jusqu'à « Déplier ».
- **F06-AC102 — La classe depuis le projet, et le projet depuis la
  classe :** étant donné « Les passeurs de brume », projet de la classe
  CM1-CM2, lorsque Mme Laurent choisit « CM1-CM2 » sous le titre, dans la
  colonne, alors la page de la classe s'ouvre ; sur cette page comme dans
  « Mes classes », le titre du projet ouvre le projet. « Changer de
  classe » se trouve dans les réglages du projet tant qu'aucun chapitre
  n'est attribué.
- **F06-AC103 — Projets rangés par dernière ouverture :** étant donné « Le
  bidibule ridicule », créé le dernier, et « Les passeurs de brume », plus
  ancien mais ouvert ce matin, lorsque Mme Laurent ouvre « Mes projets »,
  alors « Les passeurs de brume » vient en premier, avec « Continuer ».
- **F06-AC104 — Écran étroit :** étant donné un écran de 390 px, lorsque
  Mme Laurent ouvre un onglet du projet, alors une barre mince porte le
  titre du projet et un bouton « Menu » ; ce bouton ouvre la colonne
  par-dessus la page, qu'un choix ou un clic à côté referme.

**Propositions de la maquette du 4 octobre 2026, sans retour du porteur :**

- Filtres d'état sous la forme des tampons du tableau, idée du porteur, à
  l'essai : le tampon choisi est plein, celui qui ne compte aucune scène est
  éteint et reste à sa place. La deuxième critique recommande de les garder :
  les deux lectures trouvent le chemin « À valider » sans aide. Elle relève
  que le tampon d'une ligne a le même dessin, en plus petit, sans se
  cliquer : à observer à l'essai. Un tampon informe (son nombre) et filtre à
  la fois, ce que le porteur a écarté pour les scènes sans consigne ; ici la
  rangée commence par « Toutes » et se lit comme une rangée de filtres.
- Libellés à l'écran des deux sélections par élève : « Dont Alice s'occupe »
  pour les prises en charge, « Tout son chapitre » pour les scènes
  accessibles (« Tous ses chapitres » s'il en a plusieurs), chacune avec son
  nombre, la première présélectionnée. « De son chapitre », d'abord proposé,
  n'était compris qu'avec la bulle. La vue « Élèves » reprend les mêmes
  mots. Les deux sélections confirmées et F06-AC36 ne changent pas.
- Phrases de la légende, qui disent à qui est le tour : à l'enseignant pour
  « À valider » et « Validé », à l'élève pour « À reprendre ».
- Filtres gardés pendant la visite, aller-retour vers une scène ou vers les
  fiches compris, et remis à zéro à chaque nouvelle entrée dans le Suivi.
  Après une validation faite dans la scène, « Retour au Suivi » rend le même
  filtre, la scène validée en moins.
- Dans la vue « Élèves », un élève sans chapitre porte un lien vers
  l'attribution, qui se fait dans « Parties et chapitres ».
- Élèves du chapitre rappelés dans l'en-tête de chaque groupe de scènes.
- Reprise légère après la deuxième critique : le titre d'une scène l'ouvre,
  comme le bouton de sa ligne ; « 5 scènes à valider », sur la carte du
  projet, est suivi d'un lien « Voir » qui ouvre le Suivi sur ces scènes, le
  reste de la carte reprenant le projet à son dernier onglet ; un élève sans
  chapitre est dit tel dans les deux sélections ; la rangée des états et le
  bouton des fiches restent en place quand la liste est vide ; une icône
  d'information dit ce qu'est « Qui s'en occupe » et que les élèves d'un
  chapitre se répartissent ses scènes ; l'échec de chargement n'affiche plus
  le rappel des élèves sans chapitre.
- Retouches après la troisième critique, demandées par le porteur d'après
  ses recommandations, leur forme restant à confirmer : une scène sans élève
  porte « Pas encore prise » dans un chapitre attribué, pour dire que les
  élèves prennent les scènes, et « Aucun élève » dans un chapitre qui n'en a
  pas ; le bouton « Aide » porte un point d'interrogation, au Suivi comme au
  Livre, le « i » restant le signe des bulles d'information ; la colonne
  « À noter » de la vue « Élèves », lue « mettre une note », devient
  « Signalement », puis « À régler » le 6 octobre 2026 ; en 390 px, la rangée des tampons prend toute la largeur
  sous un libellé « État » qui porte l'icône de la légende, le quatrième
  tampon dépasse, et le bord ne s'estompe que du côté où il en reste. Le
  porteur confirme le même jour le signe du bouton « Aide », au Livre
  compris ; les autres formes restent proposées.

**Décision confirmée — deux sélections par élève :** « Accessibles à Alice »
retrouve les scènes de ses chapitres attribués ; « Prises en charge par
Alice » retrouve celles dont elle assure la préparation ou le suivi selon
F06.3/F07.1, y compris celles dont le travail élève est validé et dont elle
reste l'élève de référence. L'état distingue le travail terminé du travail
restant à effectuer. Ce ne sont pas deux noms pour la même sélection. La
prise en charge ne prouve pas qu'Alice a écrit seule tout le texte.
Les textes remis par Alice constituent une troisième
information, conservée selon F07.1, qui subsiste même si une prise en charge
change. Un compteur d'accès ou de prises en charge ne mesure donc pas sa
contribution personnelle.

**Clarification — usage avant la séance :** l'enseignant consulte le suivi
pour connaître les scènes prévues ou prises en charge, le travail encore à
rédiger, à reprendre ou à valider, et les accès manquants. Cela ne crée ni
fiche de préparation pédagogique de séance, ni planning de rotation des postes,
ni liste de tâches indépendante. Le suivi repose sur les informations
consignées : une scène encore vide peut déjà avoir été travaillée sur papier.
Il ne mesure pas automatiquement cet avancement hors de l'application.

**Critères d'acceptation :**

- **F06-AC35 — Suivi d'un projet (révisé le 4 octobre 2026) :** étant donné
  deux projets contenant chacun une scène à valider, lorsque l'enseignant
  ouvre le Suivi de l'un d'eux avec ce filtre, alors il n'y voit que la scène
  de ce projet ; la carte de l'autre, dans « Mes projets », indique qu'une
  scène y est à valider.
- **F06-AC36 — Accès distinct de la responsabilité :** étant donné un
  chapitre de dix scènes attribué à Alice et Bilal, dont une seule
  scène prise en charge par Alice, lorsque l'enseignant sélectionne
  « Accessibles à Alice », alors les dix scènes sont retrouvées ; avec
  « Prises en charge par Alice », seule cette scène est retrouvée.
  Changer de filtre ne modifie ni attribution ni prise en charge.
- **F06-AC37 — Filtre sans tâche à clôturer en double :** étant donné une
  scène dans la sélection « À valider », lorsque l'enseignant valide le
  travail élève selon F07, alors elle ne satisfait plus ce filtre, sans
  action supplémentaire pour clôturer une tâche de suivi.

**Décision du 13 octobre 2026 — ce que liste « Mon travail » :** arbitré
avant l'étape 4 du plan, d'après la recommandation d'une entrée qui met en
avant les reprises et les prises en charge de l'élève sans lui faire croire
qu'il n'a aucun accès.

- **Ses scènes, et elles seules :** « Mon travail » liste les scènes dont
  l'élève s'occupe, rangées par urgence — à reprendre, en cours, texte
  vide, remises (« Mme Laurent relit »), puis validées et prêtes —, et dans
  l'ordre du plan à urgence égale. Les scènes validées restent visibles :
  c'est son travail fini.
- **Un seul bouton plein :** sur la première scène qui attend l'élève (à
  reprendre, en cours ou texte vide).
- **Scènes à prendre :** sous la liste, une ligne par chapitre qui en a :
  « 3 scènes ne sont pas encore prises dans ton chapitre », et le lien
  « Voir », qui ouvre la page du chapitre. Ne comptent que les scènes sans
  élève qui s'écrivent encore. La page du chapitre est le seul endroit où
  l'on prend une scène, une ou plusieurs
  ([F06.3](#f063--prise-en-charge-et-signalement-du-travail), F06-AC38).
- **Aucune scène :** une phrase le dit, et le bouton plein devient « Choisir
  une scène », vers son chapitre. Il l'est aussi quand aucune de ses scènes
  ne l'attend plus et qu'il en reste à prendre.
- **Scènes des camarades :** elles ne sont pas dans « Mon travail » ;
  l'élève les lit dans le chapitre.
- **Scène reçue par le partage des fiches**
  ([F07.4](#f074--fiches-de-rédaction-pour-le-travail-sur-papier)) : elle
  arrive dans sa liste comme les autres, sans mention.
- **Ce qui ne change pas :** hors des horaires, « Mon travail » ne liste
  rien (F06.4) ; une scène où l'élève est arrêté porte sa phrase, sans
  bouton pour écrire (F08-AC17) ; toute l'histoire en cartes reste sous la
  liste.
- **Alternative écartée :** lister aussi les scènes libres dans « Mon
  travail », chacune avec « Je m'en occupe » : un clic de moins, mais deux
  endroits pour le même geste et une liste plus longue pour un enfant.

- **F06-AC95 — Mon travail, par urgence :** étant donné Bilal, qui s'occupe
  de S017 à reprendre, S021 en cours, S022 sans texte, S016 à valider et
  S012 validée, lorsqu'il ouvre « Mon travail », alors il lit ces cinq
  scènes dans cet ordre, S017 seule portant le bouton plein ; S015, dont
  Alice s'occupe dans le même chapitre, n'y figure pas.
- **F06-AC96 — Scènes à prendre :** étant donné trois scènes de « La
  lisière » sans élève et encore à écrire, lorsque Bilal ouvre « Mon
  travail », alors il lit sous sa liste « 3 scènes ne sont pas encore
  prises dans ton chapitre » et « Voir », qui ouvre la page du chapitre ;
  lorsqu'elles sont toutes prises, alors la ligne n'est plus affichée.
- **F06-AC97 — Aucune scène à son nom :** étant donné Chloé, attribuée à
  « La lisière » et qui ne s'occupe d'aucune scène, lorsqu'elle ouvre « Mon
  travail », alors une phrase le lui dit et « Choisir une scène » ouvre son
  chapitre ; rien ne lui dit qu'elle n'a pas de chapitre.

**Variantes :** les récits classiques et à choix utilisent les mêmes états
de travail. En mode personnel, le suivi de l'auteur porte sur ses scènes et
la préparation du livre selon F11.1 ; il ne crée pas de remise d'élève à
valider. Les filtres de classe et d'élève y sont sans objet.

**Décision du 13 octobre 2026 — le Suivi d'un projet personnel :** arbitré
avant l'étape 4 du [plan](plan.md#étape-4--faire-travailler-la-classe--prendre-remettre-relire-valider-suivre).
Un projet personnel a son onglet Suivi : le même écran, dont on retire ce
qui ne concerne pas l'auteur seul.

- **Ce qu'il montre :** les scènes de tout le livre, par partie et
  chapitre, avec leur état ; le filtre Chapitre et la rangée des tampons
  « Toutes », « Texte vide », « En cours », « Prête », les deux états du
  mode personnel selon
  [F11.1](#f111--distinguer-travail-élève-terminé-et-scène-prête-pour-le-livre).
- **Ce qu'il n'a pas :** la bascule Scènes / Élèves et la vue « Élèves », le
  filtre Élève et ses deux sélections, la colonne « Qui s'en occupe », le
  rappel des élèves sans chapitre, le bouton des fiches de rédaction
  ([F07.4](#f074--fiches-de-rédaction-pour-le-travail-sur-papier)), la
  scène suivante à valider et les encouragements (F07.5).
- **Ce qu'il garde :** « Retour au Suivi » depuis la scène, avec le filtre
  et l'endroit quittés ; la ligne de rappel des textes gardés à part
  ([F08.1](#f081--écritures-concurrentes)) ; l'écran d'aide à l'ouverture,
  réduit à ce qu'on fait ici et au sens des états.
- **Scènes à finir :** le décompte du temps « Relire », au Livre, ouvre ce
  Suivi filtré sur les scènes à finir, comme en mode classe (F11-AC78). La
  question laissée en [F03.1](#f031--histoire-parties-chapitres-et-scènes),
  « où l'auteur retrouve ses scènes à finir dans tout le livre », est
  réglée ; la page du chapitre reste sans filtre (F03-AC41).
- **Motif :** depuis le 6 octobre 2026, le chapitre est le plan et le Suivi
  est le travail ; sans Suivi, l'auteur n'avait aucun endroit où voir d'un
  coup ce qui reste à écrire. C'est le même écran avec des colonnes en
  moins.
- **Alternative écartée :** pas d'onglet, le Livre renvoyant au plan, comme
  dans la maquette ; il aurait fallu rendre un filtre d'état à « Parties et
  chapitres », d'où le porteur l'a retiré.

- **F06-AC91 — Suivi d'un projet personnel :** étant donné un projet
  personnel de douze scènes, dont trois sans texte, sept en cours et deux
  prêtes, lorsque l'auteur ouvre l'onglet Suivi, alors il voit ses douze
  scènes par chapitre, les tampons « Toutes 12 », « Texte vide 3 », « En
  cours 7 » et « Prête 2 », et le filtre Chapitre ; il n'y trouve ni vue
  « Élèves », ni filtre Élève, ni colonne « Qui s'en occupe », ni bouton
  des fiches. Lorsqu'il choisit « Texte vide », alors seules les trois
  scènes sans texte restent listées.
- **F06-AC92 — Retour au Suivi en mode personnel :** étant donné ce Suivi
  filtré sur « En cours », lorsque l'auteur ouvre une scène puis choisit
  « Retour au Suivi », alors il retrouve ce filtre et l'endroit quitté.

**Erreurs et approfondissements différés :** distinguer aucun résultat pour
les filtres choisis, aucun travail attribué, fermeture horaire et échec de
chargement ; la maquette du 4 octobre 2026 en propose trois écrans,
l'aucun-résultat nommant les filtres en cause. La fermeture horaire n'y est
pas montrée : l'état des accès n'est plus rappelé dans le projet. La présentation des
comptes et le calcul d'éventuels indicateurs restent à concevoir. La deuxième critique relevait
l'absence de toute date dans le Suivi : montrer l'ancienneté d'une remise,
ou trier les scènes « À valider » par la plus ancienne, est écarté par le
porteur le 4 octobre 2026, comme une complexité sans grand gain. Aucun autre indicateur que le pourcentage des scènes prêtes, sur la carte
du projet, n'est décidé ; le classement des encouragements, lui, est décidé
en [F07.5](#f075--encouragements-de-lenseignant). Les règles existantes de correction et de validation restent
en F07/F11 ; cette liste n'introduit pas une validation automatique ou en lot.

## F07 — Révision et validation

**Acquis du brief :** l'enseignant accompagne et valide ; texte source et texte
final doivent être distingués. Les propositions narratives des élèves s'inscrivent
dans ce cadre, sans validation automatique.

### F07.1 — Du travail préparatoire au travail élève validé

**Décision confirmée — consigne numérique facultative :** l'absence de
consigne saisie dans l'application n'empêche pas un élève autorisé de commencer
à écrire dans une scène modifiable. La consigne peut avoir été donnée oralement
ou sur papier. L'application signale son absence à l'enseignant sans imposer
de ressaisie ni d'étape de validation supplémentaire. Les droits de F06 et les
restrictions de modification restent applicables. Cette règle concerne les
récits classiques comme les récits à choix ; l'auteur personnel n'est pas
tenu de renseigner une consigne pour écrire.

**Critères d'acceptation :**

- **F07-AC19 — Recopier sans consigne numérique :** étant donné un élève
  autorisé dans un chapitre, une scène modifiable sans consigne numérique
  et une fiche papier déjà remise, lorsqu'il ouvre la scène, alors il peut
  saisir son texte sans que l'enseignant doive recopier la consigne.
- **F07-AC20 — Absence visible sans blocage :** étant donné une scène sans
  consigne numérique, lorsque l'enseignant consulte sa préparation, alors
  cette absence est identifiable et ne bloque pas l'écriture autorisée.

Côté élève, l'absence de consigne se dit en une phrase, à la place de la
consigne : « Pas de consigne écrite. Suis celle que Mme Laurent t'a
donnée. » (proposé le 5 octobre 2026, dans la maquette).
La forme du signalement à l'enseignant et le traitement d'une fiche
imprimable sans consigne restent à préciser ; aucune consigne n'est inventée
ou reprise automatiquement d'un autre support par cet accord.

**Usage de référence confirmé :** la correction se fait normalement d'abord
sur feuille, mais des corrections restent nécessaires après la saisie. Une
fois le travail élève validé, l'enseignant peut encore avoir des finitions à
effectuer avant que la scène entière soit prête pour le livre.

**Décisions confirmées :**

- L'application accepte un texte préparé et corrigé sur papier comme un texte
  encore à réviser. Le parcours sur papier n'est pas obligatoire.
- Si la recopie convient, l'enseignant peut la vérifier puis la valider sans
  imposer un cycle supplémentaire de commentaires et de révision.
- Si une correction est nécessaire, il peut demander une révision avant de
  valider, ou corriger directement lui-même. Le texte remis par l'élève est
  conservé au moment de la soumission explicite de la scène.
- L'enseignant peut corriger le texte courant à tout moment, y compris avant
  la première soumission. Cette correction seule ne crée ni remise ni
  validation du travail élève. Le contrôle des sauvegardes concurrentes de
  F08.1 s'applique aussi à cette intervention sur un brouillon.
- Une action « Soumettre à l'enseignant » indique que la scène est prête à
  être relue. Elle conserve le texte de cette remise comme texte source,
  avant les corrections éditoriales manuelles ou assistées par l'IA.
- L'application termine l'enregistrement de la saisie à remettre avant de
  confirmer la soumission. La remise comprend les dernières modifications,
  sans remplacement silencieux par une version antérieure. Si cet
  enregistrement échoue ou rencontre un conflit, la soumission n'aboutit
  pas et la scène ne passe pas « À valider » du fait de cette tentative.
  La saisie reste préservée et l'incident est signalé selon F08 ; une copie
  de récupération n'est pas présentée comme une remise réussie.
- Après une demande de révision, une nouvelle soumission conserve une nouvelle
  référence sans remplacer la remise précédente. Les corrections ultérieures
  ne modifient pas rétroactivement les textes remis.
- Une scène possède un seul texte courant. Les corrections éditoriales portent
  sur ce texte ; les remises conservées restent des références distinctes en
  consultation. La validation du travail élève clôt sa tâche de rédaction,
  mais ne signifie pas que la scène est prête à imprimer : les finitions
  éditoriales et la préparation pour le livre relèvent de F11.1.
- Tant que la scène n'est pas validée, tout élève autorisé à écrire dans le
  chapitre peut retirer la soumission pour reprendre l'écriture sans attendre
  l'enseignant. Le passage est « À valider » → « En cours d'écriture ».
  Cela n'est pas réservé au dernier soumetteur.
- Dans l'état « À valider », l'éditeur est en lecture seule pour les élèves,
  quel que soit leur profil de participation. Pour reprendre l'écriture de
  leur initiative, ils doivent d'abord retirer explicitement la soumission.
  La consultation autorisée et la correction par l'enseignant restent possibles.
- Lorsque l'enseignant demande une révision, la scène passe « À reprendre ».
  Cet état et « En cours d'écriture » donnent les mêmes droits d'écriture aux
  élèves autorisés dans le chapitre. « À reprendre » signale spécifiquement
  un retour de l'enseignant à traiter ; le retrait volontaire de soumission
  mène à « En cours d'écriture ».
- Après cette demande de révision, l'élève reprend le texte courant, avec
  les corrections déjà enregistrées par l'enseignant. La dernière remise
  concernée reste consultable séparément ; elle ne remplace pas le texte
  courant. Cette règle est également confirmée pour ce retour demandé,
  indépendamment du retrait volontaire de soumission.
- Le retrait seul ne transfère pas la prise en charge. L'élève peut ensuite
  la reprendre explicitement selon F06.3 ; une nouvelle soumission conserve
  son effet de transfert au soumetteur. La reprise reste possible lorsque
  l'élève responsable est absent.
- Le parcours élève ne propose pas de restaurer une ancienne version du texte.
  Après retrait de la soumission, l'élève reprend le texte courant, y compris
  les corrections déjà enregistrées par l'enseignant. La remise antérieure
  reste conservée comme référence et n'est pas remise à la place de ce texte.
- L'absence de correction simultanée par l'enseignant n'est pas un préalable
  au retrait. Le début d'une correction par l'enseignant ne crée pas de statut
  bloquant et n'oblige pas l'élève à attendre un retour pour révision. Le
  contrôle des sauvegardes concurrentes de F08.1 reste applicable.
- La soumission transfère automatiquement la prise en charge au soumetteur.
  Les corrections demandées s'adressent à cet élève tant qu'il conserve
  cette prise en charge ; une reprise explicite ou une réattribution change
  le responsable du suivi. L'élève auparavant signalé n'est plus le
  destinataire de référence des nouvelles demandes.
  Cette responsabilité ne désigne pas à elle seule l'auteur du texte et ne
  modifie pas les attributions de chapitre ni les remises déjà conservées.
- La validation du travail élève est effectuée par l'enseignant à l'échelle
  de la scène. Elle est indépendante de celle des autres scènes du chapitre
  et du fait que les finitions pour le livre soient achevées. La vérification
  des enchaînements relève de F09. L'élève de référence reste signalé pour
  retrouver le travail terminé dans le suivi, selon F06.3/F06.5.
- Au moment de valider, l'application vérifie que le texte et l'état
  correspondent encore à ceux examinés par l'enseignant. Si un retrait,
  une nouvelle soumission ou une modification sont intervenus entre-temps,
  la validation est suspendue : le changement est signalé et le texte
  courant est présenté avant une nouvelle décision. Cette protection ne
  crée ni suivi permanent de présence ni verrou de session.
- Finir de saisir ou de recopier ne valide pas automatiquement le texte.
- Un élève disposant de l'un des deux profils ne peut pas modifier directement
  un texte validé. Il peut demander une évolution selon F07.2 ; la réouverture
  effective du travail reste sous la responsabilité de l'enseignant.
- L'enseignant peut rouvrir explicitement un travail déjà validé avec l'action
  « Demander une nouvelle reprise ». La scène revient « À reprendre » depuis
  le texte courant ; les remises antérieures restent conservées. Le travail
  élève doit ensuite être soumis puis validé à nouveau. Les simples retouches
  de l'enseignant conservent la validation selon F11.1 et ne déclenchent pas
  cette réouverture.
- L'enseignant peut solliciter une aide IA facultative lors de la correction.
  Les actions retenues et leurs limites sont décrites en F13.1.

**Décision confirmée le 5 octobre 2026 — un texte vide ne se remet pas :**
tant que la scène est « Texte vide » au sens de
[F06.5](#f065--suivi-du-travail-et-accès-aux-scènes), la remise n'est pas
proposée à l'élève : le bouton est inactif et l'écran lui dit d'écrire
d'abord. Dès qu'un texte est saisi, la remise redevient possible, selon les
règles ci-dessus. Cette règle ne concerne que la remise par un élève :
l'enseignant garde la main sur l'état de la scène, texte vide compris.

- **Motif :** la critique du côté élève (5 octobre 2026) relevait un bouton
  « Remettre » actif sur une scène sans texte ; une remise vide n'apprend
  rien à l'enseignant et retire l'écriture à l'élève.
- **F07-AC67 — Remise d'un texte vide :** étant donné S018 « Texte vide »,
  dont Alice s'occupe, lorsqu'elle ouvre la scène, alors la remise est
  inactive et l'écran lui dit d'écrire d'abord ; lorsqu'elle a saisi une
  phrase, alors elle peut remettre la scène, qui n'est plus « Texte vide ».

**Décision confirmée le 4 octobre 2026 — l'enseignant a la main sur l'état
de la scène :** dans un projet de classe, l'enseignant peut mettre une scène
dans l'état qu'il veut, depuis n'importe quel état : « En cours »,
« À reprendre », « À valider », « Validé » ou « Prête ». Les transitions du
tableau ci-dessous restent le parcours ordinaire ; ce choix direct s'y
ajoute.

- **Motif du porteur :** l'enseignant termine parfois lui-même un texte et
  le valide, faute de temps ou parce que l'élève est absent ; cela lui est
  arrivé. La critique d'ergonomie de la page de scène (23/40 pour chacune
  des deux lectures) relevait aussi qu'on ne pouvait revenir ni sur une
  validation, ni sur une demande de reprise, ni sur « prête », et qu'une
  scène « À reprendre » que l'élève ne reprend pas n'avait, en juin, pas
  d'autre issue que l'exclusion du livre.
- **Ce que le choix permet, et qui manquait :** finir soi-même une scène
  « En cours » ou « À reprendre » et la valider ; passer d'un geste de
  « À valider » à « Prête » ; annuler une validation ou une demande de
  reprise ; retirer « Prête » (voir
  [F11.1](#f111--distinguer-travail-élève-terminé-et-scène-prête-pour-le-livre)).
- **Effet pour les élèves :** celui de l'état choisi, tel qu'il est défini
  plus haut. « En cours » et « À reprendre » leur rendent l'écriture ;
  « À valider », « Validé » et « Prête » la leur retirent. Mettre une scène
  « À valider » ou « Validé » sans remise d'élève ne crée aucune remise ;
  depuis « À valider », un élève autorisé peut toujours retirer la remise
  pour réécrire.
- **« À reprendre » propose la remarque**, qui reste facultative : voir
  [F07.3](#f073--retours-de-révision). « Demander une nouvelle reprise »
  n'est plus une commande à part : c'est le choix de cet état depuis
  « Validé » ou « Prête ».
- **Ce qui ne change pas :** les remises restent conservées ; la prise en
  charge ne change pas avec l'état ; les élèves ne disposent toujours que
  de la remise et de son retrait ; une retouche de l'enseignant garde
  l'état de la scène ; revenir de « Prête » à un autre état retire le
  repère « prête », comme une réouverture.
- **Validation suspendue :** la vérification du texte examiné s'applique
  au choix de « Validé » ou de « Prête », comme à la validation.
- **Corrections non enregistrées :** tant que les corrections de
  l'enseignant ne sont pas enregistrées — échec de F08.1 —, le changement
  d'état attend, comme la soumission d'un élève attend l'enregistrement de
  sa saisie. Après un conflit, ses corrections sont gardées à part et
  l'état se choisit de nouveau dès que la page montre le texte à jour
  ([F08.1](#f081--écritures-concurrentes), 7 octobre 2026).
- **Scène sans élève :** elle n'a que trois états, « En cours », « Validé »
  et « Prête » ; voir F11.1 et, pour la scène que l'enseignant s'attribue,
  [F06.3](#f063--prise-en-charge-et-signalement-du-travail).
- **Alternative écartée :** réserver « À valider » aux scènes qu'un élève a
  remises, recommandation de la critique, pour qu'un élève ne trouve pas sa
  scène en lecture seule sans l'avoir remise. Le porteur l'écarte :
  l'enseignant a la main sur tout.

**Propositions pour la suite du parcours :**

- Afficher l'avancement du chapitre à partir de celui de ses scènes, sans
  imposer une seconde validation des textes au niveau du chapitre.

**Principales transitions acquises :** dans cette section, « En cours
d'écriture » et « travail élève validé » désignent les états que l'écran
nomme « En cours » et « Validé » (F11.1, 4 octobre 2026) ; « demander une
nouvelle reprise » est, depuis la même date, le choix de l'état
« À reprendre », sans commande à part.

| État de départ | Action | Résultat |
| --- | --- | --- |
| En cours d'écriture | Un élève soumet la scène. | La scène passe à valider ; la remise est conservée et le soumetteur prend en charge le suivi. |
| À valider | Un élève autorisé à écrire dans le chapitre retire la soumission avant validation. | La scène repasse en cours d'écriture sans intervention préalable de l'enseignant ; la prise en charge ne change pas. |
| À valider | L'enseignant demande une révision. | La scène passe à reprendre ; les élèves autorisés peuvent écrire et le retour s'adresse au responsable du suivi. |
| À reprendre | Un élève soumet le texte retravaillé. | La scène repasse à valider ; une nouvelle remise est conservée et le soumetteur prend en charge le suivi. |
| À valider | L'enseignant valide le travail élève, après vérification du texte et de l'état examinés. | Le travail de rédaction de l'élève est terminé et il ne peut plus reprendre seul ; la préparation de la scène pour le livre reste distincte. Une modification intervenue depuis la relecture suspend la validation. |
| Validé ou Prête | L'enseignant choisit l'état « À reprendre ». | La scène revient à reprendre depuis son texte courant ; une nouvelle soumission puis une nouvelle validation sont nécessaires. Les remises antérieures restent conservées. |
| N'importe quel état | L'enseignant choisit un autre état (4 octobre 2026). | La scène prend cet état, avec ses effets pour les élèves ; aucune remise n'est créée ni supprimée, la prise en charge ne change pas. Si le texte a changé depuis sa relecture, le choix de « Validé » ou de « Prête » est suspendu. |

Le retrait volontaire avant validation et le retour pour révision demandé
par l'enseignant sont deux chemins distincts de reprise. Le second n'est pas
une condition préalable au premier. La présentation des retours et des commandes
de reprise reste à concevoir. La fréquence supposée faible des
interventions simultanées est une hypothèse d'usage, pas une suppression des
exigences de sauvegarde.

**Critères d'acceptation sur les éléments confirmés :**

- **F07-AC01 — Vérification après recopie :** étant donné un texte corrigé sur
  papier puis recopié, lorsque l'élève termine sa saisie, alors le texte ne
  devient pas automatiquement validé.
- **F07-AC02 — Validation sans révision imposée :** étant donné un texte que
  l'enseignant a vérifié et juge satisfaisant, lorsqu'il souhaite le valider,
  alors l'application n'exige pas qu'il ait auparavant demandé une révision.
- **F07-AC03 — Texte validé protégé :** étant donné un texte validé, lorsqu'un
  élève disposant de l'un des deux profils tente de le modifier directement,
  alors sa modification ne remplace pas le texte validé.
- **F07-AC04 — Validation indépendante :** étant donné un chapitre de dix
  scènes dont neuf satisfont l'enseignant, lorsqu'il valide ces neuf scènes,
  alors elles restent validées tandis que la dixième peut rester à réviser.
- **F07-AC05 — Correction directe :** étant donné un texte remis par un élève,
  lorsque l'enseignant le corrige directement, alors la correction est possible
  sans imposer une nouvelle saisie à l'élève et le texte remis reste conservé.
- **F07-AC07 — Soumission distincte de la validation :** étant donné une scène
  en cours de rédaction, lorsque l'élève la soumet à l'enseignant, alors le
  texte de cette remise est conservé comme référence et la scène est présentée
  comme prête à relire, sans être automatiquement validée.
- **F07-AC08 — Plusieurs remises conservées :** étant donné une première
  soumission A suivie d'une demande de révision, lorsque l'élève soumet son
  nouveau texte B, alors A et B restent consultables séparément et une
  correction ultérieure de l'enseignant ne remplace ni A ni B.
- **F07-AC09 — Retrait autonome :** étant donné une scène soumise par Alice
  et pas encore validée, lorsqu'Alice retire sa soumission, alors la scène
  revient en cours d'écriture sans attendre une action de l'enseignant et
  le texte de la remise précédente reste conservé.
- **F07-AC10 — Transfert lors de la soumission :** étant donné une scène
  signalée comme prise en charge par Alice, lorsque Bilal, autorisé à écrire
  dans ce chapitre, soumet le texte, alors Bilal devient l'élève indiqué comme
  prenant en charge la scène et le destinataire des corrections demandées pour
  cette remise. Les droits de chapitre d'Alice restent inchangés.
- **F07-AC11 — Travail élève terminé :** étant donné un texte dont le travail
  élève satisfait l'enseignant mais dont les finitions ne sont pas achevées,
  lorsqu'il valide le travail élève, alors l'élève ne peut plus retirer la
  soumission pour reprendre seul. Cette validation ne déclare pas la scène
  prête pour le livre et les remises restent consultables séparément.
- **F07-AC12 — Retrait par un camarade :** étant donné une scène soumise par
  Alice, pas encore validée, lorsque Bilal, lui aussi autorisé à écrire dans
  le chapitre, retire la soumission, alors la reprise est permise sans Alice
  ni intervention de l'enseignant. Le retrait seul laisse Alice responsable
  du suivi ; une reprise explicite par Bilal selon F06.3, une nouvelle
  soumission ou une réattribution par l'enseignant peut ensuite le modifier.
- **F07-AC13 — Reprise du texte corrigé non validé :** étant donné une remise A
  dont l'enseignant a enregistré une correction B sans valider la scène,
  lorsqu'un élève autorisé retire la soumission, alors il reprend l'écriture
  depuis B sans attendre que l'enseignant ait terminé sa relecture. A reste
  consultable comme référence de la remise.
- **F07-AC14 — Demande de révision identifiable :** étant donné une scène à
  valider, lorsque l'enseignant demande une révision, alors la scène apparaît
  « À reprendre » et les élèves autorisés à écrire dans le chapitre peuvent
  la modifier. S'ils reprennent de leur propre initiative en retirant une
  soumission sans demande de révision, la scène apparaît « En cours d'écriture ».
- **F07-AC23 — Reprise après correction enseignante :** étant donné une
  remise A d'Alice et un texte courant B comprenant deux corrections de
  l'enseignant, lorsque celui-ci demande à Alice de développer la description,
  alors Alice reprend B et peut consulter A séparément. Le retour pour
  révision ne restaure pas A à la place de B.
- **F07-AC26 — Validation fondée sur le texte examiné :** étant donné Mme
  Laurent relisant une remise, puis Alice retirant cette soumission et
  modifiant le texte depuis une autre session, lorsque Mme Laurent demande
  la validation depuis sa relecture initiale, alors la scène n'est pas
  validée par cette action. Le changement est signalé et le texte courant
  est présenté avant une nouvelle décision de l'enseignante.
- **F07-AC27 — Nouvelle reprise après validation :** étant donné une scène
  dont le travail élève est validé et dont le texte courant comprend des
  retouches enseignantes, lorsque Mme Laurent choisit l'état
  « À reprendre », alors la scène y revient avec ces retouches conservées.
  Une nouvelle remise passe « À valider » et exige une nouvelle validation ;
  les remises antérieures restent consultables.
- **F07-AC28 — Dernière saisie incluse dans la remise :** étant donné Alice
  ajoutant une dernière phrase dont l'enregistrement est encore en cours,
  lorsqu'elle clique sur « Soumettre », alors la soumission n'est confirmée
  qu'après l'enregistrement de cette saisie. La remise conservée contient
  cette phrase et la scène passe ensuite « À valider ».
- **F07-AC29 — Échec de sauvegarde pendant la remise :** étant donné Alice
  demandant la soumission et un enregistrement qui échoue ou détecte un
  conflit, lorsque l'application traite cette demande, alors elle ne
  confirme aucune remise réussie et ne fait pas passer la scène « À valider »
  du fait de cette tentative. La saisie est préservée, son état réel de
  conservation est indiqué et l'incident est signalé ; une ancienne version
  n'est pas soumise silencieusement à sa place.
- **F07-AC30 — Lecture seule pendant la relecture :** étant donné une scène
  « À valider » et Alice autorisée à écrire dans son chapitre, lorsqu'elle
  l'ouvre, alors elle peut la consulter mais pas modifier directement son
  texte, avec l'un ou l'autre profil. Lorsqu'elle retire explicitement la
  soumission, la scène revient « En cours d'écriture » et elle peut reprendre
  le texte courant ; les remises restent conservées.
- **F07-AC31 — Correction avant première remise :** étant donné un brouillon
  jamais soumis, lorsque Mme Laurent corrige le texte courant, alors la
  correction est permise sous le contrôle des sauvegardes concurrentes de
  F08.1. Cette action seule ne crée pas de remise et ne valide pas le travail
  élève ; les élèves autorisés retrouvent le texte courant corrigé.
- **F07-AC61 — Finir à la place de l'élève :** étant donné S028
  « À reprendre », que Lina, absente, ne reprendra pas, lorsque Mme Laurent
  termine le texte puis choisit l'état « Validé », alors la scène est
  validée sans nouvelle remise ; la remise précédente reste consultable et
  Lina reste indiquée.
- **F07-AC62 — Annuler une validation :** étant donné S016 validée par
  erreur, lorsque Mme Laurent choisit l'état « À valider », alors la scène
  attend de nouveau sa relecture, sa remise est conservée et les élèves ne
  peuvent toujours pas la modifier sans retirer la remise.
- **F07-AC63 — De « À valider » à « Prête » :** étant donné S003 remise et
  relue, lorsque Mme Laurent choisit l'état « Prête », alors le travail de
  l'élève est validé et la scène est prête pour le livre, d'un seul geste.
- **F07-AC64 — « À valider » sans remise :** étant donné S015 en cours
  d'écriture, jamais remise, lorsque Mme Laurent choisit l'état
  « À valider », alors la scène prend cet état sans qu'aucune remise soit
  créée ; Alice la lit sans pouvoir la modifier et peut la reprendre en
  retirant la remise.
- **F07-AC65 — État en attente de l'enregistrement :** étant donné une
  correction de Mme Laurent qui n'a pas pu être enregistrée, lorsqu'elle
  choisit un autre état, alors l'état ne change pas tant que la correction
  n'est pas enregistrée, et elle en est informée.

### F07.2 — Propositions et changements protégés

**Décision confirmée :** les deux profils peuvent adresser à l'enseignant une
demande de suppression ou de modification après validation, en expliquant
le changement souhaité. La demande ne modifie pas elle-même le récit.
L'enseignant décide, puis effectue le changement ou rouvre le travail.
La forme de la demande et le parcours détaillé de sa décision restent à préciser.

**Décision du 5 octobre 2026 — demandes à l'oral en première livraison :**
l'application ne propose aucune demande écrite de l'élève, ni pour modifier
un texte validé, ni pour ajouter ou supprimer une scène. L'élève demande à
l'enseignant en classe. Pour un texte validé, l'écran le lui dit (« Pour
changer quelque chose, demande à Mme Laurent. ») ; l'enseignant rouvre le
travail s'il le veut, par le choix de l'état selon F07.1, ou crée et
supprime lui-même les scènes. Cette décision révise la demande adressée
dans l'application, décidée ci-dessus ; le porteur la confirme en deux
temps le même jour, d'abord pour la modification après validation, puis
pour l'ajout et la suppression (« on reste à l'oral »).

- **Motif :** une demande écrite suppose, côté adulte, une liste des
  demandes et leurs états (traitée, refusée, sans objet), que le Suivi n'a
  pas ; le porteur a déjà retenu l'oral pour les changements de choix
  (F06.1) et pour les réponses aux retours (F07.3). La critique du côté
  élève (5 octobre 2026) relevait un bouton « Demander un changement » qui
  partait au premier clic, sans rien pouvoir dire ni annuler.
- **Conséquences :** le profil « écriture et propositions » garde son nom
  et ses droits ; ses propositions se font à l'oral. Le critère F07-AC06
  ci-dessous, écrit pour une demande dans l'application, ne s'applique pas
  à la première livraison : la scène reste dans le récit tant que
  l'enseignant ne l'a pas supprimée lui-même.
- **Alternative conservée pour plus tard :** une demande écrite d'une phrase,
  visible dans le Suivi, si l'usage montre que l'oral ne suffit pas.

- **F07-AC66 — Texte validé, demande à l'oral :** étant donné S014 validée,
  lorsqu'Inès l'ouvre, alors elle la lit, ne peut pas la modifier, et
  l'écran lui indique de s'adresser à l'enseignante pour un changement ;
  aucune commande de demande ne lui est proposée.
- **F07-AC68 — Ajout ou suppression, à l'oral :** étant donné Alice, profil
  « écriture et propositions », qui voudrait une scène de plus dans son
  chapitre, lorsqu'elle ouvre son chapitre, alors aucune commande de
  création ni de demande ne lui est proposée ; l'enseignante crée la scène
  si elle retient l'idée.

**Critère d'acceptation :**

- **F07-AC06 — Demande sans application :** étant donné une scène contenant
  du travail, lorsque l'élève en propose la suppression, alors l'enseignant
  peut prendre connaissance de cette demande et la scène reste dans le récit
  tant qu'il n'a pas décidé et effectué sa suppression.

**Questions ouvertes F07 :**

- Présentation de la consultation séparée des remises et du texte courant ;
  aucun repérage automatique des différences mot à mot n'est encore décidé.
- Présentation du transfert de prise en charge au moment d'une soumission
  par un camarade.
- Présentation de l'attente d'enregistrement et reprise d'une tentative de
  soumission interrompue ; l'obligation d'enregistrer la saisie complète
  avant confirmation et l'arrêt sur échec ou conflit sont acquis en F07.1.
- Forme des consignes. Les demandes de changement se font à l'oral en
  première livraison (F07.2, 5 octobre 2026) ; leur forme écrite et leur
  traitement ne sont plus à concevoir pour cette livraison.
- Changement de responsable de suivi par l'enseignant et conservation des
  contributions dans l'historique.
- Effet d'une réouverture du travail élève sur une scène déjà déclarée prête
  pour le livre ; le nouveau cycle de reprise et validation est acquis
  ci-dessus, tandis que ce repère éditorial reste à préciser en F11.1.
- Suppression par l'enseignant : scène contenant du travail, choix pointant
  vers elle, annulation et récupération.

### F07.3 — Retours de révision

**Décisions confirmées :**

- L'enseignant peut écrire des remarques liées à une scène et y citer une
  expression du texte si nécessaire. Des annotations attachées précisément
  aux mots ne sont pas indispensables à la première livraison.
- Les retours sont lisibles par les élèves autorisés à lire la scène.
- Le travail à reprendre est signalé au responsable du suivi, déterminé selon
  F07.1. Être destinataire du retour et avoir le droit de le consulter sont
  deux notions distinctes.
- La correction directe du texte reste possible selon F07.1.
- **Remarque facultative (4 octobre 2026) :** demander une reprise propose
  d'écrire une remarque sans l'exiger, comme la consigne numérique : le
  retour a pu être donné à l'oral ou sur la feuille de l'élève.
- **Mot d'écran (6 octobre 2026) :** l'adulte comme l'élève lisent
  « remarque » (« Remarque pour Bilal », « Remarque de Mme Laurent ») ;
  « retour » y est réservé au geste de revenir en arrière. « Retour de
  révision » reste le terme de ces documents.
- La première livraison ne propose ni réponse écrite de l'élève aux retours
  ni note accompagnant une nouvelle soumission. Si l'élève bloque, il demande
  directement une explication à l'enseignant en classe ou attend de le voir.
  Ce choix limite le suivi supplémentaire pour un bénéfice jugé faible dans
  l'usage retenu. Les demandes de changements protégés de F07.2 conservent
  leur périmètre acquis ; elles ne constituent pas une réponse aux retours.
- Les retours sont conservés avec la remise qu'ils concernent. Lors d'une
  nouvelle soumission, la scène revient « À valider » ; les anciens retours
  restent consultables pendant la relecture, sans être présentés
  indéfiniment comme des demandes encore attendues sur la nouvelle remise.
  L'enseignant vérifie les changements et formule, si nécessaire, une nouvelle
  demande de reprise. La nouvelle soumission ne prouve pas automatiquement
  que les remarques précédentes ont été correctement traitées.

**Critères d'acceptation :**

- **F07-AC15 — Remarque de scène :** étant donné un passage à clarifier,
  lorsque l'enseignant demande une reprise, alors il peut associer sa remarque
  à la scène sans sélectionner une plage de caractères ni annoter un mot.
- **F07-AC16 — Retour consultable par les contributeurs :** étant donné Bilal
  responsable du suivi et Alice autorisée à lire la même scène, lorsque
  l'enseignant émet une remarque, alors les deux peuvent la consulter et le
  travail à reprendre est signalé à Bilal. Alice ne devient pas responsable
  du suivi du seul fait qu'elle consulte le retour.
- **F07-AC24 — Reprise sans échange écrit supplémentaire :** étant donné
  Alice reprenant une scène après un retour de l'enseignant, lorsqu'elle
  soumet son texte retravaillé, alors aucun champ de réponse ou de note
  d'accompagnement ne lui est proposé ni demandé.
- **F07-AC25 — Retours conservés avec leur remise :** étant donné une
  remise A et les retours de l'enseignant qui ont motivé sa reprise, lorsque
  l'élève soumet B, alors la scène est « À valider » et les retours sur A
  restent consultables avec A pendant la relecture. Ils ne deviennent pas
  automatiquement des demandes de reprise sur B ; une nouvelle demande de
  l'enseignant replace la scène « À reprendre ».

Ces règles s'appliquent aux projets de classe classiques comme à choix.
Le parcours adulte sans remise d'élève reste celui de F11.1.

**Proposition à l'essai (idée du porteur, 5 octobre 2026) — le retour
d'abord :** à la première ouverture d'une scène « À reprendre », l'élève
qui s'en occupe ne voit que la remarque de l'enseignant, en grand, et un
bouton « J'ai lu, j'écris ». Le retour prend alors sa place à côté du texte
et le curseur va dans le texte. Les autres élèves du chapitre lisent le
retour à sa place ordinaire. Sans remarque écrite, l'écran dit que la
reprise est demandée et renvoie vers l'enseignant. La proposition est dans
la maquette, sans décision à ce stade ; elle se jugera à l'essai avec des
élèves : un enfant peut cliquer sans lire.

**Précision de présentation (5 octobre 2026) :** après une nouvelle remise,
l'élève garde le dernier retour sous les yeux, replié sous la consigne, pour
vérifier qu'il y a répondu ; la règle de conservation ci-dessus ne change pas.

**Questions ouvertes :** forme du signalement et présentation de la
consultation des remises et de leurs retours ; repérage, dans le texte de
l'élève, des corrections que l'enseignant y a faites, relevé par la critique
du côté élève et non décidé. Les réponses écrites des élèves
et le devenir des retours après nouvelle soumission sont arbitrés ci-dessus.

### F07.4 — Fiches de rédaction pour le travail sur papier

**Liste de vérification (9 novembre 2026) :** sous la consigne de chaque scène,
la fiche imprime « J'ai pensé à » et une case vide par élément de la liste ;
l'élève la coche au crayon en se relisant. Les règles de la liste, à l'écran
comme sur papier, sont en [F13.2](#f132--formuler-une-consigne-et-sa-liste-de-vérification),
critères F07-AC100 à AC105.

**Besoin confirmé et retour d'usage :** l'enseignant doit pouvoir imprimer
les consignes des scènes dont le travail de rédaction reste à faire, avec
leur image lorsqu'elle est présente. Le porteur utilise fréquemment ces
supports pour permettre aux élèves d'avancer sur papier à la maison, puis
de recopier leur texte en classe ; il rapporte un gain de temps dans ses séances.
Cette possibilité fait partie du parcours initial retenu.

**Parcours acquis :** l'enseignant prépare les consignes et les fiches à
distribuer ; les élèves rédigent sur papier en classe ou à la maison, puis
saisissent leur texte dans l'application. La remise et la validation suivent
F07.1. Le travail sur papier reste une possibilité, sans devenir obligatoire.

**Règles confirmées :**

- Une fiche permet de retrouver la scène concernée, sa consigne et l'image
  prévue lorsqu'il y en a une. Les images restent facultatives.
- Le support distribué préserve les informations des autres chapitres que
  l'élève ne doit pas découvrir. Les modalités de sélection des fiches et de
  distribution seront précisées sans modifier les attributions de F06.
- La fiche de rédaction est distincte du PDF de travail du livre, qui sert
  à relire le récit assemblé selon F11.2. L'impression d'une fiche ne vaut
  ni soumission d'un texte ni validation du travail élève.

**Référence d'usage V0 vérifiée :** le parcours d'impression de fiches existe.
Son filtre retient les scènes « À faire » et « À réécrire », avec consigne,
image facultative et place pour écrire. Ce filtre est plus restreint que
toutes les scènes non validées ; il n'est pas repris comme règle V1.

**Critères d'acceptation sur les éléments confirmés :**

- **F07-AC17 — Consigne et image sur papier :** étant donné une scène à
  rédiger avec une consigne et une image, lorsque l'enseignant en prépare une
  fiche imprimable, alors la scène, sa consigne et son image y sont identifiables.
- **F07-AC18 — Recopie après travail à la maison :** étant donné un élève
  ayant rédigé sur sa fiche, lorsqu'il recopie ensuite son texte en classe,
  alors le parcours ordinaire de remise et de relecture reste disponible ;
  le fait d'avoir imprimé la fiche ne rend pas son texte déjà soumis ou validé.

**Décision confirmée — préparer le lot de fiches de la séance :**
l'enseignant sélectionne les scènes à imprimer dans une liste regroupée par
partie et chapitre, vérifie la sélection puis produit les fiches.
L'impression peut précéder les inscriptions et les attributions numériques :
une fiche se rattache à une scène, pas obligatoirement à un élève nommé.
L'enseignant distribue les fiches aux élèves concernés ; imprimer ne crée
aucun accès numérique. Ce parcours permet de commencer sur papier avant
que les accès individuels soient prêts, sans ajouter de planification
automatique des rotations sur les 10 postes.

- **F07-AC21 — Fiches avant inscriptions :** étant donné un projet de classe
  avec trois scènes préparées, sans élève encore inscrit ni attribution,
  lorsque l'enseignant sélectionne ces scènes et confirme l'impression,
  alors leurs fiches sont produites sans exiger de nom d'élève ni créer
  d'accès numérique. Le parcours fonctionne en récit classique comme à choix.
- **F07-AC22 — Lot vérifié avant impression :** étant donné des scènes dans
  deux chapitres, lorsque l'enseignant retire une scène de la sélection
  avant de produire le lot, alors seules les fiches des scènes encore
  sélectionnées sont produites ; la scène retirée de la sélection et son
  travail restent dans le projet.

**Décision confirmée le 4 octobre 2026 — une feuille qui liste les scènes :**
le porteur écarte une feuille par scène, qui consomme trop de papier. La
fiche de rédaction est une feuille compacte qui liste les scènes choisies,
numérotées par leur référence, chacune avec son titre, sa consigne, son
image éventuelle, le texte déjà écrit et la demande de reprise lorsqu'il y
en a. Elle ne réserve pas de place pour écrire : l'élève note le numéro de
la scène sur une feuille de classeur ou son cahier de brouillon, puis écrit,
complète ou corrige son texte. Cela tranche deux approfondissements
différés, la place du texte existant et des retours de révision, et la
place pour écrire.

**Décision confirmée le 4 octobre 2026 — par chapitre ou par élève, et
jamais sans consigne :** un réglage de la page des fiches dit comment les
feuilles sont faites. « Par chapitre » : une feuille par chapitre, avec ses
scènes choisies, à donner à ses élèves. « Par élève » : une feuille par
élève, à son prénom, avec les scènes choisies dont il s'occupe ; une scène
dont personne ne s'occupe n'est alors sur aucune feuille, et la page le dit,
sauf si l'enseignant la fait répartir (décision plus bas).
La liste des scènes peut être réduite à celles d'un élève. Une scène sans
consigne ne figure pas sur une fiche et ne peut pas être choisie. Dans les
deux réglages, un élève ne reçoit que des scènes de ses chapitres : la règle
ci-dessus sur les informations des autres chapitres reste tenue.
Conséquence à connaître : une consigne donnée seulement à l'oral, admise par
F07.1, ne donne pas de fiche.

**Décision confirmée le 4 octobre 2026, après la deuxième critique du
Suivi — un élève choisi, sa seule feuille :** lorsque la liste est réduite à
un élève, seules ses scènes cochées s'impriment, sur une feuille à son
prénom ; le décompte et le bouton d'impression le disent. Ce qui est affiché
est ce qui s'imprime. La maquette réduisait la liste sans réduire
l'impression : les fiches des autres élèves seraient parties aussi.
L'alternative écartée gardait le filtre comme simple aide pour retrouver des
scènes, en disant combien de scènes cochées restaient cachées. Les scènes
cochées des autres élèves ne sont pas décochées : elles reviennent avec
« Tous les élèves ».

**Décision confirmée le 4 octobre 2026 — à la suite, à découper :** un
second réglage imprime les parties à la suite, sans saut de page entre deux
chapitres ou deux élèves, pour ne pas laisser de blanc ; un trait de coupe
les sépare et l'enseignant découpe la part de chacun. Il se combine avec
« par chapitre » comme avec « par élève ». Chaque partie garde son en-tête,
avec le prénom lorsqu'il est connu.

- **F07-AC52 — Feuille compacte :** étant donné S015 en cours d'écriture
  avec un début de texte, S017 à reprendre avec un retour de l'enseignante et
  S018 sans texte, toutes trois choisies, lorsque l'enseignant produit la
  fiche, alors une même feuille liste les trois scènes sous leur référence,
  avec leur consigne ; S015 y porte son texte déjà écrit, S017 son texte et
  la demande de reprise, et aucune place n'est réservée pour écrire.
- **F07-AC53 — Une feuille par élève :** étant donné S015 et S018 dont Alice
  s'occupe, S017 dont Bilal s'occupe et S006 sans élève, toutes choisies,
  lorsque l'enseignant règle « par élève », alors une feuille au prénom
  d'Alice liste S015 et S018, une autre au prénom de Bilal liste S017, et la
  page indique que S006 n'est sur aucune feuille ; réglé « par chapitre »,
  S006 figure sur la feuille de son chapitre.
- **F07-AC54 — Pas de fiche sans consigne :** étant donné S019 sans consigne,
  lorsque l'enseignant prépare les fiches, alors S019 ne peut pas être
  choisie et ne figure sur aucune feuille ; dès qu'une consigne lui est
  ajoutée, elle peut l'être.
- **F07-AC55 — À la suite, à découper :** étant donné quatre scènes choisies
  pour Alice, Bilal et Jade, lorsque l'enseignant règle « par élève » et
  « À la suite, à découper », alors les trois parties se suivent sans saut
  de page, chacune sous le prénom de son élève, séparées par un trait de
  coupe ; sans ce réglage, chaque élève a sa feuille.
- **F07-AC56 — Un élève choisi, sa seule feuille :** étant donné S015 et
  S018 dont Alice s'occupe, S017 dont Bilal s'occupe et S024 dont Jade
  s'occupe, toutes cochées, lorsque l'enseignant choisit « Alice » dans la
  liste des élèves, alors la page indique « 2 scènes sur 1 feuille · Alice »
  et le bouton « Imprimer 1 feuille » ; les fiches de Bilal et de Jade ne
  s'impriment pas. Revenu à « Tous les élèves », il retrouve quatre scènes
  cochées sur trois feuilles.

**Décision confirmée le 4 octobre 2026, après la troisième critique du
Suivi — « par élève » : les scènes déjà prises, ou toutes, les autres étant
réparties :** en « par élève », l'enseignant tire au choix les seules scènes
choisies qu'un élève a déjà prises, ou toutes les scènes choisies ; dans ce
second cas, celles que personne n'a prises sont réparties entre les élèves
de leur chapitre.

- **Partage équitable :** on sert d'abord l'élève qui a le moins de scènes à
  son nom dans le chapitre, scènes terminées comprises, pour que chacun en
  ait autant au final. Exemple du porteur : Marie en a pris cinq, Mohamed
  une, il en reste six ; Marie en reçoit une et Mohamed cinq, six chacun. On
  ne retire rien à personne : si Marie en a huit, Mohamed une et qu'il en
  reste trois, Mohamed reçoit les trois.
- **Seulement à l'impression, et sur demande :** tant que les feuilles ne
  sont pas tirées, le partage n'est qu'une proposition, visible sur la page
  des fiches. Au moment d'imprimer, un message demande de le confirmer ;
  alors seulement chaque scène répartie passe au nom de son élève, comme
  une prise en charge de
  [F06.3](#f063--prise-en-charge-et-signalement-du-travail). Annuler, ou
  quitter la page, ne donne rien à personne.
- **Éviter, non empêcher :** c'est une prise en charge ordinaire, qui n'ôte
  aucun droit aux camarades du chapitre ; la reprise après avertissement et
  le changement d'élève par l'enseignant restent ceux de F06.3.
- **Motif du porteur :** trois élèves qui reçoivent la même feuille de
  chapitre peuvent écrire la même scène chacun de leur côté ; chaque scène
  doit avoir son élève, et les élèves autant de scènes les uns que les
  autres.

Alternatives écartées : une commande « Répartir » à part, dans le Suivi,
d'abord recommandée, le porteur plaçant le geste là où l'on tire les
feuilles ; un partage fait d'office, sans message ; une réservation
exclusive de la scène, qui rouvrirait F06-AC10 ; un nombre d'exemplaires de
la feuille du chapitre selon son effectif, question dont la décision est
partie.

- **F07-AC57 — Deux tirages par élève :** étant donné S015 et S018 dont
  Alice s'occupe, S017 dont Bilal s'occupe, S024 dont Jade s'occupe et S006
  sans élève, dans un chapitre attribué à Chloé, Dylan et Emma, toutes
  cochées, lorsque l'enseignant règle « par élève », alors la page indique
  quatre scènes sur trois feuilles et que S006 n'est sur aucune feuille ;
  lorsqu'il choisit de la répartir, alors S006 est proposée à Emma, qui a
  une scène à son nom quand Chloé et Dylan en ont deux, et la page indique
  cinq scènes sur quatre feuilles.
- **F07-AC58 — Partage équitable :** étant donné un chapitre attribué à
  Marie et Mohamed, cinq scènes prises par Marie, une par Mohamed et six
  sans élève, toutes les six cochées, lorsque l'enseignant les fait
  répartir, alors une est proposée à Marie et cinq à Mohamed ; avec huit
  scènes pour Marie, une pour Mohamed et trois sans élève, les trois sont
  proposées à Mohamed et aucune n'est retirée à Marie.
- **F07-AC59 — Rien avant la demande :** étant donné S006 proposée à Emma,
  lorsque l'enseignant choisit « Annuler » au message, ou quitte la page,
  alors S006 reste sans élève dans le Suivi ; lorsqu'il choisit « Répartir
  et imprimer », alors S006 est au nom d'Emma et sa feuille s'imprime.
- **F07-AC60 — Hors partage :** étant donné, la veille de la première
  séance, S018 avec consigne et S019 sans consigne dans « La lisière »,
  attribuée à trois élèves, et S060 dans « Le sommet », qui n'est attribué à
  personne, lorsque l'enseignant fait répartir les scènes cochées, alors
  S018 est proposée à un élève de « La lisière », S019 ne peut pas être
  cochée et la page indique que S060 n'est sur aucune feuille ; lorsqu'il
  réduit la liste à Alice, alors le partage n'est plus proposé.

**Précisions confirmées par le porteur le 4 octobre 2026**, d'abord
proposées par la maquette :

- **Où se trouve la commande :** dans la phrase qui signale les scènes sans
  élève (« Les répartir entre les élèves du chapitre », puis « Ne pas
  répartir »), et non dans un réglage toujours affiché.
- **Écarter une scène :** une scène à ne pas répartir se décoche, par
  exemple une scène de liaison que l'adulte écrit lui-même. L'élève proposé
  ne se change pas sur la page ; il se change ensuite, comme toute prise en
  charge.
- **Ordre :** les scènes sont données dans l'ordre du chapitre, pour que
  chacun garde des scènes voisines.
- **Hors partage :** une scène sans consigne, qui n'a pas de fiche ; la
  scène d'un chapitre non attribué, qui reste sur aucune feuille ; la page
  réduite à un élève, où le partage n'est pas proposé.

**Décisions du 13 octobre 2026 — partage qui ne tombe pas juste, élève de
plusieurs chapitres, partage à défaire, plafond :** arbitré avant l'étape 4
du plan.

- **À égalité :** quand plusieurs élèves ont le même nombre de scènes à
  leur nom, on sert d'abord celui à qui il reste le moins de scènes à
  écrire (en cours, à reprendre ou sans texte). S'ils sont encore à
  égalité, on sert celui qui a le plus de scènes validées ou prêtes : choix
  du porteur, les élèves n'écrivant pas à la même vitesse, celui qui en a
  déjà fait valider le plus finira le plus tôt et peut en recevoir une de
  plus. Ce second critère ne joue que si l'un d'eux a une scène encore « À
  valider » : à total égal et reste égal, c'est la seule différence
  possible. En dernier recours, l'ordre alphabétique des prénoms, pour que
  la proposition ne change pas d'un affichage à l'autre. Alternatives
  écartées : l'ordre alphabétique seul, qui donnerait toujours la scène de
  trop au même élève ; un tirage au sort, qui changerait à chaque ouverture
  de la page.
- **Des scènes qui se suivent :** on calcule d'abord combien chaque élève
  reçoit, puis les scènes sont données dans l'ordre du chapitre, part après
  part, en commençant par l'élève servi le premier. Donner une scène à
  l'un, la suivante à l'autre, aurait séparé les scènes voisines que la
  précision du 4 octobre voulait garder ensemble.
- **Élève de plusieurs chapitres :** on compte ses scènes dans tout le
  projet, et non dans le seul chapitre réparti, ce qui précise « dans le
  chapitre » de la règle du 4 octobre. Compté chapitre par chapitre, il
  aurait reçu une part entière dans chacun. Les chapitres sont répartis
  dans l'ordre du plan ; un élève déjà bien servi dans son premier chapitre
  peut ne rien recevoir dans le second. En « par élève », il a une seule
  feuille, ses scènes rangées par chapitre ; en « par chapitre », il reçoit
  la feuille de chacun de ses chapitres.
- **Partage fait à la confirmation :** les scènes passent au nom de leurs
  élèves dès que l'enseignant confirme le message, avant la fenêtre
  d'impression du navigateur. S'il ferme cette fenêtre sans imprimer, le
  partage reste fait : l'application ne sait pas si la feuille est sortie.
- **Annuler sur place :** tant que l'enseignant reste sur la page des
  fiches, une ligne dit « 6 scènes réparties » et propose « Annuler la
  répartition », qui rend « Pas encore prise » les scènes encore au nom de
  l'élève proposé. La page quittée, l'élève se change scène par scène, par
  « qui s'en occupe ». C'est la forme de « Ne plus garder ce texte »
  ([F08.1](#f081--écritures-concurrentes)). Alternative écartée : ne
  partager qu'après l'impression, que le navigateur ne signale pas de façon
  fiable.
- **Plafond, demandé par le porteur :** en « par élève », l'enseignant peut
  fixer un nombre de scènes à écrire par élève, « Au plus 4 scènes à écrire
  par élève », pour ne pas répartir d'un coup toutes les scènes d'un long
  livre — donner quatre textes en devoir, par exemple. Sans nombre, il n'y
  a pas de limite. Le nombre compte ce qu'il reste à écrire à l'élève dans
  le projet, scènes déjà à son nom comprises (lecture confirmée par le
  porteur) : un élève qui en a déjà autant ou plus ne reçoit rien, et garde
  sur sa feuille toutes ses scènes cochées. L'ordre de service ne change
  pas. Les scènes non données restent « Pas encore prise », sur aucune
  feuille, et la page dit combien ; comme elles sont données dans l'ordre
  du chapitre, ce sont les dernières du chapitre qui attendent. Alternative
  écartée : ne compter que les scènes nouvellement données, sans regarder
  ce que l'élève a déjà à écrire.
- **Le nombre ne donne rien à lui seul, demande du porteur :** des scènes
  libres ne sont ajoutées à tous que si l'enseignant a choisi « Les répartir
  entre les élèves du chapitre ». Sinon, la page signale seulement les
  élèves qui ont moins de scènes à écrire que le nombre fixé, et permet de
  compléter l'un d'eux : des scènes libres cochées de ses chapitres lui
  sont proposées, dans l'ordre du chapitre, jusqu'au nombre. Ce sont des
  propositions comme celles du partage : montrées sur la page, données à
  l'impression après le même message, annulables sur place de la même
  façon. Répartir avec un nombre revient à compléter tout le monde.
  Précisions prises en rédigeant, à confirmer : le signalement nomme les
  élèves et leur compte (« Emma (2), Dylan (3) et Jade (0) ont moins de 4
  scènes à écrire »), chaque prénom complétant cet élève ; « Ne pas
  compléter » retire sa proposition ; de deux élèves complétés l'un après
  l'autre, le premier reçoit les premières scènes libres ; sans nombre
  fixé, rien n'est signalé.
- **Sans répartition :** en « par élève », le tirage par défaut ne porte
  que les scènes que les élèves ont déjà prises (décision du 4 octobre) ;
  le partage ne vient que sur demande.
- **Dans « Mon travail » :** une scène reçue par le partage est une prise
  en charge comme les autres, sans mention
  ([F06.5](#f065--suivi-du-travail-et-accès-aux-scènes)).
- **Réglages par défaut et bouton « Réglages », décidés par le porteur le
  13 octobre 2026,** à l'essai de la page, qu'il juge « toujours trop
  compliquée » : à l'écran, le décompte, la feuille montrée et
  « Imprimer » ; tout le reste — par chapitre ou par élève, un seul élève,
  « À la suite, à découper », les scènes sans élève, le nombre, le
  complément — est derrière un bouton « Réglages ». Sans rien régler :
  une feuille par élève, une par page, et au plus 4 scènes à écrire par
  élève. Ce qui révise deux points plus haut : le nombre n'est plus absent
  par défaut, il vaut 4 et se change ou se vide dans les réglages ; et les
  élèves à compléter ne sont plus signalés sur la page, mais dans les
  réglages. Le nombre ne donne toujours rien à lui seul, et le partage ne
  vient toujours que sur demande. Précisions arrêtées avec lui ou prises en
  construisant : la page s'ouvre « par élève » dès qu'une scène cochée a un
  élève, « par chapitre » sinon, où « par élève » ne donnerait aucune
  feuille, et quand le Suivi demandait « Tout son chapitre » ; à côté du
  décompte, deux mots disent les scènes qui ne sortiront pas (« 9 sans
  élève », « 2 proposées ») et ouvrent les réglages, recommandation qu'il
  n'a pas commentée : cachée, cette information ferait imprimer 22 feuilles
  en croyant avoir tout ; quand le nombre empêche un partage, la note le
  dit (« chaque élève du chapitre a déjà 4 scènes à écrire »), à côté de la
  case où il se change.
- **Réglages gardés, décidé par le porteur le 14 octobre 2026 :** « on a
  généralement des habitudes » ; un réglage changé vaut dès la fois
  suivante. Les trois réglages — par chapitre ou par élève, « À la suite, à
  découper », le nombre de scènes par élève (vide compris) — sont gardés
  avec le compte de l'enseignant, dès qu'ils changent, sans bouton
  « Enregistrer », et servent dans tous ses projets, l'année suivante
  comprise (son choix, recommandé, contre des réglages par projet). Ne sont
  pas gardés : l'élève choisi, le partage et le complément, qui tiennent au
  moment. Quand aucune scène cochée n'a d'élève, ou que le Suivi demande
  « Tout son chapitre », la page s'ouvre par chapitre pour cette fois, sans
  effacer l'habitude. Un réglage changé pour une seule fois reste donc pour
  la suivante ; la barre le laisse voir (« en 5 parties à découper »,
  « Imprimer à la suite »).

- **F07-AC71 — Scène de trop :** étant donné « La lisière », attribuée à
  Chloé, Dylan et Emma, qui ont chacun deux scènes à leur nom — Chloé deux
  en cours, Dylan une en cours et une validée, Emma une en cours et une à
  valider —, et quatre scènes sans élève cochées, lorsque l'enseignant les
  fait répartir, alors Dylan en reçoit deux, Emma une et Chloé une : Dylan
  et Emma, à qui il reste une scène à écrire, passent avant Chloé, et
  Dylan, qui en a une validée, avant Emma. Les deux scènes de Dylan se
  suivent dans le chapitre. Rouverte, la page propose le même partage.
- **F07-AC72 — Élève de deux chapitres :** étant donné Alice, attribuée à
  « La lisière » et au « Sanctuaire », qui s'occupe de trois scènes de « La
  lisière », et Jade, attribuée au seul « Sanctuaire », sans scène, lorsque
  l'enseignant fait répartir trois scènes sans élève du « Sanctuaire »,
  alors les trois sont proposées à Jade ; en « par élève », Alice a une
  seule feuille.
- **F07-AC73 — Annuler la répartition :** étant donné six scènes réparties
  par « Répartir et imprimer » et la fenêtre d'impression fermée sans
  imprimer, lorsque l'enseignant regarde la page, alors il lit « 6 scènes
  réparties » et les six scènes sont au nom de leurs élèves ; lorsqu'il
  choisit « Annuler la répartition », alors elles redeviennent « Pas encore
  prise », sauf celle qu'un autre élève a prise entre-temps ; la page
  quittée puis rouverte, « Annuler la répartition » n'est plus proposé.
- **F07-AC74 — Plafond :** étant donné Marie, à qui il reste une scène à
  écrire, Mohamed, à qui il n'en reste aucune, et dix scènes sans élève
  cochées, lorsque l'enseignant fait répartir avec « Au plus 4 scènes à
  écrire par élève », alors quatre sont proposées à Mohamed et trois à
  Marie, les sept premières du chapitre, et la page indique que trois
  scènes restent sans élève, sur aucune feuille ; sans nombre, les dix sont
  réparties.
- **F07-AC75 — Compléter un élève :** étant donné « Au plus 4 scènes à
  écrire par élève », Emma, à qui il en reste deux, Dylan, à qui il en
  reste quatre, et cinq scènes sans élève cochées dans leur chapitre, sans
  répartition demandée, lorsque l'enseignant regarde la page, alors elle
  signale qu'Emma a moins de quatre scènes à écrire, sans rien lui
  proposer, et ne signale pas Dylan ; lorsqu'il complète Emma, alors les
  deux premières scènes libres du chapitre lui sont proposées et sa feuille
  en liste quatre ; elles ne passent à son nom qu'à l'impression, après le
  message de demande.

Restent proposés par la maquette : l'élève proposé montré dans la liste, en
pointillé ; « par chapitre », qui ne change pas.

**Propositions de la maquette du 4 octobre 2026, sans retour du porteur :**
le bouton d'impression à côté du décompte, toujours en vue, et non sous
l'aperçu ; « Tout décocher », séparé des raccourcis d'ajout, qui ne décoche
que les scènes affichées ; la mention « sans consigne : pas imprimée »
(« pas de fiche » jusqu'au 6 octobre 2026) ; une
phrase quand il n'y a rien à imprimer, qui dit pourquoi (« Rien à écrire ni
à reprendre dans les scènes listées », ou « Aucune scène choisie n'a encore
d'élève : rien à imprimer par élève », la veille de la première séance) ;
« 1 des 5 scènes choisies n'a pas d'élève : sur aucune feuille », pour
accorder les cases cochées et le décompte ; le pied de la feuille réduit à
« Fiche de rédaction · à recopier dans l'application ». Après la troisième
critique : le décompte dit « Aucune feuille » et le bouton « Imprimer »,
éteint, quand il n'y a rien à tirer, à la place de « 0 scène sur 0 feuille »
et « Imprimer 0 feuille » ; pour un élève choisi qui n'a rien, « Rien à
imprimer pour Adam », la liste disant s'il n'a aucun chapitre ou ne s'occupe
d'aucune scène. Conséquence à connaître de la feuille par élève : tant
qu'aucun élève n'a pris de scène, elle ne donne rien, sauf à faire répartir
les scènes ; sinon, la veille de la première séance, on imprime par
chapitre.

**Approfondissements différés :** correspondance avec les états V1 ;
pagination et présentation des images ; partie trop longue pour une page
lorsque les fiches sont à la suite.
L'aide IA à la formulation des consignes relève de F13.2 ; la présentation
de la liste de points pour rédiger sur les fiches reste à préciser.
Le travail papier en classe concerne aussi bien le récit classique que le
récit à choix.

**Décision du 13 octobre 2026 — pas de fiches en mode personnel :** un
projet personnel n'a ni bouton « Imprimer les fiches de rédaction » ni page
des fiches. La fiche sert à distribuer des consignes à des élèves ; l'auteur
seul n'en distribue à personne. Conséquence à connaître : pour travailler
sur papier, il n'a que le PDF de travail du livre (F11.2), qui porte les
textes et non les consignes. Alternative écartée : une feuille « par
chapitre » de ses propres consignes, usage trop rare pour un écran de plus.

- **F07-AC70 — Scène de l'enseignant hors des fiches :** étant donné S018,
  avec consigne, que Mme Laurent s'est attribuée dans « La lisière »,
  lorsqu'elle prépare les fiches, alors S018 ne peut pas être choisie et ne
  figure sur aucune feuille, « par chapitre » comme « par élève »
  ([F06.3](#f063--prise-en-charge-et-signalement-du-travail), 13 octobre
  2026) ; rendue à Alice, elle peut l'être.
- **F07-AC69 — Pas de fiches en mode personnel :** étant donné un projet
  personnel dont trois scènes ont une consigne, lorsque l'auteur ouvre son
  Suivi, alors aucune commande d'impression des fiches ne lui est proposée ;
  l'adresse de la page des fiches, tapée à la main, ne montre aucune fiche.


L'absence de consigne numérique ne bloque pas l'écriture selon F07.1 ; elle
écarte la scène des fiches, selon la décision ci-dessus.

#### Dictée à l'adulte

**Décidée par le porteur le 25 octobre 2026**, pour la page de scène seulement
([plan, « Suite recommandée », point 2](plan.md#suite-recommandée-après-louverture)),
**étendue par lui le 9 novembre 2026 à tous les champs que l'adulte remplit**
et construite le même jour en local. Origine : la transcription qu'il employait
pour les élèves en retard était de la parole vers du texte, non de la
reconnaissance de manuscrits ; c'est l'adulte qui lit à voix haute le texte
d'un élève (écrit sur le cahier ou dicté à l'adulte) pour ne pas le taper, pas
l'élève lui-même, dont le résultat serait médiocre. Ce n'est donc pas un accès
des élèves à l'IA (F13). Le parcours papier puis saisie n'en dépend pas.

**Décisions confirmées :**

- **Où :** un micro dans chaque champ de plusieurs lignes que l'adulte remplit
  (consigne, remarque de relecture, Préparation, personnages, résumés, réglages
  du projet et du livre, couverture, partage, idées de choix, images…) et
  « Dicter » dans la barre de la copie, parmi ce qu'on insère. Aucun micro côté
  élève, ni dans le lecteur. Pas de micro, par recommandation acceptée le
  9 novembre 2026 : les pages d'administration et d'essai des aides, le
  formulaire « Signaler » de la bibliothèque, la liste des noms d'auteurs (un
  prénom par ligne, que la dictée transcrit mal) et le paragraphe proposé d'une
  correction, qu'on retouche et ne dicte pas.
- **Geste :** un clic enregistre, le temps défile ; un second clic arrête, et le
  texte entendu s'écrit au curseur, ou à la place de la sélection, comme une
  frappe : la page l'enregistre comme d'habitude, et Ctrl+Z (⌘Z) le retire.
  Échap annule sans rien envoyer. Une seule dictée à la fois sur la page.
  Recommandé et retenu : le texte posé une fois l'enregistrement fini, plutôt
  qu'au fil de la parole, plus fiable pour la ponctuation et les noms.
- **Raccord :** une espace le sépare des mots voisins ; une majuscule en début
  de phrase ; au milieu d'une phrase, un mot courant perd sa majuscule (un nom
  la garde) et le point final du fournisseur s'efface devant une suite en
  minuscule. Le texte entendu n'est pas autrement changé : l'adulte le relit, et
  la correction (F13.1) reste une demande à part.
- **Service :** ElevenLabs (Scribe, modèle `scribe_v2`), dont le porteur a un
  forfait, sans essai comparatif, avec une clé à part pour le site
  (`ELEVENLABS_API_KEY`) et sa propre limite de consommation. Les noms des
  personnages du projet ouvert, leurs autres noms et ses objets partent comme
  indices, pour qu'ils s'écrivent juste.
- **Prix :** gratuite pour tous les comptes, sans étoile (exception de F14).
  **Plafond :** trois heures par compte et par mois, heure de Paris, garde-fou
  et non élément de l'offre ; cinq minutes au plus par enregistrement, qui
  s'arrête alors de lui-même et part à la transcription. Seule compte la durée
  que le fournisseur a transcrite.
- **Données :** ni le son ni le texte ne sont gardés par l'outil ; le journal ne
  note que la date et la durée de chaque dictée transcrite, pour le plafond.
  ElevenLabs s'inscrit parmi les sous-traitants (page « Confidentialité » et
  contrat de sous-traitance type).

**Messages :** « La dictée n'est pas installée sur ce site. » ; « Vous avez
dicté trois heures ce mois-ci : la dictée revient le 1er du mois. » ; « La
dictée n'a pas répondu. Le texte n'a pas changé. » ; « Rien n'a été entendu.
Parlez plus près du micro. » ; « Le micro n'est pas autorisé pour ce site.
Autorisez-le dans le navigateur, puis réessayez. » ; dans la copie, hors d'un
paragraphe : « Placez le curseur dans un paragraphe du récit, puis dictez. »

**Critères d'acceptation :**

- **F07-AC87 — Le micro chez l'adulte seulement :** étant donné Mme Laurent sur
  la page d'une scène, alors la consigne a son micro et la barre de la copie
  « Dicter » ; étant donné Alice sur sa scène, aucun micro n'apparaît.
- **F07-AC88 — Dicter, arrêter :** étant donné la consigne « Lou arrive au
  pont. », lorsque Mme Laurent clique le micro, lit une phrase et clique de
  nouveau, alors la phrase entendue s'écrit après la consigne, s'enregistre
  comme une frappe, et ⌘Z la retire.
- **F07-AC89 — Raccord :** « et » suivi de « Le pont tremble » entendu donne
  « et le pont tremble » ; « avec » suivi de « Pipo le renard » garde la
  majuscule de Pipo ; après « Lou avance. », la phrase entendue commence par une
  majuscule, après une espace.
- **F07-AC90 — Échap annule :** pendant l'enregistrement, Échap arrête sans rien
  écrire, rien n'est envoyé et rien ne compte au plafond.
- **F07-AC91 — Cinq minutes au plus :** au bout de cinq minutes,
  l'enregistrement s'arrête de lui-même et part à la transcription.
- **F07-AC92 — Plafond du mois :** étant donné trois heures dictées par Mme
  Laurent ce mois-ci, lorsqu'elle clique un micro, alors le message du plafond
  s'affiche avant tout enregistrement ; M. Martin dicte toujours ; les dictées
  du mois dernier ne comptent pas.
- **F07-AC93 — Sans clé :** sur un site où la clé n'est pas posée, le premier
  clic dit « La dictée n'est pas installée sur ce site. » et rien ne part.
- **F07-AC94 — Échec :** une réponse inutilisable, un délai dépassé ou un son
  vide laissent le texte tel quel, le disent, et ne comptent pas.
- **F07-AC95 — Noms du projet :** les personnages de « Les passeurs de brume »
  (Lou, « la petite », Le passeur) et l'objet « Lanterne de brume » partent en
  indices ; ceux d'un projet d'un autre adulte, jamais.
- **F07-AC96 — Rien de gardé :** le journal ne contient que l'adulte, la date,
  la durée et le fournisseur ; un adulte lit ses lignes, pas celles d'un autre,
  et n'en écrit ni n'en efface aucune.
- **F07-AC97 — Une à la fois :** pendant une dictée dans la copie, le micro de la
  consigne attend, puis revient.
- **F07-AC98 — Dans la copie :** le texte entendu s'écrit au curseur d'un
  paragraphe de récit ou d'une note ; hors d'eux, le clic le dit sans
  enregistrer.
- **F07-AC99 — Micro refusé :** le navigateur refuse le micro : une phrase le
  dit, rien ne s'écrit.

**Questions ouvertes :** la qualité réelle en classe (bruit, voix lue
rapidement) et le gain de temps, à constater par le porteur ; la conservation
chez ElevenLabs (le mode sans rétention est réservé à leurs offres
entreprise) ; une dictée au fil de la parole (Scribe Realtime), si l'attente
de fin gêne à l'usage.

### F07.5 — Encouragements de l'enseignant

**Idée du porteur, décidée le 2 octobre 2026 pour la première livraison.**
Retour d'usage du porteur : il a déjà encouragé ainsi les textes de ses
élèves en classe et y voit une bonne source de motivation. Le parcours
détaillé est arbitré en entretien le 13 octobre 2026, plus bas ; ses écrans
se dessinent à la construction de l'étape 4 du plan, la maquette n'en
montrant aucun.

**Décisions confirmées le 2 octobre 2026 :**

- **Encouragement :** en mode classe, l'enseignant peut marquer d'un
  encouragement le texte d'une scène, et l'application les compte par élève.
- **Trois catégories :** effort, fine plume, créativité. Pas davantage dans
  la première livraison.
- **Forme scolaire :** une marque du type tampon ou bon point, cohérente avec
  le système visuel de la maquette ; ni cœur ni « j'aime ».
- **Élève encouragé :** celui qui a la prise en charge de la scène selon
  [F06.3](#f063--prise-en-charge-et-signalement-du-travail). Les élèves
  travaillent très rarement à deux sur un texte ; aucune répartition entre
  plusieurs auteurs n'est prévue.
- **Classement optionnel :** un classement de la classe peut être affiché, au
  choix de l'enseignant. Le porteur y voit une motivation possible, notamment
  pour mettre en avant un élève en difficulté qui fait des efforts. Ce
  qu'il montre, et à qui, est décidé le 13 octobre 2026, plus bas.

**Critères d'acceptation :**

- **F07-AC50 — Encouragement compté :** étant donné Bilal, qui a la prise en
  charge de S017, lorsque l'enseignante donne à cette scène un encouragement
  « effort », alors Bilal le retrouve sur sa scène et son total « effort »
  augmente de un.
- **F07-AC51 — Classement au choix (précisé le 13 octobre 2026) :** étant
  donné une classe dont l'enseignant n'a pas allumé « Montrer le classement
  aux élèves », lorsqu'Alice consulte ses encouragements, alors elle voit
  les siens et aucun total d'un camarade ; lorsque l'enseignant l'allume,
  alors « Mon travail » lui montre, pour chaque catégorie, les trois
  premiers et son propre total (F07-AC86).

**Décisions du 13 octobre 2026 — donner un encouragement :** arbitré en
entretien avant l'étape 4 du
[plan](plan.md#étape-4--faire-travailler-la-classe--prendre-remettre-relire-valider-suivre).

- **Où :** sur la page de la scène, une petite fiche « Encouragements pour
  Bilal » porte les trois tampons, « Effort », « Fine plume » et
  « Créativité ».
- **Un clic donne, un second retire,** sans confirmation ; le total de
  l'élève suit.
- **Combien :** une scène porte au plus un tampon de chaque catégorie pour
  un même élève, donc de zéro à trois. Un texte peut mériter à la fois
  l'effort et la créativité.
- **Quand :** à tout moment, dès que la scène a un élève et un texte, et
  pas seulement pendant la relecture d'une remise : l'effort se voit
  souvent sur un brouillon. L'encouragement tient à la scène, non à une
  remise ; il n'y a donc pas de cas à part pour la scène que l'enseignant
  valide sans remise (F07-AC61).
- **Sans effet ailleurs :** ni sur l'état de la scène, ni sur le livre, ni
  sur la version partagée ; il ne s'imprime pas sur les fiches de
  rédaction.
- **À qui :** à l'élève qui s'occupe de la scène au moment où l'enseignant
  le donne, et il le garde : si un camarade reprend ensuite la scène, le
  tampon reste compté pour le premier. Sur une scène passée d'Alice à
  Bilal, l'enseignant lit « Effort, pour Alice » et peut donner « Effort »
  à Bilal ; le cas est rare.
- **Sans élève :** une scène sans élève, ou que l'enseignant s'est
  attribuée, ne propose pas les tampons ; la fiche dit qu'aucun élève ne
  s'en occupe. Une scène au texte vide non plus.
- **Élève retiré de la classe :** il garde ses tampons sur ses scènes et
  sort des totaux affichés.
- **Ce que l'élève voit sur la scène, demande du porteur :** le tampon
  qu'il a reçu, et rien quand il n'en a pas — ni emplacement vide, ni les
  trois catégories en attente.
- **Alternatives écartées :** un seul encouragement par scène, dont on
  choisit la catégorie, plus rare donc plus précieux ; aucun plafond, où le
  compteur perd son sens ; l'encouragement donné pendant la seule relecture
  et gardé avec la remise, comme la remarque de F07.3, proposition d'abord
  notée ici ; le tampon qui suit la scène et passe au nouvel élève, plus
  simple à tenir, mais qui retirerait à Alice un encouragement mérité.

- **F07-AC76 — Donner et retirer :** étant donné S017 « En cours », avec un
  texte, dont Bilal s'occupe, lorsque Mme Laurent clique « Effort » puis
  « Créativité », alors la scène porte les deux tampons et les totaux de
  Bilal augmentent chacun de un ; lorsqu'elle clique de nouveau « Effort »,
  alors ce tampon est retiré et son total « effort » diminue de un ; la
  scène est toujours « En cours ».
- **F07-AC77 — Un par catégorie :** étant donné S017 portant déjà
  « Effort » pour Bilal, lorsque Mme Laurent regarde la fiche, alors
  « Effort » y est montré donné et ne peut pas l'être une seconde fois pour
  lui.
- **F07-AC78 — L'encouragement reste à son élève :** étant donné S015 où
  Alice a reçu « Effort », lorsque Bilal reprend la scène à son nom, alors
  le total d'Alice ne change pas, la fiche montre « Effort, pour Alice », et
  Mme Laurent peut donner « Effort » à Bilal.
- **F07-AC79 — Personne à encourager :** étant donné S060 sans élève, S018
  que Mme Laurent s'est attribuée et S022 sans texte, dont Bilal s'occupe,
  lorsqu'elle ouvre chacune, alors aucun tampon ne peut y être donné.
- **F07-AC80 — Rien tant qu'il n'y a rien :** étant donné S021, dont Bilal
  s'occupe, sans encouragement, lorsqu'il l'ouvre, alors rien n'y parle
  d'encouragement ; lorsque Mme Laurent lui a donné « Fine plume », alors
  il y voit ce tampon, sans les deux autres catégories.

**Décisions du 13 octobre 2026 — ce que voient les élèves, le classement,
le Suivi :**

- **L'élève et ses encouragements :** dans « Mon travail », la ligne d'une
  scène encouragée porte son tampon, et une ligne donne ses totaux, « Tes
  encouragements : Effort 3 · Fine plume 1 », seulement s'il en a au moins
  un. Aucune annonce quand un tampon arrive : il le découvre en ouvrant
  « Mon travail » ou sa scène.
- **Les camarades ne voient rien :** les tampons d'un élève ne se montrent
  qu'à lui et à l'enseignant, même quand un camarade du chapitre lit sa
  scène. Alternative écartée : le tampon visible de tous ceux qui lisent la
  scène, comme un bon point sur une copie, qui aurait ouvert les
  comparaisons sans que l'enseignant l'ait choisi.
- **Le classement, par catégorie :** pour chaque catégorie, les trois
  meilleurs totaux de la classe du projet, ex æquo compris, avec les
  prénoms. Aucun total toutes catégories ; un élève sans tampon n'apparaît
  nulle part. Tous les élèves de la classe comptent, quel que soit leur
  chapitre.
- **Ce que les élèves en voient, si l'enseignant le montre :** le classement
  est éteint par défaut. Un interrupteur du projet, « Montrer le classement
  aux élèves », dans la vue « Élèves » du Suivi, l'allume. « Mon travail »
  montre alors à chaque élève, pour chaque catégorie, les trois premiers et
  son propre total, rien d'autre : ni la suite du classement, ni le total
  d'un camarade hors des trois premiers.
- **Ce que l'enseignant en voit :** depuis la vue « Élèves » du Suivi, les
  trois premiers de chaque catégorie, que le classement soit montré aux
  élèves ou non ; « Voir la suite » déroule le classement entier, sans les
  élèves qui n'ont aucun tampon. Le classement entier ne se voit que depuis
  le compte de l'enseignant.
- **Motif :** un classement complet affiche un dernier, souvent le même,
  quand le but du porteur est de mettre en avant un élève en difficulté qui
  fait des efforts ; par catégorie, cet élève peut être premier en
  « Effort » sans que personne soit montré en queue aux élèves. Un total
  général récompenserait surtout ceux qui écrivent vite. Décidé par le
  porteur en deux temps le 13 octobre 2026 : d'abord le classement chez
  l'enseignant seul, puis les trois premiers et son propre total pour
  l'élève. Alternative écartée : la liste complète montrée aux élèves.
- **Au Suivi :** la vue « Élèves » gagne une colonne « Encouragements »,
  avec les trois totaux de l'élève. La vue « Scènes » ne montre pas les
  tampons et n'a pas de filtre de plus : elle sert à agir, et les tampons
  se lisent sur la page de la scène. Alternative écartée : trois colonnes
  triables, sur un écran déjà jugé dense.
- **D'une année à l'autre :** les encouragements appartiennent au projet.
  Un nouveau projet repart de zéro et rien ne suit le profil de l'élève
  ([F01.1](#f011--classes-années-et-éventuel-espace-école)) ; le projet
  d'une année passée garde ses tampons, que l'enseignant relit. Un total
  sur plusieurs années comparerait des élèves qui n'ont pas eu le même
  nombre de projets.

- **F07-AC81 — Totaux dans « Mon travail » :** étant donné Bilal, qui a
  reçu « Effort » sur S017 et S021 et « Fine plume » sur S017, lorsqu'il
  ouvre « Mon travail », alors il lit « Effort 2 · Fine plume 1 », sans
  « Créativité », et les lignes de S017 et S021 portent leurs tampons ;
  Chloé, qui n'en a reçu aucun, ne lit rien sur les encouragements.
- **F07-AC82 — Rien pour les camarades :** étant donné S017 de Bilal, qui
  porte « Effort », lorsqu'Alice, du même chapitre, l'ouvre pour la lire,
  alors elle n'y voit aucun tampon, et rien de ce que son poste reçoit ne
  dit les encouragements de Bilal.
- **F07-AC83 — Trois meilleurs totaux par catégorie :** étant donné, en
  « Effort », Lina 4, Bilal 3, Alice 3, Jade 2, Chloé 1 et vingt élèves
  sans tampon, lorsque Mme Laurent ouvre le classement, alors « Effort »
  montre Lina, puis Bilal et Alice ex æquo, puis Jade, et aucun total
  toutes catégories n'est affiché ; lorsqu'elle choisit « Voir la suite »,
  alors Chloé s'y ajoute, et les vingt élèves sans tampon n'y figurent
  toujours pas.
- **F07-AC86 — Ce que l'élève voit du classement :** étant donné les mêmes
  totaux et le classement montré aux élèves, lorsque Chloé ouvre « Mon
  travail », alors elle lit en « Effort » Lina, Bilal et Alice, Jade, puis
  son propre total, 1, sans « Voir la suite » ni rien qui dise son rang ;
  rien de ce que son poste reçoit ne contient le total d'un élève hors de
  ces trois premiers.
- **F07-AC84 — Colonne de la vue « Élèves » :** étant donné les mêmes
  totaux, lorsque Mme Laurent ouvre la vue « Élèves » du Suivi, alors la
  ligne de Bilal porte ses trois totaux dans « Encouragements » ; la vue
  « Scènes » ne montre aucun tampon.
- **F07-AC85 — Par projet :** étant donné Bilal, trois tampons dans « Les
  passeurs de brume », lorsque Mme Laurent crée un second projet pour la
  même classe, alors Bilal y part de zéro, et ses trois tampons restent
  dans le premier.

**Précisions à confirmer :** la forme du classement dans la vue « Élèves »
et dans « Mon travail » ; le total de l'élève n'y est montré, dans une
catégorie, que s'il y a au moins un tampon ; le dessin des trois tampons,
qui ne reprend aucune couleur d'état. Sans objet en mode personnel.

Ces règles sont validées dans leur ensemble par le porteur le 13 octobre
2026, avec celles du même entretien en F06.3, F06.5, F07.4 et F11.1.

## F08 — Sauvegarde et récupération

### F08.1 — Écritures concurrentes

**Exigence confirmée du brief :** aucune saisie ne doit écraser silencieusement
le texte enregistré par une autre session. Cela concerne deux élèves, un élève
et l'enseignant, ou plusieurs sessions d'une même personne. Le signalement de
prise en charge ne suffit pas à garantir cette protection.

**Cas concret :** Alice et Bilal ouvrent la même version d'une scène ; Alice
recopie son texte, puis Bilal enregistre depuis la version qu'il avait ouverte.
L'application doit empêcher la disparition silencieuse du travail d'Alice,
même si les élèves n'avaient pas prévu d'écrire ensemble.

**Décision confirmée pour la première livraison :** détecter un texte
devenu ancien lors de la sauvegarde, sans suivre la présence en temps réel ni
réserver une session d'écriture exclusive. En cas de conflit, conserver le
texte concurrent séparément ; la récupération relève de l'enseignant en mode
classe. Il n'y a pas de fusion automatique des textes.

**Parcours retenu :**

1. L'élève autorisé ouvre la scène et peut saisir son texte, indépendamment
   du signalement de prise en charge d'un camarade.
2. Si personne n'a enregistré un changement depuis la dernière version connue
   de cette session, sa sauvegarde devient le texte courant de la scène.
3. Si une autre session a enregistré un changement entre-temps, la sauvegarde
   ne remplace pas le texte courant. Les enregistrements automatiques de cette
   session sur le texte partagé sont suspendus et le conflit est signalé.
4. Le texte en conflit doit pouvoir être conservé séparément pour récupération ;
   il ne doit pas disparaître lors d'un rechargement imposé. L'état affiché
   distingue texte enregistré dans la scène, copie de récupération conservée
   et texte encore non sauvegardé. Aucune fusion automatique n'est proposée.

**Arbitrage et limites :** un contrôle au moment de sauvegarder évite de gérer
les sessions actives, leurs expirations et les reprises de verrou après coupure.
Le parcours de récupération est décidé plus bas, le 7 octobre 2026 ; ses
écrans sont proposés dans le [design](design.md#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026) et ses vérifications
techniques restent à faire.
Un conflit peut interrompre la recopie et demander une intervention ponctuelle
de l'enseignant ; ce compromis est accepté, sans présumer de la fréquence des
conflits dans l'usage réel. La protection par session exclusive est écartée
pour la première livraison. La coédition simultanée n'est pas retenue comme
une exigence acquise.

**Critères d'acceptation sur les éléments confirmés :**

- **F08-AC01 — Version devenue ancienne :** étant donné deux sessions ayant
  ouvert le même texte, lorsque la première a enregistré une modification
  et que la seconde tente d'enregistrer depuis l'ancienne version, alors le
  travail de la première n'est pas remplacé silencieusement.
- **F08-AC02 — Deux textes récupérables :** étant donné deux élèves dont les
  saisies entrent en conflit et un service de sauvegarde disponible, lorsque
  le conflit est détecté et traité, alors le texte courant est conservé et
  le texte concurrent est conservé séparément pour récupération par l'enseignant,
  sans fusion automatique ni rechargement effaçant cette saisie.
- **F08-AC03 — État de sauvegarde fidèle :** étant donné une saisie conservée
  uniquement comme copie de récupération après conflit, lorsque l'élève voit
  son état de sauvegarde, alors l'application ne lui indique pas que sa saisie
  est devenue le texte courant de la scène.

**Décision confirmée le 5 octobre 2026 — ce que l'élève voit et peut faire
lors d'un incident :**

- **Conflit :** dès qu'un conflit est détecté, l'élève ne peut plus écrire
  dans la scène : son texte est gardé à part, et l'écran lui dit d'arrêter
  et d'appeler l'enseignant. La remise ne lui est plus proposée. Il
  retrouve l'écriture quand l'enseignant a traité le conflit. Motif : un
  enfant qui continue de taper allonge une version que personne ne lui a
  dit de garder, et clique « Remettre » sans effet.
- **Échec d'enregistrement sans conflit :** l'élève continue d'écrire ;
  l'écran lui dit, à l'endroit où il regarde, que son texte n'est pas
  encore enregistré et de ne pas fermer la page. Si une remise échoue pour
  cette raison, le message lui dit d'appeler l'enseignant.
- **Jamais de promesse sur la récupération :** le message de l'élève ne
  dit pas ce que l'enseignant fera de son texte ; ce parcours est décidé
  plus bas, le 7 octobre 2026.
- **Fermeture horaire avec échec** (F06.4) : l'échec passe devant
  l'annonce de fermeture, et rien n'invite l'élève à quitter la page.

Le texte des messages et leur place sont dans le
[design](design.md#côté-élève-repris-après-critique-5-octobre-2026).

- **F08-AC04 — Conflit, l'élève s'arrête :** étant donné Alice écrivant
  dans S015 et un conflit détecté à l'enregistrement, lorsque l'écran le
  signale, alors Alice ne peut plus modifier le texte ni le remettre, lit
  que son texte est gardé et qu'elle doit appeler l'enseignante ; sa saisie
  reste affichée.
- **F08-AC05 — Échec simple, l'élève continue :** étant donné une coupure
  de réseau pendant qu'Alice écrit, lorsque l'enregistrement échoue, alors
  elle peut continuer d'écrire, voit sans défiler que son texte n'est pas
  encore enregistré et qu'elle ne doit pas fermer la page ; rien n'annonce
  « enregistré ».

**Décision confirmée le 7 octobre 2026 — récupération d'un conflit par
l'enseignant :** la copie de récupération se nomme « texte gardé à part » à
l'écran. Dans un projet de classe, l'enseignant seul décide de ce qu'elle
devient.

- **Où :** sur la page de scène de l'enseignant, le texte gardé à part est
  un onglet de plus, à côté de « Texte de la scène » et des remises, nommé
  par son auteur et sa date : « Texte de Bilal, gardé à part mardi
  6 octobre ». Il n'y a ni écran dédié, ni comparaison des deux textes, ni
  fusion.
- **Deux gestes :** « Ne plus garder ce texte », pour le cas courant où il
  n'apporte rien de plus que la scène ; « Mettre ce texte dans la scène »,
  qui est un échange : le texte gardé à part devient le texte de la scène,
  et celui qu'il remplace est gardé à part à son tour. L'enseignant peut
  aussi copier un passage du texte gardé à part et le coller dans la scène.
  Aucun de ces gestes ne détruit le texte de la scène.
- **Conflit réglé :** quand la scène n'a plus de texte gardé à part.
- **Qui est arrêté :** seul l'élève dont le texte est gardé à part, et sur
  cette scène seulement. L'arrêt tient s'il recharge la page, change de
  poste ou revient à la séance suivante ; il dure jusqu'au geste de
  l'enseignant sur ce texte. L'élève dont le texte est dans la scène
  continue d'écrire ; l'élève arrêté peut écrire dans une autre scène en
  attendant.
- **Motif de l'arrêt qui tient :** un enfant recharge la page. S'il
  retrouvait ainsi l'écriture, il retaperait dans le texte de son camarade,
  dont l'enregistrement suivant serait refusé à son tour : ils se
  bloqueraient l'un après l'autre et les textes gardés à part
  s'empileraient.
- **Usage rapporté par le porteur :** en salle informatique, il a son
  propre écran ; il peut donc régler le conflit pendant la séance.
- **Comment l'enseignant l'apprend sans être appelé :** en tête du Suivi,
  une ligne de rappel, en lien et non en filtre, comme celle des élèves
  sans chapitre ([F06.5](#f065--suivi-du-travail-et-accès-aux-scènes)) :
  « 1 texte gardé à part : S015 Le pont ». Elle ouvre la scène sur l'onglet
  de ce texte. Sur la page de scène, le message au-dessus de la copie le
  dit aussi, d'où qu'on vienne. La scène garde son état : il n'y a ni
  tampon de plus, ni courriel, ni marque dans la barre du haut ou sur la
  carte du projet.
- **Alternatives écartées :** deux textes côte à côte avec leurs
  différences surlignées (écran neuf, pièce technique non vérifiée) ; un
  remplacement sans échange, qui détruirait le texte de la scène faute
  d'historique ; un arrêt limité à la page ouverte, qui laisse les élèves
  se bloquer tour à tour ; la scène fermée à tous les élèves, qui arrête
  celui qui n'a rien fait ; un tampon « À régler » qui filtre, un même
  élément ne devant pas informer et filtrer.

- **F08-AC06 — Texte gardé à part retrouvé sur la scène :** étant donné
  S015 où le texte de Bilal a été gardé à part le 6 octobre, lorsque Mme
  Laurent ouvre la scène, alors un message au-dessus de la copie le lui
  dit et un onglet « Texte de Bilal, gardé à part mardi 6 octobre » montre
  ce texte en entier, à côté de « Texte de la scène ».
- **F08-AC07 — Ne plus garder :** étant donné ce texte, qui n'apporte rien
  de plus que la scène, lorsque Mme Laurent choisit « Ne plus garder ce
  texte », alors l'onglet disparaît, le texte de la scène n'a pas changé et
  Bilal peut de nouveau écrire dans S015.
- **F08-AC08 — Échange sans perte :** étant donné le texte de Bilal gardé à
  part et le texte d'Alice dans la scène, lorsque Mme Laurent choisit
  « Mettre ce texte dans la scène », alors le texte de Bilal devient le
  texte de la scène et celui d'Alice est gardé à part à son tour ; le même
  geste sur ce dernier remet les deux textes à leur place, selon
  F08-AC30.
- **F08-AC09 — Arrêt qui tient :** étant donné Bilal arrêté sur S015,
  lorsqu'il recharge la page, ouvre la scène depuis un autre poste ou
  revient le lendemain sans que Mme Laurent ait rien fait, alors il ne peut
  toujours ni écrire dans S015 ni la remettre.
- **F08-AC10 — Les autres continuent :** dans la même situation, lorsque
  Alice continue d'écrire dans S015 et que Bilal ouvre S016, alors les
  enregistrements d'Alice aboutissent et Bilal écrit dans S016.
- **F08-AC11 — Rappel sans appel :** étant donné l'enregistrement de fin de
  plage de Bilal, à 16 h 30, qui rencontre un conflit sans que personne
  n'appelle l'enseignante, lorsque Mme Laurent ouvre le Suivi du projet,
  alors une ligne lui dit qu'un texte est gardé à part dans S015 et ouvre
  la scène sur ce texte ; aucun filtre du Suivi ne change.

**Décisions confirmées le 7 octobre 2026 — ce qui est gardé, ce que
l'élève lit, scène qui change d'état :**

- **Sans durée limite :** un texte gardé à part le reste jusqu'au geste de
  l'enseignant, comme un élément de la corbeille du projet. Un effacement
  automatique après un délai est écarté : il détruirait sans que personne
  ait décidé. Conséquence acceptée : un texte oublié laisse son élève
  arrêté sur cette scène.
- **« Ne plus garder ce texte » s'annule sur place**, tant que l'enseignant
  reste sur la page ; l'annulation rétablit le texte gardé à part et
  l'arrêt de l'élève. Ensuite le texte est effacé pour de bon : il ne va
  pas dans la corbeille du projet.
- **Après un échange,** l'ancien texte de la scène attend dans son onglet.
  Il n'arrête personne, mais compte dans la ligne du Suivi jusqu'à « Ne
  plus garder ce texte ». L'élève dont le texte est passé dans la scène
  retrouve l'écriture.
- **Plusieurs textes par scène :** chacun a son onglet ; chaque élève
  arrêté retrouve l'écriture quand son propre texte est traité.
- **Échange pendant qu'un autre élève écrit :** l'application ne sait pas
  qui tape et n'en avertit pas. L'enregistrement suivant de cet élève est
  refusé, selon la règle ordinaire : sa saisie est gardée à part et il est
  arrêté à son tour. Rien n'est perdu ; l'enseignant a un second conflit à
  régler.
- **L'élève qui revient avant le geste** (page rechargée, autre poste,
  séance suivante) voit le texte de la scène en lecture, sans son texte
  gardé à part, et une phrase qui lui dit que l'enseignant doit le
  regarder avant qu'il écrive ici. « Mon travail » porte la même phrase
  sur cette scène, sans bouton pour écrire.
- **Après le geste, l'élève ne lit rien de particulier :** il retrouve la
  scène, où il peut de nouveau écrire, avec le texte que l'enseignant y a
  laissé. L'explication est orale, comme toute demande de l'élève en
  première livraison (F07.2). Une note après le geste et la relecture par
  l'élève de son texte gardé à part sont écartées pour la première
  livraison.
- **Scène qui ne s'écrit plus :** quand l'enregistrement d'un élève est
  refusé parce que la scène a été remise, validée, déclarée prête ou prise
  par l'enseignant pendant qu'il tapait, ce qu'il n'avait pas enregistré
  est gardé à part de la même façon, et il est arrêté.
- **L'état reste libre :** l'enseignant choisit l'état qu'il veut,
  « Validé » et « Prête » compris, même si un texte est gardé à part ; le
  message au-dessus de la copie le lui dit, rien ne l'arrête. Suspendre ces
  deux états tant qu'un texte attend est écarté : l'enseignant a la main
  sur tout (F07.1).
- **Pas de retrait de la remise par l'élève arrêté :** « Modifier encore ce
  texte » ne lui est pas proposé sur cette scène ; les autres élèves du
  chapitre le gardent.

- **F08-AC12 — Gardé sans limite :** étant donné le texte de Bilal gardé à
  part le 6 octobre, lorsque Mme Laurent ouvre S015 trois semaines plus
  tard sans y avoir touché, alors l'onglet est toujours là, la ligne du
  Suivi aussi, et Bilal est toujours arrêté sur S015.
- **F08-AC13 — Annulation sur place :** étant donné « Ne plus garder ce
  texte » choisi à l'instant, lorsque Mme Laurent annule sans avoir quitté
  la page, alors l'onglet revient et Bilal est de nouveau arrêté ;
  lorsqu'elle a quitté la page, alors ce texte n'est plus proposé nulle
  part, corbeille du projet comprise.
- **F08-AC14 — Un élève, un texte :** étant donné S015 avec un texte de
  Bilal et un texte de Chloé gardés à part, lorsque Mme Laurent ne garde
  plus celui de Chloé, alors Chloé peut écrire dans S015 et Bilal reste
  arrêté.
- **F08-AC15 — Après l'échange :** étant donné le texte de Bilal mis dans
  la scène à la place de celui d'Alice, lorsque Mme Laurent revient au
  Suivi, alors la ligne signale encore un texte gardé à part dans S015,
  l'ancien texte de la scène ; Bilal peut écrire dans S015 et Alice aussi,
  tant qu'elle n'y avait rien de non enregistré.
- **F08-AC16 — Échange pendant qu'Alice tape :** étant donné Alice tapant
  dans S015, lorsque Mme Laurent y met le texte de Bilal, alors
  l'enregistrement suivant d'Alice ne remplace rien : sa saisie est gardée
  à part, elle est arrêtée et lit le message du conflit.
- **F08-AC17 — Retour avant le geste :** étant donné Bilal arrêté sur S015
  la veille, lorsqu'il ouvre « Mon travail » puis S015, alors il lit sur la
  scène que son texte est gardé à part et que Mme Laurent doit le regarder,
  voit le texte de la scène sans pouvoir l'écrire, et ne voit pas son texte
  gardé à part.
- **F08-AC18 — Après le geste :** étant donné le texte de Bilal traité par
  Mme Laurent, lorsque Bilal ouvre S015, alors il peut écrire dans le texte
  de la scène et aucun message ne lui dit ce qui a été décidé.
- **F08-AC19 — Scène remise entre-temps :** étant donné Alice et Bilal
  dans S015, lorsque Alice remet la scène à 10 h 40 et que Bilal tape
  encore une phrase, alors la scène est « À valider » avec le texte
  d'Alice, la phrase de Bilal est gardée à part, Bilal est arrêté, et
  « Modifier encore ce texte » ne lui est pas proposé.
- **F08-AC20 — État libre :** dans la même situation, lorsque Mme Laurent
  ouvre S015, alors elle lit qu'un texte de Bilal est gardé à part et peut
  choisir « Validé » sans l'avoir traité ; le texte de Bilal reste gardé à
  part et Bilal arrêté.

**Décisions confirmées le 7 octobre 2026 — texte de l'adulte refusé,
coupure de réseau, portée de l'échange :**

- **Quand c'est le texte de l'enseignant qui est refusé :** ses corrections
  deviennent un texte gardé à part comme un autre, dans son onglet (« Vos
  corrections, gardées à part mardi 6 octobre »), avec les deux mêmes
  gestes. Il n'est pas arrêté : « Texte de la scène » montre de nouveau le
  texte à jour, où il peut écrire aussitôt. L'état se choisit de nouveau
  dès que la page montre ce texte, avec la suspension ordinaire de F07.1
  pour « Validé » et « Prête ». L'arrêter lui aussi est écarté : cela
  bloquerait celui qui doit débloquer.
- **Conséquence acceptée :** s'il recolle ses corrections pendant que
  l'élève tape encore, c'est l'élève qui est arrêté à l'enregistrement
  suivant. Il n'y a pas de verrou ; mieux vaut corriger une scène « En
  cours » quand l'élève n'y est pas.
- **Page laissée ouverte après un échec :** elle réessaie d'elle-même tant
  qu'elle reste ouverte, sans nombre d'essais ni seuil. Au retour du
  réseau, le texte s'enregistre ; si la scène a changé entre-temps, il est
  gardé à part et suit les règles ci-dessus. La consigne en classe est de
  laisser le poste allumé sur cette page.
- **Page fermée ou poste éteint avant l'enregistrement :** le texte non
  enregistré est perdu, et l'application ne dit jamais le contraire.
- **L'échange est une retouche de l'enseignant :** l'état de la scène,
  l'élève qui s'en occupe et les remises ne changent pas ; l'enseignant
  change l'élève à la main s'il le veut.
- **Choix et images :** un texte gardé à part garde ses phrases de choix et
  ses images. Une fois mis dans la scène, ce sont eux qui font foi pour les
  chemins.
- **Nulle part ailleurs :** un texte gardé à part n'entre ni dans le livre
  et son aperçu, ni dans la lecture d'essai, ni dans les fiches de
  rédaction, ni dans une version partagée.
- **Le Livre ne le contrôle pas :** aucune tâche de « Relire » ne le
  signale, et le PDF définitif se crée même s'il en reste ; seule la ligne
  du Suivi le rappelle. Conséquence acceptée : le livre peut s'imprimer
  alors qu'un texte gardé à part a été oublié. Un avertissement dans
  « Relire », qui s'accepterait comme les autres, est écarté pour garder ce
  parcours court.
- **Fermeture horaire d'un élève arrêté :** il n'a rien à enregistrer, son
  texte étant déjà gardé ; l'accès se ferme normalement (F06.4) et il reste
  arrêté sur cette scène à la séance suivante.

- **F08-AC21 — Corrections de l'enseignante refusées :** étant donné Mme
  Laurent corrigeant S015 pendant qu'Alice y écrit, lorsque son
  enregistrement est refusé, alors ses corrections sont dans un onglet
  « Vos corrections, gardées à part… », « Texte de la scène » montre le
  texte d'Alice, elle peut y écrire et choisir l'état ; « Validé » lui
  demande d'abord de relire le texte, qui a changé.
- **F08-AC22 — Retour du réseau :** étant donné Bilal qui a continué
  d'écrire dix minutes sans réseau, page ouverte, et S015 que personne
  d'autre n'a modifiée, lorsque le réseau revient, alors son texte
  s'enregistre sans qu'il ait rien à faire et l'écran l'annonce.
- **F08-AC23 — Retour du réseau, scène modifiée entre-temps :** dans la
  même situation, si Mme Laurent a corrigé S015 pendant la coupure, lorsque
  le réseau revient, alors les dix minutes de Bilal sont gardées à part en
  entier, Bilal est arrêté et la ligne du Suivi le signale.
- **F08-AC24 — Page fermée sans réseau :** étant donné Bilal qui ferme la
  page pendant la coupure, lorsqu'il rouvre S015 le lendemain, alors la
  scène montre le dernier texte enregistré et rien n'annonce que ce qu'il
  avait tapé ensuite est gardé.
- **F08-AC25 — L'échange ne change que le texte :** étant donné S015
  « À valider », dont Alice s'occupe, avec sa remise du 5 octobre, lorsque
  Mme Laurent y met le texte de Bilal, alors la scène reste « À valider »,
  Alice reste indiquée et sa remise reste consultable telle quelle.
- **F08-AC26 — Choix du texte mis dans la scène :** étant donné le texte de
  Bilal gardé à part avec une phrase de choix vers S018, absente du texte
  de la scène, lorsque Mme Laurent le met dans la scène, alors « Chemins »
  montre le choix vers S018 ; avant ce geste, il ne le montrait pas.
- **F08-AC27 — Hors du livre :** étant donné un texte gardé à part dans
  S015, lorsque Mme Laurent parcourt « Relire » puis crée le PDF définitif,
  alors aucune tâche ne le signale, le PDF se crée et ne contient que le
  texte de la scène.
- **F08-AC28 — Fermeture d'un élève arrêté :** étant donné Bilal arrêté sur
  S015 à 16 h 25 et une plage qui finit à 16 h 30, lorsque l'heure arrive,
  alors l'écran de fermeture ordinaire s'affiche, sans alerte de texte non
  enregistré ; à la séance suivante, Bilal est toujours arrêté sur S015.

**Décisions confirmées le 7 octobre 2026, à la conception des écrans —
second échange, prise en charge pendant l'arrêt :**

- **Texte qui sort de la scène par un échange :** il s'appelle toujours
  « Ancien texte de la scène » et n'arrête personne, même quand un second
  échange fait ressortir le texte d'un élève. Le premier échange était le
  geste : l'arrêt de cet élève est fini. Alternative écartée : un retour
  exact, où le texte reprendrait le nom de l'élève et l'arrêterait de
  nouveau ; il faudrait retenir à qui était le texte, savoir s'il a changé
  entre les deux échanges, et dire quoi faire si l'élève a écrit
  entre-temps.
- **Prise en charge pendant l'arrêt :** sur la scène où il est arrêté,
  l'élève ne se voit proposer ni « M'occuper de cette scène » ni « Je ne
  m'en occupe plus » ([F06.3](#f063--prise-en-charge-et-signalement-du-travail)) ;
  il les retrouve après le geste. Motif : à côté de la phrase d'arrêt, ces
  commandes laissent croire qu'il va écrire. L'enseignant garde « qui s'en
  occupe ».

- **F08-AC30 — Second échange :** étant donné le texte de Bilal mis dans la
  scène, puis l'ancien texte de la scène remis dans la scène à son tour,
  lorsque Mme Laurent lit les onglets, alors le texte de Bilal est dans
  « Ancien texte de la scène, gardé à part… », Bilal peut écrire dans S015
  et la ligne du Suivi signale toujours un texte.
- **F08-AC31 — Pas de prise en charge pendant l'arrêt :** étant donné Bilal
  arrêté sur S015, dont Alice s'occupe, lorsqu'il ouvre S015, alors
  « M'occuper de cette scène » ne lui est pas proposé ; étant donné Alice
  arrêtée sur S015, dont elle s'occupe, alors « Je ne m'en occupe plus » ne
  lui est pas proposé.

<a id="f08-ajout-du-plan"></a>**Ajout venu du plan (décidé par le porteur le
10 novembre 2026, sur recommandation ; mécanisme vérifié le même jour en
construisant le lot 1, sans repli) :** un choix ajouté à une scène depuis « Chemins », à la main
([F03.1](#f03-construire)) ou par un bloc de scènes
([F13.7](#f137--bloc-de-scènes-depuis-le-schéma)), se pose à la fin du texte
enregistré, sans que la scène soit ouverte. Si quelqu'un l'écrit au même
moment, il n'est jamais arrêté : à son enregistrement suivant, son texte est
gardé tel qu'il l'a écrit, les choix ajoutés se placent à sa fin et
apparaissent dans sa copie, sans message, sans texte gardé à part et sans
changement d'état de la scène.

- **Fait établi le 10 novembre 2026 :** aujourd'hui, les idées de choix
  (F13.3) posent leurs choix dans la copie ouverte de la personne qui clique,
  donc sans conflit. Un ajout fait côté serveur ferait monter la version de
  la scène ; l'enregistrement suivant de celui qui l'écrit serait refusé
  comme un conflit et son texte gardé à part. Rien ne fait entrer dans une
  copie ouverte ce qui a été ajouté ailleurs.
- **Ce qui est construit (10 novembre 2026) :** le serveur reconnaît un
  ajout venu du plan et le recolle au texte qu'il reçoit ensuite, au lieu de
  refuser ce texte ([architecture](architecture.md#construire-dans--chemins--10-novembre-2026)).
  Tout autre changement survenu entre-temps reste un conflit, comme avant.
- **Précisions prises en construisant, confirmées en bloc par le porteur le
  10 novembre 2026** ([plan](plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026)) :
  un choix retiré depuis « Chemins » est repris de la même façon ; les choix
  se posent après la dernière ligne écrite, avant les liens cachés ; l'adulte
  qui a la scène ouverte ailleurs est traité comme l'élève ; « Remettre à… »
  juste après un ajout remet le texte avec ces choix ; « Annuler » dans la
  copie ne remonte plus avant l'arrivée des choix ; une page où l'on ne tape
  rien ne les montre qu'une fois rouverte.
- **Repli écarté, le mécanisme tenant :** refuser l'ajout tant que la scène
  s'écrit (« Alice écrit cette scène »). Il aurait bloqué l'enseignant en
  pleine séance, au moment où un élève demande la suite.
- **Un choix relié depuis le plan (11 novembre 2026,
  [« Choix en onglets »](#f03-onglets), F03-AC67) :** l'onglet d'un choix
  « Sans destination », tiré jusqu'à une scène, lui donne sa destination à sa
  place dans le texte, sans le déplacer ni changer sa phrase. C'est une
  troisième sorte de retouche du plan, reprise comme les deux autres : celui
  qui écrit la scène n'est pas arrêté, son enregistrement suivant garde la
  destination, et sa copie la montre. « Annuler » rend le choix sans
  destination de la même façon. Poser de nouveau le choix à la fin du texte,
  ce que le mécanisme savait déjà faire, est écarté : son onglet aurait
  changé de place et le choix aurait quitté la sienne dans le texte
  ([architecture](architecture.md#choix-en-onglets-11-novembre-2026)).
- **Un choix modifié depuis le plan (validé par le porteur le 11 novembre
  2026, [« Modifier un choix »](#f03-modifier-un-choix), F03-AC75 ; construit
  en local le même jour,
  [architecture](architecture.md#modifier-un-choix-depuis--chemins--11-novembre-2026)) :** sa phrase, ses destinations, leur ordre ou son passage en
  lien caché, changés depuis « Chemins », remplacent le bloc du choix à sa
  place dans le texte. C'est une quatrième sorte de retouche du plan, reprise
  comme les trois autres : celui qui écrit la scène n'est pas arrêté, et sa
  copie reçoit le choix modifié. Pour un même choix, la dernière retouche
  compte, y compris contre une modification du même bloc faite entre-temps
  dans la copie ; tout le reste du texte de la copie est gardé. La même
  retouche rend à sa place un choix supprimé depuis « Chemins » puis remis par
  « Annuler » (F03-AC74), et un lien caché s'ajoute et se retire depuis le
  plan comme un choix, sans arrêter non plus celui qui écrit.

- **F08-AC44 — Ajout pendant qu'un élève écrit :** étant donné Alice
  écrivant dans « L'orée de la forêt », lorsque Mme Laurent y ajoute trois
  choix depuis « Chemins », puis qu'Alice continue d'écrire, alors son
  enregistrement suivant réussit, son texte est entier, les trois choix sont
  à sa fin et se lisent dans sa copie ; aucun texte n'est gardé à part et
  elle n'est pas arrêtée.

**Proposition non décidée — garder aussi le texte sur le poste :** pour
qu'une page fermée pendant une coupure ne perde rien, le texte non
enregistré serait gardé sur le poste et renvoyé à la prochaine ouverture de
l'application sur ce poste. Rien n'est promis : la faisabilité est une
inconnue technique, à vérifier par un prototype qui n'est pas autorisé, et
deux faits d'usage ne sont pas renseignés — si les postes de l'école
effacent tout à l'extinction, et si la coupure en fin de séance est
arrivée souvent.

**Écrans :** dessinés dans la maquette de synthèse le 7 octobre 2026 et
décrits dans le [design](design.md#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026), avec le texte des messages, les adresses
qui les montrent et leurs limites. Ce sont des dispositions proposées, sans
retour du porteur à ce stade ; les deux décisions ci-dessus viennent de
leur conception.

**Questions ouvertes :**

- Scène supprimée, attribution du chapitre retirée, élève retiré de la
  classe pendant qu'il tape, et « Ne plus garder ce texte » annulé alors que
  l'élève a recommencé d'écrire : décidés le 10 octobre 2026 en
  [F08.2](#f082--enregistrement-automatique-et-versions-précédentes). Le
  déplacement d'une scène vers un autre chapitre reste différé (F03.1).
- Phrase de choix copiée depuis un texte gardé à part et collée dans la
  scène, au regard des règles de copier-coller de F05.2.
- Nombre de textes gardés à part qu'une scène peut porter : les écrans en
  montrent deux et une remise, sans plafond décidé.
- Proposés avec les écrans, à confirmer : le nom « Ancien texte de la
  scène, gardé à part… », daté du jour de l'échange ; « Votre texte, gardé
  à part… » en mode personnel ; le texte des messages ; la scène à côté de
  l'aperçu, qui dit le texte gardé à part et renvoie à la page de la
  scène, sans onglet.
- Révélés par les écrans, proposés dans la maquette et à confirmer : la
  ligne de rappel n'est pas affichée dans le Suivi filtré sur les scènes à
  finir, comme celle des élèves sans chapitre (F06.5) ; après une remise
  qui a échoué, le texte s'enregistre au retour du réseau mais la remise
  reste à refaire par l'élève ; l'écran de fermeture d'un élève arrêté dit
  « Ton texte est gardé à part » à la place de « Tu le retrouveras
  demain », pour ne rien promettre (F08-AC03, F08-AC28) ; la validation
  suspendue après le conflit de l'enseignant se lève au second choix de
  l'état.
- Cadence de l'enregistrement automatique : décidée le 10 octobre 2026 en
  [F08.2](#f082--enregistrement-automatique-et-versions-précédentes).
- À vérifier techniquement, sans prototype autorisé : la conservation du
  texte gardé à part au moment même du refus et ce qui se passe si elle
  échoue ; l'échange fait d'un seul tenant alors que la scène change ; la
  garde sur le poste proposée ci-dessus.
- Historique des versions : décidé le 10 octobre 2026 en
  [F08.2](#f082--enregistrement-automatique-et-versions-précédentes), sous
  la forme des versions précédentes.

**Variante personnelle :** l'auteur adulte règle lui-même son conflit,
notamment entre deux de ses sessions : le texte refusé est gardé à part
dans son onglet, avec les deux mêmes gestes, et il n'est pas arrêté. La
ligne de rappel s'affiche en tête du Suivi de son projet, comme en mode
classe, depuis la décision du 13 octobre 2026 sur ce Suivi
([F06.5](#f065--suivi-du-travail-et-accès-aux-scènes)).

- **F08-AC29 — Deux onglets du même auteur :** étant donné un auteur en
  mode personnel qui a ouvert S004 dans deux onglets et enregistré dans le
  premier, lorsqu'il tape dans le second, alors ce qu'il y tape est gardé à
  part, la scène garde le texte du premier, et il peut ne plus garder ce
  texte ou le mettre dans la scène.

Les règles du 7 octobre 2026 sont validées dans leur ensemble par le porteur
le même jour, avec leurs points différés. Aucun choix de bibliothèque ou de
protocole ne découle de ces décisions fonctionnelles. La soumission attend un enregistrement réussi selon F07.1.

### F08.2 — Enregistrement automatique et versions précédentes

**Objectif :** dire quand le texte d'une scène s'enregistre, ce qui se perd
quand une page se ferme, et comment retrouver un texte effacé par erreur.
Arbitré le 10 octobre 2026, à l'entretien de l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix). Ces règles
valent pour l'adulte comme pour l'élève, dans les quatre combinaisons.

**Décision confirmée le 10 octobre 2026 — quand le texte s'enregistre :**

- **Pendant la frappe :** deux secondes après la dernière frappe, et au plus
  tard toutes les quinze secondes si la frappe ne s'arrête pas. Un élève qui
  tape lentement est enregistré après presque chaque mot ; l'enregistrement
  ne l'interrompt pas, ne déplace pas son curseur et ne bloque aucune
  touche.
- **Avant de partir :** une commande de l'application qui fait quitter la
  scène (« Retour à… », « Remettre », « Changer d'élève », « Quitter la
  classe », ouverture d'une autre scène) enregistre d'abord, puis agit.
  Toute fermeture d'un poste par l'application (fin de plage, deux heures
  sans activité, mot de passe remplacé, année terminée, élève retiré, selon
  [F06.4](#f064--classe-de-référence-et-postes-partagés)) fait de même.
- **Page fermée par le navigateur** (onglet ou fenêtre fermés, page
  rechargée, bouton de retour) : la page envoie ce qui attend au moment où
  elle se ferme. Cet envoi aboutit presque toujours, sans garantie : le
  navigateur peut l'abandonner. L'application ne dit donc jamais
  « enregistré » avant d'en avoir reçu la confirmation, et la scène rouverte
  montre le dernier texte réellement enregistré (F08-AC24).
- **Poste éteint, navigateur planté, réseau coupé :** ce qui n'était pas
  enregistré est perdu, soit quinze secondes de frappe au plus quand le
  réseau fonctionnait.
- **Pas de bouton « Enregistrer » :** le pied de la copie dit l'état,
  « Enregistré » ou « Pas encore enregistré », sans clignoter à chaque
  enregistrement.
- **Alternative écartée :** cinq secondes et trente secondes, qui font moins
  d'appels mais montrent un conflit plus tard et perdent davantage.

- **F08-AC32 — Pause de frappe :** étant donné Bilal écrivant dans S015,
  lorsqu'il s'arrête deux secondes, alors son texte est enregistré et le
  pied de la copie dit « Enregistré », sans qu'il ait rien cliqué.
- **F08-AC33 — Frappe continue :** étant donné Bilal qui tape sans s'arrêter
  plus d'une seconde, lorsque quinze secondes ont passé depuis le dernier
  enregistrement, alors son texte est enregistré pendant qu'il tape, et sa
  frappe n'est ni interrompue ni déplacée.
- **F08-AC34 — Quitter aussitôt par l'application :** étant donné Alice qui
  tape un mot puis clique « Retour à Mon travail » dans la seconde, lorsque
  la page suivante s'affiche, alors ce mot est dans le texte enregistré de
  la scène.
- **F08-AC35 — Onglet fermé aussitôt :** étant donné Alice qui tape un mot
  puis ferme l'onglet dans la seconde, réseau disponible, lorsqu'elle rouvre
  la scène, alors la scène montre le dernier texte enregistré, que ce mot y
  soit ou non, et rien n'annonce qu'un texte est gardé ailleurs.

**Décision confirmée le 10 octobre 2026 — enregistrement refusé pour une
autre raison qu'un texte devenu ancien :** la règle de
[F08.1](#f081--écritures-concurrentes) s'applique sans cas particulier. Quel
que soit le motif du refus, ce que la personne n'avait pas enregistré est
gardé à part sur la scène, à son nom.

- **Scène supprimée pendant la frappe :** le texte gardé à part reste
  attaché à la scène dans la corbeille du projet et revient avec elle à la
  restauration.
- **Chapitre retiré à l'élève, ou élève retiré de la classe, pendant la
  frappe :** l'enseignant trouve le texte dans l'onglet de la scène ; l'écran
  de l'élève revient à ce qu'il a encore le droit de voir.
- **« Changer d'élève » et « Quitter la classe » avec un texte en attente :**
  si l'enregistrement échoue, l'écran reste sur la scène et dit que le texte
  n'est pas encore enregistré, sans sortie forcée. L'adulte qui veut libérer
  le poste ferme l'onglet ; le texte non enregistré est alors perdu, selon
  F08-AC24. F06-AC17 est ainsi complété.
- **« Ne plus garder ce texte » annulé alors que l'élève a recommencé
  d'écrire :** l'annulation rétablit le texte gardé à part et l'arrêt de
  l'élève ; ce qu'il tape encore est gardé à part à son tour à
  l'enregistrement suivant. Rien n'est perdu ; la scène porte deux textes
  gardés à part.

- **F08-AC36 — Scène supprimée pendant la frappe :** étant donné Bilal
  tapant dans S064, lorsque Mme Laurent supprime S064 puis la restaure, alors
  ce que Bilal n'avait pas enregistré est dans un onglet « Texte de Bilal,
  gardé à part… » de S064.
- **F08-AC37 — Chapitre retiré pendant la frappe :** étant donné Bilal
  tapant dans S015, lorsque Mme Laurent lui retire « La lisière », alors sa
  dernière phrase est gardée à part sur S015, et l'écran de Bilal ne montre
  plus le texte de la scène.
- **F08-AC38 — Changement d'élève sans réseau :** étant donné Alice dont la
  dernière phrase n'est pas enregistrée et le réseau coupé, lorsqu'elle
  clique « Changer d'élève », alors l'écran reste sur sa scène, dit que son
  texte n'est pas encore enregistré, et le choix des profils ne s'affiche
  pas.
- **F08-AC39 — Annulation après reprise de l'écriture :** étant donné « Ne
  plus garder ce texte » choisi pour le texte de Bilal, qui recommence
  aussitôt d'écrire dans S015, lorsque Mme Laurent annule, alors le texte de
  Bilal est de nouveau gardé à part, Bilal est arrêté, et ce qu'il venait de
  taper est gardé à part dans un second onglet.

**Décision confirmée le 10 octobre 2026 — versions précédentes :** le brief
annonçait « récupérer des versions » sans règle. La première livraison en
retient une forme courte, pour le cas d'un texte effacé par erreur puis
enregistré : l'annulation ne survit pas à la fermeture de la page.

- **Ce qui est gardé :** le texte de la scène tel qu'il était avant qu'une
  personne commence à le modifier, une fois par personne et par jour. Un
  texte vide n'est pas gardé.
- **Qui les voit :** l'adulte seul, par « Versions précédentes » dans le
  menu à trois points de la scène. Chaque version est nommée par la personne
  et le jour : « Avant les modifications d'Alice, mardi 6 octobre ».
- **Ce qu'il peut faire :** la lire, en copier un passage, ou « Mettre ce
  texte dans la scène ». C'est l'échange de F08.1 : le texte remplacé
  devient à son tour une version précédente, et l'état de la scène, l'élève
  qui s'en occupe et les remises ne changent pas.
- **Ce qu'elle n'est pas :** une version précédente n'arrête personne, ne
  compte pas dans la ligne de rappel du Suivi et n'entre ni dans le livre,
  ni dans la lecture d'essai, ni dans une version partagée. L'élève ne la
  voit pas : il appelle l'enseignant, comme pour toute demande (F07.2).
- **Durée :** sans limite, tant que le projet existe ; la règle générale de
  conservation est écrite en F14 le 20 octobre 2026 (les versions précédentes
  s'effacent avec le projet ou le compte).
- **Alternatives écartées :** aucun historique, qui laisse irrécupérable un
  texte effacé par erreur ; une version à chaque enregistrement, dont la
  liste serait illisible et appellerait un écran de comparaison.

- **F08-AC40 — Texte effacé par erreur :** étant donné S015 où Alice avait
  écrit dix lignes lundi, lorsque mardi elle sélectionne tout, tape une
  lettre et ferme la page, puis que Mme Laurent ouvre « Versions
  précédentes », alors elle y lit « Avant les modifications d'Alice, mardi
  … » avec les dix lignes, et « Mettre ce texte dans la scène » les rend à
  S015.
- **F08-AC41 — Une version par personne et par jour :** étant donné Alice
  qui modifie S015 à 9 h, à 10 h et à 14 h le même jour, lorsque Mme Laurent
  ouvre « Versions précédentes », alors une seule version porte le nom
  d'Alice pour ce jour, celle d'avant 9 h.
- **F08-AC42 — Échange sans perte ni autre effet :** étant donné S015
  « À valider », dont Alice s'occupe, lorsque Mme Laurent met une version
  précédente dans la scène, alors le texte remplacé figure à son tour parmi
  les versions précédentes, la scène reste « À valider » et Alice reste
  indiquée.
- **F08-AC43 — Réservé à l'adulte :** étant donné Alice dans S015, lorsqu'elle
  ouvre la scène, alors rien ne lui propose les versions précédentes, et
  les demander directement ne lui rend rien.

**Variante personnelle :** l'auteur adulte dispose des versions précédentes
de ses scènes, nommées par le jour seul.

**Ligne de rappel avant le Suivi :** la ligne « 1 texte gardé à part » de
F08.1 se construit à l'étape 3 du plan, dans l'onglet Suivi encore vide ; le
reste du Suivi vient autour d'elle à l'étape 4.

**Reste ouvert :** le texte gardé sur le poste après une coupure,
proposition non décidée de F08.1, qui ne bloque aucune étape.

## F09 — Test de lecture et cohérence du récit

### F09.1 — Playtest

**Objectif :** relire le récit en cours et éprouver ses enchaînements en
suivant les choix comme un lecteur, dans le périmètre de la personne qui teste.

**Décisions confirmées conservées :**

- Le playtest permet de lire des scènes et de jouer leurs choix, sans jamais
  donner accès à un chapitre non attribué, même sous un parent commun.
- La validation reste effectuée scène par scène selon F07.1. La lecture
  d'essai ne valide pas automatiquement les scènes.
- En récit classique, le test suit l'ordre narratif retenu en F03.1, sans
  choix artificiels entre les scènes.

**Décisions confirmées le 30 septembre 2026 — portée et déroulement :**

- **Élève :** il teste dans son périmètre d'accès, c'est-à-dire l'ensemble
  des chapitres qui lui sont attribués dans l'histoire, et part de la scène
  accessible de son choix. Il n'est pas limité au seul chapitre ouvert.
  Lorsque l'adulte a activé la lecture ouverte de l'histoire (F06.2), l'élève
  peut tester le livre entier depuis le départ, en lecture seule.
- **Sortie de périmètre :** un choix ou une liaison cachée qui mène hors du
  périmètre de l'élève interrompt le parcours avec une indication du type
  « La suite se trouve dans un chapitre que tu découvriras plus tard ». Le
  texte, le titre et le chapitre de destination ne sont pas révélés ; la sortie
  n'est pas présentée comme une fin. L'élève peut revenir au passage précédent.
- **Adulte :** l'adulte peut tester le livre entier, depuis la scène de départ
  ou depuis n'importe quelle scène.
- **Texte utilisé :** le test présente le texte courant des scènes, sans
  attendre leur validation ; une scène vide est présentée comme telle.
- **Liaisons cachées :** une liaison cachée de [F05.1](#f051--liaisons-cachées-par-énigme)
  est proposée sous le texte par une action distincte des choix, par exemple
  « Énigme — aller à la suite prévue ». Elle suit la même borne de périmètre
  que les choix pour l'élève. Depuis le 14 octobre 2026, cette action est un
  numéro à saisir, avec « Passer l'énigme » (plus bas).
- **Commandes de base :** revenir au passage précédent, consulter l'historique
  du parcours et y revenir à une étape, recommencer.
- **Ordre des blocs, décidé par le porteur le 27 octobre 2026 :** la lecture
  d'essai et la lecture en ligne montrent les phrases de choix à leur place
  dans la scène, entre les paragraphes si l'auteur les y a mises, comme le
  livre composé ; elles ne sont plus regroupées à la fin du passage.

**Décisions du 14 octobre 2026 (entretien de l'étape 5 du
[plan](plan.md#étape-5--lire-le-récit-à-lessai-et-contrôler-les-chemins)) —
ce que la lecture rencontre :** elles tranchent les deux propositions
jusque-là non arbitrées (saisir le numéro d'une énigme, ouvrir une scène
exclue) et la présentation d'une destination absente.

- **Choix sans destination, ou vers une scène supprimée :** la phrase se lit
  comme dans le livre ; à la place du renvoi, une marque ambre qui ne se
  clique pas dit « à relier » ou « scène supprimée » à l'adulte, « pas
  encore de suite » à l'élève. *Alternative écartée :* un renvoi qui mène à
  une page « ne mène nulle part », un clic et une fausse étape de parcours
  de plus.
- **Scène vide :** le choix s'ouvre ; la scène dit « Cette scène n'a pas
  encore de texte. »
- **Scène exclue du livre :** l'adulte la lit, avec la mention « Hors du
  livre » en tête ; le choix de la scène de départ la propose avec la même
  mention. L'élève la lit sans mention : la composition du livre ne le
  concerne pas.
- **Scène sans choix ni fin :** l'adulte lit « Cette scène n'a ni choix ni
  fin. », avec « Passage précédent ». Une fin montre la marque de fin de la
  préparation (F05) et « Recommencer ».
- **Énigme :** un seul encadré, pour l'adulte comme pour l'élève : un champ
  « Numéro trouvé » et « Y aller ». Seuls les numéros des liaisons cachées
  de la scène sont acceptés, comme dans le lecteur en ligne de
  [F12.1](#f121--partager-une-version-du-récit) ; un autre dit « Ce n'est
  pas ce numéro. », sans limite d'essais. Un lien discret « Passer
  l'énigme » rejoint la suite prévue, dont l'adulte seul lit le numéro. Pour
  l'élève, un numéro qui mène hors de son périmètre donne l'indication de
  suite à découvrir. *Motif :* la saisie vérifie que l'énigme donne le bon
  numéro, ce que le bouton seul ne vérifiait pas, et c'est le même encadré
  que le lecteur en ligne. Le bouton « Énigme — aller à la suite prévue »
  du 30 septembre devient « Passer l'énigme ».

**Décision du 14 octobre 2026 — lecture d'essai, contrôles et PDF :** la
lecture d'essai est une page à part, ouverte notamment par la tâche
« Tester la lecture » de « Vérifier les chemins »
([F11.6](#f116--trois-temps-pour-préparer-le-livre)). Les contrôles de
[F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif) se lisent dans
cette étape de la destination Livre, et nulle part en double ; le PDF
définitif (F11.2) applique la même gravité, calculée par une seule règle.
Pour la réalisation : la destination Livre, sa ligne d'étapes et « Vérifier
les chemins » entière, avec « C'est voulu » et la déclaration, se
construisent à l'étape 5 ; l'aperçu, « Relire », « Mettre en page » et
« Imprimer et partager » à l'étape 6. D'ici là, « Ouvrir la scène » mène à
la page de la scène, avec « Retour au Livre ».

**Décisions du 14 octobre 2026 — branches, élève, page de lecture :**

- **Branches déjà parcourues :** un choix déjà suivi porte une petite coche
  « déjà lu ». Elle tient tant que la page de lecture reste ouverte, après
  « Recommencer » compris, et s'efface à « Quitter ». *Différé :* une
  couverture gardée avec le compte d'une séance à l'autre (« 31 scènes lues
  sur 40 », choix jamais suivis), qui ferait double emploi avec les
  contrôles de F09.2 ; la lecture d'essai reste un moyen, non une
  obligation (F11.6).
- **Entrées :** pour l'adulte, la tâche « Tester la lecture » de
  « Vérifier les chemins » (F11.6), qui ouvre « Par où commencer ? », et
  « Lire à l'essai d'ici » dans le menu ⋯ de la scène, qui ouvre la lecture
  sur cette scène. Ajouté le 22 octobre 2026, le porteur trouvant ces
  entrées trop discrètes : « Lire à l'essai » dans l'en-tête du projet, à
  côté de « Réglages », sur chaque onglet ; il ouvre « Par où commencer ? »,
  et « Quitter » ramène à l'onglet d'où l'on vient. Pour l'élève, « Lire à
  l'essai » sur sa page d'histoire, près de « Mon travail ».
- **Point de départ de l'élève :** une carte par chapitre attribué,
  « Commencer au début de *La lisière* », qui ouvre la première scène dans
  l'ordre de lecture du chapitre, et « Depuis une scène », par sa recherche
  de [F05](#f05--retrouver-les-scènes-et-relier-les-choix). La lecture
  ouverte ajoute en premier « Depuis le départ du livre ». « Depuis une
  scène » passe aussi, pour l'adulte, par la recherche des scènes, et non
  par une liste.
- **Ce que reçoit le poste d'un élève :** pour chaque scène qu'il peut lire,
  le texte sans les notes, ses choix et ses liaisons cachées, ses repères de
  fin ; une destination qu'il ne peut pas lire n'est qu'une suite « hors de
  tes chapitres », sans titre ni texte ; le départ du livre si la lecture
  est ouverte ; la feuille d'aventure, le dé et les règles du jeu. Rien ne
  lui dit qu'une scène est exclue du livre. C'est le serveur qui décide de
  ce qui part.
- **Même lecture que le lecteur en ligne :** le passage, les phrases de
  choix telles que le livre les imprime, activables comme en F05, l'encadré
  de l'énigme, la feuille, le dé et le parcours sont ceux du lecteur de
  [F12.1](#f121--partager-une-version-du-récit), construits une fois. La
  lecture d'essai y ajoute son bandeau : teinte du chapitre et, pour
  l'adulte, référence, état de la scène, « Ouvrir la scène » et « Hors du
  livre ». Le parcours et les passages se nomment par leur numéro et leur
  titre, sans référence pour l'élève.

**Limites :** un parcours joué ne prouve pas que tous les chemins ont été
parcourus. Le playtest ne remplace pas les contrôles globaux de F09.2 ni la
relecture du PDF.

**Variantes :** en mode personnel, l'auteur dispose du test de l'adulte.
En récit classique, les liaisons cachées et les sorties par choix n'existent
pas : l'élève lit dans l'ordre du récit, borné à ses chapitres attribués.

**Critères d'acceptation :**

- **F09-AC01 — Choix interne autorisé :** étant donné A et B dans le même
  chapitre attribué, lorsqu'un élève active le choix de A vers B, alors il
  accède au texte de B.
- **F09-AC02 — Limite de lecture :** étant donné un choix vers un chapitre
  non attribué, même dans la même partie, lorsqu'un élève l'active, alors le
  texte de destination ne lui est pas révélé.
- **F09-AC03 — Test sans validation :** étant donné une scène non validée,
  lorsque l'enseignant termine une lecture d'essai la traversant, alors cette
  lecture ne modifie pas à elle seule son statut de validation.
- **F09-AC11 — Plusieurs chapitres attribués :** étant donné Alice attribuée
  aux chapitres « Le port » et « Le phare » de parties différentes, lorsqu'un
  choix du port mène au phare pendant son test, alors elle poursuit la lecture
  sans interruption.
- **F09-AC12 — Sortie sans révélation :** étant donné un choix menant à un
  chapitre non attribué à Alice, lorsqu'elle l'active, alors elle voit une
  indication de suite à découvrir, sans titre ni texte de destination, et
  peut revenir au passage précédent ; l'indication n'est pas présentée comme une fin.
- **F09-AC13 — Test complet de l'adulte :** étant donné « Les passeurs de
  brume », lorsque l'enseignant lance le test depuis le départ, alors il peut
  suivre les choix à travers les trois parties, puis recommencer ou revenir
  à une étape de son historique.
- **F09-AC14 — Énigme jouée :** étant donné une liaison cachée de A vers B,
  lorsque l'adulte teste A, alors une action distincte des choix lui permet
  de rejoindre B.

- **F09-AC17 — Choix encore à relier :** étant donné S029 dont le choix
  « Suivre le héron » n'a pas de destination, lorsque l'enseignant la lit à
  l'essai, alors la phrase se lit avec « à relier » à la place du renvoi,
  qui ne se clique pas ; Alice, qui lit la même scène, y lit « pas encore de
  suite ».
- **F09-AC18 — Scène exclue lue :** étant donné un choix de A vers B, B
  exclue du livre, lorsque l'enseignant l'active, alors il lit B avec
  « Hors du livre » en tête ; lorsqu'Alice, attribuée à leur chapitre,
  l'active, alors elle lit B sans mention.
- **F09-AC19 — Numéro d'une énigme :** étant donné « La porte aux
  symboles » et sa liaison cachée vers « La salle des brumes », n° 38,
  lorsqu'Alice saisit 36, alors « Ce n'est pas ce numéro. » s'affiche et
  elle reste sur la scène ; lorsqu'elle saisit 38, alors elle lit « La salle
  des brumes » ; un numéro d'une autre scène du livre n'y mène pas ;
  l'enseignant lit le numéro 38 à côté de « Passer l'énigme », Alice non.
- **F09-AC20 — Ni choix ni fin :** étant donné une scène sans choix ni
  repère de fin, lorsque l'enseignant y arrive, alors il lit « Cette scène
  n'a ni choix ni fin. » et peut revenir au passage précédent ; arrivé à une
  fin, il lit la marque de fin du livre et peut recommencer.

- **F09-AC21 — Déjà lu :** étant donné S018, « Les deux chemins », dont
  l'enseignant a suivi le premier choix, lorsqu'il revient à S018 par son
  parcours ou après « Recommencer », alors ce choix porte « déjà lu » et
  l'autre non ; lorsqu'il quitte la lecture puis la rouvre, alors aucun
  choix ne porte la marque.
- **F09-AC22 — Départ de l'élève :** étant donné Alice attribuée à « La
  lisière » et la lecture ouverte désactivée, lorsqu'elle choisit « Lire à
  l'essai », alors elle peut commencer au début de « La lisière » ou à une
  scène trouvée par sa recherche, et « Depuis le départ du livre » ne lui
  est pas proposé ; la lecture ouverte activée, il lui est proposé en
  premier.
- **F09-AC23 — Rien d'un chapitre fermé :** étant donné un choix de « La
  lisière » vers « Le sanctuaire », non attribué à Alice, lorsque son poste
  reçoit la scène, alors il ne reçoit ni le titre ni le texte de la
  destination, seulement son numéro, que la phrase imprime de toute façon ;
  il ne sait pas qu'une scène est exclue du livre.

**Questions ouvertes :** aucune pour la lecture d'essai elle-même ; la
couverture des chemins d'une séance à l'autre est différée.

### F09.2 — Contrôles des chemins avant le PDF définitif

**Cadre acquis :** le brief prévoit de signaler les textes manquants, les
destinations invalides et les scènes inaccessibles. F03.2 définit le départ
du livre et les fins explicites ; F11.2 définit quelles scènes sont incluses
et distingue les usages du PDF.

**Décision confirmée le 30 septembre 2026 — gravité des contrôles :**

| Situation dans le livre à choix | Effet sur le PDF définitif | Motif |
| --- | --- | --- |
| Départ absent ou exclu du livre. | Bloque l'export définitif. | Le point de départ prévu n'est pas disponible au lecteur. |
| Choix d'une scène incluse sans destination, vers une scène supprimée ou exclue. | Bloque l'export définitif. | Le renvoi ne peut pas aboutir dans ce livre. |
| Scène incluse sans choix et sans repère de fin. | Bloque l'export définitif. | La lecture s'interrompt sans conclusion déclarée. |
| Scène incluse dont le texte est vide, même déclarée prête. | Bloque l'export définitif. | Le repère « prête » a pu être posé par erreur ; un passage vide ne peut pas être imprimé. |
| Scène incluse inaccessible depuis le départ. | Avertit sans bloquer. | Un raccord peut manquer ; un passage caché ou bonus peut aussi être intentionnel. |
| Ensemble de scènes accessibles depuis lequel aucune fin déclarée n'est atteignable. | Avertit sans bloquer. | Le lecteur peut rester enfermé dans le parcours ; l'adulte apprécie l'intention. |
| Scène incluse dont la seule suite est une liaison cachée (« sortie non assurée »). | Avertit sans bloquer. | Le lecteur qui ne résout pas l'énigme reste bloqué, surtout en ligne ; une énigme sans échappatoire peut aussi être voulue. |
| Boucle comportant une possibilité de rejoindre une fin. | Aucun signalement en elle-même. | Un retour en arrière peut être un choix narratif voulu. |
| Numéro fixé devenu impossible, qu'il vienne d'une liaison cachée ou de l'adulte. | Bloque l'export définitif. | L'énigme enverrait le lecteur vers un mauvais passage ; l'adulte a pu fixer un numéro pour une énigme écrite dans le texte (précisé le 3 octobre 2026). |
| Contenu qui dépasse des marges de la page (décision du 3 octobre 2026). | Avertit sans bloquer. | L'aperçu étant identique au PDF, l'adulte voit le défaut et en juge ; une détection peut se tromper. |
| Image manquante ou illisible dans une scène incluse (F10). | Bloque l'export définitif. | Le livre imprimé serait incomplet. |
| Image de résolution insuffisante (F10). | Avertit sans bloquer. | Un dessin d'élève peut être voulu tel quel. |

Dans ce tableau, un chemin désigne un choix ou une liaison cachée de F05.1.
La scène vide, les contrôles d'images et le contenu qui dépasse des marges
valent aussi pour le récit classique ; les autres lignes sont propres au
récit à choix. Ces contrôles s'appliquent de
la même façon en mode personnel et en mode classe.

**Décision confirmée — aucun contournement :** un problème bloquant ne peut
pas être ignoré pour obtenir un PDF annoncé comme définitif. L'adulte corrige
le raccord, précise une fin, complète le texte ou exclut explicitement un passage.
L'application ne supprime pas un choix, ne change pas sa destination et
n'exclut pas une scène automatiquement pour faire disparaître un problème.

**Décision confirmée le 3 octobre 2026 — avertissement accepté :** un
avertissement du tableau ci-dessus se corrige ou s'accepte (« C'est
voulu ») ; tant qu'il n'est ni l'un ni l'autre, « Mettre en page » ne
s'ouvre pas. Règles et durée de l'acceptation en
[F11.6](#f116--trois-temps-pour-préparer-le-livre).

**Décision confirmée le 4 octobre 2026 — scène à finir, contrôles
d'écriture reportés :** tant qu'une scène n'est pas déclarée prête pour le
livre, ses défauts d'écriture — texte vide, absence de choix et de fin,
choix sans destination — ne sont pas présentés comme des problèmes : elle
est déjà comptée parmi les scènes à finir, et ces points se règlent en la
terminant. Ils sont rappelés au moment de la déclarer prête
([F11.1](#f111--distinguer-travail-élève-terminé-et-scène-prête-pour-le-livre))
et vérifiés ensuite. Les contrôles du plan — départ, passage inaccessible,
fin hors d'atteinte — restent actifs toute l'année. Rien ne change pour le
PDF définitif, qu'une scène non prête bloque déjà, ni pour le PDF de
travail, qui montre toujours ces points à leur place.

- **Motif :** en septembre, une scène que les élèves n'ont pas finie était
  affichée en rouge parmi les points à corriger, et une même scène figurait
  dans plusieurs listes.
- **Alternative écartée :** ne reporter que les scènes au texte vide, choix
  de la maquette du 3 octobre ; une scène commencée mais sans choix restait
  signalée comme une faute.

- **F09-AC16 — Scène à finir sans alerte :** étant donné S029, en cours
  d'écriture, qui n'a encore ni choix ni fin, lorsque l'adulte ouvre
  « Vérifier les chemins » en septembre, alors S029 n'y figure pas et reste
  comptée parmi les scènes à finir ; lorsqu'il la déclare prête sans y
  ajouter de choix, alors un rappel le lui dit avant la déclaration, puis
  « Cette scène est une impasse. » figure parmi les points à corriger.

**Décision confirmée — PDF de travail jamais bloqué par ces contrôles :**
le PDF de travail reste disponible malgré les problèmes ci-dessus. Il les
montre à leur place dans le texte (par exemple « → destination à définir »)
et commence par une page récapitulant les problèmes détectés, utile pour une
relecture sur papier. Il porte des marques visibles de document de travail
selon [F11.2](#f112--pdf-de-travail-et-pdf-définitif), afin de ne pas servir
de contournement au PDF définitif.

**Récupération :** présenter les scènes et les choix concernés, avec un accès
direct à chacun, pour permettre à l'adulte de les corriger. Décidé le
14 octobre 2026 : chaque point porte aussi « Voir dans les chemins », qui
ouvre la vue Chemins de son chapitre, la scène désignée comme une scène
d'arrivée ; pour un choix à relier, « Ouvrir la scène » l'ouvre ce choix
sélectionné, son panneau de réglages ouvert ([F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène)).
Les avertissements acceptés se replient sous « 2 acceptés · Revoir ». Les
contrôles du livre entier ne se lisent qu'ici ; « À regarder », dans la vue
Chemins, reste l'aide d'un chapitre pendant l'écriture, sans gravité
([F03.1](#f031--histoire-parties-chapitres-et-scènes)).

**Décidé par le porteur le 14 octobre 2026 (étape 5 du plan, lot 1) —
passage inaccessible, un seul point par cause :** sur l'histoire d'essai,
une scène que rien ne relie rendait inaccessibles les trente-deux scènes qui
n'étaient atteignables qu'à travers elle : trente-trois avertissements, à
accepter un à un, pour une seule cause. Un passage inaccessible se signale
désormais sur la scène où aucun chemin ne mène — ni depuis le départ, ni
depuis une autre scène inaccessible —, avec le nombre des scènes qui n'ont
pas d'autre accès qu'à travers elle (« et 32 scènes qui n'ont pas d'autre
accès »). Un seul « C'est voulu » vaut pour ce groupe ; il tombe si les
chemins qui mènent à l'une de ses scènes changent, ou si le groupe change.
Une boucle de scènes inaccessibles où rien ne mène se signale sur sa
première scène dans l'ordre du plan ; une scène atteignable depuis deux
groupes est comptée dans le premier. *Alternative écartée :* un
avertissement et une acceptation par scène.

**Précisions confirmées le 14 octobre 2026 (lot 1) :** la fin hors
d'atteinte est un groupe de scènes accessibles qui se renvoient l'une à
l'autre sans chemin vers une fin ni vers une autre scène, signalé une fois,
sur la première scène qu'on y rencontre ; une scène seule sans suite reste
une impasse ; une telle boucle dont un chemin reste à relier n'est pas
signalée ; sans départ, ou un départ hors du livre, seul le départ manquant
se dit ; une scène vide n'est contrôlée que comme vide ; une fin dont la
seule suite est une énigme n'est pas une sortie non assurée ; un choix vers
une scène supprimée ou exclue est, comme le choix sans destination, un
défaut d'écriture reporté tant que sa scène est à finir.

- **F09-AC24 — Un point par cause :** étant donné S025, où aucun chemin ne
  mène, et trente-deux scènes du marais atteignables seulement depuis
  S025, lorsque l'adulte ouvre « Passages à confirmer », alors il lit un
  seul point, sur S025, « Aucun chemin n'y mène. », qui compte les
  trente-deux autres ; lorsqu'il répond « C'est voulu », alors aucune des
  trente-trois n'est plus à traiter.

**Critères d'acceptation :**

- **F09-AC04 — Destination exclue :** étant donné une scène incluse A dont
  un choix mène à B, lorsque l'adulte exclut B du livre, alors le PDF
  définitif est bloqué et le problème désigne le choix de A ; le choix n'est
  ni supprimé ni redirigé automatiquement.
- **F09-AC05 — Scène sans issue :** étant donné une scène incluse sans choix
  ni repère de fin, lorsque l'adulte demande le PDF définitif, alors l'export
  est refusé et la scène est signalée ; lorsqu'il la marque comme fin ou lui
  ajoute un choix valide, ce problème disparaît.
- **F09-AC06 — Scène prête mais vide :** étant donné une scène incluse
  déclarée prête dont le texte est vide, lorsque l'adulte demande le PDF
  définitif, alors l'export est refusé et la scène est signalée.
- **F09-AC07 — Passage inaccessible :** étant donné une scène incluse qu'aucun
  chemin ne permet d'atteindre depuis le départ, lorsque les autres conditions
  sont satisfaites, alors le PDF définitif reste possible et un avertissement
  désigne la scène, qui n'est pas exclue automatiquement.
- **F09-AC08 — Boucle sans alerte :** étant donné deux scènes qui renvoient
  l'une vers l'autre et dont l'une propose aussi un chemin vers une fin,
  lorsque les contrôles s'exécutent, alors la boucle n'est pas signalée.
- **F09-AC09 — Travail malgré les problèmes :** étant donné un livre dont le
  départ n'est pas désigné et dont un choix n'a pas de destination, lorsque
  l'enseignant demande un PDF de travail, alors il l'obtient avec une page
  récapitulative et l'indication du choix incomplet à sa place dans le texte.
- **F09-AC10 — Pas de contournement :** étant donné un problème bloquant,
  lorsque l'adulte cherche à obtenir le PDF définitif, alors aucune commande
  ne permet de l'exporter en ignorant ce problème.

- **F09-AC15 — Énigme sans issue de secours :** étant donné « La porte aux
  symboles », sans choix écrit et dotée d'une seule liaison cachée, lorsque
  les contrôles s'exécutent, alors un avertissement « sortie non assurée »
  désigne la scène sans bloquer le PDF définitif ni le partage ; lorsque
  l'adulte y ajoute le choix « Si tu n'as pas trouvé, rends-toi au… », alors
  l'avertissement disparaît. Aucun choix n'est ajouté automatiquement. Décidé
  le 1er octobre 2026 ; l'avertissement est rappelé au moment du partage
  selon [F12.1](#f121--partager-une-version-du-récit).

**Besoin confirmé le 30 septembre 2026 — liaisons non explicites :** certaines
scènes ne proposent pas de choix écrit vers la suite : le lecteur trouve où
poursuivre en résolvant une énigme, par exemple pour rejoindre le chapitre
suivant. Cette liaison n'apparaît pas dans le texte comme une option. Ses règles,
dont son effet sur ces contrôles, sont décidées en [F05.1](#f051--liaisons-cachées-par-énigme).

**Limites et questions ouvertes :** ces contrôles portent sur les chemins
déclarés, pas sur la qualité narrative ni sur une interprétation du texte.
Les règles de jeu (objets, compteurs, dés) ne sont pas contrôlées : objets,
feuille d'aventure et actions de jeu sont décidés sans vérification en
[F04.2](#f042--objets-de-lhistoire). Les fins
portant des choix sont admises selon F11.5 ; les contrôles d'images suivent F10.

## F10 — Illustrations

**Périmètre confirmé pour la première livraison :** l'import et le placement
d'images facultatives prévus au brief sont conservés. Ils permettent notamment
d'utiliser des dessins numérisés, des images préparées ailleurs ou des
illustrations générées avec un outil externe. La génération d'illustrations
par IA directement dans l'application, d'abord reportée après cette première
livraison, y entre le 17 octobre 2026 à la demande du porteur, pour l'adulte
seul : images de repérage et images d'une scène (F10.1, F10.2).

**Responsabilité confirmée :** dans le mode classe, l'enseignant importe et
place les illustrations pour cette première livraison. Les élèves peuvent
contribuer par leurs dessins sur papier, que l'enseignant numérise puis importe.
Les profils de participation de F06 ne leur donnent pas de droit direct
d'import ou de placement des images. Dans le mode personnel, l'auteur adulte
assure ces opérations.

**Critères d'acceptation :**

- **F10-AC01 — Image préparée ailleurs :** étant donné une illustration dans
  un format pris en charge, lorsque l'enseignant l'importe et la place dans
  une scène, alors elle est utilisable dans le récit sans passer par une
  génération d'image intégrée.
- **F10-AC02 — Illustration apportée par un élève :** étant donné un élève
  chargé d'un chapitre, lorsque son dessin est retenu pour une scène, alors
  l'enseignant peut en importer et placer la version numérisée ; l'attribution
  du chapitre à cet élève ne lui donne pas elle-même ces droits dans l'application.

**Décisions confirmées le 30 septembre 2026 — placement et contrôles des images :**

- **Placement :** une image placée dans le texte reçoit une largeur parmi
  petite, moyenne et pleine largeur, ou une largeur personnalisée exprimée en
  pourcentage de la largeur du texte. Elle peut aussi occuper une pleine page,
  à l'intérieur des marges selon F11.3.
- **Image manquante ou illisible** dans une scène incluse : bloque le PDF
  définitif ; elle est signalée dans l'aperçu et le PDF de travail.
- **Résolution insuffisante** pour la taille imprimée : avertit sans bloquer.
  Un dessin d'élève photographié peut être voulu tel quel ; l'adulte en juge.
  Le seuil est fixé à 200 points par pouce le 15 octobre 2026 (plus bas).
- **Image trop grande pour la page :** réduite automatiquement, sans avertissement,
  lorsque sa largeur est l'une des trois largeurs proposées. Lorsque l'adulte
  a réglé lui-même la largeur, la réduction est indiquée dans les contrôles du
  livre, en « à savoir », sans blocage (décision du 3 octobre 2026).

Ces règles valent pour les quatre combinaisons de modes.

- **F10-AC13 — Largeur personnalisée :** étant donné une image placée à 60 %
  de la largeur du texte, lorsque le livre est composé, alors elle occupe
  cette largeur, dans l'aperçu comme dans les PDF.
- **F10-AC14 — Image manquante :** étant donné une scène incluse dont le
  fichier d'image n'est plus disponible, lorsque l'adulte demande le PDF
  définitif, alors l'export est refusé et la scène est signalée ; le PDF de
  travail reste possible avec l'indication à la place de l'image.
- **F10-AC15 — Dessin peu défini :** étant donné un dessin numérisé en basse
  résolution, lorsque les contrôles s'exécutent, alors un avertissement
  désigne l'image sans bloquer le PDF définitif.

**Besoin exprimé par le porteur, 3 octobre 2026 — image en ligne :** une
petite image posée sur la ligne d'écriture, en plus de l'image en bloc.
Retour d'usage : cette possibilité lui a manqué dans ses livres.

- **Décision confirmée le 3 octobre 2026 — première livraison :** l'image en
  ligne en fait partie. Comme l'image en bloc, elle est importée et posée par
  l'enseignant en mode classe, par l'auteur adulte en mode personnel ; les
  profils de participation de F06 ne donnent pas ce droit aux élèves.

- **Décision confirmée le 3 octobre 2026 — suppression par l'élève :** une
  image en ligne se trouve dans un paragraphe que l'élève modifie ; il peut
  la supprimer en modifiant ce paragraphe. Aucune protection à l'intérieur
  d'un paragraphe n'est ajoutée ; l'enseignant garde le paragraphe protégé de
  F06.1 s'il veut la préserver.
- **Décision confirmée le 3 octobre 2026 — taille et usages :** l'image en
  ligne a la hauteur du texte, sans réglage de taille ; une image plus grande
  se place en bloc. Usages cités par le porteur : accompagner un objet obtenu,
  montrer un symbole à repérer dans une énigme.
- **Révisé par le porteur le 11 octobre 2026 — pas dans une phrase de
  choix, pour cette livraison :** la phrase s'écrivant désormais dans le
  panneau ([F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène)), y
  poser un symbole demanderait une commande de plus ; le porteur y renonce
  (« on laisse tomber pour cette livraison »). L'image en ligne se pose dans
  un paragraphe de récit ou une action de jeu. Une phrase qui en portait
  déjà une la garde, dans le texte, le panneau et le livre ; la règle
  ci-dessous reste celle de ces phrases.
- **Décision confirmée le 3 octobre 2026 — paragraphes admis :** l'image en
  ligne est admise dans les paragraphes de récit, dans l'action de jeu et
  dans une phrase de choix personnalisée (« Si tu choisis la porte ☾,
  rends-toi au 14 »). Elle ne l'est ni dans une phrase de choix automatique
  ni dans un libellé de choix, qui reste du texte pour le graphe, la
  recherche et l'aide de F13.3. Conséquences, tirées des règles existantes :
  lorsque la phrase personnalisée tient lieu de libellé selon
  [F05](#f05--retrouver-les-scènes-et-relier-les-choix), l'image n'y figure
  pas ; « Revenir à la phrase automatique » la retire avec le texte écrit à
  la main, après l'avertissement prévu et de façon annulable ; qui a le droit
  de modifier la phrase peut supprimer l'image, l'adulte seul la pose.
  Les pages de présentation, par exemple une légende de symboles dans les
  règles du jeu, restent à décider.
- **Spécifié le 10 octobre 2026,** plus bas : commande de pose, effet d'un
  collage par un élève, sortie en texte simple et texte de remplacement.
  L'image en ligne étend la règle de F05.2 selon laquelle seule une phrase
  de choix porte un élément insécable.
- **Éprouvé le 3 octobre 2026 par le prototype PDF :** interlignage inchangé
  dans le livre, dans l'aperçu comme dans le PDF, pour une image haute de
  4,2 mm dans un texte en corps 12 ; voir
  [l'architecture](architecture.md#résultats-du-prototype-pdf-3-octobre-2026).
  Le porteur juge la lisibilité d'un symbole à cette taille satisfaisante
  le 3 octobre 2026, sur le PDF du prototype.

**Décision confirmée le 3 octobre 2026 — définition conservée des images :**
à l'import, l'application peut réduire une image jusqu'à la définition
qu'exige son plus grand emploi possible dans le format du livre, pleine
largeur ou pleine page, et pas en dessous : l'adulte garde la possibilité de
changer ensuite sa largeur sans perte. Une image en ligne, imprimée à la
hauteur du texte, peut être réduite davantage, en gardant une marge pour le
cas où la taille du texte ou l'interligne du livre se régleraient. Les
valeurs sont fixées techniquement, avec le seuil de résolution ci-dessus.
Cette règle vaut pour les quatre combinaisons de modes.

**Décisions confirmées le 15 octobre 2026 — seuil et définition :**
arbitré à l'entretien de l'étape 6 du
[plan](plan.md#étape-6--composer-et-imprimer-le-livre).

- **Seuil de résolution :** une image avertit lorsqu'elle s'imprime à moins
  de 200 points par pouce, mesurés à la taille réellement imprimée, après
  la réduction qui la fait tenir dans la page. Cela vaut pour les images
  des scènes, en bloc ou en ligne, et pour celles des pages de présentation.
  Un dessin scanné ou photographié dépasse ce seuil en pleine largeur ; une
  image récupérée de 800 points de large, imprimée en pleine largeur, est
  signalée. Alternative écartée : 300, la norme des imprimeurs, qui aurait
  signalé beaucoup de dessins d'élèves et fait de « Garder ainsi » un
  réflexe.
- **Définition conservée :** celle du 10 octobre 2026, 2 600 points sur le
  plus grand côté, suffit à tout emploi : une pleine page demande au plus
  2 244 points à 300 points par pouce, même avec des marges ramenées à
  10 mm. Rien n'est réduit davantage.

- **F10-AC35 — Seuil à la taille imprimée :** étant donné une image de
  800 points de large, lorsqu'elle est placée en pleine largeur dans un
  livre aux marges de départ, alors un avertissement la désigne (180 points
  par pouce) ; placée à 40 %, elle ne l'est pas.
- **F10-AC36 — Image pleine page en tête de passage :** étant donné le
  passage 20 qui s'ouvre sur une image pleine page, et 40 mm libres au bas
  de la page 13 après le passage 19, lorsque le livre est composé, alors la
  page 14 porte en haut le numéro 20 et dessous l'image, réduite pour tenir ;
  le texte du passage 20 commence en haut de la page 15 ; la page 13 ne
  porte pas le numéro 20.

- **F10-AC16 — Largeur modifiable sans perte :** étant donné une photographie
  de 4 000 points de large importée puis placée en petite largeur, lorsque
  l'adulte la passe en pleine largeur, alors elle s'imprime sans
  avertissement de résolution.

**Décision confirmée le 3 octobre 2026 — largeur réglée qui ne tient pas :**
le prototype PDF a signalé que la réduction « sans avertissement » contredisait
F11-AC11 pour une largeur réglée par l'adulte. L'image est réduite pour tenir
dans la page et les contrôles du livre l'indiquent en « à savoir », avec la
largeur demandée et la largeur obtenue ; ni le PDF définitif ni le partage ne
sont bloqués. Une image placée en petite, moyenne ou pleine largeur reste
réduite sans indication.

- **F10-AC17 — Largeur réglée réduite :** étant donné un dessin en hauteur
  réglé à 95 % de la largeur du texte et qui ne tient qu'à 93 %, lorsque le
  livre est composé, alors l'image est imprimée à 93 % et les contrôles
  l'indiquent en « à savoir » ; le PDF définitif reste possible. Le même
  dessin placé en pleine largeur est réduit sans indication.

**Décision confirmée le 3 octobre 2026 — l'image reste où l'auteur l'a
posée :** la composition ne déplace jamais une image par rapport au texte de
sa scène et ne la réduit pas pour la faire tenir en bas d'une page.

- **Image pleine page :** elle occupe seule la page qui suit l'endroit où
  elle est posée ; le texte reprend sur la page d'après. La page qui la
  précède garde le blanc qui lui reste.
- **Image pleine page en tête d'un passage (décidé le 15 octobre 2026) :**
  posée avant tout texte du passage, elle partage sa page avec le numéro du
  passage, imprimé au-dessus d'elle, et avec le titre de partie qui
  l'ouvre, le cas échéant ; elle est réduite d'autant. Le lecteur qui cherche
  le numéro trouve l'image dessous, puis tourne la page pour le texte. En
  récit classique, la scène s'ouvre de même sur cette page, avec le titre de
  chapitre qui la précède.
  Motif : sinon le numéro restait seul en bas de la page précédente, contre
  F11-AC37. Alternatives écartées : le numéro en tête de la page qui suit
  l'image, avec le texte — le lecteur qui le trouve lit et manque l'image,
  remarque du porteur ; le numéro laissé seul en bas de page, facile à
  manquer et pris pour une erreur. L'auteur qui ne veut pas de blanc avant
  l'image la pose après le premier paragraphe.
- **Image en bloc qui ne tient pas en bas de page :** elle passe entière en
  tête de la page suivante ; le texte qui la suit dans la scène ne remonte
  pas avant elle.
- **Image pleine page posée juste avant des choix :** les choix s'impriment
  en tête de la page suivante, séparés de leur texte. C'est la disposition
  demandée ; l'adulte qui veut l'éviter pose l'image après les choix.
- **Justification :** retour d'usage du porteur, la V0 laissait l'image à sa
  place et cela convenait. Un report automatique du texte autour de l'image a
  été proposé puis écarté : il changerait la disposition voulue par l'auteur
  et le moteur retenu ne le fait pas seul. Le blanc se réduit par les
  commandes de l'aperçu décrites en
  [F11.3](#f113--présentation-commune-du-livre).

Ces règles valent pour les quatre combinaisons de modes.

- **F10-AC18 — Image reportée, texte en place :** étant donné une image de
  75 mm de haut posée entre deux paragraphes de S001 et 60 mm libres en bas
  de la page 6, lorsque le livre est composé, alors l'image est en tête de la
  page 7, le paragraphe qui la suit vient après elle et la page 6 garde son
  blanc.
- **F10-AC19 — Pleine page avant des choix :** étant donné une image pleine
  page posée dans S023 entre le dernier paragraphe et deux phrases de choix,
  lorsque le livre est composé, alors l'image occupe seule une page et les
  deux choix ouvrent la page suivante ; posée après les choix, elle les
  laisse sur la page de leur texte.
- **F10-AC20 — Symbole dans une phrase personnalisée :** étant donné la
  phrase personnalisée « Si tu choisis la porte ☾, rends-toi au [B] », où ☾
  est une image en ligne, lorsque le livre est composé puis partagé, alors le
  symbole figure dans la phrase, dans le PDF comme dans le lecteur en ligne,
  et le graphe désigne ce choix par son libellé, sans image. Depuis le
  11 octobre 2026, une telle phrase ne se crée plus : le critère vaut pour
  celles qui existent, et « Sur la ligne » n'est pas proposé quand le
  curseur est sur une phrase de choix.

**Décisions confirmées le 10 octobre 2026 — poser une image dans la
scène :** arbitré à l'entretien de l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix). Ces règles
valent pour les quatre combinaisons.

- **Une seule commande :** `/image` et le bouton « Image », pour l'adulte
  seul. La fiche propose d'importer un fichier ou de reprendre une image
  déjà importée dans le projet, puis demande où la mettre : « Dans le
  texte », en bloc (petite, moyenne, pleine largeur, pourcentage, pleine
  page), ou « Sur la ligne », à la hauteur du texte, à l'endroit du curseur.
- **Réglages d'une image en bloc :** l'activer ouvre sa fiche dans le
  panneau à droite du texte, comme pour un choix
  ([F05.2](#f05-panneau)) : largeur, « Remplacer l'image », « Ce que montre
  l'image », légende, « Supprimer ». Elle se déplace comme les autres blocs
  de la copie ([F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène)).
- **Image en bloc protégée d'office pour tous les élèves,** quel que soit
  leur profil : ils ne la modifient, ne la déplacent ni ne la suppriment, et
  écrivent avant et après. C'est la conséquence de « l'enseignant importe et
  place ». L'image en ligne reste supprimable par l'élève dans un paragraphe
  qu'il modifie (3 octobre 2026).
- **Une image, deux emplois :** la même image importée sert en bloc ou en
  ligne, et passe de l'un à l'autre sans nouvel import ; elle est gardée à
  la définition de son plus grand emploi. La réduction plus forte permise
  le 3 octobre pour un emploi en ligne n'est pas appliquée.

**Décision du porteur, 10 octobre 2026 — légende d'une image en bloc :**
une image en bloc peut porter une légende, écrite par l'adulte dans la fiche
de l'image. Non remplie, il n'y en a pas : ni ligne vide, ni espace réservé.

- **Où elle se lit :** sous l'image, dans la copie, l'aperçu, les PDF, la
  lecture d'essai et le lecteur en ligne, avec le même texte. Elle ne se
  sépare pas de son image d'une page à l'autre.
- **Ce qu'elle est :** une ligne de texte simple, sans mise en forme, renvoi
  ni image. Elle est protégée avec l'image pour les élèves. La recherche de
  F05 la trouve.
- **Légende et « Ce que montre l'image » :** la légende s'imprime, le texte
  de remplacement non. Sans texte de remplacement, la légende en tient lieu
  pour un lecteur d'écran.
- **Image en ligne :** pas de légende.
- **À régler à l'étape 6 du plan :** sa présentation dans le livre, et la
  place qu'elle prend sous une image en pleine page.

**Décisions confirmées le 10 octobre 2026 — formats et limites d'import :**

- **Formats et poids :** JPEG, PNG et WebP, 20 Mo au plus par fichier,
  comme les images de repérage de F10.1. L'image est ramenée à 2 600 points
  sur son plus grand côté, de quoi l'imprimer en pleine page.
- **Fond transparent conservé :** une image qui a de la transparence la
  garde ; un symbole détouré posé sur la ligne ne s'entoure pas d'un
  rectangle blanc sur le papier de la copie ou dans le lecteur en ligne.
- **Autres formats** (HEIC, PDF de scanner, GIF, SVG) : refusés avec un
  message qui nomme les trois formats acceptés.
- **Aucun plafond** sur le nombre d'images par scène ou par projet.
- **Import interrompu :** rien n'est posé dans le texte et le message le
  dit ; aucune image à moitié arrivée ne reste dans la scène.

**Décisions confirmées le 10 octobre 2026 — texte de remplacement, texte
simple et collage :**

- **« Ce que montre l'image » :** champ facultatif, pour l'image en bloc
  comme en ligne (« lune »), lu par un lecteur d'écran. Nommé « Lu à voix
  haute » à l'écran depuis le lot 8 de l'étape 8 (18 octobre 2026), le nom
  « Ce que montre l'image » passant au champ de création d'une image (F10.2),
  pour que deux champs ne portent pas le même nom ; confirmé par le porteur le
  même jour. **Retiré par le porteur le 19 octobre 2026** pour l'image en bloc
  (« du bruit pour rien ») : plus de champ ; une image créée reçoit ce texte de
  son idée, sans rien demander. L'image sur la ligne garde le sien, nommé « Nom
  du symbole », qui donne « [lune] » quand la phrase est copiée ailleurs.
- **Sortie en texte simple** (copie vers l'extérieur, recherche, libellé du
  graphe quand la phrase en tient lieu) : l'image en ligne devient
  « [lune] », ou « [image] » sans ce texte ; l'image en bloc ne sort pas.
- **Collage par un élève :** un élève ne fait pas entrer dans une scène une
  image qui n'y était pas ; le contrôle est fait côté serveur. Il déplace
  dans la même scène une phrase qui porte une image en ligne, et l'image
  suit. Collée dans une autre scène, la phrase arrive sans l'image, avec un
  message, comme une action de jeu collée sans droit (F04-AC30).

- **F10-AC27 — Poser depuis la scène :** étant donné l'enseignante dans
  S015, lorsqu'elle saisit `/image`, importe un dessin et choisit « Dans le
  texte », alors l'image forme un bloc après le paragraphe du curseur, en
  largeur moyenne, sans qu'elle ait quitté la scène ; la même fiche lui
  propose ensuite cette image parmi celles du projet.
- **F10-AC28 — Image en bloc protégée :** étant donné ce dessin dans S015,
  lorsqu'Alice sélectionne tout le texte et le supprime, alors l'image
  demeure ; Bilal, profil « écriture et organisation », ne peut ni la
  déplacer ni la supprimer, que la commande lui soit proposée ou qu'il
  l'appelle directement.
- **F10-AC29 — Du bloc à la ligne :** étant donné une image posée en bloc
  dans S015, lorsque l'enseignante la reprend « Sur la ligne » dans S051,
  alors elle s'y affiche à la hauteur du texte sans nouvel import, et celle
  de S015 n'a pas changé.
- **F10-AC30 — Format refusé, import interrompu :** étant donné un PDF de
  scanner, lorsque l'enseignante l'importe, alors il est refusé avec un
  message qui nomme JPEG, PNG et WebP ; étant donné un import coupé en
  route, alors la scène ne contient aucune image de plus et le message le
  dit.
- **F10-AC31 — Transparence gardée :** étant donné un symbole PNG détouré,
  lorsqu'il est posé sur la ligne, alors le papier de la copie se voit
  autour du symbole.
- **F10-AC32 — Texte simple :** étant donné « Si tu choisis la porte ☾ »,
  où ☾ porte « lune » pour texte de remplacement, lorsque la phrase est
  copiée vers un autre logiciel, alors il reçoit « Si tu choisis la porte
  [lune] » ; sans texte de remplacement, « [image] ».
- **F10-AC33 — Image suivie ou écartée :** étant donné Alice dans S015,
  lorsqu'elle coupe une phrase qui porte une image en ligne et la colle plus
  bas dans S015, alors l'image suit ; lorsqu'elle la colle dans S016, alors
  le texte est collé, l'image ne l'est pas et un message le lui dit.
- **F10-AC34 — Légende facultative :** étant donné le dessin de S015,
  lorsque l'enseignante écrit « Le pont, dessiné par Chloé » dans sa fiche,
  alors cette légende se lit sous l'image dans la copie, pour elle comme
  pour Alice, qui ne peut pas la modifier ; la légende effacée, rien ne
  figure sous l'image.

**Questions ouvertes :** images utilisées pour les consignes ; conversion
d'un PDF de scanner ou d'une photo HEIC dans l'application ; image en ligne
dans les pages de présentation, par exemple une légende de symboles
(étape 6 du plan). L'import concerne aussi le mode personnel
et le récit classique ; l'absence d'image ne bloque pas à elle seule une scène.

### F10.1 — Images de repérage du projet

**Besoin confirmé :** reconnaître facilement une
histoire, ses parties et ses chapitres et disposer d'un espace de travail visuellement
lié au projet. Le porteur rapporte qu'il importait des images pour ce
repérage en V0 ; ce retour d'usage ne prescrit aucune reprise technique.

**Décision confirmée :** permettre à l'adulte de désigner une image de
repérage stable pour l'histoire, les parties et les chapitres, sans
obligation d'import à aucun de ces niveaux.
L'adulte peut réutiliser une image déjà importée ou en importer une pour cet
usage. Le repère reste associé au même objet jusqu'à son remplacement
explicite, sans tirage aléatoire à chaque visite. En l'absence d'image choisie,
un visuel fourni par l'application accompagne le titre ; depuis le 6 octobre
2026, il évite, tant que la bibliothèque le permet, un visuel déjà donné à
un chapitre de la même partie. Le choix d'une image
n'est pas nécessaire pour préparer ou écrire. Cette possibilité concerne les
modes personnel et classe, en récit classique comme à choix.

**Décidé par le porteur le 16 octobre 2026, entretien de l'étape 8 — image
créée d'après le résumé :** depuis « Choisir une image » d'un chapitre, d'une
partie ou du projet, un bouton « Créer une image d'après le résumé » demande à
l'IA une image, ou deux selon le réglage « Images par création » (F13), dans
le style du projet (F10.2), le héros absent selon son réglage ; l'adulte garde
celle qui lui convient, ou redemande ; une image écartée n'est pas conservée. L'image gardée
rejoint les images du projet, comme une image importée : elle sert au repérage
et peut aussi se poser dans le texte d'une scène, donc dans le livre, demande
du porteur (« d'une pierre deux coups »). Cette part de la génération d'images,
d'abord reportée (F10), entre ainsi dans la première livraison ; la génération
d'une illustration depuis une scène reste reportée. Sans IA, le choix et
l'import d'une image restent entiers. Le fournisseur des images est OpenAI,
quel que soit celui des textes (voir F13).

**Décidé par le porteur le 18 octobre 2026 — image créée à l'ajout par l'IA :**
une partie ou un chapitre ajouté depuis une proposition de l'IA (F13.5) reçoit
d'office une image créée d'après son résumé, dans le style du projet ; il se crée
aussitôt avec son visuel par défaut et un petit signe d'attente, que l'image
remplace quand elle arrive ; si la création échoue, le visuel par défaut reste,
sans rien bloquer. Une seule image, sans choix, quel que soit « Images par
création » ; les deux images d'une création restent pour la création depuis
« Choisir une image » (redemander depuis les réglages du chapitre ou de la partie
en donne deux, à choisir) et pour l'image d'une scène (F10.2). Un réglage des
« Aides IA » de « Mon compte » (F13), « Créer l'image des parties et chapitres
ajoutés par l'IA », allumé par défaut, le porteur préférant l'ajout automatique ;
éteint, on crée l'image soi-même depuis « Choisir une image ». Quand il est allumé,
une mention discrète le rappelle là où l'on ajoute (« ✦ Image créée à l'ajout »),
avec l'interrupteur du réglage, qui s'éteint sur place sans quitter le chapitre et reste
visible pour se rallumer (21 octobre 2026 ; d'abord un lien « Régler » vers « Mon
compte ») : l'image coûte plus qu'un texte et compte
dans le plafond des images du jour. À construire avec les images créées (étape 8,
lot 8) ; un ajout manuel ne crée pas d'image.

**Décidé par le porteur le 18 octobre 2026, en essayant le lot 8 de l'étape 8 — on demande, puis
on continue son chemin :** une image demandée (repérage, image d'une scène, image d'office) se crée
côté serveur, même si l'adulte ferme le tiroir ou quitte la page ; il sait que l'élément aura une
image adaptée quand il y reviendra, et en redemande une si elle ne lui plaît pas. Recommandations
acceptées :
- **Repérage :** la première image se pose d'office sur le projet, la partie ou le chapitre ; avec
  « Images par création » sur deux, la seconde attend en tête de « Choisir une image » de l'élément
  (« Une autre proposition · la première est posée »), jusqu'à « Garder celle-ci » ou « Laisser ».
- **Image d'une scène :** le serveur ne l'écrit jamais dans le texte, qu'un élève peut être en
  train d'écrire. **Révisé par le porteur le même jour : quitter vaut accord.** Quand l'adulte a
  refermé le panneau ou quitté la scène, l'image prête se pose d'elle-même dans le texte dès qu'il
  est sur la scène (tout de suite s'il y est resté, à son retour sinon), écrite par sa copie comme
  une modification ordinaire, après le bloc où elle avait été demandée (à la fin du texte s'il n'est
  plus là), avec « L'image demandée est posée dans la scène. » ; pendant la création, une ligne
  au-dessus de la copie dit qu'elle se posera d'elle-même. Panneau ouvert, il choisit comme avant.
  Avec deux images, la seconde attend : « Image posée. Une autre proposition attend. La voir », et
  « Mettre celle-ci à la place » remplace l'image posée.
- **Le geste le plus récent gagne :** une image choisie entre la demande et l'arrivée n'est pas
  remplacée ; l'image arrivée reste parmi les images du projet, payée.
- **Plusieurs images en même temps,** une seule à la fois pour un même élément ; les plafonds du jour
  et du mois sont inchangés ; les aides de texte gardent une demande à la fois (F13). Révisé le
  20 octobre 2026 (F14, « Aides IA sans quota ») : plus de plafond du jour ni du mois, les étoiles
  bornent la dépense, et les aides de texte suivent la même règle, une demande en cours par élément.
Les cartes des éléments qui attendent portent le signe d'attente, y compris après un rechargement.

**Décidé par le porteur le 19 octobre 2026, en essayant l'étape 8 en ligne :** le portrait d'un
personnage et l'image de référence d'un objet suivent le repérage. La demande part, l'adulte peut
refermer le panneau de la carte ou quitter la page ; à l'arrivée, la première image devient la
référence de la carte (« Portrait de « Lou » posé. », avec « Annuler »), sauf si l'adulte en a choisi
une autre entre-temps ; avec « Images par création » sur deux, la seconde attend dans le panneau
(« Une autre proposition »), jusqu'à « Mettre celle-ci à la place » ou « Laisser ». Avant, les images
créées se perdaient quand on refermait le panneau sans en garder une. Pendant la création : « Vous
pouvez continuer : le portrait se posera de lui-même. » Corrigé le même jour : « Garder » une image de
scène, panneau ouvert, la posait deux fois en ligne (la pose d'office repartait avant que la page
sache la demande fermée) ; une proposition se réserve désormais avant de se poser, et ne se pose
qu'une fois.

**Décidé par le porteur le 10 octobre 2026, après l'essai de l'étape 1 :**
l'image de repérage se choisit dès la création d'un projet et dès celle d'un
chapitre, et ce choix reste facultatif : on peut créer sans image, le
visuel par défaut s'applique, et l'image se choisit ou se remplace ensuite.
La création d'un projet garde ses trois questions de
[F01](#f01--projet-et-responsabilité-de-ladulte).

**Décisions confirmées le 10 octobre 2026 — où et comment l'image se
choisit :** arbitré avant l'étape 2 du
[plan](plan.md#étape-2--préparer-et-organiser-le-récit), où ces images se
construisent.

- **À la création d'un projet.** La troisième question, celle du titre et
  de la classe, montre la carte du projet telle qu'elle sera dans « Mes
  projets » : le titre s'y écrit au fil de la frappe, sur un visuel par
  défaut. Un seul lien, « Choisir une image », permet d'en mettre une autre.
  Il n'y a pas de quatrième question, et le projet se crée sans y toucher.
  Alternative écartée : une étape « Image » à part, un écran de plus pour un
  choix facultatif.
- **À la création d'un chapitre ou d'une partie.** L'élément ajouté s'ouvre
  sur son panneau de réglages, titre sélectionné (F03.1) ; l'image y vient
  juste sous le titre, le visuel par défaut déjà en place, avec « Choisir
  une image ». Pour un chapitre, la couleur et le résumé suivent.
- **La même règle aux trois niveaux.** Projet, partie et chapitre ont une
  image choisie ou, à défaut, un visuel par défaut, attribué une fois puis
  conservé. Celui d'une partie évite, tant que la bibliothèque le permet,
  ceux de ses chapitres. Alternative écartée : ne rien montrer pour une
  partie sans image choisie, écran plus léger mais exception à retenir.
- **Un seul sélecteur, « Choisir une image »,** le même pour le projet, la
  partie et le chapitre, à la création comme ensuite. Il propose :
  « Importer une image », depuis l'ordinateur ; « Images du projet », celles
  déjà importées dans ce projet, à réutiliser d'un clic ; « Visuels
  proposés », la bibliothèque de l'application, pour choisir soi-même un
  visuel au lieu de celui tiré d'office ; « Revenir au visuel par défaut »,
  qui retire l'image choisie.
- **Remplacer** passe par ce même sélecteur. Une image qui sert à deux
  endroits reste deux usages séparés : en changer un ne change pas l'autre.
- **Import.** JPEG, PNG ou WebP, 20 Mo au plus par fichier. Un autre
  format, dont le HEIC des téléphones, est refusé par une phrase qui dit
  quoi faire. Ces valeurs valent pour l'image de repérage ; celles de
  l'import dans une scène s'arrêtent avant l'étape 3 du plan.
- **Cadrage.** L'image remplit le cadre de la carte, centrée, sans outil de
  recadrage en première livraison ; à juger à l'essai.
- **Bibliothèque de visuels.** Elle n'a pas de taille fixée : le porteur
  génère des visuels de lieux variés, dans le style du
  [design](design.md), d'après des prompts ; plus elle est fournie, moins un
  visuel se répète.
- **Bibliothèque d'images, décidée par le porteur le 21 octobre 2026,** sur son
  idée et la recommandation de relire chaque image : les images créées par l'IA
  qui ne montrent aucun personnage rejoignent les visuels proposés à tous les
  adultes, après la relecture du porteur.
  - **Candidates :** une image gardée (posée d'office ou gardée par l'adulte),
    d'image de repérage (un lieu et son ambiance), ou d'image de scène demandée
    sans aucun badge, héros absent des images, non détourée ; jamais un portrait
    ni l'image d'un objet. Les images créées avant le 21 octobre ne sont
    candidates que pour le repérage.
  - **Accord de l'adulte :** « Bibliothèque d'images » dans « Mon compte »
    (partie « Images » des aides), allumé par défaut, décision du porteur ;
    éteint, aucune de ses images n'est proposée. Les conditions d'utilisation
    le disent ; une image publiée reste dans la bibliothèque si le compte est
    supprimé (relecture juridique reportée par le porteur).
  - **Relecture :** une page « Bibliothèque d'images » de l'administration, où
    mène une ligne de la page principale (« 15 images à relire ») : les images
    candidates, les plus récentes d'abord, agrandissables, chacune avec
    « Accepter » et « Refuser » ; puis les images acceptées, avec leurs
    mots-clés dans les cinq langues de l'outil (F16.5), modifiables, et « Retirer de la
    bibliothèque ». Acceptée, l'image est copiée hors des dossiers du compte
    d'origine, et l'IA lit sa vignette pour donner ses mots-clés (aucun texte de
    l'histoire ne part) ; sans réponse, elle entre sans mots-clés, à écrire.
    Refusée, elle n'est plus proposée.
  - **Choisir :** dans « Choisir une image », un champ « Chercher : forêt, mer,
    château… » au-dessus des visuels proposés filtre les visuels livrés par
    leur nom et les images de la bibliothèque par leurs mots-clés, dans l'une des
    cinq langues (F16.5), sans tenir compte des accents ; les images de la bibliothèque
    suivent les visuels livrés. Prise, l'image est copiée parmi les images du
    projet comme une image importée et devient son repère ; elle ne compte pas
    dans les limites du livre gratuit. À la création d'un projet, seuls les
    visuels livrés sont proposés (le projet n'existe pas encore).
  - Gratuite, sans étoile. Restent pour plus tard : la bibliothèque dans
    « Ajouter une image » d'une scène, les mots-clés des visuels livrés.
  - **F10-AC53 — Relire :** étant donné l'image de repérage de « La lisière »
    gardée par M. Bernard, lorsque le porteur l'accepte, alors elle entre dans
    la bibliothèque avec les mots-clés lus par l'IA, qu'il peut changer ; une
    image refusée ne lui est plus proposée.
  - **F10-AC54 — Choisir dans la bibliothèque :** étant donné une image de la
    bibliothèque aux mots-clés « étang, roseaux », lorsque Mme Laurent écrit
    « roseau » dans « Choisir une image » de son projet, alors l'image paraît,
    et un visuel livré comme « Forêt » non ; choisie, elle est copiée dans le
    projet et devient son repère.
  - **F10-AC55 — Ce qui n'est jamais proposé :** une image de scène où figure
    un badge, un portrait, ou toute image d'un adulte qui a éteint
    « Bibliothèque d'images », n'est jamais montrée au porteur.
- **Hors de cette étape :** supprimer une image du projet ; réutiliser une
  image d'un projet à l'autre. À partir de l'étape 3, « Images du projet »
  montre aussi les illustrations importées dans les scènes.

**Distinctions confirmées :** réutiliser un fichier ne confond pas ses usages.
Choisir une image pour l'interface ne l'ajoute pas au texte, à la couverture
ou au PDF ; une illustration du livre ne devient pas automatiquement un
décor. Les images choisies comme repères sur les cartes sont visibles par les
élèves du projet, indépendamment de leurs attributions. Les autres images
contenues dans les scènes non accessibles ne deviennent pas visibles pour
autant. La sélection explicite d'un repère reste distincte de l'import d'une
illustration dans une scène.

**Critères d'acceptation :**

- **F10-AC03 — Repère stable :** étant donné une image choisie pour le
  chapitre « La forêt », lorsque l'utilisateur quitte puis rouvre ce
  chapitre sans remplacement de l'image, alors il retrouve le même repère.
- **F10-AC04 — Projet sans image :** étant donné un projet sans image
  désignée, lorsque l'adulte le prépare ou qu'un élève autorisé y écrit,
  alors un visuel par défaut accompagne le titre sans imposer d'import.
- **F10-AC05 — Réutilisation sans insertion dans le livre :** étant donné
  une image déjà importée, lorsque l'adulte la choisit comme repère du
  chapitre, alors il n'a pas à l'importer à nouveau et cette action ne
  l'insère pas dans le texte ou le PDF.
- **F10-AC06 — Image de carte et illustration de scène distinctes :** étant
  donné un chapitre non attribué à Alice avec une image de repérage et
  une autre illustration dans une scène, lorsqu'elle consulte sa carte,
  alors elle voit le repère choisi mais ne reçoit pas l'illustration de scène.

- **F10-AC21 — Projet créé avec ou sans image :** étant donné la troisième
  question de la création, lorsque l'adulte écrit « Les passeurs de brume »,
  alors la carte montre ce titre sur un visuel par défaut ; s'il crée le
  projet sans choisir d'image, « Mes projets » montre la même carte ; s'il
  importe une image avant de créer, c'est elle que la carte porte.
- **F10-AC22 — Chapitre et partie créés avec le choix de l'image :** étant
  donné un chapitre ou une partie que l'adulte vient d'ajouter, lorsque son
  panneau de réglages s'ouvre, alors l'image y figure sous le titre, avec le
  visuel par défaut et « Choisir une image » ; fermer sans choisir garde le
  visuel par défaut.
- **F10-AC23 — Visuel proposé choisi :** étant donné « La lisière » sur un
  visuel par défaut, lorsque l'adulte ouvre « Choisir une image » et retient
  un autre visuel proposé, alors la carte le porte et le garde aux visites
  suivantes ; « Revenir au visuel par défaut » retire ce choix.
- **F10-AC24 — Format ou poids refusé :** étant donné une photographie au
  format HEIC, ou un fichier de plus de 20 Mo, lorsque l'adulte tente de
  l'importer, alors rien n'est importé, l'image en place est conservée et
  une phrase dit quels formats et quel poids sont acceptés.
- **F10-AC25 — Deux usages séparés :** étant donné une même image choisie
  pour « La forêt » et pour « La lisière », lorsque l'adulte remplace celle
  de « La lisière », alors « La forêt » garde la sienne.
- **F10-AC26 — Visuel par défaut d'une partie :** étant donné « La forêt »
  sans image choisie, dont les deux chapitres portent des visuels par
  défaut, lorsque la bibliothèque compte plus de trois visuels, alors celui
  de la partie diffère des deux leurs et reste le même aux visites
  suivantes.

**Approfondissements différés :** suppression d'une image du projet et
récupération si une image manque. Les cartes sans image utilisent le visuel
par défaut ; l'attribution n'influence pas ce choix. La présentation et la
couleur du chapitre sont dans [le design](design.md#images-du-projet-et-repérage).
La palette exacte reste à éprouver sur les maquettes.

### F10.2 — Aide à l'illustration par prompts

**Besoin confirmé le 30 septembre 2026 :** aider à obtenir des illustrations
cohérentes d'un bout à l'autre du livre, sans générer d'image dans
l'application. L'aide produit un prompt précis, prêt à copier dans l'outil
de génération externe choisi par l'adulte. L'image obtenue est ensuite importée
et placée selon F10. Cette aide ne remet pas en cause le report de la
génération intégrée. Elle fait partie de la première livraison, sur décision
du porteur du 30 septembre 2026.

**Décisions confirmées :**

- **Style de l'histoire :** l'adulte choisit un style parmi une liste prédéfinie.
  Le style reste celui du projet jusqu'à son remplacement explicite, comme les
  repères de F10.1, et tous les prompts proposés le reprennent.
  Décidé par le porteur le 27 octobre 2026 : un style vaut pour toutes les
  images qu'on lui demande ; il décrit la technique (trait, couleurs, matière),
  jamais l'heure, le temps qu'il fait ni la lumière, qui viennent de ce que
  montre l'image. Une nuit de pleine lune demandée dans le style par défaut
  reste une nuit, lisible, sans noir bouché.
- **Héros absent des images, réglage activé par défaut :** pour éviter qu'il
  change d'apparence d'une image à l'autre, les prompts proposés ne représentent
  pas le héros. L'adulte peut désactiver ce réglage dans les options du projet,
  par exemple en mode personnel ou pour un récit classique à la troisième
  personne ; le réglage s'applique alors à tous les prompts suivants. Lorsqu'il
  agit, seules ses mains peuvent apparaître, aussi neutres que possible :
  sans signe distinctif d'âge, de genre, de vêtement ou de couleur de peau
  lorsque la scène le permet. Cette règle reprend la pratique du porteur dans ses livres.
- **Idée d'illustration de l'élève :** l'élève peut décrire en quelques mots
  l'image qu'il imagine. L'IA transforme ensuite cette idée en prompt précis.
  La demande à l'IA relève de l'adulte, conformément à l'orientation du brief :
  l'élève écrit son idée, mais ne dispose d'aucune commande IA. L'adulte peut
  aussi rédiger lui-même l'idée, par exemple en reprenant une proposition orale de la classe.
- **Accès discret :** l'aide reste secondaire dans l'interface. Un bouton
  visible mais discret en ouvre le détail. Fermée par défaut, elle ne gêne pas
  la rédaction, la relecture ni la lecture de la consigne. Sa présentation est
  décrite dans [le design](design.md#images-du-projet-et-repérage).

**Parcours proposé :**

1. L'élève ou l'adulte ouvre l'aide depuis une scène ou un chapitre et écrit
   l'idée d'illustration.
2. L'adulte demande un prompt amélioré. L'application transmet l'idée, le style
   du projet, le réglage d'absence du héros et le contexte autorisé du lieu ou de
   la scène.
3. L'adulte relit le prompt, peut le retoucher, puis le copie en une action.
4. Il génère l'image dans son outil externe, puis l'importe et la place selon F10.

**Propositions :**

- Sans IA, en cas d'indisponibilité ou de quota atteint, l'application
  assemble un prompt simple à partir de l'idée, du style et de la règle
  d'absence du héros. Ce repli respecte le principe du brief : l'application
  fonctionne sans IA.
- Proposer 4 à 6 styles décrits par leur technique (« aquarelle douce »,
  « illustration 2D en aplats »…), jamais par le nom d'un artiste ou d'un studio.
- Adapter le cadrage du prompt à l'usage prévu : illustration de scène en
  pleine page ou demi-page, bandeau de repérage du chapitre.
- Conserver la dernière idée et le dernier prompt attachés à la scène ou au
  chapitre, pour les reprendre plus tard.
- Présenter l'idée d'illustration comme un exercice de description : écrire
  précisément un lieu, un objet ou une ambiance est un objectif d'écriture en soi.

**Décision confirmée le 30 septembre 2026 — illustration de couverture :**
l'aide propose un cadrage « illustration de couverture » au format du livre,
qui remplace pour la première livraison l'assemblage de couverture reporté
en [F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture).

**Critères d'acceptation sur les éléments confirmés :**

- **F10-AC07 — Prompt prêt à copier :** étant donné un projet au style
  « aquarelle douce » et l'idée « la grotte avec des cristaux bleus »,
  lorsque l'adulte demande un prompt amélioré, alors il reçoit un texte
  unique décrivant la grotte dans ce style, qu'il peut retoucher puis copier
  en une action. Rien n'est inséré dans la scène, le livre ni le PDF.
- **F10-AC08 — Héros absent :** étant donné l'idée « je pousse la porte du
  château », lorsque l'adulte obtient le prompt, alors celui-ci décrit la
  porte et le lieu. Il ne décrit ni le visage ni le corps du héros ; au
  plus, des mains neutres poussent la porte.
- **F10-AC09 — Style commun :** étant donné un style choisi pour le projet,
  lorsque l'adulte obtient des prompts pour deux chapitres différents,
  alors ces deux prompts reprennent la même description de style.
- **F10-AC10 — Idée d'élève sans commande IA :** étant donné un élève qui
  écrit une idée d'illustration pour une scène accessible, lorsqu'il l'enregistre,
  alors aucune commande IA ne lui est proposée ; l'adulte retrouve cette idée
  et peut en demander le prompt amélioré.
- **F10-AC11 — Aide discrète :** étant donné une scène ouverte pour la
  rédaction, lorsque l'élève ou l'adulte n'a pas ouvert l'aide, alors
  celle-ci reste fermée, ne masque ni le texte ni la consigne et reste
  accessible par un bouton, y compris au clavier.
- **F10-AC12 — Réglage désactivé :** étant donné un projet où l'adulte a
  désactivé le réglage d'absence du héros, lorsqu'il obtient un prompt, alors
  ce prompt n'exclut plus le héros ; un nouveau projet conserve le réglage
  activé par défaut.

**Décisions du 17 octobre 2026, entretien de l'étape 8 :**

- **Styles,** recommandation acceptée : la liste, réglée dans les options du
  projet, compte « Illustration 2D lumineuse », le style des images de
  l'application, que le porteur trouve « super » (2D contemporaine en lumière
  de jour, formes arrondies, peu de détails), proposé par défaut ; puis
  aquarelle douce, crayons de couleur, gouache d'album jeunesse (remplacée le
  18 octobre 2026, à la demande du porteur, par « Photo réaliste », la gouache
  ressemblant trop à l'illustration 2D réécrite), papier
  découpé (remplacé le même jour par « Dessin animé en volume », décrit par sa technique),
  encre et hachures en noir et blanc ; s'y ajoutent le même jour, à sa demande, « Bande
  dessinée, ligne claire » et « Pixel art » (pour un intérieur imprimé en
  noir), et « Autre », décrit par l'adulte. Jamais un nom d'artiste ni de
  studio. Demandé par le porteur le 18 octobre 2026 : chaque style se montre par une
  image d'exemple, le même sujet dans tous les styles, pour qu'il parle à l'adulte ; le
  choix se fait sur une grille de cartes plutôt que dans une liste.
- **Langue :** les prompts sont en français, lisibles et faciles à retoucher ;
  pas de réglage de langue tant que personne ne le demande.
- **Couverture (F11.4) :** un prompt à copier seulement ; une image générée
  n'aurait pas la finesse d'une couverture imprimée, d'après les tailles
  annoncées par le fournisseur, à vérifier. Révisé le 26 octobre 2026 : la
  couverture se crée aussi sur le site, le modèle acceptant la taille d'une
  face avant à 300 points par pouce (F11.4, « Couverture faite sur le site »).
- **Personnages de l'histoire,** idée du porteur, forme recommandée et
  acceptée : dans l'étape « Personnages » de la Préparation (F02), sous « Nous
  retenons », une carte par personnage important — nom, autres noms (« le
  passeur », « le vieux Maël »), héros ou non (un seul héros), description en
  quelques mots par l'adulte, « ✦ Préciser pour les images » qui en tire une
  **fiche visuelle** détaillée (âge apparent, silhouette, visage, cheveux,
  vêtements et leurs couleurs, objet fétiche), retouchable puis reprise mot
  pour mot dans chaque prompt, et « Créer son portrait », un ou deux selon le
  réglage, dont l'adulte garde un, le **portrait de référence**, joint à chaque image créée
  et téléchargeable pour un outil externe. « ✦ Repérer les personnages »
  propose les cartes d'après le texte retenu, sans rien créer d'office. Les
  objets de l'histoire (F04.2) reçoivent de même une fiche visuelle et une
  image de référence, demande du porteur. Les fiches servent aussi de contexte
  aux autres aides : la correction ne touche pas à leurs noms.
- **Plusieurs héros au choix du lecteur, décidé par le porteur le 18 octobre
  2026** sur recommandation (révise « un seul héros » ci-dessus) : plusieurs
  cartes peuvent porter la marque « héros », sans limite (deux ou trois en
  pratique) ; la compétence de chacun s'écrit dans sa description, sans champ
  à part. Le choix du héros se fait dans la scène de départ par des choix
  ordinaires menant tous à la même scène suivante, une action de jeu le faisant
  noter sur la feuille d'aventure ; les compétences servent par des phrases de
  choix personnalisées (« Si tu sais nager… »), sans vérification par
  l'application (F04.2). Les aides IA reçoivent la liste des héros et de leurs
  compétences (F13, contexte), pour proposer des choix qui s'en servent. Avec
  plusieurs héros, aucun badge de héros ne se pose de lui-même sur une image ;
  « héros absent » reste recommandé. Écarté : un bloc « choix du héros » avec
  compétences et conditions vérifiées (moteur de jeu, écarté en F04.2).
  **Révisé par le porteur le même jour, après son essai :** plusieurs héros ne
  disent pas comment le livre les emploie (au choix du lecteur, un groupe qui part
  à l'aventure, des héros qui alternent…) ; l'auteur en décide. L'écran ne le
  suppose plus (la bulle « 3 héros : le lecteur choisit le sien » est retirée,
  la relance devient « Un seul héros, ou plusieurs ? »), et les aides IA
  reçoivent la seule liste des héros, sans la phrase « le lecteur choisit son
  héros ». Ce que le livre en fait se dit dans le texte retenu de chaque héros ou
  dans « Pour l'IA, notre façon d'écrire » (F13).
- **Le héros d'un livre-jeu est « tu » :** son nom n'apparaît pas dans le
  texte. Le réglage « héros absent » reste allumé par défaut (seulement des
  mains neutres) ; éteint, le héros est représenté d'après sa carte, et son
  badge se pose de lui-même sur chaque image de scène.
- **Créer l'image d'une scène,** demande du porteur : scène par scène, soit
  on importe (dessin d'élève, image à soi, F10), soit on crée. Depuis
  « Ajouter une image », dans le panneau à droite du texte : « Ce que montre
  l'image », facultatif, où se trouve déjà l'idée de l'élève s'il en a écrit
  une ; le cadrage, choisi d'un clic sur quatre cadres dessinés — pleine page
  en hauteur, 3:2, 16:9, carré, et depuis le 18 octobre 2026, à la demande du
  porteur, « Détourée » (le sujet seul sur fond transparent, posé en petit) ; les badges des personnages et des objets dont
  un nom apparaît dans le texte de la scène ou dans l'indication, retirés d'un
  clic, ajoutés par « + » ; « ✦ Proposer la description » rend un prompt
  modifiable, d'après la scène, le chapitre, le style et les badges ; puis
  « Créer l'image », une ou deux images selon le réglage, faites avec les
  portraits des badges en référence ; l'image gardée est posée dans la scène à l'endroit du
  curseur comme une image importée — ou « Copier le prompt » pour un outil
  externe. Le porteur trouvant les images chères, deux réglages s'ajoutent
  aux « Aides IA » de « Mon compte » (F13) : « Images par création », une
  (par défaut) ou deux ; « Qualité des images », automatique (par défaut),
  normale ou haute. **Automatique, décidé par le porteur le 18 octobre 2026,**
  sur son idée et la règle recommandée : haute pour une image de scène au
  cadrage « pleine page », normale pour 3:2, 16:9 et carré, pour l'image de
  repérage et pour les portraits de référence ; la haute qualité ne se paie
  que là où elle se voit, à l'impression d'une pleine page. Une image 3:2
  agrandie ensuite à toute la page reste en qualité normale, et le contrôle
  des images peu nettes du livre la signale. Normale ou haute s'imposent à
  toutes les images. Les portraits suivent les mêmes réglages.
  - **F10-AC37 — Qualité automatique :** étant donné « Qualité des images »
    réglée sur « Automatique », lorsque l'adulte crée l'image d'une scène au
    cadrage pleine page, alors elle est demandée en haute qualité ; au cadrage
    3:2, comme pour une image de repérage ou un portrait, en qualité normale ;
    réglée sur « Normale », la pleine page est demandée en qualité normale. Ces gestes restent ceux de l'adulte (F10) ; l'élève
  écrit seulement son idée (F10-AC10). Le contrôle des images peu nettes du
  livre s'applique à ces images comme aux autres.

**Décidé par le porteur le 18 octobre 2026, après l'essai du lot 7 — un
questionnement par héros, les autres personnages en liste simple** (à construire,
sur son instruction) :

- **Un onglet par héros** dans l'étape « Personnages » (F02), sous la question :
  « Lou · José · + Un autre héros · Autres personnages ». Chaque onglet de héros a
  le parcours de l'étape : les questions pour la classe (les mêmes relances, « Un
  seul héros, ou plusieurs au choix du lecteur ? » dans le premier seulement), les
  idées avec leurs états, « Nous retenons » et « ✦ Rédiger d'après les idées », puis
  la carte du héros (autres noms, fiche visuelle, portrait) ; les aides de l'onglet
  ne regardent que ce héros. Avec un seul héros, un seul onglet : l'écran reste
  celui du lot 7. L'étape est cochée dès qu'un héros a un texte retenu. Écartés :
  une étape par héros dans la ligne d'étapes (ligne de longueur variable, qui
  s'allonge vite) ; une discussion commune avec des cartes de héros enrichies, qui
  ne sépare pas ce qu'on retient de chacun.
- **« Nous retenons » d'un héros est sa description :** un seul texte, celui que
  lisent la carte et les aides, pour qu'ils ne se contredisent jamais.
- **Les autres personnages,** facultatifs, dans le dernier onglet : une liste simple
  de cartes légères (nom, une ligne, autres noms, portrait possible), sans questions
  ni idées ni « Nous retenons ».
- **« tu » et « toi » ne sont jamais des autres noms :** le héros rejoint une image
  par la règle du badge (seul héros dessiné : son badge d'office ; plusieurs : aucun
  d'office, ajouté par « + »), non par le mot « tu », qui désignerait tous les héros
  à la fois.
- **Tranché par le porteur le même jour, sur recommandation (« ok pour tes 3
  recos ») :** le texte retenu commun et les idées d'un projet existant vont à un
  héros, celui que ce texte nomme en premier, à défaut le premier héros (précision
  prise en construisant : dans le projet du porteur, José était la première carte et
  le texte parlait de Lou) ; sans héros, une carte « Le héros » se crée au premier mot
  écrit et les reçoit ; la question d'un onglet nomme le héros, au neutre (« Qui est
  Mina, et qu'est-ce qui rend ce héros unique ? »), « notre héros » tant qu'il n'a pas
  de nom ; en projection, les mêmes onglets, cliquables, sans « + Un autre héros ».
  Construit le 18 octobre 2026 (reprise du lot 7 de l'étape 8). **Retouché le même jour à
  sa demande :** la question d'un onglet tient sur une ligne, « Qui est Mina ? », et les
  relances nomment le héros sans pronom ; la projection passe en plein écran, et la carte du
  héros s'y ouvre pour que la classe décrive son apparence et choisisse son portrait ; un
  héros se supprime aussi par une poubelle à côté de sa carte ; un personnage qui devient
  héros, ou ne l'est plus, ouvre l'onglet où il va.
- **F10-AC46 — Un onglet par héros :** étant donné Lou, héros, avec une idée, lorsque
  l'adulte ajoute « Mina » par « + Un autre héros », alors l'onglet de Mina s'ouvre :
  « Qui est Mina ? », les relances à son prénom, sans « Un seul héros, ou plusieurs ? »,
  aucune idée de Lou ; l'idée qu'il y note et le texte
  qu'il y retient sont ceux de Mina, et les aides de l'onglet ne lisent qu'eux, les
  autres héros partant comme cartes ; la bulle « i » des onglets dit « 2 héros : le
  lecteur choisit le sien au début du livre ».
- **F10-AC47 — Le héros sans carte :** étant donné un projet qui a un texte retenu
  commun et une idée dans l'étape Personnages, sans carte de héros, lorsque l'adulte
  écrit dans « Nous retenons » de l'onglet « Le héros », alors une carte « Le héros »
  se crée, reçoit le texte et l'idée, et « Donner un nom au héros » ouvre sa carte.

**Construit au lot 8 de l'étape 8 (18 octobre 2026) — images créées :** écrans dans
le [design](design.md), précisions confirmées par le porteur le même jour, listées dans le
[plan](plan.md#étape-8--aides-ia). Pris en construisant, après la critique : « Ce que montre l'image » est un seul champ,
l'idée de l'élève ou de l'adulte, que « ✦ Proposer la description » remplace par une
description modifiable, l'idée restant gardée (« Revenir à l'idée de départ ») ; le prompt
part de la description, sinon de l'idée ; l'image gardée se pose en « Pleine page » au
cadrage pleine page, en pleine largeur sinon, avec l'idée pour texte lu à voix haute. Les
badges d'office sont les personnages et objets nommés dans le texte ou l'idée, l'article
du nom ne comptant pas (« sa lanterne de cuivre » nomme « la lanterne de cuivre ») ; un
héros absent des images n'a jamais de badge, et la ligne qui le rappelle le nomme. Au plus
quatre images de référence par image ; une image de scène normale avec un portrait coûte
environ 2,4 centimes de dollar (un essai réel, 12 s, portrait tenu). L'idée de l'élève
s'écrit sur une scène qu'il peut écrire, avec les droits du texte. L'image de repérage se
crée sans modèle de texte, d'après le résumé (d'un chapitre, ceux des chapitres d'une
partie, l'univers et l'enjeu pour le projet) : un lieu et son ambiance, sans personnage au
premier plan ; sans résumé, elle ne se crée pas et le bouton le dit. L'image d'office d'une
partie se fait d'après le résumé de son premier chapitre, une par partie ; une image
choisie entre-temps n'est pas remplacée.

- **F10-AC48 — Image de repérage d'après le résumé :** étant donné « La lisière » et son
  résumé, « Images par création » sur deux, lorsque l'adulte demande « ✦ Créer une image
  d'après le résumé » dans « Choisir une image », alors deux images sont proposées, dans le
  style du projet, rien n'étant posé ; celle qu'il garde devient l'image du chapitre, parmi
  les images du projet, l'autre n'est pas conservée. Sans résumé, le bouton est éteint et dit
  « Écrivez d'abord le résumé du chapitre. ».
- **F10-AC49 — Image d'une scène :** étant donné une scène où « le passeur » (Maël) lève
  « sa lanterne de cuivre », Lou héros absent des images, lorsque l'adulte ouvre « Créer une
  image », alors Maël et la lanterne ont leur badge, Lou n'en a pas et la ligne le dit ; « + »
  ajoute un autre personnage ou objet ; au cadrage pleine page, « Créer l'image » demande une
  image haute, avec les portraits des badges en référence et leurs fiches mot pour mot ; celle
  qu'il garde se pose dans la scène en « Pleine page ».
- **F10-AC50 — Image créée à l'ajout :** étant donné le réglage allumé, lorsque l'adulte
  ajoute un chapitre (ou une partie) proposé par l'IA, alors une seule image d'après son
  résumé lui est créée, quel que soit « Images par création », avec un signe d'attente sur la
  carte ; la mention « ✦ Image créée à l'ajout » le dit, et son interrupteur éteint le
  réglage sur place ;
  une image choisie entre-temps n'est pas remplacée.
- **F10-AC51 — Réglage éteint :** étant donné « Créer l'image des parties et chapitres ajoutés
  par l'IA » éteint, ou les aides éteintes, lorsque l'adulte ajoute un chapitre proposé, alors
  aucune image n'est créée et la mention ne s'affiche pas ; un ajout à la main n'en crée jamais.
- **F10-AC52 — Prompt de couverture :** étant donné « le bac sur le lac au lever du jour »
  écrit dans « Le prompt de l'image de face » (« La couverture, chez l'imprimeur »), lorsque
  l'adulte demande « ✦ Proposer la description » puis « Copier le prompt », alors le
  presse-papiers reçoit un prompt de couverture au format A5, sans texte, de la place pour le
  titre, le style et la règle du héros absent ; aucune image n'est créée. Révisé le 26 octobre
  2026 (F11.4, « Couverture faite sur le site », F11-AC112) : le prompt copié demande aussi
  d'écrire mot pour mot les textes cochés, le titre au départ, au format A5 avec ses fonds
  perdus ; sans texte coché, il garde la place du titre.

**Construit au lot 7 de l'étape 8 (18 octobre 2026) — personnages et objets :**
écrans dans le [design](design.md), précisions à confirmer dans le
[plan](plan.md#étape-8--aides-ia). Prise en construisant, après la critique : un
portrait ou une image de référence ne se crée qu'avec une fiche visuelle écrite
(« Écrivez d'abord la fiche visuelle, ou faites-la préciser. »), pour ne pas payer
une image faite d'après trois mots que la fiche contredirait ensuite. Le modèle
d'image est GPT Image 2.5 Flare (OpenAI), « normale » sa qualité *medium*,
« haute » sa qualité *high* ; un portrait normal coûte environ 1,1 centime de
dollar et se crée en une dizaine de secondes (un essai réel), une image haute
environ quatre fois plus.

- **F10-AC38 — Repérer sans rien créer :** étant donné « Nous retenons » qui
  nomme Lou, Maël et Brindille, et une carte « Maël le passeur » dont un autre nom
  est « Maël », lorsque l'adulte demande « Repérer les personnages », alors Lou et
  Brindille lui sont proposés, cochés, Lou marqué héros, sans aucune carte créée ;
  s'il décoche Brindille et ajoute, seule la carte de Lou s'ajoute, et « Annuler »
  la retire.
- **F10-AC39 — Plusieurs héros :** étant donné Lou et Mina tous deux marqués héros,
  lorsque l'adulte ouvre l'étape Personnages, alors la liste dit « 2 héros : le
  lecteur choisit le sien au début du livre. » ; les aides qui reçoivent la
  Préparation (consigne, idées de choix, écriture, Préparation, plan) reçoivent les
  deux héros, leur description et le choix du lecteur.
- **F10-AC40 — Fiche visuelle proposée :** étant donné la carte de Lou décrite en
  quelques mots, lorsque l'adulte demande « Préciser pour les images », alors une
  fiche proposée, modifiable, s'affiche sans rien changer à la carte ; « Utiliser
  ce texte » la met dans la fiche visuelle, avec « Annuler ».
- **F10-AC41 — Portrait de référence :** étant donné « Images par création » sur
  deux et la fiche de Lou écrite, lorsque l'adulte demande « Créer son portrait »,
  alors deux images sont créées, comptées deux dans le plafond du jour ; la première
  devient le portrait de la carte à son arrivée, parmi les images du projet, même
  panneau refermé, et se télécharge sous « Portrait de Lou.jpg » ; la seconde attend
  dans le panneau, se met à la place ou se laisse, et n'est pas conservée une fois
  laissée (révisé le 19 octobre 2026).
- **F10-AC42 — Objet de l'histoire :** étant donné « la lanterne de cuivre »,
  lorsque l'adulte ouvre l'objet, alors son panneau porte son nom, sa description,
  sa fiche visuelle et son image de référence, créée et posée comme un portrait.
- **F10-AC43 — `/personnage` :** étant donné Maël, autre nom « le passeur »,
  lorsque l'adulte ou un élève tape « /personnage » dans une scène, alors la liste
  propose « Maël » et, en retrait, « le passeur » ; le nom retenu s'écrit comme du
  texte ordinaire. Le poste d'un élève ne reçoit que les noms, ni description, ni
  fiche, ni portrait.
- **F10-AC44 — Noms propres :** étant donné les cartes de Lou (« le garçon ») et de
  Maël (« le passeur ») et l'objet « la clé d'argent », lorsque l'adulte demande une
  correction, alors ces noms partent comme noms propres, que la correction ne
  touche pas.
- **F10-AC45 — Options du projet :** étant donné un nouveau projet, lorsque
  l'adulte ouvre ses réglages, alors le style est « Illustration 2D lumineuse » et
  « Héros absent des images » est allumé ; « Autre » se décrit en quelques mots,
  repris par toutes les images créées.

**Décidé le 17 octobre 2026 (recommandation acceptée) :** `/personnage`
propose la liste des personnages de l'histoire et insère le nom retenu en
texte ordinaire, comme `/objet` (F04.2), ce qui aide la recherche des badges.

**Idée du porteur du 17 octobre 2026, avis donné, laissée de côté — personnages
et objets liés dans le texte :** `/personnage`, comme `/objet`, poserait dans
le texte un élément lié au personnage ou à l'objet, au texte modifiable
(« ta fourchette », « ton ami »), pour que l'image sache qui est concerné.
Avis : bonne intuition, mauvais rapport coût sur gain aujourd'hui. Le gain se
limite aux cas où le texte ne nomme pas le personnage, que l'adulte couvre en
un clic sur « + » ; le coût est un élément en ligne modifiable dans l'éditeur,
la part la plus fragile de Slate, qui toucherait la correction par l'IA (la
réécriture devrait conserver ces éléments), le collage, la recherche, les
versions, la composition et le lecteur, et reviendrait sur F04.2, où le texte
ordinaire et ses conséquences ont été acceptés. Recommandé : `/personnage`
insère le nom en texte ordinaire, comme `/objet`, ce qui suffit à la
recherche des badges ; l'élément lié se reprend avec « objet suivi dans le
texte », déjà différé, le jour où l'application voudra savoir où un objet
s'obtient et sert.

**Approfondissement différé à la demande du porteur :** traitement des
personnages récurrents autres que le héros (exclusion, courte description
visuelle fixée dans la préparation de F02 ou tolérance aux écarts).
- Droits de l'élève sur l'idée d'illustration : scènes concernées, place de
  cette idée dans la soumission de F07.1 et possibilité de la saisir sur la
  fiche papier de F07.4.

## F11 — Composition et préparation du livre

### F11.1 — Distinguer travail élève terminé et scène prête pour le livre

**Besoin confirmé :** l'enseignant doit pouvoir distinguer et filtrer les
scènes dont le travail élève est validé et celles dont l'ensemble est prêt
pour le livre. Une scène peut avoir terminé le parcours de rédaction tout
en nécessitant des finitions sur le texte, les illustrations, les choix ou
la présentation.

La validation du travail élève relève de F07.1 et interdit sa reprise autonome.
Elle ne constitue pas à elle seule une approbation de tous les éléments de
la scène pour l'impression. Les images restent facultatives selon le brief ;
les choix n'existent que dans les récits à choix. La préparation ne doit pas
imposer des éléments qui ne sont pas prévus pour la scène ou le mode utilisé.

**Décision confirmée — maintien du statut après retouche :** lorsque
l'enseignant modifie une scène déjà déclarée prête pour le livre, elle conserve
ce statut. Une retouche du texte, d'une illustration, des choix ou de la
présentation n'impose pas de nouvelle approbation locale et ne retire pas la
validation du travail élève. Elle ne rouvre pas non plus son droit d'écriture.
La réouverture explicite du travail élève suit le nouveau cycle de reprise
défini en F07.1.

**Décision confirmée le 30 septembre 2026 — réouverture et changement global :**
la réouverture du travail élève retire le repère « prête pour le livre » : les
élèves vont réécrire la scène, qui redevient à finir après sa nouvelle
validation. Le PDF définitif est donc bloqué jusqu'à une nouvelle déclaration.
À l'inverse, un changement global de présentation (police, format, impression
des titres de partie) ne retire ce repère d'aucune scène ; son effet se vérifie
en relisant le PDF du livre.

**Justification :** l'enseignant vérifie ses retouches au moment de les faire.
Le statut exprime son appréciation de la préparation de la scène ; il ne
garantit pas automatiquement la cohérence du livre après toute modification.
Les conditions d'export du livre assemblé restent distinctes, selon F11.2.

**Décision confirmée — scènes écrites directement par l'adulte :** en mode
personnel, l'auteur rédige, assure les finitions et conserve le repère
« prête pour le livre », sans soumission à soi-même, demande de reprise ni
validation de travail élève. Ce parcours s'applique aussi à une scène
entièrement rédigée par l'enseignant dans un projet de classe, sans travail
élève à approuver. Corriger un texte soumis par un élève ne fait pas
disparaître le circuit de F07. Les deux usages du PDF restent ceux de F11.2.

**Décision confirmée le 3 octobre 2026 — où déclarer une scène prête :** le
geste se trouve dans la scène elle-même, donc aussi lorsqu'elle est ouverte
à côté de l'aperçu du livre : l'adulte vient de la lire et de la corriger.
Le Suivi donne la vue d'ensemble et le filtre des scènes à finir, vers
lequel renvoie le temps « Relire » de
[F11.6](#f116--trois-temps-pour-préparer-le-livre). Le porteur l'envisageait
d'abord dans le seul Suivi.

**Décisions confirmées le 4 octobre 2026, après la critique de la page de
scène :**

- **Libellés des deux jalons :** « Validé » et « Prête », seuls noms à
  l'écran, les mêmes dans la scène, le Suivi, les scènes voisines et le
  Livre. « Travail élève validé — finitions en cours » et « Prête pour le
  livre », proposés d'abord, ne sont pas retenus comme libellés d'état :
  trop longs, et la page disait une chose et le Suivi une autre. « Texte
  validé », envisagé par le porteur, est écarté : entre les deux jalons,
  c'est justement le texte que l'adulte retouche encore. La différence se
  dit là où l'on choisit l'état.
- **Forme du geste :** « Prête » est l'un des états que l'adulte choisit
  depuis la commande d'état de la scène
  ([F07.1](#f071--du-travail-préparatoire-au-travail-élève-validé)), la même
  dans la page de scène et dans la scène ouverte à côté de l'aperçu, dont le
  bouton « Déclarer prête » est remplacé. Idée du porteur : l'état se
  change là où il se lit, sur son tampon. Deux boutons de libellés
  différents faisaient jusque-là la même chose selon l'entrée.
- **« Prête » se retire :** l'adulte peut revenir de « Prête » à
  « Validé », ou à tout autre état, sans rouvrir pour autant le travail de
  l'élève. Le PDF définitif est alors bloqué jusqu'à une nouvelle
  déclaration, comme après une réouverture.
- **Scène sans élève, en projet de classe :** trois états, « En cours »,
  « Validé » et « Prête ». « Validé » y dit que le texte est terminé alors
  qu'il reste à finir la scène, par exemple son image : l'enseignant peut
  avoir écrit le texte lui-même sans avoir terminé l'illustration. Cela
  complète le parcours adulte ci-dessus, qui ne connaissait que le repère
  « prête ». L'enseignant peut aussi s'attribuer une scène :
  [F06.3](#f063--prise-en-charge-et-signalement-du-travail). Le mode
  personnel garde ses deux états, « En cours » et « Prête » (confirmé le
  4 octobre 2026). Décidé le 13 octobre 2026, avant l'étape 4 du plan :
  « Validé » n'y existe pas dans cette livraison. Il dit qu'un enseignant a
  accepté le travail d'un élève, et l'auteur seul n'a personne à valider ;
  une scène dont le texte est fini et l'image à faire y reste « En cours ».
  Alternative écartée : trois états, comme la scène sans élève d'un projet
  de classe, soit un jalon de plus et une seule règle pour toute scène
  écrite par l'adulte ; l'ajouter plus tard ne changerait pas le schéma.

La distinction et le filtrage des deux jalons restent acquis ; cela n'impose
pas deux circuits indépendants de validation ni une organisation technique
particulière.

**Critères d'acceptation sur les éléments confirmés :**

- **F11-AC01 — Finitions encore à faire :** étant donné une scène A dont le
  travail élève est validé mais dont l'enseignant doit encore préparer
  l'illustration prévue, et une scène B entièrement préparée, lorsqu'il
  consulte l'avancement, alors il peut distinguer A de B et retrouver les
  scènes dont le travail élève est terminé mais les finitions restent à faire.
  L'absence de finitions terminées sur A ne rend pas à l'élève son droit de
  retirer seul la soumission.
- **F11-AC02 — Retouche sans changement de statut :** étant donné une scène
  dont le travail élève est validé et qui est déclarée prête pour le livre,
  lorsque l'enseignant modifie puis enregistre son texte ou sa présentation,
  alors elle reste déclarée prête et l'élève ne peut toujours pas la reprendre
  seul. Aucune nouvelle approbation locale n'est exigée par cette retouche.
- **F11-AC24 — Réouverture d'une scène prête :** étant donné une scène
  déclarée prête dont le travail élève était validé, lorsque l'enseignant
  rouvre ce travail, alors la scène n'est plus déclarée prête et le PDF
  définitif est bloqué jusqu'à sa nouvelle déclaration.
- **F11-AC25 — Changement global sans perte du repère :** étant donné des
  scènes déclarées prêtes, lorsque l'adulte change la police du livre, alors
  elles restent déclarées prêtes.
- **F11-AC13 — Préparation personnelle sans soumission :** étant donné une
  scène rédigée par l'auteur adulte en mode personnel, lorsqu'il en termine
  les finitions, alors il peut la déclarer prête pour le livre sans passer
  par une soumission ou une validation de travail élève.
- **F11-AC14 — Scène de liaison rédigée par l'enseignant :** étant donné un
  projet de classe comportant des contributions d'élèves et une scène de
  liaison entièrement écrite par l'enseignant, lorsqu'il prépare le livre,
  alors cette scène suit le parcours adulte sans attribution ni soumission
  élève fictive. Les contributions d'élèves conservent leur propre circuit
  de validation, y compris si l'enseignant en a corrigé le texte.
- **F11-AC93 — Retirer « Prête » :** étant donné S014 déclarée prête par
  erreur, lorsque l'enseignant choisit l'état « Validé », alors la scène
  n'est plus prête, elle compte de nouveau parmi les scènes à finir, et
  Inès ne peut toujours pas la reprendre seule.
- **F11-AC94 — Texte fini, image à faire :** étant donné S060, écrite par
  l'enseignant dans un chapitre non attribué, dont l'illustration reste à
  faire, lorsqu'il ouvre la commande d'état, alors « En cours », « Validé »
  et « Prête » lui sont proposés, sans « À valider » ni « À reprendre » ;
  lorsqu'il choisit « Validé », alors la scène reste à finir pour le livre.
- **F11-AC95 — Un seul geste, deux endroits :** étant donné S060 ouverte à
  côté de l'aperçu du livre, lorsque l'adulte veut la déclarer prête, alors
  il le fait par la même commande d'état que dans la page de la scène.
- **F11-AC99 — Deux états en mode personnel :** étant donné S004 d'un
  projet personnel, dont le texte est fini et l'image à faire, lorsque
  l'auteur ouvre la commande d'état, alors « En cours » et « Prête » lui
  sont proposés, sans « Validé », « À valider » ni « À reprendre ».

**Limite à conserver :** une approbation locale de scène ne garantit pas à
elle seule la pagination, les renvois et le résultat visuel du livre assemblé.
La prévisualisation et les vérifications du PDF complet restent à spécifier.

**Questions ouvertes :**

- Libellés et commande de passage à « prête » : décidés le 4 octobre 2026,
  ci-dessus. Le bouton V0 « Valider tel quel », dont la conception était
  différée, n'est pas repris ; le choix direct de l'état permet de passer
  d'un geste de « À valider » à « Prête ».
- « Validé » pour une scène écrite par l'auteur en mode personnel : décidé
  le 13 octobre 2026, ci-dessus ; le mode personnel a deux états.
- La déclaration « prête » reste une appréciation de l'adulte ; le texte vide
  et les images manquantes sont contrôlés pour le livre entier (F09.2, F10).
  Depuis le 4 octobre 2026, la déclaration rappelle les défauts d'écriture
  de la scène (ni choix ni fin, choix sans destination), sans l'empêcher :
  voir [F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif).
  Confirmé le 4 octobre 2026 : le rappel s'affiche sur place, sans fenêtre,
  avec « Déclarer prête » et « Pas maintenant », dans la page de la scène
  comme à côté de l'aperçu.
- Choisir « Prête » juste après avoir validé ne doit pas se faire par
  mégarde : un second clic immédiat au même endroit est ignoré (confirmé le
  4 octobre 2026).
- Conservation du texte au moment où le travail élève a été validé, en plus
  des remises déjà conservées, avant les nouvelles finitions de l'enseignant.
- Passage ultérieur d'une scène écrite par l'adulte à un travail demandé aux
  élèves, si ce besoin se présente ; le parcours sans travail élève est acquis.

### F11.2 — PDF de travail et PDF définitif

**Objectif :** permettre une relecture sur papier avant la fin du projet, puis
un export destiné à l'impression du livre terminé.

**Décisions confirmées :**

- Un PDF de travail reste possible alors que des scènes ne sont pas encore
  déclarées prêtes pour le livre. Leur avancement ne suffit pas à bloquer cet export.
- Un export annoncé comme définitif exige que toutes les scènes utilisées
  dans le livre soient déclarées prêtes et que les vérifications globales
  requises soient satisfaites. Ces vérifications sont arrêtées le
  15 octobre 2026 (« Une seule règle pour le PDF définitif et le partage »,
  plus bas).
- Une scène non utilisée dans le livre ne bloque pas l'export définitif du
  seul fait qu'elle n'est pas prête.
- **Ajout du 3 octobre 2026 :** le PDF définitif se demande depuis l'étape
  « Imprimer et partager », ouverte lorsque l'adulte a déclaré « La mise en
  page me convient » selon
  [F11.6](#f116--trois-temps-pour-préparer-le-livre). Cette déclaration
  s'ajoute donc aux conditions ci-dessus.
- Toutes les scènes sont incluses dans le livre par défaut. L'adulte peut
  explicitement en exclure une : l'enseignant en mode classe, l'auteur en
  mode personnel. Cette scène reste conservée dans le projet avec son travail.
- Une scène inaccessible par les choix est signalée ; elle n'est jamais
  exclue automatiquement. L'absence de raccord ne suffit pas à conclure
  que l'adulte souhaite écarter ce passage.

**Décision confirmée le 30 septembre 2026 — marques du PDF de travail :**
le PDF de travail se distingue visiblement du PDF définitif. Il porte la
mention « Version de travail », imprime à côté de chaque numéro de passage la
référence stable de la scène (par exemple S042) et signale à leur place les
problèmes des contrôles de [F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif),
récapitulés sur une première page. Les annotations faites sur papier restent
ainsi retrouvables même si les numéros changent au réexport, et ce document
ne peut pas tenir lieu de livre définitif. Le PDF définitif ne porte aucune
de ces marques. Cette règle vaut pour les quatre combinaisons de modes ; en
récit classique, la référence stable accompagne le début de chaque scène.

**Décisions confirmées le 30 septembre 2026 — export et suite du PDF définitif :**

- **Instantané :** un export porte sur l'état du contenu au moment de la
  demande. Ses contrôles et son rendu utilisent ce même état ; une modification
  faite pendant le calcul n'y figure pas. La date de cet état est indiquée.
- **Fichier inchangé :** un PDF définitif produit ne change plus. Le contenu du
  projet reste modifiable ; l'export ne verrouille ni les scènes ni leur statut.
- **Écart signalé :** après une modification du contenu inclus, l'application
  indique que le livre a changé depuis le dernier PDF définitif, avec sa date.
  Un nouveau PDF définitif reste possible dès que ses conditions sont satisfaites.

**Décision confirmée le 30 septembre 2026 — aperçu du livre et corrections :**
l'application présente à l'écran un aperçu du livre composé, avec les mêmes
marques que le PDF de travail. L'adulte peut y cliquer sur un passage pour
modifier sa scène. La modification s'applique à la scène elle-même, sans
seconde copie, puis l'aperçu est recalculé. Elle est une retouche au sens de
F11.1 : elle ne retire pas le repère « prête pour le livre » ; si la scène
est en cours de reprise par un élève, les règles de F07 et F08 s'appliquent
comme dans la scène.

**Décision révisée le 3 octobre 2026 — éditeur de la scène depuis l'aperçu :**
la décision du 30 septembre limitait cette modification au texte et aux
libellés, les images et les destinations se modifiant depuis la scène ou le
graphe. À la demande du porteur, le clic sur un passage ouvre désormais
l'éditeur complet de la scène à côté de l'aperçu, pour améliorer la mise en
page en voyant le livre et pas seulement corriger des coquilles.

- **Même éditeur :** l'adulte y fait tout ce que permet l'éditeur de la page
  de scène : texte, images en bloc et en ligne, largeur d'une image, phrases
  de choix et leurs destinations, actions de jeu. Une image en bloc y monte
  ou descend d'un bloc par deux commandes, disponibles aussi dans la page de
  scène ; elle ne quitte pas sa scène.
- **Hors de cet éditeur :** la consigne, les remises et la relecture restent
  dans la page de scène, ouverte par un lien ; créer, supprimer, exclure une
  scène ou la déplacer dans le plan se fait depuis le plan ou le graphe.
- **Enregistrement habituel :** les modifications sont enregistrées comme
  dans la page de scène, selon F08, sans mode brouillon à valider. L'aperçu
  se recalcule après une pause dans la saisie, non à chaque frappe.
- **Retour en arrière :** « Annuler » revient pas à pas ; « Tout annuler »
  rétablit la scène telle qu'elle était à l'ouverture de l'éditeur.
- **Conséquence acceptée :** un essai est dans la scène dès sa saisie ; un
  élève qui l'ouvre le voit, et un PDF demandé à ce moment le contient.
- **Alternative écartée :** un brouillon enregistré seulement sur validation,
  demandé d'abord par le porteur. Il aurait créé un second mode de sauvegarde
  à côté de F08, avec ses propres incidents à traiter.

Le délai de l'aperçu après une modification et sa présentation à côté de
l'éditeur restent à éprouver ; les commandes de composition d'un passage sont
en [F11.3](#f113--présentation-commune-du-livre).

Sur papier, la référence stable imprimée permet d'ouvrir directement la scène
par la recherche. La modification du fichier PDF lui-même et l'import de ses
annotations ne sont pas retenus pour la première livraison : une correction
faite dans le fichier ne reviendrait pas dans la scène et serait perdue au
réexport. La fidélité entre l'aperçu et le PDF est éprouvée le 3 octobre
2026 : elle n'est tenue sur tout navigateur que si l'aperçu est calculé côté
serveur, ce qui est retenu le même jour ; voir
[l'architecture](architecture.md#résultats-du-prototype-pdf-3-octobre-2026).

**Décision confirmée le 15 octobre 2026 — une seule règle pour le PDF
définitif et le partage :** arbitré à l'entretien de l'étape 6 du
[plan](plan.md#étape-6--composer-et-imprimer-le-livre), pour accorder
F11.2, F11.6 et F12.1, qui ne le disaient pas de la même façon. Une seule
règle de l'application calcule ces conditions.

- **Conditions de contenu, communes au PDF définitif et au partage :**
  toutes les scènes incluses sont déclarées prêtes, et aucun point bloquant
  ne reste — ceux du tableau de
  [F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif), dont l'image
  manquante ou illisible de [F10](#f10--illustrations) et le numéro fixé
  devenu impossible.
- **Avertissements :** acceptés ou non, ils ne bloquent jamais ; ils sont
  rappelés à la demande du PDF définitif et du partage. Un avertissement
  apparu après l'ouverture de « Mettre en page » retire sa coche à
  « Relire » sans rien bloquer, ce qui tranche l'écart laissé ouvert en
  [F11.6](#f116--trois-temps-pour-préparer-le-livre).
- **En plus, pour le PDF définitif :** l'étape « Mettre en page » porte sa
  coche, c'est-à-dire que « La mise en page me convient » est déclarée et
  qu'aucun doute sur l'ordre des passages n'attend de réponse. Le PDF
  définitif est la mise en page : il ne s'imprime pas sur un ordre que
  l'adulte n'a pas confirmé.
- **En plus, pour le partage :** seulement que l'étape « Imprimer et
  partager » ait été ouverte, une fois. La lecture en ligne ne dépend pas
  des pages ; l'instantané garde ses numéros (F12.1).
- **Déclarations des deux premières étapes :** elles ne sont pas
  revérifiées à la demande ; une scène rouverte est déjà couverte par la
  condition « prêtes ».
- **Alternative écartée :** exiger les quatre étapes cochées, plus simple à
  dire, mais un avertissement tardif aurait alors bloqué le PDF, contre
  F09.2.

- **F11-AC99 — Doute en attente :** étant donné « Imprimer et partager »
  ouverte et un doute sur l'ordre des passages né d'un allongement de S028,
  lorsque l'adulte demande le PDF définitif, alors il est refusé, le motif
  mène à la section « Ordre des passages » ; lorsqu'il demande le partage,
  alors il est possible ; lorsqu'il répond « Garder cet ordre », alors le
  PDF définitif redevient possible.
- **F11-AC100 — Avertissement tardif :** étant donné « Mettre en page »
  cochée, lorsqu'une image peu définie est posée dans S014, alors
  « Relire » perd sa coche et présente l'image à « À confirmer », et le PDF
  définitif reste possible, l'avertissement étant rappelé à sa demande.

**Décision confirmée le 15 octobre 2026 — PDF conservés :** tous les PDF
définitifs d'un projet sont conservés ; l'étape « Imprimer et partager » les
liste avec leur date et leur taille, le plus récent en tête, et dit la place
qu'ils occupent. L'adulte supprime à la main un PDF définitif dont il n'a
plus besoin, après confirmation ; rien ne s'efface seul, selon la règle du
8 octobre 2026 du [plan](plan.md#avant-de-saisir-des-prénoms-délèves-réels).
Seul le dernier PDF de travail est gardé, remplacé par le suivant. La
règle générale de conservation est écrite en F14 le 20 octobre 2026 : rien
d'autre ne s'efface seul qu'un compte inactif depuis cinq ans.
Alternative écartée : garder automatiquement les trois derniers PDF
définitifs, contraire à cette règle.

- **F11-AC101 — PDF définitifs successifs :** étant donné un PDF définitif
  du 18 juin, lorsque l'adulte en crée un le 20 juin, alors les deux sont
  listés, celui du 20 en tête, chacun avec sa date et sa taille ; lorsqu'il
  supprime celui du 18 et confirme, alors seul celui du 20 reste ; lorsqu'il
  crée deux PDF de travail de suite, alors seul le second est gardé.

**Décision confirmée le 30 septembre 2026 — une seule composition :**
l'aperçu du livre, le PDF de travail et le PDF définitif présentent la même
composition : même ordre, mêmes numéros, même mise en page. Le PDF de travail
est l'aperçu mis en fichier ; le PDF définitif est le même livre sans marques,
obtenu seulement lorsque ses conditions sont satisfaites. Les références
stables et les signalements s'impriment dans les marges ou à côté des numéros,
sans modifier les coupures de lignes ni de pages ; la page récapitulative des
problèmes est ajoutée avant le livre, hors pagination.

**Décision confirmée le 3 octobre 2026 — récapitulatif en nombre pair de
pages :** la page récapitulative occupe toujours un nombre pair de pages, la
dernière restant blanche au besoin. Imprimé en recto verso, le PDF de travail
garde ainsi les mêmes pages de gauche et de droite que le livre. Ses pages ne
portent pas de numéro ; celles du livre gardent le leur, selon
[F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture).

**Décisions confirmées le 3 octobre 2026 — gravité des problèmes de mise en
page :** la question laissée ouverte le 30 septembre est tranchée dans le
tableau de [F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif).

- **Numéro fixé devenu impossible :** il bloque le PDF définitif et le
  partage, qu'il vienne d'une liaison cachée ou de l'adulte. L'adulte lève le
  blocage en libérant ou en changeant le numéro ; c'est le seul ajustement
  qui puisse encore ne pas s'appliquer au sens de F11-AC11, avec la largeur
  d'image réglée de [F10](#f10--illustrations), indiquée en « à savoir ».
- **Contenu qui dépasse des marges :** par exemple un mot insécable très long
  ou un titre trop long sur la page de titre. Il avertit sans bloquer, en
  désignant la page, et il est rappelé à la demande du PDF définitif. Un
  blocage sans contournement, déclenché par une détection qui peut se
  tromper, laisserait l'adulte sans livre.
- **Sans signalement :** un groupe de choix plus haut qu'une page, une
  feuille d'aventure de plusieurs pages et une page peu remplie ne sont pas
  des problèmes.

**Décision confirmée le 3 octobre 2026 — parcourir les problèmes :** idée du
porteur. Depuis l'aperçu, l'adulte passe d'un problème au suivant, comme pour
les pages peu remplies de F11.3 ; l'aperçu se place sur le passage concerné
et l'éditeur de la scène s'ouvre à côté. Ce qui se corrige dans la scène se
corrige là. Pour le reste — scène à réintégrer, fin à marquer, numéro à
libérer, raccord dans le graphe — le problème propose son action explicite
ou renvoie à la page de la scène. Rien n'est corrigé automatiquement.

**Décision confirmée le 3 octobre 2026 — suivre un renvoi :** demande du
porteur. Dans l'aperçu, un clic sur un renvoi ou sur la marque d'une énigme
place le livre sur le passage de destination et ouvre sa scène à côté ;
l'adulte revient ensuite au passage d'où il vient, étape par étape. Le
renvoi reste un texte en ligne : la composition ne change pas. Cette
commande vaut à toutes les étapes de
[F11.6](#f116--trois-temps-pour-préparer-le-livre) ; une première maquette
la limitait à « Vérifier les chemins ».

- **F11-AC83 — Renvoi suivi depuis la relecture :** étant donné le passage 1
  dont un choix mène au n° 6, lorsque l'adulte, au temps « Relire », clique
  sur « rends-toi au 6 » dans l'aperçu, alors l'aperçu se place sur le
  passage 6, sa scène s'ouvre à côté et « Revenir au n° 1 » lui est proposé.

**Justification du périmètre :** distinguer une idée volontairement laissée
de côté d'une scène dont le raccord a été oublié. L'inclusion par défaut et
l'exclusion explicite s'appliquent aussi au récit classique ; seuls les
contrôles des chemins par les choix sont propres au récit à choix.

**Parcours nominal acquis :** l'enseignant peut obtenir un PDF de travail pour
relire le livre pendant sa préparation. Il termine les scènes retenues,
vérifie l'ensemble et demande le PDF définitif lorsque les conditions sont
satisfaites. La distinction entre ces usages ne fixe pas le nombre de boutons
ou d'écrans et n'interdit pas les retouches et réexports prévus dans le brief.

**Critères d'acceptation sur les éléments confirmés :**

- **F11-AC03 — Relecture avant la fin des finitions :** étant donné un livre
  exportable contenant une scène dont les finitions restent à faire, lorsque
  l'enseignant demande un PDF de travail, alors cet état de préparation ne
  bloque pas l'obtention du PDF.
- **F11-AC04 — Scène utilisée encore à préparer :** étant donné un livre
  contenant une scène non déclarée prête, lorsque l'enseignant demande un
  export définitif, alors les conditions de cet export ne sont pas satisfaites,
  même si les autres scènes sont prêtes ; le PDF de travail reste possible.
- **F11-AC05 — Scène non utilisée :** étant donné un livre dont toutes les
  scènes utilisées sont prêtes et dont les vérifications globales requises sont
  satisfaites, et une scène non utilisée encore en cours d'écriture, lorsque
  l'enseignant demande un PDF définitif, alors cette scène non utilisée ne le
  bloque pas. Ce critère ne dispense pas de vérifier les destinations des choix.
- **F11-AC06 — Inclusion par défaut :** étant donné une nouvelle scène d'un
  récit à choix qui n'a pas été explicitement exclue, lorsqu'on consulte le contenu prévu pour
  le livre, alors elle y figure, même si aucun choix ne permet encore de
  l'atteindre. Cette inaccessibilité est signalée sans la retirer du livre.
- **F11-AC07 — Exclusion sans perte du travail :** étant donné une scène
  contenant un texte, lorsque l'adulte l'exclut du livre, alors elle est
  absente du PDF demandé, mais la scène et son texte restent dans le projet.
  L'effet des choix qui y mènent relève des contrôles de F09.2.
- **F11-AC26 — Modification pendant l'export :** étant donné un PDF définitif
  demandé à 10 h 00, lorsqu'une scène est modifiée à 10 h 01 avant la fin du
  calcul, alors le fichier reflète l'état de 10 h 00 et l'application signale
  que le livre a changé depuis ce PDF.
- **F11-AC27 — Coquille corrigée depuis l'aperçu :** étant donné une scène
  déclarée prête contenant « la brume s'épaissi », lorsque l'enseignant corrige
  ce mot depuis l'aperçu du livre, alors le texte de la scène est corrigé, le
  prochain PDF contient la correction et la scène reste déclarée prête.
- **F11-AC46 — Image descendue depuis l'aperçu :** étant donné S001 ouverte
  depuis l'aperçu, dont une image laisse 78 mm de blanc au bas de la page 6,
  lorsque l'adulte la descend d'un bloc, alors l'image suit le paragraphe
  suivant dans la scène, dans l'éditeur de la page de scène comme dans le
  lecteur en ligne après un nouveau partage, et l'aperçu recalculé montre la
  nouvelle disposition.
- **F11-AC47 — Tout annuler :** étant donné cette scène où l'adulte a ensuite
  réduit l'image et récrit une phrase, lorsqu'il choisit « Tout annuler »,
  alors la scène retrouve le texte, la place et la largeur d'image qu'elle
  avait à l'ouverture de l'éditeur, et l'aperçu revient à la page d'origine.
- **F11-AC30 — Mise en page identique :** étant donné un passage qui commence
  en haut de la page 37 dans l'aperçu, lorsque l'adulte exporte le PDF définitif
  sans modifier le contenu, alors ce passage commence aussi en haut de la page 37.
- **F11-AC15 — PDF de travail identifiable :** étant donné un livre dont
  toutes les conditions du PDF définitif sont satisfaites, lorsque l'enseignant
  demande un PDF de travail, alors ce fichier porte la mention « Version de
  travail » et les références stables des scènes ; le PDF définitif demandé
  ensuite n'en porte aucune.
- **F11-AC56 — Numéro fixé par l'adulte devenu impossible :** étant donné un
  passage fixé au n° 40 par l'adulte et un livre ramené à 39 passages,
  lorsque l'adulte demande le PDF définitif ou le partage, alors ils sont
  refusés et le problème désigne ce passage ; lorsqu'il libère le numéro,
  alors le blocage disparaît.
- **F11-AC57 — Contenu hors des marges :** étant donné une adresse internet
  de quatre-vingts caractères sans espace dans S018, qui dépasse dans la
  marge de la page 37, lorsque les contrôles s'exécutent, alors un
  avertissement désigne la page 37 sans bloquer le PDF définitif, et il est
  rappelé dans la demande de ce PDF.
- **F11-AC58 — Récapitulatif pair :** étant donné un récapitulatif qui tient
  en une page, lorsque l'enseignant imprime le PDF de travail en recto verso,
  alors une page blanche le suit et la page de titre est sur une page de
  droite, comme dans le livre.
- **F11-AC59 — Problèmes parcourus un à un :** étant donné trois problèmes,
  dont un choix sans destination dans S023 et une scène exclue vers laquelle
  mène S031, lorsque l'adulte parcourt les problèmes, alors l'aperçu se place
  sur S023 et son éditeur s'ouvre pour désigner la destination ; au problème
  suivant, l'action « réintégrer » ou l'accès à la scène lui est proposé.

**Décision confirmée le 30 septembre 2026 — exclure et réintégrer :**

- L'exclusion porte sur les scènes. Une commande groupée au niveau d'un
  chapitre ou d'une partie l'applique à chacune de ses scènes, sans créer de
  statut propre au chapitre ou à la partie.
- Une partie entièrement exclue est permise ; son titre n'est pas imprimé.
- Pour l'adulte, les scènes exclues restent visibles dans les vues Scènes,
  Graphe et Suivi, avec un repère « hors du livre ».
- La réintégration utilise la même commande. La scène est insérée comme une
  nouvelle scène selon F11.5 ; si elle avait un numéro fixé, elle le retrouve.
- **Où se trouve la commande (4 octobre 2026) :** dans le menu de la scène,
  depuis sa page comme depuis la scène ouverte à côté de l'aperçu. Elle
  n'est pas répétée sous chaque scène d'une liste de la destination Livre :
  en septembre, cette répétition présentait un livre en cours comme fautif.
- **Commande d'un chapitre (6 octobre 2026) :** « Exclure du livre » est dans
  le menu à trois points du chapitre (F03.1) et s'applique à ses scènes du
  moment. Confirmé le même jour : comme le chapitre n'a pas de statut, sa
  carte dit combien de ses scènes sont hors du livre, par exemple « 3 hors
  du livre sur 4 », et une scène ajoutée ensuite n'est pas exclue.
- Le travail des élèves sur une scène exclue continue normalement. L'exclusion
  ne leur est pas affichée : l'annoncer relève de l'enseignant.

- **F11-AC31 — Chapitre exclu en cours d'écriture :** étant donné le chapitre
  « Le pacte avec la brume » de trois scènes dont l'une est en rédaction par
  Inès, lorsque l'enseignant exclut ce chapitre, alors ses trois scènes sont
  hors du livre et repérées comme telles pour lui, tandis qu'Inès continue
  d'écrire sans voir d'indication d'exclusion.
- **F11-AC32 — Réintégration :** étant donné une scène exclue qui portait un
  numéro fixé 12, lorsque l'adulte la réintègre, alors elle reprend le n° 12 ;
  sans numéro fixé, elle prend place à la suite de son groupe de mélange et
  l'adulte en est informé.

**Questions ouvertes :**

- Contrôles des chemins et des images décidés en F09.2 et F10 ; gravité des
  problèmes de mise en page décidée le 3 octobre 2026. Restent le délai de
  l'aperçu après une modification et la présentation de l'éditeur à côté de
  lui, à éprouver.
- Points apparus pendant la conception des écrans, le 3 octobre 2026, à
  consigner ou à trancher ; voir
  [le design](design.md#destination-livre-et-lecture-dessai). Portée de l'annulation de
  la dernière action de l'aperçu (F11.3) : la maquette la garde tant que
  l'adulte reste dans la destination Livre ; « Tout annuler » n'y défait pas
  un déplacement. Image en bloc vue par un élève : peut-il la retirer ?
  Marge maximale. Dernière page du récit et blanc précédant une image pleine
  page, pour le repérage des pages peu remplies.
- **Tranché le 15 octobre 2026 (entretien de l'étape 6) — accès des élèves
  à l'aperçu :** ni l'aperçu ni les PDF ne sont ouverts aux élèves dans la
  première livraison. Ils lisent le récit par la lecture d'essai de
  [F09.1](#f091--playtest), la lecture ouverte leur donnant tout le livre ;
  l'aperçu porte les marques de travail et les scènes non finies, et chaque
  recalcul est un calcul du serveur. Pour montrer le livre à la classe,
  l'enseignant projette son aperçu ou imprime le PDF de travail.
  Alternative écartée : un aperçu en lecture seule pour l'élève quand la
  lecture est ouverte. La variante sans circuit de travail élève est
  définie en F11.1.

Les deux usages du PDF concernent aussi le récit classique ; les contrôles
propres aux choix n'y ont pas lieu d'être. La composition et le format sont
traités en F11.3, les pages de présentation et la couverture en F11.4,
l'ordre imprimé et la numérotation en F11.5.

### F11.3 — Présentation commune du livre

**Décision confirmée :** en mode classe, l'enseignant règle la présentation
commune du livre, notamment les polices, tailles et choix de composition.
Les élèves rédigent avec la mise en forme légère de F04.1. En mode personnel,
l'auteur adulte assure les deux rôles. Cette répartition vaut pour les récits
classiques et à choix.

**Critère d'acceptation :**

- **F11-AC08 — Présentation commune :** étant donné des scènes rédigées par
  plusieurs élèves, lorsque l'enseignant règle la présentation générale du
  livre, alors ces réglages s'appliquent au livre composé sans demander à
  chaque élève de reprendre la présentation de son texte.

**Décision confirmée le 30 septembre 2026 — format de la première livraison :**
un seul format de livre, A5 portrait (148 × 210 mm), d'autres formats pouvant
venir ensuite. Les pages sont en vis-à-vis, avec une marge intérieure un peu
plus large que la marge extérieure pour compenser la reliure collée ; cette
marge est calculée par l'application et n'est pas un réglage demandé à l'adulte.
Pas d'image à fond perdu dans la première livraison : une illustration
« pleine page » reste à l'intérieur des marges. Ces choix valent pour les
quatre combinaisons de modes.

**Justification :** un format unique limite le coût des gabarits et des
vérifications d'impression. Des sources secondaires rapportent pour le modèle
epubli 13,5 × 20,5 cm une marge intérieure de 2 cm contre 1,5 cm à l'extérieur,
et une perte de quelques millimètres au pli d'une reliure collée, qui croît
avec l'épaisseur du livre ; la documentation officielle d'epubli n'a pas pu
être consultée le 30 septembre 2026. Elle l'est en partie le 3 octobre 2026 :
voir « taille de page et marges » plus bas.
Le fond perdu imposerait débord et repères supplémentaires.

**Décisions confirmées le 3 octobre 2026 — taille de page et marges :**

- **Taille de page :** la page produite mesure 148,17 × 209,9 mm, soit
  420 × 595 points ; cet écart d'arrondi de 0,2 mm avec l'A5 est accepté et
  n'est pas corrigé. Il est très inférieur au rognage de l'imprimeur.
- **Marges de départ :** 16 mm en haut, 20 mm en bas, 15 mm à l'extérieur et
  20 mm à l'intérieur, valeurs du prototype PDF, à confirmer sur un exemplaire
  imprimé.
- **Marges réglables :** à la demande du porteur, l'adulte peut modifier ces
  quatre marges dans les réglages de « Mettre en page », section « Texte
  et pages »
  ([F11.6](#f116--trois-temps-pour-préparer-le-livre)), et revenir aux valeurs
  de départ.
  La décision du 30 septembre est précisée : l'application propose des marges
  et n'en demande pas le réglage ; l'adulte peut les changer, pour son
  imprimeur ou son goût. Les marges intérieure et extérieure restent
  alternées entre pages de gauche et de droite. Aucune marge ne peut être
  réglée sous 10 mm, pour qu'un texte ne soit pas rogné.
- **Rognage :** l'aide d'epubli indique que l'intérieur est rogné d'environ
  3 mm sur chaque côté et conseille un fichier plus grand de 6 mm, tandis que
  sa page du format A5 demande un PDF de 14,8 × 21 cm ; ce qu'il fait d'un
  fichier de 148 × 210 mm n'a pas été trouvé. Sa page de conseils donne pour
  un livre de poche 1,2 à 1,4 cm en haut, 2 cm en bas, 1,4 à 2 cm à
  l'extérieur et environ 1,5 cm à l'intérieur, à élargir pour un livre épais.
  Sources consultées le 3 octobre 2026 : [format A5](https://www.epubli.com/buch/din-a5),
  [conception du livre](https://www.epubli.com/buch/gestalten) ; l'article
  d'aide sur le rognage n'a pu être lu que par un extrait de recherche.
  La V0 exportait un A5 à 12 mm de marge par défaut ; le porteur ne se
  souvient plus des marges de ses livres imprimés.

- **F11-AC60 — Marges modifiées puis rétablies :** étant donné un livre aux
  marges de départ, lorsque l'adulte porte la marge intérieure à 23 mm, alors
  le livre est recomposé avec cette marge du côté de la reliure sur les pages
  de gauche comme de droite, et aucune scène ne perd son repère « prête » ;
  lorsqu'il rétablit les valeurs de départ, alors la marge revient à 20 mm ;
  lorsqu'il saisit 8 mm, alors cette valeur est refusée.

**Questions ouvertes :** export avec marge de rognage (154 × 216 mm), à
décider après un premier envoi chez l'imprimeur, selon la décision du
3 octobre 2026. Les gabarits des pages de présentation sont décidés le
15 octobre 2026 en [F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture).

**Retour d'usage du porteur :** la V0 permettait des ajustements pour mieux
placer les illustrations et limiter les espaces vides : échanges de passages
dans l'ordre imprimé, report de texte sur une nouvelle page et priorité des
ajustements manuels sur la composition initiale. Ce besoin motive les règles
de composition V1 ci-dessous, sans reprise des mécanismes techniques V0.

**Vérification de la référence V0 :** la copie inspectée permet de fixer un
numéro de passage, de faire commencer une scène sur une nouvelle page et
d'ajuster l'espace après une scène ou les dimensions d'image. Ces réglages
priment sur les valeurs automatiques et sont conservés lors des recalculs
compatibles. Les échanges de passages figurent dans la documentation, mais
leur commande explicite n'a pas été retrouvée dans l'interface inspectée.
Les réglages conservés ne garantissent pas des pages identiques après une
modification de texte. Ces constats n'imposent aucune reprise technique.

**Décision confirmée :** conserver une composition automatique et des
ajustements explicites de l'adulte, prioritaires tant qu'ils sont applicables :
déplacement ou échange de scènes dans l'ordre imprimé d'un récit à choix,
début d'une scène sur une nouvelle page et taille des images.
Un réexport ne doit pas effacer silencieusement
ces ajustements ; une contrainte devenue impossible doit être signalée.
Cela ne promet pas de figer la pagination malgré l'évolution des textes.
Dans le récit à choix, modifier l'ordre imprimé ne change pas les destinations
des choix. En récit classique, déplacer une scène peut modifier le récit
lui-même : ce n'est pas un simple ajustement de remplissage des pages.

**Critères d'acceptation sur la composition :**

- **F11-AC09 — Ordre imprimé sans changement de destination :** étant donné
  un récit à choix où A mène à B, lorsque l'adulte échange les positions
  imprimées de B et C, alors le choix de A mène toujours à B et le renvoi
  imprimé correspond au numéro de B dans la nouvelle composition.
- **F11-AC10 — Ajustements conservés :** étant donné une scène réglée pour
  commencer sur une nouvelle page et une image dont la taille a été ajustée,
  lorsque l'adulte réexporte avec ces éléments toujours présents et ces
  réglages toujours applicables, alors le saut et l'ajustement d'image sont
  conservés. Le numéro de page peut changer si les textes ont évolué.
- **F11-AC11 — Ajustement devenu impossible :** étant donné un ajustement
  manuel qui ne peut plus être appliqué après une modification du livre,
  lorsque la composition est recalculée, alors l'adulte est informé de
  l'ajustement concerné. L'application ne présente pas son résultat comme
  ayant respecté silencieusement tous les ajustements précédents.

**Décisions confirmées le 3 octobre 2026 — règles de coupure :** la
composition automatique tient les règles suivantes, reprises des propositions
du [prototype PDF](architecture.md#résultats-du-prototype-pdf-3-octobre-2026).
Elles valent pour les quatre combinaisons de modes ; dans le récit classique,
le titre de chapitre imprimé suit la règle du titre de partie.

- **Ni veuve ni orpheline :** un paragraphe coupé entre deux pages laisse au
  moins deux lignes en bas de l'une et deux lignes en haut de l'autre.
- **Blocs jamais coupés :** une phrase de choix, une action de jeu, une
  image, la marque de fin, un titre de partie et un numéro de passage ne
  sont pas coupés entre deux pages. Un groupe de phrases de choix se coupe
  entre deux phrases (révisé le 22 octobre 2026).
- **Numéro et titre jamais seuls en bas de page :** le numéro de passage, et
  le titre de partie imprimé au-dessus de lui, restent avec les deux
  premières lignes au moins du passage.
- **Choix, action et fin séparables (décidé par le porteur le 22 octobre
  2026) :** un groupe de choix, une action de jeu et la marque de fin
  peuvent commencer sur la page qui suit le bloc qui les précède, et les
  choix se répartir sur deux pages. Sur un vrai livre, la règle qu'elle
  remplace (« jamais isolés » : ils restaient avec le bloc d'avant, une image
  entière ou les deux dernières lignes d'un paragraphe) laissait trop de
  blanc : une image et ses choix passaient ensemble à la page suivante, un
  court paragraphe aussi, laissant le bas de page vide. Le blanc est
  désormais réduit au profit de la page pleine ; on cesse de regrouper.
- **Règle impossible à tenir :** un groupe de choix plus haut qu'une page est
  coupé entre deux phrases de choix, jamais à l'intérieur d'une phrase ; une
  action de jeu plus haute qu'une page est coupée comme un paragraphe, sa
  mise en valeur se poursuivant sur la page suivante ; un ensemble plus haut
  qu'une page se coupe comme un autre. Aucun texte
  n'est perdu et rien n'est signalé : l'adulte n'aurait d'autre recours que
  de réécrire sa scène. Des choix posés juste après une image pleine page
  ouvrent la page suivante, selon [F10](#f10--illustrations).

**Décisions confirmées le 3 octobre 2026 — alignement et césure :**

- **Par défaut :** le récit est justifié, avec la césure de la langue du livre
  (F16-AC13).
- **Restrictions de la césure :** aucune dans les numéros, les titres, les
  phrases de choix et les actions de jeu, alignés à gauche ; aucune dans un
  mot commençant par une majuscule, sauf en allemand, où tous les noms en
  prennent une ; aucune dans le dernier mot d'un paragraphe ; trois lettres au moins de chaque côté de la coupure.
- **Réglage du livre :** l'adulte peut choisir « aligné à gauche, sans
  césure » dans la présentation commune, pour des lecteurs fragiles ou si la
  césure lui déplaît sur papier. Le réglage vaut pour tout le livre.
- **À vérifier, sans valeur de règle :** aucun mot coupé entre deux pages.
  Souhaitable pour de jeunes lecteurs ; la capacité du moteur à le tenir
  n'est pas éprouvée. Le taux de 14 % de lignes coupées relevé par l'essai
  tient à un texte tiré au sort et à des réglages plus larges que ces
  restrictions ; il reste à juger sur un vrai livre et sur papier.

- **F11-AC35 — Ni veuve ni orpheline :** étant donné un paragraphe de cinq
  lignes dont trois seulement tiennent en bas de la page 37, lorsque le livre
  est composé, alors la page 37 en porte trois et la page 38 deux ; s'il n'en
  tenait qu'une, le paragraphe commencerait page 38.
- **F11-AC36 — Passage court qui remplit la page (révisé le 22 octobre
  2026) :** étant donné le passage 14, de trois lignes suivies de trois
  phrases de choix, et la place pour son numéro et quatre lignes en bas de
  la page 52, lorsque le livre est composé, alors le numéro 14 et son texte
  sont page 52, et ses choix commencent page 52 ou 53, aucune phrase de
  choix n'étant coupée. Avant le 22 octobre, tout le passage passait page 53.
- **F11-AC37 — Numéro jamais seul :** étant donné la place pour le numéro 21
  et une seule ligne en bas de page, lorsque le livre est composé, alors le
  numéro 21 est imprimé en haut de la page suivante, avec le titre de partie
  s'il ouvre une partie.
- **F11-AC38 — Action et choix entiers, séparables de leur texte (révisé le
  22 octobre 2026) :** étant donné un paragraphe suivi de l'action « Retire
  un point de volonté à ton héros. » puis de deux choix, lorsqu'une coupure
  de page tombe dans ce passage, alors elle peut tomber entre le paragraphe
  et l'action, ou entre deux choix ; l'action et chaque phrase de choix
  restent entières sur une page. Avant le 22 octobre, l'action et les choix
  restaient avec les deux dernières lignes du paragraphe.
- **F11-AC39 — Groupe de choix plus haut qu'une page :** étant donné « La
  place du village » et ses trente destinations, lorsque le livre est
  composé, alors le groupe est coupé entre deux phrases de choix, toutes sont
  imprimées et aucun signalement n'apparaît.
- **F11-AC40 — Césure restreinte :** étant donné un livre justifié, lorsque
  le livre est composé, alors aucune ligne ne se termine par une coupure dans
  « Maëlwenn », dans une phrase de choix ou dans le dernier mot d'un
  paragraphe, et toute coupure laisse au moins trois lettres de chaque côté.
- **F11-AC41 — Aligné à gauche, sans césure :** étant donné ce réglage choisi
  pour le livre, lorsque le livre est composé, alors aucun mot du récit n'est
  coupé en fin de ligne et les règles de coupure entre pages restent tenues.

**Décidé par le porteur le 26 octobre 2026 — l'apostrophe du livre :** un
texte tapé au clavier, par un élève, un adulte ou une aide IA, porte
l'apostrophe droite (« l'eau ») ; le livre composé imprime l'apostrophe
typographique (« l’eau »). Le changement se fait en composant, pour le PDF,
l'aperçu et la version partagée, sans toucher au texte enregistré, entre
deux lettres seulement. Constaté sur le livre d'exemple « Les passeurs de
brume », où les deux formes se mélangeaient.

- **F11-AC109 — Apostrophe typographique :** étant donné la scène « Lou
  s'approcha de l'eau » tapée au clavier, lorsque le livre est composé, alors
  le PDF et la version partagée portent « Lou s’approcha de l’eau », et la
  scène garde son texte tel qu'il a été tapé.

**Décisions confirmées le 3 octobre 2026 — réduire les blancs depuis
l'aperçu :** l'image restant où l'auteur l'a posée selon
[F10](#f10--illustrations), le blanc d'un bas de page se réduit par des
commandes de l'adulte, données depuis le passage concerné dans l'aperçu du
livre. Retour d'usage du porteur : la V0 permettait de déplacer les scènes
dans la prévisualisation, et c'est ce qui limitait les blancs.

- **Déplacer un passage (récit à choix) :** « monter d'un rang », « descendre
  d'un rang » et « placer après le n° … ». Le passage reste dans son groupe
  de mélange. La scène de départ, un passage au numéro fixé et la scène
  d'ouverture placée en tête de son groupe ne se déplacent pas ; les autres
  passages se décalent autour d'un numéro fixé, qui garde son rang. Les
  numéros intermédiaires changent et les renvois sont recalculés, selon
  F11-AC09 et F11-AC33.
- **Récit classique :** le déplacement d'une scène n'est pas proposé dans
  l'aperçu ; il change le récit et se fait dans le plan.
- **Commencer sur une nouvelle page :** ajustement conservé, par exemple pour
  un passage de sauvegarde que l'adulte veut en tête de page et d'un seul tenant.
- **Non retenus :** l'espace réglable après une scène, qui servait dans la V0
  à éviter les lignes isolées, désormais traitées par les règles de coupure ;
  le saut de page au milieu d'une scène.
- **Pages peu remplies :** l'aperçu repère les pages du récit dont une large
  part est blanche et permet de passer de l'une à la suivante. C'est une aide
  de navigation : elle ne figure pas parmi les problèmes des contrôles et ne
  bloque rien. Seuil proposé, à régler sur un vrai livre : plus d'un quart
  de la hauteur. Le porteur juge le 4 octobre 2026 qu'un tiers, d'abord
  proposé, laisse passer des blancs trop grands ; un seuil plus bas désigne
  davantage de pages, ce que l'essai sur un vrai livre devra mesurer.
- **Annuler :** la dernière action faite dans l'aperçu peut être annulée.

- **F11-AC42 — Passage remonté pour combler un blanc :** étant donné le
  passage 31, de six lignes, et un blanc de 70 mm au bas de la page 21 après
  le passage 12, lorsque l'adulte choisit « placer après le n° 12 », alors ce
  passage devient le n° 13, les passages 13 à 30 deviennent 14 à 31, tous les
  renvois suivent et aucune destination ne change.
- **F11-AC43 — Numéro fixé gardé :** étant donné le passage 12 au numéro
  fixé, lorsque l'adulte place le passage 10 après le n° 14, alors le passage
  fixé porte toujours le n° 12 et la commande de déplacement ne lui est pas
  proposée.
- **F11-AC44 — Blancs retrouvés :** étant donné un livre de 145 pages dont
  douze ont plus d'un quart de blanc, lorsque l'adulte parcourt les pages peu
  remplies, alors il passe de l'une à la suivante sans feuilleter le livre,
  et les contrôles ne les comptent pas comme des problèmes.
- **F11-AC45 — Essai annulé :** étant donné un passage que l'adulte vient de
  déplacer, lorsqu'il annule, alors l'ordre imprimé, les numéros et les
  renvois reviennent à leur état précédent.

**Décision confirmée le 3 octobre 2026 — passage suggéré pour combler un
blanc :** idée du porteur, pour ne pas avoir à chercher soi-même.

- **Suggestion :** sur une page peu remplie, l'application propose le passage
  situé plus loin dans le même groupe de mélange dont la hauteur est la plus
  proche du blanc sans le dépasser, puis les deux suivants : trois candidats
  au plus, chacun avec ce qu'il comble.
- **Validation par l'adulte :** rien n'est déplacé sans lui. Valider un
  candidat revient à « placer après le n° … » : mêmes effets, même annulation.
- **Candidats écartés :** le départ, un numéro fixé, une ouverture en tête de
  groupe, un passage réglé pour commencer sur une nouvelle page ou portant
  une image pleine page, et un passage qui se retrouverait sur la double
  page de celui qui y mène, selon l'écart décidé pour l'agencement en
  [F11.5](#f115--ordre-imprimé-et-numérotation-du-récit-à-choix).
- **Plus loin seulement :** les pages situées avant l'ancienne place du
  passage ne bougent pas ; traiter les blancs du début vers la fin ne défait
  pas ce qui vient d'être réglé. Un blanc peut en revanche apparaître plus
  loin : ce n'est pas une optimisation du livre entier.
- **Livraison :** première livraison, sous réserve que l'essai de composition
  confirme la justesse des hauteurs prévues ; à défaut, elle est reportée
  sans rien bloquer. Elle appartient au temps « Mettre en page » de
  [F11.6](#f116--trois-temps-pour-préparer-le-livre). Sans objet en récit
  classique.

- **F11-AC67 — Trois candidats au plus :** étant donné un blanc de 70 mm au
  bas de la page 21 et, plus loin dans la même partie, les passages 31
  (62 mm), 27 (55 mm), 35 (48 mm) et 29 (80 mm), lorsque l'adulte arrive sur
  cette page, alors l'application propose le 31, puis le 27 et le 35, et ne
  propose pas le 29 ; lorsqu'il valide le 31, alors le passage est placé
  comme en F11-AC42 et il peut annuler.
- **F11-AC68 — Passage lié écarté :** étant donné que le passage 12, au bas
  de la page 21, mène au passage 31, lorsque l'application cherche un
  candidat pour le blanc de cette page, alors le 31 n'est pas proposé.

**Décision confirmée le 3 octobre 2026 — blanc à l'intérieur d'un
passage :** un blanc peut se trouver à l'intérieur d'un passage, par exemple
avant son image pleine page ou avant un groupe de choix reporté à la page
suivante. Aucun passage ne peut s'y glisser : l'application ne propose alors
aucun candidat, le dit, et renvoie à la scène pour réduire l'image ou
récrire.

- **F11-AC74 — Blanc dans un passage :** étant donné le passage 20 dont
  l'image pleine page, posée après son premier paragraphe, ouvre la page 14
  et laisse 59 mm de blanc au bas de la page 13, lorsque l'adulte arrive sur
  cette page peu remplie, alors aucun passage ne lui est suggéré,
  l'application en donne la raison et lui propose d'ouvrir la scène (révisé
  le 15 octobre 2026 : une image en tête de passage partage sa page avec le
  numéro, selon F10-AC36, et le blanc d'avant n'est plus dans le passage).

### F11.4 — Intérieur du livre, pages de présentation et couverture

**Usage confirmé :** le porteur récupère le PDF intérieur produit avec la V0,
prépare sa « page de garde » et sa couverture avec d'autres outils, puis
confie le tirage à l'imprimeur epubli. Le contenu exact de cette page intérieure,
le format et la reliure qu'il utilise restent à préciser. Cette pratique ne
fait pas d'epubli le fournisseur exclusif de la V1.

**Cadre acquis :** le PDF intérieur prêt à imprimer est dans le périmètre.
L'assemblage de la couverture est reporté selon la décision ci-dessous. La commande et la livraison des exemplaires depuis
l'application restent reportées. Le niveau d'aide à la fabrication des
différents fichiers est à préciser ; il ne suffit pas de nommer un
export « définitif » pour garantir son acceptation par tout imprimeur.

**Contraintes externes vérifiées le 26 septembre 2026 :** epubli traite le
fichier intérieur et la couverture séparément. Ses consignes demandent un
PDF contenant l'ensemble des pages intérieures et prévoient la création
ou l'import de la couverture. Les dimensions de celle-ci dépendent du format,
du nombre de pages, du papier et de la reliure ; son outil de couverture
calcule notamment le dos. Sources : [parcours d'impression](https://epubli.zendesk.com/hc/de/articles/360021949020-Buch-drucken-lassen-Schritt-f%C3%BCr-Schritt),
[dimensions et fonds perdus](https://epubli.zendesk.com/hc/de/articles/360004249992-Wie-lege-ich-den-Beschnittrand-richtig-an),
[outil de couverture](https://epubli.zendesk.com/hc/de/articles/360006833932-Wie-nutze-ich-den-epubli-Cover-Designer).
Les exigences détaillées seront revérifiées lors de la spécification des
exports ; aucune compatibilité de la V1 n'est encore démontrée.

**Décision confirmée :** composer un intérieur complet avec une page de
titre contenant les informations choisies par l'adulte et des pages de
présentation ou de fin facultatives, au moyen de modèles simples.

**Décision confirmée le 30 septembre 2026 — modèles de pages :**

- **Page de titre :** titre, sous-titre éventuel, classe ou auteur, année.
- **« Comment lire ce livre » :** proposée par défaut pour le récit à choix,
  modifiable et retirable ; elle explique les numéros de passages et les
  énigmes. Elle n'existe pas pour le récit classique.
- **Page des auteurs :** facultative ; en mode classe, elle reprend par défaut
  les prénoms seuls des élèves du projet et l'enseignant peut la modifier.
  Pas de page des auteurs automatique en mode personnel.
- **Page de fin :** facultative.

**Décisions confirmées le 3 octobre 2026 — ordre et numéros de page :**

- **Ordre fixe :** page de titre, page des auteurs, « Comment lire ce livre »
  avec ses règles du jeu, feuille d'aventure, récit, page de fin. Un seul
  choix : la page des auteurs au début, par défaut, ou à la fin du livre,
  avant la page de fin. Un ordre libre n'est pas retenu.
- **Récit en page de droite :** le récit commence sur une page de droite ;
  une page blanche est ajoutée avant lui si nécessaire.
- **Numéro de page :** c'est le rang de la page dans le PDF définitif, page
  de titre comprise ; l'aperçu désigne les pages par ce numéro.
- **Folio imprimé :** jamais sur les pages de présentation. Sur le récit, un
  réglage du livre l'imprime ou non : désactivé par défaut pour le récit à
  choix, où l'en-tête des numéros de passages sert de repère et où un numéro
  de page se confondrait avec un numéro de passage ; activé par défaut pour
  le récit classique. Retour d'usage du porteur : ses livres n'imprimaient
  que les numéros des scènes.
- **PDF de travail :** il imprime toujours le numéro de page, comme marque de
  relecture, quel que soit ce réglage.
- **Où elles se règlent (3 octobre 2026, révisé le 4) :** les pages de
  présentation forment la section « Pages de début et de fin », dernière
  section des réglages de « Mettre en page », selon
  [F11.6](#f116--trois-temps-pour-préparer-le-livre). Aux temps « Relire »
  et « Vérifier les chemins », l'aperçu ne les montre pas.

- **F11-AC48 — Récit en page de droite :** étant donné un livre à choix dont
  les pages de présentation occupent les pages 1 à 3, lorsque le livre est
  composé, alors la page 4 est blanche et le passage 1 commence page 5.
- **F11-AC49 — Folio au choix :** étant donné ce livre, lorsque l'adulte
  exporte le PDF définitif sans changer le réglage, alors aucune page ne
  porte de numéro de page et l'en-tête indique les passages ; lorsqu'il
  active le folio, alors la page du passage 1 porte le numéro 5 et la page
  de titre n'en porte aucun.
- **F11-AC50 — Auteurs à la fin :** étant donné la page des auteurs réglée
  « à la fin », lorsque le livre est composé, alors elle suit le dernier
  passage et précède la page de fin.

**Décisions confirmées le 3 octobre 2026 — pages personnalisées :** chaque
page de présentation (titre, auteurs, « Comment lire ce livre », feuille
d'aventure, fin) prend l'une de deux formes.

- **Modèle :** la page composée par l'application, dont l'adulte modifie les
  textes avec la mise en forme légère de [F04.1](#f041--mise-en-forme-légère-pour-les-élèves).
- **Image pleine page :** une image importée par l'adulte remplace la page
  composée. Retour d'usage du porteur : sa feuille d'aventure était une image
  préparée dans un outil de mise en page, pour un résultat personnalisé.
- **Dans les marges :** cette image reste à l'intérieur des marges, comme
  toute image selon F11.3 ; une page dessinée bord à bord est réduite. L'aide
  indique la dimension utile pour la dessiner à la bonne taille.
- **Feuille et règles pour l'écran :** le lecteur en ligne continue d'utiliser
  les sections de la feuille d'aventure et le texte des règles du jeu de
  [F04.2](#f042--objets-de-lhistoire). L'adulte qui imprime une image veille
  lui-même à leur accord ; l'application ne le vérifie pas.
- **Page des auteurs en image :** elle échappe à la règle des prénoms seuls ;
  son contenu relève de l'adulte. Elle s'affiche telle quelle dans une
  version partagée, selon [F12.1](#f121--partager-une-version-du-récit).
- **Contrôles :** une image de page manquante ou peu définie suit les règles
  de [F10](#f10--illustrations).
- **Page plus longue que prévu :** une feuille d'aventure ou un texte de
  modèle qui dépasse une page continue sur la page suivante ; une section de
  feuille n'est jamais coupée ; rien n'est signalé, l'adulte le voit dans
  l'aperçu.
- **Non retenus pour la première livraison :** une page libre composée avec
  l'éditeur complet, et l'ajout de pages supplémentaires (carte, dédicace),
  qui reste une question ouverte.

- **F11-AC51 — Feuille en image :** étant donné une feuille d'aventure dont
  l'adulte a importé l'image et composé deux sections, « Volonté : 5 » et
  « Inventaire », lorsque le livre est composé puis partagé, alors le PDF
  imprime l'image à l'intérieur des marges et le lecteur en ligne présente
  les deux sections.
- **F11-AC52 — Feuille de deux pages :** étant donné une feuille composée de
  cinq sections dont la quatrième ne tient pas au bas de la première page,
  lorsque le livre est composé, alors cette section commence entière sur la
  page suivante et le récit commence sur la page de droite qui suit.

**Décision confirmée le 3 octobre 2026 — dés imprimés :** idée du porteur,
vue dans un livre du commerce : ouvrir le livre au hasard tient lieu de
lancer de dé, sans dé dans la classe.

- **Réglage « bas de page du récit » :** rien, numéro de page ou dés ; il
  réunit le folio décidé ci-dessus et les dés. « Dés » n'est proposé que pour
  un récit à choix dont le dé de F04.2 est réglé sur un ou deux.
- **Page de droite seulement :** chaque page de droite du récit imprime
  autant de dés que ce réglage ; les pages de gauche n'en portent pas.
- **Répartition :** les faces sont réparties également sur le livre, deux
  pages de droite qui se suivent ne portent pas le même tirage, et un même
  livre donne les mêmes faces d'un export à l'autre.
- **Explication au lecteur :** elle s'écrit dans les règles du jeu ;
  l'application peut en proposer la phrase. Les dés imprimés ne sont pas
  interprétés, comme le dé en ligne.
- **Limite acceptée :** un livre s'ouvre plus souvent vers son milieu ; la
  répartition égale des faces compense sans garantir un vrai hasard.
- **Les dés ou le numéro de page, jamais les deux (décidé le 15 octobre
  2026) :** avec les dés, aucune page ne porte de numéro, pas même la
  marque « p. 12 » du PDF de travail, et sa page récapitulative ne renvoie
  à aucune page ; le numéro du passage et sa référence suffisent à retrouver
  un point. L'aperçu garde, sous chaque page et hors d'elle, le « p. 12 » qui
  sert à s'y repérer à l'écran. Remarque du porteur : une marque de page
  posée près des dés se confondait avec eux.

- **F11-AC53 — Dés en page de droite :** étant donné un livre à choix réglé
  sur deux dés et sur « dés » en bas de page, lorsque le livre est composé,
  alors chaque page de droite du récit porte deux faces, aucune page de
  gauche ni page de présentation n'en porte, et les six faces apparaissent
  en nombre égal à une près pour chacun des deux dés.

**Décisions confirmées le 15 octobre 2026 — gabarits des pages de
présentation :** arbitré à l'entretien de l'étape 6 du
[plan](plan.md#étape-6--composer-et-imprimer-le-livre). Chaque modèle
propose un texte de départ, que l'adulte modifie avec la mise en forme
légère ; la forme « image pleine page » reste celle décidée plus haut.

- **Page de titre :** le titre en grand, un sous-titre facultatif, le filet
  au losange, la ligne « La classe de CM1-CM2 de Mme Laurent » en mode
  classe (le nom de l'auteur en mode personnel), l'année scolaire. Une image
  facultative peut s'y poser, entre le titre et la classe, sur la moitié de
  la page au plus.
- **Page des auteurs :** « Ce livre a été écrit par », les prénoms par ordre
  alphabétique sur deux ou trois colonnes selon leur nombre, puis une ligne
  modifiable « avec Mme Laurent ».
- **« Comment lire ce livre » :** un texte de départ sur les numéros des
  passages ; un paragraphe sur les énigmes, seulement si le livre en
  contient ; la partie « Règles du jeu » de la préparation ; la phrase qui
  explique les dés imprimés, quand ils sont choisis.
- **Feuille d'aventure :** son titre, puis les sections dans l'ordre de la
  préparation : un compteur porte son nom, sa valeur de départ et une case
  pour écrire ; une liste, des lignes (voir
  [F04.2](#f042--objets-de-lhistoire)) ; les notes libres, un cadre.
- **Page de fin :** absente par défaut ; ajoutée, un texte court à écrire.
- **Pagination :** la page de titre est la page 1, une page de droite ; les
  pages suivantes se suivent sans recto imposé ; seul le récit commence sur
  une page de droite (F11-AC48).

- **F11-AC105 — Page des auteurs :** étant donné une classe de vingt-cinq
  élèves, lorsque l'enseignant ajoute la page des auteurs, alors elle
  porte « Ce livre a été écrit par », les vingt-cinq prénoms par ordre
  alphabétique sur trois colonnes et « avec Mme Laurent », chaque ligne
  modifiable.
- **F11-AC106 — Image sur la page de titre :** étant donné un dessin de la
  classe posé sur la page de titre, lorsque le livre est composé, alors il
  se trouve entre le titre et la ligne de la classe, sans dépasser la
  moitié de la page, et la page reste une seule page.
- **F11-AC107 — Énigmes expliquées seulement si besoin :** étant donné un
  livre sans liaison cachée, lorsque l'adulte ajoute « Comment lire ce
  livre », alors son texte de départ ne parle pas d'énigme ; une liaison
  cachée ajoutée ensuite, il propose le paragraphe des énigmes.

**Lien avec F12 :** depuis le 3 octobre 2026, la version partagée montre par
défaut les mêmes pages de présentation que le livre ; l'adulte peut en
retirer la page des auteurs au moment du partage, selon
[F12.1](#f121--partager-une-version-du-récit).

**Critères d'acceptation :**

- **F11-AC28 — Prénoms seuls par défaut :** étant donné un projet de classe
  de 25 élèves, lorsque l'enseignant ajoute la page des auteurs, alors elle
  propose leurs prénoms sans autre information d'identification, et il peut
  les modifier avant l'export.
- **F11-AC29 — Mode d'emploi du livre à choix :** étant donné un nouveau
  livre à choix, lorsque l'adulte consulte ses pages de présentation, alors
  « Comment lire ce livre » est proposée et modifiable ; elle est absente
  d'un récit classique.
- **F11-AC12 — Pages de présentation intégrées :** étant donné un adulte
  ayant préparé une page de titre et choisi des pages de présentation ou de
  fin, lorsqu'il exporte le PDF intérieur, alors ces pages et le récit figurent
  dans le même fichier sans devoir être assemblés dans un autre outil.

**Décision confirmée le 30 septembre 2026 — couverture :** l'assemblage de
la couverture est reporté après la première livraison. Ses dimensions dépendent
de l'imprimeur, du nombre de pages, du papier et de la reliure, et l'outil de
l'imprimeur calcule déjà le dos ; la plus-value serait faible au regard du
coût de réalisation et de vérification. À la place, la première livraison
propose en F10.2 un cadrage de prompt « illustration de couverture » au format
du livre, et une page d'aide expliquant quoi préparer pour l'outil de
l'imprimeur : image de face, titre, texte de quatrième. L'aide complète
reste possible ultérieurement. Construit au lot 8 de l'étape 8 (18 octobre 2026) :
« Le prompt de l'image de face », replié sous les trois choses à préparer de « La
couverture, chez l'imprimeur » ; « Ce que montre la couverture », « ✦ Proposer la
description » d'après l'idée, l'univers et l'enjeu, puis « Copier le prompt », qui
marche sans IA ; l'idée et la description restent avec le projet (F10-AC52).

**Couverture faite sur le site — entretien court du 26 octobre 2026,
validé dans son ensemble par le porteur le même jour** (« je valide
l'ensemble »). Autorisé par le porteur pour lui seul, en deux temps (entretien, puis
construction après sa validation). Besoin : la bibliothèque (F15) montre la page
de titre faute de couverture, et l'enseignant ne peut que copier le prompt de
l'image de face alors que le site crée déjà des images (F10.1, F10.2). La
couverture faite sur le site sert à la bibliothèque et à l'imprimeur, pour la
face avant. Le dos et la quatrième restent chez l'imprimeur (décision du
30 septembre 2026, ci-dessus). Fait nouveau qui révise le motif de F10.2
(« une image générée n'aurait pas la finesse d'une couverture imprimée ») :
GPT Image 2.5 Flare accepte jusqu'à 3840 points de côté et 8,3 millions de
points, donc une face avant A5 avec 3 mm de fonds perdus (154 × 216 mm) à
300 points par pouce, 1824 × 2560 ; à vérifier au premier vrai appel.

*Décidé par le porteur le 26 octobre 2026 :*

- **Un seul endroit (recommandation acceptée).** Un bloc « La couverture »
  dans la colonne de droite de l'étape « Imprimer et partager »
  ([F11.6](#f116--trois-temps-pour-préparer-le-livre)), visible dans les deux
  volets, à la place de « La couverture, chez l'imprimeur » : la couverture du
  projet, « Ce que montre la couverture », « ✦ Créer la couverture » à côté de
  « Copier le prompt », qui reste et marche sans IA, et « Importer une
  couverture » faite ailleurs. Le panneau « Proposer à la bibliothèque » ne la
  crée pas : il en montre la vignette avec « Changer », qui ramène au bloc ;
  sans couverture, il dit « Sans couverture, la bibliothèque montre la page de
  titre. » La liste des choses à préparer chez l'imprimeur garde le texte de
  quatrième. Alternative écartée : une section « Couverture » dans les
  réglages de « Mettre en page », loin de ses deux usages.
- **Le titre écrit par le modèle, dans l'image,** décision du porteur, contre
  la recommandation d'un titre posé par l'application par-dessus (fautes
  d'accents, correction qui fait repayer l'image) : la génération écrit bien
  le texte demandé. L'auteur dit dans « Ce que montre la couverture » où il
  veut le texte ; l'écran le lui rappelle. Ce qu'on écrit sur la couverture se
  choisit (le titre, les auteurs, l'année) et part mot pour mot dans le prompt.
  Une couverture importée l'est telle quelle. Conséquence : une faute dans
  l'image se corrige en créant une autre couverture.
- **Format et prix (recommandation acceptée) :** la face avant au format A5
  avec fonds perdus ; le style du projet et la règle du héros absent ; les
  portraits des personnages retenus en référence, comme pour l'image d'une
  scène (F10-AC49) ; une seule image par demande, quel que soit « Images par
  création », la couverture étant l'aide la plus chère du site ; débitée au
  coût réel comme toute aide (F14), son coût réel mesuré à la construction.
  Elle ne compte pas parmi les dix images gratuites d'un projet, n'étant pas
  dans l'intérieur du livre (sauf usage en page de titre, plus bas). Ajouté
  par le porteur : **la qualité se choisit** selon l'usage, pour le site
  seulement ou pour imprimer le livre.
- **Les textes de la couverture (recommandation acceptée, complétée par le
  porteur).** Sous « Ce que montre la couverture », « Écrire sur la
  couverture » : une case par texte, chacun repris de la page de titre — le
  titre (coché au départ), le sous-titre s'il existe, la ligne de la classe
  (le nom de l'auteur en mode personnel), l'année — et « Autre texte ». Une
  case cochée montre son texte dans un champ qui se modifie, demandé par le
  porteur quand la proposition ne convient pas ; le modifier ne change pas la
  page de titre, et une flèche ronde reprend celui de la page de titre. Une
  case cochée fait paraître sous le champ de la description une aide d'une
  ligne : « Dites où placer le texte : en haut, sur le ciel… ». Le prompt
  reprend ces textes mot pour mot et demande de n'en écrire aucun autre ;
  « ✦ Proposer la description » en tient compte et propose leur place ;
  « Copier le prompt » les comprend aussi.
- **La qualité, par l'usage (recommandation acceptée) :** « Pour imprimer »,
  par défaut, en qualité haute à 1824 × 2560 ; « Pour le site », en qualité
  normale à 1024 × 1440, avec la seule mention « environ dix fois moins
  d'étoiles », aucun prix par demande n'étant montré (F14). Estimations du
  26 octobre 2026, non mesurées : 20 à 25 ✦ et 2 ✦. **Mesuré le même jour**
  par un vrai appel « pour imprimer » (1824 × 2560, qualité haute, titre et
  année écrits sans faute) : 0,084 dollar, 22 secondes, soit environ 8 ✦. Motif du défaut : une
  couverture faite pour le site ne s'agrandit pas, et la recréer donne une
  autre image. Une couverture « pour le site » téléchargée pour l'imprimeur
  porte l'avertissement d'une image peu définie (F10).
- **Où elle se montre (recommandation acceptée) :** sur la carte et dans le
  tiroir de la bibliothèque, à la place de la page de titre, donc aussi sur
  l'accueil et dans « Lire » côté élève ; en aperçu de partage (og:image) de
  l'adresse du livre, `/bibliotheque/la-lanterne-du-passeur`, qui reste
  fermée aux moteurs ; en téléchargement JPEG depuis le bloc, pour
  l'imprimeur. Elle ne devient pas la page de titre d'office : la forme
  « Image pleine page » de la page de titre offre « Reprendre la
  couverture », qui la pose en un clic, dans les marges comme toute page en
  image, et compte alors parmi les dix images gratuites. Alternative écartée :
  la couverture en page de titre d'office, qui changerait sans prévenir un
  livre déjà mis en page.
- **Une seule couverture par livre, l'accueil compris (recommandation
  acceptée).** Le dépôt d'une face avant dans l'administration
  ([F14-AC40](#f14--ouverture-offre-et-exploitation)) est retiré : « Livres de
  l'accueil » montre la couverture du livre publié, sinon sa page de titre,
  comme la bibliothèque. Les faces avant déjà déposées passent dans la
  couverture de leur projet par une commande de conversion, lancée en ligne à
  la seule demande du porteur. Conséquence acceptée : le livre d'un autre
  compte posé sur l'accueil y montre la couverture de son auteur ; le porteur
  peut seulement l'en retirer. Alternative écartée : le dépôt gardé comme
  remplacement réservé à l'accueil.
- **La couverture dans la version publiée, relue (recommandation
  acceptée).** Elle est figée avec la version publiée de
  [F15](#f15--bibliothèque-publique-des-livres) : une couverture changée dans
  le projet ne change rien en public avant « Proposer la mise à jour », qui
  passe par la file de relecture sans exception ; la ligne de la file dit
  « Seule la couverture a changé » quand c'est le cas. L'IA lit la couverture
  avec les critères des autres images ; elle reçoit les textes demandés et ne
  signale que le texte qui en diffère ou qui est mal écrit. Une couverture
  importée, sans textes demandés, est lue comme une image ordinaire, sans
  signaler son texte. Alternative écartée : une couverture changée publiée
  sans relecture.
- **Importer (recommandation acceptée) :** la règle du dépôt de l'accueil.
  Une image plus large que haute, la couverture entière, est coupée à sa face
  avant, dos compris en marge : la quatrième, qui porte souvent les prénoms
  des élèves, n'est jamais gardée. Précisé avant de construire (26 octobre
  2026) : par l'import ordinaire des images (F10), JPEG, PNG ou WebP de moins
  de 20 Mo, réduite dans le navigateur, qui coupe aussi la face avant, si bien
  que la quatrième ne quitte jamais le poste ; une image peu définie est
  signalée au téléchargement pour l'imprimeur, sans rien bloquer.
- **Les portraits en référence, d'office (précisé avant de construire) :**
  sans badges, pour garder le bloc léger : ceux des personnages et des objets
  nommés dans « Ce que montre la couverture », quatre au plus, le héros absent
  des images excepté ; une ligne discrète les nomme (« Avec les portraits de
  Maël et de la lanterne. »).
- **La classe et le nom de l'adulte vers l'IA (décidé par le porteur le
  26 octobre 2026, sur recommandation) :** la case de la ligne de la classe
  envoie ce texte au fournisseur d'images, par exception à la liste de
  [F13](#f13--assistance-ia-facultative) (« Ce qui est transmis »), parce que
  l'adulte le coche en le lisant ; la page « Confidentialité » le dit.
  Alternative écartée : retirer cette case, l'adulte l'écrivant de toute façon
  dans « Autre texte ».

*Critères d'acceptation.* Les exemples prennent Mme Laurent et « La lanterne
du passeur », A5, style « Illustration 2D lumineuse », Lou héros absent des
images.

- **F11-AC110 — Créer la couverture :** étant donné « le bac sur le lac au
  lever du jour » dans « Ce que montre la couverture », le titre coché et
  « Pour imprimer », lorsque Mme Laurent choisit « ✦ Créer la couverture »,
  alors une seule image de 1824 × 2560 en qualité haute est demandée, même
  réglée sur deux images par création, avec le style du projet, la règle du
  héros absent, les portraits des personnages retenus en référence et
  « La lanterne du passeur » mot pour mot ; son coût réel est débité en
  étoiles, et elle ne compte pas parmi les dix images gratuites.
- **F11-AC111 — Pour le site :** étant donné « Pour le site », lorsque la
  couverture est créée, alors elle est demandée en 1024 × 1440, en qualité
  normale ; téléchargée pour l'imprimeur, elle porte l'avertissement d'une
  image peu définie.
- **F11-AC112 — Les textes :** étant donné la page de titre « La lanterne du
  passeur », « La classe de CM1 de Mme Laurent », « 2026-2027 », lorsque
  Mme Laurent coche l'année et remplace le titre par « La lanterne », alors le
  prompt demande d'écrire « La lanterne » et « 2026-2027 », et aucun autre
  texte, la page de titre restant inchangée ; la flèche ronde rend « La
  lanterne du passeur » ; une case cochée fait paraître « Dites où placer le
  texte : en haut, sur le ciel… ».
- **F11-AC113 — Un seul endroit :** étant donné l'étape « Imprimer et
  partager », alors « La couverture » paraît dans les volets « Imprimer » et
  « Partager » ; le panneau « Proposer à la bibliothèque » en montre la
  vignette et « Changer », qui ramène au bloc, ou, sans couverture, « Sans
  couverture, la bibliothèque montre la page de titre. ».
- **F11-AC114 — Où elle se montre :** étant donné le livre publié avec sa
  couverture, alors la carte et le tiroir de `/bibliotheque`, l'accueil s'il
  y est posé et « Lire » côté élève la montrent à la place de la page de
  titre, et `/bibliotheque/la-lanterne-du-passeur` la donne en aperçu de
  partage ; le livre imprimé garde sa page de titre jusqu'à « Reprendre la
  couverture » dans sa forme « Image pleine page », qui la pose et la compte
  parmi les dix images gratuites.
- **F11-AC115 — Relue avant le public :** étant donné le livre publié,
  lorsque Mme Laurent crée une autre couverture, alors le public voit
  l'ancienne ; « Proposer la mise à jour » la met dans la file avec « Seule la
  couverture a changé », et une fois publiée, la même adresse montre la
  nouvelle. Étant donné une couverture où l'image dit « La lenterne du
  passeur », alors le rapport de l'IA le signale.
- **F11-AC116 — Importer une couverture entière :** étant donné une image de
  3600 × 2480 (quatrième, dos, face avant), lorsque Mme Laurent l'importe,
  alors seule la face avant est gardée, et la quatrième ne se retrouve nulle
  part ; un fichier de 25 Mo est refusé.
- **F11-AC117 — L'accueil :** étant donné les livres de l'accueil du
  porteur, alors l'administration ne propose plus de déposer une face avant ;
  la conversion pose chaque face avant déjà déposée en couverture de son
  projet et de sa version publiée.
- **F11-AC118 — « Comment lire ce livre » au « vous »** (demandé par le
  porteur le 25 novembre 2026, défaut vu sur un livre au « vous ») : étant
  donné un livre dont la formule de renvoi est au « vous » (« rendez-vous au
  12 », « allez au 12 »), alors le texte de départ de « Comment lire ce
  livre » et la phrase des dés imprimés s'adressent au lecteur au « vous »
  (« vous choisissez ce que fait le héros », « Ouvrez le livre au hasard ») ;
  un texte de départ gardé sans retouche suit la formule si elle change, et la
  langue du livre de même (F16.4) ; un texte retouché par l'adulte reste le
  sien.
- **F11-AC119 — Scènes à la suite :** étant donné « Le hérisson qui voulait
  voir la mer », récit classique dont le chapitre « Le coquillage » compte
  trois scènes, et les réglages de départ, alors « Séparer les scènes par un
  filet » est éteint, aucun filet n'est imprimé ni montré dans la lecture
  en ligne, et le premier paragraphe de la deuxième scène suit le dernier de
  la première avec le même alinéa que les autres ; lorsque Mme Laurent
  allume le réglage, alors les filets de F11-AC102 reviennent dans l'aperçu,
  et dans la lecture en ligne à la mise à jour suivante du partage.

**Décision confirmée le 3 octobre 2026 — premier cas réel :** le parcours
epubli sert de premier cas réel de vérification, sans promettre un fichier
universellement conforme à tous les imprimeurs. L'envoi d'un fichier dira ce
que devient la page après rognage et s'il faut un export plus grand, selon
[F11.3](#f113--présentation-commune-du-livre). Aucun envoi n'est fait à ce stade.

**Décision confirmée le 2 octobre 2026 — feuille d'aventure et règles du
jeu :** pour un récit à choix, l'adulte peut ajouter une page « Feuille
d'aventure », composée de sections selon
[F04.2](#f042--objets-de-lhistoire), et une partie « Règles du jeu » à la
page « Comment lire ce livre ». Toutes deux sont facultatives et absentes du
récit classique. La feuille suit « Comment lire ce livre » et précède le
récit (décision du 2 octobre 2026). Elle peut être composée par
l'application ou remplacée par une image, et occuper plusieurs pages, selon
les décisions du 3 octobre 2026 ci-dessus.

**Approfondissements différés :** formats retenus, gabarits de présentation
(décidés le 15 octobre 2026, plus haut),
éléments de couverture et formats des fichiers exportés, adaptation aux
contraintes d'impression, pages supplémentaires (carte, dédicace), image en
ligne dans les pages de présentation. Le sort des pages en image dans une
version partagée est décidé le 3 octobre 2026 en
[F12.1](#f121--partager-une-version-du-récit). La pagination des pages hors récit est décidée le
3 octobre 2026. La distinction entre
intérieur et couverture concerne les modes personnel/classe et classique/choix.

### F11.5 — Ordre imprimé et numérotation du récit à choix

**Objectif :** proposer un premier ordre des passages numérotés qui préserve
la découverte du lecteur, puis le garder stable pendant la préparation du livre.
Le récit classique n'est pas concerné : son ordre imprimé est celui du plan,
selon [F03.1](#f031--histoire-parties-chapitres-et-scènes).

**Décisions confirmées le 30 septembre 2026 :**

- **Ordre initial proposé :** à la première composition, les scènes incluses
  sont mélangées à l'intérieur de chaque partie, les parties restant dans
  l'ordre du plan. Le mélange évite de placer côte à côte les conséquences
  des options d'un même choix, qu'un enfant lirait par accident. Cet ordre
  est une proposition de départ que les ajustements de [F11.3](#f113--présentation-commune-du-livre)
  peuvent ensuite modifier.
- **Regroupement de parties :** l'adulte peut réunir plusieurs parties pour
  que toutes leurs scènes soient mélangées ensemble, par exemple lorsque des
  parties sont très courtes. Sans regroupement, chaque partie forme son propre ensemble mélangé.
- **Départ au n° 1 :** la scène de départ du livre reçoit toujours le premier
  numéro, quel que soit son rang dans le plan.
- **Numérotation continue :** les passages sont numérotés de 1 à N sur les
  seules scènes incluses ; une scène exclue ne reçoit pas de numéro et ne
  laisse pas de trou.
- **Titres de chapitre :** ils ne sont pas imprimés entre les passages du livre
  à choix, puisque les scènes d'un chapitre y sont dispersées.
- **Titres de partie :** un réglage du livre permet de les imprimer ou non.
  Chaque partie possède une scène d'ouverture, par défaut la première scène
  de son premier chapitre dans le plan, modifiable par l'adulte ; le titre de
  la partie s'imprime juste au-dessus de cette scène. La scène d'ouverture de
  la première partie d'un groupe de mélange est placée en tête de ce groupe ;
  celles des autres parties du groupe restent mélangées, avec leur titre.
  La scène de départ garde le n° 1 : elle ouvre donc le premier groupe.
- **Numéros fixés :** un numéro fixé par l'adulte selon F11.3 ou par une
  liaison cachée de [F05.1](#f051--liaisons-cachées-par-énigme) prime sur
  le mélange et sur l'insertion des nouvelles scènes.
- **Ordre conservé d'un export à l'autre :** l'ordre imprimé est établi à la
  première composition — c'est-à-dire dès qu'un numéro doit être affiché, y
  compris dans une phrase de choix de l'éditeur selon
  [F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène) (précisé le
  1er octobre 2026) — puis conservé ; il n'est pas recalculé à chaque export.
  Une nouvelle scène incluse est ajoutée à la suite de son groupe de mélange
  et l'adulte en est informé ; une scène exclue libère sa place. Révisé le
  3 octobre 2026 : elle était d'abord insérée parmi les scènes mélangées ;
  avant la mise en page l'ordre compte peu, et l'agencement le reprend. Les numéros
  qui suivent peuvent se décaler : c'est accepté, les références stables du
  PDF de travail de [F11.2](#f112--pdf-de-travail-et-pdf-définitif) permettant
  de retrouver les annotations.
- **Nouveau mélange sur demande — retiré le 3 octobre 2026 :** la décision
  du 30 septembre permettait un nouveau mélange global sur demande explicite
  de l'adulte, après avertissement. Le porteur la retire : un mélange au
  hasard ne réduit pas les blancs et change tous les numéros ; reprendre
  l'ordre du livre relève de l'agencement ci-dessous. Le mélange initial,
  fait une fois, et la réunion de parties dans un même groupe de mélange
  restent inchangés. Aucun gel global des numéros n'est prévu dans la
  première livraison, en dehors du numéro fixé d'un passage selon F11.3.

**Décisions confirmées le 30 septembre 2026 — choix, renvois et fins imprimés :**

- **Emplacement :** une phrase de choix s'imprime là où l'auteur l'a placée
  dans le texte, le plus souvent à la fin du passage ; sa forme est définie
  en [F05](#f05--retrouver-les-scènes-et-relier-les-choix).
- **Renvoi :** le numéro de destination est produit par la composition,
  jamais saisi à la main. La rubrique « Phrases de choix » de la préparation,
  selon [F11.6](#f116--trois-temps-pour-préparer-le-livre), propose une
  formule parmi quelques-unes : « rends-toi au 12 » par défaut, « → 12 », « va au 12 ».
  Elle sert à composer les phrases de choix automatiques, avec les
  constructions de F05 (précisé le 1er octobre 2026). Dans une phrase
  personnalisée, l'auteur écrit lui-même le texte et la ponctuation autour
  de chaque numéro.
- **En-tête courant :** dans le livre à choix, l'en-tête de chaque page indique
  les numéros des passages qu'elle contient, par exemple « 12 – 14 ».
- **Marque de fin :** une scène de fin imprime une marque après son texte,
  « Fin » par défaut, dont la formule se règle dans la rubrique « Phrases
  de choix ».
- **Fin portant des choix :** une scène de fin peut conserver des choix, par
  exemple « retenter ta chance au 1 », sans blocage ni avertissement ; la
  marque de fin s'imprime avant ces choix. Si l'adulte retire le repère de fin,
  les contrôles de F09.2 s'appliquent de nouveau.
- **Repère de fin réservé à l'adulte :** dans la première livraison, seul
  l'adulte pose ou retire ce repère ; le profil « écriture et organisation »
  ne le pose pas, comme les autres raccords réservés.

**Variantes :** règles identiques en mode personnel et en mode classe ; seul
l'adulte agit sur l'ordre imprimé. Le mélange et la numérotation des passages
ne s'appliquent pas au récit classique : les titres de partie, et de chapitre
si l'adulte le souhaite, y sont imprimés à leur place naturelle dans l'ordre du plan,
et les scènes s'y suivent sans renvoi ni numéro ; un séparateur discret les
distingue si l'adulte le demande (révisé le 25 novembre 2026, plus bas).

**Décisions confirmées le 15 octobre 2026 — livre en récit classique :**
arbitré à l'entretien de l'étape 6 du
[plan](plan.md#étape-6--composer-et-imprimer-le-livre).

- **Séparateur (révisé le 25 novembre 2026) :** un réglage de « Mettre en
  page », « Séparer les scènes par un filet », dans « Titres et nouvelles
  pages », pour le récit classique seulement, **éteint au départ**. Décidé
  par le porteur en lisant l'histoire classique d'exemple (« c'est quoi ces
  traits de séparation partout ? »), sur recommandation : le filet montre le
  partage du travail, une scène par élève, alors qu'un lecteur le prend pour
  une rupture du récit, et il tombait douze fois en 1 400 mots, parfois au
  milieu d'une conversation. Éteint, une scène suit l'autre comme un
  paragraphe du même texte, alinéa compris ; l'enseignant qui veut marquer
  le texte de chaque élève l'allume. Il vaut pour le livre imprimé, l'aperçu
  et la lecture en ligne, dont la version partagée reste une copie datée.
  Conséquence acceptée : une histoire classique déjà commencée perd ses
  filets à la composition suivante, sauf à allumer le réglage. Alternative
  écartée : retirer le filet partout, sans réglage. Allumé, c'est le
  petit filet au losange de la page de titre, centré,
  une ligne de blanc au-dessus et au-dessous. Il n'y en a pas avant la
  première scène d'un chapitre, dont le titre tient lieu. À une coupure de
  page, il reste avec les deux premières lignes au moins de la scène qui
  suit et n'est jamais seul en bas de page.
- **Titres de scène :** non imprimés, comme dans le livre à choix : ce sont
  des noms de travail.
- **Titres de chapitre :** réglage « Imprimer les titres de chapitre » de
  « Texte et pages », activé par défaut ; un livre de classe se partage
  souvent par chapitre. Le titre est précédé de « Chapitre 3 » en petit ;
  les chapitres sont numérotés à la suite dans tout le livre, sans compter
  un chapitre dont toutes les scènes sont hors du livre. Il suit la règle de
  coupure du titre de partie (F11.3).
- **En-tête courant :** le titre du livre sur la page de gauche, celui du
  chapitre en cours sur la page de droite ; aucun en-tête sur une page qui
  ouvre une partie ou un chapitre, ni sur les pages de présentation.
  Alternative écartée : aucun en-tête, plus sobre, où l'on se repère moins.

- **F11-AC102 — Séparateur de scènes (révisé le 25 novembre 2026) :** étant
  donné un récit classique dont le chapitre « Le marais » compte trois
  scènes et le réglage « Séparer les scènes par un filet » allumé, lorsque
  le livre est composé, alors un filet au losange sépare la première de la deuxième et
  la deuxième de la troisième, aucun ne précède la première, aucun titre de
  scène n'est imprimé, et aucun filet n'est le dernier élément d'une page.
- **F11-AC103 — Titres de chapitre :** étant donné ce récit, dont le
  deuxième chapitre est entièrement hors du livre, lorsque le livre est
  composé avec le réglage par défaut, alors le troisième chapitre du plan
  porte « Chapitre 2 » au-dessus de son titre ; le réglage désactivé, aucun
  titre de chapitre n'est imprimé.
- **F11-AC104 — En-tête du récit classique :** étant donné une page de
  gauche et une page de droite au milieu du chapitre « Le marais »,
  lorsque le livre est composé, alors la première porte le titre du livre
  et la seconde « Le marais » ; la page où commence ce chapitre n'a pas
  d'en-tête.

**Critères d'acceptation :**

- **F11-AC16 — Mélange par partie :** étant donné « Les passeurs de brume »
  avec trois parties non regroupées, lorsque l'adulte compose le livre pour
  la première fois, alors toutes les scènes de la partie 1 précèdent celles
  de la partie 2, qui précèdent celles de la partie 3, et l'ordre des scènes
  d'une même partie ne suit pas nécessairement le plan.
- **F11-AC17 — Parties regroupées :** étant donné les parties 2 et 3
  regroupées, lorsque l'ordre initial est proposé, alors leurs scènes peuvent
  être entremêlées tandis que celles de la partie 1 restent avant elles.
- **F11-AC18 — Départ en tête :** étant donné une scène de départ placée dans
  le deuxième chapitre du plan, lorsque le livre est composé, alors elle porte
  le n° 1.
- **F11-AC19 — Ordre stable :** étant donné un livre déjà composé, lorsque
  l'adulte réexporte sans modification, alors chaque scène garde son numéro ;
  lorsqu'il ajoute une scène dans la partie 1, alors elle prend place à la
  suite des passages de cette partie, l'adulte en est informé et les autres
  scènes gardent leur ordre relatif.
- **F11-AC20 — Exclusion sans trou :** étant donné un livre de 40 passages,
  lorsque l'adulte exclut le n° 17, alors le livre suivant compte 39 passages
  numérotés sans interruption.
- **F11-AC33 — Renvoi recalculé :** étant donné le choix « Si tu suis la
  lanterne » vers B au n° 12 et la formule « rends-toi au », lorsque B passe
  au n° 15 après une insertion, alors le PDF suivant imprime « rends-toi au 15 »
  sans intervention de l'adulte.
- **F11-AC34 — Fin avec possibilité de recommencer :** étant donné une scène
  de fin portant le choix « Retenter ta chance » vers le départ, lorsque les
  contrôles s'exécutent, alors elle n'est pas signalée et le PDF imprime la
  marque de fin avant ce choix.
- **F11-AC21 — Pas de nouveau mélange (révisé le 3 octobre 2026) :** étant
  donné un livre déjà composé, lorsque l'adulte veut reprendre l'ordre des
  passages, alors aucune commande ne mélange à nouveau tout le livre au
  hasard ; il déplace un passage, valide un passage suggéré ou relance « Réordonner
  les passages ».
- **F11-AC22 — Titre au-dessus de l'ouverture :** étant donné le réglage
  d'impression des titres de partie activé et la partie 2 « Le marais » non
  regroupée, lorsque le livre est composé, alors sa scène d'ouverture est le
  premier passage de la partie 2 et porte le titre « Le marais » au-dessus de son texte.
- **F11-AC23 — Titre dans un groupe mélangé :** étant donné les parties 2 et 3
  regroupées avec l'impression des titres activée, lorsque le livre est composé,
  alors l'ouverture de la partie 2 est en tête du groupe et l'ouverture de la
  partie 3, placée parmi les scènes mélangées, porte le titre de la partie 3.

**Décisions confirmées le 3 octobre 2026 — titres et nouvelle page :** deux
réglages valent pour le livre entier.

- **« Chaque partie commence sur une nouvelle page » :** activé par défaut.
  Il concerne une partie qui ouvre son groupe de mélange dans le récit à
  choix, et toute partie dans le récit classique.
- **Partie mélangée dans un groupe :** son titre reste dans le fil du texte,
  au-dessus de sa scène d'ouverture, quel que soit ce réglage ; une nouvelle
  page couperait le groupe.
- **« Chaque chapitre commence sur une nouvelle page » :** récit classique
  seulement, désactivé par défaut ; le titre de chapitre est alors dans le
  fil du texte.
- **Cas isolé :** l'ajustement « commencer sur une nouvelle page » de F11.3
  reste disponible pour une scène, avec le titre qui la surmonte.
- **Pages peu remplies :** le blanc qui précède une nouvelle partie, un
  nouveau chapitre ou un saut demandé par l'adulte n'est pas compté par le
  repérage de F11.3.

- **F11-AC54 — Partie sur une nouvelle page :** étant donné le réglage par
  défaut et la partie 2 « Le marais » non regroupée, lorsque le livre est
  composé, alors son titre et sa scène d'ouverture commencent en haut d'une
  page ; le réglage désactivé, ils suivent le dernier passage de la partie 1
  sur la même page s'ils y tiennent selon les règles de coupure.
- **F11-AC55 — Titre dans un groupe mélangé :** étant donné les parties 2 et
  3 regroupées et le réglage activé, lorsque le livre est composé, alors le
  titre de la partie 3 est imprimé au-dessus de sa scène d'ouverture sans
  saut de page avant lui.

**Décisions confirmées le 3 octobre 2026 — agencement du livre :** idée du
porteur, pour simplifier les retouches. À l'écran, la commande s'appelle
« Réordonner les passages » : le porteur juge « agencer » peu clair.

- **Première livraison :** l'agencement en fait partie. Une première
  consignation l'avait placé dans une livraison ultérieure ; le porteur
  précise le même jour que ce n'était pas son intention.
- **Principe :** un nouvel ordre des passages, calculé dans chaque groupe de
  mélange pour laisser le moins de blanc possible.
- **Moment :** c'est la deuxième section des réglages de « Mettre en
  page », « Ordre des passages », selon
  [F11.6](#f116--trois-temps-pour-préparer-le-livre), après « Texte et
  pages », dont les réglages changent la hauteur des passages. Cette étape ne
  s'ouvrant que lorsque toutes les scènes sont prêtes et les chemins
  vérifiés, l'agencement porte toujours sur un livre complet.
- **Proposé, jamais imposé :** l'adulte l'accepte ou choisit « Garder cet
  ordre », et peut l'annuler. L'agencement n'est jamais recalculé à chaque
  composition : l'ordre reste conservé d'un export à l'autre, selon
  F11-AC19. Corriger une coquille après l'agencement ne change aucun numéro.
- **Relance à la demande :** l'adulte peut le relancer quand il le veut. Le
  calcul repart de zéro : les passages déplacés depuis, à la main ou sur
  suggestion, perdent leur place après avertissement ; les réglages de
  « Texte et pages » et les images sont conservés. Motif du porteur : les
  retouches sont peu nombreuses, ce sont les réglages qui prennent du temps,
  et eux ne sont pas à refaire.
- **Doute après une modification (4 octobre 2026) :** lorsqu'une scène ou
  un réglage de mise en page change après l'agencement — scène rouverte
  puis de nouveau prête, scène ajoutée, exclue ou réintégrée, police ou
  marges changées —, la section « Ordre des passages » le signale et
  demande à l'adulte de garder l'ordre ou de réordonner à nouveau, sans
  rien faire d'elle-même, dès qu'un passage au moins change de page. La
  règle et son effet sur la déclaration « La
  mise en page me convient » sont en
  [F11.6](#f116--trois-temps-pour-préparer-le-livre) ; elle remplace la
  simple « relance proposée » du 3 octobre.
- **PDF déjà produits :** un PDF définitif ne change plus, selon
  [F11.2](#f112--pdf-de-travail-et-pdf-définitif). Une relance ultérieure
  donne lieu à un nouveau PDF définitif, dont les numéros peuvent différer ;
  la version partagée garde les numéros de son instantané, selon
  [F12.1](#f121--partager-une-version-du-récit).
- **Ce qui ne bouge pas :** le départ au n° 1, les numéros fixés, l'ouverture
  en tête de son groupe, les débuts sur une nouvelle page.
- **Écart entre passages liés :** un passage n'est pas placé sur la même
  double page que le passage qui y mène. C'est un effort au mieux : une
  partie de six passages sur trois pages ne peut pas toujours le tenir, et
  rien n'est alors signalé. Cette règle remplace, pour l'agencement, le
  simple « pas côte à côte » du mélange initial.
- **Avant la mise en page :** le mélange initial reste celui du
  30 septembre. L'ordre est établi dès qu'un numéro doit s'afficher, quand
  les textes ne sont pas écrits : il n'existe alors ni page ni hauteur à
  optimiser, et l'ordre compte peu. Une nouvelle scène s'ajoute à la suite
  de son groupe.
- **Limites annoncées :** l'agencement est calculé sur un modèle approché de
  la mise en page, non par compositions répétées ; il laisse des blancs, que
  les retouches de F11.3 réduisent ensuite. Ce modèle reste à éprouver :
  c'est la part la plus incertaine de la première livraison, et l'essai
  n'est pas autorisé à ce stade. Éprouvé le 22 octobre 2026 sur un vrai
  livre importé de la V0 (« Électro Nick », 323 passages, 152 grandes
  images) : le modèle, qui ne connaissait que la hauteur d'un passage et
  son groupe de choix, ignorait les images au milieu des passages et
  l'image qui emporte les choix avec elle ; il annonçait 1 924 mm de blanc
  pour 5 525 mm réels, et ne trouvait plus rien à améliorer. Il simule
  désormais chaque passage bloc par bloc, tel que la composition l'a
  mesuré (texte coupé entre deux lignes, image entière, choix, action et
  fin collés au bloc d'avant) : 5 697 mm annoncés pour 5 525 réels, et
  « Réordonner » fait passer le livre de 242 à 230 pages et de 38 à 16
  pages peu remplies. Le même jour, la règle « choix, action et fin jamais
  isolés » est retirée (F11.2) et les images en pleine largeur du livre
  passent à 80 % : 213 pages, 9 peu remplies, toutes par une image de plus
  de la moitié de la page à l'intérieur d'un passage (F11-AC74).

- **F11-AC64 — Agencement proposé (révisé) :** étant donné un livre de
  145 pages dont douze sont peu remplies, lorsque l'adulte arrive à la
  section « Ordre des passages » des réglages de « Mettre en page » (une
  tâche jusqu'au 4 octobre 2026), alors l'application le propose en annonçant
  que les numéros changeront, sauf le départ et les numéros fixés ; s'il
  choisit « Garder cet ordre », l'ordre est inchangé ; s'il accepte, les
  renvois suivent, aucune destination ne change et il peut annuler.
- **F11-AC65 — Ordre stable après agencement :** étant donné un livre agencé,
  lorsque l'adulte corrige une coquille dans S003 et que le livre est
  recomposé, alors chaque passage garde son numéro.
- **F11-AC66 — Écart au mieux :** étant donné le passage A dont un choix mène
  à B, lorsque le livre est agencé, alors B n'est pas sur la double page de
  A si un ordre le permet dans leur groupe de mélange ; sinon l'agencement
  est proposé tout de même, sans signalement.
- **F11-AC81 — Relance :** étant donné un livre agencé où l'adulte a placé le
  passage 31 après le n° 12, lorsque S028 est rouverte puis de nouveau
  déclarée prête et qu'un passage a changé de page, alors la section
  « Ordre des passages » lui demande de garder l'ordre ou de réordonner à
  nouveau ;
  s'il réordonne après l'avertissement, alors son déplacement est abandonné,
  la police et les marges choisies sont conservées et les numéros changent,
  sauf le départ et les numéros fixés ; s'il refuse, l'ordre est inchangé.
- **F11-AC82 — PDF fixé :** étant donné un PDF définitif du 18 juin, lorsque
  l'adulte réordonne les passages le 20 juin puis demande un nouveau PDF
  définitif, alors le fichier du 18 juin est inchangé et conservé, et le
  nouveau porte les nouveaux numéros.

**Décision confirmée le 10 octobre 2026 — fixer le numéro d'un passage :**
arbitré à l'entretien de l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix). Les règles
parlaient d'un numéro fixé par l'adulte sans en donner la commande. Usage
visé : une scène atteinte par une règle du jeu (« Si tu n'as plus de points
de vie, rends-toi au 100 »), où ne mène ni choix ni liaison cachée.

- **Commande :** « Fixer son numéro… », dans le menu à trois points de la
  scène, pour l'adulte seul, récit à choix seulement. La fiche montre le
  numéro actuel et propose de le garder ou d'en saisir un autre.
- **Une scène, un numéro fixé :** déclarer une liaison cachée vers une scène
  fixe son numéro par cette même règle (F05.1) ; il n'y a pas deux
  mécanismes. Une scène déjà fixée garde son numéro quand une liaison
  cachée y mène.
- **Numéro déjà fixé ailleurs :** refusé à la saisie, la scène concernée
  étant nommée (F05-AC36).
- **Numéro plus grand que le nombre de passages :** accepté, une phrase de
  la fiche le dit. Le livre grandit encore ; le blocage du PDF définitif de
  F05-AC08 couvre le cas où il ne grandit pas assez.
- **Repère :** la scène affiche « n° 100 fixé » près de sa référence ;
  « Libérer le numéro » est dans le même menu. Le passage reprend alors sa
  place dans son groupe de mélange, comme une scène réintégrée.
- **Départ :** la commande n'est pas proposée ; il porte toujours le n° 1.
- **Dernière liaison cachée retirée :** la scène garde son numéro fixé, une
  énigme pouvant rester dans un texte ; le message le dit et propose
  « Libérer le numéro ». Libérer d'office est écarté : le numéro changerait
  sans que l'adulte l'ait décidé.

- **F11-AC96 — Numéro fixé depuis la scène :** étant donné S090 « Plus de
  points de vie », qui porte le n° 41, lorsque l'adulte choisit « Fixer son
  numéro… » et saisit 100 dans un livre de 60 passages, alors la fiche dit
  que le livre ne compte que 60 passages, le numéro est fixé, S090 affiche
  « n° 100 fixé » et S062, déjà fixée au n° 38, aurait été refusée pour 38
  en étant nommée.
- **F11-AC97 — Numéro libéré :** étant donné S090 fixée au n° 12, lorsque
  l'adulte choisit « Libérer le numéro », alors le repère disparaît et S090
  prend place à la suite de son groupe de mélange ; le départ ne propose
  aucune de ces deux commandes.
- **F11-AC98 — Liaison cachée retirée, numéro gardé :** étant donné la
  liaison cachée S055 → S062, qui a fixé S062 au n° 38, lorsque l'adulte
  retire cette liaison, alors S062 porte toujours « n° 38 fixé » et le
  message propose « Libérer le numéro ».

**Questions ouvertes :** parties regroupables non consécutives ; présentation
de l'insertion d'une nouvelle scène ; commande de choix de la scène d'ouverture ;
pour l'agencement : même critère de double page pour les deux options d'un
même choix ; relance limitée aux pages qui suivent une scène modifiée.

### F11.6 — Trois temps pour préparer le livre

**Objectif :** guider l'adulte, tâche après tâche, de la relecture au livre
imprimé. Il ne met pas en page un texte qui change encore, et un enseignant
qui découvre l'outil sait à chaque écran ce qu'il a à faire.

**Constat du porteur, 3 octobre 2026 :** une fois l'écriture terminée, on
vérifie les coquilles et les enchaînements, puis seulement la mise en page.
Un écran qui propose tout à la fois fait perdre ce guidage. Après examen de
deux maquettes, il juge qu'une ligne d'étapes ne suffit pas : chaque étape
montrait un inventaire de problèmes, pas une marche à suivre.

**Lecture de cette section :** les règles ci-dessous sont celles en vigueur,
décidées par le porteur les 3 et 4 octobre 2026 ; trois critiques
d'ergonomie de la maquette ont conduit à les réviser. Les propositions qui
restent à confirmer sont signalées à leur place. Ce que ces règles ont
remplacé et les alternatives écartées sont réunis en fin de section, avec
leurs dates et leurs motifs.

**Cadre (3 octobre 2026, complété le 4) :**

- **Un seul outil, trois temps :** « Relire », « Vérifier les chemins »,
  « Mettre en page ». Les trois utilisent le même aperçu du livre et le même
  éditeur de scène ouvert à côté, selon
  [F11.2](#f112--pdf-de-travail-et-pdf-définitif).
- **Une étape d'arrivée, « Imprimer et partager » :** elle suit les trois
  temps et réunit le PDF définitif, les PDF définitifs conservés, l'aide à la
  couverture et le partage de
  [F12.1](#f121--partager-une-version-du-récit). Ce n'est pas un quatrième
  temps : elle n'utilise pas l'aperçu.
- **Commandes et problèmes du temps en cours seulement :** chaque temps ne
  propose que ses commandes et ne montre que ce qui se traite chez lui.
  L'éditeur de la scène reste disponible dans les trois, car une coquille se
  corrige où on la voit. La ligne d'étapes signale en permanence, par une
  marque, qu'il reste quelque chose dans une étape : un problème n'est
  jamais masqué, il est rangé. Le détail se lit dans l'étape.
- **Défauts à « Relire », mise en page sans défaut (4 octobre, seconde
  critique) :** les
  avertissements d'image et de contenu (image peu définie, contenu hors des
  marges) se traitent à « Relire », avec les erreurs graves. « Mettre en
  page » ne sert qu'à décider la mise en page et à régler les blancs. Comme
  tout avertissement, ils sont corrigés ou acceptés avant que « Mettre en
  page » ne s'ouvre. Si un réglage de mise en page en fait apparaître un
  nouveau, « Relire » perd sa coche et le montre ; rien ne se referme.
- **« Vérifier les chemins » garde l'aperçu (4 octobre, seconde
  critique) :** l'aperçu permet
  de suivre un renvoi et de corriger la scène sur place, et les deux
  premières étapes, qui se font ensemble, gardent la même disposition.
  Ouvrir la scène d'un point l'affiche à côté de l'aperçu placé sur son
  passage ; la fermer ramène à la liste.
- **Retour depuis une scène ouverte (4 octobre, seconde critique) :** partout où la
  destination Livre ou le Suivi filtré mène à une scène, l'adulte revient
  d'un geste à l'endroit qu'il a quitté, sans le bouton « Précédent » du
  navigateur.
- **Messages courts (4 octobre, seconde critique) :** un point à traiter se dit en une phrase
  simple (« Image introuvable. », « Cette scène est une impasse. ») ; le
  détail est donné quand l'adulte traite la scène.
- **PDF de travail au temps « Relire » seulement :** le porteur le juge peu
  utilisé et source de confusion avec le PDF définitif ; il est proposé au
  moment où il sert, pour relire sur papier. Ses règles de F09.2 et de F11.2
  sont inchangées.

**Ordre et ouverture des étapes (3 octobre 2026, complété le 4) :**

- **Deux temps ouverts dès le début :** « Relire » et « Vérifier les
  chemins ». L'adulte passe de l'un à l'autre librement.
- **« Mettre en page » s'ouvre quand les deux premiers sont terminés :** plus
  aucun problème bloquant, et chaque avertissement corrigé ou accepté. Il
  n'existe pas de passe-droit. Depuis le 4 octobre, une étape n'est
  terminée qu'une fois sa déclaration posée (voir « Ce qui se valide »).
  **Confirmé le 15 octobre 2026** (entretien de l'étape 6) : « J'ai relu le
  livre » et « J'ai vérifié les chemins » sont requises pour ouvrir « Mettre
  en page » ; en récit classique, « J'ai relu le livre » seule. L'écran de
  l'étape fermée nomme la déclaration qui manque, avec un lien vers sa
  tâche. Alternative écartée : une ouverture calculée seulement, qui aurait
  réduit les déclarations à une coche sans effet.
- **« Imprimer et partager » s'ouvre quand l'adulte déclare « La mise en
  page me convient ».** Qui ne veut que la lecture en ligne fait cette
  déclaration sans rien retoucher.
- **Une étape fermée dit pourquoi :** elle indique ce qui reste à faire et
  mène au temps où cela se traite.
- **Une étape ouverte ne se referme pas :** si une scène est rouverte ou
  qu'un problème réapparaît, l'étape concernée perd sa coche et dit ce qui
  reste ; les étapes déjà ouvertes restent accessibles avec le travail fait.
  Le PDF définitif, le partage et sa mise à jour sont alors refusés par leurs
  propres règles (F09.2, F11.2, F12.1) ; retirer le partage et changer de
  lien restent possibles.
- **Scène en retard :** l'adulte l'attend, la termine lui-même ou l'exclut du
  livre selon F11.2. Rien d'autre n'ouvre la mise en page.
- **« Exclure du livre » (4 octobre, seconde critique) :** la commande se trouve dans le menu
  de la scène, donc aussi quand la scène est ouverte à côté de l'aperçu.
  Elle reste absente des listes de la destination Livre. Le porteur
  confirme qu'elle manquait : sans passe-droit, une scène en retard se
  termine ou s'exclut.
- **Issue nommée là où l'on est arrêté (4 octobre, troisième
  critique) :** le Suivi filtré sur
  les scènes à finir et l'écran d'une étape fermée disent les deux issues,
  finir la scène ou l'exclure du livre. La commande reste dans le menu de
  la scène.
- **Motif du porteur :** la mise en page dépend de la longueur de toutes les
  scènes ; réordonner les passages recommence les retouches
  ([F11.5](#f115--ordre-imprimé-et-numérotation-du-récit-à-choix)). Mettre
  en page un livre incomplet est un travail à refaire.

**Tâches de « Relire » et de « Vérifier les chemins » (3 octobre 2026,
précisé le 4) :** ces deux étapes sont découpées en tâches, présentées dans
l'ordre. L'écran montre la tâche en cours ; les autres tiennent en une
ligne, faite ou à faire. Une tâche qui n'existe pas pour ce type de récit
est absente ; une tâche où il n'y a rien à faire reste affichée, cochée, à
sa place. À l'intérieur d'une étape ouverte, l'adulte peut revenir à une
tâche précédente. Tant qu'il reste des scènes à finir, dont les défauts ne
sont pas encore contrôlés, la tâche vide ne porte pas de coche et dit « Rien
pour l'instant » (proposition de la maquette, confirmée le 14 octobre 2026
à l'entretien de l'étape 5).

- **Relire.** Ce temps sert à voir d'un coup d'œil ce qui reste, à corriger
  les erreurs graves et à lire le livre d'une traite en corrigeant les
  coquilles, sans ouvrir et fermer les scènes une à une.
  1. *Ce qui reste à écrire :* un décompte, par exemple « 4 scènes à finir »,
     qui ouvre le Suivi filtré. Les scènes ne sont pas listées ici.
  2. *Erreurs graves :* image manquante ou illisible, scène déclarée prête
     dont le texte est vide.
  3. *À confirmer :* image peu définie, contenu hors des marges ; chacun se
     corrige ou s'accepte. La largeur d'image non appliquée y est rappelée
     « à savoir ».
  4. *Lire et corriger :* lecture continue dans l'aperçu, scène ouverte à
     côté, PDF de travail pour relire sur papier, puis la déclaration « J'ai
     relu le livre ».
- **Vérifier les chemins.** Chaque point se règle en ouvrant la scène
  concernée ou, pour un avertissement, en l'acceptant.
  1. *Départ et fins :* départ absent, scènes sans choix ni fin.
  2. *Choix à relier :* sans destination, vers une scène exclue ou
     supprimée, numéro fixé devenu impossible.
  3. *Passages à confirmer :* inaccessibles depuis le départ, sans fin
     atteignable, sortie non assurée.
  4. *Tester la lecture :* lecture d'essai de [F09.1](#f091--playtest),
     facultative ; les renvois se suivent aussi dans l'aperçu ; puis la
     déclaration « J'ai vérifié les chemins ».

Scène à finir, contrôles d'écriture reportés (4 octobre, seconde critique) :
voir [F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif).

**« Mettre en page » en deux volets (4 octobre 2026) :** on y décide la mise
en page et on règle les blancs ; aucun défaut ne s'y traite (seconde
critique). Les deux volets sont une idée du porteur, après la troisième.

- **Deux onglets, « Réglages » et « Aperçu »,** toujours visibles pendant
  le défilement, sans numéro. Chacun retrouve l'endroit qu'on y avait
  quitté.
- **« Réglages » ne contient que des réglages,** en trois sections dans
  l'ordre. « Texte et pages » : police, taille, alignement, marges, bas de
  page, nouvelles pages par partie ou par chapitre, impression des titres de
  partie et scènes d'ouverture. « Ordre des passages » : l'agencement de
  F11.5, accepté ou refusé, et les groupes de mélange ; absente en récit
  classique. « Pages de début et de fin » : pages de présentation de
  [F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture).
- **Les blancs se comblent dans « Aperçu » :** parcours des pages peu
  remplies, passages suggérés, scène ouverte à côté et ses commandes de
  passage de [F11.3](#f113--présentation-commune-du-livre). Le mot
  « Retouches » n'est plus affiché.
- **« La mise en page me convient » au bout de la barre des onglets,**
  visible des deux volets ; inactive, avec sa raison, tant qu'un doute sur
  l'ordre attend.
- **Livre entier dans l'aperçu de cette étape,** pages de présentation
  comprises (F11-AC80).
- **Les sections ne portent pas de coche :** la coche garde un seul sens,
  « il ne reste rien ».
- **Coût accepté :** une page de réglages d'environ deux écrans sur
  ordinateur, plus longue sur téléphone ; l'ordre des gestes ne tient plus
  qu'à la position des sections, le doute sur l'ordre et l'avertissement
  avant de réordonner restant les garde-fous.

**« Imprimer et partager » :** PDF définitif, PDF définitifs conservés, aide
à la couverture, partage.

**Ce qui se valide (3 octobre 2026, complété le 4) :** un fait que
l'application connaît est calculé ; seul un jugement se pose à la main.

- **Cinq jugements :** déclarer une scène prête pour le livre
  ([F11.1](#f111--distinguer-travail-élève-terminé-et-scène-prête-pour-le-livre)),
  accepter un avertissement, déclarer « La mise en page me convient » et,
  depuis le 4 octobre 2026, déclarer « J'ai relu le livre » et « J'ai
  vérifié les chemins ». Ces deux déclarations, demandées par le porteur
  pour renforcer le guidage, terminent les deux premières étapes : avoir lu
  le livre ou suivi ses chemins ne se calcule pas. Chacune se pose à la
  dernière tâche de son étape, quand il ne reste rien aux tâches
  précédentes, et se retire. La lecture d'essai reste un moyen, non une
  obligation : l'application ne vérifie pas qu'elle a eu lieu.
- **Déclarations des deux premières étapes gardées (4 octobre, troisième
  critique) :** lorsqu'une scène est
  rouverte, l'étape perd sa coche et la retrouve quand la scène est de
  nouveau prête, sans nouvelle déclaration. C'est un guidage, non un
  contrôle.
- **Avertissement accepté :** l'adulte répond « C'est voulu » à un
  avertissement de F09.2 ou de F10 ; pour une image peu définie, le bouton
  dit « Garder ainsi », un dessin d'élève n'étant pas flou par intention
  (4 octobre 2026).
  Un problème bloquant ne s'accepte pas : il se corrige, sans
  contournement. Un avertissement accepté ne compte plus parmi ce qui reste
  à faire ; il reste consultable, l'acceptation se retire, et il est encore
  rappelé à la demande du PDF définitif et au partage.
- **Durée de l'acceptation :** elle tient tant que ce qui a été jugé n'a pas
  changé — les chemins pour un passage inaccessible, une fin hors d'atteinte
  ou une sortie non assurée ; l'image et sa largeur pour une image peu
  définie ; le contenu de la scène et les marges pour un contenu qui dépasse.
  Corriger une coquille dans un passage inaccessible ne la rouvre pas.
- **Coche :** elle remplace le numéro de l'étape. « Relire » et « Vérifier
  les chemins » la reçoivent lorsqu'il ne reste ni scène à finir, ni
  problème bloquant, ni avertissement à traiter, et que l'adulte a posé la
  déclaration de l'étape ; « Mettre en page » par la déclaration de
  l'adulte ; « Imprimer et partager » lorsque tout ce qui a été produit est
  à jour — le dernier PDF définitif s'il en existe un, la version partagée
  si le livre est partagé —, l'un des deux au moins existant (révisé le
  16 octobre 2026, entretien de l'étape 7 : jusque-là, le PDF définitif
  seul ; un livre lu seulement en ligne n'aurait jamais eu sa coche, et un
  partage en retard ne se serait pas vu dans la ligne des étapes).
  La coche garde un seul sens, « il ne reste rien ».
- **Marque d'attente (4 octobre, troisième critique) :** une étape à laquelle il ne reste que des scènes à
  finir porte une horloge, non le triangle « il reste à faire » : septembre
  ne doit pas paraître fautif. (Sablier d'abord ; l'horloge depuis la passe
  de cohérence du 6 octobre 2026, le sablier ne disant plus que « À
  valider ».) « Vérifier les chemins » ne porte pas de
  triangle tant qu'il reste des scènes à finir et rien à corriger ; ses
  points à confirmer restent listés dans sa tâche. Cette règle ne touche
  que la marque : les contrôles du plan de F09.2 restent actifs toute
  l'année.

**Doute sur l'ordre des passages (4 octobre 2026) :** idée du porteur.

- **Règle (seconde critique) :** une fois l'ordre des passages décidé, si une scène ou un
  réglage de mise en page change, la section « Ordre des passages » porte
  une marque et demande à l'adulte de choisir : « Garder cet ordre » ou
  « Réordonner à nouveau ». Tant qu'il n'a pas répondu, « La mise en page
  me convient » ne peut pas être déclarée.
- **Déclencheur (troisième critique) :** une seule règle. Le doute naît lorsqu'une scène
  modifiée ou un réglage de mise en page fait passer au moins un passage
  sur une autre page ; une coquille sans effet sur les pages ne demande
  rien (F11-AC65).
- **Doute et déclaration déjà faite (troisième critique) :** « Mettre en page » perd sa coche
  sans se refermer ; elle la retrouve si l'adulte garde l'ordre, et demande
  une nouvelle déclaration s'il réordonne.
- **Un seul libellé (troisième critique) :** « Garder cet ordre », à la
  section « Ordre des passages » comme au doute. L'avertissement de la réorganisation dit aussi ce qui rassure :
  « Les numéros changent, les renvois suivent. »

**Réglages répartis (3 octobre 2026, révisé le 4) :** chaque réglage se trouve là où il
sert.

- **Dans la préparation** ([F02](#f02--préparer-le-récit-et-les-décisions-communes)) :
  une rubrique « Phrases de choix » réunit la formule de renvoi, ses
  constructions et la marque de fin ; la feuille d'aventure, le dé et les
  règles du jeu rejoignent la rubrique des objets et des formules d'action
  de [F04.2](#f042--objets-de-lhistoire). Ils servent dès l'écriture : les
  phrases de choix dans l'éditeur, la feuille et le dé dans la lecture d'essai.
- **Dans « Mettre en page » :** les réglages communs de mise en page forment
  la section « Texte et pages », avant l'ordre des passages ; la forme des
  pages de présentation est la dernière section.
- **Aperçu limité au récit :** aux temps « Relire » et « Vérifier les
  chemins », l'aperçu commence au premier passage et ne montre pas les pages
  de présentation ; à « Mettre en page », il montre le livre entier, depuis
  la page de titre. Les pages gardent leur numéro. Le PDF de travail reste
  le livre entier.
- **Conséquence acceptée :** police, taille et marges ne se règlent pas
  avant l'ouverture de « Mettre en page ». Le PDF de travail de l'année
  utilise les réglages de départ ; le porteur le juge peu utilisé et destiné
  à la seule relecture.

**Aide à l'ouverture d'une étape (3 octobre 2026, complété le 4) :** idée du
porteur. À l'ouverture d'une étape, un écran très simple donne son titre et
trois ou quatre questions (« Que fait-on maintenant ? », « Que veut
dire… ? ») ; l'adulte lit les réponses qu'il veut ou choisit « Commencer ».
La réponse à « Que fait-on maintenant ? » est visible d'emblée, avec les
tâches de l'étape ; les autres questions restent repliées. L'écran porte
une case « Ne plus afficher », décochée au départ : tant qu'elle n'est pas
cochée, il revient à l'ouverture de l'étape. Un bouton d'aide discret
rouvre cet écran à tout moment. Révisé le 22 octobre 2026 par le porteur :
le dragon du logo devient la mascotte du site, avec une souris pour
acolyte ; l'un ou l'autre peut illustrer cet écran, sans en changer le rôle
ni ajouter de texte ; ni l'un ni l'autre n'est le visage de l'IA. Ses règles d'apparition sont dans le
[design](design.md#fantaisie-et-mascotte-22-octobre-2026). La règle
remplacée disait : « La mascotte envisagée n'est pas retenue à ce stade ».

**Confirmé le 14 octobre 2026 (entretien de l'étape 5) :** une aide
refermée par « Commencer » ne revient pas avant la visite suivante de la
destination Livre.

**Variantes (3 octobre 2026) :**

- **Récit classique, deux temps :** « Relire » et « Mettre en page », suivis
  de l'étape d'arrivée. « Mettre en page » s'ouvre lorsque « Relire » est
  terminé. La lecture d'essai y est proposée à « Relire ». Ni rubrique
  « Phrases de choix », ni feuille d'aventure, ni réorganisation des passages.
  **Précisé le 15 octobre 2026 :** « Relire » garde ses quatre tâches, sans
  cinquième ; la lecture d'essai est un lien, « Lire comme un lecteur »,
  dans « Lire et corriger », l'aperçu se lisant déjà dans l'ordre du récit.
- **Modes personnel et classe :** mêmes étapes, mêmes règles d'ouverture.
- **À l'ouverture de la destination Livre :** l'application affiche la
  dernière étape quittée, et « Relire » la première fois.

**Ce que ces règles ont remplacé :**

- **Temps « affichés, non verrouillés » (matin du 3 octobre) :** remplacés
  le même jour, après une critique d'ergonomie, par l'ordre des étapes sans
  passe-droit.
- **Décomptes écrits sous chaque nom d'étape :** remplacés le 4 octobre par
  une marque ; le détail se lit dans l'étape.
- **Coche du matin du 3 octobre,** calculée seulement et accordée malgré des
  points à vérifier : remplacée le même jour par les règles de coche
  actuelles. Le 4 octobre, le calcul ne suffit plus aux deux premières
  étapes, qui demandent aussi leur déclaration, et le sens unique de la
  coche, « il ne reste rien », est précisé.
- **Page « Réglages du livre », placée hors des temps le matin du
  3 octobre :** supprimée le même jour, les réglages étant répartis.
- **Avertissements d'image et de contenu à « Mettre en page » :** déplacés
  à « Relire » le 4 octobre.
- **« Vérifier les chemins » sans aperçu :** le porteur a d'abord décidé, le
  4 octobre, de retirer l'aperçu au profit de la seule lecture d'essai, puis
  y est revenu le même jour après avoir vu la maquette.
- **Tâche « sans objet » sautée (3 octobre) :** elle reste affichée depuis
  le 4 octobre ; la liste changeait d'une visite à l'autre.
- **Aide « montrée une fois par enseignant » :** remplacée le 4 octobre par
  la case « Ne plus afficher », idée du porteur ; la première ouverture a
  souvent lieu en septembre, des mois avant l'usage réel.
- **« Relance proposée » de
  [F11.5](#f115--ordre-imprimé-et-numérotation-du-récit-à-choix) et
  déclaration « retirée à la relance », d'abord proposée :** remplacées le
  4 octobre par le doute sur l'ordre des passages.
- **Libellé « L'ordre me convient encore » :** abandonné le 4 octobre pour
  « Garder cet ordre ».
- **« Mettre en page » en cinq tâches** (texte et pages, réordonner les
  passages, retouches, pages de début et de fin, « La mise en page me
  convient »), affichées une à la fois, en onglets de tâches demandés le
  matin du 4 octobre : remplacée le même jour par les deux volets. Le
  bouton d'aller-retour vers l'aperçu, proposé ce jour-là, est retiré.
  Les onglets de tâches posaient une seconde rangée de ronds numérotés sous
  celle des étapes (« 3 Mettre en page » au-dessus de « 3 Retouches »), et
  l'aperçu, placé sous les réglages, demandait ce bouton. Les deux
  premières étapes gardent leurs tâches, en colonne à côté de l'aperçu.
- **Pages de présentation montrées dans l'aperçu à la seule tâche « Pages
  de début et de fin » :**
  depuis le 4 octobre, l'aperçu de « Mettre en page » montre le livre
  entier.

**Alternatives écartées :** les sept premières le 3 octobre 2026, les deux
suivantes le 4 après la seconde critique, la dernière le 4 pendant la
troisième.

- **Deux outils séparés,** l'un pour relire, l'autre pour mettre en page :
  récrire une phrase sert aussi à mettre en page, et deux aperçus seraient
  à maintenir.
- **Un onglet de projet distinct pour l'impression et le partage :** il
  séparerait le but du chemin qui y mène.
- **Un « passer quand même » après avertissement,** proposé pendant
  l'entretien pour le soir où une seule scène manque.
- **Des étapes qui se referment :** elles couperaient l'accès au retrait
  d'un partage et au travail de mise en page déjà fait.
- **Faire valider chaque tâche à la main,** idée d'abord avancée par le
  porteur : cocher un fait que l'application connaît est inutile s'il est
  vrai et trompeur s'il est faux.
- **Les pages de présentation dans « Imprimer et partager »,** idée du
  porteur : elles demandent l'aperçu (parité des pages, feuille sur deux
  pages) et une relecture (les prénoms).
- **« Texte et pages » accessible avant l'ouverture de l'étape,** proposée
  pendant l'entretien : le porteur préfère un seul endroit, facile à
  retrouver.
- **Un écran de septembre disant que ce n'est pas encore le moment,**
  proposé pendant la critique : le porteur tient à voir tôt à quoi
  ressemblera le livre, ce qui motive, et à relire le peu qui existe.
- **Un bouton « La mise en page me convient » laissé actif avec une
  confirmation supplémentaire,** autre idée du porteur : moins simple
  qu'une seule question posée là où elle se règle.
- **Garder les cinq onglets de « Mettre en page » en retirant seulement
  leurs ronds numérotés,** proposé pendant la troisième critique : l'aperçu
  restait loin des réglages.

**Critères d'acceptation :**

- **F11-AC61 — Commandes du temps en cours :** étant donné un livre au temps
  « Relire » dont S003 contient « la brume s'épaissi », lorsque l'adulte
  ouvre S003 depuis l'aperçu, alors il corrige le mot dans l'éditeur, et ni
  le déplacement du passage ni le repérage des pages peu remplies ne lui sont
  proposés ; au volet « Aperçu » de « Mettre en page », la même scène
  ouverte propose ces commandes et le même éditeur.
- **F11-AC62 — Problème toujours visible :** étant donné « Mettre en page »
  déjà ouverte, lorsqu'un choix de S023 perd sa destination, alors l'étape
  « Vérifier les chemins » perd sa coche et porte la marque « il reste à
  faire », l'étape « Imprimer et partager » la porte aussi, et l'adulte
  l'apprend sans changer d'étape ; le point à corriger se lit en ouvrant
  « Vérifier les chemins » (révisé le 4 octobre 2026).
- **F11-AC63 — Mise en page fermée (révisé) :** étant donné un livre dont
  quatre scènes ne sont pas déclarées prêtes et dont deux passages sont
  sans choix ni fin, lorsque l'adulte choisit « Mettre en page », alors
  l'étape ne s'ouvre pas, lui indique « 4 scènes à finir » et « 2 points à
  corriger » et le mène au temps de chacun ; aucune commande ne permet de
  passer outre. Étant donné ces points réglés et « J'ai vérifié les
  chemins » non déclarée, alors l'étape reste fermée et nomme cette
  déclaration (accordé le 15 octobre 2026).
- **F11-AC69 — Récit classique :** étant donné un récit classique, lorsque
  l'adulte ouvre la destination Livre, alors deux temps lui sont proposés,
  « Relire » et « Mettre en page », et une image manquante lui est signalée
  dès « Relire ».
- **F11-AC70 — Formule de renvoi dans la préparation (révisé) :** étant
  donné un projet en septembre, lorsque l'adulte veut passer de « rends-toi
  au » à « va au », alors il le fait dans la rubrique « Phrases de choix »
  de la préparation, sans ouvrir la destination Livre.
- **F11-AC71 — PDF de travail à la relecture :** étant donné un livre de
  septembre dont trente-huit scènes ne sont pas prêtes, lorsque l'adulte est
  au temps « Relire », alors le PDF de travail lui est proposé et il
  l'obtient ; au temps « Vérifier les chemins », la commande n'est pas affichée.
- **F11-AC72 — Arrivée fermée, puis toujours accessible (révisé) :** étant
  donné neuf problèmes bloquants et une étape « Imprimer et partager »
  jamais ouverte, lorsque l'adulte la choisit, alors elle ne s'ouvre pas et
  dit ce qui reste ; étant donné cette étape ouverte et un livre partagé,
  lorsque S028 est rouverte aux élèves, alors l'étape reste accessible, la
  mise à jour du partage est refusée avec son motif, la version partagée
  reste lisible et l'adulte peut retirer le partage.
- **F11-AC108 — Coche de l'étape d'arrivée :** étant donné un livre partagé
  sans PDF définitif, à jour, alors « Imprimer et partager » porte sa coche ;
  lorsqu'une coquille est corrigée, alors la coche laisse place au triangle et
  l'étape propose « Mettre à jour le partage » ; étant donné un PDF définitif
  à jour et une version partagée en retard, alors l'étape n'est pas cochée.
- **F11-AC73 — Coche (révisé) :** étant donné un temps « Vérifier les
  chemins » auquel il reste un choix sans destination et un passage
  inaccessible depuis le départ, lorsque l'adulte désigne la destination,
  alors l'étape garde son numéro et sa marque, et la tâche « Passages à
  confirmer » indique un point ; lorsqu'il répond « C'est voulu » pour le
  passage inaccessible, alors l'étape n'a plus de marque et « J'ai vérifié
  les chemins » devient possible ; lorsqu'il le déclare, alors l'étape
  porte une coche (révisé le 4 octobre 2026).
- **F11-AC75 — Acceptation durable :** étant donné S043, inaccessible depuis
  le départ et acceptée, lorsque l'adulte y corrige une coquille, alors
  l'acceptation tient ; lorsqu'un choix vient à y mener puis est supprimé,
  alors l'avertissement est de nouveau à traiter.
- **F11-AC76 — Scène rouverte après la mise en page :** étant donné les
  quatre étapes ouvertes, lorsque l'enseignant rouvre le travail élève de
  S028, alors « Relire » perd sa coche et indique « 1 scène à finir » dans
  sa première tâche,
  « Mettre en page » reste accessible avec ses retouches, et le PDF définitif
  est refusé jusqu'à la nouvelle déclaration « prête ».
- **F11-AC77 — La mise en page me convient :** étant donné « Relire » et
  « Vérifier les chemins » terminés, lorsque l'adulte déclare « La mise en
  page me convient » sans avoir rien retouché, alors « Mettre en page »
  porte une coche, « Imprimer et partager » s'ouvre et le PDF définitif peut
  être demandé.
- **F11-AC78 — Scènes à finir renvoyées au Suivi :** étant donné quatre
  scènes non déclarées prêtes, lorsque l'adulte est au temps « Relire »,
  alors il lit « 4 scènes à finir » sans leur liste, et ce décompte ouvre le
  Suivi filtré sur ces quatre scènes.
- **F11-AC79 — Aide à l'ouverture d'une étape (révisé le 4 octobre
  2026) :** étant donné un enseignant qui ouvre « Vérifier les chemins »,
  lorsque l'étape s'affiche, alors il voit son titre, quelques questions,
  la case « Ne plus afficher » et « Commencer » ; lorsqu'il coche la case,
  alors l'étape s'ouvre ensuite directement et le bouton d'aide rouvre cet
  écran.
- **F11-AC80 — Aperçu limité au récit :** étant donné un livre dont les
  pages de présentation occupent les pages 1 à 4, lorsque l'adulte est au
  temps « Relire », alors l'aperçu commence au passage 1, page 5 ; à
  « Mettre en page », il montre le livre depuis la page 1 (révisé le
  4 octobre 2026).
- **F11-AC84 — Image peu définie à « Relire » :** étant donné le dessin de
  S014, peu défini à 60 % de largeur, lorsque l'adulte est à « Relire »,
  alors la tâche « À confirmer » le lui présente avec « Garder ainsi », et
  « Mettre en page » ne s'ouvre pas tant qu'il n'a ni réduit l'image ni
  répondu, puis déclaré « J'ai relu le livre » (accordé le 15 octobre
  2026) ; à « Mettre en page », aucun défaut ne lui est présenté.
- **F11-AC85 — Scène ouverte depuis un point, puis refermée :** étant
  donné S029, sans choix ni fin, lorsque l'adulte est à « Vérifier les
  chemins », alors l'étape lui dit « Cette scène est une impasse. » à côté
  de l'aperçu ; lorsqu'il choisit « Ouvrir la scène », alors la
  scène s'affiche à côté de l'aperçu placé sur son passage ; lorsqu'il la
  ferme, alors il retrouve la liste des points de l'étape.
- **F11-AC86 — Doute sur l'ordre :** étant donné des passages réordonnés,
  lorsque l'adulte allonge S028 de dix lignes, alors la section « Ordre
  des passages » des réglages porte une marque et « La mise en page me convient » ne
  peut pas être déclarée ; lorsqu'il répond « Garder cet ordre »,
  alors la marque disparaît, aucun numéro ne change et la déclaration
  redevient possible.
- **F11-AC89 — Septembre sans alerte :** étant donné trente-neuf scènes à
  finir et deux passages auxquels aucun chemin ne mène, lorsque l'adulte
  ouvre la destination Livre, alors « Relire » porte une horloge, aucune
  étape ne porte de triangle, et les deux
  passages figurent dans la tâche « Passages à confirmer ».
- **F11-AC90 — Tâche vide gardée :** étant donné un livre sans erreur
  grave dont toutes les scènes sont prêtes, lorsque l'adulte ouvre
  « Relire », alors la tâche « Erreurs graves » est affichée, cochée, et
  « Lire et corriger » garde son rang.
- **F11-AC92 — Deux volets :** étant donné « Mettre en page » ouverte,
  lorsque l'adulte fait défiler les réglages jusqu'aux pages de début et de
  fin puis choisit « Aperçu », alors il voit le livre depuis la page de
  titre et le parcours des pages peu remplies ; lorsqu'il revient à
  « Réglages », alors il retrouve l'endroit qu'il avait quitté ; les deux
  onglets et « La mise en page me convient » sont restés en vue.
- **F11-AC91 — Déclaration gardée :** étant donné « J'ai relu le livre »
  déclaré, lorsque S028 est rouverte puis de nouveau déclarée prête, alors
  « Relire » retrouve sa coche sans nouvelle déclaration.
- **F11-AC88 — « J'ai relu le livre » :** étant donné un livre dont toutes
  les scènes sont prêtes, sans erreur grave ni point à confirmer, lorsque
  l'adulte ouvre « Relire », alors l'étape porte encore son numéro et la
  tâche « Lire et corriger » lui propose « J'ai relu le livre » ; lorsqu'il
  le déclare, alors l'étape porte une coche ; étant donné quatre scènes à
  finir, alors la déclaration ne peut pas être posée et l'écran dit
  pourquoi.
- **F11-AC87 — Exclure depuis la scène :** étant donné S061, seule scène à
  finir, lorsque l'adulte l'ouvre depuis le Suivi filtré et choisit
  « Exclure du livre » dans son menu, alors elle porte le repère « hors du
  livre », « Relire » n'a plus de scène à finir, et il revient au livre
  d'un geste.

**Validation :** le porteur valide le cadre le 3 octobre 2026, puis l'ordre
des étapes, les tâches, ce qui se valide, la répartition des réglages et
l'aide, le même jour, après la critique d'ergonomie de la maquette. Il
décide les révisions du 4 octobre 2026 après une seconde critique, puis,
après une troisième le même jour, dont les deux lectures rendent les notes
de la deuxième (29/40 et 27/40), il confirme les choix restés en
proposition, retient cinq améliorations, puis décide les deux volets de
« Mettre en page ».

**Questions ouvertes :** textes des écrans d'aide ; retouche de l'adulte
qui ne justifie pas un doute sur l'ordre des passages ;
effet d'un réglage
de « Texte et pages » sur l'aperçu pendant qu'on le règle. Tranchés le
15 octobre 2026 : l'avertissement apparu après l'ouverture de « Mettre en
page » ne bloque pas le PDF définitif
([F11.2](#f112--pdf-de-travail-et-pdf-définitif), « Une seule règle ») ; la
déclaration est requise pour ouvrir « Mettre en page », F11-AC63 et AC84
étant accordés.

## F12 — Lecture en ligne et diffusion volontaire

### F12.1 — Partager une version du récit

**Révisé le 25 octobre 2026 par [F15](#f15--bibliothèque-publique-des-livres) :**
le partage propose deux façons, privée (« À mes classes », lue par les
élèves avec leur compte, à la maison comprise) et publique (la
bibliothèque) ; le lien de lecture seul ne se crée plus. Les règles
ci-dessous valent pour la version partagée privée ; ce qu'elles disent du
lien de lecture vaut pour la lecture de `/lire`, que gardent les livres de
la bibliothèque, et n'est plus proposé à l'adulte. **Révisé de nouveau le
17 novembre 2026 ([F15](#f15-lien-familles)) :** le lien de lecture revient
dans la voie privée, sous le nom « Lien pour les familles », à côté des
comptes des élèves ; les règles ci-dessous sur le lien valent de nouveau
pour lui.

**Périmètre confirmé :** le lecteur en ligne et le partage facultatif prévus
au brief font partie de la première livraison, en complément du PDF.
Le porteur souhaite permettre la lecture plaisir d'un livre terminé sans
achat d'un exemplaire imprimé. La relecture et les vérifications avant
publication relèvent des outils de travail, selon F09 et F11.
Les perspectives de vitrine
et de bibliothèque sont mises de côté selon F12.2 ; elles ne conditionnent pas
la poursuite du cadrage de ce lecteur.

**Règles acquises du brief, applicables à cette première livraison :**

- Le partage résulte d'une action volontaire de l'adulte : enseignant
  responsable en classe, auteur adulte en mode personnel. L'utilisation de
  l'application, une soumission élève ou une validation de scène ne partagent
  pas automatiquement le récit.
- L'adulte choisit une version terminée et validée à partager. Un livre
  inachevé n'est pas accessible en lecture plaisir. Le lecteur y accède sans
  compte et ne reçoit pas d'accès à l'espace de travail du projet.
- Une modification du travail courant ne change pas silencieusement la
  version partagée ; sa mise à jour reste un acte distinct, dont le parcours
  sera précisé avant réalisation.
- Le partage ne donne pas accès aux données de classe, aux retours privés
  ni à la préparation du récit. La présence éventuelle d'informations
  personnelles dans le récit, les images ou les crédits est un sujet distinct
  à traiter avant diffusion ; cette séparation des espaces ne les anonymise pas.
- L'adulte peut retirer l'accès à la version partagée. Un lien non répertorié
  reste transmissible et ne constitue pas un accès privé authentifié.

**Articulation avec le test et le PDF :** la lecture plaisir porte sur une
version terminée ; la relecture d'un travail en cours et les vérifications
avant publication ne passent pas par sa mise à disposition aux autres lecteurs.
Le playtest conserve les limites de lecture de F09.1. Lire un
livre terminé en ligne ne prouve pas la qualité de sa composition imprimée
et ne nécessite pas d'en avoir commandé ou imprimé un exemplaire.
L'accès à un livre partagé entier peut révéler aux élèves des chapitres qu'ils
ne voyaient pas pendant l'écriture : l'adulte doit en tenir compte pour
préserver le suspense. Le principe d'exclusion des livres inachevés est acquis.

**Décision confirmée le 1er octobre 2026 — conditions du partage :** une version est partageable aux mêmes conditions de contenu
que le PDF définitif de [F11.2](#f112--pdf-de-travail-et-pdf-définitif) :
toutes les scènes incluses déclarées prêtes et aucun problème bloquant de
[F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif), sans
contournement. Avoir exporté un PDF définitif n'est pas exigé. Le partage
fige un instantané daté du contenu, indépendant des PDF ; il ne suit pas les
modifications ultérieures. L'application signale que le livre a changé depuis
la version partagée et indique si celle-ci et le dernier PDF définitif portent
sur le même état. Les avertissements propres à l'impression (résolution
d'image, mise en page) ne bloquent pas le partage. **Précisé le 15 octobre
2026** (entretien de l'étape 6) : une seule règle calcule ces conditions et
celles du PDF définitif
([F11.2](#f112--pdf-de-travail-et-pdf-définitif), « Une seule règle ») ;
une image manquante ou illisible bloque aussi le partage, le lecteur en
ligne ne devant pas montrer un trou, ce qui règle la question que le plan
gardait pour l'étape 7 ; le partage demande que « Imprimer et partager »
ait été ouverte une fois, et non que « Mettre en page » porte encore sa
coche : un doute sur l'ordre des passages ne le bloque pas.

**Décision confirmée le 16 octobre 2026 — ce que fige la version partagée**
(entretien de l'étape 7 du [plan](plan.md#étape-7--partager-et-lire-en-ligne)) :
l'instantané fige ce que le lecteur voit : les textes tels que le livre les
imprime, sans notes ni références ; les numéros des passages tels que la
composition les donne, ordre des passages et numéros fixés compris ; les
images ; les pages de présentation avec les réglages propres au partage ; la
feuille d'aventure, les « Règles du jeu » et le dé. Les réglages qui ne
servent qu'à l'impression (police, taille, marges, bas de page) n'en font
pas partie.

- **« Le livre a changé depuis la version partagée »** ne s'affiche que si ce
  que le lecteur verrait change. Une marge, une police ou une taille
  retouchées ne le déclenchent pas.
- **Comparaison avec le dernier PDF définitif :** elle porte sur le même
  contenu, dit « le même texte » ou non, et non sur la mise en page. Un PDF
  définitif garde pour cela l'empreinte de ce contenu ; un PDF produit avant
  l'étape 7, qui ne l'a pas, est dit sans comparaison possible.
- **Alternative écartée :** comparer tout le livre imprimé, qui aurait
  annoncé un livre « changé » pour une marge retouchée.

- **F12-AC21 — Retouche d'impression sans effet :** étant donné un livre
  partagé, lorsque l'adulte élargit la marge extérieure, alors l'étape
  « Imprimer et partager » ne dit pas que le livre a changé depuis la version
  partagée ; lorsqu'il corrige une coquille dans une scène, alors elle le dit.
- **F12-AC22 — Même texte que le PDF :** étant donné un PDF définitif du
  18 juin et une version partagée du 19 juin faite sans autre modification
  qu'une marge, alors l'étape dit qu'ils ont le même texte ; après un
  « Réordonner les passages » partagé sans nouveau PDF, alors elle dit
  qu'ils diffèrent.
- **F12-AC23 — Numéros figés :** étant donné une version partagée où
  « La salle des brumes » porte le n° 38, lorsque l'adulte réordonne les
  passages sans mettre à jour le partage, alors le lecteur en ligne lit
  toujours le n° 38 et l'énigme qui y mène fonctionne.

**Confirmé le 3 octobre 2026 — copie datée :** le porteur a envisagé une
lecture en direct du travail courant, avec un livre « momentanément
indisponible » pendant qu'une scène est rouverte. Il garde l'instantané :
les lecteurs ne voient jamais un livre en travaux, le rappel avant
diffusion garde son sens et un lecteur ne voit pas ses choix changer en
cours de lecture. Le partage se fait depuis l'étape « Imprimer et
partager » de [F11.6](#f116--trois-temps-pour-préparer-le-livre), ouverte
après la déclaration « La mise en page me convient » ; une fois ouverte,
elle ne se referme pas, de sorte que le retrait et le changement de lien
restent toujours accessibles.

**Décisions confirmées le 1er octobre 2026 — lien, mise à jour et retrait :**

- **Une version à la fois :** une histoire a au plus une version partagée
  lisible. Les lecteurs ne voient ni historique ni choix entre versions ; le
  retour à une version partagée antérieure n'est pas prévu dans la première
  livraison.
- **Lien de lecture stable :** le lien reste le même d'une mise à jour à l'autre.
- **Mettre à jour :** action explicite de l'adulte, qui revérifie les
  conditions du partage et remplace le contenu sous le même lien. Si les
  conditions ne sont plus remplies, la mise à jour est refusée et la version
  précédemment partagée reste lisible.
- **Retirer :** le lien affiche une page neutre indiquant que le livre n'est
  plus partagé, sans titre, classe ni auteurs. Un nouveau partage réactive le
  même lien.
- **Changer de lien :** action distincte qui invalide l'ancien lien et en crée
  un nouveau, par exemple après une diffusion non souhaitée, sans interrompre
  le partage.

**Décision confirmée le 1er octobre 2026 — énigmes dans le lecteur en ligne :**
conformément à [F05.1](#f051--liaisons-cachées-par-énigme), le lecteur permet
de rejoindre la suite d'une liaison cachée.

- **Numéros visibles :** dans un récit à choix, le lecteur en ligne affiche
  discrètement le numéro de chaque passage, tel que la composition le donnait
  dans l'instantané partagé. Une même énigme fonctionne ainsi sur papier et en
  ligne, y compris si elle s'appuie sur le numéro du passage lu.
- **Saisie :** une scène portant une liaison cachée propose de saisir le numéro
  trouvé. Seuls les numéros des liaisons cachées de cette scène sont acceptés ;
  un autre numéro ne permet pas de rejoindre un passage quelconque.
- **Retour :** une mauvaise réponse est signalée au lecteur, qui peut
  réessayer sans limite ni pénalité ; la solution n'est pas révélée.
- **Issue en cas d'échec :** elle relève de l'auteur, qui prévoit un choix
  ordinaire du type « Si tu n'as pas trouvé, rends-toi au… ». Un passage piège
  reste possible par une seconde liaison cachée portant son propre numéro.
  Une scène dont la seule suite est une liaison cachée est signalée par
  l'avertissement non bloquant de
  [F09.2](#f092--contrôles-des-chemins-avant-le-pdf-définitif), rappelé au
  moment du partage.

- **F12-AC13 — Bonne et mauvaise réponse :** étant donné « La porte aux
  symboles » dont la liaison cachée mène au n° 38, lorsque le lecteur saisit
  36, alors il est informé que ce n'est pas le bon numéro et reste sur le
  passage ; lorsqu'il saisit 38, alors il lit « La salle des brumes ».
- **F12-AC14 — La case de l'énigme ne sert pas de saut :** étant donné la
  même scène et un passage n° 12 sans liaison cachée depuis celle-ci,
  lorsque le lecteur saisit 12 dans la case de l'énigme, alors il n'y est pas
  conduit. *(Révisé le 15 novembre 2026 : le saut par numéro existe
  désormais, à part, ci-dessous ; la case de l'énigme reste stricte.)*

La disposition de la saisie est proposée dans la
[maquette](design.md#partage-et-lecteur-en-ligne).

<a id="f12-aller-au-passage"></a>
**Décision confirmée le 15 novembre 2026 — « Aller au passage » :** dans un
récit à choix, le lecteur en ligne permet de se rendre à un passage en
donnant son seul numéro. Le besoin vient des feuilles de recherche : la classe
lit le livre en ligne et y retourne pour étudier telle ou telle situation,
citée par son numéro. Cela révise F12-AC14, qui interdisait tout saut par
numéro pour protéger les énigmes.

- **Où :** en tête du menu « Parcours », « Aller au passage n° », un champ et
  une flèche ; sur la page de titre, un lien discret « Aller à un passage »,
  qui ouvre le même champ et commence la lecture à ce numéro, ou poursuit
  par lui la lecture retenue, s'il y en a une. Le récit
  classique n'en a pas : son « Sommaire » mène déjà à chaque chapitre.
- **Dans le parcours :** le saut compte comme un choix. Le passage rejoint
  s'ajoute au parcours, « Revenir au passage précédent » ramène là où l'on
  était, et la lecture retenue continue au passage rejoint. Pas de mode
  « consultation » à part : le retour libre en tient lieu. La feuille
  d'aventure ne change pas.
- **Énigmes :** un lecteur peut contourner une énigme en essayant des
  numéros, comme dans un livre imprimé, où l'on tourne les pages à sa guise.
  C'est accepté, sans exception pour les passages qu'on n'atteint que par une
  énigme : une feuille de recherche peut les faire étudier, et un refus
  serait incompréhensible. La case de l'énigme reste à part et garde sa
  règle (F12-AC13, AC14).
- **Numéro absent :** « Il n'y a pas de passage 312 dans ce livre. », et le
  lecteur reste où il est.
- **Lecteurs concernés :** tous les lecteurs du livre partagé (par le lien,
  côté élève, bibliothèque publique), sans réglage de l'adulte.

- **F12-AC27 — Aller au passage :** étant donné Bilal au passage 3 d'un récit
  à choix, lorsqu'il ouvre « Parcours » et demande le n° 14, alors il lit le
  passage 14, et « Revenir au passage précédent » le ramène au 3 ; lorsqu'il
  demande le n° 312, qui n'existe pas, alors une phrase le lui dit et il reste
  sur le passage ; étant donné la page de titre, lorsqu'il demande le n° 14
  par « Aller à un passage », alors la lecture commence au passage 14.

**Décisions confirmées le 1er octobre 2026 — présentation du lecteur :**

- **Retour en arrière libre :** le lecteur peut revenir au passage précédent
  et à tout passage déjà lu de son parcours, sans limite ni pénalité.
- **Reprise d'une lecture interrompue :** en rouvrant le livre, le lecteur peut
  reprendre où il s'était arrêté ou recommencer. Par le lien de lecture, sans
  compte, la reprise est retenue par l'appareil. Pour un élève identifié, elle
  est liée à son profil si c'est réalisable, afin de fonctionner sur un poste
  partagé ; la faisabilité reste à vérifier, avec repli sur l'appareil.
- **« Comment lire ce livre » à l'écran :** la partie qui explique la
  navigation est fournie par l'application, adaptée à la lecture en ligne et
  affichée lorsque le livre comporte cette page ; l'adulte ne la modifie pas,
  et la page imprimée de F11.4 reste modifiable. **Amendement du 2 octobre
  2026 :** lorsque l'adulte a écrit des « Règles du jeu », elles suivent ce
  texte à l'écran, identiques à celles du livre, et restent accessibles
  pendant toute la lecture selon [F04.2](#f042--objets-de-lhistoire).
- **Choix affichés comme dans le livre :** le lecteur en ligne affiche les
  phrases de choix du livre, numéros compris, selon
  [F05](#f05--retrouver-les-scènes-et-relier-les-choix) ; le renvoi y est
  activable. Cette règle remplace l'absence de numéro envisagée plus tôt le
  même jour, qui laissait des phrases incomplètes.
- **Récit classique :** un chapitre par écran, dans l'ordre de F03.1, sans
  marque de fin à la dernière page.
- **Rappel à chaque activation :** le rappel de F12-AC17 est confirmé au
  premier partage, à chaque mise à jour et à chaque activation d'un canal, y
  compris pour une version déjà partagée par l'autre canal : c'est une
  diffusion vers de nouveaux lecteurs.

- **F12-AC18 — Retour libre :** étant donné un lecteur arrivé au passage 14
  après les passages 1, 3 et 7, lorsqu'il demande à revenir au passage 3, alors
  il le relit et peut y faire un autre choix.
- **F12-AC19 — Reprise sans compte :** étant donné une personne qui a quitté
  le lien de lecture au passage 23, lorsqu'elle rouvre ce lien sur le même
  appareil, alors elle peut reprendre au passage 23 ou recommencer au début.
- **F12-AC20 — Second canal :** étant donné une version déjà lisible par les
  classes, lorsque l'enseignant active le lien de lecture, alors le lien n'est
  pas créé avant qu'il ait confirmé le rappel.

**Décision confirmée le 1er octobre 2026 — auteurs et classe dans la version
partagée, révisée le 3 octobre 2026 pour ses valeurs par défaut :** l'adulte
règle au moment du partage ce que la version partagée montre des auteurs
([F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture)).

- Le titre et le sous-titre sont toujours affichés.
- La ligne « classe ou auteur, année » de la page de titre et la page des
  auteurs sont affichées par défaut lorsque le livre les comporte ; l'adulte
  peut retirer chacune.
- L'adulte peut modifier ces textes pour le partage, par exemple « Une classe
  de CM2 », sans changer le livre imprimé.
- Au moment du choix, l'application rappelle qu'un lien de lecture reste
  transmissible.
- Le choix vaut pour la version partagée, donc pour les deux canaux de
  [F12.3](#f123--lecture-des-anciens-livres-par-les-autres-classes) ; un
  réglage par canal est différé.
- En mode personnel, l'auteur adulte choisit de la même façon d'afficher ou
  non son nom.

**Décision révisée le 3 octobre 2026 — même contenu que le livre :** à la
demande du porteur, la version partagée montre par défaut les mêmes pages de
présentation que le livre, sans distinction entre le livre et la lecture en
ligne : page de titre avec sa ligne « classe ou auteur, année », page des
auteurs avec les prénoms, page de fin, qu'elles soient composées d'après un
modèle ou remplacées par une image selon
[F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture). Une
page en image s'affiche comme une image pleine page du récit. Motif du
porteur : afficher des prénoms d'élèves n'est pas un problème, et un contenu
identique est plus simple. La règle du 1er octobre, qui désactivait par
défaut la ligne de classe et la page des auteurs, est remplacée ; une
désactivation par défaut des pages en image, proposée pendant l'entretien,
est écartée.

- **Ce qui demeure :** l'adulte peut encore retirer la ligne de classe ou la
  page des auteurs de la version partagée ; pour une page en image, le
  retrait porte sur la page entière. **Révisé le 16 octobre 2026**
  (entretien de l'étape 7) : seule la ligne de classe reçoit un texte propre
  au partage ; la page des auteurs s'affiche comme dans le livre ou ne
  s'affiche pas, sans seconde liste de prénoms à tenir d'accord avec la page
  imprimée. Qui ne veut pas des prénoms en ligne retire la page. Le
  rappel de F12-AC17 sur les noms, les photos et les autorisations des
  familles reste confirmé avant chaque partage.
- **Formes propres à l'écran :** la feuille d'aventure et « Comment lire ce
  livre » gardent en ligne la forme décidée en F04.2, en F11.4 et ci-dessous.
- **Conséquence signalée :** par défaut, des prénoms et le nom d'une classe
  figurent derrière un lien transmissible sans compte. Pour d'autres
  enseignants que le porteur, les obligations de leur école à ce sujet ne
  sont pas vérifiées ; elles relèvent de l'étude différée en F12.2.

**Décision confirmée le 1er octobre 2026 — informations personnelles dans le
récit et les images :** leur vérification relève de l'adulte ; l'application
l'aide à relire sans détecter ni anonymiser.

- **Prévisualisation :** avant d'activer un canal, l'adulte peut consulter la
  version telle que le lecteur la verra.
- **Rappel confirmé :** avant chaque partage et chaque mise à jour, l'adulte
  confirme un court rappel portant sur les noms et prénoms réels dans le
  récit, les photos où des personnes sont reconnaissables, les images dont il
  n'a pas les droits et, en mode classe, les autorisations des familles.
  Cette confirmation n'est pas un recueil d'autorisations ; le circuit
  d'accords reste différé en F12.2.
- **Aucune détection automatique** de noms ou de visages, et aucune promesse
  d'anonymisation. Une recherche des prénoms et noms des élèves inscrits dans
  le texte reste une piste non retenue pour la première livraison.
- **Non-référencement :** les pages du lien de lecture demandent aux moteurs
  de recherche de ne pas les indexer, sans que cela rende le lien privé.
- **Crédits :** aucune fonction de crédits d'images n'est créée pour ce
  parcours ; un éventuel crédit s'écrit dans la page de fin.

- **F12-AC15 — Même contenu par défaut (révisé le 3 octobre 2026) :** étant
  donné un livre de classe dont la page de titre imprimée porte « Classe de
  CM2 de l'école Jean-Moulin, 2026 » et une page des auteurs de 25 prénoms,
  lorsque l'enseignant partage sans modifier les réglages proposés, après
  avoir confirmé le rappel, alors la version partagée affiche le titre, le
  sous-titre, cette ligne et les prénoms, comme le livre ; lorsqu'il retire
  la page des auteurs pour le partage, alors les prénoms n'y figurent plus
  et le livre imprimé est inchangé. Une page de titre en image s'y affiche
  telle quelle.
- **F12-AC16 — Formule propre au partage :** étant donné le même livre,
  lorsque l'enseignant remplace la ligne de classe par « Une
  classe de CM2 » pour le partage, alors le lecteur en ligne voit cette
  formule et le PDF définitif conserve la mention imprimée.
- **F12-AC17 — Rappel avant partage :** étant donné une version remplissant
  les conditions du partage, lorsque l'adulte demande à la partager ou à la
  mettre à jour, alors aucun canal n'est activé ni mis à jour avant qu'il ait
  confirmé le rappel sur les informations personnelles et les droits.

**Variantes :** le lecteur suit les choix d'un récit à choix et l'ordre du
récit défini en F03.1 dans le mode classique. Le mode personnel conserve le partage facultatif
et la séparation entre travail courant et version partagée, sans circuit de
validation du travail élève.

**Critères d'acceptation sur les règles acquises :**

- **F12-AC01 — Lecture sans exemplaire imprimé :** étant donné une version
  que l'adulte a partagée, lorsqu'une personne ouvre son accès de lecture,
  alors elle peut lire le récit sans compte et sans acheter le livre imprimé.
- **F12-AC02 — Travail courant distinct :** étant donné une version déjà
  partagée, lorsque l'adulte corrige le récit dans le projet sans mettre à
  jour le partage, alors les lecteurs retrouvent la version précédemment partagée.
- **F12-AC03 — Retrait de l'accès :** étant donné une version partagée,
  lorsque l'adulte en retire l'accès, alors une nouvelle ouverture de cet
  accès ne permet plus de lire cette version sur le service. Cela ne promet
  pas l'effacement des copies déjà réalisées par des lecteurs.
- **F12-AC04 — Séparation du travail de classe :** étant donné un projet
  contenant des profils élèves, des commentaires de correction et une
  préparation du récit, lorsque le livre est partagé, alors le lecteur
  n'obtient pas accès à ces éléments par le partage.
- **F12-AC05 — Livre inachevé :** étant donné un récit encore en cours de
  rédaction ou de vérification avant publication, lorsque l'enseignant ou
  les élèves le relisent dans leurs outils de travail autorisés, alors cette
  relecture ne le rend pas accessible en lecture plaisir aux autres lecteurs.
- **F12-AC08 — Mise à jour sous le même lien :** étant donné une version
  partagée contenant « la brume s'épaissi » et la coquille corrigée dans le
  projet, lorsque l'adulte met à jour la version partagée, alors le lien déjà
  transmis aux familles affiche le texte corrigé.
- **F12-AC09 — Mise à jour refusée :** étant donné une version partagée et un
  projet dont une scène incluse a été rouverte aux élèves, lorsque l'adulte
  demande la mise à jour, alors elle est refusée avec le motif, et les lecteurs
  continuent de lire la version précédemment partagée.
- **F12-AC10 — Page de retrait neutre :** étant donné un partage retiré,
  lorsqu'une personne ouvre l'ancien lien, alors elle voit seulement que le
  livre n'est plus partagé, sans titre, nom de classe ni prénoms.
- **F12-AC11 — Changement de lien :** étant donné un lien diffusé sans l'accord
  de l'adulte, lorsqu'il change de lien, alors l'ancien lien affiche la page
  de retrait et le nouveau donne accès à la même version partagée.

**Décision confirmée le 2 octobre 2026 — feuille d'aventure et dé :** lorsque
l'histoire a une feuille d'aventure, le lecteur en ligne la propose au
lecteur, qui la remplit lui-même ; elle est conservée comme la reprise de
lecture, sans contrôle automatique, et peut comporter un dé. La feuille et
les actions de jeu font partie de l'instantané partagé. Règles et critères en
[F04.2](#f042--objets-de-lhistoire).

**Décision confirmée le 16 octobre 2026 — lecture en cours et mise à
jour** (entretien de l'étape 7) : la lecture retenue suit les passages par
leur identité stable, non par leur numéro. Après une mise à jour du partage,
si le passage où le lecteur s'était arrêté existe encore, « Continuer » l'y
ramène, même sous un autre numéro, et son parcours garde les passages qui
existent toujours ; sinon, seul « Recommencer au début » est proposé, avec
la phrase « Le livre a été mis à jour : la lecture reprend au début. ». La
feuille suit la règle de [F04.2](#f042--objets-de-lhistoire) (F04-AC43). La
reprise par profil de l'élève est retenue (V16) : sa lecture et sa feuille
sont gardées par la base pour son profil, la reprise sur l'appareil restant
celle du lien.

- **F12-AC25 — Continuer après une mise à jour :** étant donné Bilal arrêté
  au passage « La salle des brumes », n° 38, lorsque l'enseignant réordonne
  les passages, qui donnent à cette scène le n° 41, puis met à jour le
  partage, alors Bilal peut continuer à « La salle des brumes », lue sous le
  n° 41 ; étant donné une lectrice arrêtée sur une scène exclue du livre
  avant la mise à jour, alors seule la reprise au début lui est proposée,
  avec la phrase qui le dit.
- **F12-AC26 — Lecture d'un élève retenue par profil :** étant donné Alice
  arrêtée au passage 23 sur l'ordinateur 4, lorsqu'elle s'identifie la
  semaine suivante sur l'ordinateur 7 et rouvre le livre, alors elle peut
  continuer au passage 23 avec sa feuille.

**Décision confirmée le 16 octobre 2026 — adresse et code du lien**
(entretien de l'étape 7) : le lien se compose sur une adresse publique
réglée dans l'application, et non sur celle où l'adulte se trouve. Avant le
premier lien donné aux familles, le porteur ajoute dans Vercel un second nom
gratuit en `.vercel.app` portant le nom du produit (par exemple
`il-etait-une-classe.vercel.app`, si libre), l'ancienne adresse restant
valable. Le code du lien est court et se recopie à la main depuis un mot du
cahier de liaison : dix caractères, sans lettres ni chiffres ambigus, en
trois groupes ; les essais faux sont limités comme ceux des codes de classe
([F06.4](#f064--classe-de-référence-et-postes-partagés)), ce qui le rend
impossible à deviner. Un code inconnu mène à la même page neutre qu'un
partage retiré.

**Approfondissements différés :** réglage des auteurs par canal. Réglés le
20 octobre 2026 en F14 : la lecture reste gratuite ; un livre partagé reste
lisible tant que le compte existe et que l'adulte ne retire pas le partage ;
seule la version actuelle est gardée ; le pass étant payé une fois, aucune
fin d'offre ne coupe un lien ; diffuser par lien les textes et dessins des
élèves suppose l'autorisation écrite de leurs représentants légaux, dont
l'application fournit un modèle.

### F12.2 — Droits de diffusion et éventuelle vitrine du site

**Repris le 25 octobre 2026 en [F15](#f15--bibliothèque-publique-des-livres)**,
pour la bibliothèque publique ; ce qui suit reste la base de cette reprise.

**Sujet différé à la demande du porteur :** mettre de côté, pour l'instant,
les droits de diffusion, la vitrine et la bibliothèque. Ces sujets quittent
les priorités de l'entretien actuel. Cela ne valide aucune licence ni
proposition ci-dessous et ne constitue pas un abandon définitif. Le lecteur
en ligne et le partage facultatif de F12.1 restent retenus. Les éléments
suivants sont conservés à leur emplacement de référence pour une reprise
ultérieure, sans poursuivre leur approfondissement maintenant.

**Intention réexprimée par le porteur le 1er octobre 2026, non arbitrée :**
permettre à l'utilisateur, avec son accord, de rendre un livre public sur le
site. Bénéfices envisagés : vitrine du service, accès aux autres livres
publics en contrepartie, relecture avant publication par des lecteurs pouvant
laisser une note sur un passage. Les deux canaux de
[F12.3](#f123--lecture-des-anciens-livres-par-les-autres-classes) n'y font pas
obstacle : une publication sur le site pourrait devenir un canal supplémentaire
de la même version partagée, avec son propre accord. Points à instruire avant
toute décision : accord des élèves et de leurs représentants légaux en plus de
celui de l'enseignant, liberté de cet accord si une contrepartie y est
attachée, modération et signalement des contenus et des notes, compatibilité
de notes sur un livre non terminé avec l'exclusion des livres inachevés de F12.1.
Le porteur confirme le même jour que ce sujet reste hors de la première
livraison et de côté pour l'instant, à instruire dans un entretien dédié.
Recommandations conservées pour cette reprise : ne pas conditionner la lecture
des livres publics à la publication du sien ; traiter la relecture avant
publication comme une fonctionnalité séparée, sur invitation, avec des notes
visibles du seul adulte.

**Question non arbitrée, différée :** l'utilisation de l'application pourrait-elle
accorder à son exploitant un droit de publication sur le site ? Cette question
porte aussi sur un droit réservé à l'exploitant, même sans publication
automatique. Aucune licence de ce type n'est décidée. Elle serait à concilier
avec le partage volontaire et retirable déjà retenu.

**Périmètre géographique envisagé :** le porteur cite la France et d'éventuels
pays anglophones, sans avoir choisi ces derniers ni confirmé un lancement
simultané. La langue anglaise ne définit pas un pays de commercialisation.
Les éléments juridiques ci-dessous concernent le cadre français et européen,
sans conclure sur les autres pays. *(Le 28 novembre 2026, le porteur décide
d'ouvrir l'anglais, l'allemand, l'espagnol et l'italien ensemble, sous le
droit français, [F16](#f16--langues).)*

**Points de droit vérifiés le 26 septembre 2026, à prendre en compte dans
les futurs textes contractuels :**

- En France, l'auteur détient des droits du fait de sa création. Le fait
  d'utiliser un outil n'accorde pas à son exploitant un droit général de
  publication. Une autorisation contractuelle peut encadrer des exploitations,
  sous réserve des droits détenus et des exigences applicables ; le CPI
  prévoit notamment la délimitation des droits cédés et de leur exploitation.
  Sources : [CPI L111-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042814694/2026-05-28),
  [CPI L122-4](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006278911/2019-03-13)
  et [CPI L131-3](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006278958/2025-03-01).
- Le guide diffusé par Éduscol précise que la diffusion des créations des
  élèves mineurs nécessite leur autorisation et celle de leurs représentants
  légaux. L'accord de l'enseignant avec le service ne suffit donc pas à présumer
  qu'il détient toutes les autorisations utiles sur les textes et illustrations.
  Source : [diffuser des créations réalisées dans le cadre scolaire, fiche 5](https://eduscol.education.gouv.fr/media/73761/download?attachment=).
- Les droits d'auteur et le traitement des données personnelles sont deux
  questions distinctes. Selon la CNIL, inscrire un traitement dans les CGU
  ne le rend pas nécessaire à l'exécution du contrat. Lorsqu'un traitement
  repose sur le consentement, son caractère libre doit être préservé ; le
  consentement n'est cependant pas la seule base légale possible.
  Sources : [base légale du contrat](https://www.cnil.fr/fr/les-bases-legales/contrat)
  et [conditions du consentement](https://www.cnil.fr/fr/les-bases-legales/consentement).

**Proposition non arbitrée, conservée pour une reprise ultérieure :** prévoir
les autorisations nécessaires pour
héberger, afficher et exporter les contenus selon les actions demandées par
l'utilisateur ; demander séparément une autorisation facultative et délimitée
pour présenter un livre dans une vitrine publique ou une future bibliothèque.
L'autorisation de partager un lien ne vaudrait pas automatiquement autorisation
de sélectionner l'œuvre pour promouvoir le service. Pouvoir utiliser l'outil
et produire son PDF sans contribuer à la vitrine préserverait le choix
pédagogique de l'enseignant et la maîtrise de l'auteur en mode personnel.
Pour démarrer, quelques œuvres de démonstration dont les droits sont clarifiés
peuvent remplir cet objectif commercial sans imposer ce droit à chaque projet.

**Cas à éprouver :** une classe souhaite lire son livre en famille, mais
l'autorisation donnée pour une contribution ne couvre pas une vitrine
commerciale. Le fait que le professeur dispose d'un compte ne résout pas ce
décalage. Il faut respecter le périmètre autorisé ou renoncer à cette diffusion.

**À préciser avant réalisation de la diffusion :** titulaire et portée des
autorisations pour les différentes contributions, information de l'adulte,
recueil ou justification des accords, crédits et éventuelles données
personnelles, retrait et sélection éditoriale. Les clauses et le circuit
d'autorisation devront faire l'objet d'une vérification juridique adaptée
aux pays effectivement retenus. Aucune interface de collecte, bibliothèque
publique ou obligation de contribution à une vitrine n'est ici validée.

### F12.3 — Lecture des anciens livres par les autres classes

**Décision confirmée :** régler sur chaque histoire si les autres classes
peuvent lire une version terminée, avec partage désactivé par défaut.
Dans l'organisation retenue en F01.1, les autres classes désignent
d'abord celles du même enseignant ; cela ne crée pas un espace école partagé.

**Parcours confirmé :** rendre une version terminée du livre accessible aux
autres classes par une action explicite de l'enseignant sur cette histoire,
désactivée tant qu'il n'a pas choisi de la proposer en lecture. Réutiliser
la distinction entre version partagée et travail courant de F12.1 ; ne pas
donner accès à l'éditeur, aux retours de correction ou aux profils élèves.
Ne pas présenter un lien transmissible comme privé.

**Décision confirmée le 1er octobre 2026 — une version, deux canaux :** la
version partagée d'une histoire peut être proposée par deux canaux
indépendants, tous deux désactivés par défaut et montrant le même instantané :

- le **lien de lecture** sans compte de F12.1, pour les familles et l'extérieur ;
- la **lecture par les classes de l'enseignant**, accès authentifié depuis une
  entrée de lecture de l'espace élève, sans lien à distribuer.

Un livre peut ainsi être lu par les classes sans exister sous forme de lien
transmissible. La mise à jour et le retrait de F12.1 valent pour les deux
canaux ; chaque canal peut aussi être désactivé seul. Pour la première
livraison, ce canal ouvre la lecture à toutes les classes en cours de
l'enseignant, y compris celle qui a écrit le livre ; le choix classe par
classe est différé. Une classe est en cours tant que son année n'est pas
terminée ([F01.1](#f011--classes-années-et-éventuel-espace-école)).

**Décision confirmée le 16 octobre 2026 — livre écrit en mode personnel**
(entretien de l'étape 7) : le canal « À mes classes » est aussi proposé pour
un projet personnel, dès que le compte de l'adulte a au moins une classe en
cours, avec les mêmes règles que pour un livre de classe. Cas visés : un
livre-modèle qui fait découvrir le genre en début d'année, un livre écrit
pendant l'été. Dans les lectures de l'élève, un tel livre porte la ligne de
sa page de titre (le nom de l'auteur, si la version partagée l'affiche) au
lieu de « Écrit par ta classe ». Sans classe en cours, la ligne n'est pas
proposée. Alternative écartée : le lien seul, qui ferait sortir les élèves
de leur espace et retiendrait leur lecture sur le poste plutôt que par élève.

**Révisé le 25 octobre 2026 ([F15](#f15--bibliothèque-publique-des-livres)) :**
une classe terminée garde « Lire » jusqu'à sa suppression, et y trouve les
livres partagés « À mes classes » ; « Lire » montre aussi, après eux, les
livres de la bibliothèque de l'âge de la classe (F15-AC20).

**Révisé le 17 novembre 2026 ([F15](#f15-lien-familles)) :** les deux canaux
ci-dessus valent de nouveau, le lien de lecture s'appelant « Lien pour les
familles » ; il est proposé même sans classe en cours.

- **F12-AC24 — Livre personnel lu par les classes :** étant donné un récit
  personnel « Le phare » partagé « À mes classes » par un adulte qui a la
  classe en cours CM1-CM2, lorsqu'Alice ouvre ses lectures, alors elle y
  trouve « Le phare » sans la mention « Écrit par ta classe » ; étant donné
  un adulte sans classe en cours, alors le partage de son récit personnel ne
  propose que le lien (révisé le 25 octobre 2026 par F15 : la bibliothèque,
  le lien seul ne se créant plus ; révisé le 17 novembre 2026 : la
  bibliothèque ou le lien pour les familles, F15-AC22).

**Justification :** même terminé, un livre n'est pas nécessairement destiné
aux autres classes ; l'enseignant peut réutiliser une intrigue dont il souhaite
préserver la découverte. Une mise à disposition volontaire du livre entier
peut en revanche lever volontairement les limites de lecture de l'atelier.

**Critères d'acceptation :**

- **F12-AC06 — Ancien livre non partagé :** étant donné un ancien livre
  terminé mais non proposé aux autres classes, lorsque la nouvelle classe
  est créée, alors ce livre n'apparaît pas parmi ses lectures.
- **F12-AC07 — Lecture sans attribution de travail :** étant donné une version
  terminée proposée aux autres classes, lorsqu'un élève l'ouvre, alors il
  consulte le livre choisi sans obtenir de permissions de travail ni voir
  les corrections privées. Le retrait et les mises à jour suivent F12.1.
- **F12-AC12 — Lecture par les classes sans lien :** étant donné une version
  partagée dont seul le canal des classes est activé, lorsqu'un élève d'une
  classe de l'enseignant ouvre ses lectures après s'être identifié, alors il
  peut lire le livre ; aucun lien de lecture sans compte n'existe pour ce livre.

**Approfondissements différés :** choix des classes destinataires une à une
et validation détaillée de l'entrée « Lectures » proposée dans la maquette. Cette décision ne rouvre pas la vitrine ou la bibliothèque publique de F12.2.

## F13 — Assistance IA facultative

**Cadre commun, arbitré à l'entretien de l'étape 8, 16 octobre 2026 :**

- **Fournisseur et modèles.** Le fournisseur des textes se choisit par l'essai
  de qualité V17 du [plan](plan.md#étape-8--aides-ia), entre Claude
  Sonnet 5.5 et Opus 5.5 (API d'Anthropic) et GPT-5.6 Terra et Sol (OpenAI),
  avec en plus Claude Haiku 4.5 et GPT-5.6 Luna pour la correction, les titres
  et les prompts. Critères, dans l'ordre : le jugement du porteur à l'aveugle,
  aide par aide, puis le coût. Les images sont créées par OpenAI (F10.1).
  **Décidé par le porteur le 17 octobre 2026,** après l'essai : les textes
  par Claude, sur les crédits d'API de son forfait ; le modèle de chaque aide
  est réglé d'après l'essai (Opus 5.5 pour ce qui invente ou construit,
  Sonnet 5.5 pour le reste), voir l'[architecture](architecture.md#réalisation-de-létape-8-17-octobre-2026).
- **Lieu de traitement.** Le traitement aux États-Unis est accepté par le
  porteur, à l'ouverture comprise : « on va au plus simple et moins cher ». La
  question se reprendra si une école la pose.
- **Ce qui est transmis,** liste confirmée le 17 octobre 2026 :
  - correction : les paragraphes de récit de la scène ou de la sélection, sa
    consigne, les noms propres de l'histoire (personnages, objets) et, depuis
    le 26 octobre 2026, les cartes des personnages (F13-AC30) ;
  - consigne : l'indication de l'adulte, la Préparation, les titres et
    consignes des scènes voisines, le niveau des élèves ;
  - idées de choix : la consigne, le texte de la scène, le résumé du chapitre,
    les titres et consignes de ses scènes, les objets de l'histoire, la
    Préparation ;
  - Préparation, parties et chapitres : le carnet et le plan, sans texte
    d'élève ;
  - titre : la consigne ou le début du texte ;
  - écriture d'une scène vide (F13.6, ajouté le 17 octobre 2026) : ce que reçoit
    la consigne, plus le titre de la scène et la fin du texte des scènes qui y
    mènent, avec la phrase du choix ;
  - bloc de scènes (F13.7, décidé le 10 novembre 2026) : la demande de
    l'adulte, la Préparation, le résumé du chapitre, les titres, consignes
    et choix de ses scènes, le texte de la scène d'origine ; pour affiner,
    la proposition à l'écran, sa précision et ses réponses ;
  - images : l'idée d'illustration (écrite parfois par un élève), le texte de
    la scène, le style, les fiches et portraits des personnages retenus ;
  - couverture (décidé par le porteur le 26 octobre 2026, F11.4) : en plus de
    ce que reçoit une image, les textes que l'adulte coche pour les écrire sur
    la couverture, en les lisant, ligne de la classe comprise ; rien ne part
    sans ce geste, la case de la ligne étant décochée au départ.

  Ne partent jamais : le prénom ou le nom d'un élève, la classe, l'école, le
  nom de l'adulte (sauf les textes cochés pour la couverture, plus haut), les remarques, les encouragements, les codes. L'application
  tient un journal des appels sans leur contenu (date, aide, jetons, coût),
  qui sert au débit des étoiles et au budget (F14).
- **Jamais de refus faute de texte** (décidé par le porteur le 27 octobre
  2026, sur sa demande et sur recommandation) : une aide ne refuse jamais
  parce que rien n'est écrit ; sans indication, elle propose d'après ce que
  le projet sait déjà (Préparation, plan, chapitre et résumé, titre et
  consigne de la scène, scènes qui y mènent), et l'adulte retouche. Les
  propositions faites ainsi sont plus génériques, ce qui est accepté.
  **Les images partent seulement avec un prompt :** une image (scène,
  couverture, portrait, image d'un objet, repérage) ne se crée que d'après
  une description, une fiche visuelle ou un résumé écrits ; le bouton qui la
  crée reste éteint sans eux, et l'aide qui les écrit, elle, ne demande plus
  quelques mots. Deux clics donc, voulus par le porteur : d'abord le prompt,
  puis l'image. Cela révise les refus « Écrivez d'abord… » de F10.2 (fiche
  visuelle, description d'une image), de F13.2 à F13.6 et de la couverture
  (F11.4) ; le portrait sans fiche reste refusé (lot 7 de l'étape 8), sa
  fiche pouvant désormais se faire proposer sans description. Appliqué à la
  couverture au lot 1 de « Couverture faite sur le site » ; les autres aides
  forment un lot à part ([plan](plan.md#couverture-faite-sur-le-site-f114-f15)).
- **F13-AC32 — Toutes les aides, sans indication** (lot « Aides sans
  indication », 27 octobre 2026) : étant donné « Le pont de brume », une scène
  sans consigne ni texte, lorsque l'adulte demande « ✦ Formuler », le ✦ du
  titre, les idées de choix, « ✦ Écrire » ou « ✦ Proposer la description » de
  son image, alors chacune propose d'après le titre, les choix qui y mènent,
  le chapitre et la Préparation ; étant donné une Préparation vide,
  « Repérer les personnages » cherche dans le plan ; étant donné la carte
  « Brindille » sans description, « ✦ Préciser pour les images » propose une
  fiche ; « Créer son portrait » reste refusé tant qu'elle n'a pas de fiche,
  et une image de repérage tant que le chapitre n'a pas de résumé (« ✦ Proposer
  un résumé » y pourvoit).
- **F13-AC31 — Proposer sans indication :** étant donné « La lanterne du
  passeur », dont « Ce que montre la couverture » est vide et la Préparation
  sans univers, lorsque l'adulte demande « ✦ Proposer la description », alors
  une description est proposée d'après le titre, le plan et ce que la
  Préparation contient, sans message « Écrivez d'abord… » ; « ✦ Créer la
  couverture » reste éteint tant que le champ est vide.
- **Ce qui est transmis n'est pas dit à l'écran,** décision du porteur : la
  liste figure ici et, à l'ouverture, dans la politique de confidentialité.
- **Plafonds,** recommandation acceptée le 16 octobre 2026. Par aide : une
  seule demande à la fois par adulte, le bouton attendant la réponse (précisé au
  lot 8 de l'étape 8, le 18 octobre 2026, sur recommandation annoncée au porteur :
  une à la fois **par sorte**, une demande de texte et une création d'image pouvant
  attendre ensemble, jamais deux images, pour que l'image créée d'office à l'ajout
  d'un chapitre ne retienne pas l'aide suivante ; confirmé par le porteur le même jour ; puis,
  le même jour, à sa demande : les images se créent en parallèle, une seule à la fois pour un
  même élément, voir F10.1, « on demande, puis on continue son chemin ») ; une
  longueur de réponse bornée ; soixante secondes au plus, après quoi « L'aide
  n'a pas répondu. Le texte n'a pas changé. » **Révisé le 20 octobre 2026 à
  l'entretien de l'étape 9 (F14, « Aides IA sans quota ») :** les plafonds par
  adulte et par jour (soixante demandes de texte, vingt images, avec « Encore
  10 demandes aujourd'hui. » et « Les aides reviennent demain. ») et celui de
  trente euros d'images par mois sont retirés ; un solde d'étoiles par compte
  borne la dépense, débité du coût réel d'après le journal des appels, et une
  limite de dépense mensuelle se règle chez chaque fournisseur. La règle d'une
  demande à la fois par sorte est remplacée par une seule demande en cours
  pour un même élément. Un échec, une absence de réponse ou une limite atteinte ne
  modifient rien et laissent tout le travail sans IA possible.
- **Réglages des aides,** recommandation acceptée le 16 octobre 2026 : une
  rubrique « Aides IA » dans « Mon compte », valable pour tous les projets du
  compte, comme les réglages des fiches. Elle porte le degré de correction par
  défaut (F13.1) ; « Proposer les aides IA », allumé par défaut, qui, éteint,
  retire tous les boutons d'IA de l'application (projection devant la classe,
  travail sans IA) ; le niveau des élèves, du CE1 au CM2, plusieurs cases pour
  un cours double, qui règle le vocabulaire des consignes et des pistes
  (remplacé le 21 octobre 2026 par « Âge des lecteurs », réglé par projet,
  ci-dessous) ; « Images par création », une ou deux, et « Qualité des images »,
  automatique, normale ou haute (F10.2), ajoutés le 17 octobre 2026,
  « automatique » le 18.
- **« Pour l'IA, notre façon d'écrire »,** demande du porteur du 18 octobre 2026,
  recommandation retenue : une ligne libre dans les réglages du projet, vide par
  défaut (« vous, au présent, phrases courtes »), affichée quand les aides sont
  proposées. Elle part avec toutes les aides, dans la présentation de l'histoire,
  et prime sur le « tu » qu'elles supposent : un livre à plusieurs héros peut être
  écrit au « vous ». Écarté : des choix fermés « personne » et « temps », plus
  fiables mais limités à ces deux points. Les phrases de choix suivent par les
  formules « rendez-vous au 12 » et « allez au 12 » (F05).
  - **F13-AC28 — Façon d'écrire :** étant donné « vous, au présent » écrit dans les
    réglages du projet, lorsque l'adulte demande une aide, alors elle reçoit cette
    ligne comme la façon d'écrire voulue, qui prime ; vide, rien ne s'ajoute.
- **« Âge des lecteurs »,** décidé par le porteur le 21 octobre 2026 sur
  recommandation, à la place du « Niveau des élèves » de « Mon compte » : les
  noms de classes changent d'un pays à l'autre (France, Canada…), un livre
  personnel peut s'adresser à des adultes qui veulent un niveau relevé, et un
  même compte tient un livre de classe et un livre à soi. Un seul choix par
  projet, dans ses réglages, affiché quand les aides sont proposées :
  « 6 à 8 ans », « 8 à 10 ans » (par défaut), « 10 à 12 ans », « 12 à 15 ans »,
  « Adultes » ; un cours double prend la tranche qui le couvre. Toutes les
  aides le reçoivent dans la présentation de l'histoire, comme public du livre ;
  dans un projet de classe, il décrit aussi les élèves qui écrivent (correction,
  pistes, consignes, « ✦ Écrire »). La règle commune « rien d'inadapté » suit ce
  public : pour des enfants, rien de violent ni d'effrayant au-delà d'un frisson
  d'aventure. À la mise en place, chaque projet reçoit la tranche la plus proche
  des niveaux cochés de son adulte, « 8 à 10 ans » sans niveau coché. Écartés :
  un « niveau de langage » (simple, courant, soutenu), plus abstrait que l'âge ;
  les classes françaises doublées d'un âge, deux réglages pour une idée.
  - **F13-AC29 — Âge des lecteurs :** étant donné « La lanterne du passeur »,
    projet de classe réglé sur « 10 à 12 ans », lorsque l'adulte demande une
    correction, alors l'aide lit un texte « écrit par un élève de 10 à 12 ans » ;
    étant donné « Le grand voyage », projet personnel réglé sur « Adultes »,
    alors les aides écrivent pour des adultes, et non plus pour des enfants ;
    un projet neuf est réglé sur « 8 à 10 ans ».
- **Orienter l'IA,** demande du porteur du 17 octobre 2026 : partout où l'IA
  propose plusieurs éléments (idées de choix, de parties, questions et idées de
  la préparation), un champ facultatif permet de l'orienter. Si ce texte
  change, les propositions déjà reçues et pas encore montrées sont jetées, et
  une nouvelle demande part du nouveau contexte, au lieu de compléter la
  précédente.
- **Mode personnel,** recommandation acceptée le 17 octobre 2026 : toutes les
  aides sont offertes, sauf « Proposer des pistes », sans reprise par un élève ;
  la correction garde ses cinq degrés et corrige l'écriture d'un adulte, sans
  réglage de niveau ; l'aide à la consigne y rend une note d'intention pour
  soi, sans tutoiement ni « Décris : » (« La rencontre avec le passeur ; à
  faire sentir : sa lanterne, sa voix, la peur de Lou. ») ; l'atelier projeté
  n'existe pas en mode personnel.

### F13.1 — Aide de l'enseignant à la correction et à la réécriture

**Besoin confirmé :** l'enseignant peut demander une aide IA lorsqu'il corrige
le texte d'une scène. Cette aide complète la correction manuelle et la demande
de reprise par l'élève décrites en F07.1.

**Cadre acquis du brief :** l'assistance est facultative et bornée (par les étoiles
depuis le 20 octobre 2026, F14), l'application
reste utilisable sans elle, l'humain arbitre et aucune validation ou publication
ne devient automatique. Dans ce parcours de classe, la demande vient de
l'enseignant ; cela n'ouvre pas un accès IA aux élèves.

**Décision du 16 octobre 2026, entretien de l'étape 8 — degrés de correction :**
à la demande du porteur, un seul réglage, le **degré de correction**, de 1 à 5,
remplace les trois intentions. Chaque degré est nommé à l'écran :

| Degré | Nom | Intervention attendue |
| --- | --- | --- |
| 1 | Orthographe | Tout ce qui s'écrit mal, sans toucher à la phrase : les mots, les terminaisons de conjugaison quand l'intention est claire (« dormé » pour « dormait »), les accords, les homophones (a/à, sa/ça, et/est), les espaces autour de la ponctuation et la majuscule en début de phrase (« il le range ,et part . » → « Il le range, et part. »). |
| 2 | Orthographe et grammaire | Le degré 1, plus la ponctuation qui manque ou qui est en trop et les tournures mal construites (« il se dit que il ») ; c'était « Corriger les erreurs ». |
| 3 | Phrases plus claires | Répétitions, phrases trop longues, mots imprécis, sans rien changer à ce qui se passe ; c'était « Clarifier la formulation ». |
| 4 | Style | Vocabulaire plus riche, phrases plus fluides, mêmes événements. |
| 5 | D'après la consigne | Le texte de l'élève sert de base et s'améliore pour bien répondre à la consigne ; il peut recevoir ce que la consigne demande, sans événement ni personnage nouveau. |

**Révisé par le porteur le 17 octobre 2026, après l'essai de qualité :** une
terminaison de conjugaison fautive dont l'intention est claire (« dormé » pour
« dormait ») est une faute d'orthographe, fréquente chez les élèves, et se
corrige dès le degré 1, avec les accords et les homophones ; la grammaire du
degré 2 désigne les tournures mal construites. Le degré 1 ne change ni l'ordre
des mots ni la ponctuation.

**Longueur de la proposition, décidée par le porteur le 17 octobre 2026 :**
aux degrés 4 et 5, l'adulte règle la longueur pour la demande : la même par
défaut, « ×1,5 », « ×2 », ou environ un nombre de mots qu'il saisit (de 5 à
1 500), plus court comme plus long. Le réglage se trouve sous la liste des
degrés, qui reste ouverte quand on choisit le degré 4 ou 5 ; chaque facteur dit
en bulle ce qu'il donne en mots, et la proposition dit au pied « 34 → 70
mots ». Rien ne se garde avec le compte. La part du texte d'origine qui reste
est le choix de l'auteur : un adulte qui écrit pour lui peut faire écrire l'IA
autour de ses idées. La règle du degré 5 ne change pas : aucun événement ni
personnage nouveau ; l'IA allonge par la description, les sensations, les
pensées et les dialogues. Aux degrés 1 à 3, une correction ne change pas la
longueur. Remplace, aux degrés 4 et 5, « à peu près la même longueur, au plus
un tiers de plus » et « au plus quelques phrases par paragraphe », qui restent
le comportement par défaut. Écarté : « Plus court » parmi les facteurs, le
degré 3 resserrant déjà.

**Révisé par le porteur le même jour, à l'essai du lot 2 :** les fautes
d'espacement se corrigent dès le degré 1 (« il le range ,et part . » →
« Il le range, et part. », « quai.Le » → « quai. Le »), selon la typographie
française, avec la majuscule en début de phrase que montre son exemple. Le
degré 1 n'ajoute ni ne retire aucun signe de ponctuation : il déplace
seulement les espaces autour de ceux qui sont là. À l'écran, une faute
d'espacement se marque et se refuse comme une faute de mot.

Le degré 2 est le défaut d'un compte neuf ; l'adulte règle **son propre
degré par défaut** une fois pour toutes, à part, et le change en un clic pour
une demande, sans toucher à ce défaut, certains textes demandant plus de reprise
que d'autres (demande du porteur du 16 octobre 2026, qui remplace « le dernier
degré choisi est retenu »). Le degré 5 assouplit la décision ci-dessous, qui excluait
toute réécriture : il reste borné par la consigne, et la remise de l'élève reste
consultable (F13-AC04). « Suggérer des améliorations », qui ne réécrit rien,
quitte ce réglage : il devient « Proposer des pistes » dans la demande de
reprise, qui remplit la remarque de reprise que l'adulte retouche (F07.3).

**Décision remplacée, gardée pour mémoire :** trois intentions nommées, avec
« Corriger les erreurs » comme choix par défaut ; une réécriture créative
complète n'entrait pas dans ces actions pour la première livraison.

| Action | Intervention attendue | Limites retenues |
| --- | --- | --- |
| Corriger les erreurs | Orthographe, accords, conjugaison et ponctuation. | Conserver les idées et la formulation autant que possible ; ne pas embellir librement le texte. |
| Clarifier la formulation | Reformuler les phrases difficiles à comprendre. | Conserver les idées, le point de vue et les événements ; ne pas ajouter d'éléments narratifs. |
| Suggérer des améliorations | Donner à l'enseignant des pistes concrètes sur le passage. | Fournir des suggestions ; ne pas remplacer automatiquement le récit par une réécriture plus élaborée. |

Ces limites décrivent le résultat souhaité ; elles ne constituent pas une garantie
de conformité d'une sortie IA. Une relecture humaine reste nécessaire.

**Parcours retenu :** l'enseignant choisit un degré de correction, consulte la proposition
avant toute application, puis la rejette, la retouche ou l'applique explicitement.
La présentation précise de cette comparaison reste à définir.
L'application d'une correction ne vaut
pas validation du travail élève. Son effet pendant les finitions d'une scène
dont le travail élève est déjà validé relève de F11.1. Le texte source doit rester conservé
selon les règles de soumission de F07.1.

**Idée du porteur, 4 octobre 2026, non décidée — relecture des coquilles
du livre entier :** au temps « Relire » de
[F11.6](#f116--trois-temps-pour-préparer-le-livre), un bouton relèverait les
fautes possibles dans tout le livre, en option payante. Avis donné : l'idée
prolonge « Corriger les erreurs » à l'échelle du livre et vient au bon
moment ; elle devrait relever les fautes une à une, que l'adulte corrige ou
ignore, sans rien appliquer d'elle-même, et tolérer les noms inventés. À
instruire avant toute décision : ce qu'un correcteur orthographique sans IA
couvre déjà gratuitement, le coût d'exploitation d'un passage sur quarante
scènes, sa place dans l'offre de F14 (payée en étoiles, comme toute aide, si elle est retenue).

**Règles confirmées :**

- L'assistance à la correction ne modifie pas les destinations des choix,
  ne crée pas de scène et ne supprime pas une branche. Le traitement du
  libellé d'un choix reste à préciser.
- Aucun changement proposé n'est appliqué sans action de l'enseignant.

**Décisions du 16 octobre 2026, entretien de l'étape 8 — présentation et
application, recommandations acceptées :**

- **Accès :** un bouton « Corriger » dans l'en-tête de la copie, avec le degré
  à côté, plutôt qu'une fiche repliée dans la colonne de droite.
- **Ce qui part :** les seuls paragraphes de récit, de toute la scène ou de la
  sélection ; une sélection s'étend aux paragraphes entiers qu'elle touche
  (« Corriger la sélection »). Phrases de choix, actions de jeu, images et
  notes ne partent pas et restent intactes, ce qui tient F13-AC03 par
  construction. L'aide s'offre sur toute scène dont le texte n'est pas vide,
  quel que soit son état.
- **Degrés 1 à 3 :** les changements s'affichent dans la copie même, comme des
  corrections au stylo, chacun accepté ou refusé d'un clic ; puis « Garder les
  changements » (ceux qui ne sont pas refusés) ou « Laisser ». La retouche se
  fait ensuite dans le texte, comme d'habitude.
- **Degrés 4 et 5 :** le texte de l'élève et la proposition côte à côte, la
  proposition modifiable sur place ; puis « Mettre ce texte dans la scène » ou
  « Laisser ». Sur un téléphone, un onglet pour chacun.
- **Après application :** « Annuler » quelques secondes ; ensuite la version
  précédente (F08.2) et la remise de l'élève (F13-AC04) restent consultables ;
  l'état de la scène ne change pas.
- **Texte changé pendant la génération,** par un élève qui écrit par exemple :
  rien ne s'applique, et « Le texte a changé depuis la demande. Redemander ? »
- **« Proposer des pistes »,** sous le champ de la remarque de reprise : il
  remplit le champ s'il est vide, ou ajoute les pistes à la suite.

Écarté : la proposition au-dessus de la copie de la maquette, qui fait lire
deux fois une scène longue, et ses marques mot à mot, illisibles aux degrés 4
et 5.

**Propositions sur les exceptions :**

- Si le texte a changé pendant la préparation d'une proposition, celle-ci
  ne remplace pas silencieusement la nouvelle version ; articulation avec F08.1.
- Un échec de génération, une indisponibilité ou une limite atteinte ne modifie
  pas le texte existant et laisse la correction manuelle disponible.

**Justification :** une correction d'erreurs et une réécriture créative ont des
objectifs différents. Modifier fortement le vocabulaire ou ajouter des événements
peut changer la voix de l'élève et le travail que l'enseignant souhaite évaluer.
Une réécriture plus libre peut être utile à l'adulte, notamment en mode personnel,
mais elle restait hors des actions de correction retenues pour la première
livraison ; le degré 5, borné par la consigne, en ouvre une part le 16 octobre
2026, à la demande du porteur.

**Critères d'acceptation sur les éléments confirmés :**

- **F13-AC01 — Degré par défaut :** étant donné un adulte qui ouvre l'aide à
  la correction pour la première fois, lorsqu'il n'a pas choisi de degré, alors
  le degré proposé est 2, « Orthographe et grammaire » ; étant donné un adulte
  dont le degré par défaut est 3, lorsqu'il choisit le degré 5 pour une scène
  puis ouvre l'aide sur une autre scène, d'un autre projet compris, alors le
  degré proposé est 3.
- **F13-AC17 — Degré 1 :** étant donné « Le dragon dormé dans la grote. Il
  était très très grand. », lorsque l'adulte demande une proposition au degré 1,
  alors « dormé » devient « dormait » et « grote » devient « grotte » ; la
  répétition « très très », qui relève du degré 3, reste, et la phrase garde ses
  mots et sa ponctuation (révisé le 17 octobre 2026). Ce critère sert à
  évaluer la qualité des propositions, sans contrôle automatique du sens.
- **F13-AC20 — Espaces dès le degré 1 :** étant donné « il le range ,et part . »
  en tête de paragraphe, lorsque l'adulte demande une proposition au degré 1,
  alors elle rend « Il le range, et part. », chaque correction marquée dans la
  copie et refusable d'un clic ; aucune virgule ni aucun point n'est ajouté ou
  retiré (17 octobre 2026). La qualité se juge sur l'essai ; la marque et le
  refus se vérifient automatiquement.
- **F13-AC21 — Longueur demandée :** étant donné une scène de 80 mots, lorsque
  l'adulte choisit le degré 4 et « ×2 », alors la demande vise environ 160 mots
  et le pied de la proposition dit le nombre de mots avant et après ; lorsqu'il
  saisit « 300 » mots, alors la demande vise environ 300 mots ; aux degrés 1 à
  3, aucune longueur n'est demandée. Le modèle tient un ordre de grandeur, pas
  un compte exact : la qualité se juge sur l'essai (17 octobre 2026).
- **F13-AC02 — Proposition avant application :** étant donné une suggestion IA
  disponible, tant que l'enseignant ne l'a pas appliquée, le texte de la scène
  reste inchangé ; il peut refuser la proposition ou la retoucher.
- **F13-AC03 — Correction sans changement de parcours :** étant donné une
  scène comportant un choix vers B, lorsque l'enseignant applique une correction
  IA du texte, alors ce choix mène toujours à B, aucune scène n'est ajoutée
  ou supprimée et la scène corrigée n'est pas automatiquement validée.
- **F13-AC04 — Remise d'élève conservée :** étant donné un texte source soumis
  par un élève, lorsque l'enseignant applique une correction assistée, alors
  le texte de cette remise reste consultable dans sa forme antérieure.
- **F13-AC05 — Intention de reformulation :** étant donné « Il croit que le
  dragon dort », une proposition « Le dragon dort » ne satisfait pas l'action
  « Clarifier la formulation », car elle transforme une croyance en fait.
  Ce critère sert à évaluer la qualité des propositions ; il ne suppose pas
  qu'un contrôle automatique garantisse le respect du sens.
- **F13-AC30 — Personnages connus de la correction :** décidé par le porteur
  le 26 octobre 2026, après le livre d'exemple « Les passeurs de brume », où
  la correction au degré 5, qui ne recevait que les noms, a mis Lou au
  féminin dans 10 textes sur 24. Étant donné la carte « Lou (héros) : Lou a
  10 ans, c'est le fils de Marius… », lorsque l'adulte demande une
  correction, alors l'aide reçoit les cartes des personnages, comme
  « ✦ Écrire », et garde « il » pour Lou ; sans carte, rien ne s'ajoute.

**Questions ouvertes :**

- Traitement d'une scène complète ou d'un extrait ; contexte de récit autorisé
  transmis à l'aide et traitement des libellés de choix.
- Présentation des différences, application globale ou par modification et
  retour au texte précédent.
- Nouvelle proposition après modification, usage sur un texte déjà validé
  et traitement d'un changement du texte pendant la génération.
- Déclinaison de l'aide en mode personnel et exemples représentatifs pour
  évaluer correction, reformulation et suggestions.
- Limites d'utilisation et signalement des échecs. Fournisseur, qualité réelle,
  coût et modalités techniques seront à vérifier ultérieurement.

### F13.2 — Formuler une consigne et sa liste de vérification

**Besoin confirmé :** intégrer à la V1 une aide que le porteur utilise déjà
sur un site séparé. L'enseignant écrit une indication courte ; l'IA propose
une consigne bien formulée destinée aux élèves et une courte liste de points
pour les aider à rédiger, par exemple décrire les lieux ou les émotions du héros.

**Parcours retenu :** l'enseignant saisit son indication, demande l'aide,
relit la consigne proposée et la liste qui l'accompagne, puis les retouche,
les refuse ou les retient. Le contrôle humain et le caractère facultatif
de l'IA restent ceux du brief. Cette aide s'adresse à l'enseignant et produit
une consigne de travail ; elle ne vaut ni rédaction ni soumission d'un texte
par l'élève.

**Contexte :** les informations de préparation pertinentes déjà renseignées
dans l'application peuvent éclairer la demande, selon F02. Le niveau et les
objectifs pédagogiques peuvent également être utiles. Le principe de recueil
progressif et de demande de compléments est défini en F02 ; les informations
requises pour cette action et leur présentation restent à préciser.

**Proposition de cadrage :** améliorer la clarté et apporter des repères
concrets d'écriture sans inventer des événements, personnages ou raccords
qui remplaceraient les décisions de l'enseignant. La liste doit être adaptée
à la consigne, et non imposer les mêmes descriptions dans toutes les scènes.
La conformité réelle des propositions restera à éprouver sur des exemples.

**Décision du 9 novembre 2026, par le porteur — consigne et liste de
vérification :** la proposition rend deux éléments séparés, et non plus un seul
texte terminé par « Décris : ». La consigne : une ou deux phrases qui tutoient
l'élève, d'un vocabulaire d'élémentaire, sans liste. La liste de vérification :
deux à quatre éléments courts à l'infinitif, une majuscule et un point
(« Décrire le garde. », « Écrire le dialogue entre Lou et le passeur. »,
« Montrer ce que ressent Lou. »), que l'élève coche en se relisant. Ni l'une ni
l'autre n'ajoute d'événement ou de personnage absent de l'indication. La forme
s'inspire de la fiche « Consigne » dessinée dans le guide (partie 13).

> Sur le pont de brume, une silhouette apparaît : c'est le passeur. Raconte ce
> qu'il dit à Lou.
>
> *J'ai pensé à :*
> ☐ Décrire sa lanterne et son visage.
> ☐ Écrire ce qu'il dit à Lou.
> ☐ Montrer ce que ressent Lou.

Ce qui remplace le modèle du 16 octobre 2026 (« Décris : » suivi de deux ou trois
points, un seul texte imprimé tel quel) : les consignes déjà écrites sous cette
forme exacte sont converties à la migration `liste_de_verification`, en projet
de classe seulement (« – sa lanterne ; » devient « Décrire sa lanterne. ») ; tout
autre texte reste intact.

**Règles de la liste (décidées le 9 novembre 2026) :**

- **Où :** en projet de classe seulement, sous la consigne de la scène. En mode
  personnel, « Formuler » rend une note d'intention, sans liste.
- **Chez l'adulte :** chaque élément se récrit sur place ; « Ajouter un
  élément », ou Entrée dans un élément, en ajoute un ; la croix en retire un ;
  Retour arrière dans un élément vide le retire. Huit éléments au plus, 80
  caractères chacun ; un élément vide ne s'enregistre pas. Pas d'ordre à
  changer pour l'instant.
- **« ✦ Formuler » :** l'aide reçoit la consigne et les éléments déjà notés,
  dont elle garde l'idée. La consigne et la liste proposées se retouchent sur
  place ; « Utiliser » remplace les deux, et « Annuler » rend les deux.
- **Chez l'élève (F07.2) :** « J'ai pensé à : » et une case par élément, dans
  la fiche de la consigne, seulement dans son chapitre, comme la consigne. Il
  coche et décoche tant qu'il peut écrire la scène ; ses coches restent avec la
  scène, d'une séance à l'autre. Une coche tient au libellé : un élément récrit
  par l'adulte redevient à vérifier.
- **À la remise :** s'il reste des éléments sans coche, le pied de la copie le
  rappelle d'abord (« Tu n'as pas coché une case de « J'ai pensé à ». »,
  phrase simplifiée à la révision de novembre 2026, la liste désignée d'un
  cadre ambre), le bouton devient « Remettre quand même », et un second clic
  remet. Pas de blocage.
- **Chez l'adulte, en relisant :** les cases de sa liste montrent en vert ce que
  l'élève a coché (« Coché par Alice ») ; la consigne repliée porte « 1 sur 2
  coché » quand un élève s'occupe de la scène. L'adulte ne coche pas à la place
  de l'élève.
- **Fiches de rédaction (F07.4) :** sous la consigne, « J'ai pensé à » et une
  case vide par élément, que l'élève coche au crayon en se relisant sur papier.
- **Aides IA :** « ✦ Écrire », les titres et les idées de choix lisent la
  liste avec la consigne.

**Critères d'acceptation sur les éléments confirmés :**

- **F13-AC18 — Consigne et liste :** étant donné l'indication « le passeur
  apparaît sur le pont », lorsque l'adulte demande l'aide, alors la proposition
  tient en une ou deux phrases et en deux à quatre éléments à l'infinitif, sans
  personnage que l'indication, la préparation ou le chapitre ne nomment pas
  (révisé le 9 novembre 2026, à la place de « Décris : »).
- **F13-AC33 — La liste à la main :** étant donné une scène sans liste,
  lorsque Mme Laurent ajoute « Décrire le pont. », appuie sur Entrée, tape un
  deuxième élément, récrit le premier et retire le second, alors la liste
  enregistrée est celle qu'elle voit ; un élément vide ne s'enregistre pas.
- **F07-AC100 — Alice coche :** étant donné « Le sentier », sa consigne et deux
  éléments, lorsqu'Alice coche « Décrire le sentier. » puis rouvre la scène,
  alors la case est toujours cochée et l'autre non.
- **F07-AC101 — Seulement dans son chapitre :** une camarade d'un autre
  chapitre, même en lecture ouverte, ne lit ni ne coche la liste ; une scène à
  valider ne se coche plus.
- **F07-AC102 — Un élément récrit redevient à vérifier :** étant donné
  « Décrire le passeur. » coché, lorsque Mme Laurent le récrit « Décrire le
  passeur et sa lanterne. », alors il n'est plus coché ; neuf éléments sont
  refusés ; l'adulte n'écrit pas les coches.
- **F07-AC103 — Rappel à la remise :** étant donné un élément sans coche,
  lorsqu'Alice clique « Remettre à Mme Laurent », alors rien n'est remis, le
  rappel s'affiche et « Remettre quand même » remet ; tout coché, la remise est
  immédiate.
- **F07-AC104 — Ce que voit l'adulte :** après la remise, la consigne repliée
  porte « 1 sur 2 coché », et la case cochée dit « Coché par Alice ».
- **F07-AC105 — Sur les fiches :** la fiche du « Sentier » imprime « J'ai pensé
  à » et une case par élément sous la consigne.
- **F13-AC06 — Deux éléments proposés :** étant donné une indication courte
  rédigée par l'enseignant, lorsqu'il demande l'aide aux consignes, alors il
  reçoit une consigne formulée pour les élèves et une courte liste de points
  pour guider leur rédaction.
- **F13-AC07 — Consigne sous contrôle de l'enseignant :** étant donné une
  proposition disponible, lorsque l'enseignant la relit, alors il peut
  retoucher ou refuser la consigne et les points proposés avant de les donner
  comme consigne aux élèves. Une génération seule ne publie pas de nouvelle
  consigne et ne modifie pas le texte du récit.

**Approfondissements différés :** contexte sélectionné, informations manquantes,
longueur et niveau de langage, nouvelle proposition ; la présentation à
l'écran et sur les fiches de F07.4 est réglée le 9 novembre 2026 (liste de
vérification, plus haut). Cette aide concerne la classe en récit classique
comme en récit à choix ; son éventuel usage en mode personnel reste à préciser.
L'aide itérative à la préparation confirmée est décrite en F13.4.

### F13.3 — Aide à concevoir les choix et leurs destinations

**Décision confirmée pour la première livraison :** depuis la consigne d'une
scène ou son texte déjà écrit, demander des idées de choix, sélectionner celles
qui conviennent et confirmer leurs destinations avant ajout au récit et au
graphe. L'aide est réservée à l'adulte. Cette aide vise une difficulté
centrale rapportée dans le brief ; sa qualité reste à éprouver, le porteur
ayant jusqu'ici trouvé l'IA plus utile pour les consignes que pour les choix.

**Distinction fonctionnelle :** suggérer une action au lecteur ne suffit pas
à créer un embranchement utilisable. Chaque choix retenu doit avoir un libellé
et une destination. Le graphe représente les mêmes relations que le récit,
selon F05 et le brief ; il ne nécessite pas une seconde organisation créée
indépendamment par l'IA. Cette aide est distincte de la correction de F13.1,
qui reste sans modification des destinations ou de la structure.

**Parcours confirmé :**

1. L'enseignant demande des idées pour une scène ; en mode personnel, l'auteur
   adulte le fait lui-même. L'aide utilise la consigne, le texte lorsqu'il
   existe, les repères utiles et les contraintes connues de la suite du récit.
2. Présenter d'abord trois à cinq suggestions réellement différentes, avec
   la possibilité d'en demander d'autres, plutôt qu'imposer dix propositions
   à comparer. Il s'agit du nombre d'idées proposées, pas d'un nombre de
   branches à créer automatiquement.
3. Chaque suggestion comporte un libellé et une courte intention narrative
   ou conséquence envisagée, avec un titre pour les nouvelles destinations
   selon F05. L'adulte peut modifier directement les suggestions puis cocher
   celles qu'il retient, sans relancer l'IA pour ces retouches manuelles,
   puis confirme leurs destinations : scène existante ou nouvelle scène à
   préparer. Une nouvelle scène peut reprendre l'intention comme point de
   départ d'une consigne ; le texte destiné au lecteur n'est pas rédigé à
   la place de l'élève par cette action.
4. Une action explicite applique la sélection examinée : seuls les choix
   retenus, leurs liens et les nouvelles scènes annoncées sont ajoutés.
   Le graphe les représente immédiatement. La seule génération d'idées ne
   change pas le projet ; les suggestions écartées ne laissent pas de scènes.

**Permissions et limites confirmées :** l'aide est réservée à l'adulte dans
ce parcours ; elle ne modifie pas les profils élèves acquis en F06. Elle peut
proposer des raccords interchapitres pour l'enseignant, sans donner ces droits
aux élèves. Elle ne supprime ni ne réorganise silencieusement les passages
existants. Le récit classique n'a pas besoin de cette aide aux embranchements.
Une correction éditoriale reste distincte de l'application de nouveaux choix.
Elle ne propose jamais de suite, choix sans action
([F05.2](#f05-suite), 14 novembre 2026) : son rôle est d'inventer des
actions pour le lecteur.

**Critères de qualité et cas à éprouver, proposés :**

- Étant donné un héros enfermé sans clé, les idées doivent tenir compte de
  cette contrainte ; « ouvrir avec sa clé » ne devient pas acceptable parce
  que sa formulation est correcte.
- Si l'adulte retient deux suggestions sur cinq, l'application doit annoncer
  puis créer seulement leurs destinations nouvelles éventuelles. Relier un
  choix à une scène existante ne doit pas dupliquer cette scène.
- Deux choix qui reformulent la même action sans différence pertinente ne
  constituent pas deux bonnes alternatives. Une convergence ultérieure reste
  compatible avec des conséquences ou expériences distinctes.
- Une modification du contexte pendant la génération, une réponse inutilisable
  ou une application incomplète doivent être signalées et récupérables ; leur
  traitement reste à préciser avec F08, sans promettre une fiabilité acquise.

**Critères d'acceptation sur les règles confirmées :**

- **F13-AC08 — Suggestions sans effet immédiat :** étant donné une demande
  d'idées, lorsque les suggestions sont affichées mais pas appliquées par
  l'adulte, alors aucun choix, lien ni scène n'est ajouté au projet.
- **F13-AC09 — Application de la sélection :** étant donné deux suggestions
  retenues sur cinq, l'une vers une scène existante et l'autre vers une nouvelle
  scène annoncée, lorsque l'adulte confirme leur ajout, alors seuls ces deux
  choix et leurs liens sont créés, avec une seule nouvelle scène ; le graphe
  représente ces mêmes relations et aucun texte élève n'est rédigé par l'action.
- **F13-AC10 — Suggestions modifiées puis cochées :** étant donné une
  suggestion disponible, lorsque l'adulte retouche son libellé et le titre
  de sa nouvelle destination, la coche puis confirme sa destination et
  l'ajout, alors les formulations retouchées sont utilisées, sans nouvel
  appel IA pour ces retouches. Cocher seul n'ajoute rien au récit.
- **F13-AC11 — Choix et titres dans la même génération :** étant donné une
  demande d'idées comportant de nouvelles destinations, lorsque la génération
  réussit, alors ses suggestions comprennent les choix et les titres associés
  dans la même réponse, sans appel supplémentaire dédié aux titres.

**Décisions du 16 octobre 2026, entretien de l'étape 8, recommandations
acceptées et précisées par le porteur :**

- **Accès :** « Idées de choix », dans l'en-tête de la copie, pour l'adulte
  seul et en récit à choix seulement ; l'aide s'ouvre dans le panneau à droite
  du texte (F05.2).
- **Dix idées en une demande,** idée du porteur pour réduire les allers et
  retours : l'IA en rend dix, rangées par pertinence ; les trois premières
  s'affichent, « D'autres idées » montre les trois suivantes sans nouvel
  appel ; une nouvelle demande n'a lieu qu'une fois les dix épuisées, et écarte
  les idées déjà montrées. La première réponse est un peu plus longue à venir.
- **Une idée,** tout modifiable sur place : une case, le libellé, une ligne
  d'intention, la destination — « Nouvelle scène » avec son titre, ou une
  scène existante que l'IA désigne parmi celles du chapitre —, changée par le
  menu de destination de « Nouveau choix ». Une nouvelle scène va dans le
  chapitre de la scène, sauf si l'adulte ouvre « Dans le chapitre », comme
  pour un choix créé à la main.
- **Ajout :** le bouton dit ce qu'il fait (« Ajouter 2 choix et 1 scène ») ;
  les choix se placent à la fin de la scène, après les choix existants ; une
  nouvelle scène reçoit son titre et l'intention comme consigne de départ, sans
  texte ni élève, rangée à la fin de son chapitre ; « Chemins » la montre
  aussitôt. Si la scène a changé pendant la génération, l'ajout se fait quand
  même, puisqu'il n'écrase rien.
- **Retour :** « Annuler » quelques secondes retire les choix et les scènes
  créées ; ensuite, un choix se supprime comme d'habitude, et une scène sans
  texte sans confirmation (F03.1). Pas d'historique des ajouts à défaire.

**Confirmé par le porteur le 10 novembre 2026 :** les idées de choix restent
telles quelles dans la copie, à côté du bloc de scènes construit depuis le
schéma ([F13.7](#f137--bloc-de-scènes-depuis-le-schéma)) ; les fusionner est
écarté.

**Arbitrages et approfondissements restants :** prévisualisation des ajouts
au-delà du libellé du bouton ; qualité, à éprouver (V17). Ne pas
confondre la rapidité de génération avec le temps nécessaire pour écrire,
relire et raccorder les branches retenues. Aucun fournisseur ni prototype
n'est choisi ou autorisé par cette décision fonctionnelle.

### F13.4 — Aide itérative aux rubriques de préparation

**Décision du 17 octobre 2026, entretien de l'étape 8, qui remplace l'échange
« M'aider à développer » décrit plus bas :** proposition du porteur, retenue
avec quatre ajustements recommandés. Dans chaque étape de l'histoire de la
Préparation (F02), trois listes s'enrichissent à la main ou par l'IA, par un
bouton double : une large partie nommée (« Ajouter une question », « Noter une
idée ») ajoute à la main ; une petite partie ✦, nommée « Demander à l'IA » par
sa bulle et pour le clavier, fait ajouter un élément par l'IA.

- **Questions et idées :** une demande en rend six, que l'IA livre une par
  une à chaque clic, sans nouvel appel ; la réserve est jetée dès que l'étape
  change (une idée notée ou changée d'état, le texte retenu modifié,
  l'orientation de F13 modifiée), pour ne pas demander l'âge du héros quand la
  classe l'a déjà dit. Une idée de l'IA arrive « à discuter », marquée ✦ ;
  l'adulte la retient, l'écarte ou la supprime, comme toute idée — écarter
  garde une idée qui peut resservir, supprimer évite d'encombrer la liste.
- **« Nous retenons » :** le champ s'écrit directement ; « ✦ Rédiger d'après
  les idées » compose un texte à partir des idées retenues, du texte en place
  et des autres étapes, toujours d'après le contexte du moment ; il s'affiche
  comme une proposition, avec « Utiliser ce texte » ou « Laisser », sans rien
  remplacer d'office (F13-AC12).
- L'IA lit la question de l'étape, ses questions, ses idées et leurs états, le
  texte retenu, les autres étapes et l'orientation. Aucun échange n'est à
  conserver.

Pourquoi : l'IA souffle une question ou une idée de plus, la classe garde la
main — elle répond à l'oral et choisit ce qu'elle retient ; il n'y a plus de
conversation à garder ni de « Poursuivre » obscur.

**Décision remplacée, gardée pour mémoire :**

**Décision confirmée :** depuis chaque rubrique de F02,
demander une aide IA qui lit le texte, pose des questions ou suggère des
améliorations, puis propose un nouveau texte à partir des réponses de l'adulte.
L'adulte peut solliciter plusieurs échanges successifs. Le même principe
s'applique aux éléments du plan de parties et chapitres selon F02. Cette aide concerne la préparation
du récit par l'adulte, distincte de la correction d'une scène ou de l'aide
aux consignes. L'usage sans IA reste possible.

**Parcours confirmé :** une action explicite « M'aider à
développer » ouvre une aide liée à la rubrique ou à l'élément du plan concerné.
L'adulte peut répondre aux questions, demander une autre piste, retoucher
la proposition ou demander de poursuivre. L'IA peut proposer directement
des pistes lorsque le contexte suffit ; un questionnaire n'est pas une étape
obligatoire. La génération ne remplace pas le texte conservé ; l'adulte
l'applique explicitement avec « Utiliser ce texte » après ses retouches.
Une nouvelle demande reprend ses dernières retouches et réponses pertinentes.
La génération ne crée ni partie, chapitre ni scène et ne modifie pas
la préparation. Appliquer un texte à une rubrique générale met à jour la
préparation de l'enseignant, sans la publier aux élèves ni partager l'historique IA.
Les échanges peuvent être projetés pendant l'atelier collectif selon F02.

**Contexte confirmé :** l'aide doit tenir compte des autres éléments pertinents
déjà retenus pour éviter les contradictions ; la qualité réelle reste à vérifier.
L'adulte peut poursuivre l'échange dans les limites de ses étoiles (F14).

**Recommandations complémentaires :** distinguer le texte déjà
retenu des idées encore discutées et signaler un changement narratif proposé. Un texte vide
pourrait déclencher quelques questions de départ plutôt qu'une obligation de
remplissage. Le contrôle adulte reste nécessaire : la qualité des suggestions
et le respect effectif des contraintes devront être éprouvés.

**Critères d'acceptation sur les rubriques générales :**

- **F13-AC12 — Proposition avant remplacement :** étant donné un texte
  conservé dans une rubrique, lorsque l'adulte reçoit une proposition ou
  poursuit l'échange IA, alors le texte conservé ne change pas tant qu'il
  n'applique pas explicitement une proposition.
- **F13-AC13 — Retouche appliquée :** étant donné une proposition retouchée
  par l'adulte pour une rubrique générale, lorsqu'il choisit « Utiliser ce texte », alors la rubrique
  reçoit le texte retouché sans création de partie, de chapitre ou
  de scène. Le texte retenu devient celui de la préparation de l'enseignant ;
  ni la rubrique ni l'historique IA ne sont publiés aux élèves par cette action.
- **F13-AC14 — Contexte à jour :** étant donné une réserve de questions de
  l'étape Personnages, lorsque l'adulte retient l'idée « il ne peut pas voler »
  puis demande une question à l'IA, alors la réserve précédente est jetée et
  cette idée fait partie du contexte de la nouvelle demande (réécrit le
  17 octobre 2026). La pertinence de la réponse reste un critère de qualité à
  éprouver, pas une garantie de raisonnement IA.
- **F13-AC19 — Idée de l'IA :** étant donné une idée ajoutée par l'IA,
  lorsqu'elle s'affiche, alors elle est « à discuter » et marquée comme venant
  de l'IA ; l'adulte peut la retenir, l'écarter ou la supprimer.

**Questions ouvertes :** sélection précise du contexte
transmis, conservation ou reprise des échanges, texte modifié pendant une
génération, échec ou quota atteint. Recommandation : conserver dans ces cas le
texte retenu et les réponses saisies, permettre la poursuite manuelle et ne
pas lancer de nouvel appel sans action explicite. Répéter l'aide reste soumis
aux étoiles de F14 ; aucun nombre de générations illimité n'est promis.
La projection collective confirmée en F02 permet de montrer les échanges IA ;
la préparation est unique et n'exige pas deux versions selon
que l'enseignant travaille seul ou avec la classe. La sélection des éléments
utiles et l'emploi éventuel de détails locaux restent à préciser.
Pour un résumé de chapitre, l'application retouche le même élément
dans les deux vues ; le texte appliqué est consultable par les élèves
attribués selon F02, sans leur ouvrir l'historique des échanges IA.
Le résumé fait partie du contexte disponible pour les aides pertinentes ;
sa sélection exacte et son articulation avec les scènes déjà écrites restent
à préciser. Recommandation non arbitrée : ne pas actualiser automatiquement
le résumé à partir des scènes ; toute proposition de mise à jour reste soumise
à l'application explicite par l'adulte.

### F13.5 — Idées de parties depuis la page d'organisation

**Décision confirmée :** proposer l'aide aux idées et à la création de
parties depuis la préparation comme depuis la page des parties et chapitres,
pour poursuivre ou compléter le plan à tout moment.

Le parcours d'ajout réutilise l'échange de F13.4. L'adulte peut partir de
ses propres idées ou en demander. Une proposition comprend le titre de la partie,
celui de son premier chapitre et un bref résumé porté par ce chapitre.
Elle est modifiable puis sélectionnée explicitement. La partie ne reçoit pas de résumé distinct.
La génération seule ne change pas le projet ;
la confirmation ajoute seulement les ensembles retenus, chacun avec son
chapitre initial sans scène selon F03.1, dont le résumé retenu est conservé,
sans texte de scène, choix ni attribution automatique. L'aide reste adulte,
facultative et soumise aux étoiles (F14) ; le parcours manuel demeure disponible.

**Contexte recommandé :** les grands axes communs et les éléments pertinents
du plan déjà retenu, avec possibilité de préciser l'intention de l'ajout.
Éviter de charger automatiquement tous les textes du récit. Les détails du
contexte, les informations affichées si l'aide est projetée et la qualité
des propositions sont à préciser et à éprouver. Le nom du bouton n'est pas
un arbitrage bloquant. Les ajouts retenus rejoignent le plan commun de F02,
sans liste d'étapes séparée à convertir ou à synchroniser.

**Critères d'acceptation :**

- **F13-AC15 — Proposition complète sans création immédiate :** étant donné
  l'adulte demandant des idées depuis la préparation ou l'organisation,
  lorsque l'IA répond, alors chaque ensemble proposé comprend un titre de
  partie, un titre de premier chapitre et un résumé de ce chapitre. Aucun
  élément du projet n'est encore créé et les propositions sont modifiables.
- **F13-AC16 — Ajout des seuls ensembles retenus :** étant donné trois
  propositions dont deux cochées et l'une retouchée, lorsque l'adulte confirme,
  alors seules les deux parties retenues et leurs chapitres initiaux sont
  ajoutés au plan commun avec les textes retenus, sans scène, choix ni
  attribution. Elles sont retrouvées dans les deux vues sans conversion.

**Décisions du 16 et 17 octobre 2026, entretien de l'étape 8 (recommandations
acceptées) :**

- **Parties :** depuis l'étape « Grandes étapes » de la Préparation (F02) et
  depuis l'en-tête de « Parties et chapitres », par un bouton double « Ajouter
  une partie │ ✦ » et un champ facultatif pour orienter l'IA (F13). Dix
  ensembles en une demande, montrés trois par trois, chacun avec le titre de
  la partie, celui de son premier chapitre et le résumé de ce chapitre, tout
  modifiable sur place, une case à cocher ; « Ajouter 2 parties » les place à
  la fin du plan, d'où le glisser-déposer les déplace ; ni scène ni élève ;
  « Annuler » quelques secondes.
- **Chapitres,** ajout du 17 octobre 2026 : dans « Parties et chapitres »,
  chaque partie a « + Ajouter un chapitre │ ✦ » ; l'IA rend six chapitres
  (titre et résumé) en une demande, d'après la Préparation, la partie, ses
  chapitres et l'orientation, et les livre un par un à chaque clic ; un
  chapitre ajouté par l'IA se place à la fin de la partie, sans scène ni
  élève. Dans les réglages d'un chapitre, « ✦ Proposer un résumé » s'affiche
  comme une proposition, avec « Utiliser ce texte » ou « Laisser ».

**Chapitres proposés avant d'être ajoutés, décidé par le porteur le 18 octobre
2026** (révise « les livre un par un à chaque clic » ci-dessus) : un chapitre ajouté
d'office l'obligeait à le supprimer s'il ne lui plaisait pas, et encombrait la
corbeille. Dans la carte « Ajouter un chapitre » de la partie, la bande ✦ du pied
ouvre l'espace de l'IA, qui recouvre la carte : « Orienter l'IA » (facultatif, propre
à la partie) et « ✦ Proposer des chapitres ». Les six chapitres de la demande se
montrent un à un dans cet espace, en mini-carrousel (‹ 2 / 6 ›), chacun son titre
et son résumé, modifiables sur place ; « Ajouter ce chapitre » crée celui qu'on
voit, à la fin de la partie, sans scène ni élève, et l'espace passe au suivant ;
« D'autres idées » redemande en écartant ceux déjà vus ; une orientation nouvelle
remplace la série par une nouvelle demande ; la croix referme l'espace, qui garde
ses propositions tant que la page reste ouverte. Rien n'est créé avant « Ajouter ce
chapitre ». Recommandé et retenu : pas de cases à cocher (dans un carrousel, on ne
voit pas ce qu'on a coché), six propositions plutôt que trois (elles viennent d'une
seule demande) ; écarté : une fausse carte de chapitre dans la grille, qui se
confondrait avec un vrai chapitre, et le panneau latéral des parties, qui ferait
quitter la partie.

- **F13-AC27 — Chapitre proposé avant d'être ajouté :** étant donné six chapitres
  proposés pour « La forêt », lorsque l'adulte fait défiler les propositions et
  retouche le titre de la deuxième, alors aucun chapitre n'est créé ; lorsqu'il
  choisit « Ajouter ce chapitre », seul ce chapitre, avec le titre retouché et son
  résumé, s'ajoute à la fin de « La forêt », sans scène ni élève, et la proposition
  suivante s'affiche.

**Limites et questions ouvertes :** retouche assistée d'une partie existante,
prévention des doublons. La qualité des suggestions et le contexte exact
restent à éprouver.

**Décidé par le porteur le 18 octobre 2026, en essayant le lot 8 de l'étape 8 — le résumé
d'un chapitre décrit son lieu :** le résumé proposé par l'IA était trop long et racontait ce
que les élèves inventeront scène après scène. Les résumés que l'IA propose (« ✦ Proposer un
résumé », chapitres et parties proposés) décrivent désormais le lieu du chapitre et son
ambiance, en une ou deux phrases courtes (quarante mots au plus), sans événement, rencontre,
indice ni choix : ils servent d'abord à l'image du chapitre (F10.1). Sous le champ, « Le lieu
et son ambiance, en une ou deux phrases. » ; côté élève, « Où se passe ce chapitre ». Dans les
réglages du chapitre, le résumé passe avant l'image, qui se crée d'après lui ; une image,
proposée ou choisie, s'agrandit d'un clic, comme un portrait.

### F13.6 — Écrire une scène vide d'après sa consigne

**Décidé par le porteur le 17 octobre 2026,** à l'essai du lot 3 de l'étape 8,
réponse par réponse aux recommandations ; cela révise la limite « réécriture
créative complète » hors de la première livraison (F13, plan) pour la seule
écriture d'une scène vide. Besoin : l'adulte qui n'a que la consigne, faute de
temps ou parce qu'il écrit seul, fait écrire le récit par l'IA.

- **Où :** « ✦ Écrire » prend la place de « Corriger » dans la page de scène
  dès que le texte est vide, en classe comme en mode personnel. **Révisé par le
  porteur le 18 octobre 2026,** sur recommandation, après les idées de choix
  (F13.3) : « vide » s'entend ici sans paragraphe de récit écrit ; une scène qui
  a déjà ses choix, ses actions de jeu ou ses images garde « ✦ Écrire », et le
  texte écrit se pose au-dessus de ce qui s'y trouve, sans rien en retirer.
  L'affichage « Texte vide » l'a rejoint le 10 novembre 2026 : seul le récit
  y compte, ni une phrase de choix, ni une action de jeu, ni une image
  ([F06.5](#f06-texte-vide)). La consigne est
  requise : sans elle, « Écrivez d'abord la consigne de la scène : l'IA écrit
  d'après elle. »
- **La scène d'un élève :** si un élève s'en occupe, l'adulte est prévenu avant
  la demande (« Alice s'occupe de cette scène » : en gardant le texte, la scène
  lui sera attribuée, Alice ne l'écrira plus). En gardant le texte, la scène
  passe à l'adulte (« Vous ») ; « Annuler » retire le texte écrit, rend la
  scène telle qu'elle était, choix compris, et la rend à l'élève.
- **Longueur :** environ 150 mots par défaut, réglable de 30 à 1 500 dans la
  même pastille (« ≈ 150 mots »).
- **Ce que l'IA écrit :** le récit seul, en paragraphes, sans choix, action de
  jeu ni note ; ni « rends-toi au », ni personnage ou événement que la consigne,
  la Préparation ou le chapitre n'annoncent pas ; dans la personne et le temps
  des scènes d'avant. En classe, à la portée d'un bon élève du niveau réglé.
- **Ce qui est transmis :** la consigne, le titre de la scène, la Préparation,
  le titre et le résumé du chapitre, les titres et consignes des scènes
  voisines, et ce qui mène à la scène : la fin du texte des deux premières
  scènes dont un choix y conduit, avec la phrase de ce choix (en récit
  classique, la fin de la scène d'avant). Jamais un prénom d'élève.
- **Sous contrôle de l'adulte :** la proposition s'affiche dans la copie,
  modifiable paragraphe par paragraphe, avec « Mettre ce texte dans la scène »
  ou « Laisser » ; rien ne change avant. Le texte changé pendant la demande ne
  reçoit rien (« Redemander ? »), comme la correction.

**Critères d'acceptation :**

- **F13-AC22 — Une proposition, rien d'écrit :** étant donné une scène vide et
  sa consigne, lorsque l'adulte demande « ✦ Écrire », alors il reçoit un texte
  de récit d'environ la longueur demandée, et la scène reste vide tant qu'il ne
  l'a pas mis dans la scène.
- **F13-AC23 — Seulement une scène sans récit :** étant donné
  une scène qui a un paragraphe de récit écrit, lorsque l'aide est demandée,
  alors rien ne part chez le fournisseur. Révisé le 27 octobre 2026 (« Jamais
  de refus faute de texte », F13-AC32) : une scène vide sans consigne
  s'écrit d'après son titre, ce qui y mène et le chapitre.
- **F13-AC26 — Des choix déjà là (18 octobre 2026) :** étant donné une scène
  sans récit qui a deux choix, ajoutés par les idées de choix, lorsque l'adulte
  demande « ✦ Écrire » et met le texte dans la scène, alors les paragraphes
  écrits précèdent les deux choix, qui restent avec leurs destinations ;
  lorsqu'il annule aussitôt, la scène retrouve ses deux choix sans texte.
- **F13-AC24 — La scène d'un élève :** étant donné une scène vide dont Alice
  s'occupe, lorsque l'adulte demande « ✦ Écrire », alors il est d'abord prévenu ;
  lorsqu'il garde le texte, alors la scène lui est attribuée et Alice ne
  l'écrit plus ; lorsqu'il annule aussitôt, la scène redevient vide et Alice la
  retrouve.
- **F13-AC25 — Ce qui mène ici :** étant donné S018 où mène le choix « Sortir de
  la souche » de S016, lorsque l'adulte demande « ✦ Écrire » pour S018, alors la
  fin du texte de S016 et la phrase du choix partent avec la consigne, sans
  aucun prénom d'élève.

### F13.7 — Bloc de scènes depuis le schéma

**Décidé par le porteur le 10 novembre 2026,** après un entretien validé
dans son ensemble ; construction autorisée le 11 novembre 2026, la
proposition, l'ajout et les réglages (lot 3), puis les questions, « L'IA
complète » et le recadrage (lot 4) construits en local le même jour, l'essai
fait (précisions et analyse dans le
[plan](plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026)).
Les gestes à la main du schéma sont en [F03.1](#f03-construire).

**Objectif :** que l'IA prenne à sa charge la manipulation. L'adulte décrit
un morceau de récit (« le héros arrive dans la forêt, où trois chemins
s'offrent à lui : … ») ; l'IA propose les scènes, leurs choix, leurs titres
et leurs consignes, qu'il relit sur le schéma avant de les ajouter.

**Acteurs et accès :** l'adulte seul, en récit à choix, sur un écran large,
dans « Chemins » ; le mode personnel l'offre aussi. Le bloc part d'une scène
du schéma, ou d'un chapitre encore vide. « Proposer les aides IA » éteint le
retire, comme les autres aides. La classe peut y assister, l'écran projeté :
il reste lisible au tableau, sans mode à part.

**Parcours :**

1. **La demande,** écrite ou dictée (dictée de l'adulte,
   [F07.4](#f074--fiches-de-rédaction-pour-le-travail-sur-papier)), dans le
   panneau à droite du schéma. Elle se dit avec les mots d'un collègue : « une
   scène avec trois choix » veut dire quatre scènes, et l'IA le comprend
   ainsi.
2. **La proposition, dessinée d'abord.** À chaque tour, le bloc s'affiche en
   pointillé sur le schéma, sous la scène d'origine, entier à l'écran : c'est
   lui qui montre, d'un coup d'œil, ce que l'IA a compris. Titres, libellés
   des choix et consignes s'y retouchent ; une scène proposée se retire.
3. **Ajouter ou affiner** <a id="f13-affiner"></a>(décidé par le porteur le
   11 novembre 2026, sur son idée, après l'essai ; cela remplace les
   questions montrées d'office et le réglage « Ce qui manque »). Sous la
   proposition, deux gestes : « Ajouter 4 scènes et 3 choix », le principal,
   et « ✦ Affiner », quand elle ne convient pas. Les retouches à la main
   (un titre, une consigne, une scène ou un choix retirés, l'ordre des
   choix) restent possibles sans l'IA. « Affiner » ouvre, au-dessus des
   fiches :
   - un champ « Qu'est-ce qui ne va pas, ou que voulez-vous en plus ? »,
     écrit ou dicté ;
   - jusqu'à trois questions de l'IA, chacune avec deux ou trois réponses
     toutes prêtes à cliquer, ou une réponse libre. Elles portent sur ce
     que l'IA a dû choisir ou inventer ; elles servent à clarifier, jamais
     à proposer une scène ou un chemin de plus. Elles arrivent avec la
     proposition, dans le même tour, sans coût de plus, et restent cachées
     jusqu'au clic ; une IA forcée d'en trouver trois en inventerait de
     creuses : il peut n'y en avoir aucune ;
   - « ✦ Refaire la proposition », dès qu'une précision ou une réponse est
     donnée. L'IA modifie la proposition à l'écran, elle ne recommence pas
     de zéro : les retouches à la main sont gardées, et ce que la précision
     ne touche pas reste tel quel. C'est un tour, débité comme les autres.
   Ce qui a été précisé reste dit au-dessus des fiches (« Vos
   précisions : … »). Le mot « reprendre » est écarté : il désigne la
   correction de l'élève après une remarque (F07.3).
4. **L'ajout.** Le bouton dit ce qu'il fait (« Ajouter 4 scènes et
   3 choix »), et une ligne le total (« Le chapitre aura 19 scènes »). Rien
   n'existe dans le projet avant ce geste. « Annuler » reste proposé quelques
   secondes, comme pour les idées de choix (F13.3).

**Règles :**

- **Ce qui est demandé, pas plus.** Trois chemins décrits donnent la scène et
  ses trois destinations, sans la suite de chacune. L'arbre grandit par une
  nouvelle demande de l'adulte, depuis une des nouvelles scènes.
- **Une demande trop large est recadrée.** Un bloc compte au plus huit
  nouvelles scènes environ, sur deux niveaux ; le seuil n'est pas affiché.
  Au-delà, l'IA dessine la première partie et dit en une phrase ce qu'elle
  laisse (« J'ai construit l'arrivée dans la forêt et ses trois chemins.
  Reste : le campement et la rivière. »). Après l'ajout, ce reste revient
  dans le champ : l'adulte clique la scène d'où continuer et envoie, sans
  redire. C'est une nouvelle demande.
- **Le bloc ajoute seulement :** des choix à la fin de la scène d'origine ;
  de nouvelles scènes, rangées à la fin du chapitre, sans texte, sans élève
  ni image. Un chemin peut rejoindre une scène existante du chapitre si
  l'adulte le dit, sans la dupliquer. Aucune scène, aucun choix, aucune
  consigne existants ne sont modifiés ni supprimés ; seule exception, une
  consigne est proposée à la scène d'origine qui n'en a pas, et l'adulte la
  prend ou non.
- **Un réglage,** « Consignes », derrière « Réglages », gardé avec le compte
  comme ceux des fiches : avec (par défaut), chaque nouvelle scène recevant
  sa consigne et sa liste de vérification, comme « Formuler »
  ([F13.2](#f132--formuler-une-consigne-et-sa-liste-de-vérification)) ; ou
  sans, les titres seuls.
- **Ce qui manque à la demande, l'IA le complète toujours,** et le montre :
  une scène qu'elle a imaginée porte « Imaginée, à vérifier » sur le schéma.
  « Affiner » sert à préciser. Le réglage « Ce qui manque » (« Me le
  demander » ou « L'IA complète »), décidé le 10 novembre 2026, est retiré
  le 11 novembre sur décision du porteur : jugé obscur par la critique des
  écrans, il faisait double emploi avec « Affiner ».

  Écartés : un ton, un âge ou un nombre de scènes, que portent déjà « notre
  façon d'écrire », « Âge des lecteurs » et la demande elle-même.
- **Des formes en exemple, retirées après la critique des écrans (11 novembre
  2026),** comme la règle le prévoyait : un clic n'écrivait que le début de la
  phrase et effaçait l'exemple complet du champ. L'exemple du champ vide change
  d'une ouverture à l'autre (trois chemins, deux chemins qui se rejoignent, un
  choix qui mène à une fin). Règle d'origine : sous le champ encore vide, trois
  ou quatre petits pictogrammes (« une scène et trois choix », « deux chemins
  qui se rejoignent », « un choix qui mène à une fin ») écrivent le début de
  la phrase d'un clic, puis disparaissent : un collègue non initié ne sait
  pas quoi demander. Le porteur les accepte s'ils aident vraiment ; ils se
  jugent à la critique des écrans et sont retirés s'ils remplissent l'écran
  pour rien.
- **Ce qui est transmis :** la Préparation, le résumé du chapitre, les titres,
  consignes et choix de ses scènes, le texte de la scène d'origine, et pour
  affiner, la proposition à l'écran avec ses retouches, la précision et les
  réponses ; pas le texte du livre entier ; jamais un prénom
  d'élève (cadre commun de F13).
- **Coût :** chaque tour est une demande, débitée à son coût réel en étoiles
  ([F14](#f14--ouverture-offre-et-exploitation)), sans tarif propre. Modèle :
  Opus 5.5, comme ce qui construit. Estimation non mesurée : quelques étoiles
  par tour.
- **La proposition est gardée** tant que la page reste ouverte.
- **Quelqu'un écrit la scène d'origine :** il n'est jamais arrêté
  ([F08.1](#f08-ajout-du-plan)).
- **Une suite quand il n'y a qu'une issue** (décidé par le porteur le
  14 novembre 2026, [F05.2](#f05-suite), F13-AC45) : quand une scène
  proposée ne mène qu'à une autre, sans rien à décider pour le lecteur, l'IA
  propose une suite plutôt que d'inventer une action ; sa fiche et son
  onglet portent « Suite », et l'adulte peut lui écrire une action.
- **Les idées de choix de la copie restent telles quelles** (F13.3) : là,
  l'adulte ne sait pas quoi proposer et l'IA lit le texte écrit ; ici, il
  sait ce qu'il veut et l'IA le construit.

**Écartés :** des questions avant toute proposition (attendre sans rien
voir) ; des questions qui développent l'arbre (« Où mène le sentier ? »),
d'abord recommandées, retirées par le porteur ; une miniature du bloc à côté
du bouton, qui redirait le pointillé ; un bloc rempli à la main et un schéma
dessiné par l'utilisateur (F03.1).

**Critères d'acceptation :**

- **F13-AC34 — Une proposition, rien de créé :** étant donné « L'orée de la
  forêt » dans « Chemins », lorsque l'adulte demande « trois chemins : le
  sentier des fougères, le ruisseau, la grotte », alors trois scènes et trois
  choix se dessinent en pointillé sous sa carte, le bouton dit « Ajouter
  3 scènes et 3 choix », et le projet ne contient encore ni ces scènes ni ces
  choix.
- **F13-AC35 — Les mots d'un collègue :** étant donné « Le pont », lorsque
  l'adulte demande « une scène dans la forêt avec trois choix », alors la
  proposition compte quatre scènes — la forêt et ses trois destinations — et
  le bouton dit « Ajouter 4 scènes et 4 choix ».
- **F13-AC36 — Des questions qui clarifient (révisé le 11 novembre
  2026) :** étant donné une demande de trois chemins dont le troisième n'est
  pas décrit, lorsque l'adulte choisit « ✦ Affiner », alors une question
  porte sur ce troisième chemin, avec deux ou trois réponses toutes prêtes,
  et aucune ne propose une scène de plus ; trois questions au plus ; avant
  ce clic, aucune question n'est montrée.
- **F13-AC37 — L'IA complète (révisé le 11 novembre 2026) :** étant donné
  la même demande, lorsque la proposition s'affiche, alors elle décrit le
  troisième chemin, et sa scène porte « Imaginée, à vérifier ».
- **F13-AC44 — Affiner sans repartir de zéro :** étant donné la proposition
  de F13-AC34 dont l'adulte a retouché le titre « Le sentier » en « Le
  sentier des fougères », lorsqu'il choisit « ✦ Affiner », clique la réponse
  toute prête « Une cabane de bûcheron » à la question sur la grotte, écrit
  « le ruisseau doit être dangereux » et choisit « ✦ Refaire la
  proposition », alors la nouvelle proposition garde « Le sentier des
  fougères », tient compte de la cabane et du ruisseau dangereux, et
  « Vos précisions » les redit ; sans précision ni réponse, « Refaire la
  proposition » ne part pas.
- **F13-AC38 — L'ajout :** étant donné la proposition de F13-AC34 dont
  l'adulte retouche un titre, lorsqu'il choisit « Ajouter 3 scènes et
  3 choix », alors les trois scènes existent à la fin du chapitre avec le
  titre retouché, leur consigne et leur liste de vérification, sans texte,
  élève ni image ; les trois choix sont à la fin du texte de « L'orée de la
  forêt » ; « Annuler », aussitôt, retire le tout.
- **F13-AC39 — Seulement ajouter :** étant donné « L'orée de la forêt », qui
  a déjà un choix et pas de consigne, et la demande « … la grotte rejoint Le
  vieux pont », lorsque l'adulte ajoute le bloc sans prendre la consigne
  proposée pour la scène d'origine, alors son choix existant est inchangé,
  elle reste sans consigne, et le chemin de la grotte mène à la scène « Le
  vieux pont » déjà là, sans doublon.
- **F13-AC40 — Demande trop large :** étant donné une demande décrivant la
  forêt, ses trois chemins, un campement et une rivière avec leurs propres
  choix, lorsque l'IA répond, alors elle dessine la première partie, huit
  nouvelles scènes au plus, et dit ce qui reste ; après l'ajout, ce reste est
  dans le champ.
- **F13-AC41 — Sans consigne :** étant donné « Consignes » éteint, lorsque
  l'adulte ajoute un bloc, alors les nouvelles scènes ont un titre et pas de
  consigne.
- **F13-AC42 — Pour l'adulte seul :** étant donné Alice dans « Chemins »,
  alors rien ne lui propose un bloc ; étant donné « Proposer les aides IA »
  éteint, alors l'adulte garde ses gestes à la main, sans le ✦.
- **F13-AC43 — L'ordre des choix proposés (demandé par le porteur le
  11 novembre 2026) :** étant donné une proposition où « Devant le château »
  mène à « La porte gardée », « Au bord de la douve » et « La tour en
  ruine », lorsque l'adulte tire la fiche « Descendre vers la douve » par son
  repère de prise avant « Avancer vers la porte gardée », alors le schéma
  redessine les pointillés dans ce nouvel ordre, de gauche à droite, et après
  « Ajouter », les trois choix sont dans cet ordre dans le texte de « Devant
  le château ». Seuls les choix d'une même scène s'ordonnent entre eux ; ils
  s'ajoutent après ceux qu'elle a déjà, que la copie réordonne comme avant.
  Pas de boutons : le glisser-déposer, comme partout ailleurs. Partout dans
  « Chemins », les suites d'une scène se lisent de gauche à droite dans
  l'ordre de ses choix (dagre les rangeait à rebours ; le schéma est retourné
  en miroir, sans autre changement de disposition).
- **F13-AC45 — Une suite proposée (décidé le 14 novembre 2026) :** étant
  donné la demande « la barque mène au ponton, puis le ponton se partage
  entre le marché et l'écluse », lorsque l'IA dessine sa proposition, alors
  « La barque » porte une suite vers « Le ponton », dont la fiche et
  l'onglet disent « Suite », et « Le ponton » porte deux choix ; après
  « Ajouter », le texte de « La barque » finit par « Rends-toi au … » dans
  la formule du livre.

**Mesuré à l'essai du 11 novembre 2026 :** un tour coûte 3 à 4 centimes
(3 ou 4 étoiles) et prend une dizaine de secondes ; la qualité, jugée sur huit
vraies demandes, est dans le [plan](plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026).
**Question ouverte :** la qualité sur les demandes du porteur, à l'usage.

## F14 — Ouverture, offre et exploitation

Section ouverte par l'entretien de l'étape 9 du
[plan](plan.md#étape-9--ouverture-à-dautres-enseignants), commencé le
19 octobre 2026. Elle couvre l'inscription d'autres enseignants, l'offre, la
conservation et la suppression des données, l'hébergement des livres partagés,
le support, le financement des aides IA et les obligations envers d'autres
écoles. Les faits relevés pour l'entretien (tarifs, registres, textes) datent
du 19 octobre 2026 et se revérifient avant tout engagement.

**Entretien validé dans son ensemble par le porteur le 20 octobre 2026**
(« Je valide l'entretien »). Décidé par lui les 19 et 20 octobre 2026, avec
les révisions qui suivent :

- **Le livre gratuit pour l'instant, l'IA toujours payante.** Décidé par le
  porteur le 8 novembre 2026, pour faire découvrir l'outil aux collègues :
  l'outil est gratuit sans limite de scènes ni d'images, et le pass ne se
  vend pas ; les aides IA, qui ont un coût réel, restent payantes, avec les
  trente étoiles offertes pour essayer et la recharge de 100 étoiles à 5 €,
  seule vendue (une recharge de 400 étoiles à 20 € est écartée : elle ferait
  concurrence au pass, au même prix, le jour où il reviendra). Le livre
  payant n'est pas abandonné : un second interrupteur, « Livre payant »,
  éteint, rallume tel quel le pass et les limites ; « Paiement ouvert » ne
  commande plus que la vente, donc les recharges. « Livre payant » ne vaut
  qu'avec la vente ouverte. Un projet créé pendant que le livre est gratuit
  reste sans limite pour toujours, comme s'il avait son pass, sans les
  étoiles du pass ; tous les projets existant le 8 novembre 2026 sont dans
  ce cas (F14-AC54) ; ni l'accueil ni les conditions d'utilisation ne le
  promettent, le porteur ne voulant pas s'engager sur la suite. Révise le 25 octobre 2026, où le porteur
  gardait l'offre payante entière, et l'argument du 20 octobre contre la
  vente des seuls crédits (« faire payer le complément et laisser gratuit
  l'essentiel »), qu'il accepte désormais pour le temps du lancement.
  Alternatives écartées : tout gratuit, IA comprise dans une dotation
  offerte (recommandée d'abord) ; retirer le pass du code ; au retour du
  pass, bloquer les projets nés gratuits au-delà des limites, avec un
  préavis. L'accueil le dit sur le ton d'un collègue, choisi par le
  porteur le même jour à la place de « gratuit pendant le lancement »,
  recommandé : « Offert aux collègues tant que les frais d'hébergement
  restent supportables. S'ils devenaient trop lourds, une formule payante
  facultative pourrait s'ajouter. » ; il nomme l'hébergement, l'IA se payant
  déjà en étoiles, sans rien promettre de la suite (ni sa forme, ni le sort
  des livres commencés) ; les conditions d'utilisation disent de même. L'IA
  y vient ensuite en aparté, plus petit, « Et l'IA ? » (texte dans le
  [design](design.md#accueil-en-livre-jeu-22-octobre-2026), « Textes de
  l'accueil revus le 8 novembre 2026 »).

<a id="f14-livre-payant-hors-du-francais"></a>

- **Le livre payant hors du français.** Décidé par le porteur le 4 décembre
  2026, le soir de l'ouverture des langues ([F16](#f16--langues)) : « en
  français ça reste gratuit, mais à l'étranger, c'est payant avec le pass »,
  ses trois réponses sur recommandation (« ok reco »).
  - **« À l'étranger » se lit à la langue du compte,** autre que le français,
    au moment où le projet se crée. Un professeur de langue français qui écrit
    un livre en anglais, un francophone hors de France sur
    `iletaituneclasse.com` restent gratuits ; changer ensuite la langue du
    compte ne change pas un projet déjà créé. Un compte qui passerait au
    français pour créer un projet sans limite le peut : faille jugée
    négligeable. Écartés : la langue du livre, qui ferait payer le professeur
    de langue français que vise la page des professeurs de langue
    (F16-AC40) ; le pays, qu'on ne connaît qu'à l'achat.
  - **Un second interrupteur, « Livre payant hors du français »,** dans
    l'administration, allumé dès la mise en ligne. « Livre payant » garde son
    sens, partout, le français compris ; les deux ne valent qu'avec
    « Paiement ouvert ». Un projet né d'un compte d'une autre langue pendant
    qu'il est allumé n'a pas la marque « sans limite » : il a ses limites
    (40 scènes, 10 images) et son pass (20 €, 400 étoiles), aux mêmes prix,
    en euros partout. Un projet né d'un compte français garde la marque, comme
    depuis le 8 novembre 2026. Écarté : un réglage par langue, inutile pour
    quatre langues traitées pareil.
  - **Les projets déjà marqués la gardent.** Ceux qu'un compte d'une autre
    langue a créés entre l'ouverture et la mise en ligne de cette règle sont
    nés pendant que leur site disait le livre gratuit : ils restent sans
    limite.
  - **Ce que chaque site dit.** Les pages publiques et les textes juridiques
    anglais, allemands, espagnols et italiens présentent le livre gratuit
    jusqu'à 40 scènes et 10 images, puis le pass ; les pages françaises
    gardent « Offert aux collègues… ». Les écrans de l'adulte suivent la
    langue de son compte.
  - **Là où le pass ne se vend pas,** un livre n'est jamais bloqué sans issue.
    Quand l'acheteur d'un pass déclare un pays où la vente lui est refusée
    (le marchand ne le couvre pas, F16.7), le livre passe sans limite, sans
    rien payer : « Le pass ne se vend pas encore dans ce pays. Ce livre reste
    sans limite, sans rien payer. » Mentir sur son pays le permet : l'enjeu
    est faible. Écartée : la limite bloquante dans ces pays.
  - **Le pass part chez Stripe avec la catégorie de taxe des logiciels en
    ligne à usage personnel** (`txcd_10103000`, SaaS), les étoiles gardant
    celle des aides IA (`txcd_10105001`).

- **Ouverture possible sans encaissement.** L'application peut s'ouvrir à
  d'autres enseignants avant que rien ne s'encaisse. Tout est construit en
  une fois, paiement compris (« plus simple à coder que patcher par
  derrière ») ; un interrupteur « Paiement ouvert », éteint par défaut,
  décide si la vente et les limites gratuites s'appliquent (depuis le
  8 novembre 2026, la vente seule ; les limites et le pass dépendent aussi
  de « Livre payant »). Éteint, l'IA
  reste à la charge du porteur, bornée par les étoiles offertes. Le porteur
  règle lui-même ce que son statut et l'entité qui facture demandent : ce
  n'est pas un sujet de ce document. Alternatives écartées : construire le
  paiement plus tard, sur une instruction à part (recommandé d'abord) ; un
  outil toujours gratuit.
- **Paiement.** Stripe Checkout, pour deux achats uniques : le pass, attaché
  à un projet, et les recharges d'étoiles ; ni abonnement ni facturation
  récurrente. Par carte seulement, celle de l'enseignant ou de la
  coopérative ; une facture est produite à chaque paiement. Le paiement
  d'une mairie sur bon de commande, qui passe par Chorus Pro, est hors de
  cette livraison. Au paiement, une case obligatoire : « Je demande l'accès
  immédiat et renonce à mon droit de rétractation. » Les prix sont réglés en
  un seul endroit. Le compte Stripe est créé par le porteur, en mode d'essai
  pour la construction ; allumer « Paiement ouvert » suppose l'entité qui
  facture, un médiateur de la consommation et la relecture des conditions de
  vente, à sa charge (avis extérieur, comptable ou juriste).
- **Inscription libre.** Toute personne qui le souhaite crée un compte
  d'adulte, sans invitation, sans liste d'attente ni plafond de comptes ; le
  porteur n'attend pas un grand nombre d'inscriptions. Alternatives
  écartées : un plafond de comptes avec liste d'attente, recommandé ;
  l'invitation seule.
- **Forme de l'offre : l'outil gratuit, les aides IA payantes.** Projets,
  classes, élèves, livre, PDF, partage et lecture en ligne sont gratuits ; les
  aides IA au-delà d'une découverte relèvent d'une formule payante. La dictée
  à l'adulte fait exception : gratuite, sans étoile, avec un plafond de trois
  heures par compte et par mois qui n'est pas un élément de l'offre (F07.4,
  décidé le 25 octobre 2026).
  Alternatives écartées : le premier livre gratuit puis une licence annuelle ;
  le PDF définitif ou le partage payants ; un essai limité dans le temps.
- **Limite gratuite en scènes, allumée avec « Livre payant ».** Idée du porteur :
  une taille maximale du livre dans la version gratuite, pour qu'on essaie,
  qu'on se prenne au jeu, puis qu'on paie pour écrire davantage. Elle se
  compte en scènes du projet, visibles dès la préparation, et non en pages,
  qui n'existent qu'une fois le livre composé et varient avec les réglages ;
  la formule payante la lève. Atteinte, elle empêche seulement de créer une
  scène : écrire les scènes existantes, le livre, le PDF et le partage
  continuent. Elle ne s'applique que « Paiement ouvert » et « Livre payant »
  allumés, et jamais à un projet né pendant que le livre était gratuit : tant
  qu'on ne peut pas payer, une limite sans issue bloquerait un livre en cours.
  Quarante scènes, valeur retenue avec le découpage de l'étape 9 et réglable
  en un seul endroit ; les scènes de la corbeille ne comptent pas. Un projet
  qui dépasse déjà la limite quand l'interrupteur s'allume garde tout et ne
  peut plus ajouter de scène sans pass. Les projets du porteur n'ont pas de
  limite. Alternatives écartées : la limite allumée dès l'ouverture, sans
  moyen de payer ; levée à la main par le porteur sur demande.
- **Formule payante : un pass par livre** (en sommeil depuis le 8 novembre
  2026, « Livre payant » éteint). Payé une fois, il lève pour
  toujours les limites gratuites du projet pour lequel on l'achète et donne un
  lot de crédits d'IA ; des recharges de crédits s'achètent à tout moment.
  Montants décidés par le porteur le 23 octobre 2026, sur une analyse des coûts
  mesurés : 20 € le pass, 400 étoiles comprises ; 5 € la recharge de 100
  étoiles ; 30 étoiles offertes, 40 scènes et 10 images gratuites gardées.
  Analyse : 400 étoiles coûtent au plus 4 € (une étoile ne dépasse jamais un
  centime de coût réel ; de 1,50 à 3 € selon les aides, d'après les coûts
  mesurés à l'étape 8) ; Stripe prend de 0,63 à 0,89 € sur un pass (carte
  européenne standard ou premium, facture comprise, tarifs relevés le
  23 octobre 2026), de 0,35 à 0,41 € sur une recharge ; il reste au moins
  15 € par pass et 3,60 € par recharge avant les cotisations de la
  micro-entreprise. Aucune donnée de marché ne fonde ces prix : les premières
  ventes, dans l'administration, diront s'il faut les revoir, à un seul
  endroit (F14-AC21). Ce qui a de la
  valeur pour l'enseignant est le livre entier, que l'IA complète : vendre
  seulement des crédits ferait payer le complément et laisserait gratuit
  l'essentiel. Alternatives écartées : un abonnement annuel par enseignant
  (résiliation en ligne, renouvellements, même prix pour un seul livre) ; les
  deux ensemble.
- **Crédits d'IA.** Chaque compte a un solde de crédits, qui borne la dépense
  d'IA à la place des quotas. Un crédit vaut un centime de coût réel chez le
  fournisseur ; chaque demande débite son coût réel, arrondi au crédit
  supérieur, d'après le journal des appels (le coût, facturé en dollars, est
  converti à un taux réglé au même endroit que les prix). L'enseignant ne voit que son
  solde, dans « Mon compte » et près des boutons d'IA quand il devient bas,
  jamais un prix par demande. Un nouveau compte en reçoit trente, de quoi
  essayer (une dizaine d'images ou une vingtaine de corrections) ; tant que
  le paiement n'existe pas, il n'y en a pas d'autres. Solde épuisé : les
  images créées d'office ne se créent pas, et l'aide demandée dit « Vous
  n'avez plus d'étoiles. Tout le reste fonctionne. » ; « Paiement ouvert »
  allumé, elle ouvre aussi le dialogue de la recharge, décidé par le porteur
  le 22 octobre 2026 pendant l'essai de l'étape 9. Le compte du porteur n'a
  pas de solde. Alternative écartée : un prix fixe par sorte d'aide, grille à
  tenir quand les coûts changent.
- **Les crédits s'appellent des étoiles** (« 34 ✦ »), d'après le signe de
  l'IA, une grande étoile et deux petites ; *stars* en anglais. Le mot n'est
  employé nulle part ailleurs dans l'application ; les encouragements des
  élèves sont des tampons. Écartés, parmi onze propositions : étincelles,
  lucioles, pépites, écus, éclats, jetons, entre autres.
- **Ce que la formule lève.** Les seules limites gratuites sont le nombre de
  scènes et, demandé par le porteur, le nombre d'images ; ni les classes, ni
  les élèves, ni les projets, ni le PDF, ni le partage, dont la limite
  gênerait l'essai en classe qui donne envie d'acheter. La limite d'images,
  dix par projet gratuit, compte les images posées dans le livre (scènes et
  pages de présentation), importées ou créées par l'IA ; elle ne compte ni les
  images de repérage, ni les visuels par défaut, ni les portraits, qui servent
  au travail et ne s'impriment pas. Atteinte, elle empêche seulement de poser
  une image ; comme celle des scènes, elle ne s'applique que « Paiement
  ouvert » et « Livre payant » allumés, hors des projets nés gratuits.
  Une image créée par l'IA dans un projet gratuit débite des crédits et compte
  aussi parmi les dix : deux limites distinctes, l'une sur le livre, l'autre
  sur l'IA. La corbeille du projet reste dans l'offre gratuite : c'est un
  filet contre les erreurs, non un service qu'on achète, et la retirer ferait
  perdre du travail à qui essaie (idée du porteur, écartée sur
  recommandation).
- **Supprimer pour de bon.** Rien ne s'efface seul, sauf le compte inactif
  plus bas. L'adulte peut :
  - supprimer son compte depuis « Mon compte », en confirmant par la saisie
    de son adresse : projets, classes, profils d'élèves, images et partages
    sont effacés aussitôt, et un lien de lecture mène dès lors à la page
    neutre de F12.1 ;
  - supprimer une classe passée : ses profils d'élèves, leurs codes et leurs
    inscriptions sont effacés ; les textes restent dans les projets, signés
    du seul prénom, et le livre ne change pas (répond à la question ouverte
    de F01.1) ;
  - vider la corbeille du projet, ou en supprimer un élément pour de bon,
    après confirmation (complète F03).
- **Compte inactif.** Un compte où personne ne s'est connecté depuis cinq ans
  reçoit un courriel ; sans connexion dans les trente jours, il est supprimé
  comme ci-dessus. Durée choisie par le porteur, trois ans proposés lui
  paraissant trop brefs.
- **Livres partagés.** Un livre partagé reste lisible tant que le compte
  existe et que l'adulte ne retire pas le partage, sans autre durée ; il
  disparaît avec le compte, inactif compris. Les lectures des familles ne
  comptent pas comme activité : le courriel qui précède la suppression d'un
  compte inactif dit que ses livres partagés ne seront plus lisibles. Le pass
  étant payé une fois, aucune fin d'offre ne coupe un lien ; seule la version
  partagée actuelle est gardée (F12.1).
- **Hébergement de la base : l'offre gratuite, tant que l'usage le permet.**
  Révisé par le porteur le 23 octobre 2026, sur recommandation : Supabase
  reste en offre gratuite, même avec d'autres enseignants, et ne passe à
  l'offre payante (Pro, 25 dollars par mois au 19 octobre 2026) que lorsqu'un
  de ses plafonds approche, vers 70 % : le stockage des fichiers (images et
  PDF, le premier attendu), le trafic sortant du mois (les images des livres
  lus en ligne) ou la taille de la base. Le porteur lit ces chiffres une fois
  par mois dans la page « Usage » de Supabase ; les plafonds se revérifient
  sur ses tarifs. Ce qui motivait Pro dès le premier collègue ne tient plus :
  la sauvegarde de la nuit vers S3, images comprises, remplace ses
  sauvegardes quotidiennes, et une base où l'on travaille chaque jour, que la
  sauvegarde de la nuit lit aussi, ne reste pas une semaine sans activité,
  seule cause de mise en sommeil (non vérifié chez Supabase). Révise la
  décision du 20 octobre 2026 (Pro dès le premier utilisateur autre que le
  porteur), qui écartait la mesure de l'usage comme plus compliquée.
- **Sauvegarde automatique, base et images.** Les images et les PDF sont
  stockés chez Supabase en un seul exemplaire : ni la sauvegarde à la main ni
  celles de l'offre payante ne les copient. Une sauvegarde automatique, chaque
  nuit vers 3 h (heure de Paris, pendant la fermeture nocturne ; GitHub peut
  en retarder le départ de quelques heures, décidé le 22 octobre 2026), copie la base et
  les images dans un seau S3 du compte AWS du porteur, à Paris ; les PDF ne
  sont pas copiés, puisqu'ils se refont depuis le livre. Les sauvegardes de
  plus de quatre-vingt-dix jours s'effacent d'elles-mêmes, ce que dit la page
  « Confidentialité » ; l'accès qui dépose dans le seau ne peut ni lire ni
  effacer ; la restauration reprend une sauvegarde du seau ; une nuit
  manquée prévient le porteur par courriel. Elle remplace la sauvegarde à la
  main décidée le 8 octobre 2026 ; celles de Supabase Pro, gardées sept
  jours, s'y ajouteront s'il est pris (« Hébergement de la base »). AWS s'ajoute aux services
  de la page « Confidentialité ». Le porteur crée le seau et l'accès, au
  moment de construire. Alternatives écartées : une copie des images sur son
  ordinateur à chaque sauvegarde à la main, qui l'ennuyait ; aucune copie.
- **Aides IA sans quota.** Les plafonds par adulte et par jour et celui des
  images par mois (F13) sont retirés : un enseignant qui illustre tout son
  livre le seul jour où il en a le temps ne doit buter sur rien, et plusieurs
  images se lancent à la fois. Le crédit d'IA, en cours d'arbitrage, borne la
  dépense à leur place. Restent : une seule demande en cours pour un même
  élément, contre les doublons ; une attente bornée, après laquelle l'aide
  dit qu'elle n'a pas répondu, qui arrête une demande bloquée sans ralentir
  les autres ; et, hors de l'application, une limite de dépense mensuelle que
  le porteur fixe dans les consoles d'Anthropic et d'OpenAI, dernière barrière
  si l'application se trompait.
- **Autorisation de diffusion.** L'application fournit un modèle
  d'autorisation de diffusion des textes et dessins des élèves, à faire
  signer par leurs représentants légaux avant un partage par lien (F12.1).
  Révisé le 25 octobre 2026 : avant de proposer le livre à la bibliothèque,
  sa seule ligne étant « dans la bibliothèque du site »
  ([F15](#f15--bibliothèque-publique-des-livres)). Révisé le 17 novembre
  2026 : la première ligne du modèle (livre imprimé, lecture avec le code de
  classe) couvre aussi le lien pour les familles, sans ligne de plus
  ([F15](#f15-lien-familles)).
- **Création d'un compte.** Par une adresse et un mot de passe, le compte
  s'ouvrant par le lien d'un courriel de confirmation ; ou par « Continuer
  avec Google », qui crée désormais le compte quand aucun n'a cette adresse
  (révise F01-AC32, qui tenait à l'absence d'inscription publique avant
  l'ouverture) et ouvre toujours, comme le veut F01-AC31, le compte créé par
  mot de passe avec la même adresse, ce que le porteur demandait le
  9 octobre 2026. Sous les deux, une phrase : « En créant un compte, vous
  acceptez les conditions d'utilisation et la politique de confidentialité. »,
  avec ses deux liens, sans case à cocher. Le nom affiché aux élèves se règle
  ensuite dans « Mon compte » ; aucun projet d'exemple n'est créé d'office.
- **Noms et adresses : un nom par langue, une seule application.** « Il
  était une classe » à `iletaituneclasse.com`, `iletaituneclasse.fr`
  renvoyant vers lui (le `.com`, neutre, parle aussi aux enseignants
  québécois, belges ou suisses ; choisi par le porteur le 20 octobre 2026, à
  la place du `.fr` d'abord recommandé, quand changer ne coûtait que quelques
  réglages) ; en anglais, « Once Upon a Classroom », à
  `onceuponaclassroom.com`, réservé dès maintenant pour qu'on ne le prenne
  pas. Les trois adresses sont enregistrées chez OVH par le porteur le
  20 octobre 2026 (`.fr` jusqu'au 20 octobre 2029, les deux `.com` jusqu'au
  20 octobre 2028, titulaire masqué) ; aucune marque n'était trouvée sous ces
  noms. L'application choisit sa
  langue d'après l'adresse ; la version anglaise reste hors de la première
  livraison, et réserver son nom n'y engage pas. *(Révisé le 28 novembre
  2026 : l'anglais, l'allemand, l'espagnol et l'italien s'ouvrent ensemble
  sur `onceuponaclassroom.com`, [F16](#f16--langues).)* Le porteur commande les
  domaines lui-même. Le `.com` porte aussi les courriels
  (`contact@iletaituneclasse.com`, qui suit vers la boîte du porteur ; envoi
  par Amazon SES, le service de Supabase n'écrivant qu'à son équipe, deux fois par
  heure), la vérification de la marque chez Google et les pages publiques.
  Alternatives écartées : un seul nom valable dans les deux langues (« Fable
  Class »), qui perd le jeu de mots ; un seul nom anglais pour tous, ce que le
  porteur avait écarté le 9 octobre 2026 avec « You Are a Hero ». Le `.com`
  ne fait pas l'application pour d'autres pays : elle parle l'école
  française (niveaux, responsable de traitement), et l'adapter serait un
  travail à part. *(Ce travail est décidé le 28 novembre 2026, [F16](#f16--langues).)*
- **Pages publiques.** Une page d'accueil tournée vers l'enseignant et sa
  classe ; à côté, « Aide », « Confidentialité », « Conditions
  d'utilisation », « Mentions légales », et les deux modèles à télécharger,
  autorisation de diffusion et information des familles. Sans maquette : ces
  pages se conçoivent avec impeccable et se critiquent en deux lectures.
  **L'accueil, refait de zéro sur décision du porteur le 22 octobre 2026**
  (il jugeait le premier « naze »), est un livre-jeu : chaque section est un
  passage numéroté, et ses choix sont les liens de la page (« Si vous voulez
  voir comment se passe un projet, rendez-vous au 12 »), « Créer un compte »
  gardant la forme du bouton principal. Ses passages, dans l'ordre de
  lecture : la promesse (« Votre classe écrit son livre. », « son livre-jeu »
  jusqu'au 23 novembre 2026) ; un projet
  en trois temps, de quelques semaines à quelques mois, montré en captures ;
  deux livres écrits par la classe du porteur, à feuilleter dans le
  lecteur en ligne (ses anciennes histoires, importées, autorisations
  comprises) ; dans votre classe, ce que les trois temps ne disent pas (âge
  des lecteurs, matériel, identifiants des élèves, fiches nominatives,
  tampons, deux sortes de récit, aide à chaque étape, un coup de pouce de
  l'IA) ; l'IA, présentée comme une aide
  de l'enseignant, et ce que cela coûte (le pass seulement quand la vente est
  ouverte) ; né dans une classe, signé du porteur. Ce qui doit ressortir :
  l'outil n'est pas compliqué, il guide à chaque étape et il aide. Une
  courte visite en vidéo (une minute trente environ, un peu plus si le rythme
  le demande, décidé par le porteur le 24 octobre 2026 ; sous-titrée, hébergée
  avec l'application, lancée par un clic seulement) s'ouvre depuis la
  première page (en local depuis le 24 octobre 2026). Les données des élèves ne font pas de
  passage : elles vont dans l'« Aide ». Révise la liste du 20 octobre 2026
  (promesse et livre montré, chemin, deux sortes de récit, qui fait quoi,
  origine, offre) et le livre unique à feuilleter. **Textes revus et validés
  le 8 novembre 2026**, dans leur version courte, après comparaison sur la page
  complète : les précisions retenues et les formulations remplacées sont dans
  le [design](design.md#accueil-en-livre-jeu-22-octobre-2026), « Textes de
  l'accueil revus le 8 novembre 2026 ». L'âge présenté est celui des auteurs,
  la connexion se fait par prénom et code après ouverture de la classe par
  l'adulte, et le suivi du travail est explicite. La structure reste celle du livre-jeu.
  Validé le 23 novembre 2026, et ses textes posés en local le même jour :
  l'accueil nomme les deux sortes de récit ([« Pages publiques pour les deux
  sortes de récit »](#f14-deux-recits)).
- **Référencement, réponses des IA et mesure d'audience** (décidé par le
  porteur le 24 octobre 2026, après un audit du même jour). Les pages
  publiques se trouvent et se citent : `robots.txt`, plan du site,
  `llms.txt` (ce qu'est l'outil, pour qui, ses prix lus dans les réglages),
  données structurées (l'organisation, le site, l'application et son offre,
  les questions de l'« Aide », la visite en vidéo quand elle est en ligne),
  adresse canonique sur chacune ; les deux adresses `vercel.app` renvoient au
  `.com`, sauf la tâche de la nuit ; l'accueil est gardé en cache, l'adulte
  connecté et le poste d'une classe ouverte étant renvoyés avant lui. Les
  robots des IA, recherche et entraînement, lisent les pages publiques
  seulement : ni l'application ni les livres de `/lire`. Mesure : Vercel Web
  Analytics et Speed Insights gratuit, sans témoin, sur les pages publiques
  et les entrées seulement — rien dans `/classe`, `/travail`, `/lire` ni
  dans l'espace de l'adulte, dont l'usage se lit dans la base ; sans les
  options payantes de Vercel (UTM, détail des Core Web Vitals) ; quatre
  conversions envoyées par le serveur (compte créé, projet créé, pass
  acheté, recharge achetée), hors des comptes du porteur, par un seul point
  d'envoi où une conversion publicitaire pourra s'ajouter. Pas de bandeau
  tant qu'aucun témoin non nécessaire n'est posé : il viendra avec Google
  Ads. La page « Confidentialité » dit, simplement, ce qui est mesuré et
  liste les témoins, dans le même lot que la mesure. Pas de Google
  Analytics pour l'instant ; les pages de contenu, d'abord remises à plus
  tard, sont décidées le 28 octobre 2026 (« Mots-clés et pages »). Faits du
  24 octobre 2026, à revérifier : Google n'affiche plus
  les questions fréquentes en résultat enrichi (depuis le 7 mai 2026) ni une
  application sans avis notés ; Web Analytics se paie à l'événement sur le
  crédit de l'offre Pro (0,03 $ les 1 000).
- **Mots-clés et pages** (décidé par le porteur le 28 octobre 2026, sur les
  volumes de l'outil de planification des mots-clés de Google Ads, 1er
  octobre 2025 au 30 septembre 2026, en fourchettes faute de campagne
  active). En France, par mois : « livre dont vous êtes le héros » et
  « livre jeu », 1 000 à 10 000 chacun, surtout des lecteurs et des
  acheteurs ; « livre dont tu es le héros » et « histoire interactive »,
  100 à 1 000 ; « production d'écrit » CE2 (1 000 à 10 000), CM1, CM2,
  cycle 3 (100 à 1 000), le plus grand réservoir d'enseignants ; créer,
  écrire ou « comment écrire un livre dont vous êtes le héros », « créer une
  histoire interactive (en ligne) », « projet d'écriture » CM1, CM2,
  cycle 3, 10 à 100 chacun, les recherches qui mènent à des clients, sans
  page d'outil qui y réponde (des PDF académiques et des outils généraux,
  Twine, InkleWriter). Au Canada, en Belgique et en Suisse, « livre dont
  vous êtes le héros » pèse autant, « production d'écrit » presque rien,
  « fiction interactive » 100 à 1 000. Le site parle d'âge, pas de niveaux,
  et vaut pour tous les francophones. Hiérarchie des mots sur les pages
  publiques : « livre dont vous êtes le héros » en tête, « livre-jeu » en
  second (même volume, nom du genre dans l'outil ; le grand titre de
  l'accueil l'a gardé jusqu'au 23 novembre 2026), « histoire interactive » en
  appui ; « La classe dont
  tu es le héros », collection de Hatier, n'est pas employé. Un mot-clé
  principal par page : l'accueil, « écrire un livre avec sa classe » depuis
  le 23 novembre 2026 (d'abord « écrire un livre dont vous êtes le héros avec
  sa classe ») ; la bibliothèque, « histoires dont vous êtes le héros à
  lire en ligne » (ses livres restent fermés aux moteurs, F15) ; l'« Aide »,
  ses questions (définition, histoire classique, âge, durée d'un projet,
  matériel, auteur seul, différence avec Twine ou Book Creator) ; puis, une page à la fois : un guide, « comment
  écrire un livre dont vous êtes le héros » (la méthode, tirée de sa classe,
  sans documents pédagogiques ; une seule page avec sommaire, sans
  sous-pages tant que la Search Console ne montre pas de recherche propre à
  une partie ; exception décidée le 30 octobre 2026 : il nomme les niveaux et
  les périodes de l'école française, l'âge et les mois à côté à la première
  occurrence ; texte dans
  [le document du guide](guide-ecrire-un-livre-dont-vous-etes-le-heros.md)), et une page pédagogique, « production
  d'écrit et projet d'écriture » (programmes vérifiés sur le Bulletin
  officiel, séquence, documents à télécharger, en texte sur la page et en
  PDF ; c'est la page « Ressources » du plan) ; un comparatif des outils
  seulement si la Search Console montre ces recherches. Une page ne vise pas
  le mot-clé principal d'une autre. La bibliothèque se présente comme
  « écrits par des classes », décidé par lui : ce sera l'essentiel de ses
  livres, et les livres d'exemple du site le disent dans leur tiroir.
  L'ouverture des pages publiques au récit classique, validée le
  23 novembre 2026, révise le mot-clé de l'accueil : voir
  [« Pages publiques pour les deux sortes de récit »](#f14-deux-recits).
- <a id="f14-deux-recits"></a>**Pages publiques pour les deux sortes de
  récit** (discussion du 23 novembre 2026, validée dans son ensemble par le
  porteur le même jour, « Je valide » ; les textes de l'accueil et de
  l'« Aide » sont posés en local le même jour, à sa demande, « Oui en
  local » ; le reste attend son instruction).
  - *Constat.* L'outil propose quatre cas à « Nouveau projet » (seul ou en
    classe, à choix ou classique). Les pages publiques n'en montrent qu'un :
    le récit classique tient en une ligne du passage « Dans votre classe » et
    une demi-phrase de l'« Aide », l'auteur seul en une phrase de `llms.txt`.
    Le porteur le juge dommage ; il a lui-même écrit un récit classique avec
    sa classe, livre qu'il n'a plus.
  - *Volumes relevés par lui le 23 novembre 2026* (même outil, 1er novembre
    2025 au 31 octobre 2026, fourchettes par mois ; une absence de chiffre
    vaut moins de 10). En France : « book creator », 1 000 à 10 000 ;
    « écrire un livre avec sa classe », « écrire un livre avec ses élèves »,
    « livre de classe », « projet d'écriture », « écriture collaborative »,
    « écrire un conte cm1 », « créer un livre numérique », « créer un livre
    dont vous êtes le héros », « créer une histoire interactive », 10 à 100
    chacun ; rien de mesurable pour « écrire un roman en classe », « roman
    collectif », « écrire un conte en classe », « recueil de nouvelles
    classe », « écriture longue », « écrire un livre en classe », « écrire
    une histoire en classe », « créer » ou « faire un livre avec sa classe »,
    « créer un livre jeu », « logiciel livre dont vous êtes le héros ». Au
    Canada, en Belgique et en Suisse, le même tableau, « book creator »
    montant à 10 000 à 100 000 (nom de marque, sans doute cherché aussi en
    anglais). En anglais, aux États-Unis : « class book » (terme ambigu),
    « choose your own adventure template » et « interactive story maker »,
    100 à 1 000 chacun ; « branching story », « choose your own adventure
    writing », « classroom book publishing », « collaborative writing
    project », « gamebook maker », « publish student writing », 10 à 100 ;
    rien pour « write a book with your class », « write a class novel »,
    « class book project ». En Angleterre, « class book » seul à 100 à
    1 000, le reste à 10 à 100 ou sans chiffre.
  - *Ce qu'on en tire.* La recherche ne départage pas les deux sortes de
    récit : « écrire un livre avec sa classe » est au même plancher que les
    termes du livre-jeu. Ouvrir l'accueil se décide donc pour le visiteur qui
    arrive, non pour un volume. Les enseignants cherchent un outil par son
    nom plus qu'une activité : le livre classique en classe a déjà le sien,
    le livre-jeu sur papier non, ce qui garde au livre-jeu sa place de
    signature. En anglais, ce qui se mesure penche vers le livre-jeu. Non
    vérifié : qui occupe la première page de Google sur « écrire un livre
    avec sa classe » ; les variantes que proposerait l'outil.
  - *Organisation retenue.* L'idée de l'accueil aux deux sortes de récit et
    de la page à part pour l'auteur seul est du porteur ; le reste, recommandé,
    est validé avec l'ensemble.
    - **Accueil :** « écrire un livre avec sa classe » devient son mot-clé
      principal, les deux sortes de récit nommées, le livre dont vous êtes le
      héros en premier ; le mot « livre dont vous êtes le héros » reste dans
      le titre d'onglet, la description et la première phrase. La forme en
      passages numérotés reste. Six retouches, le reste de la page valant
      déjà pour les deux : le premier écran (titre d'onglet, description,
      grand titre « Votre classe écrit son livre. », phrase dessous, image de
      partage) ; la phrase du troisième temps, qui dit ce qui est propre au
      livre-jeu (chemins vérifiés, passages numérotés) et ce qui vaut
      toujours (le PDF composé) ; les deux livres à feuilleter, un livre-jeu
      (« Électro Nick », celui de sa classe) et un récit classique ; le
      carton de fin de la vidéo ; la phrase du pied de page ; une phrase de
      « D'où vient cet outil ». Pas de badge « livre-jeu seulement » sur la
      page : deux endroits seulement seraient à marquer, une phrase y suffit.
    - **Mots :** le mot qui se cherche est « livre » ; ni « roman » ni
      « histoire » ne se mesurent avec la classe (« écrire un roman en
      classe », « écrire une histoire en classe » : moins de 10). « Livre »
      porte donc les titres. « Écrire une histoire », seul, relevé par le
      porteur le même soir : 100 à 1 000 par mois, concurrence faible,
      recherche large (enfants, adultes, enseignants), qui demande une
      méthode plus qu'un outil. Recommandé en conséquence : « histoire »
      plutôt que « roman » pour nommer le récit classique à côté du
      livre-jeu (« une histoire qui se lit du début à la fin », les mots de
      « Nouveau projet »), sans en faire le mot-clé principal d'une page ;
      le libellé se règle à la construction.
      « Recueil » est écarté par le porteur le 23 novembre 2026 (personne ne
      le cherche, il complique) : ne pas le reproposer.
    - **Vidéo de visite :** une seule vidéo, sans badge, décidé par le
      porteur le 23 novembre 2026 sur recommandation (il proposait un
      badge) ; trois phrases de la voix se retouchent, pour dire ce qui est
      propre au livre-jeu (ouverture, écriture, composition du livre), et le
      carton de fin prend le grand titre de l'accueil. Cela rouvre, à son
      initiative, la vidéo gardée le 15 novembre 2026, pour sa voix
      seulement : les images ne changent pas. Fait le 24 novembre 2026
      (version 24, 1 min 28) : l'ouverture nomme les deux sortes de récit
      (« Une histoire classique… ou un livre-jeu, où c'est le lecteur qui
      choisit son chemin »), le porteur voulant une ouverture plus neutre ;
      « Dans un livre-jeu » (écriture) et « Pour un livre-jeu » (numéros et
      chemins, avant la mise en page) ; carton « Votre classe écrit son
      livre. ». Il élargit ce jour-là sa décision aux retouches d'image
      utiles : seule la page du passage 1 change, pour écrire la nouvelle
      phrase. Un passage réservé à l'histoire classique, qu'il laissait au
      jugement de Claude, est écarté sur recommandation (il répéterait les quatre
      temps, communs aux deux récits, et rien de vrai ne se montre avant le
      livre d'exemple classique). Texte : `video/visite/SCRIPT.md`.
    - **Livre d'exemple classique :** à écrire avec le skill
      `livres-d-exemple`, présenté comme un exemple du site ; il prend la
      seconde place à l'accueil, « Bouquin mène l'enquête » restant dans la
      bibliothèque, qui montre ainsi les deux sortes de récit.
      <a id="f14-histoire-d-exemple"></a>Entretien du 25 novembre 2026, ses
      recommandations acceptées par le porteur, sauf le sujet, qui est son
      choix ; écrit et chargé en local le même jour, rien en ligne :
      - *Sujet :* « Le hérisson qui voulait voir la mer », pour des lecteurs
        de CP-CE1 (« 6 à 8 ans »), choisi par lui contre une histoire avec les
        mascottes, que je recommandais (mêmes héros dans les deux sortes de
        récit, planches pour les images) : personnages neufs, un voyage en
        étapes, la forme la plus proche de ce qu'écrit une classe de cet âge.
        Pépin trouve un coquillage, y entend la mer et part la voir ; chaque
        animal rencontré ne l'a jamais vue et l'imagine d'après son monde
        (un trou pour la taupe, une mare pour la grenouille, un bol de
        poissons pour le chat), puis l'aide à passer un obstacle ; un
        refrain, « Pépin est petit. Mais Pépin est têtu. », qui cède une
        fois, sur la dune ; une fin ouverte sur le retour. Le hérisson
        voyage de jour, pour des images claires.
      - *Échelle :* une partie sans titre imprimé, six chapitres titrés de
        trois scènes, dix-huit scènes de 60 à 90 mots, environ 1 400 mots ;
        au présent, à la troisième personne ; Andika, grande taille, aligné
        à gauche, un chapitre par page nouvelle. Vingt-cinq scènes de trois
        phrases, une par élève, sont écartées à l'entretien, le livre
        imprimant alors un filet entre deux scènes ; à sa première lecture,
        le porteur fait de ce filet un réglage, éteint au départ
        ([F11.5](#f115--ordre-imprimé-et-numérotation-du-récit-à-choix), F11-AC119).
      - *Écriture :* par Claude lui-même, sans les aides de l'application
        et sans aucun appel payant, relue par deux relecteurs (liaisons et
        langue ; une lectrice de 7 ans et son enseignante).
      - *Images (posées le 25 novembre 2026) :* faites par le porteur d'après des prompts complets, dans
        le style par défaut, « Illustration 2D lumineuse » : une planche du
        héros d'abord, hors du livre, qu'il joint à chaque prompt ; six
        images en 16:9, une par chapitre ; une image en hauteur pour la page
        de titre ; la couverture, avec le titre écrit dans l'image.
      - *Où il paraît :* la seconde place du passage 27 et la bibliothèque,
        où il le publie le 25 novembre 2026 ; un lien « Lire un exemple »
        sous la question de l'« Aide » sur l'histoire classique, posé en
        local le même jour (F14-AC78). Le passage 27 choisissait son texte
        d'après les nombres de passages des deux livres : une histoire
        classique n'en ayant pas, il retombait sur « Deux livres écrits par
        une classe. Écrits par mes élèves… », faux, et sans lien vers la
        bibliothèque, ce que le porteur relève ; corrigé le même jour, sans
        dire qui a écrit l'exemple (F14-AC78) ; rien dans le guide ni sur la page de l'auteur seul ;
        page de titre « Un livre d'exemple d'Il était une classe ». Dans la
        bibliothèque, un récit classique se dit désormais « Histoire
        classique » sur la carte et dans le tiroir, « Histoires classiques »
        dans le filtre, à la place de « Récit » et « Récits » (F14-AC77).
    - **Guide :** son titre et son adresse restent sur le livre dont vous
      êtes le héros, qui est son mot-clé. Les parties qui valent pour tout
      livre le disent, et une partie « Et pour un roman ? » s'ajoute, tirée
      de la pratique du porteur par un court entretien. Posée en local le
      24 novembre 2026 sous le titre « Et pour une histoire classique ? »
      (partie 15, en dernier) : elle nomme les parties valables pour tout
      livre, et « Avant de commencer » y mène. Pas de guide séparé
      du roman : aucun de ses termes ne se mesure. Un guide unique pour les
      deux, avec le livre-jeu en apartés, idée du porteur, est déconseillé
      pour cette raison de mot-clé.
    - **« Aide » :** deux questions de plus (écrire un roman avec sa classe ;
      écrire seul). **« Ressources » :** inchangée.
    - **Auteur seul :** jamais mis en avant ; une page au pied du site,
      limitée au livre-jeu, faite en dernier. <a id="f14-auteur-seul"></a>
      Entretien court du 24 novembre 2026, ses trois recommandations
      validées par le porteur (« Je valide les trois ») ; posée en local le
      même jour, un commit, sans migration, rien en ligne (F14-AC76) :
      - *Adresse et mot-clé :* `/creer-un-livre-dont-vous-etes-le-heros`,
        mot-clé « créer un livre dont vous êtes le héros » (10 à 100
        recherches par mois au relevé du 23 novembre), la recherche d'un
        outil, distincte du guide (« comment écrire… », la méthode) et de
        l'accueil (« … avec sa classe ») ; « histoire interactive » en appui.
        Sur une recherche voisine, le 24 novembre, la première page de Google
        montrait des articles de méthode, un PDF académique et des outils de
        fiction à jouer à l'écran (Twine, ChoiceScript, Netstory) ; aucun ne
        sort un livre papier aux passages numérotés. Conséquence admise :
        quelques enseignants y arriveront, une ligne les renvoie à l'accueil.
        Écarté : `/ecrire-seul` et « créer une histoire interactive »
        (recherche tournée vers des jeux à l'écran).
      - *Ce que dit la page :* titre d'onglet « Créer un livre dont vous êtes
        le héros, seul », grand titre « Créer seul son livre dont vous êtes le
        héros », une phrase dessous ; trois temps, une phrase et une capture
        chacun (« Dessiner les chemins », « Écrire les scènes », « Composer le
        livre ») ; une partie sur l'IA ; une fiche « Pour commencer » (« Qui
        écrit ? » → « Moi », le prix lu dans les réglages, le renvoi des
        enseignants à l'accueil) ; la feuille de fin, « Créer un compte », le
        guide et la bibliothèque. Ni l'histoire classique, ni d'écran où l'on
        voit des élèves.
      - *Repris le même jour sur sa lecture,* pour un public plus âgé : les
        deux dragons retirés (« trop enfant ») ; plus de « pensé d'abord pour
        la classe » (« cela fait second choix ») ; l'IA un peu en avant, « elle
        peut intéresser une personne qui veut écrire son histoire avec de
        l'aide » : cinq aides dites par ce qu'elles font et le prix en étoiles
        lu dans les réglages (la vidéo des aides, d'abord en lien, est retirée
        le même jour : elle suit une classe, dans le dessin du site pour les
        enfants) ; les captures des
        livres de classe, « un peu bébé », remplacées par celles d'un livre-jeu
        pour adultes écrit par Claude, « La dernière traversée du Cormoran »
        (polar en mer, 1928, au « vous », treize passages), chargé en local
        comme projet personnel (`npm run livres:exemple -- cormoran
        --brouillon --refaire`), avec trois gravures à l'encre faites par le
        porteur d'après les prompts de Claude, dont l'une sur la page de titre.
        Ce livre n'est pas dans la bibliothèque.
      - *Retouches d'une seconde lecture,* le même jour, transmises par le
        porteur : « Créer un compte » aussi sous l'introduction (sur
        téléphone, la feuille de fin venait après plus de quatre écrans) ;
        dans l'« Aide », « Découvrir le livre-jeu en solo » à la place de
        « Lire la page » ; « Pour commencer » en une phrase, sans détailler
        les écrans, à la demande du porteur : « En créant le projet, indiquez
        que vous écrivez seul, puis la sorte de récit : livre à choix ou
        histoire classique. » La page reste au livre-jeu (adresse, titres,
        captures) et hors de la barre du haut. Décidé par lui le même jour,
        sur recommandation : l'« Entrée enseignant » devient « Se connecter »
        partout (titre de la page, pied des pages publiques, renvoi du mot de
        passe oublié), comme le bouton de la barre du haut ; le dragon et
        « Si vous êtes élève, rendez-vous au… » restent. En ligne le
        24 novembre 2026 à sa demande (code jusqu'à `600c439`).
      - *Liens :* au pied des pages publiques, dernière ligne de
        « Commencer », « Écrire seul un livre-jeu » ; « Lire la page » sous la
        réponse de l'« Aide » « Peut-on écrire seul, sans classe ? » ; une
        ligne dans `llms.txt` ; le plan du site (priorité 0,5) et
        `robots.txt` par la liste des pages publiques. Rien dans la barre du
        haut, sur l'accueil ni dans la vidéo.
    - **Autres langues :** la même structure, le poids de chaque sorte de
      récit réglé par langue ; en anglais, le livre-jeu pèsera plus.
  - *Remis à la construction, d'accord avec lui.* Le texte des trois phrases
    de la voix, proposé dans la conversation ; le sujet du roman d'exemple.
    Les libellés du premier écran et le mot du récit classique sont posés
    (ci-dessous) : il les affine en les lisant.
  - *Textes posés en local le 23 novembre 2026* (un commit, sans migration,
    rien en ligne ; critères F14-AC72 à AC75). Le récit classique se dit
    « histoire classique », ou « une histoire qui se lit du début à la fin »,
    les mots de « Nouveau projet ». Ces libellés sont des propositions, que
    le porteur n'a pas encore lues à l'écran :
    - **Titre d'onglet :** « Écrire un livre avec sa classe : livre dont vous
      êtes le héros ou histoire » (73 signes), raccourci le 24 novembre 2026
      à la demande du porteur : la première version, avec « classique » et le
      nom du site, en faisait 106. Le nom du site n'y est plus, les moteurs
      l'affichant à part. Variante plus courte, non retenue parce qu'elle sort
      « livre dont vous êtes le héros » du titre : « Écrire un livre avec sa
      classe : livre-jeu ou histoire classique » (64).
    - **Description :** « Créez gratuitement un livre avec votre classe :
      livre dont vous êtes le héros ou histoire classique. Écriture des
      élèves, PDF, lecture en ligne. IA facultative. » (160 signes).
    - **Grand titre, titre de partage et pied des pages publiques :**
      « Votre classe écrit son livre. »
    - **Sous le grand titre :** « Un livre dont vous êtes le héros ou une
      histoire classique. L'application vous guide et vous aide, de la
      première idée au livre. » Raccourci le 24 novembre 2026, le porteur
      jugeant le premier écran trop chargé : trois lignes, sur grand écran
      comme sur téléphone, contre quatre et cinq. Retirés : « où le lecteur
      choisit la suite », « qui se lit du début à la fin », et « à imprimer
      ou à lire en ligne », que la ligne des garanties dit déjà.
    - **Troisième temps du passage 12 :** « L'application compose le PDF.
      Pour un livre-jeu, elle vérifie aussi les chemins et numérote les
      passages. Vous relisez et ajustez. » Ce qui vaut toujours vient
      d'abord ; variante écartée, plus administrative : « Pour un livre-jeu,
      l'application vérifie les chemins et numérote les passages. Dans tous
      les cas, elle compose le PDF. »
    - **Passage 52, « D'où vient cet outil » :** une phrase de plus dans le
      texte signé du porteur, « Avec mes élèves, j'ai d'abord écrit une
      histoire classique. », devant « Depuis quatre ans, ma classe écrit ses
      livres-jeux avec cet outil. » Corrigée le 24 novembre 2026 sur son
      retour (« c'était plus tôt ») : la première version la plaçait après et
      laissait entendre que ce livre s'était écrit avec l'outil. Repris le
      même jour dans une autre conversation : des outils successifs, pas
      celui-ci depuis le début ; puis le 25 novembre 2026, à sa demande, « six
      ans » de livres-jeux, comme le guide (« quatre ans » s'y était glissé).
      Texte actuel : « Tout a commencé avec une histoire classique que j'ai
      écrite avec mes élèves. Depuis six ans, ma classe crée des livres-jeux.
      Au fil des projets, j'ai fait évoluer mes outils jusqu'à la version
      actuelle, qui accompagne les élèves de la première idée au livre
      terminé. » ; `llms.txt` dit de même.
    - **« Aide » :** « Peut-on écrire une histoire classique avec sa
      classe ? », après la définition du livre dont vous êtes le héros, et
      « Peut-on écrire seul, sans classe ? », plus bas, avant « Est-ce
      gratuit ? » ; les données structurées de la page les reprennent. La
      réponse à la définition dit « une histoire classique » (elle disait
      « un récit classique »).
    - **`llms.txt` et la description de l'application :** les deux sortes
      de récit, une rubrique « Histoire classique » après la définition du
      livre dont vous êtes le héros, l'auteur seul « à choix ou classique,
      sans classe ».
    - **Image de partage :** refaite avec le nouveau premier écran, par la
      vue « partage » des captures de l'accueil ; elle portait encore les
      textes d'octobre. Refaite le 24 novembre 2026 avec le texte raccourci.
    - Laissés tels quels : la ligne du passage 33 (« Une histoire
      interactive à choix, ou un récit classique. »), le passage 27 et le
      carton de fin de la vidéo, qui attendent le roman d'exemple et la
      voix.
    - Sur téléphone (390 × 664), « Créez un compte » et les deux renvois
      tiennent de nouveau au premier écran depuis le texte raccourci.
- <a id="f14-ressources"></a>**Page « Ressources »** (entretien du
  19 novembre 2026, validé dans son ensemble par le porteur le même jour,
  « je valide », construit en local le même jour en trois lots ; documents dans
  [`ressources/`](../ressources/), état dans [le plan](plan.md),
  « Matériel pédagogique »). La page présente les documents à imprimer et y
  donne accès ; les documents font foi, la page ne les recopie pas.
  - *Une page, à `/ressources`* (décidé le 19 novembre 2026) : un sommaire,
    chaque document en une ligne avec ses PDF, sans sous-page par document
    (des pages minces visant le même mot-clé) ; une sous-page ne viendrait que
    si la Search Console montre une recherche propre à un document, comme pour
    le guide. Le mot-clé « production d'écrit et projet d'écriture » est porté
    par le titre d'onglet, le grand titre et la description, pas par
    l'adresse, courte, qui est le mot du menu.
  - *Rangement par moment du projet* (décidé le même jour) : un bloc « Pour
    mener le projet » (le déroulé, « Le livre-jeu et les programmes »), puis
    les quatre temps du déroulé (Découvrir le genre ; Préparer l'histoire ;
    Écrire et relire ; Fabriquer le livre et le faire vivre), les documents
    dans l'ordre du déroulé. Un document propre à l'outil porte l'étiquette
    « Avec Il était une classe » et le petit dragon, à sa place dans son
    temps, sans section à part : c'est ainsi que se distinguent les
    ressources communes, valables pour toute classe, de celles qui servent
    avec l'outil (décidé par lui le 18 novembre 2026). Écartés : un rangement
    par sorte de document, un filtre (trop lourd pour onze documents).
  - *Ce qui est en texte* (décidé le même jour) : un chapeau (ce qu'on
    trouve, pour quel âge, gratuit, valable sans l'outil) ; une phrase par
    temps ; par document, son titre, à quoi il sert et quand, son format
    (A4 ou A5, pages, recto verso) et un bouton par version (« Version à
    compléter » et « Version complète », « Fiche de l'élève » et
    « Corrigé »…) ; un encart « Les programmes », trois ou quatre phrases sur
    ce que le projet travaille en français aux cycles 2 et 3, avec les
    références exactes des textes (arrêté du 22 octobre 2024, BO n° 41 du
    31 octobre 2024 ; arrêté du 10 avril 2025, BO n° 16 du 17 avril 2025),
    les citations mot pour mot restant dans le PDF. Le déroulé n'est pas
    recopié sur la page : le guide porte déjà la méthode.
  - *Accès libre* (décidé le même jour) : on télécharge sans compte ni
    adresse, si bien que les moteurs et les IA lisent les documents et qu'une
    feuille photocopiée mène au site (son nom est au pied de chaque
    document). Sous le chapeau, une ligne d'usage : libres de photocopier et
    de partager pour la classe, sans les vendre, en citant Il était une
    classe, sous licence Creative Commons BY-NC 4.0, nommée et liée.
    Écartés : un compte, même gratuit ; une adresse contre le téléchargement
    (aucune lettre d'information à nourrir).
  - *Un aperçu par document* (décidé le même jour) : la vignette de la
    première page de la version complète, photographiée par `composer.mjs`
    en même temps que le PDF, légère et chargée au défilement ; un clic ouvre
    le PDF. Précisé le 20 novembre 2026 : quand la vignette ne montre pas la
    version du premier bouton (la feuille de l'élève passe d'abord), une ligne
    dessous le dit (« Aperçu : corrigé »). Le temps 4 a son document, le bon de
    précommande, et renvoie au guide
    pour la fabrication. Un bouton « Commencer par le déroulé du projet » dans
    la page de titre, ajouté le même jour, est retiré à sa demande : le
    déroulé est déjà le premier document de la page. Écartés : aucune image (un enseignant juge une fiche à son
    allure) ; toutes les pages (c'est le rôle du PDF).
  - *Des fichiers fixes, servis par le site* (décidé le même jour) :
    `composer.mjs` écrit les PDF et les vignettes dans
    `app/public/ressources/`, seule copie dans Git, et ils partent avec le
    déploiement, à `iletaituneclasse.com/ressources/<document>.pdf`. La
    liste des documents (titre, phrase, format, versions) est tenue dans le
    code, et un test vérifie que chaque fichier annoncé existe. Les liens
    `data-pdf` du déroulé deviennent ces adresses, si bien que son PDF porte
    des liens qui marchent. Écartés : la composition à la demande par le
    Chromium du serveur (rien ne varie d'un visiteur à l'autre) ; un seau
    S3 public, proposé par le porteur (une seconde mise en ligne qui peut
    diverger du code, un seau et un accès en écriture de plus chez AWS, une
    adresse hors du site) ; à reconsidérer si le dépôt Git devient lourd ou
    si les documents changent souvent sans la page.
  - *Tous les documents validés* : « J'écris sur le site », les quatre
    affiches et « Le livre-jeu et les programmes », relus et validés par le
    porteur le 19 novembre 2026, sont sur la page avec les autres.
  - *Où la page se trouve* (décidé le même jour) : « Ressources » dans
    l'en-tête entre « Guide » et « Aide » sur grand écran, au pied sur
    téléphone ; au pied, à côté du guide ; dans le guide, un renvoi au
    chapeau et dans les seules questions où un document sert (découvrir le
    genre, inventer les choix, écrire une scène, les familles), cinq au
    plus ; dans l'« Aide », la question « De quel matériel ai-je besoin ? » ;
    sur l'accueil, une ligne à côté de « lisez le guide » ; le plan du site,
    `robots.txt` et `llms.txt`, qui liste aussi les PDF, une phrase chacun.
    Écarté pour l'instant : un lien depuis l'espace de l'adulte, à reprendre
    après usage.
  - <a id="f14-autorisation-unique"></a>*Une seule autorisation, celle de
    la lettre aux familles* (décidé par le porteur le 19 novembre 2026,
    contre la recommandation de garder les deux) : le modèle
    `/modeles/autorisation-de-diffusion` (deux accords séparés, en RTF à
    modifier) est retiré ; le coupon de la lettre (un seul accord, livre
    imprimé et en ligne, par le lien pour les familles ou dans la
    bibliothèque, l'enseignant rayant ce qui ne sert pas) le remplace
    partout : l'« Aide », l'étape « Imprimer et partager » (ses deux liens,
    au partage et à la proposition à la bibliothèque), le guide et
    `llms.txt`. L'ancienne adresse renvoie, pour de bon, à la lettre sur la
    page « Ressources ». Les modèles « information des familles » et
    « contrat de sous-traitance » restent dans l'« Aide ». Conséquence dite
    au porteur : plus de texte modifiable, ni d'accords séparés pour une
    école qui accepte l'impression et refuse la bibliothèque, sinon en
    rayant. Les passages de F15 qui décrivent le modèle datent d'avant.
    La lettre a un second tirage, le coupon seul, trois par feuille A4 à
    découper (bouton « Coupon seul » sous la lettre), vers lequel mènent les
    liens de l'outil : un enseignant arrivé à « Imprimer et partager » sans
    avoir distribué la lettre n'a pas à donner une lettre de début de
    projet (décidé le même jour).
  - *Le déroulé sans étiquette* (décidé le même jour) : ses signes disent
    déjà ce qui relève de l'outil, et c'est le premier document que lit un
    collègue venu d'un moteur ; l'étiquette « Avec Il était une classe »
    reste aux documents qui ne servent qu'avec l'outil (aujourd'hui « J'écris
    sur le site »).
  - *Titre et niveaux* (décidé le même jour, revu par le porteur le
    20 novembre 2026) : titre d'onglet « Production d'écrit et projet
    d'écriture : le livre-jeu en classe » ; grand titre « Ressources pour un
    projet d'écriture en classe », qui dit d'emblée où l'on est (le premier,
    « Un projet d'écriture en classe : le livre dont vous êtes le héros », ne
    le disait pas) ; description « Leçons, fiches de recherche, affiches et
    lettre aux familles à imprimer pour un projet d'écriture de livre dont
    vous êtes le héros en classe. Gratuit. » (150 signes : Bing la voulait
    sous 160, 20 novembre 2026) La page ne borne pas les niveaux (« des collégiens peuvent très
    bien utiliser le site ») : ni « du CE1 au CM2 », ni âge ; seuls les cycles
    2 et 3 de l'encart des programmes les nomment, puisque ce sont ceux des
    textes cités.
  - *Dans les autres langues* (F16, lot 9, 29 et 30 novembre 2026) : la même page et les mêmes
    règles, les documents rédigés dans chaque langue et les programmes du pays ; les PDF
    français et leurs adresses ne changent pas. Les documents d'une langue sont servis sous
    `/ressources/<langue>/` ; le [plan](plan.md#langues-f16-28-novembre-2026), lot 9, dit le reste.
  - *Précisions prises sans lui être soumises* : une date de mise à jour de
    la page, sans date par document ; l'adresse canonique, l'image de
    partage et les données de la page (titre, description, date) comme le
    guide ; les vignettes en JPEG, sans passer par l'optimisation d'images
    de Vercel ; un PDF se télécharge sous son nom de dossier
    (`lecon-1-livre-jeu-a-completer.pdf`) ; page conçue avec impeccable,
    critiquée en deux lectures avant de lui être montrée.
- **« Écrit avec Il était une classe ».** Dans le lecteur en ligne, une
  mention discrète au pied de la page de titre et après la fin du livre, qui
  mène à la page d'accueil ; jamais pendant la lecture, sans réglage. Elle ne
  figure pas dans le PDF : le livre imprimé est celui de la classe. Ce n'est
  pas une vitrine au sens de F12.2 : le livre n'est montré nulle part ailleurs.
- **Mention « React Flow ».** Le nom de la bibliothèque s'affiche dans un coin
  de « Chemins », vue de l'adulte seul, comme ses auteurs le demandent à qui
  ne prend pas leur abonnement (169 dollars par mois au 19 octobre 2026, hors
  de proportion). Alternative écartée : la garder masquée, ce que la licence
  permet, et les soutenir plus tard.
- **Marque : attendre.** Aucun dépôt à l'ouverture ; il se reconsidère si
  des collègues adoptent l'outil, après une vraie recherche de marques
  proches, avis extérieur (conseil en propriété industrielle ou recherche de
  l'INPI), celle d'octobre n'étant qu'un premier coup d'œil. Alternatives
  écartées : déposer dès l'ouverture ; ne jamais déposer.
- **Pages d'administration.** Des pages simples dans l'application, réservées
  au compte du porteur et refusées à tout autre côté serveur : la liste des
  comptes (inscription, dernière connexion, étoiles restantes), offrir des
  étoiles à un compte, retirer un partage, la dépense d'IA du mois d'après le
  journal des appels. Choix du porteur, contre la recommandation de
  commandes, sans page ouverte sur Internet.
- **Contenu signalé.** Qui veut signaler un livre partagé écrit à l'adresse de
  contact, sans lien dans le lecteur (jugé inutile par le porteur) ; le
  porteur retire le partage depuis l'administration, le lien mène alors à la
  page neutre et l'adulte en est averti par courriel ; les conditions
  d'utilisation disent ce qui est interdit et ce retrait possible. Lecture
  du 20 octobre 2026, sans avis juridique : la règle européenne des services
  numériques demande à tout hébergeur un moyen de signaler un contenu
  illicite et un retrait rapide. Révisé le 25 octobre 2026 pour la
  bibliothèque, publique, qui reçoit un « Signaler ce livre »
  ([F15](#f15--bibliothèque-publique-des-livres)).
- **Textes juridiques.** Claude rédige les conditions d'utilisation, la page
  « Confidentialité », les mentions légales, le contrat de sous-traitance type
  et les deux modèles destinés aux familles ; une relecture par un juriste est
  recommandée, avis extérieur qui ne bloque pas l'ouverture. Les mentions
  légales nomment l'éditeur, qui vend aussi : décidé par le porteur le
  21 octobre 2026, la micro-entreprise de son frère, Yohann Coussot,
  entrepreneur individuel (adresse, SIRET, franchise de TVA), au nom de
  laquelle est aussi le compte Stripe, en attendant peut-être celle du
  porteur ; le téléphone est celui du porteur, qui répond pour le site. Les
  conditions d'utilisation disent qui vend et que les prix sont sans TVA.
  Alternative écartée : l'anonymat permis à un particulier non
  professionnel, qui ne nomme que l'hébergeur ; un site qui vend nomme son
  vendeur.
- **Support.** Une adresse de contact au nom de domaine du produit, qui
  arrive dans la boîte du porteur ; une page « Aide » publique, petite foire
  aux questions et cette adresse ; dans « Mon compte », un lien « Écrire au
  créateur ». Ni discussion en direct ni délai promis : la page dit « Il
  était une classe est fait par un enseignant qui a sa classe : la réponse
  peut prendre quelques jours. » La foire aux questions rappelle que les
  codes des élèves se retrouvent dans « Mes classes ».
- **Tutos vidéo, décidé par le porteur le 18 novembre 2026.** L'« Aide »
  reçoit de courts tutos vidéo, un geste chacun, rangés **par étape du
  projet**, non par moment de l'année, qui change d'un projet à l'autre ; un
  écran d'aide de l'application montre le tuto de son étape. Premier tuto :
  « Donner l'accès aux élèves », terminé le 18 novembre 2026 et pas encore
  posé sur le site (`V1/video/tuto-acces-eleves/SCRIPT.md`,
  `V1/video/rendus/tuto-acces-eleves-web.mp4`), sur les vrais écrans de
  l'application, capturés par un script qui se rejoue quand un écran change
  (pas d'écrans redessinés). Une chaîne YouTube comme vitrine, Instagram
  plus tard, TikTok écarté pour l'instant : proposé, non décidé.
  <a id="f14-tutos-poses"></a>**Posés sur le site, décidé par le porteur le
  21 novembre 2026** (« oui on va poser la série »), après un entretien court
  où il retient les trois recommandations :
  - **La série**, onze tutos par étape du projet (skill `tutos-de-l-aide`,
    « La série ») : 1 Donner l'accès aux élèves, 2 Créer un projet,
    3 Préparer son histoire, 4 Parties et chapitres, 5 Construire les
    chemins (récit à choix), 6 Faire écrire la classe, 7 Relire et valider,
    8 Relire le livre, 9 Vérifier les chemins (récit à choix), 10 Mettre en
    page, 11 Imprimer et partager, les onze posés et mis en ligne le
    21 novembre 2026 à sa demande (code jusqu'à `09e9dda`, sans migration,
    déploiement de Vercel accepté avec les vidéos). Un
    tuto ne paraît qu'une fois son rendu validé par le porteur.
  - **La page « Aide », refaite en entier** à sa demande (« n'hésite pas à
    réorganiser complètement cette page ») : les tutos d'abord, rangés en
    quatre temps (Commencer, Préparer l'histoire, Écrire et relire, Faire le
    livre), chacun avec son affiche, son numéro, son titre et sa durée ;
    puis les questions fréquentes et, à côté, le guide, les ressources, les
    documents pour l'école et l'adresse de contact. Alternative écartée :
    les onze à la suite, sans les temps.
  - **Le lecteur du site** : la vidéo s'ouvre dans une fenêtre, ne part
    qu'au clic, se ferme par « Fermer » ou un clic hors du cadre, qui la
    mettent en pause ; sous la vidéo, son numéro et son titre et, sur la
    page « Aide », « Tuto suivant ». Les sous-titres sont proposés par le
    lecteur, pas affichés d'office, comme ceux de la visite (24 octobre
    2026).
  - **Les écrans de l'application** : un écran d'aide qui existe montre le
    tuto de son étape en petite vignette sous son titre — « Mes classes » :
    1 ; Préparation : 3 ; Parties et chapitres : 4, et 5 en récit à choix ;
    Suivi : 6 et 7, en classe seulement ; Livre, « Relire » : 8 ;
    « Vérifier les chemins » : 9. Sans écran d'aide, aucun n'est créé :
    « Mes projets » vide porte « Voir le tuto » sous « Créer mon premier
    projet » (2) ; « Mettre en page » (10) et « Imprimer et partager » (11)
    ont un bouton « Tuto » à la place de « Aide », dans la ligne du titre.
  - **L'hébergement** : les vidéos, leurs sous-titres et leurs affiches sont
    servis par le site (`app/public/tutos/`, environ 155 Mo pour les onze),
    sans lecteur YouTube, dont les témoins demanderaient un bandeau. Chaque
    lecture compte dans la bande passante de Vercel (100 Go par mois dans
    l'offre gratuite, environ 6 000 lectures complètes) ; le seau S3 prend
    le relais si la mesure approche du plafond, ou si Vercel refusait un
    déploiement trop lourd (son plafond documenté de 100 Mo ne vise que les
    envois par sa commande, à constater à la mise en ligne). Chaque nouveau
    rendu d'un tuto ajoute son poids à l'historique Git.
  - **Les moteurs** : un `VideoObject` par tuto posé sur la page « Aide »,
    et `llms.txt` qui les cite ; `/tutos/` ouvert aux robots des IA comme
    la visite, l'« Aide » datée dans le plan du site, et les vidéos gardées
    par le navigateur (sans « private, no-store »). Google ne montre une
    vidéo dans ses résultats que sur une page dont elle est le sujet : une
    page par tuto le permettrait, non décidé.
- <a id="f14-video-ia"></a>**Vidéo des aides de l'IA, décidé par le porteur
  le 21 novembre 2026** à l'entretien de son script
  (`V1/video/aides-ia/SCRIPT.md`, qui fait foi pour le texte et le
  découpage ; script validé par lui le même jour ; fabriquée les 21 et
  22 novembre 2026 avec de vraies réponses de l'IA, 0,56 € d'appels sur les
  2 € qu'il a accordés ; rendu `V1/video/rendus/aides-ia-web.mp4`, 2 min 33,
  validé par lui le 22 novembre 2026 ; posée sur le site en local le même
  jour, [usage révisé](#f14-video-ia-posee), en ligne le 22 novembre 2026 à sa demande, code jusqu'à `f36ce56`). Les onze tutos laissent
  l'IA de côté ; une vidéo à part doit donner envie de l'essayer, puisque
  elle seule se vend.
  - **Pour qui et où :** l'enseignant inscrit qui a commencé un livre
    gratuit, non le visiteur. Elle se pose dans l'« Aide », hors série, sans
    numéro, et dans « Mon compte », près du solde, avec un lien depuis
    l'aparté « Et l'IA ? » de l'accueil, qui reste petit. Écartés : la
    mettre en avant sur l'accueil (l'IA y est en aparté depuis le
    8 novembre) ; le dialogue de recharge, où l'on est en plein travail ;
    une vidéo faite pour un réseau social (des extraits pourront en être
    tirés).
  - **Son but est de faire essayer** les trente étoiles offertes ; le prix
    de la recharge vient après.
  - **Ses arguments :** le temps gagné d'abord, montré par la consigne,
    l'arbre et la correction, sans chiffre (l'estimation du porteur, plus de
    la moitié, n'est pas mesurée) ; les idées quand on bloque ; les images,
    que les élèves adorent ; « elle connaît déjà votre histoire » ; « vous
    gardez la main ». L'objection « l'IA écrit à la place des élèves » est
    traitée dès le début : aucun bouton d'IA chez l'élève. « ✦ Écrire »
    n'est pas montré, et la vidéo ne dit pas que l'IA n'écrit jamais.
  - **Le prix par la preuve :** le solde réel du compte d'essai descend
    pendant la vidéo, et la fin dit le total des aides montrées, tiré du
    journal des appels. Ce total est un élément de la vidéo : l'application
    ne montre toujours aucun prix par demande. Si les coûts ou le prix de la
    recharge changent, ce passage se refait.
  - **Sa forme :** la ligne des tutos (vrais écrans capturés, voix de
    Clément), une seule scène suivie de sa consigne à son image, de vraies
    réponses de l'IA ; une réponse faible se règle dans l'aide, non dans
    son image. Durée d'environ deux minutes, sans plafond.
  - **Une seule vidéo pour convaincre ;** des tutos par geste sur chaque
    aide viendront hors série, plus tard. Écarté : plusieurs vidéos par
    thème (« gagner du temps », « être plus créatif »).
  - <a id="f14-video-ia-posee"></a>**Posée sur le site, usage révisé par le
    porteur le 22 novembre 2026** en demandant la pose : « Trouve un moyen
    de la mettre un peu en avant car c'est ce qui doit rapporter de
    l'argent, mais sans exagérer, ça doit rester pertinent. » Le choix lui
    est délégué ; ce qui suit est construit, et confirmé par lui le même
    jour, après la mise en ligne (« oui c'est bon »).
    - *Les trois places du 21 novembre, inchangées :* sur la page « Aide »,
      après les onze tutos, une rangée « Avec l'IA » (sa carte sans numéro
      et une phrase : une scène entière, dix étoiles, les étoiles
      offertes) ; dans « Mon compte », une vignette sous le solde (en tête
      des « Aides IA » pour le compte du créateur, qui n'a pas de solde) ;
      sur l'accueil, un lien « Voir en vidéo · 2 min 33 » sous l'aparté
      « Et l'IA ? », qui ouvre le lecteur sur place. L'accueil ne reçoit
      rien d'autre : ni affiche, ni carte.
    - *Ce qui s'ajoute : une invitation, à un seul endroit,* le pied de la
      colonne de navigation de l'adulte, au-dessus de son nom (où se lit le
      solde). Une petite carte dans la forme de l'invitation du partage :
      l'affiche en petit, le titre, « 2 min 33 · 30 ✦ pour essayer » (son
      solde), une croix « Ne plus afficher ». Colonne repliée, le signe de
      l'IA seul ; sur un écran étroit, dans le tiroir.
    - *Pour qui :* l'enseignant qui a un projet et dont le journal des
      aides n'a aucun appel réussi. Jamais le compte du créateur, ni quand
      « Proposer les aides IA » est éteint, ni côté élève ou dans le
      lecteur. La dictée, comptée à part et gratuite, ne vaut pas une aide
      utilisée.
    - *Quand elle s'en va :* à la première aide qui répond, sur place ; par
      sa croix ; une fois la vidéo ouverte depuis la carte puis refermée
      (une invitation suivie n'a plus à rester : le lecteur dit « À revoir
      dans « Mon compte » »). Les deux derniers cas se gardent avec le
      compte, parmi ses écrans d'aide masqués, sans migration.
    - *Ce qu'elle ne fait jamais :* s'ouvrir seule, lancer la vidéo sans
      clic, paraître en bandeau dans une page.
    - *Gardé écarté :* le dialogue de recharge reste sans vidéo (21 novembre :
      on y est en plein travail ; et qui y arrive a usé ses étoiles, donc
      déjà essayé). Un lien près du solde dans le menu du nom n'est pas
      ajouté : la carte est juste au-dessus, et « Mon compte » la garde.
    - *Perfectible, dit au porteur :* sur une fenêtre de 768 points de haut,
      avec un titre de projet sur deux lignes, la carte (environ 70 points)
      fait défiler la colonne d'une quarantaine de points, « Replier »
      passant sous le bord tant que l'invitation est là.
    - *Fichiers :* `app/public/tutos/aides-ia.mp4`, `.vtt` et `.webp`
      (32 Mo, deux fois un tuto), déclarés dans `app/src/domaine/tutos.ts`
      (`VIDEO_IA`), avec son `VideoObject` sur la page « Aide ». Captures et
      vérification : `npx playwright test --config
      playwright.local.config.ts video-ia`.
- **Ce qu'une école peut demander sur les données.** Le porteur tient
  qu'aucune donnée sensible n'est en jeu ; ce qui est fourni sert à ce qu'une
  école accepte l'outil, non à couvrir un risque. Sont fournis :
  - une page publique « Confidentialité » : ce qui est gardé, où, combien de
    temps, ce qui part à l'IA (la liste de F13, sans prénom d'élève), comment
    tout supprimer ;
  - la liste des services employés et de leur lieu de traitement : Vercel et
    Supabase à Paris, Anthropic et OpenAI aux États-Unis ;
  - un modèle d'information des familles, à côté du modèle d'autorisation ;
  - les mentions légales d'un site public ;
  - un contrat de sous-traitance type, à télécharger pour l'école qui le
    demande, l'éditeur étant sous-traitant du responsable de traitement, qui
    est à l'école publique le directeur académique (DASEN).
  Rien de plus : l'analyse d'impact revient au responsable de traitement.
  Alternatives écartées : ne rien fournir ; un contrat signé, une analyse
  d'impact et un hébergeur européen, disproportionnés.

**Critères d'acceptation.** Les exemples prennent M. Bernard, collègue qui
découvre l'outil, et le porteur, administrateur.

*Inscription et compte*

- **F14-AC01 — S'inscrire par adresse :** étant donné une adresse qu'aucun
  compte ne porte, lorsque M. Bernard s'inscrit avec elle et un mot de passe,
  alors il reçoit un courriel de confirmation ; tant qu'il n'a pas ouvert son
  lien, il ne peut pas entrer ; après, il arrive sur « Mes projets », vide.
- **F14-AC02 — S'inscrire par Google :** étant donné une adresse Google
  qu'aucun compte ne porte, lorsque M. Bernard choisit « Continuer avec
  Google », alors un compte est créé et il arrive sur « Mes projets »
  (révise F01-AC32) ; étant donné le compte de Mme Laurent, créé par mot de
  passe avec son adresse Google, lorsqu'elle choisit « Continuer avec
  Google », alors elle entre dans ce même compte, sans doublon (F01-AC31).
- **F14-AC03 — Conditions :** étant donné l'écran d'inscription, alors on y
  lit « En créant un compte, vous acceptez les conditions d'utilisation et la
  politique de confidentialité. », chaque nom menant à sa page, sans case à
  cocher.
- **F14-AC04 — Adresse déjà prise :** étant donné un compte qui porte
  l'adresse saisie, lorsque quelqu'un s'inscrit avec elle, alors aucun
  second compte n'est créé et rien n'indique à un inconnu que l'adresse
  existe : un courriel part vers cette adresse, qui propose d'entrer ou de
  choisir un nouveau mot de passe.

*Étoiles*

- **F14-AC05 — Étoiles offertes après confirmation :** étant donné le compte
  de M. Bernard tout juste créé par adresse, alors son solde est de zéro
  tant que l'adresse n'est pas confirmée, puis de 30 ✦ ; créé par Google, il
  a 30 ✦ aussitôt ; elles ne sont données qu'une fois par compte.
- **F14-AC06 — Débit au coût réel :** étant donné M. Bernard à 30 ✦,
  lorsqu'une correction coûte 0,042 euro chez le fournisseur, alors son
  solde passe à 25 ✦ (arrondi au crédit supérieur) ; lorsqu'une aide échoue
  ou ne répond pas, alors rien n'est débité.
- **F14-AC07 — Solde visible :** étant donné M. Bernard à 30 ✦, alors
  « Mon compte » affiche son solde ; aucun bouton d'IA ne montre de prix ;
  lorsqu'il reste peu d'étoiles, alors le solde s'affiche près des boutons
  d'IA.
- **F14-AC08 — Solde épuisé :** étant donné M. Bernard à 0 ✦, lorsqu'il
  demande une aide, alors aucun appel ne part et il lit « Vous n'avez plus
  d'étoiles. Tout le reste fonctionne. » ; lorsqu'il ajoute un chapitre
  depuis l'IA, alors le chapitre est ajouté sans image créée d'office.
- **F14-AC09 — Aucune demande refusée faute d'étoiles en cours de route :**
  étant donné M. Bernard à 3 ✦ qui lance cinq images à la fois, alors toutes
  partent tant que le solde est positif au moment de chaque demande ; le
  solde peut finir légèrement négatif, et la demande suivante est refusée.
- **F14-AC10 — Plus de quota :** étant donné M. Bernard avec assez
  d'étoiles, lorsqu'il crée quarante images dans la journée, alors aucune
  n'est refusée pour un plafond du jour ou du mois ; lorsqu'il redemande une
  image pour un élément dont l'image est en cours, alors la seconde demande
  attend la première (F10.1).
- **F14-AC11 — Compte du porteur :** étant donné le compte du porteur,
  alors aucune étoile n'est débitée et aucun solde ne s'affiche.

*Limites gratuites et pass*

- **F14-AC12 — Interrupteur éteint :** étant donné « Paiement ouvert » ou
  « Livre payant » éteint, lorsque M. Bernard crée une 41e scène ou pose une 11e image dans
  un projet sans pass, alors rien ne l'en empêche, et aucun pass n'est
  proposé ; « Paiement ouvert » éteint, aucune recharge non plus.
- **F14-AC13 — Limite de scènes :** étant donné « Paiement ouvert » et
  « Livre payant » allumés et un projet de M. Bernard né le livre payant,
  sans pass, à 40 scènes, dont 2 à la corbeille,
  lorsqu'il crée une scène, alors elle est créée ; à 40 scènes hors
  corbeille, lorsqu'il en crée une autre, alors rien n'est créé et il lit ce
  que le pass lève, avec le moyen de l'acheter ; il continue d'écrire les
  scènes existantes, de faire le PDF et de partager.
- **F14-AC14 — Limite d'images :** étant donné « Paiement ouvert » et
  « Livre payant » allumés et un projet né le livre payant, sans pass, dont le livre porte 10 images (scènes et pages de
  présentation), lorsque M. Bernard pose une 11e image dans une scène, alors
  elle n'est pas posée et il lit ce que le pass lève ; lorsqu'il choisit une
  image de repérage pour un chapitre ou crée un portrait, alors rien ne
  l'en empêche.
- **F14-AC15 — Projet déjà au-delà :** étant donné un projet sans pass ni
  marque « sans limite » à 55 scènes quand les limites s'allument, alors ses 55 scènes restent
  et s'écrivent ; seule la création d'une scène est refusée.
- **F14-AC16 — Le pass lève les limites du projet :** étant donné le pass
  acheté pour « Le marais », alors ce projet n'a plus de limite, pour
  toujours, et le solde de M. Bernard gagne les étoiles du pass ; son autre
  projet sans pass garde ses limites.
- **F14-AC17 — Projets du porteur :** étant donné « Paiement ouvert » et
  « Livre payant » allumés, alors les projets du porteur n'ont aucune limite.

*Paiement*

- **F14-AC18 — Acheter un pass :** étant donné « Paiement ouvert » et
  « Livre payant » allumés, lorsque M. Bernard achète le pass de « Le marais » et paie, alors la page
  de paiement de Stripe exige la case « Je demande l'accès immédiat et
  renonce à mon droit de rétractation. » ; une fois le paiement reçu par
  l'application, le projet a son pass et la facture lui parvient.
- **F14-AC19 — Recharger :** étant donné « Paiement ouvert » allumé, lorsque
  M. Bernard achète une recharge depuis « Mon compte », alors son solde gagne
  ses étoiles une fois le paiement reçu, et une seule fois même si l'avis de
  paiement arrive deux fois.
- **F14-AC20 — Paiement abandonné ou refusé :** étant donné M. Bernard qui
  quitte la page de paiement ou dont la carte est refusée, alors rien ne
  change dans son compte et il revient où il était.
- **F14-AC21 — Prix en un seul endroit :** étant donné le prix du pass
  changé dans les réglages de l'application, alors la page d'accueil, l'offre
  dans l'application et la page de paiement montrent le nouveau prix.

*Administration*

- **F14-AC22 — Réservée au porteur :** étant donné M. Bernard connecté,
  lorsqu'il ouvre l'adresse d'une page d'administration ou appelle l'une de
  ses actions, alors le serveur refuse, comme pour une page inexistante.
- **F14-AC23 — Comptes et dépense :** étant donné le porteur sur
  l'administration, alors il voit chaque compte avec sa date d'inscription,
  sa dernière connexion et son solde, la dépense d'IA du mois et les ventes
  du mois.
- **F14-AC24 — Offrir :** étant donné le compte de M. Bernard, lorsque le
  porteur lui offre 100 ✦ ou un pass pour « Le marais », alors son solde ou
  son projet les reçoit, et le geste reste inscrit avec sa date.
- **F14-AC25 — Retirer un partage :** étant donné le livre partagé de
  M. Bernard, signalé au porteur, lorsque le porteur retire ce partage, alors
  le lien mène à la page neutre de F12.1 et M. Bernard reçoit un courriel qui
  le lui dit ; son projet ne change pas.

*Supprimer et conserver*

- **F14-AC26 — Supprimer son compte :** étant donné M. Bernard avec deux
  projets, une classe et un livre partagé, lorsqu'il supprime son compte en
  tapant son adresse, alors tout est effacé, images comprises, le lien de
  lecture mène à la page neutre, et il ne peut plus entrer ; une adresse mal
  tapée n'efface rien.
- **F14-AC27 — Supprimer une classe passée :** étant donné « CM1 2025-2026 »
  terminée, dont Alice a écrit S015, lorsque M. Bernard la supprime et
  confirme, alors ses profils, codes et inscriptions sont effacés, S015 reste
  dans le projet signée « Alice » et le livre ne change pas ; une classe en
  cours ne propose pas cette suppression.
- **F14-AC28 — Vider la corbeille :** étant donné deux scènes et un chapitre
  à la corbeille, lorsque M. Bernard supprime une scène pour de bon et
  confirme, alors elle disparaît sans retour ; lorsqu'il vide la corbeille et
  confirme, alors il n'y reste rien ; « Restaurer » reste possible jusque-là
  (F03).
- **F14-AC29 — Compte inactif :** étant donné un compte où personne ne s'est
  connecté depuis cinq ans, alors un courriel lui dit que le compte et ses
  livres partagés seront supprimés dans trente jours ; sans connexion
  pendant ce délai, il est supprimé comme en F14-AC26 ; une connexion
  annule la suppression ; les lectures de ses livres partagés n'y changent
  rien.

*Sauvegarde*

- **F14-AC30 — Sauvegarde de la nuit :** étant donné une nuit ordinaire,
  alors vers 3 h la base et les images partent dans le seau S3 (si GitHub
  retarde le départ, la sauvegarde se fait à son arrivée, sans être sautée),
  et une
  sauvegarde de plus de quatre-vingt-dix jours n'y est plus ; une nuit qui
  échoue prévient le porteur par courriel.
- **F14-AC31 — Restaurer depuis S3 :** étant donné une sauvegarde du seau,
  lorsque le porteur la restaure en local, alors les projets, les classes et
  les images reviennent tels qu'ils étaient cette nuit-là.

*Pages publiques et mentions*

- **F14-AC32 — Accueil :** étant donné un visiteur à `iletaituneclasse.com`,
  alors il lit la page d'accueil, qui mène à l'inscription, à l'entrée de
  l'enseignant, à l'entrée des élèves et aux pages « Aide »,
  « Confidentialité », « Conditions d'utilisation » et « Mentions légales » ;
  à `iletaituneclasse.fr`, il arrive sur la même page. *(Révisé le
  28 novembre 2026 : `onceuponaclassroom.com` porte les pages anglaises,
  allemandes, espagnoles et italiennes, F16-AC05.)*
- **F14-AC33 — Modèles à télécharger :** étant donné la page « Aide » ou
  l'étape « Imprimer et partager », alors l'adulte télécharge la lettre aux
  familles et son coupon d'autorisation, et le modèle d'information des
  familles. *(Révisé le 19 novembre 2026 : le modèle d'autorisation de
  diffusion est retiré, [plus haut](#f14-autorisation-unique).)*
- **F14-AC34 — Écrit avec Il était une classe :** étant donné un livre lu
  par un lien de lecture, alors la mention paraît au pied de la page de titre
  et après la fin, et mène à la page d'accueil ; elle ne paraît ni pendant la
  lecture, ni sur la page neutre, ni dans le PDF. Le dragon-livre du site,
  seul, sans le nom, ouvre la barre du lecteur par lien, avant le titre du
  livre, et mène à l'accueil à tout moment, pendant la lecture comprise
  (demandé par le porteur le 23 octobre 2026 : la mention seule, au pied,
  était souvent hors de la fenêtre) ; l'élève qui lit en classe et l'adulte
  qui prévisualise ne l'ont pas, leur bandeau ayant son retour.
- **F14-AC35 — Mention React Flow :** étant donné « Chemins » ouvert sur un
  grand écran, alors le nom de la bibliothèque se lit dans un coin du schéma.
- **F14-AC36 — Écrire au créateur :** étant donné « Mon compte » ou la page
  « Aide », alors l'adresse de contact s'y trouve, et le lien « Écrire au
  créateur » ouvre un courriel vers elle.
- **F14-AC37 — L'éditeur nommé :** étant donné les mentions légales, alors
  elles nomment Yohann Coussot, entrepreneur individuel, directeur de la
  publication, avec son adresse, son SIRET, un téléphone et « TVA non
  applicable, article 293 B du code général des impôts » ; les conditions
  d'utilisation disent qui vend et que les prix sont sans TVA ; la page
  « Confidentialité » et le contrat de sous-traitance type nomment le même
  éditeur.
- **F14-AC38 — La recharge proposée sur place :** étant donné M. Bernard à
  0 ✦ et « Paiement ouvert » allumé, lorsqu'il demande une aide, alors aucun
  appel ne part et un dialogue « Vous n'avez plus d'étoiles » propose la
  recharge (ses étoiles et son prix lus dans les réglages, « Recharger »,
  « Plus tard »), qui mène au paiement et revient sur la page ; interrupteur
  éteint, aucun dialogue ne s'ouvre, le message de l'aide suffit.
- **F14-AC39 — Revenir à l'accueil** (demandé par le porteur le 22 octobre
  2026) : étant donné M. Bernard connecté, lorsqu'il choisit « Se
  déconnecter », alors il arrive sur la page d'accueil, et non plus sur
  la page « Se connecter » ; étant donné cette page, « Créer un compte »
  ou « Mot de passe oublié », alors « Retour à l'accueil », au-dessus du nom,
  et le nom lui-même mènent à l'accueil ; l'entrée des élèves aussi (révisé
  par le porteur le même jour, qui n'y voulait d'abord que le nom). Une page de l'espace adulte ouverte sans être connecté mène
  toujours à la page « Se connecter » (F01-AC28).
- **F14-AC40 — Les livres de l'accueil** (décidé par le porteur le 23 octobre 2026, à la
  place d'une variable d'environnement ; révisé le 25 octobre 2026 : la liste est celle des
  livres publiés dans la bibliothèque, de tous les comptes, F15-AC19 ; révisé le 26 octobre
  2026 : plus de dépôt de face avant, la couverture étant celle du livre, F11.4, « Couverture
  faite sur le site », F11-AC117) : étant donné le porteur dans l'administration, alors
  « Livres de l'accueil » liste les livres publiés ; il en met deux au
  plus sur l'accueil *(deux par langue du site depuis le 1er décembre 2026, F16-AC46)*, en échange l'ordre, les en retire. Lorsqu'un visiteur ouvre l'accueil, alors le passage 27 montre ces livres
  fermés, leur couverture ou, sans elle, leur page de titre, et mène à leur lecture ; un
  livre retiré de la bibliothèque quitte l'accueil ; sans livre choisi, le passage 27 et ses renvois
  n'existent pas.
- **F14-AC41 — La marque du pass dans « Mes projets »** (demandé par le porteur le
  23 octobre 2026) : étant donné « Livre payant » allumé et le pass acheté pour « Le marais »,
  lorsque M. Bernard ouvre « Mes projets », alors la carte de « Le marais » porte une petite
  marque grise « Pass du livre », et son autre projet aucune, ni « gratuit » ni « premium » ;
  interrupteur éteint, aucune carte ne la porte ; les projets du porteur ne la portent jamais.
- **F14-AC42 — Supprimer un projet** (décidé par le porteur le 23 octobre 2026, sur
  recommandation ; aucun geste ne le permettait) : étant donné « Le marais », projet de la classe
  CM1, avec son pass et un livre partagé, lorsque M. Bernard choisit « Supprimer le projet » au bas
  des réglages du projet, alors un dialogue dit ce qui disparaît (scènes, images, PDF, le lien de
  lecture, le pass) et ce qui reste (la classe et ses élèves), et demande le titre ; un titre mal
  tapé n'efface rien (la casse et les espaces en trop ne comptent pas) ; le bon efface aussitôt le
  projet et ses fichiers, pour de bon, sans corbeille, et « Mes projets » dit « Le projet est
  supprimé. » ; le lien de lecture mène à la page neutre ; la vente du pass reste dans
  l'administration, le pass ne se reporte sur aucun autre projet (le porteur peut en offrir un).
- **F14-AC43 — Le pass à portée avant la limite** (demandé par le porteur le 23 octobre 2026 :
  l'achat avant la limite ne passait que par les réglages du projet) : étant donné « Paiement
  ouvert » allumé et « Le marais » sans pass à 3 scènes, alors « Parties et chapitres » lit
  « 3 scènes sur 40 · Pass du livre », et ce lien ouvre l'offre du pass, titrée « Ce livre est
  gratuit jusqu'à 40 scènes et 10 images », sans rien dire de refusé ; lorsque M. Bernard crée un
  projet, alors sa troisième question dit « Gratuit jusqu'à 40 scènes et 10 images ; le pass du
  livre les lève (20 €), à tout moment depuis le projet. », sans rien proposer d'acheter, le projet
  n'existant pas encore (une étape d'achat à la création, idée du porteur, écartée sur
  recommandation : pass payé avant de savoir si le projet vivra, contraire à « essayer, puis
  payer ») ; « Livre payant » éteint, ni le lien ni la phrase.
- **F14-AC44 — Le merci de la recharge** (demandé par le porteur le 23 octobre 2026, pendant le
  vrai achat) : étant donné M. Bernard à 30 ✦ qui recharge depuis « Mon compte », ou depuis le
  dialogue « Vous n'avez plus d'étoiles » ouvert dans une scène, lorsque le paiement est reçu,
  alors il revient sur cette page même, et un dialogue « Merci ! Vos étoiles sont arrivées » dit
  « +100 ✦ », son nouveau solde, ce que paient les étoiles et que la facture arrive par courriel,
  avec « Continuer » ; plus court que le merci du pass, sans image de livre. Avant, la recharge
  ramenait toujours à « Mon compte », avec une phrase passagère.
- **F14-AC54 — Le livre gratuit, l'IA payante** (décidé par le porteur le 8 novembre 2026) :
  étant donné « Paiement ouvert » allumé et « Livre payant » éteint, alors M. Bernard crée une
  41e scène et pose une 11e image, ne voit ni pass ni décompte « sur 40 », et recharge ses
  étoiles depuis « Mon compte » ; l'accueil dit « Gratuit. », des scènes et des images
  « illimitées » et « Plus d'étoiles : 5 € les 100. », sans pass ; lorsque le porteur allume
  « Livre payant », alors « Le marais », créé avant, reste sans limite et sans pass, et un projet
  créé ensuite a ses limites ; « Livre payant » allumé et « Paiement ouvert » éteint, aucune
  limite ne vaut ; M. Bernard ne change pas la marque « sans limite » de ses projets.
- **F14-AC79 — Le livre payant hors du français** (décidé par le porteur le
  4 décembre 2026) : étant donné « Paiement ouvert » et « Livre payant hors du
  français » allumés, « Livre payant » éteint, lorsque Ms Taylor, compte en
  anglais, crée un projet, alors il n'a pas la marque « sans limite » : à
  40 scènes, rien n'est créé et elle lit ce que le pass lève, à 20 € ; lorsque
  M. Bernard, compte en français, crée un projet, alors il a la marque et
  aucune limite, même s'il écrit le livre en anglais ; le projet que Ms Taylor
  avait créé avant que l'interrupteur s'allume reste sans limite ; lorsqu'elle
  passe son compte en français, son projet garde ses limites. L'accueil de
  `onceuponaclassroom.com` dit le livre gratuit jusqu'à 40 scènes et le pass,
  celui d'`iletaituneclasse.com` « Offert aux collègues… ». Lorsque Ms Taylor
  achète le pass et déclare le Chili, que le marchand ne couvre pas, alors
  rien ne se paie, son livre passe sans limite et elle lit « The pass isn’t on
  sale in this country yet. This book stays unlimited, at no cost. » ; lorsqu'elle déclare le Royaume-Uni, la page de Stripe
  s'ouvre, avec la catégorie de taxe SaaS. Interrupteur éteint, ses projets
  naissent sans limite, comme depuis le 8 novembre 2026.

*Référencement et mesure (décidés le 24 octobre 2026)*

- **F14-AC45 — Robots et plan du site :** étant donné `/robots.txt`, alors
  il ouvre l'accueil, l'« Aide » et les textes à tous les robots, ferme
  l'application et `/lire` à tous, et donne le plan du site ; `/sitemap.xml`
  liste ces pages publiques à l'adresse `iletaituneclasse.com`, et elles
  seules. Révisé le 9 novembre 2026 sur décision du porteur : les images des
  livres de la bibliothèque (`/images/publie/`), déjà visibles de tous, sont
  ouvertes aux moteurs de recherche, non aux robots des IA ; les adresses des
  livres restent hors des moteurs (F15-AC12).
- **F14-AC46 — Une seule adresse :** étant donné
  `il-etait-une-classe.vercel.app/aide` ou `you-are-a-hero-v1.vercel.app/`,
  alors on arrive, par une redirection permanente, à la même page du `.com` ;
  la tâche de la nuit (`/taches/…`) répond sans redirection ; chaque page
  publique donne son adresse canonique au `.com`.
- **F14-AC47 — L'accueil en cache :** étant donné un visiteur sans compte,
  alors l'accueil lui est servi depuis le cache ; étant donné M. Bernard
  connecté, ou un poste où sa classe est ouverte, lorsqu'il ouvre `/`, alors
  il arrive comme avant à son dernier projet, à « Mes projets », à
  `/travail` ou à `/classe/qui` (F06-AC53) ; un livre retiré de l'accueil
  ou un prix changé y paraissent sans nouveau déploiement.
- **F14-AC48 — Ce que lisent les IA :** étant donné `/llms.txt`, alors il
  dit ce qu'est l'outil, pour qui, ses prix actuels et les adresses des
  pages publiques ; l'accueil porte l'organisation, le site et l'application
  avec son offre (gratuit, le pass, la recharge) en données structurées,
  l'« Aide » ses questions telles qu'affichées, et la visite en vidéo, quand
  elle est en ligne, sa description.
- **F14-AC49 — Mesurer sans suivre :** étant donné un visiteur de l'accueil,
  de l'« Aide » ou d'une entrée, alors sa page vue est comptée, sans témoin ;
  dans `/classe`, `/travail`, `/lire` et l'espace de l'adulte, aucun script
  de mesure n'est chargé ; un navigateur où le porteur a ouvert
  l'administration ne compte plus ses visites (demandé par lui le
  25 octobre 2026).
- **F14-AC50 — Les conversions :** étant donné M. Bernard qui crée son
  compte, un projet, achète un pass ou une recharge, alors un événement
  `compte_cree`, `projet_cree`, `pass_achete` ou `recharge_achetee` part du
  serveur, sans son nom ni son adresse ; les comptes du porteur n'en
  envoient aucun ; une mesure qui échoue n'empêche rien.
- **F14-AC51 — La confidentialité dit la mesure :** étant donné la page
  « Confidentialité », alors elle dit ce qui est compté et par qui, qu'aucun
  témoin ne sert à la mesure, et liste les témoins du site ; aucun bandeau ne
  s'affiche.

*Le guide (construit le 30 octobre 2026, maquette A2 de
[design.md](design.md#guide--écrire-un-livre-dont-vous-êtes-le-héros---maquettes-30-octobre-2026))*

- **F14-AC52 — Le guide se lit :** étant donné un visiteur qui ouvre
  `/guide/ecrire-un-livre-dont-vous-etes-le-heros`, alors il lit le titre, la
  définition, l'auteur et la date de mise à jour, « En bref », puis un
  sommaire des quinze parties dont chaque ligne mène à sa question ; sur
  grand écran, le sommaire reste à côté du texte et marque la question qu'on
  lit ; sur téléphone, un bouton « Sommaire » paraît une fois le sommaire
  dépassé ; le texte est celui du
  [document du guide](guide-ecrire-un-livre-dont-vous-etes-le-heros.md)
  (`npm run guide:texte`), cinq encarts de l'outil au plus, et il ne renvoie à
  aucune page qui n'existe pas encore. *(Révisé le 19 novembre 2026 : il
  renvoie à la page « Ressources », F14-AC59 Révisé le 24 novembre 2026 : quinze
  parties, la dernière pour l'histoire classique.)*
- **F14-AC53 — Le guide se trouve :** étant donné le plan du site,
  `robots.txt` et `llms.txt`, alors le guide y est, ses images ouvertes aux
  robots des IA ; le pied de chaque page publique y mène ; il porte son titre
  d'onglet sans le nom du site, son adresse canonique, son image de partage et
  ses données d'article (auteur, date, questions).

*La page « Ressources » (entretien du 19 novembre 2026,
[règles plus haut](#f14-ressources))*

- **F14-AC55 — La page se lit :** étant donné un visiteur sans compte qui
  ouvre `/ressources`, alors il lit le grand titre, le chapeau, la ligne
  d'usage et sa licence Creative Commons BY-NC 4.0 liée, un sommaire, le bloc
  « Pour mener le projet », puis les quatre temps du déroulé, chacun avec sa
  phrase ; chaque document a son titre, à quoi il sert et quand, son format,
  la vignette de sa première page et un bouton par version ; en 390 px, rien
  ne déborde de côté et les vignettes ne se chargent qu'en approchant.
- **F14-AC56 — Les PDF se téléchargent :** étant donné M. Bernard qui
  clique « Version à compléter » sous la leçon 1, alors le PDF s'ouvre depuis
  `/ressources/lecon-1-livre-jeu-a-completer.pdf`, sans connexion ; un clic
  sur la vignette ouvre la version complète ; un test vérifie que chaque
  PDF et chaque vignette annoncés par la liste des documents existent.
- **F14-AC57 — Les ressources propres à l'outil se distinguent :** étant
  donné la page, alors « J'écris sur le site » porte l'étiquette « Avec Il
  était une classe » et le petit dragon, à sa place dans le temps 3 ; aucun
  autre document ne la porte, déroulé compris.
- **F14-AC58 — Les programmes en texte :** étant donné l'encart « Les
  programmes », alors il dit en quelques phrases ce que le projet travaille
  en français aux cycles 2 et 3, cite les deux arrêtés et leurs Bulletins
  officiels avec leurs dates, et mène au PDF « Le livre-jeu et les
  programmes », sans en recopier les citations.
- **F14-AC59 — La page se trouve :** étant donné un grand écran, alors
  « Ressources » est dans l'en-tête entre « Guide » et « Aide » ; sur
  téléphone, au pied ; le pied de chaque page publique y mène ; le guide y
  renvoie dans son chapeau et dans quatre questions au plus ; la question
  « De quel matériel ai-je besoin ? » de l'« Aide » et l'accueil, à côté du
  guide, y mènent ; le plan du site et `robots.txt` l'ouvrent, et `llms.txt`
  la cite avec chaque PDF et sa phrase ; elle porte son titre d'onglet, sa
  description, son adresse canonique, son image de partage et sa date de
  mise à jour.
- **F14-AC60 — Le déroulé relié :** étant donné le PDF du déroulé, ouvert
  hors du site, alors chaque document qu'il cite comme à imprimer est un
  lien qui mène à son PDF sur `iletaituneclasse.com/ressources/`.
- **F14-AC61 — Une seule autorisation :** étant donné un ancien lien vers
  `/modeles/autorisation-de-diffusion` (ou son fichier), alors il renvoie,
  pour de bon, à la lettre aux familles sur la page « Ressources » ; dans
  l'« Aide », l'étape « Imprimer et partager » (au partage et à la
  proposition à la bibliothèque), le guide et `llms.txt`, le lien de
  l'autorisation mène au coupon seul, trois par feuille, la page
  « Ressources » donnant aussi la lettre entière ; le modèle d'information des
  familles et le contrat de sous-traitance restent dans l'« Aide ».

*Les tutos vidéo posés (21 novembre 2026,
[règles plus haut](#f14-tutos-poses))*

- **F14-AC62 — La série sur la page « Aide » :** étant donné un visiteur
  sans compte qui ouvre `/aide`, alors il voit « Les tutos en vidéo » avant
  les questions, en quatre temps dans l'ordre du projet ; chaque tuto posé a
  son affiche, son numéro dans la série, son titre et sa durée
  (« 1 min 22 ») ; « Construire les chemins » et « Vérifier les chemins »
  portent « Récit à choix » ; en 390 px, deux par ligne, rien ne déborde.
- **F14-AC63 — Le tuto se regarde sur le site :** étant donné M. Bernard
  qui clique « Parties et chapitres », alors une fenêtre joue
  `/tutos/tuto-parties.mp4`, servi par le site, sans lecteur ni témoin
  d'un autre service ; les sous-titres en français se choisissent dans le
  lecteur ; « Tuto suivant : Construire les chemins » lance le 5 ;
  « Fermer » referme la fenêtre et met la vidéo en pause ; un test vérifie
  que la vidéo, les sous-titres et l'affiche de chaque tuto posé existent.
- **F14-AC64 — Les moteurs lisent les tutos :** étant donné la page
  « Aide », alors elle porte un `VideoObject` par tuto posé (nom, phrase,
  affiche, adresse de la vidéo, durée, date), et `llms.txt` dit que l'Aide
  a un tuto vidéo pour chaque étape ; `/tutos/` est ouvert aux robots des
  IA, l'« Aide » datée dans le plan du site, ses vidéos gardées par le
  navigateur.
- **F14-AC65 — L'écran d'aide montre le tuto de son étape :** étant donné
  l'écran d'aide de « Parties et chapitres » d'un récit à choix, alors les
  vignettes « Parties et chapitres » et « Construire les chemins » sont sous
  son titre, et un clic ouvre la même fenêtre ; dans un récit classique,
  seule la première ; l'écran d'aide du Suivi d'un projet personnel n'en
  montre aucune ; la correspondance des autres écrans est celle des règles.
- **F14-AC66 — Sans écran d'aide, un tuto quand même :** étant donné
  « Mettre en page » ouvert, alors « Tuto » est à la place de « Aide » dans
  la ligne du titre et ouvre le tuto 10 ; de même « Imprimer et partager »
  et le tuto 11 ; étant donné M. Bernard sans projet, alors « Voir le tuto ·
  1 min 20 » est sous « Créer mon premier projet ».
- **F14-AC67 — Un tuto non validé ne paraît pas :** étant donné un tuto
  dont le rendu attend l'avis du porteur, alors il n'est ni sur la page
  « Aide », ni dans un écran de l'application, ni dans les données
  structurées.

*La vidéo des aides de l'IA posée (22 novembre 2026,
[règles plus haut](#f14-video-ia-posee))*

- **F14-AC68 — Hors série sur la page « Aide » :** étant donné un visiteur
  qui ouvre `/aide`, alors, après les quatre temps, une rangée « Avec
  l'IA » porte la carte « Gagner du temps avec l'IA », sans numéro, sa
  durée (« 2 min 33 ») et une phrase ; un clic joue `/tutos/aides-ia.mp4`
  dans la fenêtre des tutos, sans « Tuto suivant » ; la page porte son
  `VideoObject`, `llms.txt` la cite ; un test vérifie que sa vidéo, ses
  sous-titres et son affiche existent.
- **F14-AC69 — « Mon compte » et l'accueil :** étant donné Mme Laurent sur
  « Mon compte », alors la vignette « Gagner du temps avec l'IA · Vidéo ·
  2 min 33 » est sous son solde et ouvre la même fenêtre ; étant donné un
  visiteur sur l'accueil, alors « Voir en vidéo · 2 min 33 » est sous
  l'aparté « Et l'IA ? » et ouvre la vidéo sur place, l'accueil ne montrant
  ni son affiche ni sa carte ; le dialogue de recharge n'a pas de vidéo.
- **F14-AC70 — L'invitation, pour qui n'a pas essayé :** étant donné
  M. Bernard, qui a un projet et n'a encore utilisé aucune aide, alors une
  carte « Gagner du temps avec l'IA · 2 min 33 · 30 ✦ pour essayer » est au
  pied de la colonne, au-dessus de son nom ; lorsqu'une aide lui répond,
  elle s'en va sur place et ne revient pas ; lorsqu'il clique sa croix, ou
  qu'il ouvre la vidéo depuis la carte puis la referme, elle s'en va et ne
  revient pas après rechargement ; étant donné un compte sans projet, ou
  dont les aides sont éteintes, ou le compte du créateur, alors aucune
  carte.
- **F14-AC71 — Une invitation, pas une réclame :** étant donné
  l'invitation affichée, alors elle n'est que dans la colonne de l'espace
  adulte (jamais dans `/classe`, `/travail`, `/lire` ni une page publique),
  aucune fenêtre ne s'ouvre seule et la vidéo ne part qu'au clic ; colonne
  repliée, elle se réduit au signe de l'IA ; en 390 px, elle est dans le
  tiroir, et rien ne déborde.

*Les deux sortes de récit sur les pages publiques (23 novembre 2026,
[règles plus haut](#f14-deux-recits))*

- **F14-AC72 — Le premier écran de l'accueil :** étant donné un visiteur
  sans compte qui ouvre l'accueil, alors le titre d'onglet commence par
  « Écrire un livre avec sa classe » et tient en 75 signes au plus ; ce titre
  et la description nomment « livre dont vous êtes le héros » puis
  l'histoire, la description en 160 signes au plus ; le grand
  titre, le titre de partage et le pied des pages publiques disent « Votre
  classe écrit son livre. » ; la phrase dessous est « Un livre dont vous êtes
  le héros ou une histoire classique. » ; l'image de
  partage montre ce premier écran ; aucun de ces textes ne dit « roman » ni
  « recueil », et la page ne porte aucun badge « livre-jeu seulement ».
- **F14-AC73 — Le troisième temps :** étant donné le passage 12, alors « Le
  livre prend forme » dit que l'application compose le PDF, puis que, pour un
  livre-jeu, elle vérifie aussi les chemins et numérote les passages.
- **F14-AC74 — Deux questions de l'« Aide » :** étant donné un visiteur sur
  `/aide`, alors « Peut-on écrire une histoire classique avec sa classe ? »
  suit la définition du livre dont vous êtes le héros et répond oui, la sorte
  de récit se choisissant à la création du projet, sans se changer ensuite ;
  « Peut-on écrire seul, sans classe ? » est plus bas et répond oui, par
  « Moi » à « Qui écrit ? », pour l'une ou l'autre sorte de récit ; les deux
  s'affichent quelle que soit l'offre et sont dans les données structurées
  de la page.
- **F14-AC75 — `llms.txt` :** étant donné `/llms.txt`, alors sa première
  phrase dit « écrire un livre avec sa classe », une rubrique « Histoire
  classique » suit celle du livre dont vous êtes le héros, la composition du
  livre dit ce qui est propre au livre-jeu, et l'auteur seul y est, « à choix
  ou classique, sans classe ».
- **F14-AC76 — La page de l'auteur seul :** étant donné un visiteur sans
  compte, lorsqu'il ouvre `/creer-un-livre-dont-vous-etes-le-heros`, alors
  le titre d'onglet commence par « Créer un livre dont vous êtes le héros »
  (60 signes au plus, sans « comment » ni « classe »), la description tient
  en 160 signes et dit « histoire interactive » ; la page montre trois temps,
  du plan au livre, les aides de l'IA et leur prix en étoiles, dit « Moi » à
  « Qui écrit ? » et le prix lu dans les réglages, sans faire de l'auteur seul
  un second choix (« pensé d'abord pour la classe »), propose « Créer un
  compte » dès l'introduction et à la fin, ne dit l'histoire classique que
  dans la phrase de « Pour commencer », ne montre aucune vidéo, et ne dit ni
  roman ni recueil ;
  la page est dans le plan du site, ouverte aux robots des IA, mesurée, et
  `llms.txt` la liste ; elle n'est liée que depuis la colonne « Commencer »
  du pied des pages publiques et la réponse de l'« Aide » « Peut-on écrire
  seul, sans classe ? », jamais depuis la barre du haut ni l'accueil.
- **F14-AC78 — Le passage 27 avec un exemple du site :** étant donné les
  livres de l'accueil « Électro Nick », écrit par la classe du porteur, et
  « Le hérisson qui voulait voir la mer », histoire classique d'exemple,
  lorsqu'un visiteur ouvre l'accueil, alors le passage 27 s'intitule « Deux
  livres à feuilleter. », dit « Électro Nick, un livre dont vous êtes le
  héros, a été écrit par mes élèves, puis imprimé et lu par leurs
  familles. Le hérisson qui voulait voir la mer est une histoire classique
  pour les plus jeunes. Les deux se lisent gratuitement dans la
  bibliothèque. », avec le lien vers la bibliothèque (« un exemple du
  site », d'abord proposé, est retiré par le porteur le même jour) ; sous les
  couvertures, « 323 passages » et « Histoire classique », si bien que les
  deux « Feuilleter » sont à la même hauteur ; rien ne dit que l'exemple a
  été écrit par des élèves, ni par qui. Avec « Bouquin mène l'enquête » en
  second, le texte du 26 octobre 2026 reste. Dans l'« Aide », la réponse à
  « Peut-on écrire une histoire classique avec sa classe ? » porte « Lire un
  exemple », qui ouvre le hérisson dans le lecteur
  (`/lire/bibliotheque/le-herisson-qui-voulait-voir-la-mer`).
- **F14-AC77 — Les mots de la bibliothèque :** étant donné un récit
  classique publié, « Le grand voyage », pour des lecteurs de 8 à 10 ans,
  lorsqu'un visiteur ouvre la bibliothèque, alors sa carte dit « 8 à 10 ans ·
  Histoire classique », son tiroir « Histoire classique, qui se lit du début
  à la fin », et le filtre propose « Livres-jeux » et « Histoires
  classiques » ; aucun de ces textes ne dit « Récit » seul, « roman » ni
  « recueil ».

**Questions ouvertes :** le médiateur de la consommation, à la charge du porteur (l'entité qui
facture est réglée le 21 octobre 2026), reporté par lui le 23 octobre 2026 : le site n'en
parle pas ; il a allumé « Paiement ouvert » en ligne le même jour sans lui, contre la
recommandation d'attendre, la loi (code de la consommation, L612-1) l'exigeant de tout
professionnel qui vend à des particuliers ; la relecture juridique des
textes ; le paiement des mairies sur bon de commande ; le dépôt de la marque ; un pass pour tous les
projets d'un enseignant, idée du porteur du 23 octobre 2026, à trancher sur
les premières ventes (l'administration dira si des enseignants achètent
plusieurs passes) : recommandé, s'il se fait, à l'année scolaire plutôt qu'à
vie, et sans étoiles sans fin, qui paient l'IA au coût réel.

**Hors de cette livraison :** abonnement ; paiement sur bon de commande ou
par mandat administratif ; page de discussion avec le support. Les autres
langues, d'abord hors de cette livraison, sont décidées le 28 novembre 2026
([F16](#f16--langues)).

## F15 — Bibliothèque publique des livres

Section ouverte par un entretien court commencé le 25 octobre 2026. Elle
reprend la vitrine et la bibliothèque mises de côté en
[F12.2](#f122--droits-de-diffusion-et-éventuelle-vitrine-du-site) ; elle
n'autorise aucun développement. **Entretien validé dans son ensemble par le
porteur le 25 octobre 2026** (« je valide l'ensemble »), précisions comprises
(tri, filtres et présentation de la liste ; adresse d'un livre fixée à la
première publication ; une proposition en attente par projet ; la
bibliothèque côté élève, son âge, son réglage et ses cœurs par profil).

**Intention du porteur, exprimée le 25 octobre 2026 :** un enseignant
propose un livre terminé à la bibliothèque, après avoir fait signer les
droits aux parents. Le livre est mis de côté le temps que le porteur le fasse
analyser par l'IA, pour vérifier que rien n'est inapproprié, puis il le
publie sur une page dédiée, lisible par tous. Les lecteurs peuvent envoyer
des cœurs aux histoires qu'ils préfèrent.

**Faits de départ, relevés le 25 octobre 2026 :**

- Le modèle d'autorisation de diffusion en ligne (F14) ne couvre que le lien
  de lecture et dit aux familles : « Le lien n'est publié nulle part ». Il
  ne vaut pas pour une bibliothèque publique.
- La version partagée montre par défaut les prénoms des élèves et la ligne de
  classe (F12.1, révisé le 3 octobre 2026) ; les pages de `/lire` sont
  fermées aux moteurs et aux robots des IA (F12.1, F14-AC45).
- Le signalement d'un livre partagé passe par l'adresse de contact, sans lien
  dans le lecteur, décidé le 20 octobre 2026 pour des liens non publiés (F14,
  « Contenu signalé »).
- Une relecture par le porteur existe déjà dans l'administration pour la
  bibliothèque d'images (F10.1, F10-AC53) ; le mot « bibliothèque » y est
  déjà employé.

**Décidé par le porteur le 25 octobre 2026 :**

- **Une version publiée, à part du partage.** Proposer un livre à la
  bibliothèque fige une copie à part, la version publiée, distincte de la
  version partagée de F12.1 : c'est ce contenu précis que le porteur relit,
  et une mise à jour du partage ne change rien en public. Proposer demande
  les mêmes conditions que le partage, calculées par la même règle
  ([F11.2](#f112--pdf-de-travail-et-pdf-définitif), « Une seule règle »),
  mais pas que le lien de lecture ou la lecture par les classes soient
  ouverts. Retirer le lien ne retire pas le livre de la bibliothèque, et
  inversement. **Mettre à jour :** « Proposer la mise à jour » fige une
  nouvelle copie, qui passe à son tour par la relecture ; la version publiée
  reste lisible en attendant, puis elle est remplacée à la même adresse, et
  le porteur voit quels passages ont changé. Les cœurs et les lectures en
  cours suivent les passages par leur identité, comme en F12.1 (« lecture
  en cours et mise à jour »). Alternative écartée : la bibliothèque comme
  troisième canal de la version partagée, dont chaque mise à jour aurait
  mis en public un contenu non relu.
- **Vocabulaire.** « Bibliothèque » désigne l'espace public des livres ;
  « Proposer à la bibliothèque », le geste de l'enseignant ; « livre
  publié », ce qui y est. La bibliothèque d'images de F10.1 garde toujours
  son nom entier.
- **Autorisation des familles.** *(Révisé le 19 novembre 2026 : le modèle
  est retiré, le coupon de la lettre aux familles le remplace, un seul
  accord qui couvre le lien pour les familles et la bibliothèque, F14,
  [« Une seule autorisation »](#f14-autorisation-unique). Ce qui suit dit
  l'ancien modèle.)* Le modèle d'autorisation de diffusion
  porte la ligne « dans la bibliothèque du site », sans plus de précision,
  décision du porteur, qui juge la formulation détaillée inutile ; la ligne
  « par un lien de lecture », d'abord décidée à côté, tombe avec le lien
  seul (plus bas, « Deux façons de partager »). *(Le lien revient le
  17 novembre 2026, couvert par la première ligne du modèle, sans ligne à
  lui, [plus bas](#f15-lien-familles).)* La ligne garde la forme
  actuelle « ☐ autorise ☐ n'autorise pas », rien n'y étant coché d'avance (une autorisation cochée d'avance se
  conteste, et l'attestation de l'enseignant s'y appuie). Le paragraphe
  d'explication du modèle, qui dit aujourd'hui « Le lien n'est publié nulle
  part », est réécrit en conséquence. Le retrait
  d'une autorisation fait quitter la bibliothèque au livre (un livre à choix
  ne se publie pas sans les textes d'un élève).
  Décidé par le porteur le 3 novembre 2026, avec le guide (partie 12) : le
  modèle demande aussi l'autorisation d'imprimer les textes et les dessins
  dans le livre de la classe et de les lire avec le code de classe, sur une
  ligne de même forme placée avant celle de la bibliothèque ; seule celle de
  la bibliothèque se retire après coup.
- **Attestation, sans dépôt.** Proposer un livre demande de cocher : « J'ai
  l'autorisation écrite des représentants légaux de chaque élève dont un
  texte ou un dessin figure dans ce livre. » Les formulaires signés ne sont
  ni déposés ni gardés par le site.
- **Conditions d'utilisation.** Une clause : en proposant un livre, l'adulte
  permet à l'éditeur de l'afficher publiquement et gratuitement tant qu'il
  est dans la bibliothèque. Elle rejoint la relecture juridique reportée par
  le porteur (F14).
- **Ce que voit le public : comme le livre partagé.** Décision du porteur,
  qui écarte la version sans prénoms d'abord recommandée (« des prénoms, ça
  ne veut rien dire, et dans le livre on ne sait pas qui a écrit quoi ») :
  la version publiée montre ce que montre la version partagée, avec les
  mêmes réglages de F12.1 (ligne de la page de titre, son texte propre au
  partage, page des auteurs), prénoms compris par défaut. C'est l'enseignant
  qui décide d'y mettre ou non le nom de l'école ou autre chose, en écrivant
  la ligne de classe. Un réglage par canal reste différé, comme en F12.1.
  Alternatives écartées : une formule imposée (« Écrit par une classe de
  CM1 »), les pages des auteurs et de fin retirées, la page de titre en
  image remplacée.
- **Ce que vérifie l'IA.** À chaque proposition et à chaque mise à jour,
  l'IA lit tout le livre, textes et images, pour l'âge des lecteurs réglé
  dans le projet ([F13-AC29](#f13--assistance-ia-facultative)) : violence ou
  horreur trop fortes pour cet âge, sexualité, haine et insultes, moquerie
  visant une personne réelle, texte recopié ou personnage protégé (droits
  d'auteur), texte écrit dans une image (sauf, sur une couverture, les
  textes demandés, révisé le 26 octobre 2026 en
  [F11.4](#f114--intérieur-du-livre-pages-de-présentation-et-couverture)).
  Elle ne signale pas les prénoms.
  Elle ne décide rien : ni publication, ni refus. Elle rend au porteur un
  rapport court, rien ou quelques points, chacun avec le numéro du passage
  et la phrase en cause ; le porteur juge sur ce rapport, sans lire le livre
  entier.
- **Son coût, à la charge du porteur.** Sonnet 5.5, le modèle se changeant à
  un seul endroit comme pour les aides ; aucune étoile n'est débitée à
  l'enseignant, et la dépense paraît dans celle de l'IA de l'administration.
  Estimation du 25 octobre 2026, aux prix relevés le 17 octobre, non
  mesurée : environ 0,15 dollar pour un livre de 80 passages et 20 images,
  autant pour chaque mise à jour, l'IA relisant tout ; à peu près le double
  avec Opus 5.5. **Mesuré le 25 octobre 2026,** en local, sur un livre de
  213 passages et 20 images : 0,104 dollar.
- **La file de relecture.** Une page « Bibliothèque » de l'administration,
  sur le modèle de celle de la bibliothèque d'images (F10.1), où mène une
  ligne de la page principale (« 2 livres à relire ») : pour chaque livre,
  le titre, le compte, la date, le rapport de l'IA, chaque point ouvrant son
  passage dans le lecteur, puis « Publier » et « Refuser ». Une mise à jour
  y montre aussi les passages changés.
- **Pas de tri sur la qualité.** Le porteur refuse ce qui est inacceptable,
  non un livre qu'il trouve faible : refuser le livre d'une classe parce
  qu'il est moyen blesse, prend du temps et fait de lui un éditeur ; les
  cœurs font le tri.
- **Refus et motifs.** Le porteur écrit le motif, aidé de trois phrases
  prêtes (contenu inadapté à l'âge des lecteurs, personnage ou texte
  protégé, autre) ; il part par courriel à l'enseignant, qui corrige et
  propose de nouveau. Un refus de mise à jour laisse la version publiée
  lisible.
- **Côté enseignant**, dans l'étape « Imprimer et partager » de
  [F11.6](#f116--trois-temps-pour-préparer-le-livre) : « En attente de
  relecture », « Publié », avec le lien de la page du livre, ou « Refusé »,
  avec le motif ; un courriel à la publication. Aucun délai n'est promis,
  comme pour le support (F14).

- **Deux façons de partager, privée et publique ; plus de lien seul.**
  Décidé par le porteur le 25 octobre 2026 : « Imprimer et partager »
  propose deux possibilités, et plus de partage intermédiaire par un lien
  seul.
  - **Privé :** le compte de l'élève, c'est-à-dire la lecture par les classes
    de [F12.3](#f123--lecture-des-anciens-livres-par-les-autres-classes)
    (« À mes classes ») ; l'élève lit le livre à la maison, en famille, en
    s'identifiant comme en classe. Les horaires de la classe ne la limitent
    pas (F06-AC31).
  - **Public :** la bibliothèque, avec un lien qui mène directement au livre.
  - Le lien de lecture de F12.1, transmissible sans être publié, disparaît
    comme choix proposé. Le modèle d'autorisation de diffusion ne garde que
    la ligne de la bibliothèque, la lecture privée restant dans la classe.
    Ce que deviennent les liens déjà ouverts, la fin de l'année et le mode
    personnel sont à régler (questions plus bas).
    *(Révisé le 17 novembre 2026 : le lien revient dans la voie privée, sous
    le nom « Lien pour les familles », et la bibliothèque est mise en avant,
    plus bas, « [Lien pour les familles et bibliothèque mise en
    avant](#f15-lien-familles) ».)*
- **Les cœurs.** Sur la fiche du livre et après la fin dans le lecteur,
  jamais pendant la lecture ; un clic donne, un autre retire ; un par livre
  et par navigateur, sans compte. Le nombre paraît sur la fiche et sur la
  carte de la liste, sauf à zéro, où l'on voit le seul cœur vide. Contre les
  abus : un identifiant tiré au hasard, gardé par le navigateur pour une
  fonction que le lecteur demande, donc sans bandeau ; et une limite large
  par adresse réseau, de l'ordre de 40 cœurs par livre et par jour, une
  école entière sortant par une seule adresse. Acceptés : une classe qui
  aime son propre livre, quelqu'un qui vide ses données pour recommencer.
  Les cœurs sont un signal, non un concours : ni prix, ni classement mis en
  avant au-delà du tri.

- **Fin d'année : « Lire » reste ouvert.** Une classe terminée garde, pour
  ses élèves, l'accès à « Lire » et à lui seul, jusqu'à ce que l'enseignant
  la supprime : l'élève s'identifie comme avant et lit les livres partagés
  « À mes classes », sans rien pouvoir écrire. Le livre reste ainsi aux
  familles sans lien. Révise « Terminer l'année »
  ([F01.1](#f011--classes-années-et-éventuel-espace-école)), qui fermait tout
  l'accès de classe. Alternative écartée : la lecture privée qui s'arrête en
  juin, le PDF ou le livre imprimé restant aux familles.
- **Délai de relecture.** Le lien public n'existe qu'une fois le livre
  publié ; d'ici là l'étape dit « En attente de relecture », et la lecture
  privée fonctionne aussitôt.
- **Mode personnel admis.** Sans lien seul, un adulte qui écrit seul sans
  classe ne pourrait plus rien partager : la bibliothèque accepte aussi les
  livres du mode personnel, avec l'attestation « Je suis l'auteur de ce
  livre et j'ai les droits de ses images. » La recommandation d'abord donnée
  (livres de classe seulement) est revue sur ce fait. *(Depuis le
  17 novembre 2026, il peut aussi partager par le lien pour les familles,
  sans classe, [plus bas](#f15-lien-familles).)*
- **Les livres de l'accueil.** Les deux livres du porteur, partagés par
  lien, deviennent des livres de la bibliothèque, qu'il publie lui-même sans
  passer par la file. « Livres de l'accueil »
  ([F14-AC40](#f14--ouverture-offre-et-exploitation)) les choisit désormais
  parmi tous les livres publiés, ceux des autres comptes compris, la
  couverture restant déposée par le porteur (révisé le 26 octobre 2026 : la
  couverture est celle du livre, faite ou importée par son auteur, F11.4,
  « Couverture faite sur le site »). Aucun autre lien de lecture
  n'est ouvert au 25 octobre 2026 (dit par le porteur) : rien d'autre à
  convertir.
- **Une page indexée, des livres qui ne le sont pas.** `/bibliotheque`,
  ouverte aux moteurs, au plan du site et à `llms.txt`, montre les livres en
  cartes ; un tiroir de détails donne la couverture du livre (F11.4,
  26 octobre 2026), ou à défaut sa page de titre,
  la présentation, l'âge des lecteurs, le type de récit, les cœurs et
  « Lire ». Chaque livre a sa propre adresse,
  `/bibliotheque/la-lanterne-du-passeur`, qui est le lien direct donné aux
  familles : elle ouvre la bibliothèque, tiroir du livre ouvert, et reste
  fermée aux moteurs, comme le lecteur. Motif : les clients sont des
  enseignants, qui ne cherchent pas des titres de livres d'enfants ; une
  fiche de deux phrases est un contenu trop mince ; la preuve que des
  classes écrivent de vrais livres tient dans la page de la bibliothèque.
  Si elle dépasse une trentaine de livres et que la Search Console montre
  des recherches, ouvrir ces adresses aux moteurs ne demande qu'une règle à
  changer. Alternative écartée : une page indexée par livre.
- **Liste, tri, filtres.** « Les plus récents » par défaut, « Les plus
  aimés » au choix ; filtres par âge des lecteurs (les cinq valeurs du
  projet) et par type de récit ; recherche dans le titre et la
  présentation. La présentation, deux ou trois phrases, s'écrit en proposant
  le livre, avec « ✦ Proposer » payé en étoiles comme les autres aides, et
  passe par la relecture. Un lien « Bibliothèque » sur l'accueil et au pied
  des pages publiques. L'adresse d'un livre se tire de son titre à la
  première publication (suffixe en cas de doublon) et ne change plus, même
  si le titre change. *(Révisé le 1er décembre 2026, [F16.8](#f16--langues) : la page montre le rayon de sa langue ; un troisième filtre,
  « Autres langues », paraît dès qu'il y a des livres d'autres langues.)*
- **Retirer.** L'enseignant choisit « Retirer de la bibliothèque » dans
  « Imprimer et partager », à tout moment : le retrait est immédiat, sans
  relecture, et l'adresse du livre affiche « Ce livre n'est plus dans la
  bibliothèque », sans titre ni nom, comme une adresse inconnue. Proposé de
  nouveau, le livre repasse par la relecture et retrouve ses cœurs. Le
  porteur retire un livre depuis l'administration, avec un motif envoyé par
  courriel à l'adulte, comme le retrait d'un partage (F14-AC25). Supprimer le
  projet ou le compte le retire aussitôt (F14-AC26, AC42).
- **Signaler.** Révise, pour la bibliothèque seulement, la décision du
  20 octobre 2026 (F14, « Contenu signalé »), prise pour des liens non
  publiés : la bibliothèque est publique et trouvée par les moteurs, et la
  règle européenne des services numériques demande à tout hébergeur un moyen
  électronique facile de signaler un contenu, avec sa place et son motif
  (lecture de Claude, sans avis juridique, jointe à la relecture reportée).
  Un « Signaler ce livre » discret dans le tiroir, pas dans le lecteur,
  ouvre un court formulaire : motif (inadapté à l'âge des lecteurs, haine ou
  insultes, vie privée, droits d'auteur, autre), numéro du passage
  facultatif, message, adresse de réponse. L'expéditeur reçoit un accusé de
  réception ; le porteur, un courriel et une ligne dans l'administration
  (« 1 signalement »). Le livre reste publié jusqu'à sa décision : aucun
  masquage automatique, que n'importe qui pourrait déclencher contre une
  classe. La lecture privée n'a pas ce lien.
- **Gratuite, sans lien avec le pass.** Proposer un livre et lire la
  bibliothèque sont gratuits pour tous ; un projet sans pass, dans ses
  limites gratuites, se propose comme un autre. Seule « ✦ Proposer » la
  présentation use des étoiles. Une seule proposition en attente par projet.
  Motif : la bibliothèque sert le site, vitrine et raison d'en parler ; la
  réserver aux livres qui ont un pass la viderait, et F14 garde déjà
  gratuits la lecture et le partage. Alternative écartée : la publication
  comme avantage du pass, qui ferait payer la vitrine à ceux qui la
  remplissent.
- **La bibliothèque dans « Lire », côté élève** (idée de Claude, retenue par
  le porteur le même jour). Les lectures de l'élève
  ([F12.3](#f123--lecture-des-anciens-livres-par-les-autres-classes))
  montrent, après les livres de l'enseignant, les livres de la bibliothèque
  de l'âge de la classe. Précisions de Claude, confirmées à la validation : l'âge est celui
  des lecteurs du projet le plus récent rattaché à la classe, « 8 à 10 ans »
  sans projet ; un livre « Adultes » n'y paraît jamais ; l'enseignant éteint
  cette partie dans les réglages de la classe, allumée par défaut ; un élève
  identifié donne un cœur par livre pour son profil, le poste partagé d'une
  classe ne retenant pas un seul cœur pour vingt-cinq élèves ; sa lecture
  est retenue par profil, comme les autres.
- **Mesure.** La page `/bibliotheque` est une page publique : Vercel Web
  Analytics y compte les pages vues, sans témoin (F14-AC49) ; le tiroir et
  le lecteur, non. Les robots des IA lisent `/bibliotheque`, non les
  adresses des livres.

<a id="f15-lien-familles"></a>
**Décidé par le porteur le 17 novembre 2026 — lien pour les familles et
bibliothèque mise en avant.** Il revient sur le « plus de lien seul » du
25 octobre : partager en ligne ne doit pas obliger à publier. Beaucoup
d'enseignants veulent seulement que les familles lisent le livre, souvent en
collant un lien dans l'ENT ou le cahier de liaison. Les comptes des élèves
n'y suffisent pas toujours (grands-parents, parent séparé, famille au loin),
et l'adulte qui écrit seul, sans classe, n'avait que la bibliothèque. Sans
lien, ces enseignants enverraient le PDF, qui perd les choix et ne se retire
pas. La bibliothèque reste la vitrine du site : elle est mise en avant par
ses vrais avantages, sans rendre le privé plus pénible.

- **La voie privée a deux interrupteurs indépendants :** « Comptes des
  élèves » (« À mes classes », [F12.3](#f123--lecture-des-anciens-livres-par-les-autres-classes))
  et « Lien pour les familles ». Les deux montrent la même version partagée
  (F12.1). Le lien reprend les règles de F12.1 : il ne change pas d'une mise
  à jour à l'autre, se retire ou se change, et ses pages sont fermées aux
  moteurs. La bibliothèque garde sa version publiée à part (plus haut).
- **Mode personnel :** le lien est proposé même sans classe.
- **Autorisation des familles, sans alourdir :** le modèle garde ses deux
  lignes. La première, qui couvre le livre imprimé et la lecture avec le
  code de classe, couvre aussi le lien pour les familles. La ligne de la
  bibliothèque reste à part.
- **La bibliothèque en premier.** Dans « Imprimer et partager », elle occupe
  la première et la plus grande carte, avec trois avantages en une ligne
  chacun : « Lu par d'autres classes » (le livre paraît dans « Lire » chez
  les élèves du même âge, F15-AC20), « Facile à retrouver » (sur le site,
  dans la bibliothèque), « Des cœurs de vos lecteurs ». La voie privée vient
  dessous, plus sobre. Rien n'est coché d'avance, et le privé reste aussi
  simple à faire.
- **L'adresse montrée plutôt que décrite :** la carte de la bibliothèque
  montre l'adresse que le livre aurait, tirée de son titre
  (`iletaituneclasse.com/bibliotheque/la-lanterne-du-passeur`), et le lien
  pour les familles montre le sien. L'adresse définitive se fixe toujours à
  la première publication (suffixe en cas de doublon).
- **Une invitation, une fois :** après le premier partage privé d'un livre
  qui n'a jamais été proposé, une ligne : « Votre livre pourrait aussi être
  lu par d'autres classes. » avec « Proposer à la bibliothèque ». Elle ne
  revient pas une fois fermée ou suivie.
- **Une fois le livre publié,** la partie du lien conseille en une ligne de
  donner plutôt l'adresse de la bibliothèque, plus facile à retenir. Le lien
  reste ouvert tant que l'enseignant ne le retire pas.
- **L'autorisation dès la rentrée :** le guide (partie 12) conseille de faire
  signer le modèle en septembre, pour que rien ne manque au moment de
  publier. Rien de plus dans l'application.
- **Idée, non décidée :** « Lu par 3 autres classes » sur la carte d'un livre
  publié. Ce décompte est nouveau ; il reste à vérifier ce que la base
  permet de compter.
- **Coûts :** développement estimé faible, non vérifié dans le code (le
  lecteur `/lire` et le lien existaient avant le 25 octobre) ; exploitation
  nulle (le lien ne passe pas par la relecture ; un signalement arrive par
  l'adresse de contact, F14) ; aucun effort commercial.
- **Alternatives écartées :** le statu quo (familles et adulte sans classe
  mal servis) ; un privé rendu plus pénible pour pousser vers la
  bibliothèque (perte de confiance, livres publiés à contrecœur).
- **Construit en local le 17 novembre 2026,** à sa demande (« Oui,
  construis »), un commit, sans migration (la colonne du lien existait) ;
  en ligne le même jour à sa demande (« Oui, en ligne »), code jusqu'à
  `20631c1`, déploiement réussi. Précisions prises en construisant : l'invitation ne se
  garde pas en base ; elle paraît à l'écran juste après le partage, et un
  rechargement la fait disparaître, ce qui tient « une fois » sans
  migration ; le lien se crée après le même rappel que les comptes des
  élèves ; son interrupteur se coupe par « Retirer le lien », le code restant
  celui du projet ; la carte privée s'intitule « vos élèves et leurs
  familles », ou « vos proches » sans classe ; le modèle d'autorisation dit
  désormais que le livre se lit aussi par les familles, avec un lien.
  Aucun parcours Playwright n'est écrit.

**Critères d'acceptation.** Les exemples prennent Mme Laurent, enseignante de
CM1, son livre « La lanterne du passeur », réglé sur « 8 à 10 ans », et le
porteur, administrateur.

*Proposer et relire*

- **F15-AC01 — Proposer :** étant donné « La lanterne du passeur » qui
  remplit les conditions du partage, lorsque Mme Laurent choisit « Public :
  la bibliothèque », écrit sa présentation et coche l'attestation, alors
  l'étape dit « En attente de relecture », le livre n'est lisible nulle part
  en public et son adresse affiche la page neutre ; sans la coche, rien ne
  part.
- **F15-AC02 — Conditions :** étant donné une scène incluse rouverte aux
  élèves, lorsque Mme Laurent propose le livre, alors la proposition est
  refusée avec le motif, comme un partage (F12-AC09).
- **F15-AC03 — Rapport de l'IA :** étant donné le passage 17, où un
  personnage dit « la maîtresse Mme Dupont est bête et grosse », et une page
  des auteurs de 25 prénoms, alors le rapport du porteur cite le passage 17
  et sa phrase, sans rien dire des prénoms ; aucune étoile de Mme Laurent
  n'est débitée, et le coût paraît dans la dépense d'IA de l'administration.
- **F15-AC04 — Publier :** étant donné le livre en attente, lorsque le
  porteur choisit « Publier », alors il paraît dans `/bibliotheque`,
  Mme Laurent reçoit un courriel, et l'étape dit « Publié » avec l'adresse
  `/bibliotheque/la-lanterne-du-passeur`.
- **F15-AC05 — Refuser :** étant donné le livre en attente, lorsque le
  porteur le refuse avec « Contenu inadapté à l'âge des lecteurs » et une
  phrase de sa main, alors Mme Laurent reçoit ce motif par courriel et le lit
  dans l'étape ; elle corrige et propose de nouveau.
- **F15-AC06 — Ce que voit le public :** étant donné une version partagée
  réglée avec la ligne « CM1 de l'école Jean-Moulin, 2026 » et la page des
  auteurs, lorsque le livre est publié, alors le public lit cette ligne et
  les 25 prénoms ; lorsque Mme Laurent retire la page des auteurs avant de
  proposer, alors aucun prénom n'y paraît.

*Mettre à jour et retirer*

- **F15-AC07 — Mise à jour relue :** étant donné le livre publié contenant
  « la brume s'épaissi », corrigé dans le projet, lorsque Mme Laurent
  propose la mise à jour, alors le public lit toujours « s'épaissi », le
  porteur voit le passage changé ; une fois publiée, la même adresse montre
  « s'épaissit », les cœurs restent, et un lecteur arrêté au passage 38
  continue (F12-AC25) ; refusée, l'ancienne version reste lisible.
- **F15-AC08 — Privé et public séparés :** étant donné le livre publié et
  ouvert « À mes classes », lorsque Mme Laurent met à jour le partage privé,
  alors le public ne voit rien changer ; lorsqu'elle retire le partage
  privé, alors le livre reste dans la bibliothèque, et inversement.
- **F15-AC09 — Retirer :** étant donné le livre publié avec 12 cœurs,
  lorsque Mme Laurent le retire, alors son adresse affiche « Ce livre n'est
  plus dans la bibliothèque », sans titre ni nom, et il quitte la liste et
  l'accueil ; proposé de nouveau et publié, il retrouve ses 12 cœurs.
- **F15-AC10 — Retrait par le porteur :** étant donné un livre signalé,
  lorsque le porteur le retire avec un motif, alors l'adulte reçoit ce motif
  par courriel et son projet ne change pas.

*Lire, chercher, aimer*

- **F15-AC11 — La liste :** étant donné trois livres publiés le 2, le 5 et
  le 9 novembre, alors `/bibliotheque` les montre du 9 au 2 ; « Les plus
  aimés » les range par cœurs ; le filtre « 8 à 10 ans » et « À choix » ne
  garde que les livres de cet âge et de ce type ; « lanterne » trouve « La
  lanterne du passeur » par son titre, « passeur de brume » par sa
  présentation.
- **F15-AC12 — L'adresse d'un livre :** étant donné
  `/bibliotheque/la-lanterne-du-passeur`, alors elle ouvre la bibliothèque,
  tiroir du livre ouvert, et demande aux moteurs de ne pas l'indexer ;
  `/bibliotheque` figure au plan du site et dans `llms.txt`, et
  `robots.txt` l'ouvre à tous.
- **F15-AC13 — Cœurs :** étant donné un lecteur sans compte qui finit le
  livre, alors un cœur lui est proposé après la fin, jamais pendant la
  lecture ; un clic le donne, un second le retire, et un autre clic sur le
  même navigateur ne compte pas deux fois ; le nombre ne se montre qu'à
  partir de 5 cœurs (décidé par le porteur le 24 novembre 2026, plutôt
  qu'un nombre gonflé : un « 1 » fait une bibliothèque où personne ne
  passe) — en dessous, le cœur seul, vide ou plein une fois donné, le tri
  « Les plus aimés » et l'administration gardant le vrai nombre ; au-delà d'une quarantaine de cœurs dans la journée
  depuis une même adresse réseau pour ce livre, les suivants ne comptent
  pas.
- **F15-AC14 — Signaler :** étant donné le tiroir d'un livre publié,
  lorsqu'une personne signale le passage 17 pour « haine ou insultes » avec
  son adresse, alors elle reçoit un accusé de réception, le porteur un
  courriel et une ligne « 1 signalement » dans l'administration, et le livre
  reste publié jusqu'à sa décision.

*Partager, fin d'année, offre*

- **F15-AC15 — Deux façons de partager (révisé le 17 novembre 2026) :**
  étant donné l'étape « Imprimer et partager », alors elle propose d'abord
  « Public » (la bibliothèque), dans la plus grande carte, avec ses trois
  avantages et l'adresse que le livre aurait, puis « Privé », avec deux
  interrupteurs, « Comptes des élèves » et « Lien pour les familles », rien
  n'étant coché d'avance.
- **F15-AC16 — Fin d'année :** étant donné « CM1 2026-2027 » terminée en
  juin et « La lanterne du passeur » partagée « À mes classes », lorsqu'Alice
  s'identifie chez elle en juillet, alors elle ne voit que « Lire » et peut
  lire le livre, sans rien écrire ; une fois la classe supprimée, ses
  identifiants n'ouvrent plus rien.
- **F15-AC17 — Mode personnel :** étant donné M. Bernard, sans classe, et
  son récit personnel terminé, lorsqu'il le propose, alors l'attestation
  demandée est « Je suis l'auteur de ce livre et j'ai les droits de ses
  images. ».
- **F15-AC18 — Gratuit :** étant donné « Paiement ouvert » allumé et un
  projet sans pass de 40 scènes, alors Mme Laurent le propose sans rien
  payer ; une seconde proposition du même projet, la première en attente,
  n'est pas possible.
- **F15-AC19 — Les livres de l'accueil :** étant donné « Livres de
  l'accueil » dans l'administration, alors il liste tous les livres publiés ;
  un livre retiré de la bibliothèque quitte l'accueil.
- **F15-AC20 — La bibliothèque côté élève :** étant donné la classe de
  Mme Laurent, dont le projet le plus récent est réglé sur « 8 à 10 ans »,
  lorsqu'Alice ouvre « Lire », alors elle trouve, après les livres de son
  enseignante, ceux de la bibliothèque de cet âge, jamais un livre
  « Adultes » ; lorsque Mme Laurent éteint la bibliothèque dans les
  réglages de la classe, alors cette partie disparaît.

*Lien pour les familles (17 novembre 2026)*

- **F15-AC21 — Lien sans bibliothèque :** étant donné « La lanterne du
  passeur », jamais proposée, lorsque Mme Laurent allume seulement « Lien
  pour les familles », alors un lien lit le livre sans compte, le livre
  n'est pas dans `/bibliotheque`, et le lien demande aux moteurs de ne pas
  l'indexer ; lorsqu'elle met à jour le partage, le même lien montre la
  nouvelle version ; lorsqu'elle le retire, il mène à la page neutre de
  F12.1.
- **F15-AC22 — Adulte sans classe :** étant donné M. Bernard, sans classe,
  alors la voie privée lui propose « Lien pour les familles » et pas
  « Comptes des élèves ».
- **F15-AC23 — Invitation une fois :** étant donné le premier partage privé
  du livre, alors la ligne « Votre livre pourrait aussi être lu par d'autres
  classes. » paraît avec « Proposer à la bibliothèque » ; fermée, elle ne
  revient pas, et un livre déjà proposé ne l'affiche pas.
- **F15-AC24 — Publié et lien ouvert :** étant donné le livre publié et le
  lien pour les familles ouvert, alors la partie du lien conseille l'adresse
  `/bibliotheque/la-lanterne-du-passeur`, et le lien lit toujours la version
  partagée.

**Questions ouvertes :** la relecture juridique de l'attestation, de la
clause des conditions d'utilisation et du signalement, reportée par le
porteur avec les autres textes (F14) ; le coût réel de la relecture par
l'IA, à mesurer sur les premiers livres ; l'ouverture des adresses des
livres aux moteurs, à reconsidérer vers une trentaine de livres.

**Hors de cette livraison :** des notes de lecteurs sur un passage ou une
relecture avant publication par d'autres lecteurs (F12.2) ; un classement
ou un prix des livres ; des comptes de lecteurs. Une bibliothèque par
langue, d'abord hors de cette livraison, est décidée le 28 novembre 2026
([F16](#f16--langues), F16.8).

## F16 — Langues

Section ouverte par un entretien du 28 novembre 2026, mené en quatre séries
(méthode `grill-with-docs`) ; elle n'autorise aucun développement, chaque
lot du [plan](plan.md#langues-f16-28-novembre-2026) attendant son
instruction. **Entretien validé dans son ensemble par le porteur le 28 novembre 2026 (« Je valide l'ensemble »).**

**Décision de départ, prise par le porteur le 28 novembre 2026 :** ouvrir
« Il était une classe » en anglais, en allemand, en espagnol et en italien
en une fois, avec un plan ambitieux. Il écarte la langue pilote, l'ouverture
réduite, l'attente de chiffres et toute étape « par sécurité » : ne pas les
lui reproposer. L'italien s'ajoute le même jour aux trois langues d'abord
prévues, sur l'étude de marché (251 000 enseignants du primaire et 173 000
au collège, le mot « librogame » courant, l'euro, le RGPD et le même
fuseau). Le portugais du Brésil est remis à plus tard (loi ECA Digital,
pouvoir d'achat), le néerlandais n'est pas une priorité. Cela révise F14
(« la version anglaise reste hors de la première livraison », « Le `.com`
ne fait pas l'application pour d'autres pays ») et F15 (« une bibliothèque
en anglais », hors livraison).

**Faits de départ, relevés dans le code le 28 novembre 2026 :** aucune
bibliothèque de traduction ; environ 4 000 à 5 000 textes français écrits
en dur (174 fichiers d'écran sur 214), dont 307 messages d'erreur et
233 libellés d'accessibilité ; 68 messages de la base affichés tels quels ;
routes en mots français ; courriels en français (sept dans le code, quatre
gabarits de Supabase) ; prompts des aides écrits pour l'école française,
la correction comprise ; formules de renvoi, élisions et 113 pluriels écrits
à la main ; césure du livre par les motifs français ; 36 « Europe/Paris »
écrits en dur, malgré le fuseau que porte déjà la classe ; mots de passe de
classe tirés de 130 mots français ; Stripe réglé en français ; dictée
réglée en français ; parcours Playwright repérant les écrans par leurs
libellés français.

### F16.1 — Trois langues : l'adulte, le livre, la classe

**Décidé par le porteur le 28 novembre 2026 :** trois langues distinctes,
parce qu'un enseignant d'allemand en France écrit un livre en allemand avec
des élèves qui lisent leurs écrans en français.

- **Langues de l'outil :** français, anglais (britannique), allemand,
  espagnol et italien. Elles font les écrans, les courriels, l'aide et les
  pages publiques.
- **Langue de l'adulte :** celle de l'adresse où il s'inscrit
  (`iletaituneclasse.com` pour le français, `onceuponaclassroom.com` et ses
  préfixes pour les autres, F16.2), modifiable dans « Mon compte ». Elle
  fait ses écrans et ses courriels. Les comptes existants sont en français.
- **Langue du livre :** choisie dans « Nouveau projet », proposée dans la
  langue de l'adulte, modifiable dans les réglages du projet. La changer ne
  retraduit rien de ce qui est écrit — récits, libellés des choix, phrases
  écrites à la main — et recompose les phrases de choix automatiques déjà
  posées (confirmé par le porteur le 28 novembre 2026, « Oui, recomposer »).
  Elle commande les formules de renvoi, les textes que l'application pose
  dans le livre (pages de présentation, « Fin », héros par défaut, feuille
  d'aventure par défaut), la césure, la typographie, la langue des aides de
  l'IA, la dictée dans le projet et le rayon de la bibliothèque (F16.8).
- **Langue de la classe :** réglée sur la classe, proposée dans la langue
  de l'adulte. Elle fait les écrans des élèves, l'affiche de la classe, les
  étiquettes et les mots de passe proposés (F16.6).

**Langues du livre, en deux rangs** (décidé le même jour, sur sa question
du coût d'autres langues) :

- **Complètes :** les cinq langues de l'outil, l'anglais en deux langues du
  livre, « English (UK) » et « English (US) », parce que la césure et la
  correction diffèrent. L'espagnol reste une seule langue : l'IA garde la
  variante de celui qui écrit (« computadora » n'est jamais corrigé en
  « ordenador »).
- **Trois autres langues :** portugais, néerlandais et polonais. Les textes que
  l'application pose dans le livre et les formules de renvoi sont écrits par
  Claude et modifiables par l'adulte ; la césure suit leurs motifs ; les
  aides de l'IA marchent sans règles de correction propres à la langue ; la
  dictée les reconnaît. Leurs écrans restent dans une langue de l'outil.
  Révisé par le porteur le 29 novembre 2026 (« des langues de pays principaux
  uniquement suffiront ») : le catalan, le breton, l'occitan, le basque et le
  corse, retenus le 28, sont retirés.
- Écartées : les écritures non latines (cyrillique, grec, arabe, chinois…),
  qui demanderaient d'autres polices et une autre composition.

**Pris par défaut :** une classe dont la langue diffère de celle du livre
garde ses écrans dans sa langue ; seuls le texte et les renvois sont dans
celle du livre.

### F16.2 — Adresses, noms et sélection de la langue

**Décidé par le porteur le 28 novembre 2026,** après un tableau pour et
contre, contre ma première recommandation d'un domaine par langue (nom
répété dans le logo, les vidéos, les PDF et la marque ; force du référencement
concentrée sur un domaine ; coût) :

- **Deux domaines :** `iletaituneclasse.com` pour le français ;
  `onceuponaclassroom.com` pour les autres langues, l'anglais à la racine,
  puis `/de`, `/es` et `/it`. `iletaituneclasse.fr` renvoie toujours vers le
  `.com` français. Aucun autre domaine n'est acheté (les adresses allemandes,
  espagnoles et italiennes libres au whois du 28 novembre sont laissées).
- **Un nom pour toutes les autres langues :** « Once Upon a Classroom »,
  avec l'assemblage anglais du logo (`identite/logo/README.md`) ; Playwrite
  FR Trad reste la cursive de l'identité dans toutes les langues (F16.4).
  Confirmé par le porteur le 28 novembre 2026, après son doute sur
  « Classroom » (« Once Upon a Class » étant pris) : on garde le nom. « Class »
  se lirait aussi « un cours », « classroom » est le mot des enseignants pour
  leur classe ; alternatives écartées : « Once Upon Our Class », « Our Class
  Story », « Storyclass », « Class Tales ».
- **Mots des adresses traduits** pour les pages publiques et pour l'adresse
  d'entrée des élèves imprimée sur l'affiche (par exemple `/classe`,
  `/class`, `/klasse`, `/clase`, `/classe`). Une fois connecté, une page
  garde une seule adresse, sur le domaine où l'on s'est connecté, et
  s'affiche dans la langue du compte.
- **`hreflang`** entre les deux domaines, chaque page publique désignant ses
  quatre sœurs ; `x-default` vers la page anglaise.

**Révisé le 29 novembre 2026 :** par le lien des familles, les commandes du
lecteur suivent la langue du livre (F16-AC39), et non celle de l'adresse.

**Pris par défaut :** aucun renvoi automatique d'après la langue du
navigateur (Google le déconseille et un enseignant d'anglais en France doit
pouvoir lire le site anglais) ; un choix de langue au pied des pages
publiques ; la langue d'un visiteur non connecté est celle de l'adresse.

**Décidé par le porteur le 5 décembre 2026 :** le choix de la langue est
aussi dans l'en-tête des pages publiques, avant « Se connecter », pour qui
arrive sur la page d'une langue qui n'est pas la sienne. Un globe et le code
de la langue de la page (« FR ») ouvrent les cinq langues, chacune écrite
dans la sienne, celle de la page cochée ; sur un téléphone, le globe seul.
Pas de drapeaux : un drapeau dit un pays, et chaque langue du site se parle
dans plusieurs (le domaine français vise aussi la Belgique, la Suisse, le
Québec). Le choix du pied reste. Les écrans de l'adulte connecté n'en ont
pas : sa langue est celle de son compte (F16-AC02).

### F16.3 — Traduction

**Décidé par le porteur le 28 novembre 2026 :**

- **Claude traduit tout,** sans relecture humaine exigée avant l'ouverture.
- **Glossaire en fichier de code,** commun aux traductions, aux prompts de
  l'IA et aux tests, tiré de [CONTEXT.md](../CONTEXT.md) : chaque terme du
  métier a son mot dans chaque langue (étoile : *star*, *Stern*, *estrella*,
  *stella* ; renvoi, phrase de choix, suite, feuille d'aventure, scène,
  chapitre, partie…), et un test refuse un écran qui emploie un autre mot.
- **Une relecture indépendante par langue,** par un second agent qui joue un
  enseignant de primaire de ce pays et lit les écrans rendus, pas les
  fichiers de textes.
- **Tutoiement fixé par langue** dans le glossaire : l'élève est tutoyé
  partout (*du*, *tú*, *tu*) ; l'adulte vouvoyé en allemand (*Sie*), tutoyé en
  espagnol et en italien, comme dans les outils scolaires de ces pays ;
  l'espagnol sans *vosotros*.
- **Variantes des écrans** (décidé le même jour, Q10) : anglais britannique
  (la ressource sur les programmes suit le National Curriculum, la tradition
  du livre-jeu est britannique) ; espagnol d'Espagne sans régionalismes ;
  allemand d'Allemagne.

**Pris par défaut, sans objection du porteur :** la bibliothèque `next-intl`,
le français restant la langue source ; les longs textes (guide, aide, textes
juridiques, ressources) en un fichier par langue ; dates, nombres et
pluriels par `Intl`, qui remplace les 113 pluriels écrits à la main ; les
68 messages de la base deviennent des codes que l'application traduit.

### F16.4 — Le livre dans chaque langue

**Décidé par le porteur le 28 novembre 2026,** avec les défauts pris sans
objection :

- **Construit en local le 28 novembre 2026** (lot 4 du
  [plan](plan.md#langues-f16-28-novembre-2026)). Un libellé qui n'est pas à
  l'infinitif (« Öffne die Tür ») ne se glisse pas dans « Wenn du … willst » :
  la phrase prend la forme simple. L'accord devant le numéro se fait à
  l'affichage et à l'impression, phrases écrites à la main comprises, sans
  toucher au texte gardé. Les notes de marge du PDF de travail suivent la
  langue de l'écran.
- **Formules de renvoi propres à chaque langue,** avec leur grammaire :
  « Turn to 12. », « Lies weiter bei 12. », « Ve al 12. », « Vai al 12. »,
  et l'ajout d'une destination à une phrase finie (« or turn to », « oder
  bei », « o al », « o al ») comme « ou au » en français (F05-AC66).
  L'italien élide devant un nombre qui commence par une voyelle (« all'8 »,
  « all'11 », « all'80 »). Le réglage « tu ou vous » du récit vaut dans
  chaque langue qui le distingue (*du*/*Sie*, *tú*/*usted*, *tu*/*Lei*) ;
  l'anglais n'en a pas.
- **Typographie de chaque langue :** les espaces insécables françaises ne
  s'appliquent qu'au français ; ¿ et ¡ en espagnol ; guillemets de chaque
  langue proposés par l'application là où elle en pose (« … » en français,
  „…“ en allemand, «…» en espagnol et en italien, ‘…’ en anglais britannique,
  “…” en anglais américain) ; ce que l'auteur tape est gardé.
- **Césure** par les motifs de la langue du livre (paquet `hyphen`).
- **Textes que l'application pose dans le livre** traduits (pages de
  présentation, « Fin », « Le héros », la feuille d'aventure par défaut, les
  dés et les signes) ; l'adulte les modifie comme aujourd'hui.
- **Cursive :** Playwrite FR Trad reste celle de l'identité (logo, titres du
  site) dans toutes les langues. Les documents des élèves (fiches, étiquettes,
  affiche) et, depuis le 28 novembre 2026 sur sa décision (lot 3), leurs
  prénoms à l'écran prennent la cursive scolaire du pays de la classe : Playwrite DE
  Grund, Playwrite ES, Playwrite IT Trad, Playwrite GB J, Playwrite US Trad ;
  à défaut, FR Trad. *(Pris au lot 9, confirmé par le porteur le 30 novembre 2026 : toutes les feuilles des « Ressources », celles de
  l'enseignant et des familles comprises, dans la cursive du pays, le « S » de FR Trad s'y lisant « P ».)*
- **Papier** (Q10) : A4 ou Letter selon le pays, proposé d'après le
  navigateur et modifiable dans « Mon compte », pour tout ce qu'on imprime
  chez soi (fiches de rédaction, affiche, étiquettes, fiche de l'histoire,
  ressources). Le livre garde son propre format (A5, F11).

### F16.5 — Les aides de l'IA dans chaque langue

**Décidé par le porteur le 28 novembre 2026 :**

- **Prompts réécrits par langue :** le cadre commun (aujourd'hui « en
  France », typographie française) et le prompt de correction, qui a ses
  règles propres à chaque langue complète (accords, homophones, majuscules
  des noms en allemand, accents de l'espagnol et de l'italien). Les
  validations écrites pour le français (formule « rends-toi au », séparateur
  « Décris : ») suivent la langue du livre. Les réponses simulées existent
  dans chaque langue.
- **Langue des réponses :** celle du livre dans un projet ; les prompts
  d'image montrés et copiables, dans la langue de l'adulte.
- **Jugement de la qualité** par Claude, sur des textes d'élèves fictifs de
  chaque langue (méthode du lot 9 de l'étape 8), avec une analyse courte
  pour le porteur, pas une page à lire.
- **Trois autres langues** (extension E2, réduite le 29 novembre 2026) : un court essai par langue
  (écrire une scène, la corriger) ; là où le résultat est mauvais, les aides
  sont masquées pour cette langue, le reste de l'outil restant ouvert.
- **Budget :** 10 € pour tous ces essais ; le prévenir avant la moitié.

**Pris par défaut :** la recherche dans la bibliothèque d'images, qui lit
aujourd'hui des mots-clés français et anglais, reçoit ceux des trois autres
langues (une migration), écrits par l'IA qui écrit déjà les mots-clés d'une
nouvelle image.

**Résultat de l'essai (29 novembre 2026, lot 5),** pour environ 1,50 € :
aucune langue masquée. Précisions de construction, confirmées par le porteur : le
[plan](plan.md#langues-f16-28-novembre-2026), lot 5.

### F16.6 — La classe et les élèves

**Décidé par le porteur le 28 novembre 2026 :** le fuseau de la classe se
propose avec sa langue, d'après le navigateur de l'adulte, et se modifie.
Pris par défaut, sans objection :

- **Fuseaux :** l'heure de la classe sert aux horaires, à la fermeture de la
  nuit et aux dates montrées aux élèves ; l'heure du compte sert aux quotas
  du jour et du mois et aux dates de l'adulte. Plus aucun « Europe/Paris »
  écrit en dur.
- **Année scolaire :** proposée d'après le fuseau, de septembre à août dans
  l'hémisphère nord, sur une année civile dans l'hémisphère sud (« 2027 ») ;
  elle se termine toujours par le geste « Terminer l'année ».
- **Mots de passe de classe :** une liste de mots simples par langue de
  classe, sans lettre accentuée ni ß, que l'élève tape sans peine ; un mot de
  passe se vérifie contre la liste de sa classe.
- **Prénoms collés :** une liste collée accepte deux colonnes d'un tableur
  (prénom, nom), pour les prénoms et noms composés espagnols ; sans
  tabulation, le premier mot reste le prénom.
- **Dictée :** dans la langue du livre dans un projet, dans celle de l'adulte
  ailleurs ; ses mots courants existent par langue.

### F16.7 — Paiement et taxes

**Décidé par le porteur le 28 novembre 2026 :**

- **Stripe, en euros partout,** prix inchangés (5 € les 100 ✦) ; la page de
  paiement dans la langue de l'adulte ; le texte de renonciation au
  droit de rétractation traduit.
- **Ventes hors de l'Union par un marchand officiel,** qui collecte et
  reverse la TVA à la place de la micro-entreprise : le Royaume-Uni, le
  Mexique, le Chili, la Colombie ou l'Australie taxent dès la première
  vente, et les seuils des États américains ne se suivent pas à la main.
  Premier choix : Stripe Managed Payments (produits numériques, 3,5 % de plus
  par vente) ; à défaut, Paddle ; à défaut, les étoiles vendues dans
  l'Union seulement. Dans l'Union, les ventes restent sous les règles
  françaises tant qu'elles ne dépassent pas 10 000 € par an hors de France.
- **Vérifié le 29 novembre 2026** (documentation de Stripe, lot 7) : un vendeur
  établi en France peut ouvrir Managed Payments, ouvert à tous depuis le
  22 avril 2026, à 3,5 % du montant, taxe comprise, en plus des frais
  habituels ; il s'allume session par session, en paiement unique. **Reste à voir
  dans le tableau de bord :** l'accès de ce compte (Stripe examine chaque
  entreprise). **Non documentés :** la clé restreinte, et si des étoiles à usage
  interne sont la « monnaie virtuelle » que ses conditions excluent (sa
  documentation donne pourtant « 1000 tokens » en exemple). Sources au
  [plan](plan.md#langues-f16-28-novembre-2026), lot 7.
- **Deux écarts que la vérification impose :** chez le marchand, le prix fixé en
  euros s'affiche dans la monnaie de l'acheteur, sans pouvoir l'éteindre ; et il
  ne prend pas la taxe à sa charge partout — le Royaume-Uni, le Mexique,
  l'Australie, la Suisse, le Canada et les États-Unis en sont, **ni le Chili, ni
  la Colombie, ni le Brésil, ni l'Argentine**.
- **Construit en local et confirmé par le porteur le 29 novembre 2026** (lot 7) :
  l'Union, Monaco et les territoires français en vente directe ; les pays que le
  marchand couvre, par lui, taxe comprise dans les 5 € ; les autres, « pas encore
  dans ce pays », sauf pour un compte français (ci-dessous). L'adresse réseau
  propose le pays, l'acheteur le confirme (« Dans quel pays habitez-vous ? »),
  sauf un compte français là où sa vente est directe, à qui rien n'est demandé ;
  un pays de carte contraire se voit dans l'administration, une fois la vente
  faite. Interrupteur « Ventes hors de l'Union », éteint ; tant que les langues
  sont fermées et lui aussi, rien ne change nulle part.
- **Compte français hors de l'Union, décidé par le porteur le 29 novembre 2026**
  (« Oui, en direct », sur le Maroc et le Sénégal) : un compte dont la langue est
  le français garde la vente directe d'aujourd'hui là où le marchand ne couvre pas
  son pays ; là où il couvre (Suisse, Canada…), il passe par lui. Les comptes des
  autres langues restent refusés hors couverture. **Simple lecture de
  sa réponse, non confirmée :** le marchand éteint ne couvre rien, un compte français achète donc en
  direct partout ; une telle vente n'est ni à vérifier dans l'administration, ni
  comptée dans les 10 000 € de l'Union hors de France ; ce qui est à vérifier se
  juge à l'achat, d'après ce qui est ouvert alors.

- **Le livre payant hors du français, décidé par le porteur le 4 décembre 2026**
  ([F14](#f14-livre-payant-hors-du-francais), F14-AC79) : un compte d'une autre
  langue que le français crée ses projets avec les limites et le pass ; là où le
  pass ne se vend pas, le livre passe sans limite, sans rien payer ; le pass part
  chez le marchand avec la catégorie de taxe SaaS (`txcd_10103000`).

### F16.8 — Contenus publics, référencement et bibliothèque

**Décidé par le porteur le 28 novembre 2026 (Q9, extensions X1 à X3) :**
tout le contenu public existe dans les quatre langues à l'ouverture.

- **Pages :** accueil, « Aide », le guide en quinze questions (adapté à
  chaque pays, la première personne du porteur gardée), la page de l'auteur
  seul, les textes juridiques.
- **Page pour les professeurs de langue,** dans chaque langue du site
  (« Écrire un livre-jeu en anglais avec sa classe » en français, son
  équivalent ailleurs), retenue à la deuxième série. *(Construite en local le
  29 novembre 2026, lot 8, F16-AC40.)*
- **Ce qui n'existe pas encore dans une langue** (vidéo, document, livre) ne s'y
  montre pas comme si de rien n'était : masqué, ou dit en français, jusqu'aux
  lots 9 à 11. *(Pris en construisant le lot 8 et confirmé par lui le 29 novembre 2026,
  [plan](plan.md#langues-f16-28-novembre-2026), lot 8.)*
- **Ressources :** les 22 documents dans chaque langue ; « Le livre-jeu et
  les programmes » refait par pays (National Curriculum en Angleterre,
  plans des Länder et accords de la KMK, LOMLOE, *Indicazioni nazionali*), et
  une version pour les États-Unis (Common Core, écriture narrative,
  extension X1). *(Construites en local les 29 et 30 novembre 2026, lot 9 : 107 PDF ; les deux
  fiches sur un livre d'exemple attendent leur livre, lot 11. Précisions, confirmées par lui, au
  [plan](plan.md#langues-f16-28-novembre-2026), lot 9.)*
- **Vidéos :** la visite, la vidéo des aides de l'IA et les onze tutos dans
  chaque langue, soit 52 vidéos *(« douze » et « 56 » corrigés le 30 novembre 2026 : la série compte onze tutos),* voix ElevenLabs de son forfait ; il peut
  prêter sa propre voix à l'anglais. Chaque vidéo a ses sous-titres, tirés
  de son script, en français aussi (extension X2). La vidéo de visite
  française ne change pas.
- **Livres d'exemple :** les trois livres traduits, leurs couvertures
  refaites (douze images, quelques dizaines de centimes). *(Construits en local le 1er décembre 2026, lot 11 : mêmes plans,
  liens et numéros que le français, une seule structure et un seul jeu d'images par livre.)*
- **Bibliothèque :** un rayon par langue du livre ; un filtre « Autres
  langues » montre les livres des autres rayons (extension X3), pour le
  professeur de français à l'étranger. *(Construits le 1er décembre 2026, lot 11. Le rayon est celui de la langue de la page ; les deux
  anglais le partagent ; une langue que le site ne parle pas n'a pas de rayon et reste dans « Autres langues », qui montre ces livres
  à la place du rayon, la langue de chacun dite. La langue est celle que la version publiée a figée ; F16-AC35, AC45, AC46.)*
- **Référencement :** `llms.txt`, plan du site et données structurées par
  langue (`inLanguage`) ; les mots « gamebook », « Spielbuch »,
  « librojuego », « librogame », jamais « Choose Your Own Adventure » ni
  « Elige tu propia aventura », qui sont des marques ; une propriété Search
  Console pour `onceuponaclassroom.com`, dont il pose l'enregistrement DNS
  chez OVH, dicté par Claude. Robots des IA ouverts sur les pages publiques,
  comme en français.

### F16.9 — Textes juridiques, présentation et support

**Décidé par le porteur le 28 novembre 2026,** qui demande de rester mesuré
(seul un prénom d'élève, anonyme, est gardé ; Stripe fait le reste) :

- **Textes juridiques traduits,** sous le droit français, sans version par
  pays ; les mentions légales traduites tiennent lieu d'*Impressum*
  allemand. Pris par défaut : chaque traduction dit que la version française
  fait foi. *(Construits en local le 29 novembre 2026, lot 8. La page
  Confidentialité dit que l'achat garde le pays ; ce qui tient aux ventes hors de
  l'Union ne s'y lit, ni dans les conditions, que leur interrupteur allumé.)*
- **Présentation (Q11) :** le site dit franchement ce qu'il est, un outil
  fait par un enseignant du primaire en France avec sa classe. *(Révisé par lui le
  29 novembre 2026 : « un enseignant du primaire français », sans dire où est sa classe.)*
- **Support (Q11) :** `contact@onceuponaclassroom.com`, qui suit vers sa
  boîte OVH ; il répond dans la langue de l'expéditeur avec une traduction ;
  aucun délai promis.
- **Courriels :** les gabarits de Supabase choisissent leur texte par la
  langue du compte (gardée dans ses métadonnées dès l'inscription), ceux du
  site aussi ; ceux d'un compte d'une autre langue partent d'un domaine
  d'envoi de `onceuponaclassroom.com`, réglé chez Amazon SES et OVH par le
  porteur sous dictée. *(Construit en local le 29 novembre 2026, lot 6 : Supabase
  n'ayant qu'un expéditeur par projet, les courriels du compte partent de ce
  domaine par son hook d'envoi, proposé et éteint jusqu'à l'ouverture.)*

### F16.10 — Tests

**Décidé par le porteur le 28 novembre 2026 (Q12) :**

- Les 478 parcours actuels restent en français.
- À chaque lot, deux tests s'ajoutent à la vérification courante : chaque
  texte existe dans les cinq langues ; une page rendue dans une autre langue
  ne contient plus de français.
- Cinq parcours courts par langue, vingt en tout (inscription ; classe et
  accès d'un élève ; écriture d'une scène ; PDF du livre ; achat d'étoiles en
  mode d'essai), écrits au plan et lancés seulement sur sa demande, avant
  l'ouverture. Sa règle tient : aucun parcours sans sa demande.
  *(Écrits et joués le 1er décembre 2026, lot 12, sur sa demande : une seule écriture jouée dans les quatre langues, l'achat par
  la simulation, Stripe n'étant jamais appelé ; douze de plus vérifient l'ouverture. Commande à part, `npm run test:parcours:langues`.)*

**Critères d'acceptation.** Les exemples prennent Mrs Hughes, enseignante à
Leeds, Frau Becker à Munich, M. Martin, professeur d'allemand à Lyon, et
la maestra Rossi à Bologne.

*Langues et adresses*

- **F16-AC01 — Langue à l'inscription :** étant donné Mrs Hughes sur
  `onceuponaclassroom.com`, lorsqu'elle crée son compte, alors ses écrans et
  son courriel de confirmation sont en anglais ; étant donné Frau Becker sur
  `onceuponaclassroom.com/de`, alors les siens sont en allemand.
- **F16-AC02 — Changer de langue :** étant donné le compte de Frau Becker,
  lorsqu'elle choisit l'italien dans « Mon compte », alors ses écrans et ses
  courriels suivants sont en italien, et ses projets ne changent pas.
- **F16-AC03 — Comptes existants :** étant donné un compte créé avant
  l'ouverture des langues, alors il est en français.
- **F16-AC04 — Adresses traduites :** étant donné l'affiche de la classe de
  Frau Becker, alors l'adresse imprimée pour les élèves est en allemand
  (`/klasse`) et mène à l'entrée des élèves.
- **F16-AC05 — `hreflang` :** étant donné la page d'accueil anglaise, alors
  elle désigne ses sœurs française, allemande, espagnole et italienne, et
  chacune la désigne en retour ; `x-default` mène à la page anglaise.
- **F16-AC06 — Aucun renvoi d'office :** étant donné un navigateur réglé en
  allemand, lorsqu'il ouvre `onceuponaclassroom.com`, alors il lit la page
  anglaise, avec le choix de la langue en tête et au pied, sans drapeau
  (en tête depuis le 5 décembre 2026).
- **F16-AC07 — Une adresse après connexion :** étant donné Frau Becker
  connectée, alors « Mes projets » a la même adresse que pour Mrs Hughes et
  s'affiche en allemand.

*Le livre*

- **F16-AC08 — Langue du livre :** étant donné M. Martin, dont le compte est
  en français, lorsqu'il crée un projet et choisit l'allemand, alors ses
  écrans restent en français, et la phrase de choix automatique de
  « Öffne die Tür » se compose en allemand avec son renvoi.
- **F16-AC09 — Changer la langue du livre :** étant donné un projet en
  anglais avec dix scènes écrites, lorsque l'adulte le passe en espagnol,
  alors les dix textes ne changent pas, et un nouveau choix se compose en
  espagnol. Les phrases automatiques déjà posées se recomposent en espagnol
  autour de leur libellé, resté en anglais ; une phrase écrite à la main ne
  change pas (confirmé par le porteur le 28 novembre 2026).
- **F16-AC10 — Élision italienne :** étant donné un livre en italien dont un
  choix mène au passage 11, alors la phrase se termine par « all'11 » ; vers
  le passage 12, par « al 12 ».
- **F16-AC11 — Destination ajoutée :** étant donné « Turn to 12. » en anglais,
  lorsque l'adulte ajoute une destination, alors la phrase devient « Turn to
  12 or turn to 31. », comme F05-AC66 ; « Lies weiter bei 12 oder bei 31. »,
  « Ve al 12 o al 31. », « Vai al 12 o all’11. »
- **F16-AC12 — Typographie :** étant donné un livre en allemand, alors le
  PDF ne pose aucune espace insécable avant « ? » ni « ! » ; en français, il
  les pose comme aujourd'hui.
- **F16-AC13 — Césure :** étant donné un livre en allemand, alors le PDF
  coupe « Abenteuergeschichte » selon les motifs allemands, la majuscule n'y
  disant pas un nom propre.
- **F16-AC14 — Textes du livre :** étant donné un livre en espagnol, alors la
  dernière scène porte « Fin » et le héros par défaut s'appelle dans la
  langue du livre ; l'adulte peut les modifier.
- **F16-AC15 — Trois autres langues :** étant donné un livre en portugais,
  alors ses formules de renvoi et ses pages de présentation sont en portugais,
  et les écrans de l'adulte restent dans sa langue.
- **F16-AC16 — Cursive des élèves :** étant donné la classe de Frau Becker,
  alors les étiquettes des élèves et leurs prénoms à l'écran sont en Playwrite
  DE Grund, et le logo du site reste en Playwrite FR Trad.
- **F16-AC17 — Papier :** étant donné un compte réglé en Letter, lorsque
  l'adulte imprime les fiches de rédaction, alors elles sont au format
  Letter ; le PDF du livre garde le sien.

*L'IA*

- **F16-AC18 — Réponse dans la langue du livre :** étant donné le projet en
  allemand de M. Martin, lorsqu'il demande « ✦ Formuler » une consigne,
  alors la consigne et sa liste de vérification sont en allemand.
- **F16-AC19 — Correction de la variante :** étant donné un texte espagnol
  contenant « computadora », lorsque l'adulte demande la correction, alors
  le mot n'est pas changé.
- **F16-AC20 — Anglais de chaque côté :** étant donné un livre « English
  (US) » contenant « color », alors la correction ne le change pas ; en
  « English (UK) », « colour » non plus.
- **F16-AC21 — Aides masquées :** étant donné une langue du second rang
  dont l'essai a été jugé mauvais, alors les boutons ✦ n'apparaissent pas
  dans un projet de cette langue, et le reste de l'outil fonctionne.
- **F16-AC22 — Sans « en France » :** étant donné un projet en italien,
  alors aucun prompt envoyé ne parle de la France ni de typographie
  française.

*La classe*

- **F16-AC23 — Langue de la classe :** étant donné la classe de M. Martin
  réglée en français pour un livre en allemand, alors les élèves lisent
  leurs écrans en français et écrivent leurs scènes en allemand.
- **F16-AC24 — Fuseau proposé :** étant donné Mrs Hughes, dont le navigateur
  est à l'heure de Londres, lorsqu'elle crée une classe, alors le fuseau
  proposé est `Europe/London`, et ses horaires d'accès s'appliquent à
  l'heure de Londres.
- **F16-AC25 — Année de l'hémisphère sud :** étant donné une classe au
  fuseau `America/Santiago` créée en février 2027, alors l'année proposée
  est « 2027 ».
- **F16-AC26 — Mots de passe :** étant donné la classe de la maestra Rossi,
  alors le mot de passe proposé est fait de mots italiens, sans lettre
  accentuée.
- **F16-AC27 — Deux colonnes collées :** étant donné « María José⇥García
  López » collé à l'inscription, alors le prénom est « María José » et le
  nom « García López ».
- **F16-AC28 — Quota du jour :** étant donné un compte à l'heure de Mexico,
  alors son quota du jour repart à minuit, heure de Mexico.

*Paiement, courriels, contenus*

- **F16-AC29 — Paiement :** étant donné Frau Becker, lorsqu'elle achète des
  étoiles, alors la page de paiement est en allemand, le prix en euros, et le
  texte de renonciation en allemand.
- **F16-AC30 — Hors de l'Union :** étant donné Mrs Hughes au Royaume-Uni,
  lorsqu'elle achète des étoiles, alors la vente passe par le marchand
  officiel retenu, qui facture la TVA britannique (ou, si aucun n'est
  ouvert, l'achat lui est indiqué comme non disponible dans son pays) ; étant
  donné un compte français au Maroc, que le marchand ne couvre pas, alors il
  achète en direct, comme aujourd'hui, sans question de pays ; le même compte en
  Suisse passe par le marchand, s'il est ouvert.
- **F16-AC31 — Courriels :** étant donné un compte en espagnol, lorsqu'il
  demande un nouveau mot de passe, alors le courriel est en espagnol et part
  du domaine d'envoi de `onceuponaclassroom.com`.
- **F16-AC32 — Messages de la base :** étant donné un élève italien dont la
  classe est fermée, alors le refus s'affiche en italien.
- **F16-AC33 — Ressources :** étant donné la page des ressources en anglais,
  alors chaque document se télécharge en anglais, et « Le livre-jeu et les
  programmes » existe pour l'Angleterre et pour les États-Unis. Une fiche sur un
  livre d'exemple n'y paraît qu'avec son livre en anglais (lot 11). En anglais et en
  espagnol, chaque document est proposé en A4 et en Letter.
- **F16-AC34 — Vidéos sous-titrées :** étant donné un tuto de l'« Aide » en
  allemand ou en français, alors il a sa voix et ses sous-titres dans cette
  langue. Les onze tutos, la vidéo des aides de l'IA et la visite de l'accueil sont posés dans les cinq langues (1er décembre 2026, en local).
- **F16-AC35 — Bibliothèque :** étant donné un livre publié en français et
  le rayon anglais, alors le livre n'y paraît pas ; avec « Autres langues »,
  il y paraît, sa langue indiquée.
- **F16-AC36 — Glossaire :** étant donné l'écran des étoiles en allemand,
  alors il dit « Sterne », et un test refuse « Punkte » ou « Credits ».

*Tests*

- **F16-AC37 — Textes complets :** étant donné un texte ajouté en français
  sans ses quatre traductions, alors la vérification courante échoue.
- **F16-AC38 — Aucun français oublié :** étant donné une page rendue en
  espagnol, alors elle ne contient aucun mot de la liste des mots français
  repères.

*Lecture par les familles*

- **F16-AC39 — Lien des familles (décidé par le porteur le 29 novembre
  2026) :** étant donné le livre en espagnol de la maestra López, lorsqu'une
  famille ouvre son lien, alors les commandes du lecteur sont en espagnol,
  quel que soit le domaine ; « Escrito con… » nomme le site de l'adresse. Un
  livre d'une langue du second rang garde les commandes de l'adresse. La
  bibliothèque et le compte de l'élève ne changent pas (un livre de la bibliothèque
  s'ouvre dans la langue de la page d'où l'on vient, lot 8).

*Pages publiques*

- **F16-AC40 — Professeurs de langue (lot 8) :** étant donné M. Martin sur la page
  « Écrire un livre-jeu en anglais avec sa classe », alors il voit le même passage en
  anglais, en allemand, en espagnol et en italien, avec les renvois que le livre écrit,
  ce que l'application fait de la langue du livre et de celle des écrans, et ce qu'écrit
  chaque niveau ; étant donné Mrs Hughes sur la page anglaise, alors le français remplace
  l'anglais. La page est liée au pied et sous une question de l'« Aide », nulle part
  ailleurs.
- **F16-AC41 — Rien d'une autre langue sans le dire (lot 8) :** étant donné l'« Aide » en
  allemand, dont les tutos n'existent qu'en français, alors aucun tuto n'y paraît ; étant
  donné la bibliothèque en italien, alors une ligne dit que les livres sont en français.
- **F16-AC42 — Chaque vidéo dans sa langue, application comprise (lot 10) :** étant donné
  Frau Becker dans « Mes classes », « Mon compte » ou sa colonne, alors elle n'y voit un tuto,
  la vidéo des aides de l'IA ou son invitation que s'ils sont posés en allemand, avec leur
  durée et leurs sous-titres allemands ; tant qu'ils ne le sont pas, rien ne paraît à leur place.
- **F16-AC43 — Le lien du livre, sur le site de l'adulte (30 novembre 2026) :** étant donné Frau Becker,
  dont le compte est en allemand, alors « Lien pour les familles » commence par `onceuponaclassroom.com/lire/`
  et l'adresse en bibliothèque est `onceuponaclassroom.com/de/bibliothek/…`, même si elle s'est connectée sur le site français ;
  un compte français garde `iletaituneclasse.com`. `/lire` garde son mot dans toutes les langues (lot 8).
- **F16-AC44 — Origine d'une demande (30 novembre 2026) :** étant donné une demande d'aide, d'aperçu ou de dictée partie d'une
  page du site des langues, alors elle est acceptée ; partie d'un autre site, elle est refusée (403).
- **F16-AC45 — La bibliothèque côté élève (lot 11) :** étant donné la Klasse 4b de Frau Becker, dont les écrans sont en allemand, lorsqu'un
  élève ouvre « Lire », alors la bibliothèque montre les livres en allemand de l'âge de la classe ; ceux des autres langues sont dessous, repliés
  sous « In anderen Sprachen », la langue de chacun dite ; sans aucun livre en allemand, ils sont dépliés. Ce qu'il peut lire ne change pas.
- **F16-AC46 — L'accueil de chaque langue (lot 11) :** étant donné deux livres posés sur l'accueil allemand, lorsque le porteur en pose un
  troisième en allemand, alors il est refusé, et un livre français se pose sur l'accueil français ; l'accueil allemand ne montre que les siens. Un livre
  d'exemple y est nommé par ce qu'il est, jamais comme le travail d'une classe ni comme « un exemple du site ». Sans livre à elle, une langue garde les
  deux livres imprimés de la classe du porteur, dits en français.

**Questions ouvertes :** l'accès de ce compte Stripe à Managed Payments (à voir
dans son tableau de bord, F16.7) ; les pays que le marchand ne couvre pas ; la dictée d'ElevenLabs pour les huit
langues du second rang ; les signes de Playwrite FR Trad pour les titres
allemands, espagnols et italiens (ß, ñ, ü, accents), sinon la cursive du
pays pour ces titres ; l'acceptation du site par la *Carta del docente*
italienne, hypothèse de l'étude de marché.

**Marque, vérifiée le 1er décembre 2026 :** aucune marque « Once Upon a Classroom » identique dans les bases de l'USPTO, de TMview, de l'EUIPO, de
l'INPI et de l'OMPI ; UKIPO non consulté ; le détail est au [plan](plan.md#langues-f16-28-novembre-2026), lot 12. Le nom est décidé.

**Hors de cette livraison :** les écrans en portugais, en néerlandais ou
dans les autres langues du second rang ; le Brésil ; d'autres monnaies que
l'euro ; les écritures non latines ; des écrans en anglais américain ou en
espagnol d'Amérique ; des textes juridiques par pays ; une relecture
humaine des traductions ; un support par discussion.

## Suite de l'entretien et couverture restante

**Cadrage général clôturé ; premier parcours validé le 28 septembre 2026 :**
le parcours « préparer un projet de classe et ouvrir la première séance
d'écriture » couvre la création du projet, la préparation, les parties,
chapitres et scènes, les consignes et fiches papier, les inscriptions,
attributions et l'accès effectif des élèves à leurs scènes. Les variantes
personnel/classe et classique/choix sont conservées. Ne pas reprendre
l'entretien initial ni redemander les décisions confirmées. Traiter les
parcours ultérieurs avant leur réalisation selon
[CLAUDE.md](../../CLAUDE.md#entretien-et-rédaction-des-spécifications).
Les propositions ouvertes ne sont pas approuvées par cette validation ;
aucun développement ni prototype technique n'est autorisé par celle-ci.
Le porteur confirme l'articulation de cet approfondissement avec la conception
de l'expérience et de l'identité visuelle, en commençant par le choix d'une
direction et d'écrans représentatifs. Les décisions de design et les
propositions encore à arbitrer sont conservées dans
[les intentions de design](design.md), sans rouvrir le cadrage acquis.
La comparaison Vercel/Supabase et les hypothèses d'hébergement sont conservées
dans [l'architecture](architecture.md) ; elles ne changent pas les règles
fonctionnelles ni les fournisseurs par simple évocation.

**Conception visuelle du premier parcours réalisée :** la planche d'ambiance
et les quatre situations sont réunies dans les maquettes locales autorisées,
avec un retour favorable du porteur. Leur portée et les détails encore proposés
sont conservés dans [le design](design.md). Les vues Scènes/Graphe de F03.1 font partie
de la situation d'organisation du récit ; elles ne créent pas un cinquième
parcours. Les détails de disposition peuvent être éprouvés sur les maquettes.
Les inconnues de sauvegarde, de permissions, de stockage et de graphe chargé
restent à vérifier avant réalisation. Les points locaux ci-dessous sont
conservés pour leur étape pertinente, sans rouvrir le premier parcours.
Cette progression visuelle n'autorise ni prototype technique ni développement.

**Deuxième parcours validé dans son ensemble le 28 septembre 2026 :**
« rédiger une scène, la faire relire, la
reprendre et la valider ». Les arbitrages de mise en forme et de droits sur
les libellés sont intégrés à F04.1/F06.1 ; ceux du cycle de révision et de
validation se trouvent en F07.1/F07.3, avec le repère de suivi conservé en
F06.3/F06.5. Le parcours nominal et ses variantes sont validés, et leur
conception visuelle est autorisée. Les détails de présentation, les demandes de
changements protégés, la récupération après incident et l'effet d'une
réouverture sur le repère « prête pour le livre » restent différés dans
leurs sections de référence ; les inconnues techniques ne sont pas résolues
par cet entretien.

Les décisions acquises ne sont pas à rediscuter systématiquement. Les points
suivants indiquent où poursuivre la spécification ; leurs règles détaillées
et propositions restent dans les sections de référence :

- **Préparer, structurer et attribuer :** champs et guidage de F02, commandes
  de F03/F05 et remise/récupération des accès de F06.4. La répartition initiale
  et les prises en charge multiples par sélection explicite sont confirmées
  en F06.3, ainsi que la reprise autonome d'une scène déjà prise en charge
  après avertissement. Les changements simultanés et la sélection partielle
  restent à préciser. L'inscription en lot avec sélection
  des profils existants est acquise en F01.1 ; codes à quatre chiffres gérés
  et consultables par l'enseignant, supports individuels et sélection des
  fiches avant inscriptions sont acquis en F06.4/F07.4. La protection technique
  des codes reste à préciser. Le 6 octobre 2026, un entretien court sur les
  écrans d'entrée de l'enseignant décide la création d'un projet et le
  premier pas d'une personne sans projet ni classe (F01), la fin d'une
  année, le prénom et le nom d'un élève et son retrait de la classe (F01.1),
  les informations de la classe, son affiche et les étiquettes des élèves
  (F06.4) ; leurs écrans sont proposés dans la maquette. Le travail numérique à domicile est facultatif ;
  les horaires récurrents facultatifs par classe et l'enregistrement final
  avant fermeture sont confirmés en F06.4. Le rattachement différé à une classe
  est acquis en F01, l'accès par attribution en F06.1 et la lecture de toutes
  les scènes d'un chapitre attribué en F06.2. Les images de repérage stables
  sont acquises en F10.1, l'aide discrète à l'illustration par prompts en
  F10.2 et la consigne numérique facultative en F07.1 ;
  leurs modalités de présentation restent à concevoir.
  Le carnet à quatre rubriques et le plan commun aux vues de préparation
  et d'organisation du récit sont acquis en F02, avec l'aide itérative de F13.4. L'atelier
  de préparation projeté (F02) et les chapitres avec accès distincts
  (F03.1) sont acquis, ainsi que les raccords réservés à l'enseignant (F06.1)
  et l'ordre classique partie → chapitre → scène (F03.1). La préparation
  est unique et sa page réservée à l'enseignant (F02). Le résumé facultatif du
  chapitre sert surtout de contexte IA et reste consultable par les élèves
  attribués. Une page regroupe les cartes de chapitres par partie,
  avec détails à l'activation ; leurs titres et images restent visibles sans
  attribution (F03/F06/F10). Depuis le 6 octobre 2026, la carte ouvre le
  chapitre, dont la page est ce détail, et un menu à trois points porte ses
  commandes (F03.1). Le retrait du travail
  est récupérable depuis les deux vues (F03.1) : il s'appelle « Supprimer »
  et passe par la « Corbeille du projet » ; sa durée et la restauration des
  liens restent à confirmer, ainsi que la portée du playtest. L'aide IA à l'ajout de parties depuis la
  préparation ou la page d'organisation est confirmée en F13.5 ; ses détails
  restants conservent leur statut ouvert.
- **Suivre et naviguer :** suivi continu et bilan par élève confirmés en
  F06.5 ; suivi par projet et sélections de scènes accessibles ou prises
  en charge par un élève confirmés. Disposition des
  listes et navigation restante proposées dans le design ; les quatre
  situations représentatives sont maintenant déclinées en maquettes locales,
  sans développement de l'application. Le Suivi est repris le 4 octobre 2026
  après une critique d'ergonomie : suivi par projet, navigation de l'adulte,
  retour depuis la scène, rappel des élèves sans chapitre et « Texte vide » sont
  décidés en F06.5 ; le reste de la reprise est proposé, sans retour du
  porteur à ce stade.
- **Côté élève :** critique d'ergonomie du 5 octobre 2026 (22/40 pour la
  lecture informée, 21/40 pour une lecture indépendante des captures). Le
  porteur décide : l'élève retire son propre signalement tant que la scène
  s'écrit, et une reprise s'annule (F06.3) ; la modification après
  validation se demande à l'oral en première livraison (F07.2) ; un conflit
  arrête l'écriture de l'élève, un simple échec le laisse continuer
  (F08.1). Le retour de l'enseignant mis en avant à la première ouverture
  d'une scène à reprendre, idée du porteur, est à l'essai (F07.3). Les mots
  et les dispositions de la reprise sont proposés dans le design. Il
  confirme ensuite, le même jour : l'oral aussi pour les demandes d'ajout
  ou de suppression de scène (F07.2) ; le lieu sans la référence dans le
  repère d'une phrase de choix vu par un élève (F05.2) ; pas de remise d'un
  texte vide (F07.1). Reste à entendre auprès d'élèves : le verbe de la
  remise, « remettre » ou « donner ».
- **Créer et modifier les choix dans la scène — parcours validé le
  2 octobre 2026 :** création, modification, robustesse du texte, numéro affiché,
  liaison cachée depuis la scène, protections et variantes sont décidés en
  [F05.2](#f052--créer-et-modifier-un-choix-dans-la-scène) et F06.1. Restent : note de
  l'enseignant à spécifier, effet de F08.1 sur les choix, décidé le 7 octobre
  2026 et à vérifier, écrans à décliner
  dans la maquette, et la liste du prototype de l'éditeur consignée dans
  [l'architecture](architecture.md#ce-que-le-prototype-de-léditeur-devra-éprouver).
  Objets, feuille d'aventure, actions de jeu et dé sont décidés le 2 octobre
  2026 en [F04.2](#f042--objets-de-lhistoire), sans vérification par
  l'application ; leurs écrans sont proposés dans la maquette et les
  propositions de cette section sont arbitrées. Restent ses questions ouvertes.
- **Rédiger et réviser :** contenus restants de F04, opérations
  restantes des profils de F06.1, présentation de la relecture et demandes
  de changements protégés de F07 ; historique et incidents sans conflit de
  F08, la récupération d'un conflit étant décidée le 7 octobre 2026 en
  F08.1, avec ses écrans proposés dans la maquette. Le cycle de réouverture du travail élève est confirmé
  en F07.1 ; il retire le repère « prête pour le livre » selon F11.1. Le contrôle à la sauvegarde et le signalement non bloquant du
  travail sont acquis.
- **Tester et composer — parcours validé le 30 septembre 2026 :** portée du
  playtest, liaisons cachées, gravité des contrôles, ordre imprimé et
  numérotation, aperçu corrigeable, marques du PDF de travail, format A5,
  images et pages de présentation sont décidés en F05.1, F09, F10 et F11.
  Les règles de composition laissées ouvertes par le prototype PDF sont
  décidées en entretien et validées dans leur ensemble le 3 octobre 2026 : coupures, alignement et césure, place des
  images, éditeur de la scène depuis l'aperçu, commandes de passage, pages
  peu remplies, pages de présentation, numéros de page et dés imprimés,
  titres sur une nouvelle page, gravité des problèmes de mise en page, taille
  de page et marges (F10, F11.2 à F11.5).
  Le parcours guidé de la destination Livre est décidé le même jour en
  F11.6 : étapes ouvertes dans l'ordre, tâches, avertissements acceptés,
  réglages répartis, aide à l'ouverture d'une étape ; l'agencement, nommé
  « Réordonner les passages », entre dans la première livraison (F11.5).
  Restent notamment : passage piège d'une énigme et information de l'élève
  qui la rédige, accès des élèves à l'aperçu, parties regroupées non
  consécutives, seuil de résolution, export avec marge de rognage et marges à
  confirmer sur un exemplaire imprimé chez epubli, délai de l'aperçu calculé
  côté serveur, conservation des PDF (F14) et présentation des commandes. Les écrans de la destination Livre et de la
  lecture d'essai sont proposés dans la maquette de synthèse et ont reçu un
  retour favorable d'ensemble le 1er octobre 2026 ([design](design.md#destination-livre-et-lecture-dessai)).
- **Partager et lire en ligne — parcours validé le 1er octobre 2026 :** conditions
  du partage alignées sur le PDF définitif, instantané, lien stable, mise à
  jour, retrait et changement de lien, deux canaux (lien de lecture, classes
  de l'enseignant), énigmes dans le lecteur, auteurs et informations
  personnelles sont décidés en F12.1/F12.3, avec l'avertissement « sortie non
  assurée » de F09.2. La présentation du lecteur est décidée en F12.1 et
  montrée dans la [maquette](design.md#partage-et-lecteur-en-ligne). Restent :
  faisabilité de la reprise liée au profil de l'élève, choix des classes une
  à une, réglage des auteurs par canal.
  Durée d'hébergement, devenir du lien, versions antérieures et gratuité de
  la lecture sont réglés en F14 le 20 octobre 2026.
- **Assistance et exploitation :** F14 est écrit et validé dans son ensemble
  le 20 octobre 2026 (offre, étoiles, paiement, conservation, support,
  pages publiques) ; restent ses questions ouvertes.

L'assemblage de la couverture est reporté en F11.4. La dictée à l'adulte est
décidée en F07.4 le 25 octobre 2026 et construite le 9 novembre 2026. Les droits de diffusion, la vitrine et la
bibliothèque sont mis de côté à la demande du porteur en F12.2 ; le lecteur
partagé demeure retenu en F12.1. Ces sujets ne doivent pas être considérés
comme validés par la clôture du cadrage général.

F01 à F14 sont précisés ici, chacun avec ses questions ouvertes. Aucun sujet
absent de ce document ne doit être considéré comme arbitré ou exclu.
