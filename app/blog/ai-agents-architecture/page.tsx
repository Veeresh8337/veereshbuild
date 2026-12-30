import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { CodeBlock, ShareArticleButton } from "../../../components/BlogInteractive";
import { publishedBlogPosts } from "../../../data/blog";
import { siteConfig } from "../../../lib/site";

const post = publishedBlogPosts[0];

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  alternates: {
    canonical: `/blog/${post.slug}`,
  },
  openGraph: {
    type: "article",
    title: post.title,
    description: post.description,
    url: `${siteConfig.url}/blog/${post.slug}`,
    publishedTime: post.publishedAtIso,
    authors: [post.author.name],
    images: [
      {
        url: post.image,
        alt: post.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: post.title,
    description: post.description,
    images: [post.image],
  },
};

export default function ArticlePage() {
  const toc = [
    { id: "intro", title: "1. Why AI Agents are changing software" },
    { id: "architecture", title: "2. Single Agent vs Multi-Agent Architecture" },
    { id: "mcp", title: "3. Why MCP became a standard" },
    { id: "memory", title: "4. Memory systems" },
    { id: "planning", title: "5. Planning and reasoning" },
    { id: "tools", title: "6. Tool calling & schema validation" },
    { id: "deployment", title: "7. Production deployment & observability" },
    { id: "lessons", title: "8. Lessons learned" },
  ];

  const articleUrl = `${siteConfig.url}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `${siteConfig.url}${post.image}`,
    datePublished: post.publishedAtIso,
    dateModified: post.publishedAtIso,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteConfig.url}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main className="flex-1 bg-black text-white pt-32 pb-24 px-6">
        <article className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-14">
          {/* Main Content Column */}
          <div className="lg:w-[70%]">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: "Production AI Agents" },
              ]}
            />

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-xs font-bold uppercase tracking-wider mb-6"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Engineering Blog</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4 mb-5">
              <span className="px-3 py-1 bg-primary/15 border border-primary/30 text-[#ff9466] text-xs font-bold uppercase tracking-wider rounded-md">
                {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400 text-sm">
                <Clock className="w-4 h-4" aria-hidden="true" /> {post.readTime}
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400 text-sm">
                <Calendar className="w-4 h-4" aria-hidden="true" />{" "}
                {post.publishedAt}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold font-machina tracking-tight mb-8 leading-[1.12]">
              {post.title}
            </h1>

            <div className="flex items-center justify-between flex-wrap gap-4 pb-8 border-b border-white/10 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20 flex-shrink-0 relative">
                  <Image
                    src={post.author.image}
                    alt={post.author.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-white">{post.author.name}</p>
                  <p className="text-xs text-zinc-400">{post.author.role}</p>
                </div>
              </div>

              <ShareArticleButton title={post.title} url={articleUrl} />
            </div>

            {/* Hero Image */}
            <div className="w-full h-[260px] md:h-[420px] relative rounded-3xl overflow-hidden mb-12 border border-white/10">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 750px"
                className="object-cover"
              />
            </div>

            {/* Article Body */}
            <div className="text-base md:text-[17px] leading-[1.8] text-zinc-300 space-y-6">
              <p className="text-lg md:text-xl text-white font-medium leading-relaxed mb-8">
                Over the past year, software teams have shifted from simple LLM API wrappers to autonomous, tool-wielding agents. Getting a prototype running in a notebook is straightforward; keeping multi-step workflows reliable in production without schema errors or runaway loops requires deliberate systems engineering.
              </p>

              <h2 id="intro" className="text-2xl md:text-3xl font-bold font-machina text-white pt-6">
                1. Why AI Agents are changing software
              </h2>
              <p>
                Traditional software forces users to translate intent across rigid menus and manual copy-paste steps. Agentic pipelines invert this pattern: we equip a reasoning model with typed tools—APIs, databases, and validation checks—and allow it to orchestrate multi-step execution inside well-defined guardrails.
              </p>

              <h2 id="architecture" className="text-2xl md:text-3xl font-bold font-machina text-white pt-6">
                2. Single Agent vs Multi-Agent Architecture
              </h2>
              <p>
                Loading twenty unrelated tools onto a single prompt degrades tool selection and bloats context. Splitting responsibilities across a router, specialized workers, and an evaluator node keeps each step focused, auditable, and testable.
              </p>

              <CodeBlock
                title="langgraph-architecture.mermaid"
                language="mermaid"
                code={`graph TD
    User((User Input)) --> Router{Router Agent}
    Router -->|Code Task| Coder[Coder Agent]
    Router -->|Research Task| Researcher[Researcher Agent]
    Router -->|General| QA[QA Agent]
    
    Coder --> Evaluator{Evaluator Agent}
    Evaluator -->|Fails| Coder
    Evaluator -->|Passes| Executor[Environment Executor]
    
    Researcher --> Executor
    Executor --> FinalOutput((Final Response))`}
              />

              <h2 id="mcp" className="text-2xl md:text-3xl font-bold font-machina text-white pt-6">
                3. Why MCP became a standard
              </h2>
              <p>
                The Model Context Protocol (MCP) standardizes how agents discover and invoke external tools over typed JSON schemas rather than ad-hoc prompt glue.
              </p>

              <CodeBlock
                title="mcp_server.ts"
                language="typescript"
                code={`import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const server = new Server(
  { name: "database-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "query_db",
      description: "Executes a read-only SQL query against the replica.",
      inputSchema: {
        type: "object",
        properties: { sql: { type: "string" } },
        required: ["sql"],
      },
    },
  ],
}));`}
              />

              <h2 id="memory" className="text-2xl md:text-3xl font-bold font-machina text-white pt-6">
                4. Memory systems
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-white">Short-term state:</strong> Active conversation and step state within the current execution graph.
                </li>
                <li>
                  <strong className="text-white">Long-term semantic memory:</strong> Vector indexing for retrieving relevant historical context.
                </li>
                <li>
                  <strong className="text-white">Audit memory:</strong> Relational logs recording tool calls, latencies, and outcomes.
                </li>
              </ul>

              <h2 id="planning" className="text-2xl md:text-3xl font-bold font-machina text-white pt-6">
                5. Planning and reasoning
              </h2>
              <p>
                Separating explicit reasoning steps from final tool invocation—and requiring human approval before destructive database or external actions—prevents silent state corruption.
              </p>

              <div className="bg-primary/10 border border-primary/30 rounded-2xl p-6 my-8">
                <p className="text-[#ff9466] font-bold uppercase tracking-wider text-xs mb-2">
                  Production Guardrail
                </p>
                <p className="text-zinc-200 text-sm leading-relaxed">
                  Never expose destructive operations directly to an autonomous loop without explicit authorization checks and human-in-the-loop confirmation.
                </p>
              </div>

              <h2 id="tools" className="text-2xl md:text-3xl font-bold font-machina text-white pt-6">
                6. Tool calling &amp; schema validation
              </h2>
              <p>
                Every tool boundary should enforce strict runtime schema validation and feed structured validation feedback back when malformed arguments occur.
              </p>

              <CodeBlock
                language="json"
                code={`{
  "system": "Tool call validation failed. Fix the JSON arguments and retry.",
  "error": "Required parameter 'date_range' is missing."
}`}
              />

              <h2 id="deployment" className="text-2xl md:text-3xl font-bold font-machina text-white pt-6">
                7. Production deployment &amp; observability
              </h2>
              <p>
                Long-running agent workflows belong in containerized queues or worker runtimes with trace-level observability capturing latency, token usage, retries, and tool error rates per node.
              </p>

              <h2 id="lessons" className="text-2xl md:text-3xl font-bold font-machina text-white pt-6">
                8. Lessons learned
              </h2>
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  <strong className="text-white">Narrow scopes outperform generic assistants.</strong>{" "}
                  Well-bounded workflows stay deterministic and testable.
                </li>
                <li>
                  <strong className="text-white">Stream progress early.</strong>{" "}
                  Multi-step reasoning needs responsive status indicators.
                </li>
                <li>
                  <strong className="text-white">Design graceful fallbacks.</strong>{" "}
                  Provider rate limits or outages must fail cleanly without losing user input.
                </li>
              </ol>
            </div>

            {/* Bottom Tags & Share */}
            <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white/[0.05] border border-white/10 rounded-full text-xs text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <ShareArticleButton title={post.title} url={articleUrl} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-[30%]">
            <div className="lg:sticky lg:top-28 space-y-8">
              <div className="hidden lg:block p-6 rounded-2xl bg-[#0b0b0b] border border-white/10">
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">
                  Table of Contents
                </h2>
                <nav aria-label="Article sections" className="flex flex-col gap-3 border-l border-white/10 pl-4">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="text-sm text-zinc-400 hover:text-[#ff9466] transition-colors"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="bg-primary/[0.08] border border-primary/35 rounded-2xl p-6">
                <h2 className="font-bold font-machina text-xl text-white mb-2">
                  Need Production AI Automation?
                </h2>
                <p className="text-xs text-zinc-300 mb-5 leading-relaxed">
                  We architect schema-validated AI workflows and agent integrations tailored to your internal tools.
                </p>
                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/?service=ai-automation#contact"
                    className="min-h-[44px] inline-flex items-center justify-center w-full bg-primary hover:bg-primary-hover text-white font-semibold text-sm rounded-full transition-colors"
                  >
                    Request a Discovery Call
                  </Link>
                  <Link
                    href="/services/ai-automation"
                    className="min-h-[44px] inline-flex items-center justify-center w-full border border-white/20 hover:border-white text-white font-semibold text-xs rounded-full transition-colors"
                  >
                    Explore AI Automation Service
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </article>
      </main>

      <Footer />
    </>
  );
}
