# GlowCare

Boutique fictive de cosmétiques naturels — projet universitaire d'intégration Web (HTML5, CSS3, JavaScript natif, aucun framework ni backend).

**Équipe :** Yasmin Moalla (Accueil, À propos, socle commun) · Khadija Abid (Boutique) · Islem Fakhfakh (Détail produit, Contact)

## Lancer le site en local

Les modules JavaScript (`import`) et `fetch` ne fonctionnent pas en ouvrant le fichier directement. Il faut un petit serveur :

```bash
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>. Tous les chemins sont relatifs : le site fonctionne aussi sur GitHub Pages.

## Structure

| Dossier / fichier | Rôle | Propriétaire |
| --- | --- | --- |
| `index.html`, `pages/about.html` | Accueil, À propos | Yasmin |
| `pages/catalogue.html` | Boutique | Khadija |
| `pages/detail.html`, `pages/contact.html` | Fiche produit, Contact | Islem |
| `css/main.css` | Ordre des couches + tous les `@import` | Yasmin |
| `css/abstracts/tokens.css` | Design tokens (primitifs puis sémantiques) | Yasmin |
| `css/base/`, `css/layout/`, `css/utilities/` | Socle : reset, typographie, accessibilité, en-tête, pied de page | Yasmin (`grid.css` : Khadija) |
| `css/components/` | Composants réutilisables | Voir `docs/COMPOSANTS.md` |
| `css/pages/<page>.css` | Styles propres à une page | Propriétaire de la page |
| `js/init.js` | Classe `js` + thème avant affichage (script classique) | Yasmin |
| `js/main.js` | Importe et initialise les modules | Yasmin |
| `js/modules/` | Un module par fonctionnalité | Voir `docs/CONVENTIONS.md` |
| `js/data/products.json` | Données produits | Khadija |
| `assets/` | Images, icônes SVG (`sprite.svg`), polices | Chacune ses images |
| `docs/` | Conventions, composants, Git, journaux IA | Tous |

## Documentation d'équipe

- [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) — nommage, couches CSS, JavaScript, ajouter une page
- [`docs/COMPOSANTS.md`](docs/COMPOSANTS.md) — classes et HTML de chaque composant
- [`docs/GIT.md`](docs/GIT.md) — branches, commits, Pull Requests

## Polices

Voir [`assets/fonts/README.md`](assets/fonts/README.md) : deux fichiers `woff2` à ajouter.

## État d'avancement

- [x] Socle commun : tokens, couches, en-tête, navigation, pied de page, boutons, badges, carte produit, formulaire, notifications
- [x] Modules : menu mobile, thème clair/sombre, stockage, notifications
- [ ] Accueil, À propos (Yasmin)
- [ ] Boutique, recherche, filtres, favoris (Khadija)
- [ ] Détail produit, Contact, validation, données (Islem)
