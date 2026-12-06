/* Menu mobile (Yasmin).
   Le bouton [data-menu-toggle] ouvre/ferme la navigation (id donné par aria-controls).
   Accessibilité : aria-expanded à jour, Échap ferme et rend le focus au bouton,
   un clic sur un lien referme, et le menu se referme si on passe en affichage large. */
export function initMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = toggle && document.getElementById(toggle.getAttribute('aria-controls'));
  if (!toggle || !nav) return;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function setOpen(open, { restoreFocus = false } = {}) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('nav--open', open);
    if (!open && restoreFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) setOpen(false, { restoreFocus: true });
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  // 48rem = point de rupture du CSS (header.css)
  window.matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}
