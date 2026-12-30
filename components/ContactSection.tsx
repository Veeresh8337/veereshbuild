"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Tag,
} from "lucide-react";
import { siteConfig } from "../lib/site";
import { trackEvent } from "../lib/analytics";
import {
  validateInquiryPayload,
  type BudgetRange,
  type CurrencyCode,
  type ExpectedTimeline,
  type ProjectType,
} from "../lib/inquiryValidation";

const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  "mvp-sprint": "MVP Sprint (SaaS / Web App)",
  "custom-software": "Custom Business Software / ERP",
  "ai-automation": "AI Workflow Automation / Agents",
  "mobile-app": "Mobile App (iOS & Android)",
  "cloud-backend": "Cloud Infrastructure & Backend APIs",
  "full-stack-consult": "Technical Architecture & Consulting",
};

const BUDGET_OPTIONS_BY_CURRENCY: Record<
  CurrencyCode,
  { value: BudgetRange; label: string }[]
> = {
  INR: [
    { value: "under-1l", label: "Under ₹1,00,000" },
    { value: "1l-3l", label: "₹1,00,000 – ₹3,00,000" },
    { value: "3l-5l", label: "₹3,00,000 – ₹5,00,000" },
    { value: "5l-plus", label: "₹5,00,000+" },
  ],
  USD: [
    { value: "under-2k", label: "Under $2,000" },
    { value: "2k-5k", label: "$2,000 – $5,000" },
    { value: "5k-15k", label: "$5,000 – $15,000" },
    { value: "15k-plus", label: "$15,000+" },
  ],
  EUR: [
    { value: "under-2k", label: "Under €2,000" },
    { value: "2k-5k", label: "€2,000 – €5,000" },
    { value: "5k-15k", label: "€5,000 – €15,000" },
    { value: "15k-plus", label: "€15,000+" },
  ],
  GBP: [
    { value: "under-2k", label: "Under £2,000" },
    { value: "2k-5k", label: "£2,000 – £5,000" },
    { value: "5k-15k", label: "£5,000 – £15,000" },
    { value: "15k-plus", label: "£15,000+" },
  ],
};

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectType: ProjectType;
  currency: CurrencyCode;
  estimatedBudget: BudgetRange;
  expectedTimeline: ExpectedTimeline;
  projectDescription: string;
  privacyConsent: boolean;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  projectType: "mvp-sprint",
  currency: "INR",
  estimatedBudget: "1l-3l",
  expectedTimeline: "asap-21-days",
  projectDescription: "",
  privacyConsent: false,
  website: "",
};

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `vb-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function ContactSection({
  initialService,
}: {
  initialService?: ProjectType;
}) {
  const [formData, setFormData] = useState<FormState>(() => ({
    ...INITIAL_STATE,
    projectType: initialService ?? INITIAL_STATE.projectType,
  }));
  const [preselectedLabel, setPreselectedLabel] = useState<string>(
    initialService ? PROJECT_TYPE_LABELS[initialService] : ""
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [hasStartedForm, setHasStartedForm] = useState(false);
  const idempotencyKeyRef = useRef<string>("");
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = createIdempotencyKey();
    }
    if (!startedAtRef.current) {
      startedAtRef.current = Date.now();
    }
    const applyService = (svc: string | null) => {
      if (svc && svc in PROJECT_TYPE_LABELS) {
        const typed = svc as ProjectType;
        setFormData((prev) => ({ ...prev, projectType: typed }));
        setPreselectedLabel(PROJECT_TYPE_LABELS[typed]);
      }
    };

    try {
      const urlParams = new URLSearchParams(window.location.search);
      const fromUrl = urlParams.get("service") || urlParams.get("tier");
      const fromStorage = sessionStorage.getItem("selectedService");
      applyService(fromUrl || fromStorage);
    } catch {
      // Ignore storage access errors
    }

    const handleServiceEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string }>).detail;
      if (detail?.service) applyService(detail.service);
    };

    window.addEventListener("serviceSelected", handleServiceEvent);
    return () => window.removeEventListener("serviceSelected", handleServiceEvent);
  }, []);

  const budgetOptions = useMemo(
    () => BUDGET_OPTIONS_BY_CURRENCY[formData.currency],
    [formData.currency]
  );

  const markFormStarted = () => {
    if (!hasStartedForm) {
      setHasStartedForm(true);
      trackEvent("lead_form_start", { project_type: formData.projectType });
    }
  };

  const handleFieldChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    markFormStarted();
    const { name, value, type } = e.target;
    const nextVal =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => {
      if (name === "currency") {
        const nextCurrency = value as CurrencyCode;
        const defaultBudget = BUDGET_OPTIONS_BY_CURRENCY[nextCurrency][1].value;
        return {
          ...prev,
          currency: nextCurrency,
          estimatedBudget: defaultBudget,
        };
      }
      return { ...prev, [name]: nextVal };
    });

    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
    if (submitError) setSubmitError("");
  };

  const directFallbackHref = useMemo(() => {
    const summary = `Hi Veeresh, I'm ${formData.fullName || "[Name]"} (${
      formData.email || "[Email]"
    }). Project: ${PROJECT_TYPE_LABELS[formData.projectType]}. Brief: ${
      formData.projectDescription || "[Project Details]"
    }`;
    return `https://wa.me/917483460029?text=${encodeURIComponent(summary)}`;
  }, [
    formData.email,
    formData.fullName,
    formData.projectDescription,
    formData.projectType,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const payload = {
      ...formData,
      idempotencyKey: idempotencyKeyRef.current,
      startedAt: startedAtRef.current,
    };

    const validation = validateInquiryPayload(payload);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmitError("Please check the highlighted fields and try again.");
      return;
    }

    setLoading(true);
    setSubmitError("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Idempotency-Key": idempotencyKeyRef.current,
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        inquiryId?: string;
        error?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok) {
        if (result.errors) setFieldErrors(result.errors);
        setSubmitError(
          result.error ||
            "We could not submit your inquiry right now. Please try WhatsApp or email directly."
        );
        trackEvent("lead_inquiry_failed", {
          status: response.status,
          project_type: formData.projectType,
        });
        return;
      }

      setSubmittedId(result.inquiryId ?? "RECEIVED");
      trackEvent("lead_inquiry_submitted", {
        project_type: formData.projectType,
        currency: formData.currency,
      });

      setFormData(INITIAL_STATE);
      setPreselectedLabel("");
      idempotencyKeyRef.current = createIdempotencyKey();
      try {
        sessionStorage.removeItem("selectedService");
      } catch {
        // Ignore storage errors
      }
    } catch {
      setSubmitError(
        "Network error while submitting your inquiry. You can retry or message us directly via WhatsApp or email."
      );
      trackEvent("lead_inquiry_failed", {
        status: "network_error",
        project_type: formData.projectType,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-black relative border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Channels & Context */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#ff9466]">
              Project Inquiry
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-machina tracking-tight text-white leading-tight">
              Request a <span className="text-primary">Discovery Call</span>
            </h2>
            <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
              Share your goals, timeline, and budget scope. We review every brief personally and reply within 12 business hours with technical next steps—no automated sales sequences.
            </p>

            {/* Lifecycle indicator */}
            <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-white/10 text-xs text-zinc-300 leading-relaxed">
              <span className="font-bold text-[#ff9466] uppercase tracking-wider block mb-1">
                What Happens Next
              </span>
              Brief Review → Technical Discovery Call → Written Scope &amp; Milestone Proposal → Engineering Kickoff
            </div>

            {/* Direct Clickable Contact Channels */}
            <div className="flex flex-col gap-3.5 pt-2">
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { location: "contact_section" })
                }
                className="min-h-[56px] p-4 rounded-2xl bg-[#0b0b0b] border border-white/10 hover:border-primary/50 flex items-center gap-4 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary flex-shrink-0">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider block">
                    WhatsApp Direct
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={siteConfig.contact.phoneHref}
                onClick={() =>
                  trackEvent("phone_click", { location: "contact_section" })
                }
                className="min-h-[56px] p-4 rounded-2xl bg-[#0b0b0b] border border-white/10 hover:border-primary/50 flex items-center gap-4 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary flex-shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider block">
                    Phone Call
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={siteConfig.contact.emailHref}
                onClick={() =>
                  trackEvent("email_click", { location: "contact_section" })
                }
                className="min-h-[56px] p-4 rounded-2xl bg-[#0b0b0b] border border-white/10 hover:border-primary/50 flex items-center gap-4 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary flex-shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider block">
                    Email Inquiry
                  </span>
                  <span className="text-sm font-semibold text-white break-all">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </a>

              <div className="p-4 rounded-2xl bg-[#0b0b0b] border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider block">
                    Studio Location
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {siteConfig.founder.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Qualification Form */}
          <div className="lg:col-span-7">
            <div className="p-7 md:p-10 rounded-3xl bg-[#0b0b0b] border border-white/15 shadow-2xl">
              {submittedId ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center justify-center text-center py-10 gap-4"
                >
                  <CheckCircle2 className="w-14 h-14 text-emerald-400" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-white">
                    Discovery Request Received
                  </h3>
                  <p className="text-sm text-zinc-300 max-w-md leading-relaxed">
                    Reference ID: <strong className="text-white">{submittedId}</strong>. Thank you for sharing your brief—Veeresh will review your requirements and respond via email or WhatsApp within 12 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-2 min-h-[44px] px-6 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                  aria-label="Project inquiry form"
                >
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-xl font-bold text-white">
                      Tell Us About Your Project
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Fields marked with * are required.
                    </p>
                  </div>

                  {preselectedLabel && (
                    <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-primary/15 border border-primary/30 text-xs">
                      <Tag className="w-3.5 h-3.5 text-[#ff9466] flex-shrink-0" aria-hidden="true" />
                      <span className="text-zinc-200">
                        Selected engagement:{" "}
                        <strong className="text-white">{preselectedLabel}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setPreselectedLabel("")}
                        className="ml-auto text-zinc-400 hover:text-white px-1.5 py-0.5"
                        aria-label="Clear selected engagement notice"
                      >
                        ×
                      </button>
                    </div>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="p-4 bg-red-500/10 border border-red-500/30 text-red-200 rounded-xl text-xs sm:text-sm flex flex-col gap-2"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                      <div className="flex flex-wrap gap-3 pl-6 pt-1">
                        <a
                          href={directFallbackHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#ff9466] underline underline-offset-4"
                        >
                          Send via WhatsApp →
                        </a>
                        <a
                          href={siteConfig.contact.emailHref}
                          className="text-xs font-semibold text-white underline underline-offset-4"
                        >
                          Email Directly →
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Honeypot field (hidden from assistive tech & real users) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={handleFieldChange}
                    />
                  </div>

                  {/* Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="fullName"
                        className="text-xs font-semibold text-zinc-200"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={
                          fieldErrors.fullName ? "fullName-error" : undefined
                        }
                        placeholder="e.g. Ananya Sharma"
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm placeholder:text-zinc-500 focus:border-primary focus:outline-none"
                      />
                      {fieldErrors.fullName && (
                        <p id="fullName-error" className="text-xs text-red-400">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="email"
                        className="text-xs font-semibold text-zinc-200"
                      >
                        Work Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={
                          fieldErrors.email ? "email-error" : undefined
                        }
                        placeholder="you@company.com"
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm placeholder:text-zinc-500 focus:border-primary focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p id="email-error" className="text-xs text-red-400">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* International Phone & Optional Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="phone"
                        className="text-xs font-semibold text-zinc-200"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={
                          fieldErrors.phone ? "phone-error" : undefined
                        }
                        placeholder="+91 98765 43210"
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm placeholder:text-zinc-500 focus:border-primary focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p id="phone-error" className="text-xs text-red-400">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="company"
                        className="text-xs font-semibold text-zinc-200"
                      >
                        Company / Startup (Optional)
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleFieldChange}
                        placeholder="e.g. Acme HealthTech"
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm placeholder:text-zinc-500 focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Project Type & Expected Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="projectType"
                        className="text-xs font-semibold text-zinc-200"
                      >
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleFieldChange}
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-primary focus:outline-none cursor-pointer"
                      >
                        {Object.entries(PROJECT_TYPE_LABELS).map(
                          ([val, label]) => (
                            <option key={val} value={val}>
                              {label}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="expectedTimeline"
                        className="text-xs font-semibold text-zinc-200"
                      >
                        Expected Timeline *
                      </label>
                      <select
                        id="expectedTimeline"
                        name="expectedTimeline"
                        value={formData.expectedTimeline}
                        onChange={handleFieldChange}
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-primary focus:outline-none cursor-pointer"
                      >
                        <option value="asap-21-days">
                          Approx. 21-Day MVP Sprint
                        </option>
                        <option value="1-2-months">1 to 2 Months</option>
                        <option value="2-4-months">
                          2 to 4 Months (Custom / Enterprise)
                        </option>
                        <option value="flexible">
                          Flexible — Determine in Discovery
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Currency & Estimated Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="currency"
                        className="text-xs font-semibold text-zinc-200"
                      >
                        Currency *
                      </label>
                      <select
                        id="currency"
                        name="currency"
                        value={formData.currency}
                        onChange={handleFieldChange}
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-primary focus:outline-none cursor-pointer"
                      >
                        <option value="INR">INR (₹)</option>
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2 flex flex-col gap-1.5">
                      <label
                        htmlFor="estimatedBudget"
                        className="text-xs font-semibold text-zinc-200"
                      >
                        Estimated Budget *
                      </label>
                      <select
                        id="estimatedBudget"
                        name="estimatedBudget"
                        value={formData.estimatedBudget}
                        onChange={handleFieldChange}
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-primary focus:outline-none cursor-pointer"
                      >
                        {budgetOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="projectDescription"
                      className="text-xs font-semibold text-zinc-200"
                    >
                      Project Description &amp; Goals *
                    </label>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      rows={4}
                      required
                      maxLength={2000}
                      value={formData.projectDescription}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(fieldErrors.projectDescription)}
                      aria-describedby={
                        fieldErrors.projectDescription
                          ? "projectDescription-error"
                          : undefined
                      }
                      placeholder="Describe what you are building, target users, key workflows, and any existing systems or integrations..."
                      className="px-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm placeholder:text-zinc-500 focus:border-primary focus:outline-none resize-y"
                    />
                    {fieldErrors.projectDescription && (
                      <p
                        id="projectDescription-error"
                        className="text-xs text-red-400"
                      >
                        {fieldErrors.projectDescription}
                      </p>
                    )}
                  </div>

                  {/* Privacy Consent */}
                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-start gap-3 text-xs text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        id="privacyConsent"
                        name="privacyConsent"
                        checked={formData.privacyConsent}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(fieldErrors.privacyConsent)}
                        className="mt-0.5 w-4 h-4 accent-[#e25822] rounded cursor-pointer flex-shrink-0"
                      />
                      <span>
                        I consent to VeereshBuild storing and processing these details to respond to my inquiry in accordance with the{" "}
                        <Link
                          href="/privacy"
                          className="text-[#ff9466] underline underline-offset-2"
                        >
                          Privacy Policy
                        </Link>
                        . *
                      </span>
                    </label>
                    {fieldErrors.privacyConsent && (
                      <p className="text-xs text-red-400">
                        {fieldErrors.privacyConsent}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 min-h-[48px] w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-primary hover:bg-primary-hover disabled:opacity-60 text-white text-sm font-bold rounded-full transition-colors cursor-pointer shadow-lg shadow-primary/20"
                  >
                    {loading ? (
                      <>
                        <span
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Request a Discovery Call</span>
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
