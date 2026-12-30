"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type AnalyticsEventName =
  | "discovery_call_cta_click"
  | "whatsapp_click"
  | "email_click"
  | "phone_click"
  | "service_page_view"
  | "case_study_engagement"
  | "lead_form_start"
  | "lead_inquiry_submitted"
  | "lead_inquiry_failed";

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, {
        ...params,
        transport_type: "beacon",
      });
    }
  } catch {
    // Analytics must never interrupt user flows
  }
}
