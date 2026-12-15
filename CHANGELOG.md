# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-14

Platform modernisation. No features removed. Apart from the fixes below, the visible differences are that themed PrimeReact buttons and inputs now render as the theme intends (see Changed).

### Changed

- **Next.js** 15.3 → 16.5, **React** 19.0 → 19.3, **TypeScript** 5 → 6, **ESLint** 9 → 10 with the native flat config.
- **Tailwind CSS** 3.4 → 4.3 with CSS-first configuration; `tailwind.config.ts` removed.
- Node 26 pinned in `.nvmrc` and `netlify.toml`; `engines.node` is `>=24`.
- PrimeReact styles load into a dedicated `prime` cascade layer, so themed buttons and inputs render as the theme intends.
- Background and icon images converted to WebP and resized: 7.6 MB → 0.1 MB. `favicon.ico`, `icon.png` and `apple-icon.png` are now real, correctly sized icons instead of three copies of a 1.3 MB PNG.
- `sitemap.xml` is generated from `src/app/sitemap.ts` and points at the real deployment.
- README rewritten to match the code.

### Added

- GitHub Actions CI (lint, typecheck, tests, build) and Dependabot.
- Vitest + React Testing Library suite (63 tests).
- `useMounted` hook; `generateGlassStyle` / `generateGlassCSS` utilities.

### Fixed

- A gradient angle of 0° rendered as 45°.
- Quick-colour swatches could add a sixth colour stop.
- `hexToRgba` returned `NaN` for three-digit hex.
- Hydration mismatch on pages that read saved items from `localStorage`.
- The page tree remounted once after hydration because the theme provider was added late.
- Placeholder profile links on the About page.

### Removed

- Unused dependencies: `next-i18next`, `react-hook-form`, `@hookform/resolvers`, `zod`, `sass`, `autoprefixer`, `@eslint/eslintrc`.
- Unused files: `src/styles/components.scss`, `public/themes/`.

### Security

- `npm audit`: 21 findings (3 critical, 9 high) → 0.

## [1.0.0] - 2024-12-19

### 🎉 Major Release - Complete Design System

#### ✨ Added

- **Comprehensive Component Customization System**

  - New `/components` page with full PrimeReact component customization
  - 12 supported component types: Card, Carousel, Accordion, Panel, Fieldset, TabView, DataTable, Chart, Button, Input, Dropdown, Slider
  - Real-time component preview with live updates
  - Sticky customization panel with organized sections
  - CSS code generation for all customizations
  - Component save/restore system with localStorage

- **Advanced Customization Controls**

  - **Colors**: Background, text, border, primary colors with color pickers
  - **Typography**: Font family, size, weight, line height controls
  - **Spacing**: Padding, margin, border radius customization
  - **Effects**: Shadow, opacity, blur, animations, transitions
  - **Layout**: Width, height, max dimensions
  - **Content**: Title and description editing

- **Enhanced Home Page Features**

  - Fixed toast spam issue with debounced glass effect controls
  - Interactive quick start items with smooth scroll navigation
  - Improved gradient builder with better UX
  - Enhanced glassmorphism preview with save functionality

- **Animation System**

  - CSS animations: fadeIn, slideUp, scaleIn, bounce
  - Customizable animations for components
  - Smooth transitions throughout the app

- **Improved Navigation**
  - Added Components page to sidebar navigation
  - Better responsive design for mobile and desktop

#### 🔧 Technical Improvements

- **Type Safety**: Comprehensive TypeScript interfaces for component system
- **Performance**: Debounced updates, optimized builds, efficient state management
- **Build System**: Fixed Tailwind CSS v4 compatibility issues
- **Error Handling**: Resolved React key conflicts and CSS parsing errors

#### 🎨 UI/UX Enhancements

- **Responsive Design**: Mobile-first approach with full responsive support
- **Theme Integration**: Proper PrimeReact theming with next-themes
- **Accessibility**: Improved keyboard navigation and screen reader support
- **Visual Feedback**: Immediate preview of all changes

#### 🛠 Developer Experience

- **Code Organization**: Modular component structure with proper separation of concerns
- **Documentation**: Comprehensive type definitions and component interfaces
- **Build Process**: Optimized for production with proper error handling

---

## [0.1.0] - 2024-12-19

### 🚀 Initial Release

#### ✨ Added

- **Core Application Structure**

  - Next.js 15 with TypeScript and Tailwind CSS
  - PrimeReact UI library integration
  - Responsive layout with sidebar navigation
  - Dark/light theme switching

- **Gradient Builder**

  - Live gradient preview with real-time updates
  - Color picker controls with hex input
  - Direction selection (linear/radial)
  - Angle control for linear gradients
  - Quick color palette with predefined colors
  - CSS code generation
  - Save functionality with localStorage

- **Glassmorphism Preview**

  - Blur and opacity controls
  - Real-time glass effect preview
  - CSS code generation
  - Save functionality

- **Pages**

  - Home page with gradient builder and glass preview
  - Saved items page with filtering and sorting
  - About page with app information and tech stack

- **Components**

  - Reusable GradientCard component
  - GlassPreview component
  - PageWrapper with cosmic background
  - Sidebar with theme toggle

- **Utilities**
  - Gradient generation utilities
  - Local storage hooks
  - Type definitions
  - Constants and configuration

#### 🎨 Design Features

- **Cosmic Background**: Animated gradient background
- **Modern UI**: Clean, minimalist design with glassmorphic effects
- **Responsive**: Mobile-first design approach
- **Theming**: Dark and light mode support

#### 🛠 Technical Stack

- **Framework**: Next.js 15.3.5 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4.0
- **UI Library**: PrimeReact 10.9.6
- **Icons**: PrimeIcons 7.0.0
- **Layout**: PrimeFlex 4.0.0
- **Theming**: next-themes 0.4.6
- **Forms**: React Hook Form 7.60.0
- **Validation**: Zod 3.25.74
