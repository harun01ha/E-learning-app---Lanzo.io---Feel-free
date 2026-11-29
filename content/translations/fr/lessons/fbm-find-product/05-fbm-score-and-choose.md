---
slug: fbm-score-and-choose
title: "Note tes idées et choisis un produit (et pourquoi on ne commence pas par la revente)"
summary: Passe ta liste courte dans une grille de notation et dans les deux onglets de bénéfices, comprends pourquoi revendre d'autres marques est un mauvais premier pas et choisis le produit qui note le mieux.
outcome: Tu as choisi un produit qui a obtenu la meilleure note, respecte les repères de bénéfice avec le FBM et a passé toutes les vérifications.
estCostText: Gratuit
---

::: why
Après toute cette recherche, on est tenté de choisir l'idée qu'on préfère. Une note simple garde le choix honnête, et le tableau de bénéfices a le dernier mot.
:::

## Pourquoi ne pas revendre d'autres marques ?

Certains vendeurs achètent des produits de marque en gros (wholesale) ou en magasin (arbitrage) et les revendent sur Amazon. Ça paraît plus facile parce que le produit et l'annonce existent déjà. Pour une première activité, on ne commence pas par là :

- **Approbation de marque :** beaucoup de marques sont soumises à approbation, et il te faut des factures de fournisseurs agréés pour les vendre.
- **Plaintes d'authenticité :** une marque peut te signaler, et avec des papiers fragiles ton compte est en danger.
- **Guerres de prix :** tu partages une annonce avec tous les autres revendeurs, et l'offre la moins chère gagne souvent.
- **Rien à construire :** tu ne possèdes ni la marque, ni l'annonce, ni les avis.

Ta propre marque met plus de temps à démarrer, mais tout ce que tu construis t'appartient. C'est ce qu'enseigne ce parcours.

## La grille de notation

Note chaque idée qui a passé toutes les vérifications de 1 (faible) à 5 (fort) :

| Facteur                               | Poids | À quoi ressemble un 5                                            |
| ------------------------------------- | :---: | ---------------------------------------------------------------- |
| Bénéfice avec le FBM (marge)          |   3   | 30 % ou plus après la publicité                                  |
| Écart d'expédition par rapport au FBA |   2   | Le FBM coûte clairement moins que les frais FBA                  |
| Demande                               |   2   | Des ventes régulières sur plusieurs produits de la première page |
| De la place pour concurrencer         |   2   | Plusieurs produits du haut avec peu d'avis                       |
| FBM accepté dans la niche             |   1   | Plusieurs offres expédiées par le vendeur en première page       |
| Un problème que tu peux régler        |   1   | Une plainte claire et répétée                                    |
| Facile à emballer et à expédier       |   1   | Un carton, solide, sans manipulation spéciale                    |

**Total = note × poids, additionnés.** Ces poids sont des repères de ce parcours.

## Choisis

1. Classe tes idées par note totale.
2. Vérifie la meilleure idée avec les repères de bénéfice : **20 % de marge après la publicité** et **100 % de ROI** avec le FBM.
3. Si elle les respecte, c'est ton produit. Sinon, essaie la suivante.
4. Si aucune ne les respecte, retourne à la collecte d'idées. C'est normal, et moins coûteux que de choisir un produit faible.

## Fais-le, étape par étape

::: step 1. Crée l'onglet de notation
Ajoute un onglet nommé « Note ». En A1 et B1, écris : Facteur, Poids. En A2 à A8, écris les sept facteurs et en B2 à B8 les poids : 3, 2, 2, 2, 1, 1, 1. En C1, D1 et E1, écris les noms de tes trois meilleures idées.

**Tu sauras que ça a marché quand** les sept facteurs, leurs poids et trois noms d'idées seront là.
:::

::: step 2. Note chaque idée de 1 à 5
Pour chaque idée et chaque facteur, écris une note de 1 à 5 en C2:E8, en t'aidant de la colonne « À quoi ressemble un 5 ». Utilise tes chiffres des leçons précédentes pour le bénéfice, l'écart d'expédition, la demande et la concurrence.

**Tu sauras que ça a marché quand** chaque cellule de C2 à E8 contiendra un nombre entre 1 et 5.
:::

::: step 3. Ajoute les totaux
En A9, écris « Total ». En C9, écris `=SUMPRODUCT($B$2:$B$8,C2:C8)` et recopie-la vers la droite en D9 et E9. Si ton tableur utilise la virgule pour les décimales, écris `;` à la place de `,` entre les parties d'une formule. La note maximale d'un produit est 60.

**Tu sauras que ça a marché quand** une idée de test notée 4, 3, 4, 3, 3, 2, 5 donnera un total de 42.
:::

::: step 4. Teste la gagnante avec les règles de bénéfice
Ouvre ton onglet FBM avec la gagnante. Dans une cellule, écris `=IF(AND(L2>=0.2,M2>=1),"Validé","Refusé")`, en utilisant tes cellules de marge et de ROI.

**Tu sauras que ça a marché quand** la cellule affichera Validé ou Refusé pour la meilleure idée.
:::

::: step 5. Choisis et note-le
Si la meilleure idée est validée, écris « Produit choisi » avec sa note totale, sa marge, son ROI et son écart d'expédition. Si elle est refusée, essaie l'idée suivante ou retourne à la collecte d'idées.

**Tu sauras que ça a marché quand** il y aura un seul produit choisi, écrit avec ses quatre chiffres, ou une note disant que tu retournes chercher d'autres idées.
:::

## Si quelque chose ne va pas

- **Deux idées sont à égalité.** Choisis celle qui a la meilleure note de marge.
- **Tu as sans cesse envie de changer les notes.** Écris pourquoi tu aimes ta préférée, puis laisse les notes tranquilles et fais confiance au tableau.
- **Aucune idée n'est validée.** C'est normal. Retourne à la leçon sur les idées. C'est moins coûteux que de commencer avec un produit faible.

::: callout tip
Si ta meilleure idée rapporte plus avec le FBA qu'avec le FBM, c'est utile à savoir. Tu peux quand même la vendre, avec notre parcours Amazon FBA ou plus tard en hybride (la phase « Prime, FBA et ton deuxième produit »).
:::

::: callout mistake
Ne change pas les notes jusqu'à ce que ta préférée gagne. Si tu remarques que tu en as envie, écris pourquoi tu l'aimes, puis fais confiance au tableau.
:::

::: check Pourquoi ce parcours ne commence-t-il pas par la revente d'autres marques ?

- [ ] C'est illégal :: C'est légal avec les bons papiers.
- [x] Approbation de marque, plaintes d'authenticité, guerres de prix et rien de propre à construire :: Exact. Ta propre marque met plus de temps, mais elle est à toi.
      :::

::: check Aucune de tes idées n'atteint 20 % de marge après la publicité et 100 % de ROI. Que faire ?

- [ ] Choisir la meilleure quand même :: Un produit faible coûte plus cher que de chercher encore.
- [x] Retourner à la collecte d'idées :: Exact. C'est normal, et moins coûteux que de choisir un produit faible.
      :::

::: checklist Mon choix

- Je sais pourquoi ce parcours ne commence pas par la revente
- J'ai noté chaque idée qui a passé les vérifications
- Ma meilleure idée atteint 20 % de marge et 100 % de ROI avec le FBM
- J'ai écrit mon produit choisi et ses chiffres clés
  :::

::: assignment note Mon produit
Écris ton produit choisi, sa note totale, sa marge et son ROI en FBM, son écart d'expédition par rapport au FBA et la plainte que tu vas résoudre.
:::
