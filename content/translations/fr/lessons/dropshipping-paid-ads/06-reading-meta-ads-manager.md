---
slug: reading-meta-ads-manager
title: "Meta : lire Ads Manager"
summary: "Apprends les quelques colonnes qui comptent, dans l'ordre où une vente se produit, et entraîne-toi sur un rapport d'exemple."
outcome: "Tu as configuré tes colonnes Ads Manager et lu correctement un rapport d'exemple."
estCostText: "Gratuit"
---

::: why
Ads Manager affiche des dizaines de chiffres. Les débutants fixent les mauvais (mentions J'aime, portée) et prennent de mauvaises décisions. Lis les chiffres dans l'ordre où une vente se produit et tu verras exactement **où** les gens décrochent : à la vidéo, à la page produit ou au paiement.
:::

## Avant de commencer

- **Ton onglet Plan de test** avec ton seuil de rentabilité, ton objectif et tes règles d'arrêt.
- **L'accès à Ads Manager.** Si tes publicités n'ont pas encore tourné, tu peux déjà créer le jeu de colonnes « Test » et t'entraîner sur le rapport d'exemple.
- **15 minutes.**

## Les colonnes, dans l'ordre où une vente se produit

Crée un jeu de colonnes personnalisé (**Columns → Customise columns**, Colonnes → Personnaliser les colonnes) avec celles-ci, et enregistre-le sous le nom « Test » :

| Colonne                                                   | Ce que ça veut dire                                | Ce que ça t'apprend               |
| --------------------------------------------------------- | -------------------------------------------------- | --------------------------------- |
| Amount spent (Montant dépensé)                            | Argent dépensé                                     | -                                 |
| Impressions                                               | Nombre de fois où tes publicités ont été affichées | -                                 |
| CPM                                                       | Coût pour 1 000 impressions                        | À quel point l'audience est chère |
| Link clicks (Clics sur le lien)                           | Clics vers ta boutique                             | La vidéo                          |
| CTR (link click-through rate) (taux de clics sur le lien) | Clics sur le lien ÷ impressions                    | **La vidéo et l'accroche**        |
| CPC (cost per link click) (coût par clic sur le lien)     | Dépenses ÷ clics sur le lien                       | La vidéo                          |
| Landing page views (Vues de la page de destination)       | Clics où la page s'est vraiment chargée            | La vitesse de la page             |
| Adds to cart (Ajouts au panier)                           | Visiteurs qui ont ajouté le produit                | **La page produit et le prix**    |
| Checkouts initiated (Paiements initiés)                   | Visiteurs qui ont commencé le paiement             | Les frais de port, la confiance   |
| Purchases (Achats)                                        | Commandes terminées                                | **Le paiement et la confiance**   |
| Cost per purchase (Coût par achat)                        | Dépenses ÷ achats                                  | Compare avec ton SR               |
| Purchase ROAS (ROAS des achats)                           | Valeur des achats ÷ dépenses                       | Compare avec ton ROAS d'équilibre |

## Prépare ta vue

::: step 1. Crée le jeu de colonnes « Test »

1. Ouvre **Ads Manager** et va au niveau **Ads** (Publicités).
2. Clique sur **Columns** (Colonnes) et choisis **Customise columns** (Personnaliser les colonnes).
3. Coche les douze colonnes du tableau ci-dessus et décoche les autres.
4. Clique sur **Save as preset** (Enregistrer comme préréglage) et nomme-le **Test**.

**Tu sauras que ça a marché quand** tu peux choisir « Test » à tout moment et voir exactement ces colonnes.
:::

::: step 2. Règle la période

1. Clique sur le sélecteur de dates et choisis **Last 3 days** (3 derniers jours) (ou **Last 7 days**, 7 derniers jours, quand le test a une semaine).
2. Regarde **Today** (Aujourd'hui) seulement pour repérer un problème, comme une publicité qui dépense vite sans clics.

**Tu sauras que ça a marché quand** tu décides avec au moins trois jours de données.
:::

## Entraîne-toi sur un rapport d'exemple

Ce sont des **chiffres inventés** pour t'entraîner, avec un coût d'équilibre par achat (SR) de $21 et un objectif de $14.

| Publicité                  | Dépensé | CTR du lien | CPC   | Ajouts au panier | Achats | Coût par achat |
| -------------------------- | ------- | ----------- | ----- | ---------------- | ------ | -------------- |
| A : accroche problème      | $42     | 0.4%        | $2.80 | 1                | 0      | -              |
| B : accroche « montre-le » | $45     | 1.6%        | $0.70 | 9                | 3      | $15.00         |
| C : accroche question      | $38     | 1.4%        | $0.85 | 6                | 0      | -              |

Comment le lire :

- **Publicité A :** CTR très bas et clics chers. La vidéo n'arrête pas les gens. Elle a dépensé 2 × SR sans aucun achat : **désactive-la** (voir « Budget et règles d'arrêt avant de dépenser »).
- **Publicité B :** bon CTR, clics bon marché et un coût par achat de $15, sous le SR et proche de l'objectif. **Laisse-la tourner** et n'y touche pas.
- **Publicité C :** bons clics et ajouts au panier, mais aucun achat pour l'instant après $38. Proche de 2 × SR ($42). Il se passe quelque chose au paiement (frais de port ? confiance ?). Vérifie le paiement sur ton téléphone. Si elle atteint $42 sans achat, désactive-la.

::: callout tip
Utilise la **période** avec soin. Regarde « Aujourd'hui » pour repérer les problèmes, mais décide avec « 3 derniers jours » ou « 7 derniers jours ». Un seul jour, c'est trop peu de données.
:::

::: callout warning
Les chiffres de Meta et ceux de Shopify ne seront pas exactement les mêmes. Meta peut compter un achat des jours après que quelqu'un a vu la publicité, et certains visiteurs ne sont pas suivis (cookies, paramètres de confidentialité). Tes ventes **réelles** sont dans Shopify. Utilise Meta pour comparer les publicités entre elles ; utilise Shopify pour l'argent.
:::

::: callout mistake
Ne juge pas une publicité sur les mentions J'aime, les commentaires ou la portée. Une vidéo drôle peut obtenir des milliers de J'aime et zéro vente.
:::

## Lis ton propre rapport

::: step 3. Applique tes règles d'arrêt une fois par jour

1. Ouvre Ads Manager à la même heure chaque jour, avec les colonnes **Test**.
2. Pour chaque publicité, note dans ton onglet Plan de test le montant dépensé, le CTR du lien, le coût par achat et les achats.
3. Compare avec tes règles d'arrêt **en dollars**. Désactive une publicité seulement quand une règle le dit.
4. Si une publicité a de bons clics et des ajouts au panier mais aucun achat, vérifie ton paiement sur ton téléphone.

**Tu sauras que ça a marché quand** chaque décision prise aujourd'hui correspond à l'une de tes règles écrites.
:::

## Si quelque chose se passe mal

- **Une colonne manque.** Certaines colonnes n'apparaissent que quand le pixel a enregistré cet événement. Vérifie d'abord Test events.
- **Meta affiche plus d'achats que Shopify.** Meta peut compter un achat des jours après que quelqu'un a vu la publicité. Fie-toi à Shopify pour l'argent, à Meta pour comparer les publicités.
- **Tu veux changer quelque chose après une mauvaise journée.** Ne le fais pas. Attends ta règle d'arrêt.
- **Tout a l'air mauvais.** C'est aussi un résultat. Suis tes règles d'arrêt et utilise la phase « Lance et lis les chiffres » pour décider quoi essayer ensuite.

::: checklist Avant de terminer

- Un jeu de colonnes enregistré nommé Test avec les douze colonnes
- Je décide avec au moins trois jours de données
- Chaque publicité est comparée à mes règles d'arrêt écrites
- Je sais quelle colonne désigne la page produit
  :::

::: assignment note Lis le rapport
Crée le jeu de colonnes « Test » dans Ads Manager. Puis, pour le rapport d'exemple ci-dessus, écris avec tes mots ce que tu ferais de chaque publicité et pourquoi. Écris quelle colonne te dirait si ta page produit a un problème.
:::
