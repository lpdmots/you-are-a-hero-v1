# Application V1

Code de l'application, construit étape par étape d'après le
[plan de réalisation](../docs/plan.md). Les règles sont dans les
[spécifications](../docs/specifications.md), les choix techniques dans
[l'architecture](../docs/architecture.md#réalisation-de-létape-1-9-octobre-2026).

Next.js, React, TypeScript, Supabase (base, comptes) ; Plate pour l'éditeur,
React Flow et dagre pour la vue « Chemins ». Versions figées dans
`package.json` ; `npm ci` les installe telles quelles.

## Où est quoi

| Dossier | Contenu |
| --- | --- |
| `src/domaine/` | Règles sans base : année scolaire, prénoms, identifiant, mot de passe, code, horaires ; plan du récit, visuels, préparation ; texte d'une scène et droits sur ses blocs (`copie.ts`), numéros du livre (`numeros.ts`), chemins d'un chapitre et ce qu'il y a « à regarder » (`chemins.ts`) ; états d'une scène, ce qu'ils changent et où ils se choisissent (`etats.ts`) ; « Mon travail », par urgence (`travail.ts`) ; ce que le Suivi liste, compte et propose (`suivi.ts`) ; fiches de rédaction : ce qui se choisit, les feuilles, le partage, le nombre fixé (`fiches.ts`) ; encouragements : totaux et classement par catégorie (`encouragements.ts`) ; contrôles du livre : chaque point, sa gravité, son étape et sa phrase (`controles.ts`) ; la destination Livre : marques des étapes, tâches, avertissements acceptés (`livre.ts`) ; ce qu'une lecture reçoit d'un livre, son parcours, son énigme, sa feuille, sa reprise (`lecture.ts`) ; la version partagée, ses noms, le code du lien, l'état du partage (`partage.ts`) ; les aides IA : réglages, degrés, plafonds et leurs phrases (`aides-ia.ts`), la différence mot à mot d'une correction (`difference.ts`). |
| `src/serveur/` | Ce qui parle à la base : accès, session de l'adulte, accès de poste, chiffrement ; lectures du récit (adulte, élève), images ; texte des scènes, enregistrement, numéros, scènes voisines (`copie.ts`) ; état, remises et remarques d'une scène (`relecture.ts`) ; ce qu'une fiche de rédaction imprime d'une scène (`fiches.ts`) ; encouragements de l'adulte, et ce que le poste d'un élève en reçoit (`encouragements.ts`) ; ce que les contrôles du livre et la destination Livre lisent (`controles.ts`) ; les aides IA : fournisseurs, modèles et prix, une définition par aide, demande, plafonds et journal (`ia/`). |
| `src/app/` | Pages : entrée enseignant, « Mes projets », « Mes classes », entrée des élèves ; préparation, atelier projeté, parties et chapitres, chapitre et ses chemins, scène, Suivi (`_suivi/`), fiches de rédaction (`fiches/`), destination Livre (`_livre/`), lecture d'essai (`lecture/`) ; histoire, chapitre et scène de l'élève, sa lecture d'essai (`travail/lecture/`). `travail/actions.ts` : ce que fait un élève (prendre, rendre, remettre, retirer sa remise). `copie/` : l'adresse où le texte s'enregistre. `images/` : celle qui sert une image à qui peut la voir. |
| `src/composants/copie/` | La copie d'une scène : l'éditeur (Plate, sur Slate), ses blocs, ses fiches, l'enregistrement automatique. `regles.ts` réunit tout ce qui s'écrit contre Slate. |
| `src/composants/chemins/` | Le schéma de la vue « Chemins » : la place des cartes et le tracé des traits (`disposer.ts`, avec dagre), leur dessin (`Schema.tsx`, avec React Flow). Chargé seulement à l'ouverture de la vue, sur un écran large. |
| `src/composants/lecture/` | La lecture d'un livre, passage après passage : le passage et ses phrases de choix, l'énigme, la feuille d'aventure et le dé, le parcours. Celle de la lecture d'essai, et plus tard du lecteur en ligne ; elle ne charge pas l'éditeur. |
| `src/composants/`, `src/styles/` | Formes communes du système « Cahiers d'aventure ». |
| `supabase/migrations/` | Schéma, droits et règles d'accès de la base. |
| `tests/` | `unitaires`, `base` (contre une vraie base locale), `parcours` (dans un navigateur). |
| `scripts/` | Clés, base locale, sauvegarde, restauration, mise en production. |

## Travailler en local

Docker Desktop doit être ouvert : la base locale de Supabase y tourne.

```bash
npm ci
npm run cles            # une fois : clés locales et fichier production.env
npm run base:demarrer   # base locale (la première fois, quelques minutes)
npm run env:local       # écrit .env.local d'après la base locale
npm run compte:local    # un compte d'enseignant local ; mot de passe dans .compte-local
npm run dev             # http://localhost:3000
```

Les courriels de la base locale (« Mot de passe oublié ») arrivent dans
http://127.0.0.1:54324.

Pour essayer l'application sur un vrai récit, « Les passeurs de brume », l'histoire
de la maquette, se charge dans la base locale pour le compte local : sa classe
d'essai et ses vingt-cinq élèves fictifs, le carnet de préparation, le plan, les
consignes, les textes et les choix (contenu dans `scripts/passeurs-de-brume.ts`).

```bash
npm run histoire:essai                # 40 scènes, dont 15 attendent leur texte
npm run histoire:essai -- --complet   # toutes les scènes écrites
npm run histoire:essai -- --refaire   # la retire, avec ce qui y a été écrit, puis la recharge
```

Pour juger la vue « Chemins » sur autre chose que des chemins très simples, un
chapitre d'essai s'ajoute à cette histoire, dans la base locale seulement : « Le
marais des feux follets », trente-deux scènes et quarante-neuf choix — chemins qui
se rejoignent, retours en arrière, deux fins, un lien caché, deux sorties vers
d'autres chapitres, et chaque cas « à regarder » (contenu dans
`scripts/marais-des-feux-follets.ts`). Il ajoute un choix à la fin de S025, pour
qu'un chemin y arrive.

```bash
npm run chemins:essai                # l'ajoute à « Les passeurs de brume »
npm run chemins:essai -- --refaire   # le retire, avec ce qui y a été écrit, puis le recharge
npm run chemins:essai -- --retirer   # le retire seulement
```

Pour juger « Vérifier les chemins » (destination Livre), un petit livre où figure
chaque cas des contrôles se charge dans la base locale, pour le compte local : « Le
phare aux énigmes », projet personnel de quinze scènes — impasse, choix sans
destination, vers une scène supprimée ou exclue, scène prête mais vide, énigme sans
autre issue au numéro impossible, boucle sans fin, scène où rien ne mène, scène à
finir, actions de jeu sans feuille (contenu dans `scripts/livre-d-essai.ts`).

```bash
npm run livre:essai                # le charge
npm run livre:essai -- --refaire   # le retire, avec ce qui y a été écrit, puis le recharge
```

La même histoire se charge dans la vraie base, pour un compte nommé, une fois son
schéma à jour. Sans `--oui`, la commande dit seulement ce qu'elle ferait. Le mot de
passe de la classe d'essai et les codes des élèves y sont tirés au hasard : ils se
lisent dans « Mes classes ».

```bash
npm run histoire:essai -- --production adresse@du.compte         # dit ce qui serait fait
npm run histoire:essai -- --production adresse@du.compte --oui   # le fait
```

Les histoires de la V0, à lire en exemple, s'importent dans un projet personnel du
compte, lues chez Sanity sans y rien changer : plan, textes, choix, actions de jeu,
images, objets, feuille d'aventure, pages de présentation et numéros du livre
imprimé (`scripts/histoire-v0.ts`, conversion dans `scripts/v0/convertir.ts`). Les
scènes arrivent « prêtes », « Relire » et « Vérifier les chemins » terminées : reste
à juger les images signalées et l'aperçu, puis à partager.

```bash
npm run histoire:v0 -- labyrinthe --essai     # convertit et dit ce qui serait importé
npm run histoire:v0 -- labyrinthe             # dans la base locale, pour le compte local
npm run histoire:v0 -- labyrinthe --refaire   # retire le projet importé, avec ses images, puis le recharge
npm run histoire:v0 -- labyrinthe --production adresse@du.compte --oui
npm run histoire:v0 -- robots                 # « Électro Nick » (« Alerte : Robots Rebelles » dans la V0)
```

« Le labyrinthe oublié » garde les numéros de son livre imprimé. « Électro Nick » ne
les avait pas gardés dans la V0 : la V1 mélange chaque partie, les huit numéros fixés
(énigmes, sauvegardes) tenus. Les corrections faites à la relecture d'une histoire
(énigmes à numéro en liaisons cachées, renvoi resté « [§] », scène sans suite) sont
nommées dans `HISTOIRES`, en tête du script, comme l'étincelle du générateur d'images
effacée du coin de la couverture d'« Électro Nick » (`scripts/v0/marque.ts`).

## Vérifier

```bash
npm run verifier        # types, règles de code, tests du domaine et du chiffrement
npm run test:base       # droits et règles d'accès, contre la base locale
npm run test:livre      # le livre composé par Chromium, relu dans le PDF produit, sans base
npm run test:parcours   # parcours joués dans Chromium, contre l'application compilée (français, langues fermées, 25 minutes)
npm run test:parcours:langues   # les vingt parcours des langues et l'ouverture, langues ouvertes (deux minutes)
npm run captures        # captures des écrans, dans test-results/captures/
```

Chaque test porte l'identifiant du critère d'acceptation qu'il vérifie
(`F06-AC73 — …`). Aucun ne parle à la vraie base : ils refusent de démarrer si
`.env.local` ne désigne pas la base locale.

Chaque test supprime les comptes qu'il a créés, avec leurs classes, leurs élèves
et leurs projets, et échoue s'il n'y parvient pas. Un lancement interrompu peut
en laisser dans la base locale, dont les identifiants de classe restent alors
pris :

```bash
npm run base:purger-essais   # supprime les comptes des tests, pas le compte local
```

### Composer le livre ailleurs (étape 6)

Le livre est composé par Chromium sur le serveur (Paged.js, ADR 0003). La page
`/diagnostic/livre`, fermée en production, compose un livre fabriqué dans le
code — sans la base ni aucune donnée d'élève — et rend ses durées, sa mémoire,
la version de Chromium et l'empreinte de ses pages ; `?pdf=1` rend le PDF.
Deux Chromium donnent les mêmes pages quand l'empreinte est la même.

Pour essayer le Chromium de Vercel sous Linux, dans l'image Lambda d'Amazon
(Docker Desktop lancé) :

```bash
npx esbuild scripts/diagnostic-livre.ts --bundle --platform=node --format=cjs --target=node22 --tsconfig=tsconfig.json --external:playwright-core --external:@sparticuz/chromium --outfile=/tmp/diagnostic-livre.cjs
docker run --rm --platform linux/amd64 -v "$PWD":/app:ro -v /tmp:/sortie -w /app -e NODE_PATH=/app/node_modules -e CHROMIUM_SERVEUR=1 -e AWS_EXECUTION_ENV=AWS_Lambda_nodejs22.x --entrypoint node public.ecr.aws/lambda/nodejs:22 /sortie/diagnostic-livre.cjs /sortie/linux.pdf
```

## Visuels de l'application

Sans image choisie, un projet, une partie ou un chapitre porte un visuel de la
bibliothèque. Pour en ajouter un : déposer `public/illustrations/defaut-<clé>.jpg`
(format 3:2, 1 200 × 800) et sa vignette `defaut-<clé>-v.jpg` (480 × 320, par
`sips -z 320 480`), puis ajouter sa ligne dans `src/domaine/visuels.ts`. Un test
vérifie que chaque visuel de la liste a ses deux fichiers.

## Clés et secrets

Rien de secret n'est dans Git ni ne s'écrit dans une conversation.

- `production.env` : les clés de la vraie application. Cinq lignes se collent
  depuis Supabase, deux sont créées par `npm run cles`. Ce nom est voulu : Next.js
  chargerait de lui-même un fichier `.env.production.local`.
- `CLE_ACCES` chiffre les codes des élèves et les mots de passe de classe. **À
  garder aussi dans un gestionnaire de mots de passe** : sans elle, une sauvegarde
  ne rend pas les codes, et il faudrait en redonner un à chaque élève.
- `CLE_SIGNATURE_POSTES` signe les accès des postes d'élèves. Elle est importée
  une fois dans Supabase : `npm run cle:copier`, puis Project Settings > JWT Keys.
- `ANTHROPIC_API_KEY` et `OPENAI_API_KEY` (étape 8, aides IA) : posées à la main par
  le porteur dans `.env.local`, jamais lues ni affichées ; `npm run env:local` les
  garde quand il réécrit le fichier. Aucun essai automatique ne s'en sert : les tests
  et les parcours imposent `IA_SIMULEE=1` et des clés vides, et les aides rendent
  alors une réponse simulée (`IA_SIMULEE=echec` ou `delai` simulent une panne).
- `ELEVENLABS_API_KEY` (dictée de l'adulte, F07.4) : posée à la main par le porteur
  dans `.env.local` le 9 novembre 2026, jamais lue ni affichée, gardée par
  `npm run env:local` ; une clé à part pour le site, avec sa propre limite de
  consommation chez ElevenLabs. Les essais l'effacent et simulent la dictée comme les
  aides (`IA_SIMULEE`). Sans elle, le micro dit « La dictée n'est pas installée sur ce
  site. » ; en ligne, elle se pose dans l'environnement de Vercel (Production), puis un
  nouveau déploiement.

## Mettre en production

```bash
npm run production:schema            # montre les migrations à appliquer
npm run production:schema -- --oui   # les applique à la vraie base
npm run vercel:env                   # envoie les variables à Vercel, sans les afficher
npm run verifier:production          # contrôle la vraie base, sans rien y écrire
```

Vercel déploie à chaque `git push` sur `main` (dossier racine : `app`).

## Étape 9, lot 1 : le domaine et les courriels

Réglages faits par le porteur, chez les fournisseurs, dans cet ordre ; aucune
clé ne passe dans la conversation. Les règles sont en F14
(`../docs/specifications.md`), le pourquoi dans l'architecture, « Préparation
de l'étape 9 ».

1. **Vercel, les adresses** (fait le 20 octobre 2026). Projet
   `you-are-a-hero-v1`, Settings, Domains : `iletaituneclasse.com` en
   Production (adresse principale, choisie le 20 octobre à la place du `.fr`) ;
   `www.iletaituneclasse.com`, `iletaituneclasse.fr`, `www.iletaituneclasse.fr`,
   `onceuponaclassroom.com` et `www.onceuponaclassroom.com` en « Redirect to »
   `iletaituneclasse.com` (308). Un domaine vers lequel un autre renvoie ne
   peut pas renvoyer lui-même : changer d'abord les cibles, puis l'ancien
   domaine principal.
2. **OVH, la zone DNS de chaque domaine** (fait le 20 octobre 2026) : les
   enregistrements que Vercel affiche (A pour le domaine nu, CNAME pour
   `www`), après avoir retiré le parking d'OVH (A `213.186.33.5`, TXT
   `3|welcome` de `www`, qui empêche le CNAME, CNAME `ftp`). Garder les MX et
   le SPF de la boîte Zimbra.
3. **OVH, l'adresse de contact.** Activer la boîte Zimbra offerte de
   `iletaituneclasse.com`, `contact@iletaituneclasse.com`, et, dans ses
   réglages, faire suivre les messages vers la boîte startfrenchnow. Aucune
   boîte sur le `.fr` ni, avant la version anglaise, sur
   `onceuponaclassroom.com`.
4. **AWS, Amazon SES, région Paris (`eu-west-3`).** Identities, Create
   identity, Domain `iletaituneclasse.com`, Easy DKIM : poser chez OVH, dans
   la zone du `.com`, les trois CNAME donnés. Ajouter dans la même zone un TXT
   `_dmarc` : `v=DMARC1; p=none; rua=mailto:contact@iletaituneclasse.com`. Puis
   « Request production access » (sortie du mode d'essai, accordée par AWS,
   souvent en un jour) ; texte de la demande : « Courriels de service d'une
   application pour enseignants (confirmation d'adresse, mot de passe oublié,
   avis de suppression), quelques dizaines par mois, envoyés seulement à qui
   s'est inscrit ; rebonds et plaintes suivis par la console. » Enfin SMTP
   settings, Create SMTP credentials : garder l'identifiant et le mot de passe
   pour le point 5, sans les coller ailleurs.
   Ajouté le 22 octobre 2026, pour les filtres stricts : dans l'identité,
   « Domaine MAIL FROM personnalisé » `envoi.iletaituneclasse.com` (un MX et un
   TXT `v=spf1 include:amazonses.com ~all` chez OVH, sous-domaine `envoi`), et le
   DMARC passé à `v=DMARC1; p=quarantine; rua=mailto:contact@iletaituneclasse.com`.
5. **Supabase, la vraie base** (tableau de bord du projet), **une fois l'accès
   de production accordé par AWS** — en mode d'essai, SES n'écrit qu'aux
   adresses vérifiées, et « Mot de passe oublié » ne partirait plus :
   - Authentication, URL Configuration : Site URL `https://iletaituneclasse.com` ;
     les Redirect URLs sont données au lot 2, plus bas ;
   - Authentication, Emails, SMTP Settings : Enable custom SMTP, hôte
     `email-smtp.eu-west-3.amazonaws.com`, port `587`, l'identifiant et le mot
     de passe SMTP de SES, expéditeur `ne-pas-repondre@iletaituneclasse.com`,
     nom « Il était une classe » ; puis relever la limite d'envoi
     (Rate Limits, emails) à 30 par heure ;
   - Authentication, Emails, Templates : pour « Confirm signup », « Reset
     password » et « Change email address », coller le sujet et le contenu de
     `supabase/templates/confirmation.html`, `recovery.html` et
     `email_change.html` (sujets dans `supabase/config.toml`).
6. **Vercel, la variable** `ADRESSE_SITE` = `https://iletaituneclasse.com`
   (Production) ; elle passe dans les courriels et l'affiche de la classe.
   Redéployer.
7. **Google, plus tard, au lot 9** : la vérification de la marque demande la
   page d'accueil et la page « Confidentialité » à ce domaine. Ce jour-là :
   Search Console (TXT de vérification chez OVH, zone du `.com`), puis Google
   Cloud, Google Auth Platform, Branding : domaine autorisé
   `iletaituneclasse.com`, page d'accueil, politique de confidentialité,
   conditions, et envoi à la vérification.

## Étape 9, lot 2 : l'inscription publique

En local, `supabase/config.toml` ouvre l'inscription et demande la confirmation de
l'adresse ; les courriels arrivent dans Mailpit (http://127.0.0.1:54324). Après un
changement de ce fichier ou des modèles de `supabase/templates/`, la base locale se
redémarre (`npm run base:arreter`, puis `npm run base:demarrer` : les données
restent).

À la mise en ligne, **après** les réglages du lot 1 (SES en place, sinon les
courriels ne partent qu'à l'équipe du projet), dans le tableau de bord de la vraie
base :

1. Authentication, URL Configuration, Redirect URLs : `https://iletaituneclasse.com/entree/**`
   (remplace `…/entree/confirmer`), en gardant les adresses `vercel.app` sous la même
   forme `…/entree/**`.
2. Authentication, Emails, Templates : recoller « Confirm signup » depuis
   `supabase/templates/confirmation.html` (son lien a changé) ; dans « Magic Link »,
   coller le sujet « Vous avez déjà un compte — Il était une classe » et
   `supabase/templates/compte_existant.html`.
3. Authentication, Sign In / Providers : allumer « Allow new users to sign up » et,
   sous Email, « Confirm email ».
4. `npm run verifier:production` dit alors « Les inscriptions sont ouvertes » et « Une
   adresse se confirme avant d'entrer ».

## Langues : mettre en ligne

La seule marche à suivre de l'ouverture (F16, lot 12, 1er décembre 2026) ; les lots 6 à 11, plus bas, gardent le détail de chaque
réglage et sont cités par « lot 6, point 2 ». **Rien n'est fait.** Deux moments : pousser le code, langues fermées ; puis ouvrir. Chacun à la demande
du porteur. Les commandes se lancent depuis `V1/app`, Docker ouvert ; celles qui touchent à la vraie base reviennent au porteur si le contrôle des permissions les refuse à Claude.

### Avant, sans effet sur le site (le porteur, dans l'ordre qu'il veut)

- [x] **Vercel, la place.** *Fait le 4 décembre 2026 : « 1 day » pour les quatre sortes. Vercel a demandé d'abord l'appli d'authentification (obligatoire pour tous ses comptes au 20 janvier 2027) : posée, codes de secours gardés par le porteur ; adresse du compte passée de celle de son frère à la sienne.* Usage, « Deployment Storage » : l'offre gratuite donne 10 Go pour tous les déploiements gardés, et un dépassement bloque les suivants
  ([documentation](https://vercel.com/docs/deployment-storage)). Chaque déploiement portera environ 660 Mo de fichiers publics (230 aujourd'hui). Settings, Build and Deployment,
  Deployment Retention Policy : passer de 30 jours à 1 jour, pour les quatre sortes ; les trois dernières productions restent gardées de toute façon.
- [x] **Vercel, `onceuponaclassroom.com` et son `www` :** *fait le 4 décembre 2026, les deux répondent 307 (vérifié par `curl`).* Settings, Domains, Edit, « Redirect to » en **307** au lieu de 308 : un 308 reste dans la mémoire des navigateurs qui l'ont vu.
- [x] **Amazon SES et OVH :** domaine d'envoi et `contact@onceuponaclassroom.com` (lot 6, points 1 à 3). *Fait les 3 et 4 décembre 2026 : identité SES `onceuponaclassroom.com` vérifiée (Easy DKIM 2048 et MAIL FROM `envoi`, « Réussi ») ; chez OVH, trois CNAME DKIM, MX et SPF de `envoi`, DMARC `quarantine` ; identifiants SMTP valables pour les deux domaines (`AmazonSesSendingAccess`, `Resource: *`) ; `contact@` par l'offre MX Plan « redirect » d'OVH (Emails, Gérer les redirections) vers `contact@iletaituneclasse.com`, essayée.*
- [x] **Search Console et OVH :** la propriété `onceuponaclassroom.com` (lot 8, point 1). *Fait le 3 décembre 2026 : propriété « Domaine » validée, TXT `google-site-verification` à la racine, à ne pas retirer.*
- [x] **Stripe :** l'accès à Managed Payments (lot 7, points 1 et 2) ; l'essai (points 3 et 4) seulement s'il est accordé. *3 décembre 2026 : Managed Payments activé en mode réel sans examen (catégorie par défaut du compte : SaaS ; premier produit « 100 étoiles », 5 € ponctuel, que le site n'utilise pas ; « Intégration existante ») ; adresse d'assistance déjà `contact@iletaituneclasse.com`. 4 décembre 2026 : activé aussi en mode test ; la clé restreinte réelle a déjà les droits voulus (Checkout Sessions en écriture compris), rien à y ajouter ; essai fait en local avec la clé de test : compte anglais au Royaume-Uni, page de Stripe (Link) en anglais, 5,00 € dont 0,83 € de TVA, retour au site, 30 → 130 ✦, vente notée `marchand`, `GB`, taxe 83 ; réglage local et compte d'essai remis comme avant.*
- [x] **Supabase :** les adresses de retour (lot 6, point 5). *Fait le 4 décembre 2026 : les trois adresses de `onceuponaclassroom.com` ajoutées, Site URL et anciennes adresses gardées.*

### Moment 1 — le code, langues fermées

*Fait le 4 décembre 2026 : vérifications vertes, sauvegarde de la nuit passée et vraie base sauvegardée, les neuf migrations appliquées, `main` poussé en un seul envoi jusqu'à `e2af4f8e`, déploiement « Ready », `verifier:production` en ordre, tour du site fait avec le porteur ; aucune image à compléter pour `bibliotheque:mots` ; les quatre gabarits posés chez Supabase, avec les sujets courts du lot 6, point 4.*

Ce que le site français gagne aussitôt, et rien d'autre : la fiche « Recherche sur Les passeurs de brume » aux bons numéros ; la page « Écrire en langue étrangère », au pied et sous une
question de l'« Aide » ; « Langue et papier » dans « Mon compte », la ligne « Livre en français · Modifier » d'un nouveau projet, « Écrans des élèves en français » d'une classe ; les trois retouches des courriels
(lot 6, point 4) ; la ligne « le pays de l'acheteur » de la Confidentialité. Aucune adresse, aucun lien ni `hreflang` des langues (vérifié, plan, lot 12).

1. *Claude :* `npm run verifier` et `npm run test:base` ; `git status` propre ; `git fetch`, et `origin/main` n'a pas bougé.
2. *Claude ou lui :* la sauvegarde de la nuit est passée (GitHub, Actions) — elle seule garde les images —, puis

   ```bash
   npm run sauvegarder
   ```

3. *Claude ou lui :* les migrations à blanc. Il doit en annoncer **neuf**, dans cet ordre : `langues`, `format_du_papier`, `langue_et_fuseau_des_classes`, `langue_du_livre`, `mots_cles_des_images`,
   `langues_du_livre_principales`, `voie_des_paiements`, `ventes_a_verifier`, `langue_des_livres_publies`. Toute autre liste : s'arrêter.

   ```bash
   npm run production:schema
   ```

   Puis pour de bon. Hors des heures de classe de préférence ; elles prennent quelques secondes, et le site en ligne tient sur la base migrée (joué, plan, lot 12).

   ```bash
   npm run production:schema -- --oui
   ```

4. *Claude ou lui :* **un seul** envoi de `main` (environ 540 Mo ; plus gros fichier 17 Mo ; GitHub refuse un envoi de plus de 2 Gio et un fichier de plus de 100 Mio). À 10 Mbit/s montants, compter huit minutes.
   Un seul, parce que l'offre gratuite de Vercel ne sait revenir qu'au déploiement **précédent** : des envois en tranches effaceraient ce retour.

   ```bash
   git -C /Users/nicou/Projets/you-are-a-hero/V1 push origin main
   ```

   *Si l'envoi casse* (coupure, erreur 408 ou 500) : le relancer ; s'il casse encore, envoyer d'abord les fichiers par tranches dans des étiquettes, que Vercel ne déploie pas (à constater), puis `main`, qui n'a
   plus rien à envoyer, et retirer les étiquettes :

   ```bash
   cd /Users/nicou/Projets/you-are-a-hero/V1 && n=0; for c in $(git rev-list --reverse origin/main..main | awk 'NR%6==0'); do n=$((n+1)); git push origin $c:refs/tags/envoi-$n || break; done
   ```

5. *Lui :* Vercel, le déploiement est « Ready » (45 minutes au plus ; 3 à 5 d'ordinaire).
6. *Claude ou lui :* `npm run verifier:production`.
7. *Les deux, cinq minutes :* l'accueil, l'« Aide », `/bibliotheque`, un livre partagé (son lien), l'entrée de la classe, une scène d'élève, « Imprimer et partager » d'un vrai livre — il ne doit **pas** dire « Le livre a changé depuis le PDF définitif » —, « Mon compte ».
   `https://iletaituneclasse.com/de` et `/library` sont introuvables.
8. *Lui, quand il veut :* **Supabase, les gabarits** (lot 6, point 4) ; les mots-clés de la bibliothèque d'images, payants (0,2 centime par image), à blanc puis avec `--oui` :

   ```bash
   npm run bibliotheque:mots -- --production
   ```

**Retour en arrière du moment 1 :** Vercel, « Instant Rollback » vers le déploiement précédent ; la base reste migrée, l'ancien code y tient. Ensuite, un `git push` ne remplace plus la production : promouvoir un
déploiement à la main (« Promote ») une fois corrigé. Ne jamais restaurer la vraie base pour cela : elle effacerait le travail fait entre-temps.

### Moment 2 — ouvrir

*Fait le 4 décembre 2026 au soir, le jour même du moment 1, sur sa décision : vraie base sauvegardée, douze livres chargés, publiés et posés sur les accueils ; variables, domaines et « Redeploy » chez Vercel ; hook d'envoi allumé et essayé ; inscription allemande essayée (courriel en allemand de `no-reply@onceuponaclassroom.com`, retour au site allemand, Google) ; « Ventes hors de l'Union » allumé. Deux défauts vus à l'ouverture, corrigés et en ligne (`285a4f1e`) : le plan du site des langues en erreur 500 chez Vercel (un dossier `sitemap.xml` sous `[langue]` n'y est pas servi, d'où `[langue]/moteurs/plan-du-site`), et la déconnexion qui ramenait à l'accueil anglais. Search Console (point 10) fait par lui le même soir : les deux plans envoyés, huit demandes d'indexation (quatre accueils, quatre guides) ; le plan des langues affichait « Impossible de récupérer le sitemap » juste après l'envoi, alors qu'il répond bien au robot de Google — à revoir sous deux jours, et à renvoyer s'il reste rouge.*

Le moment 1 est en ligne depuis un jour au moins, sans incident ; les cases « Avant » sont cochées (sans Stripe ni SES, voir plus bas).

1. *Claude ou lui :* `npm run sauvegarder`. Charger les livres, encore privés dans son compte (lot 11) :

   ```bash
   npm run livres:traduits -- --charger --production adresse@du.porteur
   ```

2. *Lui, Vercel, Environment Variables (Production) :* `LANGUES_OUVERTES` = `1`, `COURRIEL_EXPEDITEUR_LANGUES`, `SECRET_COURRIELS_DU_COMPTE` (lot 6, point 6). Elles n'agissent qu'au prochain déploiement.
3. *Lui, Vercel, Domains :* `onceuponaclassroom.com` de « Redirect to » à Production ; `www` renvoie vers `onceuponaclassroom.com`.
4. *Lui, Vercel, Deployments :* « Redeploy » du déploiement de production. C'est l'ouverture. Aucun DNS ne change.
5. *Claude, fenêtre privée :* `onceuponaclassroom.com`, `/de`, `/es`, `/it`, `/help`, `/de/hilfe`, `/de/klasse`, `/robots.txt`, `/sitemap.xml`, `/de/llms.txt` ; le pied de `iletaituneclasse.com` propose les cinq langues, et sa page est
   inchangée ; `view-source` de l'accueil : cinq `hreflang` et `x-default` vers l'anglais.
6. *Lui, Supabase :* le hook d'envoi, aussitôt essayé (lot 6, point 7).
7. *Claude ou lui :* publier les douze livres, puis les poser sur l'accueil (lot 11) ; chaque commande à blanc, puis avec `--oui` :

   ```bash
   npm run livres:traduits -- --publier --production adresse@du.porteur
   ```

   ```bash
   npm run livres:traduits -- --accueil --production adresse@du.porteur
   ```

8. *Lui, un vrai compte :* s'inscrire sur `onceuponaclassroom.com/de` avec une autre adresse ; le courriel est en allemand, de `no-reply@onceuponaclassroom.com`, son lien revient au site allemand ; « Continuer avec Google » de même. Supprimer ce compte.
9. *Lui, administration :* « Ventes hors de l'Union », Allumer, seulement si Stripe a accordé Managed Payments (lot 7, point 7).
10. *Lui, Search Console :* les plans de site et l'indexation (lot 8, points 2 et 3).

**S'il manque une case « Avant » :** sans SES, ne pas poser `COURRIEL_EXPEDITEUR_LANGUES` ni allumer le hook — les courriels partent, traduits, de `ne-pas-repondre@iletaituneclasse.com` ; sans Stripe, laisser l'interrupteur éteint — hors de l'Union, « pas encore
dans ce pays », sauf un compte français ; sans Search Console, rien ne manque au visiteur.

**À constater les jours suivants :** le premier achat d'un compte d'une autre langue et son avis (Stripe, Webhooks, 200) ; la sauvegarde de la nuit (elle télécharge maintenant un dépôt de 1,3 Go) ; Vercel, Usage : place et transfert (100 Go par mois,
soit environ 6 000 lectures complètes d'une vidéo de 17 Mo ; au-delà, le site est mis en pause) ; Search Console, les pages indexées sous quelques semaines.

**Refermer les langues :** dans cet ordre, Supabase (hook éteint, si l'incident vient des courriels), Vercel (`LANGUES_OUVERTES` effacée, « Redeploy » ; ou « Instant Rollback » si l'ouverture est le dernier déploiement), Domains
(`onceuponaclassroom.com` « Redirect to » `iletaituneclasse.com`, 307), administration (« Ventes hors de l'Union » éteint, retirer les livres traduits qu'on ne veut plus montrer). Rien ne se perd : les comptes des autres langues entrent par `iletaituneclasse.com/entree` et y
gardent leurs écrans et leurs livres ; seules les affiches de classe déjà imprimées en `onceuponaclassroom.com/…` ne mènent plus à l'entrée.

**Plus tard, si la place ou le transfert coince :** les vidéos (540 Mo) hors du déploiement, que Vercel recommande de ne pas y mettre
([documentation](https://vercel.com/docs/deployment-storage/optimize)) ; son stockage Blob gratuit, 1 Go et 10 Go de transfert par mois, serait dix fois plus étroit que l'offre actuelle.

## Langues, lot 6 : les courriels et les comptes

Les courriels du site et du compte partent dans la langue du compte (F16.9, F16-AC31).
Leurs textes sont dans `src/langues/messages/<langue>/courriels.ts`. Les quatre gabarits
de Supabase s'écrivent d'après eux, et leurs sujets dans `supabase/config.toml` :

```bash
npm run courriels:gabarits
```

Supabase n'a qu'un expéditeur par projet et ne sait pas poser d'adresse de réponse. Pour
que les courriels du compte partent de `onceuponaclassroom.com`, l'application tient le
hook d'envoi de Supabase (`src/app/courriels/compte/route.ts`). Éteint, Supabase envoie
ses gabarits, dans la bonne langue, depuis `ne-pas-repondre@iletaituneclasse.com`. Allumé,
**tous** les courriels du compte passent par l'application, français compris, les mêmes.
En local le hook reste éteint : les gabarits arrivent dans Mailpit.

Réglages à faire par le porteur, dans cet ordre. Aucune clé ne passe dans la conversation.
**Les points 1 à 4 peuvent se faire avant l'ouverture, sans effet sur le site français ;
les points 5 à 8 se font à l'ouverture, à leur place dans [« Langues : mettre en ligne »](#langues--mettre-en-ligne).**

1. **AWS, Amazon SES, région Paris (`eu-west-3`).** Identities, Create identity, Domain
   `onceuponaclassroom.com`, Easy DKIM (RSA 2048). Dans l'identité, « Custom MAIL FROM
   domain » : `envoi.onceuponaclassroom.com`, en cas d'échec du MX « Use default MAIL
   FROM ». L'accès de production vaut déjà pour toute la région, et les identifiants SMTP
   actuels servent aux deux domaines (s'ils étaient limités à une identité, la console
   IAM le dit : à élargir).
2. **OVH, zone DNS de `onceuponaclassroom.com`.** Ajouter, sans toucher aux
   enregistrements de Vercel (A et `www`) :

   | Type | Sous-domaine | Valeur |
   | --- | --- | --- |
   | CNAME (trois) | `<jeton>._domainkey` | à lire dans la console SES (`<jeton>.dkim.amazonses.com` ou sa forme régionale) |
   | MX | `envoi` | priorité 10, `feedback-smtp.eu-west-3.amazonses.com.` |
   | TXT | `envoi` | `v=spf1 include:amazonses.com ~all` |
   | TXT | `_dmarc` | `v=DMARC1; p=quarantine; rua=mailto:contact@onceuponaclassroom.com` |

   Attendre « Verified » dans SES, pour le DKIM et pour le MAIL FROM.
3. **OVH, `contact@onceuponaclassroom.com`.** Sur ce domaine, activer l'offre de courriel
   (gratuite avec le domaine, à lire dans la console), créer une redirection de
   `contact@onceuponaclassroom.com` vers `contact@iletaituneclasse.com`, sans copie locale.
   Poser les MX et le SPF qu'OVH affiche pour le domaine nu (souvent `mx1.mail.ovh.net`,
   `mx2`, `mx3`, et `v=spf1 include:mx.ovh.com ~all` ; à lire dans la console). Écrire à
   cette adresse depuis une autre boîte, pour vérifier.
4. **Supabase, les gabarits** (Authentication, Emails, Templates) : recoller le sujet et le
   contenu de « Confirm signup » (`confirmation.html`), « Reset password »
   (`recovery.html`), « Change email address » (`email_change.html`) et « Magic Link »
   (`compte_existant.html`) ; les sujets sont dans `supabase/config.toml`, sans leurs
   apostrophes. **Supabase refuse un sujet de plus de 255 caractères** (ceux de `config.toml` en
   font 440 à 520) : y coller une forme courte, français pour un compte français, anglais pour les autres, par exemple
   `{{ if eq (printf "%v" .Data.langue) "en" "de" "es" "it" }}Choose a new password — Once Upon a Classroom{{ else }}Choisir un nouveau mot de passe — Il était une classe{{ end }}`.
   Le corps reste en cinq langues ; une fois le hook allumé (point 7), les gabarits ne servent plus que de secours. Posés ainsi le 4 décembre 2026. Un compte français lit les mêmes courriels qu'avant, à trois
   retouches près, qu'il a demandées : le pied sur une ligne de plus, la phrase du lien à
   copier qui ne se coupe plus au milieu d'un mot, et les deux liens du changement d'adresse.
5. **Supabase, les adresses de retour** (Authentication, URL Configuration) : garder Site URL
   `https://iletaituneclasse.com` et les Redirect URLs d'aujourd'hui, ajouter
   `https://onceuponaclassroom.com/entree`, `https://onceuponaclassroom.com/entree/**` et
   `https://onceuponaclassroom.com/*/entree`. (Sans effet avant l'ouverture, elles peuvent
   se poser plus tôt.)
6. **Vercel.** Settings, Domains : `onceuponaclassroom.com` passe de « Redirect to » à
   Production ; `www.onceuponaclassroom.com` renvoie vers `onceuponaclassroom.com`.
   Environment Variables (Production) :
   - `LANGUES_OUVERTES` = `1` (l'ouverture elle-même) ;
   - `COURRIEL_EXPEDITEUR_LANGUES` = `Once Upon a Classroom <no-reply@onceuponaclassroom.com>`
     (seulement une fois le point 1 vérifié) ; tant qu'elle manque, tout part de l'expéditeur
     français, sans adresse de réponse ;
   - `COURRIEL_CONTACT_LANGUES`, facultative, vaut `contact@onceuponaclassroom.com` ;
   - `SECRET_COURRIELS_DU_COMPTE` : une chaîne qu'il tire lui-même par la commande
     ci-dessous, et qu'il garde pour le point 7.

   ```bash
   echo "v1,whsec_$(openssl rand -base64 32)"
   ```

   Redéployer.
7. **Supabase, le hook d'envoi** (Authentication, Hooks, « Send Email hook », HTTPS), **après
   le redéploiement du point 6** : adresse `https://iletaituneclasse.com/courriels/compte`,
   secret du point 6, allumé. Aussitôt, « Mot de passe oublié » depuis un compte français,
   puis depuis un compte d'une autre langue : les deux courriels arrivent, le second de
   `no-reply@onceuponaclassroom.com`, sa réponse vers `contact@onceuponaclassroom.com`. Si
   l'un manque, éteindre le hook : les gabarits reprennent aussitôt.
8. **Google** (Google Auth Platform) : rien à changer pour que la connexion marche depuis
   `onceuponaclassroom.com` — l'adresse de retour déclarée chez Google est celle de Supabase,
   la même pour les deux sites. Le nom de l'écran reste « Il était une classe » dans toutes
   les langues : un projet Google n'a qu'une marque, et la changer rouvrirait la vérification
   obtenue le 10 novembre 2026. Facultatif : Branding, domaine autorisé
   `onceuponaclassroom.com` (à vérifier d'abord dans Search Console, lot 8) ; Google peut
   alors demander une nouvelle vérification.

## Langues, lot 7 : le paiement

La page de Stripe est dans la langue du compte, le prix en euros (F16-AC29). Hors de l'Union,
la vente passe par Stripe Managed Payments (« Sold through Link »), qui se charge de la taxe
du pays (F16-AC30) ; règle des pays dans `src/domaine/pays-de-vente.ts`. Interrupteur « Ventes
hors de l'Union », dans l'administration, **éteint**. Essai, Stripe simulé :

```bash
LANGUES_OUVERTES=1 npm run captures -- langues-paiement
```

Réglages à faire par le porteur, dans cet ordre, aucune clé dans la conversation. **Les points
1 à 4 peuvent se faire avant l'ouverture, sans effet sur le site français ; les points 5 à 7 se
font à l'ouverture, à leur place dans [« Langues : mettre en ligne »](#langues--mettre-en-ligne).** L'acceptation des conditions de Stripe revient à la
micro-entreprise.

1. **Stripe, mode réel, l'accès.** Ouvrir https://dashboard.stripe.com/settings/managed-payments :
   la page propose-t-elle d'activer Managed Payments, ou dit-elle que le compte n'y a pas
   accès ? Si elle demande ce qui se vend : « étoiles, des crédits d'aide par IA utilisables
   seulement dans l'application, ni cessibles ni échangeables contre de l'argent », code de taxe
   `txcd_10105001` (AI as a Service, cloud, personal use). En cas de refus, s'arrêter là : le
   dire, Paddle serait étudié. Activer ne change rien aux ventes actuelles : chaque session le
   demande.
2. **Stripe, Settings, Business, Public details :** l'adresse d'assistance à jour. Link y écrit,
   et peut rembourser seul sans réponse sous 48 heures.
3. **Stripe, mode d'essai.** Activer Managed Payments de même en mode d'essai ; avec une clé
   d'essai (`sk_test_…`) dans `.env.local`, allumer l'interrupteur dans l'administration
   locale, acheter une recharge depuis un compte anglais (pays : Royaume-Uni) avec la carte
   `4242…`. À regarder : la page en anglais, la taxe comprise, le retour, les 100 ✦, et dans
   l'administration la taxe retenue.
4. **Stripe, la clé restreinte** (`rk_…`) : sa compatibilité n'est pas documentée. Refaire
   l'achat du point 3 avec une clé restreinte d'essai aux mêmes droits que la vraie
   (Checkout Sessions en écriture) ; si Stripe la refuse, le journal du serveur nomme le droit
   qui manque (« Stripe : session refusée… »), à ajouter à la vraie.
5. **Migrations `voie_des_paiements` et `ventes_a_verifier`,** avec les autres, avant le code.
6. **Rien à changer** au webhook (même compte, mêmes événements, même adresse) ni à la clé,
   sauf le point 4. Les factures de la vente directe restent réglées dans « Invoices », celles
   du marchand partent de Link.
7. **Administration, « Ventes hors de l'Union » : Allumer,** seulement si le point 1 est acquis.
   Éteint, langues ouvertes, les acheteurs hors de l'Union lisent « pas encore dans ce pays »,
   sauf un compte français, qui achète en direct comme avant.
   Après la première vente : Stripe, Développeurs, Webhooks, l'avis est reçu (200).

Pour la comptabilité : Stripe émet des factures pour le compte de la micro-entreprise
(autofacturation, dans le tableau de bord), et retient la taxe sur chaque vente du marchand.

## Langues, lot 8 : les pages publiques

Les textes des pages publiques sont dans `src/langues/pages/<langue>/`, un fichier par page
(`src/langues/pages/fr/` est la source ; le texte français du guide reste écrit par
`npm run guide:texte`, les textes juridiques français dans `src/domaine/textes-publics.ts`, et
font foi). La bibliothèque et ses fiches sont dans le catalogue `bibliotheque`. Le domaine des
langues a ses propres `llms.txt` (un par langue), `robots.txt` et `sitemap.xml`
(`src/app/[langue]/moteurs/`) ; ceux du site français restent à la racine.

Ce qui n'existe pas encore dans une langue ne s'y montre pas, et y paraît seul quand on le
déclare :

- une vidéo de l'« Aide » : sa clé dans `CLES_POSEES` (`src/domaine/tutos.ts`), ses fichiers
  dans `public/tutos/<langue>/` ; la visite : `VISITES` (`Accueil.tsx`) ;
- les documents : parus dans les quatre langues au lot 9 (plus bas) ;
- une capture : posée avec ses dimensions dans `src/langues/pages/captures.json` par

```bash
npx playwright test --config playwright.local.config.ts langues-publiques
```

Relire les pages rendues, avec le contrôle des mots français et des liens hors de la langue :

```bash
npx playwright test --config playwright.local.config.ts langues-pages-publiques
```

Les deux tournent contre le serveur local, sans aucun appel d'IA (`LANGUE=de` pour une seule
langue ; `VUE=suivi` pour quelques captures).

Réglages à faire par le porteur. **Le point 1 peut se faire avant l'ouverture, sans effet ; les
points 2 à 4 après l'ouverture, à leur place dans [« Langues : mettre en ligne »](#langues--mettre-en-ligne).**

1. **Search Console** (https://search.google.com/search-console) : « Ajouter une propriété », type
   « Domaine », `onceuponaclassroom.com`. Google donne une ligne `google-site-verification=…`.
   **OVH**, zone DNS de `onceuponaclassroom.com` : un enregistrement TXT, sous-domaine vide, cette
   ligne pour valeur, à côté des autres TXT (le SPF du lot 6 n'est pas remplacé). Attendre
   quelques minutes, puis « Vérifier ».
2. **Search Console, la même propriété** : Sitemaps, ajouter
   `https://onceuponaclassroom.com/sitemap.xml`. Dans la propriété française, renvoyer
   `https://iletaituneclasse.com/sitemap.xml`, qui porte alors les sœurs de chaque page.
3. **Contrôle, dans un navigateur :** `https://onceuponaclassroom.com/robots.txt`, `/llms.txt`,
   `/de/llms.txt` s'ouvrent ; « Inspection de l'URL » sur `https://onceuponaclassroom.com/de`
   donne la page allemande comme adresse canonique ; « Demander une indexation » pour les quatre
   accueils et les quatre guides.
4. **Bing Webmaster Tools** (facultatif) : importer la propriété depuis Search Console.

## Langues, lot 9 : les documents à imprimer

Une seule source par document, la page française de `ressources/<nom>/` (à la racine du dépôt) ; ses textes dans une
autre langue sont dans `ressources/langues/<langue>/<nom>.txt` : sous chaque ligne `fr:`, la rédaction. `∅` retire l'élément
dans cette langue ; une ligne `de-livres:` prend la place de `de:` une fois les livres d'exemple traduits (lot 11). Un
texte français changé demande sa rédaction dans les quatre langues : le compositeur refuse un texte manquant.
Les programmes ont une source par pays (`ressources/programmes-allemagne/`…), leurs citations dans `citations.json`.

Depuis la racine du dépôt (`V1/`) :

```bash
node ressources/composer.mjs lecon-1-livre-jeu --langue de
```

écrit les PDF et la vignette dans `app/public/ressources/de/`, sous les noms de `src/domaine/ressources-noms.json` (A4, et
Letter en anglais et en espagnol). Pour relire sans rien écrire dans `public`, en images couleur et gris :

```bash
node ressources/composer.mjs lecon-1-livre-jeu --langue de --controle-seul /tmp/relire
```

Après une retouche de la source française, le catalogue à compléter :

```bash
node ressources/extraire.mjs lecon-1-livre-jeu de
```

Les captures de « J'écris sur le site », contre le serveur local (`LANGUE=de` pour une seule langue) :

```bash
npx playwright test --config playwright.local.config.ts langues-fiche-eleve
```

Retouches de mise en page propres à une langue : `ressources/commun/langues-<langue>.css` ; communes : `langues.css`. Les
pages rendues se relisent par `npx playwright test --config playwright.local.config.ts captures/ressources`. Au lot 11 :
`src/domaine/livres-traduits.json`, puis recomposer `deroule-du-projet`, `recherche-livre-jeu`, `recherche-bouquin` et
`recherche-passeurs` (voir le plan, lot 9) — fait le 1er décembre 2026. Rien à régler chez un fournisseur. Le numéro d'un passage cité (`.numero`) d'un livre
dont l'ordre différerait dans une langue se règle par une ligne du catalogue (`fr: 15` / `de: 12`) ; aucune n'en a besoin.

## Langues, lot 11 : les livres d'exemple et la bibliothèque

Une seule structure et un seul jeu d'images par livre, l'instantané français (`scripts/exemples/<livre>/livre.json`) ; par langue, ses textes et sa
couverture dans `scripts/exemples/<livre>/langues/`. Les clés se lisent : `S012.p3`, `S012.choix1.libelle`, `S012.choix2.phrase` ({1} tient la place du numéro).

```bash
npm run livres:exemple -- passeurs --langue de              # charge le livre allemand en local (--refaire le remplace)
npm run livres:exemple -- passeurs --langue de --controler  # ce qui manque aux textes, sans base
npm run livres:exemple -- passeurs --langue de --exporter   # garde ce qui a changé dans l'application (textes, réglages, couverture)
npm run livres:exemple -- passeurs --langue de --comparer   # en quoi la base diffère de l'instantané, sans rien écrire
npx tsx scripts/exemples/lisible.ts passeurs-de-brume de    # le livre tel qu'on le lit, vrais numéros (--arrivees : sous la fin des passages d'avant)
npx tsx scripts/exemples/a-traduire.ts passeurs-de-brume de # après une retouche du français : ajoute les clés manquantes, sans rien effacer
npm run livres:traduits -- --charger --publier --accueil    # les douze d'un coup, en local ; « --langue de » pour une langue
```

Un texte français retouché dans un instantané fait échouer `livres-traduits.test.ts` tant que les quatre langues n'ont pas été revues (`a-traduire.ts` remet l'empreinte).
La couverture, les contrôles, l'aperçu et le PDF d'un livre traduit, par les fonctions du serveur : `scripts/exemples/atelier-langues.ts` (la couverture est un vrai appel,
environ 3 centimes). Les écrans : `npx playwright test --config playwright.local.config.ts langues-bibliotheque`.

**Mise en ligne :** à quel moment lancer ces commandes, « Langues : mettre en ligne », moment 2. Chacune sans `--oui` dit ce qu'elle ferait : `--charger` (environ 50 Mo d'images, cinq minutes), après le code du
moment 1, l'ancienne page montrant les livres traduits au milieu des français ; `--publier`, à l'ouverture, la bibliothèque française gagnant aussitôt « Autres langues » ; `--accueil` pose « Les passeurs » et le hérisson.

`--publier` fige chaque livre comme « Proposer », refuse celui qu'une étape bloque, et publie **sans la relecture de l'IA ni la file**, comme `bibliotheque:accueil`. Par l'écran, ce
serait douze propositions, douze relectures payantes (0,04 dollar mesuré pour le hérisson, environ 0,6 dollar estimé pour les douze) et douze clics « Publier ». Une commande relancée ne refait pas ce qui est fait ;
`--charger --refaire` supprime le projet, donc sa publication et ses cœurs.

Au porteur seul : lancer ces commandes si le contrôle des permissions les refuse à Claude ; faire le PDF définitif d'un livre s'il veut l'imprimer ; changer les livres de l'accueil (administration, « Livres de
l'accueil », deux par langue). Les couvertures sont en qualité « Pour le site » (1 024 × 1 440) : pour un imprimeur, la recréer « Pour imprimer ». Après coup : `/bibliotheque` et `/de/bibliothek`, et l'accueil (copie en cache, cinq minutes).

## Les deux livres de sa classe, traduits (4 décembre 2026)

« Le labyrinthe oublié » et « Électro Nick », écrits par ses CE2-CM1-CM2 de Müllheim et publiés en français, traduits en anglais, allemand, espagnol et
italien pour la bibliothèque des langues. Même mécanique que les livres d'exemple (« Langues, lot 11 »), dans `scripts/livres-de-la-classe/<livre>/` : l'instantané
français, exporté de la vraie base en lecture seule, et `langues/<langue>.json`. Les consignes ne se traduisent pas (`sansConsignes`), le texte mis en forme par les
élèves se traduit balisé (`<b>`, `<i>`, `<u>`). « Écrit par des élèves de…, traduit du français » est la ligne de la classe, sur la page de titre ; leurs adresses et
présentations sont dans `scripts/livres-de-la-classe/presentations.ts`. Ce ne sont pas des livres d'exemple du site : ni accueil, ni « Aide ».

```bash
npm run livres:exemple -- labyrinthe --langue de --controler   # ce qui manque aux textes, sans base (« electro » pour l'autre)
npx tsx scripts/exemples/lisible.ts ../livres-de-la-classe/le-labyrinthe-oublie de   # le livre tel qu'on le lit
npm run livres:traduits -- --classe --charger --publier        # les huit, en local
npm run livres:exemple -- labyrinthe --exporter --production adresse   # l'instantané français repris de la vraie base, en lecture seule
```

**Mise en ligne, à sa demande seulement.** Aucun déploiement : les commandes écrivent dans la vraie base, le site lit la bibliothèque. Aucune relecture de l'IA (le
« Proposer » de l'écran en lancerait huit, payantes).

1. *Claude ou lui :* `npm run sauvegarder`.
2. *Claude ou lui :* charger les huit livres sur son compte, encore privés (environ 50 Mo d'images par langue, quelques minutes) — à blanc, puis avec `--oui` :

   ```bash
   npm run livres:traduits -- --classe --charger --production adresse@du.porteur
   npm run livres:traduits -- --classe --charger --production adresse@du.porteur --oui
   ```

3. *Claude ou lui :* les publier — à blanc (il dit les huit adresses), puis avec `--oui` :

   ```bash
   npm run livres:traduits -- --classe --publier --production adresse@du.porteur
   npm run livres:traduits -- --classe --publier --production adresse@du.porteur --oui
   ```

4. *Claude, fenêtre privée :* `onceuponaclassroom.com/library` (« The Forgotten Labyrinth », « Electro Nick »), `/de/bibliothek`, `/es/biblioteca`, `/it/biblioteca` ; un livre
   ouvert jusqu'au premier choix ; sur `iletaituneclasse.com/bibliotheque`, « Autres langues » les montre aussi.

**Faite le 5 décembre 2026, à sa demande :** vraie base sauvegardée (`sauvegardes/2026-12-05-10-44`), les huit livres chargés et publiés, vus en ligne dans les quatre
bibliothèques (couvertures traduites, ligne de la classe, lecture). Le rayon « Autres langues » ne filtre pas en ligne, pour tous les livres : `?langue=autres`
est ignoré (les autres filtres marchent), écrasé chez Vercel par le segment interne `[langue]` ; corrigé le même jour (`?rayon=autres`), en ligne jusqu'à `e2cf15ce`, vu en ligne sur les deux domaines. Corrigé depuis dans les fichiers, pas encore en
ligne : un point en double dans une citation du labyrinthe espagnol et italien (« …ficha.». » devenu « …ficha». »), qui partira au prochain chargement.

Une commande relancée ne refait pas ce qui est fait ; `--charger --refaire` supprime le projet, donc sa publication et ses cœurs.

Les images qui portent un texte à lire pour jouer (panneaux, énigmes, tableaux, fiches) et les couvertures sont refaites dans chaque langue, la même image avec seuls
les mots changés (décidé par lui le 5 décembre 2026, après un essai) : textes dans `<livre>/langues/images-<langue>.json`, images dans `<livre>/langues/<langue>/`.
Une image à refaire se supprime, puis (vrai appel, 2 à 5 centimes) :

```bash
npx tsx --conditions=react-server scripts/livres-de-la-classe/refaire-les-images.ts electro de 190.jpg   # refaite d'après son texte
npx tsx --conditions=react-server scripts/livres-de-la-classe/refaire-les-images.ts electro de --poser   # inscrite dans de.json
```

## Étape 9, lot 3 : les étoiles

Les valeurs de l'offre sont dans la table `reglages_application` (une ligne) : étoiles
offertes, taux euro-dollar, seuil sous lequel le solde se dit. Le compte du porteur
n'a pas de solde : il est marqué par une commande, jamais par l'application.

```bash
npm run createur                                         # le compte de .compte-local, en local
npm run createur -- --production adresse@du.compte --oui # dans la vraie base
```

À la mise en ligne, `npm run createur -- --production … --oui` se lance **juste après**
`npm run production:schema -- --oui` : avant, le compte du porteur a un solde et serait
débité.

## Étape 9, lot 4 : les limites gratuites et le pass

Tant que « Paiement ouvert » est éteint, ni limite ni vente. En local, pour essayer, il
s'allume dans la table `reglages_application` (Studio, http://127.0.0.1:54323, ou
l'administration du lot 6). Les essais le règlent eux-mêmes et le rendent comme ils
l'ont trouvé.

## Étape 9, lot 5 : le paiement (Stripe, mode d'essai)

Deux achats uniques par Stripe Checkout, par carte : le pass d'un projet (depuis son
dialogue ou ses réglages) et une recharge d'étoiles (« Mon compte »). Les prix sont
dans `reglages_application`. Un paiement s'inscrit une seule fois, par l'avis de
Stripe ou par la page de remerciement, qui relit la session : **en local, aucun
avis n'est nécessaire.** Les essais simulent Stripe (`STRIPE_SIMULE=1`).

Réglages faits par le porteur chez Stripe, **en mode d'essai** (bascule « Test mode »),
dans cet ordre ; aucune clé ne passe dans la conversation :

1. Créer le compte Stripe, rester en mode d'essai.
2. Settings, Business, Public details : site `https://iletaituneclasse.com`, et
   « Terms of service » `https://iletaituneclasse.com/conditions` (la page vient au
   lot 9) : la case de renonciation de la page de paiement s'appuie sur elle.
3. Settings, Customer emails (Emails) : allumer « Successful payments » ; et, sous
   Invoices, l'envoi des factures aux clients : la facture part à chaque paiement.
4. Settings, Payment methods : la carte (avec Apple Pay et Google Pay), le reste
   éteint ; l'API de Stripe ne reçoit plus les moyens de paiement de la session. Le
   bas de page des factures (nom, adresse, SIRET, franchise de TVA) se règle aussi
   chez Stripe. Ces réglages sont à faire dans chaque mode, essai et réel.
5. Developers, API keys : copier la clé secrète d'essai (`sk_test_…`) dans
   `.env.local`, sur une ligne `STRIPE_CLE_SECRETE=…`, puis relancer le serveur local.
6. Pour la mise en ligne seulement : Developers, Webhooks, « Add endpoint »
   `https://iletaituneclasse.com/paiement/avis`, événements
   `checkout.session.completed` et `checkout.session.async_payment_succeeded` ; son
   secret de signature (`whsec_…`) va chez Vercel en `STRIPE_SECRET_AVIS`, la clé
   secrète en `STRIPE_CLE_SECRETE`.

Cartes d'essai de Stripe : `4242 4242 4242 4242` (acceptée), `4000 0000 0000 0002`
(refusée), une date future et trois chiffres quelconques.

## Étape 9, lot 6 : l'administration et les courriels de l'application

`/admin`, ou « Administration » dans « Mon compte », pour le compte marqué par
`npm run createur` ; tout autre compte lit « Cette page n'existe pas ».

L'application écrit ses propres courriels (partage retiré, puis compte inactif et
sauvegarde manquée) par le même serveur d'envoi que Supabase, Amazon SES. En local,
`npm run env:local` les envoie dans Mailpit (port 54325, ouvert par
`supabase/config.toml`). À la mise en ligne, chez Vercel (Production) :
`SMTP_HOTE` = `email-smtp.eu-west-3.amazonaws.com`, `SMTP_PORT` = `587`,
`SMTP_UTILISATEUR` et `SMTP_MOT_DE_PASSE` = les identifiants SMTP de SES du lot 1,
`COURRIEL_EXPEDITEUR` = `Il était une classe <ne-pas-repondre@iletaituneclasse.com>`,
`COURRIEL_CONTACT` = `contact@iletaituneclasse.com`. Sans eux, rien ne part, et la page
qui retire un partage le dit.

## Étape 9, lot 7 : supprimer pour de bon

La corbeille se vide (« Supprimer pour de bon », « Vider la corbeille ») ; une classe
passée se supprime depuis sa page ; un adulte supprime son compte depuis « Mon
compte ». Chaque jour à 4 h 30 (temps universel), le cron de Vercel (`vercel.json`)
appelle `/taches/comptes-inactifs` : avis après cinq ans sans activité, suppression
trente jours plus tard. À la mise en ligne, chez Vercel (Production) : `CRON_SECRET`
= une longue chaîne au hasard, que le porteur tire lui-même (`openssl rand -hex 32`
dans un terminal) ; Vercel l'envoie seul au cron, et la tournée refuse tout autre
appel.

## Étape 9, lot 8 : la sauvegarde de la nuit, vers S3

Chaque nuit vers 3 h, heure de Paris (GitHub peut retarder le départ de quelques heures : la
sauvegarde se fait alors à son arrivée), le workflow `.github/workflows/sauvegarde-nocturne.yml`
(GitHub Actions, qui a Docker) écrit la base et les images du stockage
(`npm run sauvegarde:nuit`), puis les dépose dans le seau S3 du porteur, à Paris, dans un
dossier par jour : `base/` (trois fichiers SQL) et `images/`. Les PDF ne sont pas copiés.
Le seau efface ce qui a plus de 90 jours ; une nuit qui échoue envoie le courriel d'échec
de GitHub. Il tourne dès que le code est poussé sur `main`.

```bash
npm run sauvegarde:nuit -- --local                 # l'essayer sur la base locale
npm run restaurer:s3 -- 2026-10-21                 # une nuit du seau, dans la base locale
npm run restaurer:s3 -- 2026-10-21 --production    # dans la vraie base, après un accident
```

Réglages faits par le porteur, dans cet ordre ; aucune clé ne passe dans la conversation :

1. **AWS, S3, région Paris (`eu-west-3`)** : Create bucket, par exemple
   `iletaituneclasse-sauvegardes`, « Block all public access » coché, chiffrement par
   défaut (SSE-S3).
2. **Le seau, Management, Create lifecycle rule** : « Effacer après 90 jours », pour tous
   les objets, « Expire current versions of objects » après 90 jours.
3. **IAM, Users, Create user** `sauvegarde-github`, sans accès à la console ; Permissions,
   « Create inline policy », en JSON (le nom du seau à la place de `SEAU`) :
   `{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"s3:PutObject","Resource":"arn:aws:s3:::SEAU/*"}]}`
   — il dépose, sans pouvoir lire ni effacer. Puis Security credentials, « Create access
   key » (Third-party service) : garder l'identifiant et le secret pour le point 4.
4. **GitHub, le dépôt `you-are-a-hero-v1`, Settings, Secrets and variables, Actions** :
   « New repository secret » pour `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_CLE_SECRETE`,
   `SUPABASE_ADRESSE_BASE` et `SUPABASE_MOT_DE_PASSE_BASE` (les valeurs de
   `production.env`), `AWS_ACCESS_KEY_ID` et `AWS_SECRET_ACCESS_KEY` (point 3), `SEAU_S3`
   (le nom du seau).
5. **GitHub, son compte, Settings, Notifications, Actions** : courriel, « Only notify for
   failed workflows ».
6. Une fois le code poussé : onglet Actions, « Sauvegarde de la nuit », « Run workflow »,
   pour la voir tourner une fois sans attendre la nuit ; le dossier du jour paraît dans le
   seau.
7. **Pour restaurer** : l'outil d'AWS sur l'ordinateur (installé le 22 octobre 2026
   dans `~/.local/bin/aws`, paquet officiel d'Amazon, sans Homebrew), réglé par
   `aws configure` avec l'accès `restauration-locale`, qui ne fait que lire le seau
   (`s3:ListBucket` et `s3:GetObject`), et le moteur de transfert classique
   (`aws configure set default.s3.preferred_transfer_client classic` : l'autre échouait
   sur une erreur d'encodage) ; la ligne `SEAU_S3=…` est dans `production.env`.
   Docker ouvert. Une restauration locale remplace toute la base locale : la
   sauvegarder d'abord (`npm run sauvegarde:nuit -- --local --dossier …`).

## Étape 9, lot 9 : les pages publiques

L'accueil à `/` pour un visiteur (un adulte connecté ou un poste d'élève y gardent leur
arrivée), « Aide », « Confidentialité », « Conditions d'utilisation », « Mentions
légales », et les trois modèles (`/modeles/…`, à télécharger en `.rtf`). Les textes sont
dans `src/domaine/textes-publics.ts`, en un seul endroit, rédigés par Claude : une
relecture par un juriste reste recommandée.

À faire par le porteur avant l'ouverture :

1. L'éditeur, qui vend aussi, est dans `EDITEUR` (`src/domaine/textes-publics.ts`)
   depuis le 21 octobre 2026 : la micro-entreprise de Yohann Coussot (adresse, SIRET,
   franchise de TVA), avec le téléphone du porteur ; mentions légales, conditions,
   « Confidentialité » et contrat type le citent (F14-AC37). Reste le médiateur de la
   consommation, à nommer dans les conditions avant d'allumer « Paiement ouvert ».
2. **Les livres à feuilleter de l'accueil** se choisissent dans l'administration, « Livres de
   l'accueil » (F14-AC40, 23 octobre 2026) : deux au plus, parmi ses livres partagés par lien,
   chacun avec sa couverture déposée (la face avant, ou la couverture entière, dont seule la
   face avant est gardée). Titre et page de titre viennent du partage ; sans livre choisi,
   l'accueil n'a pas de passage 27 et aucun choix n'y renvoie. La variable
   `LIVRES_DE_L_ACCUEIL`, qui les nommait avant, ne sert plus.
3. **Google** (lot 1, point 7) : les pages d'accueil, « Confidentialité » et
   « Conditions » existent désormais à `iletaituneclasse.com` ; la vérification de la
   marque peut partir.
4. **Stripe** (lot 5, point 2) : « Terms of service » `https://iletaituneclasse.com/conditions`.

## Essayer l'étape 9, puis la mettre en ligne

L'étape se termine sur l'essai du porteur (plan, « Terminée quand »). Le parcours
`npx playwright test ouverture-de-bout-en-bout` en joue la part locale, Stripe simulé.

**1. En local d'abord, « Paiement ouvert » allumé** (serveur local, port 4840, la clé
d'essai de Stripe dans `.env.local`, lot 5) :

1. Une seconde adresse : « Créer un compte » sur http://localhost:4840 ; le courriel de
   confirmation arrive dans Mailpit (http://127.0.0.1:54324) ; son lien ouvre « Mes
   projets », vide ; « Mon compte » dit 30 ✦.
2. Un petit projet personnel, quelques scènes.
3. Avec le compte local (le porteur) : « Mon compte », « Administration » ; « Allumer »
   « Paiement ouvert ».
4. `npm run essai:etape9 -- la.seconde@adresse` porte son projet à 40 scènes ; « Ajouter
   une scène » ouvre alors le dialogue du pass.
5. « Acheter le pass » : la page de Stripe, en mode d'essai, avec la case de renonciation ;
   la carte `4242 4242 4242 4242`. Retour au projet : « Le pass est là », la scène suivante
   s'ajoute, « Mon compte » a 400 ✦ de plus.
6. « Mon compte », « Recharger » : 100 ✦ de plus.
7. La facture : en mode d'essai, Stripe peut ne pas envoyer de courriel ; elle se lit
   alors dans son tableau de bord, Payments, le paiement, « Invoice ».
8. « Administration » : le compte, ses ventes du mois ; « Éteindre » ensuite.

**2. La mise en ligne, à la demande du porteur, dans cet ordre :**

1. Réglages du lot 1 (Vercel et ses adresses, OVH, SES, Supabase) et du lot 2 (Supabase :
   adresses de retour, modèles, inscription et confirmation allumées).
2. `npm run sauvegarder`, puis `npm run production:schema -- --oui` : cinq migrations
   (`etoiles`, `limites_et_pass`, `paiements`, `administration`, `supprimer_pour_de_bon`).
3. **Aussitôt :** `npm run createur -- --production adresse.du.porteur --oui`.
4. Chez Vercel (Production) : `ADRESSE_SITE`, les variables SMTP du lot 6, `CRON_SECRET`
   (lot 7). `STRIPE_CLE_SECRETE`
   et `STRIPE_SECRET_AVIS` y sont déjà, **en mode réel**, posées par le porteur le
   21 octobre 2026 : une clé restreinte `rk_live_…` (« accès complet, à l'exception des
   opérations sensibles ») et le secret du webhook réel, déjà créé à
   `https://iletaituneclasse.com/paiement/avis` (charge utile « instantanée »). Le compte
   Stripe « Il était une classe » est celui de la micro-entreprise de Yohann Coussot ; le
   porteur en est administrateur.
5. Le code poussé sur `main`.
6. `npm run verifier:production`.
7. GitHub : les secrets de la sauvegarde (lot 8, point 4), puis « Run workflow » une
   fois ; Google : la vérification de la marque (lot 1, point 7).

**3. L'essai en ligne, « Paiement ouvert » éteint :**

1. À `iletaituneclasse.com`, avec la seconde adresse : « Créer un compte » par adresse ;
   le courriel arrive (par SES) ; puis, avec un autre compte Google, « Continuer avec
   Google » crée un compte : l'écran de Google affiche « Il était une classe » une fois la
   marque vérifiée.
2. Un petit livre personnel ; ses 30 ✦ s'usent jusqu'à « Vous n'avez plus d'étoiles.
   Tout le reste fonctionne. » (vrais appels, quelques dizaines de centimes).
3. « Administration » (compte du porteur) : lui offrir 100 ✦ ; l'aide repart.
4. Le PDF, puis le partage par lien ; sur un téléphone, « Écrit avec Il était une
   classe » mène à l'accueil.
5. `iletaituneclasse.com` et `onceuponaclassroom.com` mènent à l'accueil.
6. Le lendemain : le dossier de la nuit dans le seau S3 ; puis, en local,
   `npm run restaurer:s3 -- <jour>` : projets, classes et images reviennent.
7. « Mon compte », « Supprimer mon compte » : le compte, ses projets et son livre
   partagé disparaissent ; « Administration » ne le liste plus.

**4. Un vrai achat en ligne, puis remboursé** (préparé le 23 octobre 2026, les prix décidés
et Stripe vérifié en mode réel). C'est le porteur qui paie, avec sa carte. Seul un compte
autre que le sien peut acheter, et seulement « Paiement ouvert » allumé : la vente s'ouvre
le temps de l'essai, une quinzaine de minutes, puis se referme. Pendant ce temps, les
limites gratuites valent pour tous les comptes.

1. **Le compte acheteur.** Dans une fenêtre privée, à `iletaituneclasse.com`, « Créer un
   compte » avec une seconde adresse (celle de La Poste) ; ouvrir le lien du courriel ;
   « Mon compte » dit 30 ✦. Créer un projet personnel, « Essai d'achat », avec une scène.
2. **Ouvrir la vente.** Dans la fenêtre ordinaire, avec son compte : « Mon compte »,
   « Administration », « Paiement ouvert » : « Allumer ».
3. **Le pass.** Fenêtre privée : « Essai d'achat », « Réglages du projet », section
   « Pass du livre », « Acheter le pass · 20 € ». Sur la page de Stripe : 20 €, le nom du
   livre, la case « Je demande l'accès immédiat et renonce à mon droit de rétractation »,
   obligatoire ; payer par carte (ou Apple Pay depuis Safari). Au retour : le dialogue de
   remerciement ; les réglages disent « Reçu le … » ; « Mes projets » montre « Pass du
   livre » sur la carte ; « Mon compte » dit 430 ✦.
4. **La recharge.** « Mon compte », « Recharger · 5 € pour 100 ✦ », payer : 530 ✦.
5. **Les courriels.** Dans la boîte de la seconde adresse : deux reçus de Stripe et deux
   factures, au nom de Yohann Coussot, avec l'adresse, le SIRET et « TVA non applicable,
   art. 293 B du CGI ».
6. **L'avis de Stripe.** Tableau de bord Stripe, mode réel, Développeurs, Webhooks,
   l'adresse `https://iletaituneclasse.com/paiement/avis` : deux événements
   `checkout.session.completed`, réponse 200. (La page de remerciement inscrit aussi le
   paiement ; l'avis arrivé ensuite ne crédite rien une seconde fois, F14-AC19.)
7. **L'administration.** Fenêtre ordinaire, « Administration » : ventes du mois
   25 € (1 pass · 1 recharge) ; la fiche du compte acheteur : 530 ✦, le pass de « Essai
   d'achat ».
8. **Refermer la vente** : « Paiement ouvert » : « Éteindre ».
9. **Rembourser.** Stripe, Paiements : chaque paiement, « Rembourser », montant entier.
   L'application n'en sait rien : le pass et les étoiles restent au compte acheteur.
   Stripe garde ses frais, environ 1 € pour les deux achats.
10. **Effacer le compte acheteur** : fenêtre privée, « Mon compte », « Supprimer mon
   compte ». Les deux ventes restent dans l'administration, sans nom (les ventes survivent
   au compte, lot 5) : les 25 € d'octobre sont ceux de l'essai.

## Sauvegarder et restaurer

La base est en offre gratuite : aucune sauvegarde automatique. Docker Desktop
doit être ouvert.

```bash
npm run sauvegarder                                    # la vraie base
npm run restaurer -- sauvegardes/<date>                # essai : dans la base locale
npm run restaurer -- sauvegardes/<date> --production   # après un accident : dans la vraie base
```

- La sauvegarde écrit `roles.sql`, `schema.sql` et `donnees.sql` (données de
  l'application et comptes) dans `sauvegardes/<date>/`. Gardez ce dossier
  ailleurs que sur cet ordinateur.
- La restauration remet la base visée au schéma de l'application, puis y charge
  les données : **tout ce qui s'y trouvait est remplacé**. Vers la vraie base,
  elle demande de retaper le nom du dossier.
- Les secrets restaurés se relisent avec la même `CLE_ACCES` qu'à la sauvegarde.
- Un projet Supabase gratuit s'endort après une semaine sans activité : il se
  relance depuis sa console avant de sauvegarder.
- Les images importées (Supabase Storage, seau `images`) ne sont pas dans cette
  sauvegarde : celle de la nuit les copie (étape 9, lot 8). La base n'en garde que la liste. En local, où
  la restauration remet la base à zéro, la commande met cette liste de côté avant
  et la remet après, les fichiers restant sur le disque ; dans la vraie base,
  elle n'y touche pas.

Essayé le 9 octobre 2026 sur la base locale : sauvegarde, remise à zéro,
restauration, puis connexion du compte, relecture d'un code et d'un mot de passe
de classe, ouverture de la classe sur un poste. Essayé de nouveau le 13 octobre
2026, avec le schéma de l'étape 4 (plan du récit, textes, remises, remarques,
encouragements) : la base locale revient à l'identique, et les codes et le mot
de passe de la classe d'essai se relisent. Restauration de la vraie base jouée
le 15 octobre 2026, en mettant l'étape 5 en ligne : chaque table revient avec le
même nombre de lignes, et `npm run verifier:production` passe.

## Jouer une séance d'essai, puis restaurer (fin de l'étape 4)

L'étape 4 du plan se termine quand une séance entière a été jouée avec plusieurs
comptes d'élèves, de la prise d'une scène à sa validation, puis que la base a été
restaurée depuis une sauvegarde. Tout se joue en local, sur « Les passeurs de
brume » et sa classe d'essai ; la vraie base n'est pas touchée.

**1. Avant la séance : une sauvegarde.**

```bash
npm run sauvegarder -- --local    # écrit sauvegardes/<date>-locale/
```

**2. Les postes.** Un poste est un navigateur : il garde la classe ouverte et
l'élève identifié.

- L'enseignant : le navigateur habituel, sur http://localhost:4840, avec le compte
  local. « Mes classes » > « CM1-CM2 d'essai » donne l'identifiant et le mot de
  passe de la classe, et le code de chaque élève (« Afficher »).
- Chaque élève : un autre navigateur (Safari, Firefox), ou une fenêtre de
  navigation privée, sur http://localhost:4840/classe. Toutes les fenêtres
  privées d'un même navigateur comptent pour un seul poste. Sur un même poste,
  « Changer d'élève » passe au suivant, comme en salle informatique.

**3. La séance,** de la prise d'une scène à sa validation. Deux élèves d'un même
chapitre suffisent : Chloé, Dylan et Emma écrivent « Le dernier bac », où S006
n'est pas encore prise ; Farah, Gabin, Hugo et Jade, « Le gué des saules », où il
en reste une aussi.

| Qui | Geste | Ce qui doit se voir |
|---|---|---|
| Élève A | « Mon travail » > son chapitre : coche une scène « Pas encore prise », « Je m'en occupe » | La scène est à son nom, chez lui, chez son camarade et au Suivi |
| Élève B | Ouvre la scène que A vient de prendre | Il la lit, sans pouvoir y écrire ; il peut la reprendre à son nom, et A en est averti |
| Élève A | Écrit, puis « Remettre à … » | « À valider » ; il ne peut plus écrire, sauf « Modifier encore mon texte » |
| Enseignant | Suivi > « À valider » > « Relire » | Le texte remis, la fiche « Votre relecture » |
| Enseignant | « Demander une reprise… », avec une remarque | « À reprendre » ; la scène suivante à valider est proposée |
| Élève A | « Mon travail » : la scène est en tête ; « Reprendre mon texte » | La remarque seule, en grand, puis « J'ai lu, j'écris » |
| Élève A | Corrige, remet | « À valider » de nouveau ; les deux remises se lisent chez l'enseignant |
| Enseignant | « Valider le travail élève », puis un tampon d'encouragement | « Validé » ; chez l'élève, « Validé. Bravo ! » et son tampon |
| Enseignant | « Prête pour le livre » | Le rappel de ce qui manque, puis « Prête » |
| Enseignant | Suivi > « Imprimer les fiches de rédaction », « par élève » | Une feuille par élève ; les scènes sans élève à répartir |
| Enseignant | Suivi > « Élèves » : « Montrer le classement aux élèves » | Chez les élèves, les trois premiers et leur propre total |

`npx playwright test seance` joue le même enchaînement à trois postes, sans rien
semer en cours de route.

**4. Après la séance : la restauration.**

```bash
npm run restaurer -- sauvegardes/<date>-locale
```

La base locale est remise à zéro, puis rechargée : le compte local, la classe
d'essai et l'histoire reviennent comme ils étaient à la sauvegarde, et ce que la
séance a écrit n'y est plus. À vérifier ensuite : le compte local se connecte,
la classe s'ouvre sur un poste avec son mot de passe, un élève entre avec son
code, et la scène prise pendant la séance est de nouveau « Pas encore prise ».
Les images importées s'affichent toujours ; une image importée pendant la séance
n'est plus dans l'histoire.

**La vraie base.** `npm run restaurer -- sauvegardes/<date> --production`
commence par porter dans la vraie base le schéma de l'application, donc toute
migration qui n'y est pas encore : tant que l'étape 4 n'est pas en ligne, la
restaurer y appliquerait ses migrations avant le code qui s'en sert. Un essai
de restauration de la vraie base se fait donc en mettant une étape en ligne,
dans cet ordre : `npm run sauvegarder`, `npm run production:schema -- --oui`,
mise en ligne du code, une nouvelle sauvegarde, puis `npm run restaurer --
sauvegardes/<date> --production` depuis celle-ci. La commande demande de
retaper le nom du dossier : elle se lance dans un vrai terminal, ou en donnant
la réponse d'avance (`echo <date> | npm run restaurer -- …`).

## Essayer l'étape 5 : vérifier les chemins et lire à l'essai

L'étape 5 du plan se termine quand le porteur a lu son récit de bout en bout et
corrigé ce que les contrôles signalaient, et qu'un élève a lu ses chapitres. Tout
se joue en local, sur http://localhost:4840, avec le compte local ; la vraie base
n'est pas touchée.

**1. Les livres d'essai.** Les deux migrations de l'étape
(`verifier_les_chemins`, `lecture_du_poste`) doivent être dans la base locale :
`npx tsx scripts/supabase.ts migration up --local` les applique sans rien effacer.

```bash
npm run livre:essai -- --refaire        # « Le phare aux énigmes » : chaque cas des contrôles
npm run histoire:essai -- --refaire     # « Les passeurs de brume », sa classe et ses élèves
npm run chemins:essai -- --refaire      # le marais, trente-deux scènes, dans ce même livre
```

**2. Côté enseignant, dans « Le phare aux énigmes ».** Onglet « Livre » : l'aide
s'ouvre sur « Vérifier les chemins » (« Ne plus afficher » la range, « Aide » la
rouvre).

| Tâche | Ce qui doit se voir | Ce qu'on y fait |
|---|---|---|
| Départ et fins | « Cette scène est une impasse. » (S010) | « Marquer comme fin », ou « Ouvrir la scène » pour y ajouter un choix |
| Choix à relier | un choix sans destination (S002), vers une scène supprimée et vers une scène hors du livre (S003), une énigme au numéro impossible (S004) | « Ouvrir la scène » : la scène s'ouvre sur le choix, son panneau ouvert ; « Retour au Livre » |
| Passages à confirmer | S011, où rien ne mène, « et 1 scène qui n'a pas d'autre accès » ; une boucle sans fin (S008) ; une énigme sans autre issue (S004) | « C'est voulu », puis « 3 acceptés · Revoir » ; « Voir dans les chemins » ouvre le chapitre, la scène désignée |
| Tester la lecture | « Tester la lecture », puis « J'ai vérifié les chemins » | la déclaration attend qu'il ne reste ni point à traiter ni scène à finir (S014, « En cours ») |

Le rappel « à savoir », replié au pied de la fiche, dit que des passages demandent
d'agir sur une feuille d'aventure que le livre n'a pas. « Relire » montre ses
scènes à finir et la scène prête mais vide (S013) ; « Mettre en page » et
« Imprimer et partager » restent fermées jusqu'à l'étape 6.

La lecture d'essai : « Tester la lecture » ouvre « Par où commencer ? » ; le menu ⋯
d'une scène propose « Lire à l'essai d'ici ». À vérifier : les phrases du livre,
« à relier » sur un choix sans destination, « Hors du livre » sur S005,
l'énigme de S004 qui refuse un autre numéro que le sien (« Passer l'énigme » donne
le bon), « Cette scène n'a ni choix ni fin. » sur S010, « déjà lu » sur un choix
suivi, « Recommencer » et son « Annuler », « Ouvrir la scène » puis « Retour à la
lecture d'essai », qui retrouve le parcours. Dans « Les passeurs de brume », qui a
une feuille d'aventure, « Ma feuille » l'ouvre, une action de jeu aussi ; le
compteur de volonté s'arrête à zéro et le dé se lance ; en dessous de 1 100 points,
« Ma feuille » est dans une barre en bas de l'écran.

**3. Côté élève, dans « Les passeurs de brume ».** Un autre navigateur, sur
http://localhost:4840/classe ; « Mes classes » > « CM1-CM2 d'essai » donne
l'identifiant, le mot de passe et les codes. « Lire à l'essai », dans la barre :

| Qui | Geste | Ce qui doit se voir |
|---|---|---|
| Un élève de « La lisière » | « Commencer au début » de son chapitre, puis les choix | ni référence, ni état, ni « Hors du livre » ; un choix vers un autre chapitre : « La suite se trouve dans un chapitre que tu découvriras plus tard », et rien de la destination |
| Le même | « Depuis une scène » : un mot du texte | les scènes de ses chapitres qui le contiennent, avec l'extrait |
| L'enseignant | Réglages du projet : « Les élèves lisent toute l'histoire » | chez l'élève, « Depuis le départ du livre » en premier, et les autres chapitres se lisent |
| L'élève | « Chemins » de son chapitre | « Fin de l'histoire », « Sans suite », et, la lecture ouverte, « Départ du livre » ; jamais « rien n'y mène » |

`npx playwright test essai-etape5` joue le même enchaînement, en raccourci.

**4. En ligne, à la demande seulement.** Avant de pousser l'étape : `npm run
sauvegarder`, puis `npm run production:schema -- --oui`, qui applique les deux
migrations à la vraie base, puis la mise en ligne du code.

## Essayer l'étape 6 : composer et imprimer le livre

L'étape 6 du plan se termine quand le PDF définitif du livre de la classe sort de
Vercel, identique à son aperçu, et qu'un exemplaire imprimé a été reçu. L'essai se
joue d'abord en local, sur http://localhost:4840, avec le compte local ; la vraie
base n'est pas touchée.

**1. Les livres d'essai.** Les cinq migrations de l'étape (`pdf_du_livre`,
`relire`, `mise_en_page`, `mettre_en_page`, `ordre_des_passages`) doivent être dans
la base locale : `npx tsx scripts/supabase.ts migration up --local` les applique
sans rien effacer. La classe d'essai vient de « Les passeurs de brume ».

```bash
npm run histoire:essai -- --refaire     # la classe d'essai, si elle n'est pas chargée
npm run livres:essai -- --refaire       # « La lanterne du passeur » et « Le grand voyage »
```

**2. « La lanterne du passeur », récit à choix de la classe.** Onglet « Livre » :

| Étape | Ce qui doit se voir | Ce qu'on y fait |
|---|---|---|
| Relire | l'aperçu du livre, page par page ; « À confirmer » : le dessin peu défini de S004 | « Garder ainsi » ; un clic sur un passage ouvre sa scène à côté, on corrige, l'aperçu suit ; « Créer le PDF de travail » ; puis « J'ai relu le livre » |
| Vérifier les chemins | S014 « Plus de volonté », où ne mène que la règle du jeu | « C'est voulu », « Tester la lecture », puis « J'ai vérifié les chemins » |
| Mettre en page, « Réglages » | la police, la taille, l'alignement, les marges et leur schéma, les pages de début et de fin, la petite double page qui suit chaque réglage | une page des auteurs avec les prénoms de la classe, la page de titre, une marge sous 10 mm (refusée) |
| Mettre en page, « Aperçu » | le livre entier, « Pages peu remplies » ; le n° de « Barque — l'eau noire », dont l'image pleine page laisse un blanc en lui | parcourir les pages peu remplies, « Placer ici » un passage suggéré, « Annuler » ; ouvrir un passage, « Monter », « Placer après le n° … », « Commencer sur une nouvelle page » |
| Ordre des passages | « Moins de blanc » | « Réordonner les passages » (il ne change rien s'il ne fait pas mieux), « Annuler » ; puis une scène allongée : « Le livre a changé. », « Garder cet ordre » |
| Mettre en page | « La mise en page me convient » | la déclarer ; « Reprendre » la retire |
| Imprimer et partager | « Le livre est prêt. », la couverture à préparer | « Créer le PDF définitif… » : le dessin gardé est rappelé, le fichier se télécharge ; une coquille corrigée ensuite : « Le livre a changé depuis le PDF définitif » ; « Nouveau PDF définitif… », puis supprimer l'ancien |

**3. « Le grand voyage », récit classique.** Trois étapes seulement : « Relire »,
« Mettre en page » sans ordre des passages, avec les titres de chapitre, puis le
PDF définitif.

`npx playwright test livre-de-bout-en-bout` joue les deux, en raccourci ; les
captures de l'étape se refont par `npm run captures -- etape6`.

**4. En ligne, à la demande seulement.** Avant de pousser l'étape : `npm run
sauvegarder`, puis `npm run production:schema -- --oui`, qui applique les cinq
migrations à la vraie base, puis la mise en ligne du code. Le PDF définitif du
livre de la classe se crée alors en ligne (V2, V3), puis s'envoie à l'imprimeur
par le porteur (V6).

## Essayer l'étape 7 : partager et lire en ligne

L'étape 7 du plan se termine quand le lien s'ouvre sur un téléphone sans compte,
et qu'un élève lit un livre terminé depuis son espace. L'essai se joue d'abord en
local, sur http://localhost:4840, avec le compte local ; la vraie base n'est pas
touchée.

**1. Les livres prêts à partager.** Les deux migrations de l'étape (`partage`,
`lectures_des_eleves`) doivent être dans la base locale : `npx tsx
scripts/supabase.ts migration up --local` les applique sans rien effacer.

```bash
npm run histoire:essai -- --refaire     # la classe d'essai, si elle n'est pas chargée
npm run livres:essai -- --refaire       # « La lanterne du passeur » et « Le grand voyage »
npm run partages:essai                  # les mène à « Imprimer et partager », sans les partager
```

**2. Partager « La lanterne du passeur ».** Onglet « Livre », étape « Imprimer et
partager », volet « Partager » :

| Geste | Ce qui doit se voir |
|---|---|
| « Prévisualiser » | le livre tel que le lecteur le verra, sous un bandeau, rien de retenu |
| « Noms affichés » > « Modifier » | la ligne de classe à retirer ou à remplacer (« Une classe de CM1-CM2 »), la page des auteurs à retirer ; « Le livre imprimé ne change pas. » |
| « Par un lien » | le rappel à cocher sur place, puis le lien en trois groupes, « Copier le lien », « Ouvrir » ; l'étape porte sa coche |
| « À mes classes » | le même rappel ; la version déjà partagée, sans nouvelle date |
| Une coquille corrigée dans une scène | « Le livre a changé depuis la version partagée », le triangle sur l'étape et sur l'onglet « Partager », « Mettre à jour le partage… » |
| Une scène rouverte (« En cours ») | « Mise à jour impossible pour l'instant », avec ce qui reste et le lien vers l'étape |
| « Changer de lien… » | un nouveau lien ; l'ancien affiche « Ce livre n'est plus partagé. » |
| Couper le dernier interrupteur | « Retirer le partage ? » et ce que le lien affichera |

**3. Lire par le lien, sur un téléphone, sans compte.** Ouvrir le lien dans une
fenêtre privée, à la taille d'un téléphone (mode « appareil » des outils du
navigateur) ; un vrai téléphone, une fois l'étape en ligne :
« Commencer la lecture », les choix, l'énigme (le bon numéro, puis un autre), « Ma
feuille » en bas de l'écran, le dé, « Comment lire » et les règles, « Parcours » ;
la page rouverte propose « Continuer au passage n ». Après une mise à jour, la
lecture continue ; une scène retirée du livre la fait reprendre au début, ce que
la page dit.

**4. Lire depuis la classe.** Un autre navigateur, sur
http://localhost:4840/classe, avec l'identifiant, le mot de passe et un code de
« Mes classes » > « CM1-CM2 d'essai ». « Lire », dans la barre : « Notre
histoire en cours » (« Les passeurs de brume », à l'essai), puis « Livres à
lire » : « La lanterne du passeur » en grand, « Écrit par ta classe ». Une note
dans « Ma feuille », puis le même élève sur un autre navigateur : « Continuer »,
la feuille avec lui ; un autre élève sur le premier : sa feuille à lui. « Le grand
voyage », partagé « À mes classes », s'y ajoute avec la ligne de sa page de titre,
et se lit un chapitre par écran.

`npx playwright test partage-de-bout-en-bout` joue le parcours en raccourci ; les
captures de l'étape se refont par `npm run captures -- etape7`.

**5. En ligne, à la demande seulement.** Avant de donner un premier lien aux
familles, ajouter dans Vercel un second nom gratuit en `.vercel.app` (par exemple
`il-etait-une-classe.vercel.app`) et régler `ADRESSE_SITE` sur cette adresse : les
liens copiés la porteront. Pour pousser l'étape : `npm run sauvegarder`, puis
`npm run production:schema -- --oui`, qui applique les deux migrations à la vraie
base, puis la mise en ligne du code.

**6. Essayer en ligne sans projet fini.** Les deux livres d'essai se chargent dans
la vraie base, sur votre compte, à côté de vos projets, qui ne sont pas touchés ;
la classe d'essai en ligne vient de `npm run histoire:essai -- --production
adresse --oui`. Sans `--oui`, chaque commande dit seulement ce qu'elle ferait.

```bash
npm run sauvegarder
npm run livres:essai -- --production adresse@du.compte --oui
npm run partages:essai -- --production adresse@du.compte --oui
```

Puis, en ligne : partager « La lanterne du passeur » par le lien et « À mes
classes », l'ouvrir sur un téléphone, et la faire lire à un élève de la classe
d'essai depuis « Lire ». `npm run livres:essai -- --production adresse --refaire
--oui` remet les deux livres à neuf ; `--retirer` à la place de `--refaire` les
retire, avec leurs images, leurs partages et les lectures des élèves.

## Essai de qualité des aides IA (étape 8, lot 1)

Avant de choisir le fournisseur des textes, chaque aide se juge à l'aveugle sur un
jeu d'essai (`scripts/essai-ia/jeu.ts`) : chaque cas part chez chaque modèle
candidat, avec les vraies consignes des aides (`src/serveur/ia/aides/`). Les
réponses vont dans `essais-ia/resultats.json`, hors de Git ; le coût de chaque
appel s'affiche, et la commande s'arrête avant de dépasser son plafond.

```bash
npm run ia:essai -- --a-blanc       # ce qui serait lancé, sans rien appeler
npm run ia:essai                    # lance ce qui manque, 10 dollars au plus
npm run ia:essai -- --cas titre-1   # un seul cas
```

Puis, sur http://localhost:4840/essai-ia, connecté avec le compte local : chaque
cas, les propositions sous une lettre, « Bonne », « Passable » ou « À écarter »,
et « La meilleure ». Les notes s'écrivent dans `essais-ia/jugements.json`. « Voir
les résultats » révèle les modèles : points, coût moyen et durée, par aide et pour
tout l'essai. La page n'existe pas chez Vercel.


Le jugement final de l'étape (lot 9) passe un jeu neuf, une classe fictive (« La ville
aux horloges arrêtées », `scripts/essai-ia/classe.ts`), chez le seul modèle retenu pour
chaque aide ; les réponses vont dans `essais-ia/classe.json`, hors de Git.

```bash
npm run ia:essai -- --jeu classe --a-blanc       # ce qui serait lancé
npm run ia:essai -- --jeu classe --plafond 2     # 25 appels, environ 0,20 dollar
```

Les langues du livre (F16, lot 5) ont leur jeu (`scripts/essai-ia/langues.ts`), chez le modèle
retenu pour chaque aide, ou celui qu'on nomme ; réponses dans
`essais-ia/langues.json`, hors de Git.

```bash
npm run ia:essai -- --jeu langues --plafond 2
npm run ia:essai -- --jeu langues --cas pl-ecriture --modeles claude-opus-5-5
```

À la mise en ligne du lot 5 : la migration `mots_cles_des_images` avant le code, puis les mots-clés
des images déjà dans la bibliothèque, en allemand, en espagnol et en italien (environ 0,2 centime
par image) ; sans `--oui`, rien n'est envoyé ni écrit.

```bash
npm run bibliotheque:mots -- --production
npm run bibliotheque:mots -- --production --oui
```

## Essayer l'étape 8 : les aides IA

L'étape 8 du plan se termine quand les aides sont jugées et que l'application reste
entièrement utilisable sans elles. L'essai se joue d'abord en local, sur
http://localhost:4840, avec le compte local et de vrais appels : les deux clés sont
dans `.env.local` (`npm run env:local` les garde). Chaque demande passe au journal de
« Mon compte » > « Aides IA », avec son coût ; une demande de texte coûte moins d'un
centime, une image de un à cinq centimes.

**1. La base locale à jour.** `npx tsx scripts/supabase.ts migration up --local`
applique les quatorze migrations de l'étape sans rien effacer (la dernière,
`portraits_en_route`, du lot 9) ; `npm run histoire:essai`
charge « Les passeurs de brume » si elle n'y est pas. Un serveur local lancé avant
l'étape garde l'ancien code : le redémarrer.

**2. Le trajet, avec les aides.**

| Où | Geste | Ce qui doit se voir |
|---|---|---|
| « Mon compte » > « Aides IA » | degré par défaut, niveaux, images | « Enregistré » ; les réglages valent pour tous les projets |
| Préparation, une étape | ✦ des questions, des idées, « Orienter l'IA », « Rédiger d'après les idées » | une idée « à discuter », marquée ✦ ; rien ne change avant « Utiliser ce texte » |
| Personnages | « Repérer les personnages », ✦ de la fiche, « Créer son portrait » | des cartes cochées, rien de créé avant « Ajouter 2 personnages » ; le portrait se pose de lui-même, panneau refermé compris, la seconde image attend dans le panneau |
| Parties et chapitres | ✦ d'« Ajouter une partie », ✦ au pied d'une partie, ✦ du résumé | les propositions une à une ; ajoutée, la carte attend son image d'office |
| Une scène | ✦ du titre, « Formuler », « Idées de choix », « Écrire » sur une scène vide | trois titres ; une consigne « Décris : » ; dix idées, trois par trois |
| Une scène remise | « Corriger », degré, « Garder les changements », « Demander une reprise… » > « Proposer des pistes » | des marques au stylo aux degrés 1 à 3, le côte à côte aux degrés 4 et 5 ; « Annuler » rend le texte |
| La même, côté élève | « Mon idée d'image » | aucune commande d'IA ; l'adulte retrouve l'idée en créant l'image |
| Image d'une scène, d'un chapitre | « Créer une image », « Créer une image d'après le résumé » | on peut continuer pendant la création ; l'image se pose en quittant le panneau |
| Livre > « Imprimer et partager » | « Le prompt de l'image de face » | la description proposée, puis le prompt copié |

**3. Le même trajet, sans les aides.** Couper « Proposer les aides IA » dans « Mon
compte » : plus un ✦ nulle part, les boutons doubles redeviennent simples, la
consigne, la remarque et le titre s'écrivent à la main, le prompt d'une image se
copie. Rien ne part : le journal reste vide.

**4. En panne, ou sans les clés.** Sans clé, une aide répond « Les aides IA ne sont
pas installées sur ce site. Tout le reste fonctionne. », sans rien compter dans les
plafonds ; un fournisseur en panne, « L'aide n'a pas répondu. Le texte n'a pas
changé. ». Dans les deux cas la scène s'écrit et s'enregistre.

`npx playwright test aides-de-bout-en-bout` joue les trois trajets en raccourci, sur la
réponse simulée ; les captures de l'étape se refont par `npm run captures -- etape8`.

**5. En ligne.** Le code et les treize premières migrations y sont depuis le
19 octobre ; le lot 9 demande la quatorzième (`npm run sauvegarder`, puis
`npm run production:schema -- --oui`) avant son code ; les
aides demandent `ANTHROPIC_API_KEY` et `OPENAI_API_KEY` dans l'environnement de
Vercel, puis un nouveau déploiement. Sans elles, l'application en ligne fonctionne ;
tant que ce lot n'y est pas, chaque ✦ répond « L'aide n'a pas répondu » et compte dans
le plafond du jour, puis, ce lot en ligne, il dit que les aides ne sont pas installées.

## Les livres d'exemple

Écrits par Claude avec les aides de l'application, présentés comme des livres d'exemple
du site (plan, « Suite recommandée après l'ouverture », point 3). Chacun est un projet
de classe sans classe ni élève ; son contenu fini est gardé sous Git dans
`scripts/exemples/<livre>/` (`livre.json` et ses images), et se recharge sans aucun
appel d'IA, arrivé à « Imprimer et partager » : ordre et numéros fixes, mise en page,
« C'est voulu » et étapes déclarées compris. Seul le PDF définitif se refait. Deux livres
à ce jour : `passeurs` (« Les passeurs de brume », cycle 3) et `dragon` (« Bouquin mène l’enquête », d’abord « Qui a pris le
livre ? », cycle 2, les deux mascottes, dont les planches de référence deviennent les
portraits au brouillon). Un troisième depuis le 25 novembre 2026 : `herisson`
(« Le hérisson qui voulait voir la mer », CP-CE1), une histoire classique (`RECIT:
"classique"` dans sa conception : ni départ, ni numéros), écrite par Claude sans les
aides, avec les images du porteur (`IMAGES_DU_PORTEUR`, et `LIVRE` pour la mise en
page, la page de titre et la couverture) ; son brouillon arrive déjà mis en page, il
reste à déclarer ses scènes « Prête ». `cormoran` sert aux captures de la
page de l'auteur seul, hors de la bibliothèque. Les trois premiers existent en anglais, en allemand, en
espagnol et en italien : « Langues, lot 11 », plus haut.

```bash
npm run livres:exemple -- passeurs                      # dans la base locale, pour le compte local
npm run livres:exemple -- passeurs --refaire            # le retire, avec ses images et ses PDF, puis le recharge
npm run livres:exemple -- passeurs --production adresse # dit ce qui serait fait dans la vraie base
npm run livres:exemple -- passeurs --production adresse --oui
```

Pour écrire ou reprendre un livre, en local seulement :

1. `npm run livres:exemple -- passeurs --brouillon --refaire` crée le projet de travail
   d'après la conception (`scripts/exemples/passeurs-de-brume.ts`), sans IA ;
2. `npm run livres:atelier -- passeurs corriger | ecrire | portraits | images | titre`
   appelle les aides par les fonctions du serveur, connecté comme le compte local, et
   garde chaque proposition ; `textes` sort les textes du moment, et chacun sous la fin
   des passages qui y mènent (`<livre>-arrivees.txt`), `appliquer` pose les textes relus
   (`essais-ia/livres/<livre>-relus.json`), `images refaire 21` retire l'image posée et la
   refait, `depense` dit ce qu'ont coûté les appels du compte local depuis le premier de
   l'atelier ;
3. pour un livre à réserve (« Les passeurs de brume »), `npx tsx scripts/exemples/verifier-reserve.ts
   passeurs` joue tous les chemins de la conception : scènes atteintes, vérification là où la
   réserve peut être vide (et seulement là), erreurs qui passent ou vident la réserve ;
4. le Livre se mène dans l'application, jusqu'au PDF définitif ;
5. `npm run livres:exemple -- passeurs --exporter` garde le projet fini dans
   l'instantané, à relire avant de le committer.

## Essayer la bibliothèque (F15)

La bibliothèque publique des livres se construit en sept lots (`docs/plan.md`,
« Bibliothèque publique (F15) »). L'essai se joue d'abord en local, sur
http://localhost:4840, avec le compte local, qui est le compte du porteur ; la
vraie base n'est pas touchée.

**1. La base locale à jour.** Les six migrations de F15 (`bibliotheque_des_livres`,
`relecture_des_livres`, `coeurs_des_livres`, `retrait_et_signalements`,
`lire_cote_eleve`, `accueil_depuis_la_bibliotheque`) : `npx tsx
scripts/supabase.ts migration up --local` les applique sans rien effacer. Puis
`npm run bibliotheque:accueil` publie les deux livres de l'accueil, avec leur
présentation (écrite dans le script), et coupe leur lien, qui mène désormais à
leur adresse dans la bibliothèque. La commande se relance sans risque.

**2. Proposer un livre.** Un livre arrivé à « Imprimer et partager » (`npm run
livres:essai -- --refaire` puis `npm run partages:essai`), volet « Partager » :

| Geste | Ce qui doit se voir |
|---|---|
| L'ouverture du volet | deux cartes, « Privé » (s'il y a une classe en cours) et « Public », aucun lien seul |
| « Proposer à la bibliothèque… » | la présentation, « ✦ Écrire » puis « ✦ Autre version », l'attestation selon le mode, sous elle l'autorisation à faire signer en classe, la clause des conditions |
| « Proposer le livre » | « En attente de relecture », « Retirer la proposition… » |
| `/admin/livres` (le compte local) | le livre, son rapport, « Lu : n passages, n images · coût », « Publier », « Refuser… » |
| « Publier » | un courriel (Mailpit, http://127.0.0.1:54324), « Publié, version du… » et l'adresse dans l'étape |
| Une coquille corrigée, « Proposer la mise à jour… » | dans la file, « Mise à jour » et les passages changés |
| « Refuser… », une phrase prête et une précision | le motif par courriel et dans l'étape, « Proposer de nouveau… » |
| « Retirer de la bibliothèque… » | l'adresse dit « Ce livre n'est plus dans la bibliothèque. » ; proposé et publié de nouveau, il retrouve son adresse et ses cœurs |

L'analyse par l'IA part après « Proposer », avec les vraies clés de `.env.local` :
elle coûte environ 0,10 dollar pour un livre de 200 passages et 20 images, au
compte du porteur.

**3. La bibliothèque, sans compte.** Une fenêtre privée sur
http://localhost:4840/bibliotheque : la recherche, l'âge, le type, « Les plus
aimés » ; un livre ouvre son tiroir à sa propre adresse ; « Lire le livre », puis,
après la fin, « Ce livre t'a plu ? » et le cœur ; un second clic le retire ;
« Signaler ce livre », au pied du tiroir, et l'accusé de réception dans Mailpit ;
le signalement en tête de `/admin/livres`.

**4. Depuis la classe.** Un poste de « CM1-CM2 d'essai » (comme pour l'étape 7) :
« Lire », après « Les livres de … », « La bibliothèque » avec les livres de l'âge
de la classe ; « Mes classes » > la classe > fiche « Lire » l'éteint. « Terminer
l'année », puis rouvrir la classe sur un poste : « Lire » seul, et la phrase
« L'année est finie ».

`npx playwright test bibliotheque` joue les parcours, dont celui de bout en bout
(`bibliotheque-de-bout-en-bout`) ; les captures se refont par `npm run captures --
bibliotheque-des-livres`, ou contre le serveur local déjà lancé par `npx
playwright test --config playwright.local.config.ts bibliotheque-des-livres`.

**5. En ligne, à la demande seulement.** `npm run sauvegarder`, puis `npm run
production:schema -- --oui`, qui applique les six migrations à la vraie base ;
`npm run bibliotheque:accueil -- --production` (à blanc), puis `-- --production
--oui`, juste après la mise en ligne du code, pour que l'accueil retrouve ses deux
livres.

## Essayer la couverture (F11.4)

La couverture faite sur le site se construit en quatre lots, plus le lot « Aides sans
indication » (`docs/plan.md`, « Couverture faite sur le site (F11.4, F15) »). L'essai se
joue en local, sur http://localhost:4840, avec le compte local ; la vraie base n'est pas
touchée.

**1. La base locale à jour.** Les deux migrations, `couverture` et `couverture_dans_lire` :
`npx tsx scripts/supabase.ts migration up --local` les applique sans rien effacer. Puis
`npm run couvertures:accueil` pose les faces avant déjà déposées pour l'accueil en
couverture de leur livre ; la commande se relance sans risque.

**2. Faire la couverture.** Un livre arrivé à « Imprimer et partager » : « La couverture »,
à droite des deux volets.

| Geste | Ce qui doit se voir |
|---|---|
| L'ouverture | le petit livre vide au titre, « Sans couverture, la bibliothèque montre la page de titre. », « Importer la mienne » |
| « ✦ » de « Ce que montre la couverture », le champ vide | une description proposée d'après la Préparation et le plan, sans « Écrivez d'abord… » |
| « Écrire sur la couverture » : cocher l'année, retoucher le titre | les champs sous les cases, la flèche ronde qui reprend le titre de la page de titre |
| « Pour imprimer », « ✦ Créer la couverture » | les étincelles dans le petit livre, « Création en cours… », puis « Couverture posée. » et « Annuler » ; un vrai appel coûte environ 8 ✦ (0,084 dollar mesuré) |
| « Pour le site » | « Trop floue pour l'imprimer, environ dix fois moins d'étoiles. » ; posée, « Trop floue pour l'imprimeur. » et « La recréer pour imprimer » |
| « Importer une autre », une couverture entière (plus large que haute) | seule la face avant est gardée |
| « Télécharger » | le fichier « Couverture - <titre>.jpg » |

**3. Partager et publier.** Volet « Partager », « Proposer à la bibliothèque… » : la
vignette et « Changer » ; publié, la bibliothèque, son tiroir, l'accueil (s'il y est posé)
et « Lire » côté élève montrent la couverture ; l'adresse du livre la donne en aperçu de
partage. Une autre couverture ne change rien en public avant « Proposer la mise à jour » ;
dans `/admin/livres`, « Seule la couverture a changé ». « Mettre en page » > « Page de
titre » > « Image pleine page » : « Reprendre la couverture ».

`npx playwright test couverture` joue les parcours ; les captures se refont par `npm run
captures -- couverture`.

**4. En ligne, à la demande seulement, dans cet ordre.**
1. `npm run sauvegarder` ;
2. `npm run production:schema -- --oui`, qui applique les cinq migrations à la vraie base
   (ne plus les modifier ensuite) ;
3. le code, par le `git push` de `main` ;
4. juste après, `npm run couvertures:accueil -- --production` (à blanc), puis
   `npm run couvertures:accueil -- --production --oui` : l'accueil montre de nouveau la
   face avant de ses livres, devenue leur couverture.

## Essayer « Construire dans Chemins » (F03.1, lots 1 et 2)

L'adulte construit le plan d'un chapitre à choix dans « Chemins » (`docs/plan.md`,
« Construire dans « Chemins » et bloc de scènes »). L'essai se joue en local, sur
http://localhost:4840, avec le compte local ; la vraie base n'est pas touchée.

**1. La base locale à jour.** Les cinq migrations, `ajout_du_plan`,
`construire_dans_chemins`, `retouches_dans_l_ordre`, `texte_vide_sans_les_choix` et
`texte_vide_recit_seul` : `npx tsx scripts/supabase.ts migration up --local` les applique
sans rien effacer. `npm run chemins:essai -- --refaire` recharge « Le marais
des feux follets », trente-deux scènes, dans « Les passeurs de brume ».

**2. Les gestes.** « Parties et chapitres », un chapitre, « Chemins », sur un écran large.

| Geste | Ce qui doit se voir |
|---|---|
| Ouvrir « Chemins » | le « i » à côté de « Scènes / Chemins » dit les deux gestes (11 novembre 2026) ; un « + » rond reste sous chaque scène « Sans suite » |
| Survoler une carte, ou la cliquer | un « + » rond sous la carte |
| « + », « Suivre le ruisseau », « Le ruisseau », Entrée | la nouvelle carte sous la première, sa flèche, « S… « Le ruisseau » est ajoutée. » et « Annuler » ; la carte d'où l'on part n'a pas bougé, la taille non plus |
| « + », sans toucher au titre | le titre proposé suit le choix ; la scène le prend |
| « + », puis « Relier plutôt à une scène existante » | la liste des scènes du chapitre à la place du titre ; « Relier » |
| Tirer le « + » jusqu'à une autre carte | un trait en pointillé, la carte visée entourée ; lâché, la bulle ne demande que « Ce que fait le lecteur », le trait restant dessiné |
| Cliquer une carte | le panneau à droite : titre, consigne (avec le micro), « Ses choix », « Supprimer la scène », « Ouvrir » ; « Enregistré » en tête après chaque changement |
| La corbeille d'un choix, dans le panneau | le choix quitte le schéma et le texte de sa scène ; « Annuler » le remet |
| Relier une scène sans texte (« + » dessous, ou un lien tiré) | elle garde « Texte vide » : un choix n'est pas du texte (F06-AC105) |
| Une scène qui n'a qu'une image, ou qu'une action de jeu | « Texte vide » aussi ; le Livre ne la compte pas parmi les scènes vides qui bloquent le PDF |
| « Supprimer la scène », sans texte, même avec des choix | pas de confirmation, la corbeille du projet ; le choix qui y menait porte « Scène supprimée » |
| « Supprimer la scène », écrite | la confirmation habituelle |
| « Tout voir » | les « + » des cartes ne s'offrent plus ; « Taille lisible » les rend |

**3. Quelqu'un écrit la scène (F08-AC44).** Dans un second onglet, ou sur un poste
d'élève (`npm run histoire:essai` donne la classe et ses codes), ouvrir une scène du
chapitre et y écrire. Depuis « Chemins », lui ajouter un choix par « + ». Continuer
d'écrire dans la scène : à l'enregistrement suivant, le choix apparaît à la fin de la
copie, sans message ; rien n'est gardé à part.

**4. Les essais.** `npm run test:base -- ajout-du-plan construire-chemins` et
`npm test -- chemins copie` ; les captures se refont, contre le serveur local, par
`npx playwright test --config playwright.local.config.ts construire-chemins`
(`test-results/captures/construire-chemins/`). Aucun parcours n'est écrit pour ces
deux lots.

**5. En ligne, à la demande seulement, dans cet ordre.** `npm run sauvegarder` ;
`npm run production:schema -- --oui`, qui applique les cinq migrations à la vraie base
(ne plus les modifier ensuite) ; puis le code, par le `git push` de `main`. Les
migrations passent avant le code : sans elles, « + » échoue.

## Essayer le bloc de scènes (F13.7, lots 3 et 4 de « Construire dans Chemins »)

L'IA propose plusieurs scènes d'un coup, dessinées en pointillé avant tout ajout
(`docs/plan.md`, « Construire dans « Chemins » et bloc de scènes »). En local, sur
http://localhost:4840, avec le compte local ; la vraie base n'est pas touchée.

**1. La base locale à jour.** La migration `bloc_de_scenes` :
`npx tsx scripts/supabase.ts migration up --local`. Un chapitre où essayer :
`npm run chemins:essai -- --refaire` (« Le marais des feux follets »), ou n'importe quel
chapitre à choix, vide compris.

**2. Le serveur.** Avec la configuration « application » de `.claude/launch.json`,
les demandes partent vraiment chez Anthropic (Opus 5.5, 3 à 4 ✦ et une dizaine de
secondes par tour, débités à votre compte local). Pour regarder les écrans sans rien
dépenser : « application-ia-simulee », où l'IA répond d'après les mots de la demande
(« trois chemins : a, b, c », « une scène … avec trois choix », « un troisième »,
« … rejoint <titre d'une scène> », « … puis … »).

| Geste | Ce qui doit se voir |
|---|---|
| Cliquer une carte, puis « ✦ Construire avec l'IA » | le panneau « Construire avec l'IA » à la place de celui de la scène ; la scène d'origine cerclée |
| Écrire, ou dicter, « Le héros arrive dans la forêt, où trois chemins s'offrent à lui : le sentier des fougères, le ruisseau, la grotte », « ✦ Proposer » | les scènes en pointillé sous la carte, entières à l'écran ; dans le panneau, le bloc en arbre, « Le chapitre aura… » et « Ajouter … scènes et … choix » ; rien dans « Scènes » |
| Cliquer une carte en pointillé | sa ligne s'ouvre dans le panneau |
| Récrire un titre, un libellé, ouvrir « Consigne et liste » | la carte prend le titre ; rien n'est encore enregistré |
| La corbeille d'une scène proposée | elle quitte le dessin avec ses choix ; « Annuler » dans le message |
| « Donner aussi une consigne à … » (si la scène d'origine n'en a pas) | le bouton finit par « et 1 consigne » |
| « Ajouter … » | les vraies cartes à la place du pointillé, la scène d'origine au même endroit ; « … ajoutés. » et « Annuler », qui retire tout |
| « Réglages », « L'IA complète », une demande avec « et un troisième » | le troisième chemin inventé, « Imaginée par l'IA », sans question |
| « Me le demander », la même demande | « Pour mieux répondre » ; une réponse, « ✦ Redessiner avec mes réponses » ; ajouter sans répondre marche aussi |
| Une demande très longue (une forêt, ses chemins, un campement, une rivière…) | huit nouvelles scènes au plus, la phrase de ce qui reste ; après l'ajout, ce reste dans le champ et « Cliquez la scène d'où partir » |
| Un chapitre vide, « ✦ Construire avec l'IA » | le panneau seul, « La proposition de l'IA se dessinera ici » |
| « Proposer les aides IA » éteint dans « Mon compte » | aucun ✦ ; les gestes à la main restent |

**3. Quelqu'un écrit la scène d'origine.** Comme pour « + » : un élève qui écrit la
scène pendant l'ajout n'est pas arrêté, les choix arrivent à la fin de sa copie.

**4. Les essais.** `npm run test:base -- bloc-de-scenes` et `npm test -- bloc-de-scenes`
(IA simulée) ; les captures, contre le serveur « application-ia-simulee » :
`npx playwright test --config playwright.local.config.ts bloc-de-scenes`. L'essai réel :
`npm run ia:essai -- --cas bloc-trois-chemins,bloc-collegue,bloc-question,bloc-complete,bloc-rejoint,bloc-large,bloc-sans-consigne,bloc-chapitre-vide --refaire`
(environ 0,25 $), relu sur la page locale `/essai-ia`.

**5. En ligne, à la demande seulement.** `npm run sauvegarder`, puis
`npm run production:schema -- --oui` (la migration `bloc_de_scenes`), puis le code.

## Essayer « Chemins » en atelier (F03.1, 11 novembre 2026)

« Chemins » est un cadre qu'on tire, avec deux états, le plan et le travail
(`docs/plan.md`, « Construire dans « Chemins » et bloc de scènes », dernière entrée ;
règles en F03.1, ancre `f03-atelier`, F03-AC58 à AC61). En local, sur
http://localhost:4840, avec le compte local ; aucune migration, la vraie base n'est
pas touchée. Un grand chapitre où essayer : `npm run chemins:essai -- --refaire`
(« Le marais des feux follets », dans « Les passeurs de brume »).

| Geste | Ce qui doit se voir |
|---|---|
| « Parties et chapitres », ouvrir un chapitre à choix | ses chemins, d'emblée ; le schéma remplit la hauteur, la page ne défile pas ; « Scènes » à un clic |
| Tirer le fond ; la molette ; deux doigts | le schéma se déplace, la mini-carte suit ; on ne peut pas le sortir entièrement du cadre |
| Ctrl + molette (Cmd sur Mac), pincer, « − », « + » | la taille change autour du milieu du cadre ; « Tout voir » montre tout, « Taille lisible » y ramène |
| Cliquer une carte | la colonne de gauche se replie, l'espace de travail s'ouvre à droite, à côté du schéma ; la carte glisse au milieu, à la même taille |
| Cliquer une autre carte | seul le contenu de l'espace change, le schéma glisse jusqu'à elle |
| La croix, Échap, ou un clic dans le vide (pas un glissé) | retour au plan, la colonne comme elle était |
| « + » sous une carte, « Suivre le ruisseau », Entrée | la nouvelle carte dessous ; la carte d'où l'on part au même point, sans « Recentrer » |
| « ✦ Construire avec l'IA », en haut à droite du cadre | le même espace, pour le bloc : « Cliquez dans le schéma la scène d'où continuer », un grand champ, les deux réglages en vue |
| Les prénoms du bandeau | « Attribuer des élèves », aussi dans le menu « … » |
| « Scènes » | la dernière carte est « + Nouvelle scène » ; ouvrir une scène puis revenir ramène à « Scènes » |
| « À regarder », « suivant » | chaque cas vient au milieu du cadre |
| Un poste d'élève, son chapitre | « Chemins » d'abord, le même cadre, en lecture ; « Scènes » pour prendre une scène |

**Les essais.** `npm test -- chemins` (les calculs de la vue, F03-AC54, AC58, AC59, AC61) ;
`npm run test:base -- construire-chemins bloc-de-scenes`. Les captures, sur leur propre
serveur compilé, IA simulée, sans toucher au serveur local : `npm run captures -- chemins-atelier`
(`test-results/captures/chemins-atelier/`, 39 images). Aucun parcours n'est écrit pour ce lot ;
ceux de « Chemins » (`tests/parcours/chemins.spec.ts`) datent de la page qui défilait et
demanderont une retouche quand ils seront joués.

**En ligne, à la demande seulement :** le code suffit, sans migration.

## Essayer les choix en onglets (F03.1, 11 novembre 2026)

Dans « Chemins », chaque choix d'une scène est un onglet sous sa carte, et plus rien n'est
écrit sur un trait (`docs/plan.md`, « Choix en onglets » ; règles en F03.1, ancre
`f03-onglets`, F03-AC62 à AC69). En local, sur http://localhost:4840, avec le compte local ;
la vraie base n'est pas touchée.

**1. La base locale à jour.** Une migration, `relier_depuis_le_plan` :
`npx tsx scripts/supabase.ts migration up --local` l'applique sans rien effacer.
`npm run chemins:essai -- --refaire` recharge « Le marais des feux follets », trente-deux
scènes, dans « Les passeurs de brume ».

**2. Ce qui doit se voir.** « Parties et chapitres », « Le marais des feux follets », sur un
écran large.

| Geste | Ce qui doit se voir |
|---|---|
| Ouvrir le chapitre | chaque carte porte ses choix en onglets, rangés pour que ses traits ne se croisent pas sous elle ; un trait part du rond sous chaque onglet ; aucun trait ne porte de texte ; le tampon d'état est suivi du prénom de qui écrit |
| Cliquer une carte | dans l'espace de travail, « Ses choix » sont dans l'ordre du texte, quel que soit celui des onglets |
| Survoler une carte | ses phrases se lisent en entier ; « Ouvrir » sur son coin haut, le « + » sous son coin bas |
| Cliquer « Cercle de pierres — l'énigme des pierres » | l'onglet « Renoncer et revenir au cercle » dit « retour à « Île — le cercle de pierres » », et sa ligne se trace jusqu'à cette scène ; l'onglet « Lien caché » a son trait en pointillé |
| « Écluse — la sortie du marais » | l'onglet « Passer l'écluse » nomme « Le sanctuaire », en lien vers ses chemins |
| « À regarder », « suivant » | le premier cas choisit « Île — le cercle de pierres » et encadre l'onglet ambre « Écouter ce que disent les pierres », « Sans destination » |
| Tirer cet onglet jusqu'à une autre scène | le choix y mène, à la même place parmi les onglets ; le message le dit, « Annuler » le rend sans destination ; la ligne « À regarder » perd ce cas sans que la vue parte ailleurs |
| « Tout voir » | le schéma entier, les onglets gardant leurs phrases et leurs ronds de sortie, en petit ; « Taille lisible » les rend lisibles |
| « ✦ Construire avec l'IA », une demande | les choix proposés sont des onglets en pointillé, à la suite de ceux de la scène d'origine |
| Un poste d'élève, son chapitre | les mêmes onglets, « Toi » sur sa scène, le prénom de ses camarades sur les leurs ; rien ne se tire |

**Les essais.** `npm test -- chemins copie` (la disposition, les retours en arrière, les
onglets, la liaison rejouée) ; `npm run test:base -- relier-depuis-le-plan ajout-du-plan`
(un choix relié à sa place, l'élève qui écrit la scène n'est pas arrêté). Les captures, sur
leur propre serveur compilé, IA simulée : `AVEC_IA=1 npm run captures -- choix-en-onglets`
(`test-results/captures/choix-en-onglets/`, 16 images) ; contre le serveur local, sans
`AVEC_IA`, la proposition de l'IA n'est pas demandée. Aucun parcours n'est écrit pour ce
lot ; ceux de « Chemins » (`tests/parcours/chemins.spec.ts`) cherchent encore les libellés
sur les flèches et demanderont une retouche quand ils seront joués.

## Essayer « Modifier un choix depuis Chemins » (F03.1, 11 novembre 2026)

Dans « Chemins », l'onglet d'un choix ouvre ce choix dans l'espace de travail, avec les
réglages de la copie (`docs/plan.md`, « Modifier un choix depuis « Chemins » » ; règles en
F03.1, ancre `f03-modifier-un-choix`, F03-AC70 à AC76). En local, sur http://localhost:4840,
avec le compte local ; la vraie base n'est pas touchée.

**1. La base locale à jour.** Une migration, `modifier_un_choix_depuis_le_plan` :
`npx tsx scripts/supabase.ts migration up --local` l'applique sans rien effacer.

**2. Ce qui doit se voir.** « Parties et chapitres », « Le marais des feux follets », sur un
écran large.

| Geste | Ce qui doit se voir |
|---|---|
| Cliquer l'onglet « Longer la vieille digue » | la carte « Marais — la barque s'enlise » est choisie, l'onglet cerné de canard, son trait seul en canard foncé ; à droite, « ← Marais — la barque s'enlise », puis « Choix » et ses réglages |
| Changer « Ce que fait le lecteur », puis Entrée | « Enregistré » ; l'onglet porte le nouveau libellé, la phrase automatique aussi |
| « Changer… », choisir « Tourbière — le sol qui tremble » | le trait mène à cette carte ; l'onglet garde sa place |
| Écrire dans « La phrase » | « modifiée » ; l'onglet garde le libellé |
| « + », choisir une scène | deux destinations : un seul onglet cerné, d'où partent deux traits allumés |
| « ← », ou Échap | la scène revient, « Ses choix » dans l'ordre du texte, la ligne du choix désignée un instant, ses deux destinations dessous |
| Cliquer le libellé d'une ligne de « Ses choix » | ce choix s'ouvre, comme par son onglet |
| « Supprimer ce choix » | retour à la scène, l'onglet parti ; « Annuler » le rend à sa place, entre ses voisins |
| « Cacher ce choix (énigme) » | l'onglet devient « Lien caché », son trait en points ; « Annuler » rend la phrase à sa place |
| Cliquer un onglet « Lien caché » | la fiche du lien caché : son numéro, « Proposer comme choix », « Retirer ce lien caché » |
| Ouvrir la même scène dans un second onglet du navigateur, y écrire, puis modifier un de ses choix depuis « Chemins » | dans la scène, à la frappe suivante : « Enregistré », le choix modifié à sa place, aucun texte gardé à part |
| Réduire sous 62 %, puis cliquer un onglet | la carte est choisie, aucun choix ne s'ouvre ; les phrases des onglets restent en vue |
| Un poste d'élève, son chapitre | cliquer un onglet choisit la carte, rien de plus |

**Les essais.** `npm test -- modifier-choix chemins copie` (les gestes des réglages, la place
d'une phrase posée, F03-AC70 à AC76) ; `npm run test:base -- modifier-un-choix ajout-du-plan
relier-depuis-le-plan` (la phrase modifiée à sa place, l'élève qui écrit la scène n'est pas
arrêté, le dernier geste compte). Les captures, contre le serveur local, sans aucune aide
demandée : `npx playwright test --config playwright.local.config.ts modifier-un-choix`
(`test-results/captures/modifier-un-choix/`, seize images du marais et trois de la copie
ouverte à côté). Aucun parcours n'est écrit pour ce lot.

## Essayer le livre dans chaque langue (F16, lot 4, 28 novembre 2026)

La migration `langue_du_livre` : `npx tsx scripts/supabase.ts migration up --local` l'applique
sans rien effacer.

| Geste | Ce qui doit se voir |
|---|---|
| « Nouveau projet », troisième écran | « Livre en français » et « Modifier », qui ouvre les quatorze langues |
| « Réglages du projet » | « Langue du livre » ; la changer recompose les phrases automatiques, sans toucher aux textes |
| Préparation, « Les choix » d'un livre en italien | « vai al 12 », « Per seguire la luce, vai al 17. », la marque « Fine » |
| Un choix vers le passage 11 d'un livre en italien | « vai all’11 », dans la copie, « Chemins », la lecture et le PDF |
| « PDF de travail » d'un livre en allemand, écran en français | le livre en allemand, les notes de marge en français |

**Les essais.** `npm test -- langue-du-livre` ; `npm run test:base -- langue-du-livre` ;
`npm run test:livre -- langues`. Sept livres composés jusqu'au PDF définitif, avec leurs écrans :
`npx playwright test --config playwright.local.config.ts langues-livre`
(`test-results/captures/livre/<langue>/`), sans aucune aide demandée.
