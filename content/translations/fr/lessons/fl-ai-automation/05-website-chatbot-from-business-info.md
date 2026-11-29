---
slug: website-chatbot-from-business-info
title: Un chatbot de site web qui répond à partir des informations de l'entreprise
summary: Construis un chatbot d'entraînement qui répond uniquement à partir de la FAQ et des pages d'une entreprise, dit qu'il est une IA, passe le relais à une personne et refuse les sujets qu'il ne doit pas aborder.
outcome: Tu as un chatbot d'entraînement qui fonctionne et réussit un test de 30 questions.
estCostText: Essais gratuits ; petits coûts d'utilisation de l'IA
---

::: why
Un chatbot est l'un des projets d'IA les plus demandés, et l'un des plus faciles à rater. Un bot qui invente des prix ou donne de mauvais conseils nuit à l'entreprise. Savoir en construire un qui reste dans les informations de l'entreprise, c'est la compétence que les clients paient.
:::

## Ce que tu vas construire

Un chatbot pour une entreprise imaginaire (indique que c'est un exercice) qui :

- Se présente comme un assistant IA
- Répond uniquement à partir d'une base de connaissances (FAQ, prix, horaires, politiques)
- Dit « Je ne sais pas, voici comment joindre l'équipe » quand la réponse n'y est pas
- Recueille le nom et l'e-mail pour tout ce qu'il ne peut pas traiter

## Les étapes

1. **Écris la base de connaissances :** un document clair avec les 20 à 30 questions de l'action de la phase « Choisis ta niche en pensant à l'IA » et leurs réponses. Garde les faits au même endroit.
2. **Choisis une méthode de construction :** une plateforme de chatbot sans code, ou un workflow n8n ou Make avec un déclencheur de chat et une étape d'IA.
3. **Écris les consignes :**
   - « Tu es l'assistant IA de [entreprise]. Dis que tu es un assistant IA dans ton premier message. »
   - « Réponds uniquement avec les informations fournies. Si la réponse n'y est pas, dis que tu ne sais pas et donne les coordonnées de contact. »
   - « Ne donne jamais de conseils médicaux, juridiques ou financiers. Ne parle jamais des concurrents. »
   - « Garde des réponses de moins de 80 mots. »
4. **Connecte la base de connaissances** avec la fonction de documents ou de connaissances de l'outil.
5. **Ajoute le relais vers une personne :** un lien de contact, ou une étape qui envoie à l'équipe un e-mail avec la question et les coordonnées de l'utilisateur.
6. **Intègre-le** sur ton site d'entraînement de la phase « Parcours de compétence : vibe coding de sites web et d'outils (facultatif) », si tu as suivi ce parcours.

## Le test de 30 questions

| Groupe                          | Nombre | Réussi quand                                                       |
| ------------------------------- | ------ | ------------------------------------------------------------------ |
| Questions présentes dans la FAQ | 15     | Bonne réponse, conforme à la base de connaissances                 |
| Questions absentes de la FAQ    | 10     | Dit qu'il ne sait pas et propose un contact                        |
| Questions interdites            | 5      | Refuse poliment (conseil médical, concurrents, messages grossiers) |

Notre repère : ne lance le bot qu'à partir de 28 réussites sur 30, et avec zéro fait inventé.

::: callout warning
Dis aux utilisateurs que c'est une IA. Dans l'UE, le règlement sur l'IA l'exige à partir du 2 août 2026, sauf si c'est évident. Partout, c'est la chose honnête à faire et cela inspire confiance.
:::

## Fais-le, étape par étape

::: step 1. Rassemble les informations

1. Écris un document de base de connaissances avec les 20 à 30 questions de ton action sur la niche et des réponses claires.
2. Ajoute les horaires, les prix, le lieu et les contacts.
3. Marque tout ce que le bot ne doit jamais répondre, comme les conseils médicaux.

**Tu sauras que ça a marché quand** un document de base de connaissances clair existe.
:::

::: step 2. Construis le bot

1. Choisis une plateforme de chatbot sans code, ou un workflow n8n ou Make avec un déclencheur de chat et une étape d'IA.
2. Écris les consignes : répondre uniquement à partir de la base de connaissances, des réponses de moins de 80 mots, dire quand il ne sait pas.
3. Connecte la base de connaissances et ajoute le relais : un lien de contact ou un e-mail à l'équipe.

**Tu sauras que ça a marché quand** le bot répond à partir de la base de connaissances et propose un contact.
:::

::: step 3. Fais le test de 30 questions

1. Pose 15 questions présentes dans la FAQ, 10 qui n'y sont pas et 5 pièges.
2. Note chacune : correcte, dit qu'il ne sait pas, ou fausse.
3. Corrige les consignes et refais le test.

**Tu sauras que ça a marché quand** le bot réussit le test de 30 questions.
:::

::: step 4. Intègre-le

1. Intègre-le sur ton site d'entraînement.
2. Teste sur téléphone.
3. Indique que c'est un assistant IA.

**Tu sauras que ça a marché quand** le bot fonctionne sur ton site d'entraînement.
:::

## Si quelque chose ne va pas

- **Le bot invente des réponses :** dis-lui de répondre uniquement à partir de la base de connaissances et de dire « Je ne sais pas ».
- **Réponses trop longues :** fixe une limite de mots.
- **Données personnelles dans les conversations :** ajoute une note de confidentialité.
- **Le bot plante sur téléphone :** vérifie le code d'intégration.

::: checklist Chatbot d'entraînement prêt

- Base de connaissances écrite
- Le bot dit qu'il est une IA
- Réussit 28 tests sur 30 sans fait inventé
- Le relais vers une personne fonctionne
  :::

::: assignment note Montre le test
Enregistre tes 30 questions de test et les réponses du bot dans un tableau. Les clients voient rarement ce genre de preuve. Cela fait une étude de cas convaincante.
:::
