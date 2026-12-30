import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How VeereshBuild collects, uses, and protects project inquiry and analytics data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-black text-white pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
          />
          <h1 className="text-4xl md:text-5xl font-bold font-machina tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-zinc-400 mb-10">
            Last updated: December 30, 2026
          </p>

          <div className="space-y-8 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                1. Information We Collect
              </h2>
              <p>
                When you submit the project inquiry form on{" "}
                <strong className="text-white">{siteConfig.domain}</strong>, we
                collect the information you voluntarily provide: your full name,
                email address, phone/WhatsApp number, optional company name,
                selected project type, preferred currency, estimated budget
                range, expected timeline, and project description.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                2. How We Use Your Information
              </h2>
              <p>
                Inquiry details are used solely to review your software project
                requirements, schedule or conduct a technical discovery call,
                and prepare a project scope proposal. We do not sell, rent, or
                trade your contact details to third-party data brokers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                3. Analytics &amp; Cookies
              </h2>
              <p>
                This website uses Google Analytics (measurement ID{" "}
                <code className="text-zinc-200">{siteConfig.analytics.gaMeasurementId}</code>)
                with IP anonymization enabled to measure aggregate traffic and
                conversion events such as inquiry submissions and navigation
                engagement. You can block analytics scripts via browser privacy
                controls or extensions at any time.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                4. Data Storage, Security &amp; Retention
              </h2>
              <p>
                Inquiry submissions are transmitted over HTTPS and validated
                server-side with rate limiting and spam protections. Records are
                retained only as long as necessary to evaluate or execute an
                engineering engagement, or as required by applicable law.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                5. Your Rights &amp; Contact
              </h2>
              <p>
                You may request access to, correction of, or deletion of your
                submitted inquiry data by emailing{" "}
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
