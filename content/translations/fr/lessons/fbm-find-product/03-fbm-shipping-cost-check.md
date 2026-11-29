---
slug: fbm-shipping-cost-check
title: "Le contrôle du coût d'expédition : poids, taille et zones avant de choisir"
summary: Estime ce que coûtera l'expédition de chaque idée, avec de vrais simulateurs de transporteurs, le poids volumétrique et une zone éloignée, puis compare avec les frais FBA.
outcome: Chacune de tes meilleures idées a dans ton tableau une taille estimée une fois emballée, un poids facturable, un prix d'étiquette et des frais FBA.
estCostText: Gratuit
---

::: why
L'expédition est en général ton plus gros coût après le produit lui-même, et c'est le carton qui la décide, pas le produit. Deux idées au même prix peuvent avoir des bénéfices très différents quand tu sais ce que coûte l'envoi de chacune à l'autre bout du pays.
:::

## Trois éléments fixent le prix

1. **Poids facturable :** le plus élevé entre le poids réel et le **poids volumétrique** du carton emballé.
2. **Zone :** la distance que parcourt le colis. Sur le territoire continental des États-Unis, les zones vont de 1 (proche) à 8 (à l'autre bout du pays).
3. **Service :** le terrestre est le moins cher ; les services plus rapides coûtent plus.

## Le poids volumétrique en 2026

Les transporteurs facturent les grands cartons légers comme s'ils étaient plus lourds :

**Poids volumétrique (lb) = longueur × largeur × hauteur (pouces) ÷ diviseur**

| Transporteur | Diviseur                                                    | Quand il s'applique                               |
| ------------ | ----------------------------------------------------------- | ------------------------------------------------- |
| USPS         | **139** depuis le 12 juillet 2026 (c'était 166)             | Colis de plus de 1 pied cube (1 728 pouces cubes) |
| UPS          | 139 pour les tarifs quotidiens, 166 pour les tarifs publics | Tous les colis                                    |

USPS arrondit aussi désormais chaque côté **à l'unité supérieure** de pouce, donc un côté de 14,1 pouces compte pour 15.

**Exemple** (inventé pour montrer la méthode) : un set d'ustensiles de cuisine pèse 11 lb emballé, dans un carton de 16 × 12 × 10 pouces. Volume : 1 920 pouces cubes, soit plus de 1 pied cube. Poids volumétrique : 1 920 ÷ 139 = 13,8, donc il est facturé **14 lb**, pas 11. Un carton de 15 × 12 × 9 (1 620 pouces cubes) serait sous 1 pied cube, donc USPS facturerait les 11 lb réelles.

## Ton contrôle, pour chaque idée

1. **Estime la taille et le poids une fois emballé.** Utilise l'annonce d'un produit similaire (Amazon indique le poids et la taille de l'article) et ajoute environ 1 pouce par côté et un peu de poids pour l'emballage.
2. **Calcule le poids facturable** avec la formule ci-dessus.
3. **Obtiens un prix d'étiquette** sur le simulateur en ligne du transporteur (USPS, UPS) pour ton code postal vers une zone éloignée, par exemple de la côte est vers la Californie.
4. **Obtiens les frais FBA** pour la même taille et le même poids dans la **Revenue Calculator** (Calculateur de revenus) d'Amazon.
5. **Mets les deux dans ton tableau de bénéfices** (onglets FBM et FBA).

| Idée | Taille emballée | Poids réel | Poids facturable | Étiquette, zone éloignée | Frais FBA |
| ---- | --------------- | ---------- | ---------------- | ------------------------ | --------- |
|      |                 |            |                  |                          |           |

## Fais-le, étape par étape

::: step 1. Crée l'onglet d'expédition
Dans ton tableau, ajoute un onglet nommé « Expédition ». En ligne 1, écris : Idée, Longueur, Largeur, Hauteur, Poids réel (lb), Volume, Poids facturable, Étiquette zone éloignée, Frais FBA, Écart. Écris le premier exemple en ligne 2 : `Set de cuisine`, 16, 12, 10, 11.

**Tu sauras que ça a marché quand** la ligne 2 contiendra le nom et les quatre nombres.
:::

::: step 2. Ajoute les formules
En F2, écris `=ROUNDUP(B2,0)*ROUNDUP(C2,0)*ROUNDUP(D2,0)`. En G2, écris `=IF(F2>1728,MAX(E2,ROUNDUP(F2/139,0)),E2)`. En J2, écris `=I2-H2` (les frais FBA moins ton étiquette : un nombre positif veut dire que le FBM est moins cher à expédier). Si ton tableur utilise la virgule pour les décimales, écris `;` à la place de `,` entre les parties d'une formule.

**Tu sauras que ça a marché quand** F2 affichera 1 920 et G2 affichera 14 pour l'exemple du set de cuisine.
:::

::: step 3. Teste le seuil
Ajoute une deuxième ligne avec 15, 12, 9 et 11 lb. Vérifie le résultat.

**Tu sauras que ça a marché quand** F3 affichera 1 620 et G3 affichera 11, parce que le carton est sous 1 pied cube, soit 1 728 pouces cubes.
:::

::: step 4. Obtiens un vrai prix d'étiquette
Choisis ta meilleure idée. Estime la taille emballée (produit plus 1 pouce par côté) et le poids. Ouvre le site d'USPS ou d'UPS et utilise son simulateur de prix en ligne : tape un code postal proche de chez toi comme origine et un code postal à l'autre bout du pays comme destination, puis saisis la taille et le poids. Écris le prix terrestre le moins cher en H.

**Tu sauras que ça a marché quand** H contiendra un prix pour une zone éloignée, pas pour ta propre ville.
:::

::: step 5. Obtiens les frais FBA et termine le tableau
Ouvre la Revenue Calculator d'Amazon (tu l'as utilisée dans la victoire rapide), trouve un produit similaire et écris ses frais Amazon Fulfillment en I. Répète les étapes 4 et 5 pour tes 5 meilleures idées.

**Tu sauras que ça a marché quand** cinq lignes auront un prix d'étiquette, des frais FBA et un écart, et que tu pourras nommer l'idée avec le plus grand écart.
:::

## Si quelque chose ne va pas

- **Le simulateur du transporteur n'accepte pas ta taille.** Arrondis chaque côté au pouce supérieur et réessaie.
- **Une étiquette coûte plus que les frais FBA pour toutes les idées.** Alors le FBM ne convient pas à ces produits. Essaie des idées plus lourdes ou plus volumineuses, ou passe au FBA.
- **Tu ne connais pas le poids emballé.** Pèse un article similaire chez toi et ajoute 5 à 10 pour cent pour le carton.

::: callout tip
Les étiquettes achetées via Buy Shipping d'Amazon ou une application d'expédition sont en général moins chères que le prix public sur le site du transporteur. Les prix publics suffisent pour ce contrôle : si l'idée marche au prix public, elle marchera mieux ensuite.
:::

::: callout mistake
Ne calcule pas l'expédition vers la zone d'à côté. Tes acheteurs seront dans tout le pays : planifie avec une zone éloignée et considère les commandes proches comme un bonus.
:::

::: check Un produit de 11 lb part dans un grand carton dont le poids volumétrique est de 14 lb. Qu'est-ce qui est facturé ?

- [ ] 11 lb :: Les transporteurs facturent le plus élevé des deux.
- [x] 14 lb :: Exact. Un carton un peu plus petit peut faire économiser de l'argent sur chaque commande.
      :::

::: check Qu'est-ce qui fixe le prix de l'étiquette ?

- [ ] Seulement le poids du produit :: Le carton et la distance comptent aussi.
- [x] Le poids facturable, la zone (distance) et le service :: Exact. L'expédition est décidée par le carton, pas seulement par le produit.
      :::

::: checklist Mon contrôle d'expédition

- J'ai estimé la taille et le poids emballés de chacune de mes meilleures idées
- J'ai calculé le poids facturable avec le bon diviseur
- J'ai obtenu un prix d'étiquette pour zone éloignée pour chacune
- J'ai obtenu les frais FBA de chacune dans la Revenue Calculator
- Les deux sont dans mon tableau de bénéfices
  :::

::: assignment note Mon tableau d'expédition
Colle ton tableau pour tes 5 meilleures idées et écris laquelle a le plus grand écart en faveur du FBM.
:::
