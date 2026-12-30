"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { caseStudies } from "../data/projects";
import { trackEvent } from "../lib/analytics";

export default function FeaturedCaseStudies() {
  const featured = caseStudies.filter((project) => project.featuredOnHome);

  return (
    <section
      id="case-studies"
      className="py-24 px-6 bg-[#060606] relative border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#ff9466]">
              Case Studies
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-machina tracking-tight text-white leading-tight">
              Production Architecture &amp;{" "}
              <span className="text-primary">Selected Builds</span>
            </h2>
            <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
              Verified commercial platforms, multi-tenant enterprise systems, studio products, and hackathon prototypes—labeled transparently by stage.
            </p>
          </div>

          <Link
            href="/projects"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-primary text-white hover:text-[#ff9466] text-sm font-semibold transition-colors w-fit"
          >
            <span>View All Case Studies</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Case Study Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featured.map((project) => (
            <article
              key={project.id}
              className="rounded-3xl bg-[#0d0d0d] border border-white/10 hover:border-primary/40 transition-colors overflow-hidden flex flex-col"
            >
              {/* Visual Preview */}
              <Link
                href={`/projects/${project.id}`}
                onClick={() =>
                  trackEvent("case_study_engagement", {
                    project_id: project.id,
                    location: "homepage_card",
                  })
                }
                className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 block group"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/85 border border-white/15 text-xs font-semibold text-white">
                    {project.classification}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-primary/90 text-xs font-bold text-white">
                    {project.status}
                  </span>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-7 flex flex-col flex-1 gap-4">
                <div>
                  <h3 className="text-2xl font-bold font-machina text-white tracking-tight">
                    <Link
                      href={`/projects/${project.id}`}
                      onClick={() =>
                        trackEvent("case_study_engagement", {
                          project_id: project.id,
                          location: "homepage_title",
                        })
                      }
                      className="hover:text-[#ff9466] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-xs font-semibold text-[#ff9466] mt-1">
                    {project.tagline}
                  </p>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed flex-1">
                  {project.summary}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-4 mt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/projects/${project.id}`}
                    onClick={() =>
                      trackEvent("case_study_engagement", {
                        project_id: project.id,
                        location: "homepage_read_cta",
                      })
                    }
                    className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#ff9466] transition-colors"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                    >
                      <span>Live Deployment</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
