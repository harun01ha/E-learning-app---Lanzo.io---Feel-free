---
slug: ds-order-automation
title: "Automatiser les commandes avec DSers ou AutoDS"
summary: "Envoie les commandes aux fournisseurs en un clic ou automatiquement, synchronise le suivi vers Shopify et fixe des règles de sécurité pour le risque, le stock et le prix."
outcome: "Une commande de test est passée de Shopify au fournisseur et son suivi est revenu, avec les règles de sécurité activées."
estCostText: "Des offres gratuites existent ; les offres payantes à partir d'environ $20 par mois [verify]"
---

::: why
Passer chaque commande à la main fonctionne pour 5 commandes par semaine, pas pour 50. Recopier des adresses provoque des erreurs de livraison, et les numéros de suivi oubliés créent des messages « où est ma commande ? ». Les applis de dropshipping passent les commandes et synchronisent le suivi à ta place, mais elles ont besoin de règles de sécurité pour ne jamais vendre un article en rupture ni expédier à perte.
:::

## Avant de commencer

- **Un produit déjà relié à un fournisseur.** Tu l'as fait en construisant ta boutique.
- **Ton interface Shopify** et un compte sur ta plateforme de fournisseurs (par exemple AliExpress pour DSers).
- **Un moyen de paiement** pour le fournisseur. Utilise une carte avec un plafond qui te rassure, pas ta carte principale.
- **Environ 45 minutes**, et une vraie commande pour tester (tu peux commander ton propre produit).

## Quoi automatiser

| Tâche                               | Que chercher dans les réglages de l'appli                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------------ |
| Passer les commandes au fournisseur | D'abord la commande groupée (« place all ») ; la commande automatique seulement plus tard  |
| Suivi renvoyé vers Shopify          | Synchronisation automatique du suivi, avec notification du client                          |
| Changements de stock                | Une alerte ou un « rupture de stock » automatique quand le stock du fournisseur est à zéro |
| Changements de prix                 | Une alerte, ou une mise à jour automatique avec une règle de marge minimale                |
| Association des variantes           | Chaque variante Shopify reliée à la variante exacte du fournisseur                         |

## Fais-le, étape par étape

::: step 1. Choisis une appli et installe-la
Ouvre la Shopify App Store depuis ton interface (**Apps**, puis **Shopify App Store**), cherche l'appli qui fonctionne le mieux avec ton fournisseur (DSers pour AliExpress ; AutoDS ou Spocket pour d'autres réseaux) et installe-la. Suis sa connexion pour relier ton compte fournisseur.

**Tu sauras que ça a marché quand** l'appli s'ouvre dans ton interface Shopify et affiche tes produits.
:::

::: step 2. Associe chaque variante
Ouvre un produit dans l'appli. Pour chaque variante (taille, couleur), vérifie qu'elle pointe vers la même variante chez le fournisseur et que le **mode d'expédition** correspond à ce que ta boutique promet. Si ta page annonce 7 à 12 jours, ne laisse pas sélectionné le mode le moins cher et le plus lent.

**Tu sauras que ça a marché quand** chaque variante affiche une variante du fournisseur avec la bonne couleur et la bonne taille, et un mode d'expédition que tu as choisi.
:::

::: step 3. Envoie une commande de test
Passe une vraie commande de ton propre produit avec ta propre adresse. Dans l'appli, ouvre la liste des commandes et envoie cette commande au fournisseur en un clic (groupée ou « place order »). N'active pas encore la commande automatique.

**Tu sauras que ça a marché quand** la plateforme du fournisseur affiche la commande avec ton adresse et la bonne variante.
:::

::: step 4. Vérifie que le suivi revient
Attends que le fournisseur expédie. Quand c'est fait, ouvre la commande dans Shopify et regarde dans la section de traitement (fulfillment) s'il y a un numéro de suivi. Vérifie que l'e-mail d'expédition t'est bien arrivé.

**Tu sauras que ça a marché quand** le numéro de suivi apparaît sur la commande Shopify sans que tu l'aies tapé.
:::

::: step 5. Fixe les règles de sécurité
Dans les réglages de l'appli, active, dans cet ordre :

1. **Alertes de stock.** Alerte ou masque le produit quand le stock du fournisseur est à zéro.
2. **Alertes de prix.** Sois alerté quand le coût du fournisseur change ; écris à côté ta marge minimale tirée de ta feuille de profit.
3. **Vérification avant commande.** Toute commande marquée à risque (voir la leçon sur Shopify Flow) ou avec une adresse incomplète est retenue pour que tu la vérifies.

**Tu sauras que ça a marché quand** tu peux nommer chaque réglage de sécurité et dire où il se trouve dans l'appli.
:::

::: step 6. Décide pour la commande automatique
Garde la commande groupée en un clic pour les 20 premières commandes. Passe à la commande automatique seulement quand tu as vu 20 commandes arriver chez le fournisseur avec la bonne variante et la bonne adresse.

**Tu sauras que ça a marché quand** tu as écrit la date ou le nombre de commandes auquel tu feras le changement.
:::

## Si quelque chose ne va pas

- **La mauvaise variante a été commandée.** L'association est fausse. Corrige-la, contacte le fournisseur tout de suite et préviens le client.
- **Le suivi ne revient jamais.** Vérifie d'abord le délai de traitement du fournisseur. Ensuite, vérifie que le réglage de synchronisation du suivi est activé. En dernier recours, recopie le numéro à la main.
- **L'appli te demande de passer à une offre supérieure.** Commence avec l'offre gratuite ; ne paie que quand ton volume de commandes l'exige, et compare le prix avec le temps gagné.

::: callout mistake
Laisser la commande automatique avec le mode d'expédition le moins cher alors que ta page produit promet une livraison plus rapide. Fais correspondre le mode d'expédition à ce que tu as promis.
:::

::: checklist Automatisation des commandes

- Une commande de test est arrivée chez le fournisseur
- Le suivi est revenu dans Shopify
- Association des variantes et de l'expédition vérifiée
- Les règles de stock et de prix sont activées
- Les commandes à risque sont retenues pour vérification
  :::

::: assignment note Mon automatisation
Écris l'appli que tu as choisie, les règles que tu as activées et les minutes par semaine que tu comptes gagner.
:::
