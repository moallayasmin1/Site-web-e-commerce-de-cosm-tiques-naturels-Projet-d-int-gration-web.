# Journal IA – Islem Fakhfakh

Pages concernées : **Détail produit** (`pages/detail.html`) et **Contact** (`pages/contact.html`).
Branche : `feature/detail-contact`.

> **Transparence.** Tout le code des deux pages a été **proposé par l'IA** puis relu, testé et corrigé au cours de la
> même session. Les sections marquées **« À compléter par Islem »** concernent ce que seule la personne qui relit
> le code peut dire (ses propres modifications, ses propres échanges, ses tests sur de vrais appareils).
> Rien n'a été inventé pour les remplir.

## 1. Outils d'IA utilisés

| Outil | Usage | Limites constatées |
| --- | --- | --- |
| **Claude** (Anthropic, Claude Sonnet 5.5, via claude.ai) | Analyse du dépôt, écriture du HTML/CSS/JS, rédaction des textes de données, écriture et exécution des tests, rédaction de ce journal | N'a pas accès au compte GitHub : n'a pas pu pousser la branche ni ouvrir la Pull Request |
| Chromium piloté par **Playwright** (exécuté par Claude dans son environnement) | Tests réels : console, parcours, responsive, thème, clavier | Un seul moteur (Chromium) : Firefox et Safari non testés |
| **axe-core** (installé via npm) | Audit d'accessibilité automatisé | Détecte environ un tiers des problèmes d'accessibilité : ne remplace pas un test avec lecteur d'écran |

## 2. Prompts utilisés

### Prompt n° 1 — cahier des charges (texte intégral, tel que transmis)

<details>
<summary>Afficher le prompt</summary>

```text
Tu es une développeuse web travaillant sur un projet universitaire d'intégration web intitulé GlowCare, une boutique
e-commerce de cosmétiques naturels.

1. Contexte du projet — trois membres : Yasmin Moalla (Accueil et À propos), Khadija Abid (Catalogue), Islem Fakhfakh
(Détail produit et Contact). Le socle technique commun est déjà initialisé par Yasmin sur GitHub.

2. Architecture existante — continuer sur le projet existant ; analyser l'architecture avant de commencer
(pages/, css/components|pages|base|layout, js/modules, js/data/products.json, js/main.js, js/init.js ;
design tokens, composants CSS, couches CSS, modules JS, navigation commune, thème et notifications).

3. Mission : page Détail produit — image, nom, prix, description complète, ingrédients, mode d'utilisation,
caractéristiques et avantages ; navigation de retour au catalogue ; accès au bon produit depuis une carte du
catalogue ; responsive ; informations correspondant au produit sélectionné.

4. Mission : page Contact — formulaire (nom, prénom, e-mail, sujet, message) ; champs obligatoires ; format de
l'e-mail ; messages d'erreur compréhensibles ; notification après validation ; mobile et ordinateur ; utiliser le
module de validation et le système de notifications du projet ; ne pas prétendre envoyer réellement un message
si aucun service backend n'est configuré.

5. Contraintes — HTML5 sémantique ; CSS3 avec BEM ; design tokens ; @layer ; JavaScript natif ; réutiliser les
modules ; mode clair/sombre ; accessibilité (labels, ARIA, clavier, erreurs accessibles) ; cohérence visuelle ;
ne pas dupliquer les composants.

6. GitHub — branche dédiée feature/detail-contact, pas de travail direct sur main ; tester les deux pages, les
liens Catalogue ↔ Détail, le formulaire, le responsive, les modes clair/sombre ; commits explicites ; Pull Request
vers main.

7. Rapport d'utilisation de l'IA — outils, prompts, code généré, modifications, erreurs, corrections,
fonctionnalités testées, résultats, distinction code généré / code retenu.

8. Règle importante — ne pas recommencer depuis zéro, ne pas remplacer l'architecture commune, ne pas modifier les
pages des autres membres sans coordination.
```
</details>

*(Le texte intégral d'origine est conservé par Islem ; ci-dessus : le même contenu, mis en forme.)*

### Prompt n° 2 — accès au dépôt

> `https://github.com/moallayasmin1/Site-web-e-commerce-de-cosm-tiques-naturels-Projet-d-int-gration-web./blob/main/index.html`

Ce message a servi à corriger l'adresse du dépôt (voir erreur n° 1).

### À compléter par Islem
Tout autre prompt envoyé à un outil d'IA en dehors de cette session (même un simple « explique-moi `light-dark()` ») :
date, outil, texte du prompt, ce qui a été utilisé.

## 3. Déroulé et décisions importantes

1. **Analyse** : lecture de `README.md`, `docs/CONVENTIONS.md`, `docs/COMPOSANTS.md`, `docs/GIT.md`, `css/main.css`,
   `tokens.css`, des composants (`form.css`, `button.css`, `badge.css`, `toast.css`), des modules JS et de la branche
   `origin/feature/catalogue` de Khadija.
2. **Base de la branche** : `feature/detail-contact` est créée à partir de `origin/feature/catalogue` (et non de `main`),
   parce que sur `main` le fichier `products.json` est vide (`[]`) et que `loadProducts()` n'existe que chez Khadija.
   Conséquence : **sa Pull Request doit être fusionnée avant la nôtre** (sinon notre PR affiche aussi son commit).
3. **Données** : la fiche exige des ingrédients, un usage, des caractéristiques et des avantages, absents du schéma.
   Ajout **additif** de 4 champs par produit dans `products.json` (aucun champ existant modifié, vérifié par script),
   dans un commit séparé, **à faire relire par Khadija** (propriétaire du fichier).
4. **Lien catalogue → détail** : les cartes de Khadija pointent déjà vers `detail.html?id=<id>`. La page lit `?id=` et,
   en secours, `#id` (forme indiquée dans `docs/COMPOSANTS.md`). **Aucun fichier de Khadija n'a été modifié pour
   ce lien** (seul `products.json` est étendu, voir point 3).
5. **`main.js` non modifié** (règle d'équipe) : `detail.js` est chargé par un `<script type="module">` propre à la
   page. La validation, elle, passe par `form-validation.js`, déjà appelé par `main.js`.
6. **Pas de section « produits similaires »** : `catalogue.css` redéfinit `.product-card` et `.product-list` (donc sur
   toutes les pages, `main.css` important tous les CSS de pages). Réutiliser la carte aurait créé un couplage fragile.
   Hors du cahier des charges, abandonné.
7. **Pas de bouton favori** sur la fiche (hors cahier des charges, et lié à un module non fusionné).

## 4. Code proposé par l'IA et code retenu

| Fichier | Lignes | Origine | Statut final |
| --- | --- | --- | --- |
| `pages/detail.html` | 151 | 100 % IA (zone `<main>` ; en-tête/pied de page inchangés) | Retenu tel que proposé |
| `css/pages/detail.css` | 196 | 100 % IA | Retenu après correction du fil d'Ariane (2 itérations, voir § 5) |
| `js/modules/detail.js` | 132 | 100 % IA | Retenu tel que proposé |
| `pages/contact.html` | 163 | 100 % IA (zone `<main>`) | Retenu tel que proposé |
| `css/pages/contact.css` | 80 | 100 % IA | Retenu après 1 correction (`px` → `rem`) |
| `js/modules/form-validation.js` | 121 | 100 % IA | Retenu tel que proposé |
| `js/data/products.json` | +301 | Champs ajoutés par l'IA (textes fictifs) | Retenu **sous réserve de relecture** (voir § 7) |
| `js/modules/products.js` | 1 mot | `export` ajouté devant `formatPrice` | Retenu |

**Rejeté / non retenu** : section « produits similaires », bouton favori sur la fiche, `pattern` HTML natif pour les noms
(remplacé par une expression régulière JS, car le formulaire est en `novalidate`), `innerHTML` pour le rendu
(remplacé par `textContent` pour qu'aucune donnée ne soit interprétée comme du HTML).

### À compléter par Islem
Vos propres modifications après relecture (renommages, retouches de style, textes changés) : fichier, avant → après,
raison. Si le code est retenu tel quel, l'écrire aussi.

## 5. Erreurs rencontrées et corrections

| N° | Erreur / problème | Cause | Correction |
| --- | --- | --- | --- |
| 1 | `git clone` échoue (« could not read Username ») ; l'IA avait d'abord supposé un dépôt privé | Le nom du dépôt **se termine par un point** (`…web.`) : l'URL donnée était incomplète | Clone avec `…-web..git` après lecture de l'URL fournie à l'étape suivante |
| 2 | `products.json` vide sur `main` ; schéma sans ingrédients/usage/avantages | Données de Khadija pas encore fusionnées / schéma minimal | Branche créée sur `feature/catalogue` ; 4 champs ajoutés de façon additive (§ 3) |
| 3 | Deux formats de lien : `#id` (docs) et `?id=` (catalogue réel) | Documentation et code de Khadija différents | La page accepte les deux |
| 4 | `formatPrice` non exportée | Fonction locale dans `products.js` | `export` ajouté (fichier dont Islem est propriétaire) |
| 5 | Création de `form-validation.js` refusée (« File already exists ») | Squelette vide déjà fourni par Yasmin | Remplacement du contenu du squelette |
| 6 | Fil d'Ariane : dernier maillon décalé ; séparateur « / » en début de ligne quand le texte passe à la ligne | Cible tactile de 44 px sur les liens seulement ; séparateur placé avant chaque maillon | Alignement `flex` + séparateur placé **après** chaque maillon, cible 44 px conservée |
| 7 | `border-inline-start: 6px` | Convention : pas de `px` au-delà de 1–2 px de bordure | `0.375rem` |
| 8 | 3 « échecs » lors des premiers tests | **Erreurs des tests, pas du code** : `inner_text('h1')` lisait un `<h1>` masqué ; changement d'ancre seul = pas de rechargement ; attente « vide + espaces = erreur à la sortie du champ » contraire à la règle choisie (erreur à l'envoi) | Tests corrigés ; comportement du code conservé volontairement |

## 6. Fonctionnalités testées et résultats

Tests réalisés **dans Chromium** (serveur `python -m http.server`), scripts conservés séparément (voir livrables).

| Domaine | Ce qui a été vérifié | Résultat |
| --- | --- | --- |
| Détail, données | Les 8 produits : `h1`, prix, image + `alt`, description, nombre d'ingrédients / étapes / caractéristiques / avantages, `<title>` | 97 vérifications OK |
| Détail, cas limites | `id` inconnu, absent, `#id`, séquence `%` invalide, tentative d'injection HTML dans `?id=` | OK : messages adaptés, aucun HTML interprété |
| Catalogue → Détail | Clic sur le bouton « Voir détails » des 8 cartes ; clic sur l'image ; retour par bouton et fil d'Ariane | OK : la bonne fiche à chaque fois |
| Contact, validation | Envoi à vide (5 erreurs, focus, résumé) ; 10 e-mails (valides/invalides) ; 11 noms (accents, arabe, tiret, apostrophe, chiffres, balises) ; message trop court ; correction en direct | OK |
| Contact, honnêteté | Valide → encart + notification « aucun message n'a été envoyé » ; **aucune requête réseau d'envoi** | OK |
| Accessibilité | Chaque champ a un `<label for>` ; `aria-describedby` = aide + erreur ; `aria-invalid` ; zone `aria-live`; Tab dans l'ordre ; Entrée sur le bouton ; **axe-core : 0 violation** (WCAG 2.x A/AA + bonnes pratiques) sur 3 vues × 3 largeurs × 2 thèmes | OK |
| Contrastes | 15 couples texte/fond calculés | Tous ≥ 4,5:1 (min. 4,65:1) |
| Responsive | 320 / 375 / 768 / 1280 px | Aucun débordement horizontal |
| Thème | Bascule clair/sombre sur les deux pages, mémorisée après rechargement | OK |
| Sans JavaScript | Les deux pages affichent un message de repli et un lien vers la boutique ou l'adresse de contact | OK |
| Console | Aucune erreur ni avertissement (hors 404 de polices **déjà présents sur `main`** : fichiers `woff2` à ajouter) | OK |
| Conventions | Pas de `!important`, d'identifiant, de couleur en dur, de token primitif ; BEM 1 niveau ; en-tête et pied de page identiques ; `main.js`, `tokens.css`, `css/base/`, `css/layout/` non modifiés | OK |

### Ce qui n'a **pas** été testé
- Lecteur d'écran réel (NVDA, VoiceOver, TalkBack) : seulement l'audit automatisé.
- Firefox, Safari, vrais téléphones, GitHub Pages.
- La Pull Request elle-même (non créée : pas d'accès au compte GitHub).

### À compléter par Islem
Tests sur vos propres appareils et navigateurs, et résultat.

## 7. Limites connues et points à valider avec l'équipe

- **Notifications empilées** : `notify()` n'a pas de fonction pour fermer une notification. Si une personne corrige et
  revalide en moins de 6 s, l'ancienne notification d'erreur reste à côté de la nouvelle. Suggestion à Yasmin :
  ajouter une fonction de fermeture dans `notifications.js`.
- **`catalogue.css` redéfinit `.product-card` / `.product-list`** : à signaler à Khadija (règle « un style de page ne
  touche pas aux composants », `docs/CONVENTIONS.md` § 1).
- **`COMPOSANTS.md`** documente `detail.html#id` alors que le catalogue utilise `?id=` : à harmoniser.
- **Textes des produits** (ingrédients, étapes, avantages) : rédigés par l'IA pour un **site fictif**. Ils ne
  proviennent d'aucune vraie formule : à relire (aucune promesse médicale n'a été volontairement écrite) et à
  adapter si l'équipe a de vraies fiches.
- **Dépendance d'ordre de fusion** : la PR de Khadija d'abord.
- **Auteur des commits** : créés avec une identité provisoire ; à recréer avec le compte GitHub d'Islem (`docs/GIT.md`
  demande « son propre compte »).
