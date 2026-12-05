# V1

Point d'entrée : [brief produit et technique](BRIEF-V1.md).
Les règles de collaboration et de rédaction sont dans [CLAUDE.md](../CLAUDE.md).

Langues, 28 novembre 2026 : le porteur décide d'ouvrir l'anglais,
l'allemand, l'espagnol et l'italien en une fois, sur
`onceuponaclassroom.com` (le français restant à `iletaituneclasse.com`), avec
un plan ambitieux, sans langue pilote. Entretien mené le même jour en quatre
séries : trois langues distinctes (celle de l'adulte, celle du livre, huit
langues depuis le 29 novembre, celle de la classe), mots des
adresses traduits et `hreflang`, traduction par Claude avec un glossaire en
fichier de code et une relecture indépendante par langue, prompts de l'IA
réécrits par langue (10 € d'essais), ventes hors de l'Union par un marchand
officiel, tout le contenu public traduit à l'ouverture (52 vidéos
sous-titrées, 22 ressources, trois livres d'exemple, un rayon de bibliothèque
par langue), vingt parcours courts sur sa demande. Règles en
[F16](docs/specifications.md#f16--langues) (F16-AC01 à AC38), douze lots
proposés au [plan](docs/plan.md#langues-f16-28-novembre-2026) ; F12, F14 et
F15 accordés. **Entretien validé dans son ensemble par le porteur le 28 novembre 2026 (« Je valide l'ensemble ») ;
lot 1 « Socle des langues » autorisé et construit en local le même jour**
(`next-intl`, pages sous un segment interne `[langue]` posé par le proxy,
langue du compte, adresses traduites, `hreflang` et choix de la langue au pied
derrière l'interrupteur `LANGUES_OUVERTES`, glossaire, formats `Intl`, messages
de la base traduits, migration `langues` en base locale seulement, rien
poussé ; ses huit précisions confirmées en bloc par le porteur le même jour,
[plan](docs/plan.md#langues-f16-28-novembre-2026)) ; **lot 2 « Écrans de
l'adulte traduits » autorisé et construit en local le même jour** (environ
3 400 textes dans les quatre langues, un fichier par écran et par langue, le
français identique au caractère près, « Langue et papier » dans « Mon compte »,
migration `format_du_papier` en base locale seulement, relecture indépendante
par langue sur captures, 7, 6,5, 7 et 7 sur 10, points corrigés ; ses huit
précisions confirmées en bloc par lui le même jour, les fautes du français
existant corrigées à sa demande, rien poussé) ; **lot 3 « La classe et les
élèves » autorisé et construit en local le même jour** (langue et fuseau de la
classe, écrans des élèves, affiche et étiquettes dans la langue de la classe,
cursive du pays, format du papier, mots de passe par langue, heure du compte
pour les quotas, migration `langue_et_fuseau_des_classes` en base locale
seulement, une classe jouée dans chaque langue, relecture indépendante 8, 7,5,
8 et 7,5 sur 10, points corrigés, rien poussé ; ses précisions confirmées par le
porteur et ses deux recommandations construites le même jour) ; **lot 4 « Le
livre dans chaque langue » autorisé et construit en local le même jour** (langue
du livre à la création et dans les réglages, quatorze choix, formules de renvoi
et leur grammaire, césure et typographie, textes posés dans le livre, notes de
marge dans la langue de l'écran, migration `langue_du_livre` en base locale
seulement, sept PDF définitifs relus, relecture indépendante de 8 à 9 sur 10,
livres en français inchangés, rien poussé ; ses sept précisions
confirmées par le porteur le même jour) ; **lot 5 « Les aides de l'IA dans
chaque langue » autorisé et construit en local le 29 novembre 2026** (prompts de
toutes les langues du livre, le français identique au caractère près, règles de
correction par langue complète, prompts d'image dans la langue de l'adulte,
dictée dans la langue du livre, mots-clés de la bibliothèque d'images en cinq
langues, migration `mots_cles_des_images` en base locale seulement, essai réel
pour environ 1,50 €, aucune langue masquée, rien poussé ; ses précisions confirmées par lui le même
jour, qui réduit les langues du livre à celles de pays principaux, huit au lieu de
treize, migration `langues_du_livre_principales` en base locale seulement) ; **lot 6 « Courriels et
comptes » autorisé et construit en local le 29 novembre 2026** (courriels du site et gabarits de
Supabase dans la langue du compte, le français identique au caractère près, hook d'envoi éteint
pour le second expéditeur, retours dans la bonne langue, sans migration, rien poussé ; réglages
des fournisseurs dans [app/README.md](app/README.md), « Langues, lot 6 » ; ses précisions
confirmées par lui le même jour, trois retouches portées en français à sa demande) ; **lot 7
« Paiement » autorisé et construit en local le 29 novembre 2026** (Managed Payments ouvert à la
France d'après la documentation de Stripe, page de paiement dans les cinq langues, ventes hors de
l'Union par lui derrière un interrupteur éteint, pays confirmé par l'acheteur, retour sur le bon
site, migrations `voie_des_paiements` et `ventes_a_verifier` en base locale seulement, le français
identique, rien poussé ni réglé chez Stripe ; réglages dans [app/README.md](app/README.md),
« Langues, lot 7 » ; décidé par le porteur le même jour et repris : un compte français garde la
vente directe là où le marchand ne couvre pas son pays ; ses autres précisions confirmées par
lui le même jour, « Oui, les quatre ») ; **lot 8 « Pages publiques » autorisé et construit en
local le 29 novembre 2026** (accueil, « Aide », guide adapté à chaque pays, auteur seul, textes
juridiques, bibliothèque et page des professeurs de langue dans les cinq langues, captures
comprises, référencement par langue, sans migration, rien poussé, le français inchangé hors de
quatre lignes ; réglages dans [app/README.md](app/README.md), « Langues, lot 8 » ; ses huit précisions
confirmées par lui le même jour, dont « professeur des écoles français » hors du français) ; **lot 9
« Ressources » autorisé le 29 novembre 2026 et construit en local les 29 et 30** (les documents dans les quatre
langues, 107 PDF, A4 et Letter ; « Le livre-jeu et les programmes » refait pour cinq pays, citations vérifiées à la
source ; la page « Ressources » dans les cinq langues ; les deux fiches sur un livre d'exemple masquées jusqu'au
lot 11 ; sans migration, rien poussé, le français inchangé ; commandes dans [app/README.md](app/README.md), « Langues,
lot 9 » ; ses sept précisions confirmées par lui le 30 novembre 2026) ; **lot 10 « Vidéos » autorisé le 30 novembre 2026, les 52 vidéos montées en local le même jour, défauts de l'application vus à l'écran corrigés et vidéos remontées, rendues et posées sur le site en local le 1er décembre à sa demande, précisions confirmées** ; **lot 11
« Livres d'exemple et bibliothèque » autorisé et construit en local le 1er décembre 2026** (les trois livres réécrits dans quatre langues, leurs douze couvertures pour 0,36 dollar, menés au PDF définitif ; un rayon
par langue et « Autres langues », deux livres d'accueil par langue, fiches de recherche accordées, commandes de mise en ligne à blanc, migration
`langue_des_livres_publies` en base locale seulement, le français inchangé, rien poussé ; marche à suivre dans [app/README.md](app/README.md), « Langues,
lot 11 ») ; ses huit précisions confirmées par le porteur le même jour ; **lot 12 « Essai de bout en bout » autorisé et fait en local le 1er décembre 2026** (suite française verte deux fois, langues fermées, vingt parcours
des langues et douze pour l'ouverture, verts deux fois ; les neuf migrations éprouvées sur une base à part et le code en ligne tenant sur la base migrée ; un blocage du déploiement trouvé et corrigé ; aucune marque identique ; relecture finale 8,5 à 9 sur 10 ;
[app/README.md](app/README.md), « Langues : mettre en ligne », seule marche à suivre) : **les douze lots sont construits ; le code est en ligne depuis le 4 décembre 2026 (Moment 1, neuf migrations appliquées), et les langues sont ouvertes le même soir (Moment 2) : `onceuponaclassroom.com` en anglais, allemand, espagnol et italien, douze livres traduits publiés, vente hors de l'Union allumée, code jusqu'à `285a4f1e`.** Les réglages « Avant » chez les fournisseurs (Vercel, SES et OVH, Search Console, Stripe, Supabase) sont faits par lui les 3 et 4 décembre 2026, la vente hors de l'Union essayée en local en mode test, les gabarits de Supabase posés avec des sujets courts (255 caractères au plus). **Le livre payant hors du français est décidé par le porteur le 4 décembre 2026** ([F14](docs/specifications.md#f14-livre-payant-hors-du-francais), F14-AC79) : un compte d'une autre langue crée ses projets avec les limites et le pass, le français restant gratuit ; construit en local le même jour, en ligne le 5 décembre 2026 à sa demande (vraie base sauvegardée, migration `livre_payant_hors_du_francais` appliquée, code jusqu'à `e990ba90`) ([plan](docs/plan.md#livre-payant-hors-du-français-f14-4-décembre-2026)). Le choix de la langue est aussi dans l'en-tête des pages publiques depuis le 5 décembre 2026, un globe et le code de la langue, sans drapeau (F16-AC06 révisé), construit en local, rien poussé.

Parcours Playwright, 26 et 27 novembre 2026 : à la demande du porteur, la
suite complète est rejouée, pour la première fois depuis le 10 novembre, et
remise au vert en local — 478 parcours passés deux séries de suite, un
défaut de l'application corrigé (le parcours de « À regarder » dans
« Chemins »), les parcours accordés aux écrans décidés depuis, sept parcours
ajoutés ; un commit, en ligne le 27 novembre 2026 à sa demande (code jusqu'à
`5c78994`, sans migration). Détail dans le
[plan](docs/plan.md#parcours-playwright-rejoués-et-accordés-26-et-27-novembre-2026).

Accueil, 8 novembre 2026 : les textes courts validés dans l'aperçu comparatif
sont intégrés en local ; décisions dans le [design](docs/design.md#accueil-en-livre-jeu-22-octobre-2026).

« Chemins », 10 novembre 2026 : le porteur décide, après un entretien validé
dans son ensemble, que l'adulte construit le plan d'un chapitre à choix dans
le schéma et y demande à l'IA des blocs de scènes ; il autorise le même jour
la construction des lots 1 et 2, en local. Règles en
[F03.1](docs/specifications.md#f03-construire),
[F13.7](docs/specifications.md#f137--bloc-de-scènes-depuis-le-schéma) et
[F08.1](docs/specifications.md#f08-ajout-du-plan) ; lots dans le
[plan](docs/plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026).
Les lots 1 et 2 sont construits en local le 10 novembre 2026, un commit par
lot : l'ajout venu du plan, dont le mécanisme tient sans repli (un choix posé
depuis « Chemins » dans une scène qu'on écrit n'arrête personne, F08-AC44),
puis les gestes à la main (« + » sous une scène, lien tiré, panneau du titre
et de la consigne, suppressions, l'écran qui ne bouge pas, F03-AC52 à AC57),
écrans critiqués en deux lectures
([design](docs/design.md#construire-dans--chemins---écrans-construits-10-novembre-2026)) ;
migrations `ajout_du_plan`, `construire_dans_chemins`,
`retouches_dans_l_ordre`, `texte_vide_sans_les_choix` et
`texte_vide_recit_seul` en base locale seulement, rien poussé ; décidé le
même jour après la construction, seul le récit fait le texte d'une scène —
ni une phrase de choix, ni une action de jeu, ni une image —, si bien qu'une
scène reliée sans être écrite reste « Texte vide »
([F06.5](docs/specifications.md#f06-texte-vide), F06-AC105) ; mode d'emploi dans [`app/README.md`](app/README.md),
« Essayer « Construire dans Chemins » ». Les lots 3 et 4 (le bloc de scènes,
[F13.7](docs/specifications.md#f137--bloc-de-scènes-depuis-le-schéma)) sont
autorisés et construits en local le 11 novembre 2026 (migration
`bloc_de_scenes`, base locale seulement, rien poussé) ; formes en exemple
retirées après la critique ; essai réel fait (3 à 4 ✦ par tour) ; précisions
à confirmer dans le [plan](docs/plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026),
mode d'emploi dans [`app/README.md`](app/README.md), « Essayer le bloc de
scènes ».

« Chemins » en atelier, 11 novembre 2026 : après l'essai du bloc, le porteur
décide un cadre qu'on tire au lieu d'une page qui défile, deux états (le plan,
et le travail avec son espace à côté du schéma), un en-tête en une bande et
« Chemins » ouvert en premier ([F03.1](docs/specifications.md#f03-atelier),
F03-AC58 à AC61). Construit en local le même jour, sans migration, un commit,
rien poussé ; écrans critiqués en deux lectures (28/40 et 26/40) et corrigés
([design](docs/design.md#-chemins--en-atelier--écrans-construits-11-novembre-2026)) ;
précisions dans le
[plan](docs/plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026),
parcours accordés les 26 et 27 novembre 2026 ;
mode d'emploi dans [`app/README.md`](app/README.md), « Essayer « Chemins » en
atelier ».

Ajustements du même jour, en local, rien commité : l'ordre des choix proposés
par le bloc se tire (F13-AC43), le schéma suit l'ordre du texte, bascule
« Chemins / Scènes » ; puis « ✦ Affiner » sous la proposition, le réglage
« Ce qui manque » retiré ([F13.7](docs/specifications.md#f13-affiner),
F13-AC44).

Choix en onglets, 11 novembre 2026 : sur des maquettes de plusieurs
représentations du schéma, le porteur décide que chaque choix d'une scène est
un onglet sous sa carte, et que plus rien n'est écrit sur un trait (les
onglets se rangent pour que les traits ne se croisent pas, l'ordre du texte
se lisant dans l'espace de travail : révisé par lui le même jour, après
l'essai) ; un retour en arrière, une sortie et un choix sans destination
se lisent dans l'onglet ; la carte porte son tampon et le prénom de qui
écrit ; un onglet « Sans destination » se relie en le tirant
([F03.1](docs/specifications.md#f03-onglets), F03-AC62 à AC69 ; référence :
[`maquettes/chemins/choix-en-onglets.png`](maquettes/chemins/choix-en-onglets.png)).
Cela révise « les choix notés sur les flèches » du 11 octobre. Construit en
local le même jour, un commit, rien poussé ; une migration,
`relier_depuis_le_plan`, en base locale seulement, pour relier un choix à sa
place dans le texte sans arrêter celui qui écrit la scène
([F08.1](docs/specifications.md#f08-ajout-du-plan)) ; écrans critiqués en
deux lectures (24/40 et 24/40) et corrigés
([design](docs/design.md#choix-en-onglets--écrans-construits-11-novembre-2026)) ;
précisions dans le
[plan](docs/plan.md#choix-en-onglets-f031-11-novembre-2026), parcours
accordés les 26 et 27 novembre 2026 ; mode d'emploi
dans [`app/README.md`](app/README.md), « Essayer les choix en onglets ».

Modifier un choix depuis « Chemins », 11 novembre 2026 : sur l'idée du
porteur, l'onglet d'un choix, ou sa ligne dans « Ses choix », ouvre ce choix
dans l'espace de travail, avec les réglages de la copie en entier ; « ← » et
le titre de la scène y ramènent ; la version de « Chemins » l'emporte sur
celle du même choix changée entre-temps dans la copie
([F03.1](docs/specifications.md#f03-modifier-un-choix), F03-AC70 à AC76).
Construit en local le même jour, un commit, rien poussé ; une migration,
`modifier_un_choix_depuis_le_plan`, en base locale seulement : une quatrième
retouche du plan, qui met la phrase modifiée à sa place dans le texte sans
arrêter celui qui écrit la scène, rend à sa place un choix supprimé puis
remis par « Annuler », et fait passer les liens cachés par le plan
([F08.1](docs/specifications.md#f08-ajout-du-plan),
[architecture](docs/architecture.md#modifier-un-choix-depuis--chemins--11-novembre-2026)) ;
écran sans maquette, critiqué en deux lectures le 27 novembre 2026 (27/40 et
26/40) et corrigé
([design](docs/design.md#modifier-un-choix-depuis--chemins---écran-construit-11-novembre-2026)) ;
l'onglet porte « ce que fait le lecteur », non la phrase réécrite (confirmé
par le porteur le même jour, F03-AC72 révisé), « Annuler » rend un choix
supprimé à sa place, et le lien caché se règle aussi depuis « Chemins »
(confirmés de même, avec les autres précisions du lot, toutes réglées le
11 novembre 2026 ; un choix qui mène à plusieurs scènes garde un seul onglet,
décidé et construit dans une conversation parallèle), listées au
[plan](docs/plan.md#modifier-un-choix-depuis--chemins--f031-11-novembre-2026) ;
mode d'emploi dans [`app/README.md`](app/README.md), « Essayer « Modifier un
choix depuis Chemins » ».

« Chemins », en ligne le 11 novembre 2026, à la demande du porteur : tout ce
qui précède depuis `f4fb4c8` — le bloc de scènes, « Chemins » en atelier, les
choix en onglets, « un choix, un onglet », « Modifier un choix » — ; vraie
base sauvegardée, migrations `bloc_de_scenes`, `relier_depuis_le_plan` et
`modifier_un_choix_depuis_le_plan` appliquées (ne plus les modifier), code
jusqu'à `403eeba`, puis `06e5cd8` le même jour (les onglets gardent leurs
phrases à toute taille, F03-AC68 révisé), déploiements réussis
([plan](docs/plan.md#modifier-un-choix-depuis--chemins--f031-11-novembre-2026)).
Les « rien poussé » et « base locale seulement » des paragraphes ci-dessus
datent de la construction.

La suite, 14 novembre 2026 : décidée par le porteur sur recommandation,
construite en local le même jour à sa demande, un commit, sans migration, rien
poussé ; précisions confirmées par lui le même jour (F05.2). Un choix sans action mène à une seule
scène et se lit « Rends-toi au 12. », dans la formule du livre ; il se crée par
« Juste la suite → » dans « Nouveau choix » et dans la bulle du « + », et son
onglet porte « Suite » ; le bloc de scènes peut en proposer, les idées de choix
jamais ([F05.2](docs/specifications.md#f05-suite), F05-AC59 à AC65 ;
[F03.1](docs/specifications.md#f03-suite), F03-AC77 ; F13.7, F13-AC45). La
base acceptait déjà un choix sans libellé : aucune migration.

## État de reprise au 20 octobre 2026

Le cadrage général est clôturé. Cinq parcours sont validés dans leur
ensemble, chacun avec ses points différés. La
[maquette de synthèse](maquettes/synthese/index.html) propose leurs écrans ;
ses dispositions restent des propositions à examiner. Un
[plan de réalisation](docs/plan.md) est validé le 8 octobre 2026 ; chaque
étape se construit sur instruction du porteur. **L'étape 1 est terminée le
10 octobre 2026** (compte, projets, classes, accès des élèves), après
l'essai du porteur : son code est dans [`app/`](app/README.md), son
avancement et les règles sorties de l'essai dans le
[plan](docs/plan.md#étape-1--sinstaller--compte-projets-classes-accès-des-élèves),
ses choix techniques dans
[l'architecture](docs/architecture.md#réalisation-de-létape-1-9-octobre-2026).
**L'étape 2 est terminée le 10 octobre 2026** (préparation et atelier
projeté, parties, chapitres et scènes, attribution, « qui s'en occupe »,
corbeille, départ et fins, images de repérage, côté élève) : autorisée,
cadrée par un entretien, construite, mise en ligne et essayée par le porteur
le même jour ; voir le
[plan](docs/plan.md#étape-2--préparer-et-organiser-le-récit),
[l'architecture](docs/architecture.md#réalisation-de-létape-2-10-octobre-2026)
et le [design](docs/design.md#étape-2-construite-10-octobre-2026).
**L'étape 3 est terminée le 13 octobre 2026**, sur la validation du porteur ;
construite en local le 10 octobre, pour elle seule
(écrire une scène et relier les choix) : autorisée, cadrée par un entretien
validé dans son ensemble, puis construite le même jour en six lots, un commit
local par lot. Elle est mise en ligne le 11 octobre 2026, à la demande du
porteur et avant la fin de sa revue, avec ses migrations et une histoire
d'essai, « Les passeurs de brume »
([plan](docs/plan.md#étape-3--écrire-une-scène-et-relier-les-choix)). Le
11 octobre 2026, sur son premier
retour, les réglages d'un bloc quittent le texte pour un panneau à droite
([F05.2](docs/specifications.md#f05-panneau),
[design](docs/design.md#panneau-des-réglages-à-droite-du-texte-11-octobre-2026)).
Le même jour commence sa revue écran par écran : les menus s'ouvrent du
côté où la fenêtre a la place, dans toute l'application
([design](docs/design.md#menus-qui-tiennent-dans-la-fenêtre-11-octobre-2026)),
et « Nouveau choix » se remplit en étapes, la phrase se lisant en attente
dans le texte
([design](docs/design.md#nouveau-choix-en-étapes-11-octobre-2026)).
Le 12 octobre 2026, la vue « Chemins », qui ne le convainquait pas, est
refaite en local avec React Flow et dagre, comme il l'a décidé : un schéma
de haut en bas, les choix sur les flèches, une ligne « À regarder », jugé
sur un chapitre d'essai de trente-deux scènes
([F03.1](docs/specifications.md#f031--histoire-parties-chapitres-et-scènes),
[design](docs/design.md#vue--chemins--reprise-12-octobre-2026)). Le
13 octobre, il la trouve « pas mal du tout », fait reprendre les libellés
entiers et le parcours de « À regarder », confirme trois précisions, valide
l'étape et fait pousser le lot, qu'il essaie en ligne.
Voir le
[plan](docs/plan.md#étape-3--écrire-une-scène-et-relier-les-choix), qui dit
ce qui reste et dans quel ordre,
[l'architecture](docs/architecture.md#réalisation-de-létape-3-10-octobre-2026)
et le [design](docs/design.md#étape-3-construite-10-octobre-2026).
**L'étape 4 est autorisée le 13 octobre 2026**, pour elle seule, en deux
temps (faire travailler la classe : prendre, remettre, relire, valider,
suivre). Son entretien est fait et validé dans son ensemble le même jour ;
sa construction, en sept lots, commence le même jour, en local : les lots 1
(états et relecture, côté enseignant), 2 (côté élève), 3 (« Mon travail »,
retrait d'un élève), 4 (Suivi), 5 (fiches de rédaction) et 6
(encouragements et classement) sont construits, le lot 7 (essai de séance et
restauration) est préparé ; l'étape est en ligne depuis le 13 octobre 2026,
ses quatre migrations appliquées à la vraie base, et terminée le 14 octobre
sur décision du porteur, qui tient les essais côté élève pour bons ; une
restauration de la vraie base reste due avant la première séance réelle
([plan](docs/plan.md#étape-4--faire-travailler-la-classe--prendre-remettre-relire-valider-suivre),
[architecture](docs/architecture.md#réalisation-de-létape-4-13-octobre-2026),
[design](docs/design.md#étape-4-construite-13-octobre-2026)).
L'étape 5 est autorisée le 14 octobre 2026, pour elle seule, en deux
temps — un entretien court, puis, après sa validation, la construction —,
à mener dans une nouvelle conversation. Son entretien est fait le
14 octobre 2026, ses réponses reportées en F09.1, F09.2, F03.1 et F11.6,
validé dans son ensemble le même jour ; sa construction, en cinq lots,
se fait en local dans une nouvelle conversation ; les lots 1 (contrôles du livre), 2 (destination Livre et « Vérifier les chemins », migration `verifier_les_chemins`, base locale seulement), 3 (lecture d'essai de l'adulte), 4 (lecture d'essai de l'élève, migration `lecture_du_poste`, base locale seulement) et 5 (retouches de « Chemins », essai de bout en bout et son mode d'emploi) sont construits le 14 octobre 2026 et mis en ligne le 15 octobre (migrations appliquées à la vraie base, puis la vraie base restaurée depuis une sauvegarde avec succès, ce qui était dû depuis l'étape 4) ; terminée le 15 octobre 2026 après l'essai du porteur ([plan](docs/plan.md#étape-5--lire-le-récit-à-lessai-et-contrôler-les-chemins)). L'étape 6 (composer et imprimer le livre) est autorisée le 15 octobre 2026, pour elle seule, en deux temps ; son entretien est fait et validé le même jour, ses réponses reportées en F04.2, F10, F11.2, F11.4 à F11.6 et F12.1 ; sa construction, en sept lots, se fait en local ; les sept lots (composition et PDF de travail, aperçu et « Relire », règles de composition, réglages et pages de présentation, volet « Aperçu » de « Mettre en page », PDF définitif, ordre des passages, essai de bout en bout) sont construits le 15 octobre 2026, leurs migrations `pdf_du_livre`, `relire`, `mise_en_page`, `mettre_en_page` et `ordre_des_passages` en base locale seulement ; mis en ligne le 15 octobre (vraie base sauvegardée, cinq migrations appliquées) ; terminée le 16 octobre sur décision du porteur, qui reporte V2, V3 et l'envoi à l'imprimeur (V6) à l'essai d'un projet complet avec ses élèves, et confirme en bloc les précisions des sept lots ; ([plan](docs/plan.md#étape-6--composer-et-imprimer-le-livre)). L'étape 7 (partager et lire en ligne) est autorisée le 16 octobre 2026, pour elle seule, en deux temps ; son entretien est fait et validé le même jour, ses réponses reportées en F04.2, F11.6, F12.1 et F12.3 ; sa construction, en quatre lots, est faite en local le 16 octobre 2026 (partager, côté adulte ; lecteur en ligne par le lien ; « Lire », côté élève ; essai de bout en bout), essayée en local par le porteur, puis mise en ligne le 16 octobre à sa demande (vraie base sauvegardée, migrations `partage` et `lectures_des_eleves` appliquées, code en ligne jusqu'à `32956d8`) ; terminée le même jour après son essai en ligne, sur un téléphone et par un élève de la classe d'essai ([plan](docs/plan.md#étape-7--partager-et-lire-en-ligne), [design](docs/design.md#étape-7--écrans-arrêtés-avant-de-construire-16-octobre-2026)). L'étape 8 (aides IA) est autorisée le 16 octobre 2026, pour elle seule, en deux temps, avec un budget d'essai de 100 €, ramené à 10 € par le porteur le 19 octobre ; son entretien est fait les 16 et 17 octobre et validé dans son ensemble le 17 octobre : fournisseur des textes choisi par un essai de qualité entre Claude et OpenAI, images par OpenAI, traitement aux États-Unis accepté, correction en cinq degrés, la Préparation refaite en parcours d'étapes, personnages et images créées entrés dans le périmètre ; construction en neuf lots, en local ([plan](docs/plan.md#étape-8--aides-ia), [design](docs/design.md#étape-8--écrans-arrêtés-avant-de-construire-17-octobre-2026), F02, F10.1, F10.2 et F13 des [spécifications](docs/specifications.md)) ; le lot 1 (socle des aides, journal et plafonds, « Aides IA » dans « Mon compte », jeu d'essai et page de jugement à l'aveugle, migration `aides_ia` en base locale seulement) est construit et terminé le 17 octobre 2026 : textes par Claude, choisi par le porteur, Opus 5.5 ou Sonnet 5.5 selon l'aide, images par OpenAI ([architecture](docs/architecture.md#réalisation-de-létape-8-17-octobre-2026), [design](docs/design.md#étape-8-construite-17-octobre-2026)) ; F13.1 est révisé le même jour (terminaisons, accords et homophones dès le degré 1) ; le lot 2 (correction dans la page de scène, marques au stylo, côte à côte, longueur aux degrés 4 et 5, « Proposer des pistes ») est construit, essayé avec de vrais appels et terminé le 17 octobre 2026, sans migration, ses précisions confirmées par le porteur ; le lot 3 (« ✦ Formuler » sous la consigne, ✦ du titre de scène, « ✦ Écrire » une scène vide ajouté par le porteur en F13.6, l'IA en prune) est construit, essayé par le porteur et terminé le 17 octobre 2026, sans migration, ses précisions confirmées ; le lot 4 (idées de choix dans le panneau à droite du texte, F13.3) est construit le 17 octobre 2026, sans migration, et terminé le 18 octobre après l'essai du porteur, ses précisions et ses deux points de règle confirmés (« ✦ Écrire » tant qu'aucun récit n'est écrit, F13.6 révisé) ; le 18 octobre 2026, à sa demande, l'IA revient au canard, ses boutons prennent une seule forme, et « Qualité des images » reçoit « Automatique » (F10.2) ([plan](docs/plan.md#étape-8--aides-ia)) ; le lot 5 (la Préparation en étapes : ligne d'étapes, un écran par étape, questions et idées à la main ou par l'IA, « Nous retenons » et « ✦ Rédiger d'après les idées », « Orienter l'IA », « Projeter », Grandes étapes réduites aux parties, F02 et F13.4) est construit le 18 octobre 2026, migration `preparation_en_etapes` en base locale seulement, ses précisions et « Reprendre les idées retenues » confirmés par le porteur le même jour, qui juge la mise en page « beaucoup plus claire » ([design](docs/design.md#étape-8-construite-17-octobre-2026)) ; le lot 6 (parties, chapitres et résumés par l'IA : « Ajouter une partie │ ✦ » et son panneau de dix ensembles dans les deux vues, « Ajouter un chapitre │ ✦ », « ✦ Proposer un résumé », F13.5) est construit et terminé le 18 octobre 2026, sans migration, après l'essai du porteur, qui fait proposer les chapitres un à un avant de les ajouter (F13.5 révisé, F13-AC27) et décide l'image créée d'office à l'ajout, à construire au lot 8 (F10.1) ([plan](docs/plan.md#étape-8--aides-ia)) ; le lot 7 (personnages et objets : cartes des personnages dans l'étape Personnages, plusieurs héros, « Repérer les personnages », fiche visuelle et portrait de référence, images de référence des objets, style des images et « Héros absent » dans les réglages du projet, `/personnage`, première création d'images, F10.2) est construit le 18 octobre 2026, migration `personnages` en base locale seulement, ses précisions confirmées par le porteur le même jour (F10-AC38 à AC45), puis repris à sa demande en un onglet par héros dans l'étape Personnages, les autres personnages en liste simple (migration `heros_par_onglet`, base locale seulement, F10-AC46, AC47) ; le lot 8 (images créées : repérage d'après le résumé, image d'une scène avec les portraits des badges en référence, prompt à copier sans IA, idée d'image de l'élève, prompt de couverture, image créée d'office à l'ajout par l'IA et son réglage, F10.1, F10.2, F11.4, F10-AC48 à AC52) est construit le 18 octobre 2026, migrations `images_creees` et `idee_et_description_de_l_image` en base locale seulement, ses précisions confirmées par le porteur le même jour, puis repris sur ses retours les 18 et 19 octobre (images demandées qui se créent côté serveur pendant qu'on continue, plusieurs à la fois, et l'image d'une scène posée d'elle-même quand on quitte le panneau ; huit styles avec leur image d'exemple ; case « Détourée » ; téléchargement de toute image ; style par défaut rapproché des visuels de l'application ; migrations `images_en_route`, `style_photo`, `style_volume`, `styles_bd_pixel`, `cadrage_detouree` et `image_detouree`, base locale seulement) et terminé le 19 octobre 2026 ; dépense de l'étape à ce jour, environ 1,6 dollar sur 100 € ([plan](docs/plan.md#étape-8--aides-ia)). Le 19 octobre, à sa demande, la vraie base est sauvegardée et reçoit les treize migrations de l'étape 8 ; le code est en ligne jusqu'à `837bb84` par son `git push`, les deux clés des aides mises par lui chez Vercel. Le lot 9 (essai de bout en bout) est construit en local le 19 octobre 2026 : parcours avec les aides, sans elles et en panne, une aide sans clé qui le dit sans rien compter, les captures de l'étape relues à 1366 et à 390, le mode d'emploi « Essayer l'étape 8 » dans [`app/README.md`](app/README.md), et le jugement final sur une classe fictive inventée par Claude, à la demande du porteur, à la place des textes de sa classe ; repris le même jour sur ses retours (quatre écrans, le doublon de « Garder » une image de scène, le portrait posé d'office comme l'image d'un chapitre, migration `portraits_en_route` en base locale seulement) ; dépense de l'étape, environ 1,8 dollar sur 10 € ; **l'étape 8 est terminée le 19 octobre 2026**, le porteur jugeant les aides utilisables telles quelles, et le lot 9 mis en ligne le même jour (migration `portraits_en_route` appliquée à la vraie base après une sauvegarde, code jusqu'à `96cbd07`) ([plan](docs/plan.md#étape-8--aides-ia)). **L'étape 9 (ouverture à d'autres enseignants) est autorisée le 19 octobre 2026,** pour elle seule, en deux temps ; son entretien est fait les 19 et 20 octobre et validé dans son ensemble le 20 : [F14](docs/specifications.md#f14--ouverture-offre-et-exploitation) est écrit en entier (inscription libre, étoiles débitées au coût réel à la place des quotas, deux limites gratuites par projet et un pass par livre derrière l'interrupteur « Paiement ouvert », paiement par Stripe Checkout, administration, suppressions et comptes inactifs, sauvegarde nocturne vers S3, un nom par langue, pages publiques et textes juridiques), F01-AC32 et les plafonds de F13 sont révisés ; sa construction, en dix lots, se fait en local ([plan](docs/plan.md#étape-9--ouverture-à-dautres-enseignants)) : le lot 1 (courriels du compte et réglages du domaine) le 20 octobre, puis, le même jour, les lots 2 (inscription publique), 3 (étoiles), 4 (limites gratuites et pass), 5 (paiement par Stripe, mode d'essai), 6 (administration), 7 (supprimer pour de bon), 8 (sauvegarde de la nuit vers S3), 9 (pages publiques et textes juridiques) et 10 (essai de bout en bout et mode d'emploi), un commit local par lot, cinq migrations en base locale seulement, rien poussé ni appliqué à la vraie base ; l'essai du porteur et la mise en ligne restent, dans l'ordre dit par [`app/README.md`](app/README.md), « Essayer l'étape 9 ». Le 21 octobre 2026, retouches demandées par le porteur et construites en local : « Mon compte » en page, avec un menu court sous le nom, le changement d'adresse et de mot de passe (F01-AC35, AC36), « Âge des lecteurs » réglé par projet à la place des niveaux CE1 à CM2 (F13-AC29), la bibliothèque d'images relue par le porteur dans l'administration (F10.1, F10-AC53 à AC55) et les réglages du projet resserrés ; migrations `age_des_lecteurs` et `bibliotheque_d_images` en base locale seulement ([design](docs/design.md#mon-compte-en-page-21-octobre-2026)). Les 21 et 22 octobre 2026, l'essai et la mise en ligne de l'étape 9 sont faits avec le porteur, élément par élément : essai local du paiement par Stripe en mode d'essai (pass, recharges, facture), vraie base sauvegardée et sept migrations appliquées (`etoiles`, `limites_et_pass`, `paiements`, `administration`, `supprimer_pour_de_bon`, `age_des_lecteurs`, `bibliotheque_d_images`), son compte marqué par `npm run createur`, inscriptions ouvertes, Amazon SES et la sauvegarde de la nuit vers S3 en place, marque envoyée à la vérification de Google, essai en ligne réussi (comptes, étoiles, PDF et partage, domaines, suppression du compte), restauration depuis S3 réussie en local ; chemin faisant, F14-AC30 révisé (sauvegarde même si GitHub la lance en retard) et F14-AC38 ajouté (la recharge proposée à 0 ✦, « Paiement ouvert » allumé) ; **l'étape 9 est terminée le 22 octobre 2026** sur décision du porteur, restant à constater (la marque Google est validée le 10 novembre 2026) une nuit de sauvegarde partie seule et un nouvel essai de la messagerie académique, qui ne reçoit pas encore les courriels d'un domaine si neuf ([plan](docs/plan.md#étape-9--ouverture-à-dautres-enseignants)). **La vente est ouverte en ligne le 23 octobre 2026,** sur décision du porteur, après un vrai achat d'un pass et d'une recharge : prix décidés (20 € le pass et ses 400 ✦, 5 € les 100 ✦, limites gardées), Stripe vérifié en mode réel, marque « Pass du livre » sur la carte d'un projet, suppression d'un projet, pass à portée avant la limite, merci de la recharge (F14-AC41 à AC44), `npm run prix`, Supabase gardé en offre gratuite tant que l'usage le permet ; le médiateur de la consommation, reporté par lui, manque encore (code en ligne jusqu'à `c47a164`). **Le 8 novembre 2026, le porteur rend le livre gratuit pour l'instant, l'IA restant payante** : un second interrupteur, « Livre payant », éteint, commande le pass et les limites, « Paiement ouvert » ne commandant plus que la vente des recharges ; un projet né pendant la gratuité reste sans limite pour toujours (F14, F14-AC54) ; l'accueil le dit sur le ton d'un collègue (« Offert aux collègues tant que les frais d'hébergement restent supportables… », [plan](docs/plan.md#étape-9--ouverture-à-dautres-enseignants)) ; construit le même jour et en ligne (migration `livre_payant` appliquée à la vraie base, code jusqu'à `fe22d84`, constaté le 9 novembre 2026). Le même jour, après un point sur la navigation une fois connecté, il décide **une colonne de navigation à gauche** pour tout l'espace adulte, qui remplace la barre du haut et l'en-tête du projet, avec le nombre de scènes à valider sur « Suivi », la classe ouverte depuis le projet, « Mes projets » rangé par dernière ouverture et « Aide » toujours à droite du titre (F06.5, F06-AC98 à AC104, [design](docs/design.md#colonne-de-navigation-de-ladulte-8-novembre-2026)) ; construite le même jour et mise en ligne le 9 novembre 2026 (vraie base sauvegardée, migration `ouverture_des_projets` appliquée, code jusqu'à `582ce3b`) ; restent les captures du guide et de l'accueil et la vidéo de visite à refaire ([plan](docs/plan.md#colonne-de-navigation-de-ladulte-f065-8-novembre-2026)). Le 9 novembre 2026, il étend **la dictée à l'adulte** (F07.4, décidée le 25 octobre pour la page de scène) à tous les champs qu'il remplit, la copie comprise : un micro dans chaque champ, le texte posé au curseur à la fin de l'enregistrement, ElevenLabs (`scribe_v2`) avec les noms du projet en indices, gratuite avec un plafond de trois heures par mois ([spécifications](docs/specifications.md#dictée-à-ladulte), F07-AC87 à AC99) ; construite en local le même jour, un vrai appel essayé, migration `dictee` en base locale seulement ; sa mise en ligne attend sa demande (clé `ELEVENLABS_API_KEY` chez Vercel, sauvegarde, migration, `git push`) ([plan](docs/plan.md#suite-recommandée-après-louverture), point 2). Le même jour, il décide **la liste de vérification sous la consigne** : « ✦ Formuler » rend la consigne et sa liste à la place de « Décris : », l'adulte modifie et ajoute des éléments, l'élève coche « J'ai pensé à » (coches gardées, rappel à la remise), les fiches impriment une case par élément ([spécifications](docs/specifications.md#f132--formuler-une-consigne-et-sa-liste-de-vérification), F07-AC100 à AC105) ; construite et mise en ligne le même jour avec la dictée et la barre de la copie allégée (« Choix », « + Insérer », « Dicter ») : vraie base sauvegardée, migrations `dictee` et `liste_de_verification` appliquées, les consignes « Décris : » converties, code jusqu'à `f72f68a` ; la clé `ELEVENLABS_API_KEY` posée par le porteur chez Vercel. Le porteur a enregistré le 20 octobre 2026 `iletaituneclasse.fr`, `iletaituneclasse.com` et `onceuponaclassroom.com` chez OVH ; aucun autre achat n'est lancé. Le 25 octobre 2026, V2 et V3 sont levées en ligne sur les deux livres d'essai (PDF définitif obtenu chez Vercel, aperçu mis à jour dans un temps correct), V6 restant à faire, et le porteur valide un ordre approximatif de la suite, sans calendrier ni instruction : bibliothèque publique (F15), dictée à l'adulte, livres d'exemple, tutoriels, matériel pédagogique, idées pour le cycle 2, faire connaître le site, version anglaise ([plan](docs/plan.md#suite-recommandée-après-louverture)). La V1
repart de zéro ; la V0 reste une référence d'usage uniquement, et les deux
prototypes jetables n'ont servi que par leurs verdicts. Les
propositions, détails différés et inconnues techniques conservent leur
statut explicite.

Cette section dit où en est chaque sujet et renvoie au document qui en porte
le détail ; elle ne raconte pas les séances.

### Parcours et règles

- **Préparer un projet de classe et ouvrir la première séance d'écriture**
  (premier parcours) : validé dans son ensemble, avec les variantes
  personnel/classe et classique/choix.
- **Rédiger une scène, la faire relire, la reprendre et la valider**
  (deuxième parcours) : validé dans son ensemble le 28 septembre 2026. Les
  décisions et questions différées sont dans
  [F07](docs/specifications.md#f07--révision-et-validation), avec F04/F05
  pour l'éditeur et F08 pour la sauvegarde ; les points différés restent
  ouverts.
- **Tester la lecture et composer le livre** (troisième parcours) : validé
  dans son ensemble le 30 septembre 2026, de la vérification des chemins au
  PDF définitif. Règles en
  [F09](docs/specifications.md#f09--test-de-lecture-et-cohérence-du-récit) et
  [F11](docs/specifications.md#f11--composition-et-préparation-du-livre),
  avec les liaisons cachées de
  [F05.1](docs/specifications.md#f051--liaisons-cachées-par-énigme) et les
  images de [F10](docs/specifications.md#f10--illustrations). Les points
  différés et les vérifications techniques (aperçu fidèle au PDF, édition
  d'une phrase de choix) restent ouverts. Compléments décidés depuis :
  - **Forme des choix**, révisée le 1er octobre 2026 en
    [F05](docs/specifications.md#f05--retrouver-les-scènes-et-relier-les-choix) :
    phrase de choix avec renvoi, automatique ou personnalisée, identique
    dans le livre et à l'écran.
  - **Règles de composition du livre**, laissées ouvertes par le prototype
    PDF, décidées en entretien et validées dans leur ensemble le 3 octobre
    2026, avec leurs points différés : coupures, alignement et césure,
    images laissées où l'auteur les pose, éditeur de la scène ouvert depuis
    l'aperçu, commandes de passage et repérage des pages peu remplies, pages
    de présentation en modèle ou en image, numéros de page et dés imprimés,
    gravité des problèmes de mise en page, taille de page et marges ; voir
    [F10](docs/specifications.md#f10--illustrations) et
    [F11.2](docs/specifications.md#f112--pdf-de-travail-et-pdf-définitif) à
    [F11.5](docs/specifications.md#f115--ordre-imprimé-et-numérotation-du-récit-à-choix).
    La correction sur place de l'aperçu, décidée le 30 septembre, y est
    remplacée par l'éditeur complet de la scène ; les renvois se suivent
    d'un clic dans l'aperçu, à toutes les étapes (F11.2). La définition
    conservée des images et le cas d'une largeur réglée qui ne tient pas
    dans la page sont décidés le même jour en F10.
  - **Passage suggéré** pour combler le blanc d'une page peu remplie, trois
    candidats au plus, en première livraison si l'essai de composition
    confirme les hauteurs ; seuil proposé d'une page peu remplie : un quart
    ([F11.3](docs/specifications.md#f113--présentation-commune-du-livre)).
  - **Ordre des passages :** l'agencement, nommé « Réordonner les
    passages » à l'écran, entre dans la première livraison et se relance à
    la demande ; le nouveau mélange sur demande est retiré
    ([F11.5](docs/specifications.md#f115--ordre-imprimé-et-numérotation-du-récit-à-choix)).
  - **Parcours guidé du livre**, décidé les 3 et 4 octobre 2026 et révisé
    après trois critiques d'ergonomie de la maquette (25/40 et 21/40, puis
    29/40 et 27/40 deux fois) : trois temps — relire, vérifier les chemins,
    mettre en page — et une étape d'arrivée, « Imprimer et partager » ;
    « Relire » et « Vérifier les chemins » ouverts dès le début, « Mettre en
    page » quand ils sont terminés, « Imprimer et partager » après la
    déclaration « La mise en page me convient », sans passe-droit, une étape
    ouverte ne se refermant pas ; tâches aux deux premières étapes, terminées par une
    déclaration de l'adulte ; « Mettre en page » en deux volets,
    « Réglages » et « Aperçu » ; avertissements acceptés ; doute sur l'ordre
    des passages ; aide à l'ouverture d'une étape ; réglages répartis entre
    la préparation et « Mettre en page » ; deux temps en récit classique.
    Tout est en
    [F11.6](docs/specifications.md#f116--trois-temps-pour-préparer-le-livre),
    qui donne aussi ce que ces règles ont remplacé. Règles voisines : scènes
    à finir renvoyées au Suivi et scène déclarée prête depuis la scène
    ([F11.1](docs/specifications.md#f111--distinguer-travail-élève-terminé-et-scène-prête-pour-le-livre)),
    ou exclue depuis son menu
    ([F11.2](docs/specifications.md#f112--pdf-de-travail-et-pdf-définitif)) ;
    défauts d'écriture d'une scène à finir non signalés
    ([F09.2](docs/specifications.md#f092--contrôles-des-chemins-avant-le-pdf-définitif)).
- **Partager une version terminée et la lire en ligne** (quatrième
  parcours) : validé dans son ensemble le 1er octobre 2026 en
  [F12.1](docs/specifications.md#f121--partager-une-version-du-récit) et
  [F12.3](docs/specifications.md#f123--lecture-des-anciens-livres-par-les-autres-classes) ;
  F12.2 reste différé. La copie datée du partage est confirmée le 3 octobre.
  Le même jour, la version partagée montre par défaut les mêmes pages de
  présentation que le livre, prénoms et ligne de classe compris : la
  désactivation par défaut du 1er octobre est remplacée.
- **Bibliothèque publique des livres** : entretien court du 25 octobre 2026,
  en [F15](docs/specifications.md#f15--bibliothèque-publique-des-livres),
  qui reprend F12.2 ; validé dans son ensemble par le porteur le même jour.
  Décidé : partage privé (comptes des élèves, à la
  maison comprise, « Lire » gardé après la fin de l'année) ou public (la
  bibliothèque), le lien de lecture seul ne se créant plus (révisé le
  17 novembre 2026 : « Lien pour les familles » revient dans la voie privée,
  et la bibliothèque est mise en avant en première carte, avec ses
  avantages, son adresse et une invitation après un partage privé ;
  construit et en ligne le même jour, sans migration, code jusqu'à `20631c1`,
  [F15](docs/specifications.md#f15-lien-familles)) ; version publiée
  à part, relue par le porteur sur un rapport de l'IA ; ce que montre le
  livre partagé, prénoms compris ; cœurs sans compte ; une page indexée,
  les livres non ; « Signaler ce livre » ; gratuite ; la bibliothèque dans
  « Lire », côté élève. Sa construction est autorisée le 25 octobre 2026,
  pour elle seule ; ses sept lots sont construits en local les 25 et
  26 octobre 2026, un commit par lot, six migrations en base locale
  seulement, rien poussé ni appliqué à la vraie base
  ([plan](docs/plan.md#bibliothèque-publique-f15),
  [design](docs/design.md#bibliothèque-publique-f15-construite-25-octobre-2026),
  mode d'emploi dans [`app/README.md`](app/README.md), « Essayer la
  bibliothèque (F15) »). Coût réel de la relecture par l'IA : 0,104 dollar
  pour un livre de 213 passages et 20 images.
- **Couverture faite sur le site** : entretien court du 26 octobre 2026,
  en [F11.4](docs/specifications.md#f114--intérieur-du-livre-pages-de-présentation-et-couverture)
  (« Couverture faite sur le site », F11-AC110 à AC117), validé dans son
  ensemble le même jour ; construction en quatre lots, en local
  ([plan](docs/plan.md#couverture-faite-sur-le-site-f114-f15)). Décidé :
  un bloc « La couverture » dans « Imprimer et partager », créée par l'IA
  (titre et textes écrits par le modèle, choisis et modifiables) ou importée ;
  « Pour imprimer » ou « Pour le site » ; montrée dans la bibliothèque,
  l'accueil, « Lire » et l'aperçu de partage ; figée dans la version publiée
  et relue ; le dépôt de face avant de l'accueil (F14-AC40) retiré. Décidé
  ensuite (27 octobre 2026, F13-AC31, AC32) : jamais de refus faute de texte,
  les images partant seulement d'un prompt écrit. Les quatre lots et le lot
  « Aides sans indication » sont construits en local le 27 octobre 2026, un
  commit par lot, deux migrations (`couverture`, `couverture_dans_lire`) en
  base locale seulement, rien poussé ni appliqué à la vraie base ; mise en
  ligne dans l'ordre dit par [`app/README.md`](app/README.md), « Essayer la
  couverture (F11.4) ». Coût réel d'une couverture « pour imprimer » :
  0,084 dollar, environ 8 ✦. **En ligne le 27 octobre 2026** à sa demande
  (vraie base sauvegardée, deux migrations appliquées, code jusqu'à `650439d`,
  faces avant de l'accueil converties).
- **Créer et modifier les choix dans la scène** (cinquième parcours) :
  approfondi le 1er octobre 2026 en
  [F05.2](docs/specifications.md#f052--créer-et-modifier-un-choix-dans-la-scène)
  et F06.1 — paragraphe de choix, destination à décider plus tard, panneau
  de modification, copier-coller, liaison cachée depuis la scène, blocs
  protégés et variantes —, validé dans son ensemble le 2 octobre 2026.
- **Objets, feuille d'aventure, actions de jeu et dé :** décidés le
  2 octobre 2026 en [F04.2](docs/specifications.md#f042--objets-de-lhistoire)
  pour la première livraison, sans vérification par l'application ; validés
  dans leur ensemble le même jour. Les propositions de F04.2 sont arbitrées ;
  restent ses questions ouvertes.
- **Aperçu des scènes voisines pendant l'écriture :** décidé le 2 octobre
  2026 en
  [F04.3](docs/specifications.md#f043--aperçu-des-scènes-voisines-pendant-lécriture).
- **Encouragements de l'enseignant** (trois catégories, classement
  optionnel) : décidés le 2 octobre 2026 pour la première livraison en
  [F07.5](docs/specifications.md#f075--encouragements-de-lenseignant) ; leur
  parcours est arbitré le 13 octobre 2026, à l'entretien de l'étape 4
  (plus bas, « Plan de réalisation »). Leurs écrans, absents de la
  maquette, se dessinent à la construction.
- **Suivi du travail et navigation de l'adulte :** besoins et deux
  sélections par élève confirmés en
  [F06.5](docs/specifications.md#f065--suivi-du-travail-et-accès-aux-scènes).
  Après une critique d'ergonomie (22/40 pour chacune des deux lectures), le
  porteur décide le 4 octobre 2026 : un suivi par projet, le suivi de tous
  les projets étant retiré ; une barre du haut globale qui porte le nom du
  dernier projet ouvert, et l'arrivée dans ce projet à son dernier onglet ;
  de grandes cartes dans « Mes projets », avec le pourcentage des scènes
  prêtes ; un retour au Suivi depuis la scène ; le rappel des élèves sans
  chapitre, en lien et non en filtre, sans l'état des accès ni décompte des
  scènes sans consigne ; « Texte vide » affiché pour une scène
  sans texte, sans changer les états de F07, et depuis le même jour partout
  où l'état se lit (page de scène, chapitre, graphe). Une deuxième critique, après
  la reprise de la maquette, donne 28/40 et 25/40 ; le porteur décide alors
  qu'un écran d'aide s'affiche à l'ouverture du Suivi, comme à une étape du
  Livre, avec « Ne plus afficher » et un bouton « Aide », et écarte
  l'ancienneté des remises et le tri par la plus ancienne. Une troisième
  critique, qu'il demande ensuite, donne 29/40 et 28/40 ; il décide que
  « Voir », sur la carte du projet, n'ouvre pas l'écran d'aide.
  Le suivi en mode personnel et ce que liste « Mon travail » sont décidés le
  13 octobre 2026, à l'entretien de l'étape 4. Restent ouvertes les
  propositions de la maquette listées en F06.5.
- **Fiches de rédaction :** le 4 octobre 2026, une feuille compacte qui
  liste les scènes choisies remplace une feuille par scène ; l'élève écrit
  sur son cahier. Un réglage fait une feuille par chapitre ou par élève, un
  autre les imprime à la suite, à découper ; une scène sans consigne n'y
  figure pas ; un élève choisi n'imprime que sa feuille. Après la troisième
  critique du Suivi : en « par élève », on tire les scènes déjà prises, ou
  toutes, celles sans élève étant alors réparties à parts égales entre les
  élèves du chapitre ; ce partage ne devient une prise en charge qu'à
  l'impression, après un message de demande
  ([F07.4](docs/specifications.md#f074--fiches-de-rédaction-pour-le-travail-sur-papier),
  [F06.3](docs/specifications.md#f063--prise-en-charge-et-signalement-du-travail)).
  Le partage qui ne tombe pas juste, l'élève de plusieurs chapitres, le
  partage à défaire et un plafond de scènes par élève sont décidés le
  13 octobre 2026, à l'entretien de l'étape 4.
- **État de la scène et page de scène :** après une critique d'ergonomie
  de la page de scène ouverte par l'enseignant (23/40 pour chacune des deux
  lectures), le porteur décide le 4 octobre 2026 : l'enseignant met la scène
  dans l'état qu'il veut, depuis n'importe quel état, « À valider » compris
  sans remise
  ([F07.1](docs/specifications.md#f071--du-travail-préparatoire-au-travail-élève-validé)) ;
  la remarque de reprise est facultative (F07.3) ; « Validé » et « Prête »
  sont les seuls noms des deux jalons, « Prête » se retire, et le geste est
  le choix de l'état, le même dans la page de scène et à côté de l'aperçu ;
  une scène sans élève a trois états, « En cours », « Validé » et « Prête »
  ([F11.1](docs/specifications.md#f111--distinguer-travail-élève-terminé-et-scène-prête-pour-le-livre)) ;
  l'enseignant peut s'attribuer une scène, qu'un élève ne peut alors ni
  écrire ni reprendre
  ([F06.3](docs/specifications.md#f063--prise-en-charge-et-signalement-du-travail)).
  La récupération d'un conflit de sauvegarde est décidée en entretien et
  validée dans son ensemble le 7 octobre 2026 : texte gardé à part dans un onglet de la page de scène,
  « Ne plus garder ce texte » ou « Mettre ce texte dans la scène », seul
  l'élève concerné arrêté sur cette scène jusqu'à ce geste, ligne de rappel
  au Suivi
  ([F08.1](docs/specifications.md#f081--écritures-concurrentes)). Ses
  écrans sont dessinés le même jour dans la maquette de synthèse, en
  dispositions proposées, sans retour du porteur ; deux règles sont
  tranchées avant le dessin : un texte sorti de la scène par un échange
  s'appelle toujours « Ancien texte de la scène » et n'arrête personne, et
  l'élève arrêté ne peut ni prendre ni rendre la scène ; voir
  [Conflit de sauvegarde : écrans de F08.1](docs/design.md#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026).
  Captures 315 à 337.
  Décidés le 13 octobre 2026, à l'entretien de l'étape 4 : le mode
  personnel a deux états, sans « Validé » ; la scène que l'enseignant
  s'attribue porte « Vous » au Suivi et se retrouve par « Moi ». Le rappel avant « prête », affiché sur place, et le maintien
  de l'état d'une scène déjà remise que l'enseignant s'attribue sont
  confirmés le même jour.
- **Côté élève :** après une critique d'ergonomie de ce que fait un élève
  seul devant l'ordinateur (22/40 pour la lecture informée, 21/40 pour une
  lecture indépendante), le porteur décide le 5 octobre 2026 : l'élève
  retire son propre signalement tant que la scène s'écrit, et une reprise
  s'annule
  ([F06.3](docs/specifications.md#f063--prise-en-charge-et-signalement-du-travail)) ;
  la modification après validation se demande à l'oral en première
  livraison, sans demande dans l'application
  ([F07.2](docs/specifications.md#f072--propositions-et-changements-protégés)) ;
  un conflit de sauvegarde arrête l'écriture de l'élève, un simple échec le
  laisse continuer, et l'écran dit quoi faire
  ([F08.1](docs/specifications.md#f081--écritures-concurrentes)). Le retour
  de l'enseignant mis en avant à la première ouverture d'une scène à
  reprendre, idée du porteur, est à l'essai
  ([F07.3](docs/specifications.md#f073--retours-de-révision)). Il confirme
  ensuite, le même jour : l'oral aussi pour les demandes d'ajout ou de
  suppression de scène (F07.2) ; pour un élève, le lieu sans la référence à
  côté d'une phrase de choix
  ([F05.2](docs/specifications.md#f052--créer-et-modifier-un-choix-dans-la-scène)) ;
  pas de remise d'un texte vide
  ([F07.1](docs/specifications.md#f071--du-travail-préparatoire-au-travail-élève-validé)).
  Reste à entendre auprès d'élèves : « remettre » ou « donner ».
- **Organisation du récit côté adulte :** après une critique d'ergonomie de
  « Parties et chapitres », de la page d'un chapitre et de son graphe
  (23/40 pour la lecture informée, 22/40 pour une lecture indépendante), le
  porteur décide le 6 octobre 2026 : la carte ouvre le chapitre, et un menu
  à trois points porte ses commandes, sur la carte comme dans la page ; le
  chapitre est le plan et le Suivi le travail, si bien que les filtres et la
  sélection de scènes quittent la page du chapitre ; « Supprimer » et
  « Corbeille du projet » nomment le retrait récupérable ; « Monter » et
  « Descendre » règlent l'ordre dans le chapitre, jusqu'au 10 octobre, où le
  glisser-déposer les remplace ; le déplacement entre
  chapitres est différé ; « À compléter » informe par des liens, sans
  filtre ni décompte des consignes ; la vue Graphe s'appelle « Chemins » à
  l'écran, et un choix s'y suit d'un chapitre à l'autre ; un écran d'aide
  s'affiche à l'ouverture
  ([F03.1](docs/specifications.md#f031--histoire-parties-chapitres-et-scènes)).
  Départ et fin se posent dans le menu de la scène
  ([F03.2](docs/specifications.md#f032--départ-du-récit-à-choix-et-fins-explicites)) ;
  un chapitre s'exclut du livre depuis son menu
  ([F11.2](docs/specifications.md#f112--pdf-de-travail-et-pdf-définitif)) ;
  le visuel par défaut évite de se répéter dans une partie
  ([F10.1](docs/specifications.md#f101--images-de-repérage-du-projet)).
  Il confirme ensuite, le même jour, les précisions de la reprise :
  suppression sans confirmation d'un élément sans texte, corbeille sans
  durée limite, seul chapitre d'une partie non supprimable, menu de la
  partie, chapitre que l'enseignant écrit seul, décompte « hors du livre ».
  Après une seconde lecture indépendante (25/40), il confirme : une scène
  nommée par sa référence suivie de son titre dans les dialogues et les
  messages, la liaison cachée montrée sur la carte et dans les chemins,
  « Ouvrir » sur la carte de scène, les scènes validées et prêtes comptées
  séparément, et une recherche des scènes de tout le livre depuis
  « Parties et chapitres ». Le bouton à trois points de la carte, essayé
  au pied de la carte, reste sur l'image.
  Restent ouverts : les scènes communes à plusieurs chapitres, pour
  lesquelles un chapitre ordinaire est recommandé sans retour du porteur ;
  la page du chapitre en mode personnel.
- **Entrée de l'enseignant — classes et création d'un projet :** entretien
  court du 6 octobre 2026, sur ce que les règles ne disaient pas encore. Le
  porteur décide : un projet se crée en trois questions (« Qui écrit ? »,
  « Quel récit ? », le titre et la classe, facultative), les deux premiers
  choix étant annoncés comme définitifs, et s'ouvre sur sa Préparation ; une
  personne sans projet ni classe commence par le projet
  ([F01](docs/specifications.md#f01--projet-et-responsabilité-de-ladulte)) ;
  une classe est un nom et une année, « en cours » jusqu'au geste « Terminer
  l'année », qui ferme l'accès de classe sans rien supprimer et se défait,
  jamais d'office ; un élève a un prénom et un nom facultatif, l'initiale ne
  s'ajoutant que pour deux mêmes prénoms dans la classe ; « Retirer de la
  classe » met fin à l'inscription, garde les textes et rend les scènes non
  finies
  ([F01.1](docs/specifications.md#f011--classes-années-et-éventuel-espace-école)) ;
  l'identifiant et le mot de passe de la classe sont proposés, relus et
  remplacés par l'enseignant, avec une affiche de la classe et des
  étiquettes d'élèves à découper
  ([F06.4](docs/specifications.md#f064--classe-de-référence-et-postes-partagés)).
  Il confirme le 7 octobre les précisions d'abord proposées : la scène « À
  valider » d'un élève retiré reste à valider à son prénom, sa scène « À
  reprendre » redevient « En cours » ; une classe passée se consulte sans se
  modifier ; la classe d'un projet se change tant qu'aucun chapitre n'est
  attribué ; le titre est demandé à la création ; les codes et le mot de
  passe sont masqués à l'ouverture ; les horaires sont des jours cochés et
  une plage, d'autres pouvant s'ajouter ; les chiffres que lit l'élève ont
  un zéro sans barre. Le 8 octobre, il décide ce qui restait à régler
  avant de construire les accès : attente après cinq codes faux, classe
  fermée sur le poste pendant la nuit, élève déconnecté après deux heures
  sans activité, postes fermés après enregistrement quand le mot de passe
  change, qu'une année se termine ou qu'un élève est retiré, horaires à
  l'heure de Paris, forme de l'identifiant et du mot de passe (F06.4).
  Reste ouvert : le classement des projets d'une année sur l'autre ; la
  suppression définitive d'une classe passée est réglée en F14 le
  20 octobre 2026.
- **Idée notée, non décidée :** une relecture des coquilles du livre par
  l'IA, en
  [F13.1](docs/specifications.md#f131--aide-de-lenseignant-à-la-correction-et-à-la-réécriture).

### Maquette de synthèse

Deux propositions visuelles indépendantes ont été comparées puis réunies le
30 septembre 2026, selon le plan approuvé par le porteur. Les écrans
proposés et les retours du porteur sont décrits dans le
[design](docs/design.md) :

- **Deux premiers parcours :** déclinaison autorisée par le porteur et
  réalisée.
- **Livre :** écrans ajoutés le 30 septembre, avec un retour favorable
  d'ensemble le 1er octobre, puis repris les 3 et 4 octobre
  pour les règles de composition et le parcours guidé ; état actuel dans
  [Destination Livre et lecture d'essai](docs/design.md#destination-livre-et-lecture-dessai).
  Le porteur valide le 3 octobre l'écran de la scène ouverte à côté de
  l'aperçu ; il donne un retour favorable d'ensemble au livre en étapes le
  3 octobre, puis à sa reprise en deux volets le 4, sans validation
  exhaustive de leurs détails. Les choix à confirmer y sont listés.
- **Partage et lecteur en ligne :** écrans du 1er octobre, avec un retour
  favorable du porteur ; présentation du lecteur arbitrée en F12.1 ; onglet
  Partage simplifié le 4 octobre sans changer F12.1 ; voir
  [Partage et lecteur en ligne](docs/design.md#partage-et-lecteur-en-ligne).
- **Choix dans la scène :** écrans du 2 octobre (saisie et réglages d'un
  choix dans la copie, lien caché, blocs protégés), avec un retour
  favorable d'ensemble le même jour, sans validation exhaustive ; voir
  [Choix dans la scène](docs/design.md#choix-dans-la-scène-et-blocs-protégés).
- **Objets, feuille d'aventure, actions de jeu et dé, scènes voisines :**
  écrans du 2 octobre, sans retour du porteur à ce stade ; voir
  [Objets, feuille d'aventure, actions de jeu et dé](docs/design.md#objets-feuille-daventure-actions-de-jeu-et-dé).
- **Suivi, barre du haut, « Mes projets » et fiches de rédaction :** repris
  le 4 octobre selon les décisions de F06.5 et F07.4, puis ajustés le même
  jour après une deuxième critique (28/40 et 25/40, contre 22 et 22), puis
  retouchés après une troisième (29/40 et 28/40), avec la répartition des
  scènes sans élève sur la page des fiches, dont le porteur confirme les
  précisions et le signe du bouton « Aide » ; les tampons d'état y servent
  de filtres, à l'essai ; sans retour du porteur sur le reste ; voir
  [Suivi repris après critique](docs/design.md#suivi-repris-après-critique-4-octobre-2026).
  Les captures des autres écrans adultes gardent l'ancienne barre du haut.
  Suite : un essai par une personne qui découvre l'outil, sans quatrième
  critique.

- **Page de scène de l'adulte :** reprise le 4 octobre après sa critique
  (23/40 et 23/40, non mesurée de nouveau) selon les décisions de F07.1,
  F11.1 et F06.3 : tampon d'état à menu, « qui s'en occupe » et menu à trois
  points dans l'en-tête, un seul retour, fiche de décision réduite à l'étape suivante,
  onglets « Texte de la scène » et « Remis le… », incidents dits au-dessus
  de la copie, texte avant les fiches en 390 px, scène suivante à valider
  proposée après une décision, « Texte vide » partout où l'état se lit ; la scène à côté de
  l'aperçu, validée le 3 octobre, reçoit le même tampon. Le porteur confirme
  six choix de la reprise, sans retour sur le reste ; voir
  [Page de scène reprise après critique](docs/design.md#page-de-scène-reprise-après-critique-4-octobre-2026).
  Les autres captures de la page de scène gardent l'ancien en-tête. Suite :
  un essai par une personne qui découvre l'outil, sans seconde critique.

- **Côté élève :** repris le 5 octobre après sa critique (22/40 et 21/40,
  non mesurée de nouveau) : pied de la copie collé au bas de l'écran, avec
  l'enregistrement, la remise et les incidents ; mots de l'élève (« remettre »
  en verbe seulement, « reprendre » réservé à la correction, « s'occuper de »
  pour prendre une scène) ; scène d'un autre intitulée à son nom, bouton de
  prise discret, note avec « Annuler », « Je ne m'en occupe plus » ; phrase
  à la place de « Demander un changement » ; « Remettre » inactif sur un
  texte vide ; lieu sans référence à côté d'une phrase de choix ; retour de l'enseignante seul à
  la première ouverture, à l'essai ; « Mon travail » rangé par urgence, avec
  un seul bouton plein, fermé hors des horaires ; connexion sans grille qui
  bouge, code refusé, confirmation de « Quitter la classe ». Sans retour du
  porteur à ce stade ; voir
  [Côté élève repris après critique](docs/design.md#côté-élève-repris-après-critique-5-octobre-2026).
  Les captures antérieures du côté élève gardent l'ancien pied et les
  anciens mots. Suite : montrer la maquette à deux ou trois élèves, sans
  seconde critique.

- **Organisation du récit côté adulte :** reprise le 6 octobre après sa
  critique (23/40 et 22/40, non mesurée de nouveau) selon les décisions de
  F03.1 et F03.2 : carte de chapitre entièrement cliquable qui dit le nombre
  de scènes validées, menu à trois points du chapitre, de la partie et de la
  scène, phrase « À compléter », écran d'aide, panneaux de réglages et
  d'attribution, dialogue de suppression et corbeille, page du chapitre sur
  une ligne d'outils, « qui s'en occupe » changé sur la carte, vue
  « Chemins » avec le départ, les fins et « sans suite » en mots, choix
  suivi d'un chapitre à l'autre, encart collé en bas sur téléphone (dans
  l'application, cette vue est refaite le 12 octobre 2026 : voir le
  [design](docs/design.md#vue--chemins--reprise-12-octobre-2026)) ;
  « 10 ordinateurs » retiré de l'en-tête du projet. Le porteur accepte les
  mots et signes recommandés, confirme les précisions de la reprise et fait
  réduire le bouton à trois points des cartes, qui ont désormais toutes la
  même hauteur ; le reste de la forme des écrans est sans retour ; voir
  [Organisation du récit reprise après critique](docs/design.md#organisation-du-récit-reprise-après-critique-6-octobre-2026).
  Une seconde passe, par une lecture indépendante de 49 captures, donne
  25/40 le même jour. Le porteur fait alors réparer le menu du bandeau,
  coupé, écrire « Ouvrir » sur la carte de scène, nommer une scène par sa
  référence et son titre dans les dialogues, montrer la liaison cachée dans
  les chemins, ajouter un champ qui cherche les scènes de tout le livre, et
  accepte « 1 validée · 1 prête » et « Pas encore prise ». Le bouton à
  trois points de la carte, essayé au pied de la carte, revient sur
  l'image à sa demande, avec le même signe. Les anciennes captures de ces pages
  ne sont pas refaites. Suite : un essai par une personne qui découvre
  l'outil, sans troisième lecture.

- **Passe de cohérence sur toute la maquette :** le 6 octobre, un relevé de
  ce qui change d'un écran à l'autre (mots, gestes, signes, parcours
  rejoués) explique la cohérence restée à 2 sur 4 dans les critiques. Le
  porteur accepte trois recommandations : la règle « une couleur, un rôle »
  est réécrite plutôt que la maquette repeinte ; « remarque » désigne le
  retour de l'enseignant des deux côtés, « retour » restant le geste de
  revenir (F07.3) ; l'alignement est fait avant l'essai. Repris le même
  jour : sélection en pilule graphite (onglet blanc depuis le 11 novembre
  2026), un seul bouton plein par écran et
  jamais sur ce qui supprime, retours en « Retour à… » (dont « Retour à Mon
  travail » et « Retour à la lecture d'essai »), bulles nommées par une
  question, une vingtaine de mots alignés. Le porteur confirme ensuite cinq
  recommandations : le fil de la page du chapitre garde sa flèche ;
  « Supprimer » pour ce qui efface, « Retirer » pour ce qui se remet d'un
  geste ; « Écrire » pour l'élève devant un texte vide ; « À régler » à la
  place de « Signalement » ; le « i » réservé aux bulles. Faute de
  personne disponible pour l'essai, les signes sont repris le même jour :
  une icône, un sens (demi-tour, sablier, chemins, PDF), onze phrases
  d'aide sans « i », et la scène rouverte à côté de l'aperçu au retour de
  sa page ; le tampon « Texte vide » porte un cercle en pointillé, et le
  « i » des bulles est en bleu canard ; voir
  [Passe de cohérence](docs/design.md#passe-de-cohérence-6-octobre-2026).

- **Mes classes et Nouveau projet :** maquettés le 6 octobre dans des
  fichiers neufs (`assets/classes.js`, `assets/classes.css`) : aide à
  l'ouverture, liste des classes et années passées, une classe (élèves sur
  deux colonnes, fiche d'un élève pour le code oublié, informations de la
  classe, horaires, projets, fin d'année), inscription en trois étapes avec
  ce qui est « à régler avant d'inscrire », étiquettes et affiche à
  imprimer, création d'un projet en trois questions, « Mes projets » sans
  projet, projet sans classe. Une critique d'ergonomie du même jour donne
  28/40 (lecture informée) et 26/40 (lecture indépendante de 44 captures) ;
  ses points sont corrigés aussitôt, sans nouvelle mesure. Le porteur en
  confirme les règles le 7 octobre, sans retour sur la forme des écrans ;
  voir
  [Mes classes et Nouveau projet](docs/design.md#mes-classes-et-nouveau-projet-6-octobre-2026).
  Captures 271 à 314.

Suite recommandée pour le livre : un essai par une personne qui découvre
l'outil, une critique de plus n'apprenant plus rien.

### Prototypes et choix techniques

- **Prototype de l'éditeur :** autorisé et réalisé le 2 octobre 2026, comme
  essai jetable qui n'autorise pas le développement de l'application. Plate
  est retenu le même jour
  ([ADR 0002](docs/adr/0002-plate-pour-l-editeur.md)), avec l'annulation par
  scène et le bloc protégé pris comme un tout. La
  [liste de ce qu'il devait éprouver](docs/architecture.md#ce-que-le-prototype-de-léditeur-devra-éprouver),
  à laquelle s'est ajouté le paragraphe d'action de jeu, et les
  [verdicts sur ses 14 points](docs/architecture.md#résultats-du-prototype-de-léditeur-2-octobre-2026),
  avec les incertitudes restantes, sont dans l'architecture. Les essais sur
  tablettes réelles sont mis de côté par le porteur le 3 octobre 2026 et
  restent non vérifiés.
- **Prototype de la chaîne PDF :** autorisé le 2 octobre 2026, réalisé le
  3 octobre avec Paged.js et Chromium, sur un livre fabriqué pour l'essai.
  Ses verdicts sur 15 points et ses mesures sont dans
  [l'architecture](docs/architecture.md#résultats-du-prototype-pdf-3-octobre-2026).
  Constat principal : l'aperçu et le PDF sont identiques sous Chromium, pas
  sous le moteur de Safari. Paged.js et Chromium sont retenus le même jour,
  avec un aperçu calculé côté serveur
  ([ADR 0003](docs/adr/0003-pagedjs-chromium-apercu-cote-serveur.md)), sous
  réserve d'un essai du Chromium de Linux ; Typst n'est pas essayé et rien
  n'est déployé.
- **Restent à éprouver :** le délai de l'aperçu calculé côté serveur, les
  règles que l'essai n'a pas couvertes et un premier envoi chez
  l'imprimeur.

### Plan de réalisation

Entretien des 7 et 8 octobre 2026 ; le [plan](docs/plan.md) est validé dans
son ensemble par le porteur le 8 octobre, sans que ses questions « à régler
avant de commencer » soient tranchées.

- **Décidé par le porteur le 8 octobre :** l'IA écrit le code, sans
  calendrier ni engagement financier ; l'ordre est celui qui construit
  l'application entière le plus efficacement, chaque domaine une fois, avec
  ses variantes de mode ; les points non vérifiés sont supposés tenir et se
  lèvent dans l'application, sans nouveau prototype ; deux seuils, « ma
  classe » puis « ouverture » ; premier usage par le vrai livre de la
  classe, à choix, souhaité pour janvier 2027, la V0 servant de repli ;
  application en ligne à l'adresse de Vercel, avec Supabase pour la base,
  les comptes et les fichiers
  ([ADR 0004](docs/adr/0004-vercel-et-supabase.md)), en offre gratuite
  jusqu'à l'ouverture, le porteur sauvegardant lui-même la base ; codes et
  mot de passe de classe chiffrés par l'application et essais limités
  (F06.4).
- **Validé :** neuf étapes — s'installer, préparer et organiser, écrire et
  relier, faire travailler la classe, lire à l'essai, composer et imprimer,
  partager, aides IA, ouverture —, avec pour chacune son périmètre par
  identifiant, ses vérifications et ce qui est à régler avant de commencer.
- **Avant la première ligne, décidé le 8 octobre :** un dépôt Git dans
  `V1/`, le code dans `V1/app/`, la V0 restant à part ; l'application
  reprend de la maquette ses valeurs de design et ses textes, non son code ;
  les questions de l'étape 1 sont arbitrées en F06.4.
- **Nom du produit, décidé le 9 octobre 2026 :** « Il était une classe »
  ([brief](BRIEF-V1.md#2-publics-et-fonctionnement-envisagé)). Aucune adresse
  n'est réservée, la marque n'est pas vérifiée et le nom anglais n'est pas
  décidé ; l'application affiche ce nom depuis le 9 octobre 2026, la maquette
  affiche encore « You Are a Hero ».
  L'état des adresses et une recommandation pour les pages publiques, non
  décidée, sont à
  [l'étape 9 du plan](docs/plan.md#étape-9--ouverture-à-dautres-enseignants).
- **Logo, décidé le 21 octobre 2026 :** le dragon-livre, en bleu canard,
  symbole commun aux noms français et anglais
  ([logo](identite/logo/README.md)). L'application l'affiche depuis le
  22 octobre 2026 (barre du haut, écrans d'entrée, icônes d'onglet et
  d'écran d'accueil), en ligne jusqu'à `40b2e66` ; la maquette non.
- **Fantaisie et mascotte, décidées le 22 octobre 2026** après une critique
  du site jugé « un peu triste » : la fantaisie va à l'espace élève et aux
  seuils de l'adulte, ses écrans de travail restant sobres ; le dragon
  devient la mascotte (F11.6 révisé), avec une souris pour seule acolyte ;
  son caractère est fixé (premier lecteur de la classe, gentil, pataud,
  jamais bête) ; l'espace élève quitte le gris
  du bureau (papier chaud, titres en Vollkorn) ; la mascotte est illustrée
  dans le style des visuels, remplace le chat de l'entrée et ne bouge qu'à
  son arrivée. Images de référence du duo retenues le même jour
  (`identite/mascotte/`). Restent à décider les moments, dans un plan des
  pages générales (accueil, aide…) à venir, et un nom ; rien n'est construit
  ([design](docs/design.md#fantaisie-et-mascotte-22-octobre-2026)).
- **Visite en vidéo de l'accueil, faite les 23 et 24 octobre 2026 :**
  1 min 33 en animation sur les vrais écrans, numérotée comme un livre-jeu
  (passages 1 à 5), voix de synthèse (Clément, ElevenLabs, choisie par le
  porteur ; une version anglaise suivra), musique, bruitages, dragon et souris
  en marionnettes ; durée « une minute trente environ » (F14). Branchée sur
  « Le tour en vidéo » en local (commit `d9a61a4`, non poussé) ; sources et
  outils dans [`video/`](video/visite/), méthode dans le skill
  `video-du-site` (`.claude/skills/`).
- **Histoires de la V0 en exemple, le 22 octobre 2026 :** à la demande du
  porteur, « Le labyrinthe oublié » et « Électro Nick » (« Alerte : Robots
  Rebelles » dans la V0) sont importés de Sanity, en lecture seule, comme
  projets personnels de son compte, la classe nommée sans prénoms
  (`npm run histoire:v0`, [`app/README.md`](app/README.md)) ; en base
  locale seulement, il les essaie avant la mise en ligne, qu'il demandera.
  Le Labyrinthe garde les numéros de son livre imprimé ; Électro Nick, qui
  ne les avait pas gardés, est numéroté par la V1, ses huit numéros fixés
  tenus, et trois trous de la V0 comblés (deux énigmes en liaisons
  cachées, un renvoi, une suite). Sorti de ces livres et décidé par lui le
  même jour : choix, action et fin séparables de leur texte
  ([F11.2](docs/specifications.md#f112--pdf-de-travail-et-pdf-définitif)), le
  modèle de « Réordonner » simulant les coupures bloc par bloc (F11.5),
  les images pleine largeur importées à 80 %, et « Lire à l'essai » dans
  l'en-tête du projet (F09.1). En ligne jusqu'à `e2193e6`, poussé le même
  jour à sa demande, sans le travail de l'accueil d'une autre conversation ;
  l'import dans la vraie base est lancé par lui. Next.js 16.4.0, en ligne,
  porte deux failles critiques (GHSA-2464-fhr4-w9xw, GHSA-p3m5-59mp-jv5r) :
  la 16.4.2 est installée et vérifiée en local (construction, tests
  unitaires, du livre et de la base), non poussée ; le commit `3ab86ce`
  de la branche `maj-next`, posé sur ce qui est en ligne, se pousse seul
  (`git push origin maj-next:main`, puis fusionner `origin/main` dans
  `main`), sinon elle part avec le prochain envoi de `main` ; partie en
  ligne le 23 octobre 2026 avec `bb4261b`.
- **Accueil en livre-jeu, 22 et 23 octobre 2026 :** refait de zéro, chaque
  passage révisé avec le porteur (1, 12, 27, 33, 40, 52), décisions dans le
  [design](docs/design.md#accueil-en-livre-jeu-22-octobre-2026) ; les livres
  de l'accueil se choisissent dans l'administration, avec leur face avant
  ([F14-AC40](docs/specifications.md#f14--ouverture-offre-et-exploitation),
  migration `livres_de_l_accueil`) ; le dragon-livre ramène à l'accueil
  depuis le lecteur par lien (F14-AC34) ; pied des pages publiques refait.
  En ligne le 23 octobre : vraie base sauvegardée, migration appliquée (ne
  plus la modifier), code poussé par lui jusqu'à `bb4261b`, Next.js 16.4.2
  compris, puis ses retouches (premier écran, tablette, dépôt des
  couvertures réduit dans le navigateur) jusqu'à `2c9ffe5`. Critique
  finale faite et close le 23 octobre (27/40 et 29/40 ; le 12 en six
  captures, « vous guide et vous aide », « 20 € par livre », « Créer un
  compte » dans l'en-tête, aperçu de partage), en ligne jusqu'à `5857338`.
  Restent : retirer `LIVRES_DE_L_ACCUEIL` chez Vercel. Le dépôt des
  couvertures dans l'administration est retiré le 27 octobre 2026 (F11-AC117) :
  la couverture est celle du livre, et `npm run couvertures:accueil` convertit
  les faces avant déjà déposées.
- **Mots-clés et pages publiques, 28 octobre 2026 :** volumes relevés par le
  porteur dans l'outil de planification de Google Ads (France ; Canada,
  Belgique et Suisse à part) ; « livre dont vous êtes le héros » en tête,
  « livre-jeu » en second, « histoire interactive » en appui, un mot-clé
  principal par page ([F14](docs/specifications.md#f14--ouverture-offre-et-exploitation),
  « Mots-clés et pages »). Accueil, bibliothèque, « Aide », `llms.txt` repris,
  en ligne le 28 octobre 2026 jusqu'à `21ccd90`. Guide « Comment écrire un
  livre dont vous êtes le héros » : entretien partie par partie validé le
  30 octobre 2026, texte en premier jet sous chaque partie, une seule page
  avec sommaire, six encarts de l'outil
  ([document](docs/guide-ecrire-un-livre-dont-vous-etes-le-heros.md)) ;
  maquette A2 validée le même jour ([design](docs/design.md#guide--écrire-un-livre-dont-vous-êtes-le-héros---maquettes-30-octobre-2026)),
  page construite en local le même jour (F14-AC52, AC53), non poussée ;
  retouches du texte en cours ; la page ne sera terminée qu'une fois traitée
  la place de l'IA dans le projet, peut-être en partie à part
  ([document](docs/guide-ecrire-un-livre-dont-vous-etes-le-heros.md#reste-à-traiter-avant-publication)). À
  venir : la page pédagogique. Skills ajoutés : `content-strategy`, `site-architecture`,
  `copywriting`, `link-building`.
- **Pages publiques pour les deux sortes de récit, 23 novembre 2026 :**
  le porteur juge que le site s'enferme dans le livre-jeu en classe. Volumes
  relevés par lui le même jour (France, Canada, Belgique et Suisse,
  États-Unis, Angleterre) : le roman en classe ne se cherche pas plus que le
  livre-jeu, « book creator » pesant plus que tout le reste. Organisation
  validée dans son ensemble par lui le même jour (« Je valide ») ; les
  textes de l'accueil et de l'« Aide » sont posés en local le même jour
  (F14-AC72 à AC75, [plan](docs/plan.md), « Pages publiques pour les deux
  sortes de récit »), repris le 24 novembre sur son premier retour (texte du
  premier écran et titre d'onglet raccourcis, phrase du passage 52 corrigée) ;
  le reste attend son instruction :
  accueil autour de « écrire un livre avec sa classe », le livre dont vous
  êtes le héros nommé en premier, six retouches ; une histoire classique
  d'exemple, « Le hérisson qui voulait voir la mer » (CP-CE1, dix-huit
  scènes), écrite le 25 novembre 2026, avec les images du porteur, chargée
  dans la vraie base, publiée par lui dans la bibliothèque et posée en
  seconde place du passage 27 le même jour, code en ligne jusqu'à `9f20fcd`
  (passage 27 corrigé, « Lire un exemple » dans l'« Aide », F14-AC78)
  ([F14](docs/specifications.md#f14-histoire-d-exemple), F14-AC77) ; guide gardé sur le livre-jeu avec une partie « Et pour une
  histoire classique ? », posée en local le 24 novembre 2026 (partie 15,
  tirée de son histoire classique en CP-CE1) ; auteur seul en dernier, au pied du site
  ([F14](docs/specifications.md#f14-deux-recits)), page posée en local le
  24 novembre 2026 à `/creer-un-livre-dont-vous-etes-le-heros`, limitée au
  livre-jeu, liée du pied (« Commencer ») et de l'« Aide » seulement
  ([F14](docs/specifications.md#f14-auteur-seul), F14-AC76). « Recueil » écarté par
  lui. Vidéo de visite : une seule, sans badge ; ses trois phrases et son
  carton de fin retouchés en local le 24 novembre 2026 (version 24, 1 min 28,
  prises du porteur ; ouverture qui nomme les deux sortes de récit). Le récit classique se dit « histoire classique » (« écrire une
  histoire » pèse 100 à 1 000 par mois).
- **Étape 2, entretien du 10 octobre 2026,** validé dans son ensemble par
  le porteur le même jour : le glisser-déposer change l'ordre des parties,
  des chapitres et des scènes, et pose un chapitre dans une autre partie,
  « Monter » et « Descendre » étant retirés ; « Restaurer » rend l'élément à
  sa place, avec ses liens et ses élèves, et tout passe par la corbeille
  ([F03.1](docs/specifications.md#f031--histoire-parties-chapitres-et-scènes)) ;
  la scène de départ se supprime, le livre le dit, et un sélecteur
  « Choisir le départ du livre » s'ouvre depuis « À compléter »
  ([F03.2](docs/specifications.md#f032--départ-du-récit-à-choix-et-fins-explicites)) ;
  le profil « écriture et organisation » crée, titre, ordonne et supprime
  une scène qu'il a créée, et la scène « contenant du travail » est définie
  ([F06.1](docs/specifications.md#f061--attribution-des-chapitres-et-profils-de-participation)) ;
  la page du chapitre est la même pour tous, sans filtres en mode personnel
  (F03.1) ; le guidage de la préparation part des textes de la maquette,
  sans atelier projeté en mode personnel ni aide IA à l'écran avant
  l'étape 8
  ([F02](docs/specifications.md#f02--préparer-le-récit-et-les-décisions-communes)) ;
  l'image se choisit sur la carte du projet à sa création, sous le titre
  d'un chapitre ou d'une partie ajoutés, par un seul sélecteur « Choisir une
  image »
  ([F10.1](docs/specifications.md#f101--images-de-repérage-du-projet)).
  Écrans arrêtés et textes du guidage :
  [design](docs/design.md#étape-2--écrans-arrêtés-avant-de-construire-10-octobre-2026).
- **Étape 3, entretien du 10 octobre 2026,** validé dans son ensemble par
  le porteur le même jour : le texte s'enregistre deux secondes après la
  frappe et quinze au plus, avant toute sortie par l'application, et à la
  fermeture de la page sans garantie ; un enregistrement refusé, quel qu'en
  soit le motif, est gardé à part sur la scène ; des versions précédentes,
  une par personne et par jour, se relisent et se remettent dans la scène
  par l'adulte seul
  ([F08.2](docs/specifications.md#f082--enregistrement-automatique-et-versions-précédentes)) ;
  « Fixer son numéro… » dans le menu de la scène, le numéro restant fixé
  quand un lien caché est retiré
  ([F11.5](docs/specifications.md#f115--ordre-imprimé-et-numérotation-du-récit-à-choix)) ;
  la note de l'enseignant, dont l'élève ne reçoit rien, les trois
  comportements laissés par le prototype, et le glisser-déposer des blocs
  de la copie, demandé par le porteur, à la place de « Monter » et
  « Descendre »
  ([F05.2](docs/specifications.md#f052--créer-et-modifier-un-choix-dans-la-scène)) ;
  la recherche de l'élève, bornée à ce qu'il peut lire
  ([F05](docs/specifications.md#f05--retrouver-les-scènes-et-relier-les-choix)) ;
  une mise en forme désactivée qui ne nettoie rien, et les collages
  complexes ramenés à des paragraphes
  ([F04.1](docs/specifications.md#f041--mise-en-forme-légère-pour-les-élèves)) ;
  dans les scènes voisines, le lien caché hors périmètre absent et la
  lecture ouverte qui montre les extraits
  ([F04.3](docs/specifications.md#f043--aperçu-des-scènes-voisines-pendant-lécriture)) ;
  `/image`, l'image en bloc protégée pour les élèves, une légende
  facultative demandée par le porteur, JPEG, PNG et WebP avec leur
  transparence
  ([F10](docs/specifications.md#f10--illustrations)).
- **Étape 4, entretien du 13 octobre 2026,** validé dans son ensemble par
  le porteur le même jour : un projet personnel a son onglet Suivi, le même
  écran sans ce qui concerne les élèves, où mènent les « scènes à finir »
  du Livre ; « Mon travail » ne liste que les scènes dont l'élève s'occupe,
  par urgence, avec une ligne vers les scènes encore à prendre, qui se
  prennent dans le chapitre
  ([F06.5](docs/specifications.md#f065--suivi-du-travail-et-accès-aux-scènes)) ;
  deux états en mode personnel, sans « Validé »
  ([F11.1](docs/specifications.md#f111--distinguer-travail-élève-terminé-et-scène-prête-pour-le-livre)) ;
  la scène de l'enseignant porte « Vous », se retrouve par « Moi » dans le
  filtre Élève et ne figure sur aucune fiche
  ([F06.3](docs/specifications.md#f063--prise-en-charge-et-signalement-du-travail)) ;
  pas de fiches en mode personnel ; à égalité, le partage sert l'élève à
  qui il reste le moins à écrire, puis celui qui a le plus de scènes
  validées, choix du porteur ; on compte les scènes d'un élève dans tout le
  projet ; le partage est fait à la confirmation et s'annule sur place ; un
  plafond « Au plus n scènes à écrire par élève », demandé par le porteur,
  avec le signalement des élèves en dessous et leur complément un à un
  ([F07.4](docs/specifications.md#f074--fiches-de-rédaction-pour-le-travail-sur-papier)) ;
  les encouragements se donnent d'un clic sur la page de la scène, un par
  catégorie, à tout moment, à l'élève qui s'en occupe et qui les garde ;
  l'élève ne voit que les siens, ses camarades rien ; le classement montre
  les trois premiers par catégorie, aux élèves avec leur propre total si
  l'enseignant l'allume, et en entier à l'enseignant seul ; ils restent
  dans leur projet
  ([F07.5](docs/specifications.md#f075--encouragements-de-lenseignant)).
- **Restent à décider :** les questions ouvertes de chaque section ; pour
  F14, le médiateur (reporté par le porteur le 23 octobre 2026, la vente
  étant ouverte le même jour sans lui) et la relecture juridique (l'entité
  qui facture est réglée le 21 octobre 2026 : la micro-entreprise de Yohann
  Coussot). Le développement
  demande une instruction que le plan ne donne pas.

## Documents actifs

| Document | Rôle et contenu de référence |
| --- | --- |
| [Brief](BRIEF-V1.md) | Synthèse du produit, modes, F01–F16, orientations techniques et périmètre. |
| [Spécifications fonctionnelles](docs/specifications.md) | Règles, permissions, parcours, critères d'acceptation ; décisions distinguées des propositions et questions ouvertes. |
| [Vocabulaire métier](CONTEXT.md) | Définitions canoniques, notamment histoire → partie → chapitre → scène, corbeille du projet, chemins et « à regarder », langues de l'outil, de l'adulte, du livre et de la classe, classe et année terminée, inscription, retrait de la classe, accès de classe, affiche de la classe, étiquette de l'élève, attribution, prise en charge, état de la scène, copie de récupération, version précédente, répartition des scènes sans élève, renvoi et phrase de choix, fiche de rédaction, note de l'enseignant, objet de l'histoire, feuille d'aventure, compteur, action de jeu, liaison cachée, numéro imprimé, numéro de page, page de présentation, dé imprimé, page peu remplie, agencement, temps du livre, étape d'arrivée, tâche, scène à finir, doute sur l'ordre, avertissement accepté et aperçu du livre. |
| [Logo](identite/logo/README.md) | Dragon-livre décidé le 21 octobre 2026 : idée, trois dessins selon la taille, assemblages français et anglais, couleurs, espace libre, tailles minimales, icônes du site, fichiers SVG et PNG, script qui refait les fichiers maîtres, [présentation](identite/logo/presentation.html). |
| [Design](docs/design.md) | Carnet d'aventure illustré, système « Cahiers d'aventure » de la maquette de synthèse, images et couleurs de repérage, situations retenues, vues Scènes/Chemins, vue « Chemins » de l'application reprise le 12 octobre 2026, dispositions à éprouver et outillage de conception. |
| [Maquette de synthèse](maquettes/synthese/index.html) | Système « Cahiers d'aventure », planche d'ambiance, parties et chapitres (carte qui ouvre le chapitre, menus à trois points, « À compléter », aide à l'ouverture, réglages, attribution des élèves, suppression et corbeille), Scènes/Chemins, barre du haut globale et page « Mes projets », « Nouveau projet » en trois questions, « Mes classes » (aide à l'ouverture, classe et ses élèves, codes, informations de la classe, horaires, fin d'année, inscription en lot, étiquettes et affiche), Suivi d'un projet (rappel des élèves sans chapitre, tampons d'état en filtres et leur légende, écran d'aide à l'ouverture, sélections par élève, vue Élèves, retour depuis la scène) et fiches de rédaction en feuille par chapitre ou par élève, un élève choisi n'imprimant que la sienne, et les scènes sans élève pouvant être réparties à l'impression, préparation et atelier projeté, connexion élève (place du code réservée, code refusé, confirmation de « Quitter la classe »), Mon travail (scènes rangées par urgence, fermé hors des horaires), écriture et reprise de l'élève (pied de la copie collé au bas de l'écran, incidents dans ce pied, scène prise ou rendue avec « Annuler », retour de l'enseignante seul à la première ouverture, à l'essai) et relecture (état de la scène choisi sur son tampon, « qui s'en occupe » et menu à trois points dans l'en-tête, un seul retour, scène suivante à valider, fiche de décision réduite à l'étape suivante, incidents au-dessus de la copie), conflit de sauvegarde (texte gardé à part dans un onglet de la page de scène, « Ne plus garder ce texte » et « Mettre ce texte dans la scène », ligne de rappel du Suivi, élève arrêté sur la scène et dans « Mon travail »), choix dans la scène et blocs protégés, objets et actions de jeu dans la copie, destination Livre en parcours guidé (relire, vérifier les chemins, mettre en page, imprimer et partager ; ligne d'étapes à marques, étapes fermées, tâches sans accordéon aux deux premières étapes, aide à l'ouverture d'une étape, bulles d'information, avertissements acceptés, aperçu avec la scène ouverte à côté, scène déclarée prête ou exclue depuis son menu, image dans l'éditeur, « Mettre en page » en deux volets — réglages de texte et de pages, ordre des passages et ordre à confirmer, pages de début et de fin ; aperçu du livre entier, pages peu remplies et passages suggérés —, PDF définitif, partage), rubriques « Phrases de choix », feuille d'aventure et règles du jeu dans la préparation, Suivi filtré sur les scènes à finir, lecture d'essai, lecteur en ligne avec feuille d'aventure et dé, et lectures de l'élève. HTML local, variantes et interactions simulées sans persistance ; propositions à examiner. |
| [Architecture](docs/architecture.md) | Orientations techniques, comparaison d'hébergement et décision du 8 octobre 2026, protection des accès, vérifications restantes, liste du prototype de l'éditeur et ses résultats point par point, liste du prototype PDF, moteurs candidats, limites Vercel, résultats et mesures du prototype PDF ; vue « Chemins » refaite avec React Flow et dagre, son tracé et sa mesure. |
| [Plan de réalisation](docs/plan.md) | Validé le 8 octobre 2026 : cadre décidé par le porteur, seuils « ma classe » et « ouverture », périmètre de la première livraison par identifiant, vérifications techniques avec l'étape qui les lève, décisions de fournisseur, préalables aux prénoms d'élèves réels, neuf étapes avec leurs critères et ce qui est à régler avant chacune, sujets hors première livraison, coûts, risques, questions ouvertes et écarts entre documents. Il n'autorise ni développement ni prototype. |
| [Guide « écrire un livre dont vous êtes le héros »](docs/guide-ecrire-un-livre-dont-vous-etes-le-heros.md) | Document de travail de la page guide publique, commencé le 28 octobre 2026, entretien validé le 30 : cadrage (méthode seule, renvoi à « Ressources »), recommandations de référencement, plan en treize questions, haut et pied de page, pratique connue du porteur, matière par partie tirée de la recherche, puis l'expérience du porteur et un premier jet du texte sous chaque partie, sources et vérifications avant publication. Rien n'est construit. |
| [Documents pédagogiques à imprimer](ressources/) | Dans les autres langues, catalogues de textes dans `ressources/langues/` et une feuille de programmes par pays (F16, lot 9). Matériel de la page « Ressources », commencé le 13 novembre 2026 : un dossier par document (source HTML), `ressources/commun/` pour ce qu'ils partagent, `composer.mjs` qui écrit le PDF et sa vignette dans `app/public/ressources/`, d'où le site les sert (page « Ressources », [F14](docs/specifications.md#f14-ressources), validée et construite en local le 19 novembre 2026, rien poussé : [plan](docs/plan.md#page--ressources--f14-19-novembre-2026)). Terminés, d'après le porteur le 17 novembre 2026 : la leçon 1 « Le livre dont tu es le héros » et la leçon 2 « Les choix », chacune en version complète et à compléter ; les feuilles de recherche sur « Bouquin mène l'enquête » et « Les passeurs de brume », fiche de l'élève et corrigé, et la feuille générale pour n'importe quel livre-jeu ; la fiche « Mon chapitre », où l'élève prépare son chapitre et ses obstacles, feuille vierge, exemple rempli et feuille « Un obstacle » à imprimer en recto verso. Validé par le porteur le 17 novembre 2026 après relecture et corrections : le déroulé du projet, quatre temps et quatorze étapes avec ce qui sert à chacune, documents à venir compris. Validée et clôturée par le porteur le 17 novembre 2026 après analyse et corrections : la leçon 3 « Écrire une scène », en version complète et à compléter, trois pages chacune. Validée et clôturée par le porteur le 18 novembre 2026 après analyse et correction : la lettre aux familles, deux feuilles : au début, la lettre et le coupon d’autorisation, sur une seule page ; à la fin, le bon de précommande, en A5, deux par feuille. Validée par le porteur le 19 novembre 2026 : la fiche de l’élève « J’écris sur le site » (18 novembre 2026), propre à l’outil, captures à l’appui. Validées par le porteur le 19 novembre 2026 : quatre affiches pour la classe (18 novembre 2026), en A4. Écartée par lui le même jour : la grille d’évaluation. Validé par le porteur le 19 novembre 2026 : « Le livre-jeu et les programmes » (19 novembre 2026), les programmes de français des cycles 2 et 3 cités mot pour mot, en regard des moments du projet. Écartée par lui le 19 novembre 2026 : « Avant d'imprimer ». La fiche de référence de l’histoire devient une fonction de l’outil, composée depuis la Préparation ([F02.1](docs/specifications.md#f021--fiche-de-lhistoire-à-imprimer), 18 novembre 2026, en ligne le 19 novembre 2026 jusqu’à `e61fdc7`) : construite en local le même jour, puis révisée par lui le 19 novembre 2026 : la liste « Lieux » retirée, une description facultative de chaque partie à la place, sur la fiche dans « Les parties de l'aventure » et dans le contexte des aides de ses scènes, les règles du jeu hors de la fiche, puis toutes les parties avec leur image, et des rubriques à cocher derrière « Réglages », gardées avec le projet (migrations `description_des_parties` et `rubriques_de_la_fiche`, toutes deux en ligne ; [plan](docs/plan.md#fiche-de-lhistoire-à-imprimer-f021-18-novembre-2026)) ; le déroulé du projet la donne comme fonction de l'outil. État et liste proposée : [plan](docs/plan.md), « Matériel pédagogique ». |
| [Prototype de l'éditeur](prototypes/editeur/README.md) | Essai jetable Plate du 2 octobre 2026 et ses tests ; lancement et organisation du dossier. Aucun code à reprendre ; les verdicts sont dans l'architecture. |
| [Prototype de la chaîne PDF](prototypes/pdf/README.md) | Essai jetable Paged.js et Chromium du 3 octobre 2026 : livre d'essai, aperçu, commande d'export et tests ; lancement et organisation du dossier. Aucun code à reprendre ; les verdicts sont dans l'architecture. |
| [ADR — Chapitre comme unité d'attribution](docs/adr/0001-chapitre-unite-attribution.md) | Justification de la profondeur fixe et de la distinction entre regroupement et accès. |
| [ADR — Plate pour l'éditeur](docs/adr/0002-plate-pour-l-editeur.md) | Pourquoi Plate, ce que ce choix coûte et ce qui le rouvrirait. |
| [ADR — Paged.js et Chromium, aperçu côté serveur](docs/adr/0003-pagedjs-chromium-apercu-cote-serveur.md) | Pourquoi cette chaîne pour le livre, pourquoi l'aperçu n'est pas calculé dans le navigateur, ce que ce choix coûte et ce qui le rouvrirait. |
| [ADR — Vercel et Supabase](docs/adr/0004-vercel-et-supabase.md) | Pourquoi cet hébergement et cette base, l'offre gratuite gardée jusqu'à l'ouverture, ce que ce choix coûte et ce qui le rouvrirait. |

## Lectures ciblées pour la conception visuelle

Après le brief et le glossaire, lire le design et les sections utiles des
spécifications. Ne pas rouvrir les décisions acquises ni relire la V0 comme
source d'exigences V1.

- **Créer et préparer :** [F01](docs/specifications.md#f01--projet-et-responsabilité-de-ladulte)
  et [F02](docs/specifications.md#f02--préparer-le-récit-et-les-décisions-communes).
- **Créer un projet, gérer ses classes :** [F01](docs/specifications.md#f01--projet-et-responsabilité-de-ladulte),
  [F01.1](docs/specifications.md#f011--classes-années-et-éventuel-espace-école)
  et [F06.4](docs/specifications.md#f064--classe-de-référence-et-postes-partagés) ;
  écrans proposés dans la maquette de synthèse.
- **Organiser le récit et retrouver une scène :** [F03](docs/specifications.md#f03--organiser-le-récit)
  et [F05](docs/specifications.md#f05--retrouver-les-scènes-et-relier-les-choix).
- **Attribuer, se connecter, se répartir et suivre le travail :**
  [F06](docs/specifications.md#f06--attributions-accès-et-organisation-de-lécriture).
- **Créer et modifier les choix dans la scène :** [F05.2](docs/specifications.md#f052--créer-et-modifier-un-choix-dans-la-scène),
  avec les protections de [F06.1](docs/specifications.md#f061--attribution-des-chapitres-et-profils-de-participation).
- **Objets, feuille d'aventure, actions de jeu et dé :** [F04.2](docs/specifications.md#f042--objets-de-lhistoire),
  avec les pages de présentation de [F11.4](docs/specifications.md#f114--intérieur-du-livre-pages-de-présentation-et-couverture)
  et le lecteur de [F12.1](docs/specifications.md#f121--partager-une-version-du-récit) ;
  écrans proposés dans la maquette de synthèse.
- **Voir les scènes voisines pendant l'écriture :** [F04.3](docs/specifications.md#f043--aperçu-des-scènes-voisines-pendant-lécriture),
  décisions du 2 octobre 2026 ; écrans proposés dans la maquette de synthèse.
- **Ouvrir l'écriture et préparer les fiches :** [F04](docs/specifications.md#f04--rédaction-dans-léditeur),
  [F07.1](docs/specifications.md#f071--du-travail-préparatoire-au-travail-élève-validé)
  et [F07.4](docs/specifications.md#f074--fiches-de-rédaction-pour-le-travail-sur-papier).
- **Sauvegarde et récupération :** [F08](docs/specifications.md#f08--sauvegarde-et-récupération) ;
  conflit et récupération décidés, écrans proposés dans la maquette de synthèse, historique et vérifications techniques restants.
- **Tester et composer le livre :** [F05.1](docs/specifications.md#f051--liaisons-cachées-par-énigme),
  [F09](docs/specifications.md#f09--test-de-lecture-et-cohérence-du-récit)
  et [F11](docs/specifications.md#f11--composition-et-préparation-du-livre),
  avec les placements d'images de [F10](docs/specifications.md#f10--illustrations).
- **Partager et lire en ligne :** [F12.1](docs/specifications.md#f121--partager-une-version-du-récit)
  et [F12.3](docs/specifications.md#f123--lecture-des-anciens-livres-par-les-autres-classes),
  avec l'avertissement « sortie non assurée » de [F09.2](docs/specifications.md#f092--contrôles-des-chemins-avant-le-pdf-définitif).
- **Ambiance du projet et aide IA :** [F10.1](docs/specifications.md#f101--images-de-repérage-du-projet),
  [F10.2](docs/specifications.md#f102--aide-à-lillustration-par-prompts)
  et [F13](docs/specifications.md#f13--assistance-ia-facultative).

Les [approfondissements restants](docs/specifications.md#suite-de-lentretien-et-couverture-restante)
distinguent les détails à éprouver sur les maquettes, les parcours ultérieurs
et les sujets différés.
Les prompts ponctuels restent dans la conversation, sans fichier de compte rendu.
