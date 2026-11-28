---
slug: ds-shopify-flow-automations
title: "Automatisations avec Shopify Flow"
summary: "Utilise Shopify Flow pour étiqueter les commandes à risque, être alerté des grosses commandes et masquer les produits épuisés, sans applis supplémentaires."
outcome: "Tu as trois workflows Shopify Flow actifs, chacun testé une fois."
estCostText: "Shopify Flow est inclus dans la plupart des offres Shopify [verify]"
---

::: why
Shopify Flow est un outil intégré qui exécute des règles du type « quand ceci arrive, vérifie cela, puis fais ça » dans ta boutique. Il repère les problèmes pendant que tu dors et se charge des petites tâches qui grignotent ta journée.
:::

## Avant de commencer

- **Shopify Flow installé.** Dans ton interface, ouvre **Apps**, cherche « Flow » dans la Shopify App Store et installe-le si tu ne le vois pas. S'il n'est pas proposé avec ton offre, passe cette leçon pour l'instant.
- **Ton e-mail** pour les alertes, consulté tous les jours.
- **Une commande de test** que tu peux créer (utilise un produit à petit prix et un code de réduction qui le rend gratuit, ou commande ton propre article).

## Comment fonctionne Flow

- **Déclencheur (trigger) :** quelque chose se passe (une commande est créée, la quantité en stock change).
- **Condition :** une vérification (le niveau de risque est élevé, le total dépasse $200).
- **Action :** ce que Flow fait (ajouter une étiquette, t'envoyer un e-mail, masquer un produit).

## Fais-le, étape par étape

::: step 1. Ouvre Flow et regarde les modèles
Ouvre l'appli Flow et clique sur **Create workflow** (Créer un workflow), ou parcours **Templates** (Modèles). Lis les noms de cinq modèles. Choisis de partir d'un workflow vide pour apprendre les différentes parties.

**Tu sauras que ça a marché quand** tu vois l'éditeur avec une case **Select a trigger** (Sélectionner un déclencheur).
:::

::: step 2. Construis « Retenir les commandes à risque »

- Déclencheur : **Order created** (Commande créée).
- Condition : le **risk level** (niveau de risque) de la commande est **Medium** (Moyen) ou **High** (Élevé).
- Action 1 : **Add order tags** (Ajouter des étiquettes à la commande), avec l'étiquette `check-risk`.
- Action 2 : **Send internal email** (Envoyer un e-mail interne) à toi-même, avec le numéro de commande dans l'objet.

Nomme le workflow « Retenir les commandes à risque », puis mets-le sur **On**.

**Tu sauras que ça a marché quand** le workflow apparaît comme On dans ta liste.
:::

::: step 3. Construis « Alerte grosse commande »

- Déclencheur : **Order created**.
- Condition : **Total price** (Prix total) est supérieur à ton maximum habituel (par exemple, trois fois ta commande moyenne).
- Action : **Send internal email** à toi-même : « Vérifie l'adresse et le risque avant de commander. »

Nomme-le « Alerte grosse commande » et mets-le sur **On**.

**Tu sauras que ça a marché quand** le deuxième workflow est sur On.
:::

::: step 4. Construis « Épuisé, masque-le »

- Déclencheur : **Product variant inventory quantity changed** (ou le déclencheur de stock le plus proche).
- Condition : la quantité est 0 ou moins.
- Action : **Add product tags** avec `sold-out`, et **Hide the product** si ta liste propose cette action.

Nomme-le et mets-le sur **On**. Si ton appli de dropshipping masque déjà les produits épuisés, saute l'action de masquage et garde seulement l'étiquette.

**Tu sauras que ça a marché quand** le troisième workflow est sur On.
:::

::: step 5. Teste-les
Passe une commande de test et ouvre le **Run history** (Historique d'exécution) du workflow (cherche un lien **Runs** sur le workflow). Vérifie qu'il s'est exécuté et ce qu'il a fait. Pour le workflow des commandes à risque, baisse brièvement le seuil de la condition (par exemple, niveau de risque Low ou plus) pour confirmer qu'il étiquette, puis remets-le comme avant.

**Tu sauras que ça a marché quand** une exécution apparaît dans l'historique et que la commande a l'étiquette que tu as définie.
:::

::: step 6. Relie-le à ton appli de commandes
Dans ton appli de dropshipping, trouve un réglage pour retenir les commandes portant une certaine étiquette, et saisis `check-risk`. S'il n'y en a pas, ajoute une étape à ta routine quotidienne : « Les commandes étiquetées check-risk sont vérifiées par moi avant que je commande. »

**Tu sauras que ça a marché quand** une commande étiquetée n'est pas envoyée au fournisseur sans toi.
:::

::: step 7. Écris-le dans ta routine
Ajoute trois lignes à ta note quotidienne : ce que fait chaque workflow et comment le désactiver.

**Tu sauras que ça a marché quand** tu pourrais donner la note à un assistant.
:::

## Si quelque chose ne va pas

- **Trop d'alertes.** Augmente le montant de « grosse commande » ou change la condition de risque pour High seulement.
- **Aucun e-mail n'arrive.** Vérifie le dossier de spam et l'adresse dans l'action.
- **Un workflow a masqué quelque chose qu'il ne devait pas.** Mets-le d'abord sur Off, puis corrige la condition.

::: checklist Flow

- Flow est installé
- Trois workflows sont sur On
- Chacun s'est exécuté une fois lors d'un test
- Ils sont écrits dans ma note quotidienne
  :::

::: assignment note Mes automatisations
Liste tes trois automatisations et un problème qu'elles ont repéré pendant les deux premières semaines.
:::
