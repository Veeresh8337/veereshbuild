import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import {
  validateInquiryPayload,
  type InquiryPayload,
} from "./inquiryValidation.ts";
import {
  checkDuplicateSubmission,
  checkRateLimit,
  recordSubmissionKey,
} from "./rateLimit.ts";

export interface InquiryHandlerResult {
  status: number;
  headers?: Record<string, string>;
  body: {
    ok?: boolean;
    inquiryId?: string;
    persisted?: boolean;
    notified?: boolean;
    message?: string;
    error?: string;
    code?: string;
    errors?: Record<string, string>;
  };
}

function buildSubmissionFingerprint(
  data: InquiryPayload,
  headerKey?: string | null
): string {
  const rawKey =
    headerKey ||
    data.idempotencyKey ||
    `${data.email}:${data.projectType}:${data.projectDescription.slice(0, 120)}`;
  return crypto.createHash("sha256").update(rawKey).digest("hex");
}

async function persistLocallyIfAllowed(
  record: Record<string, unknown>
): Promise<boolean> {
  const explicitPath = process.env.LEAD_STORAGE_PATH;
  const isEphemeralServerless = Boolean(process.env.VERCEL);
  const canPersistLocally =
    Boolean(explicitPath) ||
    (!isEphemeralServerless && process.env.NODE_ENV !== "production");

  if (!canPersistLocally) {
    return false;
  }

  const targetPath =
    explicitPath || path.join(process.cwd(), "data", "leads.jsonl");
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.appendFile(targetPath, `${JSON.stringify(record)}\n`, "utf8");
  return true;
}

async function sendWebhookNotification(
  inquiryId: string,
  data: InquiryPayload
): Promise<boolean> {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) return false;

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      inquiryId,
      receivedAt: new Date().toISOString(),
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      company: data.company ?? null,
      projectType: data.projectType,
      estimatedBudget: data.estimatedBudget,
      currency: data.currency,
      expectedTimeline: data.expectedTimeline,
      projectDescription: data.projectDescription,
    }),
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`Webhook returned HTTP ${response.status}`);
  }
  return true;
}

async function sendEmailNotification(
  inquiryId: string,
  data: InquiryPayload
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const toEmail =
    process.env.LEAD_NOTIFICATION_EMAIL || "veereshhindiholi8337@gmail.com";
  const fromEmail =
    process.env.LEAD_FROM_EMAIL || "VeereshBuild <inquiries@veereshbuild.in>";

  const textBody = [
    `New Project Inquiry (${inquiryId})`,
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Company: ${data.company || "N/A"}`,
    `Project Type: ${data.projectType}`,
    `Budget: ${data.estimatedBudget} (${data.currency})`,
    `Expected Timeline: ${data.expectedTimeline}`,
    "",
    "Project Description:",
    data.projectDescription,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `[VeereshBuild Inquiry] ${data.projectType} — ${data.fullName}`,
      text: textBody,
    }),
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`Email provider returned HTTP ${response.status}`);
  }
  return true;
}

export async function processInquiryRequest(options: {
  rawText: string;
  clientIp: string;
  idempotencyHeader?: string | null;
}): Promise<InquiryHandlerResult> {
  const ipHash = crypto
    .createHash("sha256")
    .update(options.clientIp)
    .digest("hex")
    .slice(0, 12);

  const rate = checkRateLimit(options.clientIp);
  if (!rate.allowed) {
    console.info(
      JSON.stringify({
        event: "inquiry_rate_limited",
        ipHash,
        retryAfterSeconds: rate.retryAfterSeconds,
      })
    );
    return {
      status: 429,
      headers: { "Retry-After": String(rate.retryAfterSeconds) },
      body: {
        error: "Too many requests. Please wait a few minutes and try again.",
        code: "RATE_LIMITED",
      },
    };
  }

  if (options.rawText.length > 16384) {
    return {
      status: 413,
      body: {
        error: "Request payload exceeds size limit.",
        code: "PAYLOAD_TOO_LARGE",
      },
    };
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(options.rawText);
  } catch {
    return {
      status: 400,
      body: { error: "Invalid JSON payload.", code: "INVALID_JSON" },
    };
  }

  const validation = validateInquiryPayload(parsedBody);
  if (!validation.valid || !validation.data) {
    console.info(
      JSON.stringify({
        event: validation.isSpam
          ? "inquiry_spam_blocked"
          : "inquiry_validation_failed",
        ipHash,
        fieldCount: Object.keys(validation.errors).length,
      })
    );
    return {
      status: 400,
      body: {
        error: "Please correct the highlighted fields.",
        code: validation.isSpam ? "SPAM_REJECTED" : "VALIDATION_ERROR",
        errors: validation.errors,
      },
    };
  }

  const data = validation.data;
  const fingerprint = buildSubmissionFingerprint(
    data,
    options.idempotencyHeader
  );
  const duplicate = checkDuplicateSubmission(fingerprint);
  if (duplicate.isDuplicate) {
    return {
      status: 409,
      body: {
        error:
          "This inquiry was already received. Please allow up to 12 hours for a response.",
        code: "DUPLICATE_SUBMISSION",
        inquiryId: duplicate.existingInquiryId,
      },
    };
  }

  const inquiryId = `VB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  try {
    const [persisted, webhookSent, emailSent] = await Promise.all([
      persistLocallyIfAllowed({
        inquiryId,
        receivedAt: new Date().toISOString(),
        ...data,
      }),
      sendWebhookNotification(inquiryId, data),
      sendEmailNotification(inquiryId, data),
    ]);

    if (!persisted && !webhookSent && !emailSent) {
      console.warn(
        JSON.stringify({
          event: "inquiry_delivery_unconfigured",
          inquiryId,
          projectType: data.projectType,
        })
      );
      return {
        status: 503,
        body: {
          error:
            "Automated inquiry delivery is currently unavailable. Please send your project brief directly via WhatsApp or email below.",
          code: "DELIVERY_NOT_CONFIGURED",
        },
      };
    }

    recordSubmissionKey(fingerprint, inquiryId);

    console.info(
      JSON.stringify({
        event: "inquiry_accepted",
        inquiryId,
        projectType: data.projectType,
        currency: data.currency,
        persisted,
        notified: webhookSent || emailSent,
      })
    );

    return {
      status: 201,
      body: {
        ok: true,
        inquiryId,
        persisted,
        notified: webhookSent || emailSent,
        message:
          "Inquiry received. Veeresh will review your brief and respond within 12 business hours.",
      },
    };
  } catch (err) {
    console.error(
      JSON.stringify({
        event: "inquiry_delivery_error",
        inquiryId,
        message: err instanceof Error ? err.message : "Unknown delivery failure",
      })
    );
    return {
      status: 502,
      body: {
        error:
          "We could not deliver your inquiry right now. Please contact us directly via WhatsApp or email.",
        code: "DELIVERY_FAILED",
      },
    };
  }
}
