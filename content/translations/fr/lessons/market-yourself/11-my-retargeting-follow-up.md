---
slug: my-retargeting-follow-up
title: Reciblage et relances
summary: "Rappelle-toi aux personnes qui ont visité ta page ou entamé une conversation, avec des publicités de reciblage et une séquence de relance simple."
outcome: "Tu as une audience de reciblage et une relance en 3 étapes pour les contacts qui ne réservent pas."
estCostText: Petit budget, par exemple $5 par jour
---

::: why
La plupart des gens ne réservent pas dès la première visite. Ils sont occupés, comparent, ou doivent demander à leur chef. Un rappel discret par des publicités et une courte relance en ramène beaucoup.
:::

## Avant de commencer

- **Ta page d'atterrissage** avec un Meta Pixel installé dessus.
- **Un bandeau de cookies** si tu as des visiteurs de l'UE.
- **Ton outil d'e-mailing.**

## Deux types de relance

| Qui                                                     | Comment                                                      |
| ------------------------------------------------------- | ------------------------------------------------------------ |
| A visité ta page sans réserver                          | Publicités de reciblage : étude de cas, citation d'un client |
| A laissé ses coordonnées ou a eu un appel, sans acheter | 3 e-mails sur 2 semaines                                     |

## La relance par e-mail en 3 étapes

1. **Jour 2 :** « Voici une courte étude de cas proche de ton projet. »
2. **Jour 6 :** « Y a-t-il des questions auxquelles je peux répondre ? »
3. **Jour 14 :** « J'ai de la place à partir du [date]. Je te la garde ? »

## Fais-le étape par étape

::: step 1. Installe le pixel avec le consentement

1. Dans **Events Manager** (Gestionnaire d'événements) de Meta, clique sur **Connect data sources** (Connecter des sources de données), **Web**, nomme le pixel et copie le code ou utilise l'intégration partenaire de ton créateur de site.
2. Vérifie que ton bandeau de cookies bloque le pixel tant que le visiteur n'a pas accepté (obligatoire dans l'UE).
3. Teste avec **Test events** (Événements de test) : visite ton site, accepte les cookies et vérifie que PageView apparaît.

**Tu sais que ça a marché quand** Events Manager affiche PageView pour ta visite de test.
:::

::: step 2. Crée l'audience des visiteurs

1. Dans **Ads Manager**, **Audiences**, clique sur **Create audience** (Créer une audience), **Custom audience** (Audience personnalisée), **Website** (Site web).
2. Choisis « Tous les visiteurs du site web », 30 jours, et nomme-la « Visiteurs du site 30j ».
3. L'audience a besoin d'environ 100 personnes pour fonctionner ; attends si elle est plus petite.

**Tu sais que ça a marché quand** l'audience existe et affiche une taille estimée.
:::

::: step 3. Lance une publicité de preuve

1. Crée une campagne avec l'objectif **Traffic** (Trafic) ou **Leads**, l'audience « Visiteurs du site 30j » et un budget de $3 par jour pendant 7 jours.
2. Publicité : un résultat client (avant et après, ou un court témoignage avec autorisation) et un seul appel à l'action : « Réserve un appel gratuit de 15 minutes ».

**Tu sais que ça a marché quand** la publicité est active et dépense un petit montant par jour.
:::

::: step 4. Rédige les 3 e-mails de relance

1. Jour 2 : un remerciement et un conseil utile sur leur problème.
2. Jour 6 : une courte étude de cas avec un chiffre. Exemple : « Café Luna a obtenu 22 % de commandes en ligne en plus après la nouvelle page de menu. »
3. Jour 14 : une question simple : « As-tu toujours besoin d'aide pour ça ? Réponds oui et je t'envoie deux créneaux pour un appel. »
4. Enregistre-les comme modèles dans ton outil d'e-mailing ou dans Gmail (**Settings** (Paramètres), **Advanced** (Paramètres avancés), **Templates** (Modèles)).

**Tu sais que ça a marché quand** trois modèles sont enregistrés et que chacun fait moins de 120 mots.
:::

::: step 5. Intègre la relance dans ta routine

1. Dans ton suivi de contacts, ajoute les colonnes « E-mail 1 envoyé », « E-mail 2 envoyé », « E-mail 3 envoyé » avec les dates.
2. Chaque matin, filtre les contacts dont le prochain e-mail est à envoyer aujourd'hui et envoie-le.

**Tu sais que ça a marché quand** chaque contact en cours a une date de prochaine relance.
:::

## Si quelque chose ne va pas

- **Le pixel n'affiche aucun événement :** le bandeau de cookies le bloque pour toujours ou le code est sur la mauvaise page. Reteste après avoir accepté les cookies.
- **L'audience est trop petite :** laisse la publicité éteinte ; envoie d'abord plus de trafic avec des publications organiques.
- **Les relances paraissent insistantes :** chaque e-mail doit apporter quelque chose d'utile ; arrête après l'e-mail 3.
- **Publicité refusée :** retire les affirmations sur les traits personnels du lecteur (par exemple « Tu es fauché ? »).

::: checklist Relance

- Pixel et consentement configurés
- Audience de visiteurs créée
- Publicité de preuve en cours
- Modèles d'e-mails enregistrés
  :::

::: assignment note Ma relance
Colle tes 3 e-mails.
:::
