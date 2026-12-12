# Rifa Zam Zami Personal Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a high-contrast dark obsidian-and-crimson editorial portfolio website for Rifa Zam Zami (`Weinssy`) showcasing 10 real shipped projects (3 featured on `/`, full archive on `/projects`, and dedicated case studies on `/projects/[slug]`) with instant EN/ID bilingual support, full `antislop` compliance, GitHub integration, and Vercel production hosting.

**Architecture:** Next.js App Router (TypeScript + Tailwind CSS v4) statically pre-rendering `/`, `/projects`, and all 10 `/projects/[slug]` case studies via `generateStaticParams`. Strongly typed side-by-side EN/ID dictionaries and verified project metadata live in `src/lib/` and `src/data/` so zero copy or metric drifts across languages. Visual assets combine an identity-preserving studio-edited portrait of Rifa, real browser screenshots captured from live deployed URLs, code-faithful rendered previews for native Android/tooling projects, and a matte-black studio laptop visual for the footer.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Vitest, Playwright (screenshots & live verification), Vercel CLI (`wein6`), GitHub (`Weinssy/Portofolio`).

**Spec:** `docs/superpowers/specs/2026-12-12-portfolio-design.md` and `DESIGN.md`

## Global Constraints

- **Antislop Mode:** `during` (session override). Every task must satisfy all four Delivery Gate blocks before completion.
- **Zero Em Dashes (R-02):** Never put `—` (U+2014) or spaced double hyphens ` -- ` in any EN or ID UI string, project description, date range, or quote.
- **Zero Buzzwords & Generic CTAs (R-15, R-16):** Never use `seamless`, `powerful`, `cutting-edge`, `revolutionary`, `next-generation`, `effortless`, `unlock`, `elevate`, `Get Started`, `Learn More`, `Try Now`, `Explore`, `Discover`.
- **Zero Fabricated Facts (R-17, R-18, R-36, R-38):** Every project role, capability, dependency, link, and KPI (`10+`, `7+`, `3`) must trace directly to local repos / GitHub `Weinssy`.
- **WCAG AA Contrast (R-25):** `#F4F2EE` (17.71:1), `#B0ACA6` (8.77:1), `#EF4444` (5.26:1) on `#0A0A0A`; `#FFFFFF` on `#B91C1C` (6.47:1); `#F4F2EE` on `#7A0D14` (9.91:1); interactive borders `#525252` (>3:1). Verify with `contrast-check.py`.
- **Typography & Palette (R-06, R-29):** `Anton` (display), `Plus Jakarta Sans` (body/UI), `Cormorant Garamond` italic (editorial greeting/signature). Neutral obsidian surfaces + crimson accent only.
- **Accessibility & Performance (R-03, R-32, R-39, R-40):** `cursor: pointer` on all enabled interactive controls in base CSS; visible `:focus-visible` outlines (`>= 3:1`); `>= 44x44px` tap targets; 3 responsive tiers (`<640px`, `640-1023px`, `>=1024px`) with zero horizontal overflow; hero portrait uses `priority` + `fetchPriority="high"` + explicit dimensions; motion disabled under `prefers-reduced-motion: reduce`; zero endless pulses/loops.
- **Code Comment Hygiene (`antislop-code`):** No decorative banners, no restating the obvious, no emoji in comments.

## Review Focus

1. **Bilingual Hydration & `html[lang]` Sync:** Returning visitors with `localStorage` set to `"id"` must not trigger React hydration warnings on initial SSR render and must see `<html lang="id">` update cleanly.
2. **Archive Filter + Search Edge Cases:** Combining a category tab with a non-matching search query (or whitespace-only query) must render the informative Empty State with one-click reset, never a blank grid or crash.
3. **Contact Inquiry Validation & Safe `mailto:` Encoding:** Submitting empty/malformed inputs must show clear text+icon field errors without dead clicks; special characters, Indonesian text, and line breaks must URL-encode cleanly into `mailto:` and copy cleanly to clipboard even when `navigator.clipboard` is unavailable.
4. **Unknown Project Slug & Missing Live URLs:** Visiting `/projects/nonexistent` must render the editorial 404 page; projects without a live web deployment (`Fast Track`, `DueSoon`, `Short Video Agent Kit`) must omit dead `Open Live App` buttons and feature their GitHub repository CTA cleanly.
5. **Hero Portrait & Mobile Reflow (`375px`, `768px`, `1280px`):** Giant `PORTFOLIO` backdrop and overlapping portrait must never cause horizontal scrollbar overflow, clip headings at 200% zoom, or drop text contrast over dark jacket seams.

---

### Task 1: Project Scaffold, Git Sync, Fonts, & Design Tokens

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `.gitignore`
- Create: `src/app/layout.tsx`, `src/app/globals.css`, `src/lib/site-url.ts`
- Test: `tests/site-url.test.ts`

**Interfaces:**
- Consumes: `DESIGN.md` color tokens, typography pairing, and `VERCEL_PROJECT_PRODUCTION_URL` env contract.
- Produces: Next.js 16 + Tailwind v4 workspace linked to `Weinssy/Portofolio` (`main`), `resolveSiteUrl(env?: NodeJS.ProcessEnv): URL`, CSS variables (`--bg-canvas`, `--bg-surface`, `--bg-elevated`, `--border-hairline`, `--border-control`, `--text-primary`, `--text-secondary`, `--accent-crimson`, `--accent-crimson-display`, `--panel-crimson-from`, `--panel-crimson-to`), Google Font variables (`--font-anton`, `--font-jakarta`, `--font-cormorant`), base interactive cursor & focus styles.

- [ ] **Step 1: Initialize Git and integrate existing `Weinssy/Portofolio` `main` cleanly**
  Run `git init`, attach `origin https://github.com/Weinssy/Portofolio.git`, fetch `main`, check out `main` without losing `DESIGN.md` and `docs/superpowers/`, and ensure `.gitignore` ignores `.next/`, `node_modules/`, `.vercel/`, and temporary capture scripts.
- [ ] **Step 2: Scaffold Next.js App Router + TypeScript + Tailwind CSS v4 + Vitest**
  Configure `package.json` (`next`, `react`, `react-dom`, `tailwindcss`, `@tailwindcss/postcss`, `typescript`, `vitest`, `@types/react`, `@types/node`, `eslint`, `eslint-config-next`) and install dependencies via `npm install`. Configure `next.config.ts` with `images: { formats: ['image/avif', 'image/webp'] }` and `vitest.config.ts` with `@/` path alias.
- [ ] **Step 3: Write failing test for `resolveSiteUrl` in `tests/site-url.test.ts`**
  Assert priority order: `NEXT_PUBLIC_SITE_URL` -> `VERCEL_PROJECT_PRODUCTION_URL` (auto-prefixed with `https://`) -> `VERCEL_URL` -> `http://localhost:3000`, stripping trailing slashes safely.
- [ ] **Step 4: Run Vitest to confirm RED, implement `src/lib/site-url.ts`, re-run to confirm GREEN**
  Run: `npx vitest run tests/site-url.test.ts` -> Expected: PASS.
- [ ] **Step 5: Implement `src/app/globals.css` and `src/app/layout.tsx`**
  Load `Anton`, `Plus_Jakarta_Sans`, and `Cormorant_Garamond` (`style: ['italic']`, weights `400`, `600`) via `next/font/google`. Define all verified color tokens, base `cursor: pointer` rule on enabled interactive selectors (R-39), `cursor: not-allowed` on disabled controls, high-contrast `:focus-visible` ring (`2px solid #EF4444`, `offset 3px`), `@media (prefers-reduced-motion: reduce)` reset, and `metadataBase: resolveSiteUrl()`.
- [ ] **Step 6: Verify token contrasts via `contrast-check.py` & verify TypeScript check**
  Run `npx tsc --noEmit` -> Expected: 0 errors. Commit scaffold and design docs.

---

### Task 2: Verified Bilingual Dictionary, 10-Project Data Catalog, & Filter Engine

**Files:**
- Create: `src/lib/i18n.ts`
- Create: `src/data/profile.ts`
- Create: `src/data/projects.ts`
- Create: `src/lib/project-filter.ts`
- Create: `src/components/language-provider.tsx`
- Test: `tests/content-guardrails.test.ts`
- Test: `tests/project-filter.test.ts`

**Interfaces:**
- Consumes: Real READMEs, `package.json`, `build.gradle.kts`, and GitHub metadata from all 10 projects in `D:\Project Wein\*` and `Weinssy/*`.
- Produces:
  - `type Locale = 'en' | 'id'`
  - `type LocalizedText = { en: string; id: string }`
  - `type ProjectCategory = 'web-app' | 'information-systems' | 'android' | 'tools-ai'`
  - `interface ProjectItem` (`slug`, `index`, `featured`, `title`, `category`, `year`, `role: LocalizedText`, `tagline: LocalizedText`, `summary: LocalizedText`, `problem: LocalizedText`, `approach: LocalizedText`, `capabilities: { en: string[]; id: string[] }`, `stack: string[]`, `image: string`, `imageAlt: LocalizedText`, `liveUrl?: string`, `secondaryLiveUrl?: { label: LocalizedText; url: string }`, `repoUrl: string`, `secondaryRepoUrl?: { label: LocalizedText; url: string }`, `highlights: { en: string[]; id: string[] }`)
  - `PROJECTS: readonly ProjectItem[]` (exact 10 curated items, 3 featured: `hongo-study`, `warteg-pak-sanam`, `bio-smart`)
  - `getProjectBySlug(slug: string): ProjectItem | undefined`
  - `getAdjacentProjects(slug: string): { prev: ProjectItem; next: ProjectItem } | null`
  - `filterProjects(projects: readonly ProjectItem[], category: ProjectCategory | 'all', query: string, locale: Locale): ProjectItem[]`
  - `useLanguage(): { locale: Locale; setLocale: (l: Locale) => void; toggleLocale: () => void }` and `LanguageProvider`

- [ ] **Step 1: Read remaining READMEs / source metadata for all 10 projects so every case study fact is 100% real**
  Inspect `Hongo Study`, `hongo-study-v2`, `Project-RPL-Warteg-Catering`, `Project-MPSI-Warteg-POS`, `Bio Study`, `Fast Track`, `DueSoon`, `MonoRoutine-Web-App`, `short-video-agent-kit`, `Jaga-IGD-Sim`, `fokus-kuliah`, `split-bill-kelompok`.
- [ ] **Step 2: Write failing tests in `tests/content-guardrails.test.ts` and `tests/project-filter.test.ts`**
  - Assert `PROJECTS.length === 10`, featured count === `3` with exact slugs `['hongo-study', 'warteg-pak-sanam', 'bio-smart']`.
  - Assert EVERY string recursively across `PROJECTS`, `PROFILE`, and `UI_COPY` contains ZERO em dashes (`—`), ZERO double-hyphen dashes (` -- `), and ZERO R-16 banned buzzwords (`seamless`, `powerful`, `cutting-edge`, `revolutionary`, `next-generation`, `effortless`, `unlock`, `elevate`).
  - Assert every `LocalizedText` has non-empty `en` and `id` strings, every `repoUrl` starts with `https://github.com/Weinssy/`, and projects without live URLs (`fast-track`, `duesoon`, `short-video-agent-kit`) have `liveUrl === undefined`.
  - Assert `filterProjects` handles `'all'`, category filters, case-insensitive keyword search in both `en` and `id`, whitespace-only queries, and returns `[]` on unmatched query; assert `getProjectBySlug('nonexistent') === undefined`.
- [ ] **Step 3: Run tests to verify RED**
  Run: `npx vitest run tests/content-guardrails.test.ts tests/project-filter.test.ts` -> Expected: FAIL.
- [ ] **Step 4: Implement `src/lib/i18n.ts`, `src/data/profile.ts`, `src/data/projects.ts`, `src/lib/project-filter.ts`, `src/components/language-provider.tsx`**
  Keep SSR initial `locale` deterministically `'en'` and read persisted `localStorage` key `'rz-portfolio-locale'` inside `useEffect` (updating `document.documentElement.lang`) to avoid hydration mismatches (Review Focus #1).
- [ ] **Step 5: Run tests to verify GREEN & commit**
  Run: `npx vitest run` -> Expected: ALL PASS. Commit data & i18n layer.

---

### Task 3: Approved Visual Asset Pipeline (Portrait, Real Screenshots, Native Previews, Footer Laptop)

**Files:**
- Create: `public/images/hero-portrait.png`
- Create: `public/images/footer-laptop.png`
- Create: `public/images/projects/hongo-study.png`
- Create: `public/images/projects/warteg-pak-sanam.png`
- Create: `public/images/projects/bio-smart.png`
- Create: `public/images/projects/fast-track.png`
- Create: `public/images/projects/duesoon.png`
- Create: `public/images/projects/monoroutine.png`
- Create: `public/images/projects/short-video-agent-kit.png`
- Create: `public/images/projects/jaga-igd-sim.png`
- Create: `public/images/projects/fokus-kuliah.png`
- Create: `public/images/projects/split-bill-kelompok.png`

**Interfaces:**
- Consumes: `C:\Users\MyBook Hype AMD\OneDrive\Pictures\Kampus\Profil Picture.jpg`, live URLs, and native/local repo UI code.
- Produces: All 12 crisp, verified PNG assets referenced by `src/data/projects.ts`, Hero, and Footer.

- [ ] **Step 1: Generate/edit `public/images/hero-portrait.png` via `image-generator` subagent**
  Provide `Profil Picture.jpg` as exact subject reference; remove left arm & tissue completely; replace background with pure matte `#0A0A0A` studio darkness; dress in clean dark matte tailored blazer & dark shirt matching the editorial poster mood; keep Rifa's real face, skin tone, expression, and hair 100% authentic. Inspect with `read_file` side-by-side against original; retry or fall back to deterministic mask/crop if any facial drift appears.
- [ ] **Step 2: Capture genuine `1280x800` screenshots of all 7 live web apps via headless Playwright**
  Capture `hongo-study-v2.vercel.app`, `project-rpl-warteg-catering.vercel.app`, `weinssy.github.io/Bio-Smart/`, `weinssy.github.io/MonoRoutine-Web-App/`, `jaga-igd.ai.studio` (fallback to local Vite server in `d:\Project Wein\Jaga-IGD-Sim` if Google OAuth blocks public access), `weinssy.github.io/fokus-kuliah/`, and `weinssy.github.io/split-bill-kelompok/`. Inspect every captured PNG with `read_file` to ensure no blank screens, error pages, or login gates.
- [ ] **Step 3: Render code-faithful `1280x800` studio UI previews for `fast-track`, `duesoon`, and `short-video-agent-kit`**
  Inspect actual Kotlin Compose screens (`Fast Track`, `DueSoon`) and Remotion vertical kit templates (`short-video-agent-kit`), render clean `1280x800` PNG showcase frames in headless Playwright matching real screens/data (zero generic stock art or fake terminals), and inspect each PNG visually.
- [ ] **Step 4: Generate `public/images/footer-laptop.png` via `image-generator` subagent**
  Dark matte studio laptop on pure `#0A0A0A` surface displaying crimson-and-obsidian `PORTFOLIO` editorial UI, seamlessly fading into `#0A0A0A`. Inspect visually with `read_file`.
- [ ] **Step 5: Verify all 12 image paths exist and match `src/data/projects.ts` references, then commit assets**

---

### Task 4: Shared Editorial Shell, Custom Geometric Icons, & Interactive Contact Inquiry

**Files:**
- Create: `src/components/icons.tsx`
- Create: `src/lib/contact-utils.ts`
- Create: `src/components/site-header.tsx`
- Create: `src/components/contact-inquiry.tsx`
- Create: `src/components/site-footer.tsx`
- Create: `src/components/reveal.tsx`
- Test: `tests/contact-utils.test.ts`

**Interfaces:**
- Consumes: `useLanguage`, `UI_COPY`, `PROFILE`, `public/images/footer-laptop.png`.
- Produces:
  - Custom 1.5px angular editorial SVG icon components (`ScopeIcon`, `ArchitectureIcon`, `InterfaceIcon`, `CodeCraftIcon`, `DeployIcon`, `MailIcon`, `GithubIcon`, `GlobeIcon`, `PinIcon`, `ArrowRightIcon`, `CopyIcon`, `CheckIcon`, `MenuIcon`, `CloseIcon`) all marked `aria-hidden="true"`.
  - `validateInquiry(input: InquiryInput, locale: Locale): InquiryErrors`
  - `buildMailtoHref(input: InquiryInput): string`
  - `formatInquiryClipboardText(input: InquiryInput): string`
  - `SiteHeader`, `SiteFooter`, `ContactInquiry`, `Reveal`

- [ ] **Step 1: Write failing tests in `tests/contact-utils.test.ts`**
  Assert validation catches empty name, invalid email, and short/empty message in both `en` and `id`; assert `buildMailtoHref` targets `rifazamzami13@gmail.com` and URL-encodes Indonesian text, symbols, and newlines cleanly (Review Focus #3).
- [ ] **Step 2: Run Vitest to confirm RED, implement `src/lib/contact-utils.ts`, re-run to confirm GREEN**
  Run: `npx vitest run tests/contact-utils.test.ts` -> Expected: PASS.
- [ ] **Step 3: Build `src/components/icons.tsx` and `src/components/reveal.tsx`**
  Bespoke thin geometric SVGs (no Lucide). `Reveal` uses IntersectionObserver to fade/translate `14px -> 0` once on entry (`MOTION 2`), completely no-op when `prefers-reduced-motion: reduce`.
- [ ] **Step 4: Build `src/components/site-header.tsx`, `src/components/contact-inquiry.tsx`, and `src/components/site-footer.tsx`**
  - Header: Skip link, left role brand, real links (`Projects`, `Process`, `Contact`), `EN | ID` segmented switch (`>= 44px`), availability indicator (no pulsing dot), and mobile `Menu` button with Escape-closable drawer.
  - Contact Inquiry: Expandable or direct inline form with explicit `<label for>`, honest placeholders (`Your Name`, `email@example.com`, `Project scope or role details`), text+icon validation errors, `Open Email Draft` (`mailto:`) action, and `Copy Message` action with fallback + `aria-live="polite"` feedback.
  - Footer: `LET'S WORK TOGETHER` 3-column asymmetric band (copy + inquiry | verified contact rows with one-click copy email | matte studio laptop visual) + minimal bottom strip.
  - Wire `LanguageProvider`, `SiteHeader`, and `SiteFooter` cleanly into `src/app/layout.tsx`.
- [ ] **Step 5: Run `npx tsc --noEmit && npx vitest run` & commit**

---

### Task 5: Editorial Poster Homepage (`/`)

**Files:**
- Create: `src/components/hero-section.tsx`
- Create: `src/components/selected-projects.tsx`
- Create: `src/components/editorial-band.tsx`
- Create: `src/components/home-view.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `useLanguage`, `UI_COPY`, `PROFILE`, `PROJECTS`, `Reveal`, bespoke icons from Task 4, `public/images/hero-portrait.png`, project thumbnails.
- Produces: Complete `/` editorial poster homepage matching reference geometry across desktop (`>=1024px`), tablet (`640-1023px`), and mobile (`<640px`).

- [ ] **Step 1: Build `src/components/hero-section.tsx`**
  Implement exact 3-layer poster composition: Layer 0 full-width giant crimson `PORTFOLIO` gradient wordmark (`clamp(4.75rem, 19.5vw, 17.5rem)`), Layer 1 centered `hero-portrait.png` (`priority`, `fetchPriority="high"`, explicit `width`/`height`, seamless `#0A0A0A` bottom gradient fade), Layer 2 asymmetric flanking columns (left: Cormorant italic greeting, `<h1>` stacked `RIFA ZAM ZAMI`, crimson role, factual 2-sentence bio, primary/secondary CTAs, Jakarta location; right: craft statement + 3 hairline-divided verified KPI stats `10+`, `7+`, `3`). Include dark protective text scrim behind left column for guaranteed >=12:1 contrast and clean 3-tier responsive reflow.
- [ ] **Step 2: Build `src/components/selected-projects.tsx`**
  Header bar (`SELECTED PROJECTS` + `VIEW ALL PROJECTS →` link to `/projects`) + 3 flagship showcase cards (`01 Hongo Study v2`, `02 Warteg Pak Sanam Systems`, `03 Bio Smart`) with crisp 16:10 real screenshots, sharp `2px` frames, crimson numeric indices, domain subtitle, stack line, and directional hover interaction linking to `/projects/[slug]`.
- [ ] **Step 3: Build `src/components/editorial-band.tsx`**
  3-column hairline-divided band (`#process`):
  - Col 1: `Education & Skills` (ITB Ahmad Dahlan Jakarta 2024 - Present, IMSISFO 2024 - Present, crisp rectangular skill tags).
  - Col 2: `Work Process` (`01` to `05` vertical timeline with red numbers, circular icon rings, and vertical connecting rail).
  - Col 3: Crimson editorial quote panel (`#7A0D14` to `#3A0509` gradient, large quote mark, original non-slop quote, italic signature, availability cue).
- [ ] **Step 4: Compose `src/components/home-view.tsx` and wire `src/app/page.tsx`**
  Ensure single `<main>` with `id="main-content"`, single `<h1>` per page, logical heading order (`h1` -> `h2` -> `h3`), and page metadata.
- [ ] **Step 5: Run `npx tsc --noEmit && npm run build` & commit**

---

### Task 6: All Projects Archive (`/projects`), Case Study Pages (`/projects/[slug]`), & Route States

**Files:**
- Create: `src/components/projects-archive.tsx`
- Create: `src/app/projects/page.tsx`
- Create: `src/components/project-case-study.tsx`
- Create: `src/app/projects/[slug]/page.tsx`
- Create: `src/app/loading.tsx`
- Create: `src/app/error.tsx`
- Create: `src/app/not-found.tsx`
- Test: `tests/routes.test.ts`

**Interfaces:**
- Consumes: `PROJECTS`, `getProjectBySlug`, `getAdjacentProjects`, `filterProjects`, `useLanguage`, `UI_COPY`, icons.
- Produces: Static `/projects` archive with category filter tabs + keyword search + R-27 Empty/Loading/Error states, 10 statically pre-rendered `/projects/[slug]` case studies via `generateStaticParams`, dynamic per-project `generateMetadata`, and editorial 404/error/loading fallbacks.

- [ ] **Step 1: Write failing test in `tests/routes.test.ts`**
  Assert `generateStaticParams()` returns all 10 slugs matching `PROJECTS`, `getAdjacentProjects('hongo-study')` wraps cleanly to last/next project, and `generateMetadata({ params: Promise.resolve({ slug: 'warteg-pak-sanam' }) })` produces a project-specific title & description.
- [ ] **Step 2: Build `src/components/projects-archive.tsx` and `src/app/projects/page.tsx`**
  Editorial header (`<h1>` `ALL PROJECTS`), category filter tabs (`All (10)`, `Web App`, `Information Systems`, `Android`, `Tools & AI`) with `aria-pressed` and `>=44px` tap targets, visible-label search input + clear button, varied card grid with live/repo badges only where real, and explicit R-27 Empty State naming the unmatched filter/query with a working `Reset Filters` button.
- [ ] **Step 3: Build `src/components/project-case-study.tsx` and `src/app/projects/[slug]/page.tsx`**
  Breadcrumb (`Projects / 01`), crimson index + `<h1>` title, category/year/role metadata strip, primary CTAs (`Open Live App` rendered ONLY when `liveUrl` exists + `View Source on GitHub` + secondary live/repo links for dual-version projects like Hongo Study v1 and Warteg Catering/POS), full-bleed framed 16:10 preview, structured case study sections (Problem & Context, Engineering Role & Decisions, Core Capabilities, Verified Technical Stack), and Prev/Next project footer links. Call `notFound()` on unknown slug (Review Focus #4).
- [ ] **Step 4: Build `src/app/loading.tsx`, `src/app/error.tsx`, and `src/app/not-found.tsx`**
  Ensure every state explains clearly what is happening and provides a real recovery action (`Retry`, `Back to Home`, `Browse All Projects`).
- [ ] **Step 5: Run `npx vitest run && npm run build` & commit**

---

### Task 7: Full Verification, Antislop Delivery Gate, GitHub Push, & Vercel Production Deploy

**Files:**
- Modify: Any files flagged during visual/accessibility/contrast/responsive verification (strictly source edits, zero patch scripts per R-33).

**Interfaces:**
- Consumes: Complete production build from Tasks 1-6, `contrast-check.py`, headless Playwright browser verification, `git`, and `vercel` CLI (`wein6`).
- Produces: Live verified production URL on Vercel, pushed GitHub `main` branch at `https://github.com/Weinssy/Portofolio`, visual confirmation of hero portrait + full-page screenshots, recorded click-through log (R-35), and full 4-block Antislop Delivery Gate PASS report.

- [ ] **Step 1: Run automated checks (`npm test`, `npm run lint`, `npm run build`) and `contrast-check.py` across all active CSS token pairings**
- [ ] **Step 2: Run live production server (`npm run start`) and perform full Playwright click-through & responsive audit**
  Verify desktop (`1440x900`), tablet (`768x1024`), and mobile (`375x812`) viewports + 200% zoom:
  - Zero console errors and zero failed network/image requests.
  - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
  - Click through every control: skip link, header nav links, mobile menu open/close + Escape, `EN | ID` switch across routes, hero CTAs, all 3 Selected Project cards, `View All Projects`, all category filters, search + empty state + reset, case study Prev/Next + external links, inquiry form validation + mailto/copy + copy email button, 404 route.
  - Capture screenshots of desktop & mobile views and inspect visually with `read_file` to verify poster alignment, portrait likeness, typography, and spacing.
- [ ] **Step 3: Run complete 4-block Antislop Delivery Gate + companion skill checklists (UI, Copywriting, Human, Layoutmobile, Code)**
  Fix any FAIL immediately and re-verify until every single item is PASS.
- [ ] **Step 4: Push clean commit history to `https://github.com/Weinssy/Portofolio` (`main`)**
- [ ] **Step 5: Read `deployments-cicd` skill and deploy to Vercel production (`vercel --prod --yes`) under `wein6`**
  Verify the live production Vercel URL returns HTTP 200 across `/`, `/projects`, `/projects/hongo-study`, and `/projects/warteg-pak-sanam` with zero errors.
