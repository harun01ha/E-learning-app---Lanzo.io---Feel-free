---
slug: kdp-check-competition
title: Vérifie la concurrence honnêtement
summary: Regarde les livres avec lesquels tu serais en concurrence sur la première page et juge si un nouveau livre pourrait vraiment y gagner une place.
outcome: Chacune de tes meilleures expressions a une note de concurrence et des remarques sur ce que les leaders font bien et mal.
estCostText: Gratuit
---

::: why
La demande seule ne suffit pas. Si la première page est pleine de livres avec des milliers d'avis, publiés par de grands éditeurs, un nouveau livre aura du mal. Si elle est pleine de livres faibles qui se vendent quand même, c'est ta chance.
:::

## Regarde seulement la première page

Pour chaque expression de recherche, regarde la **première page de résultats** en ignorant les livres « Sponsored » (Sponsorisé), qui sont des publicités. La plupart des acheteurs ne vont jamais plus loin.

## Ce qu'il faut noter pour les 10 premiers

| À vérifier                   | Ce que ça te dit                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| **BSR**                      | Ces livres se vendent-ils ? (leçon 2)                                               |
| **Nombre d'avis**            | À quel point il est difficile de paraître digne de confiance                        |
| **Note en étoiles**          | Les acheteurs sont-ils contents ? Sous 4,2, il y a souvent des manques              |
| **Qualité de la couverture** | Pourrais-tu faire mieux ?                                                           |
| **Éditeur**                  | Les grands éditeurs ont plus de force marketing                                     |
| **Date de publication**      | Beaucoup de nouveaux livres qui se vendent = il reste de la place pour les nouveaux |
| **Prix**                     | Ce que les acheteurs s'attendent à payer                                            |

## Notre note de concurrence

| Note      | À quoi ressemble la première page                                                                                                             | Notre avis                                |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **Vert**  | Plusieurs livres se vendent (BSR sous ~100 000), certains avec moins de 100 avis, certains avec des couvertures faibles ou de mauvaises notes | Bonnes chances                            |
| **Jaune** | Les ventes sont bonnes, mais la plupart des leaders ont plus de 500 avis et des couvertures solides                                           | Possible avec un angle nettement meilleur |
| **Rouge** | Rien ne se vend, ou la première page n'est que de grands éditeurs avec des milliers d'avis                                                    | Laisse tomber ou resserre le sujet        |

Ce sont nos repères, pas des règles d'Amazon.

## Repère les occasions

- **Des livres récents qui se vendent bien avec peu d'avis :** les acheteurs de cette niche sont ouverts aux nouveaux auteurs.
- **De mauvaises notes sur des livres populaires :** tu peux corriger ce dont les lecteurs se plaignent.
- **De vieux livres démodés qui se vendent encore :** il y a de la place pour une version neuve et mise à jour.

## Fais-le, étape par étape

::: step 1. Crée l'onglet concurrence
Dans ta feuille de recherche, ajoute un onglet « Concurrence » avec les colonnes : Expression, Livres sous 100k de BSR, Moins d'avis, Note. Écris tes cinq meilleures expressions dans la colonne A.

**Tu sais que ça a marché quand** cinq expressions sont dans la colonne A.
:::

::: step 2. Lis la première page pour chaque expression
Cherche chaque expression dans Books (Livres), ignore les résultats Sponsored et ouvre les 10 premiers. Pour chacun, note le BSR, le nombre d'avis, la note en étoiles, la qualité de la couverture et l'éditeur. Compte combien ont un BSR sous 100 000 et écris-le en B. Écris en C le plus petit nombre d'avis de la première page.

**Tu sais que ça a marché quand** B et C sont remplies pour les cinq expressions.
:::

::: step 3. Note chaque expression
En D2, écris `=IF(AND(B2>=3,C2<100),"Vert",IF(B2>=3,"Jaune","Rouge"))` et copie-la vers le bas. Si ta feuille utilise la virgule pour les décimales, écris `;` à la place de `,` entre les parties de la formule.

**Tu sais que ça a marché quand** une expression avec 4 livres forts et un à 60 avis affiche Vert, une avec 5 livres forts mais tous à plus de 500 avis affiche Jaune, et une où rien ne se vend affiche Rouge.

C'est un repère. Compare le résultat avec ce que tu vois toi-même et change une note si les couvertures ou les leaders disent autre chose.
:::

::: step 4. Écris une occasion par expression
Pour chaque expression verte ou jaune, écris un manque : couverture faible, mauvaise note, vieux livre, ou livre récent avec peu d'avis qui se vend.

**Tu sais que ça a marché quand** chaque expression verte ou jaune a une ligne d'occasion.
:::

## Si quelque chose ne va pas

- **Tout est rouge.** Resserre le sujet en ajoutant à l'expression un type d'acheteur ou une situation, ou essaie un autre sujet.
- **Tout est vert.** Méfie-toi. Vérifie que tu as ignoré les publicités et que tu lis le BSR du bon format.
- **Tu n'arrives pas à juger une couverture.** Compare-la aux trois meilleures de la page et dis si la tienne pourrait faire mieux.

::: callout mistake
Compter le nombre total de résultats de recherche (« seulement 300 résultats, facile ! »). Amazon remplit les résultats avec des articles vaguement liés. Ce qui compte, c'est la qualité et les ventes de la première page.
:::

::: check Ton expression n'a que 300 résultats de recherche. Est-ce bon signe ?

- [ ] Oui, concurrence facile :: Amazon remplit les résultats avec des articles vaguement liés.
- [x] Ça ne dit pas grand-chose : vérifie la qualité et les ventes de la première page :: Exact. La première page, c'est ce que voient les acheteurs.
      :::

::: check Des livres récents avec peu d'avis se vendent bien sur la première page. Qu'est-ce que ça veut dire ?

- [x] Les acheteurs de ce domaine sont ouverts aux nouveaux auteurs :: Exact. C'est un signe vert.
- [ ] La niche est en train de mourir :: Ils se vendent, donc non.
      :::

::: checklist Vérification de la concurrence

- J'ai vérifié la première page sans les publicités
- J'ai noté BSR, avis, note, couverture, éditeur, date et prix
- Chaque expression a une note verte, jaune ou rouge
  :::

::: assignment note Note tes expressions
Note tes 5 meilleures expressions en vert, jaune ou rouge, et écris une occasion repérée pour chacune.
:::
