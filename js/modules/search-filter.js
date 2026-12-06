/* Recherche et filtrage par catégorie — propriétaire : Khadija.
   Fonction vide pour l'instant : elle est déjà importée et appelée par js/main.js,
   donc ce fichier se remplit sans toucher à main.js. Commence par `if (!élément) return;`. */
/* Recherche et filtrage par catégorie — propriétaire : Khadija. */

export function initSearchFilter() {
  const listEl = document.querySelector('[data-catalogue-list]');
  const searchInput = document.querySelector('[data-catalogue-search]');
  const filterButtons = Array.from(document.querySelectorAll('[data-category]'));
  const emptyEl = document.querySelector('[data-catalogue-empty]');
  const resetBtn = document.querySelector('[data-reset-filters]');
  const countEl = document.querySelector('#catalogue-count');

  if (!listEl) return;

  let activeCategory = 'all';

  function applyFilters() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const items = Array.from(listEl.querySelectorAll('.product-list__item'));
    let visibleCount = 0;

    items.forEach((item) => {
      const name = (item.dataset.productName || '').toLowerCase();
      const category = item.dataset.productCategory || '';

      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      const matchesSearch = !query || name.includes(query);
      const isVisible = matchesCategory && matchesSearch;

      item.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
    }

    if (countEl && items.length > 0) {
      countEl.textContent =
        visibleCount === 1
          ? '1 produit affiché'
          : `${visibleCount} produits affichés`;
    }
  }

  searchInput?.addEventListener('input', applyFilters);

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category || 'all';

      filterButtons.forEach((otherBtn) => {
        const isSelected = otherBtn === btn;
        otherBtn.classList.toggle('is-active', isSelected);
        otherBtn.setAttribute('aria-pressed', String(isSelected));
      });

      applyFilters();
    });
  });

  resetBtn?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
    }
    activeCategory = 'all';

    filterButtons.forEach((btn) => {
      const isAll = btn.dataset.category === 'all';
      btn.classList.toggle('is-active', isAll);
      btn.setAttribute('aria-pressed', String(isAll));
    });

    applyFilters();
    searchInput?.focus();
  });

  document.addEventListener('catalogue:loaded', applyFilters);
  applyFilters();
}

