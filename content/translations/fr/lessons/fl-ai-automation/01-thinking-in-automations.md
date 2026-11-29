---
slug: thinking-in-automations
title: "Penser en automatisations : déclencheur, étapes, résultat"
summary: Comment dessiner un processus d'entreprise sur papier, repérer les parties qui valent la peine d'être automatisées et comprendre les API et les webhooks avec des mots simples, avant d'ouvrir le moindre outil.
outcome: Tu sais décrire un vrai processus en déclencheur, étapes et résultat, et marquer les étapes à automatiser.
estCostText: Gratuit
---

::: why
La plupart des projets d'automatisation échouent avant même qu'on ouvre un outil : le processus n'a pas été compris, ou on a automatisé la mauvaise étape. Cartographier d'abord est rapide, et c'est aussi ce que les clients paient : quelqu'un qui comprend assez bien leur activité pour l'améliorer.
:::

## Cartographie d'abord le processus

Demande au client de te montrer la tâche pas à pas pendant que tu notes chaque étape. Exemple (les demandes de grossistes d'une boutique en ligne) :

1. Une demande arrive par le formulaire du site. (**Déclencheur**)
2. Le propriétaire la lit et décide si c'est un vrai acheteur grossiste.
3. Le propriétaire copie le nom, l'entreprise, le pays et la quantité dans un tableur.
4. Le propriétaire envoie par e-mail la liste de prix grossiste.
5. Le propriétaire met un rappel pour relancer dans 5 jours.
6. Résultat : l'acheteur a les prix ; le propriétaire a une trace et un rappel.

## Quelles étapes automatiser

Une étape vaut la peine d'être automatisée quand elle est :

- **Répétée** souvent (plusieurs fois par semaine ou plus)
- **Basée sur des règles** (la même action à chaque fois) ou **du jugement que l'IA sait bien faire avec des contrôles** (trier des messages)
- **Ennuyeuse et source d'erreurs** pour une personne (copier des données)

Garde une personne dans la boucle pour les étapes où une erreur coûte cher ou où la relation compte (gros devis, réclamations).

Dans l'exemple : les étapes 3, 4 et 5 sont des automatisations faciles basées sur des règles ; l'étape 2 peut être une étape d'IA avec validation du propriétaire ; rien ne doit envoyer un devis final sans que le propriétaire l'ait vérifié.

::: image fl-ai-automation-01-d.png
L'exemple de la demande de grossiste : déclencheur, étapes à automatiser, l'étape qu'une personne vérifie, et le résultat.
:::

## Les API et les webhooks en mots simples

- **API :** une porte qu'une application ouvre pour que d'autres applications puissent lire ou envoyer des informations, grâce à une clé. Les outils d'automatisation utilisent ces portes à ta place.
- **Webhook :** une application frappe à la porte de ton automatisation au moment même où quelque chose se passe (« nouvelle commande ! »), au lieu que ton automatisation vérifie toutes les quelques minutes.
- **Polling (interrogation régulière) :** ton automatisation interroge une application toutes les quelques minutes pour voir s'il y a du nouveau. C'est plus simple, mais plus lent.

Tu n'as pas besoin de coder tout ça. Tu dois savoir que ça existe, et que chaque connexion demande une autorisation (un identifiant ou une clé) qu'il faut garder en sécurité.

::: callout tip
Avant de faire un devis, mesure : combien de fois par semaine cela arrive-t-il, et combien de temps cela prend-il à chaque fois ? « Cela te fait gagner 3 heures par semaine » se vend mieux que « je vais créer une automatisation ».
:::

## Fais-le, étape par étape

::: step 1. Cartographie un vrai processus

1. Choisis un processus qu'une entreprise fait souvent, par exemple traiter une demande de grossiste arrivée par un formulaire de site.
2. Écris toutes les étapes dans l'ordre, comme dans l'exemple de la leçon : la demande arrive (déclencheur), le propriétaire la lit, copie les données dans un tableur, envoie la liste de prix par e-mail et met un rappel de relance.
3. Écris le résultat à la fin : « l'acheteur a les prix ; le propriétaire a une trace et un rappel ».

**Tu sauras que ça a marché quand** le processus est écrit en étapes numérotées, du déclencheur au résultat.
:::

::: step 2. Marque les étapes à automatiser

1. Marque les étapes répétées souvent, basées sur des règles, ou ennuyeuses et source d'erreurs, comme copier des données.
2. Marque avec « IA + validation humaine » les étapes de jugement que l'IA peut faire avec des contrôles, comme trier des messages.
3. Marque les étapes qui doivent rester humaines, comme envoyer un devis final.

**Tu sauras que ça a marché quand** chaque étape est marquée : automatiser, IA avec validation, ou humain.
:::

::: step 3. Écris le déclencheur et le résultat

1. Écris le déclencheur en une ligne, par exemple « nouvelle réponse au formulaire ».
2. Écris en une ligne le résultat que veut le propriétaire.
3. Estime le temps gagné par semaine, par exemple 15 demandes x 10 minutes = 2,5 heures.

**Tu sauras que ça a marché quand** le déclencheur, le résultat et le temps gagné sont écrits.
:::

::: step 4. Dessine-le simplement

1. Dessine des cases et des flèches sur papier ou dans un outil gratuit comme Excalidraw.
2. Note dans chaque case l'application utilisée (formulaire, tableur, e-mail).
3. Garde le dessin pour la construction dans la leçon suivante.

**Tu sauras que ça a marché quand** un dessin simple de l'automatisation existe.
:::

## Si quelque chose ne va pas

- **Le processus a trop d'étapes :** automatise d'abord les 2 ou 3 plus répétées.
- **Le propriétaire n'arrive pas à décrire les étapes :** regarde-le faire une fois et note tout.
- **Tout demande du jugement :** commence par copier des données, c'est le gain le plus sûr.
- **Tu n'es pas sûr que ça vaille la peine :** si cela arrive moins d'une fois par semaine, peut-être pas.

::: checklist Avant de continuer

- Je sais cartographier un processus en étapes numérotées
- Je sais quelles étapes valent la peine d'être automatisées
- Je sais ce que sont une API, un webhook et le polling
  :::

::: assignment note Cartographie un processus
Choisis une tâche répétée de ta vie ou d'une entreprise que tu connais (factures, inscriptions, commandes). Cartographie toutes les étapes, marque le déclencheur et le résultat, et entoure les étapes que tu automatiserais. Estime le temps passé par semaine.
:::
