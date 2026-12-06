# Composants disponibles

Tous sont chargés par `css/main.css`. Les classes sont en BEM ; les couleurs viennent des tokens sémantiques (clair et sombre automatiques).

## Mise en page

```html
<section class="section">                 <!-- bande verticale ; .section--surface = fond sauge -->
  <div class="container">…</div>          <!-- largeur max 72 rem, marges fluides -->
</section>
<ul class="grid" style="--grid-min: 14rem">…</ul>   <!-- colonnes automatiques -->
```

## Bouton — `css/components/button.css`

```html
<a class="button" href="…">Découvrir</a>
<a class="button button--secondary" href="…">En savoir plus</a>
<button class="button" type="submit">Envoyer</button>
```

## Icônes — `assets/icons/sprite.svg`

Icônes : `leaf`, `moon`, `sun`, `menu`, `close`, `heart`. Depuis `pages/` : `../assets/icons/sprite.svg#heart`.

```html
<svg class="icon" aria-hidden="true" focusable="false"><use href="assets/icons/sprite.svg#heart"/></svg>
```

Bouton avec icône seule : le nom accessible va dans un `.visually-hidden`.

## Badge — `badge.css`

```html
<span class="badge">Populaire</span>
<span class="badge badge--new">Nouveau</span>
<span class="badge badge--outline">Visage</span>
```

## Carte produit — `product-card.css`

Le `<li class="product-list__item">` est le **conteneur de requête** : la carte devient horizontale si ce conteneur dépasse 28 rem, quelle que soit la largeur de l'écran.

```html
<ul class="product-list">
  <li class="product-list__item">
    <article class="product-card">
      <div class="product-card__media">
        <img class="product-card__image" src="…" width="400" height="500" alt="Description" loading="lazy">
      </div>
      <div class="product-card__body">
        <span class="badge">Populaire</span>
        <h3 class="product-card__title"><a class="product-card__link" href="detail.html#serum-eclat">Sérum Éclat</a></h3>
        <p class="product-card__category">Visage</p>
        <p class="product-card__price">24,90 €</p>
      </div>
      <button class="icon-button product-card__favorite" type="button" data-favorite-id="serum-eclat" aria-pressed="false">
        <svg class="icon" aria-hidden="true" focusable="false"><use href="…/sprite.svg#heart"/></svg>
        <span class="visually-hidden">Ajouter Sérum Éclat aux favoris</span>
      </button>
    </article>
  </li>
</ul>
```

Le lien du titre couvre toute la carte ; le bouton favori reste cliquable séparément. `data-favorite-id` = `id` du produit dans `products.json`.

## Formulaire — `form.css`

```html
<form class="form" novalidate>
  <div class="form-field">
    <label class="form-field__label" for="email">Adresse e-mail <span aria-hidden="true">*</span></label>
    <input class="form-field__control" id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-hint email-error">
    <p class="form-field__hint" id="email-hint">Exemple : prenom@exemple.fr</p>
    <p class="form-field__error" id="email-error"></p>   <!-- vide = masqué ; le JS écrit le message -->
  </div>
  <div class="form__actions"><button class="button" type="submit">Envoyer</button></div>
</form>
```

Pour afficher une erreur (module de validation, Islem) : ajouter `form-field--invalid` sur le `.form-field`, mettre `aria-invalid="true"` sur le champ et écrire le texte dans `.form-field__error`.

## Notifications — `toast.css` + `notifications.js`

```js
import { notify } from './notifications.js';
notify('Ajouté aux favoris');
notify('Corrige les champs signalés', { type: 'error' });
```

La zone `aria-live` est déjà dans chaque page. Ne pas en créer d'autre.

## Navigation, en-tête, pied de page

Déjà présents dans les 5 pages. Le lien de la page courante porte `aria-current="page"` (la fiche produit marque « Boutique »).

## Utilitaires — `utilities.css`

`.visually-hidden` (masqué visuellement, lu par les lecteurs d'écran), `.text-center`, `.stack` (espace vertical entre enfants, réglable via `--stack-space`).
