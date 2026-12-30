# 08 — Deployment Checklist & Runbook

## 1. Pre-Deployment Verification Checklist
- [x] `npm run lint` passes with 0 errors and 0 warnings
- [x] `npm run typecheck` (`tsc --noEmit`) passes with 0 errors
- [x] `npm run test:unit` passes all unit & data integrity tests
- [ ] `npm run test:integration` passes all HTTP route, SEO, security header, and inquiry API tests (verified after production build)
- [ ] Production build succeeds (`next build` on Vercel / `npx next build --webpack` locally)
- [ ] No `[ADD METRIC]`, `[ADD REAL TESTIMONIAL]`, `href="#"`, or hardcoded secrets in codebase
- [ ] `.env.example` documented and production secrets configured in hosting dashboard (never committed)

## 2. Required Environment Variables
Configure these in Vercel Project Settings -> Environment Variables (Production & Preview):

| Variable | Required? | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical base URL (`https://veereshbuild.in`) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | Google Analytics 4 ID (`G-8QPYXSSSPL`) |
| `RESEND_API_KEY` | **Required for Email** | Server-side Resend API key for lead notifications |
| `LEAD_NOTIFICATION_EMAIL` | Recommended | Recipient inbox (`veereshhindiholi8337@gmail.com`) |
| `LEAD_FROM_EMAIL` | **Required if using Resend** | Verified sender address on `veereshbuild.in` |
| `LEAD_WEBHOOK_URL` | Optional | Slack / Discord / automation webhook for instant lead alerts |

> **Important:** On Vercel's serverless runtime (`VERCEL=1`), local filesystem persistence is disabled. At least one of `RESEND_API_KEY` or `LEAD_WEBHOOK_URL` must be configured in production; otherwise `/api/inquiries` returns HTTP `503` (`DELIVERY_NOT_CONFIGURED`) and directs visitors to WhatsApp/email fallback links.

## 3. Hosting & Domain Configuration (Vercel)
1. Preserve `veereshbuild.in` primary domain and configure `www.veereshbuild.in` -> `https://veereshbuild.in` 308 permanent redirect in Vercel Domains.
2. Verify HTTPS / SSL certificate is active (required for HSTS `max-age=63072000; includeSubDomains; preload`).
3. Confirm `public/google27b154d7d93a1ea5.html` remains accessible at `/google27b154d7d93a1ea5.html` for Search Console verification.
4. Submit `https://veereshbuild.in/sitemap.xml` in Google Search Console after deployment.

## 4. Post-Deploy Smoke Checks
1. Verify `GET /`, `/services/mvp-development`, `/projects/pharmacy-erp-pos`, `/blog/ai-agents-architecture`, `/privacy`, `/terms` return HTTP `200`.
2. Verify `GET /projects/unknown-slug` returns HTTP `404`.
3. Verify `GET /sitemap.xml` and `GET /robots.txt`.
4. Inspect response headers for `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and absence of `X-Powered-By`.
5. Submit one controlled inquiry test from production and confirm email/webhook delivery.

## 5. Rollback Procedure
1. In Vercel Deployments, locate the previous healthy production deployment.
2. Click **Promote to Production** (or `vercel rollback <deployment-url>`) to restore traffic immediately without rebuilding.
3. If an environment variable change caused issues, revert the variable in Vercel Settings and redeploy the previous release.
