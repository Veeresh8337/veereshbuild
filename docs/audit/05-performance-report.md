# 05 — Performance Engineering Report

## 1. Measurement Scope & Constraints
- **Measured in Environment:** Production build compilation (`npx next build --webpack`), static/SSG route output, pre-rendered HTML size, CSS bundle size, and client JS chunk breakdown in `.next/static/chunks/`.
- **Not Measured in Offline Sandbox:** Live browser Lighthouse scores (Performance, Accessibility, Best Practices, SEO) and field/lab Core Web Vitals (LCP, INP, CLS) could not be executed because neither `chromium` / `google-chrome` / `lighthouse` nor network access is available in the sandbox environment. We do **not** report synthetic or invented Lighthouse scores.

## 2. Optimizations Implemented (Verified in Codebase)
1. **Eliminated Render-Blocking Preloader & Scroll Hijacking:**
   - Removed `components/Preloader.tsx` (800ms+ forced splash overlay blocking first visual interaction and delaying LCP).
   - Removed `components/HowWeBuild.tsx` and unused `components/EventsSection.tsx` (heavy GSAP `ScrollTrigger` pinning & continuous scroll-scrubbing listeners).
   - Removed `components/SkillsMarquee.tsx` continuous marquee animation loop.
2. **Removed Eager Autoplay Third-Party Embeds & External Stock Assets:**
   - Removed `components/CTASection.tsx`, eliminating an eagerly-loaded autoplay YouTube `<iframe>` (`S2T7Bm17Bng`) and 4 uncached `randomuser.me` external images.
3. **Server-First Rendering & Static Pre-Rendering (SSG):**
   - Converted `/projects`, `/projects/[id]`, `/blog`, and `/blog/ai-agents-architecture` from `"use client"` pages into Server Components (`○` Static / `●` SSG).
   - Added `generateStaticParams` for all 5 `/services/[slug]` pages and all 6 `/projects/[id]` pages, producing 24 static/SSG build outputs.
4. **Image & Font Delivery:**
   - Replaced raw `<img>` tags across homepage, case studies, awards, founder bio, and blog with `next/image` (`fill`, responsive `sizes`, `priority` on above-the-fold hero images) and enabled `AVIF` + `WebP` formats in `next.config.ts`.
   - Removed `Times New Roman` and external render-blocking font dependencies, configuring clean zero-CLS system sans/mono typography stacks in `app/globals.css`.
5. **Reduced Motion Support:**
   - Added `@media (prefers-reduced-motion: reduce)` rules in `app/globals.css` disabling smooth-scroll and long transitions/animations for users preferring reduced motion.

## 3. Measured Production Build Artifacts (Post-Optimization)
- **Pre-rendered Homepage (`/.next/server/app/index.html`):** `152,471` bytes (~149 KB uncompressed HTML)
- **Compiled CSS (`/.next/static/css/3b557145b648f907.css`):** `44 KB`
- **Total Client JS Chunks Directory (`/.next/static/chunks/`):** `1.1 MB` across all chunks (lazy-loaded per route; shared framework + main + polyfills + app chunks)
- **Lint (`@next/next/no-img-element`):** Reduced from **10 warnings** at baseline to **0 warnings**.

## 4. Recommended Post-Deploy Performance Verification
Run Lighthouse (mobile & desktop) and Web Vitals checks against the deployed Vercel preview URL before final sign-off to confirm LCP ≤ 2.5s, INP ≤ 200ms, and CLS ≤ 0.1.
