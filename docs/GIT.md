# Git et GitHub

## Branches

`main` est protégée et doit toujours fonctionner. On ne travaille **jamais** directement dessus.

| Étudiante | Branches proposées |
| --- | --- |
| Yasmin | `feature/yasmin-socle`, `feature/yasmin-accueil`, `feature/yasmin-menu-theme`, `feature/yasmin-about` |
| Khadija | `feature/khadija-donnees`, `feature/khadija-carte`, `feature/khadija-catalogue`, `feature/khadija-recherche-favoris` |
| Islem | `feature/islem-detail`, `feature/islem-contact`, `feature/islem-notifications`, `feature/islem-validation` |

## Fichiers communs (ne pas modifier sans Pull Request de la gardienne)

`css/main.css`, `css/abstracts/tokens.css`, `css/base/*`, `css/layout/*` (sauf `grid.css` : Khadija), `js/main.js`, `js/init.js`, en-tête et pied de page des 5 pages, `README.md`, `.gitignore`.

Tous les autres fichiers appartiennent à une seule personne (voir le README). Besoin de changer le fichier de quelqu'un d'autre : ouvrir une Issue ou lui demander.

## Méthode

1. `git switch main` puis `git pull`
2. `git switch -c feature/<prenom>-<sujet>`
3. Commits petits, avec son propre compte, au format `feat: …`, `fix: …`, `docs: …`, `style: …`
4. Avant de publier : `git pull origin main`, puis tester
5. `git push -u origin feature/<prenom>-<sujet>` et ouvrir une Pull Request : ce qui change, comment le tester, une capture
6. Une autre étudiante relit, teste et approuve sous 24 h
7. Fusion avec « Create a merge commit », puis suppression de la branche

## Journal IA

Chacune tient son journal : `docs/ia/yasmin.md`, `docs/ia/khadija.md`, `docs/ia/islem.md` (prompts, code proposé, corrections, rejets, tests réellement faits).
