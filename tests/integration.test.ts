import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { processInquiryRequest } from "../lib/inquiryService.ts";
import { resetLimitersForTest } from "../lib/rateLimit.ts";
import { getServiceBySlug } from "../data/services.ts";
import { getCaseStudyById } from "../data/projects.ts";
import nextConfig from "../next.config.ts";

const BUILD_APP_DIR = path.join(process.cwd(), ".next", "server", "app");
const PUBLIC_DIR = path.join(process.cwd(), "public");

const EXPECTED_HTML_FILES = [
  "index.html",
  "_not-found.html",
  "services/mvp-development.html",
  "services/custom-software.html",
  "services/ai-automation.html",
  "services/mobile-app-development.html",
  "services/cloud-backend.html",
  "projects.html",
  "projects/pharmacy-erp-pos.html",
  "projects/my-horoscope.html",
  "projects/aumniverse.html",
  "projects/securevote.html",
  "projects/khetak.html",
  "projects/smartwatts.html",
  "blog.html",
  "blog/ai-agents-architecture.html",
  "privacy.html",
  "terms.html",
];

const VALID_ROUTE_PATHS = new Set([
  "/",
  "/projects",
  "/projects/pharmacy-erp-pos",
  "/projects/my-horoscope",
  "/projects/aumniverse",
  "/projects/securevote",
  "/projects/khetak",
  "/projects/smartwatts",
  "/services/mvp-development",
  "/services/custom-software",
  "/services/ai-automation",
  "/services/mobile-app-development",
  "/services/cloud-backend",
  "/blog",
  "/blog/ai-agents-architecture",
  "/privacy",
  "/terms",
  "/opengraph-image",
  "/favicon.ico",
  "/sitemap.xml",
  "/robots.txt",
]);

test("all production HTML pages are pre-rendered, SEO-valid, and free of broken links or placeholders", () => {
  for (const relFile of EXPECTED_HTML_FILES) {
    const absFile = path.join(BUILD_APP_DIR, relFile);
    assert.ok(fs.existsSync(absFile), `Missing pre-rendered HTML: ${relFile}`);

    const html = fs.readFileSync(absFile, "utf8");

    const h1Matches = html.match(/<h1[\s>]/g) || [];
    assert.equal(h1Matches.length, 1, `Expected single <h1> in ${relFile}`);

    assert.equal(html.includes('href="#"'), false, `Found href="#" in ${relFile}`);
    assert.equal(html.includes("[ADD METRIC"), false, `Found [ADD METRIC] in ${relFile}`);
    assert.equal(
      html.includes("[ADD REAL TESTIMONIAL"),
      false,
      `Found [ADD REAL TESTIMONIAL] in ${relFile}`
    );
    assert.equal(html.includes("randomuser.me"), false, `Found randomuser.me in ${relFile}`);
    assert.equal(
      html.toLowerCase().includes("sheryians"),
      false,
      `Found sheryians reference in ${relFile}`
    );

    const jsonLdMatches = [
      ...html.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
      ),
    ];
    for (const m of jsonLdMatches) {
      assert.doesNotThrow(
        () => JSON.parse(m[1]),
        `Invalid JSON-LD in ${relFile}`
      );
    }

    const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)];
    for (const match of hrefMatches) {
      const target = match[1];
      if (target.startsWith("/_next/")) continue;
      if (VALID_ROUTE_PATHS.has(target)) continue;
      const publicTarget = path.join(PUBLIC_DIR, target.replace(/^\//, ""));
      assert.ok(
        fs.existsSync(publicTarget),
        `Broken internal link "${target}" in ${relFile}`
      );
    }
  }

  const homeHtml = fs.readFileSync(path.join(BUILD_APP_DIR, "index.html"), "utf8");
  assert.match(
    homeHtml,
    /<title>VeereshBuild \| Custom Software, SaaS &amp; AI Development<\/title>/
  );
  assert.match(
    homeHtml,
    /VeereshBuild is a founder-led software development studio building SaaS platforms, mobile apps, business automation, and AI solutions in Bengaluru, India\./
  );

  const notFoundHtml = fs.readFileSync(
    path.join(BUILD_APP_DIR, "_not-found.html"),
    "utf8"
  );
  assert.match(notFoundHtml, /404 — Page Not Found/);
});

test("unknown dynamic slugs resolve to undefined so pages trigger HTTP 404", () => {
  assert.equal(getCaseStudyById("non-existent-case-study"), undefined);
  assert.equal(getServiceBySlug("non-existent-service"), undefined);
});

test("sitemap, robots, opengraph-image, and security headers match production configuration", async () => {
  const sitemapXml = fs.readFileSync(
    path.join(BUILD_APP_DIR, "sitemap.xml.body"),
    "utf8"
  );
  assert.match(sitemapXml, /https:\/\/veereshbuild\.in\/services\/mvp-development/);
  assert.match(sitemapXml, /https:\/\/veereshbuild\.in\/projects\/pharmacy-erp-pos/);
  assert.match(sitemapXml, /https:\/\/veereshbuild\.in\/blog\/ai-agents-architecture/);
  assert.equal(sitemapXml.includes("/api/"), false);

  const robotsTxt = fs.readFileSync(
    path.join(BUILD_APP_DIR, "robots.txt.body"),
    "utf8"
  );
  assert.match(robotsTxt, /Disallow: \/api\//);
  assert.match(robotsTxt, /Sitemap: https:\/\/veereshbuild\.in\/sitemap\.xml/);

  const ogMeta = JSON.parse(
    fs.readFileSync(path.join(BUILD_APP_DIR, "opengraph-image.meta"), "utf8")
  ) as { headers?: Record<string, string> };
  assert.equal(ogMeta.headers?.["content-type"], "image/png");
  const ogBytes = fs.readFileSync(path.join(BUILD_APP_DIR, "opengraph-image.body"));
  assert.ok(ogBytes.byteLength > 10_000, "Expected valid PNG bytes");

  const headerRules = await nextConfig.headers?.();
  assert.ok(headerRules && headerRules.length > 0);
  const keys = headerRules[0].headers.map((h) => h.key.toLowerCase());
  for (const required of [
    "content-security-policy",
    "strict-transport-security",
    "x-content-type-options",
    "referrer-policy",
    "permissions-policy",
    "x-frame-options",
  ]) {
    assert.ok(keys.includes(required), `Missing header: ${required}`);
  }
  assert.equal(nextConfig.poweredByHeader, false);
});

test("inquiry backend handles validation, spam, persistence, deduplication, rate limiting, and unconfigured prod", async () => {
  const tempLeads = `/tmp/vb-api-test-${process.pid}.jsonl`;
  const origStorage = process.env.LEAD_STORAGE_PATH;
  const origVercel = process.env.VERCEL;
  process.env.LEAD_STORAGE_PATH = tempLeads;
  delete process.env.VERCEL;
  resetLimitersForTest();

  try {
    // 1. Invalid JSON
    const badJson = await processInquiryRequest({
      rawText: "{bad json",
      clientIp: "198.51.100.9",
    });
    assert.equal(badJson.status, 400);

    // 2. Validation error
    const badRes = await processInquiryRequest({
      rawText: JSON.stringify({ fullName: "A" }),
      clientIp: "198.51.100.10",
    });
    assert.equal(badRes.status, 400);

    // 3. Valid submission
    const validBody = {
      fullName: "Test Founder",
      email: "founder@example.com",
      phone: "+91 98765 43210",
      company: "Example Labs",
      projectType: "custom-software",
      estimatedBudget: "3l-5l",
      currency: "INR",
      expectedTimeline: "1-2-months",
      projectDescription:
        "Need a custom operations portal for branch invoicing and reporting.",
      privacyConsent: true,
      idempotencyKey: "idem-test-1",
      website: "",
    };

    const okRes = await processInquiryRequest({
      rawText: JSON.stringify(validBody),
      clientIp: "198.51.100.11",
      idempotencyHeader: "idem-test-1",
    });
    assert.equal(okRes.status, 201);
    assert.equal(okRes.body.ok, true);
    assert.equal(okRes.body.persisted, true);
    assert.ok(fs.existsSync(tempLeads));

    // 4. Duplicate submission guard
    const dupRes = await processInquiryRequest({
      rawText: JSON.stringify(validBody),
      clientIp: "198.51.100.11",
      idempotencyHeader: "idem-test-1",
    });
    assert.equal(dupRes.status, 409);

    // 5. Honeypot spam rejection
    const spamRes = await processInquiryRequest({
      rawText: JSON.stringify({ ...validBody, website: "https://spam.example" }),
      clientIp: "198.51.100.12",
    });
    assert.equal(spamRes.status, 400);
    assert.equal(spamRes.body.code, "SPAM_REJECTED");

    // 6. Rate limit enforcement (>5 requests per IP)
    let lastStatus = 200;
    for (let i = 0; i < 6; i++) {
      const r = await processInquiryRequest({
        rawText: JSON.stringify({ ...validBody, idempotencyKey: `rl-${i}` }),
        clientIp: "198.51.100.99",
      });
      lastStatus = r.status;
    }
    assert.equal(lastStatus, 429);

    // 7. Unconfigured serverless production returns honest 503
    delete process.env.LEAD_STORAGE_PATH;
    process.env.VERCEL = "1";
    const unconfRes = await processInquiryRequest({
      rawText: JSON.stringify({ ...validBody, idempotencyKey: "unconf-1" }),
      clientIp: "198.51.100.55",
    });
    assert.equal(unconfRes.status, 503);
    assert.equal(unconfRes.body.code, "DELIVERY_NOT_CONFIGURED");
  } finally {
    if (fs.existsSync(tempLeads)) fs.unlinkSync(tempLeads);
    if (origStorage !== undefined) process.env.LEAD_STORAGE_PATH = origStorage;
    else delete process.env.LEAD_STORAGE_PATH;
    if (origVercel !== undefined) process.env.VERCEL = origVercel;
    else delete process.env.VERCEL;
    resetLimitersForTest();
  }
});
