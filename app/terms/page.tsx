import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Website usage terms and engagement scope principles for VeereshBuild.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-black text-white pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Terms of Service" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold font-machina tracking-tight mb-4">
            Terms of Service
          </h1>
          <p className="text-sm text-zinc-400 mb-10">
            Last updated: December 30, 2026
          </p>

          <div className="space-y-8 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                1. Website &amp; Inquiry Submissions
              </h2>
              <p>
                Information on{" "}
                <strong className="text-white">{siteConfig.domain}</strong>{" "}
                describes the software engineering capabilities and sample case
                studies of VeereshBuild. Submitting an inquiry form requests a
                discovery conversation and does not constitute a binding
                statement of work, fixed-price contract, or guaranteed delivery
                date.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                2. Project Scopes &amp; Delivery Models
              </h2>
              <p>
                Every software engagement—whether a fixed-scope MVP sprint,
                custom business software, AI automation, or milestone-based
                enterprise platform—is governed by a separate written Statement
                of Work (SOW) mutually approved after technical discovery.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                3. Intellectual Property
              </h2>
              <p>
                Website copy, case study visuals, and code samples published on
                this site belong to VeereshBuild or their respective owners.
                Client source code ownership and licensing terms are defined
                explicitly in each signed engagement agreement.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                4. Contact
              </h2>
              <p>
                Questions regarding these terms may be directed to{" "}
                <a
                  href={siteConfig.contact.emailHref}
                  className="text-[#ff9466] underline underline-offset-4"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
