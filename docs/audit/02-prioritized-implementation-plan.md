# 02 — Prioritized Implementation Plan

## P0 — Critical Production Fixes
1. **Remove Unfinished & Unverified Content:**
   - Remove `[ADD METRIC]`, `[ADD REAL TESTIMONIAL]`, `randomuser.me` stock avatars, autoplay YouTube embed, unverified claims (`15+ MVPs shipped`, `100% on-time delivery`, `50K+ GitHub commits`, `15+ Technical Articles`, `2,000+ subscribers`), fake blog cards, and unverified template projects (`invoicer`, `buildhand`, `prognos-labs`, `fridayjob24`).
   - Omit testimonials section until authentic owner-supplied client quotes exist.
2. **Fix Navigation & Routing:**
   - Point navbar logo to `/`, Services to `/#services`, Case Studies to `/projects`, Process to `/#process`, Founder to `/#founder`, Contact to `/#contact`.
   - Replace all `href="#"` links across `Navbar`, `Footer`, `blog`, and case studies.
   - Add `app/not-found.tsx` and call `notFound()` for unknown `/projects/[id]` and `/services/[slug]`.
   - Add `scroll-padding-top: 88px` for sticky navbar anchor clearance.
3. **Resolve Content & Brand Contradictions:**
   - Separate delivery models explicitly: Fixed-Scope MVP Sprint (~21 days, subject to scope), Custom Business Software (determined during discovery), AI Automation (complexity-based), Enterprise Software (milestone-based).
   - Standardize `My Horoscope` stack to `Next.js`, `Python FastAPI`, `Google Gemini LLM`, `Swiss Ephemeris`, `GCP Compute Engine`.
   - Reposition all copy from solo freelancer/coding-school clone to **VeereshBuild**, a founder-led product engineering studio.

## P1 — Architecture, SEO, Lead System & UX
1. **Homepage Restructuring (11-step conversion sequence):**
   - Navigation -> Hero -> Verified Trust Indicators -> Core Services -> Featured Case Studies -> Development Process -> Why VeereshBuild -> Meet the Founder & Awards -> Inquiry Form -> Footer.
2. **Dedicated Service Architecture (`/services/[slug]`):**
   - Implement `/services/mvp-development`, `/services/custom-software`, `/services/ai-automation`, `/services/mobile-app-development`, `/services/cloud-backend` with deliverables, audiences, problems solved, timelines, related case studies, FAQs, and preselected inquiry CTAs.
3. **Portfolio & Case Studies (`/projects`, `/projects/[id]`):**
   - Unify black-and-orange studio styling.
   - Feature `Multi-Tenant Pharmacy ERP & POS` (`Active QA / Pre-Deployment`) alongside `My Horoscope`, `Aumniverse`, `SecureVote`, `Khetak`, and `SmartWatts`.
4. **Lead Generation & Backend API (`/api/inquiries`):**
   - Full client + server validation, international phone support, currency & budget ranges, consent checkbox, honeypot spam check, per-IP rate limiting, idempotency deduplication, PII-safe structured logging, Resend/webhook/local storage adapters without faking delivery.
5. **Technical SEO & Performance:**
   - Metadata, canonical URLs, `sitemap.ts`, `robots.ts`, dynamic `opengraph-image.tsx`, JSON-LD (`Organization`, `Service`, `FAQPage`, `Article`, `BreadcrumbList`), Server Component conversion, `next/image`, font & reduced-motion fixes, remove blocking preloader & GSAP scroll hijacking.

## P2 — Security, Accessibility, Testing & Documentation
1. **Security & Legal:** HTTP security headers in `next.config.ts`, `.env.example`, `/privacy` and `/terms` pages.
2. **Accessibility:** WCAG 2.2 AA contrast, focus rings, semantic landmarks, 44px+ touch targets, ARIA attributes.
3. **Testing & Audit Docs:** Node unit + live HTTP integration tests (`tests/`), lint/typecheck/production build verification, and all 8 audit documents under `docs/audit/`.
