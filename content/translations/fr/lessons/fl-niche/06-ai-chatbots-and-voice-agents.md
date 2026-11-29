---
slug: ai-chatbots-and-voice-agents
title: Chatbots et agents vocaux d'IA pour les petites entreprises
summary: Ce que font les chatbots et les agents vocaux pour les entreprises, les façons de les créer avec ou sans code, et les règles juridiques et de qualité (dire que c'est une IA, règles des appels téléphoniques, données privées).
outcome: Tu sais ce qu'implique un projet de chatbot ou d'agent vocal et les règles à suivre avant d'en proposer un.
estCostText: Essais gratuits ; les coûts d'utilisation dépendent du volume
---

::: why
Les entreprises reçoivent les mêmes questions tous les jours : horaires, prix, délais de livraison, réservations. Un bon chatbot ou agent vocal y répond à toute heure. Un mauvais donne de fausses réponses, agace les clients ou enfreint la loi. Les clients paient pour le bon.
:::

## Ce qu'ils font

| Type                | Où il vit                      | Tâches typiques                                                                                                     |
| ------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Chatbot de site web | Une bulle de chat sur le site  | Répondre aux questions à partir des informations de l'entreprise, recueillir des prospects, prendre des rendez-vous |
| Bot de messagerie   | WhatsApp, Instagram, Messenger | Répondre aux questions courantes, prendre des commandes simples, passer la main à une personne                      |
| Agent vocal         | Ligne téléphonique             | Répondre aux appels, prendre des messages, prendre des rendez-vous, orienter les appelants                          |

L'idée clé : le bot répond **à partir des informations de l'entreprise** (pages du site, FAQ, listes de prix), pas à partir des connaissances générales de l'IA. C'est ce qu'on appelle donner une **base de connaissances** à l'IA.

## Façons de les créer

- **Plateformes de chatbots sans code :** tu importes des documents, tu fixes des règles et tu colles un extrait de code dans le site. C'est le départ le plus rapide.
- **Outils d'automatisation avec étapes d'IA** (Make, n8n) : plus de contrôle, et ils relient le bot aux agendas, aux CRM et aux tableurs.
- **Plateformes d'agents vocaux :** elles relient un numéro de téléphone à une voix d'IA qui suit ton script et tes règles.
- **Code sur mesure :** pour les gros clients ; demande des compétences de développeur.

Les outils changent vite : compare les options du moment quand tu démarres un projet et vérifie toujours où l'outil stocke les conversations.

## Les règles

## Fais-le, étape par étape

::: step 1. Choisis un type de commerce local
Choisis un type d'entreprise (dentiste, salle de sport, restaurant) et ouvre le site d'un vrai exemple. Lis sa FAQ, ses horaires et ses pages de prix.

**Tu sais que ça marche quand** tu as ouvert le site d'une vraie entreprise et trouvé au moins dix informations sur lesquelles un client pourrait poser des questions.
:::

::: step 2. Écris les 20 questions
Écris 20 questions que les clients posent probablement, avec la réponse du site à côté de chacune. Si une réponse n'est pas sur le site, marque-la « à demander au client ».

**Tu sais que ça marche quand** 20 questions sont écrites et que tu sais lesquelles le site ne peut pas traiter.
:::

::: step 3. Choisis ce que le bot ne doit pas faire
Écris cinq choses que le bot doit refuser (par exemple des conseils médicaux, des prix absents du site) et la phrase qu'il doit dire à la place.

**Tu sais que ça marche quand** cinq refus sont écrits avec une phrase polie.
:::

::: step 4. Teste un créateur de chatbot gratuit
Cherche une plateforme de chatbot sans code avec une offre gratuite. Importe le texte de tes 20 réponses et pose-lui tes 20 questions. Compte les mauvaises réponses.

**Tu sais que ça marche quand** tu as le nombre de mauvaises réponses sur 20 et que tu peux dire ce qu'il faut corriger.
:::

::: step 5. Ajoute l'avis d'IA
Écris le premier message que le bot envoie, en précisant que c'est un assistant d'IA et comment joindre une personne.

**Tu sais que ça marche quand** le premier message mentionne l'IA et un moyen de joindre un humain.
:::

## Si quelque chose ne va pas

- **Le bot invente des réponses.** Ajoute une règle : « Si la réponse n'est pas dans les documents, dis que tu ne sais pas et propose de passer à une personne. »
- **Tu ne trouves pas de plateforme gratuite.** Utilise un essai et annule avant la facturation, ou rédige seulement le cahier des charges.
- **Tu es tenté(e) de créer des bots qui appellent.** Ne le fais pas. Nous ne créons que des bots pour les appels entrants.

::: callout warning
Informations générales, pas un conseil juridique. Vérifie les règles du pays de ton client.
:::

1. **Dis que c'est une IA.** Selon le règlement européen sur l'IA (article 50), les personnes doivent être informées qu'elles parlent à un système d'IA, sauf si c'est évident. Cela s'applique à partir du 2 août 2026. Hors de l'UE, c'est quand même la chose honnête à faire. Une phrase simple suffit : « Bonjour, je suis l'assistant d'IA du cabinet. »
2. **Appels téléphoniques aux États-Unis :** en février 2024, la FCC a décidé que les voix générées par IA comptent comme des voix « artificielles » selon la loi TCPA (Telephone Consumer Protection Act). Les appels sortants avec des voix d'IA demandent le consentement exigé par cette loi. Notre règle : **ne crée que des agents vocaux pour les appels entrants** (qui répondent aux appels), jamais d'appels sortants vers des listes.
3. **Données privées :** les bots recueillent des noms, des numéros de téléphone et parfois des données de santé ou d'argent. Respecte le RGPD dans l'UE : dis aux utilisateurs ce qui est recueilli, ne garde que le nécessaire et choisis des outils qui permettent au client de supprimer les données.
4. **Passe la main à un humain.** Donne toujours un moyen clair de joindre une personne, et ne laisse jamais un bot donner des conseils médicaux, juridiques ou financiers.

## Contrôles de qualité avant le lancement

- Pose-lui 30 vraies questions de clients. Compte les mauvaises réponses.
- Pose-lui des questions auxquelles il ne doit pas répondre (prix de la concurrence, conseils médicaux). Il doit refuser poliment.
- Essaie de lui faire dire quelque chose de grossier ou de faux. Corrige les règles jusqu'à ce qu'il ne le fasse plus.
- Vérifie le coût par conversation, pour que la facture du client ne lui réserve pas de surprise.

::: callout tip
Commence avec un bot ciblé : « répond aux 20 questions les plus courantes d'un cabinet dentaire et prend des rendez-vous ». Les bots ciblés fonctionnent mieux et se vendent plus facilement que « une IA qui fait tout ».
:::

::: check D'où le chatbot d'un client doit-il tirer ses réponses ?

- [ ] Des connaissances générales de l'IA :: Les connaissances générales peuvent se tromper sur cette entreprise.
- [x] Des informations de l'entreprise : pages, FAQ, listes de prix :: Exact. C'est la base de connaissances du bot.
      :::

::: check Quelle mission d'agent vocal créons-nous ?

- [x] Répondre aux appels entrants d'un cabinet :: Exact. Uniquement des agents vocaux pour les appels entrants.
- [ ] Appeler une liste de numéros de téléphone avec une voix d'IA :: Aux États-Unis, les voix d'IA comptent comme des voix artificielles et demandent un consentement. Nous ne créons jamais d'appels sortants vers des listes.
      :::

::: checklist Avant de continuer

- Je connais les trois types de bots
- Je sais que les bots doivent répondre à partir des informations de l'entreprise
- Je connais les quatre règles : dire que c'est une IA, pas d'appels sortants par IA, protéger les données, passer la main à un humain
  :::

::: assignment note Rassemble les questions
Choisis un type de commerce local (dentiste, salle de sport, restaurant). Écris les 20 questions que ses clients posent probablement le plus. Cette liste est le début du cahier des charges d'un projet de chatbot.
:::
