---
slug: fba-barcodes-gtin-fnsku
title: "Codes-barres : GTIN, FNSKU et les règles d'étiquetage de 2026"
summary: "Obtiens un vrai GTIN pour ton produit, comprends l'étiquette FNSKU d'Amazon et sache ce qui a changé en 2026 pour que ton stock soit accepté."
outcome: "Tu as un GTIN et une décision claire sur le code-barres de chaque unité, transmise à ton fournisseur."
estCostText: "Environ 30 $ pour un GTIN GS1 US (paiement unique)"
---

::: why
Chaque produit a besoin d'un vrai code-barres pour être mis en vente sur Amazon. Si ton stock part dans les entrepôts d'Amazon (FBA), une mauvaise étiquette peut aussi faire refuser des unités, les mélanger avec le stock de quelqu'un d'autre ou les faire classer défectueuses sans remboursement. Les règles ont changé en 2026 : les anciens guides se trompent donc sur ce point.
:::

## Deux sortes de codes-barres

| Code-barres                                                | Ce que c'est                                                                  | D'où il vient                                  |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------- |
| **GTIN** (souvent un UPC aux États-Unis, un EAN en Europe) | Un numéro de produit mondial                                                  | Acheté auprès de **GS1**, l'organisme officiel |
| **FNSKU**                                                  | Le numéro d'étiquette propre à Amazon pour **tes** unités dans **ton** compte | Généré gratuitement dans Seller Central        |

Pour créer une nouvelle annonce, Amazon a normalement besoin d'un **GTIN**. Amazon vérifie les GTIN dans la base de données de GS1.

::: callout warning
N'achète pas de codes-barres bon marché à des revendeurs sur des places de marché. Amazon vérifie que les GTIN sont enregistrés au nom de ta marque chez GS1, et les codes recyclés peuvent faire retirer des annonces.
:::

## Obtenir un GTIN

- Pour un seul produit, **GS1 US** vend un GTIN à l'unité pour environ **30 $**, une seule fois, sans renouvellement.
- Si tu auras plusieurs produits ou couleurs, un préfixe d'entreprise GS1 avec un bloc de numéros peut revenir moins cher par code. Regarde les tarifs de GS1 US.
- Chaque couleur ou taille est un produit différent et a besoin de son propre GTIN.

## Ce qui a changé en 2026

1. **Fini le commingling (depuis le 31 mars 2026).** Amazon mélangeait autrefois des unités identiques de vendeurs différents. Désormais :
   - Les **propriétaires de marque** dans Brand Registry (comme Brand Representative) avec un GTIN valide n'ont pas besoin d'étiquette Amazon. Le code-barres GTIN sur la boîte suffit.
   - **Tous les autres**, et tout produit sans code-barres du fabricant, doivent mettre une **étiquette FNSKU sur chaque unité**.
   - Les unités sans la bonne étiquette sont classées défectueuses et ne sont pas remboursées si elles sont perdues.
2. **Amazon n'étiquette plus ni ne prépare les unités aux États-Unis (depuis le 1er janvier 2026).** Tu ne peux pas payer Amazon pour coller les étiquettes à ta place. Ton fournisseur ou une société de préparation doit le faire.

## Si tu expédies les commandes toi-même (FBM)

Tu as seulement besoin du **GTIN**. Les étiquettes FNSKU et les changements de 2026 sur le commingling et la préparation, plus bas, concernent le stock conservé dans les entrepôts d'Amazon. Imprime quand même le GTIN sur la boîte : cela ne coûte rien de plus et laisse la porte ouverte si tu envoies plus tard une partie du stock en FBA.

## Que faire pour ton premier produit

| Ta situation au moment de l'expédition         | Code-barres sur chaque unité                         |
| ---------------------------------------------- | ---------------------------------------------------- |
| Tu expédies toi-même chaque commande (FBM)     | GTIN seulement                                       |
| Brand Registry fait, GTIN imprimé sur la boîte | GTIN seulement                                       |
| Brand Registry pas encore fait                 | Étiquette FNSKU sur chaque unité                     |
| Tu hésites                                     | Étiquette FNSKU sur chaque unité (toujours acceptée) |

::: callout tip
Le choix sûr le plus simple pour une première commande : **imprime le GTIN sur la boîte et demande à l'usine de coller l'étiquette FNSKU par-dessus**, pour qu'un seul code-barres puisse être scanné. Envoie au fournisseur le fichier d'étiquette FNSKU de Seller Central dès que ton annonce existe (la phase « Compte vendeur et annonce »), et fais de « bonne étiquette sur chaque unité » un point de ta liste de contrôle d'inspection.
:::

::: callout mistake
Ne recouvre pas le FNSKU avec du ruban adhésif et ne mets pas deux codes-barres scannables différents côte à côte sans en cacher un. Les scanners d'Amazon doivent trouver exactement un code-barres sur l'unité.
:::

## Fais-le, étape par étape

::: step 1. Achète un GTIN chez GS1

1. Sur le site de GS1 US, choisis un GTIN à l'unité (environ 30 $) pour un produit, ou un préfixe d'entreprise si tu en prévois beaucoup.
2. Saisis la description du produit et la marque dans le portail GS1 et télécharge l'image du code-barres.

**Tu sais que ça a marché quand** tu possèdes un GTIN enregistré au nom de ta marque.
:::

::: step 2. Décide quel code-barres va sur chaque unité

1. Suis « Ce qui a changé en 2026 » ci-dessus pour les unités FBA (code-barres Amazon ou du fabricant).
2. Écris la décision avec la taille de l'étiquette (par exemple 2 x 1 pouce).

**Tu sais que ça a marché quand** ta décision sur le code-barres est écrite.
:::

::: step 3. Envoie les fichiers d'étiquettes à ton fournisseur

1. Envoie le code-barres GTIN ou le PDF FNSKU de **Print item labels** (Imprimer les étiquettes des articles), avec la taille et l'emplacement sur l'emballage.
2. Demande une photo d'un échantillon étiqueté et scanne-le pour tester avec une appli de code-barres sur téléphone.

**Tu sais que ça a marché quand** la photo du fournisseur montre la bonne étiquette et qu'elle se scanne.
:::

::: step 4. Ajoute le GTIN à ton annonce

1. Dans l'annonce, champ **Product ID** (ID produit), choisis GTIN ou UPC et colle le numéro.
2. Enregistre et vérifie qu'aucune erreur n'apparaît.

**Tu sais que ça a marché quand** l'annonce accepte le GTIN.
:::

## Si quelque chose ne va pas

- **Erreur de GTIN :** utilise un numéro GS1 enregistré au nom de ta marque.
- **L'étiquette se scanne mal :** imprime plus grand, sur fond blanc, avec des marges nettes.
- **Mauvaise étiquette sur les unités :** réétiquette avant d'expédier ou paie le service d'étiquetage d'Amazon.
- **Tu expédies toi-même (FBM) :** suis la section FBM.

::: checklist Mes codes-barres

- J'ai acheté un GTIN chez GS1 (un par couleur ou taille)
- Je sais ce qu'est un FNSKU et si j'en ai besoin (FBA seulement)
- Si j'utilise FBA, je connais le changement de commingling de mars 2026 et le changement de préparation de janvier 2026
- J'ai décidé quel code-barres va sur chaque unité et je l'ai dit à mon fournisseur
- « Bon code-barres sur chaque unité » figure dans ma liste de contrôle d'inspection
  :::

::: assignment note Mon plan de codes-barres
Écris ton ou tes numéros GTIN, ton choix dans le tableau et qui posera les étiquettes.
:::
