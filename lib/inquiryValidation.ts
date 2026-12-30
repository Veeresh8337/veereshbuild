export const PROJECT_TYPES = [
  "mvp-sprint",
  "custom-software",
  "ai-automation",
  "mobile-app",
  "cloud-backend",
  "full-stack-consult",
] as const;

export const CURRENCIES = ["INR", "USD", "EUR", "GBP"] as const;

export const BUDGET_RANGES = [
  "under-1l",
  "1l-3l",
  "3l-5l",
  "5l-plus",
  "under-2k",
  "2k-5k",
  "5k-15k",
  "15k-plus",
] as const;

export const EXPECTED_TIMELINES = [
  "asap-21-days",
  "1-2-months",
  "2-4-months",
  "flexible",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type CurrencyCode = (typeof CURRENCIES)[number];
export type BudgetRange = (typeof BUDGET_RANGES)[number];
export type ExpectedTimeline = (typeof EXPECTED_TIMELINES)[number];

export interface InquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  projectType: ProjectType;
  estimatedBudget: BudgetRange;
  currency: CurrencyCode;
  projectDescription: string;
  expectedTimeline: ExpectedTimeline;
  privacyConsent: boolean;
  idempotencyKey?: string;
  website?: string; // Honeypot field
  startedAt?: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  data?: InquiryPayload;
  isSpam?: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LEGACY_PROJECT_TYPE_MAP: Record<string, ProjectType> = {
  saas: "mvp-sprint",
  mobile: "mobile-app",
  ai: "ai-automation",
  other: "full-stack-consult",
};

const LEGACY_BUDGET_MAP: Record<string, BudgetRange> = {
  low: "under-1l",
  medium: "1l-3l",
  high: "3l-5l",
  enterprise: "5l-plus",
};

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function countPhoneDigits(phone: string): number {
  return phone.replace(/\D/g, "").length;
}

export function validateInquiryPayload(rawInput: unknown): ValidationResult {
  if (!rawInput || typeof rawInput !== "object" || Array.isArray(rawInput)) {
    return {
      valid: false,
      errors: { form: "Invalid request payload." },
    };
  }

  const raw = rawInput as Record<string, unknown>;
  const errors: Record<string, string> = {};

  // Honeypot spam check
  const honeypot = sanitizeString(raw.website, 200);
  if (honeypot.length > 0) {
    return {
      valid: false,
      isSpam: true,
      errors: { form: "Submission could not be processed." },
    };
  }

  const fullName = sanitizeString(raw.fullName ?? raw.name, 100);
  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  const email = sanitizeString(raw.email, 160).toLowerCase();
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = sanitizeString(raw.phone, 32);
  const digits = countPhoneDigits(phone);
  if (digits < 7 || digits > 15 || !/^[+\d\s\-()]+$/.test(phone)) {
    errors.phone =
      "Please enter a valid international phone number (7 to 15 digits, e.g. +91 98765 43210).";
  }

  const company = sanitizeString(raw.company, 120);

  const rawProjectType = sanitizeString(raw.projectType ?? raw.status, 64);
  const mappedProjectType =
    LEGACY_PROJECT_TYPE_MAP[rawProjectType] ?? rawProjectType;
  if (!PROJECT_TYPES.includes(mappedProjectType as ProjectType)) {
    errors.projectType = "Please select a valid project type.";
  }

  const rawCurrency = sanitizeString(raw.currency || "INR", 8).toUpperCase();
  if (!CURRENCIES.includes(rawCurrency as CurrencyCode)) {
    errors.currency = "Please select a supported currency.";
  }

  const rawBudget = sanitizeString(raw.estimatedBudget ?? raw.course, 64);
  const mappedBudget = LEGACY_BUDGET_MAP[rawBudget] ?? rawBudget;
  if (!BUDGET_RANGES.includes(mappedBudget as BudgetRange)) {
    errors.estimatedBudget = "Please select an estimated budget range.";
  }

  const projectDescription = sanitizeString(raw.projectDescription, 2000);
  if (projectDescription.length < 20) {
    errors.projectDescription =
      "Please describe your project goals and scope (at least 20 characters).";
  }

  const expectedTimeline = sanitizeString(raw.expectedTimeline, 64);
  if (!EXPECTED_TIMELINES.includes(expectedTimeline as ExpectedTimeline)) {
    errors.expectedTimeline = "Please select an expected timeline.";
  }

  const privacyConsent = raw.privacyConsent === true;
  if (!privacyConsent) {
    errors.privacyConsent =
      "Please accept the Privacy Policy to submit your inquiry.";
  }

  const idempotencyKey = sanitizeString(raw.idempotencyKey, 128) || undefined;
  const startedAt =
    typeof raw.startedAt === "number" && Number.isFinite(raw.startedAt)
      ? raw.startedAt
      : undefined;

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      fullName,
      email,
      phone,
      company: company || undefined,
      projectType: mappedProjectType as ProjectType,
      estimatedBudget: mappedBudget as BudgetRange,
      currency: rawCurrency as CurrencyCode,
      projectDescription,
      expectedTimeline: expectedTimeline as ExpectedTimeline,
      privacyConsent,
      idempotencyKey,
      startedAt,
    },
  };
}
