# Design Specification — SweetSya.github.io v2 (Vue 3 Multi-Page Redesign)

- **Date**: 2026-12-31
- **Branch**: `v2`
- **Owner**: Sultan Hakim Herrysan (`SweetSya`)
- **Target Host**: GitHub Pages (`https://sweetsya.github.io/`)

---

## 1. Purpose & Success Criteria

### Objective
Rebuild `SweetSya.github.io` from its legacy Vanilla JS + Webpack setup into a modern, fast, multi-page **Vue 3 + Vue Router + Vite** portfolio website, adopting the bold visual language of the *Das Grüne* reference template (Acid Lime `#C6F926` + Deep Charcoal `#121212` + expressive neo-editorial typography) tailored to Sultan Hakim Herrysan's personal engineering brand.

### Success Criteria
1. All 5 primary routes (`/`, `/about`, `/projects`, `/projects/:slug`, `/contact`) plus catch-all 404 route work smoothly in both local dev and GitHub Pages production (including direct loads and browser refreshes on nested routes via `404.html` SPA fallback).
2. Full bilingual support (`ID` default, `EN` switchable via navbar toggle) persists in `localStorage` and updates all UI copy, page titles, and dynamic data reactively without reload.
3. All 13 active projects display updated `.webp` assets (max 8 images per project, total 73 `.webp` files migrated to `public/assets/proyek/`), with a native Vue gallery and keyboard-accessible fullscreen lightbox.
4. All privacy and confidentiality constraints are strictly enforced:
   - `app.zerosevenlink.cloud` and `portal.zerosevenlink.cloud` never appear in any source file, link, comment, or built artifact.
   - `cepatjadiweb/4.webp` uses the verified redacted image hiding usernames, DB host prefix, and SFTP IP:port.
   - No confidential screenshots of JPAYROLL (ISO 27001) are included.
5. Automated GitHub Actions deployment workflow (`.github/workflows/deploy.yml`) builds Vite and deploys to GitHub Pages cleanly, while removing legacy v1 Webpack/ScrollMagic/Swiper/LightGallery clutter.

---

## 2. Visual Design System (*Das Grüne* Adaptation)

### Color Tokens (`src/assets/styles/main.css`)
| Token | Hex / Value | Usage |
|---|---|---|
| `--color-lime` | `#C6F926` | Hero surface, active row accents, CTA banner, footer wordmark, active filter badges |
| `--color-lime-bright` | `#D4FF4D` | Hover highlight on lime elements |
| `--color-ink-dark` | `#111111` | Primary text & outline borders on Acid Lime backgrounds |
| `--color-canvas` | `#121212` | Main dark page background |
| `--color-surface` | `#1C1C1C` | Cards, editorial statement block, active service row |
| `--color-surface-elevated` | `#262626` | Hover state for dark cards, secondary chips |
| `--color-border-subtle` | `rgba(255, 255, 255, 0.12)` | Dividers, dark card borders |
| `--color-ink-light` | `#F5F5F5` | Primary text on dark surfaces |
| `--color-ink-muted` | `#9A9A9A` | Secondary descriptions, metadata |

### Typography
Loaded via Google Fonts in `index.html`:
- **Display (`--font-display`)**: `Syne` (700, 800) — uppercase, tight tracking (`-0.03em`), high-impact editorial headings.
- **Sans (`--font-sans`)**: `Plus Jakarta Sans` (400, 500, 600, 700) — readable body copy, navigation, cards, bilingual ID/EN clarity.
- **Mono (`--font-mono`)**: `JetBrains Mono` (400, 500) — tech stack chips, dates, patent ID, counters, status badges.

### Motion & Interaction Rules
- CSS-driven micro-interactions (`transition-colors`, `transition-transform`, smooth hover image reveal on service rows, infinite CSS keyframe marquee with `prefers-reduced-motion` pause support).
- Lightweight **GSAP (`gsap` + `ScrollTrigger`)** used selectively for tasteful scroll reveals on hero and sections (respecting `prefers-reduced-motion: reduce`), without bundling unused GSAP plugins (`ScrollSmoother`, `Observer`, `MotionPathPlugin`, `SplitText`).
- Route transitions: crisp fade/lift transition between views + `scrollBehavior` resetting to top (or smooth anchor scroll).

---

## 3. Information Architecture & Page Blueprints

### Global Chrome
- **`AppNavbar.vue`**:
  - Adaptive theme: transparent/Acid-Lime with `#111111` text at top of `/` (Home hero), transitioning smoothly to `#121212/90 backdrop-blur-md text-[#F5F5F5]` upon scroll or on all other routes (`/about`, `/projects`, `/projects/:slug`, `/contact`).
  - Left: Wordmark `SweetSya` (router-link to `/`).
  - Center/Right: Links `About` (`/about`), `Projects` (`/projects`), `Contact` (`/contact`), external `CV` pill (`/assets/Sultan_Herrysan_CV.pdf`), and `ID / EN` toggle pill.
  - Mobile: Clean full-width slide-down drawer menu with clear touch targets (`min-h-11`).
- **`CtaBanner.vue`**:
  - Reusable Acid Lime `#C6F926` rounded banner (`rounded-[2rem]`) inspired by *LET'S DISCUSS YOUR IDEAS*, with headline + 2 pill buttons (`Talk Now` → `/contact`, `Download CV` → PDF). Shown on Home, About, Projects, and Project Detail.
- **`AppFooter.vue`**:
  - Dark minimal footer with large centered Acid Lime wordmark `SweetSya`, social links (GitHub, LinkedIn, X/Twitter, Instagram) with `rel="noopener noreferrer"` and `aria-label`, plus bottom bar (`Mojokerto / Surabaya, ID` · `© 2026 Sultan Hakim Herrysan` · `Built with Vue 3`).

### Page 1: Home (`/` — `HomeView.vue`)
Follows the exact vertical rhythm of the *Das Grüne* reference template:
1. **Acid-Lime Hero**:
   - Giant 2-line display headline (`BUILDING` + inline visual pill / `DIGITAL SYSTEMS` in EN; `MEMBANGUN` + inline visual pill / `SOLUSI DIGITAL` in ID) paired with concise intro paragraph introducing Sultan Herrysan (Full Stack Engineer & Founder CepatJadiWeb.id).
   - 2–3 black-outlined badge pills below headline: `Full Stack Engineer`, `Founder @ CepatJadiWeb.id`, `IP Patent EC002026004069`.
   - Large rounded **Hero Showcase Card**: bespoke abstract/3D editorial artwork generated as a local `.webp` asset blended with an interactive featured-work switcher strip (CepatJadiWeb.id · ZSTow · Flowtomasi) + oversized circular black diagonal-arrow CTA button (`↗`) at top-right linking to `/projects`.
2. **Dark Kinetic Marquee (`MarqueeStrip.vue`)**:
   - Full-bleed `#121212` strip with continuous Acid Lime uppercase text: `FULL STACK ENGINEERING ✦ MULTI-SERVER SAAS ✦ REALTIME & MOBILE ✦ AI WORKFLOW AUTOMATION ✦`.
3. **Interactive Capabilities (`ServiceRowList.vue` — `WHAT I BUILD .`)**:
   - Left header + 4 category filter chips on right (`Full Stack Web`, `SaaS & Infra`, `Mobile & Realtime`, `AI & Automation`).
   - 4 large interactive rows (`Full Stack Web & SPA`, `Multi-Server SaaS & CRM`, `Realtime Mobile & Maps`, `AI Workflow & Automation`): hovering/selecting activates `#1C1C1C` row highlight, Acid Lime dot, floating rounded preview image of a matching flagship project, and an Acid Lime square arrow button (`↗`) navigating to `/projects?category=<slug>`.
4. **Editorial Statement Block**:
   - Elevated `#1C1C1C` container with large uppercase statement interspersed with 3 inline visual pills & circular Acid Lime arrow accent:
     - EN: *"A PROBLEM-SOLVING [img] MIND KNOWS [icon] HOW TO BUILD THE [↗] RIGHT SYSTEM AT THE RIGHT SCALE AND AT THE [img] RIGHT TIME"*
     - ID: *"TEKNOLOGI BUKAN [img] SEKADAR KODE, TAPI [icon] SENI MEMECAHKAN [↗] MASALAH NYATA PADA SKALA YANG [img] TEPAT"*
5. **Best Projects Bento Grid (`BEST PROJECTS .`)**:
   - Interactive category filter pills (`All`, `SaaS & Infra`, `Web App`, `Mobile & Realtime`, `AI & Automation`).
   - Asymmetric bento layout matching the template (Row 1: 2 wide cards; Row 2: 3 cards; adapts cleanly on filter) featuring 5–6 flagship projects (**CepatJadiWeb.id**, **ZSTow Online Towing**, **Flowtomasi**, **Borneo Kita**, **ZSTowing**, **KONI Ketapang**). Each card shows `.webp` cover, hover overlay with year/status, title, and Acid Lime `↗` corner badge linking to `/projects/:slug`, plus a bottom CTA button `"View All 13 Projects"` → `/projects`.
6. **CTA Banner & Footer**.

### Page 2: About & Experience (`/about` — `AboutView.vue`)
1. **Editorial Header**: Page title, personal story (2018 CLUTIK Pascal origins → enterprise & SaaS problem-solver), motto, quick stats (13+ shipped projects, 6 career roles/ventures, 1 Kemenkumham Copyright Patent), and Download CV button.
2. **Work & Leadership Timeline** (reverse chronological, synced with LinkedIn + CV):
   - **Founder — CepatJadiWeb.id** (`Nov 2026 – Present`, Full-time · Remote, Mojokerto)
   - **HCIS Developer — PT Citilink Indonesia** (`Aug 2026 – Present`, Internship · On-site, Tangerang — IDX Team Head Office: Timesheet Management, roster scheduling/relocation, multi-level approvals, Timeshift Management, internal talent management UI/UX redesign)
   - **Research & Development — PT Java Consulting Indonesia** (`Nov 2025 – Apr 2026`, Full-time · On-site, Surabaya — JPAYROLL enterprise HRIS/Payroll, custom features, Oracle SQL/PL-SQL optimization; ISO 27001 confidentiality note)
   - **Full Stack Engineer — Freelance | Self-Employed** (`Jan 2023 – Jan 2026`, Freelance · Remote, Mojokerto)
   - **Full Stack Engineer — PT Karunia Multifinance** (`Jun 2024 – Mar 2025`, Internship · On-site, Tangerang — company profile, Attendance App, SLIK PDF reader, Python desktop `.exe` Excel-to-PDF automation, IT Support & networking)
   - **Back End Developer & Mentor Assistant — Ruangguru MSIB Batch 4** (`Feb 2023 – Jun 2023`, Internship · Remote — Golang, REST API, Tailwind CSS, clean code, Git, assisted mentors with Q&A & code reviews)
3. **Education & Honors**:
   - S1 Sistem Informasi — Universitas Dinamika Surabaya (`2020 – 2025`)
   - Club TIK (CLUTIK) — SMAN 2 Mojokerto (`2018 – 2020`)
   - Highlighted Award Card: **Kemenkumham RI Copyright Patent `EC002026004069`** (Lifetime validity — Web-Based Attendance App with Haversine & LBPH) + Ruangguru *Sertifikat Asisten Mentor* & *MSIB x RGCAMP Batch 4*.
4. **Competency / Tech Stack Grid**:
   - Categorized dark cards (Languages, Frameworks & Realtime, Databases, Infrastructure & Tools, AI & Automation) rendering local icons from `/assets/keterampilan/` where available alongside crisp mono pills for newer technologies (React.js, React Native, Laravel Reverb, Docker, WAHA API, SFTP, Hostinger OpenAPI, PyMuPDF, OpenCV, 9Router, Agentic Workflows).
5. **CTA Banner & Footer**.

### Page 3: All Projects (`/projects` — `ProjectsView.vue`)
- Header with total project count (`13 Projects`) and category filter pills synced with route query `?category=...`:
  - `all`, `saas` (SaaS & Infra), `web` (Web App & CMS), `mobile` (Mobile & Realtime), `ai` (AI & Automation), `iot` (IoT & Microservice).
- Responsive 2-column / 3-column grid of `ProjectCard.vue` displaying all 13 active projects:
  1. `cepatjadiweb` — CepatJadiWeb.id (6 `.webp`, live `https://cepatjadiweb.id/`, badge `Current Venture`)
  2. `zstow` — ZSTow Online Towing (5 `.webp`, **link hidden**, badge `On Progress`)
  3. `flowtomasi` — Flowtomasi WhatsApp Workflow Automation (5 `.webp`, **private/no link**, badge `AI & BDUI`)
  4. `borneokita` — Borneo Kita v2 News Portal & Editorial SEO CMS (5 `.webp`, live `https://borneokita.co.id/`)
  5. `zstowing` — Zero Seven Towing v2 (4 `.webp`, live `https://zstowing.com/`)
  6. `rivies-bakery` — Rivies Bakery Online Store (8 `.webp`, live `https://riviesbakery.id/`)
  7. `koni-ketapang` — KONI Ketapang Sports Committee Portal (8 `.webp`, live `https://koniketapang.or.id/`)
  8. `attendance-app` — Attendance App (6 `.webp`, live `https://demo-attendance-app.sweetsya.id/`, badge `Patented`)
  9. `nusantara-cert` — Nusantara Cert. (3 `.webp`, live `https://nusantaracert.com/`)
  10. `iwash-indonesia` — iWash Indonesia Scheduling System (5 `.webp`, live `https://jadwal.iwash-indonesia.id/`)
  11. `karunia-multifinance` — Karunia Multifinance Company Profile (5 `.webp`, live `https://karuniamultifinance.com/`)
  12. `slik-reader` — SLIK OJK Automated Reader (4 `.webp`, **internal/no link**)
  13. `esp32-monitor` — ESP32 PC Monitoring Dashboard (3 `.webp`, GitHub `https://github.com/SweetSya/esp32-monitoring-pc`)

### Page 4: Project Detail (`/projects/:slug` — `ProjectDetailView.vue`)
- Back link to `/projects`, category/status badges, project title, summary, role/context, and tech stack tags.
- Action buttons rendered **conditionally only when `project.links` has `web` or `github`** (never rendered for `zstow`, `flowtomasi`, or `slik-reader`).
- **Architecture & Key Highlights** section: structured bullet list / highlight cards tailored per project (explicitly detailing Multi-Server Server 1 vs Server 2+ scaling, Cron Sync, SFTP file sync, and customizable CRM for CepatJadiWeb; Laravel + React + React Native + Reverb WebSocket + WAHA OTP + Google Cloud Maps + Docker for ZSTow; Editorial SEO Studio + Google Indexing API for Borneo Kita v2; etc.).
- **`ProjectGallery.vue` + `ImageLightbox.vue`**:
  - Featured large active image + clickable thumbnail strip (all `.webp` images of that project, 3–8 items) with `loading="lazy"` and descriptive `alt` text.
  - Clicking the active image or "Fullscreen" opens `ImageLightbox.vue`: modal overlay with dark backdrop, Prev/Next buttons, keyboard support (`ArrowLeft`, `ArrowRight`, `Escape`), touch swipe support, image counter (`2 / 6`), and body scroll lock while open.
- **Previous / Next Project** footer navigation cards + `NotFoundView.vue` fallback for invalid slugs.

### Page 5: Contact / Let's Talk (`/contact` — `ContactView.vue`)
- Two-column layout:
  - Left: Bold display heading, availability badge, direct email (`herrysans12@gmail.com`) with one-click **Copy Email** button and inline `"Copied!"` confirmation, CepatJadiWeb.id business link, and Download CV button.
  - Right: Interactive social rows (GitHub, LinkedIn, X/Twitter, Instagram) styled like the homepage interactive rows + lightweight message composer form (Name, Topic, Message) that opens a pre-filled `mailto:herrysans12@gmail.com` draft (zero backend required).

---

## 4. Technical Architecture & File Structure

### Dependencies (`package.json`)
- **Runtime**: `vue` (`^3.5`), `vue-router` (`^4.5`), `gsap` (`^3.13`), `lucide-vue-next` (clean tree-shakeable SVG icons — replaces entire Iconoir CSS font sheet).
- **Dev / Build**: `vite` (`^6`), `@vitejs/plugin-vue`, `tailwindcss` (`^4.1`), `@tailwindcss/vite`.
- **Removed legacy packages**: `webpack`, `webpack-cli`, `npm-run-all`, `scrollmagic`, `@tailwindcss/cli`, `iconoir`.

### Directory Layout
```text
├── .github/
│   └── workflows/
│       └── deploy.yml                # GitHub Actions Vite build + deploy to GitHub Pages
├── index.html                        # Vite HTML entry, SEO meta, OG, JSON-LD, Favicons, Google Fonts
├── vite.config.js                    # Vue + Tailwind v4 plugins + post-build dist/404.html copy
├── package.json
├── public/
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   └── assets/
│       ├── Sultan_Herrysan_CV.pdf
│       ├── og-image.webp             # Generated 1200x630 Acid-Lime/Charcoal Open Graph cover
│       ├── hero-art.webp             # Generated abstract 3D visual for Hero / Statement pills
│       ├── keterampilan/             # Existing 20 skill icon PNGs
│       └── proyek/                   # All 14 WebP folders (73 files, incl. redacted cepatjadiweb/4.webp)
└── src/
    ├── main.js                       # Mount Vue app with router
    ├── App.vue                       # AppNavbar + <RouterView> + AppFooter
    ├── assets/
    │   └── styles/
    │       └── main.css              # @import "tailwindcss", @theme tokens, marquee & utility rules
    ├── composables/
    │   └── useLocale.js              # Shared singleton ref ('id'|'en'), localStorage sync, t() helper
    ├── router/
    │   └── index.js                  # createWebHistory(), 5 routes + NotFound, dynamic document.title
    ├── data/
    │   ├── i18n.js                   # Static UI dictionary (id & en)
    │   ├── profile.js                # Owner identity, socials, bio, patent, education
    │   ├── experience.js             # 6 LinkedIn/CV work roles (bilingual)
    │   ├── skills.js                 # Categorized tech stack (icon paths + extra pills)
    │   └── projects.js               # 13 structured projects with slugs, categories, bilingual copy, highlights, .webp lists
    ├── components/
    │   ├── AppNavbar.vue
    │   ├── AppFooter.vue
    │   ├── CtaBanner.vue
    │   ├── MarqueeStrip.vue
    │   ├── ServiceRowList.vue
    │   ├── ProjectCard.vue
    │   ├── ProjectGallery.vue
    │   └── ImageLightbox.vue
    └── views/
        ├── HomeView.vue
        ├── AboutView.vue
        ├── ProjectsView.vue
        ├── ProjectDetailView.vue
        ├── ContactView.vue
        └── NotFoundView.vue
```

### GitHub Pages SPA Routing & Deployment
- `vite.config.js`: sets `base: '/'` (user site `SweetSya.github.io`) and runs a tiny `closeBundle` plugin copying `dist/index.html` to `dist/404.html` so GitHub Pages serves the Vue SPA for any deep URL (`/about`, `/projects/cepatjadiweb`, etc.).
- `.github/workflows/deploy.yml`: triggers on `push` to `master` / `main` (plus `workflow_dispatch`), runs `npm ci && npm run build`, uploads `./dist` via `actions/upload-pages-artifact@v3`, and deploys via `actions/deploy-pages@v4`.
- `.gitignore`: ignores `node_modules`, `dist/`, `dist/assets/high-quality`, `/knowledge/`.

### Legacy Cleanup
Remove superseded v1 artifacts from repository:
- `webpack.config.js`, `tailwind.config.js`, `projects/index.html`, `src/script.js`, `src/gsap.js`, `src/data.js`, `src/style.css`, old `dist/` bundles & vendor folders (`swiper`, `lightgallery`, `iconoir`), and root favicons (moved cleanly into `public/`).
- Update `readme.md` to document the v2 Vue 3 + Vite + GitHub Actions architecture.

---

## 5. Verification Plan

1. **Production Build & Static Checks**:
   - `npm run build` succeeds with zero errors/warnings.
   - Confirm `dist/404.html`, `dist/assets/og-image.webp`, `dist/assets/Sultan_Herrysan_CV.pdf`, and all 13 project `.webp` folders exist in `dist/`.
   - Automated grep check confirming zero occurrences of `zerosevenlink` in `src/` and `dist/`.
   - Automated check confirming every image path referenced in `src/data/projects.js` and `src/data/skills.js` resolves to an existing file in `public/`.
2. **Interactive & Visual Verification**:
   - Run `npm run preview` and verify all routes (`/`, `/about`, `/projects`, `/projects/cepatjadiweb`, `/projects/zstow`, `/contact`, and invalid slug 404) at desktop (`1440×900`) and mobile (`390×844`).
   - Verify `ID` ↔ `EN` switching updates all views & persists across reload.
   - Verify `ProjectGallery` + `ImageLightbox` keyboard navigation (`←`, `→`, `Esc`) and click close.
   - Verify `zstow` detail page shows 5 `.webp` images and **zero** external link buttons, and `cepatjadiweb` image 4 renders the redacted Multi-Server Setup image.
