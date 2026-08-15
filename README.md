# Tkachenko CV

A personal CV / portfolio website for Kirill Tkachenko, Frontend Developer & DevOps Engineer.

🔗 **Live site:** https://<your-github-username>.github.io/Tkachenko_CV/

## Features

- **Multi-page layout** - Home, Projects, Experience, and Contact pages with client-side routing
- **Bilingual (RU/EN)** - language toggle with a lightweight translation dictionary
- **Light / dark theme** - toggle with preference persisted to `localStorage`
- **Responsive design** - built with Tailwind CSS
- **Auto-deploy** - GitHub Actions workflow builds and publishes to GitHub Pages on every push to `main`

## Tech Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) - build tool and dev server
- [React Router](https://reactrouter.com/) - client-side routing
- [Tailwind CSS](https://tailwindcss.com/) - styling
- [Lucide React](https://lucide.dev/) - icons
- ESLint - linting

## Project Structure

```
src/
├── components/       # Layout, Navigation, Footer, Theme/Language toggles
├── context/          # ThemeContext, LanguageContext (React Context providers)
├── lib/              # Utility functions
├── pages/            # Home, Projects, Experience, Contact
├── types/            # Shared TypeScript types
├── App.tsx           # Route definitions
└── main.tsx          # App entry point
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the Vite dev server with hot module reloading.

### Build

```bash
npm run build
```

Builds the production bundle to `dist/`.

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Deployment

The site auto-deploys to **GitHub Pages** via `.github/workflows/deploy.yml` on every push to `main`:

1. Installs dependencies and runs `npm run build`
2. Copies `dist/index.html` to `dist/404.html` (SPA fallback for client-side routing)
3. Publishes `dist/` to the `gh-pages` branch

The Vite `base` path is set in `vite.config.ts` to `/Tkachenko_CV/` - update this if the repository name changes.

## Customization

- **Personal info / text:** edit the translation strings in `src/context/LanguageContext.tsx`
- **Theme colors:** `tailwind.config.js`
- **Projects & experience content:** `src/pages/Projects.tsx` and `src/pages/Experience.tsx`

## License

Personal project - all rights reserved.
