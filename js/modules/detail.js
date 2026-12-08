/* Fiche produit (pages/detail.html) — propriétaire : Islem.
   Lit l'identifiant du produit dans l'adresse (?id=serum-eclat-vitamine-c, ou #serum-eclat-vitamine-c),
   charge js/data/products.json via loadProducts() (products.js) et remplit le squelette HTML.
   Le contenu est écrit avec textContent (jamais innerHTML) : aucune donnée n'est interprétée comme du HTML.
   Ce module est chargé par un <script type="module"> propre à la page : js/main.js n'est pas modifié. */
import { loadProducts, formatPrice } from './products.js';

/* Identifiant demandé : ?id=… en priorité (liens générés par le catalogue), #… en secours
   (forme documentée dans docs/COMPOSANTS.md). Chaîne vide si aucun. */
function getRequestedId() {
  const fromQuery = new URLSearchParams(window.location.search).get('id');
  if (fromQuery && fromQuery.trim()) return fromQuery.trim();
  try {
    return decodeURIComponent(window.location.hash.slice(1)).trim();
  } catch {
    return ''; // séquence % invalide dans l'adresse
  }
}

function setText(root, name, value) {
  const el = root.querySelector(`[data-field="${name}"]`);
  if (el) el.textContent = value ?? '';
}

/* Remplit une liste ; masque son bloc (section ou groupe) quand il n'y a rien à afficher.
   Retourne true si la liste contient au moins un élément. */
function fillList(root, name, items, buildItem) {
  const list = root.querySelector(`[data-list="${name}"]`);
  if (!list) return false;
  const entries = Array.isArray(items) ? items.filter(Boolean) : [];
  list.replaceChildren(...entries.map(buildItem));
  const group = list.closest('[data-group]');
  if (group) group.hidden = entries.length === 0;
  return entries.length > 0;
}

function buildTextItem(text) {
  const li = document.createElement('li');
  li.textContent = text;
  return li;
}

function buildSpecRow({ label, value }) {
  const row = document.createElement('div');
  row.className = 'spec-list__row';
  const term = document.createElement('dt');
  term.className = 'spec-list__term';
  term.textContent = label;
  const description = document.createElement('dd');
  description.className = 'spec-list__value';
  description.textContent = value;
  row.append(term, description);
  return row;
}

function renderProduct(article, product) {
  setText(article, 'name', product.name);
  setText(article, 'category', product.category);
  setText(article, 'price', formatPrice(product.price, product.unit));
  setText(article, 'shortDescription', product.shortDescription);
  setText(article, 'description', product.description);

  const image = article.querySelector('[data-field="image"]');
  if (image) {
    image.src = product.image;
    image.alt = product.name;
  }

  const hasIngredients = fillList(article, 'ingredients', product.ingredients, buildTextItem);
  const hasUsage = fillList(article, 'usage', product.usage, buildTextItem);
  const specs = Array.isArray(product.features)
    ? product.features.filter((item) => item && item.label && item.value)
    : [];
  const hasFeatures = fillList(article, 'features', specs, buildSpecRow);
  const hasBenefits = fillList(article, 'benefits', product.benefits, buildTextItem);

  article.querySelector('[data-section="ingredients"]').hidden = !hasIngredients;
  article.querySelector('[data-section="usage"]').hidden = !hasUsage;
  article.querySelector('[data-section="features"]').hidden = !(hasFeatures || hasBenefits);

  document.title = `${product.name} – GlowCare`;
  const description = document.querySelector('meta[name="description"]');
  if (description && product.shortDescription) description.content = product.shortDescription;
  // Fil d'Ariane : le dernier maillon est la page courante
  setText(document, 'breadcrumb', product.name);
}

export async function initDetail() {
  const article = document.querySelector('[data-product-detail]');
  if (!article) return;

  const loading = document.querySelector('[data-detail-loading]');
  const message = document.querySelector('[data-detail-message]');

  function showMessage(title, text) {
    loading.hidden = true;
    article.hidden = true;
    setText(message, 'message-title', title);
    setText(message, 'message-text', text);
    message.hidden = false;
    document.title = `${title} – GlowCare`;
  }

  loading.hidden = false;

  const id = getRequestedId();
  if (!id) {
    showMessage('Aucun produit sélectionné', 'Choisissez un produit depuis la boutique pour afficher sa fiche.');
    return;
  }

  let products;
  try {
    products = await loadProducts();
  } catch (error) {
    console.error(error);
    showMessage('Fiche indisponible', 'Les informations du produit n\u2019ont pas pu être chargées. Réessayez dans un instant ou retournez à la boutique.');
    return;
  }

  const product = products.find((item) => item.id === id);
  if (!product) {
    showMessage('Produit introuvable', 'Ce produit n\u2019existe pas ou n\u2019est plus proposé. Retrouvez tous nos soins dans la boutique.');
    return;
  }

  renderProduct(article, product);
  loading.hidden = true;
  article.hidden = false;
}

initDetail();
