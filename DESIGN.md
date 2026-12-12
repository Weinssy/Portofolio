# DESIGN.md: Rifa Zam Zami Portfolio

> Direction document derived from the user's reference poster and interview decisions.
> Applies `antislop` (mode: `during`) across UI, copywriting, accessibility, mobile layout, and code hygiene.

## Design Read

Reading this as: Editorial developer & product-builder portfolio for tech recruiters and freelance/UMKM clients, in a dark obsidian-and-crimson magazine poster language, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

- **Dial:** `ENERGY 3 / RHYTHM 3 / MOTION 2`
- **Owner & Brand Identity:** Rifa Zam Zami (`Weinssy`), Information Systems student at Institut Teknologi dan Bisnis Ahmad Dahlan Jakarta, Software Developer & Product Builder based in South Jakarta, Indonesia.

## Visual Identity & Personality

- **Character:** High-contrast editorial print poster translated into a fast, interactive web showcase. Confident, structured, direct, and grounded in real shipped products.
- **Core Motif:** Massive condensed display typography layered behind an original chunky minimalist Pixel Kitsune mascot (reflecting Rifa's Hongo Study Japanese craft and "Grinding" builder persona), paired with sharp 1px architectural hairlines, red numeric indices (`01`, `02`, `03`), and high-contrast monochrome surfaces interrupted by crimson strictly at focal moments.
- **Dark Default Reason (R-21):** Explicitly requested via the user's dark editorial reference poster; dark obsidian establishes print-poster depth and keeps colorful live app screenshots visually anchored without border glare.

## Color Palette (WCAG AA Verified via `contrast-check.py`)

Limited to neutral obsidian surfaces plus 1 crimson accent family (R-29):

| Token | Hex | Role | Verified Contrast (WCAG AA) |
|---|---|---|---|
| `--bg-canvas` | `#0A0A0A` | Primary page canvas | Base |
| `--bg-surface` | `#121212` | Card frames, secondary panels, interactive surfaces | Subtle elevation over canvas |
| `--bg-elevated` | `#1A1A1A` | Hover states, modal/menu surface, active chips | Clear surface lift |
| `--border-hairline` | `#262626` | 1px structural architectural grid dividers | Non-text divider |
| `--border-control` | `#6B6863` | Interactive control borders (buttons, inputs, chips) | 3.57:1 on `#0A0A0A`, 3.38:1 on `#121212` (WCAG 1.4.11 PASS) |
| `--text-primary` | `#F4F2EE` | Primary headings and body copy (warm crisp off-white) | 17.71:1 on `#0A0A0A` (PASS) |
| `--text-secondary` | `#B0ACA6` | Supporting paragraphs, metadata, subtitles | 8.77:1 on `#0A0A0A` (PASS) |
| `--accent-crimson` | `#EF4444` | Small/normal-size red text labels, active indices, focus accents | 5.26:1 on `#0A0A0A` (PASS normal & large) |
| `--accent-crimson-display` | `#B91C1C` | Oversized display background wordmark (`PORTFOLIO`), solid CTA button fill with `#FFFFFF` text | 3.06:1 large display on `#0A0A0A` (PASS large); 6.47:1 `#FFFFFF` on `#B91C1C` (PASS normal) |
| `--panel-crimson-from` | `#7A0D14` | Crimson editorial quote panel primary tone | 9.91:1 `#F4F2EE` on `#7A0D14` (PASS) |
| `--panel-crimson-to` | `#3A0509` | Deep shadow corner of crimson quote panel | > 14:1 `#F4F2EE` on `#3A0509` (PASS) |

## Typography (R-06: Purposeful Pairing, Non-Default)

- **Display / Poster Headings:** `Anton` (condensed, tall geometric poster display matching the exact visual weight of the reference's `PORTFOLIO` backdrop, stacked `RIFA ZAM ZAMI` headline, red KPI figures, and section titles).
- **Body & UI Copy:** `Plus Jakarta Sans` (clean Indonesian-born modern humanist grotesque with crisp legibility across both English and Bahasa Indonesia diacritics/cadence; avoids AI-default Inter/Geist/Space Grotesk).
- **Editorial Accent Script:** `Cormorant Garamond` Italic (for the quiet `"Hello, I'm"` intro above the name and personal signature inside the crimson quote panel, keeping editorial magazine refinement without messy novelty fonts).
- **Fluid Scale:** All headings and the `PORTFOLIO` hero wordmark scale via CSS `clamp()` so desktop commands poster scale while mobile stays cleanly framed with zero overflow.

## Layout & Rhythm (RHYTHM 3)

Each section on `/` uses a visibly distinct editorial composition:
1. **Top Utility Bar:** Minimal asymmetric rail (left role + home link, center/right minimal page links `Projects` / `Contact`, crisp `EN | ID` language switch, availability status without decorative pulsing dots).
2. **Hero Stage:** Full-width giant crimson `PORTFOLIO` display layer behind an interactive chunky minimalist Pixel Kitsune SVG mascot (clicking/activating toggles calm focus vs. happy greeting), flanked cleanly by asymmetric desktop columns (left: script greeting, stacked name, role subtitle, concise bio, CTAs, Jakarta location; right: short engineering positioning note + 3 hairline-divided verified KPI stats). Reflows cleanly on tablet and mobile with DOM order matching visual order.
3. **Selected Projects (`01` to `03`):** Asymmetric/editorial 3-column showcase with crisp 16:10 real product screenshots, sharp corners (`2px` radius for print-poster discipline), bold crimson numeric indices, title + domain subtitle, and direct link to `/projects/[slug]`, plus top-right `View All Projects` link to `/projects`.
4. **Tri-Column Editorial Band (separated by 1px architectural hairlines):**
   - Column 1: `Education & Skills` (ITB Ahmad Dahlan Jakarta S1 Information Systems 2024 - Present, IMSISFO organization, grouped real skill tags without pill bloat).
   - Column 2: `Work Process` (5 concrete engineering stages: `01 Scope & Analysis`, `02 System Design`, `03 Interface Craft`, `04 Build & Test`, `05 Ship & Verify`, connected by a clean vertical rail and bespoke minimal geometric SVGs).
   - Column 3: Crimson Editorial Quote Panel (deep crimson gradient surface, Rifa's authentic engineering principle, italic signature, and direct action cue).
5. **Contact & Footer (`Let's Work Together`):** Asymmetric 3-part band: left headline + availability + quick interactive inquiry form toggle/section; middle direct verified contact rows (Email, GitHub, Location, interactive copy-email control); right moody dark laptop editorial visual featuring the portfolio showcase.

## Purpose Decisions (R-31 One-Line Reasons)

- **Why obsidian + crimson:** Directly fulfills the user's editorial reference poster while maintaining verified WCAG AA contrast across every text tier.
- **Why subtle gradient on `PORTFOLIO` wordmark and crimson quote card (R-01):** Vertical dark fade on `PORTFOLIO` lets the Pixel Kitsune mascot separate forward in depth; dark corner vignette on the quote card creates print-paper richness while boosting text contrast above 9.9:1.
- **Why sharp 2px/4px radius instead of pills (R-11):** Matches high-fashion/editorial print geometry and visually separates cards, skill tags (`2px`), circular process nodes (`9999px` only for numbered step markers and contact icon rings), and primary actions (`4px`).
- **Why selective drop shadow on Hero Kitsune (R-12):** Applied strictly to the Hero Pixel Kitsune SVG so the warm ivory silhouette separates clearly above the deep crimson `PORTFOLIO` backdrop while keeping all page sections flat and matte.
- **Why bespoke Pixel Kitsune SVG mascot (R-22, R-23):** Explicitly requested and approved by the user; directly tied to Rifa's Japanese learning platform (`Hongo Study`) and palette (obsidian + ivory + crimson), rendered as compact crisp-edge SVG (`< 3 KB`), repeated subtly as browser favicon, mini signature emblem, and 404 companion.
- **Why zero glassmorphism & minimal glow (R-10, R-13):** Solid matte obsidian surfaces keep print-poster sharpness; at most one subtle radial crimson falloff behind the Hero Pixel Kitsune centerpiece to ground depth.
- **Why custom bespoke 1.5px geometric SVG icons instead of generic Lucide icons (R-04):** Gives the 5 process steps and contact links a unified angular editorial line quality that belongs to this portfolio instead of a default template kit.
- **Why selective arrows (R-08):** Right arrow appears only on navigation links (`View All Projects`, project detail cards, external live demo links) where it signals movement to another page, never stamped blindly on every button.
- **Why MOTION 2 choreography (R-19):** Crisp staggered entrance on hero elements and subtle scroll reveal on section bands direct reading order down the poster; zero endless loops or floating animations; fully disabled under `prefers-reduced-motion: reduce`.

## Approved Visual Assets (R-23)

All assets explicitly confirmed by the user during `/grill-me`:
1. **Bespoke Pixel Kitsune SVG System (`src/components/pixel-kitsune.tsx`, `src/app/icon.svg`):** Custom crisp-edge 30x24 pixel-art Kitsune in calm, happy, and 404 curious states plus 16x16 favicon/emblem, built strictly in the obsidian-ivory-crimson palette.
2. **Project Previews (`public/images/projects/*.png`):** Real live screenshots captured via headless browser from all 7 deployed web apps (`hongo-study-v2`, `project-rpl-warteg-catering`, `Bio-Smart`, `MonoRoutine-Web-App`, `jaga-igd.ai.studio`, `fokus-kuliah`, `split-bill-kelompok`), plus code-accurate rendered preview shots for local/native projects (`Fast Track`, `DueSoon`, `Short Video Agent Kit`).
3. **Footer Laptop Visual (`public/images/footer-laptop.png`):** Dark matte desk and laptop visual blended seamlessly into `#0A0A0A` showing the portfolio's dark editorial aesthetic.

## Copywriting Guardrails

- Zero em dashes (`—`) anywhere in EN or ID UI text (R-02). Use commas, periods, colons, hyphens for date ranges (`2024 - Present`), or parentheses.
- Zero AI buzzwords (`seamless`, `powerful`, `cutting-edge`, `revolutionary`, `next-generation`, `effortless`, `unlock`, `elevate`) (R-16).
- Zero generic CTAs (`Get Started`, `Learn More`, `Explore`, `Discover`, `Try Now`) (R-15). Use specific actions (`Read Case Study`, `View Live App`, `Browse All 10 Projects`, `Send Project Inquiry`, `Copy Email`).
- Zero invented stats, clients, or testimonials (R-17, R-18, R-36, R-38).
