---
slug: ds-weekly-supplier-check
title: "Le point hebdomadaire sur le fournisseur"
summary: "Note ton fournisseur chaque semaine sur la rapidité, la qualité, la communication et le coût, pour voir les problèmes avant tes clients."
outcome: "Tu as une feuille de notation du fournisseur avec des formules qui fonctionnent, remplie une fois, et des règles claires pour savoir quand signaler un problème ou changer."
estCostText: Gratuit
---

::: why
La qualité d'un fournisseur dérive. Le traitement devient plus lent en haute saison, l'emballage devient moins cher, les réponses mettent plus de temps. Tes clients le ressentent d'abord, puis les avis le montrent. Une note hebdomadaire montre la dérive tôt, quand tu peux encore la corriger.
:::

## Avant de commencer

- **Un fichier Google Sheets ou Excel**, le même que ton tableau de suivi.
- **Les commandes de la semaine dernière** : date de commande, date d'expédition et date de livraison. Ton appli de dropshipping ou un export de commandes Shopify (Orders, puis Export) les contient.
- **Ta boîte de support**, pour les plaintes sur la qualité ou les dommages.
- **20 minutes**, une fois par semaine.

## Fais-le, étape par étape

::: step 1. Crée l'onglet de notation
Ajoute un onglet nommé **Note du fournisseur**. Dans la ligne 1, tape ces en-têtes, un par cellule de A à H : Semaine, Commandes, Jours moyens de traitement, Jours moyens de livraison, Plaintes, % de défauts, Heures de réponse, Note.

**Tu sauras que ça a marché quand** les huit en-têtes sont dans les cellules A1 à H1.
:::

::: step 2. Ajoute les formules
Dans la ligne 2, tape la date de début de semaine en A2 et le nombre de commandes en B2. Puis :

- F2, taux de défauts : `=IF(B2=0,"",E2/B2)` et mets F2 au format pourcentage.
- H2, note : `=IF(B2=0,"",IF(AND(C2<=5,F2<=0.03,G2<=24),5,IF(AND(C2<=7,F2<=0.05,G2<=48),4,IF(AND(C2<=10,F2<=0.08),3,IF(F2<=0.12,2,1)))))`

Si ta feuille utilise la virgule pour les décimales, tape `;` à la place de `,` entre les parties de la formule.

Les seuils sont un repère de départ. Ajuste-les aux chiffres de ta propre boutique.

**Tu sauras que ça a marché quand** en tapant B2 = 80, C2 = 4, E2 = 2, G2 = 12, tu obtiens F2 = 2.5 % et H2 = 5.
:::

::: step 3. Remplis la semaine dernière
Compte les commandes de la semaine dans Shopify. Pour les jours de traitement, soustrais la date de commande à la date d'expédition pour chaque commande, puis fais la moyenne. Pour les jours de livraison, fais pareil avec la date de livraison. Compte les plaintes sur la qualité ou les dommages dans ta boîte de support. Pour les heures de réponse, note combien de temps ton dernier message au fournisseur a mis à recevoir une réponse.

**Tu sauras que ça a marché quand** la ligne 2 a un nombre dans chaque cellule et une note en H2.
:::

::: step 4. Agis selon la note
Utilise ce tableau :

| Note   | Action                                                                      |
| ------ | --------------------------------------------------------------------------- |
| 4 à 5  | Continue. Demande un meilleur prix quand le volume est stable               |
| 3      | Envoie une note écrite avec les chiffres et demande une correction          |
| 1 à 2  | Déplace une partie des commandes vers ton fournisseur de secours            |

Écris l'action à côté de la note dans la colonne I.

**Tu sauras que ça a marché quand** chaque semaine avec une note a une action à côté.
:::

::: step 5. Envoie la note si le score est de 3 ou moins
Utilise des mots simples et précis : « La semaine dernière, 6 colis sur 80 ont mis plus de 12 jours. Pouvez-vous vérifier pourquoi ? Nous avons besoin de moins de 10 jours. » Envoie-la par les messages de la plateforme, pas par des applis de discussion, pour avoir des preuves en cas de réclamation.

**Tu sauras que ça a marché quand** le message est envoyé et que la date est dans ta feuille.
:::

::: step 6. Mets-le dans la revue hebdomadaire
Dans ton événement d'agenda « Revue hebdomadaire de la boutique », ajoute la ligne « Remplir la Note du fournisseur ». Fais d'abord la notation, puis le reste.

**Tu sauras que ça a marché quand** la description de l'événement mentionne la notation.
:::

## Si quelque chose ne va pas

- **Aucune commande n'a encore de date de livraison.** Laisse les jours de livraison vides cette semaine et utilise seulement les jours de traitement.
- **Le fournisseur ne répond pas.** Compte quand même les heures depuis ton message. Le silence est un résultat.
- **Ta note est toujours 5.** Relève les seuils. Une note qui ne change jamais ne t'apprend rien.

::: callout tip
Félicite quand c'est bien. Les fournisseurs qui se sentent valorisés offrent un meilleur service en haute saison.
:::

::: checklist Point fournisseur

- Onglet de note du fournisseur créé
- Formules testées avec des chiffres d'exemple
- Semaine dernière remplie
- Règles d'action écrites
- Ajouté à ma revue hebdomadaire
  :::

::: assignment note Ma note du fournisseur
Écris la note de ton fournisseur cette semaine et la chose que tu lui as demandé d'améliorer.
:::
