---
slug: n8n-basics
title: "Les bases de n8n : cloud ou auto-hébergé, et quand choisir quoi"
summary: Ce qui rend n8n différent, le choix entre n8n Cloud et l'auto-hébergement, et un premier workflow, pour pouvoir proposer des automatisations plus complexes et riches en IA.
outcome: Tu as construit un premier workflow n8n et tu peux expliquer à un client si le cloud ou l'auto-hébergement lui convient.
estCostText: Essai gratuit ou édition Community auto-hébergée gratuite ; les serveurs coûtent en plus
---

::: why
n8n est devenu un favori de l'automatisation avec IA parce qu'il gère bien la logique complexe et les étapes d'IA, et qu'il peut tourner sur le serveur du client. Sur Fiverr, les recherches « n8n AI automation » ont augmenté de 125 % en six mois jusqu'en avril 2026. Le connaître te permet d'accepter des projets plus gros.
:::

## Ce qui rend n8n différent

- **Des workflows visuels** avec de nombreuses connexions intégrées, et la possibilité d'ajouter des étapes de code si besoin.
- **De solides fonctions d'IA :** des étapes d'agent IA et de modèle de chat que tu peux relier aux outils de l'entreprise.
- **Deux façons de l'utiliser :** n8n Cloud (ils l'hébergent) ou auto-hébergé (toi ou le client le faites tourner sur un serveur).

## Cloud ou auto-hébergé

| Question                    | n8n Cloud                     | Auto-hébergé (édition Community gratuite)                                   |
| --------------------------- | ----------------------------- | --------------------------------------------------------------------------- |
| Mise en route               | Tu t'inscris et tu commences  | Il faut un serveur et une installation technique (Docker, etc.)             |
| Mises à jour et sauvegardes | Gérées par n8n                | À ta charge ou à celle du client                                            |
| Coût                        | Abonnement mensuel            | Coût du serveur ; logiciel gratuit pour l'édition Community                 |
| Où sont les données         | Sur les serveurs de n8n       | Là où se trouve le serveur (utile pour des règles strictes sur les données) |
| Convient pour               | La plupart des petits clients | Clients techniques, besoins stricts sur les données, gros volume            |

Notre conseil : **utilise n8n Cloud pour le travail client tant que tu n'es pas à l'aise avec les serveurs.** Un serveur auto-hébergé que personne ne met à jour est un risque de sécurité.

## Ton premier workflow n8n

::: image fl-ai-automation-03-a.png
Un workflow n8n sur le canevas : chaque case est une étape, et les lignes montrent l'ordre dans lequel elles s'exécutent.
:::

1. Démarre un essai gratuit de n8n Cloud.
2. Crée un workflow avec un déclencheur **Schedule** (planifié) (chaque matin à 8 h 00).
3. Ajoute une étape qui lit des lignes dans un Google Sheets de test (par exemple des tâches avec des dates d'échéance).
4. Ajoute un **filtre** qui garde seulement les lignes dues aujourd'hui.
5. Ajoute une étape qui t'envoie un e-mail ou un message avec la liste.
6. Lance-le à la main, vérifie le résultat de chaque étape, puis active-le.

::: callout tip
n8n affiche les données qui entrent et sortent de chaque étape. Passe-les en revue à chaque test. Lire les données à chaque étape est la compétence la plus importante pour déboguer une automatisation.
:::

## Fais-le, étape par étape

::: step 1. Choisis entre cloud et auto-hébergé

1. Compare le tableau : n8n Cloud s'occupe des mises à jour et des sauvegardes ; l'auto-hébergé garde les données là où se trouve le serveur, mais demande de la maintenance.
2. Pour le travail client, utilise n8n Cloud tant que tu n'es pas à l'aise avec les serveurs.
3. Écris lequel convient à un client avec des règles strictes sur les données et lequel convient à une petite entreprise.

**Tu sauras que ça a marché quand** tu peux expliquer à un client la différence entre cloud et auto-hébergé.
:::

::: step 2. Crée un workflow

1. Inscris-toi à n8n Cloud (essai) et crée un nouveau workflow.
2. Ajoute un déclencheur (par exemple un formulaire ou un webhook) et un nœud Google Sheets pour ajouter une ligne.
3. Connecte les comptes avec les identifiants (credentials) de n8n, sans coller de mots de passe dans les nœuds.

**Tu sauras que ça a marché quand** un workflow avec un déclencheur et une action existe.
:::

::: step 3. Lance un test

1. Clique sur Test workflow (tester le workflow) et envoie des données de test.
2. Vérifie que chaque nœud est vert et regarde le résultat.
3. Corrige tout nœud rouge en lisant son erreur.

**Tu sauras que ça a marché quand** le test se termine avec tous les nœuds en vert.
:::

::: step 4. Active et sauvegarde

1. Passe le workflow sur Active (actif).
2. Donne-lui un nom clair, par exemple « Demandes grossistes v1 ».
3. Exporte une copie du fichier du workflow comme sauvegarde.

**Tu sauras que ça a marché quand** le workflow est actif et sauvegardé.
:::

## Si quelque chose ne va pas

- **Erreur sur un nœud rouge :** lis le message d'erreur ; la plupart du temps, il manque un champ ou une autorisation.
- **Les identifiants échouent :** reconnecte le compte dans Credentials (identifiants).
- **L'essai se termine :** regarde les prix des forfaits ou passe tes exercices sur un auto-hébergement en local.
- **Serveur auto-hébergé pas à jour :** c'est un risque de sécurité ; utilise le cloud pour les clients.

::: checklist Avant de continuer

- J'ai construit et lancé un premier workflow n8n
- Je peux expliquer à un client la différence entre cloud et auto-hébergé
- Je sais qu'auto-héberger veut dire que quelqu'un doit gérer les mises à jour et les sauvegardes
  :::

::: assignment note Explique-le simplement
Écris trois phrases que tu dirais à un client non technique pour lui expliquer pourquoi tu recommandes n8n Cloud (ou l'auto-hébergement) pour son projet.
:::
