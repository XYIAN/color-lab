# Color Lab

[![CI](https://github.com/XYIAN/color-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/XYIAN/color-lab/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A browser-based playground for building CSS gradients and glassmorphism effects, and for restyling PrimeReact components, with live preview and copy-ready CSS. Everything runs client-side; saved items live in `localStorage`.

**Live demo:** https://bubble-lab.netlify.app

## Features

**Gradient builder** (`/`)

- Linear and radial gradients with two to five colour stops
- Angle slider (0–360°) plus preset angles
- Colour pickers, hex input, a quick-colour palette and a randomiser
- Generated `background:` CSS, with save to a local collection

**Glassmorphism preview** (`/`)

- Backdrop blur (0–50px) and opacity (0–1) controls over a sample background
- Generated `backdrop-filter` / `background-color` / `border` CSS

**Component Lab** (`/components`)

- Twelve PrimeReact component types: Card, Carousel, Accordion, Panel, Fieldset, TabView, DataTable, Chart, Button, Input, Dropdown, Slider
- Controls for colours, typography, spacing, effects, layout and content, with a live preview and generated CSS
- Save customised components locally

**Saved collection** (`/saved`)

- Filter by type, sort by date or name, copy CSS, delete, clear all

**Also:** light and dark themes, responsive layout with a mobile drawer, and a small easter egg on the 404 page.

## Tech stack

| Area      | Choice                                                        |
| --------- | ------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript 6    |
| UI        | PrimeReact 10, PrimeIcons, PrimeFlex                          |
| Styling   | Tailwind CSS 4 (CSS-first config in `src/app/globals.css`)    |
| Theming   | next-themes                                                   |
| Testing   | Vitest, React Testing Library, jsdom                          |
| Tooling   | ESLint 10 (flat config), Prettier, GitHub Actions, Dependabot |
| Runtime   | Node 26 (`.nvmrc`); `engines` allows Node 24+                 |

## Getting started

```bash
git clone https://github.com/XYIAN/color-lab.git
cd color-lab
nvm use        # Node 26, from .nvmrc
npm ci
npm run dev    # http://localhost:3000
```

No environment variables are required.

## Scripts

| Command                 | What it does               |
| ----------------------- | -------------------------- |
| `npm run dev`           | Start the dev server       |
| `npm run build`         | Production build           |
| `npm start`             | Serve the production build |
| `npm run lint`          | ESLint                     |
| `npm run typecheck`     | `tsc --noEmit`             |
| `npm test`              | Run the Vitest suite once  |
| `npm run test:watch`    | Vitest in watch mode       |
| `npm run test:coverage` | Vitest with V8 coverage    |

CI runs lint, typecheck, tests and build on every pull request and on pushes to `main`.

## Project structure

```
src/
├── app/                  # Routes: /, /components, /saved, /about, not-found
│   ├── globals.css       # Tailwind theme tokens, cascade layers, global styles
│   ├── layout.tsx        # Root layout, fonts, metadata
│   └── sitemap.ts        # Generated sitemap.xml
├── components/
│   ├── common/           # GradientCard, GlassPreview
│   ├── components/       # Component Lab: selector, preview, customisation panel
│   ├── home/             # GradientBuilder
│   └── layout/           # PageWrapper, Sidebar
├── constants/            # App constants, storage keys, links
├── hooks/                # useLocalStorage, useMounted
├── lib/providers/        # PrimeReact and theme providers
├── types/                # Shared TypeScript types
└── utils/                # Gradient and glass CSS generation, colour helpers
```

Tests sit next to the code they cover as `*.test.ts(x)`.

## Why PrimeReact 10

PrimeReact 11 moved from MIT to PrimeTek's commercial licence and needs a licence key at build time. This project is MIT and has no secrets, so it stays on the MIT-licensed, maintained 10.x line (`v10-stable`). Dependabot is configured to skip PrimeReact major versions.

## How styling is layered

PrimeReact ships its own theme CSS, and Tailwind 4's preflight resets padding and margin on every element. `globals.css` declares the cascade order explicitly:

```css
@layer theme, base, prime, primereact, components, utilities;
```

PrimeReact, PrimeIcons and PrimeFlex are imported into the `prime` layer, and `primereact` is the layer PrimeReact injects its structural CSS into at runtime. Both override the reset and sit below Tailwind utilities. One caveat: PrimeFlex utilities are `!important`, so where a class name exists in both (`p-4`, `px-8`), PrimeFlex's value applies.

## Deployment

The repo is linked to Netlify, which builds `main` and creates a deploy preview for each pull request. [`netlify.toml`](netlify.toml) pins the build to Node 26. Any host that runs Next.js works; there is no server-side state.

## Contributing

1. Fork and create a feature branch.
2. `npm run lint && npm run typecheck && npm test && npm run build` should pass.
3. Open a pull request with a [conventional commit](https://www.conventionalcommits.org/) title.

## License

[MIT](LICENSE)
