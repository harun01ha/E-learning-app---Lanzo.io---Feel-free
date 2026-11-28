---
slug: how-money-moves
title: "Comment l'argent circule, et quand tu es payé"
summary: "Suis une commande depuis la carte du client jusqu'à ta banque, et vois pourquoi il te faut de la trésorerie avant de gagner de l'argent."
outcome: "Tu peux dessiner le flux d'argent d'une commande et tu connais ton décalage de trésorerie."
estCostText: Gratuit
---

::: why
Les nouveaux vendeurs sont souvent surpris de manquer d'argent alors que les ventes arrivent. C'est parce que tu paies les publicités et les fournisseurs avant que ton prestataire de paiement te paie. Voir le flux dès maintenant t'évite ce choc.
:::

## Une commande, étape par étape

::: step 1. Tu paies les publicités
Les plateformes publicitaires débitent ta carte au fur et à mesure de tes dépenses, en général tous les quelques jours ou quand tu atteins un seuil de facturation. Cet argent sort **avant** que quelqu'un achète.
:::

::: step 2. Le client paie
Le client paie le prix complet dans ta boutique. L'argent va à ton **prestataire de paiement** (par exemple Shopify Payments ou PayPal), pas directement à ta banque.
:::

::: step 3. Le prestataire prend ses frais
Un pourcentage plus un petit montant fixe par commande. Vendre vers un autre pays coûte souvent plus cher.
:::

::: step 4. Tu paies le fournisseur
Tu paies tout de suite le produit et la livraison, avec ta propre carte ou ton solde, pour que la commande puisse partir.
:::

::: step 5. Le prestataire te verse l'argent
Après quelques jours ouvrés, le prestataire envoie l'argent à ta banque. Les comptes récents peuvent avoir des délais plus longs ou de l'argent mis de côté comme réserve de sécurité.
:::

::: step 6. Une partie de l'argent ressort
Les remboursements, les retours et les **rétrofacturations** (quand un client demande à sa banque d'annuler un paiement) sont retirés de ton solde, parfois des semaines plus tard.
:::

::: image ecommerce-foundations-02-d.png
L'argent qui sort (orange) arrive avant le versement (vert). Le cadre en pointillés, c'est ton décalage de trésorerie.
:::

## Ton décalage de trésorerie

Pendant un moment, l'argent sort (publicités, fournisseur) avant que de l'argent rentre (versements). Cette différence est ton **décalage de trésorerie**. Si les ventes montent vite, le décalage grandit aussi. C'est pourquoi ton budget doit couvrir les dépenses de plusieurs jours à l'avance, pas seulement d'une commande.

::: callout warning
Une rétrofacturation te coûte la vente **et** en général des frais du prestataire de paiement. Trop de rétrofacturations peuvent faire fermer ton compte de paiement. Des pages produit claires, des délais de livraison honnêtes et des réponses rapides sont la meilleure protection, et les leçons suivantes en parlent.
:::

::: callout tip
Utilise une carte bancaire séparée pour l'activité dès le premier jour. Tes chiffres, tes impôts et ton stress seront beaucoup plus faciles à gérer.
:::

::: check Pourquoi une boutique peut-elle manquer d'argent alors que les ventes arrivent ?

- [ ] Les clients paient en retard :: Les clients paient au moment de commander.
- [x] Les publicités et les fournisseurs sont payés avant que le prestataire de paiement te verse l'argent :: Exact. Ce décalage, c'est ton décalage de trésorerie, et il grandit quand les ventes grandissent.
      :::

::: check Que te coûte une rétrofacturation ?

- [ ] Rien, c'est la banque qui paie :: L'argent sort de ton solde.
- [x] La vente, et en général des frais aussi :: Exact. Trop de rétrofacturations peuvent faire fermer ton compte de paiement.
      :::

## Fais-le, étape par étape

::: step 1. Construis le flux dans un tableur
Ouvre Google Sheets ou Excel et tape ces en-têtes dans la ligne 1 : Étape, Jour, Argent sorti, Argent entré, Solde. Ce tableau suit ce qui se passe sur ton propre compte bancaire pour une commande de $40. Remplis trois lignes : « Publicités » au jour 0 avec $12 qui sortent ; « Fournisseur » au jour 1 avec $18 qui sortent ; « Versement » au jour 4 avec un argent entré de `=40-(40*0.029+0.3)`, soit $38.54 (le prestataire garde ses frais de $1.46 et te verse le reste). Si ton tableur utilise la virgule pour les décimales, tape `;` à la place de `,` entre les parties d'une formule.

**Tu sais que ça a marché quand** tu as trois lignes avec un jour et un montant chacune.
:::

::: step 2. Ajoute les formules du solde
Dans E2, tape `=D2-C2`. Dans E3, tape `=E2+D3-C3` et copie cette formule vers le bas jusqu'à la ligne 4. (Laisse les cellules vides des colonnes Argent sorti et Argent entré à 0.)

**Tu sais que ça a marché quand** la colonne Solde affiche -12, puis -30, puis 8.54.
:::

::: step 3. Trouve ton décalage de trésorerie
Regarde le nombre le plus bas de la colonne Solde : $30 sous zéro au jour 1. C'est le plus d'argent que tu as dehors en même temps pour cette commande, avant l'arrivée du versement. Écris-le sous le tableau : « Mon décalage de trésorerie pour une commande est de $___ ».

**Tu sais que ça a marché quand** tu as écrit un nombre. Pour 10 commandes sur les mêmes jours, multiplie-le par 10 : un décalage de $300 montre ce que fait la croissance.
:::

::: step 4. Cherche ton propre calendrier de versements
Si tu as déjà un prestataire de paiement (Shopify Payments, PayPal), ouvre ses réglages de versement et regarde combien de jours ça prend. Sinon, écris « à vérifier quand je l'ouvrirai ». Remplace plus tard le jour 4 par ton vrai nombre.

**Tu sais que ça a marché quand** ton tableau a un vrai jour de versement ou une note pour le vérifier.
:::

## Si quelque chose ne va pas

- **Le solde ne passe jamais en négatif.** Tu as peut-être oublié les publicités ou le fournisseur. Ajoute-les aux jours 0 et 1.
- **Une formule affiche une erreur.** Vérifie que chaque formule commence par `=` et que les cellules D et C contiennent des nombres, pas du texte.

::: assignment note Dessine le flux
Sur papier ou dans une note, dessine les six étapes ci-dessus pour une commande imaginaire de $40. Marque quelles étapes font sortir de l'argent et lesquelles en font entrer, et à peu près quel jour chacune arrive. Écris une phrase sur l'endroit où se trouve ton décalage de trésorerie.
:::
