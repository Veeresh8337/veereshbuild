# 06 — Security & Privacy Review

## 1. Threat Surface Audit
- **Secrets & Credentials:** Audited all source files (`app/`, `components/`, `data/`, `lib/`). Zero API keys, database passwords, or private tokens are hardcoded. `NEXT_PUBLIC_GA_MEASUREMENT_ID` is a public measurement ID; server-side secrets (`RESEND_API_KEY`, `LEAD_WEBHOOK_URL`) are read strictly on the server in `app/api/inquiries/route.ts` and documented in `.env.example`.
- **XSS & Unsafe HTML:** Eliminated arbitrary `dangerouslySetInnerHTML` inline style/CSS injection in `app/projects/page.tsx` and `SkillsMarquee.tsx`. JSON-LD `<script>` tags sanitize `<` via `.replace(/</g, "\\u003c")`.
- **Third-Party External Assets:** Removed unvetted external `randomuser.me`, `unsplash.com`, and autoplay `youtube.com` embeds.
- **Powered-By Fingerprint:** Disabled `X-Powered-By` header via `poweredByHeader: false` in `next.config.ts`.

## 2. HTTP Security Headers (`next.config.ts`)
Applied globally to `/(.*)`:
- `Content-Security-Policy`: Restricts `default-src 'self'`, allows Google Analytics scripts/connections (`https://www.googletagmanager.com`, `https://www.google-analytics.com`, `https://region1.google-analytics.com`, `https://analytics.google.com`), locks `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, and adds `upgrade-insecure-requests` in production.
- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options`: `nosniff`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), browsing-topics=()`
- `X-Frame-Options`: `DENY`

## 3. Lead API & Form Security (`app/api/inquiries/route.ts`, `lib/inquiryValidation.ts`, `lib/rateLimit.ts`)
- **Schema & Length Validation:** Server-side validation enforces strict types, formats, enumerations, and upper bounds (`fullName` ≤ 100, `email` ≤ 160, `phone` 7–15 digits, `projectDescription` 20–2000 chars, body size ≤ 16 KB, `privacyConsent === true`).
- **Spam Mitigation:** Hidden honeypot field (`website`) rejects automated bot fills (`400 SPAM_REJECTED`).
- **Rate Limiting:** Per-IP sliding window (5 requests per 10 minutes) returning HTTP `429` with `Retry-After`.
- **Duplicate / Idempotency Guard:** Request `X-Idempotency-Key` / payload fingerprint deduplication within a 5-minute window prevents double-submissions (`409 DUPLICATE_SUBMISSION`).
- **Privacy-Preserving Logging:** Structured JSON logs record event type, inquiry ID, project type, currency, and SHA-256 truncated IP hash—never logging names, emails, phone numbers, or project descriptions.

## 4. Dependency Audit Status
- `npm audit` could not query `registry.npmjs.org` inside the offline sandbox (`getaddrinfo ENOTFOUND registry.npmjs.org`). Run `npm audit` in an online CI or local environment prior to production release.

## 5. Privacy & Legal Pages
- Implemented `/privacy` and `/terms` reflecting actual inquiry form fields, GA4 measurement (`anonymize_ip: true`), and contact rights.
- **Owner Confirmation Needed:** Confirm legal entity name, registered business address, and governing law/jurisdiction for `/privacy` and `/terms` before production launch.
