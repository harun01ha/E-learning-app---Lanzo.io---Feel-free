---
slug: meta-account-pixel-tracking
title: "Meta : compte professionnel, pixel et suivi"
summary: "Configure tes outils professionnels Meta, connecte ta boutique avec l'application Shopify officielle de Meta et prouve que les achats sont bien suivis."
outcome: "Ton portefeuille professionnel Meta, ton compte publicitaire et ton pixel sont configurés, et un test montre que les vues de page, les ajouts au panier et les achats sont suivis."
estCostText: "Gratuit (tu ne paies que les publicités)"
---

::: why
Les publicités ne s'améliorent que si la plateforme sait **qui a acheté**. Le pixel et sa connexion serveur disent à Meta quand un visiteur ajoute au panier et achète, pour qu'elle puisse trouver plus de gens comme lui, et pour que tes rapports montrent le vrai coût par achat. Sans suivi qui fonctionne, les chiffres de ton test ne sont que des suppositions.
:::

## Avant de commencer

- **Ton e-mail de marque**, ta connexion Facebook avec la **connexion en deux étapes** activée et une **carte bancaire** pour le compte publicitaire (rien n'est débité tant que les publicités ne tournent pas).
- **Tes éléments :** logo, nom de marque, lien de la boutique et ton compte professionnel Instagram.
- **Un ordinateur.** Ces écrans sont beaucoup plus faciles sur ordinateur.
- **Les paiements et les politiques de ta boutique** de la phase « Construis la boutique » : Meta examine la boutique, et la politique de confidentialité doit dire que tu partages des données avec Meta.
- **Environ 45 minutes.** Certaines validations prennent plus de temps ; tu peux terminer d'autres leçons en attendant.

## Les éléments

| Élément                        | Ce que c'est                                                                                                                       |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Page Facebook**              | La page de ta marque. Les publicités tournent en son nom                                                                           |
| **Compte Instagram**           | Le compte professionnel de ta marque de la leçon « Réutiliser sur Instagram Reels et YouTube Shorts », relié à la Page             |
| **Portefeuille professionnel** | Le conteneur de Meta pour ta Page, ton compte publicitaire, ton pixel et tes collaborateurs (anciennement appelé Business Manager) |
| **Compte publicitaire**        | Là où vivent les campagnes et où ta carte est débitée                                                                              |
| **Pixel (jeu de données)**     | Suit ce que font les visiteurs sur ta boutique                                                                                     |
| **Conversions API**            | Envoie les mêmes événements depuis les serveurs de Shopify, pour que les bloqueurs de publicités ne puissent pas les masquer       |

## Mets-le en place

::: step 1. Crée la Page et le portefeuille professionnel [screenshot 7-4-a.png]
Crée une Page Facebook avec le nom de ta marque, ton logo et le lien de ta boutique. Puis crée un portefeuille professionnel dans Meta Business Suite et ajoute la Page et ton compte Instagram.

**Tu sauras que ça a marché quand** ton portefeuille professionnel liste ta Page et ton compte Instagram.
:::

::: step 2. Crée le compte publicitaire
Dans les paramètres du portefeuille professionnel, crée un compte publicitaire. Utilise la **devise de ta boutique** et **ton fuseau horaire**. Ajoute un moyen de paiement. Active la connexion en deux étapes sur ton compte Facebook.

**Tu sauras que ça a marché quand** le compte publicitaire apparaît dans ton portefeuille professionnel avec la devise de ta boutique et ton fuseau horaire. Vérifie les deux avant d'enregistrer.
:::

::: step 3. Installe l'application Meta dans Shopify [screenshot 7-4-b.png]
Dans Shopify, ajoute le canal de vente **Facebook & Instagram** (l'application officielle de Meta). Connecte ton compte Facebook, ton portefeuille professionnel, ta Page, ton compte Instagram et ton compte publicitaire. Laisse-la créer ou connecter un pixel.

**Tu sauras que ça a marché quand** l'application affiche ta Page, ton compte Instagram, ton compte publicitaire et un pixel (jeu de données) comme connectés.
:::

::: step 4. Choisis le niveau de partage des données
Dans Shopify : **Sales channels → Facebook & Instagram → Settings → Data sharing settings** (Canaux de vente → Facebook & Instagram → Paramètres → Paramètres de partage des données). Active le partage des données et choisis un niveau. **Enhanced** (Amélioré) ou **Maximum** ajoutent la Conversions API, qui envoie les achats de serveur à serveur, si bien que les bloqueurs de publicités des navigateurs ne peuvent pas les bloquer. Assure-toi que ta politique de confidentialité dit que tu partages des données avec Meta (voir « Pages de politiques »).

**Tu sauras que ça a marché quand** le partage des données apparaît activé, avec le niveau que tu as choisi.
:::

::: step 5. Vérifie ton domaine
Dans les paramètres du portefeuille professionnel, sous la sécurité de la marque, vérifie le domaine de ta boutique. L'application de Shopify peut t'aider. Cela prouve à Meta que la boutique est à toi.

**Tu sauras que ça a marché quand** le domaine apparaît comme vérifié dans les paramètres de ton portefeuille professionnel.
:::

## Prouve que le suivi fonctionne

::: step 6. Teste avec une vraie visite
Ouvre **Events Manager** (Gestionnaire d'événements) dans Meta et choisis ton pixel. Utilise **Test events** (Événements de test) : ouvre ta boutique depuis le lien qu'il te donne, regarde le produit, ajoute au panier, commence le paiement et passe une commande test (voir « Paiements, réglages de taxes et commande test »). Chaque événement doit apparaître en quelques minutes.

Tu peux aussi vérifier depuis le navigateur : installe l'extension **Pixel Helper** de Meta, ouvre ta page produit, ajoute au panier et regarde quels événements elle signale. Elle montre aussi si le pixel se charge deux fois.

**Tu sauras que ça a marché quand** les cinq événements du tableau ci-dessous apparaissent dans Test events.
:::

| Événement        | Quand il se déclenche           | Faut-il le voir ?          |
| ---------------- | ------------------------------- | -------------------------- |
| PageView         | N'importe quelle page se charge | Oui                        |
| ViewContent      | La page produit se charge       | Oui                        |
| AddToCart        | On clique sur ajouter au panier | Oui                        |
| InitiateCheckout | Le paiement s'ouvre             | Oui                        |
| Purchase         | La commande est terminée        | **Oui, le plus important** |

::: callout warning
N'installe pas un deuxième pixel Meta à la main ou avec une autre application « par sécurité ». Deux pixels qui comptent le même achat faussent tes chiffres. Utilise uniquement l'application officielle de Meta.
:::

::: callout mistake
Dans l'UE et au Royaume-Uni, le bandeau de cookies (voir « Confidentialité, cookies et liste de lancement ») fait que certains visiteurs ne sont pas suivis tant qu'ils n'ont pas accepté. Pendant ton test, accepte les cookies quand tu vérifies les événements, sinon tu croiras que le suivi est cassé.
:::

## Si quelque chose se passe mal

- **Aucun événement n'apparaît dans Test events.** Désactive les bloqueurs de publicités pour ta boutique, accepte les cookies dans ton navigateur et attends quelques minutes. Puis réessaie depuis le lien que Test events te donne.
- **Purchase n'apparaît pas, mais les autres événements oui.** Passe une nouvelle commande test et termine-la complètement. Le mode test de Shopify Payments doit être activé pendant que tu testes et **désactivé** quand tu as fini.
- **Le pixel se charge deux fois.** Une autre application ou un code collé à la main est installé. Retire le doublon et garde l'application officielle de Meta.
- **Ton compte est restreint ou une demande est refusée.** Lis la raison affichée dans l'outil, corrige la boutique (politiques, coordonnées, paiement qui fonctionne) et demande un examen une seule fois.
- **Tu ne trouves pas un réglage.** Meta renomme souvent ses menus. Cherche le nom du réglage dans le Centre d'aide Business, ou cherche l'intitulé le plus proche.

::: checklist Avant de terminer

- Page, compte Instagram et portefeuille professionnel connectés
- Compte publicitaire dans la devise et le fuseau horaire de ma boutique, avec un moyen de paiement et la connexion en deux étapes
- Application Meta de Shopify connectée, un seul pixel
- Partage des données activé, et ma politique de confidentialité le mentionne
- Domaine vérifié
- Les cinq événements (dont Purchase) vus dans Test events
  :::

::: assignment note Suivi prouvé
Écris : la devise et le fuseau horaire de ton compte publicitaire, le niveau de partage des données que tu as choisi, si ton domaine est vérifié, et lesquels des cinq événements tu as vus dans Test events. Ne continue pas tant que Purchase n'apparaît pas.
:::
