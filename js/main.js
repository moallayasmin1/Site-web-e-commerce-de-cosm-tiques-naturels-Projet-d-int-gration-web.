/* Point d'entrée JavaScript (propriétaire : Yasmin).
   TOUS les imports sont écrits ici dès le départ ; chaque module appartient à
   une personne et n'est modifié que par elle. Chaque fonction init...() s'arrête
   d'elle-même si son élément n'existe pas sur la page courante. */
import { initNotifications } from './modules/notifications.js';
import { initMenu } from './modules/menu.js';
import { initTheme } from './modules/theme.js';
import { initProducts } from './modules/products.js';
import { initSearchFilter } from './modules/search-filter.js';
import { initFavorites } from './modules/favorites.js';
import { initFormValidation } from './modules/form-validation.js';

initNotifications();
initMenu();
initTheme();
initProducts();
initSearchFilter();
initFavorites();
initFormValidation();
