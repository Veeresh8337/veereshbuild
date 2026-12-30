import { Award, Code2, ShieldCheck, MapPin } from "lucide-react";

const trustItems = [
  {
    icon: Award,
    value: "5 National",
    label: "Hackathon & Tech Fest Awards",
    detail: "Recognized across IEEE Bangalore, SGBIT, JCE, Parousia, and TechXhibit 2025.",
  },
  {
    icon: Code2,
    value: "Full-Stack",
    label: "Web, Mobile, ERP & AI",
    detail: "Production systems engineered with Next.js, FastAPI, PostgreSQL, React Native, and Kubernetes.",
  },
  {
    icon: ShieldCheck,
    value: "100% Ownership",
    label: "Clean IP & Repository Handover",
    detail: "Modular, documented source code with zero proprietary lock-in or hidden retainers.",
  },
  {
    icon: MapPin,
    value: "Founder-Led",
    label: "Bengaluru & Belagavi, India",
    detail: "Direct engineering collaboration from discovery and architecture through production launch.",
  },
];

export default function TrustIndicators() {
  return (
    <section
      aria-label="Studio credentials and engineering standards"
      className="py-12 px-6 bg-[#060606] border-y border-white/10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {trustItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="p-6 rounded-2xl bg-[#0b0b0b] border border-white/10 flex flex-col gap-2.5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary flex-shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-lg font-bold font-machina text-white leading-tight">
                    {item.value}
                  </p>
                  <p className="text-xs font-semibold text-[#ff9466] uppercase tracking-wider">
                    {item.label}
                  </p>
                </div>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed mt-1">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
