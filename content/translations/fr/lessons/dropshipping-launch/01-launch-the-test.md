---
slug: launch-the-test
title: "Lance le test"
summary: "Une dernière vérification avant le décollage, puis tu actives ta campagne et tu prépares le suivi que tu rempliras chaque jour."
outcome: "Ta campagne est en ligne, ton suivi est prêt et tu connais l'heure de ta première vérification."
estCostText: "Ton budget publicitaire quotidien de la leçon « Budget et règles d'arrêt avant de dépenser » commence à être dépensé"
---

::: why
C'est le moment où ton travail devient des données. Un lancement calme et vérifié, c'est la garantie que tu testes seulement le produit et les vidéos, pas un lien cassé ou un réglage oublié.
:::

## Avant de commencer

- **Toutes les phases précédentes terminées :** page produit, fournisseur et échantillon, boutique, paiements, suivi, publicités approuvées.
- **Ton onglet Plan de test** avec le budget, la limite maximale et les règles d'arrêt.
- **Ton téléphone**, pour vérifier la boutique et mettre une alarme pour la première vérification de demain.
- **Une heure au calme**, pas cinq minutes entre deux réunions.

## Vérification avant décollage (15 minutes)

::: checklist Avant d'activer

- La boutique est publique (mot de passe désactivé) et la page produit s'affiche bien sur mon téléphone
- Le prix, le délai de livraison et l'offre de la page produit correspondent exactement aux publicités
- Le fournisseur a du stock et mon application fournisseur est connectée
- Les paiements sont activés (mode test désactivé)
- Le test de suivi a montré un achat sur ma plateforme publicitaire (la phase « Publicités payantes sur toutes les grandes plateformes »)
- Les publicités sont approuvées
- Le budget quotidien et la limite de dépenses du compte sont définis (voir « Budget et règles d'arrêt avant de dépenser »)
- Mes règles d'arrêt sont écrites à un endroit où je les vois
- J'ai le temps de vérifier les chiffres une fois par jour pendant les 7 prochains jours
- J'ai une carte avec assez d'argent pour les publicités et les commandes fournisseur
  :::

::: callout warning
Si quelque chose ne va pas, répare-le d'abord. Lancer « et réparer demain », c'est gaspiller les dépenses du premier jour, souvent les plus chères.
:::

## Active la campagne

::: step 1. Choisis l'heure de départ
Démarre **le matin, dans le fuseau horaire de ton pays de vente**, pour que le premier jour soit une journée complète. Si tu vends aux États-Unis depuis l'Europe, cela veut dire l'après-midi ou la soirée, à ton heure.

**Tu sauras que ça a marché quand** tu connais l'heure locale exacte à laquelle la campagne va démarrer.
:::

::: step 2. Active la campagne
Dans ton outil publicitaire, active la campagne (ou confirme le démarrage programmé). Vérifie que son statut passe à actif ou « en cours d'examen / en apprentissage ».

**Tu sauras que ça a marché quand** la campagne s'affiche comme active, en cours d'examen ou en apprentissage.
:::

::: step 3. Note le lancement
Écris la date et l'heure, le budget et le nombre de publicités dans ton suivi.

**Tu sauras que ça a marché quand** la date et l'heure de lancement, le budget et le nombre de publicités sont écrits.
:::

## Prépare ton suivi quotidien

::: step 4. Crée le suivi du test

1. Dans ta feuille de bénéfices, ajoute un onglet nommé **Suivi du test**.
2. Sur la ligne 1, écris ces neuf noms de colonnes : Date, Dépenses publicitaires, Clics sur le lien, Ajouts au panier, Achats (outil publicitaire), Commandes (Shopify), Chiffre d'affaires (Shopify), Coût par achat, Notes.
3. Sur la ligne 2, ajoute une ligne de **total** : en B2 écris `=SUM(B4:B40)`, en F2 `=SUM(F4:F40)`, en G2 `=SUM(G4:G40)`, en H2 `=IF(F2=0,"",B2/F2)`. Écris « Total » en A2. Si ta feuille utilise la virgule pour les décimales, écris `;` à la place de `,` entre les parties.
4. À partir de la ligne 4, tu ajoutes une ligne par jour. En H4 écris `=IF(F4=0,"",B4/F4)` et copie-la vers le bas.

**Tu sauras que ça a marché quand** en saisissant une dépense et un nombre de commandes sur la ligne 4, le coût par achat apparaît en H4 et dans la ligne de total.
:::

Les neuf colonnes, pour référence :

| Date | Dépenses publicitaires | Clics sur le lien | Ajouts au panier | Achats (outil publicitaire) | Commandes (Shopify) | Chiffre d'affaires (Shopify) | Coût par achat | Notes |
| ---- | ---------------------- | ----------------- | ---------------- | --------------------------- | ------------------- | ---------------------------- | -------------- | ----- |

Ajoute en haut une ligne de **total** qui additionne les dépenses, les commandes et le chiffre d'affaires, et qui calcule le coût par achat = dépenses totales ÷ total des commandes Shopify.

::: callout tip
Après le lancement, **ferme l'outil publicitaire**. Ne le regarde pas pendant les premières heures. Les premiers chiffres fluctuent beaucoup et te donnent envie de tout changer. Ta première vérification, c'est demain.
:::

::: callout mistake
Ne demande pas à tes amis et à ta famille d'acheter « pour lancer les choses ». Leurs commandes rendent tes chiffres meilleurs qu'ils ne le sont et brouillent la plateforme publicitaire sur qui sont tes acheteurs.
:::

## Si quelque chose se passe mal

- **Les publicités restent « en cours d'examen ».** L'examen peut prendre un jour. Ne les modifie pas pendant qu'elles attendent.
- **La campagne est active mais ne dépense rien.** Vérifie le budget, la date de début et le moyen de paiement. Laisse-lui quelques heures.
- **Elle dépense beaucoup plus que ton budget quotidien.** Mets-la en pause et vérifie les réglages du budget. Les plateformes peuvent dépenser un peu au-dessus du budget quotidien certains jours, pas beaucoup.
- **Tu trouves une erreur après le lancement.** Pause, correction, redémarrage. Une heure perdue coûte moins qu'une journée perdue.

::: assignment note Lancé
Écris ta date et ton heure de lancement, ton budget quotidien, le nombre de publicités et l'heure de ta première vérification. Confirme que chaque ligne de la liste de vérification est cochée.
:::
