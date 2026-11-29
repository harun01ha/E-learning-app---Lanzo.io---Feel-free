---
slug: kdp-profit-sheet
title: Feuille de bénéfices par livre
summary: Crée une feuille simple qui montre, pour chaque livre, ce qu'il a coûté, ce qu'il a rapporté et s'il s'est déjà remboursé.
outcome: Tu as une feuille de bénéfices avec des chiffres réels pour ton premier livre.
estCostText: Gratuit (Google Sheets ou Excel)
---

::: why
Les redevances seules ne disent pas si un livre fonctionne. Un livre qui a rapporté $300 mais coûté $400 en couvertures, épreuves et publicités reste dans le rouge. Une feuille par livre montre la vraie situation et t'aide à décider où passer ton temps ensuite.
:::

## Deux onglets

**Onglet 1 : Coûts (une ligne par coût)**

| Date       | Livre           | Élément                      | Montant |
| ---------- | --------------- | ---------------------------- | ------- |
| 2026-11-02 | The Calm Budget | Graphiste de couverture      | $80     |
| 2026-11-10 | The Calm Budget | Exemplaire d'épreuve + envoi | $9      |
| 2026-11-20 | The Calm Budget | Test Amazon Ads              | $70     |

**Onglet 2 : Résultats mensuels (une ligne par livre et par mois)**

| Mois    | Livre           | Unités (ebook / broché) | Pages KENP | Redevances (définitives) | Dépenses de pub | Autres coûts | Bénéfice |
| ------- | --------------- | ----------------------- | ---------- | ------------------------ | --------------- | ------------ | -------- |
| 2026-11 | The Calm Budget | 12 / 5                  | 3 400      | $55                      | $70             | $89          | −$104    |

_Chiffres donnés uniquement à titre d'exemple. Ce ne sont pas des résultats typiques ni attendus._

Formule du bénéfice : **Redevances − dépenses de pub − autres coûts**.

## Ajoute un total cumulé

Ajoute une colonne **« Total à ce jour »** qui additionne le bénéfice mois après mois. Quand elle passe au-dessus de zéro, le livre a **remboursé** ce que tu as dépensé pour lui.

## Conseils (notre repère)

- Utilise les redevances **définitives** de Prior Months' Royalties (Redevances des mois précédents), pas l'estimation du tableau de bord.
- Note **ton propre temps** dans un commentaire (heures passées). Ce n'est pas un coût en argent, mais ça t'aide à comparer les livres.
- Garde une ligne par livre même pour les mois à $0. Une ligne plate est une information utile.

::: callout mistake
Mélanger l'argent personnel et celui des livres. Utilise un compte bancaire séparé, ou au moins une carte séparée, pour les coûts des livres. La feuille et tes impôts seront beaucoup plus simples.
:::

## Fais-le étape par étape

::: step 1. Crée deux onglets

1. Onglet 1 « Coûts » : date, livre, élément (couverture, correction, publicités, outils), montant.
2. Onglet 2 « Redevances » : mois, livre, ebook, broché, KENP, total.

**Tu sauras que ça a marché quand** les deux onglets existent.
:::

::: step 2. Ajoute un total cumulé

1. Bénéfice à ce jour = total des redevances - total des coûts, par livre.
2. Exemple de la leçon : coûts de $300, puis redevances de $70-89 par mois = seuil de rentabilité vers le mois 4.

**Tu sauras que ça a marché quand** le total cumulé se met à jour.
:::

::: step 3. Remplis avec de vrais chiffres

1. Saisis chaque coût d'après tes reçus et les redevances de chaque mois d'après le rapport Payments.
2. Compare le total avec ta banque.

**Tu sauras que ça a marché quand** les vrais chiffres sont saisis.
:::

::: step 4. Fais une revue chaque mois

1. Mets à jour le 1er avec le téléchargement Royalties.
2. Écris une phrase sur chaque livre.

**Tu sauras que ça a marché quand** ta revue mensuelle est dans ton calendrier.
:::

## Si quelque chose ne va pas

- **Des coûts oubliés :** cherche dans ta banque les outils des livres.
- **Estimations et chiffres définitifs :** mets à jour quand c'est payé.
- **Coûts de publicité :** télécharge-les depuis la facturation Amazon Ads.
- **Beaucoup de livres :** une ligne par livre et par mois.

::: checklist Feuille de bénéfices en marche

- Onglet des coûts avec tous les coûts à ce jour
- Onglet des résultats mensuels avec les redevances définitives
- Colonne du total cumulé
- Mise à jour après le 15 de chaque mois
  :::

::: assignment note Ma feuille de bénéfices
Écris les coûts totaux de ton livre, les redevances totales et le total cumulé à ce jour.
:::
