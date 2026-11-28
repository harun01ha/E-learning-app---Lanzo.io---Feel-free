---
slug: tiktok-ads-account-and-pixel
title: "TikTok : compte publicitaire et pixel"
summary: "Configure TikTok Ads Manager, connecte ta boutique avec l'application TikTok pour Shopify et prouve que les achats sont bien suivis."
outcome: "Ton compte publicitaire TikTok est configuré, le pixel est connecté via Shopify et Test Events affiche des événements de consultation, d'ajout au panier et de paiement."
estCostText: "Gratuit (tu ne paies que les publicités)"
---

::: why
Comme Meta, TikTok ne peut trouver des acheteurs que s'il sait qui a acheté. Son pixel et sa connexion serveur remontent ce que font les visiteurs sur ta boutique. Si le suivi ne fonctionne pas, TikTok optimise pour les mauvaises personnes et ton coût par achat n'est qu'une supposition.
:::

## Avant de commencer

- **Ton compte de marque TikTok** de la phase organique, et ton e-mail de marque.
- **Une carte bancaire** et la devise de ta boutique. Rien n'est débité tant que les publicités ne tournent pas.
- **Les politiques de ta boutique et un paiement qui fonctionne.** TikTok examine la page de destination.
- **Un ordinateur**, et ton téléphone avec l'application TikTok pour le test des événements.
- **Environ 40 minutes.** La validation du compte prend en général moins d'un jour.

## Mets-le en place

::: step 1. Crée un compte TikTok For Business [screenshot 7-7-a.png]
Va sur TikTok Ads Manager et inscris-toi avec ton e-mail professionnel. Choisis ton **pays de vente**, ta **devise** (la même que ta boutique) et ton **fuseau horaire**. Ils sont difficiles à changer ensuite.

**Tu sauras que ça a marché quand** tu peux te connecter à TikTok Ads Manager avec ton e-mail de marque.
:::

::: step 2. Business Center et ton compte TikTok
Crée un **Business Center** (le conteneur de TikTok pour les comptes publicitaires, les pixels et les personnes) et relie le compte TikTok de ta marque de la leçon « TikTok organique : configure et publie gratuitement ». Le relier te permet d'utiliser tes publications organiques comme publicités (voir « TikTok : booste ta meilleure vidéo organique »).

**Tu sauras que ça a marché quand** ton compte TikTok et ton compte publicitaire apparaissent dans le même Business Center.
:::

::: step 3. Paiement et sécurité
Ajoute un moyen de paiement. Active la vérification en deux étapes.

**Tu sauras que ça a marché quand** un moyen de paiement et les paramètres de sécurité sont enregistrés, et qu'aucune carte personnelle n'est partagée avec qui que ce soit.
:::

::: step 4. Installe l'application TikTok dans Shopify [screenshot 7-7-b.png]
Dans Shopify, ajoute l'application **TikTok** (l'application officielle de TikTok) et connecte ton compte TikTok For Business et ton compte publicitaire. Elle installe le pixel TikTok en un clic. Tu peux aussi commencer côté TikTok : **Events Manager → Connect data source → Web → Partner integration → Shopify** (Gestionnaire d'événements → Connecter une source de données → Web → Intégration partenaire → Shopify).

**Tu sauras que ça a marché quand** l'application TikTok s'affiche comme connectée dans Shopify, avec un seul pixel.
:::

::: step 5. Active les paramètres de données recommandés
TikTok recommande d'activer **Automatic Advanced Matching** (Correspondance avancée automatique) et les **first-party cookies** (cookies propriétaires) pour le pixel, afin que davantage d'achats puissent être associés. Mentionne TikTok dans ta politique de confidentialité (voir « Pages de politiques »).

**Tu sauras que ça a marché quand** les paramètres de données apparaissent activés et que ta politique de confidentialité mentionne que tu partages des données avec TikTok.
:::

## Prouve que le suivi fonctionne

::: step 6. Événements de test
Dans **Events Manager**, ouvre ton pixel et utilise **Test Events** (Événements de test). Ouvre ta boutique, regarde le produit, ajoute au panier, passe au paiement et termine une commande test. Tu peux aussi installer l'extension **Pixel Helper** de TikTok dans Chrome pour voir les événements au moment où ils se déclenchent, et consulter l'onglet **Diagnostics** pour repérer les problèmes.

**Tu sauras que ça a marché quand** les événements du tableau ci-dessous apparaissent dans l'onglet Test events de ton pixel, dont Purchase.
:::

TikTok recommande au minimum ces trois événements aux nouveaux annonceurs e-commerce :

| Événement        | Quand il se déclenche             |
| ---------------- | --------------------------------- |
| View Content     | La page produit se charge         |
| Add to Cart      | On clique sur ajouter au panier   |
| Complete Payment | La commande est terminée          |

::: callout warning
Utilise **une seule** connexion : l'application officielle. Ajouter à nouveau le pixel à la main ou avec une deuxième application compte les achats deux fois.
:::

::: callout mistake
Ne saute pas le test sous prétexte que « l'application l'a fait ». Les applications échouent en silence. Cinq minutes de test protègent tout ton budget de test.
:::

## Si quelque chose se passe mal

- **Les événements affichent zéro.** Déclenche toi-même l'action sur ta boutique depuis ton téléphone, puis laisse jusqu'à environ 10 minutes pour que le compteur se mette à jour. Un tout nouvel événement peut mettre jusqu'à quelques heures avant de pouvoir être utilisé dans une campagne.
- **Aucun événement.** Vérifie que seule l'application Shopify officielle de TikTok a installé le pixel, et désactive les bloqueurs de publicités pendant que tu testes.
- **Le compte attend une validation.** La plupart des examens se terminent en un jour. Termine d'autres leçons et reviens.
- **Le compte publicitaire est refusé.** Lis la raison, corrige la boutique (politiques, coordonnées, paiement qui fonctionne) et demande un examen une seule fois.

::: checklist Avant de terminer

- Compte Ads Manager créé avec mon e-mail de marque
- Moyen de paiement et sécurité configurés
- Application Shopify de TikTok connectée, un seul pixel
- Paramètres de données activés et ma politique de confidentialité le mentionne
- Les cinq événements, dont Purchase, vus dans Test events
  :::

::: assignment note Suivi prouvé
Écris : pays, devise et fuseau horaire du compte publicitaire, si ton compte TikTok est relié, et lesquels des trois événements tu as vus dans Test Events. Ne continue pas tant que Complete Payment n'apparaît pas.
:::
