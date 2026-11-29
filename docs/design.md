# Design V1 — Direction et conception des premiers parcours

## Statut

Le porteur souhaite une interface agréable, originale et cohérente dans la
durée. Il est prêt à envisager un template React/Tailwind/shadcn payant s'il
améliore le résultat et aide le développement assisté par IA. Aucun budget,
achat ou template n'est choisi. La direction générale et les situations
d'écran retenues sont précisées ci-dessous ; leurs maquettes locales restent
des propositions à examiner.

Le cadrage fonctionnel reste celui des [spécifications](specifications.md).
Ce document conserve les recommandations de design, pas de nouvelles règles
métier. Aucun achat n'est lancé. L'application se construit d'après le
[plan](plan.md) : elle reprend de la maquette ses valeurs de design et ses
textes d'écran, réécrits en composants, non son code. L'étape 1 est
construite le 9 octobre 2026 : voir
[Étape 1 construite](#étape-1-construite-9-octobre-2026). Les maquettes
locales restent la référence des écrans.

**Méthode confirmée le 27 septembre 2026 :** associer l'approfondissement du
parcours « préparer un projet de classe et ouvrir la première séance
d'écriture » à la conception de son expérience et de son identité visuelle.
Choisir d'abord une direction de design et les écrans représentatifs à
travailler, avant tout achat de template ou développement. Cet accord de
méthode ne valide pas les propositions encore signalées comme telles.

**Premier parcours validé le 28 septembre 2026 :** son approfondissement
fonctionnel est clôturé sur les décisions confirmées des spécifications.
La prochaine étape recommandée est leur mise à l'épreuve visuelle. Les
propositions de disposition, de déclinaisons adulte/élève et d'outillage
conservent leur statut. Deux instructions ultérieures du même jour autorisent
les maquettes locales : d'abord la planche d'ambiance et l'organisation du
récit, puis les trois autres situations après un retour favorable sur ce
premier lot, sans validation exhaustive de ses détails.

**Deuxième parcours validé le 28 septembre 2026 :** « rédiger une scène, la
faire relire, la reprendre et la valider » est validé dans son ensemble,
avec ses points différés en [F07](specifications.md#f07--révision-et-validation).
Le porteur autorise sa déclinaison visuelle dans la maquette existante.
La correction enseignant et la reprise élève sont déclinées dans la maquette.

**Synthèse du 30 septembre 2026 :** deux propositions visuelles indépendantes
ont été comparées puis réunies, selon le plan approuvé par le porteur, dans
la [maquette de synthèse](#maquette-de-synthèse). Ses dispositions restent
des propositions à examiner.

**Troisième parcours décliné le 30 septembre 2026 :** sur instruction du
porteur, les écrans de « tester la lecture et composer le livre » sont
ajoutés à la maquette de synthèse ; voir
[Destination Livre et lecture d'essai](#destination-livre-et-lecture-dessai).
Ce sont des dispositions proposées, sans nouvelle règle fonctionnelle.
Le porteur leur donne un retour favorable d'ensemble le 1er octobre 2026,
sans validation exhaustive de leurs détails ni des commandes restant à concevoir.

**Quatrième parcours décliné le 1er octobre 2026 :** sur instruction du
porteur, les écrans de « partager une version terminée et la lire en ligne »
sont ajoutés à la maquette de synthèse ; voir
[Partage et lecteur en ligne](#partage-et-lecteur-en-ligne). Ce sont des
dispositions proposées. Le porteur les juge satisfaisantes le même jour et
arbitre la présentation du lecteur, consignée en F12.1.

**Cinquième parcours décliné le 2 octobre 2026 :** sur instruction du
porteur, les écrans de « créer et modifier les choix dans la scène » sont
ajoutés à la maquette de synthèse ; voir
[Choix dans la scène et blocs protégés](#choix-dans-la-scène-et-blocs-protégés).
Ce sont des dispositions proposées. Le porteur leur donne un retour favorable
d'ensemble le même jour, sans validation exhaustive de leurs détails ; les
quatre choix précisés pendant la conception restent à confirmer.

**F04.2 décliné le 2 octobre 2026 :** sur instruction du porteur, les écrans
des objets de l'histoire, de la feuille d'aventure, des actions de jeu et du
dé sont ajoutés à la maquette de synthèse ; voir
[Objets, feuille d'aventure, actions de jeu et dé](#objets-feuille-daventure-actions-de-jeu-et-dé).
Ce sont des dispositions proposées, sans retour du porteur à ce stade. Trois
points ont été arbitrés pendant la conception et consignés en F04.2.

**Destination Livre reprise les 3 et 4 octobre 2026 :** sur instruction du
porteur, ses écrans sont repris plusieurs fois : pour les décisions de F10,
F11.2 à F11.5 et F12.1, puis pour le parcours guidé de
[F11.6](specifications.md#f116--trois-temps-pour-préparer-le-livre), après
trois critiques d'ergonomie. L'état actuel, les retours du porteur et
l'historique de ces reprises sont dans
[Destination Livre et lecture d'essai](#destination-livre-et-lecture-dessai).

**Suivi repris le 4 octobre 2026 :** une critique d'ergonomie du Suivi (22/40
pour la lecture informée comme pour une lecture indépendante des captures)
puis deux échanges avec le porteur conduisent aux décisions consignées en
[F06.5](specifications.md#f065--suivi-du-travail-et-accès-aux-scènes) et
[F07.4](specifications.md#f074--fiches-de-rédaction-pour-le-travail-sur-papier) :
un suivi par projet, sans suivi de tous les projets ; une barre du haut
globale, qui porte le nom du dernier projet ouvert ; de grandes cartes dans
« Mes projets » ; un retour au Suivi depuis la scène ; « Texte vide » pour une
scène sans texte ; une fiche de rédaction qui liste les scènes. La maquette et
ses captures sont reprises le même jour. Une deuxième critique mesure cette
reprise (28/40 et 25/40) ; le porteur décide alors un écran d'aide à
l'ouverture du Suivi, comme au Livre, et la feuille du seul élève choisi sur
la page des fiches,
écarte l'ancienneté des remises, et demande les ajustements issus de la
critique, faits le même jour. Une troisième critique, qu'il demande ensuite,
mesure ces ajustements (29/40 et 28/40) ; il décide alors que « Voir », sur
la carte du projet, n'ouvre pas l'écran d'aide, et que les scènes sans élève
peuvent être réparties à l'impression des fiches, et demande trois
retouches. Voir
[Suivi repris après critique](#suivi-repris-après-critique-4-octobre-2026).
Ces écrans n'ont pas encore reçu son retour ; la suite est un essai par une
personne qui découvre l'outil.

**Page de scène reprise le 4 octobre 2026 :** une critique d'ergonomie de la
page de scène ouverte par l'enseignant donne 23/40 pour la lecture informée
comme pour une lecture indépendante des captures. Le porteur décide alors
que l'enseignant a la main sur l'état de la scène, qu'il choisit sur son
tampon
([F07.1](specifications.md#f071--du-travail-préparatoire-au-travail-élève-validé)),
que « Validé » et « Prête » sont les seuls noms des deux jalons, qu'une
scène sans élève a trois états
([F11.1](specifications.md#f111--distinguer-travail-élève-terminé-et-scène-prête-pour-le-livre))
et que l'enseignant peut s'attribuer une scène
([F06.3](specifications.md#f063--prise-en-charge-et-signalement-du-travail)),
et demande d'arranger les détails relevés. La maquette et ses captures sont
reprises le même jour ; le porteur confirme ensuite six choix faits pendant
la reprise, sans retour sur le reste : voir
[Page de scène reprise après critique](#page-de-scène-reprise-après-critique-4-octobre-2026).

**Côté élève repris le 5 octobre 2026 :** une critique d'ergonomie de ce que
fait un élève seul devant l'ordinateur donne 22/40 pour la lecture informée
et 21/40 pour une lecture indépendante des captures. Le porteur décide que
l'élève peut retirer son propre signalement et annuler une reprise
([F06.3](specifications.md#f063--prise-en-charge-et-signalement-du-travail)),
que la modification après validation se demande à l'oral en première
livraison ([F07.2](specifications.md#f072--propositions-et-changements-protégés)),
qu'un conflit arrête l'écriture de l'élève
([F08.1](specifications.md#f081--écritures-concurrentes)), accepte les mots
recommandés, propose de mettre en avant le retour de l'enseignant à la
première ouverture d'une scène à reprendre, et demande de corriger les
autres points d'ergonomie relevés. Il confirme ensuite trois
recommandations : l'oral pour toutes les demandes, le lieu sans la
référence dans une phrase de choix vue par un élève
([F05.2](specifications.md#f052--créer-et-modifier-un-choix-dans-la-scène)),
pas de remise d'un texte vide
([F07.1](specifications.md#f071--du-travail-préparatoire-au-travail-élève-validé)).
La maquette et vingt captures sont
reprises le même jour, sans retour du porteur sur les écrans à ce stade : voir
[Côté élève repris après critique](#côté-élève-repris-après-critique-5-octobre-2026).

**Passe de cohérence du 6 octobre 2026 :** un relevé de ce qui change d'un
écran à l'autre, sur toute la maquette, explique la cohérence restée à 2 sur
4 dans les critiques. Le porteur accepte ses trois recommandations — la
règle des couleurs réécrite, « remarque » des deux côtés, l'alignement fait
avant l'essai — et demande d'améliorer chaque point relevé, en lui
soumettant ceux qui laissent un doute. La maquette est reprise le même
jour : voir [Passe de cohérence](#passe-de-cohérence-6-octobre-2026).

**Écrans d'entrée de l'enseignant ajoutés le 6 octobre 2026 :** sur
instruction du porteur, « Mes classes » et « Nouveau projet », jusque-là
factices, sont maquettés après un entretien court qui décide la création
d'un projet ([F01](specifications.md#f01--projet-et-responsabilité-de-ladulte)),
la fin d'une année, le prénom et le nom d'un élève, son retrait de la classe
([F01.1](specifications.md#f011--classes-années-et-éventuel-espace-école)),
les informations de la classe et ses supports imprimés
([F06.4](specifications.md#f064--classe-de-référence-et-postes-partagés)).
Une critique d'ergonomie les mesure le même jour (28/40 pour la lecture
informée, 26/40 pour une lecture indépendante de 44 captures) ; ses points
sont corrigés aussitôt, sans nouvelle mesure. Voir
[Mes classes et Nouveau projet](#mes-classes-et-nouveau-projet-6-octobre-2026).
Le porteur confirme le 7 octobre les règles que ces écrans proposaient et
décide un zéro sans barre pour ce que lit l'élève ; la forme des écrans
reste sans retour.

**Conflit de sauvegarde dessiné le 7 octobre 2026 :** sur instruction du
porteur, les écrans de la récupération d'un conflit, décidée et validée le
même jour en [F08.1](specifications.md#f081--écritures-concurrentes), sont ajoutés à la maquette de synthèse : le texte
gardé à part dans un onglet de la page de scène et ses deux gestes, le
conflit de l'adulte, la ligne de rappel du Suivi, la scène à côté de
l'aperçu, le mode personnel, et ce que lit l'élève arrêté. Deux trous de
règle rencontrés en dessinant sont tranchés par le porteur avant le dessin
(F08-AC30, F08-AC31). Ce sont des dispositions proposées, sans retour de sa
part : voir
[Conflit de sauvegarde : écrans de F08.1](#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026).

## Maquette de synthèse

**Démarche :** deux propositions visuelles indépendantes ont été conçues sur
le même cadrage (Codex les 28 et 29 septembre, Claude le 29 septembre 2026),
puis comparées sur les mêmes situations, contenus et dimensions d'écran.
Le 30 septembre, le porteur a approuvé le plan de synthèse : l'identité,
l'organisation, le graphe et le suivi de la proposition Claude, les
dispositions d'écriture, de relecture, de projection et de connexion de la
proposition Codex, redessinées dans un seul système. La
[maquette de synthèse](../maquettes/synthese/index.html) remplace les deux
propositions comme référence. Ses dispositions restent des propositions à
examiner ; seules les règles fonctionnelles des spécifications sont acquises.

**Livrables :** [sommaire](../maquettes/synthese/index.html),
[planche d'ambiance](../maquettes/synthese/planche.html),
[maquette interactive](../maquettes/synthese/recit.html) et
[captures](../maquettes/synthese/captures/) en 1 440, 1 366 × 768 et 390 px
(24 à 34 pour le livre, 35 à 60 pour le partage, la lecture en ligne et les
phrases de choix, 61 à 76 pour les choix dans la scène, 77 à 81 pour les
scènes voisines, 82 à 102 pour les objets, la feuille d'aventure, les actions
de jeu et le dé, 103 à 121 pour la mise en page depuis l'aperçu, 122 à 151
pour le livre en étapes, jusqu'à 156 ; les captures 25, 29, 91, 92, 112,
128 et 139 sont supprimées ; 157 à 182 pour le Suivi repris, « Mes
projets » et les fiches, sans 170 ni 173). Les captures du livre ont été refaites le
4 octobre après la seconde critique ; 147 à 156 sont nouvelles. Celles du
Suivi (05, 22, 143) et des fiches de rédaction (06) sont refaites le même
jour, puis une seconde fois, avec 157 à 175, après la deuxième critique du
Suivi ; 176 à 179 sont nouvelles (aide à l'ouverture du Suivi, feuille du seul
élève choisi, fiches par élève la veille de la première séance, aide en
390 px). Après la troisième critique, les captures du Suivi et des fiches
sont refaites une fois encore, sauf 164, 167, 169, 175, 176 et 179,
inchangées ; 180 à 182 sont nouvelles (scène sans élève proposée à un élève,
message de demande avant l'impression, scènes réparties la veille de la
première séance). Le bouton « Aide » du Livre a pris le même point
d'interrogation que celui du Suivi : les captures du Livre montrent encore
l'ancien signe. La barre du haut de l'adulte a changé ce jour-là (nom du projet, « Mes
projets », « Mes classes », menu affiché en 390 px) : toutes les autres
captures de l'espace adulte montrent encore l'ancienne barre, et sont à
refaire à la prochaine reprise de leurs écrans. Après la critique de la page
de scène, les captures 15, 78, 103, 141, 149, 150 et 167 sont refaites et
183 à 193 sont nouvelles (menu des états, scène validée, rappel avant
« prête », scène de l'enseignante, menu de la scène, conflit, texte remis,
remarque de reprise, scène sans élève, relecture et menu en 390 px), puis
refaites avec 03, 04 et 143 quand le menu « Plus » prend l'icône à trois
points et que « Texte vide » s'affiche partout ; 194 et 195 s'y ajoutent
(scène suivante à valider, « Texte vide » dans l'en-tête) ; les
autres captures de la page de scène (12 à 14, 16 à 18, 20, 61 à 77, 79 à 89)
et de la scène à côté de l'aperçu gardent l'ancien en-tête et les anciens
noms d'état. Les captures 196 à 215 montrent le côté élève repris le
5 octobre, en 1 366 × 768, format des ordinateurs de la classe, sans la
barre de présentation, et deux vues en 390 px, dont la scène au texte
vide (215) ; les captures antérieures de
la connexion, de « Mon travail » et de la scène vue par un élève (10 à 13,
20, 71 à 73, 76, 79, 84, 87, 88) gardent l'ancien pied de copie et les
anciens mots. Les captures 245 à 270 montrent la passe de cohérence du
6 octobre ; les captures antérieures des mêmes écrans gardent les anciens
mots, les pilules en bleu canard et les anciens retours.
Les captures 271 à 314 montrent « Mes classes » et « Nouveau projet »
(6 octobre), dont dix en 390 px. Les captures 315 à 337 montrent les
écrans du conflit de sauvegarde (7 octobre) : 315 à 328 pour l'adulte en
1 440 px, 329 et 330 en 390 px, 331 à 336 pour l'élève en 1 366 × 768, 337
en 390 px ; 188 et 203, qui montraient les anciens messages, sont refaites.
La barre de présentation compare les vues enseignante et élèves, les modes
personnel/classe et classique/choix, avec ou sans images, ainsi que les cas
de sauvegarde, de conflit, d'horaires et de modification pendant la relecture ;
sur les pages du livre, elle simule trois moments de l'année et, pour le
partage, cinq cas : pas partagé, partagé, livre modifié depuis, scène
rouverte, retiré.

### Système proposé : « Cahiers d'aventure »

Le carnet d'aventure illustré est habillé des objets que la classe connaît.
L'illustration crée l'ambiance ; les objets portent l'information.

1. **Trois objets papier, deux marques.** Le cahier représente le chapitre
   (dos à la couleur du chapitre, étiquette blanche portant le titre). La
   fiche porte une scène ou son contexte ; le filet sous son en-tête indique
   sa nature : rose pour la consigne, corail pour un retour, canard pour une
   décision. La copie est la page où l'on écrit le récit : feuille blanche,
   marge rouge d'écolier. Le tampon indique l'état de travail, avec un mot et
   un pictogramme ; la gommette désigne l'élève qui s'occupe d'une scène,
   sans suggérer de verrou.
2. **Une couleur, un rôle** (règle réécrite le 6 octobre 2026, sur décision
   du porteur). Couleur du chapitre : dos, bandeaux et fond léger de ses
   pages, jamais les surfaces d'écriture. Ambre : cela attend quelqu'un, ou
   demande l'attention (« À valider », avertissement, horaires). Brique : à
   refaire, ou cela bloque (« À reprendre », problème bloquant, commande qui
   supprime). Vert : c'est fait (« Validé », enregistré, étape terminée).
   Bleu et violet : les seuls tampons « En cours » et « Prête », avec la
   barre des scènes prêtes de « Mes projets ». Bleu canard : le bouton
   principal, les liens et ce qui est coché ; la vue choisie dans une
   bascule est un onglet blanc sur un rail gris, sans couleur, pour ne pas
   imiter le bouton principal (une pilule graphite jusqu'au 11 novembre
   2026, trop lourde ; voir la révision de l'ergonomie).
   Couleur de l'élève, adoucie : sa gommette uniquement. Ce qui vient de
   l'IA (étape 8) : des pastilles en canard pâle et des propositions sur fond
   canard pâle, avec le signe des étincelles ; jamais un bouton plein, ce qui
   les distingue du bouton principal. Le prune, retenu le 17 octobre 2026,
   est retiré le 18 à la demande du porteur, qui n'en est pas convaincu ; les
   jetons `--ia` gardent cette couleur en un seul endroit. La règle d'origine
   réservait les couleurs d'état aux tampons : la maquette ne la tenait que
   pour le bleu et le violet, et le sens des trois autres était déjà le même
   partout.
3. **Trois voix.** Atkinson Hyperlegible pour l'outil (commandes, titres de
   travail, tableaux, références en version Mono) ; Vollkorn pour le texte du
   récit, les choix proposés au lecteur, les extraits et les fiches papier ;
   la cursive Playwrite FR seulement pour l'accueil et le prénom de l'élève,
   et pour le nom dans le logo : la cursive traditionnelle des écoles,
   Playwrite FR Trad, partout depuis le 22 octobre 2026 (FR Moderne avant).
4. **Une structure par niveau.** Un en-tête de projet commun à Préparation,
   Parties et chapitres et Suivi ; un bandeau de chapitre commun au chapitre
   et à ses scènes ; une seule page de scène pour écrire, reprendre, relire
   et valider, avec des commandes adaptées au rôle et à l'état.

**Palette de référence :** bureau `#F1F2EE`, feuille `#FFFFFF`, graphite
`#1E2226`, bleu canard `#0B6A73`. Huit couleurs de chapitre (coquelicot,
abricot, tournesol, prairie, lagon, bleuet, lilas, pivoine), chacune avec
un dos, un bandeau et une teinte de fond. Les contrastes du texte sur les
fonds utilisés ont été calculés au-dessus de 4,5:1 ; ce contrôle ponctuel
ne vaut pas audit complet. Les valeurs détaillées sont dans la
[feuille de style de la maquette](../maquettes/synthese/assets/base.css).

**Logo, décidé par le porteur le 21 octobre 2026 :** le dragon-livre, un
livre ouvert dont les pages sont les ailes et dont la queue pend du dos comme
un signet, en bleu canard, le nom en cursive des écoles (Playwrite FR Trad,
trait épaissi) graphite ; trois
dessins selon la taille (grand avec fumée, moyen, petit pour les icônes).
Fichiers, règles d'usage et icônes du site :
[identité — logo](../identite/logo/README.md). L'application l'affiche
depuis le 22 octobre 2026 (barre du haut, écrans d'entrée, icônes) ; la
maquette non. Le même jour, le dragon devient la mascotte du site :
[Fantaisie et mascotte](#fantaisie-et-mascotte-22-octobre-2026).

**Illustrations proposées :** illustration 2D contemporaine en lumière de
jour, formes arrondies, peu de détails et un petit animal complice placé dans
les deux tiers supérieurs, pour rester visible au-dessus de l'étiquette.
Trois autres styles ont été essayés puis écartés : gouache sombre, peu lisible
en vignette ; risographie, jugée datée ; volume façon pâte à modeler, trop
jeune pour le cycle 3. Les images ont été générées par le porteur à partir
des prompts de Claude. Sans image choisie, un chapitre reçoit une
illustration générique de la bibliothèque par défaut (forêt, mer, montagne,
cité, désert), attribuée une fois puis conservée, sans teinte. Risque
identifié : un rendu « décor d'animation » générique, à tenir par une
lumière et une palette constantes.

### Dispositions proposées par situation

| Situation | Disposition |
| --- | --- |
| Parties et chapitres | Cartes-cahiers par partie. Toute la carte ouvre le chapitre (un essai du 18 octobre 2026, la carte ouvrant ses réglages, est revenu en arrière le 19) ; elle dit le nombre de scènes et de scènes validées, ce qui attend l'adulte, les élèves et ce qui manque. Menu à trois points pour ses commandes. En tête, la phrase « À compléter » et ses liens ; écran d'aide à l'ouverture. Détail dans [Organisation du récit reprise après critique](#organisation-du-récit-reprise-après-critique-6-octobre-2026). |
| Chapitre | Bandeau du chapitre en une bande : les élèves (qui ouvrent « Attribuer des élèves »), la bascule Chemins/Scènes, son « i » et le menu à trois points. Dans « Scènes », une ligne d'outils : « Voir dans le Suivi » (projet de classe), recherche ; « + Nouvelle scène » en dernière carte. Cartes de scène sans case à cocher : état, liens, « qui s'en occupe » à changer sur place, menu de la scène. Le mode personnel et l'élève gardent leurs filtres. |
| Chemins (vue Graphe) | Chaque lien part de la ligne du choix qui le propose ; « Départ du livre », « Fin de l'histoire » et « 2 chemins se rejoignent » écrits au-dessus de la scène ; « Sans suite » dans une scène sans choix ni fin ; choix vers les autres chapitres à leur couleur, qui ouvrent ce chapitre dans la même vue ; taille lisible par défaut, « Tout voir ». Sur mobile : disposition verticale, scène touchée marquée, encart de ses choix collé en bas. |
| Suivi | Suivi d'un projet, sous son en-tête : rappel des élèves sans chapitre, filtres chapitre et élève, tampons d'état en filtres, tableau groupé par chapitre, vue Élèves. Détail dans [Suivi repris après critique](#suivi-repris-après-critique-4-octobre-2026). |
| Fiches de rédaction | Sélection par partie et chapitre, ou par élève ; aperçu A4 d'une feuille par chapitre ou par élève, qui liste les scènes choisies sous leur référence : titre, consigne, image éventuelle, texte déjà écrit, demande de reprise, choix de fin sans destination. Pas de lignes pour écrire : l'élève écrit sur son cahier (F07.4, 4 octobre 2026). |
| Connexion élève | Ouvrir la classe (identifiant et mot de passe de classe), puis « Qui utilise cet ordinateur ? » : prénoms en étiquettes de porte-manteau, dans l'ordre alphabétique, code à quatre chiffres à une place réservée, pour que la grille ne bouge pas. « Changer d'élève » et « Quitter la classe » restent distincts ; « Quitter la classe » demande une confirmation. Détail dans [Côté élève repris après critique](#côté-élève-repris-après-critique-5-octobre-2026). |
| Mon travail (élève) | Accueil illustré au prénom de l'élève ; ses scènes rangées par urgence, chacune avec sa prochaine action, une seule avec le bouton plein ; les scènes des camarades à lire ; puis toute l'histoire en cartes. Hors des horaires, la page dit quand le travail rouvre. |
| Écriture et reprise | Copie à gauche (texte, phrases de choix écrites comme dans le livre avec leur renvoi et le repère de la destination), fiches de contexte à droite. Le pied de la copie reste à l'écran : enregistrement, remise et incidents s'y lisent sans défiler. En reprise, le retour de l'enseignante s'affiche d'abord seul, à l'essai, puis prend la place de la consigne, repliée. Messages ponctuels au-dessus : remise faite, prise en charge d'un camarade, scène prise ou rendue avec « Annuler ». |
| Relecture | Même page. Dans la copie, les onglets « Texte de la scène » et « Remis le… » ; à droite, la fiche « Votre relecture », qui ne porte que l'étape suivante (valider, demander une reprise avec remarque), la consigne, l'aide IA repliée et les remises. L'état se choisit sur le tampon de l'en-tête. La proposition IA s'affiche au-dessus de la copie avec les suppressions et ajouts visibles. Après un conflit de sauvegarde, le texte gardé à part est un onglet de plus. Détail dans [Page de scène reprise après critique](#page-de-scène-reprise-après-critique-4-octobre-2026) et [Conflit de sauvegarde : écrans de F08.1](#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026). |
| Mes classes | Liste : une carte par classe en cours, avec ses élèves en gommettes, et les années passées en lignes. Une classe : ses élèves à gauche, sur deux colonnes, chacun ouvrant sa fiche ; à droite, trois fiches — pour ouvrir la classe sur un ordinateur, horaires, projets. Inscription en trois étapes, impression des étiquettes et de l'affiche. Détail dans [Mes classes et Nouveau projet](#mes-classes-et-nouveau-projet-6-octobre-2026). |
| Nouveau projet | Trois questions, l'une après l'autre : « Qui écrit ? », « Quel récit ? », le titre et la classe ; deux choix dessinés par question, le rappel de ce qui ne se change pas avant « Créer le projet ». « Mes projets » sans projet montre un cahier sans titre et « Créer mon premier projet ». |
| Préparation | Carnet en fiches par rubrique, pistes écartées repliées, grandes étapes reprenant le plan commun. Atelier projeté : question et « Nous retenons… » dominants, relances repliées, idées de la classe en une ligne, aide IA ouverte à la demande ; tient en 1 366 × 768. |

**Choix précisé pendant la synthèse, révisé le 4 octobre 2026 :** une scène
jamais écrite n'a pas d'état supplémentaire dans les règles de
[F07.1](specifications.md#f071--du-travail-préparatoire-au-travail-élève-validé).
Dans le Suivi, elle porte désormais le tampon neutre « Texte vide » à la place
de « En cours », décision d'affichage du porteur consignée en F06.5 : la
veille de la première séance, tout le tableau disait « En cours » à tort. Le
chapitre, le graphe et la page de scène, qui gardaient « En cours » avec
l'indication « texte vide », portent le même tampon depuis le même jour.

**Vérifications et limites :** pages contrôlées en 1 440 et 390 px et atelier
en 1 366 × 768, sans erreur de console ni débordement horizontal après
correction ; parcours de remise, retrait, reprise explicite, correction IA,
demande de reprise et validation suspendue rejoués. Les données restent en
mémoire : droits serveur, sauvegarde concurrente, éditeur riche, placement
automatique d'un graphe chargé et qualité IA ne sont pas éprouvés. Les
polices sont chargées depuis Google Fonts ; elles devront être hébergées
avec l'application pour un usage en classe sans réseau fiable.

### Suivi repris après critique (4 octobre 2026)

**Première mesure :** 22/40 pour la lecture informée et 22/40 pour une lecture
indépendante de 72 captures de travail, heuristique par heuristique à un
point près ; le Livre finissait à 29 et 27. Constats communs : 24 commandes
avant le tableau, trois usages affichés en permanence (préparer la séance,
corriger, finir le livre), un en-tête de projet au-dessus des scènes de tous
les projets, des états sans légende, « En cours » pour des scènes jamais
commencées, aucun retour vers le Suivi depuis une scène, une vue Élèves
illisible en 390 px. Ces notes mesurent l'écran d'avant la reprise.

**Décisions du porteur, en F06.5 et F07.4 :** suivi par projet, le suivi de
tous les projets étant retiré ; barre du haut globale avec le nom du dernier
projet ouvert, arrivée dans ce projet à son dernier onglet ; grandes cartes de
« Mes projets » avec le pourcentage des scènes prêtes ; « Retour au Suivi »
depuis la scène ; rappel des élèves sans chapitre, sans l'état des accès ;
bouton des fiches de rédaction, ouvert sur les scènes listées ; « Texte vide »
pour une scène sans texte ; fiche de rédaction qui liste les scènes, par
chapitre ou par élève, à la suite si l'on veut, sans les scènes sans consigne. Une
première reprise, le matin, montrait deux cadres (un projet, tous les projets)
et une ligne « avant la séance » avec l'état des accès : le porteur les a
écartés l'après-midi.

**Deuxième mesure, après la reprise :** 28/40 pour la lecture informée et
25/40 pour une lecture indépendante de 117 captures de travail (35 états en
1 440 et 390 px), soit 6 et 3 points de plus. Les deux lectures montent sur
le contrôle, la sobriété, la récupération et l'aide ; la cohérence ne bouge
pas. Le chiffre à retenir pour une personne qui découvre est 25 : les trois
points d'écart portent sur la compréhension sans les règles. Le Suivi rejoint
la zone du Livre. Ce qui marche : le chemin « À valider » (carte du projet,
tampon, « Relire », retour), les impasses qui nomment les filtres, la fiche
de rédaction elle-même, les phrases de la légende. Ce qui gênait : « Validé »
et « Prête » confondus sans la légende, cachée derrière son icône ; la page
des fiches, où choisir un élève réduisait la liste sans réduire
l'impression ; la veille de la première séance, quarante lignes « Texte
vide · Aucun élève » sans dire que les élèves se répartissent les scènes ;
des dispositifs muets (titre de scène non cliquable, « 5 scènes à valider »
sans chemin, élève sans chapitre non dit à la sélection par défaut) ; en
390 px, un écran entier de commandes avant la première scène.

**Décisions du porteur après cette mesure :** un écran d'aide s'affiche à
l'ouverture du Suivi, comme à une étape du Livre, et remplace la légende
ouverte une fois, d'abord retenue (F06.5) ; sur la page des fiches, un
élève choisi n'imprime que sa feuille (F07.4) ; l'ancienneté des remises et
le tri par la plus ancienne sont écartés ; les ajustements issus de la
critique sont faits, puis l'écran passe à un essai par une personne qui
découvre l'outil. Le reste du tableau est proposé, sans retour du porteur.

**Troisième mesure, après ces ajustements, à la demande du porteur :**
29/40 pour la lecture informée (3, 3, 3, 2, 3, 3, 3, 3, 3, 3) et 28/40 pour
une lecture indépendante (3, 3, 3, 2, 3, 2, 3, 3, 3, 3), soit 1 et 3 points
de plus ; un point d'écart entre les deux, contre trois. La lecture
indépendante porte sur 76 captures de travail (les 41 états en 1 440 px, 27
captures en 390 px, 6 détails), une première tentative sur 117 ayant tourné
sans conclure. L'aide monte dans les deux lectures, la prévention des
erreurs dans la seconde, grâce à la page des fiches ; son point de plus sur
le langage n'est pas tenu pour acquis, puisqu'elle relève encore une
vingtaine de mots flous. La cohérence reste à 2 pour la troisième fois. Ce
qui marche : le chemin « À valider », jusqu'au téléphone ; l'aide en un
écran et quatre questions ; la feuille d'un élève. Ce qui gênait : « Voir »,
sur la carte, ouvrait l'écran d'aide au lieu des scènes à valider ; la
veille, quarante « Aucun élève » sans dire que les élèves prennent les
scènes, et une feuille par chapitre pour trois élèves, sans nombre
d'exemplaires ; cinq icônes d'information identiques, dont celle du bouton
« Aide » ; en 390 px, trois tampons qui tenaient exactement, sans que rien
montre les quatre autres ; sur la page des fiches, « Imprimer 0 feuille »
et « 0 scène » avec des cases cochées. Le plafond de la méthode est
atteint : une critique ne dit pas si une personne déplie l'aide, si elle lit
« Validé » comme fini, ni si elle comprend que les élèves prennent les
scènes.

**Décisions du porteur après cette mesure :** « Voir » n'ouvre pas l'écran
d'aide (F06.5) ; en « par élève », on tire les scènes déjà prises, ou
toutes, celles sans élève étant alors réparties à parts égales entre les
élèves du chapitre, à l'impression seulement et après un message de demande
(F07.4, F06.3) ; les trois retouches recommandées sont faites, puis l'écran
passe à l'essai, sans quatrième critique. Après la reprise, il confirme
cinq choix : la commande de répartition placée dans la phrase qui signale
les scènes sans élève ; une scène écartée du partage en la décochant,
l'élève proposé ne se changeant qu'ensuite ; les scènes données dans
l'ordre du chapitre ; ce qui reste hors partage (scène sans consigne,
chapitre non attribué, page réduite à un élève) ; le point d'interrogation
du bouton « Aide », au Livre compris. Les autres dispositions de cette
reprise restent proposées.

| Élément | Disposition |
| --- | --- |
| Barre du haut | « Les passeurs de brume », nom du dernier projet ouvert, en premier et en gras : il ramène au projet, à son dernier onglet utilisé, comme le logo. Puis « Mes projets » et « Mes classes », hors lot. Dans un projet, son nom est allumé. Plus d'entrée « Suivi ». En 390 px, le menu reste affiché, le nom du projet est abrégé, le logo et l'identité se réduisent à leur signe. |
| Mes projets | De grandes cartes, deux par ligne : image en bandeau, titre, classe et type de récit, « 5 scènes à valider » suivi du lien « Voir », une barre et « 3 % des scènes prêtes pour le livre », en violet, couleur de l'état « Prête ». « Voir » ouvre le Suivi sur les scènes à valider, sans passer par son écran d'aide ; le reste de la carte reprend le projet à son dernier onglet. C'est le motif du rappel du Suivi : l'information d'un côté, le lien de l'autre. « Continuer », bouton principal, sur le dernier projet ouvert (« Reprendre » jusqu'à la deuxième critique, trop proche de l'état « À reprendre ») ; « Ouvrir » sur les autres. Le second projet est factice ; « Nouveau projet » est maquetté depuis le 6 octobre. |
| Élèves sans chapitre | Sous les onglets, une ligne en ambre : « 2 élèves sans chapitre » et le lien « Voir », qui ouvre la vue Élèves. C'est un lien, pas un filtre. Rien n'est affiché quand tous ont un chapitre, ni dans le Suivi filtré, ni quand le suivi n'a pas pu être chargé. Les scènes sans consigne ne sont plus signalées ici : un décompte qui filtrait la liste sans avoir l'air d'un filtre égarait le porteur. L'état des accès n'y figure pas. Depuis le 7 octobre, une seconde ligne de la même forme dit les textes gardés à part : voir [Conflit de sauvegarde : écrans de F08.1](#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026). |
| Filtres | La bascule Scènes / Élèves, puis Chapitre et Élève. Pas de filtre Projet. |
| Tampons d'état en filtres | Idée du porteur, à l'essai : « Toutes », puis les tampons du tableau, en plus grand, avec leur nombre, qui suit le chapitre et l'élève choisis. Le tampon choisi est plein, à sa couleur ; celui qui ne compte aucune scène est éteint et garde sa place. La rangée reste affichée même quand la liste est vide : rien ne se déplace. Au bout, une icône d'information ouvre la légende. Les tampons des lignes, eux, ne se cliquent pas : le lecteur indépendant n'a pas su le dire, et c'est le point à observer à l'essai. En 390 px, les tampons tiennent sur une seule rangée qui défile, sur toute la largeur, sous un libellé « État » qui porte l'icône de la légende, comme « Chapitre » et « Élève » au-dessus de leur liste ; « Toutes », « À valider » et « À reprendre » sont en vue, le quatrième dépasse pour montrer qu'il y en a d'autres, le bord ne s'estompe que du côté où il en reste, et le tampon choisi est amené en vue. |
| Légende des états | Bulle ancrée à l'icône, comme dans le livre : chaque tampon et une phrase qui dit à qui est le tour. « À valider » et « Validé » : à l'adulte ; « À reprendre » : à l'élève. Elle reprend, à la demande, ce que l'écran d'aide dit des états. |
| Aide du Suivi | À l'ouverture de l'onglet, à la place de la liste : la fiche d'aide du Livre, sous l'en-tête du projet. « Que fait-on ici ? », ouvert, avec trois usages (relire les scènes à valider, voir ce que fait chaque élève, imprimer les fiches) ; puis trois questions repliées : « Que veulent dire les états ? » (les tampons et leurs phrases), « Qui s'occupe d'une scène ? », « Que sont les fiches de rédaction ? ». « Commencer », bouton principal, et la case « Ne plus afficher ». Ensuite, « Aide », discret, au bout de la rangée des filtres, à côté de la bascule en 390 px : il rouvre l'écran, dont le bouton devient « Fermer l'aide ». Son signe est un point d'interrogation, au Suivi comme au Livre : le « i » reste celui des bulles d'information, qui ouvrent autre chose. Pas d'aide quand on vient du Livre finir des scènes, quand on arrive par « Voir » depuis la carte du projet, ni quand le suivi n'a pas pu être chargé. |
| Fiches de rédaction | À droite de la rangée des états : « Imprimer les fiches de rédaction », bouton de taille normale, et une icône d'information qui dit ce que c'est, et qu'une scène sans consigne n'est pas imprimée. Il ouvre les fiches sur les scènes listées qui restent à écrire ou à reprendre et qui ont une consigne ; avec « Dont Alice s'occupe », sur la feuille d'Alice ; avec « Tout son chapitre », sur celle du chapitre (confirmé par le porteur). |
| Liste des scènes | Une ligne d'en-têtes au-dessus de la liste, plus répétée dans chaque groupe. Colonnes : référence, scène, état, qui s'en occupe, action. Le titre de la scène l'ouvre, comme le bouton de sa ligne. Plus de colonne « Consigne » : la mention « sans consigne » suit le titre. Une scène sans élève porte « Pas encore prise » dans un chapitre attribué, ce qui dit que les élèves prennent les scènes, et « Aucun élève » dans un chapitre qui n'en a pas (« Personne », puis « Aucun élève » partout, jusqu'à la troisième critique) ; une icône d'information, sur « Qui s'en occupe », dit que les élèves d'un chapitre se répartissent ses scènes. En-tête de groupe neutre, le dos gardant la couleur du chapitre, pour ne pas la confondre avec une couleur d'état ; il rappelle les élèves du chapitre, ou « Chapitre non attribué ». Le seul bouton principal de la page est « Relire ». |
| Sélections par élève | Après le choix d'un élève : « Dont Alice s'occupe 3 » et « Tout son chapitre 6 » (« Tous ses chapitres » s'il en a plusieurs), la première présélectionnée, avec une icône d'information. Ce sont les « Prises en charge » et « Accessibles » de F06.5, dites autrement. « De son chapitre », d'abord proposé, n'était compris qu'avec la bulle. |
| Vue Élèves | Colonnes « Chapitres », « Tout son chapitre », « S'en occupe », « À régler » (« À noter » jusqu'à la troisième critique, lu « mettre une note », puis « Signalement » jusqu'au 6 octobre, mot à trois sens) ; une icône d'information remplace le paragraphe. Un élève sans chapitre porte « Attribuer un chapitre ». « Retour à traiter », qui doublait « 1 à reprendre » en rouge, est retiré. En 390 px, une fiche par élève. |
| Aucun résultat, échec | « Aucune scène pour : La lisière · Prête. Tout afficher » nomme les filtres en cause. Pour un élève sans chapitre, dans les deux sélections : « Adam n'a aucun chapitre », avec « Attribuer un chapitre ». « Le suivi n'a pas pu être chargé. Réessayer ». |
| Retour depuis la scène | « Retour au Suivi » dans la pastille de l'en-tête de la scène, à la place du nom du chapitre, qui rend les filtres et l'endroit quittés, y compris par le retour du navigateur. Les filtres tiennent pendant la visite, fiches comprises, et repartent de « Toutes » à chaque nouvelle entrée. Après une validation, la scène validée n'est plus dans la liste filtrée. |
| Page des fiches | À gauche, un filtre Élève, les raccourcis d'ajout, « Tout décocher » et la liste par partie et chapitre ; une scène sans consigne y est grisée, « sans consigne : pas imprimée », et ne se coche pas. À droite, le réglage « Une feuille : par chapitre / par élève », la case « À la suite, à découper », puis sur une ligne le décompte (« 4 scènes sur 3 feuilles · Alice », ou « 4 scènes en 3 parties à découper »), les flèches de feuille et « Imprimer 3 feuilles », toujours en vue ; dessous, la feuille. Un élève choisi : seules ses scènes cochées, sur sa feuille (« 2 scènes sur 1 feuille · Alice », « Imprimer 1 feuille »). À la suite, les parties s'enchaînent dans l'aperçu, séparées par un trait pointillé « ✂ à découper », sans saut de page. Par élève, une ligne dit « 1 des 5 scènes choisies n'a pas d'élève : sur aucune feuille », avec « La répartir entre les élèves du chapitre » et « Passer par chapitre ». Répartie, la scène porte dans la liste la gommette de l'élève proposé, en pointillé, sa feuille s'ajoute à l'aperçu, et la ligne devient « S006 est proposée à Emma : elle sera à son nom à l'impression », avec « Ne pas répartir ». « Imprimer » ouvre alors, à la place de cette ligne, le message de demande : « Emma s'occupe de S006 ? » (« Donner S006 à Emma ? » jusqu'à la passe de cohérence), « Répartir et imprimer », « Annuler » ; rien n'est donné avant. Quand il n'y a rien à imprimer, une phrase dit pourquoi, le décompte dit « Aucune feuille » et le bouton, éteint, « Imprimer ». Une icône d'information remplace la phrase « imprimer ne crée ni remise ni accès ». |
| Feuille de rédaction | En tête, le projet, le chapitre et le prénom, imprimé par élève, à écrire par chapitre ; puis « Sur ton cahier, recopie le repère de la scène (S015), puis écris ton texte » (« Note le numéro de la scène » jusqu'à la passe de cohérence : « numéro » reste le numéro imprimé). Chaque scène : sa référence, son titre, sa consigne, une vignette, « Déjà écrit », « À reprendre », le choix de fin. Pied : « Fiche de rédaction · à recopier dans l'application ». |

**Limites :** les données restent celles du 29 septembre ; la veille de la
première séance est une variante (`?veille=1`), reportée sur la page des
fiches, et juin n'existe que par les scènes à finir venues du Livre, dans
l'état que le livre leur compte. Les scènes sans contenu rédigé portent un
texte d'exemple et, si leur travail a été remis, une remise : une scène « À
valider » ne s'ouvre plus sur un texte vide. Le mode personnel n'a pas de
Suivi dans la maquette, écart avec F06.5 à trancher. La page de scène empilait
trois retours ; elle n'en garde qu'un depuis sa reprise. La page des fiches n'est pas reprise en
390 px. L'arrivée directe dans le dernier projet n'est pas simulée : la
maquette s'ouvre où l'adresse le dit ; l'aide du Suivi s'y affiche à chaque
chargement de `#/suivi` sans drapeau, `?vu=1` la tenant pour déjà vue et
`?aide=1` la rouvrant.

**Relevé par la troisième critique et laissé en l'état :** le tampon d'une
ligne, que rien ne distingue d'un tampon-filtre ; le titre de scène,
cliquable sans le montrer au repos ; « Toutes », qui sort de l'écran quand
la rangée a défilé en 390 px ; les initiales des en-têtes de chapitre, sans
prénom ; l'icône isolée de la vue Élèves, et celle de « Qui s'en occupe »,
absente en 390 px ; les colonnes de la vue Élèves, dont la largeur change
avec le contenu ; « Tout son chapitre » en titre de colonne, lu « il a tout
fait » ; « En cours : l'élève écrit », dans la légende, pour des scènes que
l'adulte écrit lui-même ; « fiche » et « feuille » employés côte à côte ; la
feuille par chapitre, qui ne dit toujours pas combien d'exemplaires tirer.

**Relevé par la deuxième critique et laissé en l'état :** les gommettes à
deux lettres, où « Ma » désigne Maëlys et Malo (règle à trouver pour deux
élèves aux mêmes initiales) ; les couleurs de chapitre, proches de celles
des états sur cet écran dense ; « Validé » vert et coché, que la légende dit
pourtant « à vous » ; la liste des scènes à finir, qu'on n'atteint que par
le Livre ; le nom du projet dans la barre, lu comme « où je suis » plutôt
que comme un retour au travail. Suite : un essai par une personne qui découvre
l'outil.

### Page de scène reprise après critique (4 octobre 2026)

**Mesure :** 23/40 pour la lecture informée (3, 2, 2, 2, 2, 3, 2, 3, 2, 2)
et 23/40 pour une lecture indépendante de 72 captures de travail (3, 2, 2,
2, 2, 3, 3, 2, 2, 2) ; les deux lectures ne diffèrent que d'un point, en
sens inverse, sur l'efficacité et la sobriété. Le Livre partait de 25 et 21,
le Suivi de 22 et 22. Ces notes mesurent l'écran d'avant la reprise, qui
n'a pas été mesurée de nouveau. Ce qui marchait : la fiche « Votre
relecture » d'une scène à valider ; la boucle Suivi, scène, Suivi, jusqu'au
téléphone ; la fiche de retour ; les scènes voisines. Ce qui gênait : le
menu « Plus », rogné par l'en-tête et absent hors du Livre ; « Déclarer
prête » à trois endroits selon l'entrée, sous deux libellés, et à la place
de « Valider » ; aucun retour sur une validation, une reprise demandée ou
« prête » ; une scène écrite par l'adulte traitée comme une remise
attendue ; l'échec et le conflit de sauvegarde dits dans le seul pied de la
copie, tutoiement compris, la validation passant quand même ; « Texte
courant » et « Remise », compris seulement par la phrase du pied ; trois
retours empilés ; en 390 px, la décision avant le texte à lire ; deux noms
par état.

**Décisions du porteur, en F07.1, F07.3, F11.1 et F06.3 :** l'enseignant
met la scène dans l'état qu'il veut, sur son tampon, « À valider » compris
sans remise ; « Validé » et « Prête » sont les seuls noms des deux jalons ;
« Prête » se retire ; la remarque de reprise est facultative ; une scène
sans élève a trois états ; l'enseignant peut s'attribuer une scène, qu'un
élève ne peut alors ni écrire ni reprendre ; la même commande d'état sert à
côté de l'aperçu ; pour les incidents, un message et un état qui attend
l'enregistrement, la récupération d'un conflit restant alors à traiter par
entretien (elle l'est le 7 octobre, en F08.1). Après la reprise, il confirme six choix : le second clic ignoré
dans la demi-seconde ; le rappel avant « prête » dans la fiche ; une scène
déjà remise que l'enseignant s'attribue garde son état ; le mode personnel
garde deux états ; la scène de l'enseignant reste hors de la répartition
des fiches ; le chapitre et le graphe prennent les mêmes noms d'état que le
Suivi. Il demande ensuite l'icône habituelle à la place de « Plus », accepte
la scène suivante à valider (F06.5) et « Texte vide » partout où l'état se
lit. Le reste du tableau est proposé.

| Élément | Disposition |
| --- | --- |
| Retour | Un seul. Le fil d'Ariane, sans flèche, dit où l'on est ; la pastille de l'en-tête ramène d'où l'on vient : « Retour au Suivi », « Retour aux scènes à finir », « Retour au Livre », « Retour à la lecture d'essai », sinon le nom du chapitre. Rien ne s'ajoute au-dessus de l'en-tête. |
| Tampon d'état | Dans l'en-tête, plus grand, avec un chevron qui le distingue des tampons qui ne se cliquent pas. Il ouvre « État de la scène » : chaque état, dans l'ordre du travail, avec une ligne qui dit ce qu'il change (« Les élèves peuvent écrire. », « Les élèves reprennent, avec votre remarque. », « À vous de relire. Les élèves ne peuvent plus écrire. », « L'élève a fini. À vous de finir la scène. », « Elle entre dans le livre telle quelle. ») ; l'état courant est coché. Trois états pour une scène sans élève, deux en mode personnel. |
| Texte vide | Une scène « En cours » sans texte porte le tampon neutre « Texte vide », dans l'en-tête comme au Suivi, au chapitre et au graphe. Dans la liste des états, « En cours » reste coché, avec « Le texte est encore vide. » |
| Qui s'en occupe | À côté du tampon, la gommette et « Bilal s'en occupe », seule tournure quel que soit l'état ; « Pas encore prise » dans un chapitre attribué, « Aucun élève » sinon, sans rond vide. Un chevron ouvre la liste : les élèves du chapitre, « Moi », puis le mot que la scène portera, « Pas encore prise » ou « Aucun élève » (« Personne » jusqu'au 6 octobre), et la phrase « “Moi” : les élèves lisent la scène, sans y écrire. » La scène de l'enseignante porte « Vous vous en occupez » ; l'élève y lit « Mme Laurent s'occupe de cette scène. Tu peux la lire. » |
| Menu de la scène | Un bouton à trois points, l'icône habituelle, à la demande du porteur, à la place du mot « Plus ». Présent d'où qu'on vienne, plus rogné : « Exclure du livre », puis « Réintégrer dans le livre ». Une scène exclue porte le tampon gris « Hors du livre » avant son état. |
| Fiche de décision | Elle ne porte que l'étape suivante. « Votre relecture », à l'œil, pour une scène à valider : qui a remis et quand, « Valider le travail élève », « Demander une reprise… », et « Validé : l'élève a fini. Il vous restera à finir la scène pour le livre. » « Pour le livre », au livre, dès que la scène est validée, prête ou sans élève : une phrase et « Prête pour le livre ». Les autres états n'ont qu'une phrase. Plus de coche dans le titre, plus de « Demander une nouvelle reprise » : c'est le choix de « À reprendre ». |
| Après une décision | Le message dit le nouvel état et où en changer : « S016 est validée. Pour changer d'état : le tampon, en haut. » « Prête pour le livre » prend la place de « Valider » ; un second clic dans la demi-seconde est ignoré, pour qu'un double-clic ne valide pas puis ne déclare pas prête. |
| Scène suivante | Juste après une validation ou une demande de reprise sur une scène à valider, la fiche ajoute « Suivante à valider : S016 », bouton secondaire sous l'étape suivante ; la pastille « Retour au Suivi » reste. Quand il n'en reste plus : « Plus de scène à valider dans cette liste. » |
| Remarque de reprise | Dans la fiche, « Remarque pour Bilal », « facultative · lisible par les élèves du chapitre », « Demander la reprise », « Annuler ». Sans remarque, la fiche de retour dit « Reprise demandée, sans remarque écrite. » |
| Rappel avant « prête » | Dans la fiche, à la place du bouton : « Le texte est vide. Cette scène n'a ni choix ni fin. La déclarer prête quand même ? », « Déclarer prête », « Pas maintenant ». Confirmé par le porteur (F11.1). |
| Onglets de la copie | « Texte de la scène » et « Remis le 29 septembre », suivis d'une icône d'information : « Vous corrigez le texte de la scène. Ce que l'élève a remis reste conservé tel quel, dans son onglet. » La phrase permanente du pied est retirée. Dans l'onglet d'une remise, la fiche ne décide plus : « Vous lisez le texte remis le 29 septembre », et un bouton ramène au texte de la scène. |
| Remises | La fiche « Remises », sans « et suivi », n'apparaît que s'il y en a. |
| Incidents | Au-dessus de la copie, à la place de la validation suspendue : « Vos dernières corrections ne sont pas encore enregistrées. Nouvel essai dans 10 s : gardez cette page ouverte. », avec « Réessayer maintenant » ; pendant cet échec, la fiche dit « L'état se choisira ensuite » et le tampon refuse le changement. Le message du conflit, qui disait à tort que « le texte de la scène n'a pas changé » et laissait l'adulte sans issue, est réécrit le 7 octobre : ses corrections sont dans un onglet et l'état reste libre, voir [Conflit de sauvegarde : écrans de F08.1](#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026). Suspension : « Validation suspendue : le texte a changé. […] Relisez-le avant de choisir l'état. » |
| Scène à côté de l'aperçu | Le tampon à menu remplace le tampon et le bouton « Déclarer prête » ; le menu à trois points et « Fermer » restent. Écran validé le 3 octobre, retouché avec l'accord du porteur. |
| 390 px | La copie passe avant les fiches : on lit, puis on décide. Les trois menus s'ouvrent sur toute la largeur de l'en-tête. Onglets et « Ouvrir » de 40 px de haut ; le message ponctuel s'affiche en haut et ne recouvre plus les boutons. |
| Mots | « Appliquer », « Retoucher », « Rejeter » pour la proposition de consigne comme pour la correction ; vouvoiement dans les messages de l'adulte ; les scènes voisines que l'on peut choisir sont à la couleur des liens. |

**Vérifications :** gestes rejoués en 1 440 et 390 px — valider depuis le
Suivi et revenir, double-clic sur « Valider », retirer « Prête », annuler
une validation, finir une scène à reprendre, état refusé pendant un échec,
validation suspendue, exclure et réintégrer, déclarer prête depuis les
scènes à finir et revenir, scène de l'enseignante vue par une élève, état
et reprise à côté de l'aperçu ; aucune erreur de console, aucun débordement
horizontal. Adresses à drapeaux : `?menu=etat`, `?menu=qui`, `?menu=1`,
`?pose=valide`, `?qui=prof`, `?rappel=1`, `?reprise=1`, `?texte=r1`.

**Limites :** la récupération d'un conflit, décidée le 7 octobre 2026 en
[F08.1](specifications.md#f081--écritures-concurrentes), a ses écrans
depuis le même jour, décrits dans
[Conflit de sauvegarde : écrans de F08.1](#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026) ; l'adulte ne voit rien des horaires des élèves ; le rappel avant « prête » ne suit pas ce qu'on vient de taper dans
la copie ; la scène de
l'enseignante n'a pas de filtre au Suivi ; les captures des autres états de
la page de scène ne sont pas refaites.

**Relevé par la critique et laissé en l'état :** les deux numéros d'une phrase de choix
(« rends-toi au 21 » vers S018), qui relèvent de F05.2 ; les huit commandes
d'écriture, présentes pendant la relecture puisque la page est unique ; les
scènes voisines, plus hautes que le texte d'une scène courte ; pas d'écran
d'aide sur cette page ; les signes de la marge, sans légende ; l'en-tête à
la couleur du chapitre, lu comme une alerte quand elle est rouge ; l'icône
d'information des onglets, seule sur sa ligne en 390 px. Suite : un essai
par une personne qui découvre l'outil, sans seconde critique.

### Côté élève repris après critique (5 octobre 2026)

**Mesure :** 22/40 pour la lecture informée (2, 2, 2, 2, 3, 3, 2, 2, 2, 2)
et 21/40 pour une lecture indépendante de 74 captures de travail (3, 2, 2,
2, 2, 3, 2, 2, 2, 1). Les écarts : l'état visible, noté plus bas par la
lecture qui avait mesuré le pied de la copie hors de l'écran ; la
prévention, créditée des protections connues par les règles ; l'aide, que
le lecteur indépendant juge absente. Ces notes mesurent l'écran d'avant la
reprise, qui n'a pas été mesurée de nouveau. Ce qui marchait : « Mon
travail », une phrase et un bouton par scène ; la remise et son retrait ;
le retour de l'enseignante à la place de la consigne ; la note de prise en
charge ; l'écran de fermeture ; le tutoiement. Ce qui gênait : en
1 366 × 768, « Enregistré » et « Remettre » sous l'écran (entre 921 et
992 px), et encore en 1 440 × 900 ; un échec d'enregistrement invisible et
un conflit sans rien à faire, l'élève continuant de taper ; le bouton plein
qui prend la scène d'un camarade, sans retour ; « reprendre » pour corriger
son texte et pour prendre une scène, « remise » pour le geste et pour le
texte, « À valider », « En relecture » et « attend la relecture » pour un
seul état ; « Ton texte » sur la scène d'un autre ; « En cours » sur « Mon
travail » et « Texte vide » ailleurs ; « Quitter la classe » sans
confirmation ; la grille des prénoms qui passe de sept à quatre colonnes ;
« Demander un changement » qui part au premier clic.

**Décisions du porteur, en F05.2, F06.3, F07.1, F07.2 et F08.1 :** l'élève
retire son propre signalement tant que la scène s'écrit, et une reprise
s'annule ; toute demande de l'élève, modification après validation, ajout
ou suppression d'une scène, se fait à l'oral ; un conflit arrête
l'écriture, un simple échec la laisse continuer ; l'élève ne lit que le
lieu, sans la référence, à côté d'une phrase de choix ; un texte vide ne se
remet pas. Il accepte les mots
recommandés ; « donner » plutôt que « remettre » est une idée qu'il
avance, non décidée. Il propose le retour de l'enseignante mis en avant à
la première ouverture (F07.3), ici à l'essai. Le reste du tableau est
proposé, sans retour de sa part.

| Élément | Disposition |
| --- | --- |
| Pied de la copie | Collé au bas de l'écran pendant qu'on écrit, sur ordinateur comme sur téléphone, où il ne tenait pas. Il porte, à gauche, l'état de l'enregistrement en 16 px, à droite « Remettre à Mme Laurent ». Pendant l'attente, « Enregistrement de ta dernière phrase… » prend la place de l'heure et le bouton est inactif : une seule indication à la fois. |
| Échec d'enregistrement | Dans le pied, qui passe au rouge pâle, là où l'élève regarde et sans rien déplacer : « Ton texte n'est pas encore enregistré. Tu peux continuer, mais ne ferme pas cette page. » Après une remise qui échoue : « Ton texte n'est pas remis : il n'est pas encore enregistré. Ne ferme pas cette page et appelle Mme Laurent. » |
| Conflit | La copie passe en lecture, le bouton de remise disparaît, le pied dit : « Quelqu'un d'autre a écrit dans cette scène en même temps que toi. Ton texte est gardé. Arrête d'écrire et appelle Mme Laurent. » Aucune promesse sur la récupération. Ce que l'élève lit ensuite — scène qui ne s'écrit plus, retour avant le geste de l'enseignante, « Mon travail » — est dessiné le 7 octobre : voir [Conflit de sauvegarde : écrans de F08.1](#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026). |
| Horaires | Fin proche : le bandeau ne promet l'enregistrement automatique que s'il n'y a pas d'échec, et « Mon travail » dit aussi « dans 5 minutes ». Fermé : « Mon travail » dit quand le travail rouvre et ne liste plus les scènes ; le chapitre y ramène. Fermé avec un texte non enregistré : le titre devient « Ton texte n'est pas enregistré », l'alerte « Ne ferme pas cette page et appelle Mme Laurent. », et le bouton qui faisait partir est retiré. |
| Mots | « Remettre à Mme Laurent » reste un verbe ; le nom « remise » n'est plus montré à l'élève : « Modifier encore mon texte », « Voir mon texte du lundi 28 septembre », « C'est Bilal qui l'a remis ». « Reprendre » ne désigne que la correction après un retour ; prendre une scène se dit « M'occuper de cette scène », « Je m'en occupe », comme « Tu t'en occupes ». Les phrases d'état suivent le tampon : « Mme Laurent relit ce texte. », « Validé par Mme Laurent », sans « En relecture » ni « En cours d'écriture ». |
| Mention de lecture | « Lecture seule » est remplacé par la raison : « Tu ne peux plus écrire : Mme Laurent relit », « Tu ne peux plus écrire : c'est validé », « Tu peux lire, pas écrire » sur la scène d'un autre. Depuis la révision de novembre 2026, la mention ne paraît plus quand la note ou le pied disent déjà pourquoi ([La copie de l'élève](#la-copie-de-lélève-22-novembre-2026)). |
| Scène d'un autre | Elle s'intitule « Le texte de Bilal » et « La consigne ». La note dit : « Bilal s'occupe de cette scène. Tu peux la lire. Pour écrire dedans, parle-lui d'abord, ou à Mme Laurent. » Un seul bouton, discret : « M'occuper de cette scène » ; « Continuer en lecture », qui ne faisait rien, est retiré. |
| Scène prise ou rendue | Une note reste sur place, sans bulle qui disparaît : « Tu t'occupes maintenant de cette scène, à la place de Bilal. », « Annuler ». « Tu t'en occupes », dans l'en-tête, ouvre « Je ne m'en occupe plus » et « Ton texte reste dans la scène. », en « En cours » et « À reprendre » seulement (F06.3). |
| Texte remis par un camarade | Le pied dit « Mme Laurent relit ce texte. C'est Bilal qui l'a remis. » avant « Modifier encore ce texte ». |
| Texte vide | « Remettre » est inactif et le pied dit « Écris d'abord ton texte. » à la place de l'heure d'enregistrement ; dès la première phrase, le bouton s'active et le tampon passe de « Texte vide » à « En cours » (F07.1). |
| Phrase de choix | Son repère donne le lieu seul, « → Clairière », sans « S018 » : l'élève ne lit plus qu'un numéro, celui du livre (F05.2). L'adulte garde la référence. |
| Texte validé | « Validé par Mme Laurent », « prêt pour le livre » si la scène est prête, et « Pour changer quelque chose, demande à Mme Laurent. » à la place du bouton (F07.2). |
| Retour à la première ouverture | À l'essai, idée du porteur. L'élève qui s'occupe d'une scène « À reprendre » ne voit d'abord qu'une fiche : « Mme Laurent te demande de reprendre ton texte », la phrase citée, la remarque en grand, et « J'ai lu, j'écris ». Le retour prend ensuite sa place à côté du texte, où le curseur est posé. Sans remarque écrite : « Elle n'a pas écrit de remarque. Si tu ne sais pas quoi changer, demande-lui. » La fiche ne revient pas ; un camarade qui lit la scène ne la voit pas. |
| Retour après une nouvelle remise | Il reste lisible, replié sous la consigne, au lieu de disparaître (F07.3). |
| Scène sans consigne | Une phrase à la place de trois : « Pas de consigne écrite. Suis celle que Mme Laurent t'a donnée. » |
| Mon travail | Scènes rangées par urgence : à reprendre, en cours, texte vide, remises, validées. Une seule porte le bouton plein, la première qui attend l'élève. « Texte vide » y remplace « En cours », comme ailleurs. Le chapitre affiché est celui de l'élève. Sans chapitre, proposition pour une question laissée ouverte en F06.1 : « Tu n'as pas encore de chapitre dans cette histoire. Mme Laurent va t'en donner un. » |
| Connexion | Prénoms dans l'ordre alphabétique. La place du code est réservée à droite, avec « Clique sur ton prénom. » : la grille ne bouge plus quand le code s'affiche (au-dessus des prénoms sous 1060 px, à la hauteur du code, depuis le 22 novembre 2026). Code refusé : « Ce n'est pas le bon code. Essaie encore, ou demande à Mme Laurent. » « Quitter la classe » ouvre « Quitter la classe ? Pour revenir, il faudra le mot de passe de la classe. », « Quitter », « Rester ». |
| Blocs protégés | La légende ne dit « tu écris avant ou après » que si l'élève peut écrire ; le bloc montre un cadre quand on le touche. Légendes, repères de destination et mention de lecture passent de 12,5 à 14 px. |
| Chapitre vu par l'élève | Trois retouches de mots seulement : le fil dit « Mon travail », la sélection dit « Je m'en occupe » et « Parle-leur d'abord, ou à Mme Laurent. » |

**Vérifications :** gestes rejoués en 1 366 × 768 et 390 px — entrer, code
refusé, quitter la classe, écrire, remettre, modifier encore, échec puis
remise en échec, conflit, retour lu puis remise, scène d'un camarade prise
puis annulée, ne plus s'en occuper puis annuler, fermé avec et sans échec ;
en 1 366 × 768, le pied et le bouton de remise sont à l'écran sans défiler
(bouton entre 710 et 756 px) ; aucune erreur de console, aucun débordement
horizontal ; scène au texte vide : bouton inactif, actif dès la première
phrase, de nouveau inactif si on l'efface ; la page de scène de l'adulte
est inchangée, référence du repère comprise. Adresses à
drapeaux : `?retour=vu` sur une scène à reprendre, et sur `#/profils` :
`?profil=alice`, `?code=faux`, `?quitter=1`.

**Limites :** la mise en forme reste inerte dans la maquette ; le code se
saisit toujours d'un clic ; aucun seuil d'essais pour un code refusé ; le
texte tapé pendant un échec n'est pas simulé au-delà du message ; hors des
horaires, les cartes de « Toute l'histoire » restent affichées ; la reprise
n'a pas été mesurée par une seconde critique.

**Relevé par la critique et laissé en l'état, avec une recommandation :**
les références « S015 », dans l'en-tête, le fil et les scènes voisines ; le
premier texte visible, qui est
l'extrait « Juste avant » et non celui de l'élève, puisque F04.3 le place
avant et le coche par défaut ; l'écriture possible après une phrase de
choix, sans signe ; les corrections de l'enseignante, que rien ne repère dans le texte (F07.3) ;
« Toute l'histoire », deux écrans de cartes que l'élève n'ouvre pas : la
replier ; le graphe et ses mots (« bifurcation », « convergence »), les
cases à cocher sans nom et « facultatif » sur la page du chapitre, traités
par ailleurs ; deux élèves aux mêmes initiales (« Ma ») ; « Changer
d'élève » pendant un enregistrement (F06.4, différé) ; « Scènes voisines »,
libellé peu parlant pour un élève. Suite : montrer la maquette à deux ou
trois élèves, sans seconde critique ; c'est là que se décidera « remettre »
ou « donner ».

### Organisation du récit reprise après critique (6 octobre 2026)

**Mesure :** 23/40 pour la lecture informée (2, 3, 2, 2, 2, 3, 2, 3, 2, 2)
et 22/40 pour une lecture indépendante de 75 captures de travail (2, 2, 2,
2, 2, 3, 3, 3, 2, 1). Les écarts : le langage, où la lecture informée
crédite la métaphore du cahier quand l'autre bute sur « Graphe »,
« Bifurcation », « Convergence », « Raccord » et « Repères » ; la
souplesse, créditée des filtres et de la sélection par le lecteur
indépendant ; l'aide, qu'il juge presque absente. Ces notes mesurent
l'écran d'avant la reprise ; la seconde passe, 25/40, est plus bas. Ce qui
marchait : l'identité du chapitre, image, couleur et titre, tenue du plan
au graphe ; la carte de scène, comprise sans l'ouvrir ; le survol qui
éclaire les liens d'une scène ; le filtre et la sélection gardés au retour
d'une scène. Ce qui gênait : l'image et le titre de la carte de chapitre,
qui ne se cliquaient pas ; « Détails », détour vers « Ouvrir » ; la carte,
qui disait ce qui attend l'adulte et jamais combien de scènes sont finies ;
« En cours 3 » dans la fiche pour « 3 textes vides » sur la carte ; le
bandeau « reste à préparer », qui comptait et surlignait à la fois, dont la
pastille sortait de l'écran et qui comptait les consignes, facultatives ;
des filtres qui ne s'additionnaient pas et ne se combinaient pas, pour les
mêmes scènes qu'au Suivi ; des cases à cocher prises pour « scène faite » ;
un graphe borné au chapitre, que l'on quittait à chaque passage d'un
chapitre à l'autre et au retour d'une scène, deux drapeaux sans mot pour le
départ et la fin, une phrase de lecture fausse dès que le chapitre se
complique ; l'ambre pour cinq choses ; en 390 px, un écran entier avant la
première scène. Les ajouts, « Attribuer » et les réglages n'ouvraient
qu'une bulle : aucun de ces écrans n'était dessiné.

**Décisions du porteur, en F03.1, F03.2, F10.1 et F11.2 :** la carte ouvre
le chapitre, et « Détails » laisse place à un menu à trois points, le même
dans le bandeau du chapitre ; le chapitre est le plan, le Suivi le travail,
si bien que filtres et sélection quittent la page du chapitre ;
« Supprimer » et « Corbeille du projet » ; « Monter » et « Descendre » ;
départ et fin dans le menu de la scène ; le déplacement entre chapitres
différé ; « À compléter », phrase à liens sans filtre ni décompte des
consignes ; « Chemins » à la place de « Graphe » ; un écran d'aide à
l'ouverture ; « 10 ordinateurs » retiré de l'en-tête du projet. Il accepte
tous les mots et signes recommandés, repris dans le tableau. La forme des
écrans qui suit est proposée, sans retour de sa part.

| Élément | Disposition |
| --- | --- |
| Carte de chapitre | Toute la carte est un lien vers le chapitre, « Ouvrir » y reste écrit pour qui découvre. Sous le titre, sans « Chapitre 1 » ni « seul chapitre » : « 6 scènes · 1 validée · 1 prête », chaque jalon compté sous son nom, comme les tampons du chapitre, puis ce qui attend l'adulte (« 1 à valider · 1 à reprendre »), puis les gommettes et « 3 élèves », puis ce qui manque (« Aucune scène · aucun élève »), en gris avec son icône. Plus d'ambre hors du tampon « À valider ». |
| Menu du chapitre | Trois points, en haut à droite de l'image et dans le bandeau de la page : « Réglages », « Attribuer des élèves », « Exclure du livre » ou « Réintégrer dans le livre », « Supprimer ». Le seul chapitre d'une partie ne se supprime pas : le menu dit de supprimer la partie. |
| Menu de la partie | Trois points au bout de son titre : « Réglages » (titre, image) et « Supprimer ». Il remplace « + Chapitre », doublon de la carte en pointillé, qui reste seule. |
| Recherche des scènes | Un champ « Rechercher une scène » dans la bande du haut, avant « Aide ». Dès qu'on y écrit, les cartes laissent place aux scènes trouvées dans tout le livre, rangées sous leur chapitre, à sa couleur : référence, titre avec le passage trouvé en valeur, état, qui s'en occupe, « Ouvrir ». « 2 scènes pour « souche » », « Effacer la recherche » ; sans résultat, « Aucune scène trouvée pour « dragon » dans le livre. » À l'ordinateur la bande reste sur une rangée, la phrase « À compléter » passant à la ligne ; au téléphone le champ a sa rangée. |
| « À compléter » | Une ligne sous les totaux : « 1 chapitre sans scène · 2 chapitres sans élève · 2 élèves sans chapitre Voir ». Un manque cliqué place la page sur la première carte concernée, entourée de bleu canard un instant ; rien n'est filtré et aucun état ne reste. « Voir » ouvre la vue Élèves du Suivi. La ligne disparaît quand rien ne manque. |
| Aide | À la première ouverture de l'onglet, l'écran d'aide du Suivi et du Livre : ce qu'on fait ici ; partie, chapitre, scène ; qui peut écrire où ; Scènes ou Chemins. « Commencer », « Ne plus afficher », puis un bouton « Aide » à côté d'« Idées de parties ». Le mode personnel et le récit classique n'ont que les questions qui les concernent. |
| Réglages du chapitre | Panneau latéral, feuille basse sur téléphone : titre, corrigé en direct sur la carte ; « Image et couleur », avec la palette des huit couleurs ; résumé, qui quitte la page du chapitre. « Fermer » ferme (« Terminé », en bouton plein, jusqu'à la passe de cohérence). Un chapitre ou une partie ajoutés s'ouvrent sur ce panneau, titre sélectionné. |
| Attribuer des élèves | Même panneau, au nom du chapitre : « Un élève coché lit et écrit dans ce chapitre, tout de suite. » La classe en liste, les élèves du chapitre d'abord, puis ceux qui sont « sans chapitre », puis les autres avec leur chapitre. Sous un élève coché, la case « peut créer des scènes et des choix » dit le profil par ce qu'il permet ; l'étiquette « organisation » quitte le bandeau. |
| Supprimer | Un chapitre ou une scène sans texte partent sans question, avec « Annuler » dans le message. Sinon, un dialogue : « Supprimer « Le sanctuaire » ? », le nombre de scènes écrites et leurs auteurs, les choix qui y mènent et ne mèneront plus nulle part, et « Vous le retrouverez dans la corbeille du projet, avec ses textes. » Dans ce dialogue, dans celui du départ (« Changer le départ du livre ? ») et dans les messages, une scène se nomme par sa référence suivie de son titre : « S017 « Souche — la chouette messagère » ». |
| Corbeille du projet | Un lien discret au bas de « Parties et chapitres », avec le nombre d'éléments. Le panneau liste ce qui a été supprimé ; « Restaurer » le remet à sa place. Un choix vers une scène supprimée se lit « S017 supprimée » sur la carte et dans les chemins. |
| Chapitre hors du livre | « Exclure du livre » demande confirmation et dit que les élèves continuent d'écrire. La carte dit « hors du livre », ou « 3 hors du livre sur 4 » ; chaque scène porte le repère. |
| Page du chapitre | Fil « Parties et chapitres / La lisière », comme dans la scène. Bandeau : le nom de la partie et le nombre de scènes, les élèves, « Ajouter une scène », seul bouton plein, « Attribuer des élèves » et le menu. Une ligne d'outils : bascule, icône d'information sur l'ordre des cartes, recherche à la loupe, « Voir dans le Suivi » (« Voir au Suivi » jusqu'à la passe de cohérence). En 390 px, deux rangées, et la première scène commence à 0,61 écran, contre 0,78. |
| Carte de scène | Plus de case à cocher ; filet neutre sous l'en-tête. « Alice s'en occupe » ouvre le menu de la page de scène : les élèves du chapitre, « Moi », « Pas encore prise ». À droite, « Ouvrir » en mot, comme sur la carte de chapitre. Une liaison cachée se lit « Lien caché → Le sommet · S062 », avec une clé. Trois points : « Monter », « Descendre », « Départ du livre », « Fin de l'histoire », « Exclure du livre », « Supprimer ». « sans consigne » en gris, comme au Suivi. |
| Ajouter une scène | La scène apparaît à la fin du chapitre, entourée un instant : « S063 est ajoutée à la fin du chapitre. Ouvrez-la pour lui donner un titre. » |
| Chapitre vide | Le bandeau, puis « Ce chapitre n'a pas encore de scène. Ajoutez une première scène. » et son bouton, seul bouton plein. Ni bascule, ni recherche. |
| Recherche sans résultat | « Aucun titre de scène ne contient « dragon » dans ce chapitre. » et « Effacer la recherche ». |
| Chemins | Au-dessus d'une scène : « Départ du livre », « Fin de l'histoire », « 2 chemins se rejoignent ». « Bifurcation » et la phrase de lecture sont retirés. « Sans suite » à la place des choix d'une scène qui n'a ni choix, ni fin, ni lien caché. Une liaison cachée (F05.1) a sa ligne dans la scène, « Lien caché » avec une clé, et son trait, comme un choix : c'est une suite du récit. Légende de deux traits : « Choix dans le chapitre », « Choix vers un autre chapitre ». |
| D'un chapitre à l'autre | Le choix vers un autre chapitre montre le chapitre et la scène visée ; l'activer ouvre ce chapitre dans la vue Chemins, la scène d'arrivée entourée de bleu canard. Revenir d'une scène ouverte depuis les chemins y ramène. |
| Taille des chemins | Par défaut, une taille lisible : si le chapitre est large, on fait défiler. « Tout voir » le réduit à la largeur de l'écran ; « − » et « + ». |
| Chemins sur téléphone | La scène touchée garde un cadre sombre, la page ne bouge pas, et ses choix se lisent dans un encart collé au bas de l'écran, avec « Ouvrir la scène ». |
| Chemins dans l'application | Les quatre lignes ci-dessus décrivent la maquette. La vue de l'application est refaite le 12 octobre 2026 : [Vue « Chemins » reprise](#vue--chemins--reprise-12-octobre-2026). |
| Suivi | L'en-tête d'un chapitre reprend la ligne de la carte : « 6 scènes · 1 validée · 1 prête · 1 à valider · 1 à reprendre ». |
| Page de scène | Son menu à trois points reçoit « Départ du livre » et « Fin de l'histoire ». |

**Confirmé par le porteur le 6 octobre, après la reprise :** la suppression
sans confirmation d'un élément sans texte, la corbeille sans durée limite,
le chapitre que l'enseignant écrit seul hors des chapitres sans élève, la
carte « 3 hors du livre sur 4 », le seul chapitre d'une partie qui ne se
supprime pas, le menu de la partie, et « Ouvrir » gardé en mot sur une
carte entièrement cliquable. Il demande deux retouches, faites le même
jour : le bouton à trois points de la carte, jugé trop gros, devient un
petit signe de 24 px sur l'image, qui ne prend sa forme qu'au survol, avec
une zone de clic plus large ; toutes les cartes de chapitre ont la même
hauteur, l'étiquette réservant deux lignes de titre et « Ouvrir » restant
en bas (329 px en 1 440, 290 px en 390).

**Restent proposés, sans retour :** le départ manquant dit dans « À
compléter » ; « Restaurer » qui rend aussi les attributions ; l'aide qui
s'affiche de nouveau à chaque chargement de la maquette ; la forme des
panneaux et du dialogue.

**Seconde passe, le 6 octobre 2026 :** une lecture indépendante de 49
captures de travail donne 25/40 (3, 2, 3, 2, 3, 2, 2, 3, 2, 3), contre 22.
Montent l'état du système, le contrôle, la prévention des erreurs et
surtout l'aide (1 à 3) ; baissent la souplesse, qui perd les filtres sortis
de la page, et la reconnaissance, qui bute sur les références. Ce qui
marche : les dialogues de suppression, d'exclusion et de départ, avec
« Annuler » et la corbeille ; « À compléter » et l'attribution ; la scène
dans les chemins et leur version téléphone. Ce qui gênait, et qui est
repris le même jour à la demande du porteur :

- le menu à trois points du bandeau du chapitre, coupé par le bandeau (au
  téléphone, aucune commande ne s'atteignait) : réparé ;
- le bouton à trois points de la carte de chapitre, que le porteur trouve
  d'abord « pas assez visible » sans le vouloir gros : essayé au pied de
  la carte, cerné, en face d'« Ouvrir », il revient sur l'image à sa
  demande (« c'était mieux ») ;
- la recherche, bornée aux titres d'un seul chapitre : un champ cherche
  désormais les scènes de tout le livre depuis « Parties et chapitres »,
  recommandation acceptée, de préférence à une recherche des parties et des
  chapitres, que l'on voit tous à l'écran ;
- la carte de scène, qui ne disait pas qu'elle s'ouvre : « Ouvrir » en mot ;
- la référence seule dans les dialogues et les messages : le titre la suit ;
- la scène à liaison cachée, qui passait pour une impasse : « Lien caché »
  sur sa carte et dans les chemins, avec son trait ;
- deux mots, sur recommandation acceptée : « 1 validée · 1 prête » au lieu
  de « 2 validées », « Pas encore prise » au lieu de « Personne » dans le
  menu ;
- en passant : « 0 scène » sur une partie neuve, et le menu d'une scène
  au-dessus de « qui s'en occupe ».

**Signe du menu :** le porteur demande s'il existe un signe plus engageant
que les trois points. Trois points debout, roue dentée et curseurs de
réglage lui sont montrés ; la recommandation est de garder les trois
points, signe de la page de scène et du Livre, la roue dentée faisant
double emploi avec la commande « Réglages » du menu. Il n'en retient pas
d'autre : les trois points restent.

**Laissés pour l'essai, relevés par la seconde passe :** le bouton à trois
points de la carte, que le lecteur ne voyait pas sur l'image ; les traits qui se
confondent aux jonctions ; « Tout voir », sans effet quand le chapitre
tient déjà à l'écran ; au téléphone, la scène touchée dont les traits ne
s'éclairent pas ; le dialogue de suppression d'un chapitre, qui ne dit pas
que ses élèves se retrouvent sans chapitre ; deux élèves aux mêmes
initiales, dont les gommettes se confondent ; l'absence de légende des
états et d'aide dans la vue Chemins ; une scène que rien n'atteint, non
signalée. Le lecteur bute aussi sur des décisions acquises, non rouvertes :
les références comme nom d'une destination, et « le chapitre est le plan »,
qui lui fait chercher où valider.

**Laissés en l'état.** Le mode personnel garde ses filtres et ses cases à
cocher, faute de Suivi. L'élève garde sa fiche « Détails », ses filtres, ses
cases, le filet rose et la phrase sur l'ordre des cartes : son côté relève
de la reprise du 5 octobre. Les références « S015 », décision acquise,
restent le seul nom d'une destination sur la carte. Le graphe d'un chapitre
où mènent de nombreux chapitres, cas des scènes communes de F03.1, reste à
dessiner : ses arrivées ne sont pas regroupées. Le déplacement d'une scène
vers un autre chapitre et le glisser-déposer ne sont pas dessinés. Les
anciennes captures de ces pages (cartes à « Détails », bandeau « reste à
préparer », filtres, « Graphe ») ne sont pas refaites, ni celles du Suivi
et de la page de scène, qui gardent « 2 validées » et « Personne ».

**Limites de la maquette.** La recherche des scènes ne lit que les
références et les titres, alors que la règle couvre consignes et textes.
Ce qui est supprimé ou ajouté ici ne se répercute pas partout : le Suivi et le Livre listent encore une scène
supprimée. La classe `porte` du graphe, que la feuille de style du Livre
écrasait depuis le 3 octobre et qui coupait les noms de chapitre, est
renommée. Les états s'obtiennent par adresse, avec des drapeaux préfixés
d'un « p » pour ne pas heurter ceux des autres écrans ; ils sont décrits en
tête de `assets/recit.js` et listés dans l'index de la maquette.

**Captures :** 216 à 244, celles que les retouches de la seconde passe
touchent étant refaites (216, 218 à 227, 233, 234) — le plan et « À
compléter », l'aide, le menu, les réglages, l'attribution, la suppression, la corbeille, un chapitre hors du
livre ; la page du chapitre, « qui s'en occupe », le menu d'une scène, une
scène ajoutée, un chapitre vide ; les chemins avec une scène d'arrivée
désignée, le départ, une fin, une scène sans suite ; en 390 px, le plan, le
chapitre et les chemins avec une scène touchée ; 236 à 241, le menu du
bandeau, la suppression d'une scène, le changement de départ, un lien caché
dans les chemins et, en 390 px, le menu d'une carte et celui du bandeau ;
242 à 244, la recherche des scènes, sans résultat, et en 390 px.

**Suite :** la seconde passe est faite et la méthode a atteint son
plafond ; un essai par une personne qui découvre l'outil, sans troisième
lecture. À y observer d'abord : le bouton à trois points est-il trouvé.

### Passe de cohérence (6 octobre 2026)

**Pourquoi :** la cohérence restait à 2 sur 4 aux trois critiques du Suivi
et à celle de la page de scène. Ce n'est pas une critique d'écran : un
relevé de ce qui change d'un écran à l'autre, sur les 177 adresses du
sommaire en 1 440 px (mots, noms accessibles, icônes, couleurs, polices),
puis le parcours rejoué de « Mes projets » au lecteur, comme l'enseignant et
comme une élève, et une lecture indépendante de 396 mots sans rien d'autre.

**Constat :** les noms d'état, le tutoiement de l'élève et le vouvoiement de
l'adulte, les trois voix et le menu à trois points sont tenus partout. La
cohérence butait sur quatre choses : six façons de montrer une sélection,
dont une pilule en bleu canard qui imitait le bouton principal ; cinq façons
d'expliquer et quatre de confirmer ; les icônes des tampons reprises pour
autre chose ; une quinzaine de mots à deux sens (« retour », « reprendre »,
« relire », « annuler », « commencer », « feuille », « lien », « numéro »,
« aide », « imprimer », « signalement », « donner »).

**Décisions du porteur :** la règle des couleurs est réécrite plutôt que la
maquette repeinte (règle 2 du système « Cahiers d'aventure », plus haut) ;
« remarque » désigne le retour de l'enseignant des deux côtés, « retour »
restant le mot pour revenir en arrière ; l'alignement est fait avant l'essai
par une personne qui découvre l'outil. Il demande d'améliorer chaque point
relevé et de lui soumettre ceux qui laissent un doute.

**Formes à garder, pour les prochains écrans :**

| Geste | Forme |
| --- | --- |
| Revenir | Une pastille ou un lien à flèche, « Retour à… », ramène d'où l'on vient ; le fil d'Ariane dit où l'on est. La page de scène dit « Retour au Suivi », « Retour aux scènes à finir », « Retour au Livre », « Retour à la lecture d'essai », et pour l'élève venu de son accueil « Retour à Mon travail » ; sinon, le nom du chapitre. Fiches : « Retour au Suivi ». Lecteur de l'élève : « Retour aux lectures ». « Parties et chapitres » et « Mon travail » retrouvent leur position au retour d'un chapitre ou d'une scène. |
| Montrer la sélection | La vue choisie dans une bascule est un onglet blanc, en gras, à ombre légère, sur un rail gris (pilule graphite jusqu'au 11 novembre 2026) (Scènes/Chemins, Scènes/Élèves, Réglages/Aperçu, Imprimer/Partager, « par chapitre / par élève », « Dont Alice s'occupe / Tout son chapitre »). Une option cochée dans un réglage garde son contour canard. Le canard plein est au seul bouton principal. |
| Bouton principal | Un par écran. À « Mettre en page », la déclaration « La mise en page me convient » ; « Réordonner les passages » et « Voir l'aperçu » sont des boutons ordinaires, « Garder cet ordre » reste plein tant que le doute bloque la déclaration. Jamais sur ce qui supprime ou fait sortir : « Supprimer » est en brique, non plein ; « Rester » est plein. |
| Fermer un panneau | « Fermer », et la croix. |
| Expliquer | L'écran d'aide et son bouton « Aide » au point d'interrogation ; la bulle « i », nommée par une question (« Que veut dire « à finir » ? »). Dans le lecteur, « Règles » et « Règles du jeu » portent le point d'interrogation : ils ouvrent une page, pas une bulle. |
| Prévenir | Un message bref pour un fait passager ; une bande au-dessus de la copie, avec « Annuler », quand on peut défaire ; le pied de la copie (élève) ou une note (adulte) pour un incident. |
| Vider un filtre | « Tout afficher ». |

**Mots alignés :** « chemins » partout (« Voir les chemins du chapitre »,
« Libellé pour les chemins »), sans « graphe » ni « raccord » ; « à finir »
sur un passage du Livre, au lieu de « pas prête » ; « Revenir sur cette
déclaration » aux trois étapes ; « Créer le PDF définitif… » pour le bouton
comme pour le panneau qu'il ouvre ; « sans consigne : pas imprimée » ;
« Composer la feuille d'aventure » ; « demandes au lecteur » pour les
formules d'action ; « Voir dans le Suivi » ; message de demande des fiches
« Emma s'occupe de S006 ? », qui reprend le verbe de la prise en charge ;
feuille de rédaction « Sur ton cahier, recopie le repère de la scène
(S015), puis écris ton texte », « numéro » restant le numéro imprimé ;
lecteur « Continuer au passage n » sur la première page et « Revenir au
passage n » depuis les règles, « reprendre » restant la correction ;
« Remarque de Mme Laurent » et « Mme Laurent t'a laissé une remarque » ;
lecture d'essai de l'adulte ouverte sur « Par où commencer ? » ; « Entrée
des enseignants » ; aide du Suivi sans « vous » après « on ». La mention
« (proposition, F14) » quitte le panneau du PDF de travail.

**Corrigé en passant :** la classe `.champ` des panneaux du plan, qui
encadrait les filtres du Suivi et des fiches, les marges du Livre et la
liste de la lecture d'essai, devient `.pchamp` ; la note de la lecture
d'essai ne se coupe plus en trois colonnes.

**Cinq recommandations confirmées par le porteur le même jour :**

- le fil d'Ariane de la page du chapitre garde sa flèche : c'est le seul
  retour de cette page, et une pastille de plus chargerait le bandeau ;
- « Supprimer » dit ce qui efface et porte seul la corbeille (image de la
  scène, lien caché, section et compteur de la feuille d'aventure, objet et
  formule de la liste) ; « Retirer » dit ce qui se remet d'un geste (le
  partage, un filtre, une protection, un renvoi dans une phrase) ;
- l'élève lit « Écrire » sur une scène au texte vide ; « Commencer » reste
  le bouton de l'écran d'aide ;
- la colonne de la vue Élèves s'appelle « À régler » : elle ne porte que
  « Sans chapitre » et « Attribuer un chapitre », et « signalement » avait
  trois sens ;
- le « i » est réservé aux bulles et au niveau « à savoir » du Livre ; les
  phrases d'aide fixes perdent le leur.

**Signes repris le même jour, sans attendre l'essai, faute de personne
disponible :** à l'examen, réserver aux tampons leurs six icônes aurait
privé le crayon (écrire), la coche (c'est fait) et le livre de leur sens
ordinaire, que le tampon ne fait qu'emprunter. La règle retenue : une
icône, un sens. Trois collisions sont levées. Le demi-tour ne dit plus que
« À reprendre » et la demande de reprise : « Annuler » n'a plus d'icône,
« Valeurs de départ » prend la flèche en rond, « Modifier encore mon
texte » le crayon. Le sablier ne dit plus que « À valider » : « à finir »
et l'attente de l'écriture, au Livre, prennent l'horloge du « pas encore ».
« Vérifier les chemins » porte le signe de la vue « Chemins », et « Créer
le PDF définitif… » celui du PDF de travail, la flèche restant à
« Télécharger ». Onze phrases d'aide fixes perdent leur « i » (lecture
d'essai, Lectures, partage, préparation, réglages d'un choix, étape
fermée) ; il reste aux bulles, au niveau « à savoir » des contrôles du
Livre et aux bandeaux neutres. Au retour de la page de scène, la scène se
rouvre à côté de l'aperçu, sur son passage, à l'étape quittée (écran
validé le 3 octobre).

**Deux derniers points confirmés par le porteur :** le tampon « Texte
vide » prend le cercle en pointillé, à la place d'une feuille écrite, et
« Texte vide » remplace « pas encore écrite » dans les scènes voisines et
la liste de la lecture d'essai ; le « i » qui ouvre une bulle est en bleu
canard, comme ce qui se clique, le « i » gris ne se cliquant pas. Seule
exception : la bulle du bandeau d'état du partage, qui garde la couleur de
son bandeau.

**Laissés en l'état :** « Que fait-on maintenant ? » au Livre, cité en
F11.6 ; la tâche « Tester la lecture », nom de F11.6 ; « Imprimer », volet
de l'étape « Imprimer et partager » ; « À valider », lu par l'élève sur sa
propre scène, qui découle d'un seul nom par état ; « Annuler », qui renonce
dans un dialogue et défait dans une bande ; « Voir dans le Suivi » sans
retour vers le chapitre, le Suivi étant un onglet ; une scène écrite de
quatre façons selon la place (référence et titre, tiret, guillemets, lieu
seul) ; le filet ambre d'« À relire avant de partager ».

**Vérifications et limites :** les 177 adresses relues après la reprise,
sans erreur de console ni débordement en 1 440 px ; six vues contrôlées en
390 px ; retours rejoués (élève depuis « Mon travail », scène voisine
comprise ; lecture d'essai ; plan défilé puis chapitre). Le relevé n'a pas
porté sur le 390 px, et le mode personnel comme le récit classique ne sont
couverts que par les adresses du sommaire. Deux drapeaux pour les
captures : `?dutravail=1` et `?delessai=1` sur la page de scène.

**Captures :** 245 à 260 — sélection par élève du Suivi, message de demande
des fiches, « Mettre en page » avec un seul bouton plein, déclaration faite,
« Créer le PDF définitif… », suppression, réglages du chapitre, scène venue
de la lecture d'essai, lecture d'essai, fiches ; côté élève en 1 366 × 768,
la scène venue de « Mon travail », la remarque, « Mon travail » de Bilal, le
lecteur ; en 390 px, le Suivi et le Livre ; 261 à 263, la colonne « À
régler », « Écrire » sur « Mon travail » et « Supprimer l'image de la
scène »  ; 264 à 266, les signes alignés du Livre ; 267 à 270, le tampon « Texte
vide », les bulles en bleu canard, une scène voisine au texte vide, et le
Suivi en 390 px. Les captures antérieures de ces écrans ne sont pas refaites.

### Mes classes et Nouveau projet (6 octobre 2026)

**Pourquoi :** « Mes classes » ne menait nulle part et « Nouveau projet »
était factice, alors qu'une personne qui découvre l'outil commence par là.
Les règles décidées en entretien sont en
[F01](specifications.md#f01--projet-et-responsabilité-de-ladulte),
[F01.1](specifications.md#f011--classes-années-et-éventuel-espace-école) et
[F06.4](specifications.md#f064--classe-de-référence-et-postes-partagés) ; ce
qui suit décrit des dispositions proposées, sans retour du porteur.

**Ce qui vient du système :** la gommette reste l'élève. Une classe se
reconnaît à ses gommettes, une classe sans élève à des places vides en
pointillé ; la liste des élèves est une feuille lignée, les réglages de la
classe sont des fiches à filet neutre, à droite, comme les fiches de contexte
de la page de scène. Les choix de « Nouveau projet » sont dessinés avec les
objets de la maquette : des gommettes pour la classe, des fiches reliées pour
le récit à choix, des fiches en ligne pour le récit classique. Le prénom en
cursive est réservé à ce que lit l'élève, ici son étiquette.

| Écran | Disposition proposée |
| --- | --- |
| Mes classes | Écran d'aide à l'ouverture, comme au Suivi (ce qu'on fait ici, comment un élève se connecte, code oublié, année suivante), rouvert par « Aide » depuis la liste comme depuis une classe. Une carte par classe en cours : nom, année, nombre d'élèves, projets, horaires, « Ouvrir » ; les années passées en lignes, dessous. Sans classe : « Pas encore de classe », qui dit que l'histoire se prépare sans elle, et « Créer ma classe ». |
| Nouvelle classe | Panneau : nom, année scolaire proposée, « Créer la classe ». On arrive dans la classe, sans élève, avec ses informations déjà proposées. Si une classe d'une année antérieure est encore en cours, un bandeau ambre propose « Terminer son année », ou « Plus tard ». |
| Une classe | Les élèves par ordre de prénom, sur deux colonnes : gommette, prénom, nom, code masqué, chevron. « Afficher les codes » les montre tous ; un clic sur un élève ouvre sa fiche sans montrer ceux des autres. À droite : « Pour ouvrir la classe sur un ordinateur » (adresse, identifiant, mot de passe masqué, « Imprimer l'affiche », « Changer le mot de passe »), « Horaires », « Projets de la classe », puis « L'année est finie ? Terminer l'année ». Menu à trois points : renommer, et supprimer une classe sans élève ni projet. |
| Fiche d'un élève | Panneau : son code en grand, « Changer le code » (un code proposé, que l'on peut retaper), « Imprimer son étiquette », prénom et nom, « Retirer de la classe » en brique, non plein. « Enregistré » s'affiche après un changement. C'est l'écran du code oublié. |
| Retirer un élève | Dialogue de trois faits : il ne se connecte plus et quitte son chapitre ; ses textes restent, la scène non finie redevient « Pas encore prise » ; on peut le réinscrire avec le même code. Un élève qui n'a rien écrit part d'un geste, avec « Annuler ». |
| Horaires | Panneau : interrupteur « Limiter les horaires », jours en pastilles, « De … à … », « Ajouter d'autres horaires ». Sans réglage, la classe dit « Pas de limite d'horaire ». |
| Fin d'année | Dialogue de trois faits, « Terminer l'année » en bouton plein, le geste se défaisant. Une classe passée s'ouvre en lecture, sous un bandeau vert « Année terminée le… » et « Rouvrir la classe ». |
| Inscrire des élèves | Trois étapes en ligne : « Élèves déjà connus » (cases à cocher par ancienne classe, « Tout cocher »), « Nouveaux élèves » (une feuille lignée, un élève par ligne), « Vérifier ». Le récapitulatif met en tête, sur fond ambre, ce qui est « À régler avant d'inscrire » : un nom déjà connu (« Oui, le même » ou « Non, un autre élève »), deux fois le même prénom (le nom ou son initiale). Le bouton « Inscrire 25 élèves » reste éteint tant qu'il reste un point, et un lien y ramène. Une première classe n'a que deux étapes. |
| Imprimer | Bascule « Étiquettes des élèves » / « Affiche de la classe ». Étiquettes : toute la classe ou un élève, option « Avec l'identifiant et le mot de passe de la classe », décompte « 25 étiquettes sur 1 feuille », aperçu A4 à découper (27 par feuille, 14 avec l'option). Affiche : quatre pas numérotés, écrits pour l'élève. Les chiffres imprimés ont un zéro sans barre. |
| Nouveau projet | Colonne centrée, la même ligne d'étapes. Deux grandes options par question, l'option choisie au contour canard avec sa coche ; sous les options, ce qui ne se change pas. À la troisième : le titre, la classe en cours ou « Choisir plus tard », puis « Projet de classe » et « Récit à choix » rappelés comme définitifs, « le titre et la classe, si ». |
| Mes projets, sans projet | Un cahier sans titre, « Votre premier livre commence ici », « Créer mon premier projet », et une phrase : la classe s'inscrira plus tard. La barre du haut ne porte alors aucun nom de projet. |
| Projet sans classe | « Sans classe · Choisir une classe » sous le titre du projet et sur sa carte ; le panneau « Classe du projet » rappelle que choisir la classe ne donne aucun accès. « Attribuer des élèves », avant ce choix, y renvoie au lieu de lister des élèves. |

**Critique d'ergonomie du même jour :** 28/40 pour la lecture informée,
26/40 pour une lecture indépendante des 44 captures, sans autre contexte.
Les deux butaient sur les mêmes points, corrigés aussitôt : rien ne disait
qu'une ligne d'élève s'ouvre (chevron) ; la connexion en deux temps ne se
comprenait qu'à l'affiche (phrase sous le titre de la fiche) ; « Terminer
l'année » était caché dans le menu (lien sur la page) ; le bouton
d'inscription éteint ne disait pas pourquoi (« 2 points à régler », en
lien) ; les panneaux se fermaient sans dire que c'était gardé
(« Enregistré ») ; le nouveau code était plus petit que l'ancien ; le
dialogue de retrait avait cinq faits, il en a trois ; « ouvert » servait à
l'accès de classe et aux horaires (« Pas de limite d'horaire ») ;
« Identifiant » devenait « Classe » sur l'étiquette ; l'exemple de nom
reprenait un élève de la liste ; « Ces deux choix », sous les classes,
semblait les viser ; le titre de l'écran d'aide était doublé ; en 390 px,
les fiches de la classe passaient sous vingt-cinq lignes sans raccourci
(« Aller à : Connexion, Horaires, Projets ») et le crayon voisinait de trop
près avec la croix. La reprise n'est pas mesurée de nouveau.

**Décision du porteur, le 7 octobre 2026 — un zéro sans barre pour
l'élève :** la police de l'outil barre le zéro. Les chiffres que l'élève lit
ou tape s'écrivent en Andika, dont le zéro est simple : son étiquette,
l'affiche de la classe et, depuis ce jour, les cases de son code à la
connexion. Les écrans de l'adulte gardent la police de l'outil. Le même
jour, il confirme les règles que ces écrans proposaient (scènes d'un élève
retiré, classe passée en lecture, classe d'un projet, titre demandé, codes
masqués, forme des horaires) : elles sont en F01, F01.1 et F06.4.

**Laissés en l'état :** « Ouvrir », bouton des cartes, à côté d'« ouvrir la classe » ;
« Créer ma classe » la première fois, « Nouvelle classe » ensuite, comme
pour les projets ; l'absence d'aide sur « Mes projets » et dans la création,
guidée pas à pas ; l'aperçu des étiquettes, peu lisible en 390 px ; les noms
des étapes faites, réduits à leur coche en 390 px.

**Limites de la maquette :** une inscription, un retrait ou un prénom
corrigé ne se répercutent pas dans le projet (Suivi, attribution, connexion
de l'élève) ; le projet créé s'ouvre sur la Préparation de l'exemple, déjà
remplie ; un projet sans classe montre encore les élèves de ses chapitres ;
« Renommer la classe » n'est qu'un message ; l'effet d'un mot de passe
changé sur un poste déjà ouvert n'est pas montré (règle décidée le 8 octobre
2026, F06-AC77) ; l'identifiant et le mot de passe d'exemple, « cm-laurent »
et « lanterne-renard-47 », gardent des traits d'union que la forme décidée
le 8 octobre n'a pas (F06-AC81 : « cm1cm2 », « tigre nuage 42 »).

**Vérifications :** pages contrôlées en 1 440 et 390 px, sans erreur de
console ; parcours rejoué de « Mes projets » vide à la classe inscrite
(créer le projet, créer la classe, inscrire, ouvrir un élève, le retirer,
annuler). Le détecteur d'Impeccable ne relève rien dans les deux fichiers
neufs.

**Fichiers et drapeaux :** `assets/classes.js` et `assets/classes.css`,
classes CSS préfixées `.cl-` et `.np-`, drapeaux d'adresse préfixés `cl` et
`np`, décrits en tête de `classes.js`. Dans les fichiers existants, seuls
des raccords d'une ligne : la barre du haut et le panneau d'attribution
(`recit.js`), l'en-tête de projet et « Mes projets » (`ecrans.js`).

**Captures :** 271 à 314 — 271 à 304 en 1 440 px (aide, liste, aucune
classe, nouvelle classe, première classe, classe, codes affichés, code
oublié, code changé, retrait, horaires, mot de passe, fin d'année, année
passée, rentrée, inscription en cinq vues, étiquettes en trois vues,
affiche, « Mes projets » vide, création en cinq vues, projet sans classe en
quatre vues), 305 à 314 en 390 px.

### Étape 1 construite (9 octobre 2026)

Les écrans de [Mes classes et Nouveau projet](#mes-classes-et-nouveau-projet-6-octobre-2026),
la barre du haut, « Mes projets » et la connexion de l'élève sont construits
dans l'application tels que dessinés, à partir des jetons, des formes et des
textes de la maquette. Le système « Cahiers d'aventure » y est en place :
jetons dans `app/src/styles/jetons.css`, formes communes dans
`app/src/styles/formes.css` et `app/src/composants/`. Les polices sont
hébergées avec l'application. `npm run captures`, dans `app/`, refait les
captures des écrans construits.

**Écrans que la maquette ne dessinait pas, construits dans le système et
restés sans retour du porteur :**

| Écran | Disposition |
| --- | --- |
| Se connecter (« Entrée enseignant » jusqu'au 24 novembre 2026) | La disposition d'« Ouvrir la classe » : image à gauche, carte à droite. En tête, « Continuer avec Google », bouton à contour avec le signe de Google (décision du porteur, 9 octobre 2026) ; « ou » ; puis adresse, mot de passe, « Entrer », seul bouton plein, « Mot de passe oublié », et un lien vers l'entrée des élèves. Aucune commande d'inscription. Un compte Google inconnu : « Aucun compte ne correspond à cette adresse Google. » |
| Mot de passe oublié | La même carte : une adresse, « Recevoir le lien », puis une seule phrase, identique que l'adresse soit connue ou non. Le lien reçu mène à « Nouveau mot de passe ». |
| Mon compte | Panneau ouvert depuis le nom de l'adulte, dans la barre du haut : le nom affiché aux élèves, avec la phrase qu'ils liront, et « Se déconnecter ». Devenu une page le 21 octobre 2026 : voir [« Mon compte » en page](#mon-compte-en-page-21-octobre-2026). |
| Projet à l'étape 1 | L'en-tête du projet et ses quatre onglets, trois en mode personnel. Chaque onglet dit en une phrase à quelle étape du plan il se construit : texte provisoire. |
| Classe d'un projet | « Choisir une classe » comme dessiné ; quand une classe est choisie, « Changer de classe » à la même place, tant qu'aucun chapitre n'est attribué (F01-AC24). |
| Renommer la classe | Un dialogue : le nom, puis la case « Identifiant », qui suit le nouveau nom quand l'identifiant en était tiré, et « Enregistrer ». Dessous, une phrase : « L'identifiant de la classe ne change pas. », ou « L'affiche sera à réimprimer, et les étiquettes qui portent l'identifiant. » avec le lien « Garder « cm1cm2 » ». Un identifiant déjà pris est refusé sous la case (F06-AC84, AC85, 9 octobre 2026). |
| Nouvelle classe | Le panneau dessiné, avec une case de plus sous le nom : « Identifiant », remplie d'après le nom au fil de la frappe, et « Les élèves le tapent pour ouvrir la classe. Vous pouvez en écrire un autre. » (F06-AC85). La phrase du bas ne parle plus que du mot de passe. |
| Accueil de l'élève | « Bonjour Alice », « Mon travail », puis « Tu n'as pas encore de chapitre. Mme Laurent va t'en donner un. », ou « Le travail est fermé jusqu'à demain, 8 h 30. » hors des horaires. L'illustration est générique : celle du projet viendra avec « Mon travail », à l'étape 4. |
| Erreurs à l'entrée de la classe | « Ce n'est pas le bon identifiant ou le bon mot de passe. Regarde bien l'affiche. » et « Trop d'essais. Attends 5 minutes, ou demande de l'aide. » (révisé le 22 novembre 2026, « Entrer dans la classe ») |

**Retouches de l'essai du porteur, 9 octobre 2026.** Demandées sur
captures et faites le même jour :

- le nom affiché, « Il était une classe », dans le logo, l'entrée et
  le titre de l'onglet ;
- entrée enseignant : adresse et mot de passe d'abord, « ou », puis
  « Continuer avec Google » ; plus de phrase sous le titre ; au pied, sur
  une ligne, « Mot de passe oublié » et « Élève ? Entre dans ta classe » ;
- entrée des élèves : « Bienvenue dans ta classe », sans phrase sous le
  titre, bouton « Entrer », et au pied « Tu es enseignant(e) ? Entrée des
  enseignants » : l'écran tutoie de bout en bout ;
- un bouton qui attend une réponse garde sa taille et montre un cercle qui
  tourne à la place de son texte ; il ne s'envoie pas deux fois. Les
  panneaux qui enregistrent seuls disent « Enregistrement… » puis
  « Enregistré » ;
- après un refus, ce qui était écrit reste dans le formulaire : l'adresse de
  l'enseignant ; l'identifiant et le mot de passe de la classe pour l'élève ;
- inscription : une feuille de lignes numérotées à deux cases, « Prénom » et
  « Nom, facultatif », cinq lignes au départ, une ligne vide toujours
  prête, « Entrée » pour passer à la suivante, une croix pour effacer une
  ligne, et la phrase « Un élève par ligne. Vous pouvez aussi coller une
  liste. » (F01-AC33, AC34). Elle remplace la zone de texte lignée de la
  maquette ;
- à l'inscription, un envoi qui n'arrive pas laisse la liste à l'écran avec
  une phrase, au lieu de l'écran « Quelque chose n'a pas marché ».

**Écarts avec la maquette, à juger à l'essai :**

- l'identifiant et le mot de passe de la classe suivent la forme décidée le
  8 octobre et revue le 9 pour l'identifiant, que l'enseignant choisit et
  que l'application propose d'après le nom de la classe seul (« cm1cm2 »,
  « tigre nuage 42 »), sans les traits d'union de la maquette ;
- le mot de passe de la classe se tape en clair à l'entrée des élèves : il
  est sur l'affiche, un élève voit ses fautes de frappe, et le navigateur
  d'un poste partagé ne propose pas de le retenir ;
- l'aperçu des étiquettes montre toutes les feuilles, et non la première
  seule : ce qu'on voit est ce qui s'imprime ;
- un message dit « Le code d'Alice est changé » et non « de Alice » ;
- le retrait d'un élève se fait toujours d'un geste, avec « Annuler » :
  personne n'a encore de texte. Le dialogue de trois faits viendra avec les
  scènes, à l'étape 4 ;
- « Mes projets » montre « 0 % des scènes prêtes pour le livre » et pas de
  scènes à valider : ces comptes arrivent avec les scènes.

### Étape 2 : écrans arrêtés avant de construire (10 octobre 2026)

L'entretien du 10 octobre 2026, avant l'étape 2 du [plan](plan.md#étape-2--préparer-et-organiser-le-récit),
change ou ajoute les dispositions suivantes ; les règles sont en F02,
F03.1, F03.2, F06.1 et F10.1 des [spécifications](specifications.md). Le
reste des écrans de l'étape se construit tel que dessiné dans
[Organisation du récit reprise après critique](#organisation-du-récit-reprise-après-critique-6-octobre-2026)
et dans la ligne « Préparation » des dispositions par situation. Ces formes
sont proposées, à juger à l'essai de l'étape.

| Élément | Disposition |
| --- | --- |
| Déplacer une carte | La carte entière se tire : partie par son titre, chapitre et scène par leur carte. Le pointeur devient une main ; la carte tirée se soulève, les autres s'écartent pour montrer où elle se posera. Après le geste, un message : « « Le sanctuaire » est placé avant « La lisière ». Annuler ». « Monter » et « Descendre » quittent le menu de la scène. |
| Repère de prise | Demandé par le porteur : six petits points gris, en deux colonnes, discrets mais toujours présents ; avant la référence sur la carte de scène, en haut à gauche de l'image sur la carte de chapitre, devant l'image de la partie. Pas de bande sur toute la longueur. S'il alourdit l'écran, il est retiré et l'écran d'aide reste seul à dire que les cartes se déplacent. |
| Écran d'aide de « Parties et chapitres » | Une question de plus : « Comment changer l'ordre ? — Tirez une carte pour la déplacer. Un chapitre se pose aussi dans une autre partie. » |
| Corbeille du projet | Sous une scène ou un chapitre dont le parent est aussi supprimé, à la place de « Restaurer » : « Restaurez d'abord « La lisière ». » Après une restauration : « « Le sanctuaire » est restauré, avec ses 3 élèves. » |
| Départ supprimé | Dans le dialogue ou le message : « Le livre n'aura plus de départ. », suivi du lien « Choisir un autre départ ». Dans « À compléter » : « pas de départ du livre ». |
| Choisir le départ du livre | Un panneau : le champ « Rechercher une scène », puis les scènes trouvées sous leur chapitre, à sa couleur ; en choisir une ferme le panneau et dit « S002 « Le quai des brumes » est le départ du livre. Annuler ». |
| Carte du projet à la création | À la troisième question, à droite du titre et de la classe : la carte de « Mes projets », le titre s'y écrivant au fil de la frappe sur un visuel par défaut ; dessous, le lien « Choisir une image ». Sur téléphone, la carte passe au-dessus des cases. |
| Réglages à la création | Un chapitre ou une partie ajoutés s'ouvrent sur leur panneau, titre sélectionné ; l'image vient juste dessous, avec « Choisir une image » ; puis, pour un chapitre, la couleur et le résumé. |
| Choisir une image | Un panneau, le même partout : « Importer une image », seul bouton plein ; « Images du projet », en vignettes, absent tant que le projet n'en a pas ; « Visuels proposés », en vignettes, celui en place coché ; au pied, « Revenir au visuel par défaut » quand une image est choisie. Refus : « Cette image n'a pas pu être importée. Choisissez un fichier JPEG, PNG ou WebP de moins de 20 Mo. » |
| Page du chapitre, mode personnel | La page de l'enseignant sans « Attribuer des élèves », « qui s'en occupe » ni « Voir dans le Suivi » ; ni filtres, ni cases. |
| Page du chapitre, élève | La même page en lecture, sans menu ni ajout. Le profil « écriture et organisation » y a « Ajouter une scène », le déplacement et « Supprimer » sur une scène qu'il a créée. |
| Chapitre qui n'est pas le sien | La carte s'ouvre sur une fiche courte : l'image, le titre, « Ce chapitre n'est pas le tien. » et « Fermer ». |
| Aides IA | « M'aider à développer » et « Idées de parties » ne sont pas à l'écran avant l'étape 8. |

**Textes du guidage de la préparation,** repris de la maquette, à corriger
par le porteur à l'essai. En projet de classe, les questions disent
« notre » et la synthèse « Nous retenons… » ; en projet personnel, elles
disent « votre » et la synthèse « Je retiens… », sans atelier projeté.

| Rubrique | Question | Relances |
| --- | --- | --- |
| Univers | Où se passe notre histoire, et qu'a-t-elle d'étrange ? | À quelle époque ? · Qu'est-ce qui est dangereux, qu'est-ce qui est beau ? · Une règle magique ou mystérieuse ? |
| Personnages | Qui est notre héros, et qu'est-ce qui le rend unique ? | Quel âge a-t-il ? Que sait-il faire ? · De quoi a-t-il peur ? · Qui va l'aider, qui va le gêner ? |
| Enjeu | Que doit réussir notre héros, et que se passe-t-il s'il échoue ? | Qu'est-ce qui l'oblige à partir ? · Qu'est-ce qu'il risque de perdre ? |
| Grandes étapes, récit à choix | Par quels lieux passe notre aventure ? | Où commence-t-elle ? · Où le héros peut-il se perdre ? · Où se termine-t-elle ? |
| Grandes étapes, récit classique | Que se passe-t-il, du début à la fin ? | Comment l'histoire commence-t-elle ? · Qu'est-ce qui complique tout ? · Comment se termine-t-elle ? |

L'exemple de chaque rubrique, derrière « Voir un exemple », vient de
l'histoire de la maquette, « Les passeurs de brume » : un pays de lacs noyé
dans la brume ; Lou, dix ans, fils du dernier passeur, qui a peur de l'eau ;
retrouver son père avant que la dernière lanterne ne s'éteigne ; le port, la
forêt, la montagne. L'introduction du carnet, sans la mention de l'aide IA :
« Le carnet garde les décisions de la classe. Il sert de repère pendant
l'écriture. Remplissez seulement ce qui vous sert. »

**Bibliothèque de visuels :** aux cinq visuels du 30 septembre (forêt, mer,
montagne, cité, désert) s'ajoutent ceux que le porteur génère d'après des
prompts de lieux variés, dans le même style, format 3:2, l'animal et le
sujet dans les deux tiers supérieurs.

### Étape 3 : écrans arrêtés avant de construire (10 octobre 2026)

L'entretien du 10 octobre 2026, avant l'étape 3 du
[plan](plan.md#étape-3--écrire-une-scène-et-relier-les-choix), change ou
ajoute les dispositions suivantes ; les règles sont en F04.1, F04.3, F05,
F05.2, F08.2, F10 et F11.5 des [spécifications](specifications.md). Le reste
des écrans de l'étape se construit tel que dessiné dans
[Choix dans la scène et blocs protégés](#choix-dans-la-scène-et-blocs-protégés),
[Scènes voisines](#scènes-voisines-dans-la-page-de-scène),
[Objets, feuille d'aventure, actions de jeu et dé](#objets-feuille-daventure-actions-de-jeu-et-dé),
[Conflit de sauvegarde](#conflit-de-sauvegarde--écrans-de-f081-7-octobre-2026),
[Page de scène reprise après critique](#page-de-scène-reprise-après-critique-4-octobre-2026)
et [Côté élève repris après critique](#côté-élève-repris-après-critique-5-octobre-2026).
Ces formes sont proposées, à juger à l'essai de l'étape.

| Élément | Disposition |
| --- | --- |
| Déplacer un bloc | Demandé par le porteur : la phrase de choix, l'action de jeu, l'image en bloc et la note de l'enseignant portent dans la marge rouge le repère de prise des cartes (six petits points gris). Le bloc tiré se soulève, un trait montre où il se posera. « Monter » et « Descendre » quittent la fiche d'un choix et la rangée de commandes d'une action de jeu. Aucun repère devant un paragraphe de récit, ni pour l'élève « écriture et propositions ». |
| État de l'enregistrement | Dans le pied de la copie, pour l'élève comme pour l'adulte : « Enregistré » ou « Pas encore enregistré », sans bouton et sans clignoter à chaque enregistrement. |
| Versions précédentes | Sans écran dans la maquette. « Versions précédentes » dans le menu à trois points de la scène ouvre un panneau : la liste, nommée par la personne et le jour (« Avant les modifications d'Alice, mardi 6 octobre »), le texte de la version choisie en lecture, et « Mettre ce texte dans la scène ». Un seul bouton plein. |
| Note de l'enseignant | Sans écran dans la maquette. Un paragraphe sur le papier grisé des surfaces secondaires, dans la voix de l'outil, précédé de la légende « Note · pour vous seul, jamais imprimée » ; la marge rouge garde son rôle (ce qui n'est jamais imprimé). `/note` et bouton « Note » de la barre de la copie. |
| Fixer un numéro | Sans écran dans la maquette. « Fixer son numéro… » dans le menu de la scène ouvre une fiche à filet canard : « Ce passage porte le n° 41 », « Garder ce numéro » ou un champ pour en saisir un autre ; la phrase d'un numéro plus grand que le livre, le refus qui nomme la scène. Près de la référence : « n° 100 fixé ». |
| Image dans la copie | `/image` et bouton « Image » ouvrent une fiche : « Importer une image » ou les vignettes des images du projet, puis « Dans le texte » ou « Sur la ligne ». L'image en bloc activée s'entoure de canard et ouvre sa fiche dessous : largeur en segments (petite, moyenne, pleine largeur, pleine page) et pourcentage, « Remplacer l'image », « Ce que montre l'image », « Légende », « Supprimer ». La légende se lit sous l'image, centrée, en Vollkorn italique plus petit. |
| Recherche de l'élève | Le champ « Rechercher une scène » de « Parties et chapitres », repris sur la page d'histoire de l'élève ; résultats sous leur chapitre. |
| Mise en forme des élèves | Un interrupteur de plus dans les réglages du projet, sous la lecture ouverte, en mode classe seulement. |
| Rappel d'un texte gardé à part | La ligne de rappel de F08.1 se pose dans l'onglet Suivi, seule, en attendant le Suivi de l'étape 4. |

### Étape 3 construite (10 octobre 2026)

Les écrans de l'étape 3 sont construits dans l'application, en local, d'après
la maquette et les dispositions ci-dessus, puis repris le 11 octobre pour
les réglages des blocs : la copie et son pied, le texte
gardé à part, les versions précédentes, les choix dans la scène, le lien
caché, la note, les blocs préparés, les objets et l'action de jeu, les
images, les scènes voisines, la vue « Chemins », la recherche de l'élève.
Sans retour du porteur à ce stade ; leurs captures ne sont pas faites.

**Écarts avec ce qui était dessiné ou arrêté, à juger à l'essai :**

- **Barre de la copie :** elle porte, selon les droits, « Choix », « Action
  de jeu », « Objets », « Image », « Note », « Protéger », puis gras,
  italique et souligné. Sur un écran étroit elle passe sous le titre de la
  copie, sur une ligne à elle. « Protéger » devient « Retirer la
  protection » sans changer de largeur : la barre ne bouge pas quand le
  curseur change de paragraphe.
- **Case « Scènes voisines » :** à droite du titre de la copie, et non dans
  la barre, déjà chargée ; son changement est dit dans le bandeau.
- **Déplacer un bloc :** le repère de prise est dans la marge rouge, à
  gauche du bloc ; le bloc tiré pâlit sur place et un trait montre où il se
  posera. Il ne se soulève pas pour suivre le pointeur.
- **Fiches :** d'abord construites comme la maquette les dessinait, posées
  dans la copie sous le bloc concerné. Le porteur les écarte à l'essai, le
  11 octobre 2026 : voir
  [Panneau des réglages](#panneau-des-réglages-à-droite-du-texte-11-octobre-2026),
  plus bas. La fiche ouverte au clavier prend le curseur.
- **Action de jeu :** sous l'action où l'on écrit, « Formules… » et
  « Supprimer » seulement ; elle se déplace par son repère et se protège par
  le bouton de la barre.
- **Paragraphe protégé :** pour l'enseignant, un crochet et un cadenas dans
  la marge ; pour l'élève, un cadenas et la légende « Préparé par Mme
  Laurent » sous le bloc. Le « + » qui ouvre un paragraphe est un petit rond
  dans la marge, au-dessus du premier bloc fermé et entre deux blocs fermés.
- **Lien caché :** la zone « Hors du récit · jamais imprimé » est sous le
  texte, hors du cadre où l'on écrit ; chaque lien y est une ligne en
  pointillé, avec « Régler ce lien ». Dans la fiche de création, la forme se
  choisissait en deux segments, « Phrase de choix » et « Lien caché
  (énigme) » ; depuis le 11 octobre, c'est un lien discret au bas de la
  fiche ([Nouveau choix](#nouveau-choix-en-étapes-11-octobre-2026)).
- **Image, « Où mettre cette image ? » :** retouché le 10 octobre 2026 à
  la demande du porteur, qui ne trouvait pas clairs deux boutons suivis
  d'une phrase. Deux cartes côte à côte, chacune avec un petit schéma où
  l'image choisie se voit à sa place — entre des lignes de texte pour « Dans
  le texte », petite dans une ligne pour « Sur la ligne » —, son nom et une
  ligne d'explication.
- **Menu des commandes (« / ») :** d'abord coupé par le cadre du texte sur
  les dernières lignes, puis, le 10 octobre, contenu dans un cadre qui
  s'allongeait. Le porteur n'en veut pas : depuis le 11 octobre il sort du
  cadre et s'ouvre du côté où la fenêtre a la place
  ([Menus qui tiennent dans la fenêtre](#menus-qui-tiennent-dans-la-fenêtre-11-octobre-2026)).
  « Action de jeu » y dit « Ce que le lecteur fait sur sa feuille
  d'aventure », le nom de la feuille dans tout l'outil.
- **Image, réglages :** les segments « Petite », « Moyenne », « Pleine largeur » et
  « Pleine page », puis le pourcentage ; « Légende » avant « Ce que montre
  l'image », parce qu'elle se voit ; une image en pleine page porte dans la
  copie le repère « pleine page dans le livre ».
- **Scènes voisines :** les onglets sont des pastilles ; pour un élève, une
  voisine se nomme par son titre, sans référence.
- **Chemins :** d'abord une colonne par pas depuis l'entrée du chapitre ;
  refaite le 12 octobre 2026 en schéma de haut en bas
  ([Vue « Chemins » reprise](#vue--chemins--reprise-12-octobre-2026)) ; sur
  téléphone, une liste verticale.
- **Côté élève :** « Rechercher une scène » montre la référence des scènes,
  comme ses autres listes ; la scène d'un camarade se lit sans s'écrire, la
  prise en charge venant à l'étape 4.

**Construit sans écran dessiné,** d'après les dispositions de l'entretien :
les versions précédentes, la note de l'enseignant, « Fixer son numéro… », la
fiche « Image » et ses réglages, la fiche d'une image sur la ligne, la
recherche de l'élève, l'interrupteur de mise en forme.

#### Panneau des réglages, à droite du texte (11 octobre 2026)

La maquette posait la fiche d'un choix dans le texte, sous sa phrase
([Choix dans la scène et blocs protégés](#choix-dans-la-scène-et-blocs-protégés)),
et l'application l'avait reprise pour tous les blocs. À l'essai, le porteur
n'en veut pas : elle prend de la place, crée du défilement, déforme le
paragraphe, et il faut la chercher parce que toute la page bouge. Il propose
un panneau à droite et demande aussi de ne plus tenir la maquette pour seule
vérité. La règle est en
[F05.2](specifications.md#f05-panneau) ; sa forme, construite le même jour,
sans retour du porteur à ce stade :

- **Panneau de droite :** la fiche à filet canard, inchangée, dans la
  colonne de la consigne, qu'elle remplace le temps des réglages. Elle reste
  à l'écran quand le texte défile, sous la barre du haut, et défile en
  elle-même si elle dépasse l'écran. Aucun voile sur le texte : ce n'est pas
  une fenêtre. S'y ouvrent « Nouveau choix », les réglages d'un choix, d'un
  lien caché, d'une image, « Image » (importer ou reprendre, puis « Où
  mettre cette image ? »), « Nouvel objet », « Nouvelle formule » et « Fixer
  son numéro… », qui était sous l'en-tête de la scène.
- **Dans une colonne étroite,** les segments d'une fiche se rangent deux par
  deux, à largeur égale, et l'aperçu d'une image passe au-dessus de ses
  commandes.
- **Repère dans le texte :** le bloc réglé garde son entourage canard ; la
  phrase d'un choix en cours de création se lit à sa place, en attente
  ([Nouveau choix](#nouveau-choix-en-étapes-11-octobre-2026)) ; d'abord un
  simple trait canard, le même que pour un bloc qu'on tire.
- **Listes au curseur :** les objets et les formules d'action s'ouvrent sous
  la ligne du curseur, ou au-dessus quand la fenêtre n'a pas la place
  dessous, par-dessus le texte, dans le cadre du menu « / ». Les
  objets : un champ « Chercher un objet », la liste (nom dans la voix du
  récit, description en petit), puis « Créer un nouvel objet » pour l'adulte
  ou « Liste tenue par Mme Laurent » pour l'élève. Les formules :
  « Paragraphe vide, à écrire », les formules, puis « Ajouter une formule à
  la liste ». Flèches, Entrée, Échap ; un clic ailleurs referme.
- **Lien caché :** sa ligne en pointillé, sous le texte, ouvre le panneau
  « Lien caché · S003 La souche » au lieu de se déplier.
- **Écran étroit (moins de 860 px) :** le panneau monte du bas de l'écran,
  sur 62 % de sa hauteur au plus, par-dessus le texte.
- **Côté élève :** même panneau, à la place de « La consigne ».

**Confirmé en bloc par le porteur le 11 octobre 2026,** avec les précisions
des six lots (« ok pour tes décisions ») **:** un objet créé depuis la scène s'écrit
aussitôt dans le texte (« Créer et écrire dans le texte ») et une formule
ajoutée est aussitôt employée (« Ajouter et utiliser »), au lieu de revenir
à la liste ; écrire dans la phrase personnalisée qu'on règle ne referme pas
le panneau ; panneau ouvert, un bloc se déplace par son repère de prise, Alt
et une flèche demandant le curseur dans le texte ; l'aide sur l'accord d'un
nom d'objet (« de la clé », « sa clé »), qui figurait dans l'ancienne fiche,
n'est plus affichée.

#### Menus qui tiennent dans la fenêtre (11 octobre 2026)

Demandé par le porteur, d'abord pour le menu « / » et la liste des objets,
puis pour tous les menus, capture du menu d'une carte de chapitre coupé par
le bas de la fenêtre à l'appui : un menu s'ouvre vers le bas ou vers le
haut selon la place que laisse la fenêtre ; il ne sort pas de l'écran et ne
demande pas de faire défiler la page pour le lire. Il suggère un paquet
(« shadcn ? »). Retenu : Floating UI, le moteur de placement de shadcn, sans
shadcn lui-même, qui amènerait Tailwind et ses propres composants à côté des
styles de l'application ([architecture](architecture.md#réalisation-de-létape-3-10-octobre-2026)).

- **Règle de forme, pour tout ce qui s'ouvre près d'un repère** — menu à
  trois points, menu « qui s'en occupe », menu « / », listes d'objets et de
  formules, bulle d'un « i » : du côté habituel s'il y a la place, sinon de
  l'autre ; ramené dans la fenêtre s'il dépasse sur un côté ; jamais sous la
  barre du haut. Si ni le dessus ni le dessous n'ont la place, la liste
  défile en elle-même, pas la page.
- **Le côté retenu à l'ouverture est gardé** tant que le menu reste ouvert :
  il ne saute pas quand la liste raccourcit pendant qu'on y cherche.
- **Dans la copie,** le menu « / » et la liste des objets s'ouvrent sous la
  ligne du curseur, et non sous le paragraphe entier ; ils sortent du cadre
  du texte s'il le faut, sans l'allonger. Le menu « / » tient sur une ligne
  par commande, « Entrée » ne se lisant que sur la ligne qu'elle lancera.
- **À faire quand ils se construisent :** tout nouveau menu passe par le
  même placement (`src/composants/flottant.ts`).

#### Nouveau choix, en étapes (11 octobre 2026)

À l'essai, le porteur trouve la fiche « Nouveau choix » trop compliquée :
trop de texte, tout à l'écran d'un coup, le lien caché mis en avant alors
qu'il est exceptionnel, trois segments qui passent sur deux lignes
(« moche »). Il demande que les informations viennent au fur et à mesure,
et suggère des « i » pour alléger. Reprise le même jour, en local ; les
règles restent celles de [F05.2](specifications.md#f052--créer-et-modifier-un-choix-dans-la-scène).

- **Une question d'abord :** la fiche s'ouvre sur « Ce que fait le
  lecteur », seul, avec son exemple dans le champ. « Où mène ce choix ? »
  n'apparaît qu'une fois un libellé saisi.
- **Deux issues, sur une ligne :** « Scène existante » et « Nouvelle
  scène », à largeur égale. Scène existante : un champ de recherche et la
  liste, sans menu des chapitres (sans recherche, les scènes du chapitre ;
  avec, tout le livre) ; un clic sur une scène, ou Entrée, crée le choix,
  sans bouton de plus. Nouvelle scène : le titre, prérempli du libellé, et
  « Créer le choix et la scène » ; « Dans un autre chapitre… » ne montre le
  choix du chapitre que demandé. Sans autre scène à choisir, les segments
  ne s'affichent pas.
- **« Décider plus tard »** est un lien discret sous les issues ; il crée le
  choix aussitôt, et c'est le message qui dit qu'il bloquera le PDF
  définitif, avec « Annuler ».
- **« Lien caché (énigme)… »** est un lien discret au bas de la fiche, pour
  l'adulte seul ; il ouvre « Nouveau lien caché », d'où « Retour au choix »
  ramène au libellé déjà saisi.
- **Deux « i » :** « Que faut-il écrire ici ? » à côté de « Ce que fait le
  lecteur », « Qu'est-ce qu'un lien caché ? » à côté du lien. Les phrases
  d'aide, le rappel des touches et l'aperçu de la phrase quittent la fiche.
- **La phrase en attente, dans le texte :** à la place qu'elle prendra,
  entre deux filets en pointillé canard, sur fond canard pâle, le signe du
  choix dans la marge et « Nouveau choix » à droite. Elle montre
  « Traverser le pont : rends-toi au … » en gris tant que rien n'est saisi,
  puis le libellé tapé, lettre après lettre. Sur une ligne vide, elle en
  prend la place. Rien pour un lien caché, qui n'ajoute pas de phrase.

- **L'action de jeu en attente,** demandée ensuite par le porteur : quand
  la liste des formules est ouverte, le cadre de l'action se lit à sa
  place, en pointillé canard, sous « Nouvelle action de jeu ». Il porte
  « Ce que le lecteur fait sur sa feuille d'aventure » en gris, puis la
  formule surlignée dans la liste, ou celle qu'on saisit dans « Nouvelle
  formule ». La liste s'ouvre contre lui.

- **Le signe devant une action de jeu,** demandé par le porteur
  ([F04.2](specifications.md#f042--objets-de-lhistoire),
  F04-AC40) : sous l'action où l'on écrit, avant « Formules… » et
  « Supprimer », quatre petits boutons côte à côte — crayon, dé, sac,
  cœur —, celui qui sert en graphite ; chacun dit son
  usage au survol (« Dé : à lancer »). Le signe choisi remplace le crayon
  dans le cadre de l'action.
- **Le signe d'une formule,** demandé ensuite (F04-AC41) : dans la
  préparation, chaque formule se lit précédée de son signe ; les quatre
  boutons se retrouvent à côté de « Nouvelle formule », dans la correction
  d'une formule et dans le panneau « Nouvelle formule » de la scène. La
  liste des formules, dans la scène, montre le signe devant chaque ligne,
  et l'action en attente le porte.
- **Scène existante, la liste proposée** (F05-AC56, décidé par le porteur
  après discussion) : le filtre et, à sa droite, un bouton au signe du
  cahier qui ouvre un autre chapitre, rangé sous sa partie — le menu du
  système, posé sur le bouton, qui se teinte de canard quand on n'est plus
  dans le chapitre de la scène. Dessous, une seule liste : « Proposées
  d'après l'action », cinq scènes au plus dont trois d'autres chapitres,
  puis « Ce chapitre ». Ces deux petits titres ne se montrent que s'il y a
  des propositions, ou si un autre chapitre est ouvert, dont le nom
  remplace alors « Ce chapitre ». Hors du chapitre : sous le titre de la
  scène, une flèche qui sort et le nom du chapitre, à la place de
  « raccord · », qui reste dans la bulle au survol.
- **« Où mettre cette image ? », les deux cartes :** au survol, la carte se
  teintait de canard, comme une case cochée ; le pointeur étant déjà dessus
  quand elles apparaissent, le porteur croyait « Dans le texte » déjà
  choisie et ne voyait pas qu'il fallait cliquer. Le survol soulève
  maintenant la carte sans la teinter, et une flèche suit son nom, comme sur
  « Ouvrir ».
- **Image posée :** la fiche « Image » ne se referme plus sur la pose ; les
  réglages de l'image s'ouvrent à sa place (largeur, légende, « Ce que
  montre l'image »), en bloc comme sur la ligne. Se remettre à écrire les
  referme, comme toujours. Demandé par le porteur.
- **Listes au clavier :** la ligne surlignée aux flèches reste à l'écran,
  la liste défilant jusqu'à elle (formules, objets, scènes d'un choix) ;
  rien ne défile quand c'est la souris qui surligne.

- **Les réglages d'un choix, repris sur décision du porteur** (F05.2 ;
  F05-AC22, AC23, AC25, AC57). Sa capture montrait un nom de scène coupé sur
  quatre lignes entre un numéro et deux boutons, et une phrase qu'il fallait
  aller lire à gauche. Le panneau porte maintenant trois rubriques :
  - « Ce que fait le lecteur », le libellé ; un « i » dit à quoi il sert
    encore quand la phrase est modifiée.
  - « Destination » ou « Destinations », avec un « + » rond à droite
    (« Ajouter une destination » au survol). Chaque destination est une
    ligne : son numéro et son titre, sans référence, puis « Changer… »
    dessous, et « Retirer » à partir de deux. À partir de deux aussi, le
    repère de prise habituel, pour l'ordre. Survoler une destination fait
    ressortir son numéro dans la phrase.
  - « La phrase », un « i », la mention « modifiée » quand elle l'est, et à
    droite une flèche ronde. La phrase s'écrit dans un cadre, dans la voix
    du récit, ses numéros en pastilles qui ne s'effacent pas au clavier ;
    les flèches passent d'un côté à l'autre d'un numéro.
  - Au pied : « Cacher ce choix (énigme) » en lien discret, « Supprimer ce
    choix ».
  Après la création d'un choix, le panneau ne se referme plus : il passe à
  ces réglages. Dans le texte, la phrase est un bloc qu'on clique ; le
  bouton « Régler ce choix » et le cadre d'écriture qu'elle portait
  disparaissent. Le repère à côté d'elle donne le titre de la scène, sans
  référence.

**Avis donné au porteur, qui demandait si la destination ne devrait pas
venir avant la phrase :** non. Le libellé est ce que l'auteur a en tête en
finissant sa scène, il sert de titre à une scène qui n'existe pas encore,
et le titre d'une scène existante (« Le pont ») ne donne pas une phrase
(« Traverser le pont »). Ce qui pesait était l'empilement, pas l'ordre.

**À confirmer par le porteur :** la destination demandée seulement après
le libellé ; les quatre signes retenus (crayon, dé, sac, cœur) et leurs
phrases au survol ; les deux petits titres de la liste et le signe du
cahier pour les chapitres ; cinq scènes proposées au plus ; dans les
réglages d'un choix, le numéro ajouté à la fin de la phrase, la flèche ronde
grisée avec plusieurs destinations, le titre « scène, sans titre » précédé
de la référence quand la scène n'en a pas ; « Décider plus
tard » qui crée sans avertir avant ; le texte des deux bulles ; le numéro
laissé à « … » dans la phrase en attente tant que le choix n'est pas créé ;
sur un écran étroit, où le panneau monte du bas, la phrase en attente peut
se trouver dessous. La référence des scènes reste affichée dans le reste
de l'outil (messages, scènes voisines, plan) : le porteur décide le
11 octobre de garder cela « comme actuellement ».

#### Vue « Chemins » reprise (12 octobre 2026)

La vue construite à l'étape 3 rangeait les scènes en colonnes, de gauche à
droite, les choix écrits dans les cartes. Le porteur, qui ne l'avait vue que
sur des chemins très simples, ne s'en disait pas convaincu ; il décide le
11 octobre de la refaire avec React Flow et dagre
([F03.1](specifications.md#f031--histoire-parties-chapitres-et-scènes),
« Vue Chemins à reprendre »). Elle est refaite le 12 octobre, en local, et
jugée sur un chapitre d'essai de trente-deux scènes et quarante-neuf choix,
« Le marais des feux follets » (`npm run chemins:essai`). Dans l'application,
elle remplace les dispositions que la maquette propose pour « Chemins » ; la
maquette, elle, garde l'ancienne.

Décidé le 10 novembre 2026 : l'adulte y construit aussi le plan du chapitre
et y demandera des blocs de scènes
([F03.1](specifications.md#f03-construire),
[F13.7](specifications.md#f137--bloc-de-scènes-depuis-le-schéma)). Les
gestes à la main sont construits le même jour : [Construire dans
« Chemins » : écrans construits](#construire-dans--chemins---écrans-construits-10-novembre-2026).
Les écrans du bloc de scènes ne sont pas dessinés.

| Élément | Forme retenue |
| --- | --- |
| Sens et place | De haut en bas, sur toute la largeur de la fenêtre, d'un bord à l'autre, sur un fond de feuille. La page défile normalement : le schéma prend sa hauteur, la molette ne s'y arrête pas. |
| Carte | Petite (178 points) : le titre sur deux lignes au plus, sans référence ; le tampon d'état ; le dos à la couleur du chapitre. En tête, une bande « Départ du livre » ou « Fin de l'histoire » ; au pied, en ambre, « Rien n'y mène », « Sans suite ». « Ouvrir » ne se montre qu'au survol, au clavier ou sur la carte cliquée. |
| Flèches | À angles droits arrondis. Un trait descend tout droit entre les cartes et ne se déplace de côté qu'entre deux rangs, chacun sur sa propre ligne : il ne passe jamais sous une carte, et deux traits ne se confondent pas. Un retour en arrière remonte et arrive par le bas de la carte ; depuis le 13 octobre 2026, sur un retour du porteur qui voyait mal le sens des flèches, il est plus sombre et un peu plus épais, son libellé cerné de graphite porte une petite flèche vers le haut, et toutes les pointes de flèche sont plus grandes. Pas de couleur de plus : chacune a déjà son rôle. Un lien caché est en pointillé. |
| Libellés | Sur la flèche, dans une petite pastille, deux lignes au plus ; « Lien caché » avec la clé. En entier, sur fond canard, pour la scène survolée ou cliquée : la pastille garde sa largeur et gagne en hauteur, sans recouvrir ses voisines (corrigé le 13 octobre 2026 : elle s'élargissait sur une ligne). Masqués après « Tout voir ». |
| Scène cliquée | Cadre graphite ; ses flèches en canard, les autres effacées, les cartes voisines gardées nettes. « Échap » ou un clic à côté n'en montre plus aucune. |
| Autres chapitres | Une pastille au nom du chapitre, avec la flèche qui sort ; « depuis… », avec la flèche qui entre, au-dessus de la scène où l'on arrive. Elle se clique et ouvre ce chapitre dans la même vue, la scène d'arrivée entourée de canard. |
| Choix qui n'arrive nulle part | Une pastille ambre au bout de la flèche : « Sans destination », « Scène supprimée ». |
| « À regarder » | Une ligne en tête, point ambre, chaque compte en lien : « 1 choix sans destination », « 2 scènes où rien ne mène »… Puis deux petits boutons à chevron, vers le haut et vers le bas, autour d'un compteur : « – / 6 », puis « 3 / 6 ». Le cas désigné vient au milieu de l'écran, choisi comme par un clic (cadre graphite, ses flèches en canard, le reste effacé) ; pour un choix, la pastille au bout de sa flèche est encadrée. Le compte de la sorte en cours passe en graphite. Demandé par le porteur le 13 octobre 2026, à la place d'un clic qui entourait un instant. Absente quand rien n'est à regarder. |
| Taille | « Tout voir », « − », « + », à droite de la ligne « À regarder », qui reste collée sous la barre du haut. « Taille lisible » apparaît dès qu'on a changé la taille. Une bulle « Comment lire ces chemins ? ». |
| Tout voir | Le chapitre entier dans la fenêtre. Les cartes ne se lisent plus : au survol, une bulle sombre dit le titre ; au clic, elle ajoute « Ouvrir ». |
| Mini-carte | En bas à droite, quand le schéma dépasse deux écrans : les cartes en gris, le départ en canard, les fins en brun, ce qui est à regarder en ambre, et le cadre de ce qu'on voit. Un clic y conduit. |
| Scènes que rien ne relie | Rangées en lignes sous le schéma, dans l'ordre du plan. |
| Élève | Le même schéma, sans référence, sans marque sur les scènes, les autres chapitres nommés sans lien. |
| Téléphone | La liste d'avant, les scènes l'une sous l'autre, avec la ligne « À regarder » et les marques en ambre. |

**Mesuré sur le chapitre d'essai, en 1 366 × 768** (V15) : la vue d'avant
faisait 2 648 points de large, soit deux écrans à faire défiler de côté,
avec 30 croisements et 3 traits passant sous 10 cartes ; la nouvelle tient
dans la largeur à 85 % environ de sa taille, sur deux écrans et demi de
haut, avec 9 croisements et aucun trait sous une carte.

**Premier retour du porteur, le 13 octobre 2026 :** « pas mal du tout » ;
deux reprises demandées et faites le même jour, les libellés entiers et le
parcours de « À regarder ». Il propose aussi de pouvoir déplacer les cartes
le temps de la visite, par leur bord coloré, pour y voir plus clair :
recommandé de juger d'abord les libellés corrigés, le déplacement défaisant
le tracé des flèches autour de la carte déplacée ; non décidé.

**Confirmé par le porteur le 13 octobre 2026 :** les libellés sur deux
lignes, les scènes sans chemin rangées sous le schéma plutôt qu'au-dessus,
la vue de l'élève sans marque sur les scènes.

**Confirmé par le porteur le 14 octobre 2026,** à l'entretien de l'étape 5,
en bloc : les autres précisions de F03.1, « Vue Chemins reprise » ; l'ambre
pour tout ce qui est à regarder ; « Ouvrir » montré au survol seulement ; la
bulle « Comment lire ces chemins ? ». Décidé le même jour, à construire à
l'étape 5 : la mini-carte, toujours automatique, se replie d'un clic et
reste repliée ; « Tout voir » ne change pas ; les cartes ne se déplacent
pas ; l'élève voit le départ, les fins et « Sans suite » ; « Sans
destination » passe en ambre dans l'éditeur ; chaque point de « Vérifier
les chemins » mène ici par « Voir dans les chemins ».

**Ce qui reste perfectible,** dit au porteur :

- **La hauteur.** Écrire les choix sur les flèches demande un rang de
  libellés entre deux rangs de cartes : trente-deux scènes font plus de
  deux écrans. C'est le prix de cartes sans liste de choix.
- **« Tout voir » sur un long chapitre.** Le schéma entier tient dans la
  fenêtre, mais à un quart de sa taille : on voit la forme du récit et ce
  qui est à regarder, on ne lit plus rien sans la bulle.
- **La mini-carte** recouvre le coin bas droit du schéma.
- **Un chapitre très serré.** Quarante scènes à deux ou trois choix
  chacune, toutes reliées de près, restent lisibles carte par carte mais
  comptent une centaine de croisements, et dépassent la largeur d'un écran
  de 1 024 points à la taille lisible : il faut alors défiler de côté ou
  « Tout voir ».
- **« Sans destination »** est en ambre ici et en brique dans l'éditeur,
  où il bloquera le PDF : deux couleurs pour une même chose. Décidé le
  14 octobre 2026 : l'ambre partout, le brique au Livre seulement, quand le
  point bloque.
- **Non vérifié :** une tablette réelle (le doigt qui fait défiler la page
  et le toucher d'une carte sont essayés en tactile simulé, dans Chromium),
  Firefox et Safari, un lecteur d'écran au-delà du clavier (Tab, Entrée,
  Échap, « Ouvrir »).


#### Construire dans « Chemins » : écrans construits (10 novembre 2026)

*Le cadre, le panneau, le bandeau, « Recentrer » et la phrase d'aide décrits ici sont remplacés le 11 novembre 2026 par [« Chemins » en atelier](#-chemins--en-atelier--écrans-construits-11-novembre-2026).*

Sans maquette. Conçus avec le skill impeccable, en prolongeant la vue reprise
du 12 octobre (mêmes cartes, mêmes couleurs, mêmes mots que la copie), puis
critiqués en deux lectures séparées sur 26 captures (`app/test-results/captures/construire-chemins/`,
en 1 440 × 900 et 1 366 × 768). Règles : [F03.1](specifications.md#f03-construire) ;
précisions, confirmées en bloc par le porteur le 10 novembre 2026 : [plan](plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026).
Le lot 1 (l'ajout venu du plan) n'a aucun écran : rien ne s'affiche quand un
choix arrive dans une copie ouverte.

| Élément | Forme retenue |
| --- | --- |
| Le « + » | Un rond de trente points, cerné de canard, sous le bord de la carte, au milieu, là d'où partent ses flèches ; la même taille à l'écran quelle que soit celle du schéma. Il se montre sous la carte survolée ou cliquée, et reste sous une scène « Sans suite ». Plein, en canard, pendant le geste. Absent après « Tout voir ». |
| Deux gestes | Cliqué : la bulle d'une nouvelle scène. Tiré : un trait en pointillé canard suit le pointeur et s'accroche au haut de la carte visée, cernée de canard ; près d'un bord, la page ou le cadre défile. Lâché sur une carte, la bulle du lien ; ailleurs, rien. « Échap » abandonne. |
| La bulle | À côté de la carte, pas dessous : ses choix déjà posés restent visibles. En tête, le titre de la scène d'où l'on part et une flèche (et la scène d'arrivée pour un lien). « Ce que fait le lecteur », avec l'exemple de la copie ; « Nouvelle scène », dont le titre proposé suit le choix tant qu'on ne l'écrit pas ; « Relier plutôt à une scène existante » remplace le titre par la liste des scènes du chapitre. « Annuler », et le seul bouton plein : « Ajouter » ou « Relier », éteint tant que le choix est vide. Entrée valide. |
| Le lien en attente | Tant que la bulle demande son libellé, le trait en pointillé reste dessiné entre les deux cartes. |
| Le panneau | 304 points, fixé au bord droit, sous l'en-tête des chemins, jamais plus haut que la fenêtre. En tête : la référence, le tampon d'état, « Enregistré », la croix. Puis « Titre », « Ses choix » — chacun avec sa destination et sa corbeille, « Ajouter un choix » à droite du titre ; remontés sous le titre le 10 novembre 2026 à la demande du porteur : ce sont le plan, et la liste les poussait hors de vue en 768 px —, « Consigne » (facultative, avec le micro, trois lignes qui grandissent avec le texte), « ✦ Formuler » et, en classe, la liste de vérification, comme dans la page de scène (ajoutés à sa demande le même jour), et au pied « Supprimer la scène » (discret, brique au survol) et « Ouvrir ». Un chapitre qui tient à sa gauche s'y centre ; sinon le cadre défile jusqu'aux cartes qu'il couvre, et se décale de lui-même si la carte cliquée est dessous. |
| Un choix dans le panneau | Son libellé en gras, sa destination dessous (« S012 « Tourbière… » », un autre chapitre, ou en ambre « Sans destination », « Scène supprimée ») ; un lien caché porte la clé et n'a pas de corbeille. Le libellé cliqué sur sa flèche teinte sa ligne un instant. |
| Le bandeau du chapitre | Une ligne basse, la même dans « Scènes » et « Chemins » (demandé par le porteur, 10 novembre 2026 : le haut de page forçait à défiler pour voir même un petit schéma, puis les onglets sautaient d'une vue à l'autre) : une vignette de 96 points, le titre en 1,45 rem, sa ligne et les élèves à la suite, les commandes en rang à droite, les trois points au bout ; sous 1 060 points de large, les commandes passent sous le titre ; sur un téléphone, une vignette de 72 points. Les onglets « Scènes / Chemins » sont au même endroit dans les deux vues, seul le dessous change. Un chapitre sans scène a le même bandeau depuis le 11 novembre 2026 (il gardait le grand). En 1 366 × 768, la première carte passe à 263 points du haut de la fenêtre. |
| Le cadre | 480 points de haut au moins, le schéma compris, pour l'adulte comme pour l'élève (retouche du porteur, 10 novembre 2026) : un petit chapitre ne fait plus un bandeau plat ; le panneau y tient sans que le cadre grandisse ; un clic dans le vide sous les cartes referme le panneau. |
| L'écran qui ne bouge pas | Après un geste : la même taille, la carte d'où l'on part au même point ; les autres glissent en un quart de seconde, la nouvelle apparaît, les flèches reviennent en fondu. Un titre ou une consigne changés ne font rien clignoter. « Recentrer », en lien, quand le schéma a dû être poussé dans son cadre ; depuis le 10 novembre 2026 (le porteur voyait un grand vide au-dessus d'un petit schéma), la poussée se rend d'elle-même : sans mouvement au défilement, pour la part hors de la vue, sinon en glissant (0,26 s) quand le panneau se referme ou que le pointeur quitte le schéma et son panneau ; « Recentrer » ne se montre plus que le temps du geste. |
| Les messages | La phrase habituelle au bas de l'écran, avec « Annuler » : « S040 « La vase profonde » est ajoutée. », « Le choix « Traverser » mène à S012 « … ». », « Le choix « … » est supprimé. ». |
| L'aide | Une phrase à droite de la bascule « Scènes / Chemins », à la place de « rien ne se règle ici » : « Le « + » sous une scène ajoute la suite ; tiré jusqu'à une autre scène, il les relie. » ; le détail dans la bulle « Comment lire ces chemins ? ». |
| Élève, téléphone | Inchangés : ni « + », ni lien, ni panneau. |

**Les deux lectures** donnent 23/40 chacune, sans point bloquant. Corrigé
aussitôt, sans nouvelle mesure : le « + » invisible au repos et trop petit
(il est à taille fixe, sorti de la carte, permanent sous « Sans suite », et
une phrase l'annonce) ; la bulle qui couvrait la carte d'origine ou ses choix
(à côté, avec son en-tête) ; la carte créée qui naissait estompée (le panneau
suit la scène d'où part le geste) ; le petit chapitre couvert par le panneau ;
« Taille lisible » qui surgissait après un geste ; « Supprimer » sans objet ;
« Enregistré » qui déplaçait les boutons ; le titre proposé en gris, pris pour
un exemple ; le lien de la bulle sans verbe ; la bulle du lien qui débordait ;
la carte visée qui s'allumait tout entière ; « Ajouter un choix » absent après
« Tout voir ».

**Réglé le même jour, sur l'accord du porteur :** la scène qui n'a que des
choix reste « Texte vide » ([F06.5](specifications.md#f06-texte-vide)) ; les
deux lectures la voyaient passer « En cours » sans une ligne de récit.

**Laissé en l'état,** et dit au porteur dans le plan : le libellé et la
destination d'un choix ne se modifient pas d'ici ; la confirmation de
suppression nomme les scènes par leur seule référence (dialogue d'avant) ;
le « + » et le « − » de la taille voisinent avec le « + » des cartes ; les
titres d'un grand chapitre sont petits à la taille lisible (vue d'avant).

#### Bloc de scènes : écrans construits (11 novembre 2026)

*Le cadre, le panneau, le bandeau, « Recentrer » et la phrase d'aide décrits ici sont remplacés le 11 novembre 2026 par [« Chemins » en atelier](#-chemins--en-atelier--écrans-construits-11-novembre-2026).*

Sans maquette. Conçus avec le skill impeccable dans le prolongement des
écrans du lot 2 (même panneau, mêmes cartes), puis critiqués en deux lectures
séparées sur 14 captures (`app/test-results/captures/bloc-de-scenes/`, en
1 440 × 900 et 1 366 × 768, IA simulée). Règles :
[F13.7](specifications.md#f137--bloc-de-scènes-depuis-le-schéma) ;
précisions à confirmer : [plan](plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026).

| Élément | Forme retenue |
| --- | --- |
| L'entrée | « ✦ Construire avec l'IA », pastille d'IA dans la barre du schéma, à gauche de « Tout voir », toujours en vue (ajoutée le 11 novembre 2026 : le porteur ne trouvait pas l'entrée du panneau) ; le même « ✦ Construire avec l'IA » sous « Ses choix » dans le panneau de la scène (d'abord « Construire la suite » : un seul nom pour une seule action, à sa demande) ; dans un chapitre vide, « ✦ Construire avec l'IA » à côté de « Ajouter une scène ». |
| Le panneau | Étroit, comme celui d'une scène, tant qu'on écrit la demande ; large dès que la proposition est dessinée (à sa demande, le même jour : le grand cadre était « bizarre » pour la seule demande). Large depuis le 11 novembre 2026 (le porteur trouvait l'espace de travail « vraiment petit ») : toute la hauteur de la fenêtre, par-dessus l'en-tête du chapitre, et 44 % de la largeur (entre 460 et 660 points) ; la colonne de navigation se replie en icônes le temps du bloc, sans toucher au choix gardé, et le schéma garde la moitié gauche, la scène d'origine et le bloc cadrés à gauche du panneau. D'abord à la place de celui de la scène, même largeur ; en tête, sur canard pâle, « ✦ Construire avec l'IA » et la croix. « La suite de S001 « … » » (ou « Le début du chapitre »), la demande en trois lignes qui grandissent, avec le micro et un exemple dans le champ vide ; « Réglages » en lien à gauche, « ✦ Proposer » à droite ; pendant l'attente, « L'IA dessine… » et une phrase sous le bouton. |
| Les réglages | Repliés sous « Réglages » : « Consignes : Avec leur liste de vérification / Sans : les titres seuls ». « Ce qui manque à ma demande » est retiré le 11 novembre 2026 (« Affiner » le remplace). |
| Ajouter ou affiner (11 novembre 2026, F13-AC44) | Au pied, sous la ligne du total, deux boutons en rang : « ✦ Affiner », pastille d'IA, à gauche, et « Ajouter 4 scènes et 3 choix », plein, qui prend le reste de la largeur. « Affiner » ouvre, au-dessus des fiches, un cadre canard très pâle au trait canard : « Qu'est-ce qui ne va pas, ou que voulez-vous en plus ? » (champ de deux lignes, dictée), puis « Et les questions de l'IA · facultatif », chaque question suivie de ses réponses toutes prêtes en puces arrondies (choisie : fond canard pâle et contour, sans gras, qui élargirait la puce et ferait sauter la rangée) et d'un champ « Ou une autre réponse » ; « ✦ Refaire la proposition » et « Fermer ». Le cadre vient sous les yeux, le curseur dans le champ. Ce qui a été précisé reste écrit au-dessus des fiches (« Vos précisions : … »). |
| La proposition sur le schéma | Cartes au bord en pointillé canard, fond canard très pâle, titre en canard foncé, « ✦ Proposée » au pied, sans tampon ni « Ouvrir » ; flèches en pointillé canard, libellés sur canard pâle. La scène d'origine cerclée de canard. Le bloc entier à l'écran. |
| La proposition dans le panneau | Depuis le panneau large : une rangée par scène d'où partent des choix (« Depuis S001 « … » », puis chaque nouvelle scène qui a les siens), des fiches côte à côte dans l'ordre du schéma ; chaque fiche dit ce que fait le lecteur, puis le titre, la consigne et la liste, visibles d'emblée, la liste resserrée ; un chemin vers une scène existante, une petite fiche qui la nomme. Avant : « ⬚ 2 scènes et 3 choix proposés », « Retouchez si besoin, puis ajoutez. » ; en tête, la case décochée « Donner aussi une consigne à S001 « … » » ; puis le bloc en arbre, dans l'ordre du schéma : chaque choix (libellé à récrire), sa nouvelle scène (titre à récrire, corbeille, « Consigne et liste » repliée) et, retrait pointillé, ses propres choix ; un choix vers une scène existante la nomme. Les textes se récrivent sur place, soulignés au repos, cadrés au survol. |
| Le pied | « Le chapitre aura 5 scènes. » et « Abandonner » (d'abord « Laisser », ambigu à côté d'« Ajouter ») sur une ligne ; dessous, toute la largeur, le seul bouton plein : « Ajouter 2 scènes et 3 choix » (« …, 3 choix et 1 consigne » si la case est cochée). |
| Les messages | « « Le ruisseau » est retirée de la proposition. », « Proposition abandonnée. », « 2 scènes et 3 choix ajoutés. », chacun avec « Annuler ». |
| Chapitre vide | Sans schéma, un cadre en pointillé « La proposition de l'IA se dessinera ici. », à gauche du panneau ; les boutons de taille masqués. |
| Les questions (lot 4) | En tête de la proposition, dans un cadre en pointillé canard pâle : « Pour mieux répondre » (facultatif), chaque question et son champ, « ✦ Redessiner avec mes réponses » éteint tant que rien n'est écrit ; après, une ligne cochée « Vos précisions : … ». |
| Ce que l'IA invente (lot 4) | « Imaginée, à vérifier » en pastille cernée de canard sur la carte, « Imaginée par l'IA, à vérifier » sous le titre dans le panneau. |
| Une demande trop large (lot 4) | La phrase de l'IA sur canard pâle au-dessus du bloc ; après l'ajout, le reste dans le champ, « Cliquez dans le schéma la scène d'où continuer. » en bandeau canard, les scènes ajoutées cerclées. |
| L'exemple du champ vide | Une demande entière, tirée parmi trois à chaque ouverture (trois chemins, une jonction, une fin). Les formes en exemple (trois pictogrammes) ont été construites puis retirées après la critique. |

**Les deux lectures** donnent 28/40 (informée) et 24/40 (indépendante), sans
point bloquant. Corrigé aussitôt, sans nouvelle mesure : le panneau qui
listait le bloc dans l'ordre inverse du schéma ; la consigne de la scène
d'origine cachée au bas du panneau ; le bouton plein coupé ; « Laisser » et
le retrait d'une scène sans retour ; « Redessiner » grisé sans raison ; les
champs qui ne se lisaient pas comme des champs ; les réglages obscurs ; la
scène existante rejointe par le bloc restée hors de l'écran ; les boutons de
taille sans schéma.

**Lot 4, deux lectures** sur 21 captures : 28/40 (informée) et 25/40
(indépendante). Les deux jugent les formes en exemple de remplissage :
retirées. Corrigé aussi : le choix de la scène d'où continuer (bandeau canard,
scènes ajoutées cerclées), la réponse qui disparaissait, l'invention qui se
confondait avec « Proposée », les titres coupés dans le panneau.

**Laissé en l'état :** une scène du chapitre peut passer sous le panneau
quand dagre réordonne le schéma (limite des lots 1 et 2) ; le panneau d'une
grande proposition se fait défiler ; le message d'un geste reste huit
secondes, comme partout, même si un autre geste suit.

#### « Chemins » en atelier : écrans construits (11 novembre 2026)

Sans maquette. Conçus avec le skill impeccable (surface de travail : précision
et retenue, les formes déjà connues gardent leur place), dans le prolongement
des deux sections précédentes, puis critiqués en deux lectures séparées sur
38 captures (`app/test-results/captures/chemins-atelier/`, en 1 366 × 768,
1 440 × 900, 1 024 × 768, téléphone et poste d'élève, IA simulée). Règles :
[F03.1](specifications.md#f03-atelier), F03-AC58 à AC61 ; précisions à
confirmer : [plan](plan.md#construire-dans--chemins--et-bloc-de-scènes-f031-f137-10-novembre-2026).
Cette section remplace, dans les deux précédentes, ce qui touche au cadre, au
panneau, au bandeau, à « Recentrer » et à la phrase d'aide.

| Élément | Forme retenue |
| --- | --- |
| Le cadre | D'un bord à l'autre de la page, de son haut jusqu'au bas de la fenêtre (420 points au moins) ; fond de feuille grise, un trait en haut. Le pointeur est une main ouverte sur le fond, fermée pendant qu'on tire, un doigt sur les cartes. À l'ouverture : la taille lisible, le schéma au milieu de la largeur, son haut à 28 points du haut du cadre. |
| Les commandes sur le cadre | En haut à droite, « ✦ Construire avec l'IA », pastille d'IA sur fond de feuille, en état « plan » seulement (au travail, le panneau de la scène porte le même bouton). En bas à droite, un bloc « Tout voir », « − », « + » sur fond de feuille, cerné ; « Taille lisible » prend la place de « Tout voir » tant qu'on est en dessous de cette taille ; au-dessus de lui, la mini-carte (120 × 132 points au plus), avec sa croix pour la replier (demandé par le porteur le 11 novembre 2026 : la mini-carte était dessous ; les boutons, dans le coin, ne bougent plus quand elle paraît ou se replie). La mention de React Flow passe en bas à gauche. |
| Le plan | Colonne de navigation ouverte, schéma sur toute la largeur. |
| Le travail | La colonne en icônes ; l'espace de travail à droite, 44 % de la fenêtre (entre 440 et 660 points ; 58 % au plus sous 1 000 points), fond de feuille, un trait à gauche sur toute sa hauteur, en-tête compris (retouche du porteur, 11 novembre 2026 : l'en-tête gris, sans bord, se confondait avec le fond du schéma), jusqu'au bas de la fenêtre ; le schéma dans ce qui reste. L'espace entre en glissant (0,26 s) pendant que la scène cliquée glisse au milieu du schéma, à 42 % de la hauteur, sa suite dessous ; en ligne droite, sans changer de taille. Une autre carte cliquée : le contenu change, le schéma glisse. Au retour, ce qui était au milieu du cadre y reste. |
| Le panneau de la scène | Le même contenu qu'avant, en large : la référence, l'état, « Enregistré » et la croix en tête, sur le blanc du volet ; le titre en 1,2 rem gras ; « Ses choix », chacun sur deux lignes avec sa corbeille, et « ✦ Construire avec l'IA » ; la consigne, « ✦ Formuler », la liste ; au pied, « Supprimer la scène » et « Ouvrir ». Sans ombre ni coins ronds : c'est un volet, pas une carte posée. |
| Le panneau du bloc, la demande seule | Sans scène choisie, en tête, sur canard pâle : « Cliquez dans le schéma la scène d'où continuer. » Puis « La suite de S003 « … » », un champ de six lignes avec son exemple et le micro ; dessous, les deux réglages en vue, côte à côte ; puis une phrase, « Les scènes se dessinent en pointillé sur le schéma. Rien n'est ajouté avant votre accord. », et « ✦ Proposer » à droite. La proposition arrivée, le champ revient à trois lignes et les réglages se rangent derrière « Réglages ». |
| Le bloc cadré | Dans le cadre, au-dessus des boutons de taille et de la mini-carte quand il y tient ; la vue bouge juste assez, et ne se réduit que s'il le faut, jamais sous 0,62. |
| Le bandeau | Une bande : la vignette, le titre, sa ligne, les élèves ; à droite la bascule « Scènes / Chemins », le « i » de la vue (« Comment lire ces chemins ? » ou « Que change l'ordre des cartes ? ») et les trois points. Plus de bouton plein. Les élèves sont un seul bouton, suivi d'un petit crayon, cerné au survol ; sans élève, la phrase et le lien « Attribuer des élèves ». |
| « À regarder » | Une ligne sous le bandeau, dans « Chemins » seulement ; absente quand il n'y a rien. |
| « Scènes » | La recherche seule sous le bandeau, à droite, au-delà de trois scènes ; en dernière carte de la grille, « + Nouvelle scène », en pointillé, de la hauteur des autres. |
| L'aide | Le « i » dit comment lire, comment se déplacer et changer la taille (« Tirer le fond déplace le schéma ; la molette change sa taille. », depuis le 11 novembre 2026) et, pour l'adulte, les deux gestes du « + » ; l'écran d'aide de « Parties et chapitres » gagne « Comment construire un chapitre ? ». |
| L'élève | Le même cadre, en lecture : ni « + », ni espace de travail, ni bouton d'IA ; un bandeau bas dans « Chemins », la bascule et le « i » dedans. |
| Téléphone | Inchangé : la liste. |

**Les deux lectures** donnent 28/40 (informée) et 26/40 (indépendante), sans
point qui empêche la tâche. Corrigé aussitôt, sans nouvelle mesure : le bloc
« taille et mini-carte » trop lourd sur le schéma rétréci, qui couvrait les
cartes voisines de la scène ouverte (la mini-carte ne s'affiche plus au
travail, et elle est opaque) ; « Taille lisible » qui laissait la scène
ouverte hors du cadre (la taille change autour d'elle) ; le message d'un
geste posé sur le pied du panneau (il se lit au-dessus du schéma) ; la bulle
du « + » et d'« Ajouter un choix » à cheval sur l'espace de travail (à gauche
de la carte) ; le grand vide au-dessus de la première scène amenée au milieu
(le haut du schéma ne descend plus) ; le fond qu'on tirait presque jusqu'au
vide (240 points du schéma restent en vue) ; le champ de la demande et le
cadre de ses réglages trop lourds ; le bandeau de l'élève qui changeait de
hauteur d'une vue à l'autre ; le bandeau qui passait sur deux lignes en
1 024 points ; le « i » trop long.

**La demande seule,** que le porteur avait jugée « bizarre » dans un grand
cadre : la lecture informée la trouve « à sa place, pas perdue ».

**Laissé en l'état,** et dit au porteur dans le plan : un choix sans
destination n'offre que sa corbeille ; le compteur « – / 6 » (vide depuis la révision du 11 novembre) ; le « + » qui
peut couvrir le début d'un libellé sous sa carte ; un chapitre sans scène
gardait le grand bandeau (décidé le 10 novembre, compact depuis la révision du
11 novembre) ; les commandes posées sur le
cadre couvrent leur coin.

**Retouches du 11 novembre 2026, à sa demande :** la bascule du chapitre se lit
« Chemins / Scènes », la vue ouverte en premier à gauche (adulte et élève) ;
dans le panneau du bloc, chaque fiche de choix d'une rangée qui en a plusieurs
porte le repère de prise, en tête de sa ligne « ce que fait le lecteur », plus
net au survol de la fiche ; tirée, elle passe avant ou après ses voisines, et
le schéma suit (F13-AC43). Dans la Préparation, l'étape « Jeu » espace les
objets et les formules, la feuille d'aventure et les règles (elles étaient
collées).

#### Choix en onglets : écrans construits (11 novembre 2026)

Règles : [F03.1](specifications.md#f03-onglets), F03-AC62 à AC69 ;
précisions à confirmer : [plan](plan.md#choix-en-onglets-f031-11-novembre-2026).
Cette section remplace, dans les quatre précédentes, ce qui touche aux
libellés des flèches, aux étiquettes « autre chapitre », « Sans destination »
et « Scène supprimée », au retour en arrière, à la place du « + » et à
« Ouvrir » sur la carte.

**La référence et ses trois écarts.** Le porteur a retenu
[`maquettes/chemins/choix-en-onglets.png`](../maquettes/chemins/choix-en-onglets.png) :
onze scènes du marais, chaque choix en onglet sous sa carte, un rond de
sortie sous chaque onglet, les phrases en italique du récit. Trois de ses
dispositions n'ont pas été reprises d'abord, sur sa décision : elle montre l'état par
une pastille et des mots (décidé : le tampon de l'application) ; elle range
les onglets au-dessus de leur destination (d'abord décidé : l'ordre du
texte ; révisé par lui le même jour, après l'essai : les onglets se rangent
bien pour que les traits ne se croisent pas, comme sur la maquette) ; elle
ne trace pas les retours (décidé : au survol ou au clic). Quatre autres ont
été jugées perfectibles et dites au porteur avant de construire : ses traits
courbes passent sous des cartes (l'application garde ses traits à angles
droits, chacun sur sa ligne) ; sa bande « Fin de l'histoire » noire est
l'élément le plus lourd de l'écran (la bande claire a d'abord été gardée,
puis la critique a donné raison à la maquette, voir plus bas) ; son onglet
ambre est en pointillé, alors que le pointillé dit ici « proposé par l'IA »
ou « lien caché » (ambre plein) ; ses cartes de 240 à 360 points font
craindre un schéma trop large (mesuré sur le marais : 1 657 points une fois
les corrections de la critique faites, contre 1 565 avec les libellés sur
les flèches).

Sans maquette complète : conçu avec le skill impeccable (surface de travail :
précision et retenue), puis critiqué en deux lectures séparées sur
16 captures du marais (`app/test-results/captures/choix-en-onglets/`, en
1 366 × 768 et 1 440 × 900, double densité, poste d'élève compris, IA
simulée).

| Élément | Forme retenue |
| --- | --- |
| La carte | 178 points de large au moins. Sa tête, 76 points pour un titre de deux lignes, 59 pour un titre qui tient sur une ligne (sans seconde ligne vide, retouché à la demande du porteur le 11 novembre 2026) : le titre sur deux lignes au plus, puis le tampon d'état et, à sa suite, le prénom de qui écrit, en gris, gras, 12 points, coupé s'il est long. Les coins ne coupent plus ce qui dépasse : un onglet peut grandir sous la carte. |
| D'où l'on vient, où l'on va | En tête de carte, une bande de 22 points : « Départ du livre » (canard pâle) ou « Rien n'y mène » (ambre). Au pied : les onglets ; à défaut « Fin de l'histoire » (bande graphite, texte blanc) ou « Sans suite » (ambre). |
| Un onglet | 128 points de large quand la carte en porte plusieurs, la largeur de la carte quand il est seul ; fond de feuille grise, un trait fin entre deux onglets et au-dessus du rang. La phrase : Vollkorn italique, 14 points, interligne 17, centrée, trois lignes au plus, coupée par des points de suspension. Le rang prend la hauteur de son onglet le plus haut ; les phrases plus courtes y sont centrées. Un choix qui mène à plusieurs scènes n'a qu'un onglet, d'où part un trait par destination, chacun de son point de sortie, répartis sur la largeur de l'onglet (« un choix, un onglet », 11 novembre 2026, `82827e8`) ; dans « Ses choix », une seule ligne, ses destinations dessous. |
| La phrase entière | Pour la carte survolée ou cliquée, chaque onglet garde sa largeur et grandit vers le bas, par-dessus ce qui est sous la carte. La note sous la phrase tient sur deux lignes au repos, et se lit en entier au survol. Retouché à la demande du porteur le 11 novembre 2026 (« pas joli », l'onglet dépassait seul de la carte, sans bord) : c'est la carte entière qui grandit, son cadre, ses coins et son ombre compris, ses onglets s'allongeant d'un bloc à la même hauteur ; ses points de sortie se masquent le temps qu'elle est dépliée, et elle passe au-dessus de la ligne d'un retour, qui sort de dessous elle. |
| Survoler un onglet | Son trait seul ressort, en canard foncé ; survoler ou cliquer la carte fait ressortir tous les siens. |
| Le point de sortie | Un rond de 9 points, fond de feuille, cerné de gris, à cheval sur le bord bas de la carte, au milieu de l'onglet ; le trait en part. Seuls les choix qui mènent à une scène du chapitre en ont un. |
| Un retour en arrière | Sous la phrase, dans la voix de l'outil (11 points, gras, gris) : la flèche vers le haut et « retour à « Titre » », sur deux lignes au plus ; pas de rond. Dans le panneau de la scène, la même flèche devant la scène où il ramène. Sa ligne, pour la carte survolée ou cliquée — celle d'où il part comme celle où il revient — : canard foncé, plus fine que les chemins de la scène (1,75 point), à angles droits ; elle descend de 18 points sous l'onglet, longe les cartes par l'extérieur et entre de côté, par une flèche, à la hauteur du titre de la scène où elle revient ; au-dessus des cartes. |
| Une sortie vers un autre chapitre | Sous la phrase : le signe de la sortie et le nom du chapitre, en lien canard souligné pour l'adulte, en texte pour l'élève ; ni rond ni trait. |
| Un choix à regarder | L'onglet entier en ambre pâle ; sous la phrase, le point ambre et « Sans destination » ou « Scène supprimée ». Désigné par « À regarder » : un cadre graphite dans l'onglet. Pour l'adulte, l'onglet « Sans destination » porte le repère de prise dans son coin, la main ouverte pour pointeur et un filet ambre au survol. Dans le panneau de la scène, au bout de « Sans destination », une petite liste « Relier à… » : le remède là où le manque est dit, sans tirer. |
| Le lien caché | Un onglet « Lien caché » précédé de la clé, dans la voix de l'outil ; son rond, et son trait en points ronds, gris même pour la scène regardée. Les tirets canard restent à ce qui n'est pas encore là : la proposition de l'IA, le lien qu'on tire. |
| Tirer un onglet | Le lien en tirets canard part du bas de l'onglet, cerné de canard pendant le geste, et s'accroche au haut de la carte visée, cerclée de canard ; aucun « + » ni « Ouvrir » ne s'allume. Relâché : le message « Le choix « … » mène à S025 « … ». » avec « Annuler ». |
| Le « + » | À cheval sur le bord droit de la carte, à la hauteur de ses onglets (ou de sa bande « Sans suite ») : un onglet de plus, là où aucun trait ne part. Visible pour la carte survolée ou cliquée, et toujours sur une scène sans suite ; il attend un dixième de seconde au survol, pour ne pas clignoter de carte en carte. Les cartes d'un rang sont à 26 points l'une de l'autre pour lui laisser sa place. |
| « Ouvrir » | Une pastille de 24 points cernée de canard, posée sur le coin haut droit de la carte survolée, presque toute au-dessus d'elle ; pleine au survol. La carte cliquée ne la montre pas, le panneau portant déjà « Ouvrir » ; l'élève, qui n'a pas de panneau, la garde. |
| De loin | Les onglets gardent leurs phrases, leurs notes et leurs ronds de sortie à toute taille, à l'échelle du schéma (révisé par le porteur le 11 novembre 2026, « c'est bizarre » : sous 62 %, phrases et notes ne s'affichaient plus et les ronds devenaient des points pleins). Sous 62 %, il reste : pas de « + » ni de choix à ouvrir, les traits gardent une épaisseur qui se voit, et le titre de la carte survolée ou cliquée se lit dans une bulle. |
| La proposition de l'IA | Les choix proposés : des onglets cernés d'un pointillé canard, fond canard très pâle, à la suite des onglets de la scène d'origine ; ceux d'une scène proposée, séparés par un pointillé. Leurs ronds et leurs traits en canard, les traits en pointillé. |
| Les traits | De simples lignes grises à angles droits arrondis, la pointe en bas ; canard foncé et plus épais pour la scène survolée ou cliquée. |
| La mini-carte | Un onglet à regarder y est un rectangle ambre sur sa carte. |
| L'élève | Les mêmes cartes ; « Toi » sur sa scène ; ni « + », ni onglet à tirer ; le nom d'un autre chapitre sans lien. |
| « À regarder » | Un cas réglé quitte la liste sans que la vue parte vers le suivant ; le compteur se vide (révision du 11 novembre 2026 : plus de « – »). |
| L'ordre des onglets | Comme partent leurs traits : deux traits d'une même carte ne se croisent pas sous elle (révisé par le porteur le 11 novembre 2026, après l'essai). Un onglet sans trait garde sa place. Dans l'espace de travail, « Ses choix » restent dans l'ordre du texte. |
| L'aide (« i ») | « Sous chaque scène, ses choix : un trait part de chacun vers la scène où il mène. […] Un choix qui ramène le lecteur en arrière, qui mène dans un autre chapitre ou qui n'a pas encore de destination le dit sous sa phrase. » ; pour l'adulte, « Un choix « Sans destination » se tire lui aussi jusqu'à une scène. » |

**Les deux lectures** donnent 24/40 (informée) et 24/40 (indépendante), sans
point qui empêche la tâche ; toutes deux tiennent la carte pour la réussite
du lot (« on comprend une scène sans suivre un trait ») et « À regarder »
posé sur l'onglet fautif pour exact. Corrigé aussitôt, sans nouvelle
mesure :

- le « + », sous le coin de la carte, couvrait le départ des traits et se
  prenait, sous un onglet ambre, pour « donner une destination à ce choix » :
  il passe sur le bord droit, à la hauteur des onglets ;
- « retour à « Pont… » » ne disait plus rien, trois scènes commençant par
  « Ponton — » : la note tient sur deux lignes, entière au survol ;
- la ligne d'un retour arrivait à la couture entre la tête de la carte et ses
  onglets, contre un onglet voisin qu'elle semblait désigner : elle entre à
  la hauteur du titre, et s'affine ;
- « Fin de l'histoire », beige, et « Sans suite », ambre pâle, se
  confondaient au même pied de carte : la fin devient une bande graphite,
  comme sur la maquette, que j'avais d'abord jugée trop lourde ;
- rien ne disait qu'un onglet « Sans destination » se tire, ni quoi faire du
  manque : repère de prise sur l'onglet, « Relier à… » dans le panneau, une
  phrase dans le « i » ;
- le pointillé canard avait trois sens : le lien caché prend des points
  ronds gris ;
- les phrases, plus petites et plus pâles que sur la maquette : 14 points au
  lieu de 13, l'onglet à 128 points ;
- un chemin ne se suivait qu'en survolant toute la carte : survoler un onglet
  n'allume que son trait ; les traits d'un même couloir sont à 9 points l'un
  de l'autre au lieu de 7 ;
- de loin, les ronds grossis pesaient plus que le reste : des points pleins,
  gris, plus petits ;
- « Ouvrir » était deux fois à l'écran pour la scène cliquée, et touchait la
  bande « Rien n'y mène » : remonté, masqué quand le panneau est ouvert.

**Laissé en l'état, à dire au porteur :** à la taille lisible, que le marais
atteint à 70 %, une phrase d'onglet fait environ 10 points à l'écran (les
libellés des flèches en faisaient 8) ; relever ce plancher ferait défiler le
marais de côté, ce que F03-AC43 a tranché — c'est une règle, pas une forme.
Le liseré de la couleur du chapitre, ocre dans le marais, se lit comme
l'ambre de ce qui attend, et vert chez un élève comme « fait » (les deux
lectures) : il date de la vue reprise, et touche toutes les cartes de scène
(retiré à la révision du 11 novembre 2026, sur décision du porteur).
Les commandes de taille et la mini-carte couvrent des cartes au bord droit
du plan (« Chemins » en atelier). Le compteur d'« À regarder » reste sur son
dernier cas quand on clique une autre scène à la main. Pour l'élève, la ligne
« À regarder » et ses flèches pour un seul cas. Non vus sur les captures :
« Départ du livre », une scène à quatre choix, « revient à cette scène »,
un tirage abandonné.

#### Modifier un choix depuis « Chemins » : écran construit (11 novembre 2026)

Règles : [F03.1](specifications.md#f03-modifier-un-choix), F03-AC70 à AC76 ;
précisions, toutes réglées avec le porteur le 11 novembre 2026 :
[plan](plan.md#modifier-un-choix-depuis--chemins--f031-11-novembre-2026).
Cette section remplace, dans la précédente, « cliquer un onglet, c'est
cliquer sa carte » pour l'adulte, et « un lien caché se règle dans la
scène ».

Sans maquette. Conçu avec le skill impeccable (surface de travail : précision
et retenue), en gardant tel quel le panneau des réglages d'un choix de la
copie ([« Panneau des réglages, à droite du texte »](#panneau-des-réglages-à-droite-du-texte-11-octobre-2026)) :
rien n'y est redessiné, seul son habillage change pour tenir dans le volet.
Regardé sur seize captures du marais en 1 366 × 768 et 1 024 × 768, et trois
de la copie ouverte à côté (`app/test-results/captures/modifier-un-choix/`) ;
critique en deux lectures faite le 27 novembre 2026, à sa demande
([plus bas](#critique-en-deux-lectures-27-novembre-2026)).

| Élément | Forme retenue |
| --- | --- |
| Le volet | Le même espace de travail que la scène, au même endroit, à la même largeur : le choix prend la place de la scène, qui attend dessous telle qu'on l'a laissée (titre et consigne en cours de saisie compris). Le contenu entre en glissant de 14 points (0,2 s) ; au retour, la scène est là aussitôt. |
| L'en-tête | À gauche, un bouton discret : la flèche vers la gauche et le titre de la scène, en gras, coupé par des points de suspension s'il est long (« Revenir à la scène (Échap) » en bulle) ; à droite, « Enregistrement… » puis « ✓ Enregistré », comme dans le panneau de la scène. Pas de croix : un seul niveau, la scène puis l'un de ses choix. |
| Les réglages | Ceux de la copie, dans le même ordre : le signe du choix et « Choix » en titre (1,2 rem, comme le titre de la scène) ; « Ce que fait le lecteur » ; « Destination(s) » avec son « + », « Changer… », « Retirer » et le repère de prise ; « La phrase », son « i », « modifiée » et la flèche ronde. Dans le volet, la fiche perd son cadre canard, son ombre, ses coins et sa croix : c'est le contenu du volet, pas une fiche posée sur le texte. |
| Le pied | Celui du volet : à gauche « Cacher ce choix (énigme) », en lien avec la clé ; à droite « Supprimer ce choix », discret, brique au survol, comme « Supprimer la scène » au même pied (depuis le 27 novembre 2026 ; cerné de brique avant). |
| La liste des scènes | « Changer… » ou « + » l'ouvrent sous les destinations ; le volet défile de lui-même pour qu'elle vienne en vue. |
| L'onglet du choix ouvert | Fond canard pâle, cerné de canard (2 points), tant que le choix est ouvert. Ses traits sont les seuls en canard foncé — un par destination, tous partis du même onglet (« un choix, un onglet », décidé par le porteur le 11 novembre 2026 et construit dans une conversation parallèle) : les autres chemins de la scène s'effacent comme ceux du reste du schéma. Le lien caché garde son trait en points ronds, plus sombre. |
| « Ses choix », dans le panneau de la scène | Le libellé de chaque ligne est un bouton : suivi d'un petit chevron gris, il passe en canard au survol, la ligne sur fond de feuille grise, le chevron avançant de 2 points. La corbeille reste au bout de la ligne ; le lien caché n'en a pas, il se retire depuis ses réglages. Un choix qui mène à plusieurs scènes tient sur une seule ligne, ses destinations l'une sous l'autre. Au retour d'un choix, sa ligne est désignée un instant (canard pâle). |
| Le lien caché ouvert | La fiche « Lien caché · [scène] » de la copie : la phrase d'aide, le numéro que doit donner l'énigme, « Proposer comme choix », et au pied « Retirer ce lien caché ». |
| Les messages | Au-dessus du schéma, comme les autres gestes de « Chemins », avec « Annuler » : « Le choix « … » est supprimé. » ; « Le choix devient un lien caché : S007 « … » garde le n° 33. » (raccourci le 27 novembre 2026, la copie garde sa phrase) ; « Le lien caché est devenu une phrase de choix, à la fin du texte. » ; « Lien caché retiré. » |
| L'ouverture qui tarde | L'en-tête est là aussitôt ; « Ouverture du choix… » ne s'écrit que si la lecture dépasse un tiers de seconde. Un choix qui n'est plus dans la scène : « Ce choix n'est plus dans la scène. », en brique, sous l'en-tête. |
| De loin, l'élève, le téléphone | Rien ne change : l'onglet cliqué choisit sa carte, sans rien ouvrir ; l'élève n'a pas d'espace de travail ; le téléphone garde la liste. |

**Ce qui paraît perfectible, à dire au porteur.** La liste
des scènes de « Changer… », haute de 236 points, tient juste dans le volet
en 768 points de haut : le pied et l'en-tête restent fixes, le milieu défile.
« Supprimer ce choix » est cerné de brique ici, alors que « Supprimer la
scène », au même pied du volet, est gris jusqu'au survol : l'un vient de la
copie, l'autre de « Chemins ». Le message d'un choix caché, long, couvre le
bas du schéma en 1 366 points. (Les deux derniers points sont repris par la
critique du 27 novembre 2026, ci-dessous.)

##### Critique en deux lectures (27 novembre 2026)

Demandée par le porteur, faite dans une conversation à part, sur 25 captures
du marais (`npx playwright test --config playwright.local.config.ts
modifier-un-choix`, complété ce jour : « Nouvelle scène », 1 024 points,
téléphone, une élève qui écrit la scène pendant qu'on modifie son choix,
double clic sur « Cacher » et « Supprimer », Échap dans la liste des scènes).

| Critère | Lecture informée | Lecture indépendante |
| --- | --- | --- |
| Visibilité de l'état | 3 | 3 |
| Mots de l'enseignant | 3 | 2 |
| Contrôle et liberté | 3 | 3 |
| Cohérence | 2 | 2 |
| Prévention des erreurs | 2 | 2 |
| Reconnaissance | 3 | 3 |
| Efficacité | 3 | 3 |
| Sobriété, hiérarchie | 3 | 3 |
| Récupération des erreurs | 3 | 2 |
| Aide et repères | 2 | 3 |
| **Total** | **27/40** | **26/40** |

**Corrigé aussitôt** (sans nouvelle mesure, comme convenu après une
critique) :

- *Un double clic qui touchait la scène* (relevé par les deux lectures).
  « Cacher ce choix » et « Supprimer ce choix » ramènent au panneau de la
  scène, dont le pied met « Supprimer la scène » et « Ouvrir » exactement
  sous la souris ; « ← » est au-dessus de l'état de la scène. Pendant
  0,7 seconde après ce retour, un clic dans l'en-tête ou le pied du panneau
  ne fait rien, comme le second clic après une validation ; les lignes de
  « Ses choix » se cliquent aussitôt. Vérifié par un double clic dans les
  captures.
- *Échap dans la liste des scènes* (« Changer… » ou « + ») quittait tout
  l'écran du choix : il referme d'abord la liste et rend la main à son
  bouton ; un second Échap ramène à la scène. La fiche de la copie, qui est
  la même, en profite : un second Échap y ferme la fiche.
- *« Juste après » en retard chez celui qui écrit* : quand une copie
  ouverte reçoit le choix modifié depuis « Chemins », elle relit ses scènes
  voisines et ses numéros ; « si le lecteur choisit « … » » suit le nouveau
  libellé et la nouvelle destination. Le poste de l'élève ne relisait jamais
  ses voisines (pas même après un choix qu'il ajoutait) : il les relit
  désormais, comme l'adulte, par la base et ce qu'elle lui permet de lire.
- *Le milieu du volet qui défile* coupait « Changer… » sous le titre
  « Choix » sans le dire : une ombre douce paraît en haut ou en bas du
  milieu quand il défile.
- *Deux formes pour supprimer au même pied* : « Supprimer ce choix » prend
  celle de « Supprimer la scène » (discret, brique au survol).
- *Le message d'un choix caché*, sur deux lignes, couvrait le bas du schéma
  et ses boutons : « Le choix devient un lien caché : S007 « … » garde le
  n° 16. », une ligne en 1 366 points. Celui de la copie, dans son bandeau,
  ne change pas.

**Proposé au porteur, accepté et construit le même jour** (« Oui pour les
deux recommandations, construis-les ») :

- *La phrase qui reçoit une deuxième destination* (relevé en gravité 3 par
  la lecture indépendante) : le numéro se posait à la fin (« …cours au
  22. 21 »). Désormais, une phrase qui finit par sa ponctuation reçoit le
  numéro juste avant, joint par « ou au » (« …cours au 22 ou au 21. ») ; une
  phrase qui finit par un mot l'attend toujours à la fin (F05.2, F05-AC57,
  F05-AC66). La copie et l'écran du choix suivent la même règle.
- *Deux repères pour une même scène,* côte à côte (« n° 22 » dans l'écran du
  choix, « S009 « … » » dans « Ses choix ») : les lignes de « Ses choix »
  nomment désormais leurs destinations par le titre seul, la référence en
  secours, comme près des choix dans la copie ; une scène d'un autre
  chapitre, « Le moulin noyé · La roue du moulin ». Messages et dialogues
  gardent la référence suivie du titre (F03.1, « Un choix, un onglet »).

**Laissé :**

- *Repris de la copie, tenu par ses règles :* « Cacher ce choix » absent
  quand le choix mène à plusieurs scènes (un lien caché n'en a qu'une) ;
  le titre de la nouvelle scène prérempli avec ce que fait le lecteur ; le
  « i » de « Ce que fait le lecteur » qui ne paraît qu'une phrase
  modifiée ; la fiche du lien caché et ses trois phrases.
- *Décidé, pas rouvert :* « ← » sans croix (un seul niveau) ; l'onglet
  « Lien caché » sans le libellé d'origine (« Choix en onglets ») ; le titre
  « Choix » de la fiche, ce que fait le lecteur venant juste dessous ;
  rien ne dit à l'adulte qu'un élève écrit la scène (la modification de
  « Chemins » l'emporte, sans arrêter personne).
- *Propre à « Chemins »* : un message reste jusqu'au geste suivant et passe
  sur les boutons de taille ; commun à tous les gestes du schéma.

Écarté après vérification : le texte tapé au milieu d'un mot dans les
captures de la copie vient du parcours (sur Mac, Fin ne déplace pas le
curseur), et les numéros qui changent entre les deux premières captures,
de l'histoire d'essai, chargée sans ordre du livre établi.

### Étape 4 construite (13 octobre 2026)

Les écrans de l'étape 4 se construisent lot par lot dans l'application, en
local, d'après la maquette et les sections « reprises après critique »
ci-dessus. Cette section dit ce qui s'en écarte et ce qui reste à juger à
l'essai ; les règles sont dans les spécifications.

**Lot 1 — page de scène de l'adulte : état et relecture.** Construits : le
tampon à chevron de l'en-tête et sa liste « État de la scène » ; la fiche
« Votre relecture » / « Pour le livre » ; la remarque de reprise ; le rappel
avant « prête » ; la validation suspendue ; l'état qui attend
l'enregistrement ; les onglets « Remis le… » et la fiche « Remises » ; les
cinq tampons dans le chapitre, la recherche, les chemins et les scènes
voisines. Sans retour du porteur à ce stade.

Annoncé au porteur avant de construire, comme perfectible dans la maquette :

- **Colonne de droite.** Décision, remarque, consigne et remises ne
  tiennent pas dans 768 px de haut, et le panneau des réglages s'y ouvre
  aussi. La consigne est donc une fiche qui se replie : ouverte quand la
  scène s'écrit (« En cours », « À reprendre »), repliée à l'ouverture
  d'une scène « À valider », « Validé » ou « Prête », où la décision passe
  devant. Repliée et vide, elle dit « sans consigne ». Le panneau des
  réglages prend la place de toutes les fiches, le temps qu'il est ouvert.
- **Onglets.** Seule la dernière remise a son onglet ; les précédentes
  s'ouvrent depuis la fiche « Remises », où chacune porte la remarque qui a
  suivi, et prennent alors un onglet. Deux remises du même jour portent
  l'heure (« Remis le 29 septembre, 10 h 40 »).
- **« Citez la sélection »,** sous la remarque : non construit. Un
  copier-coller suffit, et F07.3 ne demande pas de commande.

Autres écarts, à juger à l'essai :

- **Liste des états d'une scène sans élève.** Trois états, plus celui que
  la scène porte s'il en est un autre : une scène remise que l'enseignant
  s'attribue montre « À valider » coché, sans « À reprendre » (F06-AC94).
- **Message d'une reprise demandée :** « Bilal la retrouvera dans “Mon
  travail” », et non « dans son chapitre », depuis que « Mon travail »
  liste ses scènes (F06.5, 13 octobre 2026).
- **Validation suspendue :** le message dit ce qui a changé — le texte, ou
  le nouvel état de la scène — sans nommer l'élève ni l'heure, que la
  maquette donnait en exemple.
- **Second clic ignoré :** pendant 0,7 seconde, sur la fiche seulement, là
  où « Prête pour le livre » prend la place de « Valider ». Un état choisi
  sur le tampon n'arrête pas le geste suivant.
- **Fiche « Votre remarque pour Bilal » :** la dernière reprise demandée,
  tant que la scène est « À reprendre », au filet brique ; c'est ce que les
  élèves du chapitre liront (lot 2).
- **390 px :** le titre garde sa ligne, le tampon d'état et le menu à trois
  points passent dessous ; la liste des états prend toute la largeur ;
  l'icône d'information des onglets reste seule sur sa ligne, déjà relevé
  par la critique.

**Reste à construire aux lots suivants :** la scène suivante à valider et le
retour au Suivi (lot 4) ; la même commande d'état à côté de l'aperçu du
livre (étape 6).

**Lot 2 — côté élève.** Construits d'après « Côté élève repris après
critique » : le pied de la copie avec « Remettre à Mme Laurent » ; la
scène remise, validée ou prête, en lecture, avec sa raison ; « Modifier
encore mon texte » ; la remarque seule à la première ouverture d'une
reprise, puis sa fiche à côté du texte ; « M'occuper de cette scène »,
« Je ne m'en occupe plus », et la note qui reste sur place avec
« Annuler » ; la sélection de scènes dans le chapitre. Sans retour du
porteur à ce stade.

Annoncé au porteur avant de construire, comme perfectible dans la maquette :

- **Cases à cocher du chapitre,** relevées par la critique (sans nom, sur
  toutes les cartes). Une case seulement sur les scènes qu'on peut prendre,
  nommée « Choisir S015 pour m'en occuper » ; ni sur la sienne, ni sur celle
  de l'enseignant, ni sur une scène remise ou validée. La barre de
  sélection, sombre, reste collée au bas de l'écran.
- **« Elle n'a pas écrit de remarque »** suppose une enseignante : « Pas de
  remarque écrite. Si tu ne sais pas quoi changer, demande à Mme Laurent. »

Autres écarts, à juger à l'essai :

- **Pied de la copie :** une indication à gauche, « Remettre » à droite,
  qui ne bouge pas. Texte vide : « Écris d'abord ton texte. », à la place
  de « Ton texte s'enregistre tout seul. », construit à l'étape 3.
- **Scène que personne n'a prise :** l'élève y écrit, intitulée « Ton
  texte » ; rien ne lui propose de s'en occuper depuis la scène, la remise
  la mettant à son nom.
- **Remarque de l'enseignant :** un signe de demi-tour à la place de la
  gommette « ML » de la maquette, l'application n'ayant pas de gommette
  pour l'adulte.
- **Carte d'une scène à reprendre :** le bouton dit « Reprendre ».
- **Message après « Je m'en occupe » :** il porte « Annuler » ; une scène
  qui a changé de main pendant le choix y est nommée (« S002 vient de
  changer : elle n'est pas à toi. »).
- **Nom de l'enseignant :** les phrases reprennent le nom affiché aux
  élèves tel quel ; un nom comme « Le maître » donne « Remettre à Le
  maître ». À reprendre si le porteur le souhaite, par une tournure qui ne
  dépend pas du nom.

**Lot 3 — « Mon travail », et l'élève retiré.** Sans retour du porteur à ce
stade.

- **« Mon travail » : une liste, non une grille.** La maquette range les
  scènes de l'élève en cartes, plusieurs par ligne ; sur huit scènes,
  l'ordre d'urgence ne s'y lit plus. Une ligne par scène, la plus urgente
  en tête : la référence, le titre, une phrase, le tampon, le bouton. Une
  seule ligne porte le bouton plein. Les scènes remises ou finies restent
  visibles, leur titre en moins gras. En 390 px, le bouton passe sous la
  ligne, sur toute la largeur.
- **Sous la liste :** « 3 scènes ne sont pas encore prises dans ton
  chapitre » et « Voir », au motif du rappel du Suivi : l'information d'un
  côté, le lien de l'autre. « Choisir une scène », bouton plein, seulement
  quand aucune scène n'attend l'élève.
- **Élève retiré, côté adulte :** sur la carte et dans la page d'une scène
  qu'il a remise ou finie, « Bilal s'en occupait », avec sa gommette, à la
  place de « Bilal s'en occupe ». Le menu « qui s'en occupe » y reste, pour
  la confier à un autre.
- **Non construit :** l'entrée « Tester la lecture » de « Mon travail »
  (étape 5) ; « Dans ton chapitre », la liste des scènes des camarades,
  retirée par la décision du 13 octobre 2026.

**Lot 4 — Suivi.** Construit d'après « Suivi repris après critique » : la
barre d'outils, les tampons en filtres, la liste par chapitre, la vue
« Élèves », l'aide, les rappels, « Mes projets ». Sans retour du porteur à
ce stade. Écarts, à juger à l'essai :

- **Groupes de chapitre :** ouverts à l'arrivée, repliables ; leur état
  replié n'est pas retenu d'une visite à l'autre.
- **Colonne « Qui s'en occupe » :** 190 points et non 170, pour « Bilal
  s'en occupait », que porte la scène d'un élève qui a quitté le chapitre.
- **Vue « Élèves » :** le signal « À régler » porte le triangle d'alerte,
  l'application n'ayant pas le signe « consigne » de la maquette.
- **Projet personnel :** le même écran, sans bascule, sans liste Élève,
  sans colonne « Qui s'en occupe » ; trois tampons après « Toutes » ; une
  aide de deux questions.
- **Carte du projet :** « 2 scènes à valider » et « Voir » au-dessus de la
  barre des scènes prêtes ; rien quand aucune scène n'attend.
- **Scène suivante à valider :** bouton secondaire sous l'étape suivante de
  la fiche de décision, avec sa flèche.
- **Construit depuis :** le bouton des fiches (lot 5), la colonne
  « Encouragements » et le classement (lot 6).
- **Non construit :** le bandeau « scènes à finir » venu du Livre
  (étape 6), l'écran d'échec de chargement, que l'application rend par sa
  page d'erreur commune.

**Lot 5 — fiches de rédaction.** La page et la feuille sont construites
d'après « Suivi repris après critique », « Page des fiches » ; « Au plus n
scènes à écrire par élève » et le complément d'un élève, que la maquette ne
montre pas, sont dessinés à la construction. Sans retour du porteur à ce
stade.

- **Repris de la maquette :** la liste à gauche, par partie et chapitre,
  avec la gommette de l'élève et le tampon d'état ; à droite, « Une
  feuille par chapitre / par élève », « À la suite, à découper », le
  décompte, les flèches d'une feuille à l'autre, « Imprimer n feuilles »,
  puis la feuille ; la note ambre des scènes sans élève et ses deux liens ;
  l'élève proposé en gommette pointillée ; le message de demande à la place
  de la note. En 390 px, ce qui va sortir vient avant la liste.
- **Écarts :** une scène qui ne peut pas être choisie dit pourquoi sur sa
  ligne (« sans consigne : pas imprimée », « à votre nom : pas de fiche »,
  « plus rien à écrire ») ; après « Répartir et imprimer », une ligne verte
  « 1 scène répartie » porte « Annuler la répartition », avec « tant que
  vous restez sur cette page » ; pendant le message de demande,
  « Imprimer » perd son aplat, pour que l'écran garde un seul bouton
  plein ; le message nomme la scène par sa référence et son titre, se
  referme par « Échap », et le clavier revient à « Imprimer ».
- **Page reprise le 13 octobre 2026, sur un retour du porteur** (« ces
  réglages assez mal faits », « dur de s'y retrouver », et plus moyen de
  recocher les scènes « En cours » après « Tout décocher »), après une
  analyse sur l'histoire d'essai entière — 72 scènes, 25 élèves. Il
  retient toutes les recommandations (« tout, fais ») ; elles remplacent ce
  que la maquette montrait :
  - *Deux colonnes titrées,* « Les scènes » et « Les feuilles » : ce qu'on
    imprime, puis comment.
  - *Cocher :* « Tout décocher » laisse place à une case « Toutes les
    scènes », avec « 5 cochées sur 50 », cochée, vide ou en partie ; le
    bandeau de chaque chapitre porte la même case et « 5 sur 6 » ;
    « Ajouter : » gagne « en cours », et chaque raccourci dit ce qu'il
    ajouterait (« en cours +44 »), éteint quand il n'ajouterait rien.
  - *Un seul endroit pour « élève » :* la liste « Élève » quitte le haut de
    la liste des scènes. Elle n'existe plus qu'en « par élève », à côté de
    lui : « Tous les élèves », ou un seul. Un élève choisi, la colonne de
    gauche s'intitule « Les scènes de Chloé », avec « Toutes les scènes du
    livre » pour s'en défaire ; « par chapitre » s'en défait aussi.
  - *Ce qui ne se coche pas se replie* au pied de son chapitre, sous une
    ligne qui dit pourquoi : « 16 scènes sans consigne : pas imprimées » ;
    dépliée, chaque scène garde sa raison. La liste d'essai passe de 3 266
    à 2 607 points de haut.
  - *Les scènes sans élève ont leur bloc,* sous le décompte : la note,
    « Les répartir », puis le nombre fixé, puis « ou compléter ». Le lien
    « Fixer un nombre de scènes par élève » n'apparaît que lorsqu'il sert :
    des scènes cochées sont sans élève.
  - *Le décompte dit ce qui sortira* (« 41 scènes sur 22 feuilles ») ; le
    nom de la feuille montrée, élève ou chapitre, est entre les flèches
    (« Alice 1 / 22 »).
  - *Petit écran :* la liste, puis les feuilles, toutes à la suite, sans
    flèches ; le décompte et « Imprimer » restent au bas de l'écran.
  - *Défaut trouvé en passant, corrigé :* à l'impression, une page A4 est
    assez étroite pour tomber dans les règles du petit écran, qui
    masquaient l'image de la scène sur la feuille.
- **Second retour du porteur, le même jour** (« toujours trop compliqué ») :
  à l'écran, seulement la barre — le décompte, la feuille montrée entre ses
  flèches, « Imprimer » — et un bouton « Réglages », son idée. Sans rien
  régler : une feuille par élève, une par page, au plus 4 scènes par élève
  (F07.4, « Réglages par défaut »). Ce qui remplace le point précédent sur
  la colonne « Les feuilles » :
  - *« Réglages »,* bouton cerné au signe de deux curseurs, à droite du
    titre « Les feuilles », pour que la barre garde ses trois éléments sur
    une ligne. Il ouvre un panneau flottant sous la barre, sur la feuille :
    le décompte et « Imprimer » restent en vue et suivent les réglages. Le
    panneau porte « Une feuille : par chapitre / par élève », « Pour : Tous
    les élèves ▾ » en « par élève », « À la suite, à découper », puis, s'il
    y a des scènes cochées sans élève, un bloc « Scènes sans élève » : la
    note et « Les répartir », « Au plus [4] scènes à écrire par élève »
    (vider la case : aucun nombre), « ou compléter jusqu'à 4 scènes » et
    les prénoms. Il se referme à l'appui hors de lui ou par « Échap ».
  - *Deux mots sous le décompte,* « 9 sans élève » en ambre ou « 2
    proposées », soulignés en pointillé, ouvrent les réglages : ce qui ne
    sortira pas reste dit sans ouvrir le panneau (recommandation, sans
    commentaire du porteur).
  - *Ce qui reste sous la barre :* le message de demande avant « Répartir
    et imprimer », puis « n scènes réparties · Annuler la répartition ».
  - *Les flèches de la feuille, reprises le 14 octobre 2026 sur sa
    remarque* (la barre passait parfois sur deux lignes selon la longueur
    du titre du chapitre, et les boutons changeaient de place d'une feuille
    à l'autre) : elles quittent la barre et se posent au-dessus de la
    feuille montrée, une à chaque bout, le nom de la feuille et son rang au
    milieu (« La lisière · 2 / 9 »), coupé s'il est trop long. La barre ne
    porte plus que le décompte et « Imprimer », toujours sur une ligne ; le
    panneau des réglages s'ouvre sous les flèches.
  - *Réglages gardés avec le compte* (14 octobre 2026, F07.4) : rien ne
    change à l'écran.
  - *Petit écran :* la barre du bas garde le décompte et « Imprimer » ;
    « Réglages » est à côté du titre, après la liste, et les deux mots
    sous le décompte l'ouvrent, au-dessus de la barre.
- **Le nombre fixé (sans maquette) :** en « par élève », tous élèves
  affichés, un lien discret, « Fixer un nombre de scènes par élève »,
  d'abord sous le réglage, puis, à la reprise du 13 octobre, sous la note
  des scènes sans élève. Cliqué, il devient une phrase dont le nombre s'écrit, « Au
  plus [4] scènes à écrire par élève », suivie d'un « i » (« Que compte ce
  nombre ? ») et de « Retirer ». Le nombre ne donne rien à lui seul ;
  placé sous le décompte, il ne déplace pas « Imprimer ».
- **Compléter un élève (sans maquette) :** sous la note des scènes sans
  élève, à la suite de « La répartir entre les élèves du chapitre », une
  ligne « ou compléter jusqu'à 4 scènes : » et une puce par élève à qui il
  en reste moins — gommette, prénom, ce qu'il lui reste à écrire. Cliquée,
  la puce passe en graphite et dit ce qu'il
  recevrait (« 1 + 1 ») ; un second clic la rend. Quand il ne reste plus
  de scène libre cochée, les autres puces s'éteignent et la ligne le dit.
  La place de « + 1 » est réservée dans la puce, qui ne change pas de
  largeur.
- **Après un partage sous le nombre fixé :** la note dit pourquoi des
  scènes restent sans élève, en ambre : « 2 restent sans élève, sur aucune
  feuille : chaque élève du chapitre a déjà 2 scènes à écrire. »
- **Critique avant de le montrer (skill impeccable, deux lectures
  séparées) :** le détecteur ne relève rien ; la revue de design donne
  23/40 au premier dessin. Corrigé aussitôt : le cadre des élèves à
  compléter, d'abord posé au-dessus de la barre d'impression, loin de « La
  répartir », alors que les deux commandes portent sur les mêmes scènes et
  s'excluent ; un prénom qui se cliquait sans rien recevoir ; « Imprimer »
  qui descendait puis remontait ; « Limiter » et « Ils ont moins de »,
  remplacés par « Fixer un nombre » et « compléter jusqu'à » ; « Au plus 1
  scènes » ; le clavier perdu après « Annuler ». La reprise n'a pas été
  mesurée de nouveau.
- **Laissé en l'état, à juger à l'essai :** le champ du nombre s'ouvre
  vide ; répartir et compléter ne se cumulent pas ; avec une classe
  entière et beaucoup de scènes libres, la ligne des puces peut passer sur
  deux ou trois lignes ; en 390 px, « Retirer » passe sous la phrase.
- **Non construit :** rien d'autre qu'une fenêtre d'impression du
  navigateur — ni PDF, ni mise en page réglable.

**Lot 6 — encouragements et classement.** Aucun écran dans la maquette :
tout est dessiné à la construction, dans le système « Cahiers
d'aventure ». Sans retour du porteur à ce stade.

- **Le tampon :** un rond à l'encre graphite, à double filet, posé un peu
  de travers, comme le tampon du maître sur une copie. Aucune couleur
  d'état : la catégorie se lit à son signe et à son mot — des marches pour
  « Effort », une plume pour « Fine plume », une ampoule pour
  « Créativité ». Pas encore donné, c'est sa place, en pointillé, droite,
  que l'enseignant seul voit. Dans une ligne dense (table du Suivi,
  en-tête d'une colonne du classement), le signe s'écrit sans son rond :
  un rond de plus s'y confondrait avec une gommette.
- **Page de scène, enseignant :** la fiche « Encouragements pour Bilal »,
  au filet graphite, sous la fiche de décision et avant la consigne. Trois
  boutons côte à côte, le tampon de 42 points et son mot dessous ; donné,
  le tampon s'encre et le mot passe en gras ; un appui bref quand on vient
  de le poser, sauf mouvement réduit. Sous les boutons, le tampon d'un
  élève d'avant, en ligne : « Effort, pour Alice ». Sans personne à
  encourager, la fiche tient en une phrase.
- **Scène de l'élève :** une fiche « Mme Laurent t'encourage », les
  tampons reçus en grand (56 points) avec leur mot ; rien quand il n'en a
  pas, et jamais ceux d'un camarade.
- **« Mon travail » :** le tampon reçu sur la ligne de la scène, avant
  l'état ; sous la liste, « Tes encouragements », d'un titre plus petit
  que celui des scènes, avec ses totaux (« Effort 3 »). Quand l'enseignant
  montre le classement, les totaux passent dans l'en-tête des colonnes
  (« Effort … toi 1 ») et la carte porte « Ceux qui en ont le plus, dans
  la classe ». Sous 720 points, les tampons et l'état d'une scène passent
  sous son titre, sur leur rangée, pour toutes les lignes.
- **Le classement :** une colonne par catégorie, sur trois places fixes ;
  chaque ligne donne des prénoms, puis leur nombre de tampons à droite.
  Aucun numéro ne précède un prénom, ni podium, ni médaille. L'élève y lit
  son prénom en gras s'il y est ; son propre total est dans l'en-tête, hors
  de la liste.
- **Suivi, vue « Élèves » :** une colonne « Encouragements » — les trois
  signes une fois dans l'en-tête, trois nombres alignés dessous, un zéro
  laissé vide ; en fiches, sur petit écran, chaque nombre reprend son
  signe. Sous la table, le bloc « Classement des encouragements », avec
  l'interrupteur « Montrer le classement aux élèves », une bulle « Que
  voient les élèves ? », et « Voir la suite », qui ajoute les lignes
  suivantes en gris, légendées « La suite, en gris, n'est montrée qu'à
  vous ».
- **Critique avant de le montrer (skill impeccable, deux lectures
  séparées) :** le détecteur ne relève rien ; la revue de design donne
  23/36 au premier dessin. Corrigé aussitôt : « Toi : 1 », posé sous la
  troisième ligne, se lisait comme un rang, que la règle interdit ; les
  signes étaient illisibles dans un rond de 24 points (le sommet d'abord
  dessiné pour « Effort » est remplacé par des marches) ; la colonne du
  Suivi portait vingt-quatre ronds et des zéros barrés ; le bloc pesait
  autant que la liste des scènes dans « Mon travail » ; la fiche de
  l'enseignant, avec des tampons de 56 points, poussait la consigne sous
  le pli ; la ligne d'une scène s'écrasait en 390 points ; l'appui du
  tampon se rejouait à chaque ouverture de la page. La reprise n'a pas été
  mesurée de nouveau.
- **À dire au porteur, relevé par la critique :** dans une petite classe,
  en début de projet, trois paliers ex æquo compris peuvent couvrir
  presque tous les élèves encouragés (quatre sur cinq dans l'exemple de
  F07-AC83) : celui qui n'y est pas se déduit. La règle n'est pas changée.
- **Laissé en l'état, à juger à l'essai :** le tampon d'un élève d'avant
  ne se retire pas depuis la fiche ; le classement est déployé d'office
  chez l'élève quand l'enseignant le montre ; le titre « Tes
  encouragements » coiffe aussi le classement.

Relevé par les critiques et toujours vrai dans l'application : le tampon
d'une ligne, que rien ne distingue d'un tampon-filtre ; le titre de scène,
cliquable sans le montrer au repos ; « Tout son chapitre » en titre de
colonne ; la largeur des colonnes de la vue « Élèves », qui suit le contenu.

### Étape 9 construite (20 octobre 2026)

**Lot 2 — « Créer un compte ».** Même carte que l'entrée enseignant :
« Continuer avec Google » en tête, « ou », l'adresse et le mot de passe
(« huit caractères au moins » dans l'étiquette), « Créer mon compte », seul
bouton plein, puis la phrase des conditions et ses deux liens (F14-AC03).
Envoyé, le formulaire laisse place à « Un courriel vient de partir vers… » et
« Renvoyer le courriel ». L'entrée gagne « Pas encore de compte ? Créer un
compte » à son pied.

**Lot 3 — le solde d'étoiles.** En tête de la rubrique « Aides IA » de
« Mon compte » : « Il vous reste 34 ✦ pour les aides. », le nombre en canard
foncé ; rien pour le compte du porteur. Sous 10 ✦, la réponse d'une aide
ajoute « Il vous reste 8 ✦. » là où se disait « Encore 10 demandes
aujourd'hui. ».

**Lot 4 — limites gratuites et pass.** Sans maquette : conçus avec impeccable
dans le système « Cahiers d'aventure », critiqués en deux lectures séparées
sur sept captures Playwright (901 à 907, `npm run captures -- etape9`) —
26/40 pour la lecture informée, 24/40 pour la lecture indépendante, sans
constat du détecteur —, puis corrigés aussitôt, sans nouvelle mesure.

- **Le pass, un ex-libris :** une étiquette de page de garde, papier blanc à
  double filet, « Pass du livre » en petites capitales, le titre du livre en
  Vollkorn italique, ce que le pass lève et donne, puis le prix « une fois,
  pour ce livre » sous un filet pointillé ; reçu, la même étiquette porte
  « Reçu le 20 octobre 2026 » en vert. Ni tampon ni couleur d'état : le pass
  n'est ni un état ni l'IA.
- **Le dialogue d'une limite atteinte**, ouvert d'où qu'on soit (chapitre,
  nouveau choix, idée de choix, « Image », pages de présentation) : « Ce livre
  a atteint ses 40 scènes gratuites », une phrase (ce qui n'a pas été fait,
  tout le reste continue, ce qui ne compte pas), l'étiquette, « Acheter le
  pass · 20 € » plein et « Plus tard ». Pour les images, la ligne « Images sans
  limite » vient en tête. L'élève lit une phrase seulement, sans prix.
- **Avant le clic :** dans « Parties et chapitres », le décompte devient
  « 40 scènes sur 40 », en ambre, suivi du lien « Pass du livre » qui ouvre le
  même dialogue sans rien dire de refusé ; en dessous de la limite, « 38
  scènes sur 40 » en gris. « Image », dans la copie, demande au serveur avant
  d'ouvrir le choix : à la limite, rien ne s'importe ni ne se crée.
- **Réglages du projet :** une section « Pass du livre » : le décompte des
  scènes et des images, en ambre quand l'une est atteinte, avec un « i »
  (« Qu'est-ce qui compte ? ») ; l'étiquette sur toute la largeur ; « Acheter
  le pass », bouton cerné, sans répéter le prix.
- **Repris après la critique :** le décompte gris à la limite (ambre et lien
  vers le pass) ; « ✦ » non nommé (« 400 étoiles ✦ ») ; « pour toujours », lu
  comme valable pour le compte (« pour ce livre ») ; aucune issue gratuite dite
  (la corbeille ne compte pas, dans le dialogue et dans la bulle) ; coches
  vertes, couleur de « c'est fait » (graphite) ; prix répété dans les réglages ;
  étiquette étroite dans le panneau ; « Livre gratuit », titre ambigu (« Pass
  du livre ») ; pass reçu réduit à une ligne (l'étiquette datée). Écartés :
  désactiver « Ajouter une scène » à la limite (le dialogue explique mieux
  qu'un bouton grisé) ; un rappel dès 35 scènes (une ligne de plus, que le
  porteur ne veut pas) ; une croix au dialogue (les autres dialogues n'en ont
  pas ; « Échap » et « Plus tard » ferment).

**Lot 6 — l'administration.** Sans maquette, conçue avec impeccable sans les
deux lectures (exception accordée par le porteur), contrôlée au détecteur et
aux captures 921 à 923 : une page de travail, des feuilles blanches sur le
bureau, ni cartes de chiffres ni couleur d'état. « En octobre 2026 » : la
dépense d'IA (dollars, euros, demandes), les ventes, le nombre de comptes, puis
l'interrupteur « Paiement ouvert » et son bouton ; « Un livre signalé » : un
champ pour le lien, « Chercher », puis le livre trouvé et « Retirer ce
partage », bouton brique ; « Comptes » : une table qui défile de côté sur un
téléphone, l'adresse menant à la fiche du compte. La fiche : inscription,
dernière connexion, solde ; « Offrir » (étoiles avec une note pour mémoire,
pass d'un projet) ; ses projets, leur pass et leur partage ; l'histoire de ses
étoiles, du plus récent au plus ancien.

**Lot 7 — supprimer pour de bon.** Dans les formes existantes : « Supprimer
pour de bon », lien brique sous chaque élément de la corbeille, et « Vider la
corbeille », bouton brique au pied du panneau, chacun après un dialogue qui dit
ce qui disparaît ; « Supprimer la classe », bouton brique à côté de « Rouvrir la
classe » sur une classe passée ; « Supprimer mon compte », lien brique au bas de
« Mon compte », puis un dialogue où l'on retape son adresse (captures 931 à 933).

**Lot 9 — pages publiques.** Sans maquette : conçues avec impeccable dans le
système « Cahiers d'aventure », critiquées en deux lectures séparées sur dix
captures Playwright (941 à 951) — 25/36 en lecture informée, les heuristiques 9
ne s'appliquant pas (environ 28/40), et 26/40 en lecture indépendante, sans
constat du détecteur —, puis corrigées aussitôt, sans nouvelle mesure. Le skill
proposait de soumettre au porteur trois structures avant de construire : sa
consigne de construire sans attendre a primé.

- **L'accueil :** le nom en cursive (son seul autre emploi avec le prénom de
  l'élève), la promesse en une phrase, « Créer un compte » plein et « Entrée
  enseignant », « Gratuit · sans carte bancaire · aucun compte pour les élèves » ;
  à côté, la preuve : une double page de livre posée sur le bureau,
  l'illustration du port à gauche, le passage 12 en Vollkorn à droite avec ses
  deux « rendez-vous au », légendée « Une page d'un livre d'essai » et, si un
  livre est réglé, « Feuilleter le livre ». Puis les cinq temps sur des feuilles
  numérotées en canard, deux sortes de livres, qui fait quoi et le matériel,
  « Né dans une classe », ce que cela coûte (le gratuit, puis le pass dans la
  même forme quand la vente est ouverte), et l'appel repris en cursive.
- **Les textes :** une colonne de lecture, un sommaire au-delà de quatre
  sections, l'adresse de contact en lien ; l'aide, une foire aux questions dont
  la première est ouverte (chevron dessiné, questions du pass seulement quand la
  vente est ouverte), les modèles, puis « Écrire au créateur ».
- **Repris après la critique :** l'en-tête sur téléphone s'empilait en trois
  rangées et perdait le nom (une rangée : le nom et « Créer un compte ») ;
  « Gratuit » n'arrivait qu'en bas de page ; cinq couleurs sur les temps, contre
  « une couleur, un rôle » (le rang en canard) ; la carte du pass, d'un autre
  style sur l'accueil (même forme que le gratuit) ; le matériel non dit ; les
  garanties de l'envoi aux IA et le prénom d'un camarade dans un texte corrigé ;
  le sommaire des longues pages ; deux boutons pleins (celui de l'en-tête cerné) ;
  « Questions fréquentes » et « Aide » (« Aide » partout) ; le prix coupé en fin
  de ligne. Laissés : la page en cours non marquée dans l'en-tête ; le zéro barré
  d'Atkinson dans les prix, voix de l'outil.

### Mon compte en page (21 octobre 2026)

Demandé par le porteur, qui jugeait le panneau « Mon compte » devenu « un vrai
bordel illisible » : nom, solde, recharge, six réglages d'IA suivis chacun d'une
ligne d'aide, administration, contact, déconnexion et suppression au même niveau,
sur 380 px. Recommandé et accepté : une page et un menu court. Conçue avec
impeccable dans le système « Cahiers d'aventure », critiquée en deux lectures sur
neuf captures (961 à 969, `npm run captures -- compte`) : 29/40 (informée) et
27/40 (indépendante), corrigée aussitôt, sans nouvelle mesure.

- **Le menu du nom**, sous le nom de la barre du haut : le nom et l'adresse
  (sur une ligne), le solde « 30 ✦ pour les aides » (rien pour le porteur),
  « Mon compte », « Administration » pour le porteur, « Se déconnecter ».
- **La page `/compte`**, une colonne de 800 px au plus : le titre ;
  la feuille « Pour vos élèves » (le nom affiché et la phrase que liront les
  élèves) ; la feuille « Étoiles » (le solde en grand, « Recharger » à sa
  droite, un « i ») ; la feuille « Aides IA », son interrupteur dans l'en-tête,
  sa phrase dans un « i » (« Que se passe-t-il si on les éteint ? »), puis
  deux intertitres discrets, « Textes » (degré de correction) et
  « Images » (nombre, qualité, image à l'ajout), et une ligne par réglage,
  son nom et son « i » à gauche, sa commande à droite ; les « i » disent
  tout en phrases complètes (reprise demandée par le porteur le même jour).
  La feuille
  « Connexion » : l'adresse et le mot de passe (« •••••••• », ou « Aucun :
  vous entrez avec Google »), chacun avec « Changer », qui ouvre à sa place
  un petit formulaire (« Envoyer le lien » ou « Enregistrer », « Annuler ») ;
  une adresse demandée attend ses liens, en ambre, sous l'adresse actuelle. Au pied, hors des feuilles,
  « Écrire au créateur » et « Supprimer mon compte » ; le dialogue de
  suppression ajoute « Vos 30 ✦ restantes sont perdues. ».
- **L'enregistrement** se dit au bout de la ligne changée (« ✓ Enregistré »,
  qui s'efface après deux secondes et demie), ou « Pas enregistré ·
  Réessayer » en brique.
- **Une recharge payée** revient sur cette page, avec « Vos étoiles sont
  arrivées. ».
- **La mention « ✦ Image créée à l'ajout »** porte l'interrupteur du réglage, à
  la place du lien « Régler » qui ouvrait le panneau : il s'éteint sans quitter
  le chapitre et reste visible pour se rallumer.

Laissé après la critique : la confirmation par l'adresse retapée (F14-AC26) ;
le prix des aides en étoiles, que F14-AC07 ne montre pas ; les bascules
choisies en graphite et les cases cochées en canard (une couleur, un rôle) ;
les niveaux CE1 à CM2, remplacés le même jour, sur décision du porteur, par
« Âge des lecteurs » dans les réglages du projet (F13-AC29) : une bascule de
cinq choix (« 6–8 », « 8–10 », « 10–12 », « 12–15 », « Adultes »), sous
« Mise en forme des élèves » et avant « Pour l'IA, notre façon d'écrire »,
montrée quand les aides sont proposées, avec une phrase : « L'IA écrit et
corrige pour des lecteurs de cet âge. », complétée dans un projet de classe
par « C'est aussi l'âge des élèves qui écrivent. ». Migration
`age_des_lecteurs`, en base locale seulement.

### Réglages du projet resserrés (21 octobre 2026)

Le porteur jugeait le panneau « trop rempli » : il tenait près de deux écrans
(environ 1 490 px). Les phrases d'aide n'en faisaient qu'un dixième ; la grille
des neuf styles (400 px) et l'étiquette du pass (240 px), le reste. Repris, sans
règle changée, à environ 780 px : quatre ensembles sous leur intertitre — le
titre et l'image ; « Pass du livre », en une ligne (le décompte, puis « Acheter
le pass · 20 € », ce qu'il donne dans un « i » ; reçu : « ✓ Reçu le … : scènes
et images sans limite pour ce livre. ») ; « Les élèves », deux interrupteurs ;
« Pour l'IA », l'âge des lecteurs et « Notre façon d'écrire » ; « Images », le
style choisi replié (son exemple, son nom, « Changer », qui ouvre la grille,
refermée au choix d'un style sauf « Autre ») et « Héros absent des images ».
Chaque explication passe dans un « i » nommé par une question, en phrases
complètes. L'étiquette du pass reste au dialogue d'une limite atteinte.

### Bibliothèque d'images (21 octobre 2026)

Décidée par le porteur (F10.1, F10-AC53 à AC55), sans maquette, dans le système
« Cahiers d'aventure » et la forme dense et sobre de l'administration. Dans
l'administration, une feuille « Bibliothèque d'images » porte un seul bouton,
« 15 images à relire » (ou « Ouvrir »), qui mène à sa page : « À relire (n) »,
une phrase, puis une grille de vignettes 3:2 agrandissables d'un clic, chacune
avec sa sorte (« Repérage d'un chapitre », « Image de scène »), « Accepter » et
le lien « Refuser » ; « Dans la bibliothèque (n) », la même grille, avec
« Mots-clés », « En anglais », « Enregistrer » et « Retirer de la bibliothèque »
en brique. Un message vert d'une phrase après chaque geste. Dans « Choisir une
image », un champ de recherche sous « Visuels proposés », au-dessus des
vignettes ; les images de la bibliothèque suivent les visuels livrés, sans
marque à part (leur nom au survol : leurs premiers mots-clés). Dans « Mon
compte », une ligne « Bibliothèque d'images » sous « Image créée à l'ajout »,
son interrupteur et un « i » (« Que devient une image proposée ? »).
Migrations `age_des_lecteurs` et `bibliotheque_d_images`, en base locale
seulement. Captures 980 à 984 (`npm run captures -- compte`).

### Fantaisie et mascotte (22 octobre 2026)

Demande du porteur : « une touche de fantaisie, d'enfant » sur un site qu'il
juge « joli mais un peu triste ». Une critique en deux lectures indépendantes
(captures de 26 écrans, adulte, élève et public, et relevé du code) donne
28/40 en ergonomie : le défaut est émotionnel, pas fonctionnel.

**Diagnostic.** Les illustrations portent seules la gaieté ; leur cadre est
celui d'un outil de gestion : fond `--bureau` gris partout, titres en
grotesque noir très gras, cartes blanches, boutons cernés. Rectifié sur
remarque du porteur le même jour : ces illustrations sont des images de
repérage des projets et des chapitres (F10.1), visuels par défaut ou images
choisies par chaque enseignant (importées, créées par l'IA dans l'un des huit
styles) ; elles varient d'un compte à l'autre et ne sont pas l'identité du
site. Les pages générales (accueil public, entrées, « Qui utilise cet
ordinateur ? », « Mes classes », « Mon compte », aide, « Lire », pages vides)
n'ont aucune image propre, hormis l'illustration de l'entrée. Le site
emprunte donc sa chaleur au contenu des utilisateurs : la sienne doit venir
de la mascotte, de l'espace élève et des moments, et tenir à côté de
n'importe quelle image de projet (photo, dessin d'enfant, pixel). Cinq causes :
l'élève hérite tel quel du bureau de l'adulte (même fond, même barre, mêmes
titres) ; aucun personnage, le dragon n'étant qu'un logo de 30 px, éclipsé à
l'entrée par le chat de l'illustration ; aucun grand moment (livre prêt en
bandeau vert d'une ligne, remise en une phrase, « Lire » vide aux trois
quarts, aucun état vide illustré) ; couleur confinée aux états, le système
« Cahiers d'aventure » étant réduit à son minimum (cahier en liseré, tampon
en petite pastille pâle) ; voix du récit (Vollkorn) absente des titres, sauf
dans la Préparation, l'écran le plus chaleureux. À garder tel quel : les
illustrations et cartes-cahiers, la copie à marge rouge, les prénoms en
cursive et leurs gommettes, la page de livre de l'accueil public.

**Décidé par le porteur le 22 octobre 2026, sur recommandation :**

- **Où va la fantaisie.** L'espace élève, franchement (choix du prénom,
  « Mon travail », « Lire », remise, tampons reçus), et chez l'adulte les
  seuls seuils : premier projet, écrans d'aide, états vides, livre prêt, PDF
  créé, partage. Les écrans de travail de l'adulte (Suivi, scène, parties et
  chapitres, mise en page, réglages) restent tels qu'ils sont. Cela tranche la
  piste « espace élève plus chaleureux et fantastique » de
  [Direction visuelle retenue](#direction-visuelle-retenue-et-déclinaisons-à-préciser).
- **Le dragon devient la mascotte du site, personnage principal**
  (révise [F11.6](specifications.md#f116--trois-temps-pour-préparer-le-livre)).
  Il paraît aux moments ci-dessus, jamais dans la copie ni le Suivi ; il ne
  bouge pas en boucle, dit une phrase au plus, sans bulle qui surgit ni geste
  obligatoire ; il n'est jamais le visage de l'IA, qui garde ses étincelles en
  canard pâle. Les animaux des illustrations restent des figurants. Ne pas
  reproposer une troupe de mascottes. Révisé le même jour : une souris
  devient son acolyte, seule autre personnage récurrent (voir « Caractère du
  dragon » plus bas).
- **L'espace élève quitte le gris du bureau** : fond papier chaud et uni,
  titres en Vollkorn, prénom en cursive, en grand, couleur du chapitre de
  l'élève en bandeau. Les écrans de l'adulte gardent `--bureau` et leurs
  titres. Un « thème enfant » complet (couleurs vives, police ronde) est
  écarté : il infantiliserait le cycle 3 et romprait « une couleur, un rôle ».

**Décidé ensuite le même jour, sur recommandation :**

- **Dessin :** la mascotte est illustrée dans le style des visuels de
  l'application (« Illustration 2D lumineuse », `domaine/illustration.ts`).
  C'est un vrai dragon, avec de vraies ailes de dragon : les ailes en forme
  de pages ne servent qu'au sens du logo (précisé par le porteur). Ce qu'il
  reprend du logo : voir « Caractère du dragon ». Le porteur la génère :
  d'abord une planche de référence, puis chaque pose avec cette planche en
  image de référence, sur fond transparent. Si le personnage dérive d'une
  pose à l'autre, repli sur un dessin vectoriel tiré du logo.
- **Entrée :** révisé le 23 octobre 2026 (voir
  [Entrées en livre-jeu](#entrées-en-livre-jeu-23-octobre-2026)) : plus de
  ville, une scène du dragon par entrée, sur la page de gauche du livre.
- **Mouvement :** une seule arrivée brève quand un moment s'ouvre (il se
  pose, environ un quart de seconde), puis immobile ; supprimée si le système
  demande moins de mouvement ; ni clignement, ni fumée au survol, ni boucle.

**Caractère du dragon (bible de personnage, entretien du 22 octobre 2026) :**

- **Rôle :** le premier lecteur de la classe. Il a faim d'histoires, attend
  la suite, se réjouit d'une scène remise et du livre fini ; il n'explique
  rien et ne juge pas les textes (l'enseignant guide et juge, l'IA aide, les
  élèves écrivent). Écartés : guide, qui doublerait les écrans d'aide ;
  héros, qui prendrait la place des personnages des élèves (sauf dans les
  livres d'exemple du site, voir « Ce qu'ils ne font jamais »).
- **Tempérament :** gentil, enthousiaste, un peu pataud, jamais bête. Il se
  croit redoutable : ému, il lâche une petite fumée qui ne fait peur à
  personne. Grand lecteur, il connaît des tas d'histoires. Écartés :
  effrayant, bête (dévaloriserait la lecture), sage (rôle de l'enseignant).
- **Une acolyte, la souris** (idée du porteur, qui révise le « dragon
  seul » décidé plus tôt le même jour) : elle adore les livres, mais pour
  les croquer, quand le dragon en prend soin ; tous deux « dévorent » les
  livres, elle au sens propre, lui au figuré. Le dragon reste le
  personnage principal. Elle sert aussi la place disponible : le dragon dans
  les grands espaces (accueil, entrées, livre fini, écrans d'aide), la
  souris dans les petits (coin d'une carte, près d'un bouton, téléphone).
  Pas d'autre personnage récurrent : les animaux des illustrations restent
  des figurants, les objets de la classe (crayon, gomme, encrier, cartable)
  servent d'accessoires. Le visuel par défaut de la bibliothèque montre déjà
  une souris : peu importe, dit le porteur, on dessine la nôtre.
- **La souris :** gourmande, futée, sans gêne, petite, vive et ronde, d'une
  couleur chaude qui contraste avec le bleu du dragon. Elle grignote les
  marges, les pages blanches, les vieux papiers, un coin de couverture,
  jamais un texte écrit par la classe : le dragon veille, et il gagne
  toujours sur l'essentiel. Futée face au dragon pataud, petite face au
  grand. Elle ne parle pas : poses et mimiques seulement ; seul le dragon
  parle. Pelage noisette (caramel), ventre crème, oreilles roses : la
  couleur opposée du bleu canard ; le gris ramènerait la tristesse, le blanc
  disparaîtrait sur le papier.
- **Noms :** aucun pour l'instant ; le porteur n'est pas sûr qu'il en faille
  un, à revoir plus tard (piste : les faire baptiser par sa classe, une fois
  pour tous). Un nom propre à chaque classe est déconseillé.
- **Ordre :** d'abord une planche de référence par personnage (face,
  profil, trois-quarts, quelques expressions) et une image des deux ensemble
  pour fixer leurs tailles, générées par le porteur. Planche du dragon
  retenue le 22 octobre 2026, au troisième essai :
  [dragon-reference.webp](../identite/mascotte/dragon-reference.webp) (tête
  identique dans toutes les vues, taille de tête ramenée à celle d'un jeune
  dragon, livre rouge uni ; rendu un peu en volume, à juger à côté des
  visuels). La recopier en image de référence pour chaque pose. Retenue le
  même jour, une image qui relie le personnage au logo, dans sa composition :
  [dragon-livre-ouvert.webp](../identite/mascotte/dragon-livre-ouvert.webp)
  (tête au creux du livre, pointes des vraies ailes aux coins des pages,
  queue en signet sous le dos ; il lève le nez de sa lecture, le livre se
  lisant dans les deux sens comme dans le logo). Illustration, non version
  du logo : elle ne le remplace jamais (barre, icônes, livre). Le poids de la
  couverture rouge est à juger sur la vraie page. Planche de la souris
  retenue le même jour, au deuxième essai, alignée sur le rendu lisse du
  dragon (la première, au poil tracé et à l'encre, rappelait un dessin animé
  ancien) : [souris-reference.webp](../identite/mascotte/souris-reference.webp).
  Le lissage a adouci sa malice : chaque prompt de pose la redemande
  (regard en coin, sourire en biais). Image des deux ensemble retenue au
  deuxième essai, qui fixe leurs tailles : la souris debout arrive au
  deuxième livre d'une pile de trois où le dragon est assis
  ([dragon-et-souris.webp](../identite/mascotte/dragon-et-souris.webp)) ;
  au premier essai, deux fois trop grande, elle effaçait le contraste du
  duo, et le dragon avait viré au bleu roi. Les poses ensuite,
  commandées par le plan des pages générales (accueil, aide, pages vides…)
  que le porteur veut revoir dans un travail à part.
- **Ce qu'ils ne font jamais :** paraître dans la copie, le Suivi, les
  réglages ou la mise en page ; paraître aux moments de perte ou d'incident
  (conflit de sauvegarde, texte gardé à part, enregistrement en échec) ;
  juger un texte, comparer ou classer les élèves ; presser quelqu'un ; être
  le visage de l'IA ou la présenter ; bouger en boucle ou bloquer un geste ;
  entrer dans le livre d'une classe ou son lecteur en ligne. Une page
  introuvable ou une page vide restent permises, rien n'y étant perdu.
  Exception décidée par le porteur le 26 octobre 2026 : les deux mascottes
  peuvent être les personnages, héros compris, des livres d'exemple du site
  (le petit livre à choix de cycle 2,
  [plan](plan.md#suite-recommandée-après-louverture), point 3), jamais d'un
  livre de classe ; sans nom propre, la souris toujours muette.
- **Ce qu'il reprend du logo :** le bleu canard du corps (ventre crème), la
  queue à pointe en flèche, la petite fumée, un livre comme accessoire
  fréquent sans être obligatoire. Sa tête est celle d'un vrai dragon, sans
  forcer la ressemblance avec le logo.
- **Âge et taille :** un jeune dragon de la taille d'un gros chat, grands
  yeux, ailes un peu petites pour lui : il vole mal. Ni bébé (trop jeune pour
  le cycle 3), ni grand dragon. Précisé par le porteur sur la première
  planche : pas de corps potelé ni de petites pattes de bébé ; l'allure et
  les proportions de cette planche lui conviennent. Le côté pataud passe par
  les expressions et les gestes, pas par la silhouette.
- **Parole :** il ne parle qu'aux élèves, en les tutoyant, à la première
  personne, une phrase au plus, avec des mots de lecteur gourmand. Chez
  l'adulte, il figure sans parler ; les phrases restent celles de l'outil.

**Reste à décider :** leurs réactions aux moments, la liste
exacte des moments et leurs phrases, un nom
éventuel, les valeurs (teinte du papier, tailles des titres). Rien n'est
construit ; la construction demande l'instruction du porteur.

### Accueil en livre-jeu (22 octobre 2026)

Le porteur juge l'accueil du lot 9 « naze » et le fait refaire de zéro, sans
critique de l'existant. Entretien court, puis une maquette jetable (fichier
HTML hors de l'application, captures en 1440 et 390 px), reprise trois fois
sur ses retours. Il en autorise la construction le même jour, à réviser
ensemble ensuite. Règle de la page : [F14](specifications.md#f14--ouverture-offre-et-exploitation),
« Pages publiques ».

**Décidé par le porteur, sur recommandation sauf mention :**

- **Promesse :** « Votre classe écrit son livre-jeu. » (devenue « Votre
  classe écrit son livre. » le 23 novembre 2026, plus bas), puis une phrase :
  chaque élève écrit ses scènes, l'application guide à chaque étape, le livre
  s'imprime et se lit en ligne. Écarté : « dont vous êtes le héros », nom
  d'une collection de Gallimard. Le message à faire ressortir, de sa part :
  « pas compliqué, entièrement guidé et assisté ».
- **La page est un livre-jeu** (son idée) : chaque section est un passage
  numéroté, et ses choix, dans la forme exacte des phrases de choix du livre
  (Vollkorn italique entre deux filets, renvoi cerclé en canard), sont les
  liens de la page ; « Créer un compte » garde la forme du bouton principal,
  seul bouton plein. Les numéros sautent comme dans un vrai livre (1, 12, 19,
  27, 33, 40, 52), dans l'ordre de lecture.
- **Le premier écran :** un grand livre ouvert en image (toile bleu canard,
  pages planes, générée par le porteur, agrandie à 2000 px), le texte et
  l'illustration posés en HTML sur ses pages ; le dragon à côté, assis, qui
  lit. Écartés : le dragon de la pose du logo (sa couverture rouge
  concurrencerait le livre et la brique) ; un livre aux pages courbes, dont le
  contenu courbé par un filtre SVG crénelait le texte, décalait les clics et
  tenait mal dans Safari.
- **Les autres passages : des feuillets détachés,** du papier du livre (pris
  dans son image), de même hauteur partout (demandé par le porteur), une
  légère inclinaison alternée, une ombre douce. Ils alternent à gauche, à
  droite et au milieu ; hors des feuillets, des captures de l'application
  imprimées et scotchées (ruban au rose bristol), des notes manuscrites en
  cursive, les personnages. Écartés : la demi-page coupée au pli (« pas beau »)
  et les feuillets déchirés (le dragon prend soin des livres, et le coin
  grignoté de la souris n'est drôle que sur des pages intactes).
- **Les passages :** 1, la promesse ; 12, « Un projet, en trois temps »
  (« quelques semaines ou quelques mois », pas « une année », corrigé par le
  porteur) ; 27, ses deux livres à feuilleter, avec sa photo
  des livres imprimés à côté ; 33, « Dans votre classe », qui absorbe le 19,
  « Tout est prévu » (son idée d'une page qui développe les fonctions,
  fusionnée le même jour : la moitié de ses lignes redisait le 12) ; 40, « L'IA, si vous
  voulez. Et ce que cela coûte. », l'IA comme aide de l'enseignant ; 52, « Né
  dans une classe », signé, puis « FIN ». Les données des élèves ne font pas
  de passage (décision du porteur) : elles iront dans l'« Aide ».
- **La visite en vidéo** (son idée) : un bouton « Le tour en 1 min 30 » sur
  l'illustration de la première page, qui ouvre une fenêtre ; une minute
  trente environ (un peu plus si le rythme le demande, décidé le 24 octobre
  2026), sous-titrée, hébergée avec l'application (pas YouTube, pour
  ses traceurs), lancée par un clic seulement. Sans vidéo, pas de bouton.
- **Les personnages :** le dragon lit à côté du livre au premier écran et dort
  sur son livre à la fin ; la souris grignote le coin du dernier feuillet. Une
  seule arrivée brève du dragon, puis immobile. Leurs poses définitives sont à
  générer par le porteur ; en attendant, des découpes des planches de
  référence.

**Proposé, à juger à la révision :** le fond chaud de la table (`#f2ede3`) à la
place du gris du bureau, sur cette page seulement ; les notes manuscrites en
cursive (la cursive est permise à l'accueil) ; les captures, prises sur la base
locale, que le porteur remplacera par celles qu'il préfère.

**Écrans voisins, demandés le même jour (F14-AC39) :** « Se déconnecter » mène
à l'accueil ; l'entrée enseignant, l'inscription et le mot de passe oublié
portent « Retour à l'accueil » au-dessus du nom, qui mène aussi à l'accueil ;
l'entrée des élèves aussi, à sa demande.

**Construit en local le même jour, à réviser avec le porteur :** `(public)/page.tsx` et
`accueil.module.css`, images dans `public/accueil/` (le livre maître dans
[identite/accueil](../identite/accueil/)). L'en-tête des pages publiques devient « Aide ·
Entrée des élèves · Se connecter » (« Élèves » sur téléphone, où le nom du site reparaît).
Les deux livres viennent de leurs partages (`LIVRES_DE_L_ACCUEIL`, `serveur/accueil.ts`) ;
sans eux, le passage 27 et ses renvois disparaissent. Critiqué en deux lectures sur 22
captures Playwright (1440 et 390 px) : 28/40 (informée) et 27/40 (indépendante), aucun
constat du détecteur ; corrigé aussitôt, sans nouvelle mesure : captures recadrées sur un
détail lisible, une par passage ; « Créer un compte » ajouté au 40, où l'on se décide ;
« rendez‑vous » insécable et renvoi aligné sur la dernière ligne ; choix à la suite du texte
(la hauteur commune devient un minimum, le contenu agrandi ne déborde plus) ; ce que donnent
les 30 étoiles ; chiffres de l'offre en Vollkorn. Laissés : la hauteur commune, qui laisse du
blanc au bas des passages courts (règle du porteur) ; les huit lignes du 19 ; les cadres « à
venir » (photo des livres, capture « Qui utilise cet ordinateur ? »), visibles en
développement seulement.

**Retouches du premier écran, décidées ensuite le même jour :** le titre de la première page
dans la cursive des écoles (Playwrite FR Trad), plus grand, et lui seul (les titres des
feuillets restent en Vollkorn, la cursive gardant les notes et la signature) ; l'image de la
page gauche en trapèze, plus large en bas comme la page en perspective, centrée entre la
tranche et l'ombre du pli ; le dragon, nouveau dessin retourné, tourné vers la page de droite
sur grand écran, et penché vers le texte sur téléphone. La visite en vidéo : une minute trente environ, en quatre temps (la classe prépare au tableau, un
élève écrit et remet, l'enseignant relit et valide, le livre se compose puis se feuillette
imprimé), en animation (« motion design ») sur les vrais écrans de l'outil, dans l'univers des
cahiers d'aventure ; voix de synthèse (ElevenLabs), décidé par le porteur le 23 octobre 2026 à
la place de sa propre voix, une version anglaise devant suivre, la française d'abord ; sources,
script et découpage dans [video/visite](../video/visite/) ; son bouton (« Le tour en vidéo ») ne paraît en ligne qu'avec la vidéo. L'image de
la page gauche, qui en est l'affiche : une photo de sa classe au travail si le porteur peut
la prendre, sans visage reconnaissable ; en attendant, une illustration créée par IA dans le
style des visuels, jamais une fausse photo.

**Le passage 12 en captures (repris le même jour, à sa demande) :** la feuille reste fixe
sur grand écran pendant que défilent à côté trois captures par temps, choisies par lui
(originaux dans [identite/accueil/captures](../identite/accueil/captures/)) ; le signe du
temps montré s'allume en canard ; chaque temps est un lien vers sa première capture, le
défilement doux s'arrête quand la feuille est fixée, sans faire clignoter les signes en
chemin. Temps 1 : le héros (« La classe définit son histoire : le monde, le héros,
l'enjeu. »), deux chapitres et deux scènes découpés et scotchés, les chemins ; temps 2 :
la fiche de rédaction d'abord (on écrit sur le cahier, puis on recopie), la scène
recopiée avec la correction proposée par l'IA, le Suivi ; temps 3 : relire, les pages
peu remplies, le livre lu en ligne. Un porte-bloc sous la feuille du 12, son idée, essayé
puis retiré le même jour sur avis franc : une seconde grande masse canard juste après le
livre, plus lourde que les captures qu'elle devait servir, et qui affaiblit le bouton
principal ; ne pas le reproposer. Sur téléphone, la feuille défile, une seule capture
par temps (accepté), et les feuillets prennent la hauteur de leur texte : la même
hauteur ne vaut que sur grand écran (décidé par lui). Mots écartés à sa demande :
« reprise » et « remettre », peu clairs pour un visiteur (« faites retravailler »,
« puis vous corrigez »).

**Captures du 12 en grand (23 octobre 2026, à sa demande) :** sur grand écran et tablette, un clic
ouvre la capture seule en grand, dans un cadre blanc à sa taille, sur un voile, sans sa note
(le fond noir et la légende retirés à sa demande le 25 octobre 2026), « Fermer » posé sur son coin
(Échap, clic à côté ou « Fermer ») ; une loupe au survol le dit ; pas de galerie, qui doublerait le défilement des temps ;
le collage des chapitres et des scènes ne s'agrandit pas ; rien sur téléphone, où la capture
prend déjà toute la largeur. La dernière capture du temps 3 est un passage d'« Électro Nick » lu en ligne (texte, illustration,
trois choix), prise dans le lecteur local ; elle mène à ce livre quand il est sur l'accueil
(« Lire le livre » au survol), et redevient une capture qui s'agrandit sinon. Écartée : la page de
titre d'un livre d'essai qui n'existe pas, dont le bouton « Commencer la lecture » ne se cliquait
pas. Légende du temps 2 au pluriel : « Les élèves recopient leur scène
sur l'ordinateur, puis vous corrigez. »

**Le passage 33 (repris le 23 octobre 2026) :** à côté de la feuille, une pile bancale de
quatre écrans, de bas en haut : les deux sortes de récit, deux étiquettes d'élèves, le code
secret d'un élève, ses encouragements ; au sommet, la souris en équilibre sur une patte,
fière, tournée vers la page (identite/mascotte/souris-equilibre.webp, retournée). Pose
recommandée et retenue : fière et sûre d'elle, ni peureuse (contre son caractère et contre
« tout tient ») ni en train de grignoter (gag réservé à la fin). La pile, d'abord de cinq
écrans dont l'aide d'une étape et la grille des prénoms, est réduite sur avis franc pour
qu'on lise chaque morceau. Sur téléphone, la pile passe sous la feuille.

**Retouches voisines du même jour :** le nom du logo descendu de 0,14 em (la cursive portait
ses majuscules trop haut, à côté du dragon et des liens), dans le composant du logo, donc
partout ; les prénoms des étiquettes imprimées ne sont plus coupés en haut ni en bas par la
nouvelle cursive (la case ne coupe plus que sur la largeur).

**Le passage 27 (repris le 23 octobre 2026) :** les deux livres, posés sur le feuillet, sont
des livres fermés au format du livre imprimé (A5), un peu de travers, dos ombré et tranche des
pages ; leur couverture est la face avant du livre imprimé, déposée par le porteur dans
l'administration (« Livres de l'accueil », F14-AC40, qui remplace la variable
`LIVRES_DE_L_ACCUEIL`) ; sans elle, leur page de titre, celle que le lecteur en ligne ouvre
(titre, sous-titre, illustration entière, ou l'image d'une page de titre faite à la main).
Les vraies couvertures, fournies par lui le même jour, l'emportent sur la page de titre en
petit : colorées, reconnaissables, et les mêmes que dans les mains des familles.
Dessous, « 323 passages », lu sur le numéro du dernier passage du partage (rien en récit
classique), et « Feuilleter ». Écartés : les cartes de la première version, image en portrait
sur une étiquette blanche, qui rognaient l'illustration en paysage ; l'illustration plein cadre,
rognée elle aussi et étrangère au livre comme au lecteur ; les livres en phrases de choix, trop
petits dans le passage qui doit les montrer. Le nombre de fins n'est pas donné : seule la
vraie fin est marquée, les autres renvoient à une sauvegarde. Les livres restent petits pour que
le feuillet garde la hauteur commune ; la preuve en grand est la photo des livres imprimés, une
vraie photo, jamais une image générée, prise par le porteur le 23 octobre 2026 (original dans
[identite/accueil](../identite/accueil/photo-des-livres.jpg)) : vue de dessus, en lumière du
jour, « Le labyrinthe oublié » ouvert sur sa fiche aventure et son premier passage, un crayon et
un dé, « Électro Nick » relié à côté. Recadrée en 4:3 sur le livre ouvert, la couverture
d'Électro Nick coupée de moitié, pour ne pas redire celle du livre à cliquer. La redite avec la
dernière capture du 12 (« Électro Nick » en ligne) est gardée : là on voit le lecteur, ici on
ouvre le livre. Les deux livres sont partagés par lien en local et en ligne depuis le
23 octobre 2026.

**Le passage 40 (repris le 23 octobre 2026) :** titre « Ce que cela coûte. », mot pour mot la
question des phrases de choix qui y mènent ; l'IA passe à l'intérieur, sous « L'IA, pour vous
seulement. » : l'aide de l'enseignant, jamais des élèves, qui écrivent eux-mêmes ; les
illustrations mises en avant, les héros reconnaissables d'une image à l'autre (demandé par le
porteur). Le feuillet à gauche, à droite la **fiche aventure de
l'enseignant** (son idée, sur recommandation) : feuille blanche imprimée, cases tracées, valeurs
écrites au crayon dans la cursive des écoles (bourse, étoiles), inventaire coché en canard ; entre
les deux, la souris. Vente fermée : « Gratuit. » en grand et une phrase. Vente ouverte : deux
choix à cliquer, « Un livre jusqu'à 40 scènes » (gratuit) et « Un grand livre » (le pass), toujours
visibles, empilés, celui qui est choisi cerné de canard ; la fiche se réécrit au crayon, et la
souris s'écarte dans une bouffée de fumée pour que le dragon se pose (son arrivée brève),
l'inverse au retour, rien avant le premier clic, rien avec « réduire les animations » ; un clic sur
l'animal passe aussi à l'autre livre (demandé par le porteur), au clavier compris. Sur tablette,
l'animal n'est pas affiché (il tombait sous la fiche, égaré : retiré à sa demande) ; les deux
choix suffisent. Sur téléphone, où tout est l'un sous l'autre, il est rendu le 25 octobre 2026 à sa
demande, entre le feuillet et la fiche : un clic sur lui change de livre sans remonter aux choix ;
choisir un livre fait descendre la page jusqu'à l'animal, et l'écriture comme l'arrivée attendent
la fin du défilement. La fiche,
enrichie le même jour à sa demande : pictogrammes au trait graphite devant chaque case (bourse,
étoiles des aides, livre, cadre d'image, sac pour l'inventaire), « Aventurier : vous » au crayon
sur un pointillé, et sur la table un dé rouge et un crayon bleu canard, illustrations générées par
lui dans le style des mascottes, détourées (originaux dans `identite/accueil/`). Écarté : un cadre
décoré par l'IA, qui tirerait vers le grimoire et concurrencerait les chiffres. Arrêtés
avec lui contre ses premières idées : un clic et non un survol (tablettes, téléphones, fiche qui
changerait en allant vers « Créez un compte ») ; petit livre et grand livre, non gratuit et
« premium » ou super-pouvoir, qui ferait paraître l'offre gratuite bridée ; la souris qui
s'écarte, non une transformation, les deux personnages étant distincts ; pas de page découpée en
deux (demi-page écartée au début, bon de réduction). La capture de l'IA est retirée (le 12 montre
déjà la correction). La souris tient son petit livre rouge, le dragon, assis, serre un gros livre bleu (poses du
porteur, 23 octobre 2026, détourées ; retournés tous deux pour regarder la fiche ;
originaux dans `identite/mascotte/`).

**Le passage 52 (repris le 23 octobre 2026) :** titre « D'où vient cet outil. », mot pour mot la
question qui y mène (« Né dans une classe », jugé pas beau par le porteur, est retiré). Le récit,
choisi par lui : le souvenir d'enfance des « livres dont vous êtes le héros », entre guillemets,
en souvenir personnel seulement (nom d'une collection de Gallimard, à ma connaissance une marque :
jamais en titre ni en slogan ; le nom du genre reste « livre-jeu ») ; sept ans d'apprentissage de
la programmation en autodidacte avec cette idée ; quatre ans de livres-jeux écrits par sa classe
avec les versions successives de l'outil ; « Écrivez-moi » et l'adresse de contact ; signé
« Nicolas, professeur des écoles ». Les deux personnages sont posés sur la ligne du pied de page,
le sol de la table (son idée, préférée au cul-de-lampe d'abord retenu, puisque le récit remplit
désormais le bas du feuillet) : la souris s'y tient en grignotant le coin du feuillet, qui s'arrête
juste au-dessus, le dragon y dort sur son livre, plus petit, contre le coin droit.

**Le pied des pages publiques (repris le 23 octobre 2026, jugé « moche » par le porteur) :** une
bande blanche dont le filet du haut est le sol de la table de l'accueil ; à gauche le logo et
« Votre classe écrit son livre. » (« son livre-jeu » jusqu'au 23 novembre 2026) en Vollkorn italique ; trois colonnes de liens sans
soulignement, coiffées de petits titres en capitales (« Commencer » : créer un compte, entrée
enseignant, entrée des élèves ; « Besoin d'aide ? » : aide, « Écrire au créateur », l'adresse en
bulle ; « Informations » : confidentialité, conditions, mentions légales) ; une barre basse,
« Fait par un enseignant, pour écrire avec sa classe. » et « © année Il était une classe ». Sur
téléphone, le logo puis les colonnes sur deux.

**Critique d'ensemble (23 octobre 2026), en ligne jusqu'à `2c9ffe5` :** deux lectures séparées
sur captures Playwright (1440 × 900, 1366 × 657, 1024 × 768, 390 × 844 ; vente fermée et ouverte,
le 40 avec chaque livre, une capture du 12 agrandie, le lecteur ouvert depuis le 27, l'aide et les
mentions légales) : 27/40 (informée) et 29/40 (indépendante, 40 captures, 7 et 10 jugés sans objet
puis ramenés sur 40) ; le détecteur ne relève que le rebond de l'arrivée du dragon au 40. Aucun
défilement horizontal de 320 à 1440 points. Par niveau (informée) : persuasion 3/4, rédaction 3/4,
direction artistique 3/4, parcours 3/4, adaptation 2/4, accessibilité 2/4, technique 2/4. Les deux
lectures s'accordent : le parti pris du livre-jeu est tenu et sert le propos (la fiche aventure
comme grille de prix, la photo des livres imprimés, le récit signé, « L'IA, pour vous seulement »).

Corrigé aussitôt, sans changer de règle ni de contenu :

- **Typographie :** espaces insécables devant « : » et « ? » et dans les guillemets, partout sur
  la page et au pied (une légende du 12 commençait sa seconde ligne par deux-points sur téléphone).
- **Noms lus par un lecteur d'écran :** les choix ne disent plus « rendez-vous au12 », ni les
  livres du 40 « scèneset 10 imagesGratuit », ni les temps du 12 « ensemble.Projeté ».
- **Portable bas (1366 × 657) :** la feuille fixe du 12 dépassait de l'écran, ses choix cachés
  pendant tout le défilement des captures ; sous 760 points de haut, les feuillets prennent la
  hauteur de l'écran (600 à 680 points), la liste du 33 et les livres du 27 se resserrent, tous
  gardent la même hauteur. Le 33 dépassait de 31 points la hauteur commune : sa liste se resserre.
- **Premier écran sur tablette :** le texte de la page tombait à 12 points (9 pour « Gratuit,
  sans carte bancaire ») ; sous 1180 points, le dragon réduit et le livre s'élargit (texte vers
  13 points, la mention à 11,5 au moins) ; le jambage du « j » de « livre-jeu » ne touche plus la
  ligne suivante.
- **Formes :** « Inventaire » n'est plus souligné (il passait pour un lien) ; la légende d'une
  capture sur deux lignes reste centrée ; la souris du 52 se tient juste sous le coin qu'elle a
  grignoté (le feuillet s'arrêtait 100 points plus haut) ; le dragon du 40 se pose sans rebond.
- **Technique :** les images de l'accueil étaient servies « private, no-store », donc rechargées
  à chaque visite (elles se gardent désormais, comme les illustrations) ; les mascottes, de
  1 000 à 1 300 points de large pour un affichage de 90 à 330, réduites dans `public/accueil/`
  (originaux inchangés dans `identite/`) ; les captures du 12 étaient servies à 640 points pour
  650 affichés, en qualité 75 : elles le sont à leur taille, en qualité 90 (`images.qualities`) ;
  images du premier chargement 990 → 580 Ko. Ajoutés : l'aperçu de partage (Open Graph, l'image
  étant le premier écran de la page, `(public)/opengraph-image.jpg`), l'adresse canonique,
  `metadataBase` lu sur `ADRESSE_SITE`.

Décidé ensuite par le porteur, sur recommandation sauf mention : le 12 passe à **deux captures
par temps**, chacune lisible sans l'agrandir (le héros et les chapitres découpés ; la fiche et la
correction ; les pages peu remplies, recadrées sur leur signalement et la page qu'il désigne, et
« Électro Nick » en ligne) : les chemins, le Suivi et « Relire » sont retirés, la page raccourcit
d'environ 1 200 points ; le pass se dit **« 20 € par livre »**, au choix comme sur la fiche, à la
place de « une fois ». Les données des élèves restent dans l'« Aide » seulement (sa décision,
contre la recommandation d'une ligne au 33 ; ne pas la reproposer). « Assisté », absent du premier écran (on y était guidé, pas aidé) : la
phrase sous le titre devient, choisie par lui parmi deux, en trois phrases courtes pour éviter
quatre « et » : « Chaque élève écrit ses scènes. À chaque étape, l'application vous guide et vous
aide. Au bout, un vrai livre, à imprimer et à lire en ligne. » (la description de la page aussi ;
l'aperçu de partage refait). Laissés par lui : les livres montrés (323 et 213
passages), loin du livre gratuit (40 scènes), sans précision d'échelle sous le choix gratuit du
40 (« Un premier livre court », proposé, refusé : ne pas le reproposer) ; « Les passeurs de brume »,
histoire d'essai écrite par Claude, jamais au 27. Laissés aussi : la répétition
de « rendez-vous au » (le principe de la page) ; le lecteur sans autre retour que le dragon
(F14-AC34) ; l'animal du 40 absent sur tablette (décision du porteur). L'en-tête des pages publiques
devient « Aide · Entrée des élèves · Se connecter · Créer un compte » (demandé par le porteur le
même jour) : « Se connecter » en lien, « Créer un compte » en bouton cerné, le seul bouton plein
restant celui de la page ; sous 760 points, l'en-tête garde une rangée et l'inscription reste sous
la promesse, juste en dessous.

**Notés pour plus tard, hors de l'accueil :** des documents pédagogiques à
imprimer (réfléchir chacun à son chapitre, guides d'écriture) ; une page de
conseils pour écrire un livre-jeu ; les données des élèves dans l'« Aide ».

**Le premier écran sur téléphone (repris le 23 octobre 2026) :** le livre coupé (tranche à
gauche, cadre bleu à droite, page étirée en hauteur, illustration absente) est jugé « bizarre »
par le porteur. Repris comme les entrées : l'illustration de la classe en bandeau d'un bord à
l'autre (23 % de la hauteur, calée sur l'ordinateur, le cahier et les mains), « Le tour en
vidéo » dans son coin, puis le passage 1 sur une feuille du papier des autres passages, qui
monte un peu sur elle ; le dragon assis sur le bord de la feuille, à droite, penché vers le
texte. « Créez un compte » et les deux renvois tiennent dans 390 × 664. Sur tablette, la feuille
et son bandeau ne dépassent pas 640 points. Le livre ouvert reste aux grands écrans.

**Textes de l'accueil revus le 8 novembre 2026.** Après comparaison sur la page
complète dans un aperçu temporaire, le porteur valide les formulations courtes :
le lecteur choisit la suite, l'outil guide de la première idée au livre ; rédaction
sur cahier ou directement à l'écran ; vérification, numérotation et composition du
PDF explicites. Le 33 distingue l'âge des auteurs, leur accompagnement et leur
connexion ; le suivi des textes remplace « Une aide à chaque étape ». Au 40,
la gratuité désigne l'écriture, le PDF et la lecture en ligne ; l'IA reste un
aparté facultatif réservé à l'adulte, avec les crédits et le prix de la recharge
lus dans les réglages. Le mot « Images » de la fiche est conservé sur son choix.
Au 27, sa formulation est reprise : « Électro Nick a été écrit par mes élèves » ;
le petit livre est nommé sans lui attribuer une origine. La description pour les
moteurs, les renvois, une légende, le bouton de la vidéo et le récit final sont
accordés. Le titre, les numéros et la mise en page sont conservés. Ces textes
remplacent les formulations antérieures décrites ci-dessus ; intégrés en local.
Repris ensuite le même jour : l'aparté « Et l'IA ? » dit qu'elle fait gagner
beaucoup de temps et relance l'imagination, puis, sans dire qu'elle est chère,
que chaque demande ayant un coût, elle ne peut pas être offerte comme le reste
(30 étoiles pour l'essayer, d'autres s'achètent) ; le prix de la recharge n'y est
plus, la fiche le donnant ; « d'images ajoutées » devient « d'images ». La
description pour les moteurs commence par « Créez gratuitement », `llms.txt` et
les données structurées (`isAccessibleForFree`) suivent la gratuité, et l'aide
gagne « Est-ce gratuit ? », tant que « Livre payant » est éteint.

**Textes de l'accueil pour les deux sortes de récit (23 novembre 2026).** Une
retouche de texte, la page ne change pas de forme
([F14](specifications.md#f14-deux-recits), où sont les libellés ; F14-AC72 à
AC75). Le grand titre devient « Votre classe écrit son livre. », sur deux lignes
comme avant ; la phrase dessous nomme les deux sortes de récit, le livre dont
vous êtes le héros d'abord. Au 12, le
troisième temps dit le PDF pour tout livre, puis les chemins et les numéros pour
le livre-jeu. Au 52, une phrase de plus sur l'histoire classique, écrite avant
l'outil. Le pied reprend le grand titre. Le 24 novembre 2026, le porteur juge
le premier écran trop chargé : son texte passe à trois lignes (« Un livre dont
vous êtes le héros ou une histoire classique. L'application vous guide et vous
aide, de la première idée au livre. »), et le titre d'onglet à 73 signes. Vu à
l'écran, sans compte, en 1440 × 900 et en 390 × 664 : rien ne déborde, et sur
téléphone « Créez un compte » et les deux renvois tiennent au premier écran.
L'image de partage est
refaite (vue « partage » de `tests/captures/accueil.spec.ts`, puis `sips` :
largeur 1200, complétée à 630 dans la couleur de la table) : elle montre
désormais le bouton de la visite en vidéo, posé sur l'illustration depuis
octobre.

### Entrées en livre-jeu (23 octobre 2026)

Le porteur juge les écrans d'entrée « très communs » et leur image (le chat de
la ville, un visuel par défaut des projets) « inintéressante ». Recommandé et
accepté (« oui, lance ») : l'accueil se prolonge dans les entrées, construit en
local le même jour, à juger par lui.

- **Le livre de l'accueil** sur la table chaude, avec la barre du nom et
  « Retour à l'accueil » (F14-AC39) ; l'illustration sur la page de gauche, le
  passage sur la page de droite. Tout ce qui est sur la page suit la taille du
  livre, pour qu'elle ne déborde jamais. Sur téléphone, d'abord le bord du
  livre, jugé « pas très beau » et trop haut par le porteur : l'illustration en
  bandeau bas (17 % de la hauteur), calé sur le dragon, d'un bord à l'autre,
  puis une feuille du papier de l'accueil qui monte sur elle ; titre « Entrée
  enseignant » sur une ligne, espaces resserrés ; tout tient sans défiler sur
  390 × 664 (Safari et ses barres). « Mot de passe oublié ? » sur la ligne du
  nom de son champ, à droite, partout.
- **Chaque entrée est un passage numéroté :** 3, créer un compte ; 7, entrée
  enseignant ; 14, entrée des élèves ; 21, mot de passe oublié. Les liens vers
  les autres entrées sont des choix du livre (« Pour créer un compte,
  rendez-vous au 3 », « Si vous enseignez, rendez-vous au 7 »). « Mot de passe
  oublié ? » reste un lien près de son champ, où on le cherche. Titres en cursive, comme à l'accueil.
- **Une scène du dragon par entrée,** générée par le porteur
  ([identite/entree](../identite/entree/)) : la porte du livre (enseignant,
  aussi pour le nouveau mot de passe), le livre neuf grignoté par la souris
  (inscription), les porte-manteaux de la classe (élèves), qui annoncent les
  étiquettes de « Qui utilise cet ordinateur ? ». Prompts : planche en
  référence, dragon « long cou, à quatre pattes ou assis comme un chat, jamais
  debout », tout net, aucun objet flou au premier plan — les premiers essais
  l'avaient mis debout, ventre rond, dès qu'un geste des pattes était demandé.
- **L'entrée des élèves :** le dragon leur parle (« — Te voilà ! J'ai hâte de
  lire la suite de l'histoire. », « scène » étant un mot de l'outil, pas des
  enfants, remarque du porteur), ce qui révise « sans phrase sous le titre » ;
  « Regarde l'affiche de la classe. », puis « Écris l'identifiant de la
  classe » et « Écris le mot de passe de la classe », les mots de l'affiche ;
  ce qu'on tape en Andika, plus grand.
- **Les autres pages de cette forme** (introuvable, erreur, paiement) gardent
  le livre sans numéro ni dragon, avec la classe au travail de l'accueil : le
  dragon ne paraît pas aux moments d'incident.

### Bibliothèque publique (F15), construite (25 octobre 2026)

Écrans sans maquette, conçus avec impeccable et critiqués en deux lectures
séparées sur des captures du serveur local
(`app/tests/captures/bibliotheque-des-livres.spec.ts`), puis corrigés avant
d'être montrés au porteur. Les règles sont en
[F15](specifications.md#f15--bibliothèque-publique-des-livres).

**Lot 1, « Partager » en deux façons.** Lectures : 25/40 (informée) et
27/40 (indépendante), corrigées sans nouvelle mesure. Le volet prévaut sur
« Partage et lecteur en ligne » plus bas. *(Repris le
17 novembre 2026, construit en local le même jour : la bibliothèque en première et plus
grande carte, avec ses trois avantages et l'adresse du livre, puis la carte
« Privé » avec « Comptes des élèves » et « Lien pour les familles », celle-ci
proposée même sans classe ; règles en
[F15](specifications.md#f15-lien-familles). Les « cartes jumelles »
ci-dessous ne valent plus.)*

- **Deux cartes jumelles,** « Privé · les comptes de vos élèves » et
  « Public · la bibliothèque du site », chacune avec son signe ; la carte
  « Privé » n'existe pas sans classe en cours. Sous chacune, l'état en une
  ligne, coloré par son rôle : vert « Publié, version du… », ambre « En
  attente de relecture » (sablier) ou « Le livre a changé » (triangle),
  brique pour un refus, dont le motif tient dans le même bloc, suivi de
  « Corrigez le livre, puis proposez-le de nouveau ».
- **« Proposer à la bibliothèque… » s'ouvre sur place,** sans dialogue : la
  présentation (400 caractères, compteur) avec « ✦ Écrire », puis « ✦ Autre
  version » une fois remplie — « Proposer » reste au seul envoi, les deux
  lectures ayant buté sur trois « Proposer » ; les avertissements « à
  savoir » en lignes ambre ; l'attestation, seule case à cocher, les points à
  relire dans sa bulle ; en classe, « Autorisation de diffusion à faire
  signer » juste sous la case ; la clause des conditions en petit. Un seul
  bouton plein, « Proposer le livre », désactivé sans la coche.
- **Publié :** l'adresse du livre, « Copier le lien », « Ouvrir » ;
  « Proposer une mise à jour… » en lien discret tant que le livre n'a pas
  changé, en bouton sinon.
- **Un lien de lecture ouvert avant** se montre à part, « Ancien lien de
  lecture », avec « Couper le lien… » seulement.
- **Sur un téléphone,** la bascule « Imprimer │ Partager » ne reste plus
  collée en haut : elle recouvrait les cartes.
- Laissés en l'état : deux lignes d'état dans la carte publiée (la version
  publiée, puis sa mise à jour), chacune d'un seul rôle ; le bouton
  « Proposer le livre » désactivé sans dire pourquoi, la case étant juste
  au-dessus. « Retirer de la bibliothèque » viendra au lot 5.

**Lot 2, la file « Bibliothèque » de l'administration** (`/admin/livres`),
conçue avec impeccable sans les deux lectures, sur le modèle de la
bibliothèque d'images : une ligne « 2 livres à relire » sur la page
principale ; une feuille par livre, le plus ancien d'abord : titre, marque
« Première proposition » ou « Mise à jour », compte, date, âge, attestation,
« Lire le livre » ; le rapport de l'IA sur fond pâle, chaque point en
« Passage 17 » (lien vers le lecteur ouvert sur lui), sa raison en brique,
la phrase citée en Vollkorn, l'explication en petit, puis « Lu : … · 0,104 $ » ;
« Rien à signaler » en vert ; les passages changés d'une mise à jour ; la
présentation ; en pied, « Publier » et « Refuser… », qui déplie trois phrases
prêtes, une précision et « Refuser et envoyer le motif ».

**Lot 3, la page `/bibliotheque`.** Lectures : 31/40 (informée) et 29/40
(indépendante), corrigées sans nouvelle mesure.

- **Le rayon :** les livres fermés de l'accueil (page de titre en
  couverture, dos ombré, épaisseur des pages), un peu de travers comme sur
  une table, en rangées, deux colonnes sur un téléphone ; sous chacun, le
  titre en Vollkorn et une ligne « 8 à 10 ans · Livre-jeu », le nombre de
  passages réservé au tiroir. Le titre de la page en cursive, comme à
  l'accueil, une phrase dessous.
- **Chercher :** une rangée qui se replie : « Chercher un titre ou un
  mot… », « Tous les âges », « Tous les types », la bascule « Les plus
  récents │ Les plus aimés » en graphite, et le décompte, de largeur fixe
  pour que rien ne bouge en tapant. Sans résultat : « Aucun livre ne
  correspond. Voir tous les livres ».
- **Le tiroir :** une feuille à droite (en bas sur un téléphone), la page
  de titre en grand, le titre, le sous-titre, la ligne de la page de titre,
  la présentation en Vollkorn, « Lecteurs » et « Type » (« Livre-jeu : tu
  choisis la suite (52 passages) »), « Lire le livre » seul bouton plein ; le
  focus va au titre, non à la croix ; Échap, le voile ou la croix ramènent à
  la liste et à sa recherche.
- **Le lecteur** porte « ← Bibliothèque » à la place du dragon, dans sa
  barre, sans bandeau de plus. L'en-tête des pages publiques marque la page
  en cours, soulignée de canard.
- Laissés en l'état : « Les plus aimés » avant les cœurs du lot 4 ; la page
  de titre comme couverture, pâle quand son illustration est petite (la
  couverture déposée par le porteur viendra au lot 7) ; une adresse jamais
  publiée dit aussi « Ce livre n'est plus dans la bibliothèque », comme le
  veut F15 ; « Bibliothèque » absent de l'en-tête sur un téléphone, faute
  de place, présent au pied.

**Lot 4, les cœurs.** Un bouton en pastille, cerné, à côté de « Lire le
livre » : vide tant qu'il n'est pas donné, plein de canard ensuite, le nombre
à côté du cœur, jamais « 0 ». Après la fin du livre, centré sous la page de
fin : « Ce livre t'a plu ? » en Vollkorn italique, puis le même bouton. Sur
la carte, « · ♥ 12 » au bout de la ligne de l'âge et du type.

**Lot 5, retirer et signaler.** Lectures : 28/40 (informée) et 26/40
(indépendante), corrigées sans nouvelle mesure.

- **« Signaler ce livre »,** un lien gris discret au pied du tiroir, déplie
  un formulaire sur fond pâle, qui se montre et prend le focus : la phrase
  qui rassure d'abord (le livre reste publié jusqu'à la décision de l'équipe
  d'Il était une classe ; la classe ne reçoit pas le signalement), aucun
  motif coché d'avance, le numéro du passage « (facultatif) » pour un
  livre-jeu, le message, l'adresse de réponse ; les erreurs en français, du
  site, non du navigateur. Envoyé : une phrase verte. Côté public,
  « l'équipe d'Il était une classe » plutôt que « l'éditeur », qu'un parent
  prendrait pour la classe.
- **Côté enseignant :** « Retirer la proposition… » sous l'attente,
  « Retirer de la bibliothèque… » en lien brique sous l'adresse, confirmés
  sur place (« Pour le remettre, proposez-le de nouveau : après relecture,
  il retrouvera son adresse et ses cœurs. ») ; ensuite « Retiré de la
  bibliothèque par vous, le… » en ligne neutre avec son signe, ou, par
  l'éditeur, le bloc brique du motif avec « Une question ? » et l'adresse de
  contact.
- **Dans l'administration :** les signalements en tête de `/admin/livres`,
  puis la file, puis « Dans la bibliothèque » ; chaque livre se retire
  derrière « Retirer de la bibliothèque… », motif à écrire.
- Laissés en l'état : le message passager de la proposition visible pendant
  la confirmation du retrait ; le motif de l'éditeur sans lien vers le
  passage.

**Lot 6, « Lire » côté élève.** Lectures : 26/40 (informée) et 26/40
(indépendante), corrigées sans nouvelle mesure.

- **La bibliothèque** suit les livres de l'enseignante, sous son titre et
  une phrase en clair, « Des livres écrits par d'autres classes, choisis pour
  ton âge. », plutôt qu'un « i » qu'un enfant n'ouvre pas ; chaque livre a
  la carte des livres proposés, sa ligne de page de titre (qui l'a écrit),
  « Livre à choix · 52 passages · ♥ 12 », et un « Lire » cerné, le seul
  bouton plein restant au livre de la classe. La partie de l'enseignante
  s'appelle « Les livres de Mme Laurent ».
- **L'année terminée :** la barre n'a plus que « Lire », la page dit
  « L'année est finie : tu peux encore lire vos livres, ici ou chez toi. »,
  et « Notre histoire en cours » disparaît.
- **La fiche « Lire »** de la page de la classe, un interrupteur, et sa
  phrase : l'âge des livres et le projet qui le donne, « « Lire » reste
  ouvert après la fin de l'année. »
- Laissés en l'état : aucun repère des livres commencés ou aimés dans la
  liste ; le titre répété sous la couverture sur un téléphone ; pas de lien
  « Voir ces livres » dans la fiche de l'enseignant.

**Lot 7, l'accueil.** « Livres de l'accueil » dans l'administration liste tous
les livres de la bibliothèque, avec l'adresse du compte, « Ouvrir » et « Mettre
sur l'accueil » ; sur l'accueil, un livre fermé mène à sa lecture dans la
bibliothèque. La phrase du passage 27 reste « Écrits par mes élèves » pour les
livres du porteur, « Écrits par des élèves… et publiés dans la bibliothèque du
site » sinon.

### Couverture faite sur le site, lot 1 (26 octobre 2026)

Règles en [F11.4](specifications.md#f114--intérieur-du-livre-pages-de-présentation-et-couverture),
« Couverture faite sur le site ». Écran sans maquette, conçu avec impeccable,
captures 1701 à 1708 (`npm run captures -- couverture`).

- **Place :** « Imprimer et partager » met les deux volets à gauche et « La
  couverture » à droite, la même carte qu'avant (filet bristol), visible dans
  les deux ; sous 900 points, elle passe dessous.
- **En tête :** la face avant en petit livre (proportions 154 × 216, ombre de
  la reliure) ; vide, le titre en police du récit sur papier blanc. À côté :
  vide, « Sans couverture, la bibliothèque montre la page de titre. » et
  « Importer la mienne » ; posée, « Télécharger », « Assez fine pour
  l'imprimeur. » en vert ou « Trop floue pour l'imprimeur. » en ambre avec sa
  bulle (les points par pouce) et « La recréer pour imprimer », puis
  « Importer une autre » et « Retirer » en liens discrets ; en route, les
  étincelles dans le livre et « L'IA dessine… Vous pouvez continuer : elle se
  posera d'elle-même. »
- **Ensuite :** « Ce que montre la couverture », le champ de l'image d'une
  scène (✦ rond, copie du prompt au coin, « Revenir à l'idée de départ »),
  l'aide « Dites où placer le texte… » et la ligne des portraits joints ;
  « Écrire sur la couverture », une case par texte, le texte proposé en gris
  à côté d'une case décochée, un champ sous une case cochée, la flèche ronde
  quand il diffère de la page de titre ; la bascule « Pour imprimer »
  ou « Pour le site » et sa ligne, puis « ✦ Créer la couverture », pastille
  d'IA (le seul bouton plein reste celui du PDF) ; au pied, le texte du dos à
  préparer chez l'imprimeur.
- **Critique :** deux lectures, 28/40 (informée) et 25/40 (indépendante),
  corrigées sans nouvelle mesure. Gardé malgré elles : pas de prix sur le
  bouton (F14), le bloc entier dans le volet « Partager » (F11-AC113), le rond
  ✦ et la copie au coin du champ, communs à l'image d'une scène.

### Guide « Écrire un livre dont vous êtes le héros » : maquettes (30 octobre 2026)

Texte : [document du guide](guide-ecrire-un-livre-dont-vous-etes-le-heros.md),
« Premier jet », repris tel quel. Trois directions en HTML statique, hors de
l'application, dans [maquettes/guide](../maquettes/guide/) : `node
sources/construire.mjs` les régénère depuis le document, `node
sources/capturer.mjs` les capture en 1440 et 390 px (`captures/`, hors de
Git). Propositions, rien n'est retenu.

- **A, l'article :** fond du bureau comme l'Aide et la bibliothèque, titre en
  Vollkorn, une colonne de lecture, le sommaire collant à gauche qui suit la
  lecture ; « En bref » en fiche à filet bristol, « Dans ma classe » sur fond
  rose pâle, titre en cursive.
- **B, le livre-jeu :** la table chaude et le papier des feuillets de
  l'accueil, titre en cursive sur une page de titre, sommaire en table des
  passages à points de conduite et renvois cerclés ; chaque question sur un
  feuillet numéroté qui finit par la question suivante en ligne de choix ; à
  côté, les preuves : captures scotchées, « Dans ma classe » en copie à marge
  rouge, l'encart ; le dragon endormi à la fin.
- **C, l'aérée :** la feuille blanche, titre en cursive à gauche et
  définition à droite, « En bref » en cinq chiffres, sommaire en grille, grand
  numéro en creux et question tenus à gauche pendant la lecture, images en
  pleine largeur.
- **Images, une par partie au plus, communes aux trois :** 3, les couvertures
  de la bibliothèque (deux livres de classe, « Bouquin » nommé livre
  d'exemple) ; 4, la Préparation, « Nous retenons » (encart) ; 6, quatre
  schémas en SVG (l'arbre barré, les branches qui se rejoignent, le carrefour,
  le goulot) ; 9, la fiche aventure imprimée d'« Électro Nick » ; 10,
  « Vérifier les chemins » de la classe d'essai (encart) ; 12, la photo des
  livres imprimés. Légendes proposées, hors du texte arrêté. Aucune image
  générée : aucune ne manquait. Mise à l'écart : le passage 4 d'« Électro
  Nick » en lecture (`images/carrefour-electro-nick.jpg`), un vrai carrefour,
  mais ses phrases de choix changent de forme, contre la partie 7.
- **Typographie appliquée sans changer le texte :** apostrophe courbe,
  espaces insécables avant « ? : ; ! » et dans les guillemets, chiffres
  alignés (Vollkorn les met en bas de casse par défaut).

**Décidé par le porteur le 30 octobre 2026 :** la direction A, l'article, avec
le meilleur des deux autres (avis d'un second modèle, GPT, qui classait A,
puis C, puis B : A pour retrouver un conseil, C pour ses chiffres et ses
images, B pour sa continuité avec l'accueil, trop chargée sur treize
parties). Reprise en A2, `guide-a2.html`, **validée par le porteur le
30 octobre 2026**, dragon et fond chaud compris : elle fait foi pour la
construction de la page, qui demande son instruction. A, B et C restent dans
le dossier comme pistes écartées.

- **Le haut :** la table chaude de l'accueil à la place du bureau ; une page
  de titre sur le papier des feuillets, le titre en cursive (comme l'accueil
  et la bibliothèque), le dragon qui tient son livre à côté, sans parole ;
  plus de vide à gauche du titre ni de mot au-dessus.
- **« En bref » :** le chiffre de chaque ligne en canard (« 4 ans »,
  « 2 × 1 h », « 1 ou 2 », « 20 h », « 5 à 30 € »), la phrase entière à côté,
  dans une fiche à filet bristol.
- **La lecture :** le sommaire collant de A ; la colonne garde sa mesure
  (700 points), les images en prennent toute la largeur (couvertures,
  schémas, fiche aventure, photo). Sur téléphone, le bouton « Sommaire » ne
  paraît qu'une fois le sommaire dépassé et dit la question en cours
  (« 6 / 13 »).
- **Repris de B :** « Dans ma classe » en copie, feuille blanche à marge
  rouge, titre à la main ; les renvois cerclés de la partie 13 ; « Pour aller
  plus loin » en deux lignes de choix et un seul bouton plein, « Essayer Il
  était une classe ».
- **L'encart :** sans intitulé, la petite marque du dragon-livre suffit, la
  phrase commençant déjà par « Dans Il était une classe » ; sa capture à
  droite du texte.

**Construit en local le 30 octobre 2026**, à sa demande (« tu peux construire
la page guide, on verra après pour les retouches textuelles ») :
`(public)/guide/ecrire-un-livre-dont-vous-etes-le-heros/`, texte tiré du
document par `npm run guide:texte`, images dans `public/guide/` ; critères
F14-AC52 et AC53. Écarts avec la maquette : les espaces insécables avant
« ? : ; ! » sont pleines, comme ailleurs sur le site (la fine manquait aux
polices) ; une image de partage propre, recadrée dans la photo des livres ;
« Écrire un livre dont vous êtes le héros » dans le pied de toutes les pages
publiques, sous « Besoin d'aide ? ». Pas de lien vers « Ressources » tant que
la page n'existe pas.

**Repris le même jour, à sa demande :** « En bref » en cinq chiffres choisis
par lui (1 à 3 mois, 20 h, 4 étapes, 40 scènes, 10 €), chacun suivi de sa
phrase et du numéro cerclé de la question qui le développe ; ses quatre ans
passent dans la ligne d'auteur. « Dans ma classe » prend les lignes du cahier
de « Nous retenons » (Préparation) : une ligne par ligne de texte, le titre
à la main sur la première.

**Ajoutés ensuite, pendant la relecture du texte :** en partie 5, l'exemple
de consigne en fiche (filet rose de la consigne, cases à cocher) et le
parcours d'une scène en schéma, à sa demande : quatre étapes en ligne, l'élève
sur la feuille blanche, l'enseignant sur le papier chaud, « Sur papier » puis
« À l'ordinateur » au-dessus, les retours « à améliorer » et « à reprendre »
en boucles pointillées brique, « Validée » en vert au bout ; sur téléphone,
une colonne, chaque retour dit dans sa carte. Les liens vers d'autres sites
s'ouvrent dans un nouvel onglet, signalés par une petite flèche.
En partie 9, à sa demande, la règle du dé en schéma sous son paragraphe :
l'épreuve (difficulté 5, 2 d'agilité) sous le filet rose, puis deux lancers
en équation, dé dessiné + compétence = total : 3 au dé, réussi, en vert ;
2 au dé, raté, « un point ou un détour », en brique.

**Critique avant publication, 7 novembre 2026** (impeccable, deux lectures sur
61 captures en 1440 et 390 px) : 29/40 pour la lecture informée, 27/40 pour
la lecture indépendante, la cohérence à 2 dans les deux. Corrigé aussitôt :
l'arbre des chemins calé sur la colonne, la légende de la fiche aventure en
haut ; « En bref » et la frise de l'année empilés sur téléphone ; le tableau
des prix replié sur téléphone (pages et images sous le nom du livre) ; la
flèche des liens externes liée à son dernier mot ; aucune question en cours
au-dessus de la première ; « Sommaire » dans la police de l'outil ; les
couvertures alignées ; le sablier pour « La validation » du parcours. Puis,
sur ses recommandations acceptées par le porteur : la version téléphone de
l'arbre (l'énigme et les trois chemins qui se rejoignent) ; « Dans ma
classe » de la partie 8 après « Adaptez les reprises » ; les renvois de
« Six erreurs à éviter » réduits au numéro cerclé, titre au survol ; la
capture des scènes voisines reprise sans les fautes voulues du texte
d'essai, et celle du livre prise dans le PDF définitif ; la page finit sur
une feuille de papier qui répond à la page de titre, le dragon endormi sur
son livre, « À vous d'écrire la suite » à la main, une phrase, la
bibliothèque et le bouton (titre et phrase proposés, à relire par lui).
Écartés : le corps de « Dans ma classe » en romain sans lignes, le sommaire
avant « En bref » sur téléphone, la liste des structures retirée, le bouton
« Sommaire » masqué pendant le défilement. Une image remplacée change de
nom : l'optimiseur d'images la garde en cache sous son adresse.

### Page « Ressources » (19 novembre 2026)

Sans maquette ; règles en [F14](specifications.md#f14-ressources), construction au
[plan](plan.md#page--ressources--f14-19-novembre-2026). La sœur du guide : la table
chaude, une page de titre sur le papier des feuillets, le grand titre en cursive et
Bouquin qui déroule son chemin (le dessin d'en-tête du déroulé), le sommaire collant
qui marque le temps qu'on lit. Chaque document est posé sur la table par la vignette
de sa première feuille, un peu de travers, qui se redresse et se soulève au survol de
ses liens : le seul mouvement de la page. À côté, sa fiche en Vollkorn (titre,
phrase, format en voix de l'outil, boutons cernés, la feuille de l'élève d'abord) ;
« Avec Il était une classe » en pastille canard pâle avec la marque du dragon-livre.
« Les programmes » sur une fiche blanche à filet bristol, comme « En bref ». Une
feuille de fin répond à la page de titre, le dragon endormi, le seul bouton plein.
Sur téléphone, le sommaire en pastilles sous le titre, la vignette à gauche du titre
et les boutons dessous, sur toute la largeur. Critiquée en deux lectures (28/40 et
24/40) et corrigée, sans nouvelle mesure.

### Page de l'auteur seul (24 novembre 2026)

Sans maquette ; règles en [F14](specifications.md#f14-auteur-seul) (F14-AC76).
La sœur discrète des ressources, pour un public plus âgé : la table chaude,
une page de titre sur le papier des feuillets, le grand titre en cursive et,
à droite, une gravure à l'encre du livre d'exemple posée comme une épreuve
(sans le dragon, jugé « trop enfant » ici). Trois temps, la phrase à gauche
(numéro cerclé, titre en Vollkorn) et la capture posée sur la table à
droite, un peu de travers ; sur téléphone, la capture passe sous sa phrase,
à plat, dans sa version recadrée (une seule téléchargée, par `<picture>`).
Les captures montrent un livre-jeu pour adultes, « La dernière traversée du
Cormoran ». L'IA sur une feuille canard pâle à filet `--ia-trait`, le signe
des étincelles devant son titre, ses aides en deux colonnes (nom en canard
foncé, phrase en Vollkorn), le prix dessous, jamais de bouton plein ; sans
la vidéo des aides, qui suit une classe. Une fiche blanche à filet bristol, « Pour commencer »,
comme « Les programmes » ; la feuille de fin et le seul bouton plein. Sans
critique en deux lectures.

### Page des professeurs de langue (29 novembre 2026)

Sans maquette ; règles en [F16.8](specifications.md#f168--contenus-publics-référencement-et-bibliothèque)
(F16-AC40), dans les cinq langues. Sœur de la page de l'auteur seul : même table chaude, même
page de titre sur le papier des feuillets, sans image ni dragon. Le moment de la page est en
dessous : le même passage 12 sur quatre feuillets blancs, un par langue enseignée ici, posés un
peu de travers et mordant sur la page de titre ; le texte en Vollkorn, ses deux choix sous un
filet, le numéro en canard, le nom de la langue au pied comme un folio. Le renvoi de chaque
langue s'y lit d'un coup d'œil. Puis des points nommés en deux colonnes, une échelle A1, A2, B1
(le sigle en marge, comme un numéro), quatre temps numérotés, la fiche « Pour commencer » et la
feuille de fin. Sur téléphone, les feuillets se rangent à plat, l'un sous l'autre. Conçue avec
impeccable, sans critique en deux lectures.

Les pages publiques des autres langues gardent les formes du français ; sous 400 points, « Once
Upon a Classroom » s'écrit un peu plus petit dans l'en-tête, et le dragon reste seul sous 370.

### Colonne de navigation de l'adulte (8 novembre 2026)

Décidée par le porteur après un point sur la navigation une fois connecté ;
la règle est en [F06.5](specifications.md#f065--suivi-du-travail-et-accès-aux-scènes)
(F06-AC98 à AC104), qui fait foi. Elle remplace la barre du haut globale du
4 octobre et l'en-tête de projet répété sur chaque onglet ; la maquette les
garde.

**Constat (mesuré en 1366 × 768, le portable d'école courant) :** barre et
en-tête jusqu'à 208 px, 27 % de la hauteur, avant le contenu ; plus d'un tiers
avec la ligne d'étapes du Livre ou de la Préparation, dont la dernière étape
était déjà tronquée ; jusqu'à quatre niveaux de navigation empilés ; le
contenu, limité à 1280 px, occupait déjà presque toute la largeur. Le chapitre
et la scène perdaient les onglets, leurs fils de retour n'avaient pas la même
forme, la classe ne s'ouvrait pas depuis le projet ni le projet depuis la
classe, le bouton « Aide » changeait de place d'un onglet à l'autre.

**Formes retenues :**

- Colonne de 232 px, fond `--feuille`, filet `--trait` à droite, collée sur
  toute la hauteur et défilant seule si l'écran est bas. Repliée : 64 px,
  icônes seules, le nom en bulle au survol et en nom accessible.
- Le projet en tête, en bloc : vignette 16:10 sur la largeur de la colonne,
  titre en entier (gras), classe en lien discret dessous (« Projet
  personnel » sans lien). Puis les quatre onglets, l'actif sur fond
  `--canard-pale`, texte `--canard-fonce` ; « Suivi » porte à droite une
  pastille ambre de « À valider » (le sablier en est le signe), sans rien à
  zéro. Un filet, puis « Lire à l'essai » et « Réglages du projet ».
- Plus bas, « Mes projets » et « Mes classes » ; au pied, le compte (pastille
  des initiales, nom), qui ouvre le même menu court qu'avant, vers le haut,
  puis « Replier » / « Déplier ».
- Sans projet en cours (premier usage, projet supprimé), le bloc du projet
  disparaît.
- La page commence par une ligne de titre : le nom de l'onglet (ou « Mes
  projets », « Mes classes »…) à gauche, ses commandes et son bouton « Aide »
  à droite ; dans le chapitre et la scène, le fil de retour reste au-dessus du
  titre, sous la forme unique « ← Retour à … ».
- Écran de moins de 900 px : barre mince de 52 px (logo, titre du projet
  tronqué, bouton « Menu ») ; la colonne s'ouvre en tiroir par-dessus la page,
  avec un voile, et se referme par un choix, un clic sur le voile ou Échap.
- Les pages imprimées (fiches, affiche, étiquettes) n'impriment pas la
  colonne ; l'écran projeté de la Préparation n'en a pas.
- « Réglages du projet » est une page, demandée par le porteur le même jour
  (« c'est plus simple ») : la colonne étroite de « Mon compte », une
  feuille par sujet (Le projet, Classe, Les élèves, Pour l'IA, Images), la
  suppression au pied, hors des feuilles ; « Enregistré » à droite du
  titre ; le choix d'une image, de la classe et la suppression gardent leur
  panneau ou leur dialogue. Le schéma « Chemins » prend la largeur de la
  page, colonne exclue, et suit son repli.
- Les trois « Réglages » portent chacun leur nom : « Réglages du projet »,
  « Réglages du livre » (volet de « Mettre en page »), « Réglages des
  feuilles » (page des fiches de rédaction, comme son panneau).

**Ce qui reste à voir à l'essai :** la hauteur de la colonne sur un écran de
768 px avec le compte au pied ; la ligne d'étapes de la Préparation dans la
largeur rendue ; les captures du guide, de l'accueil et la vidéo de visite,
qui montrent encore la barre du haut (à refaire, voir `plan.md`).

### Barre de la copie allégée (9 novembre 2026)

Idée du porteur : retirer « Objets », « Action de jeu », « Choix »… pour ne
garder que « / ». Déconseillé (« / » ne se voit pas : un collègue qui découvre
l'outil ou un élève de 8 ans ne le trouve pas, et « Choix » est le geste central
d'un livre-jeu) ; retenu à la place, sur recommandation, le regroupement :

- **G I S · Protéger** à gauche ; à droite **Choix** (s'il y a des choix),
  **+ Insérer ▾** et **Dicter** (adulte). La barre tient sur une ligne à 1366 px
  (elle en prenait deux).
- **« + Insérer »** ouvre sous lui la liste de « / », sans « Choix » : Action de
  jeu, Objet, Personnage, Image, Note, selon ce que la personne peut utiliser ;
  au pied, « ou tapez / dans le texte ». Ni le bouton ni la liste ne prennent le
  curseur au texte ; flèches, Entrée et Échap au clavier.
- Côté élève : « Choix » avec le profil « écriture et organisation », puis
  « + Insérer » (Objet, Personnage, et Action de jeu avec ce profil).

### Liste de vérification sous la consigne (9 novembre 2026)

Construite d'après la fiche « Consigne » dessinée pour le guide (partie 13),
sur les règles de F13.2.

- **Chez l'adulte :** sous la consigne et « ✦ Formuler », un trait, « Liste de
  vérification », puis une ligne par élément : la case, le libellé qui se
  récrit sur place et passe à la ligne s'il est long, la croix. « + Ajouter un
  élément » en lien canard, « Aucun élément pour l'instant. » sans liste. La
  case est vide ; verte avec une coche quand l'élève a coché (« Coché par
  Alice ») : le vert, c'est fait. La consigne repliée porte « 1 sur 2 coché »
  à droite de son titre, quand un élève s'occupe de la scène.
- **Dans la proposition de l'IA :** « Consigne et liste proposées », la
  consigne puis « Liste proposée », les mêmes lignes sans case.
- **Chez l'élève :** « J'ai pensé à : » sous le trait, de vraies cases de
  20 px, vertes une fois cochées, le libellé grisé ; à la remise, le rappel
  prend la place de l'indication du pied, et le bouton dit « Remettre quand
  même ».
- **Fiches :** « J'AI PENSÉ À » comme « DÉJÀ ÉCRIT », une case de 9 px par
  élément.

### Micro de la dictée (9 novembre 2026)

Construit sans maquette, sur les règles de F07.4 (« Dictée à l'adulte »).

- **Dans un champ :** un rond de 28 px dans le coin **haut** droit, gris
  (`--graphite-3`), sans cadre au repos ; le coin bas reste à la poignée de
  redimensionnement des champs qui en ont une. Le champ réserve 40 px à droite
  pour que le texte ne passe pas dessous.
- **Dans la copie :** « Dicter », avec le micro, au bout de ce qu'on insère
  (après « Note »), comme les autres outils.
- **Pendant l'enregistrement :** le bouton enfoncé, en graphite plein, le carré
  d'arrêt et le temps qui défile (« 0:42 ») ; le cadre du
  champ fonce d'un ton. Pendant la transcription, le micro respire, inactif.
  Le nom du bouton reste « Dicter » (lecteur d'écran) ; son titre dit comment
  l'arrêter et qu'Échap annule.
- **Ni étincelles ni canard pâle :** la dictée n'est pas une aide IA payée en
  étoiles (F14), elle ne doit pas lui ressembler.
- **Messages :** ceux de toute l'application (`Messages`), une phrase en bas
  de l'écran.

Perfectible, à juger à l'usage : la barre de la copie passait déjà sur deux
lignes à 1366 px, « Dicter » rejoint la seconde ; sur un champ d'une ligne, le
micro occupe toute la hauteur du champ.

### Révision de l'ergonomie (novembre 2026)

Révision page par page, la page choisie par le porteur, close par son « ok ».
Pour chacune : captures à 1366 × 768 et 390 px sur « Les passeurs de brume »
(classe de vingt-cinq élèves, états vides, IA en panne, projection), deux
lectures notées sur 40 (la mienne, informée, et celle d'un lecteur
indépendant, sur les seules captures), puis les corrections d'ergonomie faites
directement ; ce qui toucherait une règle ou une décision lui est soumis.

#### Préparation (9 novembre 2026)

Captures : `npm run captures -- revision-preparation` (37 vues).
**Notes : 27/40 (informée), 26/40 (indépendante).** Points faibles des deux
lectures : la cohérence, la sobriété de « Le jeu », les messages d'erreur.

**Corrigé :**

- **Hauteur à 768 px :** la question sur une ligne (2 rem au plus, 40 caractères
  de large), marges et écarts resserrés ; environ 80 px gagnés, les idées et
  « Idées écartées » visibles sans défiler sur « Univers ». « Nous retenons »
  part de trois lignes au lieu de cinq.
- **Ligne d'étapes :** « Le j… » à 1366 px, colonne ouverte, alors que la place
  suffisait : le rétrécissement prenait sur la dernière étape au lieu des
  pointillés, et un arrondi au centième de pixel déclenchait l'abréviation. Tant
  que les noms s'affichent, une étape ne descend plus sous sa largeur et son nom
  ne s'abrège plus ; liens un peu resserrés.
- **Idées :** « Écarter » et la croix ne réservent plus leur place (avec une
  souris) ; le texte prend toute la ligne, les gestes viennent par-dessus sa fin
  au survol, sur le fond de la ligne. Écran tactile inchangé.
- **« Le jeu » :** une phrase par liste, le reste dans un « i » (« Qui voit cette
  liste ? », « Où servent les formules ? ») ; un crayon gris à la place des treize
  « Modifier » ; « + Ajouter un objet » et « + Ajouter une formule » ouvrent le
  formulaire (Échap le referme), « Aucun objet pour l'instant. » sur un projet
  neuf. Les formules prennent la forme de l'action de jeu au repos dans la copie
  (fond blanc, cadre gris d'un pixel) au lieu du canard pâle à filet canard, que
  le lecteur indépendant prenait pour l'IA ; accepté par le porteur. La copie
  n'est pas touchée : son canard pâle ne marque que le bloc qu'on règle.
- **IA :** « Orienter l'IA » porte le ✦ ; laissé vide, son cadre se replie après
  la demande au lieu de repousser les questions ; une question ou une idée qui ne
  vient pas dit « L'aide n'a pas répondu. Réessayez dans un moment. » (plus « Le
  texte n'a pas changé », sans objet ici).
- **Projection :** intitulés des listes à 1,15 rem et « Voir un exemple » plus grand.
- **Supprimer une partie** qui a des scènes écrites passe par le même dialogue
  que dans « Parties et chapitres » (F03-AC13) : la Préparation le sautait, alors
  que F02 étend ces protections aux deux vues. Parcours ajouté.

**Laissé, arrêté ou hors de la page :** « Laisser » ; les pastilles seules de la
ligne d'étapes en 390 px ; l'IA visible par la classe en projection (F02-AC12) ;
« Étape suivante » encore sous le bord à 768 px, la ligne d'étapes suffisant pour
avancer (un pied collé au bas de l'écran n'est pas recommandé) ; le champ d'ajout
d'une question qui s'ouvre au-dessus de son bouton ; « Autres personnages » qui
passe à la ligne en 390 px.

#### Parties et chapitres (10 novembre 2026)

Captures contre le serveur local, sans recompiler :
`npx playwright test --config playwright.local.config.ts revision-plan` (21 vues :
quatre parties, onze chapitres dont un de trente-deux scènes, vingt-cinq élèves).
**Notes : 27/40 (informée), 29/40 (indépendante).** Points faibles : la cohérence et
la souplesse. Depuis cette page, aucun parcours n'est joué sans la demande du porteur
(10 novembre 2026) : typage, lint, tests unitaires et l'écran.

**Corrigé :**

- **Deux décisions du 6 octobre jamais construites,** remises à l'étape 4 puis
  oubliées : la carte dit « 6 scènes · 2 validées · 1 prête », puis, s'il y en a,
  « 1 à valider · 1 à reprendre » (les mots du Suivi, sans ambre) ; « élèves sans
  chapitre », dans « À compléter », mène à la vue Élèves du Suivi.
- **« À compléter » :** un même manque cliqué de nouveau passe à la carte suivante,
  puis revient à la première (deux chapitres sans élève, on ne trouvait que le
  premier) ; le « · » finit la ligne au lieu de la commencer.
- **En-tête sur une rangée à 1366 px :** totaux et « À compléter » à gauche, la
  phrase passant à la ligne dans sa colonne, recherche et « Ajouter une partie » à
  droite ; avant, les commandes passaient dessous.
- **Plan vide :** ni « 0 partie · 0 chapitre · 0 scène », ni bande vide, ni second
  bouton ; la feuille « Le plan est encore vide » porte le seul bouton, plein.
- **390 px :** une scène trouvée tient en deux rangées (référence et titre, puis état,
  qui s'en occupe et « Ouvrir ») ; le nombre d'élèves ne passe plus sous les gommettes.
- **« Idées de parties » :** « facultatif » seul, sans « gardé avec Grandes étapes ».

**Laissé, arrêté par le porteur :** la carte en pointillé « Ajouter un chapitre » et
sa bande ✦ sans mot, qui prend une rangée quand la précédente est pleine ; les filets
de couleur du chapitre ; « Supprimer » en graphite dans les menus, qui passe par la
corbeille (la brique reste à ce qui efface pour de bon).

#### Page de scène de l'adulte (10 novembre 2026)

Captures contre le serveur local :
`npx playwright test --config playwright.local.config.ts revision-scene` (18 vues :
une scène longue remise, avec action de jeu, note et deux choix ; ses menus, la
remarque, un choix ouvert, « Insérer » ; les états ; le projet personnel ; 390 px).
**Notes : 26/40 (informée), 27/40 (indépendante).** Points faibles : la cohérence
(le bandeau teinté lu comme un état), la prévention des erreurs, les outils empilés
avant le texte.

**Corrigé :**

- **Bandeau blanc, la couleur du chapitre au seul dos** (8 px à gauche, filet
  `--trait`), accepté par le porteur le 10 novembre 2026 : jaune ou rouge, il se lisait
  « attend » ou « à refaire » (déjà relevé le 4 octobre). Le même sur la page du
  chapitre (adulte et élève, `.chap-bandeau`) et sur la scène de l'élève ; seul le
  tampon dit l'état. Les cartes de chapitre gardent leur couverture colorée.
- **« Scènes voisines »** à droite du titre ou des onglets de la copie, à l'écart des
  pastilles ✦, qui prennent leur rangée (accepté par le porteur ; la copie est commune
  avec l'élève). Aucune rangée gagnée : à 390 px la case passe à la ligne sous les onglets.
- **Texte vide :** la fiche « Pour le livre » dit « Le texte est encore vide. » et
  « Prête pour le livre » n'est plus plein.
- **« Votre relecture » :** « Remis par Bilal le lundi 9 novembre. » et un « i », « Que
  change « Valider » ? » ; la phrase « Vous pouvez le corriger vous-même » et la note
  « Validé : l'élève a fini… » y passent, en phrases complètes.
- **Consigne :** « Les élèves du chapitre la lisent dans la scène. », une phrase.
- **Menu de la scène :** un filet avant « Supprimer », comme au chapitre.
- **Téléphone :** le titre de la scène en `--t-xl` ; il reste un champ d'une ligne,
  coupé s'il est long, entier quand on le modifie.

**Laissé :** à 390 px, la décision après le texte (on lit, puis on décide, proposé le
4 octobre) ; « lisible par les élèves du chapitre » en petit sous la remarque ; le ✦
du titre sans mot, nommé au survol.

#### Page du chapitre, vue « Scènes » (10 novembre 2026)

La vue « Chemins » est hors de la révision : elle sera retravaillée. Captures contre le
serveur local : `npx playwright test --config playwright.local.config.ts
revision-chapitre` (16 vues : six scènes dans leurs états, un chapitre de trente-deux
scènes, un chapitre vide, les menus, « Attribuer », la recherche, une scène ajoutée, le
projet personnel, 390 px). **Notes : 26/40 (informée), 26/40 (indépendante).**

**Corrigé :**

- **Menu d'une scène ouvert au-dessus de sa carte et des voisines** (`z-index` du menu
  ouvert) : « qui s'en occupe » et la carte suivante se lisaient à travers.
- **« L'ordre des cartes range le chapitre… »,** phrase permanente de la ligne d'outils,
  devient un « i » (« Que change l'ordre des cartes ? »). En projet personnel, « Les scènes
  se lisent dans cet ordre. » reste écrite.
- **Le bandeau dit où en est le chapitre :** « 6 scènes · 1 validée · 1 à valider · 1 à
  reprendre », les mots de la carte du plan et du Suivi, seulement ce qui existe.
- **Une scène ajoutée** vient au milieu de l'écran, encadrée ; le message ne la recouvre plus.

**Laissé, décidé :** « sans consigne » et « Ouvrir » sur chaque carte ; « Moi » dans « qui
s'en occupe » ; « Supprimer » en graphite ; en 390 px, « ⋯ » avant le bouton plein et le
bandeau encore haut (l'image y est déjà réduite à 16:6).

#### Vue « Scènes » du chapitre, après « Chemins en atelier » (11 novembre 2026)

Revue parce que l'atelier l'a changée après sa révision (en-tête en une bande, « + Nouvelle
scène » en dernière carte). Captures contre le serveur local :
`npx playwright test --config playwright.local.config.ts revision-vue-scenes` (28 vues :
chapitres de 9, 32, 2 et 0 scènes, neuf élèves, menus, glisser, recherche, scène ajoutée,
Suivi, 1024 px, projet personnel, 390 px). **Notes : 27/40 (informée), 27/40
(indépendante).** Points faibles : la sobriété sur un long chapitre, la souplesse.

**Corrigé :**

- **« Voir dans le Suivi »** (F03.1, décidé le 6 octobre, jamais construit) : à gauche de la
  ligne d'outils de « Scènes », en projet de classe ; il ouvre le Suivi filtré sur le chapitre,
  sans son écran d'aide. La ligne est toujours là : sans recherche (trois scènes ou moins), les
  cartes collaient au bandeau.
- **Plus de cinq élèves :** les gommettes seules, à peine serrées (huit au plus, cinq au
  téléphone), puis « 9 élèves » et le crayon ; les prénoms au survol et pour le lecteur
  d'écran. Neuf prénoms prenaient deux lignes en 1366 px, quatre au téléphone. Vaut aussi dans
  « Chemins », même bandeau.
- **Scène ajoutée :** « S044 est ajoutée à la fin du chapitre. » avec « Ouvrir » dans le message.
- **Recherche :** « Chercher un titre » ; « Aucune scène de ce chapitre n'a « dragon » dans son
  titre. ».
- **« Pas encore prise »** commence au bord des gommettes (menu commun avec la page de scène).
- **Trois décisions reprises, sur avis, par le porteur le même jour :**
  - « sans consigne » sur la carte seulement tant que le texte est vide (le récit seul compte,
    F06-AC105) : répété 32 fois, scènes validées comprises, il ne disait plus rien
    ([F03.1](specifications.md#f031--histoire-parties-chapitres-et-scènes)) ;
  - la vue choisie d'une bascule devient un onglet blanc, en gras, à ombre légère, sur un rail
    gris (`--rail`), dans toute l'application, « Dont Alice s'occupe » et la présentation de
    l'aperçu comprises : la pilule graphite pleine était la masse la plus lourde de l'écran et
    se lisait comme une action ;
  - un chapitre vide prend le bandeau compact : à la première scène, rien ne se déplace ; au
    téléphone, un « ⋯ » sans bascule va dans le coin.

**Laissé, décidé :** pas de filtres dans le chapitre (le lien vers le Suivi y répond) ; « Moi »
et « Vous vous en occupez » ; « Aucun élève » et « Pas encore prise » ; le dos de couleur ; le
décompte limité à ce qui avance ; le « i » près de la bascule ; « + Nouvelle scène » en dernière
carte, loin sur un long chapitre (« Chemins », ouvert en premier, a son « + »). Au téléphone,
« Voir dans le Suivi » ajoute une ligne au-dessus de la recherche.

**À voir avec leurs pages :** le filtre « Toutes » des tampons du Suivi et l'élève coché des
fiches restent en graphite plein, plus lourds désormais que les bascules voisines.

#### Vue « Chemins » du chapitre, l'adulte (11 novembre 2026)

Captures contre le serveur local :
`npx playwright test --config playwright.local.config.ts revision-chemins` (36 vues : un petit
chapitre et le marais de trente-deux scènes, plan et travail, le « + », un onglet tiré, un choix
ouvert et « Changer… », « À regarder », le fond tiré, « Tout voir », « Taille lisible », un ajout,
un chapitre vide et le bloc ouvert d'office, 1440 et 1024 px, téléphone). Aucun bouton ✦ cliqué :
la proposition de l'IA n'est pas couverte. **Notes : 28/40 (informée), 27/40 (indépendante).**
Points faibles : la cohérence et la sobriété sur le grand chapitre.

**Corrigé :**

- **Sans liseré de la couleur du chapitre** sur les cartes du schéma et de la liste du téléphone,
  élève compris (décidé par le porteur) : toutes du même chapitre, il ne disait rien et se lisait
  comme un état (rouge « à reprendre », ocre « attend »). Le dos du bandeau garde la couleur.
- **L'onglet survolé** se distingue : canard très pâle, filet canard, la carte ne s'allume pas en
  même temps. Un clic au milieu d'une carte tombe souvent sur un onglet et ouvre le choix (règle
  F03-AC70 gardée) : on voit maintenant avant de cliquer ce qui va s'ouvrir.
- **La bulle du « + » et d'« Ajouter un choix »** se tient dans le cadre du schéma (option `dans` de
  `poser`) : au travail à gauche de la carte, sinon dessous ; au plan à droite, sinon à gauche,
  sinon dessous. Elle couvrait le titre de l'espace de travail, ou la colonne.
- **Le compteur d'« À regarder »** est vide tant qu'aucun cas n'est désigné, placé après les
  flèches (qui ne bougent plus), et s'efface au retour au plan.
- **La fin de la décision des bascules :** « Scène existante / Nouvelle scène » (fiche d'un choix,
  copie comprise) en onglet blanc sur rail gris ; les puces des scènes voisines et des renvois de
  la Préparation, qui ne sont pas des bascules, en option cochée (canard pâle cerné de canard).
- **Le « i » :** « Un trait en petits points est un lien caché. » (le pointillé est le trait qu'on
  tire et la proposition de l'IA).
- **« Ouvrir »** ne se répète plus sur la carte de la scène ouverte quand le panneau le porte ; il
  revient au survol quand c'est un de ses choix qui est ouvert.

**Laissé, décidé :** le texte petit sur un grand chapitre (F03-AC43) ; la consigne sous le pli en
768 px (« Ses choix » sous le titre, à sa demande) ; les commandes posées sur le cadre ; l'écran
qui ne bouge pas à l'ajout, même si la nouvelle carte naît près du panneau ; « Scène supprimée » en
ambre, un manque comme « Sans destination » ; « Choisir… », « Changer… » et « Relier à… », chacun à
sa place ; la croix pour la scène et « ← » pour un choix (un seul niveau).

#### Le Livre et ses étapes (13 novembre 2026)

Captures contre le serveur local :
`npx playwright test --config playwright.local.config.ts revision-livre` (56 vues : « Les passeurs de
brume » en cours d'année, vingt-cinq élèves et le marais de trente-deux scènes ; le même livre fini, mené
jusqu'au PDF définitif et au partage ; les écrans d'aide, une scène ouverte à côté de l'aperçu, le doute
sur l'ordre, 390 px). Aucun bouton ✦ cliqué. **Notes : 28/40 (informée), 28/40 (indépendante).** Points
faibles des deux lectures : la cohérence (couleur des points) et la sobriété (ce qui bouge, les redites).

**Corrigé :**

- **Le parcours « Problèmes »** prend la couleur du point le plus grave : ambre quand il ne reste qu'à
  confirmer. En septembre, son triangle brique contredisait la ligne d'étapes à l'horloge (F11-AC89).
- **La barre de l'aperçu ne bouge plus :** le parcours à gauche, « Page agrandie / Double page » à
  droite, l'état dessous en petit (« état de 18 h 15 » le jour même). Elle passait sur deux lignes dès
  que « Problèmes » apparaissait, et l'aperçu remontait de 44 points après « Garder ainsi ». En colonne
  étroite, la présentation passe sous le parcours.
- **La ligne d'étapes reste à sa place d'une étape à l'autre :** la ligne de titre d'un onglet garde la
  hauteur du bouton « Aide », présent ou non (`.page-tete--onglet`, commun aux onglets du projet).
- **Les cartes de points** tiennent sur une ligne ; « Voir dans les chemins » devient le signe des
  chemins au bout de la ligne, nommé au survol, et n'est plus proposé qu'à « Vérifier les chemins »
  (une image introuvable le proposait à « Relire »).
- **« Lire et corriger » :** « J'ai relu le livre » vient avant le PDF de travail et reste en vue à
  768 px ; la phrase du PDF de travail passe dans un « i ».
- **« Tester la lecture » :** sans la phrase qui redisait la ligne à l'horloge du pied de la fiche.
- **« Moins de blanc » :** « Réordonner les passages » n'est plein que pendant un doute, « La mise en page
  me convient » restant le seul bouton plein ; quand aucun ordre ne fait mieux, l'ordre est gardé pour de
  bon, et la question (encadré, « Garder cet ordre ») n'est plus reposée sous le message qui le dit.
- **Rappels du PDF définitif et du partage, décidé par le porteur :** les points acceptés ou « à savoir »
  y sont repliés, « 3 points à savoir · Revoir » ; les trois points de vie privée du partage restent
  écrits. La règle de F11.6 (ils sont rappelés) ne change pas.
- **Scène ouverte à « Mettre en page » :** un long titre passe à la ligne au lieu de pousser « Fermer »
  sous lui.
- **« Supprimer » un PDF définitif** en brique, à l'écart de « Télécharger » : il efface pour de bon.
- **Téléphone :** l'étape en cours garde son nom dans la ligne d'étapes (« Mettre en page » et « Imprimer
  et partager » n'avaient pas de fiche titrée ; laissé à l'étape 6 « à reprendre avec le reste du Livre »),
  coupé en dernier recours ; la bascule « Scène / Dans le livre » devient l'onglet blanc sur rail gris.

**Écarté, contre des décisions du porteur (proposé par la lecture indépendante) :** ne plus rappeler les
points acceptés ; ne pas cocher « Imprimer et partager » quand le PDF existe sans partage (16 octobre) ;
« Comment lire ce livre » dans le panneau plutôt que dans la grande fenêtre (25 octobre) ; « La mise en
page me convient » seulement après l'aperçu (deux volets toujours visibles) ; retirer les références
« S017 ».

**Laissé :** le liseré bristol de « La couverture », objet du système ; « À savoir avant de créer le PDF »
au-dessus de « 3 points à savoir » (titre que suivent les parcours) ; à 390 px, « Vérifier les chemi… »
coupé quand les étapes voisines portent leur marque, la fiche disant le nom entier ; le zéro barré
d'Atkinson ; l'aide propre à « Relire » et à « Vérifier les chemins » seulement.

#### La lecture (13 novembre 2026)

La lecture d'essai de l'adulte et de l'élève (`Lecture.tsx`), et le lecteur partagé (`LecteurEnLigne`) : prévisualisation de
l'adulte, « Lire » de l'élève, bibliothèque ; le partage par lien n'existe plus depuis F15. Captures contre le serveur local :
`npx playwright test --config playwright.local.config.ts revision-lecture` (112 vues : « Les passeurs de brume » entier, un
passage long, une image pleine page en tête de passage, une image dans le texte, une action de jeu et le dé, une énigme, une
fin, la feuille et les règles ouvertes, le parcours ouvert, « Par où commencer ? », l'élève, la prévisualisation, un livre de
la bibliothèque ; 1366, 1024 et 390 px). `SEULEMENT=AD` ne refait que les essais, `DOSSIER=` change le dossier. Aucun bouton
✦ cliqué. **Notes : 27/40 (informée), 23/40 (indépendante).** Points faibles : la cohérence entre les lecteurs et la sobriété
de ce qui précède le texte.

**Décidé par le porteur :** sur grand écran, les commandes des **lectures d'essai seulement** passent dans une colonne à
droite de la page, la lecture commençant ainsi en haut de l'écran ; le lecteur partagé et la bibliothèque gardent leur barre
fine, qui fait déjà commencer le texte haut. Ne pas lui reproposer la colonne dans le lecteur partagé.

**Corrigé :**

- **Colonne à droite des lectures d'essai,** dès que la lecture a 896 points de large (page de 580 à 680 points, écart de 28,
  colonne de 288), mesurée sur la lecture elle-même, colonne de l'adulte ouverte ou repliée : en 1366 et en 1024 px, adulte
  comme élève. Elle reste en vue en défilant : « Lecture d'essai » (ou « Lire à l'essai ») et le titre du livre, « Quitter »,
  le bandeau de la scène pour l'adulte (chapitre, référence et titre, état, « Ouvrir la scène »), puis « Parcours », « Ma
  feuille », « Règles du jeu ». La première ligne du passage passe d'environ 300 à 120 points en 1366 px. Une requête de
  conteneur a été écartée : elle ferait de la lecture le cadre de la feuille et de la barre basses, posées sur l'écran.
- **La feuille d'aventure s'ouvre dans cette colonne,** à la place de « Ma feuille » et des règles, « Parcours » restant
  au-dessus : elle recouvrait la fin des lignes, l'action et les choix chez l'adulte en 1366 px (la colonne de navigation ne
  laissait que 200 points de marge pour une feuille de 310). Toujours fermée au départ, ouverte par « Ma feuille » ou par une
  action de jeu, sans déplacer le texte (décision du 14 octobre gardée) ; la page n'est plus centrée, mais son décalage est
  fixe. Accepté par le porteur.
- **En dessous,** les commandes restent au-dessus de la page : une ligne de titre sans filet, « Parcours » et « Règles du jeu »
  sur une ligne même en 390 px, le bandeau juste au-dessus de la page ; au téléphone, le texte passe d'environ 470 à 375 points.
- **Parcours :** la liste se pose par-dessus (elle repoussait la page et « Règles du jeu ») ; un seul numéro par ligne (« 4 ·
  S004 · … », au lieu du rang suivi du numéro) ; « Recommencer au début » à son pied, à la place du bouton de l'en-tête qui
  apparaissait au deuxième passage. « Recommencer » reste à la fin du livre, avec son message et « Annuler ».
- **« Règles du jeu »** ouvre la feuille sur les règles, en haut, et c'est ce bouton qui s'allume (la feuille s'ouvrait défilée
  tout en bas, « Ma feuille » allumé).
- **Fond teinté** jusqu'au bas de l'écran : il retranchait encore la hauteur de l'ancienne barre du haut de l'adulte.
- **En-tête :** « texte courant des scènes, sans validation » passe dans un « i », « Que lit-on ici ? » ; « Par où commencer ? »
  prend le même en-tête que la lecture.
- **Mots :** « Revenir au passage précédent », comme le lecteur partagé (« Passage précédent »).

**Écarté :** la proposition de la lecture indépendante — commandes en haut dans la barre fine du lecteur partagé, seul le
bandeau de la scène dans la marge gauche — qui gagne moins de hauteur et laissait la feuille recouvrir le texte en 1366 px.

**Laissé :** les écarts de forme entre lectures d'essai et lecteur partagé (pilules ou barre fine, bureau teinté ou page
blanche, compteur du parcours), qui distinguent l'essai de la lecture publique (« Partage et lecteur en ligne ») ; « Comment
lire ce livre », jugé long par la lecture indépendante, texte arrêté à l'étape 7 ; au téléphone, les outils du lecteur
partagé en icônes seules (étape 7) ; la flèche seule du retour à la bibliothèque, nommée au survol (23 octobre).

**Côté élève (22 novembre 2026) :** cinq pages, la copie, l'entrée dans la classe, « Mon travail », le
chapitre et « Lire », chacune close par l'« ok » du porteur le même jour. **En ligne le même jour à sa
demande** : vraie base sauvegardée, migration `recherche_sans_doublon` appliquée (ne plus la modifier),
vérification passée, code poussé jusqu'à `0b37970`, déploiement réussi. Captures :
`app/tests/captures/revision-eleve.spec.ts`, un essai par page (`-g copie`, `-g classe`, `-g travail`,
`-g "chapitre :"`, `-g "lire :"`).

#### La copie de l'élève (22 novembre 2026)

Première page du côté élève, avant le premier vrai projet en janvier 2027 (CE2-CM1-CM2). Captures
contre le serveur local : `npx playwright test --config playwright.local.config.ts revision-eleve -g
copie` (31 vues : « Les passeurs de brume », vingt-cinq élèves, Bilal connecté ; texte vide avec
consigne et « J'ai pensé à », rappel à la remise, remis, scène longue avec paragraphe protégé, action
et deux choix, remarque seule puis à côté du texte, texte remis relu, « Je ne m'en occupe plus », scène
d'une camarade prise puis annulée, scène de l'enseignante, remise par une camarade, validé avec
encouragements, prête, sans consigne, échec simple puis remise en échec, conflit puis scène arrêtée ;
390 px). Le fichier a un essai par page (`-g copie`, `-g travail`…). **Notes : 26/40 (informée),
26/40 (indépendante).** Points faibles des deux lectures : la sobriété et la cohérence (le même état
dit trois ou quatre fois), la consigne loin du texte au téléphone.

**Corrigé :**

- **Une seule fois pourquoi on ne peut pas écrire :** la mention en tête du texte (« Tu ne peux plus
  écrire : Mme Laurent relit ») ne paraît plus quand la note ou le pied le disent (remise, validée,
  prête, camarade, enseignante, arrêt). La ligne « Alice s'en occupe » sous le titre est retirée : la
  note le dit, avec la gommette de la camarade à la place de la main (F06-AC04). Sur une scène remise
  par Chloé, on lisait la même chose quatre fois.
- **« Tu t'en occupes » dans le bandeau du titre,** à côté du tampon (menu « Je ne m'en occupe plus »
  inchangé) : environ 40 points gagnés à 768 px, la scène longue montre une ligne de plus. Au
  téléphone, il passe sous le titre, dans le bandeau.
- **« C'est remis ! » :** « Tu ne peux plus écrire dedans pendant que Mme Laurent le relit. » ; le pied
  dit « Mme Laurent relit ton texte. » (« ce texte » si c'est un camarade qui l'a remis).
- **« Ton texte, avec les corrections de Mme Laurent »** seulement quand le texte a changé depuis la
  remise ; il s'affichait sur toute scène à reprendre, sans correction.
- **La consigne reste ouverte pendant une reprise,** sous la remarque, avec sa liste : elle se repliait
  et l'élève reprenait sans la voir. Au téléphone, consigne et remarque passent avant le texte : on les
  lit, puis on écrit (elles venaient après toute la copie).
- **Rappel à la remise :** « Tu n'as pas coché 2 cases de « J'ai pensé à ». » (au lieu de « Il te reste
  2 éléments à vérifier… ») ; la consigne et sa liste se cernent d'ambre pendant le rappel, sans rien
  déplacer.
- **Conflit et scène arrêtée en brique,** la couleur de ce qui bloque (l'ambre disait « attends ») ;
  la scène arrêtée s'intitule « Le texte de la scène », puisque ce n'est plus le sien qui s'y lit.
- **Texte remis relu dans la remarque :** sans la marge rouge, qui passait au milieu des mots dans la
  colonne, et sans la hauteur vide de la copie.
- **Chiffres sans zéro barré** (F06.4) : la référence de la scène et les dates de la remarque en Andika.
- **Bandeau d'une camarade au téléphone :** « M'occuper de cette scène » passe sous la phrase, qui
  tombait à un mot par ligne (règle générale des notes à commande, sous 560 px).
- **Pendant la frappe,** « Enregistrement… » au lieu de « Pas encore enregistré », qui inquiétait ;
  « · pour toi » retiré sous la date de la remarque.

**Laissé, décidé :** les références « S002 » (gardées « comme actuellement » le 11 octobre) ; « Scènes
voisines » cochée par défaut, « Juste avant » en tête (F04.3) ; le « + » et le cadenas en marge des
blocs protégés (F06-AC50) ; « Remettre quand même » plein (F07-AC103) ; la remarque d'abord en grand
(F07.3, à l'essai).

**Laissé :** « Remettre » reste actif après une remise en échec (un nouveau clic réessaie) ; « Si tu
hésites, demande une explication en classe. » ; le « S » barré de la barre ; « Juste avant » et
« Juste après », communs avec l'adulte ; au téléphone, l'état et « Remettre » sur deux rangées.

#### Entrer dans la classe (22 novembre 2026)

Deuxième page du côté élève : `/classe` et `/classe/qui`, et ce que lit l'élève entré hors des horaires.
Captures : `npx playwright test --config playwright.local.config.ts revision-eleve -g classe` (20 vues,
dans `captures/eleve/classe` : la classe vide, remplie, refusée ; une classe sans élève ; les
vingt-cinq prénoms, Bilal choisi, code faux, « Quitter la classe ? », trop d'essais ; 1024 px ; travail
fermé ; 390 px). **Notes : 29/40 (informée), 28/40 (indépendante).** Points faibles des deux lectures :
la bulle de sortie coupée au téléphone, la liste qui saute au choix d'un prénom sous 1060 px, l'aide
face aux erreurs.

**Corrigé :**

- **La bulle « Quitter la classe ? » tient dans la fenêtre** (`poser`) : au téléphone, où le bouton
  passe à gauche, elle sortait de l'écran (« er la classe ? »).
- **Rien ne bouge quand on clique son prénom :** la place du code, réservée à la hauteur du code, reste
  aussi sous 720 px et sous 1060 px, au-dessus des prénoms ; la liste descendait d'environ 300 points
  et l'enfant perdait son prénom de vue.
- **Trop d'essais :** les cases du code se ferment le temps de l'attente, puis se rouvrent seules ; on
  pouvait taper encore, et chaque essai redisait la même chose. Le message est inchangé.
- **Classe sans élève :** « Aucun élève n'est encore inscrit… » plus grand, sans la place du code ni
  « Clique sur ton prénom. », qui contredisait la phrase.
- **Refus de la classe :** « Ce n'est pas le bon identifiant ou le bon mot de passe. Regarde bien
  l'affiche. » ; « Trop d'essais. Attends deux minutes, ou demande de l'aide. » — plus de
  « enseignant(e) » ni de « ou » répété (le nom de l'enseignante n'est pas connu avant l'ouverture).
- **Le curseur dans le premier champ** à l'ouverture de `/classe`.
- **Travail fermé :** « 8 h 30 » ne se coupe plus en fin de ligne au téléphone.

**Laissé, décidé :** le livre ouvert de l'entrée, son numéro, la phrase du dragon et « Si vous
enseignez, rendez-vous au 7 » (« Entrées en livre-jeu », 23 octobre 2026) ; les prénoms en cursive
Playwrite FR Trad (22 octobre), même si une lecture juge le T de « Tom » proche d'un Z : c'est la
cursive que les élèves apprennent.

**Laissé :** `/classe/qui` sans le livre ni le dragon (écran de la maquette, sobre exprès) ; « Quitter
la classe sur cet ordinateur » en haut à droite, discret, confirmé par sa bulle ; pas de compte à
rebours pendant l'attente (un chiffre qui bouge) ; au téléphone, le prénom absent de la barre de
« Mon travail » (à voir avec cette page) ; rien à faire quand le travail est fermé, « Lire » étant
fermé aussi (F06-AC27).

#### « Mon travail » de l'élève (22 novembre 2026)

Troisième page du côté élève : `/travail`. Captures : `npx playwright test --config
playwright.local.config.ts revision-eleve -g travail` (15 vues, dans `captures/eleve/travail` : Bilal et
six scènes dans six états, ses encouragements, « Toute l'histoire », un chapitre qui n'est pas le sien,
une recherche, un texte gardé à part, le classement montré ; Dylan sans scène prise, Emma sans chapitre,
Alice dont tout est validé ; 390 px). **Notes : 28/40 (informée), 27/40 (indépendante).** Points faibles
des deux lectures : la sobriété (Dylan lisait trois fois la même invitation, l'en-tête repoussait la
liste au téléphone) et la cohérence (une scène prête disait « Validé »).

**Corrigé :**

- **Sans scène prise, une seule phrase et un seul bouton :** « Tu ne t'occupes encore d'aucune scène.
  2 scènes t'attendent dans ton chapitre. » et « Choisir une scène » (F06-AC97). Il lisait aussi
  « Choisis-en une dans ton chapitre » et la ligne « 2 scènes ne sont pas encore prises… Voir », qui
  menait au même endroit. Quand tout est remis ou validé, la ligne reste sans « Voir », le bouton plein y
  menant ; avec des scènes à écrire, elle garde « Voir » (F06-AC96).
- **Une scène prête dit « Prête pour le livre. Bravo ! »,** à côté de son tampon « Prête », au lieu de
  « Validé. Bravo ! ».
- **L'image d'en-tête est celle de son chapitre** quand il n'en a qu'un (celle de l'histoire sinon) :
  l'en-tête montrait une image qui n'était pas la sienne.
- **Au téléphone, l'image en bandeau de 96 points :** la première scène monte d'environ 60 points.
- **Références sans zéro barré** partout côté élève (`.page--eleve .fiche__ref` en Andika, F06.4) :
  « S007 » s'écrivait dans la police à chasse fixe de l'adulte.
- **« Ton texte est gardé à part. »** en ambre gras, comme « Le travail est fermé » : ce message attend
  l'enseignante, il se lisait en petit gris.
- **Les tampons d'encouragement d'une ligne** se nomment au survol (« Effort, Fine plume »).
- **« 2 scènes ne sont pas encore prises… Voir » au téléphone :** la main reste devant la phrase et
  « Voir » la suit ; la main était seule sur sa ligne et « Voir » sur une troisième.

**Laissé, décidé :** les références « S007 » (gardées « comme actuellement », 11 octobre) ; le classement
montré aux élèves qui n'ont pas de tampon, à sa place sous les scènes (F07-AC86, si l'enseignant
l'allume) et sans les gros tampons quand il est montré ; la carte d'un chapitre qui n'est pas le sien,
qui s'ouvre sur « Ce chapitre n'est pas le tien. » (F06-AC22).

**Laissé :** le prénom absent de la barre au téléphone (« Bonjour Bilal » est juste dessous) ;
« Changer d'élève » en mot ; le mot cherché non surligné dans les résultats ; l'extrait en police du
récit.

**Défaut corrigé par une migration, accordée par le porteur le 22 novembre 2026 :** l'extrait d'une
recherche de l'élève répétait chaque paragraphe (« Le lac… deux fois. Le lac… deux fois. »), parce que
`scenes_a_chercher` lisait le texte avec un chemin JSON en mode souple, qui rend chaque texte deux fois ;
`recherche_sans_doublon` le lit en mode strict (base locale seulement, à appliquer à la vraie base à la
prochaine mise en ligne ; test F05-AC48 complété). La recherche de l'adulte n'était pas touchée.

#### Le chapitre côté élève (22 novembre 2026)

Quatrième page du côté élève : `/travail/chapitre/[id]`. Captures : `npx playwright test --config
playwright.local.config.ts revision-eleve -g "chapitre :"` (17 vues, dans `captures/eleve/chapitre` :
« La lisière » reliée en chemins, l'aide « i », une carte cliquée ; « Scènes », une scène libre cochée,
puis celle de Chloé, « Seulement les libres », le message ; le chapitre d'une autre lu ; 390 px ; Dylan
au profil « organisation », un chapitre vide, l'ajout, la suppression). **Notes : 28/40 (informée),
25/40 (indépendante).** Points faibles des deux lectures : la sobriété (« À regarder » sur un chapitre
qu'on ne fait que lire, l'aide en mode d'emploi d'adulte) et les petits sauts (la page basculait sur
« Chemins » après la première scène ajoutée).

**Corrigé :**

- **« À regarder » n'apparaît plus sur le chapitre d'un autre,** lu quand l'enseignant ouvre la lecture :
  le compléter n'est pas son affaire. Il reste sur son chapitre (F03-AC50).
- **L'aide « i » des chemins parle à l'enfant :** « Chaque carte est une scène. Sous la carte, ses
  choix : un trait mène à la scène suivante. Clique une scène pour voir ses chemins. Tire le fond pour te
  déplacer. » (celle de l'adulte inchangée).
- **Profil « organisation » :** la première scène ajoutée garde la vue « Scènes », où l'on continue
  d'ajouter ; la page passait d'elle-même sur « Chemins », sans « Ajouter une scène ». Le titre se
  demande aussitôt sur la nouvelle fiche (« Titre de la scène »), au lieu du menu « ··· ».
- **Chapitre vide :** « Ajouter une scène » sous « Ajoute la première », plus en haut à droite.
- **« Supprimer la scène »** n'est plus un bouton plein (règle de cohérence : jamais plein sur ce qui
  supprime).
- **Chiffres sans zéro barré :** « 10 scènes », la barre de sélection et les messages de l'espace élève
  en Andika (la police de l'outil barre le zéro).
- **La barre de sélection** ne recouvre plus les dernières fiches : la page garde une marge en bas tant
  qu'elle est ouverte.

**Laissé, décidé :** « Chemins » ouvert en premier, et la prise d'une scène dans « Scènes » seulement,
où mènent les liens de « Mon travail » (11 novembre) ; la case à cocher, une ou plusieurs scènes puis
« Je m'en occupe » (F06-AC38) ; « À regarder » sur son propre chapitre ; « Tu t'en occupes » en ruban
plein, le même que « Ton chapitre » ; le repère de prise, la case et « ··· » sur la fiche ; les
références « S009 ».

**Laissé :** les messages qui nomment la scène par sa référence (« Tu t'occupes maintenant de S009. ») :
le titre aiderait l'enfant, mais cinq parcours citent ces phrases et ne sont pas lancés pendant cette
révision ; à reprendre avec eux. Le mot « molette » est retiré de l'aide de l'élève, pas de celle de
l'adulte.

#### « Lire » côté élève (22 novembre 2026)

Cinquième et dernière page du côté élève : `/travail/lecture`, le départ de la lecture à l'essai et ce
que l'élève vit dans les deux lecteurs (revus pour l'adulte le 13 novembre : seul ce qui est propre à
l'élève est repris ici). Captures : `npx playwright test --config playwright.local.config.ts
revision-eleve -g "lire :"` (10 vues, `captures/eleve/lire-page` : sans livre partagé, départ, recherche,
lecture ouverte, 390 px, hors des horaires, année finie) et `SEULEMENT=BD
DOSSIER=test-results/captures/eleve/lire npx playwright test --config playwright.local.config.ts
revision-lecture` (le livre de la classe partagé, lu par Alice ; l'interrupteur s'appelle désormais
« Comptes des élèves », script accordé). **Notes : 29/40 (informée), 26/40 (indépendante).**

**Corrigé :**

- **« Retour à Lire »** en tête du départ de la lecture à l'essai, comme « Retour à Mon travail » sur un
  chapitre : on n'en revenait que par la barre.
- **Chiffres sans zéro barré :** « 40 passages » sur les livres, et dans la feuille d'aventure de l'élève
  (lecture à l'essai et livre partagé) les valeurs, le total des dés et le résultat (« Inventaire 0 » se
  lisait « Ø »).
- **L'extrait d'une recherche commence à un début de mot** (« …trer dans la souche » ne se lisait pas),
  sur « Mon travail » comme au départ de la lecture.

**Écarté :** le message « La lecture reprend au début. Annuler », que la lecture indépendante voyait sur
tous les passages : c'est le script de capture qui recommence la lecture avant chaque vue ; le message
part seul après huit secondes.

**Laissé, décidé :** le livre de la classe à la fois sous « Notre histoire en cours » (à l'essai, ce qui
s'écrit) et sous « Les livres de Mme Laurent » (la version partagée, une copie datée, F12.1) ; les deux
lecteurs, l'essai et le livre partagé, arrêtés et revus le 13 novembre (icônes du téléphone, « Comment
lire », la fin, la reprise, les choix en italique).

**Laissé :** « Commencer le livre » et « Commencer au début » au départ de l'essai, chacun sous son titre ;
le cœur des livres de la bibliothèque sans légende ; le mot cherché non surligné.

#### Mes classes et la page de la classe (27 novembre 2026)

Dernière page de la révision, avant le premier vrai projet de classe en janvier 2027 : « Mes classes »,
la nouvelle classe, la page d'une classe et ses panneaux (fiche d'un élève, horaires), l'inscription, les
étiquettes et l'affiche, la fin d'année et la classe passée. Captures contre le serveur local :
`npx playwright test --config playwright.local.config.ts revision-classes` (70 vues, dans
`captures/classes` : rien encore, l'aide, la nouvelle classe et ses erreurs ; une liste de vingt-cinq
élèves collée, une ligne sans prénom, deux Lucas ; la classe, les codes, le mot de passe ; un code changé,
faux, un prénom vidé, un retrait ; les horaires et leurs erreurs ; le menu, le mot de passe changé,
« Renommer » ; les étiquettes, pour la maison, d'un élève, l'affiche, et leur rendu d'impression ; la classe
de l'année suivante, la proposition de terminer l'ancienne, l'inscription avec les élèves connus et un
homonyme ; trois classes ; la classe passée et sa suppression ; 1024 et 390 px). Une autre conversation
peut écrire dans `test-results/captures-traces` : `--output` en donne un autre. **Notes : 28/40
(informée), 28/40 (indépendante).** Points faibles des deux lectures : la cohérence (menu coupé, erreurs
grises dans les panneaux, horaires en ambre) et l'aide face aux erreurs.

**Corrigé :**

- **Classe passée :** le bandeau disait « Les élèves ne peuvent plus ouvrir cette classe », faux depuis le
  25 octobre (F15-AC16) ; il dit « Les élèves n'écrivent plus ; ils gardent « Lire ». Rien n'est
  supprimé. », comme le dialogue de fin d'année.
- **Le menu « ⋯ » de la classe** sortait de la fenêtre (« Renom… ») : c'est le menu commun (`Menu`,
  placé par `poser`), qui se ferme aussi par un clic ailleurs et par Échap.
- **Erreurs des panneaux en brique :** `.panneau__corps p` les passait en gris, dans tous les panneaux de
  l'application (`formes.css`). « Donnez un nom à la classe. » s'efface dès que le nom est écrit ; « Un
  élève a un prénom. » vient sous la case du prénom ; une heure mal écrite cerne sa case.
- **En-tête :** « Aide » et « ⋯ » à la hauteur du titre, l'année et le nombre d'élèves dessous, comme la
  ligne de titre des autres pages ; ils s'alignaient sur la ligne de l'année.
- **« Afficher les codes » / « Masquer les codes »** prennent la même place : la barre de la liste passait
  sur deux lignes et la liste descendait de 30 points. Barre un peu resserrée.
- **Horaires :** « Limiter les horaires » ouvre le panneau l'interrupteur allumé, les horaires proposés
  gardés (il fallait l'allumer de nouveau) ; les cases d'heures montrent « 16 h 30 » entier ; une fois
  réglés, les horaires s'écrivent en graphite et non en ambre (« cela attend »).
- **Inscription :** « nouveau » et « garde son code » ne s'écrivent que dans une liste qui mêle les deux
  (vingt-cinq « nouveau » sur une première classe) ; la ligne d'un point à régler se surligne d'ambre dans
  la liste ; « les élèves liront « Lucas B. » et, par exemple, « Lucas D. » », guillemets insécables.
- **Étiquettes :** un prénom de plus de sept signes se resserre au lieu de se couper (« Lucas … » perdait
  l'initiale qui distingue les deux Lucas) ; sur l'étiquette pour la maison, les boucles de la cursive ne
  touchent plus la ligne de l'adresse, écrite elle aussi sans zéro barré.
- **Fiche d'un élève :** sous « Retirer de la classe », « Ses textes restent dans les projets, à son
  prénom. ».
- **Proposition de terminer l'année :** « CM1-CM2 2026-2027 est encore en cours. Son année est finie ? »
  (la classe nommée d'abord) ; le titre des dialogues ne coupe plus « CM1- / CM2 ».
- **« Mes classes » au téléphone :** les gommettes avant « Ouvrir », qui finit la carte ; une classe vide
  montre une rangée de places, sans une neuvième seule sur sa ligne.

**Écarté, contre des décisions (proposé par la lecture indépendante) :** masquer le code dans la fiche d'un
élève, le nouveau mot de passe dans son dialogue et les valeurs de l'aperçu d'impression (F06-AC71 : la
fiche montre le code de l'élève, c'est l'écran du code oublié ; on ne vient à « Imprimer » que pour
imprimer) ; garder l'identifiant en renommant (F06-AC84 : il suit le nom s'il en était tiré, « Garder »
rend l'ancien) ; un identifiant « au hasard » (« cm1cm2a8b4 ») vient du script, qui en écrit un libre ; un
sélecteur d'heures à la place de « 8 h 30 » (forme du 7 octobre).

**Laissé :** le message de création encore visible sur la page d'inscription quand on y va aussitôt ;
« Ouvrir » plein sur la première carte seulement (un seul bouton plein par écran) ; le retrait d'un élève
d'un geste avec « Annuler », sans le dialogue qui en dirait les effets (proposé le 6 octobre, sans retour
du porteur, jamais construit) ; « Connexion » dans « Aller à », pour la fiche « Pour ouvrir la classe
sur un ordinateur » ; le message noir et « Enregistré » ensemble après un changement de code ; les années
en police à chasse fixe ; le panneau décalé de la largeur d'une barre de défilement dans les captures en
390 px (les téléphones n'en ont pas).

**Décidé par le porteur le même jour, sur recommandation, et construit :** une classe passée garde « Lire »
pour ses élèves, mais sa page ne montrait plus l'identifiant, le mot de passe ni les codes ; un élève qui
les avait perdus ne pouvait plus lire chez lui. Elle montre désormais, en lecture, la fiche « Pour ouvrir la
classe sur un ordinateur » (« Les élèves l'ouvrent encore pour « Lire », à l'école ou chez eux, avec leur
code. », sans « Changer le mot de passe »), « Afficher les codes » et « Imprimer les étiquettes » (sans
« Inscrire des élèves »), et la fiche d'un élève avec son code et « Imprimer son étiquette » seulement
(« L'année est terminée : rouvrez la classe pour changer son code ou son nom. ») ; l'affiche et les
étiquettes s'impriment (F01-AC26 révisé). Captures : `revision-classes -g "classe passée"`. Le parcours
F01-AC26, et celui de F06-AC72 pour l'interrupteur déjà allumé, sont accordés sans être joués.

### Étape 8 : écrans arrêtés avant de construire (17 octobre 2026)

Recommandations acceptées par le porteur à l'entretien de l'étape 8 du
[plan](plan.md#étape-8--aides-ia), validé dans son ensemble le 17 octobre
2026. Les règles sont en F02, F05, F10.1, F10.2 et F13 des
[spécifications](specifications.md), qui font foi. Aucun de ces écrans n'a de
maquette à jour : chacun se conçoit avec impeccable, dans le système « Cahiers
d'aventure », et se critique en deux lectures séparées sur captures avant
d'être montré au porteur.

- **Un seul geste d'IA, partout :** le signe ✦ (depuis le 17 octobre 2026,
  des étincelles ; la couleur prune du 17 octobre est revenue au canard le 18 : voir « Étape 8 construite »),
  avec la bulle « Demander à l'IA » et un nom lisible au clavier. Pour enrichir une liste, un **bouton
  double** : une large partie nommée qui ajoute à la main (« Ajouter une
  question », « Noter une idée », « Ajouter une partie », « Ajouter un
  chapitre »), une petite partie ✦ qui fait ajouter par l'IA ; l'IA garde une
  réserve et livre un élément par clic. Pour un champ (titre, résumé, « Nous
  retenons »), un ✦ qui rend une proposition, avec « Utiliser » ou
  « Laisser ». « Orienter l'IA », lien discret, ouvre un champ facultatif.
  Quand « Proposer les aides IA » est éteint dans « Mon compte », aucun ✦ ni
  bouton d'IA ne s'affiche, et les boutons doubles redeviennent simples.
- **Correction, dans la page de scène :** « Corriger » dans l'en-tête de la
  copie, le degré à côté (« Degré 2 · Orthographe et grammaire ▾ »), « Corriger
  la sélection » quand du texte est sélectionné. Degrés 1 à 3 : marques au
  stylo dans la copie, chacune acceptée ou refusée d'un clic, « Garder les
  changements » ou « Laisser ». Degrés 4 et 5 : côte à côte, la proposition
  modifiable, un onglet chacun sur téléphone. Écarté de la maquette : la
  proposition au-dessus de la copie, qui fait lire deux fois une scène longue,
  ses marques mot à mot aux degrés 4 et 5, « Retoucher » sans lieu, et la fiche
  repliée « Aide à la correction ». « Proposer des pistes » sous le champ de la
  remarque de reprise.
- **Idées de choix :** « Idées de choix » dans l'en-tête de la copie, en récit
  à choix ; le panneau à droite du texte montre trois idées à la fois, chacune
  une case, son libellé, une ligne d'intention et sa destination, puis
  « D'autres idées » et le bouton qui dit ce qu'il ajoute (« Ajouter 2 choix et
  1 scène »).
- **La Préparation en étapes,** à la place du carnet en rubriques et de
  l'atelier : une ligne d'étapes comme au Livre (Univers, Personnages, Enjeu,
  Grandes étapes, puis « Les choix » et « Le jeu », facultatives) et
  « Projeter » ; un écran par étape, sa question en grand, à gauche les
  questions pour la classe et les idées, à droite « Nous retenons » et
  « ✦ Rédiger d'après les idées » ; « Étape suivante » au pied. En projection,
  le même écran en grand, sans la barre de l'application. Sur téléphone, les
  colonnes s'empilent. Écarté : la page actuelle, trois cartes de six éléments
  côte à côte, quatre écrans de défilement mêlant l'histoire et les réglages du
  livre, de grands champs vides qui dominent, rien qui dise par où commencer
  (jugée par le porteur « très complexe, trop remplie, pas assez guidée,
  décourageante ») ; dans l'atelier de la maquette, l'échange IA qui
  remplaçait les idées de la classe.
- **Grandes étapes :** les parties seules, leur titre, leur image et leur
  nombre de chapitres, qui mène à « Parties et chapitres ».
- **Personnages,** sous « Nous retenons » de l'étape du même nom : une carte
  par personnage, nom et autres noms, marque « héros », description, fiche
  visuelle et portrait de référence ; « ✦ Repérer les personnages ».
- **Image d'une scène,** dans le panneau à droite du texte, depuis « Ajouter
  une image » : « Ce que montre l'image », quatre cadres dessinés à cliquer
  (pleine page, 3:2, 16:9, carré), les badges des personnages et des objets,
  « ✦ Proposer la description », puis « Créer l'image » ou « Copier le
  prompt ». La même création depuis « Choisir une image » d'un chapitre,
  d'une partie ou du projet, d'après le résumé.
- **« Aides IA » dans « Mon compte » :** degré de correction par défaut,
  « Proposer les aides IA », niveau des élèves, images par création, qualité
  des images. Le style d'illustration et le réglage « héros absent » restent
  dans les options du projet.
- **Messages :** « L'aide n'a pas répondu. Le texte n'a pas changé. » ; « Le
  texte a changé depuis la demande. Redemander ? » ; « Encore 10 demandes
  aujourd'hui. » ; « Les aides reviennent demain. Tout le reste fonctionne. »

### Étape 8 construite (17 octobre 2026)

**Lot 1 — « Aides IA » dans « Mon compte », et la page de jugement de
l'essai.** Conçus avec impeccable dans le système « Cahiers d'aventure », sans
maquette, puis critiqués en deux lectures séparées sur captures
(`npm run captures -- etape8`, 801 à 812) : « Mon compte » 27/40 (lecture
informée) et 26/40 (lecture indépendante) ; page de jugement 23/40 et 20/40.
Corrigé aussitôt, sans nouvelle mesure :

- **« Aides IA » :** une seule section, l'interrupteur « Proposer les aides IA »
  en tête, ses réglages en sous-titres sans filet entre eux, repliés quand il
  est éteint (« Aucune aide IA dans vos projets. Tout le reste fonctionne. ») ;
  une ligne d'aide au plus par réglage ; « Degré de correction par défaut »,
  « Modifiable à chaque correction. » ; les niveaux cochés en canard plein,
  avec une coche, comme les cases de l'application (les jours des horaires de
  classe gardent encore le fond pâle : à aligner un jour) ; les deux bascules
  des images sur un même bord. Ce qui part chez le fournisseur n'est pas dit à
  l'écran, décision du porteur (F13).
- **Page de jugement :** la demande toujours ouverte, « Ce qu'on attend : » à
  la place de la loupe, sans identifiant de critère ; « Enregistré » ou
  « Note non enregistrée : refaites ce geste. » à côté de la liste des cas ;
  « Aucune n'est bonne » ; « Reste à noter : propositions B et E. » au-dessus
  de « Cas suivant » ; « Voir les modèles maintenant ? » avant de révéler les
  résultats d'un essai inachevé ; résultats avec « Cas notés », la virgule
  décimale, le coût en euros, les modèles non lancés retirés, les aides
  repliées sous le tableau de l'ensemble ; la comparaison des corrections
  sépare la ponctuation des mots.
- **Laissé :** la liste des degrés reste une liste déroulante (une lecture
  préférait cinq choix visibles, ce qui ajoutait cinq lignes de texte) ; pas
  de raccourcis clavier sur la page de jugement, outil d'une seule fois ; le
  champ « Nom affiché aux élèves » et « Se déconnecter », antérieurs à
  l'étape, ne changent pas.

**Lot 2 — la correction dans la page de scène, et les pistes de reprise.**
Écrans arrêtés à l'entretien, sans maquette à jour, conçus dans le système
« Cahiers d'aventure » et critiqués en deux lectures séparées sur captures
(`npm run captures -- etape8`, 813 à 826, puis 831 pour les aides éteintes) : 27/40 (lecture informée) et 27/40
(lecture indépendante). Forme construite :

- **En-tête de la copie :** à droite des onglets, « ✦ Corriger » et
  « Degré 2 ▾ » (le nom en bulle de survol), puis « Scènes voisines » ; la
  liste des degrés dit le nom et le rôle de chacun, coche le degré choisi et
  marque « par défaut » celui du compte. « Corriger la sélection » prend la
  place de « Corriger » sans rien déplacer.
- **Degrés 1 à 3 :** la copie en lecture, l'en-tête « ✦ Correction proposée ·
  Degré 2 · Orthographe et grammaire » à la place des outils ; ce qui part,
  barré en brique, ce qui arrive en vert gras sur fond vert pâle (rôles de la
  maquette) ; un refus montre le texte d'origine souligné d'un pointillé
  léger ; au pied, « 7 changements sur 8. Cliquez un changement pour le
  refuser ou le rétablir. », « Laisser » et « Garder les changements », seul
  bouton plein de l'écran (la fiche de décision n'en porte plus pendant la
  revue).
- **Degrés 4 et 5 :** la colonne de droite se replie et la copie prend toute
  la largeur ; « Texte actuel » à gauche, « ✦ Proposition » à droite, ses
  paragraphes modifiables sur place, teintés en canard pâle quand ils
  changent ; au degré 5, la consigne au-dessus ; en 390 px, deux onglets
  « Texte actuel » et « Proposition ».
- **Après :** le message « 7 changements gardés. » ou « La proposition est
  maintenant le texte de la scène. », avec « Annuler ».
- **Pistes :** « ✦ Proposer des pistes », bouton cerné sous le champ de la
  remarque.
- **Espaces (retouche du 17 octobre 2026) :** une faute d'espacement se marque
  avec la ponctuation qu'elle entoure (« ␣, » barré, « ,␣ » en vert) ; les
  espaces ajoutés ou retirés restent visibles dans la marque.
- **Longueur (degrés 4 et 5, 17 octobre 2026) :** sous la liste des degrés,
  séparée d'un filet, une ligne « Longueur » et trois pastilles « Même
  longueur », « ×1,5 », « ×2 » (cernées de canard sur fond pâle pour la
  pastille choisie, l'équivalent en mots dans la bulle), puis « ou environ
  [ex. 100] mots · texte actuel : 34 ». La
  liste reste ouverte au degré 4 ou 5 et sort du cadre de la copie, sur
  téléphone compris ; le bouton dit « Degré 4 · ×2 » ; au pied du côte à côte,
  « 34 → 70 mots. ». Captures 827 à 830, critiquées en deux lectures : 26/40
  (informée) et 27/40 (indépendante) ; corrigé : « Même » devenu « Même
  longueur », le champ qui semblait déjà rempli (« 34 ») et le compte redit
  deux fois. Laissé : la section qui n'apparaît qu'aux degrés 4 et 5 (une
  lecture la voulait grisée aux degrés 1 à 3) ; les marques mot à mot aux
  degrés 4 et 5, écartées à l'entretien. Proposé, non fait : changer de
  longueur depuis la proposition, sans repasser par la liste.

Corrigé après la critique : la proposition tronquée en 390 px (hauteur des
champs remesurée quand la largeur change) ; deux onglets « Texte de la scène »
empilés en 390 px (l'intérieur devient « Texte actuel ») ; « reprendre »,
mot réservé, remplacé par « rétablir », et la phrase du pied fixe ; deux
boutons pleins pendant la revue ; le ✦ sous trois formes (« Redemander » et
les pistes en bouton cerné) ; la teinte sur tous les paragraphes proposés ; la
consigne absente au degré 5 ; le pied de la liste des degrés, qui ne disait
rien d'utile ; le bouton qui s'élargissait avec une sélection ; une icône de
choix égarée dans le côte à côte. Laissé : les marques mot à mot aux degrés 4
et 5, écartées à l'entretien ; la barre d'outils en quatre lignes sur
téléphone, antérieure au lot ; le texte du message « Redemander ? », arrêté à
l'entretien ; le numéro du choix passé de 2 à 3 dans les captures, qui vient de
l'ordre du livre établi au premier enregistrement de la scène semée, non de la
correction.

**Lot 3 — « ✦ Formuler » sous la consigne, et le ✦ du titre de scène.** Sans
maquette pour le titre ; la maquette de la consigne (« M'aider à la formuler »,
trois boutons « Appliquer », « Retoucher », « Rejeter », la consigne et ses
points séparés, l'indication redite en tête) est allégée. Conçus avec impeccable
dans le système « Cahiers d'aventure », critiqués en deux lectures séparées sur
captures (`npm run captures -- etape8`, 832 à 839) : 26/40 (lecture informée) et
26/40 (lecture indépendante). Forme construite :

- **Titre :** le champ du titre prend la largeur de son texte et le ✦ (icône
  seule, bulle « Demander à l'IA un titre ») se pose juste après lui ; le tampon
  d'état et le menu restent à droite, et passent à la ligne en 390 px. La
  proposition s'affiche sous le bandeau, dans une bande canard pâle : « ✦ Titre
  proposé », le titre en gras, « Utiliser », « Un autre », « Laisser ».
- **Consigne :** sous le champ, « ✦ Formuler », bouton cerné ; dessous, le cadre
  canard pâle « ✦ Consigne proposée · modifiable », le texte tel qu'il sera
  imprimé, dans un champ, puis « Utiliser » et « Laisser » ; il se fait voir en
  arrivant au bas de la colonne. La ligne d'aide du champ passe après.
- **Après :** « Consigne remplacée. » ou « Titre changé. », avec « Annuler ».

**Retouches du 17 octobre 2026, sur le retour du porteur** (« bouton IA assez
peu visible et bizarrement disposé ») : une couleur propre à l'IA, le prune,
retenue contre le canard pâle des propositions (le canard dit déjà « bouton
principal, coché ») ; le signe des étincelles, une grande étoile et deux
petites, à la place de l'étoile seule, choisi par lui parmi trois (étincelles,
baguette, plume) ; « ✦ Corriger » et « Degré 2 ▾ » en une seule pastille prune,
« Scènes voisines » séparé par un filet ; les boutons d'IA en pastille prune
pâle (`btn--ia` : « Formuler », « Proposer des pistes », « Redemander », le ✦ du
titre, qui garde sa pastille sur tous les bandeaux), les propositions et les
paragraphes changés du côte à côte sur fond prune pâle. Les marques de la
correction gardent le brique et le vert. Barre d'outils de la copie, à sa
demande : la mise en forme et « Protéger » à gauche (ce qui s'applique au
texte), les commandes qui insèrent à droite (« Choix », « Action de jeu »,
« Objets », « Image », « Note ») ; en 390 px, la mise en forme a sa ligne.
Révisé le 9 novembre 2026 (« Barre de la copie allégée », plus bas) : à droite,
« Choix », « + Insérer » et « Dicter ».
« Corriger » prend la largeur de son libellé, sans réserver celle de « Corriger
la sélection » : la pastille, calée à droite, grandit alors vers la gauche, et le
degré ne bouge pas (en 390 px, où elle commence la ligne, il se décale). Les
titres proposés : plus de bande sous le bandeau, mais une liste ouverte sous le
titre, comme un menu (« ✦ Titres proposés · cliquez pour l'utiliser », les trois
titres en gras, puis « ✦ D'autres titres » et « Laisser ») ; Échap ou un clic
ailleurs la referment, les flèches passent d'un titre à l'autre. La consigne et
la consigne proposée prennent la hauteur de leur texte (`ChampQuiGrandit`), sans
barre de défilement, quatre lignes au moins. « Encouragements » passe sous la
consigne, moins important qu'elle.

**« ✦ Écrire » une scène vide (F13.6, 17 octobre 2026).** Dans la pastille prune,
« ✦ Écrire » et « ≈ 150 mots ▾ » (une ligne « Environ [150] mots ») prennent la
place de « Corriger » et du degré tant que le texte est vide. Si un élève s'en
occupe, un dialogue d'abord : « Alice s'occupe de cette scène », deux faits (la
scène vous sera attribuée ; Alice ne l'écrira plus), « Écrire quand même » ou
« Annuler ». La proposition prend la place du texte, comme la correction au
degré 4 sans le côte à côte : « ✦ Texte proposé · environ 150 mots » dans
l'en-tête, ses paragraphes modifiables sur fond prune pâle, au pied le compte de
mots, la phrase sur l'élève, « Laisser » et « Mettre ce texte dans la scène ».
La consigne reste lisible à droite. Captures 840 à 843 ; pas de critique en deux
lectures, l'écran reprenant les formes de la correction déjà critiquées.

Corrigé après la critique : le ✦ du titre, collé au tampon d'état à l'autre bout
du bandeau, posé juste après le titre ; la bande du titre nommée « Titre
proposé », comme le cadre de la consigne ; « Un autre » dans la bande, pour ne
pas devoir se souvenir du ✦ ; la bande refermée quand on demande une consigne ou
qu'on écrit le titre ; « Note proposée » du mode personnel, qui contredisait la
fiche « Consigne », devenue « Consigne proposée » ; « Formuler » remonté sous le
champ, avant la ligne d'aide. Laissé : « Laisser », arrêté à l'entretien (une
lecture proposait « Ignorer ») ; le message en bas de l'écran, commun à toute
l'application, plutôt qu'au bord de la fiche ; la bulle de « Formuler »,
jugée suffisante.

**Retouches du 18 octobre 2026, sur le retour du porteur** (« pas convaincu par
la couleur… le vert canard était peut-être mieux », et « le design des boutons ne
devrait-il pas aussi être accordé ? ») : l'IA revient au canard, par ses quatre
jetons (`--ia` désigne désormais le canard, `--ia-pale` le canard pâle), le prune
écrit plus haut et aux lots 3 et 4 se lisant donc canard ; les boutons d'IA ont
une seule forme, une pastille de 34 px de haut, en taille de texte des boutons,
« Corriger · Degré », « Idées de choix », « Formuler », « Proposer des pistes »,
« Redemander », « D'autres idées », et le ✦ du titre réduit à un rond de même
hauteur (ils étaient en pastille, en rectangle arrondi ou en rond, sur deux
hauteurs). Le panneau des idées garde au pied la seule décision, « Ajouter… » ;
« ✦ D'autres idées » passe sous la liste, les deux ne tenant plus sur une ligne.
Dans « Mon compte », « Qualité » a trois choix : « Automatique » (par défaut),
« Normale », « Haute », et la ligne « Automatique : haute pour une pleine page,
normale ailleurs. Une image haute coûte comme deux. ». Pas de nouvelle critique :
la forme reste celle des lots critiqués. Le même jour, sur sa remarque : la
première ouverture du panneau des idées ne demande rien ; elle montre « Orienter
l'IA » (le mot « facultatif » en gris à côté), le curseur dans le champ, puis
« ✦ Proposer des idées ».

**Lot 4 — les idées de choix, dans le panneau à droite du texte (F13.3).** Sans
maquette. Conçu avec impeccable dans le système « Cahiers d'aventure », critiqué
en deux lectures séparées sur captures (`npm run captures -- etape8`, 844 à 854,
idées servies par le navigateur, sans appel) : 27/40 (lecture informée) et 26/40
(lecture indépendante). Forme construite :

- **En-tête de la copie :** « ✦ Idées de choix », pastille prune à droite de
  « Corriger · Degré 2 », à la même hauteur ; plus foncée quand le panneau est
  ouvert, un second clic le referme. En 390 px, elle suit « Corriger » sur la même
  ligne.
- **Le panneau :** le cadre des fiches, au filet prune ; « ✦ Idées de choix » en
  tête. Dessous, une ligne d'aide (« Cochez celles à ajouter ; un clic sur un texte
  le retouche. ») et, à droite, « Orienter l'IA », lien discret qui déplie le champ
  à cet endroit. Les idées forment une liste à filets sur le prune pâle des
  propositions, pas des cartes : la case, le libellé en gras, l'intention en gris,
  puis la destination sur deux lignes (« → Nouvelle scène » ou « → Scène
  existante · n° 1 » et « Changer » au bout ; le titre entier dessous). Libellé,
  intention et titre sont des champs qui se lisent comme du texte, soulignés d'un
  pointillé prune, cernés au survol et au clavier. Une idée cochée garde le fond
  prune et prend un filet canard de 2 px, couleur de ce qui est coché. « Changer »
  remplace la destination par le menu de « Nouveau choix », ouvert sur la
  destination actuelle, avec « Fermer sans changer » ; Échap le referme seul.
- **Le pied,** collé au bas du panneau quand il défile : « ✦ D'autres idées »
  (« Nouvelles idées » après une orientation), bouton d'IA cerné, et « Ajouter 2
  choix et 1 scène », seul bouton plein, éteint tant que rien n'est coché. Pendant
  la première demande, pas de pied : « ✦ L'IA cherche des idées pour cette
  scène… », les étincelles qui scintillent (immobiles si le système le demande).
  Après « D'autres idées », la première idée nouvelle vient sous les yeux.
- **Après l'ajout :** le panneau se referme, le premier choix vient sous les yeux,
  le message de la copie dit « 2 choix ajoutés à la fin de la scène, et 1 scène
  créée dans le chapitre : « La rive des lanternes ». » avec « Annuler ».
- **En 390 px :** le panneau monte du bas de l'écran, comme les autres fiches, son
  pied toujours visible.

Corrigé après la critique : la case cochée qui rendait l'idée blanche (lue comme
l'inverse d'une sélection) ; « Orienter l'IA » au bas du panneau, masqué par le
pied ; rien qui montrait ce qui se retouche ; le menu de destination ouvert sur
« Scène existante » pour une nouvelle scène, sous l'ancienne destination, et son
« Garder » ambigu ; « dix idées » annoncées et trois montrées ; le pied vide
pendant l'attente ; les nouvelles idées arrivées hors de vue ; le titre coupé
d'une nouvelle scène. Laissé : « D'autres idées », mot arrêté à l'entretien (une
lecture proposait « Remplacer les non cochées ») ; pas de « Tout cocher », dix
idées n'étant jamais montrées ensemble ; une idée par ligne de trois niveaux de
texte, l'intention étant ce qui distingue deux idées.

**Lot 5 — la Préparation en étapes (F02, F13.4).** Sans maquette à jour ; la
page en rubriques et l'atelier de la maquette sont écartés (voir « Étape 8 :
écrans arrêtés avant de construire »). Conçu avec impeccable dans le système
« Cahiers d'aventure », critiqué en deux lectures séparées sur captures
(`npm run captures -- etape8`, 856 à 871) : 28/40 (lecture informée) et 26/40
(lecture indépendante). Forme construite :

- **La ligne d'étapes** du Livre (`.temps`) : les quatre étapes de l'histoire
  reliées par le pointillé, un filet, puis « Les choix » et « Le jeu », leur
  pastille cerclée de tirets ; une étape retenue prend la coche verte ; au bout,
  « Aide » et « Projeter » (classe seulement). En 390 px, des pastilles seules,
  l'étape en cours avec son nom, la ligne qui défile si elle dépasse.
- **La feuille d'une étape,** blanche, une seule par écran : la question en
  grand dans la voix du récit (Vollkorn, 1,6 à 2,25 rem, sans césure de
  « qu'est-ce » ni « ? » seul en début de ligne), « Voir un exemple » replié ;
  deux colonnes, qui s'empilent sous 900 px. Pas d'étiquette au-dessus de la
  question : la ligne d'étapes dit où l'on est.
- **À gauche,** « Questions pour la classe » (« pour vous » en mode personnel),
  une ligne chacune, séparées d'un pointillé comme au tableau ; puis « Idées » :
  un rond à cocher pour retenir (vert plein, la ligne sur fond vert pâle, le
  texte en gras), « Écarter » en mot et × au survol, « Idées écartées · 1 »
  replié, avec « Remettre ». Un ✦ canard suit ce qui vient de l'IA. Sous chaque
  liste, le bouton double : une pastille de 34 px, la partie nommée en blanc, la
  partie ✦ en canard pâle, bulle « Demander à l'IA » ; ses étincelles
  scintillent pendant la demande. « Orienter l'IA », lien en haut de la colonne,
  ouvre le cadre canard pâle ; ouvert par un ✦ avant la première demande, il se
  pose juste au-dessus du bouton cliqué, le curseur dedans, avec « ✦ Proposer
  une idée ».
- **À droite, « Nous retenons… »** sur une page de cahier : la marge rouge de la
  copie, des lignes au pas du texte, le texte dans la voix du récit ; le champ
  prend la hauteur de son texte, cinq lignes au moins. Dessous, « ✦ Rédiger
  d'après les idées » et, s'il reste des idées retenues absentes du texte,
  « Reprendre les idées retenues » ; la proposition dans le cadre canard pâle
  des lots 3 et 4, « Texte proposé · modifiable », « Utiliser ce texte » et
  « Laisser ».
- **Grandes étapes :** sous « Nous retenons… », les parties, vignette 84 × 56,
  « Partie 1 », le titre, « 3 chapitres », chacune menant à « Parties et
  chapitres », son menu à trois points (Réglages, Supprimer) ; « Ajouter une
  partie » ouvre une ligne de titre.
- **Le pied :** « Étape suivante : Enjeu », seul bouton plein, avec
  « (facultative) » devant les deux dernières ; après « Le jeu », « Aller à
  Parties et chapitres ».
- **« Les choix » et « Le jeu »** reprennent les réglages de l'ancien carnet
  sous leur question en grand, sans leur en-tête ; les parties repliées de « Le
  jeu » prennent un chevron.
- **« Projeter » :** le fond du bureau, le titre du projet, la ligne des quatre
  étapes de l'histoire, « Quitter la projection » ; la même feuille, la question
  jusqu'à 2,6 rem, les lignes à 1,3 rem, « Nous retenons » à 1,45 rem ; ni
  orientation ni commande de ligne visible sans survol. Les questions et le haut
  des idées tiennent dans 1 366 × 768.

Corrigé après la critique : le champ d'orientation ouvert en haut de la colonne
quand on cliquait le ✦ des idées en bas ; l'orientation, consigne de l'adulte,
montrée à la classe en projection ; la question projetée qui repoussait les idées
sous le bord ; « Écarter » et × répétés sur chaque ligne (au survol désormais), et
l'icône d'« Écarter », lue comme « télécharger », remplacée par le mot ; le ✦ des
questions de l'IA resté visible aides éteintes ; « Rédiger » grisé sans raison
(il dit maintenant ce qui manque) ; les idées retenues qui ne nourrissaient pas
« Nous retenons » sans IA (« Reprendre les idées retenues », décidé par le porteur
le 18 octobre 2026) ; les
libellés du pied, différents d'une étape à l'autre ; le nom de l'étape absent en
390 px ; les parties repliées de « Le jeu » sans chevron ; « Ce que vous
décidez. » à côté de « Je retiens ». Laissé : « Laisser » et « Utiliser ce
texte », arrêtés à l'entretien ; le ✦ du bouton double sans mot, comme décidé (sa
bulle le nomme) ; la marque ✦ de provenance, décidée en F13-AC19 ; « Le jeu »
encore dense (ses réglages datent de l'étape 2) ; l'en-tête du projet haut en
390 px, commun à tous les onglets ; pas d'indicateur d'enregistrement pour les
listes, qui s'enregistrent à chaque ajout. Premier retour du porteur, le
18 octobre 2026 : la nouvelle mise en page est « beaucoup plus claire ».

**Lot 6 — parties, chapitres et résumés (F13.5).** Sans maquette (la maquette n'avait
qu'un bouton « Idées de parties » qui répondait par un message). Conçu avec impeccable
dans le système « Cahiers d'aventure », en reprenant les formes des lots 4 et 5,
critiqué en deux lectures séparées sur captures (`npm run captures -- etape8`, 872 à
889) : 28/40 (lecture informée) et 26/40 (lecture indépendante). Forme construite :

- **« Ajouter une partie │ ✦ » :** le bouton double du lot 5 ; dans l'en-tête de
  « Parties et chapitres », sa partie nommée est pleine (`double--primaire`), seul
  bouton plein de l'écran ; cerné dans Grandes étapes et dans le plan vide.
- **Le panneau « ✦ Idées de parties »,** panneau latéral des réglages, le même dans
  les deux vues : une ligne d'aide, « Orienter l'IA » (ouvert, le curseur dedans, avant
  la première demande ; « gardé avec Grandes étapes » ou « le même que pour les
  questions et les idées » à côté de « facultatif »), puis la liste à filets des idées
  de choix : la case, le titre de la partie en gras, « Premier chapitre » en
  étiquette grise, le titre du chapitre, le résumé en gris, tous champs soulignés
  d'un pointillé ; une partie cochée prend le filet canard de 2 px. « ✦ D'autres
  idées » sous la liste ; au pied, « Ajouter 2 parties », pleine largeur. En 390 px,
  le panneau prend l'écran, son pied visible.
- **Après l'ajout :** le panneau se referme, la première partie ajoutée vient sous la
  barre du haut, et le message dit « 2 parties ajoutées à la fin du plan :
  « Le marais des lucioles » et « Le village englouti ». » avec « Annuler ».
- **« Ajouter un chapitre │ ✦ »** (repris le 18 octobre 2026 sur l'idée du porteur, qui
  trouvait la bande à droite peu belle et l'orientation sous la partie mal placée) : la
  carte en pointillé porte à son pied une bande ✦ de 46 px, en canard pâle. Un clic sur
  la bande l'étend, en 0,3 s, à toute la carte, qu'elle recouvre : « Orienter l'IA ·
  facultatif » et une croix en haut, le champ (« Pour cette partie, par exemple… »), le
  curseur dedans ; le ✦ reste au pied et devient la pastille « ✦ Proposer un
  chapitre ». Tant que l'espace est ouvert, chaque clic ajoute un chapitre (la carte
  ouverte passe derrière lui, toujours ouverte) ; la croix ou Échap le referment en
  gardant l'orientation. Le chapitre ajouté est cerné comme une carte montrée ; le
  message dit « « Le gué des saules » est ajouté à la fin de « La forêt », avec un
  résumé. », avec « Voir le résumé » et « Annuler ». En 390 px, la carte ouverte
  grandit à 236 px au moins, le bouton en petit texte sur une ligne. Mouvement retiré
  si le système le demande. Pas de nouvelle critique, la forme reprenant celles déjà
  critiquées.
- **Le carrousel des chapitres proposés** (F13.5 révisé le 18 octobre 2026) : après
  « ✦ Proposer des chapitres », l'espace montre « ✦ Chapitre proposé » et la croix,
  puis une fiche blanche cernée de canard pâle : le titre en gras et le résumé en gris,
  champs soulignés d'un pointillé, qui passent à la ligne ; dessous, deux flèches
  rondes et « 2 / 6 » ; puis « ✦ D'autres idées » et « Orienter l'IA » en liens
  discrets ; au pied, « + Ajouter ce chapitre », pastille cernée de canard. La carte
  ouverte a une hauteur fixe (330 px au moins, la hauteur de la rangée sinon), pour
  que les flèches et le bouton restent à leur place d'une proposition à l'autre, sur sa
  demande (« on ne peut pas enchaîner ») : un long résumé défile dans son champ. Après l'ajout,
  le chapitre vient dans la grille, cerné, et la fiche passe au suivant ; le message
  dit « « La cabane du pêcheur » est ajouté à la fin de « La forêt ». » avec
  « Annuler ». Captures 879 à 882, 888 et 889.
- **« ✦ Proposer un résumé »** (« Proposer un autre résumé » quand il y en a un), sous
  le champ du résumé, dans les réglages du chapitre : le cadre canard pâle « Résumé
  proposé · modifiable », « Utiliser ce texte », « ✦ Un autre », « Laisser ».

Corrigé après la critique : le résumé du chapitre ajouté par l'IA, invisible
(« Voir le résumé » dans le message) ; deux champs « Orienter l'IA » au même texte
sans dire qu'ils sont liés ; la partie ajoutée qui passait sous la barre du haut et le
message ; « Proposer un autre résumé » au-dessus de la proposition qu'il remplace (un
seul bouton d'IA pendant la décision, « Un autre », dans la proposition) ; une
proposition identique au résumé en place (« L'IA n'a rien à changer à ce résumé. ») ;
« Premier chapitre » en canard, lu comme un lien ; l'orientation d'une partie, ouverte
sous la grille, loin de la bande cliquée (reprise du porteur, voir plus haut). Laissé :
« D'autres idées » sous la
liste, comme le porteur l'a voulu au lot 4 (une lecture le voulait au pied) ; le ✦
sans mot, nommé par sa bulle (décidé) ; l'ajout direct d'un chapitre, sans aperçu,
décidé en F13.5 ; le bouton éteint en canard pâle et le message au-dessus du voile,
communs à l'application ; les images par défaut des nouvelles parties, sans rapport
avec leur titre (visuels par défaut tirés au hasard, F10.1 ; les images créées
d'après le résumé viennent au lot 8).

**Lot 7 — personnages et objets de l'histoire (F10.2).** Sans maquette. Conçu avec
impeccable dans le système « Cahiers d'aventure », en reprenant les formes des lots 4 à 6,
critiqué en deux lectures séparées sur captures (`npm run captures -- etape8`, 890 à 907) :
27/40 (lecture informée) et 26/40 (lecture indépendante). Forme construite (captures 890 à
908 après correction) :

- **« Personnages de l'histoire »,** sous la page de cahier de « Nous retenons… », à
  droite, avec son compte : une fiche d'identité par personnage, comme les parties de
  Grandes étapes, le portrait en 2:3 (56 px) à gauche comme une photo collée, ou sa place
  en pointillé avec une silhouette sans visage ; le nom dans la voix du récit ; le tampon
  « héros », graphite, seul tampon qui n'est pas un état ; « aussi : le passeur » en petit
  gris ; la description sur deux lignes au plus ; une flèche à droite, qui s'avance au
  survol. Deux héros ou plus : « 2 héros : le lecteur choisit le sien au début du livre. »
  sous le titre. Dessous, « Ajouter un personnage │ ✦ » (bulle « Repérer les personnages
  d'après le texte retenu ») ; sans carte, une ligne : « Une carte par personnage
  important : son nom, ce qui le rend unique, son portrait pour les images. »
- **Personnages repérés :** le cadre canard pâle des propositions, « ✦ Personnages repérés ·
  cochez ceux à ajouter ; un clic sur un texte le retouche », la liste à filets des idées
  de choix : la case, le nom en Vollkorn gras, une case « Héros » à droite, les autres noms
  puis la description, champs soulignés d'un pointillé ; une ligne cochée prend le filet
  canard de 2 px ; « Ajouter 2 personnages » et « Laisser ».
- **Le panneau d'un personnage,** le panneau des réglages : le nom en titre et « Héros de
  l'histoire » ou « Personnage de l'histoire » ; « Nom » ; « Autres noms » (« Séparés par
  des virgules » en exemple) ; l'interrupteur « Héros », une ligne (« Le personnage que le
  lecteur suit. », ou avec d'autres héros « Le lecteur choisit son héros : dites ce que
  chacun sait faire. ») ; « Description » ; puis **« Pour les images »** : « Fiche
  visuelle » (« Reprise mot pour mot dans chaque image. »), « ✦ Préciser pour les
  images » et le cadre « Fiche proposée · modifiable » ; « Portrait de référence » : le
  portrait gardé (132 px) avec « Télécharger » et « Pour le donner à un autre outil
  d'images. », ou rien ; pendant la création, le cadre du portrait à venir en canard pâle,
  ses étincelles qui luisent, « L'IA dessine le portrait… Une demi-minute environ. » ; puis
  le cadre « ✦ Deux propositions · gardez celle qui convient », chaque image avec « Garder
  celle-ci », et « Laisser » ; « ✦ Créer son portrait » (« Créer un autre portrait »,
  « En créer d'autres »), éteint sans fiche, avec la raison à côté. Pour un héros quand le
  héros est absent des images : « Le héros n'est pas dessiné dans les images de scène
  (Réglages du projet). ». En bas du contenu, sous un filet, « Supprimer la carte », lien
  discret ; au pied, « Enregistré » et « Fermer ».
- **Un objet de l'histoire** (« Le jeu ») : la ligne porte la vignette de son image de
  référence (32 px) devant le nom, et « Modifier » ouvre le même panneau : nom (avec
  « Renommer ne modifie pas les textes déjà écrits. »), description, « Pour les images »
  (« Image de référence », carrée), « Supprimer de la liste ».
- **Réglages du projet :** « Style des images », une liste (« Illustration 2D lumineuse
  (celui de l'application) », les cinq autres techniques, « Autre, à décrire », qui ouvre
  un champ) et « Repris par toutes les images créées. Décrivez une technique, jamais le
  nom d'un artiste. » ; « Le héros dans les images », l'interrupteur « Héros absent des
  images » et sa ligne selon l'état.
- **`/personnage`,** dans la copie : la liste au curseur des objets, « Chercher un
  personnage », chaque nom en Vollkorn, les autres noms en retrait dessous, en gris.
- **En 390 px,** les cartes sous « Nous retenons », le panneau en plein écran, le portrait
  à 112 px.

Corrigé après la critique : la marque « héros » des personnages repérés, un tampon qui
s'allumait d'un clic et se distinguait mal éteint (une case « Héros ») ; le texte
d'exemple des autres noms, qui reprenait ceux de Maël et se lisait comme une donnée sur
la carte de Mina ; un portrait payé avant toute fiche visuelle (bouton éteint et sa
raison) ; le panneau trop bavard (trois lignes d'aide raccourcies ou retirées) ;
« Supprimer la carte » collé à « Fermer » (au bas du contenu) ; « La fiche visuelle est
remplacée » quand elle était vide (« remplie ») ; les objets ouverts par deux liens sur
place, l'un pour le nom, l'autre pour les images (un seul panneau, comme un personnage) ;
les autres noms de `/personnage` au même rang que les noms (en retrait) ; rien qui
disait que la carte s'ouvre (la flèche) ; le portrait d'un héros absent des images, sans
mot (la ligne de rappel) ; « prompts » dans les réglages ; le champ de la fiche, étroit
dans le panneau. Laissé : la partie ✦ du bouton double sans mot, décidé (sa bulle le
nomme) ; « Laisser », arrêté à l'entretien ; la proposition sous le champ, forme des lots
3 et 5 ; le message en haut de l'écran, commun à l'application ; « Héros absent des
images », nom du réglage dans F10.2 (une lecture préférait « Montrer le héros ») ; le
personnage décoché, qui disparaît sans trace (un nouveau repérage le repropose) ; les
surnoms sans vignette dans `/personnage`.

**Reprise du lot 7 — un onglet par héros (18 octobre 2026, F10.2).** Décidée par le porteur
après son essai, conçue dans le système « Cahiers d'aventure » et critiquée en deux lectures
séparées sur captures (890 à 904 de la série refaite) : 27/40 (informée) et 27/40
(indépendante), corrigé aussitôt. Forme construite :

- **La rangée d'onglets,** sous la ligne d'étapes et au-dessus de la question, soulignée
  comme les onglets du projet : chaque héros avec la vignette ronde de son portrait (la
  silhouette en pointillé sans portrait) et son nom ; « + Un autre héros », pastille en
  pointillé, discrète, qui demande le nom sur place ; un filet, puis « Autres personnages »
  et son compte. Avec deux héros ou plus, « 2 héros : le lecteur choisit le sien au début du
  livre. » sous la rangée (pas en projection). Sans carte, un seul onglet, « Le héros ». En
  390 px, la rangée passe à la ligne.
- **L'onglet d'un héros :** l'écran d'une étape du lot 5, la question qui le nomme (« Qui
  est Lou, et qu'est-ce qui rend ce héros unique ? »), ses questions et ses idées ; à droite,
  en tête de colonne, la carte du héros en une ligne (portrait, nom, tampon « héros », « Fiche
  visuelle écrite · portrait gardé », flèche), puis la page de cahier « Nous retenons ». Sans
  carte, « Donner un nom au héros ». Le panneau d'un héros n'a plus de description.
- **« Autres personnages » :** la question « Qui d'autre croise-t-on dans notre histoire ? »,
  puis la liste des cartes simples et « Ajouter un personnage │ ✦ » (repérage), sur une
  colonne.

Corrigé après la critique : « Autres personnages » caché hors de l'écran en 390 px (la
rangée défilait sans le montrer) ; la carte du héros sous la ligne de flottaison (en tête de
colonne) ; l'interrupteur « Héros » qui changeait un personnage d'onglet sans le dire (sa
ligne le dit, et « Supprimer le héros et son onglet ») ; la rangée sans unité (une seule
police, « + Un autre héros » en commande discrète) ; les lignes de gestion montrées en
projection ; « croise-t-on » coupé au trait d'union. Laissé : les relances au masculin pour
une héroïne (« Quel âge a-t-il ? »), textes du guidage que le porteur reprend à l'essai ; la
case « Héros » du repérage (un héros repéré prend son onglet) ; `/personnage` qui ne
distingue pas les héros ; « Laisser », « Héros absent des images » et la place du message,
arrêtés.

Retouches du porteur, le même jour, après son essai (le détail dans le plan) : la question
d'un onglet sur une ligne (« Qui est José ? ») et les relances au prénom ; « À quoi ressemble
José ? » avec un ✦ rond à droite, à la place de « Fiche visuelle », de sa ligne d'aide et du
bouton « Préciser pour les images » ; « Son portrait » : la place du portrait, 132 px, et le
bouton à sa droite, avec « Télécharger » dessous ; la poubelle ronde, gris clair, brique au
survol, à droite de la carte du héros ; la bulle « i » à la place de la ligne « 3 héros… » ;
la rangée d'onglets serrée contre la question ; « Projeter » en plein écran ; la carte du héros
qui s'ouvre aussi en projection. Pas de nouvelle critique : les formes sont celles déjà
critiquées, allégées à sa demande. Seconde série, le même jour : la poubelle du héros,
ronde et grise, à droite de la question ; en projection, la page blanche descend jusqu'au bas
de l'écran (le pied « Étape suivante » en bas), et « Plein écran » apparaît à côté de
« Quitter la projection » quand l'écran n'y est pas ; un portrait ou une proposition se
voient en grand d'un clic (voile sombre, image jusqu'à 900 px, croix, Échap) ; la bulle
« i » des héros est retirée ; « Pour l'IA, notre façon d'écrire », champ d'une ligne en tête
des réglages d'images du projet, quand les aides sont proposées.

**Lot 8 — images créées (18 octobre 2026, F10.1, F10.2, F11.4).** Sans maquette. Conçu dans le
système « Cahiers d'aventure », avec les formes des lots 3 à 7 (pastille ✦, cadre canard pâle des
propositions, « Garder celle-ci », « Laisser »), critiqué en deux lectures séparées sur captures
(`npm run captures -- etape8`, 910 à 932) : 25/40 (informée) et 25/40 (indépendante). Forme
construite :

- **« Choisir une image »** (projet, partie, chapitre) : sous « Importer une image », « ✦ Créer une
  image d'après le résumé », pastille ✦, éteinte avec sa raison sans résumé ; pendant la création,
  un cadre 3:2 canard pâle aux étincelles qui luisent et « L'IA dessine un lieu d'après le
  résumé… Une demi-minute environ. » ; puis « Deux propositions · gardez celle qui convient »,
  chaque image avec « Garder celle-ci », et « Laisser » ; le bouton devient « En créer d'autres ».
- **« Image » dans la copie :** « Importer une image », puis, sous un filet, « ✦ Créer une image »
  et « D'après la scène, avec les portraits des personnages. » ; aides éteintes, le lien discret
  « Préparer le prompt d'une image ».
- **« Créer une image »,** dans le panneau à droite du texte : « Importer ou choisir une image »
  pour revenir ; « Ce que montre l'image », un seul champ (l'idée, puis la description proposée,
  sur fond canard pâle, « ✦ proposée · modifiable », et « Revenir à l'idée de départ ») ;
  « Cadrage », quatre cadres dessinés à leurs proportions, le choisi cerné de canard, la qualité
  dessous (« Haute qualité (automatique) : environ quatre fois plus chère. ») ; « Dans l'image »,
  des étiquettes rondes (vignette du portrait ou silhouette, nom, « héros », croix), le « + » en
  pointillé, en mots sans badge (« + Personnage ou objet »), et la ligne du héros absent qui le
  nomme ; « ✦ Proposer la description » ; au pied, « ✦ Créer l'image », seul bouton plein, et
  « Copier le prompt » en lien, éteints avec leur raison ; l'attente au cadrage choisi (« Une
  minute environ » en haute qualité) et les propositions viennent sous les yeux. L'image gardée se
  pose et ses réglages s'ouvrent à la place.
- **Côté élève :** « Mon idée d'image », fiche repliée sous la consigne (« écrite » quand elle
  l'est), une ligne qui dit quoi décrire, le champ, « Enregistrée. » ; sans champ quand la scène
  ne s'écrit plus.
- **Image créée à l'ajout :** une pastille ronde canard pâle aux étincelles en haut à droite de
  l'image de la carte, tant que l'image se crée ; « ✦ Image créée à l'ajout · Régler » sous les
  liens de la carte « Ajouter un chapitre » ouverte et au pied du panneau des idées de parties ;
  dans « Mon compte », l'interrupteur sous la qualité des images et sa ligne.
- **Couverture :** « ✦ Le prompt de l'image de face », repliable sous les trois choses à préparer,
  le même champ unique, « ✦ Proposer la description », « Copier le prompt » et « Au format A5,
  sans texte : l'imprimeur ajoute le titre. ».

Corrigé après la critique : deux champs presque identiques (l'idée et la description), fondus en
un seul ; les propositions et l'attente arrivées sous le bord du panneau (elles viennent sous les
yeux) ; la ligne « Le héros n'est pas dessiné » à côté du badge d'un autre personnage, lue comme une
contradiction (elle nomme le héros, et n'apparaît que s'il y en a un) ; « Créer une image » au-dessus
d'« Importer », à l'inverse de « Choisir une image » (le même ordre partout) ; « Ce que montre
l'image » qui désignait aussi le texte lu à voix haute d'une image posée (« Lu à voix haute »,
prérempli de l'idée) ; « Régler » qui ouvrait « Mon compte » derrière le panneau des parties ; le
signe d'attente caché sous l'étiquette du chapitre (en haut à droite) ; le « + » seul sans badge ;
« Facultatif » dans le champ alors que la création demande une description. Laissé : « Laisser »,
« prompt » et « Copier le prompt », mots arrêtés ; aucun coût en euros à l'écran, les plafonds se
comptant en demandes (F13) ; un message à l'arrivée de l'image d'office, jugé inutile (l'image
remplace le visuel) ; le résumé coupé de la carte « Ajouter un chapitre », forme du lot 6 ; l'exemple
de légende « dessiné par Chloé » ; les états d'échec, communs aux aides (messages du lot 1).

#### Lot 9 : captures relues, et ce qui reste perfectible (19 octobre 2026)

Les dix séries de captures de l'étape (801 à 960, `npm run captures -- etape8`) sont relues à
1366 et à 390 px : ni erreur, ni image cassée, ni texte anglais. Le lot 9 ajoute les écrans
sans les aides (Préparation, plan, scène, en 390 aussi), d'où tout signe de l'IA a disparu, et
les deux phrases d'une aide qui ne peut pas répondre, dans le message du haut :
« L'aide n'a pas répondu. Le texte n'a pas changé. » (panne) et « Les aides IA ne sont pas
installées sur ce site. Tout le reste fonctionne. » (clés absentes).

Relevé sur les captures, puis repris le 19 octobre à sa demande (« ok ») :
- en 390 px, le titre de la scène en taille `--t-l`, fini par des points de suspension hors saisie ;
- en 390 px, les onglets de la copie et leur « i » sur une ligne, sans retour ; « Corriger · Degré »
  et « Idées de choix » ensemble sur la ligne suivante, plus serrés ;
- la colonne de droite suit la place restante dans la fenêtre : le pied « Ajouter » du panneau
  « Idées de choix » reste en vue dès l'ouverture, sans faire défiler la page ;
- sur écran large, le message (« … Annuler ») se lit en bas, centré ; au téléphone, il reste en haut,
  le bas portant le pied de la copie.

Laissé : en 390 px, l'en-tête du projet serré à côté de « Réglages » (antérieur à l'étape 8).

Portrait d'un personnage, image d'un objet (19 octobre, demandé par le porteur) : pendant la
création, « L'IA dessine… Vous pouvez continuer : le portrait se posera de lui-même. » ; à
l'arrivée, le portrait prend sa place sur la carte, le message « Portrait de « Lou » posé. » avec
« Annuler » ; la seconde image, sous « Une autre proposition », porte « Mettre celle-ci à la place »
et « Laisser ».

### Étape 7 construite (16 octobre 2026)

Ce que l'étape 7 du [plan](plan.md#étape-7--partager-et-lire-en-ligne)
construit, lot par lot, et ses écarts avec la maquette (« Partage et lecteur
en ligne », plus bas). Les règles restent en F12.1, F12.3 et F04.2.

**Lot 1 — volet « Partager ».** Repris de la maquette (captures 36 à 42,
53, 54, 117), allégé selon les écrans arrêtés : la bascule « Imprimer ·
Partager » en tête de l'étape, comme les volets de « Mettre en page » ;
« Version partagée » et son « i » ; l'état en une phrase dans la pastille des
états du PDF (vert à jour, ambre changé, brique refusé, sans fond quand rien
n'est partagé) ; « Qui peut lire » en carte, deux lignes avec leur signe,
leur phrase et leur interrupteur « Activé » ou « Désactivé » ; le lien en
champ à chasse fixe, « Copier le lien », « Ouvrir », une phrase sur ce qu'il
a de transmissible, « Changer de lien… » en lien discret ; le rappel encadré
d'ambre sous la ligne qu'on ouvre ; la coupure confirmée sur place, sur papier
grisé, le bouton en brique ; « Noms affichés » en carte repliée, « Comme dans
le livre. Modifier ». Écarts : pas de feuille latérale, pas de carte « Ce que
voit le lecteur », pas de « Retirer le partage… » à part, pas de seconde liste
de prénoms (décisions de l'entretien) ; « Ancien lien désactivé · Voir ce
qu'il affiche » devient le message « Nouveau lien : l'ancien affiche « Ce
livre n'est plus partagé ». ». En 390 px, les signes des canaux disparaissent
et l'interrupteur reste à droite de la phrase. Précisions à confirmer dans le
[plan](plan.md#étape-7--partager-et-lire-en-ligne), lot 1.

**Lot 2 — lecteur en ligne.** Repris de la maquette (captures 43 à 51, 55,
57, 59, 60, 94 à 100) : la page blanche à toute la largeur, Vollkorn, la
barre fine (titre, « Comment lire », « Ma feuille », « Parcours » et son
compteur), le grand titre, le sous-titre en italique, l'ornement au losange,
la ligne et l'année ; le numéro du passage entre deux filets, la partie en
petites capitales au-dessus ; les choix du livre ; l'énigme ; la marque de
fin et « Recommencer » ; la feuille dans la marge droite sur grand écran, en
panneau bas sur téléphone avec la barre « Ma feuille » et son résumé. Écarts :
la feuille fermée au départ (décidé le 16 octobre) ; en récit classique, le
filet au losange et les titres de chapitre du livre au lieu des trois points ;
l'illustration de la page de titre entre le sous-titre et l'ornement, comme
dans le livre ; la page des auteurs du début sous la page de titre ; sur
téléphone, les outils de la barre en icônes seules ; la prévisualisation sur
la page même du lecteur, sous un bandeau canard pâle. Sans maquette, à
critiquer au lot 3 : la page « momentanément indisponible », mise comme la
page neutre (une phrase en Vollkorn, une ligne d'aide), et la phrase ambre
« Le livre a été mis à jour : la lecture reprend au début. ».

**Lot 3 — « Lire », côté élève.** Écran sans maquette d'ensemble, conçu avec
impeccable dans le système de l'espace élève, d'après la capture 52
« Lectures » : le titre « Lire » et son livre ; « Notre histoire en cours » en
rangée basse (vignette de l'image du projet, titre, une phrase, « Lire à
l'essai » en bouton ordinaire), ou, hors des horaires, une ligne ambre avec
l'horloge ; « Livres à lire » et son « i » ; le livre de la classe en grande
carte, couverture en objet-livre (page de titre sur papier crème, image,
titre en Vollkorn, ornement au losange, deux feuilles qui dépassent
derrière), pastille « Écrit par ta classe », seul bouton plein de la page ;
les autres livres en cartes égales, la ligne de leur page de titre en
italique. Captures 701 à 713 (`npm run captures -- etape7`).
Critique en deux lectures séparées au premier dessin : 28/40 (informée) et
26/40 (indépendante). Corrigé aussitôt, sans nouvelle mesure :
- **boutons :** un seul bouton plein, « Lire à l'essai » devenu ordinaire ;
- **histoire en cours :** passée de la grande bande à une rangée basse, pour laisser la vedette au livre de la classe ;
- **mots :** « Ta lecture est retenue… » écartée, « retenue » sonnant comme une punition pour un enfant ; la phrase, devenue « Ta place est gardée… », est ensuite retirée sur la remarque du porteur (16 octobre 2026), qui ne la comprenait pas : « Continuer au passage n » montre seul que la lecture est gardée ;
- **hors des horaires :** « La lecture à l'essai rouvre demain, 8 h 30, avec le travail. » au lieu d'une phrase elliptique ;
- **cartes :** un livre seul sur toute la largeur plutôt qu'une demi-carte ;
- **ligne de la page de titre :** sur sa propre ligne, et non ajoutée au décompte, où « Mme Laurent » paraissait ambigu ;
- **reprise perdue :** la phrase au-dessus des boutons, lue avant le clic ;
- **pages neutre et indisponible :** l'ornement au losange, et pour la page indisponible un bouton « Réessayer dans quelques minutes » sans vouvoiement ;
- **signes :** le point d'interrogation sur « Comment lire » et « Règles du jeu », le « i » restant aux bulles.

Laissé en l'état :
- « Lire à l'essai » et « passages », mots arrêtés depuis l'étape 5 et le livre ;
- l'absence du nom du produit sur la page neutre, qui ne dit rien du livre ;
- « Comment lire ce livre », présent à la fois dans la barre et sous les boutons, comme dans la maquette ;
- les outils de la barre en icônes seules sur téléphone.

### Étape 7 : écrans arrêtés avant de construire (16 octobre 2026)

Recommandations acceptées par le porteur à l'entretien de l'étape 7 ; elles
prévalent sur [Partage et lecteur en ligne](#partage-et-lecteur-en-ligne)
pour les points qu'elles touchent. Les règles sont en
[F12.1](specifications.md#f121--partager-une-version-du-récit),
[F12.3](specifications.md#f123--lecture-des-anciens-livres-par-les-autres-classes)
et [F04.2](specifications.md#f042--objets-de-lhistoire).

- **Élève, une seule entrée « Lire » :** elle remplace « Lire à l'essai » dans
  la barre, à côté de « Mon travail ». La page a deux parties : en haut,
  « Notre histoire en cours », la lecture d'essai, fermée hors des horaires ;
  dessous, « Livres à lire », les versions partagées aux classes, ouvertes à
  toute heure (F06-AC31), le livre de la classe en grand avec « Écrit par ta
  classe ». Aucun « ta maîtresse » : le nom affiché de l'enseignant. Écran
  sans maquette pour sa forme d'ensemble : conçu avec impeccable, critiqué
  en deux lectures.
- **Volet « Partager » allégé :** le rappel à cocher s'ouvre sur place, comme
  celui du PDF définitif de l'étape 6, sans feuille latérale ; couper le
  dernier interrupteur retire le partage, après une confirmation sur place
  qui dit ce que le lien affichera, sans bouton « Retirer » à part ; une
  seule commande pour voir le livre, « Prévisualiser » avant le partage,
  « Ouvrir » sur le lien ensuite ; la carte « Ce que voit le lecteur » et
  « Lire la version partagée » sont retirées. Noms repliés en « Comme dans
  le livre · Modifier » ; ouverts : la ligne de classe (interrupteur et
  texte propre au partage), la page des auteurs (interrupteur seul, F12.1
  révisé). L'état du partage ne se lit que dans l'étape « Imprimer et
  partager » et sa marque ; le bandeau « Livre intérieur » de la maquette est
  périmé.
- **Lecteur en ligne :** la feuille d'aventure est fermée au départ, ouverte
  par « Ma feuille » ou par une action de jeu (décidé le 16 octobre 2026),
  et non posée en colonne ; en récit classique, le filet au losange entre les
  scènes (depuis le 25 novembre 2026, seulement si le réglage « Séparer les
  scènes par un filet » est allumé, F11-AC119) et les titres de chapitre numérotés comme dans le livre, sans titre
  de scène, « Sommaire » listant les chapitres ; le parcours nomme chaque
  passage lu par son numéro et ses premiers mots ; la page de titre propose
  « Commencer la lecture », ou « Continuer au passage n » et « Recommencer au
  début », avec une ligne disant où la lecture est retenue. Le texte
  « Comment lire ce livre » propre à l'écran est écrit à la construction et
  montré au porteur.
- **Sans maquette, à concevoir avec impeccable :** la page « momentanément
  indisponible » (base en sommeil), la phrase de reprise après une mise à
  jour, l'entrée « Lire » de l'élève.

### Étape 6 construite (15 octobre 2026)

Ce que l'étape 6 du [plan](plan.md#étape-6--composer-et-imprimer-le-livre)
construit, lot par lot, et ses écarts avec la maquette (« Destination Livre et
lecture d'essai », plus bas). Les règles restent en F10, F11 et F12.1.

**Lot 1 — composition et PDF de travail.** Sur l'écran provisoire de
« Relire » (l'aperçu et les quatre tâches arrivent au lot 2), une partie « PDF
de travail » : une phrase (« Pour relire sur papier, avec les références des
scènes et les points à corriger. »), le bouton « Créer le PDF de travail »,
qui devient « Création du PDF… » le temps du calcul, avec une ligne d'état ; le
fichier se télécharge dès qu'il est prêt, et « Télécharger celui du
15 octobre, 17 h 27 » le propose de nouveau. Écart avec la maquette, dit au
porteur au début du lot : sa feuille latérale (contenu décrit, deux
miniatures, instantané daté) est réduite à cette phrase et au bouton. Le
livre imprimé reprend la page A5 de la maquette — Vollkorn, numéro centré,
choix en italique derrière un tiret, action encadrée avec son signe, « Fin »
entre deux filets — et ses marques de travail en Atkinson, dans les couleurs
des trois gravités ; précisions à confirmer dans le
[plan](plan.md#étape-6--composer-et-imprimer-le-livre), lot 1.

**Lot 2 — aperçu, scène à côté, « Relire ».** Repris de la maquette
(captures 103, 106, 122, 131, 143, 146, 153) : la colonne de la fiche à
gauche de l'aperçu, ses quatre tâches toujours à leur place, la tâche en
cours dessous ; « 1 scène à finir » et « Voir dans le Suivi » ; « J'ai relu
le livre » au bout de « Lire et corriger », sous le PDF de travail ; l'aperçu
en page agrandie, le passage ouvert entouré de canard ; la scène ouverte à la
place de la fiche, l'éditeur complet, « Annuler » et « Tout annuler » au pied ;
« Revenir au n° 1 » après un renvoi suivi ; le Suivi filtré, son bandeau en
canard pâle, « Retour au Livre » et « Tout afficher ».

- **Écarts, retenus à l'entretien ou dits au début du lot :** page agrandie
  par défaut ; plus de bandeau « Aperçu à jour » — l'état tient dans la
  ligne « 13 passages · 3 pages · état du 15 octobre, 18 h 05 », et « Mise à
  jour… » pendant un recalcul, les pages précédentes restant lisibles,
  estompées ; l'image se glisse dans la scène ouverte ; sous 1 100 points,
  deux onglets « Scène S014 » et « Dans le livre ».
- **Pris en construisant :** le titre de la scène à côté se lit sans se
  changer (il se change dans sa page) ; le parcours des problèmes est un
  compteur « Problèmes 1 / 8 » à flèches, en tête de la barre de l'aperçu,
  qui ouvre la scène avec la carte du point au-dessus de la copie ; le
  numéro de page « p. 12 » en petit sous chaque page de l'aperçu ; l'aide de
  « Relire » à l'ouverture de l'étape, comme celle de « Vérifier les
  chemins », avec quatre questions.

**Lot 3 — « Mettre en page », volet « Réglages ».** Sans maquette pour le
panneau des pages de présentation ; le reste reprend « Texte et pages » de la
maquette avec les formes arrêtées à l'entretien. Un cadre « Texte et pages »
(police et alignement en cartes avec une phrase d'exemple, taille, bas de
page, titres et nouvelles pages, marges en une ligne), puis « Pages de début
et de fin » : une ligne par page, son schéma ou son image, ce qu'elle porte,
« Dans le livre » et « Modifier ». La colonne de droite est réservée : le
livre en petit (double page du début du récit, nombre de pages, « Voir
l'aperçu »), ou le panneau de la page ouverte, qui commence par sa petite
double page, puis sa forme (« Modèle » ou « Image pleine page ») et ses
champs ; l'état « Enregistré » est dessous.

- **Critique en deux lectures** (captures 601 à 609, Playwright contre le
  serveur local) : 27/40 en lecture informée, 23/40 en lecture
  indépendante. Corrigé aussitôt, sans nouvelle mesure : la petite double
  page et le schéma des marges, arrêtés à l'entretien et absents ; la
  colonne réservée, pour que l'ouverture d'un panneau ne resserre plus la
  page ; les champs de marge qui se chevauchaient ; un refus de marge en une
  ligne, la raison passant dans le « i » ; les valeurs des marges nommées ;
  les « Modifier » alignés ; une page hors du livre lisible, « Modifier »
  actif ; la page des auteurs vide signalée ; le « i » du titre ; deux
  phrases reprises (« Comment lire », feuille en image) ; les espaces
  insécables du texte proposé.
- **Laissés en l'état** : sur téléphone, le ruban d'étapes ne montre que
  des numéros (écran de l'étape 5, à reprendre avec le reste du Livre) ;
  l'aperçu entier reste dans son volet, comme arrêté ; l'image d'une
  feuille en paysage n'est pas recadrée ; le chiffre zéro barré est celui
  d'Atkinson, la police de l'outil.

**Lot 4 — « Mettre en page », volet « Aperçu ».** Repris de la maquette
(captures 111, 126, 140, 152) : au-dessus de l'aperçu, « Cliquez sur un passage
pour régler sa place dans le livre. » ; dans sa barre, « Pages peu remplies »
avec son compteur (« 1 / 3 · page 16 »), ses flèches et un « i » ; la page
visée entourée de canard, son blanc hachuré et « 47 mm de blanc » ; sous la
barre, la dernière action et « Annuler », sur fond canard pâle ; au bout de la
barre des volets, « La mise en page me convient » en bouton principal, sa
suite derrière un « i », puis « Mise en page terminée », « Reprendre » et
« Imprimer et partager ». Dans « Réglages », « Ordre des passages » : la
phrase du mélange, une ligne par partie avec ses numéros, et entre deux
parties l'interrupteur « Mélanger les parties 1 et 2 » ; deux parties réunies
dans un cadre canard, « n° 1 à 6, mélangés ensemble ».

- **Écarts, dits au début du lot :** la fiche « Ce passage dans le livre »
  tient en une ligne au-dessus de la scène ouverte, au lieu d'une fiche
  repliable : numéro et page, « Monter », « Descendre », « Placer après le
  n° » et son champ, les numéros possibles derrière un « i », l'interrupteur
  « Commencer sur une nouvelle page » ; la confirmation est raccourcie
  (« Passé du n° 6 au n° 5 · les renvois suivent. »). « Moins de blanc »
  (« Réordonner les passages ») et les passages suggérés viennent au lot 6.
- **Pris en construisant :** sur téléphone, la barre des volets ne garde en
  haut de l'écran que les deux onglets, comme la maquette le prévoyait ; la
  barre de l'aperçu se range sous elle à cette étape.

**Lot 5 — « Imprimer et partager », volet « Imprimer ».** Repris de la
maquette (captures 26, 125, 249) : à gauche « PDF définitif » et son « i »,
l'état du livre dans un bandeau (vert : prêt ou fait ; ambre : le livre a
changé), le bouton principal, « Et maintenant ? », puis « PDF définitifs
conservés » ; à droite, « La couverture, chez l'imprimeur » et ses trois
choses à préparer, sans « Idée d'illustration de couverture » (étape 8).
Sous 900 points, une seule colonne, la couverture en dernier. Captures 621 à
625.

- **Écarts, dits au début du lot :** le refus ne s'ouvre plus dans une
  feuille latérale : il tient dans l'étape, une ligne par étape avec son
  lien, et « Créer un PDF de travail à la place » ; aucun bouton du PDF
  définitif tant qu'il n'est pas possible. « Télécharger » n'est plus en haut
  et dans la liste : le dernier PDF à jour porte le bouton principal dans la
  liste. Pas de volet « Partager » ni de troisième ligne « Partagez le
  livre » avant l'étape 7.
- **Pris en construisant :** les avertissements rappelés dans un encadré
  ambre, sur place, avant la création ; la suppression confirmée sur la
  ligne même (« Le supprimer ? Il ne se retrouvera pas. »).

**Lot 6 — ordre des passages.** Repris de la maquette (captures 111, 129,
148) : « Moins de blanc », sa phrase, l'encadré ambre « Les numéros changent,
les renvois suivent. », « Réordonner les passages » en bouton principal et
« Garder cet ordre » ; fait, « Passages réordonnés : environ 46 mm de blanc
en moins. », « Réordonner à nouveau » et « Annuler ». Le doute : un triangle
ambre sur l'onglet « Réglages » et sur l'étape, « Le livre a changé. » dans
la section, et à la place de la déclaration « Ordre des passages à
confirmer », qui mène à la section, à côté du bouton inactif. Sur une page
peu remplie visée, dans la barre de l'aperçu, qui reste en haut de l'écran :
« Page 16 · 47 mm de blanc · 3 passages peuvent le combler », puis une
ligne par passage. Captures 641 à 644.

- **Écarts, dits au début du lot :** les deux blocs de la section l'un sous
  l'autre ; les passages suggérés en lignes simples, sans page miniature.
- **Pris en construisant :** l'avertissement avant de réordonner de nouveau
  s'ouvre sur place (« Vos déplacements de passages seront abandonnés ; les
  réglages et les images sont gardés. », « Réordonner quand même »,
  « Annuler ») ; « Aucun autre ordre ne laisse moins de blanc » se dit en
  gris, sans couleur d'erreur.

**Horloge, 16 octobre 2026.** Remarque du porteur sur le sablier des étapes du
Livre (« pas trop de sens ») : l'application l'avait repris de F11.6, que la
passe de cohérence du 6 octobre n'avait pas accordé. Les marques d'attente de
l'écriture du Livre et le « pas encore de suite » de la lecture prennent
l'horloge ; le sablier ne dit plus que « À valider » (« Mes projets », copie
de l'élève, tampon).

**Retouches après le lot 7.** Une image pleine page en tête de passage :
le numéro en haut de la page, l'image centrée dessous (capture 651). Avec
les dés, plus de marque « p. 12 » sur les pages du PDF de travail et de
l'aperçu ; l'aperçu garde le « p. 12 » qu'il écrit sous chaque page, hors
d'elle. L'en-tête courant (« 3 – 4 », ou les titres en récit classique), jugé
trop présent par le porteur, devient un repère : 7,6 points, gris ; il reste
imprimé (F11.5), le porteur retenant cette forme plutôt qu'une option ou son
retrait.

### Étape 6 : écrans arrêtés avant de construire (15 octobre 2026)

Recommandations faites au porteur à l'entretien de l'étape 6 sur les écrans
du Livre de la maquette (« Destination Livre et lecture d'essai », plus
bas), acceptées avec l'entretien le même jour. Elles corrigent la forme ;
les règles restent en F10, F11 et F12.1.

- **Image dans la scène ouverte à côté de l'aperçu :** elle se glisse comme
  les autres blocs de la copie, sans « Monter d'un bloc » ni « Descendre
  d'un bloc » ; c'est la règle de la page de scène depuis le 10 octobre.
- **Lecture de l'aperçu :** « Page agrandie » par défaut à « Relire » et à
  « Vérifier les chemins », où l'on lit le livre ; « Double page » par
  défaut à « Mettre en page », où les vis-à-vis comptent ; le choix est
  gardé sur le poste.
- **Police :** chaque carte montre une phrase écrite dans sa police, comme
  les cartes d'alignement, son nom en petit.
- **Marges :** une ligne « Marges · 16 · 20 · 15 · 20 mm · Modifier », qui
  déplie les quatre champs et le schéma de double page.
- **Page de présentation modifiée :** dans le panneau à droite, comme les
  réglages d'un bloc, la petite double page suivant la saisie ; pas de
  fenêtre par-dessus. Révisé le 25 octobre 2026 à sa demande pour les pages
  qui portent un texte à écrire, « Comment lire ce livre » et la page de fin :
  le panneau, étroit et qui défilait dans sa colonne, ne se prêtait pas à
  l'écriture. « Modifier » les ouvre dans une grande fenêtre (modale, « Fermer »
  ou Échap, jamais un clic à côté) : à gauche la forme de la page, l'éditeur à
  bonne largeur, « Expliquer les énigmes » et le champ « Règles du jeu », le
  même que dans la Préparation, qui s'allonge avec le texte ; à droite la
  double page, qui reste en vue pendant que la fenêtre défile. Sur téléphone,
  plein écran, une colonne. Les pages de champs courts gardent le panneau.
- **Étape d'arrivée :** « Nouveau PDF définitif » seulement si le livre a
  changé depuis le dernier ; la liste des PDF conservés comprend le
  dernier, sans doublon au-dessus ; l'encadré de la couverture garde les
  trois choses à préparer, sans « Idée d'illustration de couverture »
  (F10.2, étape 8) ; le volet « Partager » n'apparaît qu'à l'étape 7.
- **Autour de l'aperçu :** plus de bandeau « Aperçu à jour, calculé à… » ;
  l'heure reste dans la ligne discrète « 39 passages · 23 pages · état de
  16 h 40 », et « Mise à jour… » ne s'affiche que pendant un recalcul. Dans
  « Ce passage dans le livre », la phrase d'explication passe derrière un
  « i ».

### Étape 5 construite (14 octobre 2026)

Ce que l'étape 5 du [plan](plan.md#étape-5--lire-le-récit-à-lessai-et-contrôler-les-chemins)
a construit, lot par lot, et ses écarts avec la maquette (« Destination Livre
et lecture d'essai », plus bas). Les règles restent en F09.1, F09.2 et F11.6.

**Lot 2 — destination Livre et « Vérifier les chemins ».** Repris de la
maquette (captures 123, 137, 138) : la ligne d'étapes, ses pastilles reliées
par le pointillé, ses marques (triangle ambre, horloge grise, coche, cadenas
et pastille en pointillé) ; l'aide à l'ouverture, avec son rang « Étape 2 » ;
la fiche à filet canard, ses quatre tâches toujours à leur place, la tâche en
cours seule dessous, « Continuer », puis « Étape suivante » avec cadenas ;
les points en cartes ; « 2 acceptés · Revoir » ; le rappel « à savoir »
replié au pied ; la ligne au sablier des scènes à finir.

- **Écarts, dits au porteur avant de construire :**
  - « Relire », que l'étape 6 construira avec l'aperçu, n'est pas fermée
    d'un cadenas, qui voudrait dire « fermée par la règle » : elle garde sa
    marque calculée (horloge en septembre) et s'ouvre sur une ligne, « Cette
    étape arrive avec l'aperçu du livre. », le nombre de scènes à finir avec
    « Voir dans le Suivi », et ses erreurs graves.
  - La phrase d'un point nomme le choix : « « Suivre le héron » ne mène
    nulle part. » ; trois choix d'une scène faisaient trois cartes pareilles.
  - Les gestes d'une carte tiennent sur une ligne : l'action propre en petit
    bouton (« C'est voulu », « Marquer comme fin »), puis « Ouvrir la scène »
    et « Voir dans les chemins » en liens.
  - Sans aperçu, la fiche est centrée à largeur de lecture (680 points) ;
    elle passera en colonne à l'étape 6.
- **Pris en construisant :** un passage inaccessible porte sous sa phrase
  « Et 32 scènes qui n'ont pas d'autre accès. » (F09-AC24), une boucle
  sans fin « Elle et 2 autres scènes se renvoient l'une à l'autre. » ; le
  départ manquant mène à « Parties et chapitres » par « Choisir le
  départ » ; une étape fermée dit quand elle s'ouvre et ce qui reste dans
  chaque temps, avec un lien ; une aide rouverte par « Aide » se ferme par
  « Fermer l'aide » ; sous 980 points, seule l'étape en cours garde son
  nom, et sur téléphone les pastilles seules, le titre de la fiche disant
  l'étape. La page d'une scène ou d'un chapitre ouverte depuis un point
  porte « Retour au Livre ».
- **Livre d'essai :** « Le phare aux énigmes », projet personnel de quinze
  scènes où figure chaque cas des contrôles, se charge dans la base locale
  par `npm run livre:essai` ([app/README.md](../app/README.md)).

**Lot 3 — lecture d'essai de l'adulte.** Reprise de la maquette (captures
31, 46, 94, 253) selon les reprises du 14 octobre : la page blanche du livre
en Vollkorn, son numéro entre deux filets, sur le fond à la teinte du
chapitre ; les phrases du livre en italique entre deux filets, une flèche au
bout, la phrase entière activable, et à plusieurs renvois chaque numéro en
pastille ; l'action de jeu encadrée, son signe devant ; « Parcours · n » en
une ligne qui ouvre la liste ; le bandeau de l'essai au-dessus de la page
(pastille et titre du chapitre, référence et titre, « Hors du livre », le
tampon d'état, « Ouvrir la scène ») ; « Recommencer » et « Quitter » en haut,
« Passage précédent » sous la page ; la feuille à droite, comme dans le
lecteur en ligne (capture 94) ; en dessous de 1 100 points, « Ma feuille »
et son résumé dans une barre basse, qui ouvre la feuille aux quatre
cinquièmes de l'écran, avec « Ranger ».

- **Écarts, dits au porteur avant de construire :** l'encadré d'énigme
  porte « Énigme », sans la phrase « Aucun choix n'est écrit ici… », fausse
  quand la scène a aussi des choix ; la mauvaise réponse dit « Ce n'est pas
  ce numéro. », en ambre, et le champ reste rempli ; « Retour à la lecture
  d'essai », depuis une scène ouverte, retrouve le parcours.
- **Pris en construisant :** un choix à relier ou vers une scène supprimée
  porte à la place du numéro une marque ambre, « à relier » ou « scène
  supprimée », qui ne se clique pas ; un choix suivi porte « déjà lu »,
  coche verte, au bout de sa phrase ; une fin montre la marque de fin de la
  préparation entre deux filets, puis « Recommencer » ; « Par où
  commencer ? » met côte à côte « Depuis le départ », son bouton plein, et
  « Depuis une scène », un champ de recherche dont les résultats se rangent
  sous leur chapitre ; « Lire à l'essai d'ici » est dans le menu ⋯ de la
  scène, avant « Versions précédentes ». Le chiffre « 1 » de Vollkorn se lisait « I » : les
  numéros de passage et les compteurs prennent les chiffres alignés.

**Lot 4 — lecture d'essai de l'élève.** L'écran de départ n'a pas de
maquette : conçu avec impeccable dans le système « Cahiers d'aventure »,
critiqué ensuite en deux lectures séparées sur treize captures Playwright du
serveur local (501 à 513, `npm run captures -- etape5`) — 28/40 pour la
lecture informée, 25/40 pour la lecture indépendante, sans constat du
détecteur —, puis corrigé aussitôt, sans nouvelle mesure.

- **Composition :** « Lire à l'essai » dans la barre de l'élève, à côté
  de « Mon travail » ; un titre, une phrase (« lis l'histoire comme un
  lecteur, en suivant les choix ») ; quand la lecture est ouverte, une bande
  à l'image du projet, « Depuis le départ du livre », seul bouton plein,
  « Commencer le livre » ; ses chapitres en cahiers, ceux de « Mon
  travail », la couverture entière cliquable, « Commencer au début » au pied ;
  « Depuis une scène », la recherche de « Mon travail » nommée « Chercher
  une scène à lire », chaque résultat avec son extrait et « Lire d'ici ».
  Pendant la lecture, le bandeau ne porte que le chapitre ; le parcours et
  les passages se nomment par numéro et titre.
- **Repris après la critique :** la sortie vers un chapitre fermé prenait
  la couleur du premier chapitre, rose, lue comme une alerte ou comme un
  indice : elle garde la teinte du passage d'où l'on vient, avec « Revenir
  au passage précédent » en bouton ; « Au début de… » et « À une scène »
  deviennent « Depuis… », et le départ du livre « Commencer le livre »,
  pour ne plus confondre « début » et « départ » ; « Parcours · 2 » se
  lisait comme le numéro du passage : « Parcours · 2 passages » ;
  « Recommencer », le bouton le plus visible, effaçait tout d'un clic :
  discret, absent au premier passage, suivi d'un message avec « Annuler » ;
  « pas encore de suite » portait un triangle d'alerte : un sablier, l'ambre
  disant « cela attend » ; l'élève sans chapitre restait devant une phrase :
  « Demande à Mme Laurent de t'en donner un. » et « Retour à Mon travail » ;
  l'introduction tient sur une ligne. Ces reprises de la lecture commune
  valent aussi pour l'adulte.
- **Relevé par la critique et laissé en l'état :** les choix en italique de
  Vollkorn, moins lisibles pour un lecteur fragile, que la phrase du livre
  impose ; un mode plus grand pour projeter la lecture en classe ; les mots
  « à l'essai » et « parcours », gardés comme mots du produit ; deux
  chapitres qui partagent le même visuel par défaut, sans image choisie.

**Lot 5 — retouches de « Chemins » et de l'éditeur.** La mini-carte porte
une croix ronde à son coin supérieur gauche, « Replier la mini-carte » ;
repliée, elle laisse au même coin un bouton « Mini-carte », signe des
chemins, qui la rouvre ; elle le reste sur ce navigateur. Dans l'éditeur,
« Sans destination » prend le point ambre de « Chemins », et la case du
numéro vide, dans la phrase, est hachurée d'ambre et non plus de brique :
pendant l'écriture, un choix qui attend sa destination n'est pas une faute
(F03.1, 14 octobre 2026). Captures 521 à 523.

**Feuille d'aventure fermée au départ (décidé par le porteur le 14 octobre
2026, après avoir vu la lecture).** La feuille servant à quelques passages
seulement, la colonne ouverte à côté du texte le décentrait. Elle est
fermée au départ et s'ouvre par un bouton « Ma feuille », à côté de
« Parcours », qui résume ses compteurs (« Ma feuille · Volonté 4 ») ; sur
grand écran, elle s'ouvre dans la marge droite, par-dessus, sous l'en-tête
de la lecture, sans déplacer le texte ; « Ranger » ou Échap la referment, et
ce qu'on y a noté reste jusqu'à « Recommencer ». Une action de jeu ouvre
aussi la feuille — sur le dé quand elle porte le dé —, une bulle disant
« Ouvrir ma feuille d'aventure » ; elle ne fait rien d'autre, le lecteur
note lui-même (F04-AC18). Demandé par le porteur le 16 octobre 2026 : un
second clic sur l'action range la feuille, la bulle disant alors « Ranger
ma feuille d'aventure ». Sur téléphone, rien ne change : « Ma feuille »
dans la barre basse. Depuis le 13 novembre 2026, dans les lectures d'essai sur grand écran, la feuille s'ouvre dans la
colonne des commandes, à droite de la page (« Révision de l'ergonomie », « La lecture »). Cela remplace « la feuille à côté du texte » de la
lecture d'essai et, pour le lecteur en ligne, la feuille « ouverte par
défaut et rangeable » : la lecture est commune. Captures 531 à 533.

**Les scènes de l'élève, repérées dans son chapitre (retouche demandée par
le porteur le 15 octobre 2026, pendant son essai).** « Tu t'en occupes »
se voyait mal au pied de la carte. La carte d'une scène dont l'élève
s'occupe prend le liseré canard de son cahier sur « Mon travail », et
« Tu t'en occupes » devient le même ruban que « Ton chapitre », crayon
compris : un seul repère pour « ce qui est à toi ». Capture 541.

**Blocs préparés, sans ligne d'explication (retouche demandée par le
porteur le 15 octobre 2026).** « Choix préparé : tu écris autour » et
« Action de jeu préparée : tu écris autour », sous chaque bloc, faisaient du
bruit : la phrase en italique et l'action encadrée se distinguent déjà du
récit. Seul le cadenas de la marge reste ; il le dit au survol et aux
lecteurs d'écran. Un paragraphe protégé, qui ressemble à du texte ordinaire,
et une action protégée gardent « Préparé par Mme Laurent » (F01-AC13).

### Étape 2 construite (10 octobre 2026)

Les écrans de l'étape 2 sont construits dans l'application d'après la
maquette et les dispositions ci-dessus ; `npm run captures -- etape2`, dans
`app/`, refait leurs captures. Sans retour du porteur à ce stade.

**Écarts avec ce qui était dessiné ou arrêté, à juger à l'essai :**

- sur la carte de chapitre, depuis le 10 octobre 2026 à la demande du
  porteur, qui ne voyait pas assez les trois points sur l'image : le repère
  de prise est sur l'image, en haut à gauche, sur une pastille claire, et
  le menu à trois points au pied de la carte, à gauche, dans un bouton
  cerné, en face d'« Ouvrir ». D'abord construits à l'inverse. Le repère de
  prise est avant la référence sur la carte de scène, devant l'image de la
  partie ;
- une partie seule dans le plan, ou une scène seule dans son chapitre, n'a
  pas de repère de prise : il n'y a nulle part où la poser ;
- tant qu'aucune scène n'a de texte, « Supprimer » part toujours sans
  dialogue, avec « Annuler » dans le message ; le dialogue de trois faits
  viendra avec les textes, à l'étape 3 ;
- « élèves sans chapitre », dans « À compléter », n'a pas son lien « Voir » :
  il mène à la vue Élèves du Suivi, construite à l'étape 4 ;
- la carte de chapitre et l'en-tête d'une partie ne comptent que les
  scènes : validées, prêtes, à valider et à reprendre arrivent avec les
  états, à l'étape 4 ; toute scène porte « Texte vide » ;
- la page du chapitre n'a pas la bascule « Scènes / Chemins » ni « Voir dans
  le Suivi » (étapes 3 et 4) ; sa recherche n'apparaît qu'à partir de quatre
  scènes ;
- le carnet montre les relances sous la question, l'exemple seul étant
  replié ; les pistes se notent aussi dans le carnet, et pas seulement dans
  l'atelier.

**Retouche du porteur, 10 octobre 2026 — « Phrases de choix ».** Les deux
colonnes « Formule de renvoi » et « Constructions » ne se distinguaient pas :
elles montraient deux fois presque la même phrase. Elles deviennent une
seule partie. Une liste de quatre phrases écrites en entier, à cocher, la
première « toujours proposée » ; au-dessus, « Le numéro s'annonce par », en
trois pilules (« rends-toi au 12 », « va au 12 », « → 12 »), qui récrit
aussitôt les quatre phrases. Les noms des constructions (« Pour… », « Si tu
veux… ») quittent l'écran : la phrase d'exemple en tient lieu. Les règles de
F05 et F11.5 ne changent pas : une seule façon d'annoncer le numéro pour
tout le livre, une phrase tirée parmi celles qui sont cochées. Avec
« → 12 », les trois dernières phrases sont grisées et une phrase dit que
seule la première sert (F05-AC43, décidé le même jour).

**Bibliothèque de visuels, 10 octobre 2026.** Dix-huit visuels générés par
le porteur d'après les prompts du jour s'ajoutent aux cinq premiers : mine,
bateau, savane, volcan, jardin, port, îles du ciel, fond marin, moulin,
temple, étang, bibliothèque, lagon, neige, rivière, village, château,
grotte. Chacun a sa vignette (480 × 320), que montrent les cartes et le
sélecteur « Choisir une image » ; le visuel entier sert aux grandes images
(« Mes projets », accueil de l'élève, carte de la création).

**Ajouts demandés par le porteur le 10 octobre 2026, après la mise en
ligne :**

- **« Qui s'en occupe » sur la carte de scène** (F06.3), comme dessiné le
  6 octobre : au pied de la carte, à gauche d'« Ouvrir », un bouton en mots,
  « Alice s'en occupe » avec sa gommette, « Vous vous en occupez », « Pas
  encore prise » ou « Aucun élève ». Il ouvre la liste des élèves du
  chapitre, puis « Moi » et le mot de la scène sans élève, le choix en cours
  coché. Un message dit ce qui vient d'être fait, avec « Annuler » ; pour
  « Moi », il ajoute que les élèves la lisent sans pouvoir l'écrire. Le même
  bouton est sous le bandeau de la page de la scène. Dans un chapitre sans
  élève, la liste le dit et renvoie à l'attribution. Un chapitre dont
  l'enseignant s'occupe de toutes les scènes porte « Vous l'écrivez
  vous-même » sur sa carte. L'élève lit « Tu t'en occupes », « Bilal s'en
  occupe » ou « Mme Laurent s'en occupe » sur la fiche, sans menu.
- **Écran d'aide de la Préparation** (F02) : « Que fait-on ici ? » — « On
  note ce que la classe décide avant d'écrire. Rien n'est obligatoire :
  remplissez ce qui vous sert, et commencez à écrire quand vous voulez. »,
  suivi des quatre choses à noter ; « Faut-il tout remplir avant
  d'écrire ? » — « Non. Une ligne suffit, ou rien du tout… » ; en projet de
  classe, « Comment le faire avec la classe ? » ; en récit à choix, « À quoi
  servent les rubriques du bas ? ». Un bouton « Aide » à côté de « Projeter
  l'atelier ».

**Écrans que la maquette ne dessinait pas :**

| Écran | Disposition |
| --- | --- |
| Réglages du projet | Trois points au bout de l'en-tête du projet : un panneau avec le titre, l'image (« Choisir une image ») et, en projet de classe, l'interrupteur « Les élèves lisent toute l'histoire », suivi d'une phrase qui dit ce que cela change. |
| Page d'une scène | Fil « Retour à La lisière » ; un bandeau à la couleur du chapitre avec la référence, le titre à écrire sur place, le tampon et le menu ; dessous, les repères de départ et de fin. À gauche, la place du texte, vide jusqu'à l'étape 3 ; à droite, la fiche « Consigne », facultative. Texte provisoire. |
| Toute l'histoire, pour l'élève | Sous l'accueil : les parties et leurs cartes. La sienne est cernée de bleu canard et porte « Ton chapitre » et « Ouvrir ». Les autres sont des cahiers fermés : la couverture seule, image et titre, sans pied blanc (retouche du porteur, 10 octobre 2026 : le pied vide « n'était pas très beau »). Chaque carte a donc sa hauteur. Avec la lecture ouverte, elles retrouvent un pied, qui porte « Lire ». |
| Chapitre qui n'est pas le sien | Un dialogue : le titre, l'image, « Ce chapitre n'est pas le tien. », « Fermer ». |
| Chapitre ouvert par un élève | Le bandeau du chapitre, ses élèves (« Toi » pour lui), « Ce qui se passe dans ce chapitre » replié, puis les fiches des scènes, leur consigne dessous. Profil « écriture et organisation » : « Ajouter une scène », repère de prise, et un menu par scène (« Donner un titre », « Supprimer » pour celle qu'il a créée, avec confirmation : il ne peut pas la retrouver lui-même). |
| Atelier, « Grandes étapes » | À droite, la liste des parties retenues en grand, et une ligne pour en ajouter une : elle entre aussitôt dans le plan. |

### Conflit de sauvegarde : écrans de F08.1 (7 octobre 2026)

**Objet :** les règles de la récupération d'un conflit sont décidées et
validées le 7 octobre 2026 en [F08.1](specifications.md#f081--écritures-concurrentes), qui fait foi ; il manquait les
écrans, et les messages de l'adulte comme de l'élève restaient sans issue.
Ils sont dessinés le même jour, sans critique d'ergonomie ni lecture
indépendante. À l'écran on lit « texte gardé à part », jamais « copie de
récupération ».

**Deux règles tranchées par le porteur avant le dessin :** un texte qui
sort de la scène par un échange s'appelle toujours « Ancien texte de la
scène » et n'arrête personne, même après un second échange (F08-AC30) ;
l'élève arrêté ne se voit proposer ni « M'occuper de cette scène » ni « Je
ne m'en occupe plus » (F08-AC31). Tout le reste du tableau est proposé.

**Formes reprises, rien d'inventé :** les onglets de la copie ; la note
au-dessus de la copie, ambre quand cela attend, avec « Annuler » quand on
peut défaire ; la ligne de rappel du Suivi ; le pied de la copie de
l'élève ; la bulle « i » nommée par une question. Un seul signe nouveau, la
bannette (`i-apart`), qui ne dit que « texte gardé à part » : note,
onglet, ligne du Suivi, pied et « Mon travail ». Aucun bouton plein dans
l'onglet d'un texte gardé à part ; « Ne plus garder ce texte », qui efface,
est en brique, non plein.

| Écran | Disposition |
| --- | --- |
| Adulte, message au-dessus de la copie | Note ambre, d'où qu'on vienne : « Un texte de Bilal est gardé à part : tant qu'il attend, Bilal ne peut pas écrire dans cette scène. », suivi du lien « Voir ce texte », qui ouvre l'onglet. Pour l'ancien texte de la scène : « L'ancien texte de la scène est gardé à part. » ; pour des corrections retrouvées plus tard : « Vos corrections du mardi 6 octobre sont gardées à part. » ; pour plusieurs : « 2 textes sont gardés à part : tant qu'ils attendent, Bilal et Inès ne peuvent pas écrire dans cette scène. », avec un lien par texte. Dans l'onglet du seul texte, le message reste et perd son lien. La scène garde son tampon : aucun tampon de plus. |
| Onglet du texte gardé à part | À côté de « Texte de la scène » et de « Remis le… », sur deux lignes pour tenir à trois ou quatre : « Texte de Bilal », puis « gardé à part mardi 6 octobre » en ambre, précédés de la bannette ; le nom lu par un lecteur d'écran est la phrase entière. La copie est en lecture, avec ses propres phrases de choix et ses images, et la mention « En lecture · tel que Bilal l'a écrit à 10 h 42 ». Au pied : « Que faire de ce texte ? », une bulle « Que font ces deux commandes ? » (elle dit aussi qu'on peut copier un passage), puis « Ne plus garder ce texte » et « Mettre ce texte dans la scène ». La fiche de droite ne décide pas : « Vous lisez le texte de Bilal, gardé à part mardi 6 octobre. Pour décider de l'état, revenez au texte de la scène. », comme dans l'onglet d'une remise. Le tampon de l'en-tête reste disponible : l'état est libre. |
| Après « Ne plus garder ce texte » | L'onglet disparaît, la page revient au texte de la scène. Note qui reste sur place : « Le texte de Bilal n'est plus gardé : Bilal peut de nouveau écrire dans cette scène. », « Annuler », et en petit « tant que vous restez sur cette page ». « Annuler » rend l'onglet, ouvert, et l'arrêt de Bilal. Page quittée : plus de note, plus rien à annuler. |
| Après « Mettre ce texte dans la scène » | La page revient au texte de la scène, qui est celui de Bilal, choix compris. Note : « Le texte de Bilal est maintenant le texte de la scène. L'ancien est gardé à part, et Bilal peut de nouveau écrire. », lien « Voir l'ancien texte ». Pas d'« Annuler » : on revient en arrière par le même geste sur l'ancien texte. Nom proposé pour son onglet : « Ancien texte de la scène, gardé à part mardi 6 octobre », daté du jour de l'échange, avec la mention « tel qu'il était à 14 h 05 ». Après un second échange : « L'ancien texte est de nouveau le texte de la scène. Celui qu'il remplace est gardé à part. » |
| Deux textes et une remise | Quatre onglets sur une ligne en 1 440 px : « Texte de la scène », « Remis le 6 octobre », « Texte de Bilal », « Texte d'Inès ». Chaque texte se traite seul ; l'élève dont le texte attend encore reste nommé dans le message. En 390 px, les onglets passent sur trois lignes et les deux commandes prennent toute la largeur. |
| Adulte, son propre conflit | Message réécrit : « Quelqu'un a modifié cette scène pendant que vous la corrigiez. Vos corrections sont gardées à part ; la scène montre le texte à jour. », lien « Voir vos corrections ». « Texte de la scène » montre le texte à jour et s'écrit aussitôt ; le pied dit « Enregistré » ; la fiche et le tampon ne refusent plus rien. Onglet « Vos corrections, gardées à part mardi 6 octobre », avec les deux mêmes commandes. Au premier choix de « Validé » ou de « Prête » : « Validation suspendue : le texte a changé pendant que vous le corrigiez. Relisez-le avant de choisir l'état. » ; le second choix passe. |
| Suivi | Sous la ligne des élèves sans chapitre, qui ne bouge pas, une seconde ligne ambre à la bannette : « 1 texte gardé à part : S015 Sentier — le chant dans les fougères ». Le nom de la scène est le lien ; il ouvre la scène sur l'onglet, avec « Retour au Suivi ». Deux scènes : référence et titre de chacune ; au-delà, les références seules, « 4 textes gardés à part : S004 · S015 (2) · S022 », le nombre entre parenthèses quand une scène en porte plusieurs. Aucun filtre ne change. La ligne compte aussi l'ancien texte d'une scène et les corrections de l'adulte. Elle s'affiche seule quand tous les élèves ont un chapitre, dans les deux vues, et pas dans le Suivi filtré sur les scènes à finir ni quand le suivi n'a pas pu être chargé. |
| Scène à côté de l'aperçu du livre | Écran validé le 3 octobre, touché d'une ligne : sous le nom du chapitre, « Un texte de Bilal est gardé à part dans cette scène. », suivi du lien « Le voir sur la page de la scène ». Proposition : pas d'onglet ici. Cet écran n'en a aucun et renvoie déjà à la page de la scène pour la consigne, les remises et la relecture ; le lien ouvre la page sur l'onglet, et « Retour au Livre » rouvre la scène à côté de l'aperçu. Le conflit de l'adulte s'y dit de la même façon : « Quelqu'un a modifié cette scène pendant que vous la corrigiez : vos corrections sont gardées à part. Les voir sur la page de la scène ». |
| Mode personnel | Le même onglet, sans élève : « Votre texte, gardé à part mardi 6 octobre », proposé à la place de « Vos corrections ». Message : « Vous avez modifié cette scène dans une autre fenêtre. Ce que vous veniez d'écrire ici est gardé à part ; la scène montre le texte à jour. », lien « Voir ce texte ». Les onglets n'existent dans ce mode que s'il y a un texte gardé à part. Pas de ligne de rappel : ce mode n'a pas de Suivi. |
| Élève, instant de l'arrêt | Message du conflit gardé tel quel, dans le pied : « Quelqu'un d'autre a écrit dans cette scène en même temps que toi. Ton texte est gardé. Arrête d'écrire et appelle Mme Laurent. » Quand la scène ne s'écrit plus (remise par un camarade, validée, prise par l'enseignante) : « Cette scène a changé pendant que tu écrivais : tu ne peux plus y écrire. Ce que tu venais d'écrire est gardé. Appelle Mme Laurent. » La raison se lit déjà sur le tampon et dans la mention de lecture. « Tu t'en occupes » perd son menu. |
| Élève, retour avant le geste | La scène en lecture, avec le texte de la scène et sans le sien. Pied ambre, à la bannette : « Ton texte est gardé à part. Mme Laurent doit le regarder avant que tu écrives ici. », et « Retour à Mon travail » en bouton ordinaire quand l'en-tête ne le porte pas déjà. Ni « Remettre », ni « Modifier encore ce texte », ni prise de la scène : sur la scène d'un camarade, la note se réduit à « Alice s'occupe de cette scène. Tu peux la lire. » Le retour de l'enseignante en grand n'est pas montré. |
| Élève, « Mon travail » | La scène porte la même phrase, à la bannette, et « Lire la scène », jamais le bouton plein. Si l'élève s'en occupe, sa carte se range après ce qu'il peut écrire (à reprendre, en cours, texte vide) et avant ce qu'il a remis : le bouton plein reste sur une scène où il peut travailler. Si c'est la scène d'un camarade, elle reste dans « Dans ton chapitre », en tête, la phrase sous sa ligne. |
| Élève, fermeture | L'écran de fermeture ordinaire, sans alerte ; une seule phrase change, pour ne rien promettre : « Ton texte est gardé à part. Mme Laurent doit le regarder. » à la place de « Ton texte a été enregistré à 16 h 30. Tu le retrouveras demain. » |
| Élève, retour du réseau | Le pied annonce, en vert, à la place de l'heure : « Ça y est, ton texte est enregistré. » ; après une remise qui avait échoué : « Ça y est, ton texte est enregistré. Tu peux le remettre. », le bouton de nouveau actif. Si la scène a changé pendant la coupure, le texte part à part et l'élève lit la phrase du conflit, la même : une situation, une phrase. |

**Vérifications :** gestes rejoués en 1 440 px pour l'adulte et en
1 366 × 768 pour l'élève — ne plus garder puis annuler ; quitter la page
après « Ne plus garder », plus rien à annuler ; échanger puis échanger de
nouveau ; deux textes dont un seul traité ; « Validé » choisi sans traiter
le texte ; échange sous « Validé », l'état, l'élève et la remise ne
bougeant pas ; conflit de l'adulte puis « Validé » suspendu, puis validé ;
ligne du Suivi jusqu'à l'onglet et retour ; scène à côté de l'aperçu
jusqu'à l'onglet et retour au Livre ; mode personnel, échange puis ne plus
garder ; élève arrêté qui revient par son adresse, qui passe par « Mon
travail », qui ouvre une autre scène et y écrit ; scène remise entre-temps,
« Modifier encore » absent pour lui et présent pour Alice ; geste de
l'enseignante puis élève qui écrit de nouveau, sans message ; échec puis
enregistrement abouti ; remise en échec puis enregistrement abouti ; échec
puis conflit ; fermé, élève arrêté. En 390 px : onglet, ne plus garder,
annuler, échanger, ligne du Suivi, élève arrêté et « Mon travail ». Aucune
erreur de console, aucun débordement horizontal ; quatorze autres adresses
du sommaire relues sans erreur. Le pied de l'élève arrêté est à l'écran en
1 366 × 768 et en 390 px. Dans « Chemins », le choix du texte mis dans la
scène apparaît après l'échange et pas avant (F08-AC26).

**Critères F08-AC06 à AC31 :** tenus à l'écran, sauf ce que la maquette ne
peut pas jouer, dit dans les limites — AC09 et AC12 (rien n'expire, aucune
durée simulée), AC24 (page fermée sans réseau : rien ne s'affiche, ce qui
est la règle) et AC27 (le livre ne suit pas l'échange).

**Adresses à drapeaux**, préfixés « ga », libres dans les autres écrans et
décrits en tête du bloc « Textes gardés à part » de `assets/ecrans.js` :
`?ga=bilal`, `?ga=bilal.ines`, `?ga=prof`, `?ga=ancien` sur une scène ;
`?ga=S015:bilal,S022:prof` au Suivi, sur « Mon travail » et au Livre ;
`?texte=g1` pour l'onglet du premier texte ; `?gafait=retire`, `echange`,
`conflit` ou `suspendue` ; `?garemis=1` (Alice a remis la scène à 10 h 40) ;
`?gareseau=1` (l'enregistrement de l'élève vient d'aboutir) ; `?gatous=1`
(aucun élève sans chapitre). Classes CSS préfixées `.ga-`, dans
`assets/ecrans.css`. Dans la barre de présentation, « Conflit » garde à
part le texte de la personne affichée sur la scène ouverte ; c'est un
instant, qui se termine quand on quitte la page ou qu'on change de vue, le
texte gardé à part restant. `sources/cadre-mobile.html` accepte `&w=1366`
et `&nu=1`, qui masque la barre de présentation, pour les captures du côté
élève.

**Limites :** les données restent en mémoire, et rien n'est gardé d'un
chargement à l'autre : l'arrêt « qui tient » se montre par une adresse à
drapeau, une page rechargée sur `?sauv=conflit` rejouant l'instant du
conflit. Les textes gardés à part sont datés du mardi 6 octobre alors que
le reste de la maquette vit le 29 septembre : une remise faite à la main
après un échange porte la date du 29. Dans la maquette, un élève n'écrit
pas dans la scène d'un camarade sans la prendre : le conflit de Bilal sur
la scène d'Alice se montre par son résultat. Le livre garde ses propres
textes : un échange ne change ni l'aperçu ni le PDF. Venue du Livre, la
page de scène montre le texte que le livre compte, et l'échange y porte sur
le texte de la page de scène. La validation suspendue après un conflit
n'est pas jouée à côté de l'aperçu. Le texte que l'adulte ou l'élève vient
de taper n'est pas lu : le texte gardé à part est un texte d'exemple. Les
captures antérieures de la page de scène et du côté élève ne
sont pas refaites, sauf 188 et 203.

**Proposé, sans retour du porteur :** la forme de tous ces écrans et le
texte de leurs messages ; l'onglet sur deux lignes ; la bannette ; aucun
bouton plein dans l'onglet, « Ne plus garder ce texte » en brique ; pas
d'« Annuler » après un échange ; « Ancien texte de la scène, gardé à
part… » et « Votre texte, gardé à part… » ; la ligne du Suivi sous celle
des élèves sans chapitre, le nom de la scène en lien, les références seules
au-delà de deux scènes, et son absence du Suivi filtré sur les scènes à
finir ; la scène à côté de l'aperçu sans onglet ; le rang de la scène dans
« Mon travail » et sa place quand elle est à un camarade ; « Retour à Mon
travail » dans le pied ; la phrase de l'écran de fermeture ; « Ça y est,
ton texte est enregistré. » ; la même phrase de conflit au retour du
réseau ; la remise à refaire après un échec ; la suspension levée au second
choix de l'état. Corrigé en passant : « Le texte d'Alice », qui s'écrivait
« Le texte de Alice ».

**Captures :** 315 à 323, la page de scène de l'adulte (message, onglet et
ses deux commandes, « Ne plus garder » avec « Annuler », après l'échange,
ancien texte, deux textes et une remise, conflit de l'adulte, « Vos
corrections », validation suspendue) ; 324 à 326, la ligne du Suivi (un
texte, plusieurs scènes, seule) ; 327, la scène à côté de l'aperçu ; 328,
le mode personnel ; 329 et 330, l'onglet et le Suivi en 390 px ; 331 à
336, l'élève en 1 366 × 768 (scène qui ne s'écrit plus, retour avant le
geste, « Mon travail » de Bilal puis d'Alice, fermé, enregistrement
abouti) ; 337, l'élève arrêté en 390 px.

### Suite de la conception

1. Examiner la synthèse ; ajuster les dispositions proposées sans rouvrir
   les règles fonctionnelles acquises.
2. Avant tout développement, et sur instruction correspondante, éprouver les
   risques techniques déjà identifiés dans [l'architecture](architecture.md) :
   édition des choix, permissions, sauvegarde concurrente, composition PDF.
3. Examiner les écrans du livre en étapes et de la lecture d'essai
   (ci-dessous) ; le délai de l'aperçu calculé côté serveur reste à éprouver.
   Approfondir par entretien les autres parcours avant leurs écrans.

### Destination Livre et lecture d'essai

**Statut :** dispositions proposées, sans nouvelle règle, pour le parcours
du livre : [F09](specifications.md#f09--test-de-lecture-et-cohérence-du-récit),
[F11](specifications.md#f11--composition-et-préparation-du-livre), avec
[F05.1](specifications.md#f051--liaisons-cachées-par-énigme) et les images
de [F10](specifications.md#f10--illustrations). Cette section décrit l'état
actuel de la maquette, après les reprises des 3 et 4 octobre 2026 ; ce
qu'elles ont remplacé est réuni en fin de section, sous « Reprises
successives ». Retours du porteur : il donne le 1er octobre un retour
favorable d'ensemble aux premiers écrans, du 30 septembre ; il valide le
3 octobre l'écran de la scène ouverte à côté de l'aperçu, les autres écrans
de ce jour restant sans retour propre ; il donne un retour favorable d'ensemble
au livre en étapes le 3 octobre, puis à sa reprise en deux volets le 4,
sans validation exhaustive de leurs détails ; il juge la section « Ordre
des passages » « beaucoup plus compréhensible ». Les choix qui restent à
confirmer sont listés après le tableau.

**Système.** Les quatre paragraphes qui suivent disent ce que ces écrans ajoutent au système « Cahiers d'aventure » et ce qu'ils en reprennent.

**Ajout au système :** un quatrième objet papier, la **page A5 du livre**,
blanche, sans couleur de chapitre ni tampon : le livre composé ne dépend pas
des repères de l'espace de travail. Les signalements utilisent trois niveaux,
toujours avec un pictogramme et un mot : brique (bloque le PDF définitif),
ambre (à vérifier), graphite (à savoir). Dans les pages, ces marques et les
références stables sont en Atkinson, la voix de l'outil ; le récit reste en
Vollkorn.

**Scène ouverte à côté de l'aperçu : aucun objet ajouté.** La scène ouverte depuis l'aperçu est un
tiroir qui prend la place de la fiche de l'étape (du rail des contrôles, avant le 4 octobre) : l'éditeur à gauche, le
livre à droite, comme la copie et sa page imprimée. Il réunit deux objets
existants, sans cadre autour d'eux : une fiche à filet canard, celui de la
décision, pour ce qui relève de la composition, puis la copie de la scène.
Le numéro imprimé y figure sur une page A5 miniature, en Vollkorn. Le canard
garde son rôle de sélection : il entoure le passage ouvert et la page visée.
Les marques de relecture (« p. 12 », millimètres de blanc) restent dans la
voix de l'outil ; le numéro de page et les dés du livre, dans celle du récit.

**Ligne d'étapes et marques : aucun objet ajouté.** La frise reste un repère de parcours :
des pastilles numérotées reliées par le chemin pointillé du logo. Le canard
garde son rôle de sélection : il désigne l'étape en cours et entoure la
tâche ouverte, comme la page visée dans l'aperçu. Une étape fermée porte une
pastille en pointillé et un cadenas, sans couleur. Dans la ligne d'étapes,
une marque seule suffit depuis le 4 octobre : triangle ambre s'il reste à
faire, horloge grise si l'étape attend la fin de l'écriture, cadenas si elle
est fermée ; son texte reste lisible au survol et par un lecteur d'écran.
Partout ailleurs, un signalement garde un pictogramme et un mot. La coche ne
veut dire qu'une chose : il ne reste rien.

**Règle de texte, à la demande du porteur :** peu de texte à l'écran. Un
bloc porte une phrase courte au plus ; l'explication se trouve derrière une
icône d'information ou dans l'écran d'aide de l'étape. Seule la conséquence
d'une action lourde reste écrite au moment de l'action (« Les numéros
changent », « Ouvre “Imprimer et partager” »). Un point à traiter se dit en
une phrase simple (« Image introuvable. », « Cette scène est une impasse. »,
« Aucun chemin n'y mène. ») ; le détail n'est donné que lorsque la scène est
ouverte. L'icône d'information ouvre une bulle ancrée à elle, qui reste
affichée jusqu'à ce qu'on la ferme (clic, Échap ou clic ailleurs) ; une
première version l'affichait quatre secondes dans un message fugitif, trop
court pour être lu.

**Écrans, dans l'ordre du parcours :**

| Situation | Disposition proposée |
| --- | --- |
| Ligne d'étapes | Relire, Vérifier les chemins, Mettre en page, Imprimer et partager ; « Aide » au bout de la ligne, derrière un filet. L'étape en cours porte un fond canard pâle et une pastille pleine. Sous le nom, plus rien : une marque à sa droite dit qu'il reste à faire, que l'étape attend l'écriture ou qu'elle est fermée ; une coche remplace le numéro d'une étape terminée. Tant qu'il reste des scènes à finir et rien à corriger, « Vérifier les chemins » porte le sablier et non le triangle : en septembre, aucune étape ne paraît fautive. Le détail se lit en ouvrant l'étape. |
| Étape fermée | Un écran simple à la place de la fiche et de l'aperçu : un cadenas, « “Mettre en page” n'est pas encore ouverte », quand elle s'ouvre, puis ce qui reste dans chaque temps, avec un lien vers lui. Une étape encore fermée y figure sans lien. S'il reste des scènes à finir, une ligne dit l'autre issue : « Une scène qui ne sera pas finie peut être exclue du livre, depuis son menu ⋯. » Aucune commande ne passe outre. |
| Aide d'une étape | Montrée à l'ouverture de l'étape, rouverte par « Aide » : le rang et le nom de l'étape, « Que fait-on maintenant ? » ouverte d'emblée avec une phrase et les tâches, trois questions repliées, puis « Commencer » et la case « Ne plus afficher ». Sans personnage. |
| Fiche de l'étape | À « Relire » et à « Vérifier les chemins » : une fiche à filet canard, en colonne à gauche de l'aperçu, qui reste en vue pendant qu'on lit. En haut, la liste des tâches, numérotées, toujours les mêmes et à la même place ; la tâche en cours est entourée de canard. Dessous, cette tâche seule : changer de tâche ne déplace rien. Une tâche porte son décompte (brique à corriger, ambre à confirmer) ou un sablier ; une tâche où il n'y a rien à faire reste affichée, cochée quand il ne reste plus de scène à finir, sans marque et « Rien pour l'instant » sinon. Au pied, « Continuer », puis « Étape suivante », avec un cadenas si elle est fermée. L'accordéon du 3 octobre, où une tâche s'ouvrait en refermant l'autre, faisait perdre sa place au porteur. « Mettre en page » n'a plus de fiche ni de tâches : voir ses deux volets. |
| Relire | « Ce qui reste à écrire » : un chiffre et « Voir dans le Suivi », sans liste. « Erreurs graves » : image introuvable, scène prête mais vide. « À confirmer » : image peu définie, avec « Garder ainsi ». « Lire et corriger » : une phrase et le PDF de travail. En septembre, l'écran dit « 39 scènes à finir » une seule fois, en neutre. |
| Déclaration d'une étape | Dernière tâche de « Relire » et de « Vérifier les chemins » : un bouton principal, « J'ai relu le livre » ou « J'ai vérifié les chemins ». Inactif tant qu'il reste quelque chose aux tâches précédentes, avec une ligne qui le dit. Posée, la tâche et l'étape portent une coche, et un lien permet d'y revenir. Demande du porteur, 4 octobre. |
| Suivi filtré | Le Suivi s'ouvre sur les seules scènes à finir, dans l'état que le livre leur compte, avec un bandeau qui dit les deux issues (« Ouvrez une scène pour la finir et la déclarer prête, ou pour l'exclure du livre (menu ⋯ de la scène) »), « Retour au Livre » et « Tout afficher » (« Retirer ce filtre » jusqu'à la passe de cohérence). Les puces d'état ne s'y ajoutent pas. Depuis le 4 octobre : bandeau en canard pâle et non en ambre, une sélection n'étant pas une alerte ; une icône d'information dit qu'une scène validée reste à finir tant qu'elle n'est pas déclarée prête ; ni rappel des élèves sans chapitre, ni tampons d'état, ni vue Élèves ; les filtres chapitre et élève s'appliquent aux scènes à finir. |
| Page de scène venue du livre | Ouverte depuis le Suivi filtré ou depuis la scène à côté de l'aperçu, elle porte « Retour aux scènes à finir » ou « Retour au Livre » dans la pastille de son en-tête ; au retour, la liste et son décompte ne comptent plus la scène déclarée prête ou exclue. |
| Déclarer prête | Par la commande d'état : le tampon de la scène, dans sa page comme à côté de l'aperçu, ouvre la liste des états, dont « Prête » (F11.1, 4 octobre 2026). Le bouton « Déclarer prête » de l'en-tête est retiré. Si la scène est vide, sans choix ni fin, ou garde un choix sans destination, un rappel le dit avant de déclarer, sans l'empêcher. À côté de l'aperçu, « À reprendre » ouvre la remarque au-dessus de la copie. |
| Menu de la scène | Le bouton à trois points, « Plus » jusqu'au 4 octobre, dans l'en-tête de la scène : « Exclure du livre », ou « Réintégrer dans le livre ». |
| Vérifier les chemins | Dans la colonne, à côté de l'aperçu. « Départ et fins », « Choix à relier », « Passages à confirmer », « Tester la lecture ». Chaque point est une carte : la scène, une phrase, « Ouvrir la scène » et son action propre (« Marquer comme fin », « C'est voulu », « Voir le graphe »). Les passages acceptés se replient sous « 2 acceptés », avec « Revoir ». Une ligne rappelle que les choix des scènes à finir seront vérifiés ensuite. « Tester la lecture » reste proposé, facultatif ; les renvois se suivent aussi d'un clic dans l'aperçu. Sur la page du livre comme au rappel du partage, l'énigme sans autre issue se dit « seule suite : une énigme ». Repris le 14 octobre 2026, à l'entretien de l'étape 5 : « Voir le graphe » devient « Voir dans les chemins » ; « Ouvrir la scène » d'un choix à relier l'ouvre sur ce choix, panneau ouvert ; le rappel « à savoir » se replie au pied de la fiche ; à l'étape 5, sans aperçu, la fiche se centre à largeur de lecture et passera en colonne à l'étape 6. |
| Scène ouverte depuis un point | À côté de l'aperçu placé sur son passage, avec le détail du point au-dessus de la copie. « Fermer » ramène à la liste de l'étape. |
| Aperçu | Pages A5 en vis-à-vis ou agrandies, avec les marques du PDF de travail : « Version de travail », référence à côté du numéro, « p. 12 » dans la marge, problèmes à leur place, énigme et numéro fixé signalés. Un clic sur un passage ouvre sa scène à côté ; un clic sur un renvoi suit le choix. Le détail est dans les lignes qui suivent. |
| Aperçu limité au récit | À « Relire » et à « Vérifier les chemins », l'aperçu commence au premier passage, en page de droite ; les pages gardent leur numéro. À « Mettre en page », il montre le livre entier. |
| État de l'aperçu | Toujours en vue au-dessus des pages : « Aperçu à jour, calculé à 10 h 02 » ou « Aperçu en cours de mise à jour. Les pages datent de 10 h 02 ». Pendant la mise à jour, les pages restent lisibles, estompées, et le passage ouvert passe en pointillé. Le pied de la copie dit « Enregistré à… » et « Écrit dans la scène dès la saisie, sans brouillon ». |
| Scène ouverte à côté | Un clic sur un passage remplace la fiche de l'étape par le tiroir ; « Fermer » ou Échap la rend. La rangée s'élargit jusqu'aux bords de la fenêtre : éditeur de 600 px, double page à 87 % en 1 440 px. En-tête : référence, titre, tampon d'état, chapitre, et « Consigne, remises et relecture : Ouvrir la scène ». |
| Éditeur complet | La copie de la page de scène, avec ses outils, ses phrases de choix et leur fiche de réglages, ses actions de jeu et son image. Seule la feuille défile ; outils et pied restent en vue. Les extraits des scènes voisines n'y figurent pas (décision du porteur, 3 octobre 2026). |
| Deux annulations | Dans la fiche du passage : « Annuler » défait la dernière action faite dans l'aperçu, déplacement ou nouvelle page, avec ce qu'elle a changé (« Passé du n° 30 au n° 29 »). Dans le pied de la copie : « Annuler » revient pas à pas et « Tout annuler » rétablit la scène telle qu'à l'ouverture, après confirmation sur place. Le porteur retient cette séparation le 3 octobre 2026. |
| Élève qui reprend la scène | Note jaune à gommette, comme la prise en charge dans la page de scène : ce qui est écrit entre dans le texte courant de l'élève, qui le verra en ouvrant la scène. |
| Suivre un renvoi | À toutes les étapes (F11-AC83). Demande du porteur, 3 octobre 2026 : dans l'aperçu, un clic sur un renvoi ou sur la marque d'une énigme place le livre sur le passage de destination et ouvre sa scène. Le tiroir indique d'où l'on vient (« Vous arrivez par « La suivre » ») et propose « Revenir au n° 3 », étape par étape. Le renvoi reste un texte en ligne, souligné au survol seulement : la composition ne change pas. |
| Image dans l'éditeur | L'image en bloc figure dans la copie à sa largeur, avec une légende d'outil ; pleine page, elle est montrée sur une page miniature. Un clic ouvre ses réglages dessous, comme pour un choix : « Monter d'un bloc », « Descendre d'un bloc », largeur (petite, moyenne, pleine largeur, pleine page, ou un pourcentage), fichier, retrait. Présente aussi dans la page de scène. |
| Parcours | Dans la barre de l'aperçu, deux compteurs à flèches : « Problèmes » pour ceux du temps en cours, « Pages peu remplies » au temps « Mettre en page ». « Problèmes » suit l'ordre du livre : l'aperçu se place sur le passage, la scène s'ouvre, et une carte au-dessus de l'éditeur nomme le problème, propose son action explicite et « Précédent », « Suivant » ; la fiche du passage se replie pour laisser la place. « Pages peu remplies » place l'aperçu sur la page, entourée de canard ; son blanc porte un repère hachuré et sa hauteur en millimètres, à l'écran seulement. Depuis le 4 octobre, ce parcours se trouve au volet « Aperçu » de « Mettre en page ». |
| Deux volets de « Mettre en page » | Idée du porteur, 4 octobre, après la troisième critique. Sous la ligne d'étapes, une barre qui reste en vue pendant le défilement : à gauche, la bascule « Réglages / Aperçu », la même que « Imprimer / Partager » à l'étape d'arrivée ; à droite, la déclaration. Ni rond numéroté, ni en-tête de fiche. Chaque volet retrouve l'endroit qu'on y avait quitté. Remplace les cinq onglets de tâches du matin, dont les ronds doublaient ceux des étapes, et le bouton fixe d'aller-retour, qui recouvrait d'autres commandes et manquait sur téléphone. |
| Volet « Réglages » | Un seul cadre blanc, trois sections titrées séparées par un filet, dans l'ordre : « Texte et pages », « Ordre des passages », « Pages de début et de fin ». Au pied, « Voir l'aperçu ». L'aperçu n'est pas affiché ; il reste composé, pour la petite double page et le nombre de pages. Environ deux écrans sur ordinateur. |
| Texte et pages | Sur deux colonnes : police, taille, alignement en cartes avec exemple, bas de page, titres ; marges à côté d'une vraie double page du livre en petit, qui suit les réglages ; nouvelles pages. Une marge refusée laisse dans le champ la valeur gardée. |
| Texte et pages, détail des réglages | Dans la section « Texte et pages » des réglages de « Mettre en page » (une tâche jusqu'au 4 octobre). « Nouvelles pages » : « Chaque partie commence sur une nouvelle page », et « chaque chapitre » en récit classique. « Texte du livre » : alignement en deux cartes avec exemple. « Pages du récit » : bas de page en trois cartes (rien, numéro de page, dés), les dés proposés seulement si la feuille en règle un ou deux, avec la phrase à ajouter aux règles du jeu ; marges en quatre champs à côté d'un schéma de double page, refus sous 10 mm écrit sous le champ, retour aux valeurs de départ. |
| Ordre des passages | Deux blocs côte à côte. « Mélange par partie » : une phrase (« Les passages sont mélangés dans chaque partie : la suite d'un choix n'est pas à côté de lui. »), puis une ligne par partie avec ses numéros (« Partie 1 · Le quai aux lanternes · n° 1 à 6 ») ; entre deux parties, un interrupteur nommé, « Mélanger les parties 1 et 2 ». Deux parties réunies tiennent dans un même cadre à filet canard, avec « n° 7 à 39, mélangés ensemble ». « Moins de blanc » : une phrase, l'encadré ambre « Les numéros changent, les renvois suivent. », puis « Réordonner les passages » et « Garder cet ordre » ; fait, « Annuler » et « Réordonner à nouveau ». Le lien « Voir l'ordre actuel » et son ruban de cases colorées sont retirés à la demande du porteur, qui ne les comprenait pas : ni les « + » entre les parties, ni les marques des cases n'étaient expliqués. L'ordre lui-même se voit dans le volet « Aperçu ». |
| Ordre à confirmer | Après une modification qui change des passages de page, un triangle sur l'étape, sur l'onglet « Réglages » et sur le titre de la section : « Le livre a changé. », puis « Garder cet ordre » et « Réordonner à nouveau ». Tant que rien n'est répondu, « La mise en page me convient » est inactive et « Ordre des passages à confirmer », à côté d'elle, mène à la section. |
| Pages de début et de fin | Cartes des pages de présentation, trois par rangée. Les sections de la feuille d'aventure et les règles du jeu renvoient à la préparation. |
| Pages de début et de fin, détail | Dans la section « Pages de début et de fin » des réglages de « Mettre en page » ; les sections de la feuille et les règles du jeu sont dans la préparation. Cartes dans l'ordre du livre. Chacune s'ouvre sur « Forme de la page » : modèle ou image pleine page. En image : fichier, dimension utile calculée d'après les marges (113 × 174 mm, 1 337 × 2 054 points à 300 points par pouce), rappel qu'une page bord à bord est réduite. Feuille d'aventure en image : l'image à droite, et à gauche les « sections de la feuille, pour le lecteur en ligne », dont l'accord avec l'image n'est pas vérifié. Page des auteurs : place au début ou à la fin. |
| Volet « Aperçu » | Le livre entier, depuis la page de titre. Dans sa barre, « Pages peu remplies » avec son décompte, ses flèches et une icône d'information. La page choisie montre ses passages suggérés dans la barre, juste au-dessus d'elle ; un passage placé y laisse sa confirmation et « Annuler ». Un clic sur un passage ouvre sa scène à côté, avec la fiche « Ce passage dans le livre ». Le mot « Retouches » n'est plus affiché ; aucun défaut ne se traite ici. |
| Ce passage dans le livre | Au temps « Mettre en page » seulement (F11-AC61). Fiche repliable au-dessus de la copie : numéro imprimé et page où il tombe ; « Monter d'un rang », « Descendre d'un rang », « Placer après le n° … » ; les numéros entre lesquels le passage peut aller, dans son groupe de mélange ; « Commencer sur une nouvelle page ». Départ, numéro fixé, ouverture en tête de groupe : une phrase dit pourquoi le passage garde son rang. Refus expliqué sur place. Récit classique : la seule nouvelle page, et un renvoi vers le plan. |
| Passage suggéré | Trois candidats au plus, côte à côte, le plus haut d'abord : numéro sur une page miniature, titre, hauteur et blanc restant, « Placer ici ». Le blanc se dit en millimètres partout, sur la page comme dans la barre. Après validation : « Passé du n° 28 au n° 22 », avec « Annuler ». Sans candidat, une phrase dit pourquoi et propose d'ouvrir la scène ; un blanc situé dans un passage dit son issue (« Réduisez son image, ou laissez-le. »). Récit classique : pas de suggestion. |
| Pages du livre | Ordre fixe, récit en page de droite avec une page blanche si nécessaire, feuille poursuivie sur une seconde page sans couper une section. Bas de page du récit : rien, numéro de page à l'extérieur, ou dés en page de droite seulement. Image pleine page seule sur sa page ; les choix qui la suivent ouvrent la page d'après. |
| La mise en page me convient | Au bout de la barre des volets : un bouton principal, sa conséquence derrière une icône d'information. Faite, la barre dit « Mise en page terminée », propose « Reprendre » et le bouton « Imprimer et partager ». |
| Imprimer et partager | Deux volets. « Imprimer » : « Le livre est prêt », un bouton principal « Créer le PDF définitif… » (« Demander le PDF définitif » jusqu'à la passe de cohérence) ; PDF à jour, l'écran dit « Le livre est fait », « Télécharger le PDF définitif » devient le bouton principal, et « Et maintenant ? » donne la suite en trois lignes : préparer la couverture chez l'imprimeur, lui envoyer les fichiers, partager le livre en ligne si on le souhaite (ou « Livre partagé », coché) ; les PDF conservés, la couverture chez l'imprimeur. Si un problème réapparaît, l'étape reste ouverte et chaque raison mène à son temps, avec les mots de la ligne d'étapes ; le panneau du PDF refusé les reprend, étape par étape. « Partager » : l'écran du partage, simplifié le 4 octobre (voir « Partage et lecteur en ligne »). |
| Exports | Demandes de PDF dans une feuille latérale. PDF de travail, demandé depuis « Relire » : contenu décrit, miniatures de la page récapitulative et d'une page marquée, instantané daté. PDF définitif refusé : liste des problèmes par nature avec accès direct, aucune commande d'ignorance, repli vers un PDF de travail. PDF définitif possible : vérifications cochées, avertissements rappelés, puis fichier daté et inchangeable. Volet « Imprimer » de l'étape d'arrivée : état du PDF définitif, PDF définitifs conservés, aide à la couverture chez l'imprimeur. |
| Préparation | Rubrique « Phrases de choix », en pleine largeur : formule de renvoi, constructions, marque de fin, chacune avec son exemple. Dans « Objets et formules », deux parties repliées : « Feuille d'aventure du lecteur » et « Règles du jeu ». |
| Récit classique | Deux temps et l'arrivée, numérotés 1 à 3. « Tester la lecture » est à « Relire ». Ni rubrique « Phrases de choix », ni réorganisation des passages, ni passage suggéré. |
| Lecture d'essai | Page dédiée, fond à la teinte du chapitre du passage lu (on voit qu'on change de chapitre). Texte courant en Vollkorn sur une page blanche ; choix en boutons Vollkorn ; énigme par un bouton pointillé distinct, en Atkinson. Parcours numéroté à droite, chaque étape permettant d'y revenir ; Passage précédent, Recommencer, Quitter. Adulte : départ ou scène au choix, état et accès à la scène. Élève : départ parmi ses chapitres ; une sortie de périmètre affiche « La suite se trouve dans un chapitre que tu découvriras plus tard », sans titre ni marque de fin. Entrée depuis Mon travail. Repris le 14 octobre 2026, à l'entretien de l'étape 5 ([F09.1](specifications.md#f091--playtest)) : mêmes passage, phrases de choix, encadré d'énigme, feuille, dé et parcours que le lecteur en ligne ; « Parcours · 16 » en une ligne qui ouvre la liste, la feuille à côté du texte ; partout la phrase du livre, jamais des boutons au libellé ; « Passage précédent » sous le passage, « Recommencer » et « Quitter » en haut ; numéro et titre sans référence pour l'élève ; « Depuis une scène » par la recherche des scènes ; « Lire à l'essai d'ici » dans le menu ⋯ de la scène ; en 390 px, « Ma feuille » dans une barre basse ; coche « déjà lu » sur un choix suivi. |
| 390 px | Les pastilles tiennent sur une ligne ; seule l'étape en cours garde son nom, la marque des autres se pose sur leur pastille. Aux deux premières étapes, les tâches se lisent en liste, la tâche en cours dessous. À « Mettre en page », la déclaration tient sur une ligne au-dessus des deux onglets ; au défilement, seuls les onglets restent en vue. Les réglages reviennent à une colonne. L'écran d'étape fermée garde ses marges. |
| 390 px, scène ouverte | La scène et le livre ne tiennent pas côte à côte : deux onglets, « Scène S014 » et « Dans le livre », passent de l'une à l'autre ; l'aperçu reste composé pendant qu'on écrit. Les réglages passent sur une colonne. |

**Décidé par le porteur, 3 octobre 2026 :** les deux annulations restent
distinctes ; les extraits des scènes voisines ne sont pas affichés dans le
tiroir ; les renvois de l'aperçu se suivent d'un clic. Ce dernier point est consigné en
F11.2 ; la portée de l'annulation reste une question ouverte de F11.2.

**Décidé par le porteur, 3 octobre 2026 :** ordre des étapes sans
passe-droit et étape ouverte qui ne se referme pas ; tâches ; seuls les
jugements se posent à la main ; « Relire » renvoie au Suivi ; déclaration
« prête » dans la scène ; aide à l'ouverture d'une étape ; libellé
« Réordonner les passages » ; réglages de mise en page dans « Mettre en
page » seulement ; pages de présentation en dernière tâche ; copie datée du
partage conservée. Tout est consigné en F09.2, F11.1, F11.5, F11.6 et F12.1.

**Décidé par le porteur, 4 octobre 2026, après la seconde critique :**
défauts d'image à « Relire » ; colonne à côté de l'aperçu aux deux premières
étapes, pleine largeur à « Mettre en page », sans accordéon nulle part ;
ligne d'étapes sans détail ; messages
courts ; retour depuis une scène ouverte ; case « Ne plus afficher » ; doute
sur l'ordre des passages ; « Exclure du livre » dans le menu de la scène ;
contrôles d'écriture reportés pour une scène à finir ; seuil d'une page peu
remplie proposé à un quart.

**Confirmé par le porteur après la troisième critique, 4 octobre 2026 :**
le sablier, et non un triangle, quand il ne reste que des scènes à finir ;
la case « Ne plus afficher » décochée au départ ; le doute sur l'ordre
déclenché dès qu'un passage change de page, et levé seulement par
l'adulte ; les déclarations gardées quand une scène est rouverte ; les noms
affichés repliés dans le partage. Le seuil d'un quart pour une page peu
remplie reste une proposition, à régler sur un vrai livre.

**Choix à confirmer.** Ils viennent des conceptions successives ; aucun n'est une décision.

**Conception du 30 septembre :** la page récapitulative du PDF de
travail est représentée à l'écran par le rail des contrôles, avec le même
contenu ; une scène exclue ouverte pendant la lecture d'essai de l'adulte
porte la mention « Hors du livre », conformément à la proposition non
arbitrée de F09.1, signalée comme telle dans la maquette.

**Scène ouverte et mise en page depuis l'aperçu, 3 octobre :** la dernière action de
l'aperçu reste annulable tant que l'adulte ne quitte pas la destination Livre
et qu'aucune autre ne l'a remplacée, même après l'ouverture d'un autre
passage (le porteur laisse ce choix à la conception) ; « Tout annuler » ne
défait pas un déplacement ; le parcours des problèmes ne passe pas par les
points « à savoir » ; la dernière page du récit n'est pas comptée parmi les
pages peu remplies, le blanc qui précède une image pleine page l'est ;
largeurs proposées de 40, 65 et 100 % ; un élève voit l'image en bloc sans
pouvoir la déplacer ni la retirer ; aucune marge maximale n'est fixée.

**Livre en étapes, 3 et 4 octobre :** dans la colonne,
la liste des tâches fixe en haut et la tâche en cours dessous, plutôt qu'un
accordéon ; les points
« à savoir » repliés au pied de la fiche ; le compteur « À traiter » de
l'aperçu, qui ne compte que les points à corriger ou à confirmer de l'étape.

**Reprise en deux volets, 4 octobre :** une tâche vide n'est
cochée que lorsqu'il ne reste plus de scène à finir, et dit « Rien pour
l'instant » sinon ; « Vérifier les chemins » porte le sablier, et non rien,
tant qu'elle attend l'écriture ; « Voir l'aperçu » au pied des réglages ;
sur téléphone, la déclaration quitte l'écran au défilement, les deux
onglets restant en vue ; le blanc d'une page se dit en millimètres.

**Coût accepté :** police, taille et marges ne se règlent qu'une fois
« Mettre en page » ouverte.

**Vérifications et limites, état actuel (4 octobre) :** vues contrôlées en 1 440 et 390 px, sans
erreur de console. Rejoués après la troisième critique : passage de
parties 2 et 3 réunies puis séparées par leur interrupteur ; « Réglages »
à « Aperçu » et retour, chaque volet retrouvant sa position
(520 px et 2 400 px à l'essai) ; page peu remplie et passages suggérés dans
l'aperçu ; doute levé par « Garder cet ordre », la coche de l'étape
revenant ; septembre sans triangle ; tâches vides gardées. Limites : les
captures 111 et 126 montrent 28 et 27 pages, parce qu'elles règlent la
taille « Grande » pour faire paraître un blanc, quand les autres en
montrent 23 ; le refus du PDF définitif garde un bouton « Créer le PDF
définitif… » sous « pas encore possible », que le partage n'a plus. Rejoués
le 4 octobre, avant cette reprise : changement de tâche sans
déplacement de la fiche, bulle d'information gardée ouverte puis fermée par
Échap, doute déclenché par un changement de taille puis levé, « C'est
voulu » à « Relire », scène ouverte depuis « Vérifier les chemins » puis
refermée sur la liste et l'aperçu, Suivi filtré, page de scène et retour. La page de scène ouverte depuis le livre montre désormais le texte et l'état
que le livre compte, comme ses scènes voisines. Limites de
la reprise : le rappel avant « Déclarer
prête » est esquissé, sa forme reste à concevoir ; la bulle d'information
recouvre parfois le réglage qu'elle explique ; sur téléphone, les passages
suggérés prennent une grande part de l'écran. Rejoués le 3 octobre : étape
fermée et retour au temps concerné, aide
à la première ouverture, « C'est voulu » puis « Revoir », enchaînement des
tâches de « Mettre en page », déclaration puis ouverture de l'arrivée, scène
rouverte sur un livre partagé, filtre du Suivi. Sont simulés : la
réorganisation des passages, que la maquette ne calcule pas ; les hauteurs
des passages suggérés ; le doute sur l'ordre, que la maquette déclenche à
tout changement de police, de taille, d'alignement ou de marge. Les captures
de la destination Livre ont été refaites le 4 octobre, puis une seconde
fois après la troisième critique (45 captures, dont les scènes ouvertes à
côté de l'aperçu, pour l'heure de l'aperçu) ; 29, 91, 92, 112, 139 et
l'ancienne 121 (page « Réglages du livre ») sont supprimées ; 135 montre le
volet « Réglages » entier, 152 le volet « Aperçu », 121 et 133 ces deux
volets en 390 px ; 147 (bulle
d'information), 148 (ordre à confirmer), 149 (menu de la scène), 150 (page
de scène et retour), 151 (« À confirmer » à « Relire »), 153 et 154 (déclarations des
deux premières étapes), 155 (déclaration en attente) et 156 (livre fait et
partagé) sont ajoutées ; les captures du partage (35 à 42, 53, 54, 117)
sont refaites.
Restent à concevoir : les textes définitifs des écrans d'aide, la commande
pour fixer un numéro. Le rappel avant « prête » est proposé dans la page de
scène reprise.

**Vérifications et limites, scène ouverte et mise en page depuis l'aperçu (3 octobre) :** vues contrôlées en 1 440 et 390 px, sans
erreur de console ni débordement horizontal. Rejoués dans l'aperçu local :
texte ajouté dans le tiroir puis retrouvé dans les pages, passage monté,
« placer après le n° 2 » et ses refus, nouvelle page, les deux annulations,
image descendue d'un bloc puis réduite, « Tout annuler », parcours des
problèmes avec « Marquer comme fin », page peu remplie visée, marge refusée.
Sont simulés : le délai de l'aperçu (environ 2,5 s après une frappe, 1,5 s
après une commande), sans valeur de mesure ; l'heure d'enregistrement ;
l'import d'une image ; la feuille d'aventure en image, dessinée pour l'essai.
La maquette ne tient pas les règles de coupure de F11.3 (veuves, orphelines,
césure restreinte) et coupe encore les passages entre paragraphes : le seuil
des pages peu remplies n'y a donc pas valeur d'essai. Dans le livre, les
phrases de choix restent rassemblées à la fin du passage. Les « ajustements
manuels » ne sont plus listés à l'écran, ni les déplacements faits
depuis l'aperçu. Les captures 103 à 111 sont prises avec `cadre=1`, qui
reproduit la fenêtre après le défilement automatique : le navigateur sans
écran ne capture pas une page défilée. Les captures du livre, du partage et
des premières pages du lecteur (24, 26 à 30, 33, 35 à 44, 48, 53, 54, 91 à
93, 102) ont été refaites. Restent à concevoir : la commande pour fixer un
numéro, la pose d'une image depuis la barre, l'image en ligne, et le tiroir
sur une fenêtre de moins de 700 px de haut.

**Vérifications et limites (30 septembre) :** vues contrôlées en 1 440 et 390 px, sans
erreur de console ; correction de « s'épaissi » depuis l'aperçu, refus puis
obtention du PDF définitif, signal « le livre a changé », regroupement de
parties et sortie de périmètre rejoués. La composition est calculée par le
navigateur à largeur fixe puis mise à l'échelle, pour que les coupures ne
dépendent pas de l'écran ; elle coupe les passages entre paragraphes
seulement et ne vaut pas moteur PDF. Restent à concevoir : le choix de la scène d'ouverture, la commande pour fixer
un numéro, l'accès des élèves à l'aperçu et la présentation d'une destination
absente pendant le test.

**Reprises successives.** Ce qui précède décrit l'état actuel ; les paragraphes qui suivent gardent la trace de ce qu'il a remplacé et de ses motifs.

**Première version, 30 septembre :** dispositions proposées le 30 septembre 2026 pour le parcours
validé de [F09](specifications.md#f09--test-de-lecture-et-cohérence-du-récit)
et [F11](specifications.md#f11--composition-et-préparation-du-livre), avec
[F05.1](specifications.md#f051--liaisons-cachées-par-énigme) et les placements
d'images de [F10](specifications.md#f10--illustrations). Elles ne tranchent
aucune question ouverte de ces sections. Pour éprouver les cas, le scénario
compte désormais 40 scènes, dont une énigme (S055 → S062, n° 38 fixé).

**Mise en page depuis l'aperçu, 3 octobre :** dispositions proposées le 3 octobre 2026 pour les décisions du
même jour en [F10](specifications.md#f10--illustrations),
[F11.2](specifications.md#f112--pdf-de-travail-et-pdf-définitif) à
[F11.5](specifications.md#f115--ordre-imprimé-et-numérotation-du-récit-à-choix)
et [F12.1](specifications.md#f121--partager-une-version-du-récit). Elles ne
créent aucune règle. La correction sur place du 30 septembre est retirée de
la maquette. Le porteur valide le 3 octobre l'écran de la scène ouverte à
côté de l'aperçu ; les autres écrans attendent son retour. Pour éprouver les
cas, le scénario reçoit une image pleine page (S026) et, sur demande, une
feuille de cinq sections.

**Destination Livre mise à jour le 3 octobre 2026 :** sur instruction du
porteur, les écrans des décisions du même jour (F10, F11.2 à F11.5, F12.1)
sont ajoutés à la maquette de synthèse ; voir
« Mise en page depuis l'aperçu », aujourd'hui fondue dans cette section.
Ce sont des dispositions proposées. Le porteur valide le même jour l'écran de
la scène ouverte à côté de l'aperçu, après examen de ses captures ; les
autres écrans n'ont pas encore reçu son retour.

**Repris le 3 octobre 2026 :** ces écrans proposaient tout à tout moment.
Leur répartition entre les temps du livre est décrite dans
« Le livre en étapes », aujourd'hui fondue dans cette section.

**Livre en étapes, 3 octobre 2026 :** sur instruction du porteur, la
destination Livre est reprise selon
[F11.6](specifications.md#f116--trois-temps-pour-préparer-le-livre) ; voir
« Le livre en étapes », aujourd'hui fondue dans cette section. Le porteur examine
une première version, la juge trop chargée et décide l'étape d'arrivée, le
PDF de travail à la relecture seulement, les problèmes rangés par temps et la
coche. Il approuve ensuite la ligne d'étapes (« moins encombré ») et demande
l'avertissement et les blancs dans « Mettre en page ». Après examen de ce
temps, il préfère les réglages communs de mise en page dans « Réglages du
livre » plutôt qu'en volets étroits, et retire le nouveau mélange.

**Livre en étapes, statut de la section d'origine :** dispositions proposées pour le parcours guidé de
[F11.6](specifications.md#f116--trois-temps-pour-préparer-le-livre), avec
l'agencement de [F11.5](specifications.md#f115--ordre-imprimé-et-numérotation-du-récit-à-choix)
et le passage suggéré de [F11.3](specifications.md#f113--présentation-commune-du-livre).
Le porteur avait approuvé la ligne d'étapes d'une première version. Après une
critique d'ergonomie (25/40 aux heuristiques de Nielsen, 21/40 pour une
lecture indépendante des captures), il décide un parcours plus guidé :
étapes ouvertes dans l'ordre, tâches, avertissements acceptés, aide à
l'ouverture d'une étape, réglages répartis. Les écrans ci-dessous
appliquent ces décisions. Le porteur leur donne un retour favorable
d'ensemble le même jour (« plus agréable à lire »), sans validation
exhaustive de leurs détails, et demande deux ajustements, faits aussitôt :
les renvois se suivent d'un clic à toutes les étapes, et les tâches « Texte
et pages » et « Pages de début et de fin » prennent toute la largeur.
Après une seconde critique, la disposition est reprise le 4 octobre selon
les décisions du même jour, puis une seconde fois après la troisième
critique ; le tableau ci-dessous décrit ce dernier état, qui a reçu un
retour favorable d'ensemble du porteur, sans validation exhaustive.

**Constats de la critique, à l'origine de cette reprise :** en septembre, un
livre pas encore écrit était présenté comme fautif (« 55 points à corriger »,
« Exclure du livre » sous chaque scène vide) ; le rail listait un inventaire
sans première action ; cinq décomptes différents désignaient les mêmes
problèmes ; une scène vide apparaissait dans quatre listes ; l'ordre des
gestes de mise en page n'était écrit qu'en petits caractères ; « Réglages du
livre » tenait sur 3 650 px, loin de l'aperçu.

**Parcours guidé, 3 octobre 2026 :** le porteur juge ce parcours encore trop
peu clair pour qui découvre l'outil et demande une critique d'ergonomie.
Après discussion, il décide un parcours guidé, consigné en F11.6 : étapes
ouvertes dans l'ordre, tâches, avertissements acceptés, aide à l'ouverture
d'une étape, réglages répartis entre la préparation et « Mettre en page ».
La maquette est reprise le même jour ; le porteur donne à ces écrans un
retour favorable d'ensemble, sans validation exhaustive de leurs détails.

**Seconde critique et reprise, 4 octobre 2026 :** une seconde critique
d'ergonomie mesure la reprise (29/40 pour la lecture informée, 27/40 pour
une lecture indépendante des captures, contre 25 et 21). Le porteur décide
alors, en F09.2, F11.1 à F11.3, F11.5 et F11.6 : défauts d'image traités à
« Relire », tâches sans accordéon, ligne d'étapes allégée, messages courts, retour depuis une
scène ouverte, case « Ne plus afficher » de l'aide, doute sur l'ordre des
passages, « Exclure du livre » dans le menu de la scène. La maquette est
reprise le même jour. Après l'avoir vue, le porteur revient sur deux
points : « Vérifier les chemins » garde l'aperçu, qu'il avait d'abord
retiré, et les deux premières étapes reprennent la colonne à côté de
l'aperçu, la pleine largeur restant à « Mettre en page ». Il juge ces
changements bons dans l'ensemble, sans validation exhaustive, puis
demande : des onglets posés sur le fond à « Mettre en page », une
déclaration de l'adulte pour terminer chacune des deux premières étapes, un
onglet Partage simplifié sans changement de F12.1, et une fin de parcours
qui dit que le livre est fait et donne la suite.

**Troisième critique, 4 octobre 2026 :** les deux lectures rendent les
notes de la deuxième, heuristique par heuristique (29/40 et 27/40) :
l'échelle ne distingue plus rien, et la suite recommandée est un essai par
une personne qui découvre l'outil. Le porteur confirme les choix restés en
proposition et retient cinq améliorations, puis décide, sur sa propre
idée, de ramener « Mettre en page » à deux volets, « Réglages » et
« Aperçu » ; tout est consigné en
[F11.6](specifications.md#f116--trois-temps-pour-préparer-le-livre). La
maquette et ses captures sont reprises le même jour (voir le tableau de
cette section). Le porteur leur donne un retour favorable d'ensemble (« c'est
bien »), sans validation exhaustive de leurs détails, et demande un dernier
point, fait aussitôt : remplacer « Voir l'ordre actuel », qu'il ne comprend
pas, par une explication du mélange et un moyen plus simple de réunir des
parties. Il juge le résultat « beaucoup plus compréhensible » et garde
l'interrupteur sans confirmation préalable.

**Repris dans la maquette le même jour :**

- « Les numéros changent, les renvois suivent. » ; un seul libellé,
  « Garder cet ordre », à la place de « L'ordre me convient encore ».
- Le Suivi filtré et l'écran d'étape fermée nomment les deux issues : finir
  la scène ou l'exclure du livre.
- Une tâche où il n'y a rien à faire reste affichée, cochée ; la liste ne
  change plus d'une visite à l'autre.
- Pas de triangle sur « Vérifier les chemins » tant qu'il reste des scènes
  à finir et rien à corriger.
- « Garder ainsi » pour une image peu définie ; « Sa seule suite est une
  énigme. » partout où l'écran disait « Sortie non assurée » ; une issue
  dite pour un blanc situé à l'intérieur d'un passage.
- L'heure de l'aperçu accordée entre la barre et le pied des pages, à
  chaque moment simulé.
- « Mettre en page » en deux volets, « Réglages » et « Aperçu », décidés par
  le porteur sur sa propre idée ; le bouton d'aller-retour est retiré.

**Dispositions remplacées, gardées pour mémoire :**

- **Destination Livre :** Dans l'en-tête de projet. Depuis le 3 octobre, une seule ligne d'étapes remplace le bandeau « Livre intérieur » et les onglets.
- **Contrôles :** Remplacé par la fiche de l'étape et ses tâches (voir le tableau de cette section). À l'origine, un rail à gauche des pages, au nom du temps en cours : bilan en une phrase, commandes du temps, puis « À corriger avant le PDF définitif », « À vérifier, sans blocage », « À savoir », groupés par nature avec compteur, pour les seuls problèmes de ce temps. Chaque point nomme la scène et propose Voir au n° (défilement vers le passage), Ouvrir la scène et, lorsqu'elle existe, l'action explicite de l'adulte (réintégrer, exclure, marquer comme fin). Rien n'est corrigé automatiquement. Repliable sur téléphone.
- **Composition (répartie le 3 octobre entre la préparation et « Mettre en page ») :** Ordre des passages : d'abord un ruban d'une case par numéro, à la couleur de son chapitre, avec un bouton entre deux parties pour les mélanger ; retiré le 4 octobre au profit d'une liste des parties et d'un interrupteur nommé (voir le tableau de cette section). Ajustements manuels listés, avec ceux non appliqués. Titres de partie et scènes d'ouverture, formule de renvoi (trois cartes avec exemple), marque de fin, pages de présentation en vignettes A5 (titre, auteurs, « Comment lire ce livre », feuille d'aventure, fin), police, taille et alignement, puis « Pages du récit » : bas de page et marges.

### Partage et lecteur en ligne

**Statut :** dispositions proposées le 1er octobre 2026, avec un retour
favorable d'ensemble du porteur le même jour, pour le parcours validé de [F12.1](specifications.md#f121--partager-une-version-du-récit) et
[F12.3](specifications.md#f123--lecture-des-anciens-livres-par-les-autres-classes).
Elles ne créent aucune règle et ne tranchent rien de F12.2 ni de F14 (durée
d'hébergement, lien après la fin d'une offre, conservation des versions,
gratuité). Même scénario de 40 scènes ;
l'avertissement « sortie non assurée » de F09.2 est ajouté aux contrôles du
livre, où S055 le déclenche.

**Onglet Partage simplifié, 4 octobre 2026 :** le porteur le juge « beaucoup
trop compliqué ». Les règles de F12.1 ne changent pas ; l'écran, si. Ce
paragraphe prévaut sur la description de l'onglet dans le tableau
ci-dessous.

- **État :** une phrase, son explication derrière une icône d'information.
  « Mettre à jour le partage » n'est proposé que si la mise à jour est
  possible ; sinon l'écran dit « Mise à jour impossible pour l'instant » et
  donne la raison, avec un lien vers l'étape où elle se traite. Une
  première version montrait un bouton d'apparence active, refusé au clic.
- **Qui peut lire :** deux lignes, « Par un lien » et « À mes classes »,
  chacune avec une phrase et son interrupteur ; le lien, « Copier » et
  « Ouvrir » n'apparaissent qu'une fois activé.
- **Noms affichés :** repliés en une ligne, « Comme dans le livre »,
  avec « Modifier » ; ouverts, ils montrent la ligne de classe et la page
  des auteurs.
- **À côté :** la première page vue par le lecteur, « Prévisualiser », et
  une ligne, « Le partage ne montre jamais le travail de la classe ».
- **Retirés de l'écran :** les paragraphes d'introduction, la carte « Titre
  et sous-titre toujours affichés », la note sur les points à cadrer avec
  l'offre, qui est une note de projet et reste dans les spécifications.
- **Feuille de partage :** le rappel à cocher est gardé tel quel ; la liste
  des vérifications réussies est retirée ; un refus est rangé par étape,
  comme pour le PDF définitif.

Dans l'état partagé, noms repliés, l'écran compte environ 130 mots.

**Aucun objet ajouté au système.** Côté adulte, le partage reprend la fiche à
filet, les réglages et la feuille latérale du livre ; les trois niveaux de
signalement gardent leur rôle (brique : refus, ambre : à vérifier ou à
confirmer). Le lecteur en ligne étend la page blanche du livre à tout
l'écran, en Vollkorn, avec l'ornement de la page de titre et le filet de la
marque de fin. Il se distingue ainsi de la lecture d'essai (barre de
l'application, bureau à la teinte du chapitre, références et tampons) et de
l'aperçu (pages A5 marquées « Version de travail ») : ni barre d'application,
ni couleur de chapitre, ni référence, ni titre de travail.

| Situation | Disposition proposée |
| --- | --- |
| Partage | Volet « Partager » de l'étape « Imprimer et partager » (quatrième onglet de la destination Livre jusqu'au 3 octobre). Fiche « Version partagée » : état en une phrase (pas partagé et pourquoi, à jour, « le livre a changé depuis la version partagée », retiré), puis une ligne disant si cette version et le dernier PDF définitif portent sur le même état. La même phrase, abrégée, figure dans le bandeau « Livre intérieur » sur tous les onglets. |
| Canaux | « Qui peut lire » : lien de lecture et lecture par mes classes, chacun avec son interrupteur, désactivé par défaut et indépendant. Lien actif : adresse, Copier, Ouvrir, rappel qu'il est transmissible et non indexé sans être secret. Classes : classes en cours concernées, renvoi vers « Lectures ». En mode personnel, « À mes classes » est aussi proposé dès que le compte a une classe en cours (F12.3, 16 octobre 2026). |
| Auteurs | « Ce que les lecteurs voient des auteurs » : titre et sous-titre toujours affichés ; ligne « classe ou auteur, année » et page des auteurs affichées par défaut, comme dans le livre, depuis le 3 octobre 2026 ; chacune peut être retirée ou recevoir un texte propre au partage, avec le rappel de la mention imprimée. À droite, la première page vue par le lecteur se met à jour pendant la saisie. Un réglage modifié après le partage s'applique à la prochaine mise à jour, et l'état le dit. |
| Auteurs, précisions du 3 octobre | Ligne de classe et page des auteurs affichées par défaut, « comme dans le livre », chacune avec son interrupteur et son texte propre au partage ; rappel du lien transmissible toujours affiché. Page des auteurs en image : affichée telle quelle, le retrait porte sur la page entière. Sans page des auteurs dans le livre, la ligne le dit et ne propose rien. |
| Partage refusé | Feuille latérale : problèmes bloquants par nature avec accès aux scènes, aucune commande d'ignorance, rappel qu'un PDF définitif n'est pas exigé et que les avertissements d'impression ne bloquent pas. |
| Partage possible | Feuille latérale : conditions vérifiées, avertissement « sortie non assurée » rappelé avec la scène, résumé (contenu daté, lecteurs, auteurs), puis fiche « À relire avant de partager » à cocher ; le bouton reste inactif jusque-là. Prévisualiser d'abord reste possible. |
| Mise à jour | Même feuille : contenu remplacé sous le même lien. Refusée : « Rien ne change pour les lecteurs », motif nommé (scène rouverte, élève qui reprend). |
| Retrait et changement de lien | Confirmations sur place, sans fenêtre : effets décrits avant l'action. L'ancien lien reste listé avec un accès à sa page neutre. |
| Prévisualisation | Le même lecteur, précédé d'un bandeau « Prévisualisation » et d'un retour au partage ; rien n'est partagé. |
| Lecteur, récit à choix | Barre fine : titre du livre, Comment lire, Parcours. Numéro du passage en petit, centré entre deux filets ; titre de partie au-dessus de la scène d'ouverture. Phrases de choix du livre en lignes italiques séparées par des filets, activables en entier ; dans une phrase à plusieurs renvois, chaque numéro est une pastille activable. Fin : marque de fin, Recommencer, puis page des auteurs et page de fin si elles sont partagées. |
| Lecteur, récit classique | Un chapitre par écran, scènes séparées par les trois points du livre, Sommaire, chapitre suivant et précédent. |
| Page neutre | « Ce livre n'est plus partagé », sans titre, classe ni auteurs, y compris dans le titre de l'onglet du navigateur. |
| Lectures (élève) | Entrée « Lectures » dans la barre de l'élève, à côté de « Mon travail ». Les livres proposés sont des objets-livres typographiques ; celui de la classe porte « Écrit par ta classe ». Un renvoi vers « Tester la lecture » distingue la lecture plaisir du playtest. Ouvre le même lecteur, avec un retour vers « Lectures ». |

**Présentation du lecteur arbitrée le 1er octobre 2026**, selon
[F12.1](specifications.md#f121--partager-une-version-du-récit) : retour en
arrière libre, reprise d'une lecture interrompue, « Comment lire ce livre »
propre à l'écran et non modifiable, choix affichés comme dans le livre selon
[F05](specifications.md#f05--retrouver-les-scènes-et-relier-les-choix), un chapitre par écran et pas de marque de fin en récit classique,
rappel à chaque activation d'un canal. Dispositions retenues pour les montrer :

- **Parcours :** liste des passages lus, par numéro et premiers mots, jamais
  par titre de travail ; chacun permet d'y revenir. « Revenir au passage
  précédent » figure sous chaque passage.
- **Reprise :** la première page propose « Continuer au passage n »
  (« Reprendre au passage n » jusqu'à la passe de cohérence) ou
  « Recommencer au début ». La phrase qui disait où la lecture est retenue
  (sur l'appareil, ou avec le prénom) est retirée le 16 octobre 2026, sur la
  remarque du porteur.
- **Phrases de choix :** la lecture d'essai et l'aperçu du livre montrent les
  mêmes phrases ; S051 porte l'exemple à deux renvois. Dans Composition, les
  constructions se cochent sous la formule de renvoi, chacune avec son exemple.
  La copie de la page de scène montre ces phrases à la suite du texte depuis
  le 1er octobre 2026. La saisie d'un choix, son panneau, le repère de liaison
  cachée et les blocs protégés sont proposés en
  [Choix dans la scène et blocs protégés](#choix-dans-la-scène-et-blocs-protégés).
- **Saisie d'une énigme :** encadré pointillé sous le texte, avec la clé de la
  lecture d'essai, un champ numérique et « Y aller ». Mauvaise réponse :
  message ambre sous le champ, qui reste rempli ; la solution n'est pas montrée.

**Vérifications et limites :** vues contrôlées en 1 440 et 390 px, sans
erreur de console ni débordement horizontal ; rejoués : partage refusé puis
obtenu, activation du second canal, mise à jour acceptée et refusée, retrait,
changement de lien, énigme avec 36, 12 puis 38, fin, lecture par Alice,
récit classique et mode personnel. Sont simulés : la non-indexation, la
mémorisation de la reprise et l'invalidation de l'ancien lien. Les captures
du livre et de l'espace élève concernées ont été refaites. Restent à
concevoir : le choix des classes une à une, le réglage des auteurs par
canal, l'état vide de « Lectures » au-delà de sa première esquisse et une
éventuelle illustration de cette page.

**« Aller au passage », construit le 15 novembre 2026**
([F12-AC27](specifications.md#f12-aller-au-passage)) : en tête du menu
« Parcours », sous un libellé « Aller au passage n° », un champ de chiffres
et un bouton fléché, séparés de la liste des passages lus par un filet ; sur
la page de titre, le lien « Aller à un passage », sous « Comment lire ce
livre », qui ouvre le même champ, centré. Le numéro absent se dit sous le
champ, dans le ton de « Ce n'est pas ce numéro. » de l'énigme. Le champ ne
prend pas le curseur à l'ouverture du menu, pour ne pas ouvrir le clavier
d'un téléphone par-dessus la liste.

### Choix dans la scène et blocs protégés

**Statut :** dispositions proposées le 2 octobre 2026 pour le parcours validé
de [F05.2](specifications.md#f052--créer-et-modifier-un-choix-dans-la-scène)
et [F06.1](specifications.md#f061--attribution-des-chapitres-et-profils-de-participation),
avec un retour favorable d'ensemble du porteur le même jour. Elles ne créent
aucune règle. La note de
l'enseignant, retenue dans son principe mais non spécifiée, n'est pas dessinée.
Pour suivre les exemples des critères, Alice a le profil « écriture et
propositions » et Bilal « écriture et organisation » ; Sacha rédige l'énigme
de S055.

**Aucun objet ajouté au système ; un rôle précisé pour la marge.** La marge
rouge de la copie reçoit ce qui n'est jamais imprimé : un pictogramme dit la
nature du bloc (choix, bloc préparé), un crochet encadre le paragraphe
protégé, un « + » discret permet d'écrire entre deux blocs. La saisie et les
réglages d'un choix sont une fiche à filet canard, celui de la décision,
posée dans la copie à l'endroit concerné : ni fenêtre, ni colonne latérale,
qui passe au-dessus du texte sur tablette. Le rouge brique garde son rôle
(bloque le PDF définitif) pour le renvoi vide ; le pointillé et la clé de
l'énigme, déjà employés dans la lecture d'essai, désignent le lien caché.

| Situation | Disposition proposée |
| --- | --- |
| Copie en blocs | Le texte est une suite de paragraphes de récit et de phrases de choix, là où l'auteur les place. Une phrase de choix garde l'italique du livre entre deux filets ; à droite, dans la voix de l'outil, la référence stable de la destination. |
| Créer un choix | `/choix` (petit menu sous le curseur) ou le bouton « Choix » ouvrent la même fiche à l'endroit de l'insertion. Au-dessus, la phrase se compose en pointillé pendant la saisie. Deux champs : « Ce que fait le lecteur », puis « Où mène ce choix ? » avec trois issues en segments. Pied : action nommée selon l'issue, rappel des touches. |
| Scène existante | Recherche dans les titres, consignes et textes, filtre par chapitre (adulte) ou périmètre annoncé (élève), liste avec référence, titre, extrait trouvé, chapitre et numéro ; à droite, aperçu avant de confirmer : chapitre, état, consigne, début du texte, scènes qui y mènent déjà, mention « raccord » pour un autre chapitre. |
| Nouvelle scène | Titre proposé depuis le libellé, chapitre au choix de l'adulte. Après création, une ligne sous la phrase nomme la scène créée, rappelle que l'auteur reste dans sa scène et propose « Ajouter un autre choix » et « Annuler ». |
| À décider plus tard | Avertissement brique dans la fiche ; dans le texte, renvoi vide hachuré et repère « Sans destination ». |
| Réglages d'un choix | Activer la phrase l'entoure de canard et ouvre la fiche dessous : libellé (la phrase se recompose pendant la frappe), destination et « Changer… », forme de la phrase avec « Régénérer » si plusieurs constructions sont cochées et « Personnaliser », « Monter » et « Descendre », « Cacher ce choix (énigme) » pour l'adulte, « Supprimer ». |
| Phrase personnalisée | Le texte de la phrase devient saisissable sur place, numéros d'un seul bloc ; la fiche liste les renvois (destination, libellé facultatif, changer, retirer), « Insérer un renvoi à l'endroit du curseur » et, pour un seul renvoi, « Revenir à la phrase automatique ». Les confirmations (dernier renvoi, retour à l'automatique) s'affichent dans la fiche. |
| Suppression et annulation | Bandeau au pied de la copie : ce qui a été supprimé, le lien retiré, la scène conservée, et « Annuler ». Le même bandeau rend compte d'un choix déplacé, copié ou écarté d'un collage. |
| Lien caché | Forme « Lien caché (énigme) » dans la fiche de création, pour l'adulte seul : destination, puis numéro à garder ou à saisir, avec refus nommant la scène si le numéro est déjà fixé. Dans la copie, zone « Hors du récit · jamais imprimé » sous le texte : repère pointillé avec la destination et « n° 38 fixé » ; ses réglages proposent le numéro, « Proposer comme choix » et le retrait. |
| Élève, écriture et propositions | Ni bouton « Choix » ni `/choix`. Phrase de choix et paragraphe protégé portent un cadenas en marge et une légende courte ; le curseur n'y entre pas, l'élève écrit avant, après et entre deux blocs. |
| Élève, écriture et organisation | Bouton « Choix », destinations limitées à son chapitre, pas de lien caché. Une phrase contenant un raccord reste préparée, avec « autre chapitre » pour seule indication. |
| Élève qui rédige l'énigme | Dans la zone hors récit : « Ton énigme doit conduire au numéro 38 », sans titre ni référence hors de son périmètre, sans commande. |
| Enseignant, paragraphe protégé | Bouton « Protéger » de la barre, qui devient « Retirer la protection » lorsque le curseur est dans un paragraphe protégé ; crochet et cadenas en marge, le paragraphe reste modifiable par l'adulte. Absent en mode personnel ; présent en récit classique. |

**Décision du porteur, 2 octobre 2026 — désigner l'enseignant :** aucun texte
adressé à l'élève ne dit « ta maîtresse » ni « ton maître » : l'adulte peut
être un homme, et le second degré n'emploie pas ces mots. Ces textes
emploient le nom que l'enseignant choisit d'afficher aux élèves et, à défaut,
« ton enseignant(e) », selon
[F01.1](specifications.md#f011--classes-années-et-éventuel-espace-école). La
maquette de synthèse emploie le nom affiché de son enseignante, « Mme
Laurent », depuis le 2 octobre 2026.

**Choix précisés pendant la conception, à confirmer :** le repère d'une
phrase de choix dit « Choix préparé : tu écris autour » plutôt que « préparé
par ta maîtresse », car un camarade au profil d'organisation peut en être
l'auteur ; la création d'un lien caché ne propose que des scènes existantes ;
« Proposer comme choix » reprend le libellé que portait le choix avant d'être
caché et, à défaut, en demande un. Abandonné le 10 octobre 2026 (F05.2) :
un renvoi effacé au clavier dans une phrase personnalisée n'est pas
rétabli ; il s'efface avec le message d'annulation, la confirmation restant
pour le dernier renvoi.

**Vérifications et limites :** vues contrôlées en 1 440 et 390 px, sans
erreur de console ; le seul débordement horizontal relevé vient de la barre
de présentation, hors produit. Rejoués : création par `/choix` au clavier
seul, choix inséré entre deux paragraphes, nouvelle scène, choix sans
destination, libellé corrigé, personnalisation et retour, choix caché puis
proposé, déplacement par « Monter », suppression et annulation ; le graphe
et le livre suivent. La maquette n'est pas le prototype de l'éditeur : les
paragraphes de récit s'écrivent par plages séparées par les blocs, si bien
que la sélection à cheval sur une phrase (F05-AC28) ne se joue pas ; le
presse-papiers est simulé depuis la barre de présentation (choix coupé ou
copié ailleurs, collé dans la scène ouverte). Le livre montre les phrases
automatiques et personnalisées de la scène, mais pas encore leur place entre
deux paragraphes. Restent à concevoir : les liens cachés dans le graphe, la
scène « à vérifier » dans les contrôles du livre après un changement de
numéro fixé, et la note de l'enseignant une fois spécifiée.

### Scènes voisines dans la page de scène

**Statut :** dispositions proposées le 2 octobre 2026, sur instruction du
porteur, pour [F04.3](specifications.md#f043--aperçu-des-scènes-voisines-pendant-lécriture) ;
elles ne créent aucune règle et n'ont pas encore reçu son retour.

**Aucun objet ajouté.** Les extraits prolongent la copie : même feuille, même
marge rouge qui se poursuit, mais sur le papier grisé des surfaces
secondaires, en Vollkorn plus petit et en graphite adouci, séparés du texte
par un pointillé. On lit ainsi d'une traite la fin de la scène précédente, sa
propre scène, puis le début de la suivante, sans confondre ce qu'on écrit et
ce qu'on consulte.

| Situation | Disposition proposée |
| --- | --- |
| Case | « Scènes voisines » dans la barre de la copie, cochée par défaut ; un message rappelle que le réglage vaut pour toutes les scènes de la personne. Absente lorsqu'une scène n'a aucune voisine. |
| Juste avant | Au-dessus du texte : ligne d'outil « Juste avant », onglets ou nom de la scène, tampon d'état et « Ouvrir » ; puis « […] », le dernier paragraphe et, en italique, la phrase de choix qui mène ici avec son numéro. |
| Juste après | Sous le texte : le premier paragraphe, « […] » s'il y en a d'autres, puis la ligne d'outil en dessous, avec les onglets et « si le lecteur choisit « … » », pour que rien ne sépare l'extrait du texte. |
| Plusieurs voisines | Onglets nommés par la référence et le lieu ; la première voisine rédigée est affichée. |
| Voisine vide | Une ligne : référence, titre, « pas encore écrite ». |
| Élève, autre chapitre | Une ligne « Autre chapitre » avec le titre public du chapitre, sans extrait ni lien. |
| Récit classique | Scène précédente et suivante du plan, sans phrase de choix. |

**Vérifications et limites :** vues contrôlées en 1 440 et 390 px ; la
préférence est simulée en mémoire, par personne. Les extraits ne sont pas
affichés pendant la consultation d'une remise, question laissée ouverte en
F04.3. Les captures de la page de scène (12 à 15, 20, 61 à 76) ont été
refaites avec la case cochée, qui est son état par défaut.

### Objets, feuille d'aventure, actions de jeu et dé

**Statut :** dispositions proposées le 2 octobre 2026, sur instruction du
porteur, pour [F04.2](specifications.md#f042--objets-de-lhistoire), avec les
blocs protégés de [F06.1](specifications.md#f061--attribution-des-chapitres-et-profils-de-participation),
les pages de présentation de [F11.4](specifications.md#f114--intérieur-du-livre-pages-de-présentation-et-couverture)
et le lecteur de [F12.1](specifications.md#f121--partager-une-version-du-récit).
Elles ne créent aucune règle et n'ont pas encore reçu le retour du porteur.
Le scénario devient un livre à points de volonté et objets : sept objets, six
formules, sept actions de jeu, une feuille à trois sections et un dé.

**Aucun objet ajouté au système.** L'action de jeu est un paragraphe encadré
d'un filet fin et précédé d'un crayon, en Vollkorn demi-gras et droit : la
même mise en valeur dans la copie, l'aperçu, le PDF, la lecture d'essai et le
lecteur en ligne, sans couleur, lisible en noir et blanc, distincte de
l'italique entre deux filets des phrases de choix. La feuille d'aventure est
une page du livre : imprimée après « Comment lire ce livre », puis sortie du
livre et posée à côté du texte dans le lecteur en ligne, avec les mêmes
titres en petites capitales et les mêmes lignes à remplir. Les listes de la
préparation gardent le filet rose des rubriques du carnet ; la fiche des
formules, qui crée un bloc, porte le filet canard de la décision.

| Situation | Disposition proposée |
| --- | --- |
| Commandes du texte | Taper « / » propose les commandes permises : Choix, Action de jeu, Objet. La barre de la copie porte « Action de jeu » pour qui en a le droit et « Objets » pour toute personne qui écrit, récit classique compris. |
| `/objet` et bouton « Objets » | Fiche volante près du curseur ou sous le bouton : recherche, noms en Vollkorn avec leur description, flèches et Entrée. Le nom s'écrit à l'endroit du curseur comme du texte ordinaire ; une ligne rappelle de corriger « de la clé », « sa clé ». Adulte : « Ajouter un objet à la liste » sans quitter la scène, puis lien vers la préparation. Élève : la même liste, sans ajout, avec « Liste tenue par Mme Laurent ». |
| `/action` et bouton « Action de jeu » | Fiche volante : « Paragraphe vide, à écrire », puis les formules. La formule retenue devient un paragraphe d'action placé après le paragraphe du curseur, modifiable sur place ; dans une formule à compléter, « … » est sélectionné. Adulte : « Ajouter une formule à la liste ». |
| Paragraphe d'action dans la copie | Encadré comme dans le livre, légende « Action de jeu » dans la voix de l'outil. Lorsqu'on y écrit, le cadre passe au canard et une rangée de commandes apparaît dessous : Formules…, Monter, Descendre, Protéger (enseignant), Supprimer. La suppression passe par le bandeau d'annulation de la copie. |
| Élève, écriture et propositions | Ni commande ni bouton d'action. Le paragraphe porte un cadenas en marge et « Action de jeu préparée : tu écris autour » ; le curseur n'y entre pas. Un collage qui en contient une colle le récit et l'écarte, avec un message. |
| Élève, écriture et organisation | Bouton, `/action` et formules ; pas d'ajout à la liste. Une action protégée par l'enseignant reste fermée, avec « Préparé par Mme Laurent ». |
| Préparation | Rubrique facultative « Objets et formules », sur toute la largeur du carnet : à gauche les objets (nom tel qu'il s'écrit, description, Modifier, ajout), à droite les formules montrées dans leur encadré. Le renommage rappelle que les textes écrits ne changent pas. Sans la rubrique : une invitation en pointillé. Récit classique : les objets seuls. |
| Livre, pages de présentation | « Comment lire ce livre » reçoit un second champ « Règles du jeu ». Une carte « Feuille d'aventure » s'ajoute à sa place d'impression, avec l'interrupteur « Dans le livre et en ligne ». |
| Composition de la feuille | La carte ouverte prend toute la largeur : à gauche les sections dans l'ordre (type, titre, puis compteurs avec nom et valeur de départ, ou nombre de lignes imprimées, ou cadre libre), ordre et retrait par boutons, « Ajouter une section » en trois boutons, puis « Dé de la feuille en ligne » : aucun, un ou deux. À droite, la page A5 se recompose pendant la saisie. |
| Page imprimée | Titre centré, sections titrées en petites capitales sur un filet : compteur avec « au départ : 5 » et une case à remplir, lignes pointillées, cadre ligné qui prend la place restante, et la mention « Écris au crayon : tu pourras gommer et rejouer. » |
| Lecteur, grand écran | La feuille est posée à droite du texte, ouverte par défaut et rangeable par « Feuille » dans la barre ; le texte reste centré dans la place restante. Compteur : nom, valeur en grand, « − » et « + » ronds, « − » inactif à zéro. Liste : en badges depuis le 25 octobre 2026 (F04-AC45), un clic raye un badge et « Remettre » le rend, un champ « Écrire… » et un « + » rond au bout ; sous une action qui nomme un objet de la liste, une pastille « + Corde » (« − » pour rayer), cochée en canard pâle une fois faite, qu'un second appui défait (F04-AC44) ; jamais la liste entière des objets. Notes sur papier ligné. |
| Dé | Dans la feuille : faces dessinées, « Lancer le dé », puis « Tu as fait 2 » ou « 3 et 5 : 8 en tout », et le rappel que le dé ne décide de rien. Les choix du passage restent tous activables. |
| Règles | « Règles » dans la barre et « Règles du jeu » au pied de la feuille mènent à « Comment lire ce livre », où les règles de l'adulte suivent le mode d'emploi de l'écran ; « Reprendre au passage n » y ramène, feuille inchangée. |
| Lecteur, 390 px | Barre fixe en bas : « Ma feuille » et le résumé « Volonté 4 · Inventaire 2 ». Elle ouvre une feuille basse couvrant l'écran aux quatre cinquièmes, avec « Ranger ». Retouches du 25 octobre 2026, sur son retour : l'en-tête et « Ranger » restent en haut de la feuille quand on la fait défiler (sur grand écran aussi) ; quand on écrit une ligne, la feuille remonte au-dessus du clavier, la ligne en cours sous les yeux. Barre basse reprise le même jour à sa demande : « Ma feuille » sur une ligne, puis une ou deux valeurs, seulement celles qui tiennent entières, sans points de suspension ; si le livre a un dé, un bouton dé à droite, qui affiche dans le bouton même son dernier lancer (faces et total, son idée), le même que celui de la feuille ; un nouvel appui relance. |
| Livre à choix seuls | Ni feuille, ni dé, ni règles : le lecteur garde sa présentation précédente. |

**Arbitrés par le porteur pendant la conception, le 2 octobre 2026**, et
consignés en F04.2 : aucun, un ou deux dés à six faces ; compteurs par « + »
et « − » avec plancher à zéro ; feuille imprimée après « Comment lire ce
livre ».

**Choix précisés pendant la conception, à confirmer :** sans curseur dans le
texte, le bouton place l'action après le dernier paragraphe de récit, avant
les phrases de choix ; la marge ne reçoit que le cadenas, l'encadré disant
déjà la nature du bloc ; la liste en ligne montre quatre lignes puis
s'allonge ; le nombre de lignes imprimées est un réglage de la section, de 3
à 14, huit dans l'exemple ; « Recommencer » remet la feuille à ses valeurs de
départ sans confirmation, et la première page le dit ; la mention « Écris au
crayon » fait partie du gabarit.

**Décidé après examen, le 2 octobre 2026 :** la lecture d'essai propose la
feuille et le dé, sous le parcours, sans conservation ; les extraits des
scènes voisines ne montrent pas les actions de jeu ; un rappel « Actions de
jeu sans feuille d'aventure » figure au niveau « À savoir » des contrôles du
livre et dans les demandes de PDF définitif et de partage, jamais dans la
scène. **Encore ouvert :** l'effet d'une feuille modifiée après un partage,
simulé par une remise à zéro.

**Vérifications et limites :** vues contrôlées en 1 440 et 390 px, sans
erreur de console. Rejoués dans l'aperçu local : « la lanterne sourde »
ajoutée par `/objet` depuis S051 et inscrite dans le texte, formule retenue
par `/action`, compteur arrêté à zéro, dé lancé, feuille conservée d'un
passage à l'autre, règles ouvertes puis retour au passage, feuille remise à
ses valeurs par « Recommencer ». La conservation de la feuille est simulée en
mémoire ; les protections n'ont aucun contrôle serveur ; le collage d'une
action est simulé depuis la barre de présentation. L'action de jeu se
corrige depuis l'aperçu par l'éditeur de la scène, depuis le 3 octobre 2026.
Les captures de la page de scène, du livre et du lecteur ont été refaites
avec ce scénario, celles de l'onglet Partage et des exports le 3 octobre
2026 ; la capture 16 date d'avant les blocs de la copie. Restent à concevoir : la rubrique dans
l'atelier projeté, une feuille plus longue qu'une page et les autres dés.

## Direction visuelle retenue et déclinaisons à préciser

**Décision confirmée :** une identité chaleureuse inspirée du livre, avec
une direction de carnet d'aventure illustré souhaitée par le porteur pour
les enfants. Les illustrations d'ambiance n'ont pas à correspondre à
l'histoire écrite. Une palette, des typographies et un style d'illustration
sont proposés dans la [maquette de synthèse](#maquette-de-synthèse), sans
être validés.

**Pistes exprimées par le porteur, à préciser :** varier les mondes illustrés ;
proposer un espace personnel plus sobre, éventuellement avec des images
d'aide, et un espace élève plus chaleureux et fantastique. Le dernier point
est tranché le 22 octobre 2026 : voir
[Fantaisie et mascotte](#fantaisie-et-mascotte-22-octobre-2026).

**Recommandation :** décliner la même identité selon l'espace adulte ou élève,
plutôt que selon le seul mode personnel/classe. L'enseignant bénéficie lui
aussi d'un environnement de travail sobre. Conserver les mêmes commandes,
couleurs fonctionnelles et repères ; renforcer l'illustration dans l'accueil
élève et l'alléger autour du texte et de la consigne. Réserver les images
informatives aux endroits où elles expliquent réellement une action.

**Recommandation sur les mondes :** une petite famille d'illustrations de
genres variés, partageant une même palette et une même manière de dessiner.
Les usages décoratifs doivent rester distincts de l'insertion d'une image
dans le livre, même si un fichier est réutilisé. Ne pas ajouter implicitement de sélecteur de thèmes, de génération
d'images à chaque connexion ou de changement aléatoire pendant l'écriture.
Les images de repérage propres au projet sont désormais retenues selon F10.1.
L'attrait pour les élèves devra être
évalué sur les maquettes ; il n'est pas démontré par le seul choix du fantastique.

## Images du projet et repérage

**Décision confirmée :** l'espace de travail peut reprendre des images
stables choisies par l'adulte pour reconnaître l'histoire, les parties et les chapitres,
avec un visuel par défaut. Les règles fonctionnelles de référence sont dans
[F10.1](specifications.md#f101--images-de-repérage-du-projet).

**Recommandation visuelle :** employer l'image choisie dans la vignette de
l'histoire ou du chapitre et, lorsque cela convient, dans un bandeau discret
de son espace de travail. Garder le titre lisible et stable, sans texte de
rédaction posé sur une illustration. Les illustrations génériques proposées
plus haut peuvent servir de repli lorsque le projet n'a pas d'image désignée.
Les maquettes devront montrer ce cas et celui d'une image importée de style
différent ; l'identité du produit doit rester cohérente dans les deux cas.

**Aide à l'illustration — présentation proposée :** conformément à
[F10.2](specifications.md#f102--aide-à-lillustration-par-prompts), prévoir
un bouton secondaire discret, par exemple « Idée d'illustration » avec une
petite icône, dans l'en-tête de la scène ou du chapitre. Il ouvre un panneau
repliable contenant l'idée, le style du projet et le prompt prêt à copier.
Le panneau est fermé par défaut, n'est jamais placé dans le flux du texte et
n'a pas le poids visuel des commandes de rédaction ou de relecture. Le choix
du style et le réglage d'absence du héros, activé par défaut, relèvent
des options du projet, près des images de repérage. Son
emplacement exact reste à éprouver sur la maquette.

**Décision confirmée — couleur de chapitre :** attribuer automatiquement
une couleur une seule fois à la création du chapitre, parmi une petite
palette prédéfinie, puis la conserver jusqu'au changement explicite par
l'adulte dans les options. Le choix initial peut être aléatoire ; il n'est
pas renouvelé à chaque visite. Appliquer une teinte légère au fond
environnant et au bandeau, en conservant des surfaces neutres pour la rédaction
et les consignes. Employer le même repère dans les vues où ce chapitre est
accessible. La couleur accompagne le titre et l'image ; elle ne représente
pas un état de validation et ne doit pas être le seul moyen d'identification.
Plusieurs chapitres peuvent partager une couleur ; son unicité n'est pas un
besoin établi. La première livraison limite le choix à la palette proposée.

Les contrastes devront être vérifiés sur les combinaisons réelles de texte,
commandes et fonds : une couleur très claire ne suffit pas à les garantir.
La couleur de l'espace de travail ne modifie pas la composition du livre.
La palette exacte et l'intensité seront examinées sur les maquettes.

**Critères d'acceptation de présentation :** étant donné un chapitre créé
sans réglage de couleur, lorsque l'utilisateur le quitte puis le rouvre,
alors sa couleur reste identique. Lorsque l'adulte choisit une autre couleur
de la palette, ce repère change dans les vues du chapitre sans changer ses
droits, son état de travail ni la composition du livre.

## Situations d'écran retenues

**Sélection confirmée :**

1. L'enseignant organise une partie et ses chapitres : scènes,
   consignes, attributions et prises en charge ; ce qui reste à préparer.
2. L'enseignant suit le travail et prépare la séance : vue générale et par
   élève, accès effectifs et sélection des fiches pour 25 élèves et 10 postes,
   avec travail papier possible. Le suivi se poursuit après cette première séance.
3. L'élève retrouve son travail après identification et ouvre une scène :
   chapitre accessible, consigne et espace de rédaction.
4. L’enseignant anime la préparation projetée, avec les questions de guidage,
   les échanges IA facultatifs et la synthèse des décisions de la classe.

Ces situations ne fixent ni le nombre de pages ni une étape obligatoire
d'ouverture du projet. Les règles d'accès relèvent de F06 dans les
[spécifications](specifications.md#f06--attributions-accès-et-organisation-de-lécriture).

**Cas à représenter avec les horaires confirmés :** dans les situations 2
et 3, distinguer un chapitre non attribué d'un travail attribué mais
momentanément inaccessible, avec l'horaire de reprise visible. La fin de plage
enregistre le texte en cours puis ferme l'accès selon F06.4 ; un incident
de sauvegarde doit rester visible. Recommandation : prévenir avant la fin de
plage, sans dialogue de prolongation ni nouvel état métier du projet.

La première situation doit éprouver une partie longue, une partie avec un
seul chapitre et des accès différents entre chapitres. La structure
confirmée et les règles sont en
[F03.1](specifications.md#f031--histoire-parties-chapitres-et-scènes).
Les blocs regroupés peuvent simplifier la navigation ; les écrans d'attribution
doivent toujours montrer explicitement le chapitre concerné.
La répartition initiale doit aussi représenter un élève prenant en charge
plusieurs scènes choisies, éventuellement liées, et retrouver cette sélection
dans le suivi. La commande exacte reste à concevoir selon F06.3 ; les repères
de prise en charge ne doivent pas faire croire à un verrou d'écriture.

**Préparation projetée confirmée :** une question principale lisible à distance,
des relances facultatives, la saisie par l'enseignant et la synthèse de ce que
la classe retient. Concevoir pour un écran dupliqué : aucun écran privé de
présentateur n'est requis, et les échanges IA peuvent être discutés à l'écran.
La préparation est unique et sa page accessible uniquement à l'enseignant,
qu'il la renseigne seul ou avec la classe. La projection ne crée pas d'accès
individuel pour les élèves. Les règles et les points ouverts sur le contexte IA et les détails
des chapitres sont en F02/F13.4, sans les dupliquer ici. La vue utilise les
mêmes données que le carnet et la progression reste souple.

**Plan commun et cartes :** la préparation et la page des parties et chapitres présentent
les mêmes parties et chapitres selon F02/F03.1. Les cartes conservent
leurs titres et images, y compris sans attribution ; leur aspect ne doit pas
faire croire que le contenu de travail est accessible. Le visuel par défaut
sert à l'absence d'image, pas à masquer les cartes non attribuées.

**Décision de présentation confirmée :** une seule page rassemble les cartes
des chapitres regroupées par partie ; les détails apparaissent à
l'activation, selon les droits de F03.1. La partie sert d'enveloppe visible,
sans imposer une page intermédiaire de sélection.

**Recommandation de disposition :** un titre de partie et son repère visuel
encadrent un groupe de cartes de chapitres, avec une action principale
claire par carte. Éviter de grandes cartes cliquables contenant d'autres
cartes cliquables : la cible et l'effet du clic deviendraient ambigus.
Le panneau, le dépliage ou la vue de détail restent à choisir sur les maquettes,
ainsi que la présentation de l'absence d'accès et l'activation au clavier.
Le résumé facultatif sert surtout au contexte IA selon F02. Côté élève,
recommandation : le rendre consultable dans le détail sans le placer devant
la consigne ou le texte ni l'afficher sur les cartes visibles de tous.
L'aide aux idées de parties est confirmée en F13.5 et porte sur ce même plan.

**Livrables :** les quatre situations, avec contenu fictif, un projet et un
chapitre vides et l'arrivée d'un élève sans attribution, sont dans la
[maquette de synthèse](#maquette-de-synthèse). Les interactions servent à
examiner la navigation ; les prototypes techniques restent un travail distinct.

## Affichage des scènes dans un chapitre

**Principe confirmé :** vue Scènes par défaut, Graphe complémentaire pour
les récits à choix, puis ouverture du même espace d'écriture. Les règles,
variantes, permissions et critères d'acceptation sont en
[F03.1](specifications.md#f031--histoire-parties-chapitres-et-scènes).

**Direction de présentation retenue :** cartes compactes centrées sur les
repères utiles au travail ; éviter les textes complets et grandes images
répétées sur chaque scène. Le bandeau, l'image et la teinte légère du chapitre
assurent l'ambiance, avec des surfaces neutres pour lire et écrire. Dans le
graphe, conserver les mêmes repères sur les nœuds et des liens dirigés lisibles.
L'éditeur doit laisser de la place à la consigne et au texte, avec un retour
clair au chapitre, sans petite fenêtre superposée au graphe.

**À éprouver sur les maquettes :** densité des cartes, contenant du détail,
placement des commandes et filtres, sélection de plusieurs scènes, navigation
sur petit écran et place éventuelle d'une navigation latérale ou du graphe
à côté du texte. La vue élargie à la partie reste à concevoir selon F03.1.
Ces détails ne sont pas validés par l'accord sur les deux vues.

**Situation à représenter :** dans « La lisière », six scènes dont trois
reliées sont réparties entre Alice et Bilal. Les cartes permettent de retrouver
les prises en charge ; le graphe explique le raccord et la convergence. Les
maquettes doivent rendre lisibles les prises en charge sans suggérer un verrou
d'écriture, selon F06.3, et respecter les limites d'accès dans les raccords.

La lisibilité et les performances d'un graphe chargé restent à éprouver ;
aucun placement automatique avancé n'est validé par cette décision.

## Noms des niveaux narratifs retenus

**Décision confirmée : histoire → parties → chapitres → scènes.** Le
[glossaire](../CONTEXT.md) définit chaque niveau. Les termes reprennent la
métaphore du livre : une partie regroupe et le chapitre constitue l'unité de
travail attribuée aux élèves. La profondeur et les permissions restent celles
de F03/F06 ; aucun niveau n'est ajouté. Cette dénomination n'impose pas de
titres imprimés dans le livre.

## Organisation des pages proposée

**Statut :** organisation proposée à partir des parcours acquis. Le suivi
par projet, la barre du haut globale, l'arrivée dans le dernier projet ouvert
(4 octobre 2026) et la distinction des deux filtres par élève sont confirmés ;
le reste du découpage demeure une proposition, hors éléments déjà validés
explicitement. Une page désigne ici une destination de
navigation ; les onglets, filtres ou panneaux ne fixent ni routes techniques
ni nombre de composants. Les règles de suivi sont en
[F06.5](specifications.md#f065--suivi-du-travail-et-accès-aux-scènes).

| Destination proposée côté adulte | Rôle et organisation |
| --- | --- |
| Mes projets | Retrouver et créer ses histoires personnelles ou de classe, en grandes cartes ; le dernier projet ouvert s'y reprend d'un clic, et son nom figure dans la barre du haut. « Nouveau projet » y crée un projet en trois questions ; sans projet, la page ne propose que « Créer mon premier projet ». |
| Mes classes | Gérer les classes annuelles ; détail de classe pour inscriptions, codes, informations de la classe, horaires et supports imprimés ; fin d'année. Maquetté le 6 octobre 2026. |
| Suivi | Onglet d'un projet : retrouver le travail de ce projet ; vues Scènes et Élèves, filtres selon F06.5. Il n'y a plus de suivi de tous les projets. |
| Préparation du projet | Carnet et atelier projeté utilisant les mêmes informations, sans document séparé. |
| Histoire | Page unique des cartes regroupées par partie ; détail du chapitre, organisation, attributions et accès aux scènes. |
| Scène | Même espace de travail pour préparer les consignes, écrire, relire et corriger, avec commandes adaptées au rôle et à l'état. Le contexte de la partie et du chapitre reste identifiable. |
| Livre | Tester la lecture, contrôler, prévisualiser et corriger, composer, exporter et partager ; découpage proposé en [Destination Livre et lecture d'essai](#destination-livre-et-lecture-dessai) et [Partage et lecteur en ligne](#partage-et-lecteur-en-ligne). |
| Lecteur en ligne | Hors de l'espace de travail : première page, passages ou chapitres, page neutre après retrait. Atteint par le lien de lecture sans compte, ou depuis « Lectures » pour un élève identifié. |

**Navigation, décidée le 4 octobre 2026 :** la barre du haut est globale et
porte le nom du dernier projet ouvert, « Mes projets » et « Mes classes » ;
les onglets Préparation, Parties et chapitres, Suivi et Livre sont ceux de
l'histoire.
Connecté, l'adulte arrive dans son dernier projet, à son dernier onglet. La scène s'ouvre depuis le
récit ou le suivi ; ce n'est pas un second éditeur. Les opérations de classe
ne deviennent pas des réglages propres à chaque histoire. Le mode personnel
n'affiche pas les commandes d'attribution ou de suivi d'élèves dans son projet.

**Côté élève, proposition :** une entrée Mon travail pour retrouver les
scènes autorisées et ses priorités ; accès à la page Histoire pour les cartes
regroupées, puis à la scène pour rédiger et reprendre un texte. L'élève
n'accède ni à la préparation adulte ni à la gestion de classe. La lecture
plaisir reste une destination distincte portant sur les versions terminées,
sans être confondue avec le playtest ou une liste de scènes à corriger ; la
maquette la propose comme entrée « Lectures » de la barre de l'élève.

**Regroupement confirmé pour le suivi :** À valider et À reprendre sont des
filtres, et « préparer la séance » désigne un usage du suivi, sans page
supplémentaire ni fiche pédagogique à remplir.

**Autres regroupements recommandés :** l'atelier est une présentation de la préparation ;
les chapitres se trouvent dans la page Histoire déjà retenue. Le graphe
complète l'organisation du récit. Les fiches s'impriment depuis une sélection
de scènes. Aucun de ces usages n'exige d'emblée une nouvelle entrée permanente.

Ce plan ne compte pas les autres parcours publics, la connexion, le compte et
l'offre commerciale, qui seront précisés dans leurs propres parcours. Les
quatre situations d'écran retenues restent prioritaires pour la conception ;
ce tableau n'autorise ni réalisation de toutes ces pages ni ajout de
fonctionnalités non arbitrées.

## Cohérence dans la durée et travail avec l'IA

Recommandation : définir un petit système de design comprenant couleurs par
usage, typographies, espacements, densités, icônes, composants réutilisables,
vocabulaire des actions et états de sauvegarde/erreur/chargement. Conserver
quelques références visuelles approuvées ; les nouvelles pages doivent reprendre
ces composants et être comparées visuellement aux références. Une couleur ou
un composant supplémentaire doit répondre à un besoin, sans réinventer chaque page.

Vérifier le résultat avec des contenus réalistes : chapitre chargé en scènes,
titre long, consigne et texte longs, projet vide, état interdit ou sauvegarde
en échec. Contrôler navigation au clavier, lisibilité, contrastes et affichage
sur les appareils retenus. Une base de composants ne garantit pas à elle seule
l'accessibilité ni la qualité de l'application assemblée.

## Outillage de conception retenu

Impeccable est installé dans le projet pour Claude Code le 30 septembre 2026,
avec son installateur officiel : skill 4.3.1 et moteur 0.1.5, dans
`.claude/skills/impeccable/`, et ses sous-agents de finition dans
`.claude/agents/`. Son hook de détection automatique n'est pas activé.
Son [SKILL.md](../../.claude/skills/impeccable/SKILL.md) et ses références
accompagnent la conception, la critique et la finition. L'adaptation à nos
documents canoniques est définie dans
[CLAUDE.md](../../CLAUDE.md#conception-visuelle-et-skills-de-design).
Aucun outil de génération d'images n'est disponible : les illustrations sont
générées par le porteur à partir de prompts fournis. Les autres skills de
design examinés restent des alternatives ou des compléments ultérieurs.

## Templates et composants

**Recommandation :** partir des composants shadcn/ui et d'une identité propre,
puis acheter des blocs ciblés si leur adaptation économise réellement du travail.
Un template marketing ne démontre pas son adéquation à un éditeur scolaire.
Comparer source accessible, documentation, compatibilité avec les dépendances
retenues, composants réellement utiles, mises à jour, licence applicable et coût
d'adaptation. Éviter d'assembler plusieurs systèmes concurrents sans nécessité.

**Repères vérifiés le 27 septembre 2026, sans sélection de fournisseur :**

- shadcn/ui fournit le code des composants modifiable et un thème par variables
  communes : [documentation](https://ui.shadcn.com/docs) et
  [thèmes](https://ui.shadcn.com/docs/theming). Ses
  [blocs officiels](https://ui.shadcn.com/blocks) sont proposés gratuitement.
- [Shadcnblocks](https://www.shadcnblocks.com/) propose des composants, blocs
  d'application et templates payants à examiner si un besoin concret le justifie.
  Ce constat n'est pas un audit de leur qualité, maintenance ou adéquation.

Une courte intervention de designer sur la direction artistique et quelques
écrans métier est une autre dépense possible, à comparer à l'achat d'un template.
Ni ce budget ni cette prestation ne sont validés.
