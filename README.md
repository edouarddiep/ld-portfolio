# Lydie Diep — Portfolio

Portfolio éditorial d'une page pour Lydie Diep, Global E-Commerce Content &
Activation Manager chez Chopard. Angular 20, standalone, zoneless, sans
dépendance d'animation tierce.

Le contenu provient du CV PDF et du profil LinkedIn, conservés hors dépôt dans
`design/sources/` (ignoré par git : données personnelles). Il est centralisé dans
`src/app/core/data/profile.data.ts`.

## Le principe d'animation

Toute la mise en scène d'ouverture dépend d'une seule valeur : `--p`, la
progression du scroll entre 0 (portrait plein cadre) et 1 (le texte a pris le
dessus). Elle est écrite sur `documentElement` par `ScrollStageService` dans une
boucle `requestAnimationFrame` amortie, jamais dans un signal — la détection de
changement n'est donc pas sollicitée à chaque frame.

Comme `--p` est une **fonction pure de `window.scrollY`**, l'animation est
réversible par construction : remonter la page ramène exactement le portrait au
premier plan, sans machine à états ni animation « one-shot ».

Le CSS dérive de `--p` trois sous-progressions (`--pa`, `--pb`, `--pc`) pour
décaler les actes :

| Progression | Ce qui se passe |
| --- | --- |
| 0 → 0.30 | Le portrait occupe le cadre, le nom le traverse en `mix-blend-mode: difference` |
| 0.16 → 0.78 | Le portrait recule, rétrécit et dérive à droite ; le nom géant passe le relais au bandeau d'en-tête |
| 0.50 → 1 | Le voile se referme, le portrait devient ambiant, la colonne de texte domine |

Autres mécaniques :

- **`--depth`** : progression du document entier, utilisée par la jauge du sommaire latéral.
- **`--mx` / `--my`** : position du pointeur normalisée (-1 → 1), amortie, pour une parallaxe de quelques pixels.
- **`--intro`** : propriété enregistrée via `@property`, animée au chargement. Elle se **multiplie** aux opacités pilotées par le scroll au lieu de les écraser, ce qui permet de composer intro et scroll sur un même élément.
- **`RevealDirective`** : `IntersectionObserver` + classe `.is-revealed`, avec délai en cascade.
- **`ChapterSpyDirective`** : met en évidence le chapitre courant dans le sommaire.
- Le paragraphe de profil s'éclaire mot à mot via `animation-timeline: view()`, sous `@supports` (repli : texte pleinement lisible).

`prefers-reduced-motion` court-circuite l'amortissement et la parallaxe, et
neutralise les animations d'entrée.

## Palette

Reprise du CV PDF : encre bleu nuit `#13192B`, accent pêche chaud `#DFB999`,
papier grège `#EAEAE6`, secondaire bleu-gris `#A9B5C4`. Le thème sombre s'appuie
sur le bleu nuit du CV (`#171D2C`) plutôt que sur du noir, et le portrait reçoit
une teinte chaude (`sepia` + `hue-rotate`) accordée à l'accent.

## Structure

```
src/app
├── core
│   ├── data/profile.data.ts        contenu du CV et du LinkedIn
│   ├── models/profile.model.ts
│   ├── directives/                 reveal, chapter-spy
│   └── services/                   scroll-stage, theme
├── features/portfolio
│   ├── portfolio.routes.ts
│   ├── portfolio-page/             assemblage des chapitres
│   ├── stage/                      portrait + typographie
│   └── chapter/                    section éditoriale générique
└── shared/components               header, scroll-rail
```

## Images

`design/portrait-source.png` est le master. Les variantes servies sont générées
dans `public/img/` (WebP, 800 → 2400 px, recadrées sur la boîte englobante alpha) :

```bash
python3 - <<'PY'
from PIL import Image
im = Image.open('design/portrait-source.png')
l, t, r, b = im.getchannel('A').getbbox()
pad = int((r - l) * 0.02)
im.crop((l - pad, t - pad, r + pad, b + pad)).save('/tmp/crop.png')
PY
for w in 800 1200 1800 2400; do
  sips --resampleWidth $w /tmp/crop.png --out /tmp/p-$w.png
  cwebp -q 70 -alpha_q 80 -m 6 -sharp_yuv /tmp/p-$w.png -o public/img/portrait-$w.webp
done
```

## Commandes

```bash
npm start          # serveur de développement
npm run build      # build de production
```
