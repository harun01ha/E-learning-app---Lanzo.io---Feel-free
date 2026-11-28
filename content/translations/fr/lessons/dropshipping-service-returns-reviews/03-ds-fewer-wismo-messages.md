---
slug: ds-fewer-wismo-messages
title: Moins de messages « où est ma commande ? »
summary: Réduis le message client le plus courant en clarifiant les attentes avant l'achat et en communiquant bien après.
outcome: Tu mesures tes messages WISMO pour 100 commandes et tu les réduis avec cinq correctifs précis.
estCostText: Gratuit
---

::: why
Les messages « où est ma commande ? » (WISMO, de « where is my order ») te prennent du temps, et chacun vient d'un client inquiet qui peut déclencher une contestation de paiement (rétrofacturation) ou laisser un mauvais avis. Ils viennent surtout d'attentes pas claires, pas d'une livraison lente. Clarifier les attentes coûte moins cher qu'expédier plus vite.
:::

## Avant de commencer

- **Ton centre d'aide avec l'étiquette `where-is-my-order`** (leçon précédente).
- **Ton nombre de commandes** des deux dernières semaines, depuis Shopify (Commandes, avec le filtre de date).
- **Ta page de suivi** et ton délai de livraison de la phase des opérations quotidiennes.

## Mesure-le

**Taux WISMO = messages WISMO ÷ commandes × 100.** Par exemple, 12 messages pour 150 commandes font 8 pour 100 commandes.

## Cinq correctifs

| Correctif                                             | Où                                                                                      |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1. Une fourchette de livraison honnête                | Page produit, panier, paiement, e-mail de confirmation                                  |
| 2. « Ce qui se passe ensuite » dans la confirmation   | Jours de préparation, quand le suivi arrive, combien de temps il met à se mettre à jour |
| 3. Page de suivi à ton image                          | Lien dans chaque e-mail d'expédition                                                    |
| 4. Message de retard envoyé avant qu'on te le demande | Envoyé quand un colis n'avance plus                                                     |
| 5. FAQ sur la page de contact                         | Au-dessus du formulaire de contact, avec le lien vers la page de suivi                  |

## Fais-le, étape par étape

::: step 1. Mesure ton taux dans une feuille
Dans ta feuille de suivi, ajoute un onglet « WISMO ». En-têtes : Semaine, Commandes, Messages WISMO, Taux. Dans D2, tape `=IF(B2=0,"",C2/B2*100)`. Si ta feuille utilise la virgule pour les décimales, tape `;` à la place de `,` entre les parties de la formule. Remplis les deux dernières semaines avec le nombre d'étiquettes de ton centre d'aide et avec Shopify.

**Tu sais que ça a marché quand** D2 affiche un nombre. Pour 150 commandes et 12 messages, il doit afficher 8.
:::

::: step 2. Corrige la fourchette de livraison partout
Ouvre ta page produit, l'avis du panier et le texte du paiement. Utilise la même fourchette, par exemple « 7 à 12 jours ouvrés ». Dans Shopify, ouvre **Settings** (Paramètres), puis **Notifications**, et ouvre la confirmation de commande. Vérifie qu'elle affiche la même fourchette.

**Tu sais que ça a marché quand** tu vois la même fourchette sur quatre écrans.
:::

::: step 3. Ajoute la ligne « ce qui se passe ensuite »
Dans l'e-mail de confirmation de commande, ajoute : « Ta commande est en préparation. Tu recevras un lien de suivi sous JOURS jours. Le suivi peut mettre 2 à 3 jours à afficher la première mise à jour, c'est normal. » Utilise l'aperçu (Preview) pour te l'envoyer.

**Tu sais que ça a marché quand** l'e-mail de test contient cette ligne.
:::

::: step 4. Vérifie le lien de suivi et le message de retard
Ouvre l'e-mail d'expédition de test de la phase précédente. Vérifie que le lien vers la page de suivi fonctionne. Vérifie que le message « toujours en route » est enregistré et décide qui l'envoie, et quand (par exemple quand un colis n'a pas de nouveau scan depuis 5 jours).

**Tu sais que ça a marché quand** le lien fonctionne et que le message de retard a un responsable et un déclencheur.
:::

::: step 5. Mets la FAQ au-dessus du formulaire
Sur ta page Contact, ajoute trois questions : « Où est ma commande ? », « Combien de temps dure la livraison ? », « Comment faire un retour ? », chacune avec une courte réponse et un lien.

**Tu sais que ça a marché quand** la page en ligne affiche la FAQ au-dessus du formulaire de contact.
:::

::: step 6. Mesure à nouveau dans deux semaines
Programme un rappel. Remplis les deux semaines suivantes dans ton onglet WISMO et compare le taux.

**Tu sais que ça a marché quand** tu as deux taux côte à côte et une phrase sur ce qui a changé.
:::

## Si quelque chose ne va pas

- **Le taux n'a pas baissé.** Vérifie si tes clients voient vraiment ta fourchette. Ouvre ta boutique sur ton téléphone et parcours-la de la page produit jusqu'à l'e-mail de confirmation.
- **Les messages portent sur un suivi qui ne se met pas à jour.** C'est un problème de fournisseur ou de transporteur ; vois « Problèmes de livraison ».
- **Très peu de commandes.** Un seul message peut faire bouger le taux. Juge après au moins 50 commandes.

::: callout mistake
Afficher un délai de livraison optimiste pour décrocher la vente. Tu gagnes la commande et tu perds le client, et tu peux enfreindre la Mail Order Rule de la FTC (la règle américaine sur la vente par correspondance) si tu ne peux pas expédier à temps.
:::

::: checklist Moins de WISMO

- Taux WISMO mesuré dans ma feuille
- Même fourchette de livraison sur toutes les pages et tous les e-mails
- Ligne « ce qui se passe ensuite » ajoutée
- FAQ au-dessus de mon formulaire de contact
- Mesuré à nouveau après deux semaines
  :::

::: assignment note Mon taux WISMO
Écris ton taux WISMO avant et après les correctifs.
:::
