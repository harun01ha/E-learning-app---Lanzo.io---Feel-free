---
slug: kdp-best-sellers-rank
title: "Best Sellers Rank : ce qu'il te dit et ce qu'il ne te dit pas"
summary: Apprends à lire le Best Sellers Rank (BSR) d'un livre, à l'utiliser pour vérifier si un type de livre se vend, et à connaître ses limites.
outcome: Tu sais utiliser le BSR pour juger si des livres similaires se vendent, sans lui faire trop confiance.
estCostText: Gratuit
---

::: why
Le BSR est le seul chiffre gratuit qu'Amazon montre et qui donne un indice sur les ventes. Bien lu, il t'évite de faire un livre que personne n'achète. Mal lu, il te fait courir après des chiffres qui changent tous les jours.
:::

## Où le trouver

Tu l'as déjà trouvé dans ta victoire rapide : sur la page d'un livre, sous **Product details** (Détails du produit), le **Best Sellers Rank**. Le premier chiffre est le rang parmi tous les livres de cette boutique, les autres sont des rangs dans des catégories plus petites, et **plus c'est bas, mieux c'est**.

## Comment Amazon le décrit

- Le classement compare l'**activité des clients autour d'un livre avec celle des autres livres**. Les ventes récentes comptent plus, mais l'historique compte aussi.
- Il se met à jour **au moins une fois par jour**, et les changements peuvent mettre jusqu'à deux jours à apparaître.
- **Chaque format a son propre rang** : l'ebook, le livre broché et le livre relié d'un même livre sont différents.
- Amazon dit que le rang **n'est pas un moyen précis de suivre les ventes** ni de comparer des livres de catégories différentes.

## Comment l'utiliser dans ta recherche (nos repères)

Regarde les **10 à 20 premiers résultats** d'une recherche, sans compter les publicités. Pour Amazon.com, dans « Books » (Livres) :

| Plage de BSR                | Sens approximatif                                                |
| --------------------------- | ---------------------------------------------------------------- |
| Moins de 50 000             | Se vend régulièrement, sans doute plusieurs exemplaires par jour |
| De 50 000 à 200 000         | Vend quelques exemplaires la plupart des semaines                |
| Au-dessus d'environ 500 000 | Se vend rarement                                                 |

Un bon signe : **plusieurs livres** (pas seulement un best-seller) sur la première page avec un BSR sous environ 100 000.

Ce sont nos repères approximatifs, basés sur la façon dont le BSR se comporte, pas des chiffres d'Amazon.

## Les calculateurs BSR vers ventes

Des outils gratuits (par exemple le calculateur de BSR de Self-Publishing Titans) transforment un rang en nombre de ventes estimé par jour. Ce sont des **estimations**. Chaque outil donne des chiffres différents. Utilise-les pour comparer des livres, pas pour prévoir des revenus.

## Les limites

- Un rang est un **instantané**. Un livre au rang 5 000 aujourd'hui peut être au 300 000 la semaine prochaine. Vérifie plusieurs fois, ou utilise un outil qui montre l'historique du rang.
- Une grosse promotion ou un coup de publicité peut faire paraître un rang meilleur que les ventes normales.
- Un bon rang montre que les gens achètent ce **livre**, pas qu'ils achèteront **le tien** (leçon 6).

## Fais-le, étape par étape

::: step 1. Trouve un rang
Ouvre amazon.com, cherche l'une de tes idées de sujet dans **Books** (Livres) et ouvre le premier résultat non sponsorisé. Descends jusqu'à **Product details** (Détails du produit) et trouve le Best Sellers Rank.

**Tu sais que ça a marché quand** tu vois une ligne comme « #16,025 in Books ».
:::

::: step 2. Rassemble dix rangs
Fais pareil pour les 10 premiers résultats non sponsorisés. Dans ta feuille de recherche, ajoute les dix rangs dans la colonne C d'un nouvel onglet « BSR », un par ligne, avec le titre du livre dans la colonne A.

**Tu sais que ça a marché quand** la colonne C contient dix nombres (écris-les sans virgules).
:::

::: step 3. Compte les plus forts
Dans une cellule, écris `=COUNTIF(C2:C11,"<100000")` et dans une autre `=MEDIAN(C2:C11)`. Si ta feuille utilise la virgule pour les décimales, écris `;` à la place de `,` entre les parties de la formule.

**Tu sais que ça a marché quand** la première cellule montre combien de livres sont sous 100 000, et que tu peux dire s'il y en a 3 ou plus (bon signe).
:::

::: step 4. Vérifie un deuxième jour
Rouvre les mêmes dix livres le lendemain et note les nouveaux rangs dans la colonne D. Compare.

**Tu sais que ça a marché quand** tu vois de combien les rangs ont bougé, et que tu sais qu'une seule lecture ne suffit pas.
:::

::: step 5. Essaie un calculateur gratuit
Cherche « BSR calculator » et ouvre-en un gratuit. Tape un rang de 30 000 et lis l'estimation. Note le chiffre et le nom de l'outil, et ajoute que d'autres outils donnent d'autres chiffres.

**Tu sais que ça a marché quand** tu as une estimation avec une note précisant que ce n'est qu'une supposition.
:::

## Si quelque chose ne va pas

- **Tous les rangs dépassent 500 000.** Le sujet se vend peut-être peu. Essaie un sujet voisin, plus populaire.
- **Un livre a un rang très bas et tous les autres sont hauts.** C'est un livre fort, pas un sujet fort. Regarde la médiane et le décompte.

::: callout mistake
Faire un livre parce qu'un concurrent a un super rang. Si les 19 autres résultats sont au-dessus du rang 500 000, les acheteurs choisissent cette marque, pas le sujet.
:::

::: check Un livre de la première page a un super BSR, les 19 autres sont au-dessus du rang 500 000. Bonne idée ?

- [ ] Oui, un livre montre que le sujet se vend :: Les acheteurs choisissent ce livre, pas le sujet.
- [x] Non : cherche plusieurs livres de la première page sous environ 100 000 :: Exact. Un rang, c'est seulement un livre.
      :::

::: check Qu'est-ce qu'Amazon dit que le BSR n'est pas ?

- [x] Un moyen précis de suivre les ventes :: Exact. Utilise-le pour comparer, et vérifie plusieurs fois.
- [ ] Mis à jour chaque jour :: Il se met bien à jour au moins une fois par jour.
      :::

::: checklist Lire le BSR

- Je sais trouver le BSR sur la page d'un livre
- Je sais que plus c'est bas, mieux c'est, et que chaque format a son propre rang
- Je regarde la première page, pas un seul livre
- Je traite les calculateurs comme des estimations
  :::

::: assignment note Vérification de rang
Cherche l'une de tes idées de sujet sur Amazon. Note le BSR des 10 premiers résultats qui ne sont pas des publicités et compte combien sont sous 100 000.
:::
