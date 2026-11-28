---
slug: fb-reorder-points-lead-times
title: Points de réapprovisionnement et délais
summary: "Calcule le niveau de stock exact auquel tu dois recommander, pour que le nouveau stock arrive avant que tu sois en rupture."
outcome: "Chaque produit a un point de réapprovisionnement et un délai total écrits."
estCostText: Gratuit
---

::: why
La plupart des ruptures de stock ne sont pas de la malchance. Elles arrivent parce que le vendeur n'a compté que le temps de production et a oublié le fret, la douane et la réception chez Amazon. Le point de réapprovisionnement en fait un seul chiffre que tu peux surveiller.
:::

## Là où tu en étais

Tu as calculé un point de réapprovisionnement pour ton premier produit dans « Réapprovisionnement et santé de l'inventaire » (la phase « Fais tourner l'activité ») : **ventes quotidiennes × délai total + stock de sécurité**. Quand tu grandis, deux choses changent. Tu as plusieurs produits, et tu as de vrais délais issus de commandes passées au lieu de suppositions. Cette leçon transforme la formule en un chiffre écrit et une alerte pour chaque produit.

::: callout tip
Le délai total, c'est production + inspection + fret + douane et livraison + réception chez Amazon. Avec le fret maritime, il est souvent de 50 à 115 jours. Utilise les dates de ta dernière commande, pas la promesse du fournisseur.
:::

## Fais-le, étape par étape

::: step 1. Note tes vrais délais

1. Production + inspection + transport + douane + réception chez Amazon, d'après ta dernière commande.
2. Exemple de la leçon : 40 + 3 + 45 + 7 + 20 = 115 jours.

**Tu sauras que ça a marché quand** ton délai total sera écrit.
:::

::: step 2. Calcule le point de réapprovisionnement

1. Ventes quotidiennes x délai + stock de sécurité (par exemple 4 semaines).
2. Exemple : 15 par jour x 115 = 1,725 + 420 = 2,145 unités.

**Tu sauras que ça a marché quand** chaque produit aura un point de réapprovisionnement.
:::

::: step 3. Ajoute une alerte

1. Dans ta feuille, ajoute une mise en forme conditionnelle : stock sous le point de réapprovisionnement = rouge.
2. Ou un rappel dans ton agenda pour la date de réapprovisionnement.

**Tu sauras que ça a marché quand** tu recevras une alerte.
:::

::: step 4. Révise chaque mois

1. Mets à jour les ventes quotidiennes et le délai chaque mois.
2. Recalcule.

**Tu sauras que ça a marché quand** le rappel mensuel sera en place.
:::

## Si quelque chose ne va pas

- **Le délai est plus long que prévu :** ajoute des semaines de sécurité.
- **Le stock s'épuise quand même :** augmente le stock de sécurité.
- **Trop de stock :** baisse le stock de sécurité.
- **Limites de capacité :** voir la leçon suivante.

::: callout mistake
Ne compter que le stock chez Amazon. Inclus le stock en transit et celui de ton entrepôt, sinon tu commanderas deux fois.
:::

::: checklist Points de réapprovisionnement

- Vrai délai par produit
- Point de réapprovisionnement par produit
- Alerte mise en place
  :::

::: assignment note Mes points de réapprovisionnement
Pour chaque produit : ventes quotidiennes, délai, stock de sécurité, point de réapprovisionnement.
:::
