# Editorial Signal Portfolio Template

A reusable, config-driven Next.js App Router portfolio template reverse-engineered from high-craft dark-mode editorial engineering portfolios.

## Architecture & Tech Stack
- **Framework:** Next.js 15 (App Router) + TypeScript
- **Typography:** `Instrument Serif` (upright + italic contrast) + `DM Sans` + `JetBrains Mono`
- **3D & Shaders:** `three` (`Points` + `ShaderMaterial` morphing between Wave Grid, Radial Ripples, and Fibonacci Sphere; plus a WebGL halftone portrait shader)
- **Motion:** `gsap` + `ScrollTrigger` (blur-to-sharp headings, `clipPath` reveals, staggered milestones, scroll progress bar) + `lenis` smooth scrolling
- **Icons:** `lucide-react`
- **Accessibility:** Full `prefers-reduced-motion` support + persistent `MOTION ON / OFF` toggle + `.sr-only` labels on scrambling `SignalText`

## Quick Start (for anyone)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Add your photos in `public/images/`:
   - `portrait.webp` (or `.jpg`/`.png` — dark background with strong subject contrast works best for the WebGL halftone shader)
   - `stage.webp` (optional speaking/workspace photo)
   - Project screenshots under `public/images/work/`
3. Edit **`src/config/portfolio.config.ts`** with your name, role, bio, metrics, projects, skills, YouTube video IDs, timeline, and social/contact links.
4. Run locally:
   ```bash
   npm run dev
   ```
5. Deploy directly to Vercel.
