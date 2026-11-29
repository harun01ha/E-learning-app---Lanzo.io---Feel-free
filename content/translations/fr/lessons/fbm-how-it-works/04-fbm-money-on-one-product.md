---
slug: fbm-money-on-one-product
title: "L'argent sur un produit : ta feuille de profit FBM"
summary: Ajoute un onglet FBM à ta feuille de profit, travaille un produit d'exemple et compare-le au FBA pour voir quand expédier toi-même est vraiment rentable.
outcome: Ta feuille de profit montre le profit, la marge et le retour sur investissement d'un produit FBM d'exemple, à côté du résultat FBA du même produit.
estCostText: Gratuit (Google Sheets ou Excel)
---

::: why
Le FBM convient à certains produits et pas à d'autres, et le seul moyen de le savoir, ce sont les chiffres. Cette feuille est l'outil que tu utiliseras pour accepter ou rejeter chaque idée de produit dans la phase « Trouve un produit adapté au FBM ».
:::

## Deux mots à connaître

- **Coût de revient (landed cost) :** ce que coûte une unité quand elle arrive chez toi ou dans ton entrepôt : prix d'usine plus transport, droits de douane et inspection, divisé par le nombre d'unités.
- **Retour sur investissement (ROI) :** profit ÷ coût de revient. À quel point chaque dollar de stock travaille.

## Ajoute un onglet FBM

Ouvre la feuille de profit de la phase « L'argent en chiffres simples » et ajoute un onglet appelé « FBM » :

| Colonne                     | Ce qu'on y met                                                   |
| --------------------------- | ---------------------------------------------------------------- |
| A. Produit                  | Nom et taille                                                    |
| B. Prix                     | Ce que paie l'acheteur, livraison comprise                       |
| C. Coût de revient          | Usine + transport + droits + inspection, par unité               |
| D. Commission de vente      | % de la catégorie × B (au moins $0.30)                           |
| E. Étiquette d'expédition   | Via Buy Shipping ou un devis de transporteur, pour une zone type |
| F. Emballage                | Pochette ou carton, ruban adhésif, calage, étiquette             |
| G. Ton temps                | Minutes par commande × ton taux horaire ÷ 60                     |
| H. Pubs par unité           | Ton budget pub ÷ unités que tu comptes vendre                    |
| I. Provision pour problèmes | Une part de B pour retours, étiquettes de retour et casse        |
| J. Coûts totaux             | C + D + E + F + G + H + I                                        |
| K. Profit                   | B − J                                                            |
| L. Marge                    | K ÷ B                                                            |
| M. ROI                      | K ÷ C                                                            |

## Exemple 1 : un petit produit léger

**Tous les chiffres du produit sont des exemples**, inventés pour montrer la méthode. Le produit : des sacs réutilisables en silicone pour aliments, $24.99 avec livraison gratuite, 12 oz dans un carton de 10 × 8 × 2 pouces.

| Poste                                        | Exemple    |
| -------------------------------------------- | ---------- |
| Prix (B)                                     | $24.99     |
| Coût de revient (C)                          | $4.20      |
| Commission de vente (D) : 15 % × 24.99       | $3.75      |
| Étiquette d'expédition (E)                   | $6.50      |
| Emballage (F)                                | $0.40      |
| Ton temps (G) : 5 minutes à $15 de l'heure   | $1.25      |
| Pubs par unité (H) : plus élevées sans Prime | $4.50      |
| Provision pour problèmes (I) : 4 % × 24.99   | $1.00      |
| **Coûts totaux (J)**                         | **$21.60** |
| **Profit (K)**                               | **$3.39**  |
| **Marge (L)**                                | **14 %**   |
| **ROI (M)**                                  | **81 %**   |

Le même produit en FBA (d'après l'exemple du parcours FBA) a rapporté **$7.58, soit 30 % de marge**. Pour un petit produit léger qui se vend souvent, le FBA gagne en général : Amazon expédie moins cher que toi, et le badge Prime fait baisser le coût des pubs.

## Exemple 2 : un produit lourd

Le FBM commence à gagner quand les produits sont lourds ou volumineux, parce que les frais de préparation d'Amazon grimpent vite avec le poids. Dans un exemple de 2026 de SellerSprite, un produit de 35 lb vendu $89.99 avait plus de $50 de frais FBA par unité, contre environ $34 pour l'expédier soi-même. Cet écart, c'est le profit.

Fais le tien : mets ton produit dans les onglets FBA et FBM. Utilise la **Revenue Calculator** (Calculateur de revenus) d'Amazon pour les frais FBA et un vrai prix d'étiquette pour le FBM.

## Nos repères pour un premier produit

Les mêmes que dans le parcours FBA : **marge d'au moins 20 %** après les pubs, **ROI d'au moins 100 %** et un prix d'environ **$15 à $50**. Ce sont des repères de ce parcours, pas des règles d'Amazon. L'exemple 1 ne les atteint pas en FBM, et c'est exactement à ça que sert la feuille.

## Fais-le étape par étape

::: step 1. Crée les en-têtes
Dans ta feuille de profit, ajoute un onglet nommé « FBM ». À la ligne 1, cellules A1 à M1, tape les 13 noms de colonnes du tableau (Produit, Prix, Coût de revient, Commission de vente, Étiquette d'expédition, Emballage, Ton temps, Pubs par unité, Provision pour problèmes, Coûts totaux, Profit, Marge, ROI).

**Tu sauras que c'est réussi quand** les 13 noms sont en A1 à M1, un par cellule.
:::

::: step 2. Tape l'exemple 1 à la ligne 2
Tape les données : A2 `Sacs en silicone`, B2 `24.99`, C2 `4.20`, E2 `6.50`, F2 `0.40`, H2 `4.50`. Puis tape les formules :

- D2 : `=MAX(0.3,0.15*B2)`
- G2 : `=5*15/60`
- I2 : `=0.04*B2`
- J2 : `=C2+D2+E2+F2+G2+H2+I2`
- K2 : `=B2-J2`
- L2 : `=K2/B2` (mets-la au format pourcentage)
- M2 : `=K2/C2` (mets-la au format pourcentage)

Si ton tableur utilise la virgule pour les décimales, tape `;` au lieu de `,` entre les parties de la formule.

**Tu sauras que c'est réussi quand** J2 affiche environ 21.60, K2 environ 3.39, L2 14 % et M2 81 %.
:::

::: step 3. Ajoute la comparaison avec le FBA
Ajoute une ligne 3 avec le même produit en FBA : tape le profit de l'exemple du parcours FBA ($7.58) en K3 et 30 % en L3, et mets en A3 le libellé « Même produit, FBA ». Regarde les deux marges côte à côte.

**Tu sauras que c'est réussi quand** tu peux dire lequel est meilleur pour ce produit et de combien de points de pourcentage.
:::

::: step 4. Teste ton propre produit lourd
À la ligne 5, mets une idée de produit plus lourd (environ 10 lb). Récupère les frais FBA avec le Calculateur de revenus d'Amazon (la leçon de la victoire rapide montre où) et un vrai devis d'étiquette pour le FBM (le calculateur de tarifs en ligne d'un transporteur convient). Remplis les mêmes colonnes pour la ligne FBM, et écris le profit FBA sur une deuxième ligne.

**Tu sauras que c'est réussi quand** les deux lignes ont un profit et que tu sais lequel est le plus élevé.
:::

::: step 5. Vérifie les repères
En N1, tape « Valide ? » et en N2, tape `=IF(AND(L2>=0.2,M2>=1,B2>=15,B2<=50),"Oui","Non")`. Copie-la vers le bas sur tes autres lignes.

**Tu sauras que c'est réussi quand** l'exemple 1 affiche « Non » et que tu peux dire lesquelles des trois limites il ne respecte pas (marge et ROI).
:::

## Si quelque chose ne va pas

- **Ta marge s'affiche 0.136 et non 14 %.** Sélectionne la cellule et utilise le bouton de format pourcentage.
- **Le ROI est énorme ou affiche une erreur.** Vérifie que le coût de revient est en C et qu'il n'est pas à zéro.
- **Ton produit lourd perd de l'argent dans les deux onglets.** C'est utile : rejette-le et essaie-en un autre.

::: callout tip
Pèse et mesure le colis **emballé**, pochette comprise. Une pochette plus petite qui évite le poids volumétrique peut faire économiser plus que n'importe quelle remise négociée.
:::

::: callout mistake
N'utilise pas le prix d'étiquette le plus bas que tu trouves pour la zone la plus proche. Utilise une zone type, plus éloignée, car les acheteurs sont répartis dans tout le pays.
:::

::: check Pourquoi la feuille FBM a-t-elle une colonne « ton temps » ?

- [ ] C'est une décoration facultative :: Ton temps est un vrai coût.
- [x] Emballer chaque commande prend du temps, et ce temps a une valeur :: Exact. Minutes par commande × ton taux horaire.
      :::

::: check Pourquoi les pubs par unité sont-elles souvent plus élevées en FBM ?

- [x] Sans le badge Prime, il peut falloir plus de pubs pour faire la vente :: Exact. C'est pourquoi l'exemple utilise un coût de pub plus élevé.
- [ ] Amazon facture plus cher le clic aux vendeurs FBM :: Le prix du clic n'est pas différent en FBM.
      :::

::: checklist Ma feuille de profit FBM

- Mon onglet FBM a les 13 colonnes
- J'ai recopié l'exemple 1 et obtenu $3.39 de profit et 14 % de marge
- Je l'ai comparé au résultat FBA du même produit
- Je sais pourquoi les produits lourds conviennent souvent mieux au FBM
- J'ai donné une valeur à mon propre temps
  :::

::: assignment note Mon exemple en chiffres
Choisis une idée de produit plus lourd (par exemple autour de 10 lb). Mets-la dans les deux onglets : les frais FBA du Calculateur de revenus d'Amazon, et un vrai prix d'étiquette pour le FBM. Écris les deux profits. Lequel gagne, et de combien ?
:::
