# 04 — Technical SEO Audit

## 1. Metadata & Canonical Architecture
- **Root Metadata (`app/layout.tsx`):**
  - `metadataBase`: configured via `NEXT_PUBLIC_SITE_URL` (defaults to `https://veereshbuild.in`).
  - **Homepage Title:** `VeereshBuild | Custom Software, SaaS & AI Development`
  - **Homepage Description:** `VeereshBuild is a founder-led software development studio building SaaS platforms, mobile apps, business automation, and AI solutions in Bengaluru, India.`
  - **Title Template:** `%s | VeereshBuild` across subpages.
  - **Canonical URL:** Configured per route via `alternates.canonical`.
  - **Open Graph & Twitter/X Cards:** Configured in root layout and dynamically overridden on `/services/[slug]`, `/projects`, `/projects/[id]`, `/blog`, and `/blog/ai-agents-architecture` with `/opengraph-image` (`1200x630` PNG) or page-specific artwork.

## 2. Crawlability & Indexing
- **`app/sitemap.ts`:** Generates `/sitemap.xml` covering `/`, `/projects`, `/blog`, `/privacy`, `/terms`, all 5 `/services/*` pages, all 6 `/projects/*` pages, and `/blog/ai-agents-architecture`. Excludes `/api/*` and internal routes.
- **`app/robots.ts`:** Generates `/robots.txt` allowing public pages, disallowing `/api/` and `/_next/`, and declaring the canonical sitemap URL.
- **Google Search Console Verification:** Preserved `public/google27b154d7d93a1ea5.html`.
- **404 Handling:** `app/not-found.tsx` plus explicit `notFound()` calls in `app/projects/[id]/page.tsx` and `app/services/[slug]/page.tsx` ensure unmatched URLs return HTTP `404` rather than soft-404 fallbacks.

## 3. Structured Data (JSON-LD)
All JSON-LD payloads escape `<` as `\u003c` to prevent script-tag injection:
- **Root Layout:** `Organization` schema (name, domain, logo, founder `Person`, Bengaluru location, sales `ContactPoint`, social profiles).
- **Service Pages (`/services/[slug]`):** `Service`, `FAQPage`, and `BreadcrumbList` schemas.
- **Case Study Pages (`/projects/[id]`):** `BreadcrumbList` schema.
- **Article Pages (`/blog/ai-agents-architecture`):** `Article` (`headline`, `datePublished`, `author`, `publisher`, `mainEntityOfPage`) and `BreadcrumbList` schemas.

## 4. Semantic Structure & Internal Linking
- Verified single `<h1>` per route across all pages.
- Implemented `<Breadcrumbs />` (`aria-label="Breadcrumb"`) on all internal pages (`/services/*`, `/projects`, `/projects/*`, `/blog`, `/blog/*`, `/privacy`, `/terms`).
- Cross-linked core services ↔ relevant case studies ↔ engineering blog ↔ preselected discovery call inquiry CTAs (`/?service=<slug>#contact`).
- Removed all 14+ non-functional `href="#"` placeholders and unpublished blog teaser cards.

## 5. Production Redirects Note
- Canonical `https://` and apex/www domain redirects (`veereshbuild.in` vs `www.veereshbuild.in`) should be enforced at the hosting/DNS edge (Vercel Domains settings) so preview/local environments remain unaffected.
