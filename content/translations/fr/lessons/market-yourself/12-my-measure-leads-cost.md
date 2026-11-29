---
slug: my-measure-leads-cost
title: Mesure tes leads et le coût par client
summary: "Suis d'où vient chaque lead et ce que coûte chaque client gagné, pour investir dans les canaux qui marchent."
outcome: "Tu as un suivi de leads avec la source, le coût et le résultat, et tu connais ton coût par client pour chaque canal."
estCostText: Gratuit
---

::: why
Sans suivi, tu continueras à faire ce qui donne l'impression d'être occupé, pas ce qui apporte des clients. Un simple suivi montre, par exemple, que LinkedIn t'apporte la moitié de tes clients gratuitement alors que les publicités en apportent quelques-uns à un coût élevé.
:::

## Avant de commencer

- **Ton formulaire de réservation et tes liens.**
- **Un tableur** nommé « Suivi des leads ».
- **Les leads du mois dernier, s'il y en a.**

## Le suivi

| Date | Lead | Source         | Coût | Appel ? | Gagné ? | Valeur |
| ---- | ---- | -------------- | ---- | ------- | ------- | ------ |
|      |      | LinkedIn       | 0    |         |         |        |
|      |      | Google ads     |      |         |         |        |
|      |      | Recommandation | 0    |         |         |        |

## Les chiffres

- **Coût par lead** = dépense du canal ÷ leads.
- **Coût par client** = dépense du canal ÷ clients gagnés.
- **Valeur par client** = premier projet moyen + travail probable ensuite.

Les canaux organiques coûtent du temps, pas de l'argent. Note aussi les heures.

## Fais-le étape par étape

::: step 1. Ajoute la question sur la source

1. Dans ton formulaire de réservation ou de contact, ajoute une question obligatoire : « Comment m'as-tu trouvé ? » avec les choix : TikTok, Instagram, LinkedIn, Google, Newsletter, Recommandation, Publicités, Autre.
2. Pose la même question au début de chaque appel si le formulaire l'a manquée.

**Tu sais que ça a marché quand** chaque nouveau lead a une source.
:::

::: step 2. Utilise des liens balisés

1. Crée un lien différent par canal, par exemple tonsite.com/reserver?utm_source=tiktok.
2. Mets chaque lien balisé uniquement dans la bio ou la publication de son canal.

**Tu sais que ça a marché quand** chaque canal utilise son propre lien.
:::

::: step 3. Construis le suivi

1. Dans Google Sheets, crée les colonnes : Date, Nom, Source, Statut (lead, appel, client, perdu), Valeur, Heures passées en marketing, Argent dépensé.
2. Ajoute les leads des 30 derniers jours depuis ta boîte de réception.

**Tu sais que ça a marché quand** le tableur contient au moins le dernier mois de leads.
:::

::: step 4. Calcule les chiffres

1. Coût par lead = argent dépensé sur un canal / leads de ce canal. Exemple : $90 de publicités / 6 leads = $15.
2. Coût par client = argent dépensé / clients gagnés. Exemple : $90 / 1 client = $90 ; ce client a payé $600.
3. Utilise =SUMIF(C:C,"TikTok",G:G)/COUNTIF(C:C,"TikTok") pour le coût par lead de chaque canal. Si ton tableur utilise la virgule pour les décimales, tape `;` au lieu de `,` entre les parties.

**Tu sais que ça a marché quand** tu connais le coût par lead et par client pour chaque canal.
:::

::: step 5. Fais le point chaque mois

1. Le 1er de chaque mois, trie par coût par client. Passe plus de temps sur le canal le moins cher et arrête le pire.
2. Écris une phrase de décision en haut du tableur.

**Tu sais que ça a marché quand** une ligne de décision mensuelle existe dans le tableur.
:::

## Si quelque chose ne va pas

- **La plupart des leads répondent « Autre » :** ajoute à la liste les canaux que les gens citent vraiment.
- **Les canaux organiques semblent gratuits :** ajoute ton temps, à ton tarif horaire, comme coût.
- **Un gros client fausse tout :** regarde trois mois, pas un.
- **La formule affiche #DIV/0! :** ce canal n'a eu aucun lead ; entoure-la de IFERROR.

::: checklist Suivi

- Question sur la source ajoutée
- Liens balisés utilisés
- Suivi commencé
- Point mensuel fixé
  :::

::: assignment note Mes canaux
Écris le coût par client de chaque canal le mois dernier.
:::
