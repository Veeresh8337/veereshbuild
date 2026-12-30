export const siteConfig = {
  name: "VeereshBuild",
  domain: "veereshbuild.in",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://veereshbuild.in",
  founder: {
    name: "Veeresh Hindiholi",
    role: "Founder & Principal Product Engineer",
    image: "/veeresh-enfield.jpg",
    location: "Bengaluru & Belagavi, Karnataka, India",
  },
  contact: {
    phoneDisplay: "+91 74834 60029",
    phoneHref: "tel:+917483460029",
    whatsappHref:
      "https://wa.me/917483460029?text=Hi%20Veeresh%2C%20I%27d%20like%20to%20discuss%20a%20software%20project%20with%20VeereshBuild.",
    email: "veereshhindiholi8337@gmail.com",
    emailHref: "mailto:veereshhindiholi8337@gmail.com",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  analytics: {
    gaMeasurementId:
      process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-8QPYXSSSPL",
  },
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/veeresh-hindiholi-403452374/",
    },
    {
      name: "GitHub",
      href: "https://github.com/veeresh8337",
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/Veeresh8337",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/veeresh_8337/",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@VeereshHindiholi",
    },
  ],
  navItems: [
    { name: "Services", href: "/#services" },
    { name: "Case Studies", href: "/projects" },
    { name: "Process", href: "/#process" },
    { name: "Founder", href: "/#founder" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/#contact" },
  ],
} as const;
