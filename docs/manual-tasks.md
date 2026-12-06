# Ce que vous devez faire vous-même

> Mis à jour le 6 décembre 2026. Tout ce qui n'est pas dans la partie « À faire » est soit
> déjà fait, soit automatique. Une seule liste fait foi : celle-ci.

## En résumé

| | Combien | Temps |
|---|---|---|
| **À faire** avant d'ouvrir au public (et avant toute publicité) | 4 tâches | environ 17 min |
| **Facultatif**, quand vous voulez | 6 tâches | — |
| **Décisions** à me donner | aucune | — |
| **Déjà fait** | 27 tâches et décisions | rien à faire |

---

## 1. À faire avant d'ouvrir au public

### ⬜ 1. Sauvegardes hors du serveur (5 min)

Les sauvegardes de chaque nuit restent sur le même serveur : s'il est perdu, elles aussi.
Dans **hPanel › VPS › Instantanés et sauvegardes**, activez les sauvegardes automatiques de
Hostinger.

### ⬜ 2. Relier le bon compte Stripe à votre projet saasclair.com (2 min)

Votre projet lit le compte Stripe « Kelenix Tech », alors que vos abonnements SaasClair
arrivent sur l'autre compte, « Kelenix Teck ». C'est pour cela que Revenus, Churn et Insights
sont vides. La correction est en ligne ; vérifié le 14 novembre à 16 h, le changement n'était
pas encore enregistré (« Kelenix Tech » toujours relié) :

1. Connectez-vous à SaasClair avec le compte qui porte le projet saasclair.com (celui qui a payé
   l'offre Starter).
2. Ouvrez **Paramètres › Projet**, ligne **Stripe**, et cliquez sur **« Changer de compte »**.
3. Dans la fenêtre Stripe, choisissez **« Kelenix Teck »**, puis autorisez.

En une minute, votre abonnement Starter apparaît dans Revenus et Churn. L'ancien compte
« Kelenix Tech » est détaché tout seul, et ses données sont effacées de SaasClair.

### ⬜ 3. M'envoyer vos informations légales (5 min)

La loi les demande pour vendre en ligne, et Google comme Meta vérifient l'identité des
annonceurs. Aujourd'hui, les mentions légales n'ont ni adresse ni numéro d'entreprise, et il n'y
a pas de conditions générales de vente. Envoyez-moi dans la conversation :

- la forme de l'entreprise (micro-entreprise, SAS, SASU…) et son nom exact ;
- l'adresse du siège ;
- le numéro SIREN (ou RCS) ;
- le prénom et le nom du directeur de la publication.

Je complète les mentions légales et je rédige les conditions générales de vente.

### ⬜ 4. Faire une vraie inscription d'essai (5 min)

C'est le dernier test avant la publicité, que je ne peux pas faire sans créer de compte sur le
site en ligne. Avec une autre adresse email que la vôtre (une adresse Gmail secondaire suffit) :

1. Sur `saasclair.com`, cliquez sur « Essai gratuit » et créez le compte.
2. Vérifiez que l'email de confirmation arrive (regardez aussi les indésirables), puis cliquez
   dessus : la configuration doit s'ouvrir.
3. Supprimez ensuite ce compte : **Paramètres › Confidentialité › Supprimer mon compte**.

Si l'email n'arrive pas en 5 minutes, dites-le-moi.

---

## 2. Facultatif, quand vous voulez

| Tâche | Où | Remarque |
|---|---|---|
| Ajouter de **vrais témoignages**, avec l'accord des personnes | Administration › Témoignages | La section reste cachée tant qu'il n'y en a pas. Jamais de faux avis (interdit). |
| Brancher la **publicité** (Google Ads, GA4, Meta, LinkedIn) | Administration › Paramètres | À faire **avant de payer une campagne**, pour la régie que vous utilisez : sans cela, elle ne sait pas quelles pubs amènent des inscrits. Ensuite, dites-le-moi : j'ajoute ces outils à la politique de confidentialité. |
| Ne pas compter **vos propres visites** dans vos chiffres | Sur chaque navigateur que vous utilisez (ordinateur, téléphone) : ouvrez `saasclair.com/confidentialite`, puis cliquez sur « Ne plus compter mes visites » | 1 clic par navigateur. Sinon, vos passages quotidiens sur le site et le tableau de bord gonflent vos visites. |
| Publier les **premières pubs vidéo** (36 s, avec voix off) | Sur votre ordinateur, dossier `marketing/` : verticale `pub-ugc-verticale/renders/saasclair-pub-verticale-v2-voix.mp4` pour TikTok, Instagram (Reels) et YouTube Shorts ; horizontale `pub-ugc-horizontale/renders/saasclair-pub-horizontale-voix.mp4` pour YouTube, LinkedIn, Facebook et votre site | Faites le 14 novembre avec les vrais écrans de SaasClair et une voix off française de synthèse, sans sous-titres. Une musique douce peut être ajoutée sous la voix au moment de publier. Elles renvoient vers « Essai gratuit 7 jours » sur saasclair.com. |
| Faire **parler de SaasClair ailleurs** | Fiches gratuites sur Product Hunt, G2 et Capterra ; quelques messages sur LinkedIn ou Reddit | C'est ce qui pèse le plus pour être cité par ChatGPT ou Gemini : les IA recommandent les outils dont on parle sur d'autres sites. Les effets prennent quelques semaines. |
| M'envoyer les **logos en SVG** s'ils existent | Dans la conversation | Ils seraient plus nets sur les grands écrans. |

---

## 3. Décisions à me donner

Aucune décision en attente : les 4 questions ont reçu votre réponse le 14 novembre (voir
« Déjà fait »).

---

## 4. Déjà fait ✅ (rien à faire)

| Quoi | État |
|---|---|
| Serveur Hostinger, nom de domaine, accès SSH par clé | ✅ Site en ligne sur saasclair.com |
| Dépôt GitHub et déploiement automatique | ✅ Chaque correction fusionnée est mise en ligne seule |
| Connexion avec Google | ✅ Active, vérifiée le 13 novembre |
| Connexion avec GitHub | ✅ Active, vérifiée le 13 novembre |
| Emails (Resend) : confirmation, mot de passe oublié, lien de connexion | ✅ Configuré par vous (les alertes passent aussi par lui : premier envoi à confirmer) |
| Stripe Connect : vos clients relient leur Stripe | ✅ Clés en place sur le serveur |
| Paiement des abonnements | ✅ Testé par vous le 14 novembre : fonctionne. Stripe vérifié (compte actif, 6 prix justes, taxes) ; carte, Apple Pay, Google Pay et Link ; SEPA et PayPal laissés désactivés à votre demande |
| Installation de la facturation dans Stripe (`billing-setup.sh`) | ✅ Lancée par vous, notifications en temps réel actives |
| Compte super administrateur en production | ✅ Créé, double authentification reliée |
| Email de contact (bouton « Nous contacter », pied de page) | ✅ En place sur le site |
| Politique de confidentialité | ✅ En ligne, relue et validée par vous le 14 novembre |
| Mentions légales | ✅ En ligne sur `saasclair.com/mentions-legales` (éditeur Kelenix Tech, directeur de la publication Lionel, hébergeur Hostinger), lien dans le pied de page |
| Mesure de saasclair.com avec SaasClair | ✅ Ligne installée le 14 novembre sur tout le site (clé `6eead66e`) : vos visites, leur provenance et vos inscrits par canal arrivent dans votre propre tableau de bord. Politique de confidentialité complétée (mesure sans cookie, bouton « Ne plus compter mes visites ») |
| Recommandation « Ajoutez un lien Tarifs dans le menu » | ✅ Fausse alerte, corrigée le 14 novembre : votre menu a déjà ce lien (vers la section Tarifs de l'accueil). Rien à faire : elle disparaît seule à la prochaine analyse de votre site (6 heures au plus) |
| Tunnel « Vos tarifs freinent le passage à l'inscription » (2 visiteurs) | ✅ Conclusion trop hâtive, corrigée le 14 novembre : l'étape à corriger n'est désignée qu'à partir de 20 visiteurs, sinon « Encore trop tôt pour conclure ». Les tarifs ne sont plus accusés quand vos visiteurs ne sont pas passés par une page de tarifs. Rien à faire |
| Référencement dans les IA (ChatGPT, Gemini, Claude, Perplexity) | ✅ En place le 14 novembre : robots des IA nommés et autorisés sur les pages publiques (zones privées toujours fermées), fiche d'identité structurée (éditeur, logiciel, tarifs, questions), résumé `saasclair.com/llms.txt`, réponses de la FAQ lisibles par les robots, Bing prévenu à chaque mise en ligne (IndexNow). Mis en ligne et vérifié le 14 novembre : Bing a accepté les 6 pages. Google et Bing déclarés par vous |
| Vitesse mesurée avec PageSpeed Insights | ✅ Mesurée par vous le 14 novembre. Ordinateur : 99 / 100 / 92 / 100. Téléphone : 87 / 100 / 96 / 100, puis **92 / 100 / 100 / 100 après la correction du même jour** (le grand aperçu du tableau de bord apparaît dès le premier affichage, site vitrine allégé de 30 Ko, logo 2 fois plus léger). Toutes les notes sont au vert. Rien à faire |
| Déclaration de saasclair.com à Google et à Bing | ✅ Faite par vous le 14 novembre : Google Search Console (propriété « Domaine », plan du site `https://saasclair.com/sitemap.xml` envoyé) et Bing Webmaster Tools (importé depuis Google). « Impossible de récupérer le sitemap » juste après l'envoi est normal tant que Google ne l'a pas lu ; s'il reste affiché au bout de 2 jours, envoyez-moi une capture |
| Durées de conservation | ✅ Validées avec la politique : visites 25 mois, identifiant du visiteur 13 mois |
| Décision : écrans vides | ✅ Un dessin de l'écran, étiqueté « À quoi ressemblera cet écran », sans aucun chiffre |
| Décision : début de l'essai de 7 jours | ✅ À la création du compte (clic sur « Essai gratuit ») : c'était déjà le cas, rien à changer |
| Décision : relier les inscrits à leur visite | ✅ Automatique : le script envoie l'empreinte de l'email saisi dans le formulaire d'inscription (coupable avec `data-identify="off"`) ; inscrits par canal dans Acquisition |
| Décision : même visiteur sur `www.` et `app.` | ✅ Sans cookie : l'identifiant suit le visiteur dans les liens d'un sous-domaine à l'autre |
| Décision : intégrations (Google Analytics, Search Console, HubSpot, Pipedrive) | ✅ Affichées « Bientôt » dans Paramètres › Intégrations, sans faux bouton ; à construire si vos clients les demandent |
| Surveillance du site (UptimeRobot) | ✅ Toutes les 5 minutes sur `saasclair.com/api/health?complet=1` (site, connexion et base), alerte par email ; réglée le 14 novembre |
| Docker Desktop pour le développement local | ✅ Utile seulement si vous développez sur votre poste |
| Tarifs alignés sur l'application | ✅ Corrigé le 6 décembre : les 3 offres comprennent toutes les fonctions, seul le nombre de visites change. Retirées car absentes : plusieurs SaaS, équipe, tunnels personnalisés, rapports clients, marque blanche, API, accompagnement dédié. « Le plus choisi » devient « Recommandé ». L'écran Équipe ne fait plus croire qu'une invitation part |

---

## 5. En cas de besoin

**Téléphone perdu (double authentification de l'administration)** : dans votre session SSH,
```
sudo -u deploy bash /srv/saasclair/deploy/scripts/reset-admin-2fa.sh <votre email>
```
À la connexion suivante à `/admin`, vous reliez une nouvelle application (QR code).

**Changer un réglage du serveur** (clé, email, Google…) : modifiez `/srv/saasclair/.env`,
puis
```
sudo -u deploy bash /srv/saasclair/deploy/scripts/deploy.sh --restart
```
Ne m'envoyez jamais une clé secrète par message : elle ne va que dans ce fichier.

**Ouvrir le paiement sans TVA automatique**, en attendant Stripe Tax : ajoutez
`BILLING_AUTOMATIC_TAX=false` au `.env` du serveur, puis la commande ci-dessus.

---

## 6. Pour information : ce que je ferai, pas vous

Deux renforcements de sécurité demandent d'abord un changement de ma part. Je vous dirai
exactement quoi faire ensuite :
- **Restreindre la clé de déploiement** du serveur : il faut d'abord changer la façon dont les
  fichiers arrivent sur le serveur (aujourd'hui copiés, puis un script est lancé).
- **Clé Stripe en lecture seule** pour l'import des données de vos clients : il faut d'abord
  séparer cette clé de celle de la facturation dans le code.
