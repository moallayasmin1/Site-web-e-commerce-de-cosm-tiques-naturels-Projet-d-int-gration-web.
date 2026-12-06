/* Thème clair / sombre (Yasmin).
   Le thème de départ est posé par js/init.js. Ici : bascule au clic, mémorisation,
   aria-pressed sur le bouton, et suivi du système tant que l'utilisateur n'a rien choisi. */
import { read, write } from './storage.js';

const KEY = 'theme';
const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

export function initTheme() {
  const buttons = [...document.querySelectorAll('[data-theme-toggle]')];
  if (!buttons.length) return;

  const current = () => (root.dataset.theme === 'dark' ? 'dark' : 'light');

  function apply(theme) {
    root.dataset.theme = theme;
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(theme === 'dark')));
  }

  apply(current());

  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      apply(next);
      write(KEY, next);
    })
  );

  systemDark.addEventListener('change', (event) => {
    if (read(KEY) === null) apply(event.matches ? 'dark' : 'light');
  });
}
