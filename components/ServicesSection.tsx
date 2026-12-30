"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { studioServices } from "../data/services";
import { trackEvent } from "../lib/analytics";

export default function ServicesSection() {
  const selectEngagementAndScroll = (inquiryValue: string, slug: string) => {
    trackEvent("discovery_call_cta_click", {
      location: "services_grid",
      service: slug,
    });
    try {
      sessionStorage.setItem("selectedService", inquiryValue);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    window.dispatchEvent(
      new CustomEvent("serviceSelected", { detail: { service: inquiryValue } })
    );
  };

  return (
    <section
      id="services"
      className="py-24 px-6 bg-black relative border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#ff9466]">
            Core Services
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-machina tracking-tight text-white max-w-3xl leading-tight">
            Engineering Capabilities Built Around{" "}
            <span className="text-primary">Real Business Outcomes</span>
          </h2>
          <p className="text-zinc-300 text-base md:text-lg max-w-2xl leading-relaxed">
            Clear delivery models, scope-honest timelines, and production architecture tailored to startups and growing businesses.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studioServices.map((service) => (
            <article
              key={service.slug}
              className={`relative flex flex-col rounded-3xl p-7 border transition-colors ${
                service.highlight
                  ? "bg-primary/[0.06] border-primary/50"
                  : "bg-[#0a0a0a] border-white/10 hover:border-white/25"
              }`}
            >
              {service.highlight && (
                <span className="self-start mb-4 px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold uppercase tracking-wider">
                  Flagship Studio Focus
                </span>
              )}

              <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                {service.title}
              </h3>

              <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                {service.valueProposition}
              </p>

              {/* Timeline Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 w-fit mb-5">
                <Clock className="w-3.5 h-3.5 text-[#ff9466]" aria-hidden="true" />
                <span className="text-xs font-medium text-zinc-200">
                  {service.timeline}
                </span>
              </div>

              {/* Deliverables Preview */}
              <ul className="space-y-2.5 mb-8 flex-1">
                {service.deliverables.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2
                      className="w-4 h-4 text-primary flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Card Actions */}
              <div className="pt-5 border-t border-white/10 flex flex-col gap-3 mt-auto">
                <Link
                  href={`/services/${service.slug}`}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white text-sm font-semibold transition-colors"
                >
                  <span>Explore Service Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  href={`/?service=${service.inquiryValue}#contact`}
                  onClick={() =>
                    selectEngagementAndScroll(service.inquiryValue, service.slug)
                  }
                  className={`min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    service.highlight
                      ? "bg-primary hover:bg-primary-hover text-white"
                      : "text-[#ff9466] hover:text-white hover:bg-primary/20 border border-primary/30"
                  }`}
                >
                  <span>{service.ctaLabel}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
