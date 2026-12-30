"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../lib/site";
import { trackEvent } from "../lib/analytics";

export default function Navbar() {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isOpen = openForPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <nav
        aria-label="Primary Navigation"
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center justify-between px-6 md:px-12 lg:px-16 border-b transition-all duration-300 ${
          scrolled
            ? "bg-black/95 border-white/10 backdrop-blur-md shadow-lg shadow-black/50"
            : "bg-black/75 border-white/5 backdrop-blur-sm"
        }`}
      >
        {/* Brand Logo -> always navigates to / */}
        <Link
          href="/"
          aria-label="VeereshBuild Home"
          className="flex items-center gap-2 text-lg md:text-xl font-bold font-machina text-white tracking-tight hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded"
        >
          <span>veereshbuild</span>
          <span className="text-primary">.in</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7">
          {siteConfig.navItems.map((item) => {
            const isActive =
              item.href !== "/#services" &&
              item.href !== "/#process" &&
              item.href !== "/#founder" &&
              item.href !== "/#contact" &&
              pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded ${
                  isActive
                    ? "text-primary"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/#contact"
            onClick={() =>
              trackEvent("discovery_call_cta_click", { location: "navbar" })
            }
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Request Discovery Call</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setOpenForPath(isOpen ? null : pathname)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-zinc-200 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 bg-black/98 pt-24 px-6 pb-8 flex flex-col gap-4 lg:hidden transition-all duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-4"
        }`}
      >
        <div className="flex flex-col gap-2">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => setOpenForPath(null)}
              className="min-h-[48px] flex items-center justify-between text-lg font-medium text-zinc-200 hover:text-primary border-b border-white/10 py-3 transition-colors"
            >
              <span>{item.name}</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-500" aria-hidden="true" />
            </Link>
          ))}
        </div>

        <Link
          href="/#contact"
          tabIndex={isOpen ? 0 : -1}
          onClick={() => {
            setOpenForPath(null);
            trackEvent("discovery_call_cta_click", {
              location: "mobile_navbar",
            });
          }}
          className="mt-4 w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-bold uppercase tracking-wider transition-colors"
        >
          <span>Request a Discovery Call</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
