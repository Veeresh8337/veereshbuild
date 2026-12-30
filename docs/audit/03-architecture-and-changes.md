# 03 — Architecture & Changes Summary

## 1. Studio Information Architecture
VeereshBuild has been refactored from a single-page personal/cloned portfolio into a structured, founder-led product engineering studio web application built with Next.js App Router (`16.2.9`), React `19`, and TypeScript `5`.

### Route Map
- `/` — Conversion-ordered studio homepage (Navigation -> Hero -> Trust Indicators -> Core Services -> Featured Case Studies -> Our Development Process -> Why VeereshBuild -> Meet the Founder & Awards -> Discovery Call Inquiry -> Footer)
- `/services/mvp-development` — Fixed-Scope MVP Sprint (~21 days, subject to approved scope)
- `/services/custom-software` — Custom Business Software & ERP Systems (discovery-scoped)
- `/services/ai-automation` — AI Workflow Automation & Agents (integration-complexity scoped)
- `/services/mobile-app-development` — Cross-Platform Mobile Apps (iOS & Android)
- `/services/cloud-backend` — Cloud Infrastructure, APIs & Backend Engineering
- `/projects` — Unified Case Studies index
- `/projects/[id]` — Dedicated Case Study pages (`pharmacy-erp-pos`, `my-horoscope`, `aumniverse`, `securevote`, `khetak`, `smartwatts`)
- `/blog` — Engineering Insights index (listing published articles only)
- `/blog/ai-agents-architecture` — Technical article on production AI agent architectures
- `/privacy` — Privacy Policy aligned with actual inquiry and analytics practices
- `/terms` — Terms of Service aligned with discovery and SOW workflow
- `/api/inquiries` — Server-side lead validation, spam protection, rate limiting, idempotency, and notification/persistence endpoint
- `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, and `not-found.tsx`

## 2. Key Architectural Decisions
- **Centralized Verified Data Modules (`data/`):** Separated domain content into `data/services.ts`, `data/projects.ts`, `data/process.ts`, `data/awards.ts`, and `data/blog.ts`, eliminating duplicated hardcoded arrays and placeholder strings.
- **Server-First Rendering:** Converted `/projects`, `/projects/[id]`, `/blog`, `/blog/ai-agents-architecture`, `/services/[slug]`, `/privacy`, and `/terms` to Server Components with static generation (`generateStaticParams`) and isolated interactive widgets (`ContactSection`, `ProcessSection`, `AwardsSection`, `BlogInteractive`, `Navbar`) into Client Components.
- **Honest Delivery Models:** Separated MVP sprint timing (~21 days, subject to approved scope) from custom business software (determined during discovery), AI automation (complexity-based), and enterprise systems (milestone-based delivery).
- **Zero-Fabrication Lead Delivery:** `/api/inquiries` integrates Resend email (`RESEND_API_KEY`) and webhook notifications (`LEAD_WEBHOOK_URL`), plus optional local JSONL persistence (`LEAD_STORAGE_PATH` / non-serverless dev). When remote delivery is unconfigured in production, the API returns HTTP `503` (`DELIVERY_NOT_CONFIGURED`) and the UI surfaces prefilled WhatsApp and email fallback links instead of faking success.

## 3. Files Created, Modified, and Removed

### Created
- `lib/site.ts`, `lib/analytics.ts`, `lib/inquiryValidation.ts`, `lib/rateLimit.ts`
- `data/services.ts`, `data/projects.ts`, `data/process.ts`, `data/awards.ts`, `data/blog.ts`
- `components/TrustIndicators.tsx`, `components/ServicesSection.tsx`, `components/FeaturedCaseStudies.tsx`, `components/ProcessSection.tsx`, `components/FounderSection.tsx`, `components/AwardsSection.tsx`, `components/ContactSection.tsx`, `components/Breadcrumbs.tsx`, `components/BlogInteractive.tsx`
- `app/services/[slug]/page.tsx`, `app/api/inquiries/route.ts`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/not-found.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`
- `.env.example`, `tests/validation.test.ts`, `tests/routes.integration.test.mjs`, `docs/audit/*`

### Modified
- `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `app/projects/page.tsx`, `app/projects/[id]/page.tsx`, `app/blog/page.tsx`, `app/blog/ai-agents-architecture/page.tsx`
- `components/Navbar.tsx`, `components/Hero.tsx`, `components/WhyVeereshBuild.tsx`, `components/Footer.tsx`
- `next.config.ts`, `package.json`, `tsconfig.json`, `.gitignore`

### Removed (Dead Code & Placeholders)
- `components/Preloader.tsx`, `components/SkillsMarquee.tsx`, `components/Stats.tsx`, `components/CTASection.tsx`, `components/Cohorts.tsx`, `components/Comparison.tsx`, `components/Curriculum.tsx`, `components/About.tsx`, `components/HowWeBuild.tsx`, `components/EngagementOptions.tsx`, `components/Testimonials.tsx`, `components/ClientTestimonials.tsx`, `components/CallbackForm.tsx`, `components/EventsSection.tsx`
- `data/cohorts.ts`, `data/content.ts`, `data/curriculum.ts`, `data/testimonials.ts`
- Empty untracked `app/refund/` directory
