import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { validateInquiryPayload } from "../lib/inquiryValidation.ts";
import {
  checkDuplicateSubmission,
  checkRateLimit,
  recordSubmissionKey,
  resetLimitersForTest,
} from "../lib/rateLimit.ts";
import { studioServices } from "../data/services.ts";
import { caseStudies } from "../data/projects.ts";
import { awards } from "../data/awards.ts";
import { publishedBlogPosts } from "../data/blog.ts";

test("validateInquiryPayload accepts complete valid inquiry", () => {
  const result = validateInquiryPayload({
    fullName: "Ananya Sharma",
    email: "ananya@example.com",
    phone: "+91 98765 43210",
    company: "FinScale Labs",
    projectType: "mvp-sprint",
    estimatedBudget: "1l-3l",
    currency: "INR",
    expectedTimeline: "asap-21-days",
    projectDescription:
      "We need an MVP SaaS dashboard with multi-user auth, billing, and reporting.",
    privacyConsent: true,
    website: "",
  });

  assert.equal(result.valid, true);
  assert.ok(result.data);
  assert.equal(result.data.email, "ananya@example.com");
  assert.equal(result.data.projectType, "mvp-sprint");
});

test("validateInquiryPayload preserves legacy field compatibility", () => {
  const result = validateInquiryPayload({
    name: "Legacy Caller",
    email: "caller@example.com",
    phone: "9876543210",
    status: "saas",
    course: "medium",
    currency: "INR",
    expectedTimeline: "flexible",
    projectDescription:
      "Testing backwards compatibility for legacy status and course keys.",
    privacyConsent: true,
  });

  assert.equal(result.valid, true);
  assert.equal(result.data?.projectType, "mvp-sprint");
  assert.equal(result.data?.estimatedBudget, "1l-3l");
});

test("validateInquiryPayload rejects missing/invalid fields and spam honeypot", () => {
  const bad = validateInquiryPayload({
    fullName: "A",
    email: "not-an-email",
    phone: "123",
    projectType: "invalid-type",
    estimatedBudget: "bad",
    currency: "XYZ",
    expectedTimeline: "never",
    projectDescription: "Too short",
    privacyConsent: false,
  });

  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.projectType);
  assert.ok(bad.errors.estimatedBudget);
  assert.ok(bad.errors.currency);
  assert.ok(bad.errors.expectedTimeline);
  assert.ok(bad.errors.projectDescription);
  assert.ok(bad.errors.privacyConsent);

  const spam = validateInquiryPayload({
    fullName: "Spam Bot",
    email: "bot@example.com",
    phone: "+15551234567",
    projectType: "mvp-sprint",
    estimatedBudget: "2k-5k",
    currency: "USD",
    expectedTimeline: "flexible",
    projectDescription: "Automated promotional link payload message here.",
    privacyConsent: true,
    website: "https://spam.example.com",
  });

  assert.equal(spam.valid, false);
  assert.equal(spam.isSpam, true);
});

test("rate limiter and duplicate submission guard work deterministically", () => {
  resetLimitersForTest();

  for (let i = 0; i < 5; i++) {
    const res = checkRateLimit("203.0.113.10", 5, 60_000);
    assert.equal(res.allowed, true);
  }
  const blocked = checkRateLimit("203.0.113.10", 5, 60_000);
  assert.equal(blocked.allowed, false);

  const dupBefore = checkDuplicateSubmission("key-123");
  assert.equal(dupBefore.isDuplicate, false);
  recordSubmissionKey("key-123", "VB-TEST1");
  const dupAfter = checkDuplicateSubmission("key-123");
  assert.equal(dupAfter.isDuplicate, true);
  assert.equal(dupAfter.existingInquiryId, "VB-TEST1");
});

test("studio data models are complete, consistent, and free of placeholders", () => {
  const expectedSlugs = [
    "mvp-development",
    "custom-software",
    "ai-automation",
    "mobile-app-development",
    "cloud-backend",
  ];
  assert.deepEqual(
    studioServices.map((s) => s.slug),
    expectedSlugs
  );

  const projectIds = new Set(caseStudies.map((p) => p.id));
  for (const service of studioServices) {
    for (const relId of service.relatedProjectIds) {
      assert.ok(projectIds.has(relId), `Missing related project ${relId}`);
    }
  }

  const pharmacy = caseStudies.find((p) => p.id === "pharmacy-erp-pos");
  assert.ok(pharmacy);
  assert.equal(pharmacy.status, "Active QA / Pre-Deployment");

  const horoscope = caseStudies.find((p) => p.id === "my-horoscope");
  assert.ok(horoscope);
  assert.ok(horoscope.techStack.includes("Google Gemini LLM"));
  assert.ok(!horoscope.techStack.includes("OpenAI"));

  const publicDir = path.join(process.cwd(), "public");
  const allImages: string[] = [
    ...caseStudies.map((p) => p.image),
    ...caseStudies.flatMap((p) => p.gallery?.map((g) => g.image) ?? []),
    ...awards.map((a) => a.imageUrl),
    ...publishedBlogPosts.map((b) => b.image),
    ...publishedBlogPosts.map((b) => b.author.image),
  ];

  for (const imgPath of allImages) {
    const absPath = path.join(publicDir, imgPath.replace(/^\//, ""));
    assert.ok(fs.existsSync(absPath), `Missing image asset: ${imgPath}`);
  }
});
