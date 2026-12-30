import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  Target,
  Users,
} from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import ContactSection from "../../../components/ContactSection";
import { getServiceBySlug, studioServices } from "../../../data/services";
import { getCaseStudyById } from "../../../data/projects";
import { siteConfig } from "../../../lib/site";

export function generateStaticParams() {
  return studioServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.metaTitle} | ${siteConfig.name}`,
      description: service.metaDescription,
      url: `${siteConfig.url}/services/${service.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.metaTitle} | ${siteConfig.name}`,
      description: service.metaDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const relatedProjects = service.relatedProjectIds
    .map((id) => getCaseStudyById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    serviceType: service.shortTitle,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: "Global",
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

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
        name: "Services",
        item: `${siteConfig.url}/#services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.shortTitle,
        item: `${siteConfig.url}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main className="flex-1 bg-black text-white pt-32 pb-12">
        <div className="max-w-6xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/#services" },
              { label: service.shortTitle },
            ]}
          />

          {/* Hero Banner */}
          <section className="pb-16 border-b border-white/10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-[#ff9466] text-xs font-bold uppercase tracking-wider mb-6">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {service.deliveryModel} • {service.timeline}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-machina tracking-tight text-white max-w-4xl leading-[1.08] mb-6">
              {service.title}
            </h1>

            <p className="text-lg md:text-xl text-zinc-300 max-w-3xl leading-relaxed mb-8">
              {service.valueProposition}
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="min-h-[48px] inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/projects"
                className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 hover:border-white text-white text-sm font-semibold transition-colors"
              >
                <span>Browse Case Studies</span>
              </Link>
            </div>
          </section>

          {/* Target Audience & Business Problems */}
          <section className="py-16 border-b border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-[#0b0b0b] border border-white/10">
              <div className="flex items-center gap-3 mb-5">
                <Users className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-xl font-bold text-white">Who This Is For</h2>
              </div>
              <ul className="space-y-3.5 text-sm text-zinc-300">
                {service.targetAudience.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-[#0b0b0b] border border-white/10">
              <div className="flex items-center gap-3 mb-5">
                <Target className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-xl font-bold text-white">
                  Business Problems Solved
                </h2>
              </div>
              <ul className="space-y-3.5 text-sm text-zinc-300">
                {service.problemsSolved.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Deliverables & Scope Timeline */}
          <section className="py-16 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-8 rounded-3xl bg-[#0b0b0b] border border-white/10">
              <h2 className="text-2xl font-bold font-machina text-white mb-6">
                Core Deliverables
              </h2>
              <ul className="space-y-3.5 text-sm sm:text-base text-zinc-300">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 text-primary flex-shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 p-8 rounded-3xl bg-primary/[0.06] border border-primary/35 flex flex-col justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#ff9466]">
                  Timeline &amp; Engagement Model
                </span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-3">
                  {service.timeline}
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {service.timelineNote}
                </p>
              </div>
              <a
                href="#contact"
                className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
              >
                <span>Scope Your Engagement</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Engagement Process */}
          <section className="py-16 border-b border-white/10">
            <h2 className="text-2xl md:text-3xl font-bold font-machina text-white mb-8">
              Engagement Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="p-6 rounded-2xl bg-[#0b0b0b] border border-white/10 flex flex-col gap-3"
                >
                  <span className="text-xs font-mono font-bold text-[#ff9466]">
                    STEP {step.step}
                  </span>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Relevant Case Studies */}
          {relatedProjects.length > 0 && (
            <section className="py-16 border-b border-white/10">
              <h2 className="text-2xl md:text-3xl font-bold font-machina text-white mb-8">
                Relevant Case Studies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="group rounded-2xl bg-[#0b0b0b] border border-white/10 hover:border-primary/50 overflow-hidden flex flex-col transition-colors"
                  >
                    <div className="relative aspect-[16/9] w-full bg-zinc-950">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-2">
                      <span className="text-xs font-semibold text-[#ff9466]">
                        {project.classification} • {project.status}
                      </span>
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* FAQs */}
          <section className="py-16">
            <div className="flex items-center gap-3 mb-8">
              <HelpCircle className="w-5 h-5 text-primary" aria-hidden="true" />
              <h2 className="text-2xl md:text-3xl font-bold font-machina text-white">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-6 rounded-2xl bg-[#0b0b0b] border border-white/10"
                >
                  <h3 className="text-base font-bold text-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Pre-selected Discovery Inquiry Form */}
        <ContactSection initialService={service.inquiryValue} />
      </main>

      <Footer />
    </>
  );
}
