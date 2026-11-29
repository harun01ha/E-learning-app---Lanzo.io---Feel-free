---
slug: fba-money-on-one-product
title: "L'argent sur un produit : coût de revient rendu, frais Amazon, publicité et ton profit"
summary: "Ajoute un onglet FBA à ta feuille de profit et déroule un produit d'exemple ligne par ligne."
outcome: "Ta feuille de profit montre le profit, la marge et le retour d'un produit FBA d'exemple après tous les frais."
estCostText: "Gratuit (Google Sheets ou Excel)"
---

::: why
Un produit qui se vend 25 $ et coûte 4 $ à fabriquer a l'air d'une affaire en or. Après les frais d'Amazon, le transport et la publicité, il peut rester 5 $, voire moins. Cette feuille est l'outil que tu utiliseras pour accepter ou rejeter chaque idée de produit dans la phase « Trouver un produit » : autant la faire bien une fois pour toutes.
:::

## Deux mots dont tu as besoin

- **Coût de revient rendu (landed cost) :** ce qu'une unité te coûte au moment où elle arrive chez Amazon. C'est le prix d'usine plus le transport, les droits de douane et une éventuelle inspection, divisé par le nombre d'unités.
- **Retour sur investissement (ROI) :** profit ÷ coût de revient rendu. Il te dit à quel point chaque dollar de stock travaille.

## Ajoute un onglet FBA à ta feuille de profit

Ouvre la feuille de profit de la phase « L'argent en chiffres simples » et ajoute un onglet appelé « FBA ». Une ligne par produit, avec ces colonnes :

| Colonne                  | Ce qu'on y met                                                         |
| ------------------------ | ---------------------------------------------------------------------- |
| A. Produit               | Nom et taille                                                          |
| B. Prix                  | Ce que paie l'acheteur                                                 |
| C. Coût de revient rendu | Prix d'usine + transport + droits de douane + inspection, par unité    |
| D. Frais de référence    | % de la catégorie × B (au moins 0.30 $)                                |
| E. Frais de traitement   | Depuis la Revenue Calculator                                           |
| F. Placement à l'arrivée | Par unité, selon ton choix d'expédition                                |
| G. Stockage              | Pieds cubes par unité × tarif mensuel × mois où tu prévois qu'il reste |
| H. Publicité par unité   | Ton budget publicitaire ÷ unités que tu prévois de vendre              |
| I. Provision pour aléas  | Une petite part de B pour les retours et les unités abîmées            |
| J. Coûts totaux          | C + D + E + F + G + H + I                                              |
| K. Profit                | B − J                                                                  |
| L. Marge                 | K ÷ B                                                                  |
| M. ROI                   | K ÷ C                                                                  |

## Un exemple détaillé

**Tous les chiffres du produit sont un exemple**, inventé pour montrer la méthode. Les taux de frais d'Amazon sont ceux de 2026 vus dans la leçon sur les frais.

Le produit : un lot de sacs de conservation réutilisables en silicone. Prix 24.99 $. Il pèse 12 oz dans son carton, et le carton mesure 10 × 8 × 2 pouces.

**D'abord, la catégorie de taille.** Le côté le plus court (2 pouces) dépasse 0.75 pouce, donc c'est un **grand standard**, pas un petit standard. Le grand standard utilise le poids volumétrique : 10 × 8 × 2 ÷ 139 = 1.15 lb, soit environ 18.4 oz. C'est plus que les 12 oz réelles, donc Amazon facture comme si ça pesait 18.4 oz.

| Élément                                                                    | Exemple     |
| -------------------------------------------------------------------------- | ----------- |
| Prix (B)                                                                   | 24.99 $     |
| Coût de revient rendu (C) : 2.80 $ d'usine + 1.40 $ de transport et droits | 4.20 $      |
| Frais de référence (D) : 15 % × 24.99                                      | 3.75 $      |
| Frais de traitement (E) : grand standard, de 16 à 20 oz                    | 5.22 $      |
| Placement à l'arrivée (F) : un emplacement                                 | 0.35 $      |
| Stockage (G) : 0.093 pied cube × 0.78 $ × 2 mois                           | 0.14 $      |
| Publicité par unité (H)                                                    | 3.00 $      |
| Provision pour aléas (I) : 3 % × 24.99                                     | 0.75 $      |
| **Coûts totaux (J)**                                                       | **17.41 $** |
| **Profit (K)**                                                             | **7.58 $**  |
| **Marge (L)**                                                              | **30 %**    |
| **ROI (M)**                                                                | **180 %**   |

Environ 7.50 $ par unité après la publicité. Sans publicité, ce serait 10.58 $, mais presque aucun nouveau produit ne se vend sur Amazon sans un peu de publicité au début.

::: callout tip
Regarde l'effet du poids volumétrique : si le carton était plus fin d'un pouce (10 × 8 × 1), le poids volumétrique tomberait à environ 9 oz. Amazon facturerait alors sur les 12 oz réelles : 4.35 $ au lieu de 5.22 $, soit 0.87 $ d'économie sur chaque unité. **Un emballage plus petit est l'un des moyens les plus faciles d'augmenter le profit FBA.**
:::

::: image fba-how-it-works-05-d.png
L'exemple détaillé en image : où va chaque part du prix de 24.99 $. Chiffres d'exemple.
:::

## À toi de jouer, étape par étape

::: step 1. Crée l'onglet et les en-têtes
Dans ta feuille de profit, ajoute un onglet « FBA ». À la ligne 1, tape les 13 en-têtes de A à M du tableau ci-dessus.

**Tu sais que ça a marché quand** A1 à M1 contiennent les en-têtes dans l'ordre.
:::

::: step 2. Tape l'exemple à la ligne 2
Tape A2 « Sacs de conservation en silicone », B2 24.99, C2 `=2.8+1.4`, E2 5.22, F2 0.35, G2 0.14, H2 3.

**Tu sais que ça a marché quand** la ligne 2 affiche ces valeurs.
:::

::: step 3. Ajoute les formules
Tape D2 `=ROUND(0.15*B2,2)`, I2 `=ROUND(0.03*B2,2)`, J2 `=C2+D2+E2+F2+G2+H2+I2`, K2 `=B2-J2`, L2 `=K2/B2`, M2 `=K2/C2`. Mets L2 et M2 au format pourcentage. Si ton tableur utilise la virgule pour les décimales, tape `;` à la place de `,` entre les parties de la formule, par exemple `=ROUND(0.15*B2;2)`.

**Tu sais que ça a marché quand** J2 vaut 17.41, K2 vaut 7.58, L2 vaut environ 30 % et M2 vaut 180 %.
:::

::: step 4. Teste la taille du carton
Copie la ligne 2 sur la ligne 3. Change E3 en 4.35 (les frais si le carton est plus fin d'un pouce). Regarde le nouveau profit.

**Tu sais que ça a marché quand** K3 est environ 0.87 $ plus haut que K2.
:::

::: step 5. Mets un vrai produit
Copie la ligne 2 sur la ligne 4. Prends un produit du gain rapide, récupère ses frais dans la Revenue Calculator, estime le coût de revient rendu à environ un quart du prix et remplace les chiffres. Compare avec les repères : marge de 20 % ou plus, ROI de 100 % ou plus, prix de 15 $ à 50 $.

**Tu sais que ça a marché quand** tu vois si ton produit respecte les trois repères.
:::

## Si quelque chose ne va pas

- **Tes totaux diffèrent de quelques centimes.** C'est l'arrondi. Vérifie que tu as utilisé les formules comme indiqué.
- **La marge est sous 20 %.** Baisse le coût de revient rendu, augmente le prix ou choisis un carton plus petit avant d'abandonner l'idée.

## N'oublie pas l'abonnement mensuel

La formule Professional coûte 39.99 $ par mois, quoi que tu vendes. À 100 ventes par mois, cela fait 0.40 $ par unité ; à 20 ventes, 2.00 $ par unité. Ajoute une ligne sous ton tableau pour cela.

## Nos repères pour un premier produit

- **Une marge d'au moins 20 %** après la publicité.
- **Un ROI d'au moins 100 %** : chaque 1 $ de stock rapporte au moins 1 $ de profit.
- **Un prix d'environ 15 $ à 50 $.** En dessous de 15 $, les frais mangent la majeure partie du prix. Au-dessus de 50 $, le stock coûte plus cher à acheter et les retours font plus mal.

Ce sont les repères de ce cours, pas des règles d'Amazon. Un produit peut fonctionner en dehors, mais c'est plus risqué pour un premier essai.

::: callout mistake
Ne laisse pas de côté la publicité ni la provision pour aléas pour que les chiffres aient l'air meilleurs. Ta feuille est là pour te protéger, pas pour te faire plaisir.
:::

::: check Qu'est-ce que le « coût de revient rendu » (landed cost) ?

- [ ] Seulement le prix d'usine :: Cela oublie le transport, les droits de douane et l'inspection.
- [x] Ce qu'une unité te coûte au moment où elle arrive chez Amazon :: Exact. Prix d'usine plus transport, droits de douane et inspection, par unité.
      :::

::: check Comment calcule-t-on le ROI ?

- [ ] Prix ÷ coût de revient rendu :: Le prix n'est pas le profit.
- [x] Profit ÷ coût de revient rendu :: Exact. Il montre à quel point chaque dollar de stock travaille.
      :::

::: checklist Ma feuille de profit FBA

- Mon onglet FBA a les 13 colonnes
- J'ai copié l'exemple et obtenu 7.58 $ de profit et 30 % de marge
- Je sais pourquoi l'exemple est un grand standard et pas un petit standard
- J'ai ajouté une ligne pour l'abonnement mensuel
- J'ai essayé un carton plus petit et vu les frais changer
  :::

::: assignment note Mon exemple en chiffres
Change deux chiffres de l'exemple (par exemple le prix et la taille du carton) et note le nouveau profit, la nouvelle marge et le nouveau ROI. Quel changement a fait la plus grande différence ?
:::
