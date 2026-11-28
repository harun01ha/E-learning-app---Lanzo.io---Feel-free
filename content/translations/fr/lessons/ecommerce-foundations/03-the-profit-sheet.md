---
slug: the-profit-sheet
title: "La feuille de bénéfices"
summary: "Crée la feuille qui te dit ce que chaque vente te laisse vraiment, avant les publicités."
outcome: "Ta feuille de bénéfices fonctionne avec un produit d'exemple."
estCostText: "Gratuit (Google Sheets ou Excel)"
---

::: why
La plupart des boutiques de débutants qui échouent n'ont jamais connu leur vrai bénéfice par vente. Elles ont compté le prix du produit et oublié les frais, les remboursements et les taxes. Cette feuille rend chaque coût visible, pour que tu ne testes que des produits qui peuvent vraiment rapporter de l'argent.
:::

## Avant de commencer

- **Un compte Google gratuit** (pour Google Sheets) ou Excel. C'est plus facile avec un ordinateur portable, mais l'appli Google Sheets sur téléphone marche aussi.
- **15 minutes.**
- Pas encore de produit. Tu construis la feuille avec un exemple, puis tu la réutilises pour chaque produit que tu envisageras.

## Ce que contient la feuille

Une ligne par produit, et ces colonnes :

| Colonne                          | Ce qu'on y met                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------- |
| A. Produit                       | Son nom                                                                               |
| B. Prix de vente                 | Ce que paie le client, livraison comprise si la livraison est « gratuite »            |
| C. Taxe incluse dans le prix     | Seulement si tes prix incluent la TVA (UE). Sinon 0                                   |
| D. Chiffre d'affaires            | B − C. L'argent qui est vraiment à toi                                                |
| E. Coût du produit               | Ce que le fournisseur facture pour l'article                                          |
| F. Coût de livraison             | Ce que le fournisseur facture pour l'expédier à ton client                            |
| G. Droits de douane et frais d'importation | Si toi ou ton fournisseur les payez pour ton pays (une phase suivante en parle) |
| H. Frais de paiement             | Le pourcentage de ton prestataire × B, plus ses frais fixes                           |
| I. Applis par commande           | Coût mensuel des applis ÷ le nombre de commandes que tu attends par mois              |
| J. Réserve pour remboursements   | Une part du prix que tu penses perdre en remboursements et en problèmes               |
| K. Coût total avant publicités   | E + F + G + H + I + J                                                                 |
| L. Bénéfice avant publicités     | D − K                                                                                 |
| M. Marge avant publicités        | L ÷ D, en pourcentage                                                                 |

## Un exemple pas à pas

Les chiffres ci-dessous sont des **chiffres d'exemple** pour montrer comment la feuille fonctionne. Remplace-les par de vrais devis pour ton produit. Seuls les frais de paiement sont un vrai taux : celui de l'offre Basic de Shopify pour les paiements par carte en ligne, tel qu'il apparaissait sur la page de tarifs américaine de Shopify le 26 octobre 2026.

| Élément                               | Exemple (boutique américaine)                          |
| ------------------------------------- | ------------------------------------------------------ |
| Prix de vente (B)                     | $39.99                                                 |
| Taxe incluse dans le prix (C)         | $0 (la taxe de vente américaine s'ajoute par-dessus)   |
| Chiffre d'affaires (D)                | $39.99                                                 |
| Coût du produit (E)                   | $9.00                                                  |
| Coût de livraison (F)                 | $6.00                                                  |
| Droits de douane (G)                  | $0 dans cet exemple                                    |
| Frais de paiement (H)                 | 2.9% × 39.99 + $0.30 = $1.46                           |
| Applis par commande (I)               | $0.50                                                  |
| Réserve pour remboursements (J)       | 5% × 39.99 = $2.00                                     |
| **Total avant publicités (K)**        | **$18.96**                                             |
| **Bénéfice avant publicités (L)**     | **$21.03**                                             |
| **Marge (M)**                         | **53%**                                                |

Ce produit te laisse environ $21 par vente **avant** de payer pour trouver le client. La leçon suivante montre quelle part de cette somme tu peux dépenser en publicités.

## Construis-la, clic par clic

::: step 1. Crée la feuille

1. Va sur [sheets.google.com](https://sheets.google.com) et clique sur **Blank spreadsheet** (Feuille de calcul vierge), ou ouvre un nouveau classeur Excel.
2. Clique sur le titre en haut à gauche et appelle-le **Feuille de bénéfices**.
3. Dans la ligne 1, tape les 13 noms de colonne du tableau ci-dessus, de A1 à M1 : Produit, Prix de vente, Taxe incluse dans le prix, Chiffre d'affaires, Coût du produit, Coût de livraison, Droits de douane, Frais de paiement, Applis par commande, Réserve pour remboursements, Coût total avant publicités, Bénéfice avant publicités, Marge avant publicités.
4. Sélectionne la ligne 1 et mets-la en **gras**. Ensuite, utilise **View → Freeze → 1 row** (Affichage → Figer → 1 ligne), pour que les noms restent visibles.

**Tu sais que ça a marché quand** la ligne 1 a 13 noms et reste en place quand tu fais défiler.
:::

::: step 2. Tape les nombres de l'exemple
Dans la ligne 2, tape seulement les cellules que tu remplis à la main :

| Cellule | Tape    |
| ------- | ------- |
| A2      | Exemple |
| B2      | 39.99   |
| C2      | 0       |
| E2      | 9       |
| F2      | 6       |
| G2      | 0       |
| I2      | 0.5     |

Laisse D, H, J, K, L et M vides. La feuille les calcule.

**Tu sais que ça a marché quand** la ligne 2 a sept cellules remplies et six vides.
:::

::: step 3. Ajoute les six formules
Clique sur chaque cellule, tape la formule exactement comme elle est écrite, puis appuie sur Entrée.

| Cellule | Formule          | Ce qu'elle fait                                       |
| ------- | ---------------- | ----------------------------------------------------- |
| D2      | `=B2-C2`         | Chiffre d'affaires : le prix moins la taxe incluse    |
| H2      | `=B2*0.029+0.30` | Frais de paiement : 2.9% du prix plus $0.30           |
| J2      | `=B2*0.05`       | Réserve pour remboursements : 5% du prix              |
| K2      | `=SUM(E2:J2)`    | Coût total avant publicités                           |
| L2      | `=D2-K2`         | Bénéfice avant publicités                             |
| M2      | `=L2/D2`         | Marge avant publicités                                |

Si ton tableur utilise la virgule pour les décimales, tape `;` à la place de `,` entre les parties d'une formule.

Ensuite, clique sur **M2** et choisis **Format → Number → Percent** (Format → Nombre → Pourcentage).

Les 2.9% et $0.30 de H2 sont le taux de l'exemple. Remplace-les par le taux de **ton** prestataire de paiement pour ton pays quand tu le connaîtras.

**Tu sais que ça a marché quand** L2 affiche **21.03** et M2 affiche **53%**. Si c'est le cas, ta feuille est correcte. Sinon, va voir « Si quelque chose ne va pas » plus bas.
:::

::: step 4. Rends-la réutilisable

1. Clique sur le numéro de ligne **2** pour sélectionner toute la ligne, et copie-la.
2. Clique sur la ligne **3** et colle. Les formules viennent avec.
3. Dans la ligne 3, remplace le nom et les nombres de B, C, E, F, G et I par un produit qui t'intéresse. Des estimations suffisent pour aujourd'hui.
4. Lis L3 et M3.

À partir de maintenant, chaque nouveau produit est une ligne copiée.

**Tu sais que ça a marché quand** la ligne 3 affiche un bénéfice différent, et qu'il change quand tu changes le prix de vente.
:::

::: callout warning
Dans l'UE, les prix affichés aux consommateurs doivent inclure les taxes et les frais de livraison. Donc si tu vends à €39.99 et que la TVA est comprise, une partie de cet argent revient à l'État. Mets-la dans la colonne C. (Le taux de TVA dépend du pays ; les leçons « Les règles de ton pays » l'expliquent.)
:::

::: callout tip
Vendre à des clients à l'étranger coûte en général plus cher en frais de carte. Sur la page de tarifs américaine de Shopify, les cartes internationales ajoutent 1% au taux. Utilise le taux de **ton** prestataire et de ton pays.
:::

::: callout mistake
Ne laisse pas la réserve pour remboursements à zéro. Certains colis se perdent, certains clients changent d'avis et certains produits cassent. Si tu ne le prévois pas, chaque problème mange directement un bénéfice que tu croyais avoir.
:::

## Si quelque chose ne va pas

- **L2 n'est pas 21.03.** Vérifie B2 (39.99), puis chaque formule avec le tableau. L'erreur habituelle, c'est un nombre tapé dans une cellule de formule.
- **Une cellule affiche la formule comme du texte.** Elle doit commencer par `=`, sans espace avant.
- **Ton ordinateur utilise des virgules pour les décimales.** Tape 39,99 et 0,029, et utilise `;` si ton tableur le demande entre les parties de la formule.
- **M2 affiche 0.53 et pas 53%.** Mets la cellule au format pourcentage.

::: check Qu'oublient la plupart des boutiques de débutants qui échouent ?

- [ ] Le prix du produit :: C'est en général le seul coût qu'ils comptent.
- [x] Les frais, les remboursements et les taxes :: Exact. La feuille rend chaque coût visible avant de tester.
      :::

::: check Qu'est-ce que le « bénéfice avant publicités » ?

- [x] Le chiffre d'affaires moins tous les coûts sauf les publicités :: Exact. Produit, livraison, droits de douane, frais de paiement, applis et remboursements.
- [ ] Le prix de vente moins le coût du produit :: Ça oublie la livraison, les frais et les remboursements.
- [ ] Ce qui reste après les publicités :: C'est ton bénéfice final, pas le bénéfice avant publicités.
      :::

::: checklist Ma feuille de bénéfices

- La feuille a les 13 colonnes
- J'ai rempli une ligne avec l'exemple ci-dessus et j'ai obtenu le même résultat
- J'ai ajouté une deuxième ligne avec un produit que j'aime, avec mes meilleures estimations
  :::

::: assignment note Construis et teste ta feuille
Construis la feuille, copie l'exemple et vérifie que tu obtiens $21.03 de bénéfice avant publicités. Ensuite, ajoute une ligne avec n'importe quel produit qui t'intéresse et écris ici sa marge. Des estimations suffisent pour l'instant.
:::
