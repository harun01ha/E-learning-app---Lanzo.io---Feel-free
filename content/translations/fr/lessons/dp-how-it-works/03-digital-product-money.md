---
slug: digital-product-money
title: "Comment fonctionne l'argent : frais, remboursements et chiffres honnêtes"
summary: Où va chaque dollar d'une vente, pourquoi les petits prix demandent beaucoup d'acheteurs et comment les remboursements et les taxes changent ce qui te reste.
outcome: Tu sais calculer ce qu'il te reste d'une vente et combien de ventes par mois ton objectif demande vraiment.
estCostText: Gratuit
---

::: why
Les vidéos disent souvent « $27 fois 13 ventes par jour, ça fait $10 000 par mois ». Le calcul est juste ; la réalité est différente. La plupart des nouveaux produits font très peu de ventes au début. Connaître tes vrais chiffres protège ton argent et ta motivation.
:::

## Où va une vente (exemple)

Tu vends un guide à $27 sur le plan gratuit de Payhip à un acheteur aux États-Unis.

| Élément                                                   | Montant (exemple)   |
| --------------------------------------------------------- | ------------------- |
| Prix                                                      | $27.00              |
| Frais Payhip (5 % sur le plan gratuit)                    | −$1.35              |
| Traitement carte ou PayPal (environ 2,9 % + $0.30)        | −$1.08              |
| **Il te reste**                                           | **environ $24.57**  |

La taxe sur les ventes ou la TVA s'ajoute par-dessus pour certains acheteurs. Sur Payhip, la TVA numérique de l'UE et du Royaume-Uni est collectée et payée par Payhip, donc ce n'est pas ton argent et elle n'apparaît pas dans ce que tu touches.

::: image dp-how-it-works-03-d.png
Où va une vente à $27 sur le plan gratuit de Payhip. Chiffres d'exemple.
:::

## Quand un plan payant a du sens

Le plan Plus de Payhip coûte $29 par mois et réduit les frais à 2 %. Cela économise 3 % des ventes, donc il ne s'amortit qu'au-dessus d'environ **$970 de ventes par mois** ($29 ÷ 0,03). D'ici là, reste sur le plan gratuit.

## Le calcul honnête des ventes

Écris ton objectif en ventes par mois, pas par jour :

- Objectif : $500 de plus par mois
- Il te reste environ $24.50 par vente
- Il te faut environ **21 ventes par mois**

Pose maintenant la vraie question : _combien de personnes doivent voir mon produit pour faire 21 ventes ?_ Si 1 à 3 visiteurs sur 100 achètent (une fourchette d'exemple, pas une promesse), il te faut environ 700 à 2 100 visiteurs sur ta page produit chaque mois. C'est pourquoi la plus grande partie de ce parcours porte sur le fait d'être trouvé.

## Remboursements

Certains acheteurs demanderont un remboursement. Prépare-toi :

- Fixe une politique de remboursement claire avant ta première vente (la phase 8 montre comment).
- Dans l'UE, les acheteurs peuvent en général annuler dans les 14 jours, sauf s'ils ont accepté, au moment du paiement, de recevoir le téléchargement tout de suite et de perdre ce droit (la phase 2 l'explique).
- Un produit clair, qui fait ce que dit la page, reçoit très peu de demandes de remboursement.

## Fais-le, étape par étape

::: step 1. Construis la feuille d'une vente
Ouvre un tableur et nomme un onglet « Une vente ». De A1 à B1, écris : Élément, Montant. En A2 écris « Prix » et en B2 `27`. En A3 « Frais de plateforme 5 % » et en B3 `=-0.05*B2`. En A4 « Frais de carte » et en B4 `=-(0.029*B2+0.3)`. En A5 « Il me reste » et en B5 `=SUM(B2:B4)`. Si ton tableur utilise la virgule pour les décimales, tape `;` à la place de `,` entre les parties d'une formule.

**Tu sauras que ça a marché quand** B5 affichera environ 24,57.
:::

::: step 2. Utilise ton propre prix
Change B2 pour un prix que tu pourrais demander. Note ce qu'il te reste.

**Tu sauras que ça a marché quand** tu connaîtras ce que tu touches par vente en dollars.
:::

::: step 3. Calcule ton objectif de ventes
En A8 écris « Objectif par mois » avec 500 en B8. En A9 écris « Ventes nécessaires » et en B9 `=ROUNDUP(B8/B5,0)`. Refais-le avec un objectif de 100.

**Tu sauras que ça a marché quand** un objectif de 500 avec un prix de 27 affichera 21 ventes, et 100 affichera 5 ventes.
:::

::: step 4. Calcule les visiteurs
En A10 écris « Visiteurs à 1 sur 100 » et en B10 `=B9*100`. En A11 écris « Visiteurs à 3 sur 100 » et en B11 `=ROUNDUP(B9/0.03,0)`.

**Tu sauras que ça a marché quand** tu verras 2 100 et 700 visiteurs pour 21 ventes.
:::

::: step 5. Vérifie le plan Plus
En A13 écris « Ventes par mois pour amortir le plan Plus » et en B13 `=29/0.03`.

**Tu sauras que ça a marché quand** B13 affichera environ 967 et que tu pourras dire que tu resteras sur le plan gratuit jusqu'à ce que tes ventes atteignent ce niveau.
:::

## Si quelque chose ne va pas

- **Tes chiffres te semblent trop petits.** Ils sont réels. Augmente le prix, ajoute un deuxième produit ou travaille sur la façon dont les gens te trouvent.
- **Les frais sont différents sur ta plateforme.** Remplace 5 % et 2,9 % + $0.30 par les frais affichés sur la page de tarifs de ta plateforme.

::: callout warning
Ne compte jamais un revenu avant qu'il arrive. Les plateformes de paiement peuvent retenir de l'argent pour les nouveaux vendeurs, et les remboursements et les litiges bancaires sont déduits plus tard. Dépense l'argent que tu as reçu, pas les ventes que tu attends.
:::

::: check Il te reste environ $24.50 par vente et tu veux $500 par mois. Combien de ventes par mois cela fait-il ?

- [ ] Environ 5 :: Cela fait environ $122.
- [x] Environ 21 :: Exact. Demande-toi maintenant combien de visiteurs il faut.
- [ ] Environ 100 :: Cela ferait environ $2,450.
      :::

::: check Quand le plan Plus à $29 de Payhip s'amortit-il ?

- [ ] Dès la première vente :: Il coûte plus qu'il n'économise avec peu de ventes.
- [x] Au-dessus d'environ $970 de ventes par mois :: Exact. D'ici là, reste sur le plan gratuit.
      :::

::: checklist Avant de continuer

- Je sais calculer ce qu'il me reste d'une vente
- Je connais mon objectif mensuel en nombre de ventes
- Je sais à peu près combien de visiteurs cela demande
  :::

::: assignment note Tes chiffres
Choisis un prix d'exemple pour ton produit. Avec le tableau ci-dessus, calcule ce qu'il te reste par vente et combien de ventes par mois atteindraient un premier objectif de $100, puis de $500.
:::
