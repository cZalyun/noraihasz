# noraihasz.com

Personal website for **Ihász Nóra** — journalist, communication consultant, and content creator. Built as a modern, static-first frontend application with bilingual support (Hungarian / English), dark mode, and automatic deployment to GitHub Pages.

**Live:** [noraihasz.com](https://www.noraihasz.com)

## Tech Stack

- **[Astro 6](https://astro.build/)** — static site generator, zero client JS by default
- **[Tailwind CSS 4](https://tailwindcss.com/)** — utility-first styling via `@tailwindcss/vite`
- **TypeScript** — strict mode throughout
- **GitHub Actions** — automatic build & deploy on push to `main`

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server at localhost:4321
npm run dev

# Type-check
npm run lint

# Production build to ./dist
npm run build

# Preview production build locally
npm run preview

# Format all files
npm run format
```

Requires **Node.js 22+**.

## Project Structure

```
src/
├── components/       # Reusable Astro components (Header, Footer, Hero, etc.)
├── config/           # Site-wide configuration
│   ├── site.config.ts        # Domain, contact info, feature flags, image paths
│   └── navigation.config.ts  # Routes, slugs, language-aware URL mapping
├── data/             # Structured content data
│   ├── portfolio.ts          # 6 categories, 77 articles with images
│   ├── services.ts           # Service descriptions
│   ├── testimonials.ts       # Client testimonials
│   └── atelier.ts            # Atelier event data
├── i18n/             # Translations
│   ├── hu.ts                 # Hungarian (default)
│   └── en.ts                 # English
├── layouts/
│   └── Layout.astro          # Base HTML layout with theme & transitions
├── pages/            # File-based routing
│   ├── index.astro           # Hungarian homepage
│   ├── rolam.astro           # About (HU)
│   ├── szolgaltatasok.astro  # Services (HU)
│   ├── portfolio/            # Portfolio index + [category] dynamic routes
│   ├── atelier.astro         # Atelier (HU)
│   ├── kapcsolat.astro       # Contact (HU)
│   ├── en/                   # English mirror of all pages
│   └── 404.astro             # Not found page with redirect
└── styles/
    └── global.css            # Tailwind imports, color palette, dark mode config
public/
├── images/
│   ├── content/      # Hero, services, atelier photos
│   ├── general/      # Avatar
│   ├── og/           # Open Graph images
│   └── portfolio/    # 77 article thumbnails across 6 category folders
├── favicon.svg
└── robots.txt
```

## Features

- **Bilingual (HU/EN)** — Astro's built-in i18n routing with `prefixDefaultLocale: false`. Hungarian paths are root-level (`/rolam`), English paths are prefixed (`/en/about`). Language switcher translates portfolio category slugs correctly.
- **Dark / Light Mode** — Respects `prefers-color-scheme` by default, with manual override persisted to `localStorage`. Survives Astro view transitions via `astro:before-swap`.
- **SEO** — Open Graph + Twitter Card meta, JSON-LD structured data, canonical URLs, `hreflang` alternates, auto-generated sitemap, `robots.txt`.
- **View Transitions** — Astro `<ClientRouter />` for smooth page-to-page navigation.
- **Scroll Animations** — `IntersectionObserver`-based reveal effects.
- **Portfolio** — 6 categories (Body, Soul, Gastronomy, Fashion, Travel, Portrait) with 77 articles, each with square thumbnail and external link.
- **Configurable** — Feature flags in `site.config.ts` control which sections are active. Adding a language requires adding a translation file and updating the locale array.

## Deployment

Pushes to `main` trigger the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds with `withastro/action@v3` and deploys to GitHub Pages. The custom domain is configured via the repository's Pages settings.

## License

All content, images, and text are property of Ihász Nóra. Code is available for reference.
