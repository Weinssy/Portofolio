# Rifa Zam Zami (Weinssy) Portfolio

Personal software developer and product builder portfolio built with Next.js App Router, React 19, TypeScript, and Tailwind CSS v4.

Live site: https://weinssy.vercel.app

## Highlights

- Editorial obsidian-and-crimson poster layout (`#0A0A0A` canvas, WCAG AA verified contrast palette, `Anton` + `Plus Jakarta Sans` + `Cormorant Garamond` typography) featuring an interactive bespoke crisp-edge Pixel Kitsune mascot and favicon
- Instant bilingual toggle (`EN | ID`) persisted across sessions and synced with `<html lang>`
- Three featured projects on `/` (`Hongo Study`, `Warteg Pak Sanam Systems`, `Bio Smart`) plus a filterable `/projects` archive and 10 statically generated `/projects/[slug]` case studies
- Real captured previews from live deployments alongside code-faithful previews for native Android and creator tooling repos
- Accessible keyboard navigation, `prefers-reduced-motion` support, interactive contact inquiry validation (`mailto:` + copy brief), and full `antislop` verification

## Commands

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
```

## Architecture

- `src/data/profile.ts` and `src/data/projects.ts`: verified profile data and 10 curated projects
- `src/lib/i18n.ts`: typed EN/ID UI dictionary
- `src/app/page.tsx`: editorial poster homepage
- `src/app/projects/page.tsx`: searchable and category-filterable archive
- `src/app/projects/[slug]/page.tsx`: statically generated case studies via `generateStaticParams`
