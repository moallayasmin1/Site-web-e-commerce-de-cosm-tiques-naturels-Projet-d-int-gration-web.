/* Notifications accessibles (Yasmin).
   La zone <div id="toast-region" aria-live="polite"> est dans le HTML de chaque page.
   Utilisation depuis un autre module :
     import { notify } from './notifications.js';
     notify('Produit ajouté aux favoris');
     notify('Le formulaire contient des erreurs', { type: 'error' });
   Le message reste affiché 6 secondes par défaut. */
let region = null;

export function initNotifications() {
  region = document.getElementById('toast-region');
}

export function notify(message, { type = 'info', duration = 6000 } = {}) {
  region ??= document.getElementById('toast-region');
  if (!region) return;

  const toast = document.createElement('p');
  toast.className = type === 'info' ? 'toast' : `toast toast--${type}`;
  toast.textContent = message;
  region.append(toast);
  setTimeout(() => toast.remove(), duration);
}
