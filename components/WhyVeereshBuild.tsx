"use client";

import Link from "next/link";
import { Check, Code2, Lock, ShieldCheck, X } from "lucide-react";
import { trackEvent } from "../lib/analytics";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Principal-Led Engineering",
    description:
      "You collaborate directly with the founder and principal engineer designing your database schema, API boundaries, and frontend—without account-manager handoffs.",
  },
  {
    icon: Lock,
    title: "Clear Scope & Honest Timelines",
    description:
      "Whether a fixed-scope MVP sprint (~21 days) or milestone-based custom ERP, scope boundaries and deliverables are defined upfront before implementation.",
  },
  {
    icon: Code2,
    title: "Full Code & IP Ownership",
    description:
      "Clean, typed repositories with environment documentation, automated checks, and zero proprietary lock-in so your internal team can extend the platform seamlessly.",
  },
];

const comparisons = [
  {
    aspect: "Architecture & Business Alignment",
    studio:
      "Schema, APIs, and UX are designed around real operational workflows, conversion clarity, and maintainability.",
    typical:
      "Generic templates or bloated microservices added without solving the core business bottleneck.",
  },
  {
    aspect: "Communication & Accountability",
    studio:
      "Direct access to the engineer writing and reviewing production commits, with milestone demos.",
    typical:
      "Layered account managers translating requirements across junior contractors.",
  },
  {
    aspect: "Security & Production Readiness",
    studio:
      "Validation, RBAC/auth boundaries, error handling, SEO metadata, and deployment readiness built in from day one.",
    typical:
      "Hardcoded placeholders, unvalidated forms, and missing operational safeguards left for later.",
  },
];

export default function WhyVeereshBuild() {
  return (
    <section
      id="why-veereshbuild"
      className="py-24 px-6 bg-[#060606] relative border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#ff9466]">
            Why VeereshBuild
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-machina tracking-tight text-white max-w-3xl leading-tight">
            Why Founders &amp; Teams{" "}
            <span className="text-primary">Partner With Us</span>
          </h2>
          <p className="text-zinc-300 text-base md:text-lg max-w-2xl leading-relaxed">
            Focused product engineering combining architectural rigor, transparent scoping, and direct founder accountability.
          </p>
        </div>

        {/* Three Studio Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex flex-col gap-5 p-7 rounded-2xl border border-white/10 bg-[#0d0d0d]"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Studio vs Typical Agency Comparison */}
        <div className="grid grid-cols-1 gap-4 mb-12">
          {comparisons.map((row) => (
            <div
              key={row.aspect}
              className="p-6 rounded-2xl bg-[#0b0b0b] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
            >
              <div className="lg:col-span-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  {row.aspect}
                </h3>
              </div>
              <div className="lg:col-span-5 flex items-start gap-2.5 bg-emerald-500/[0.07] border border-emerald-500/20 p-4 rounded-xl">
                <Check
                  className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                  {row.studio}
                </p>
              </div>
              <div className="lg:col-span-4 flex items-start gap-2.5 bg-red-500/[0.06] border border-red-500/20 p-4 rounded-xl">
                <X
                  className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {row.typical}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-zinc-300 text-sm">
            Looking for an engineering partner to scope and build your next product?
          </p>
          <Link
            href="/#contact"
            onClick={() =>
              trackEvent("discovery_call_cta_click", {
                location: "why_veereshbuild",
              })
            }
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
          >
            Request a Discovery Call →
          </Link>
        </div>
      </div>
    </section>
  );
}
