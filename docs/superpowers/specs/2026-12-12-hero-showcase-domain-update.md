# Short Design Update: Hero Product Showcase & `weinssy.vercel.app`

**Date:** 2026-12-12  
**Owner:** Rifa Zam Zami (`Weinssy`)

## Changes Approved
1. **Remove personal portrait photo:** Permanently delete `public/images/hero-portrait.png` from workspace, Git HEAD, and production deployment.
2. **Hero Centerpiece Replacement (Interactive Layered Product Showcase):**
   - Replace portrait centerpiece with a live, natively clickable 3-layer product showcase over the giant crimson `PORTFOLIO` backdrop:
     - `01 Hongo Study` (primary center foreground frame, `priority`, `fetchPriority="high"`, links to `/projects/hongo-study`)
     - `02 Warteg Pak Sanam` (upper-left recessed layer on desktop, companion grid card below `01` on tablet/mobile, links to `/projects/warteg-pak-sanam`)
     - `04 Fast Track` (lower-right foreground Android accent layer on desktop, companion grid card on tablet/mobile, links to `/projects/fast-track`)
   - **Approach Chosen:** Native Next.js `<Link>` + `<Image>` layered DOM components rather than a pre-rendered static composite image, keeping retina sharpness, full keyboard/click navigation, and clean responsive reflow across `375px`, `768px`, and `1440px`.
3. **Production Domain Upgrade:**
   - Deploy under clean Vercel project `weinssy` (`https://weinssy.vercel.app`) connected to `https://github.com/Weinssy/Portofolio`.
   - After verifying HTTP 200 across all routes on `https://weinssy.vercel.app`, remove the previous `portofolio` (`portofolio-rosy-ten-43.vercel.app`) Vercel project as explicitly approved by the user.
