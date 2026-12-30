import Image from "next/image";
import { Target, Zap, Terminal, Handshake } from "lucide-react";
import { siteConfig } from "../lib/site";

const founderStrengths = [
  {
    title: "Business-Aligned Engineering",
    desc: "Architecting data models and product flows around operational outcomes.",
    icon: Target,
  },
  {
    title: "Focused Execution",
    desc: "Structured sprints and milestone delivery without agency bloat.",
    icon: Zap,
  },
  {
    title: "Full-Stack & Systems",
    desc: "Next.js, Python FastAPI, React Native, PostgreSQL, Kafka, and Kubernetes.",
    icon: Terminal,
  },
  {
    title: "Partner Accountability",
    desc: "Direct founder communication from technical discovery to production launch.",
    icon: Handshake,
  },
];

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="py-24 px-6 bg-black relative border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#ff9466]">
            Studio Leadership
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-machina tracking-tight text-white mt-2">
            Meet the <span className="text-primary">Founder</span>
          </h2>
        </div>

        {/* Founder Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
          <div className="lg:col-span-4 relative aspect-square max-w-[320px] w-full mx-auto lg:mx-0 rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
            <Image
              src={siteConfig.founder.image}
              alt={`${siteConfig.founder.name}, ${siteConfig.founder.role} at VeereshBuild`}
              fill
              sizes="(max-width: 1024px) 320px, 320px"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-8 flex flex-col gap-5">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                {siteConfig.founder.name}
              </h3>
              <p className="text-sm font-semibold text-[#ff9466] mt-1">
                {siteConfig.founder.role} • {siteConfig.founder.location}
              </p>
            </div>

            <div className="space-y-4 text-zinc-300 text-base md:text-lg leading-relaxed">
              <p>
                VeereshBuild is a founder-led product engineering studio built on a straightforward principle:{" "}
                <strong className="text-white">
                  software only matters when it reliably solves real operational or customer problems.
                </strong>
              </p>
              <p>
                From multi-tenant pharmacy ERP &amp; POS architectures with offline synchronization to full-stack AI applications and cross-platform mobile apps, every engagement receives direct principal-level architecture, security review, and clean code execution.
              </p>
              <p className="text-white font-medium">
                Instead of handing your roadmap off to layers of contractors, you work directly with the engineer accountable for shipping your system into production.
              </p>
            </div>
          </div>
        </div>

        {/* Strength Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {founderStrengths.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0 text-primary">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
