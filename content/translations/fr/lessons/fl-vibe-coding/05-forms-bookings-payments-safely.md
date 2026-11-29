---
slug: forms-bookings-payments-safely
title: Formulaires, réservations et paiements sans laisser fuiter de secrets
summary: Comment ajouter des formulaires de contact, des réservations et des paiements avec des services de confiance plutôt qu'avec du code sur mesure, comment fonctionnent les clés secrètes et les bases de la vie privée pour les données personnelles.
outcome: Ton site d'entraînement a un formulaire ou un lien de réservation qui fonctionne grâce à un service de confiance, sans aucun secret dans le code du site.
estCostText: Les offres gratuites suffisent en général
---

::: why
Les formulaires, les réservations et les paiements transforment un site en outil professionnel, et c'est aussi là que se produisent la plupart des fuites de données. Utiliser des services de confiance et savoir quelles clés doivent rester secrètes te permet d'ajouter ces fonctions en sécurité quand tu débutes.
:::

## Utilise d'abord des services de confiance

| Fonction              | Approche sûre pour débuter                                                                                                        |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Formulaire de contact | Le formulaire intégré du créateur de sites, ou un service de formulaires de confiance qui envoie un e-mail au propriétaire        |
| Réservations          | Lier ou intégrer le système de réservation que le client utilise déjà (pages de réservation avec calendrier, logiciel de cabinet) |
| Paiements             | Liens de paiement ou pages de paiement du prestataire (Stripe, PayPal, Shopify) au lieu de gérer toi-même les données de carte    |
| Newsletter            | Intégrer le formulaire d'inscription de l'outil d'e-mailing du client                                                             |

Ces entreprises font de la sécurité et de la conformité leur métier principal. Ton travail, c'est de les connecter correctement.

## Les clés secrètes, en mots simples

Beaucoup de services te donnent des **clés** (de longs codes) pour les connecter.

- **Les clés publiques** sont faites pour figurer dans le code du site. Elles ne sont sûres que si les règles d'accès du service sont bien réglées.
- **Les clés secrètes** donnent un accès complet. **Elles ne doivent jamais figurer dans le code d'un site que les visiteurs téléchargent.** La documentation de Supabase, par exemple, dit de ne jamais utiliser sa clé secrète dans le navigateur, car elle contourne toutes les règles d'accès.

Si un créateur d'IA te demande de coller une clé secrète, vérifie où il la met. Elle doit aller dans les paramètres sécurisés de l'outil, réservés au serveur (souvent appelés « variables d'environnement » ou « secrets »), jamais dans le code d'une page.

::: callout warning
Si ton projet stocke des données dans une base de données, chaque table accessible depuis le site a besoin de règles d'accès. Supabase les appelle Row Level Security et recommande de les activer sur chaque table d'un schéma exposé. Sans règles, des inconnus peuvent lire ou modifier les données. C'est pourquoi nous classons les bases de données sur mesure en orange ou en rouge pour les débutants.
:::

## Les bases de la vie privée (informations générales)

Quand un formulaire recueille des noms, des e-mails ou des numéros de téléphone :

- Ne recueille que le nécessaire.
- Ajoute près du formulaire une courte note qui explique ce que deviennent les données, avec un lien vers la politique de confidentialité du client.
- Dans l'UE, le RGPD s'applique. Le client est responsable de sa politique de confidentialité ; toi, tu veilles à ce que le formulaire y corresponde.
- Vérifie que les messages du formulaire arrivent uniquement dans la boîte e-mail ou l'outil du client, pas chez toi.

## Teste

1. Envoie le formulaire avec tes propres coordonnées. Est-ce que la boîte du propriétaire l'a reçu ?
2. Essaie de l'envoyer vide, avec un format d'e-mail incorrect et avec un très long message.
3. Clique sur les liens de réservation et de paiement depuis un téléphone.
4. Demande à l'IA : « Liste chaque clé ou mot de passe de ce projet et où il est stocké. » Vérifie ce qu'elle trouve.

## Fais-le, étape par étape

::: step 1. Choisis des services de confiance

1. Utilise des services de confiance pour les formulaires, les réservations et les paiements, par exemple un service de formulaires, un outil de réservation et les liens de paiement Stripe (Payment Links).
2. Évite de créer ton propre code de connexion ou de paiement.
3. Note-les dans ton plan de construction.

**Tu sais que ça a marché quand** les services de confiance sont choisis.
:::

::: step 2. Garde les secrets en sécurité

1. Les clés publiques ne peuvent figurer dans le code du site que si les règles d'accès sont bien réglées.
2. Les clés secrètes ne doivent jamais figurer dans le code du site que les visiteurs téléchargent.
3. Stocke les secrets dans les paramètres de secrets de l'outil.

**Tu sais que ça a marché quand** aucune clé secrète ne figure dans le code du site.
:::

::: step 3. Ajoute les bases de la vie privée

1. Ajoute une note de confidentialité sur les formulaires.
2. Ne recueille que ce dont tu as besoin.
3. Vérifie que les visiteurs de l'UE sont couverts (RGPD).

**Tu sais que ça a marché quand** les formulaires ont une note de confidentialité.
:::

::: step 4. Teste

1. Envoie avec tes coordonnées et vérifie la boîte de réception.
2. Essaie avec des champs vides, un e-mail incorrect et de longs messages.
3. Demande à l'IA de lister chaque clé et où elle est stockée, puis vérifie.

**Tu sais que ça a marché quand** tous les tests réussissent.
:::

## Si quelque chose ne va pas

- **Le formulaire ne s'envoie pas :** vérifie les paramètres du service.
- **Clé secrète trouvée dans le code :** supprime-la et remplace la clé par une nouvelle.
- **Le lien de réservation ne marche pas sur mobile :** teste le contenu intégré.
- **Le test de paiement échoue :** utilise le mode test.

::: checklist Fonctions ajoutées en sécurité

- Le formulaire, la réservation ou le paiement utilise un service de confiance
- Aucune clé secrète dans le code du site
- Note de confidentialité près du formulaire
- Formulaire testé, y compris avec des données incorrectes
  :::

::: assignment note Ajoute une fonction
Ajoute un formulaire de contact ou un lien de réservation à ton site d'entraînement avec un service de confiance. Note quel service tu as utilisé, où chaque clé est stockée et où vont les messages.
:::
