"use client";

import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { trackEvent } from "../lib/analytics";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden bg-black"
    >
      {/* Lightweight geometric orange wireframe & dot backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none bg-black"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="dotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#e25822" opacity="0.28" />
            </pattern>
            <radialGradient id="centerGlow" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#e25822" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#e25822" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#e25822" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1920" height="1080" fill="url(#centerGlow)" />
          <polygon points="0,120 440,540 0,960" fill="url(#dotGrid)" />
          <polygon points="1920,120 1480,540 1920,960" fill="url(#dotGrid)" />
          <polygon
            points="960,160 1460,540 960,920 460,540"
            stroke="#e25822"
            strokeWidth="1.1"
            strokeOpacity="0.14"
            fill="none"
          />
          <line x1="0" y1="540" x2="1920" y2="540" stroke="#e25822" strokeWidth="0.7" strokeOpacity="0.05" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center gap-6">
        {/* Studio Positioning Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10">
          <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" aria-hidden="true" />
          <span className="text-[#ff9466] text-xs font-bold tracking-[0.16em] uppercase">
            Founder-Led Product Engineering Studio
          </span>
        </div>

        {/* Primary H1 */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl leading-[1.08]">
          From Idea to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff9466] via-[#e25822] to-[#ff9466]">
            Production-Ready Software.
          </span>
        </h1>

        {/* Supporting Description */}
        <p className="text-zinc-300 text-base sm:text-lg md:text-xl font-normal max-w-2xl leading-relaxed">
          We build scalable SaaS platforms, custom business software, mobile applications, and AI-powered automations for startups and growing businesses.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-4 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
          <Link
            href="/#contact"
            id="hero-cta-discovery"
            onClick={() =>
              trackEvent("discovery_call_cta_click", { location: "hero" })
            }
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm md:text-base font-semibold rounded-full transition-colors shadow-lg shadow-primary/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Request a Discovery Call</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <Link
            href="/#case-studies"
            id="hero-cta-case-studies"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/[0.03] border border-white/20 hover:border-white hover:bg-white/10 text-white text-sm md:text-base font-semibold rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Layers className="w-4 h-4" aria-hidden="true" />
            <span>View Case Studies</span>
          </Link>
        </div>

        {/* Core Engineering Stack Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-2xl" aria-label="Core engineering technologies">
          {[
            "Next.js & TypeScript",
            "Python FastAPI",
            "PostgreSQL & Redis",
            "React Native",
            "Docker & Kubernetes",
            "AI & LLM Pipelines",
          ].map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-300 border border-white/10 bg-white/[0.03]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
