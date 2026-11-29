---
slug: mk-tracking-attribution
title: "Un suivi et une attribution fiables"
summary: "Comprends pourquoi les plateformes affichent des chiffres différents, et juge ton marketing avec une seule source de vérité et des résultats combinés."
outcome: "Tu as une feuille hebdomadaire qui compare les ventes déclarées par les plateformes aux ventes réelles, et tu suis le coût combiné par commande."
estCostText: "Gratuit avec une feuille de calcul ; les applis de suivi sont facultatives"
---

::: why
Additionne les ventes déclarées par Meta, TikTok et Google, et tu obtiens souvent plus que ce que ta boutique a vraiment vendu. Chaque plateforme compte les ventes auxquelles elle a contribué, selon ses propres règles. Si tu fais confiance à chaque tableau de bord isolément, tu vas trop dépenser. Une simple vérification hebdomadaire avec tes ventes réelles te garde honnête.
:::

## Pourquoi les chiffres ne concordent pas

- **Fenêtres d'attribution :** une plateforme peut compter une vente jusqu'à plusieurs jours après un clic ou une vue.
- **Double comptage :** un acheteur qui a vu un TikTok et cliqué sur une pub Google est revendiqué par les deux.
- **Données manquantes :** les paramètres de confidentialité et le consentement cachent certaines ventes aux pixels.

## Mets en place un bon suivi

- Pixel **et** événements côté serveur (Meta Conversions API, TikTok Events API, conversions améliorées de Google) là où ta boutique les gère.
- **Balises UTM** sur chaque lien que tu contrôles (liens de bio, e-mails, liens de créateurs) pour que les statistiques de ta boutique montrent la source.
- **Enquête après achat :** une question après le paiement, « Où as-tu entendu parler de nous pour la première fois ? ». Peu coûteux et étonnamment utile.
- **Vendeurs Amazon :** utilise des liens Amazon Attribution pour le trafic extérieur.

## Ta source de vérité

Les **vraies commandes et le vrai chiffre d'affaires** de ta boutique ou de ta place de marché sont la vérité. Les plateformes, ce sont des opinions.

## La feuille hebdomadaire combinée

| Semaine | Commandes réelles | Chiffre d'affaires réel | Dépenses pub totales | Coût combiné par commande | MER (chiffre d'affaires ÷ dépenses pub) | Meta dit | TikTok dit | Google dit |
| ------- | ----------------- | ----------------------- | -------------------- | ------------------------- | --------------------------------------- | -------- | ---------- | ---------- |

- **Coût combiné par commande** = toutes les dépenses pub ÷ toutes les commandes réelles.
- **MER** (ratio d'efficacité marketing) = tout le chiffre d'affaires ÷ toutes les dépenses pub.
- Compare le MER avec ton MER à l'équilibre tiré de ta feuille de profit. Ça te dit si le marketing dans son ensemble rapporte de l'argent.

## Avant de commencer

- **L'administration de ta boutique** et tes comptes publicitaires ouverts.
- **Une feuille de calcul** nommée « Combiné hebdomadaire ».
- **Les commandes réelles et les dépenses pub de la semaine dernière.**

## Fais-le étape par étape

::: step 1. Vérifie les événements côté serveur
Dans Shopify, ouvre **Settings** (Paramètres), **Apps and sales channels** (Applications et canaux de vente), puis ton canal Facebook et Instagram, et vérifie que le partage de données est réglé sur **Maximum** (Maximum) (cela utilise la Conversions API). Pour TikTok, ouvre le canal TikTok et vérifie Events API. Pour Google, vérifie les conversions améliorées dans Google Ads, sous **Goals** (Objectifs).

**Tu sais que ça a marché quand** la vue des événements de chaque plateforme montre des événements serveur à côté des événements du navigateur.
:::

::: step 2. Ajoute des balises UTM
Construis des liens avec utm_source, utm_medium et utm_campaign, par exemple `?utm_source=tiktok&utm_medium=bio&utm_campaign=nov`. Utilise-les dans les liens de bio, les e-mails et les liens de créateurs. Des générateurs gratuits comme Campaign URL Builder de Google le font.

**Tu sais que ça a marché quand** un clic test apparaît dans les statistiques de ta boutique sous le nom de la source.
:::

::: step 3. Ajoute une enquête après achat
Dans Shopify, ajoute une appli d'enquête ou utilise l'option d'enquête intégrée au paiement. Pose une seule question : « Où as-tu entendu parler de nous pour la première fois ? » avec les options TikTok, Instagram, YouTube, Google, Un ami, Autre.

**Tu sais que ça a marché quand** une commande test affiche l'enquête après le paiement.
:::

::: step 4. Construis la feuille hebdomadaire combinée
Crée les colonnes du tableau. Dans Coût combiné par commande, écris `=D2/B2` (dépenses pub divisées par les commandes réelles) et dans MER, écris `=C2/D2`. Si ta feuille utilise la virgule pour les décimales, tape `;` à la place de `,` entre les parties d'une formule. Pour 40 commandes, 2400 de chiffre d'affaires et 800 de dépenses, elles affichent 20 et 3.

**Tu sais que ça a marché quand** l'exemple donne un coût combiné par commande de 20 et un MER de 3.
:::

::: step 5. Compare avec l'équilibre
Ajoute dans une cellule ton MER à l'équilibre tiré de la feuille de profit, et une formule `=IF(F2>=G2,"Rentable","Perd")`.

**Tu sais que ça a marché quand** la feuille te dit chaque semaine si le marketing dans son ensemble rapporte de l'argent.
:::

## Si quelque chose ne va pas

- **Les plateformes additionnent plus que les ventes réelles :** c'est normal. Fais confiance à la boutique.
- **Les réponses de l'enquête disent souvent « Autre » :** ajoute les options que les gens écrivent.
- **Pas d'événements serveur :** reconnecte le canal et vérifie les paramètres de la bannière de consentement.

::: callout mistake
Couper une plateforme publicitaire parce que son propre tableau de bord a l'air mauvais, puis voir tes ventes totales baisser la semaine suivante. Change un canal à la fois et surveille les chiffres combinés.
:::

::: checklist Suivi

- Événements côté serveur activés
- Balises UTM sur mes liens
- Enquête après achat en ligne
- Feuille hebdomadaire combinée commencée
  :::

::: assignment note Mes chiffres combinés
Écris les commandes réelles de la semaine dernière, les dépenses pub totales, le coût combiné par commande et le MER.
:::
