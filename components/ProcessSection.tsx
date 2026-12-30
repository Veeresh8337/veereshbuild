"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, CheckCircle2, Clock, Layers } from "lucide-react";
import { deliveryModels, developmentProcessStages } from "../data/process";

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      id="process"
      className="py-24 px-6 bg-black relative border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#ff9466]">
            How We Work
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-machina tracking-tight text-white">
            Our Development <span className="text-primary">Process</span>
          </h2>
          <p className="text-zinc-300 text-base md:text-lg max-w-2xl leading-relaxed">
            Every engagement matches its timeline to real technical scope—from focused MVP sprints to milestone-based custom and enterprise platforms.
          </p>
        </div>

        {/* Delivery Models Grid (Resolving 21-day vs custom timelines cleanly) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {deliveryModels.map((model) => (
            <div
              key={model.id}
              className="p-6 rounded-2xl bg-[#0b0b0b] border border-white/10 flex flex-col gap-3"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff9466]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{model.timeline}</span>
              </div>
              <h3 className="text-lg font-bold text-white">{model.title}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed flex-1">
                {model.summary}
              </p>
              <Link
                href={`/services/${model.serviceSlug}`}
                className="text-xs font-semibold text-white hover:text-[#ff9466] underline underline-offset-4 mt-2 w-fit"
              >
                View service scope →
              </Link>
            </div>
          ))}
        </div>

        {/* 5-Stage Engineering Workflow Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          {developmentProcessStages.map((stage, index) => {
            const isOpen = activeIndex === index;
            const panelId = `process-stage-panel-${index}`;
            const triggerId = `process-stage-trigger-${index}`;

            return (
              <div
                key={stage.stage}
                className={`rounded-2xl border transition-colors overflow-hidden ${
                  isOpen
                    ? "bg-[#0e0e0e] border-primary/50"
                    : "bg-[#090909] border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  id={triggerId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="w-full min-h-[60px] flex items-center justify-between p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-bold text-[#ff9466] px-2.5 py-1 rounded bg-primary/15 tracking-wider flex-shrink-0">
                      {stage.stage}
                    </span>
                    <span className="text-base md:text-lg font-bold text-white">
                      {stage.title}
                    </span>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-zinc-400 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="p-6 pt-0 border-t border-white/10 flex flex-col gap-5 text-sm"
                  >
                    <p className="text-zinc-300 leading-relaxed pt-5">
                      {stage.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h4 className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider mb-2.5">
                          <Layers className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                          <span>Engineering Focus</span>
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {stage.focusAreas.map((area) => (
                            <span
                              key={area}
                              className="text-xs bg-white/[0.05] border border-white/10 text-zinc-200 px-3 py-1 rounded-md"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider mb-2.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                          <span>Stage Deliverables</span>
                        </h4>
                        <ul className="space-y-2 text-xs text-zinc-300">
                          {stage.deliverables.map((deliverable) => (
                            <li key={deliverable} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
