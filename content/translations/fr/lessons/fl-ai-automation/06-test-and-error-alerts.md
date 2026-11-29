---
slug: automation-testing-error-alerts
title: Tests, alertes d'erreur et que faire quand quelque chose casse
summary: Comment bien tester une automatisation, mettre en place des alertes pour repérer les échecs, gérer les applications qui changent et prévoir ce que fait le client quand quelque chose s'arrête.
outcome: Ton automatisation d'entraînement a une alerte d'erreur et un plan écrit « si ça casse ».
estCostText: Gratuit
---

::: why
Les automatisations cassent : un mot de passe change, une application se met à jour, un formulaire reçoit un nouveau champ. Un échec silencieux veut dire des prospects ou des commandes perdus, et le client s'en aperçoit des semaines plus tard. Des alertes et un plan clair transforment un désastre en une réparation de cinq minutes, et c'est une raison pour laquelle les clients te paient chaque mois.
:::

## Teste correctement

| Test               | Ce qu'il faut vérifier                                                  |
| ------------------ | ----------------------------------------------------------------------- |
| Cas normal         | Une saisie typique passe correctement par toutes les étapes             |
| Données manquantes | Les champs vides ne la cassent pas et n'envoient pas d'e-mails bizarres |
| Données étranges   | Texte très long, émojis, autres langues, mauvais format d'e-mail        |
| Doublons           | La même saisie deux fois ne crée pas deux lignes ni deux e-mails        |
| Volume             | Dix saisies en même temps passent toutes                                |
| Étape d'IA         | 20 exemples testés et erreurs comptées (leçon 4)                        |

## Alertes d'erreur

- Active les **notifications d'erreur** de l'outil pour que les exécutions en échec t'envoient un e-mail ou un message, ainsi qu'au client.
- Dans n8n, configure un **workflow d'erreur** qui envoie une alerte avec le nom du workflow et l'erreur.
- Ajoute un **signal de vie hebdomadaire** (heartbeat) : une petite automatisation qui confirme « X saisies traitées cette semaine ». S'il n'arrive plus, il y a un problème.

## Quand les applications changent

Les applications connectées changent leurs champs et leurs connexions. Causes courantes d'échec :

- Des connexions expirées (reconnecte le compte)
- Des colonnes de tableur ou des champs de formulaire renommés
- Le plafond mensuel de tâches du forfait atteint
- La limite de dépenses du fournisseur d'IA atteinte

## Le plan « si ça casse »

Écris-le pour chaque automatisation client :

1. Qui reçoit l'alerte.
2. Ce que le client fait à la main en attendant (« consulter la boîte du formulaire chaque jour »).
3. Comment te joindre, et ton délai de réponse (selon ton forfait de suivi).
4. Comment mettre l'automatisation en pause.

::: callout mistake
Construire une automatisation et ne plus jamais la regarder. Vérifie l'historique d'exécution de chaque automatisation client au moins une fois par mois, ou propose-le dans un forfait de suivi.
:::

## Fais-le, étape par étape

::: step 1. Teste correctement

1. Teste des saisies normales, des champs vides, de mauvais formats et du texte très long.
2. Teste l'étape d'IA avec 20 exemples.
3. Note les résultats dans une feuille de test.

**Tu sauras que ça a marché quand** une feuille de test avec les résultats existe.
:::

::: step 2. Ajoute une alerte d'erreur

1. Active les notifications d'erreur de l'outil pour que les exécutions en échec t'envoient un e-mail, ainsi qu'au client.
2. Dans n8n, configure un workflow d'erreur qui envoie le nom du workflow et l'erreur.
3. Ajoute un signal de vie hebdomadaire : « X saisies traitées cette semaine ».

**Tu sauras que ça a marché quand** une alerte d'erreur et un signal de vie sont en place.
:::

::: step 3. Écris le plan « si ça casse »

1. Qui reçoit l'alerte ; ce que le client fait à la main en attendant.
2. Comment te joindre et ton délai de réponse.
3. Comment mettre l'automatisation en pause.

**Tu sauras que ça a marché quand** le plan est écrit.
:::

::: step 4. Vérifie après les changements d'applications

1. Retiens que les applications changent leurs champs.
2. Teste chaque mois.
3. Mets le plan à jour.

**Tu sauras que ça a marché quand** un test mensuel est dans ton agenda.
:::

## Si quelque chose ne va pas

- **Aucune alerte n'est arrivée alors que ça a échoué :** vérifie les paramètres de notification.
- **Le signal de vie s'est arrêté :** regarde l'historique d'exécution.
- **Le client panique :** suis le plan.
- **Une application a changé un champ :** associe-le de nouveau et reteste.

::: checklist Prêt pour un usage réel

- Les six tests sont faits
- Les notifications d'erreur sont activées
- Le signal de vie hebdomadaire est en place
- Le plan « si ça casse » est écrit
  :::

::: assignment note Casse-la exprès
Renomme une colonne dans ton tableur d'entraînement. Vérifie que l'alerte d'erreur arrive, puis répare. Note combien de temps la réparation a pris.
:::
