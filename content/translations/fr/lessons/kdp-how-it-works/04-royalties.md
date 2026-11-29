---
slug: kdp-royalties-printing
title: Redevances et coûts d'impression, avec un exemple chiffré
summary: Découvre combien tu gagnes par vente d'ebook et de livre broché, avec les règles de 2026 et les coûts d'impression, chiffres réels à l'appui.
outcome: Tu sais calculer tes redevances pour n'importe quel prix avant de publier.
estCostText: Gratuit
---

::: why
Le prix décide de ce que tu gagnes par exemplaire et de la rentabilité éventuelle des pubs. Quelques centimes de coût d'impression, ou un prix un cent sous un seuil, peuvent diviser tes redevances par deux. Fais le calcul avant de publier, pas après.
:::

## Redevances de l'ebook

Tu choisis l'une de deux options :

| Option   | Taux                                                            | Quand tu peux l'utiliser                                           |
| -------- | --------------------------------------------------------------- | ------------------------------------------------------------------ |
| **70 %** | 70 % du prix public (hors TVA) moins un petit coût de livraison | Prix de **$2.99 à $12.99** sur Amazon.com, dans les pays éligibles |
| **35 %** | 35 % du prix public                                             | Tout prix autorisé                                                 |

- **Nouveau en 2026 :** depuis le **7 juillet 2026**, l'option à 70 % monte jusqu'à **$12.99** (c'était $9.99 depuis 2007). Les autres boutiques Amazon ont eu des changements équivalents.
- Le **coût de livraison** dépend de la taille du fichier. Amazon dit qu'il est en moyenne d'environ **$0.06** par vente. Les gros fichiers pleins d'images coûtent plus cher.

## Redevances du livre broché

Redevance du livre broché = **taux × prix public − coût d'impression**.

| Boutique                                                         | Taux de 50 %           | Taux de 60 %          |
| ---------------------------------------------------------------- | ---------------------- | --------------------- |
| Amazon.com                                                       | Prix de $9.98 ou moins | Prix de $9.99 ou plus |
| Boutiques Amazon de l'UE (.de, .fr, .es, .it, .nl, .ie, .com.be) | €9.98 ou moins         | €9.99 ou plus         |
| Amazon.co.uk                                                     | £7.98 ou moins         | £7.99 ou plus         |

Les exemplaires vendus via **Expanded Distribution** (librairies et bibliothèques hors Amazon) rapportent 40 % moins l'impression.

## Coûts d'impression (encre noire, Amazon.com)

| Pages        | Taille standard (jusqu'à 6.12 × 9 in) | Grande taille           |
| ------------ | ------------------------------------- | ----------------------- |
| De 24 à 110  | $2.30 fixes                           | $2.84 fixes             |
| De 110 à 828 | $1.00 + $0.012 par page               | $1.00 + $0.017 par page |

Boutiques de l'UE : €0.75 + €0.012 par page pour les tailles standard. L'encre couleur coûte beaucoup plus cher (la phase « Crée un livre d'activités ou à faible contenu »).

## Exemple chiffré 1 : un guide de 120 pages (notre exemple)

Livre broché de 6 × 9 pouces, encre noire, 120 pages. Impression = $1.00 + 120 × $0.012 = **$2.44**.

| Prix public | Taux | Redevance                 |
| ----------- | ---- | ------------------------- |
| $8.99       | 50 % | $4.50 − $2.44 = **$2.06** |
| $9.99       | 60 % | $5.99 − $2.44 = **$3.55** |
| $12.99      | 60 % | $7.79 − $2.44 = **$5.35** |

Ebook du même guide à $4.99, option à 70 % : environ $3.49 − $0.06 = **$3.43**.

::: image kdp-how-it-works-04-d.png
L'exemple chiffré 1 en image : un dollar de plus te fait passer au taux de 60 % et ajoute $1.49 par exemplaire.
:::

## Exemple chiffré 2 : un livre de coloriage (notre exemple)

8.5 × 11 pouces (grande taille), encre noire, 100 pages. Impression = **$2.84**.

| Prix public | Taux | Redevance                 |
| ----------- | ---- | ------------------------- |
| $7.99       | 50 % | $4.00 − $2.84 = **$1.16** |
| $9.99       | 60 % | $5.99 − $2.84 = **$3.15** |

Augmenter le prix de $2 fait presque tripler la redevance. C'est pour ça que beaucoup de livres d'activités sont à $9.99 ou plus.

## Fais-le étape par étape

::: step 1. Crée la feuille de redevances
Ouvre une feuille de calcul et nomme un onglet « Redevances ». À la ligne 1, écris : Livre, Pages, Prix, Coût d'impression, Taux, Redevance. À la ligne 2, écris : `Guide`, 120, 8.99.

**Tu sais que ça a marché quand** la ligne 2 contient le nom, les pages et le prix.
:::

::: step 2. Ajoute les formules
Pour un livre broché de taille standard, écris ceci à la ligne 2. Si ta feuille utilise la virgule pour les décimales, écris `;` à la place de `,` entre les parties de la formule.

- D2 (impression) : `=IF(B2<=110,2.3,1+0.012*B2)`
- E2 (taux) : `=IF(C2>=9.99,0.6,0.5)`
- F2 (redevance) : `=ROUND(E2*C2-D2,2)`

**Tu sais que ça a marché quand** D2 affiche 2.44, E2 affiche 0.5 et F2 affiche 2.06.
:::

::: step 3. Teste le seuil de prix
Copie la ligne 2 dans les lignes 3 et 4 et change les prix en 9.99 et 12.99.

**Tu sais que ça a marché quand** F3 affiche 3.55 et F4 affiche 5.35, et que tu vois qu'un dollar de plus a ajouté environ $1.49 par exemplaire.
:::

::: step 4. Ajoute la ligne de l'ebook
Dans une nouvelle ligne, écris `Guide ebook` et un prix de 4.99. Dans F5, écris `=ROUND(0.7*C5-0.06,2)`.

**Tu sais que ça a marché quand** F5 affiche 3.43.
:::

::: step 5. Fixe le prix de ta propre idée
Choisis ta meilleure idée de la leçon 1. Écris ses pages et trois prix (par exemple 8.99, 9.99, 12.99). Pour une grande taille comme 8.5 x 11, remplace D par `=IF(B2<=110,2.84,1+0.017*B2)`. Ouvre ensuite la page du calculateur de redevances de KDP (cherche « KDP royalty calculator ») et compare l'une de tes lignes avec lui.

**Tu sais que ça a marché quand** ta feuille et le calculateur sont d'accord à quelques centimes près, et que tu peux dire quel prix tu choisirais.
:::

## Si quelque chose ne va pas

- **Ton résultat est à quelques centimes du calculateur.** Les prix changent, ou le calculateur arrondit autrement. Fie-toi au calculateur, puis mets ta feuille à jour.
- **Ta redevance est négative.** Le prix est trop bas pour ce nombre de pages. Augmente le prix ou enlève des pages.
- **Pages en couleur.** L'impression couleur coûte beaucoup plus cher. N'utilise pas ces chiffres pour des livres en couleur.

::: callout tip
Confirme toujours tes chiffres avec le **calculateur de redevances** de KDP avant de publier. Les prix et les coûts changent, et le calculateur montre toutes les boutiques.
:::

::: callout mistake
Mettre un livre broché à $9.98 ou $8.99 « pour faire pas cher ». Sur Amazon.com, tu tombes au taux de 50 % et tu peux gagner moins de la moitié de ce que $9.99 te donnerait.
:::

::: check Un livre broché sur Amazon.com est à $9.98. Quel taux de redevance s'applique ?

- [x] 50 % :: Exact. À partir de $9.99, c'est 60 %. Un cent peut changer beaucoup.
- [ ] 60 % :: Le 60 % commence à $9.99.
      :::

::: check Comment calcule-t-on la redevance d'un livre broché ?

- [ ] Taux × prix public :: Le coût d'impression se retire aussi.
- [x] Taux × prix public − coût d'impression :: Exact. Fais ce calcul avant de fixer ton prix.
      :::

::: checklist Calcul des redevances

- Je connais la fourchette de prix à 70 % de l'ebook ($2.99 à $12.99)
- Je connais le seuil 50 %/60 % du livre broché
- Je sais calculer le coût d'impression pour mon nombre de pages
- Je vérifierai le calculateur de KDP avant de publier
  :::

::: assignment note Fixe le prix de trois livres
Utilise le calculateur pour un livre de coloriage de 100 pages et un guide de 150 pages, avec trois prix chacun. Note la redevance par exemplaire pour l'ebook et pour le livre broché.
:::
