---
slug: ds-retention-numbers
title: Les chiffres de fidélisation à suivre
summary: Ajoute cinq chiffres de fidélisation à ton tableau de bord, pour voir si les clients reviennent et si tes e-mails rapportent de l'argent.
outcome: Ton tableau de bord affiche le taux de réachat, le chiffre d'affaires des clients qui reviennent, la part du chiffre d'affaires venant des e-mails, le taux de désabonnement et la valeur à 90 jours.
estCostText: Gratuit
---

::: why
La plupart des boutiques de dropshipping ne mesurent que les nouvelles ventes venues des pubs. Cela cache si l'entreprise construit quelque chose de durable. Quelques chiffres de fidélisation montrent si ta boutique transforme des acheteurs en fans, et ils comptent de plus en plus quand le coût des pubs monte.
:::

## Avant de commencer

- **Ta feuille de tableau de bord** ou de suivi. Ajoute un onglet nommé « Fidélisation ».
- **L'admin Shopify**, avec les zones clients et statistiques.
- **Les rapports de ton outil d'e-mailing.**
- **Ta valeur client à 90 jours** de la leçon sur la valeur vie client.
- **Environ 45 minutes**, puis 15 minutes par mois.

## Les cinq chiffres

| Chiffre                                      | Comment le calculer                                      | Où                              |
| -------------------------------------------- | -------------------------------------------------------- | ------------------------------- |
| **Taux de réachat (90 jours)**               | Clients avec 2 commandes ou plus ÷ tous les clients      | Rapports clients Shopify        |
| **% du chiffre d'affaires de clients fidèles** | CA des clients qui reviennent ÷ CA total               | Statistiques Shopify            |
| **% du chiffre d'affaires par e-mail**       | CA des séquences et campagnes d'e-mails ÷ total          | Rapports de l'outil d'e-mailing |
| **Taux de désabonnement**                    | Désabonnements ÷ e-mails délivrés                        | Outil d'e-mailing               |
| **Valeur client à 90 jours**                 | De la leçon sur la valeur vie client                     | Ta feuille                      |

## Fais-le étape par étape

::: step 1. Crée l'onglet Fidélisation
Dans la ligne 1, tape : Mois, Clients, Clients fidèles, CA total, CA des clients fidèles, CA par e-mail, E-mails délivrés, Désabonnements, Valeur à 90 jours. Ajoute des formules dans la ligne 2 : taux de réachat `=IF(B2=0,"",C2/B2)`, % fidèles `=IF(D2=0,"",E2/D2)`, % e-mail `=IF(D2=0,"",F2/D2)`, taux de désabonnement `=IF(G2=0,"",H2/G2)`. Si ta feuille utilise la virgule pour les décimales, tape `;` au lieu de `,` entre les parties des formules. Mets-les en format pourcentage.

**Tu sais que ça a marché quand** taper B2=200, C2=24, D2=9000, E2=2000, F2=1100, G2=5000, H2=15 donne 12 %, 22.2 %, 12.2 % et 0.3 %.
:::

::: step 2. Remplis le mois dernier
Clients et clients fidèles : Shopify, **Customers** (Clients), avec le filtre de dates. CA des nouveaux et des clients qui reviennent : statistiques Shopify, rapports sur les nouveaux clients et les clients récurrents (le nom varie). CA par e-mail et désabonnements : les rapports de ton outil d'e-mailing.

**Tu sais que ça a marché quand** chaque colonne a un chiffre et que les quatre pourcentages s'affichent.
:::

::: step 3. Lis-les ensemble
Écris une phrase pour chaque schéma : un CA par e-mail qui monte avec peu de désabonnements veut dire que tes e-mails aident ; beaucoup de désabonnements veut dire trop d'e-mails ou de mauvais segments ; un CA de clients fidèles qui stagne pendant que les nouvelles ventes grandissent veut dire que tu dépends des pubs.

**Tu sais que ça a marché quand** tu as écrit une phrase sur ce mois-ci.
:::

::: step 4. Choisis un chiffre à améliorer
Prends celui qui se relie à une tâche : un taux de réachat bas veut dire séquences d'après-achat et de réactivation ; beaucoup de désabonnements veut dire moins d'envois ou de meilleurs segments. Écris l'objectif du mois prochain dans une note sous le tableau.

**Tu sais que ça a marché quand** un chiffre et un objectif sont écrits.
:::

::: step 5. Ajoute-le à ton bilan mensuel
Ajoute « Remplir l'onglet Fidélisation » à l'événement de ton bilan mensuel, 15 minutes.

**Tu sais que ça a marché quand** la description de l'événement l'inclut.
:::

## Si quelque chose ne va pas

- **Le rapport de statistiques n'est pas dans ton offre.** Compte à la main à partir de l'export des commandes.
- **Tes chiffres varient beaucoup.** Tu as peut-être trop peu de commandes. Juge sur 3 mois.
- **Le CA par e-mail est de zéro.** Vérifie que l'outil est connecté à Shopify et que les séquences sont actives.

::: checklist Fidélisation

- Onglet Fidélisation avec des formules qui marchent
- Mois dernier rempli
- Un chiffre choisi avec un objectif
- Ajouté à mon bilan mensuel
  :::

::: assignment note Mes chiffres de fidélisation
Écris les cinq chiffres de ce mois-ci et celui que tu vas améliorer.
:::
