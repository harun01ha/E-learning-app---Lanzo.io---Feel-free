---
slug: test-before-handover
title: "Teste avant la remise : mobile, vitesse, liens, vie privée"
summary: Un test complet d'un site avant la remise, avec des outils gratuits pour vérifier la vitesse, l'affichage mobile, les liens cassés, l'accessibilité de base et qu'aucune information privée n'est exposée.
outcome: Tu as une liste de tests réutilisable et ton site d'entraînement la réussit.
estCostText: Gratuit
---

::: why
Les sites créés avec l'IA ont souvent l'air parfaits dans le créateur et cassent sur un vrai téléphone ou un vieux navigateur. Les clients trouvent ces bugs devant leurs propres clients. Tester, c'est ce qui fait de toi un ou une pro, et pas quelqu'un qui appuie sur « générer ».
:::

## La liste de tests

### Apparence et fonctionnement

- Chaque page sur un petit téléphone, un grand téléphone, une tablette et un ordinateur portable
- Au moins deux navigateurs (par exemple Chrome et Safari)
- Chaque bouton et chaque lien mène au bon endroit
- Le menu s'ouvre et se ferme sur mobile
- Les formulaires s'envoient et affichent un message de remerciement

### Vitesse

- Passe chaque page principale dans **PageSpeed Insights** (l'outil gratuit de Google sur pagespeed.web.dev). Fais surtout attention au résultat sur mobile.
- Corrige les problèmes habituels : images énormes (compresse-les), trop d'animations, grosses vidéos qui se lancent toutes seules.

### Accessibilité de base (une bonne pratique pour tout le monde)

- Texte lisible : assez grand et bien contrasté avec le fond
- Chaque image a une courte description en texte (texte alternatif)
- Le site peut s'utiliser uniquement au clavier (la touche Tab passe d'un lien ou d'un bouton à l'autre)
- Les boutons disent ce qu'ils font (« Réserver une première visite », pas « Cliquez ici »)

### Vie privée et sécurité

- Aucune clé secrète visible dans le code de la page (ouvre la page, clic droit, « Afficher le code source », cherche « key » et « secret »)
- Les formulaires envoient les données uniquement au client
- Aucune donnée de test, page de test ou information personnelle à toi ne reste visible
- S'il y a une base de données, un inconnu ne peut pas lire des données qu'il ne devrait pas (projets orange/rouges seulement)

### Contenu

- Orthographe et grammaire vérifiées
- Toutes les informations (tarifs, horaires, adresses) approuvées par le client
- Aucun texte provisoire comme « Lorem ipsum »

::: callout tip
Demande aussi à l'IA de t'aider à tester : « Agis comme un testeur strict. Liste 20 choses qui pourraient casser ou perturber un visiteur sur cette page. » Puis vérifie chacune toi-même.
:::

::: callout mistake
Ne tester que sur ton propre ordinateur. La plupart des visiteurs des sites de petites entreprises sont sur téléphone.
:::

## Fais-le, étape par étape

::: step 1. Teste sur mobile

1. Ouvre chaque page sur un téléphone.
2. Vérifie les boutons, les menus et les formulaires.
3. Corrige les problèmes de mise en page.

**Tu sais que ça a marché quand** chaque page fonctionne sur un téléphone.
:::

::: step 2. Teste la vitesse et les liens

1. Passe les pages principales dans PageSpeed Insights (pagespeed.web.dev), en regardant surtout le mobile.
2. Clique sur chaque lien.
3. Corrige les liens cassés et les grosses images.

**Tu sais que ça a marché quand** la vitesse est vérifiée et qu'aucun lien n'est cassé.
:::

::: step 3. Teste l'accessibilité et la vie privée

1. Vérifie la taille du texte, le contraste et le texte alternatif des images.
2. Vérifie les notes de confidentialité et l'absence de secrets dans le code.
3. Vérifie l'orthographe du contenu.

**Tu sais que ça a marché quand** les vérifications d'accessibilité et de vie privée sont réussies.
:::

::: step 4. Demande à l'IA de t'aider à tester

1. Demande : « Agis comme un testeur strict. Liste 20 choses qui pourraient casser. »
2. Vérifie chacune toi-même.
3. Enregistre la liste de tests.

**Tu sais que ça a marché quand** la liste de tests est enregistrée.
:::

## Si quelque chose ne va pas

- **Mauvais score mobile :** compresse les images.
- **Lien cassé :** corrige-le ou supprime-le.
- **Contraste faible :** fonce le texte.
- **Le test par l'IA ne trouve rien :** teste à la main.

::: checklist Le site d'entraînement réussit

- Fonctionne sur quatre tailles d'écran et deux navigateurs
- Vitesse mobile vérifiée et gros problèmes corrigés
- Bases de l'accessibilité faites
- Aucun secret ni donnée de test visible
  :::

::: assignment note Enregistre ta liste
Copie cette liste dans ton propre modèle. Fais-la passer à ton site d'entraînement et note tout ce que tu as corrigé. Tu la referas sur chaque projet client.
:::
