# Design Specification: Rifa Zam Zami Personal Portfolio

**Date:** 2026-12-12  
**Owner:** Rifa Zam Zami (`Weinssy`)  
**Workspace:** `d:\Project Wein\Portofolio`  
**Repository:** `https://github.com/Weinssy/Portofolio`  
**Hosting:** Vercel (`wein6`)

---

## 1. Intent & Why

Rifa Zam Zami has built and shipped 10+ real projects across full-stack web apps, UMKM information systems, native Android apps, and developer video tooling, yet currently has no central web presence tying them together.

This portfolio serves a **hybrid audience**:
1. **Tech recruiters & engineering managers** evaluating Rifa for software engineering, full-stack, or system analyst internships and roles.
2. **Freelance & UMKM clients** looking for reliable web applications, business information systems, or practical mobile tools.

Visual inspiration comes from the user's attached dark editorial poster: pure obsidian canvas, bold crimson accents, massive condensed display typography behind a dramatic studio portrait, crisp hairline dividers, and zero fluff. Every visual, copy, accessibility, mobile, and performance choice is filtered through `antislop` (mode: `during`).

---

## 2. Goals, Non-Goals, & Anti-Goals

### Goals
- Present Rifa's real work with immediate editorial authority on `/` mirroring the reference composition while honoring `antislop` contrast, responsive reflow, and honesty standards.
- Provide full **Bilingual EN / ID** support (default English, instant toggle in the header, persisted in `localStorage` and synchronized cleanly with `<html lang>`).
- Highlight **3 flagship Selected Projects** on the homepage (`Hongo Study v2`, `Warteg Pak Sanam POS & Catering`, `Bio Smart`) and give all **10 curated projects** a dedicated archive (`/projects` with category filtering + search) and rich case study pages (`/projects/[slug]`).
- Use **real, verifiable content only**: verified stats (`10+ Shipped Projects`, `7+ Live Deployments`, `3 Core Platforms`), real live screenshots of deployed apps, authentic studio-retouched portrait from Rifa's real photo (with hand/tissue cleanly removed), and real contact routes (`rifazamzami13@gmail.com`, `github.com/Weinssy`, South Jakarta).
- Ship cleanly to GitHub (`Weinssy/Portofolio`) and production Vercel (`wein6`) with full verification across desktop, tablet, mobile, keyboard, and WCAG AA contrast.

### Non-Goals
- No CMS, database, or user authentication backend (all project/profile data lives in strongly typed TypeScript modules for zero-latency static pre-rendering and effortless edits).
- No blog/articles engine or fabricated testimonials/client logo wall.
- No light-mode theme toggle (fixed dark obsidian editorial theme intentionally chosen from the user's reference poster; documented under R-21).
- No backend email server dependency that requires secret API keys to ship: contact inquiry works reliably via interactive validated form that generates a structured `mailto:` dispatch AND provides one-click copy of the formatted inquiry + direct copy-email action with immediate accessible feedback.

### Anti-Goals (What Would Make This a Failure)
- Looking like a generic AI dark-mode SaaS template (Inter/Geist fonts, purple glows, pill badges everywhere, Lucide icon spam, "Unlock seamless innovation" copy, or em dashes).
- Failing WCAG AA contrast on muted gray or dark crimson text against `#0A0A0A`.
- Altering Rifa's facial identity during hero portrait editing or leaving any trace of the tissue/hand.
- Broken mobile layout, horizontal overflow, cramped desktop nav on narrow screens, or dead buttons/links.

---

## 3. Constraints

- **Antislop Hard Gates:** Zero em dashes (`—`) in UI text (R-02), WCAG AA verified contrast (`>= 4.5:1` normal, `>= 3:1` large, `>= 3:1` non-text controls) (R-25), full keyboard operation + visible `:focus-visible` outlines (R-32), native semantics + `cursor: pointer` base layer + `prefers-reduced-motion` support (R-39), hero `<img>` with `fetchPriority="high"` and explicit dimensions (R-40), empty/loading/error states where applicable (R-27), zero fabricated claims/stats (R-17, R-18, R-36, R-38).
- **Responsive Reflow (R-03):** Three deliberate layout tiers (phone `< 640px`, tablet/small laptop `640px - 1024px`, desktop `> 1024px`), `>= 44x44px` tap targets with spacing, zero horizontal scroll, fluid `clamp()` typography.
- **Asset Integrity (R-23):** Every generated/retouched asset is explicitly approved by the user (already confirmed via `/grill-me`), and hero portrait output must be visually verified to preserve facial likeness and remove the hand/tissue.

---

## 4. Approaches Considered & Selected

1. **Next.js (App Router) + TypeScript + Tailwind CSS v4 (Selected)**
   - *Pros:* Matches Rifa's own newest production stack (`hongo-study-v2`, `Project-MPSI-Warteg-POS`); first-class Vercel deployment; static pre-rendering (`generateStaticParams`) for all 10 `/projects/[slug]` case studies; native `next/image` optimization; per-route SEO & OpenGraph metadata; seamless client state for instant EN/ID toggling and archive filtering.
   - *Trade-offs:* Slightly heavier build tooling than raw HTML/Astro, negligible at runtime due to static generation.
2. **Astro + Tailwind CSS v4**
   - *Pros:* Minimal client JavaScript.
   - *Trade-offs:* Extra wiring for shared client bilingual state across islands; outside Rifa's primary React/Next.js maintenance workflow.
3. **Vite + React SPA**
   - *Pros:* Simple client setup.
   - *Trade-offs:* Weak out-of-the-box per-route SEO/OpenGraph previews on Vercel and no built-in image optimizer.

The user selected **Approach 1: Next.js (App Router) + TypeScript + Tailwind CSS v4**, pushed to `Weinssy/Portofolio` and deployed to Vercel production (`wein6`).

---

## 5. Architecture & Page Design

### 5.1 Route Map
| Route | Purpose | Rendering |
|---|---|---|
| `/` | Editorial poster homepage faithfully adapted from the reference layout | Static (SSG) |
| `/projects` | Filterable archive of all 10 curated projects with category tabs, keyword filter, empty/loading states | Static (SSG) + client filtering |
| `/projects/[slug]` | Full engineering case study per project (overview, problem, role, architecture/stack, key capabilities, live/repo links, next/prev project navigation) | Static (`generateStaticParams`) |
| `not-found.tsx` | Editorial 404 recovery page with direct links back to Home and Projects | Static |

## 5.2 Homepage (`/`) Section Breakdown (RHYTHM 3)

**Reference Poster Geometry (Visual Source):** Based on the user's attached dark editorial poster (`media_1797071148020_083d3ef5.jpg`). Desktop hero uses a single relative container (`max-width: 1400px`, `min-height` sized naturally to content around `760px-860px` on desktop, never rigid `100vh` on mobile):
- **Layer 0 (Backdrop):** Giant condensed `PORTFOLIO` spanning ~96% container width across the upper 65% of the hero (`z-0`), fading vertically from crimson `#C81E1E` at top into `#1A0505` / `#0A0A0A`.
- **Layer 1 (Centerpiece):** Centered studio portrait (`z-10`), anchored to the hero baseline, width `clamp(260px, 40vw, 520px)`, bottom edge masked smoothly into `#0A0A0A` so torso melts into the canvas with zero hard rectangular border.
- **Layer 2 (Flanking Columns, `z-20`):** On desktop (`>= 1024px`), a 12-column overlay grid positions the left editorial identity stack (`cols 1-4`, bottom-aligned with a subtle radial dark scrim behind text to guarantee >= 12:1 contrast wherever letters approach the dark jacket) and the right craft-note + 3 KPI stats stack (`cols 9-12`, aligned vertically with the lower-middle portrait). On tablet (`640px-1023px`), the portrait + `PORTFOLIO` sits cleanly above a balanced 2-column identity + stats band. On phone (`< 640px`), single vertical flow: `PORTFOLIO` + portrait header, followed by identity stack, then a compact 3-column horizontal stat strip.

1. **Header / Top Utility Bar (`<header>` + `<nav>`)**
   - Skip-to-content link (`.sr-only` visible on keyboard focus).
   - Left: Brand anchor to `/` (`RIFA ZAM ZAMI` small stacked descriptor: `SOFTWARE DEVELOPER` in crimson `#EF4444` / `PRODUCT BUILDER` in off-white `#F4F2EE`).
   - Center/Right desktop nav: real links only: `Projects` (`/projects`), `Process` (`/#process`), `Contact` (`/#contact`), plus compact `EN | ID` segmented language switch (`aria-pressed` states, `>= 44px` touch target) and honest status label `OPEN FOR INTERNSHIP & FREELANCE` (solid crimson diamond/dot marking active availability, zero pulsing glow).
   - Mobile (`< 768px`): Compact top bar with brand, `EN | ID` toggle, and clearly labeled `Menu` button (`aria-expanded`, `aria-controls`) opening an accessible full-width dropdown drawer with Escape-to-close and `>= 44px` links.

2. **Hero Section (`<section aria-labelledby="hero-name">`)**
   - Architectural backdrop layer: Giant condensed crimson wordmark `PORTFOLIO` (`aria-hidden="true"`) spanning full container width (`clamp(4.75rem, 19.5vw, 17.5rem)`), vertical gradient fading softly from `#C81E1E` at top into `#1A0505` / `#0A0A0A` at bottom so portrait foreground pops with depth.
   - Center foreground: Studio-edited portrait (`public/images/hero-portrait.png`) rendered via standard `<img>` / Next `<Image priority fetchPriority="high" width={760} height={920}>`, seamlessly bottom-masked into `#0A0A0A` via gradient overlay, zero hand/tissue, authentic face preserved.
   - Left editorial column (overlaps lower-left subtly on desktop, stacks cleanly below portrait on mobile):
     - Italic serif greeting (`Hello, I'm` / `Halo, saya`)
     - Primary `<h1>` (`id="hero-name"`): stacked `RIFA ZAM` / `ZAMI` in `Anton` condensed uppercase
     - Crimson subtitle (`#EF4444`): `SOFTWARE DEVELOPER & PRODUCT BUILDER`
     - Short 2-sentence factual bio (zero buzzwords): mentions building full-stack web apps, UMKM information systems, and local-first Android tools from South Jakarta.
     - Crisp action row: primary crimson CTA (`Browse Projects` -> `/projects`) and secondary hairline CTA (`Get in Touch` -> `/#contact`), plus subtle `BASED IN SOUTH JAKARTA, ID` line.
   - Right editorial column:
     - Concise craft line: `Turning real operational problems into shipped software.` (EN) / `Mengubah masalah operasional nyata menjadi perangkat lunak siap pakai.` (ID).
     - 3 hairline-separated verified metrics (R-17 compliant):
       - `10+` `SHIPPED PROJECTS` (Web, Android, Tools)
       - `7+` `LIVE DEPLOYMENTS` (Vercel & GitHub Pages)
       - `3` `CORE PLATFORMS` (Web, Android, AI Kit)

3. **Selected Projects Section (`01` - `03`)**
   - Header bar: `SELECTED PROJECTS` (`<h2>`) on left, `VIEW ALL PROJECTS →` link to `/projects` on right.
   - 3-column desktop grid (2-col on tablet with first flagship card spanning full width for intentional asymmetry, 1-col on phone):
     - `01` **Hongo Study v2** | `FULL-STACK EDTECH WEB APP` (Next.js, Supabase, SM-2 SRS; live at `hongo-study-v2.vercel.app`)
     - `02` **Warteg Pak Sanam Systems** | `UMKM POS & CATERING PLATFORM` (Next.js 15, Supabase PostgreSQL/RLS, QRIS Catering + Cashier POS; catering live at `project-rpl-warteg-catering.vercel.app`)
     - `03` **Bio Smart** | `INTERACTIVE BIOLOGY & 3D ATLAS` (React 19, Vite, Three.js, Offline PWA; live at `weinssy.github.io/Bio-Smart/`)
   - Each card displays a crisp 16:10 real product screenshot with subtle hover frame elevation (never clipping text), crimson numeric index (`01`, `02`, `03`), concise title & category, tech stack line, and directional arrow cue (`→`) linking to `/projects/[slug]`.

4. **Tri-Column Editorial Band (`#process`)**
   - Full-width horizontal hairline top & bottom, divided internally by vertical `1px solid #262626` borders on desktop (reflows to 2-column on tablet, stacked single column on phone):
   - **Column 1: Education & Skills**
     - `EDUCATION`:
       - `B.Sc. in Information Systems` (`S1 Sistem Informasi`), Institut Teknologi dan Bisnis Ahmad Dahlan Jakarta | `2024 - Present`
       - `IMSISFO` (Information Systems Student Association), Active Organization Involvement | `2024 - Present`
     - `SKILLS`: Grouped rectangular crisp-bordered tags (`2px` radius, neutral dark `#121212`, `#525252` border) covering only real technologies proven across Rifa's repos: `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `Supabase`, `PostgreSQL & RLS`, `Kotlin`, `Jetpack Compose`, `Room DB`, `Three.js`, `Remotion`, `PWA & Offline`, `System Analysis (SDLC)`, `Git & Vercel`.
   - **Column 2: Work Process**
     - 5 vertical numbered steps (`01` to `05`) with bespoke angular geometric SVGs inside crisp circular hairline rings linked by a vertical line:
       - `01 SCOPE & ANALYSIS`: Mapping user workflows, domain rules, and real constraints before touching code.
       - `02 SYSTEM ARCHITECTURE`: Designing database schemas, access policies, and route structures that scale cleanly.
       - `03 INTERFACE CRAFT`: Building high-contrast, responsive layouts where every visual element has a clear job.
       - `04 ENGINEERING`: Implementing typed frontend, backend logic, or local-first Android modules with tests.
       - `05 SHIP & VERIFY`: Running production builds, browser checks, and deploying live on Vercel or GitHub Pages.
   - **Column 3: Crimson Editorial Statement Panel**
     - Deep crimson gradient surface (`#7A0D14` to `#3A0509`, `>= 9.91:1` white text contrast), giant quote mark, original non-slop statement:
       - EN: `"Good software earns its place when real people can rely on it every day, without friction or noise."`
       - ID: `"Perangkat lunak yang baik terbukti ketika orang nyata bisa mengandalkannya setiap hari, tanpa hambatan atau kerumitan berlebih."`
     - Italic serif signature (`Rifa Zam Zami`) and crisp bottom line (`OPEN FOR INTERNSHIPS, FREELANCE BUILDS, AND COLLABORATION.`).

5. **Contact & Footer Section (`#contact`, `<footer>`)**
   - Left column: Bold condensed `LET'S WORK TOGETHER`, direct factual paragraph (open for software engineering internships, freelance web/system builds, and technical collaborations), and an accessible interactive **Quick Project Inquiry** disclosure/form (`Your Name`, `Your Email`, `Message` with explicit `<label for>`, honest placeholders, validation errors in text+icon, and actions to open pre-filled email via `mailto:` OR copy formatted brief to clipboard with live status announcement).
   - Center column: Clean circular-icon contact list:
     - Email (`rifazamzami13@gmail.com`) with one-click `Copy` button + `mailto:` link
     - GitHub (`github.com/Weinssy`) external link
     - Live Deployments (`Projects Archive` -> `/projects`)
     - Location (`South Jakarta, Indonesia`)
   - Right column: Moody studio dark laptop editorial visual (`public/images/footer-laptop.png`) blended seamlessly into `#0A0A0A` showing Rifa's portfolio preview.
   - Bottom legal/utility strip: `© 2026 Rifa Zam Zami` + back-to-top anchor + quick nav links (`Home`, `All Projects`, `GitHub`).

### 5.3 All Projects Archive (`/projects`)
- Full catalog of all **10 curated real projects** with verified local workspace paths and full GitHub URLs (source of truth for every case study so zero facts are ever fabricated):
  1. `hongo-study` — **Hongo Study (v2 & v1)** (`Web App`) | Live: `https://hongo-study-v2.vercel.app` (v2) & `https://hongo-study.vercel.app` (v1) | Repos: `https://github.com/Weinssy/hongo-study-v2` & `https://github.com/Weinssy/Hongo-Study` | Local: `d:\Project Wein\hongo-study-v2`, `d:\Project Wein\Hongo Study`
  2. `warteg-pak-sanam` — **Warteg Pak Sanam (POS & Catering)** (`Information Systems`) | Live: `https://project-rpl-warteg-catering.vercel.app/` (Catering RPL) | Repos: `https://github.com/Weinssy/Project-MPSI-Warteg-POS` & `https://github.com/Weinssy/Project-RPL-Warteg-Catering` | Local: `d:\Project Wein\Project-MPSI-Warteg-POS`, `d:\Project Wein\Project-RPL-Warteg-Catering` (verified UMKM partner Warteg Pak Sanam Cilandak Barat; Rifa's exact role documented in README RACI: Project Manager, System Analyst, & Backend/Database Lead)
  3. `bio-smart` — **Bio Smart** (`Web App`) | Live: `https://weinssy.github.io/Bio-Smart/` | Repo: `https://github.com/Weinssy/Bio-Smart` | Local: `d:\Project Wein\Bio Study`
  4. `fast-track` — **Fast Track** (`Android`) | Repo: `https://github.com/Weinssy/Fast-Track` | Local: `d:\Project Wein\Fast Track`
  5. `duesoon` — **DueSoon** (`Android`) | Repo: `https://github.com/Weinssy/DueSoon` | Local: `d:\Project Wein\DueSoon`
  6. `monoroutine` — **MonoRoutine** (`Web App`) | Live: `https://weinssy.github.io/MonoRoutine-Web-App/` | Repo: `https://github.com/Weinssy/MonoRoutine-Web-App`
  7. `short-video-agent-kit` — **Short Video Agent Kit** (`Tools & AI`) | Repo: `https://github.com/Weinssy/short-video-agent-kit`
  8. `jaga-igd-sim` — **Jaga IGD Sim** (`Tools & AI`) | Live: `https://jaga-igd.ai.studio` | Repo: `https://github.com/Weinssy/Jaga-IGD-Sim` | Local: `d:\Project Wein\Jaga-IGD-Sim`
  9. `fokus-kuliah` — **Fokus Kuliah** (`Web App`) | Live: `https://weinssy.github.io/fokus-kuliah/` | Repo: `https://github.com/Weinssy/fokus-kuliah` | Local: `d:\Project Wein\Project Vibe Coding\fokus-kuliah`
  10. `split-bill-kelompok` — **Split Bill Kelompok** (`Web App`) | Live: `https://weinssy.github.io/split-bill-kelompok/` | Repo: `https://github.com/Weinssy/split-bill-kelompok` | Local: `d:\Project Wein\split-bill-kelompok`
- **Case Study Sourcing Policy (Builder Call):** Every `/projects/[slug]` narrative (year, role, problem, architecture, capabilities, verified dependencies) is extracted directly from each project's real README, git metadata, `package.json` / `build.gradle.kts`, and codebase. Where a personal solo repo has no team table, role is stated honestly as `Sole Developer / Creator`; where a coursework repo has explicit team attribution (e.g., Warteg Pak Sanam MPSI), Rifa's exact documented role is cited. Zero invented metrics or features.
- Category filter buttons (`All`, `Web App`, `Information Systems`, `Android`, `Tools & AI`) with real item counts, plus an instant keyword search input (`<label>` visible, clear button).
- Complete R-27 states:
  - **Empty state** when a search/filter yields zero projects (explains the active query/category and provides a one-click `Reset Filters` button).
  - **Loading state** (`loading.tsx` route fallback with descriptive loading label).
  - **Error state** (`error.tsx` recovery boundary with retry button and home link).

### 5.4 Case Study Page (`/projects/[slug]`)
- Editorial header: Breadcrumb (`Projects / 01`), project number in crimson, large condensed `<h1>` title, domain category, year, role, and primary action buttons (`Open Live App` if deployed + `View Source on GitHub`).
- Large crisp 16:10 hero screenshot/preview frame (for dual-system projects like Warteg Pak Sanam or Hongo Study v1/v2, shows primary + companion live/repo links cleanly).
- Structured case-study sections tailored to real facts from each repo:
  - **The Problem & Context**
  - **My Role & Key Engineering Decisions**
  - **Core Capabilities** (concise factual list without decorative emojis)
  - **Technical Stack & Architecture** (verified dependencies only)
- Bottom pagination: Previous / Next project navigation links (`← Previous Project` / `Next Project →`).

---

## 6. Bilingual State & Implementation Details

- Typed dictionary in `src/lib/i18n.ts` and `src/data/projects.ts` with `en` and `id` strings side-by-side so TypeScript enforces zero missing translations.
- `LanguageProvider` client context reads initial preference (`"en"` default to preserve poster parity; syncs from `localStorage` on mount without hydration mismatch flash by rendering deterministic English SSR and syncing seamlessly, updating `document.documentElement.lang` between `"en"` and `"id"`).
- All static metadata (`<title>`, OpenGraph) generated cleanly in English for universal sharing, while interactive content toggles smoothly across all routes (`/`, `/projects`, `/projects/[slug]`).

---

## 7. Asset Production Plan (Approved Under R-23)

1. **Hero Portrait (`public/images/hero-portrait.png`):**
   - **Primary path:** Use the built-in `image-generator` subagent (Nano Banana image editing) with `C:\Users\MyBook Hype AMD\OneDrive\Pictures\Kampus\Profil Picture.jpg` as reference to remove the left arm/tissue cleanly, replace the classroom background with pure matte `#0A0A0A` studio darkness, and dress Rifa in a clean dark charcoal/black tailored blazer & dark shirt while preserving 100% authentic facial likeness and hair.
   - **Verification & fallback (Builder Call):** Visually inspect the edited portrait side-by-side against the original photo. If any facial drift occurs, retry with tighter identity preservation OR fall back to deterministic crop/masking above/right of the hand + studio dark color grading so Rifa's exact real face is never compromised. Present the hero portrait to the user for quick visual confirmation before final production deploy.
2. **Real Live Project Screenshots (`public/images/projects/*.png`):**
   - Capture genuine `1280x800` browser screenshots via headless Playwright from all publicly accessible live URLs (`hongo-study-v2.vercel.app`, `project-rpl-warteg-catering.vercel.app`, `weinssy.github.io/Bio-Smart/`, `weinssy.github.io/MonoRoutine-Web-App/`, `weinssy.github.io/fokus-kuliah/`, `weinssy.github.io/split-bill-kelompok/`).
   - **Auth-gate fallback (Builder Call):** For `jaga-igd.ai.studio` (which may trigger Google AI Studio OAuth), test public accessibility first; if gated, spin up the local Vite app at `d:\Project Wein\Jaga-IGD-Sim` briefly and capture a genuine `1280x800` screenshot directly from localhost.
3. **Native Android & Tooling Previews (`fast-track`, `duesoon`, `short-video-agent-kit`):**
   - **Builder Call:** No Android emulator or Gradle build needed. Inspect the real Kotlin/Jetpack Compose UI code in `d:\Project Wein\Fast Track` and `d:\Project Wein\DueSoon` (plus `short-video-agent-kit` repo structure/templates) and render crisp, code-faithful `1280x800` dark studio mobile/preview showcase frames via headless Playwright HTML rendering so every screen element, label, and color accurately matches the real app code (never generic stock illustrations or fake terminals).
4. **Footer Laptop Visual (`public/images/footer-laptop.png`):**
   - Use `image-generator` subagent to create a moody matte-black laptop resting on a pure `#0A0A0A` studio desk displaying the crimson-and-obsidian portfolio hero aesthetic (composited cleanly so edges dissolve into `#0A0A0A` with zero seam).

---

## 8. Git, Vercel, & Canonical Domain Configuration (Builder Calls)

- **Git Repository State:** `https://github.com/Weinssy/Portofolio` already exists on GitHub with an initial `README.md` (12 bytes) on `main`. Initialize git in `d:\Project Wein\Portofolio`, link `origin`, pull/integrate cleanly with `main` without force-pushing, commit all work cleanly, and push.
- **Vercel Project & Canonical Origin:** Under Vercel scope `wein6`, no portfolio project exists yet. Deploy cleanly with `vercel --prod --yes` under project name `rifa-portofolio` (or `portofolio` if available under `wein6`).
- **Dynamic `metadataBase`:** Configure `metadataBase` in `src/app/layout.tsx` using `process.env.NEXT_PUBLIC_SITE_URL` -> `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` -> `https://${process.env.VERCEL_URL}` -> `http://localhost:3000` so canonical URLs and OpenGraph tags automatically match the live Vercel production origin (and any future custom domain) with zero hardcoded guesswork.

---

## 9. What's Left to the Builder

- Exact Tailwind v4 CSS custom properties, spacing tokens, and breakpoint fine-tuning inside `globals.css`.
- Exact subtle motion timings (CSS transitions + IntersectionObserver scroll reveals wrapped cleanly in `@media (prefers-reduced-motion: no-preference)`).
- Exact SVG path coordinates for the custom geometric icons (process steps & contact badges).
- Running `contrast-check.py`, `npm run build`, live desktop/tablet/mobile browser verification (click-through of every control + zero console errors), Git commit + push to `Weinssy/Portofolio`, and Vercel production deployment (`vercel --prod`).
