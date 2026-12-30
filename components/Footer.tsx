import Link from "next/link";
import { siteConfig } from "../lib/site";
import { studioServices } from "../data/services";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black pt-20 pb-16 px-6 sm:px-12 md:px-20 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link
              href="/"
              className="text-2xl font-bold font-machina text-white tracking-tight w-fit"
            >
              veereshbuild<span className="text-primary">.in</span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Founder-led software development studio engineering SaaS platforms, custom business software, mobile applications, and AI automations from Bengaluru &amp; Belagavi, India.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full border border-white/15 text-xs text-zinc-300 hover:text-white hover:border-primary transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-white text-xs font-bold uppercase tracking-wider">
              Studio
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-zinc-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-white transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/#founder" className="hover:text-white transition-colors">
                  Meet the Founder
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Engineering Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-white text-xs font-bold uppercase tracking-wider">
              Services
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-zinc-400">
              {studioServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-white text-xs font-bold uppercase tracking-wider">
              Contact &amp; Legal
            </h3>
            <div className="flex flex-col gap-3 text-sm text-zinc-400">
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp: {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="hover:text-white transition-colors"
              >
                Call: {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="hover:text-white transition-colors break-all"
              >
                {siteConfig.contact.email}
              </a>
              <p className="text-zinc-400">{siteConfig.founder.location}</p>
              <div className="flex gap-4 pt-2">
                <Link
                  href="/privacy"
                  className="text-xs text-zinc-400 hover:text-white underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-xs text-zinc-400 hover:text-white underline underline-offset-4"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {currentYear} VeereshBuild. All rights reserved.</p>
          <p>Built with Next.js &amp; TypeScript in Bengaluru, India.</p>
        </div>
      </div>
    </footer>
  );
}
