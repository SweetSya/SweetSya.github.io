# SweetSya.github.io v2 (Vue 3 Multi-Page Redesign) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate `SweetSya.github.io` to a multi-page Vue 3 + Vue Router + Vite portfolio adopting the *Das Grüne* Acid Lime & Deep Charcoal aesthetic, featuring all 13 updated `.webp` projects, LinkedIn/CV profile data, bilingual ID/EN support, and automated GitHub Pages deployment.

**Architecture:** Lean Vue 3 (`<script setup>`) SPA with Vue Router 4 (`createWebHistory`), Tailwind CSS v4 (`@tailwindcss/vite`), reactive singleton `useLocale()` composable backed by modular data modules (`src/data/*`), native Vue gallery/lightbox components replacing legacy Swiper/LightGallery, lightweight GSAP ScrollTrigger reveals, and a Vite post-build `dist/404.html` copy deployed via GitHub Actions.

**Tech Stack:** Vue 3.5, Vue Router 4.5, Vite 6, Tailwind CSS 4.1 (`@tailwindcss/vite`), GSAP 3.13 (core + ScrollTrigger only), `lucide-vue-next`, Vitest + `@vue/test-utils` + `jsdom`.

**Spec:** [docs/superpowers/specs/2026-12-31-portfolio-v2-vue-redesign-design.md](../../specs/2026-12-31-portfolio-v2-vue-redesign-design.md)

## Global Constraints

- **Palette**: Acid Lime `#C6F926` (hover `#D4FF4D`, dark ink `#111111`), Canvas `#121212`, Surface `#1C1C1C`, Elevated `#262626`, Ink `#F5F5F5`, Muted `#9A9A9A`.
- **Fonts**: `Syne` (display 700/800), `Plus Jakarta Sans` (body 400–700), `JetBrains Mono` (meta/code 400/500).
- **Routes**: `/` (`HomeView`), `/about` (`AboutView`), `/projects` (`ProjectsView`), `/projects/:slug` (`ProjectDetailView`), `/contact` (`ContactView`), `/:pathMatch(.*)*` (`NotFoundView`).
- **Bilingual**: Default `'id'`, switchable to `'en'`, persisted under `localStorage` key `'lang'`.
- **Privacy (Non-negotiable)**:
  - `app.zerosevenlink.cloud` and `portal.zerosevenlink.cloud` (and substring `zerosevenlink`) MUST NOT appear anywhere in `src/`, `index.html`, or built `dist/`.
  - `zstow`, `flowtomasi`, and `slik-reader` have NO public external link buttons (`links: {}`).
  - `public/assets/proyek/cepatjadiweb/4.webp` MUST remain the redacted Multi-Server Setup image.
  - No confidential screenshots of JPAYROLL (ISO 27001).
- **Accessibility & Motion**: Every `target="_blank"` link includes `rel="noopener noreferrer"`; icon-only buttons/links have `aria-label`; all animations respect `prefers-reduced-motion: reduce`.
- **GitHub Pages**: `base: '/'` in `vite.config.js`; build emits `dist/404.html`; `dist/` added to `.gitignore` and deployed via `.github/workflows/deploy.yml`.

## Review Focus

1. **Corrupted or restricted `localStorage`**: Invalid `'lang'` value (e.g., `'fr'`) or throwing `Storage` API in strict private browsers must fall back to `'id'` without breaking mount (tested in Task 2).
2. **Invalid category query or project slug**: `/projects?category=unknown` must fall back to `'all'`, and `/projects/invalid-slug` must render clean recovery UI instead of throwing (tested in Task 6).
3. **Lightbox boundary wrap-around & scroll-lock cleanup**: Pressing `ArrowLeft` at index `0`, `ArrowRight` at last index, or unmounting `ImageLightbox` while open must wrap safely and always restore `document.body.style.overflow` (tested in Task 4).
4. **Zero privacy leaks**: Automated tests in Task 2 & Task 6 plus post-build grep in Task 7 guarantee `zerosevenlink` never ships and private projects never render external links.
5. **Direct deep-link landing & navbar theme**: Landing directly on `/about` or `/projects/cepatjadiweb` (via `dist/404.html` on GitHub Pages) must render dark navbar chrome immediately without flashing Acid Lime hero styles (tested in Task 1 & Task 3).

---

### Task 1: Project Scaffolding, Asset Migration & Vite Build Pipeline

**Files:**
- Modify: `package.json`, `.gitignore`, `index.html`
- Create: `vite.config.js`, `vitest.config.js`, `.github/workflows/deploy.yml`, `src/assets/styles/main.css`, `src/main.js`, `src/App.vue`, `public/assets/hero-art.webp`, `public/assets/og-image.webp`
- Move: `dist/assets/proyek/*`, `dist/assets/keterampilan/*`, `dist/assets/Sultan_Herrysan_CV.pdf`, root favicons → `public/`
- Remove: `webpack.config.js`, `tailwind.config.js`, `projects/index.html`, `src/script.js`, `src/gsap.js`, `src/data.js`, `src/style.css`, tracked legacy `dist/` files

**Interfaces:**
- Produces:
  - Vite build (`npm run build`) outputting `dist/index.html`, `dist/404.html`, and `dist/assets/*`
  - Vitest runner (`npm test`) configured with `jsdom` and `@` alias → `src/`
  - CSS design tokens (`--color-lime`, `--color-canvas`, `--color-surface`, `--font-display`, `--font-sans`, `--font-mono`) in `src/assets/styles/main.css`

- [ ] **Step 1: Migrate assets to `public/` and remove legacy v1 files**

Move `dist/assets/proyek`, `dist/assets/keterampilan`, and `dist/assets/Sultan_Herrysan_CV.pdf` to `public/assets/`. Move root `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png` to `public/`. Delete `webpack.config.js`, `tailwind.config.js`, `projects/`, old `dist/`, and legacy `src/{script,gsap,data}.js` + `src/style.css`.

- [ ] **Step 2: Generate bespoke `public/assets/hero-art.webp` and `public/assets/og-image.webp`**

Generate two high-craft visual assets matching the *Das Grüne* editorial aesthetic (no faces, abstract sculptural 3D forms harmonizing with Acid Lime `#C6F926` & Charcoal `#121212` for `hero-art.webp`, and a crisp 1200×630 Open Graph cover for `og-image.webp`), saved as optimized `.webp` files in `public/assets/`.

- [ ] **Step 3: Update `.gitignore` and `package.json`, then install dependencies**

Update `.gitignore` to include `node_modules`, `dist/`, `dist/assets/high-quality`, `/knowledge/`.
Replace `package.json` with `"type": "module"`, scripts (`dev`, `build`, `preview`, `test`), dependencies (`vue`, `vue-router`, `gsap`, `lucide-vue-next`), and devDependencies (`vite`, `@vitejs/plugin-vue`, `tailwindcss`, `@tailwindcss/vite`, `vitest`, `@vue/test-utils`, `jsdom`), then run `npm install`.

- [ ] **Step 4: Create `vite.config.js`, `vitest.config.js`, `.github/workflows/deploy.yml`, `index.html`, and `src/assets/styles/main.css`**

- `vite.config.js`: `base: '/'`, `@` alias to `./src`, plugins `[vue(), tailwindcss(), copy404Plugin()]` where `copy404Plugin` copies `dist/index.html` to `dist/404.html` on `closeBundle`.
- `vitest.config.js`: Vue plugin + `test.environment = 'jsdom'` + `@` alias.
- `.github/workflows/deploy.yml`: Trigger on `push` (`master`, `main`) and `workflow_dispatch`; Node 20; `npm ci && npm run build`; `actions/upload-pages-artifact@v3` (`./dist`) + `actions/deploy-pages@v4`.
- `index.html`: SEO meta, Open Graph & Twitter tags pointing to `/assets/og-image.webp`, JSON-LD `Person` schema, all `<link rel="icon">` / `apple-touch-icon` tags, Google Fonts (`Syne:wght@700;800`, `Plus+Jakarta+Sans:wght@400;500;600;700`, `JetBrains+Mono:wght@400;500`), `#app` root, and `<script type="module" src="/src/main.js">`.
- `src/assets/styles/main.css`: `@import "tailwindcss";`, `@theme` tokens from Global Constraints, base charcoal/ink styling, smooth marquee `@keyframes`, and `@media (prefers-reduced-motion: reduce)` rule.
- Minimal bootstrap `src/main.js` and placeholder `src/App.vue` to verify build.

- [ ] **Step 5: Verify Vite build and 404 SPA fallback**

Run: `npm run build && test -f dist/404.html && test -f dist/assets/proyek/cepatjadiweb/4.webp && test -f dist/assets/hero-art.webp && test -f dist/assets/og-image.webp`
Expected: Exit code 0; `dist/404.html` matches `dist/index.html`.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: scaffold Vue 3 + Vite + Tailwind v4 and migrate WebP assets to public/"
```

---

### Task 2: Bilingual Data Layer & `useLocale` Composable

**Files:**
- Create: `src/composables/useLocale.js`
- Create: `src/data/i18n.js`, `src/data/profile.js`, `src/data/experience.js`, `src/data/skills.js`, `src/data/projects.js`
- Test: `tests/data-and-locale.test.js`

**Interfaces:**
- Produces:
  - `useLocale()` → `{ locale: Ref<'id'|'en'>, setLocale(lang: string): void, toggleLocale(): void, t(key: string): string, pick<T>(obj: { id: T, en: T }): T }`
  - `profile` (identity, email, socials, motto, bio, education, honors/patent `EC002026004069`, cvUrl)
  - `experiences` (array of 6 reverse-chronological LinkedIn/CV roles with bilingual fields & optional confidentiality note)
  - `skillCategories` (array of categorized tech stack items with optional `icon` paths under `/assets/keterampilan/...`)
  - `projectCategories` (`all`, `saas`, `web`, `mobile`, `ai`, `iot`)
  - `projects` (array of 13 project objects: `{ slug, title, category, featured, status: { id, en }, year, role: { id, en }, summary: { id, en }, description: { id, en }, highlights: { id: string[], en: string[] }, stack: string[], links: { web?: string, github?: string }, images: string[] }`)
  - `getProjectBySlug(slug: string)` and `getAdjacentProjects(slug: string)` → `{ prev, next }`

- [ ] **Step 1: Write failing tests in `tests/data-and-locale.test.js`**

Write Vitest assertions covering:
1. `projects` contains exactly 13 projects with unique slugs (`cepatjadiweb`, `zstow`, `flowtomasi`, `borneokita`, `zstowing`, `rivies-bakery`, `koni-ketapang`, `attendance-app`, `nusantara-cert`, `iwash-indonesia`, `karunia-multifinance`, `slik-reader`, `esp32-monitor`).
2. Every project has `1 <= images.length <= 10`, all `.webp`, and every image path in `projects` and `skillCategories` exists on disk under `public/`.
3. Privacy checks: `JSON.stringify({ projects, profile, experiences })` does NOT match `/zerosevenlink/i`; `zstow`, `flowtomasi`, and `slik-reader` have `Object.keys(p.links).length === 0`.
4. `experiences` has 6 items starting with CepatJadiWeb.id (`Founder`) and Citilink Indonesia (`HCIS Developer`); `profile.honors` includes `EC002026004069`.
5. `useLocale()` defaults to `'id'`, switches to `'en'` and persists to `localStorage.getItem('lang')`, falls back to `'id'` when `localStorage` contains `'fr'`, and does not throw when `localStorage.getItem`/`setItem` throws.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/data-and-locale.test.js`
Expected: FAIL (modules not found).

- [ ] **Step 3: Implement `src/data/*.js` and `src/composables/useLocale.js`**

Populate all 5 data files directly from the validated spec and `knowledge/content-and-profile.md` (both crisp Indonesian and English copy, accurate LinkedIn dates & details, architecture highlights for CepatJadiWeb/ZSTow/Borneo Kita/Flowtomasi, and verified `.webp` paths). Implement `useLocale()` with safe `try/catch` around `localStorage` and validation against `['id', 'en']`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/data-and-locale.test.js`
Expected: PASS (all assertions green).

- [ ] **Step 5: Commit**

```bash
git add src/data src/composables/useLocale.js tests/data-and-locale.test.js
git commit -m "feat: add bilingual data layer, 13 WebP projects, and useLocale composable"
```

---

### Task 3: Vue Router, Global Chrome (`AppNavbar`, `CtaBanner`, `AppFooter`) & `NotFoundView`

**Files:**
- Create: `src/router/index.js`, `src/components/AppNavbar.vue`, `src/components/CtaBanner.vue`, `src/components/AppFooter.vue`, `src/views/NotFoundView.vue`
- Modify: `src/App.vue`, `src/main.js`
- Test: `tests/router-and-chrome.test.js`

**Interfaces:**
- Consumes: `useLocale()`, `profile`, `getProjectBySlug(slug)` from Task 2
- Produces:
  - `router` (exported default from `src/router/index.js`) with named routes `home`, `about`, `projects`, `project-detail`, `contact`, `not-found`
  - `AppNavbar.vue` (adaptive lime/dark bar depending on `route.name === 'home'` and scroll position)
  - `CtaBanner.vue` (Acid Lime banner with Talk Now → `/contact` & Download CV)
  - `AppFooter.vue` (centered `SweetSya` Acid Lime wordmark, social links, copyright)
  - `NotFoundView.vue` (404 recovery page linking back to `/` and `/projects`)

- [ ] **Step 1: Write failing tests in `tests/router-and-chrome.test.js`**

Test with `createMemoryHistory` + `@vue/test-utils`:
1. Route `/` renders `AppNavbar` in hero-lime mode (`data-theme="lime"`) at `scrollY = 0`, while landing directly on `/about` or `/projects/cepatjadiweb` renders `AppNavbar` in dark mode (`data-theme="dark"`).
2. Clicking the language toggle button in `AppNavbar` switches `locale` between `'id'` and `'en'` and updates visible nav labels.
3. Navigating to `/some-missing-page` renders `NotFoundView` with a link back to `/`.
4. All external links in `AppFooter` and `AppNavbar` have `rel="noopener noreferrer"`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/router-and-chrome.test.js`
Expected: FAIL.

- [ ] **Step 3: Implement `src/router/index.js`, global chrome components, `NotFoundView.vue`, `App.vue`, and `main.js`**

Configure `createRouter` with `createWebHistory(import.meta.env.BASE_URL)` (plus exported `routes` array so tests can mount with `createMemoryHistory`), `scrollBehavior` handling `#hash` and top reset, and `afterEach` updating `document.title` based on route meta + locale. Implement `AppNavbar.vue`, `CtaBanner.vue`, `AppFooter.vue`, and `NotFoundView.vue` honoring the *Das Grüne* Acid Lime / Charcoal system. Wire `App.vue` with `<AppNavbar />`, `<RouterView>` with subtle fade transition, and `<AppFooter />`. (Provide minimal stub views for `HomeView`, `AboutView`, `ProjectsView`, `ProjectDetailView`, `ContactView` if needed until Tasks 5–6 replace them.)

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/router-and-chrome.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/router src/components/AppNavbar.vue src/components/CtaBanner.vue src/components/AppFooter.vue src/views src/App.vue src/main.js tests/router-and-chrome.test.js
git commit -m "feat: add Vue Router configuration, adaptive navbar, footer, CTA banner, and 404 view"
```

---

### Task 4: Interactive & Media Components (`MarqueeStrip`, `ServiceRowList`, `ProjectCard`, `ProjectGallery`, `ImageLightbox`)

**Files:**
- Create: `src/components/MarqueeStrip.vue`, `src/components/ServiceRowList.vue`, `src/components/ProjectCard.vue`, `src/components/ProjectGallery.vue`, `src/components/ImageLightbox.vue`
- Test: `tests/media-components.test.js`

**Interfaces:**
- Consumes: `useLocale()` from Task 2; `router` routes (`projects`, `project-detail`) from Task 3
- Produces:
  - `MarqueeStrip.vue`: props `{ items: string[] }`
  - `ServiceRowList.vue`: props `{ services: Array<{ id, category, title: {id,en}, subtitle: {id,en}, previewImage: string }> }`
  - `ProjectCard.vue`: props `{ project: Project, variant?: 'bento' | 'grid' }`
  - `ProjectGallery.vue`: props `{ images: string[], title: string }` (embeds `ImageLightbox`)
  - `ImageLightbox.vue`: props `{ images: string[], modelValue: number | null, title: string }`, emits `update:modelValue`

- [ ] **Step 1: Write failing tests in `tests/media-components.test.js`**

Test:
1. `ImageLightbox`: when `modelValue = 0` with 3 images, renders `1 / 3` and locks `document.body.style.overflow = 'hidden'`.
2. Keyboard `ArrowLeft` at index `0` emits `update:modelValue` with `2` (wrap-around); `ArrowRight` at index `2` emits `0`; `Escape` emits `null`.
3. Unmounting `ImageLightbox` while open restores `document.body.style.overflow = ''`.
4. `ProjectGallery`: clicking thumbnail 2 updates the active preview image; clicking main preview opens `ImageLightbox` at that index.
5. `ServiceRowList`: hovering/focusing a row marks it active and exposes the link to `/projects?category=<category>`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/media-components.test.js`
Expected: FAIL.

- [ ] **Step 3: Implement all 5 components**

Craft each component with exact *Das Grüne* visual fidelity:
- `MarqueeStrip.vue`: duplicated seamless flex track with Acid Lime uppercase `Syne` typography and `✦` separators.
- `ServiceRowList.vue`: full-width interactive rows with smooth floating rounded `.webp` preview card + square Acid Lime `↗` CTA button on active/hover state (plus touch-friendly click on mobile).
- `ProjectCard.vue`: supports `'bento'` (tall/wide editorial showcase with hover overlay & corner Acid Lime `↗` badge) and `'grid'` (structured card with cover, status badge, title, summary, stack chips).
- `ProjectGallery.vue` & `ImageLightbox.vue`: accessible keyboard/swipe gallery + Teleport fullscreen modal with clean lifecycle cleanup on `onUnmounted`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/media-components.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/MarqueeStrip.vue src/components/ServiceRowList.vue src/components/ProjectCard.vue src/components/ProjectGallery.vue src/components/ImageLightbox.vue tests/media-components.test.js
git commit -m "feat: add MarqueeStrip, ServiceRowList, ProjectCard, ProjectGallery, and ImageLightbox"
```

---

### Task 5: Home Page (`HomeView.vue` — *Das Grüne* Adaptation)

**Files:**
- Modify: `src/views/HomeView.vue`
- Test: `tests/home-view.test.js`

**Interfaces:**
- Consumes: `useLocale()`, `profile`, `projects`, `projectCategories` (Task 2); `MarqueeStrip`, `ServiceRowList`, `ProjectCard`, `CtaBanner` (Tasks 3–4)
- Produces: Complete `/` landing experience matching the 6 sections of the spec

- [ ] **Step 1: Write failing tests in `tests/home-view.test.js`**

Test:
1. Renders Acid-Lime hero with Sultan Herrysan branding, badge pills (`Full Stack Engineer`, `Founder @ CepatJadiWeb.id`, `EC002026004069`), hero showcase visual (`/assets/hero-art.webp`), and CTA link to `/projects`.
2. Renders `MarqueeStrip`, `ServiceRowList` (4 rows), editorial statement block, Best Projects bento grid, and `CtaBanner`.
3. Clicking a Best Projects category filter pill updates the displayed featured projects accurately.
4. Switching locale from `'id'` to `'en'` updates hero headline and statement block copy immediately.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/home-view.test.js`
Expected: FAIL.

- [ ] **Step 3: Implement `src/views/HomeView.vue`**

Build all 6 sections with bold *Das Grüne* composition, responsive breakpoints (mobile → desktop), interactive hero featured-work pill switcher (CepatJadiWeb.id / ZSTow / Flowtomasi), and tasteful GSAP `ScrollTrigger` reveal animations guarded by `prefers-reduced-motion` and cleaned up with `gsap.context().revert()` in `onUnmounted`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/home-view.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/views/HomeView.vue tests/home-view.test.js
git commit -m "feat: implement HomeView adopting Das Grüne Acid-Lime & Charcoal layout"
```

---

### Task 6: About, Projects Catalog, Project Detail & Contact Views

**Files:**
- Modify: `src/views/AboutView.vue`, `src/views/ProjectsView.vue`, `src/views/ProjectDetailView.vue`, `src/views/ContactView.vue`
- Test: `tests/secondary-views.test.js`

**Interfaces:**
- Consumes: `useLocale()`, `profile`, `experiences`, `skillCategories`, `projects`, `projectCategories`, `getProjectBySlug`, `getAdjacentProjects` (Task 2); `ProjectCard`, `ProjectGallery`, `CtaBanner` (Tasks 3–4)
- Produces: Full implementations of `/about`, `/projects`, `/projects/:slug`, and `/contact`

- [ ] **Step 1: Write failing tests in `tests/secondary-views.test.js`**

Test:
1. `AboutView`: renders all 6 LinkedIn/CV work experiences (Founder CepatJadiWeb.id, HCIS Developer Citilink Indonesia, R&D Java Consulting Indonesia, Freelance, PT Karunia Multifinance, Ruangguru MSIB), Universitas Dinamika education, Kemenkumham patent `EC002026004069`, and categorized tech stack.
2. `ProjectsView`: renders all 13 projects by default; filters when `?category=saas` is present; falls back to `'all'` (13 projects) when `?category=unknown` is passed.
3. `ProjectDetailView`:
   - For `slug = 'zstow'`: renders 5 `.webp` images and **zero** external `<a>` buttons with `target="_blank"`.
   - For `slug = 'cepatjadiweb'`: renders live link `https://cepatjadiweb.id/`, 6 `.webp` images, and multi-server / Cron Sync / SFTP highlights.
   - For `slug = 'nonexistent'`: renders recovery UI linking back to `/projects` without throwing.
4. `ContactView`: clicking Copy Email copies `herrysans12@gmail.com` and shows copied feedback; renders 4 social rows and `mailto:` composer.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/secondary-views.test.js`
Expected: FAIL.

- [ ] **Step 3: Implement `AboutView.vue`, `ProjectsView.vue`, `ProjectDetailView.vue`, and `ContactView.vue`**

Implement all 4 pages matching the Acid Lime & Charcoal editorial design system, full ID/EN reactivity, responsive layouts, keyboard accessibility, and strict privacy rules.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/secondary-views.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/views/AboutView.vue src/views/ProjectsView.vue src/views/ProjectDetailView.vue src/views/ContactView.vue tests/secondary-views.test.js
git commit -m "feat: implement About, Projects, ProjectDetail, and Contact views"
```

---

### Task 7: Documentation Update, Full Verification & Visual QA

**Files:**
- Modify: `readme.md`
- Update (gitignored): `knowledge/README.md`, `knowledge/architecture.md`

- [ ] **Step 1: Update `readme.md` for v2 Vue 3 + Vite + GitHub Actions**

Document the new tech stack, local dev/test/build commands, multi-page routes, and GitHub Pages Actions workflow.

- [ ] **Step 2: Run full automated test suite, production build, and privacy verification**

Run:
```bash
npm test && npm run build && test -f dist/404.html && ! grep -ri "zerosevenlink" src/ dist/ index.html
```
Expected: All Vitest tests PASS, `vite build` succeeds cleanly, `dist/404.html` exists, and `grep` finds zero matches for `zerosevenlink`.

- [ ] **Step 3: Visual & Interactive QA in rendered browser (Desktop 1440px & Mobile 390px)**

Start `npm run preview`, inspect rendered routes (`/`, `/about`, `/projects`, `/projects/cepatjadiweb`, `/projects/zstow`, `/contact`, `/404-test`), verify Acid Lime hero contrast, marquee, service row hover preview, bento grid, ID/EN toggle persistence, Lightbox keyboard nav, and redacted `cepatjadiweb/4.webp`. Fix any visual/layout polish issues found before final verification.

- [ ] **Step 4: Final commit**

```bash
git add readme.md
git commit -m "docs: update README for SweetSya.github.io v2 Vue 3 architecture"
```
