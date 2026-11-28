---
slug: logins-payments-subscriptions
title: "Connexions, paiements et abonnements"
summary: "Connecte les paiements en toute sécurité, en général avec Stripe, teste-les en mode test et décide comment les abonnements commencent, se renouvellent et se terminent. Avec ton propre compte Stripe, la TVA et les taxes de vente deviennent ton affaire."
outcome: "Ton appli accepte des paiements de test et donne ou retire l'accès correctement."
estCostText: "Abonnement à l'outil de création avec paiements (environ 20 à 50 $ par mois) plus les frais Stripe par paiement"
---

::: why
Les paiements, c'est là où les erreurs coûtent de l'argent réel : des gens débités deux fois, des gens qui ont payé mais ne peuvent pas entrer, ou des gens qui ont résilié et sont encore débités. Tester chaque cas avant la mise en ligne protège tes acheteurs et ta réputation.
:::

## Comment ça marche en général

1. Ton outil de création se connecte à **Stripe**, une société de paiement. Tu crées un compte Stripe à ton nom.
2. Tu crées tes **produits et tes prix** (par exemple 9 $ par mois, ou 79 $ par an) dans Stripe.
3. L'outil ajoute un paiement en ligne. Quand quelqu'un paie, l'appli le marque comme abonné.
4. Quand il résilie ou qu'un paiement échoue, l'appli retire l'accès au bon moment.

Chaque outil fait ça à sa façon. Base44, par exemple, demande son abonnement Builder ou supérieur, te fait commencer en mode test et ne lance le paiement que dans l'appli publiée.

## Teste chaque cas (en mode test)

| Cas                              | Ce qui doit se passer                                                           |
| -------------------------------- | ------------------------------------------------------------------------------- |
| Un nouvel utilisateur paie       | Il a accès tout de suite et reçoit un reçu                                      |
| L'utilisateur résilie            | Il garde l'accès jusqu'à la fin de la période payée, puis le perd               |
| Le paiement échoue               | Il reçoit un message ; l'accès s'arrête après le délai de grâce que tu choisis  |
| Remboursement                    | L'accès est retiré, l'argent est rendu                                          |
| L'utilisateur change d'offre     | Le prix et l'accès se mettent à jour correctement                               |

## Taxes : une différence importante

Avec Payhip, la taxe sur les produits numériques est gérée pour toi. **Avec ton propre compte Stripe, c'est toi le vendeur**, donc les règles de la TVA européenne, de la TVA britannique et des taxes de vente américaines s'appliquent directement à toi. Options :

- vérifie quels outils de taxes propose ton prestataire de paiement (Stripe a des fonctions de taxes payantes)
- demande conseil à un conseiller fiscal avant la mise en ligne
- garde des prix simples et une comptabilité propre

## Boutiques d'applis

Si tu publies plus tard sur l'App Store d'Apple ou sur Google Play, leurs règles d'achats intégrés s'appliquent au contenu numérique. La documentation de Base44 dit de ne pas vendre de contenu numérique dans des applis de boutiques pour l'instant. Commence par une appli web que les gens ouvrent dans un navigateur.

::: callout warning
Ne colle jamais de clés de paiement secrètes dans un message de chat, une page publique ou la partie visible de l'appli. Laisse l'intégration de l'outil les stocker, et n'utilise des clés restreintes que là où la documentation le dit.
:::

## Fais-le, étape par étape

::: step 1. Configure Stripe et tes prix

1. Crée un compte Stripe sur stripe.com à ton nom ou au nom de ton entreprise, et laisse-le en mode test (le bouton du mode test se trouve dans le tableau de bord).
2. Dans Stripe, va dans **Product catalogue** (Catalogue de produits), clique sur **Add product** (Ajouter un produit) et crée ton offre, par exemple « Mensuel, 9 $, récurrent » et « Annuel, 79 $, récurrent ».
3. Dans ton outil de création, suis ses étapes d'intégration Stripe pour qu'il se connecte à ton compte ; ne colle jamais de clés secrètes dans le chat.

**Tu sauras que ça a marché quand** tes prix apparaîtront dans le mode test de Stripe et que l'outil indiquera que Stripe est connecté.
:::

::: step 2. Publie et teste un nouveau paiement

1. Publie l'appli (beaucoup d'outils ne lancent le paiement que dans la version publiée).
2. Inscris-toi avec un nouveau compte de test et paie avec la carte de test de Stripe 4242 4242 4242 4242, n'importe quelle date future et n'importe quel code à 3 chiffres.
3. Vérifie que tu as accès tout de suite et que le paiement apparaît dans Stripe, dans **Payments** (Paiements).

**Tu sauras que ça a marché quand** le paiement de test apparaîtra dans Stripe et que l'utilisateur de test aura accès.
:::

::: step 3. Teste la résiliation, un paiement refusé, un remboursement et un changement d'offre

1. Résilie l'abonnement de test depuis la page de compte de l'appli et vérifie que l'accès dure jusqu'à la fin de la période.
2. Utilise la carte de test de Stripe pour un paiement refusé (elle figure dans la documentation de test de Stripe) et vérifie que l'utilisateur reçoit un message.
3. Rembourse un paiement de test dans Stripe et fais passer un utilisateur de test de mensuel à annuel ; vérifie que l'accès et le prix se mettent à jour à chaque fois.

**Tu sauras que ça a marché quand** les cinq cas du tableau se seront comportés correctement et seront notés dans ton journal de tests.
:::

::: step 4. Prévois les taxes et les limites des boutiques d'applis

1. Écris une note : « Avec mon propre compte Stripe, je suis le vendeur pour la TVA et les taxes de vente. »
2. Regarde les outils de taxes de Stripe ou réserve un court appel avec un conseiller fiscal avant de passer en mode réel.
3. Décide de te lancer avec une appli web, pas dans les boutiques d'applis, pour l'instant.

**Tu sauras que ça a marché quand** tu auras un plan pour les taxes écrit avant la mise en ligne.
:::

## Si quelque chose ne va pas

- **Le paiement ne s'ouvre pas :** vérifie que tu testes l'appli publiée, pas l'aperçu.
- **L'utilisateur a payé mais n'a pas accès :** demande à l'outil de vérifier comment il marque les utilisateurs comme abonnés après le paiement, puis reteste.
- **Un utilisateur qui a résilié a encore accès après la fin de la période :** corrige ça avant la mise en ligne ; c'est un bug courant.
- **Tu as un doute sur les taxes :** ne passe pas en mode réel avant d'avoir demandé à un conseiller ; ce n'est pas un conseil fiscal.

::: checklist Avant de continuer

- Les paiements marchent en mode test pour les cinq cas
- Je sais que les taxes sont mon affaire avec mon propre compte Stripe
- Je me lance avec une appli web, pas dans les boutiques d'applis
  :::

::: assignment note Journal de tests
Fais les cinq cas de test et écris ce qui s'est passé pour chacun. Corrige tout cas qui ne s'est pas comporté correctement.
:::

Cette leçon donne des informations générales, pas un conseil fiscal ni juridique.
