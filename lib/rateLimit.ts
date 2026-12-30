interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();
const idempotencyStore = new Map<string, { inquiryId: string; expiresAt: number }>();

const MAX_STORE_SIZE = 2000;

function pruneExpired(now: number) {
  if (rateLimitStore.size > MAX_STORE_SIZE) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) rateLimitStore.delete(key);
    }
  }
  if (idempotencyStore.size > MAX_STORE_SIZE) {
    for (const [key, entry] of idempotencyStore.entries()) {
      if (entry.expiresAt <= now) idempotencyStore.delete(key);
    }
  }
}

export function checkRateLimit(
  identifier: string,
  limit = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  pruneExpired(now);

  const existing = rateLimitStore.get(identifier);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(identifier, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: limit - 1,
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    retryAfterSeconds: Math.ceil((existing.resetAt - now) / 1000),
  };
}

export function checkDuplicateSubmission(
  fingerprint: string
): { isDuplicate: boolean; existingInquiryId?: string } {
  const now = Date.now();
  pruneExpired(now);

  const hit = idempotencyStore.get(fingerprint);
  if (hit && hit.expiresAt > now) {
    return { isDuplicate: true, existingInquiryId: hit.inquiryId };
  }
  return { isDuplicate: false };
}

export function recordSubmissionKey(
  fingerprint: string,
  inquiryId: string,
  ttlMs = 5 * 60 * 1000
): void {
  const now = Date.now();
  pruneExpired(now);
  idempotencyStore.set(fingerprint, {
    inquiryId,
    expiresAt: now + ttlMs,
  });
}

export function resetLimitersForTest(): void {
  rateLimitStore.clear();
  idempotencyStore.clear();
}
