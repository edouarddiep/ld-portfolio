# Portfolio Angular 20 - Dark/Light Mode

Portfolio professionnel inspiré du design moderne avec animations de scroll fluides et thème dark/light.

## Fonctionnalités

✓ **Angular 20** (dernière version)
✓ **Zoneless** (provideExperimentalZonelessChangeDetection)
✓ **Signaux** pour la réactivité
✓ **Dark/Light Mode** avec toggle dans le header
✓ **Animations scroll** (photo qui se déplace du centre vers la droite)
✓ **Composants standalone**
✓ **Control Flow** moderne (@for, @if)

## Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   └── services/
│   │   │       └── theme.service.ts
│   │   ├── shared/
│   │   │   └── components/
│   │   │       ├── header.component.ts
│   │   │       ├── header.component.html
│   │   │       └── header.component.scss
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   └── app.component.scss
│   ├── main.ts
│   └── styles.scss
└── package.json
```

## Installation

```bash
tar -xzf portfolio-angular.tar.gz
cd portfolio
npm install
npm start
```

L'application sera sur `http://localhost:4200`

## Personnalisation

### Changer les données
Modifier les signaux dans `app.component.ts` :
- `experiences` : vos expériences
- `references` : témoignages
- `blogs` : articles

### Thème
Les couleurs sont dans `styles.scss` via CSS variables :
- Dark mode : `--bg-primary: #000000`
- Light mode : `[data-theme="light"]`
- Accent : `--accent-color`

### Images
Remplacer `.image-portrait` par votre photo réelle.

## Build

```bash
npm run build
```

Fichiers dans `dist/portfolio/browser/`

## Technologies

- Angular 20.3.0
- TypeScript 5.9.2
- SCSS
- Signaux
- Zoneless
