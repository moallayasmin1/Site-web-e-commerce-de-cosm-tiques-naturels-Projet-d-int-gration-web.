/* Chargement de js/data/products.json (fetch), gestion d'erreur, rendu catalogue */

export async function loadProducts() {
  const response = await fetch('../js/data/products.json', { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Impossible de charger les produits (${response.status})`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Format de données produits invalide');
  }
  return data;
}

export function formatPrice(price, unit = '€') {
  return `${Number(price).toFixed(2).replace('.', ',')} ${unit}`;
}

function createProductCard(product) {
  const li = document.createElement('li');
  li.className = 'product-list__item';
  li.dataset.productId = product.id;
  li.dataset.productName = product.name.toLowerCase();
  li.dataset.productCategory = product.category;

  const article = document.createElement('article');
  article.className = 'product-card';

  const mediaLink = document.createElement('a');
  mediaLink.className = 'product-card__media';
  mediaLink.href = `detail.html?id=${encodeURIComponent(product.id)}`;
  mediaLink.setAttribute('aria-label', `Voir les détails de ${product.name}`);

  const img = document.createElement('img');
  img.className = 'product-card__image';
  img.src = product.image;
  img.alt = product.name;
  mediaLink.appendChild(img);

  const body = document.createElement('div');
  body.className = 'product-card__body';

  const topRow = document.createElement('div');
  topRow.className = 'product-card__top';

  const category = document.createElement('span');
  category.className = 'product-card__category';
  category.textContent = product.category;

  const favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.className = 'product-card__fav';
  favBtn.dataset.favoriteId = product.id;
  favBtn.setAttribute('aria-pressed', 'false');
  favBtn.setAttribute('aria-label', `Ajouter ${product.name} aux favoris`);
  favBtn.innerHTML = `<span class="product-card__fav-icon" aria-hidden="true">♡</span><span class="product-card__fav-label">Favori</span>`;

  topRow.append(category, favBtn);

  const title = document.createElement('h2');
  title.className = 'product-card__title';
  title.textContent = product.name;

  const desc = document.createElement('p');
  desc.className = 'product-card__desc';
  desc.textContent = product.shortDescription || product.description;

  const footer = document.createElement('div');
  footer.className = 'product-card__footer';

  const price = document.createElement('p');
  price.className = 'product-card__price';
  price.textContent = formatPrice(product.price, product.unit);

  const detailLink = document.createElement('a');
  detailLink.className = 'button product-card__cta';
  detailLink.href = `detail.html?id=${encodeURIComponent(product.id)}`;
  detailLink.textContent = 'Voir détails';

  footer.append(price, detailLink);
  body.append(topRow, title, desc, footer);
  article.append(mediaLink, body);
  li.appendChild(article);

  return li;
}

export async function initProducts() {
  const listEl = document.querySelector('[data-catalogue-list]');
  if (!listEl) return;

  const countEl = document.querySelector('#catalogue-count');

  try {
    const products = await loadProducts();
    const fragment = document.createDocumentFragment();
    products.forEach((product) => {
      fragment.appendChild(createProductCard(product));
    });
    listEl.replaceChildren(fragment);

    if (countEl) {
      countEl.textContent = `${products.length} produits disponibles`;
    }

    document.dispatchEvent(new CustomEvent('catalogue:loaded', { detail: { count: products.length } }));
  } catch (err) {
    console.error(err);
    listEl.innerHTML = `<li class="catalogue__error"><p>Impossible de charger le catalogue pour le moment. Veuillez réessayer.</p></li>`;
    if (countEl) {
      countEl.textContent = '';
    }
  }
}
