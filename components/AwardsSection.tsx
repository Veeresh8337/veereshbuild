"use client";

import { useState } from "react";
import Image from "next/image";
import { awards } from "../data/awards";
import { ChevronLeft, ChevronRight, MapPin, Calendar, Award } from "lucide-react";

export default function AwardsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? awards.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === awards.length - 1 ? 0 : prev + 1));
  };

  const current = awards[currentIndex];

  return (
    <section
      id="achievements"
      className="py-24 px-6 bg-[#060606] relative border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#ff9466]">
              Milestones
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-machina tracking-tight text-white">
              Awards &amp; <span className="text-primary">Recognition</span>
            </h2>
            <p className="text-zinc-300 max-w-xl mt-2">
              National-level hackathons and engineering competitions where our rapid prototyping and systems execution earned top recognition.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous award"
              className="w-11 h-11 rounded-full border border-white/15 hover:border-primary flex items-center justify-center text-white hover:text-primary bg-white/[0.02] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next award"
              className="w-11 h-11 rounded-full border border-white/15 hover:border-primary flex items-center justify-center text-white hover:text-primary bg-white/[0.02] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Active Award Card */}
          <div className="lg:col-span-8 rounded-3xl bg-[#0d0d0d] border border-white/10 overflow-hidden flex flex-col md:flex-row min-h-[380px]">
            <div className="relative w-full md:w-1/2 min-h-[240px] md:min-h-[380px] bg-zinc-950">
              <Image
                src={current.imageUrl}
                alt={`${current.title} — ${current.event}`}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-black/85 text-[#ff9466] border border-primary/40">
                  {current.badge}
                </span>
              </div>
            </div>

            <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
              <div>
                <Award className="w-7 h-7 text-primary mb-4" aria-hidden="true" />
                <h3 className="text-xl md:text-2xl font-bold text-white leading-snug mb-3">
                  {current.title}
                </h3>

                <div className="flex flex-col gap-1.5 text-xs text-zinc-400 mb-5">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    {current.date} • {current.event}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    {current.location}
                  </span>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-5 mt-5">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium px-2.5 py-1 bg-white/[0.05] border border-white/10 text-zinc-300 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Selector List */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {awards.map((award, index) => (
              <button
                type="button"
                key={award.id}
                onClick={() => setCurrentIndex(index)}
                aria-current={currentIndex === index ? "true" : undefined}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-center gap-4 cursor-pointer min-h-[64px] ${
                  currentIndex === index
                    ? "bg-primary/10 border-primary/40"
                    : "bg-[#0a0a0a] border-white/10 hover:border-white/25"
                }`}
              >
                <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-zinc-900">
                  <Image
                    src={award.imageUrl}
                    alt={award.title}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs font-bold truncate ${
                      currentIndex === index ? "text-[#ff9466]" : "text-white"
                    }`}
                  >
                    {award.title}
                  </p>
                  <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                    {award.event}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
