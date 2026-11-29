---
slug: fbm-restrictions-hazmat-patents
title: "Produits restreints, dangereux et brevetés : vérifie avant de t'attacher"
summary: Vérifie en quelques minutes si une idée est interdite ou soumise à approbation sur Amazon, si elle compte comme marchandise dangereuse pour Amazon ou ton transporteur, ou si elle peut être couverte par un brevet.
outcome: Chaque idée de ta liste courte est marquée libre, soumise à approbation, dangereuse ou à risque de brevet, et seules les idées libres restent.
estCostText: Gratuit
---

::: why
Expédier toi-même ne te dispense pas des règles d'Amazon. Un produit interdit ou soumis à approbation ne peut pas être mis en vente, un produit dangereux peut être bloqué par Amazon **et** refusé par ton transporteur, et un produit breveté peut être retiré après que tu as payé le stock. Dix minutes par idée maintenant t'économisent des mois plus tard.
:::

## Vérification 1 : les limites d'Amazon

| Type                                   | Ce que ça veut dire                                | Exemples                                                                 |
| -------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------ |
| Interdit                               | Personne ne peut le vendre sur Amazon              | Armes à feu, tabac, produits contrefaits                                 |
| Restreint                              | Autorisé seulement sous conditions                 | Certains articles d'épicerie, d'automobile et de santé                   |
| Réglementé                             | Autorisé, mais doit respecter des règles légales   | Produits avec avertissements ou certificats obligatoires                 |
| Catégorie sous approbation (« gated ») | Tu dois d'abord faire une demande et être approuvé | Jouets, compléments alimentaires, épicerie, bijoux, dispositifs médicaux |

Cherche le type de produit avec « Amazon restricted » et ne lis que les pages d'Amazon lui-même. Quand tu auras un compte vendeur, utilise **Add a Product** (Ajouter un produit) dans Seller Central : si « Apply to sell » (Demander à vendre) apparaît, c'est soumis à approbation pour toi. Notre règle pour un premier produit : **s'il faut une approbation, passe ton chemin**.

## Vérification 2 : marchandises dangereuses, deux fois

Amazon considère beaucoup d'articles du quotidien comme des **marchandises dangereuses** (hazmat) : aérosols, parfum, vernis à ongles, huiles essentielles, colles fortes, et tout ce qui contient une **batterie au lithium**. Ces règles s'appliquent aussi aux annonces FBM.

Ton **transporteur** a ses propres règles. USPS les liste dans la **Publication 52** : certains articles ne peuvent pas du tout être expédiés, d'autres seulement par voie terrestre, certains demandent des étiquettes et des emballages spéciaux. UPS et FedEx exigent un contrat pour marchandises dangereuses pour beaucoup d'entre eux.

## Fais-le, étape par étape

::: step 1. Crée le tableau des vérifications
Ajoute un onglet nommé « Vérifications » avec les colonnes : Idée, Limites d'Amazon, Dangereux (Amazon), Dangereux (transporteur), Signes de brevet, Garder. Écris tes 5 meilleures idées dans la colonne A.

**Tu sauras que ça a marché quand** cinq idées seront dans la colonne A, avec des cellules vides à droite.
:::

::: step 2. Vérifie les limites d'Amazon
Pour chaque idée, cherche le type de produit plus « Amazon restricted » et ouvre la page d'Amazon lui-même. Ouvre aussi une page de produit réelle du même type et cherche un message comme « Apply to sell » ou « This product requires approval » (il faut peut-être un compte vendeur ; si tu n'en as pas encore, écris « À vérifier plus tard »). Écris Libre, Approbation requise ou À vérifier plus tard.

**Tu sauras que ça a marché quand** chaque idée aura l'une de ces trois mentions.
:::

::: step 3. Vérifie les marchandises dangereuses deux fois
Regarde pour chaque idée s'il y a des piles, des liquides, des sprays, des aimants ou du parfum. Écris Oui ou Non sous Amazon. Puis ouvre la page USPS Publication 52 des sources et cherche-y le type de produit. Écris Oui ou Non sous transporteur.

**Tu sauras que ça a marché quand** les deux colonnes de marchandises dangereuses seront remplies pour chaque idée.
:::

::: step 4. Fais une première recherche de brevets
Ouvre Google Patents et le Patent Public Search de l'USPTO. Tape deux ou trois mots simples pour le produit et sa principale caractéristique. Ouvre les premiers résultats et regarde les dessins. Regarde aussi si les annonces des concurrents mentionnent « patented » ou « patent pending ».

**Tu sauras que ça a marché quand** tu auras écrit Libre, Alerte ou Pas sûr pour chaque idée, avec une raison en une ligne.
:::

::: step 5. Marque celles que tu gardes
Dans la colonne Garder, écris `=IF(AND(B2<>"Approbation requise",C2="Non",D2="Non",E2<>"Alerte"),"Garder","Écarter")` et recopie-la vers le bas. Si ton tableur utilise la virgule pour les décimales, écris `;` à la place de `,` entre les parties de la formule.

**Tu sauras que ça a marché quand** seules les idées sans problème afficheront Garder, et que tu sauras pourquoi chaque idée Écarter a échoué.
:::

## Si quelque chose ne va pas

- **Tu n'es pas sûr(e) des résultats de brevets.** Marque « Pas sûr » et demande à un professionnel des brevets avant de commander du stock. Ce sont des informations générales, pas un conseil juridique.
- **Chaque idée a un problème de marchandises dangereuses.** Retourne à la liste d'idées et écarte d'abord les piles, les liquides et les sprays.
- **Un concurrent mentionne un brevet.** Prends-le comme un avertissement et cherche un autre produit.

::: callout warning
Les produits avec des **piles, des liquides, des sprays ou des aimants** sont la surprise la plus courante. Pour un premier produit FBM, laisse-les complètement de côté.
:::

## Vérification 3 : les brevets

- Un **brevet d'utilité** protège le fonctionnement d'un objet ; un **brevet de design** protège son apparence. Les deux peuvent couvrir des articles simples du quotidien.
- Les titulaires de brevets d'utilité américains peuvent utiliser le programme **APEX** d'Amazon. Les vendeurs visés ont **3 semaines** pour répondre ; un examen neutre demande un dépôt de **4 000 $** ; si le produit enfreint le brevet, les annonces sont retirées.

Une première vérification gratuite :

1. Cherche « patented » ou un numéro de brevet sur les annonces et les emballages des concurrents.
2. Cherche sur **Google Patents** et sur le **Patent Public Search** de l'USPTO avec des mots simples pour le produit et sa caractéristique clé.
3. Regarde les dessins, pas seulement les mots.
4. Demande à ton futur fournisseur (la phase « Trouve un fournisseur ») si le design est le sien ou s'il est courant.

Un produit vendu par beaucoup de marques avec des designs légèrement différents présente en général moins de risque. Un produit que seules une ou deux marques vendent, toutes avec la même astuce, est un signal d'alerte. Ce sont des informations générales, pas un conseil juridique.

## Marque chaque idée

| Idée | Limites d'Amazon | Dangereux (Amazon ou transporteur) | Signes de brevet | À garder ? |
| ---- | ---------------- | ---------------------------------- | ---------------- | ---------- |
|      |                  |                                    |                  |            |

::: callout mistake
Ne te dis pas « je l'ai modifié de 10 %, donc il est à moi ». Changer la couleur ne fait pas tien un design breveté.
:::

::: check Expédier toi-même te permet-il de vendre plus facilement des produits sous approbation ou dangereux ?

- [ ] Oui, Amazon ne contrôle que le FBA :: Les règles d'Amazon s'appliquent aussi aux annonces FBM.
- [x] Non, les règles d'Amazon s'appliquent toujours, et ton transporteur a les siennes :: Exact. USPS liste ses règles dans la Publication 52.
      :::

::: check Que faut-il écarter d'un premier produit FBM ?

- [x] Piles, liquides, sprays et aimants :: Exact. C'est la surprise la plus courante.
- [ ] Tout ce qui dépasse 5 lb :: Le lourd convient souvent très bien au FBM.
      :::

::: checklist Mes vérifications

- J'ai vérifié les limites d'Amazon pour chaque idée
- J'ai vérifié les marchandises dangereuses de chaque idée auprès d'Amazon et de mon transporteur
- J'ai fait une première vérification gratuite des brevets pour chacune
- Il ne reste que des idées libres dans ma liste courte
  :::

::: assignment note Ma liste courte marquée
Colle ton tableau et dis quelles idées tu as retirées et pourquoi.
:::
