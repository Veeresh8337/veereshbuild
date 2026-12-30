import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Clock } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import { publishedBlogPosts } from "../../data/blog";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "Engineering Blog",
  description:
    "Technical articles from VeereshBuild on production AI agents, system architecture, and full-stack software engineering.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Engineering Blog | ${siteConfig.name}`,
    description:
      "Technical articles on AI engineering, cloud infrastructure, and production software architecture.",
    url: `${siteConfig.url}/blog`,
  },
};

export default function BlogIndexPage() {
  const [featuredArticle] = publishedBlogPosts;

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-black text-white pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Engineering Blog" }]}
          />

          <section className="pb-12 border-b border-white/10 mb-14">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#ff9466] block mb-3">
              Technical Writing
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-machina tracking-tight text-white mb-5">
              Engineering <span className="text-primary">Insights</span>
            </h1>
            <p className="text-lg text-zinc-300 max-w-2xl leading-relaxed">
              Architecture notes on production AI agents, backend reliability, and building scalable software systems.
            </p>
          </section>

          {featuredArticle && (
            <section aria-label="Published Articles" className="mb-20">
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 bg-[#0b0b0b] border border-white/10 hover:border-primary/50 rounded-3xl overflow-hidden transition-colors"
              >
                <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[420px] bg-zinc-950">
                  <Image
                    src={featuredArticle.image}
                    alt={featuredArticle.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-center gap-5">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                    <span className="px-3 py-1 rounded bg-primary text-white font-bold uppercase tracking-wider">
                      {featuredArticle.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {featuredArticle.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {featuredArticle.publishedAt}
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold font-machina text-white group-hover:text-[#ff9466] transition-colors leading-snug">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {featuredArticle.description}
                  </p>

                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-white pt-2">
                    <span>Read Full Article</span>
                    <ArrowUpRight className="w-4 h-4 text-primary" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </section>
          )}

          {/* Studio Engagement CTA */}
          <section className="rounded-3xl bg-[#0b0b0b] border border-white/10 p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold font-machina text-white mb-2">
                Building an AI System or Custom Platform?
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Explore our AI automation and custom software services or request a discovery call to discuss your architecture.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services/ai-automation"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:border-white text-white text-sm font-semibold transition-colors"
              >
                <span>AI Automation Services</span>
              </Link>
              <Link
                href="/#contact"
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
              >
                <span>Request a Discovery Call</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
