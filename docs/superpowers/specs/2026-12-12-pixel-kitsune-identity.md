# Short Design Update: Pixel Kitsune Personal Identity Motif

**Date:** 2026-12-12  
**Owner:** Rifa Zam Zami (`Weinssy`)

## Summary
Replace the Hero product screenshot stack with an original chunky minimalist **Pixel Kitsune** mascot (~30×24 crisp-edge SVG in obsidian `#0A0A0A`, warm ivory `#F4F2EE`, stone `#CEC8C0`, and crimson `#EF4444`/`#B91C1C`), directly connected to Rifa's Japanese learning product (`Hongo Study`), GitHub bio (`Grinding`), and the portfolio's editorial obsidian-crimson palette.

## Placement & Interaction
- **Hero (`src/components/hero-section.tsx`):** Centered in front of the massive crimson `PORTFOLIO` backdrop. Accessible interactive `<button>` toggles between calm focus (`WEINSSY · GRINDING`) and happy greeting (`^ ^` eyes, `KON! READY TO BUILD` / `KON! SIAP MEMBANGUN`) with zero endless loops.
- **Browser Favicon (`src/app/icon.svg`):** 16×16 symmetric Pixel Kitsune head emblem.
- **Crimson Statement Panel (`src/components/editorial-band.tsx`):** 28px mini Pixel Kitsune emblem paired cleanly beside Rifa's signature.
- **404 Page (`src/app/not-found.tsx`):** Curious Pixel Kitsune (`?`) beside the editorial 404 recovery message.
