# Conventions du projet

À lire en entier avant de coder. Une règle non comprise doit être posée à l'équipe avant la Pull Request.

## 1. Couches CSS (`@layer`)

`css/main.css` déclare l'ordre une seule fois :

```
reset → tokens → base → layout → components → pages → utilities
```

Une couche **plus à droite** l'emporte sur une couche plus à gauche, quelle que soit la spécificité. Conséquence pratique : si une règle d'une couche ne s'applique pas, vérifier d'abord qu'une règle d'une couche *plus tardive* ne définit pas la même propriété (ex. `display`). Ne jamais utiliser `!important` (une seule exception documentée : `prefers-reduced-motion`).

Où écrire quoi :

| Je veux… | Je l'écris dans |
| --- | --- |
| Un style propre à ma page | `css/pages/<ma-page>.css` |
| Un élément réutilisable sur plusieurs pages | `css/components/<nom>.css` (+ une ligne `@import` ajoutée via Pull Request) |
| Une couleur, une taille, un espacement | `tokens.css` (Pull Request dédiée) |

## 2. Tokens

- **Primitifs** (`--green-900`, `--space-3`) : valeurs brutes. **Interdit dans les composants et les pages.**
- **Sémantiques** (`--color-text`, `--color-surface`, `--color-primary`…) : rôles. **Seuls utilisés par les composants.**
- Le thème sombre ne change que les tokens sémantiques, grâce à `light-dark(clair, sombre)`.
- `--color-accent` (beige doré `#C69B76`) est **décoratif** : contraste de 2,21:1 sur la crème, jamais pour du texte.

## 3. BEM

`.bloc`, `.bloc__element`, `.bloc--modificateur`. Un seul niveau d'élément : `.product-card__title`, jamais `.product-card__body__title`. Pas de sélecteur d'élément ni d'identifiant dans les composants.

## 4. CSS Nesting

Autorisé pour : états (`&:hover`, `&:focus-visible`, `&[aria-pressed="true"]`), `@media`, `@container`, et un descendant contextuel. **Maximum 2 niveaux.** Le CSS natif n'accepte pas `&__element` : les éléments BEM s'écrivent en règles séparées.

## 5. Mobile-first et unités

Styles de base = mobile (320 px). On ajoute `@media (min-width: 48rem)` (tablette) puis `64rem` (desktop). Unités : `rem` pour les tailles, `%`/`fr` pour les largeurs, `clamp()` pour les tailles fluides. Pas de `px` sauf bordures de 1–2 px.

## 6. JavaScript

- Un module = une fonctionnalité = un propriétaire. `main.js` importe déjà tous les modules : **ne pas le modifier**.
- Chaque `initXxx()` commence par chercher son élément et s'arrête s'il est absent : `if (!form) return;`.
- Sélecteurs JS par attribut `data-…` (`[data-favorite-id]`), jamais par classe de style.
- `localStorage` uniquement via `storage.js` (`read`, `write`). Messages à l'utilisateur uniquement via `notify()`.
- Le contenu de la page doit rester lisible et navigable **sans** JavaScript.

## 7. Contrats entre modules

| Fonction | Fichier | Fournie par |
| --- | --- | --- |
| `read(key, fallback)`, `write(key, value)` | `js/modules/storage.js` | Yasmin |
| `notify(message, { type, duration })` | `js/modules/notifications.js` | Yasmin |
| `loadProducts()` | `js/modules/products.js` | Islem (à ajouter) |
| `initFavorites()` + attribut `data-favorite-id` | `js/modules/favorites.js` | Khadija |

Importer depuis un autre module : `import { notify } from './notifications.js';` (chemin relatif **avec** l'extension `.js`).

## 8. Ajouter ou continuer une page

1. Partir du fichier existant de la page (déjà créé avec en-tête, pied de page et chargement CSS/JS) ou de `docs/page-template.html`.
2. Remplacer uniquement le contenu de `<main id="contenu">` ; garder `tabindex="-1"` et l'`id`.
3. Un seul `<h1>` par page ; titres dans l'ordre (h1 → h2 → h3).
4. En-tête et pied de page : **ne pas les modifier**. Un changement se fait par Pull Request de Yasmin, recopié sur les 5 pages.
5. Chemins : depuis `pages/`, tout commence par `../` (`../assets/images/…`).
6. Images : `alt` renseigné (ou `alt=""` si décorative), `width` et `height`, `loading="lazy"` sauf image visible dès l'arrivée, `<picture>` + `srcset`.
7. Tester : console sans erreur, 320 px / 768 px / 1280 px, clavier seul, mode sombre, JavaScript désactivé.
