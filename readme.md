# SweetSya.github.io — Portfolio v2

Personal portfolio website for **Sultan Hakim Herrysan (`SweetSya`)** — Full Stack Engineer & Founder of [CepatJadiWeb.id](https://cepatjadiweb.id/).

> **Live Site:** [https://sweetsya.github.io](https://sweetsya.github.io)

## Tech Stack

- **Vue 3** (`<script setup>`) & **Vue Router 4** (multi-page SPA with `createWebHistory`)
- **Vite 6** + automatic `dist/404.html` SPA fallback for GitHub Pages
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP** (`ScrollTrigger` entrance animations respecting `prefers-reduced-motion`)
- **Lucide Icons** (`lucide-vue-next`)
- **Vitest** + `@vue/test-utils` (`jsdom`)

## Pages & Features

- `/` — **Home**: Acid Lime & Deep Charcoal editorial hero, kinetic marquee, interactive capabilities showcase, statement block, filterable bento projects grid, and CTA banner.
- `/about` — **About & Experience**: Personal narrative, reverse-chronological work timeline, education, Kemenkumham RI Copyright Patent (`EC002026004069`), and categorized tech stack.
- `/projects` — **All Projects**: Filterable archive of 13 `.webp`-optimized projects synced with URL query `?category=...`.
- `/projects/:slug` — **Project Detail**: Architecture highlights, native Vue gallery + keyboard/touch fullscreen lightbox, and Prev/Next navigation.
- `/contact` — **Contact / Let's Talk**: One-click email copy, social directory, CV download, and `mailto:` quick message composer.
- **Bilingual (`ID` / `EN`)**: Reactive language switcher persisted in `localStorage`.

## Development Commands

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Run automated test suite
npm test

# Production build (emits dist/index.html + dist/404.html)
npm run build

# Preview production build locally
npm run preview
```

## Deployment

Automated deployment to GitHub Pages is configured in [.github/workflows/deploy.yml](.github/workflows/deploy.yml). Every push to `master` or `main` runs `npm test` and `npm run build`, verifies `dist/404.html`, and deploys `./dist` to GitHub Pages.

> **GitHub Repo Setting:** Under *Settings → Pages → Build and deployment*, set Source to **GitHub Actions**.

## Contact

- Email: `herrysans12@gmail.com`
- LinkedIn: [Sultan Herrysan](https://www.linkedin.com/in/sultan-herrysan-706b47176/)
- GitHub: [@SweetSya](https://github.com/SweetSya)
- Venture: [CepatJadiWeb.id](https://cepatjadiweb.id/)
