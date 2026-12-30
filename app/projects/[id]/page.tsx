import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { caseStudies, getCaseStudyById } from "../../../data/projects";
import { getServiceBySlug } from "../../../data/services";
import { siteConfig } from "../../../lib/site";

export function generateStaticParams() {
  return caseStudies.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getCaseStudyById(id);
  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      title: `${project.title} Case Study | ${siteConfig.name}`,
      description: project.summary,
      url: `${siteConfig.url}/projects/${project.id}`,
      images: [
        {
          url: project.image,
          alt: project.imageAlt,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getCaseStudyById(id);
  if (!project) {
    notFound();
  }

  const relatedServices = project.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const primaryServiceInquiry =
    relatedServices[0]?.inquiryValue ?? "custom-software";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: `${siteConfig.url}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteConfig.url}/projects/${project.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main className="flex-1 bg-black text-white pt-32 pb-24 px-6">
        <article className="max-w-6xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Case Studies", href: "/projects" },
              { label: project.shortTitle },
            ]}
          />

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white text-xs font-bold uppercase tracking-wider mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>

          {/* Status & Classification Pills */}
          <div className="flex flex-wrap gap-2.5 mb-5">
            <span className="px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-semibold text-white">
              {project.classification}
            </span>
            <span className="px-3.5 py-1 rounded-full bg-primary text-xs font-bold text-white">
              Status: {project.status}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold font-machina tracking-tight text-white mb-5 leading-tight">
            {project.title}
          </h1>

          <p className="text-lg md:text-xl text-zinc-300 max-w-3xl leading-relaxed mb-8">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
              >
                <span>Visit Live Project</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <Link
              href={`/?service=${primaryServiceInquiry}#contact`}
              className="min-h-[46px] inline-flex items-center gap-2 px-7 py-3 rounded-full border border-white/20 hover:border-white text-white text-sm font-semibold transition-colors"
            >
              <span>Discuss a Similar Build</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Primary Showcase Image */}
          <div className="w-full rounded-3xl overflow-hidden border border-white/10 aspect-[16/9] relative bg-zinc-950 mb-16">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
            />
          </div>

          {/* Structured Case Study Sections */}
          <div className="space-y-14 border-t border-white/10 pt-14">
            {/* Overview & Tech Stack */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-bold font-machina text-white">
                  Project Overview
                </h2>
                <p className="text-xs font-semibold text-[#ff9466] mt-2 uppercase tracking-wider">
                  {project.tagline}
                </p>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <p className="text-zinc-300 text-base leading-relaxed">
                  {project.overview}
                </p>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                    Technology Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Business Problem & Engineering Solution */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/10 pt-12">
              <div className="p-7 rounded-2xl bg-[#0b0b0b] border border-white/10">
                <h2 className="text-xl font-bold font-machina text-white mb-3">
                  Business Problem
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {project.businessProblem}
                </p>
              </div>
              <div className="p-7 rounded-2xl bg-[#0b0b0b] border border-white/10">
                <h2 className="text-xl font-bold font-machina text-white mb-3">
                  Engineering Solution
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {project.engineeringSolution}
                </p>
              </div>
            </section>

            {/* System Architecture */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-white/10 pt-12">
              <div className="lg:col-span-4 flex items-start gap-2.5">
                <Layers className="w-5 h-5 text-primary mt-1 flex-shrink-0" aria-hidden="true" />
                <h2 className="text-2xl font-bold font-machina text-white">
                  System Architecture
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="text-zinc-300 text-base leading-relaxed">
                  {project.systemArchitecture}
                </p>
              </div>
            </section>

            {/* Key Features & Security Considerations */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/10 pt-12">
              <div className="p-7 rounded-2xl bg-[#0b0b0b] border border-white/10">
                <h2 className="text-xl font-bold font-machina text-white mb-4">
                  Key Features
                </h2>
                <ul className="space-y-3 text-sm text-zinc-300">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-primary mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-7 rounded-2xl bg-[#0b0b0b] border border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldAlert className="w-5 h-5 text-primary" aria-hidden="true" />
                  <h2 className="text-xl font-bold font-machina text-white">
                    Security Considerations
                  </h2>
                </div>
                <ul className="space-y-3 text-sm text-zinc-300">
                  {project.securityConsiderations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-primary mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Technical Challenges & Studio Responsibilities */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/10 pt-12">
              <div className="p-7 rounded-2xl bg-[#0b0b0b] border border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <Wrench className="w-5 h-5 text-primary" aria-hidden="true" />
                  <h2 className="text-xl font-bold font-machina text-white">
                    Technical Challenges
                  </h2>
                </div>
                <ul className="space-y-3 text-sm text-zinc-300">
                  {project.technicalChallenges.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-7 rounded-2xl bg-[#0b0b0b] border border-white/10">
                <h2 className="text-xl font-bold font-machina text-white mb-4">
                  Studio Responsibilities
                </h2>
                <ul className="space-y-3 text-sm text-zinc-300">
                  {project.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-primary mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Verified Screenshots Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <section className="border-t border-white/10 pt-12">
                <h2 className="text-2xl font-bold font-machina text-white mb-8">
                  Product Screenshots
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {project.gallery.map((item) => (
                    <div
                      key={item.image}
                      className="rounded-2xl bg-[#0b0b0b] border border-white/10 overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[16/10] w-full bg-zinc-950">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="text-base font-bold text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Verified Status & Outcomes */}
            <section className="border-t border-white/10 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-bold font-machina text-white">
                  Verified Outcomes &amp; Status
                </h2>
                <p className="text-xs text-zinc-400 mt-2">
                  Current status: <strong className="text-white">{project.status}</strong>
                </p>
              </div>
              <div className="lg:col-span-8 space-y-3">
                {project.verifiedOutcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="p-4 rounded-xl bg-[#0b0b0b] border border-white/10 flex items-start gap-3 text-sm text-zinc-200"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-primary mt-0.5 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Services & Conversion CTA */}
            <section className="border-t border-white/10 pt-12">
              <div className="p-8 md:p-10 rounded-3xl bg-primary/[0.07] border border-primary/40 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#ff9466]">
                    Related Engineering Services
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold font-machina text-white">
                    Need Similar Architecture for Your Product?
                  </h2>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {relatedServices.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        className="px-3.5 py-1.5 rounded-full bg-black/60 border border-white/15 hover:border-primary text-xs font-semibold text-white transition-colors"
                      >
                        {svc.shortTitle} →
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/?service=${primaryServiceInquiry}#contact`}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors flex-shrink-0"
                >
                  <span>Request a Discovery Call</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
