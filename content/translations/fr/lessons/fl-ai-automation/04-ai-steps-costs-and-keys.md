---
slug: ai-steps-costs-and-keys
title: "Ajouter des étapes d'IA : coûts des modèles, clés d'API et comment les protéger"
summary: Comment ajouter une étape d'IA à une automatisation (trier, résumer, rédiger), écrire des consignes qui donnent des résultats fiables, estimer le coût et manipuler les clés d'API en sécurité.
outcome: Ton automatisation d'entraînement a une étape d'IA avec des consignes claires, une estimation du coût et une clé stockée en sécurité.
estCostText: Quelques dollars d'utilisation d'IA pour les tests
---

::: why
Une étape d'IA transforme une automatisation simple en quelque chose qui sait lire, trier et écrire. C'est ce que les entreprises veulent dire quand elles demandent de « l'automatisation avec IA ». Cela ajoute aussi un coût à chaque exécution et une clé qui, si elle fuite, permet à des inconnus de dépenser l'argent du client.
:::

## Les tâches que les étapes d'IA font bien

| Tâche    | Exemple                                                                              |
| -------- | ------------------------------------------------------------------------------------ |
| Trier    | Étiqueter chaque demande : Ventes, Support, Partenariat ou Spam                      |
| Extraire | Récupérer le nom, l'entreprise, le budget et la date limite dans un e-mail brouillon |
| Résumer  | Transformer un long e-mail client ou la transcription d'un appel en 3 points         |
| Rédiger  | Écrire une première réponse qu'une personne vérifie et envoie                        |

## Des consignes qui donnent des résultats fiables

1. **Donne un rôle et un objectif :** « Tu tries les demandes d'un torréfacteur de café en gros. »
2. **Liste les options exactes :** « Réponds par un seul mot : Ventes, Support, Partenariat ou Spam. »
3. **Donne des exemples** de chaque catégorie.
4. **Dis quoi faire en cas de doute :** « Si tu n'es pas sûr, réponds À vérifier. »
5. **Demande un format fixe** (un mot, ou une simple liste de champs) pour que l'étape suivante puisse l'utiliser.

Teste avec au moins 20 exemples réalistes et compte les erreurs avant la mise en service.

## Les coûts

Les fournisseurs d'IA facturent selon la quantité de texte traitée (comptée en « tokens »). Les petites étapes de tri coûtent en général très peu par exécution ; les longs documents et les modèles les plus puissants coûtent plus cher.

Pour estimer :

1. Lance l'étape 10 fois avec des données typiques.
2. Regarde le coût sur la page d'utilisation du fournisseur d'IA.
3. Multiplie par le volume mensuel prévu et ajoute une marge de sécurité.
4. Donne l'estimation au client par écrit et fixe une **limite de dépenses** dans le compte du fournisseur.

## Clés d'API : les règles de sécurité

- Le client doit **créer son propre compte chez le fournisseur d'IA** et sa propre clé, pour payer l'utilisation et en être propriétaire.
- Stocke les clés uniquement dans la section **identifiants (credentials)** de l'outil d'automatisation, jamais dans une note, un e-mail ou un message.
- Fixe des **limites de dépenses** et des alertes d'utilisation dans le compte du fournisseur.
- Si une clé a pu fuiter, **supprime-la et crée-en une nouvelle** tout de suite.

::: callout warning
**Données du client et IA.** Avant d'envoyer des données de clients à un fournisseur d'IA, vérifie les paramètres de données du fournisseur (par exemple si les données servent à l'entraînement) et obtiens l'accord écrit du client. Dans l'UE, la politique de confidentialité du client doit le prévoir.
:::

## Fais-le, étape par étape

::: step 1. Choisis une étape d'IA et écris les consignes

1. Choisis une tâche du tableau, par exemple trier des demandes.
2. Écris les consignes : rôle et objectif, options exactes (« Réponds par un seul mot : Ventes, Support, Partenariat ou Spam »), exemples, quoi faire en cas de doute (« réponds À vérifier ») et un format fixe.
3. Ajoute l'étape d'IA à ton automatisation d'entraînement.

**Tu sauras que ça a marché quand** ton étape d'IA a des consignes avec des options et une réponse de secours.
:::

::: step 2. Stocke la clé en sécurité

1. Crée une clé d'API dans le tableau de bord du fournisseur d'IA.
2. Stocke-la dans les identifiants ou les connexions de l'outil d'automatisation, jamais dans un tableur, un document ou une messagerie.
3. Fixe une limite de dépenses mensuelle dans les paramètres de facturation du fournisseur.

**Tu sauras que ça a marché quand** la clé n'est stockée que dans les identifiants et qu'une limite de dépenses est fixée.
:::

::: step 3. Teste avec 20 exemples

1. Lance 20 exemples réalistes.
2. Compte les erreurs.
3. Améliore les consignes et teste de nouveau.

**Tu sauras que ça a marché quand** 20 exemples sont testés et les erreurs comptées.
:::

::: step 4. Estime le coût

1. Lance l'étape 10 fois avec des données typiques.
2. Regarde le coût sur la page d'utilisation du fournisseur.
3. Multiplie par le nombre d'exécutions mensuelles prévu et ajoute-le à ton devis.

**Tu sauras que ça a marché quand** une estimation du coût mensuel est écrite.
:::

## Si quelque chose ne va pas

- **L'IA donne de longues réponses :** demande un seul mot.
- **Mauvaise catégorie souvent :** ajoute plus d'exemples.
- **Clé qui a fuité :** révoque-la immédiatement et crée-en une nouvelle.
- **Coûts plus élevés que prévu :** utilise un modèle plus petit ou moins d'exécutions.

::: checklist Étape d'IA ajoutée

- L'étape d'IA a un rôle, des options, des exemples et une règle « en cas de doute »
- Testée avec 20 exemples et erreurs comptées
- Coût mensuel estimé
- Clé stockée dans les identifiants avec une limite de dépenses
  :::

::: assignment note Ajoute un tri par IA
Ajoute à l'automatisation de la leçon 2 une étape d'IA qui trie chaque message du formulaire en catégories et envoie à ta notification seulement ceux de « Ventes ». Note le taux de réussite de tes 20 tests.
:::
