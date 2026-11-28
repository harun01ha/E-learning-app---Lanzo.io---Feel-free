---
slug: reading-the-numbers
title: "Lire les chiffres"
summary: "Compare ton coût réel par achat avec ton seuil de rentabilité, repère où les gens décrochent et comprends ce que signifie chaque schéma."
outcome: "Tu as comparé le coût par achat de ton test avec ton seuil de rentabilité et trouvé l'étape la plus faible de ton entonnoir."
estCostText: "Gratuit"
---

::: why
Après quelques jours, tu as de vrais chiffres. La question n'est pas « les chiffres sont-ils bons ? » mais « **où** est le problème, et peut-on le corriger ? ». Lire les étapes dans l'ordre transforme un rapport confus en une réponse claire.
:::

## Avant de commencer

- **Ton Suivi du test** avec au moins **trois jours** de données.
- **Ton seuil de rentabilité et ton objectif** de l'onglet Plan de test.
- **Ads Manager** (ou l'outil publicitaire de ta plateforme) avec les colonnes du test.
- **20 minutes.**

## Étape 1 : la question de l'argent

À partir de la ligne de total de ton suivi :

**Coût réel par achat = dépenses publicitaires totales ÷ commandes Shopify du test**

Compare-le avec ton seuil de rentabilité (SR) et ton objectif de la leçon « Ton coût d'équilibre par achat ».

| Résultat                               | Signification                                                        |
| -------------------------------------- | -------------------------------------------------------------------- |
| À ton **objectif** ou en dessous       | Le test fonctionne avec ce budget. Signal fort                       |
| Entre l'objectif et le **SR**          | Proche. De petites améliorations pourraient le rendre rentable       |
| Au-dessus du SR, mais jusqu'à 1,5 × SR | Pas encore rentable. Cherche l'étape faible plus bas                 |
| Plus de 1,5 × SR, ou aucune vente      | Ça ne marche pas. L'étape faible te dit s'il faut changer ou arrêter |

## Étape 2 : trouve l'étape faible

Lis l'entonnoir de haut en bas. Ce sont des **fourchettes de référence approximatives** utilisées dans ce parcours pour de petits tests de produits peu chers, pas des références officielles des plateformes ; tes résultats seront différents.

| Étape                           | Calcul                                             | Référence approximative pour ce parcours         | Si elle est faible, regarde…                                                                              |
| ------------------------------- | -------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Les gens s'arrêtent et cliquent | CTR du lien                                        | Environ 1 % ou plus                              | La vidéo, surtout les 2 premières secondes (voir « Accroches et scripts courts qui vendent honnêtement ») |
| La page se charge               | Vues de la page de destination ÷ clics sur le lien | La plupart des clics deviennent des vues de page | La vitesse de la page, les applications lourdes, les grandes images                                       |
| Les visiteurs en veulent        | Ajouts au panier ÷ vues de la page de destination  | Quelques pour cent ou plus                       | Le prix, les photos, le texte de la page produit, le délai de livraison                                   |
| Les acheteurs finissent         | Achats ÷ ajouts au panier                          | À peu près un tiers ou plus                      | La surprise des frais de port, la confiance, les moyens de paiement, les erreurs au paiement              |

## Schémas courants

- **CTR faible, tout le reste va bien :** ta vidéo n'arrête pas les gens. De nouvelles accroches, le même produit.
- **Bon CTR, peu d'ajouts au panier :** les gens sont curieux mais la page ne les convainc pas. Compare le prix, les photos et le délai de livraison avec ceux de la concurrence.
- **Beaucoup d'ajouts au panier, peu d'achats :** quelque chose au paiement les freine. Teste le paiement sur ton téléphone ; vérifie la ligne de livraison et le total.
- **Tout est faible :** le produit ou l'offre ne convient peut-être pas à cette audience. C'est un résultat valable.

::: callout warning
Les petits chiffres sont instables. Avec 2 achats, un de plus ou un de moins change beaucoup ton coût par achat. Appuie tes décisions sur **l'ensemble du test** et considère les premiers chiffres comme des indices.
:::

::: callout tip
Dans Shopify, **Analytics → Reports** (Analyses → Rapports) propose un rapport de sessions et de conversion qui montre le même entonnoir du côté de ta boutique (sessions, ajout au panier, arrivée au paiement, achat). Compare-le avec ton outil publicitaire.
:::

## Fais-le dans ta feuille

::: step 1. Ajoute un onglet « Lecture »

1. Ajoute un onglet nommé **Lecture** à ta feuille de bénéfices.
2. Dans la colonne A, écris : Dépenses totales, Commandes Shopify, Coût réel par achat, Seuil de rentabilité, Objectif, CTR du lien, Taux de vues de page, Taux d'ajout au panier, Paiements terminés.
3. En B1 et B2, écris `='Suivi du test'!B2` et `='Suivi du test'!F2`. En B3, écris `=IF(B2=0,"aucune vente",B1/B2)`. Si ta feuille utilise la virgule pour les décimales, écris `;` à la place de `,` entre les parties. En B4 et B5, copie ton SR et ton objectif.

**Tu sauras que ça a marché quand** B3 affiche le même coût par achat que la ligne de total de ton suivi.
:::

::: step 2. Remplis l'entonnoir
Depuis ton outil publicitaire, pour les trois derniers jours ou pour tout le test, copie : impressions, clics sur le lien, vues de la page de destination, ajouts au panier, débuts de paiement et achats. Puis calcule : CTR = clics ÷ impressions, taux de vues de page = vues de la page de destination ÷ clics, taux d'ajout au panier = ajouts ÷ vues de page, paiements terminés = achats ÷ ajouts.

**Tu sauras que ça a marché quand** les quatre taux sont en B6 à B9 et que tu peux comparer chacun avec le tableau de référence ci-dessus.
:::

::: step 3. Nomme l'étape faible
Trouve le taux le plus bas par rapport à la référence. Écris une phrase : « Mon étape la plus faible est … parce que … est … et devrait être autour de … ». Choisis ensuite le schéma correspondant dans la liste ci-dessus.

**Tu sauras que ça a marché quand** tu peux dire en une phrase ce qu'il faut corriger, et où.
:::

## Si quelque chose se passe mal

- **Tu as moins de 100 clics.** Les taux ne veulent rien dire. Continue jusqu'à tes règles d'arrêt avant de décider.
- **Les achats de l'outil publicitaire et ceux de Shopify diffèrent beaucoup.** Utilise les commandes Shopify pour l'argent et les chiffres de l'outil publicitaire seulement pour comparer les publicités. Vérifie que le suivi fonctionne toujours.
- **Toutes les étapes semblent faibles.** C'est un résultat valable. Passe à la leçon de la décision.

::: assignment note Tes chiffres lus
Après au moins 3 jours, écris : dépenses totales, commandes Shopify, coût réel par achat, ton SR et ton objectif, dans quelle ligne du tableau de l'argent tu te trouves, et l'étape la plus faible de ton entonnoir avec le chiffre qui le montre.
:::
