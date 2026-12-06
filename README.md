# Portfolio Aiman Kaidi

Portfolio personnel, en HTML, CSS et JavaScript, sans framework ni dépendance.

En ligne : https://aityum-dev.github.io/Portfolio/

## Structure

```
Portfolio/
├── index.html
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   └── components.css
├── js/
│   ├── theme.js
│   └── main.js
├── images/
│   ├── favicon.svg
│   └── photo.jpg
└── documents/
    └── CV-Aiman-Kaidi.pdf
```

| Fichier | Rôle |
| --- | --- |
| `css/variables.css` | Couleurs des thèmes clair et sombre, polices, rayons |
| `css/base.css` | Reset et styles globaux |
| `css/layout.css` | En-tête, sections, pied de page, responsive |
| `css/components.css` | Boutons, hero, projets, compétences, parcours, à propos, contact |
| `js/theme.js` | Applique le thème enregistré avant l'affichage |
| `js/main.js` | Bouton de thème, photo, année du pied de page |

## Images et documents

Tous les chemins sont relatifs à la racine du dépôt :

- `images/photo.jpg` : photo de la section À propos (format 4:5). Sans ce fichier, les initiales s'affichent.
- `documents/CV-Aiman-Kaidi.pdf` : CV téléchargeable depuis l'en-tête, le hero et la section Contact.

## Lancer en local

```bash
python3 -m http.server
```

Puis ouvrir http://localhost:8000.

## Déploiement

GitHub Pages : Settings > Pages > Deploy from a branch > `main` / `root`.
