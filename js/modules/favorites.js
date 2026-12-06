/* Gestion des favoris (boutons [data-favorite-id], aria-pressed, storage.js) — propriétaire : Khadija.
   Fonction vide pour l'instant : elle est déjà importée et appelée par js/main.js,
   donc ce fichier se remplit sans toucher à main.js. Commence par `if (!élément) return;`. */
/* Gestion des favoris (boutons [data-favorite-id], aria-pressed, storage.js) — propriétaire : Khadija. */
import { read, write } from './storage.js';

const STORAGE_KEY = 'favorites';

function syncButtonState(btn, isFav) {
  const id = btn.dataset.favoriteId || '';
  btn.classList.toggle('is-favorite', isFav);
  btn.setAttribute('aria-pressed', String(isFav));
  btn.setAttribute(
    'aria-label',
    isFav ? `Retirer ${id} des favoris` : `Ajouter ${id} aux favoris`
  );

  const iconEl = btn.querySelector('.product-card__fav-icon');
  const labelEl = btn.querySelector('.product-card__fav-label');

  if (iconEl) {
    iconEl.textContent = isFav ? '♥' : '♡';
  }
  if (labelEl) {
    labelEl.textContent = isFav ? 'Favori' : 'Favori';
  }
}

export function initFavorites() {
  const container = document.querySelector('[data-catalogue-list]') || document;
  const favButtons = Array.from(container.querySelectorAll('[data-favorite-id]'));
  if (!favButtons.length && !document.querySelector('[data-catalogue-list]')) return;

  let favorites = read(STORAGE_KEY, []);
  if (!Array.isArray(favorites)) {
    favorites = [];
  }

  function refreshAllButtons() {
    const buttons = Array.from(document.querySelectorAll('[data-favorite-id]'));
    buttons.forEach((btn) => {
      const id = btn.dataset.favoriteId;
      syncButtonState(btn, favorites.includes(id));
    });
  }

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-favorite-id]');
    if (!btn) return;

    const id = btn.dataset.favoriteId;
    if (!id) return;

    const index = favorites.indexOf(id);
    let isFav;
    if (index === -1) {
      favorites.push(id);
      isFav = true;
    } else {
      favorites.splice(index, 1);
      isFav = false;
    }

    write(STORAGE_KEY, favorites);
    syncButtonState(btn, isFav);
  });

  document.addEventListener('catalogue:loaded', refreshAllButtons);
  refreshAllButtons();
}

