---
slug: privacy-and-security-for-ai-apps
title: "Confidentialité et sécurité : clés, données des utilisateurs et données de santé"
summary: "Des applis créées avec l'IA ont exposé des données d'utilisateurs parce que les règles d'accès à la base de données manquaient. Vérifie la sécurité de ton appli avant que de vraies personnes s'inscrivent, collecte le moins de données possible et fais très attention aux données de santé."
outcome: "Ton appli a des règles d'accès à ses données, aucune clé secrète exposée, une notice de confidentialité et seulement les données dont elle a besoin."
estCostText: Gratuit
---

::: why
Tes acheteurs te confient leur e-mail, leurs mots de passe et leurs données personnelles. En 2025, une faille de sécurité a été enregistrée dans des applis créées avec un outil IA très populaire : des règles manquantes dans la base de données permettaient à des inconnus de lire ou de modifier des données. Tu es responsable des données de tes utilisateurs, même si c'est une IA qui a écrit le code.
:::

## Les quatre vérifications avant de recevoir de vrais utilisateurs

**1. Un utilisateur peut-il voir les données d'un autre ?**
Crée deux comptes de test. Connecte-toi en tant qu'utilisateur A et essaie d'ouvrir les enregistrements de l'utilisateur B (change un identifiant dans l'adresse web, s'il y en a un). Tu dois être bloqué. Demande à l'outil : _« Assure-toi que chaque table a des règles d'accès pour que les utilisateurs ne puissent lire et modifier que leurs propres données. »_ Si ton outil utilise Supabase, cela veut dire Row Level Security sur chaque table.

**2. Les clés secrètes sont-elles cachées ?**
Demande à l'outil : _« Liste chaque clé d'API utilisée par cette appli et confirme qu'aucune n'est visible dans le navigateur. »_ Les clés de paiement et d'IA doivent rester côté serveur.

**3. La zone d'administration est-elle protégée ?**
Seul ton compte doit pouvoir accéder aux pages d'administration. Teste sans être connecté et en tant qu'utilisateur normal.

**4. Les fonctions IA sont-elles limitées ?**
Limite le nombre de demandes IA que chaque utilisateur peut faire par jour, pour qu'un utilisateur (ou un robot) ne puisse pas faire grimper ta facture.

## Collecte moins

- Ne demande que ce dont la tâche principale a besoin.
- Rends les questions sensibles facultatives.
- Laisse les utilisateurs supprimer leur compte et leurs données.

## Données de santé

Le poids, les maladies, la grossesse et les informations du même genre sont des **données de catégorie particulière** selon le RGPD, avec des règles plus strictes. Si l'idée de ton appli en a besoin :

- envisage une version qui s'en passe (par exemple, des plans de repas selon les préférences, pas selon une maladie)
- si tu dois les collecter, demande conseil avant le lancement
- ne présente jamais l'appli comme un avis médical

## Ta notice de confidentialité

Avant le lancement, publie une notice de confidentialité qui indique ce que tu collectes, pourquoi, quels services le stockent (outil de création, prestataire de paiement, prestataire d'IA) et comment les utilisateurs peuvent le supprimer.

::: callout warning
Si tu découvres un problème de sécurité après le lancement, corrige-le tout de suite, vérifie si des données ont été exposées et demande conseil pour savoir si tu dois prévenir les utilisateurs ou les autorités.
:::

## Fais-le, étape par étape

::: step 1. Teste l'accès aux données avec deux comptes

1. Crée l'utilisateur A et l'utilisateur B avec des e-mails inventés et ajoute quelques enregistrements à chacun.
2. Connecte-toi en tant que A, ouvre un des enregistrements de A et note l'adresse web ; remplace l'identifiant dans l'adresse par celui d'un enregistrement de B.
3. Si tu peux voir les données de B, demande à l'outil : « Assure-toi que chaque table a des règles d'accès pour que les utilisateurs ne puissent lire et modifier que leurs propres données. » Puis reteste.

**Tu sauras que ça a marché quand** l'utilisateur A ne pourra ni voir ni modifier aucun enregistrement de l'utilisateur B.
:::

::: step 2. Vérifie les clés et la zone d'administration

1. Demande à l'outil : « Liste chaque clé d'API utilisée par cette appli et confirme qu'aucune n'est visible dans le navigateur. »
2. Ouvre ton appli publiée sans être connecté et essaie l'adresse de ta page d'administration ; puis essaie en tant qu'utilisateur normal.
3. Les deux essais doivent être bloqués ; sinon, corrige et reteste.

**Tu sauras que ça a marché quand** aucune clé secrète ne sera visible et que toi seul pourras accéder à l'administration.
:::

::: step 3. Limite l'usage de l'IA et collecte moins

1. Fixe une limite sur les fonctions IA, par exemple 5 suggestions par utilisateur et par jour.
2. Parcours ta liste de données et retire ou rends facultatif tout ce dont la tâche principale n'a pas besoin.
3. Ajoute une option « supprimer mon compte » dans les réglages du compte et teste qu'elle supprime les données de l'utilisateur de test.

**Tu sauras que ça a marché quand** l'usage de l'IA sera limité et qu'un compte de test pourra être entièrement supprimé.
:::

::: step 4. Publie une notice de confidentialité

1. Écris ce que tu collectes, pourquoi, quels services le stockent (outil de création, Stripe, prestataire d'IA) et comment le supprimer.
2. Ajoute-la comme une page de ton appli et mets un lien depuis l'écran d'inscription et le pied de page.
3. Si tu collectes des données de santé, demande conseil avant le lancement.

**Tu sauras que ça a marché quand** une notice de confidentialité sera en ligne et accessible depuis l'inscription.
:::

## Si quelque chose ne va pas

- **L'utilisateur A peut voir les données de l'utilisateur B :** n'invite personne tant que ce n'est pas corrigé et retesté.
- **Une clé apparaît dans le navigateur :** retire-la, crée une nouvelle clé dans ce service et stocke-la via le réglage des secrets de l'outil.
- **Tu ne sais pas ce que l'outil a changé :** demande-lui d'expliquer les règles d'accès en langage simple.
- **Problème découvert après le lancement :** corrige-le, vérifie ce qui a été exposé et demande conseil pour prévenir les utilisateurs ; ce n'est pas un conseil juridique.

::: checklist Avant de continuer

- Les utilisateurs ne peuvent pas voir les données des autres (testé)
- Aucune clé secrète n'est visible dans le navigateur
- Je ne collecte que le nécessaire et j'ai une notice de confidentialité
  :::

::: assignment note Test de sécurité
Fais les quatre vérifications avec deux comptes de test et écris le résultat de chacune. Corrige tout ce qui échoue avant d'inviter des testeurs.
:::

Cette leçon donne des informations générales, pas un conseil juridique.
