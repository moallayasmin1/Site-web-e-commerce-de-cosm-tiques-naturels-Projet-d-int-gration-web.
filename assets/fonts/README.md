# Polices (2 familles maximum)

Deux fichiers `woff2` variables sont attendus ici, avec exactement ces noms :

| Fichier | Famille | Usage |
| --- | --- | --- |
| `cormorant-garamond-variable.woff2` | Cormorant Garamond | Titres |
| `inter-variable.woff2` | Inter | Texte et interface |

Où les obtenir (licence SIL OFL, libre) : Google Fonts ou Fontsource (`@fontsource-variable/inter`,
`@fontsource-variable/cormorant-garamond`, sous-ensemble « latin » ; renommer le fichier téléchargé).
Ajouter les fichiers de licence (`OFL.txt`) dans ce dossier.

Tant que les fichiers sont absents, le site fonctionne avec les polices de secours (Georgia et la
police système) : la console du navigateur affiche simplement une erreur 404 pour les polices.
