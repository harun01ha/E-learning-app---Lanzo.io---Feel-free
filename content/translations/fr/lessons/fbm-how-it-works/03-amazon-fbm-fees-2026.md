---
slug: amazon-fbm-fees-2026
title: "Tous les frais Amazon FBM en 2026, et les coûts qui remplacent les frais du FBA"
summary: Sache exactement ce qu'Amazon facture à un vendeur FBM, ainsi que les coûts d'expédition, d'emballage et de retours que tu paies à la place des frais d'entrepôt d'Amazon.
outcome: Tu as une liste de chaque frais Amazon et de chaque coût à ta charge pour une commande FBM.
estCostText: Gratuit
---

::: why
Le FBM a moins de frais Amazon que le FBA, ce qui le fait paraître bon marché. Mais tu prends en charge les coûts que les entrepôts d'Amazon couvraient. Si tu ne comptes que le côté d'Amazon, ta feuille de profit te mentira.
:::

## Ce qu'Amazon te facture

| Frais                                 | Combien                                                                                                                         | Quand                                   |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| **Abonnement Professional**           | $39.99 par mois                                                                                                                 | Chaque mois                             |
| _ou_ abonnement Individual            | $0.99 par article vendu, sans abonnement mensuel                                                                                | À chaque vente                          |
| **Commission de vente**               | Un pourcentage du **total** payé par l'acheteur, article **plus livraison**. 15 % dans la plupart des catégories, minimum $0.30 | À chaque vente                          |
| **Frais de gestion de remboursement** | Amazon garde 20 % de la commission de vente, jusqu'à $5                                                                         | À chaque remboursement                  |
| Publicité                             | Ce que tu choisis de dépenser                                                                                                   | Optionnelle, mais en général nécessaire |

Pour un débutant qui vend plus d'environ 40 articles par mois, l'abonnement Professional revient moins cher, et tu en as besoin pour les pubs et la plupart des rapports.

## Fais-le étape par étape

::: step 1. Ouvre un onglet de frais
Dans ta feuille de profit, ajoute un onglet nommé « Frais FBM ». En A1 et B1, écris : Poste, Montant. En colonne A à partir de la ligne 2, écris : Prix, Commission de vente, Étiquette d'expédition, Emballage, Provision pour retours, Ton temps, Total des coûts à ta charge et d'Amazon.

**Tu sauras que c'est réussi quand** l'onglet affiche sept libellés dans la colonne A.
:::

::: step 2. Remplis une commande d'exemple
Utilise ton idée de produit, ou l'exemple d'un article à $24.99. Tape le prix en B2. En B3, tape `=MAX(0.3,0.15*B2)` pour la commission de vente (utilise le pourcentage de ta catégorie s'il n'est pas de 15 %). Puis tape des estimations en B4 (étiquette, par exemple 6.5), B5 (emballage, par exemple 0.4) et B7 (ton temps : minutes fois taux horaire divisé par 60, par exemple `=5*15/60`). En B6, tape `=0.04*B2` comme provision pour retours.

Si ton tableur utilise la virgule pour les décimales, tape `;` au lieu de `,` entre les parties de la formule.

**Tu sauras que c'est réussi quand** B3 affiche 3.7485 (ou 3.75 arrondi) pour un prix de 24.99.
:::

::: step 3. Additionne et compare
En B8, tape `=SUM(B3:B7)`. En B9, tape `=B2-B8` et mets en A9 le libellé « Reste avant pubs et stock ». Regarde le chiffre.

**Tu sauras que c'est réussi quand** B8 affiche environ 12.90 et B9 environ 12.09 pour l'exemple.
:::

::: step 4. Choisis ton abonnement
En A11, tape « Articles par mois que j'attends ». Tape un nombre en B11. En B12, tape `=IF(B11*0.99>39.99,"Professional","Individual")`. Le seuil de rentabilité est d'environ 40 articles, puisque 40 fois $0.99 font $39.60.

**Tu sauras que c'est réussi quand** la cellule indique « Professional » pour 50 et « Individual » pour 20.
:::

::: step 5. Teste l'astuce de la livraison
Change B2 en 20 et ajoute une ligne de livraison de 5 comme « payée par l'acheteur » : la commission de vente sur 25 est la même que sur un article à $25. Tape `=MAX(0.3,0.15*25)` dans une cellule libre et compare avec la commission d'un article à $20 avec livraison gratuite.

**Tu sauras que c'est réussi quand** tu peux dire en une phrase pourquoi facturer la livraison ne baisse pas la commission de vente.
:::

## Si quelque chose ne va pas

- **Ton total paraît trop bas.** Tu as peut-être oublié la provision pour retours ou ton temps. Les deux sont de vrais coûts.
- **Tu ne trouves pas le pourcentage de ta catégorie.** Utilise 15 % comme estimation prudente pour l'instant, et cherche-le sur la page des frais de Seller Central avant de publier.
- **Une formule affiche une erreur.** Vérifie que les nombres sont tapés sans signe dollar dans la cellule, et que les formules commencent par `=`.

::: callout tip
Comme la commission de vente inclut la livraison, facturer $5 de livraison sur un article à $20 coûte la même commission qu'un article à $25 avec livraison gratuite. Choisis ce que les acheteurs préfèrent : en général, la livraison gratuite.
:::

## Ce qu'Amazon ne te facture pas

Pas de frais de préparation FBA, pas de frais de stockage mensuels, pas de frais de réception du stock, pas de surtaxe sur stock ancien et pas de surtaxe carburant de 3,5 % (elle s'applique aux frais de préparation d'Amazon, pas aux tiens).

## Ce que tu paies à la place

| Coût                        | Ce que c'est                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Étiquettes d'expédition** | Par commande, selon le poids, la taille et la distance (zone)                                                |
| **Emballage**               | Pochette ou carton, ruban adhésif, calage, papier d'étiquette                                                |
| **Étiquettes de retour**    | Dans la plupart des catégories, tu dois proposer des étiquettes de retour prépayées, et souvent tu les paies |
| **Ton temps**               | Préparer, emballer, messages, retours. Mets-lui un prix, même si tu ne te paies pas encore                   |
| **Stockage**                | Gratuit chez toi, ou un abonnement mensuel si tu utilises un 3PL plus tard                                   |
| **Colis perdus ou abîmés**  | Certains sont couverts par les transporteurs ou les réclamations Amazon, d'autres non                        |

Les transporteurs facturent aussi au **poids volumétrique** pour les cartons plus grands, comme Amazon le fait avec le FBA. Un grand carton léger peut coûter plus cher à expédier que ne le laisse penser son poids réel.

::: callout mistake
Ne valorise pas ton propre temps à zéro. Si le FBM n'est rentable que parce que tu travailles gratuitement, il ne survivra pas au jour où tu auras besoin d'aide.
:::

::: check Sur quoi repose la commission de vente avec le FBM ?

- [ ] Sur le prix de l'article seulement :: Elle inclut la livraison.
- [x] Sur le total payé par l'acheteur : article plus livraison :: Exact. Donc $5 de livraison sur un article à $20 coûtent la même commission que $25 avec livraison gratuite.
      :::

::: check Quel coût paies-tu avec le FBM à la place des frais d'entrepôt d'Amazon ?

- [ ] Les frais de préparation FBA :: Ils ne sont pas facturés sur les commandes FBM.
- [x] Les étiquettes d'expédition, l'emballage et les étiquettes de retour :: Exact. Compte-les ou ta feuille de profit te mentira.
      :::

::: checklist Mes frais FBM

- Je connais les deux abonnements et celui dont j'ai besoin
- Je sais que la commission de vente inclut la livraison
- Je connais les frais de gestion de remboursement
- J'ai listé mes coûts propres : étiquettes, emballage, retours, temps
- Je sais que les transporteurs peuvent facturer au poids volumétrique
  :::

::: assignment note Ma liste de frais
Liste chaque frais Amazon et chaque coût à ta charge pour une commande de ton idée de produit, avec une estimation approximative de chaque coût propre.
:::
