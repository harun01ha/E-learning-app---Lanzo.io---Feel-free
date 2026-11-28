---
slug: fba-restocking-inventory-health
title: "Réapprovisionnement et santé du stock : jamais de rupture, jamais de surstock"
summary: Calcule quand recommander, combien envoyer, et comment les limites de capacité d'Amazon et son score d'inventaire t'affectent.
outcome: Tu as un point de commande et une date de commande pour ton produit, dans la limite de ta capacité.
estCostText: Gratuit (le réapprovisionnement lui-même est ton prochain achat de stock)
---

::: why
Une rupture de stock arrête les ventes, te fait perdre ton classement et peut déclencher des frais. Trop de stock immobilise ton argent et coûte du stockage. Avec les longs délais de FBA, la décision de recommander doit souvent être prise **des mois** avant la rupture.
:::

## Ton point de commande

**Point de commande (unités) = ventes quotidiennes × délai total (jours) + stock de sécurité**

- **Ventes quotidiennes :** la moyenne des 30 derniers jours
- **Délai total :** production + transport + douane + réception chez Amazon. D'après les phases « Trouver un fournisseur » et « Envoyer à Amazon », souvent 60 à 90 jours en fret maritime
- **Stock de sécurité :** une marge pour les retards, notre repère : 2 à 3 semaines de ventes

### Exemple (chiffres d'exemple)

- Tu vends 4 unités par jour
- Délai de 75 jours (30 de production + 40 de transport et douane + 5 de réception)
- Stock de sécurité de 3 semaines = 21 jours × 4 = 84 unités

Point de commande = 4 × 75 + 84 = **384 unités**. Quand ton stock (chez Amazon plus celui en route) tombe à 384, passe la commande suivante.

::: callout warning
Avec une première commande de 400 unités vendues au rythme de 4 par jour, le point de commande arrive en quelques **jours** après le lancement. Prévois ta deuxième commande tôt, mais seulement si les ventes sont réelles et que les chiffres tiennent (leçon 7).
:::

## Limites de capacité

Amazon limite la quantité de stock que chaque vendeur peut envoyer et stocker, sous forme de **limite mensuelle en pieds cubes**, affichée dans le **Capacity Monitor** (Suivi de capacité) de Seller Central. Elle dépend de tes prévisions de ventes, de la performance de ton inventaire et de la place dans les entrepôts. Beaucoup de vendeurs ont vu leurs limites réduites en 2025, alors vérifie la tienne **avant** de commander plus de stock.

Si tu as besoin de plus de place, le **Capacity Manager** (Gestionnaire de capacité) te permet d'en demander contre des frais de réservation, qui peuvent être recrédités si tu vends le stock.

## Inventory Performance Index (IPI)

**Regarde cet écran :** [Amazon: What is the FBA Inventory tool?](https://sell.amazon.com/blog/fba-inventory)
Un score de 0 à 1,000 qui reflète ta gestion du stock : pas trop d'excédent, bonne rotation, peu d'unités bloquées (stock non lié à une fiche active) et rester en stock. Un score bas (des rapports tiers disent en dessous d'environ 400) peut signifier des limites plus strictes.

## Les frais de faible niveau de stock

Si ton stock tombe sous **28 jours** d'approvisionnement, Amazon peut ajouter des frais par unité expédiée. Les nouveaux vendeurs en sont dispensés pendant un an après l'arrivée de leur premier stock FBA, mais planifie comme si ça s'appliquait.

::: callout tip
Si tu peux, garde une partie du stock dans un endroit moins cher, comme l'entrepôt de ton transitaire ou Amazon Warehousing and Distribution (AWD), et envoie-le à FBA en plus petits envois. Ça t'aide à rester en stock sans dépasser ta limite de capacité.
:::

::: callout mistake
N'attends pas d'être presque en rupture pour recommander. Avec le fret maritime, quand tu t'en rends compte, il est souvent trop tard pour éviter la rupture.
:::

## Fais-le, étape par étape

::: step 1. Calcule ton point de commande

1. Point de commande = ventes quotidiennes x délai total + stock de sécurité.
2. Exemple de la leçon : 4 par jour x 75 jours = 300, plus 3 semaines de sécurité (21 x 4 = 84) = 384 unités.
3. Écris-le en haut de ta feuille de stock.

**Tu sauras que ça a marché quand** ton point de commande sera écrit.
:::

::: step 2. Vérifie ta limite de capacité

1. Ouvre **Inventory** (Inventaire), **Capacity Monitor** (ou **FBA Dashboard**) et note la limite de stockage pour ton type de taille.
2. Vérifie que la quantité à recommander plus le stock actuel rentre.

**Tu sauras que ça a marché quand** ton envoi prévu rentrera dans la limite.
:::

::: step 3. Vérifie ton IPI

1. Ouvre **Inventory**, **Inventory Performance** (Performance de l'inventaire) et lis ton score.
2. Si tu es proche du seuil, corrige l'excédent (remise), les unités bloquées (corrige la fiche) et la rotation.

**Tu sauras que ça a marché quand** tu connaîtras ton IPI et une action si besoin.
:::

::: step 4. Évite les frais de faible niveau de stock

1. Garde environ 4 semaines ou plus d'approvisionnement là où les frais s'appliquent.
2. Mets un rappel dans ton calendrier pour la date de commande.

**Tu sauras que ça a marché quand** ta date de commande sera dans le calendrier.
:::

## Si quelque chose ne va pas

- **Rupture de stock :** recommande plus tôt et ajoute des semaines de sécurité.
- **IPI bas :** retire ou solde le stock de plus de 180 jours.
- **Frais de faible niveau de stock facturés :** garde plus de semaines d'approvisionnement.
- **Capacité réduite :** envoie de plus petits lots ou utilise AWD.

::: checklist Mon plan de stock

- J'ai calculé mon point de commande
- Je connais mon délai total pour la prochaine commande
- J'ai vérifié ma limite de capacité dans Seller Central
- Je connais mon score IPI
- J'ai écrit ma date de commande dans mon calendrier
  :::

::: assignment note Mon plan de réapprovisionnement
Écris tes ventes quotidiennes, le délai, le stock de sécurité, le point de commande et la date à laquelle tu comptes l'atteindre.
:::
