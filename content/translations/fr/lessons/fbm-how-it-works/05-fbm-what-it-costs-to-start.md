---
slug: fbm-what-it-costs-to-start
title: "Ce que coûte le démarrage : un premier budget FBM et ta règle d'arrêt"
summary: Construis un budget de départ pour le FBM, des échantillons aux fournitures d'expédition et aux pubs de lancement, ajoute une marge de sécurité et fixe la règle d'arrêt qui protège ton argent.
outcome: Tu as un budget de départ FBM écrit, une marge de sécurité et un maximum que tu ne dépasseras pas, comparés à l'argent que tu peux te permettre de perdre.
estCostText: Gratuit (Google Sheets ou Excel)
---

::: why
La plupart des gens qui n'ont plus d'argent n'ont pas trop dépensé en stock. Ils ont oublié les petits coûts autour, ou ils ont continué à dépenser alors qu'un test ne marchait clairement pas. Un budget écrit avec un plafond ferme évite les deux.
:::

## Le budget d'exemple

Le même produit d'exemple que dans la leçon précédente, avec une première commande de 400 unités. **Tous les prix de produit, de transport, de services et de fournitures sont des exemples** ; les prix d'Amazon, de l'USPTO et de GS1 sont de vrais prix de 2026.

| Poste                                         | Coût d'exemple     | Remarques                                                                                                                       |
| --------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Échantillons de 3 fournisseurs                | $150               | Environ $50 chacun avec envoi express                                                                                           |
| Première commande : 400 unités × $2.80        | $1,120             | Beaucoup d'usines acceptent 300 à 500 unités pour une première commande                                                         |
| Transport et droits de douane jusque chez toi | $560               | Dépend de la taille, de l'avion ou du bateau et des droits de douane (phase « Fais entrer ton stock et organise l'expédition ») |
| Inspection qualité                            | $300               | Un contrôle à l'usine avant de payer le solde                                                                                   |
| Code-barres (un GTIN GS1 US)                  | $30                | Une seule fois, sans renouvellement                                                                                             |
| Photos du produit                             | $200               | Ou moins si tu apprends à les faire toi-même                                                                                    |
| Conception de l'emballage et de l'étiquette   | $100               | Peut être $0 avec des outils gratuits                                                                                           |
| Dépôt de marque (USPTO, une classe)           | $350               | Nécessaire pour Brand Registry                                                                                                  |
| Abonnement Professional, 3 mois               | $120               | $39.99 par mois                                                                                                                 |
| Fournitures d'expédition pour 100 commandes   | $60                | Pochettes, ruban adhésif, papier d'étiquette                                                                                    |
| Étagères et pèse-colis                        | $100               | Saute ce que tu as déjà                                                                                                         |
| Pubs de lancement                             | $750               | Un peu plus qu'avec le FBA, car il n'y a pas de badge Prime                                                                     |
| **Sous-total**                                | **$3,840**         |                                                                                                                                 |
| Marge de sécurité, 10 %                       | $384               | Pour les surprises : un deuxième échantillon, une hausse de prix, un colis abîmé                                                |
| **Total**                                     | **environ $4,225** |                                                                                                                                 |

Les étiquettes d'expédition ne sont pas dans le budget, car chacune est payée avec la vente qu'elle expédie. Garde quand même sur ton compte de quoi payer au moins un mois d'étiquettes.

## Fais-le étape par étape

::: step 1. Copie le tableau
Ouvre ta feuille et ajoute un onglet nommé « Budget de départ ». En A1 à C1, tape : Poste, Coût d'exemple, Mon coût. Copie les 12 noms de postes du tableau en A2 à A13 et les coûts d'exemple en B2 à B13 (des nombres seulement, sans signe dollar).

**Tu sauras que c'est réussi quand** 12 lignes sont remplies et que la colonne B contient des nombres.
:::

::: step 2. Ajoute les totaux avec des formules
En A14, tape « Sous-total » et en B14 `=SUM(B2:B13)`. En A15, tape « Marge de sécurité 10 % » et en B15 `=ROUND(B14*0.1,0)`. En A16, tape « Total » et en B16 `=B14+B15`. Fais la même chose en colonne C pour tes propres chiffres.

Si ton tableur utilise la virgule pour les décimales, tape `;` au lieu de `,` entre les parties de la formule.

**Tu sauras que c'est réussi quand** B14 affiche 3,840, B15 affiche 384 et B16 affiche 4,224 (la leçon arrondit à environ $4,225).
:::

::: step 3. Mets tes propres prix
Dans les prochaines leçons, remplace les prix d'exemple de la colonne C par de vrais devis. Pour l'instant, tape une première estimation pour chaque ligne, et écris « estimation » ou « devis » dans la colonne D pour voir ce qui reste une estimation. Tape 0 pour ce que tu possèdes déjà.

**Tu sauras que c'est réussi quand** chaque ligne de la colonne C a un nombre et que la colonne D indique « estimation » ou « devis ».
:::

::: step 4. Écris ta limite et compare
En A18, tape « Argent que je peux me permettre de perdre » et mets ton nombre en B18. En A19, tape « Suffisant ? » et en B19 `=IF(C16<=B18,"Oui","Non")`.

**Tu sauras que c'est réussi quand** B19 affiche Oui ou Non. S'il affiche Non, change le produit, le nombre d'unités ou ton plan avant de dépenser.
:::

::: step 5. Écris la règle d'arrêt
Sous le tableau, écris deux lignes : « Maximum : » et le nombre de C16, puis « Point de contrôle : quand mes pubs de lancement seront dépensées ». Enregistre la feuille.

**Tu sauras que c'est réussi quand** les deux lignes sont écrites dans l'onglet et que tu pourrais les montrer à un ami.
:::

## Si quelque chose ne va pas

- **Le total est très au-dessus de ce que tu peux te permettre.** Réduis les unités au minimum de l'usine, choisis un produit moins cher ou économise plus longtemps. N'utilise pas de crédit pour combler l'écart.
- **Tu ne peux pas encore chiffrer une ligne.** Laisse le nombre d'exemple et marque-le « estimation ». Une estimation dans la feuille vaut mieux qu'une case vide.
- **SUM affiche 0.** Tes nombres sont peut-être enregistrés comme du texte. Retape-les sans symboles.

::: callout tip
Par rapport au FBA, tu évites les coûts de réception, de préparation et de stockage d'Amazon, mais tu paies des fournitures et probablement plus de pubs. Pour un petit produit léger, les budgets de départ se retrouvent proches. La vraie différence est dans le profit par unité, que tu as calculé dans la leçon précédente.
:::

## Crédits

Les New Seller Incentives (avantages pour nouveaux vendeurs) d'Amazon proposent des crédits limités dans le temps, comme des crédits de pub et un crédit Vine une fois que tu es dans Brand Registry. Certains sont liés au FBA, donc vérifie lesquels valent pour une offre expédiée par le vendeur avant d'y compter. Considère-les comme un bonus, jamais comme une partie du budget.

## Construis ton propre budget

1. Copie le tableau dans un onglet appelé « Budget de départ ».
2. Remplace chaque prix d'exemple par le tien au fur et à mesure que tu obtiens des devis, dans les phases de « Trouve un fournisseur » à « Fais entrer ton stock et organise l'expédition ».
3. Garde la marge de sécurité de 10 %. Toujours.
4. Écris sous le total l'argent que tu peux te permettre de perdre : une somme qui ne toucherait ni ton loyer, ni tes factures, ni tes économies si elle disparaissait.

::: callout warning
Si ton total est **supérieur** à l'argent que tu peux te permettre de perdre, ne commence pas encore. Commande moins d'unités (sans descendre sous ce que l'usine accepte), choisis un produit moins cher ou économise plus longtemps. Ne comble pas l'écart avec du crédit.
:::

## Ta règle d'arrêt

Avant de dépenser quoi que ce soit, écris deux nombres :

- **Ton maximum.** Le plus que tu dépenseras pour ce premier produit, réparations et réassorts compris. Notre repère : ton budget total plus la marge de sécurité, pas un dollar de plus.
- **Ton point de contrôle.** Quand tes pubs de lancement sont dépensées (phase « Lance ton produit »), tu décides : garder, changer ou arrêter. Pas plus de stock ni de pubs avant cela.

::: callout mistake
Ne commande pas 2,000 unités pour obtenir un prix unitaire plus bas. Avec le FBM, elles seront toutes chez toi. Commande peu, prouve que ça se vend, puis commande plus.
:::

::: check Quels coûts un budget FBM ajoute-t-il que le FBA n'a pas ?

- [ ] Une marque et un code-barres :: Les deux parcours en ont besoin.
- [x] Des fournitures d'expédition, des étagères et un pèse-colis :: Exact. Et un peu plus pour les pubs de lancement sans Prime.
      :::

::: check Ton test ne marche clairement pas. Que fait le plafond ferme du budget ?

- [ ] Rien, tu continues jusqu'à ce que ça marche :: C'est comme ça que les gens se retrouvent sans argent.
- [x] Il te dit quand arrêter de dépenser :: Exact. Un budget écrit avec un plafond ferme te protège.
      :::

::: checklist Mon budget de départ

- Mon onglet « Budget de départ » a toutes les lignes, y compris la marge de sécurité de 10 %
- J'ai écrit l'argent que je peux me permettre de perdre sous le total
- Mon total est inférieur à cet argent, ou j'ai décidé de ne pas commencer tout de suite
- J'ai écrit mon maximum et mon point de contrôle
  :::

::: assignment note Mon budget et ma règle d'arrêt
Écris le total de ton budget, l'argent que tu peux te permettre de perdre, ton maximum et ton point de contrôle. Puis écris ta décision : c'est parti, ou pas encore.
:::
