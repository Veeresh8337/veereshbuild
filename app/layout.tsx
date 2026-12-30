import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { siteConfig } from "../lib/site";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "VeereshBuild | Custom Software, SaaS & AI Development",
    template: "%s | VeereshBuild",
  },
  description:
    "VeereshBuild is a founder-led software development studio building SaaS platforms, mobile apps, business automation, and AI solutions in Bengaluru, India.",
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.founder.name, url: siteConfig.url }],
  creator: siteConfig.founder.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "VeereshBuild | Custom Software, SaaS & AI Development",
    description:
      "VeereshBuild is a founder-led software development studio building SaaS platforms, mobile apps, business automation, and AI solutions in Bengaluru, India.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "VeereshBuild — Founder-Led Product Engineering Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VeereshBuild | Custom Software, SaaS & AI Development",
    description:
      "VeereshBuild is a founder-led software development studio building SaaS platforms, mobile apps, business automation, and AI solutions in Bengaluru, India.",
    creator: "@Veeresh8337",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = siteConfig.analytics.gaMeasurementId;

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.domain,
    url: siteConfig.url,
    logo: `${siteConfig.url}/opengraph-image`,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
      sameAs: siteConfig.socials.map((s) => s.href),
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.contact.addressLocality,
      addressRegion: siteConfig.contact.addressRegion,
      addressCountry: siteConfig.contact.addressCountry,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-74834-60029",
      email: siteConfig.contact.email,
      contactType: "sales",
      availableLanguage: ["English", "Hindi", "Kannada"],
    },
    sameAs: siteConfig.socials.map((s) => s.href),
  };

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { anonymize_ip: true });
              `}
            </Script>
          </>
        ) : null}
      </head>
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
