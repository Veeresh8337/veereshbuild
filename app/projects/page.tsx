import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import { caseStudies } from "../../data/projects";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore VeereshBuild software engineering case studies across multi-tenant ERP & POS, AI applications, mobile apps, and security prototypes.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Case Studies | ${siteConfig.name}`,
    description:
      "Production architectures, studio products, and engineering prototypes built by VeereshBuild.",
    url: `${siteConfig.url}/projects`,
  },
};

export default function ProjectsPage() {
  const [featuredProject, ...otherProjects] = caseStudies;

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-black text-white pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
          />

          <div className="pb-12 border-b border-white/10 mb-14">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#ff9466] block mb-3">
              Engineering Portfolio
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-machina tracking-tight text-white mb-5">
              Case Studies
            </h1>
            <p className="text-zinc-300 text-base md:text-lg max-w-2xl leading-relaxed">
              Detailed architectural breakdowns distinguishing flagship pre-deployment systems, live commercial products, studio builds, and hackathon prototypes.
            </p>
          </div>

          {/* Primary Featured Flagship */}
          {featuredProject && (
            <article className="mb-16 rounded-3xl bg-[#0d0d0d] border border-primary/35 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <Link
                href={`/projects/${featuredProject.id}`}
                className="lg:col-span-7 relative min-h-[280px] lg:min-h-[400px] bg-zinc-950 block group"
              >
                <Image
                  src={featuredProject.image}
                  alt={featuredProject.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/85 border border-white/15 text-xs font-semibold text-white">
                    {featuredProject.classification}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-primary text-xs font-bold text-white">
                    {featuredProject.status}
                  </span>
                </div>
              </Link>

              <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <p className="text-xs font-semibold text-[#ff9466] uppercase tracking-wider">
                    Flagship Architecture
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold font-machina text-white">
                    <Link
                      href={`/projects/${featuredProject.id}`}
                      className="hover:text-[#ff9466] transition-colors"
                    >
                      {featuredProject.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {featuredProject.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {featuredProject.techStack.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded bg-white/[0.05] border border-white/10 text-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/projects/${featuredProject.id}`}
                  className="min-h-[44px] w-fit inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}

          {/* Remaining Case Studies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {otherProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-3xl bg-[#0b0b0b] border border-white/10 hover:border-primary/40 transition-colors overflow-hidden flex flex-col"
              >
                <Link
                  href={`/projects/${project.id}`}
                  className="relative aspect-[16/10] w-full bg-zinc-950 block group"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/85 border border-white/15 text-xs font-semibold text-white">
                      {project.classification}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-primary/90 text-xs font-bold text-white">
                      {project.status}
                    </span>
                  </div>
                </Link>

                <div className="p-7 flex flex-col flex-1 gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-machina text-white">
                      <Link
                        href={`/projects/${project.id}`}
                        className="hover:text-[#ff9466] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="text-xs font-semibold text-[#ff9466] mt-1">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed flex-1">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded bg-white/[0.05] border border-white/10 text-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between gap-4">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#ff9466] transition-colors"
                    >
                      <span>View Architecture &amp; Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                      >
                        <span>Live Link</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Studio Conversion Banner */}
          <section className="rounded-3xl bg-primary/[0.08] border border-primary/40 p-10 md:p-14 text-center flex flex-col items-center gap-5">
            <h2 className="text-3xl md:text-4xl font-bold font-machina text-white max-w-2xl">
              Planning a SaaS Platform, Custom ERP, or AI Integration?
            </h2>
            <p className="text-zinc-300 max-w-xl text-sm md:text-base leading-relaxed">
              Share your product requirements and let us scope the architecture, timeline, and delivery milestones together.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                href="/#contact"
                className="min-h-[46px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
              >
                <span>Request a Discovery Call</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#services"
                className="min-h-[46px] inline-flex items-center gap-2 px-7 py-3 rounded-full border border-white/20 hover:border-white text-white text-sm font-semibold transition-colors"
              >
                <span>Explore Services</span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
