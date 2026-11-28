---
slug: ds-customer-lifetime-value
title: Valeur vie client
summary: Calcule ce que vaut un client dans le temps, et utilise-le pour décider combien tu peux dépenser pour en gagner un.
outcome: Tu connais la valeur de ton client à 90 jours et ton taux de réachat, et tu les utilises dans tes décisions de pub.
estCostText: Gratuit
---

::: why
Si les clients n'achètent qu'une fois, tu dois faire du profit dès la première commande. Si beaucoup reviennent, tu peux te permettre de dépenser un peu plus pour les gagner. La valeur vie client (LTV) te dit dans quelle situation tu es, avec tes propres données et non avec des suppositions.
:::

## Avant de commencer

- **Au moins 3 mois de commandes.** Si tu ne les as pas encore, lis la leçon, essaie l'exemple et reviens plus tard.
- **L'admin Shopify**, où tu peux exporter les commandes et les clients.
- **Google Sheets ou Excel.**
- **Ton coût par produit**, pour pouvoir estimer le profit brut.

## Deux chiffres qui comptent

- **Taux de réachat :** la part des clients qui ont acheté plus d'une fois sur une période (par exemple 90 jours).
- **Valeur client à 90 jours :** le profit brut total d'un groupe de clients dans les 90 jours après leur première commande, divisé par le nombre de clients.

Utilise le profit brut (après le coût du produit et de l'expédition), pas le chiffre d'affaires.

## Un exemple détaillé (chiffres inventés)

100 clients ont acheté pour la première fois en juillet. Dans les 90 jours suivants, 12 d'entre eux ont racheté. Ensemble, ils ont fait 100 premières commandes et 14 commandes répétées. Le profit brut moyen par commande est de $15.

- Profit brut : 114 commandes × $15 = $1,710
- Valeur à 90 jours : $1,710 ÷ 100 = $17.10 par client
- Taux de réachat : 12 ÷ 100 = 12 %

Le profit de la première commande est de $15, donc les $2.10 en plus sont ce qu'apportent les acheteurs qui reviennent.

## Fais-le étape par étape

::: step 1. Exporte les commandes
Dans Shopify, ouvre **Orders** (Commandes), filtre par date sur le mois voulu (il y a au moins 90 jours) et utilise **Export** (Exporter) pour télécharger un CSV. Ouvre-le dans ta feuille. Garde les colonnes : e-mail du client, date de commande, total, expédition.

**Tu sais que ça a marché quand** ta feuille a une ligne par commande avec l'e-mail du client.
:::

::: step 2. Compte les clients et les acheteurs qui reviennent
Fais une colonne d'e-mails uniques. Une méthode simple : copie la colonne des e-mails dans un nouvel onglet et utilise **Data** (Données), **Remove duplicates** (Supprimer les doublons). Le nombre de lignes restantes est ton nombre de clients. Compte ensuite combien d'e-mails apparaissent plus d'une fois, avec `=COUNTIF(A:A,A2)` à côté de chaque e-mail, et compte les lignes dont le résultat est 2 ou plus. Si ta feuille utilise la virgule pour les décimales, tape `;` au lieu de `,` entre les parties de la formule.

**Tu sais que ça a marché quand** tu as le nombre de clients et le nombre d'acheteurs qui reviennent.
:::

::: step 3. Additionne le profit brut
Estime le profit brut par commande comme le total moins le coût du produit moins l'expédition. Si tu n'as pas les coûts par commande, utilise ta marge moyenne de la feuille de profit multipliée par le total de la commande. Additionne-le pour les 90 jours après la première commande de chaque client.

**Tu sais que ça a marché quand** tu as un total de profit brut pour le groupe.
:::

::: step 4. Calcule les deux chiffres
Dans ta feuille, tape : taux de réachat `=repeaters/customers`, et valeur à 90 jours `=gross_profit/customers` (utilise les noms de tes cellules). Compare la valeur à 90 jours avec le profit de la première commande.

**Tu sais que ça a marché quand** tes chiffres ont la forme de l'exemple : un pourcentage et un montant en dollars.
:::

::: step 5. Écris ta règle
Écris : « Mon coût maximum par première commande est de $X. » Pars du profit de la première commande. Si tu veux compter une partie de la valeur des rachats, ajoute au plus la moitié du profit supplémentaire des rachats, et seulement si ton plan de trésorerie le permet.

**Tu sais que ça a marché quand** tu as un chiffre écrit là où tes contrôles de pub le verront.
:::

## Si quelque chose ne va pas

- **Pas assez de données.** Prends une période plus longue ou attends. Ne devine pas un taux de réachat.
- **Les produits cadeaux ont un taux de réachat très bas.** C'est normal. Concentre-toi sur le profit de la première commande et l'AOV.
- **Les e-mails diffèrent pour la même personne.** Fusionne par nom et adresse si tu peux ; sinon accepte l'erreur.

::: callout warning
Dépenser en fonction de la valeur future demande de l'argent aujourd'hui. N'augmente jamais le budget pub sur la seule base de la LTV si ton plan de trésorerie sur 13 semaines ne le permet pas.
:::

::: checklist LTV

- J'ai exporté les commandes d'un groupe à 90 jours
- J'ai calculé le taux de réachat
- J'ai calculé la valeur à 90 jours
- J'ai écrit mon coût maximum par première commande
  :::

::: assignment note Ma valeur client
Écris ton taux de réachat, la valeur à 90 jours et le coût maximum par première commande.
:::
