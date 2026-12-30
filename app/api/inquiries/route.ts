import { NextRequest, NextResponse } from "next/server";
import { processInquiryRequest } from "../../../lib/inquiryService";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  const rawText = await request.text();
  const result = await processInquiryRequest({
    rawText,
    clientIp: getClientIp(request),
    idempotencyHeader: request.headers.get("x-idempotency-key"),
  });

  return NextResponse.json(result.body, {
    status: result.status,
    headers: result.headers,
  });
}
