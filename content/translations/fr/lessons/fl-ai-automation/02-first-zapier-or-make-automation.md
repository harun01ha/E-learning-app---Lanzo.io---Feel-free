---
slug: first-zapier-or-make-automation
title: Ta première automatisation avec Zapier ou Make
summary: Construis pas à pas une automatisation qui fonctionne, du formulaire au tableur puis à l'e-mail, sur un forfait gratuit, et apprends les bons réflexes (noms, données de test, filtres) qui rendent les automatisations fiables.
outcome: Tu as une automatisation qui fonctionne, qui ajoute les réponses d'un formulaire à un tableur et envoie un e-mail.
estCostText: Forfaits gratuits
---

::: why
Ta première automatisation t'apprend le schéma de toutes les autres : déclencheur, connexion, correspondance des données, test, activation. La construire avec tes propres comptes de test ne présente aucun risque, et elle devient un projet d'entraînement pour ton portfolio.
:::

## Ce que tu vas construire

**Quand** quelqu'un remplit un formulaire → **ajouter** une ligne dans un tableur → **envoyer** un e-mail de remerciement → **te prévenir**.

Il te faut : un compte gratuit Zapier ou Make, un outil de formulaire gratuit (Google Forms ou similaire), un Google Sheets et ton e-mail professionnel.

## Pas à pas

**Regarde cet écran :** [Zapier Help: Zap workflows quick start guide](https://help.zapier.com/hc/en-us/articles/22234847450893-Zap-workflows-quick-start-guide)

1. **Crée le formulaire** avec nom, e-mail et « De quoi as-tu besoin ? ».
2. **Crée le tableur** avec des en-têtes de colonnes correspondants.
3. **Lance une nouvelle automatisation** et choisis l'outil de formulaire comme **déclencheur** (« nouvelle réponse »).
4. **Connecte ton compte** quand on te le demande. Cela donne l'autorisation à l'outil.
5. **Envoie une réponse de test** dans le formulaire avec de fausses informations, puis charge-la comme donnée d'exemple.
6. **Ajoute l'étape du tableur** (« ajouter une ligne ») et **associe** chaque champ à la bonne colonne.
7. **Ajoute l'étape e-mail**. Utilise le champ e-mail du formulaire comme destinataire et écris un court message avec son prénom.
8. **Ajoute une étape de notification** pour toi (e-mail ou messagerie).
9. **Teste chaque étape**, puis active l'automatisation.
10. **Envoie un deuxième vrai test** et vérifie que chaque résultat est bien arrivé.

## Les bons réflexes d'un pro

- **Nomme tout clairement :** « Demande du site → Tableur + e-mail de bienvenue (Client X) ».
- **Utilise des filtres :** continue seulement si le champ e-mail n'est pas vide, ou si un message n'est pas du spam.
- **Utilise des données de test** manifestement fausses (« Personne Test », test@example.com) et supprime-les ensuite.
- **Compte les tâches :** chaque étape exécutée compte en général dans la limite mensuelle du forfait. Estime le volume mensuel avant de choisir le forfait du client.

::: callout warning
Une étape e-mail envoie de vrais e-mails. Teste toujours d'abord avec ta propre adresse, et vérifie ce qui se passe si un champ est vide avant de l'activer pour un client.
:::

## Fais-le, étape par étape

::: step 1. Crée le formulaire et le tableur

1. Crée un Google Forms avec nom, e-mail et « De quoi as-tu besoin ? ».
2. Crée un Google Sheets avec des en-têtes de colonnes correspondants : Nom, E-mail, Besoin, Date.
3. Inscris-toi à un compte gratuit Zapier ou Make.

**Tu sauras que ça a marché quand** le formulaire, le tableur et le compte d'automatisation existent.
:::

::: step 2. Construis le déclencheur et les actions

1. Lance une nouvelle automatisation et choisis Google Forms « nouvelle réponse » comme déclencheur ; connecte ton compte Google quand on te le demande.
2. Envoie une réponse de test avec de fausses informations et charge-la comme donnée d'exemple.
3. Ajoute « ajouter une ligne » dans le tableur et associe chaque champ ; ajoute une étape e-mail avec l'adresse du formulaire et son prénom ; ajoute une notification pour toi.

**Tu sauras que ça a marché quand** l'automatisation a un déclencheur et trois actions associées.
:::

::: step 3. Teste

1. Lance le test pour chaque étape.
2. Vérifie que le tableur a une nouvelle ligne, que l'e-mail de test est arrivé et que tu as reçu la notification.
3. Corrige tout champ qui s'est retrouvé dans la mauvaise colonne.

**Tu sauras que ça a marché quand** une réponse de test passe correctement par toutes les étapes.
:::

::: step 4. Active-la

1. Publie ou active l'automatisation.
2. Envoie une dernière réponse qui ressemble à une vraie.
3. Vérifie que l'historique d'exécution indique un succès.

**Tu sauras que ça a marché quand** l'automatisation s'exécute toute seule et que l'historique indique un succès.
:::

## Si quelque chose ne va pas

- **Le déclencheur ne trouve aucune donnée :** envoie une nouvelle réponse dans le formulaire après la connexion, puis recharge les données d'exemple.
- **Des champs dans les mauvaises colonnes :** associe de nouveau chaque champ dans l'étape du tableur.
- **E-mail non reçu :** regarde dans les spams et vérifie le champ du destinataire.
- **Limites du forfait gratuit atteintes :** consulte les limites de tâches sur la page des tarifs.

::: checklist Première automatisation qui fonctionne

- Le formulaire, le tableur, l'e-mail et la notification fonctionnent
- L'automatisation et ses étapes ont des noms clairs
- Un filtre bloque les réponses vides
- Je sais à peu près combien de tâches par mois elle utiliserait
  :::

::: assignment note Enregistre-la
Enregistre une vidéo d'écran de 2 minutes : remplis le formulaire, montre la ligne qui apparaît, montre l'e-mail qui arrive. C'est ta première pièce de portfolio en automatisation. Indique que c'est un projet d'entraînement.
:::
