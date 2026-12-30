export type ProjectClassification =
  | "Studio Flagship Product"
  | "Commercial Product"
  | "Studio Product"
  | "Hackathon Prototype"
  | "Engineering Prototype";

export interface CaseStudyScreenshot {
  image: string;
  title: string;
  description: string;
}

export interface CaseStudyProject {
  id: string;
  title: string;
  shortTitle: string;
  classification: ProjectClassification;
  status: string;
  featuredOnHome: boolean;
  tagline: string;
  summary: string;
  overview: string;
  businessProblem: string;
  engineeringSolution: string;
  systemArchitecture: string;
  techStack: string[];
  keyFeatures: string[];
  securityConsiderations: string[];
  technicalChallenges: string[];
  responsibilities: string[];
  verifiedOutcomes: string[];
  image: string;
  imageAlt: string;
  gallery?: CaseStudyScreenshot[];
  liveUrl?: string;
  repoUrl?: string;
  relatedServices: string[];
  cardTheme: {
    bg: string;
    text: string;
    pillBg: string;
    pillText: string;
    buttonBg: string;
    buttonText: string;
  };
}

export const caseStudies: CaseStudyProject[] = [
  {
    id: "pharmacy-erp-pos",
    title: "Multi-Tenant Pharmacy ERP & POS",
    shortTitle: "Pharmacy ERP & POS",
    classification: "Studio Flagship Product",
    status: "Active QA / Pre-Deployment",
    featuredOnHome: true,
    tagline: "Offline-first multi-tenant pharmacy operations, GST invoicing, and distributed event sync.",
    summary:
      "An enterprise-grade multi-tenant pharmacy ERP and point-of-sale platform engineered for uninterrupted billing, batch-and-expiry inventory tracking, GST invoicing, and resilient cloud synchronization.",
    overview:
      "Built as a full-scale B2B SaaS and operational ERP for pharmacy stores and multi-branch networks, the platform combines an offline-first POS billing terminal with centralized multi-tenant inventory, compliance invoicing, and event-driven cloud synchronization.",
    businessProblem:
      "Retail pharmacies cannot halt counter billing when internet connectivity drops, yet they require strict batch-and-expiry tracking, GST-compliant invoicing, role-governed staff access, and real-time multi-branch inventory reconciliation.",
    engineeringSolution:
      "Architected a multi-tenant platform backed by PostgreSQL, Redis, and Kafka with an offline-first POS workflow that queues local transactions safely and reconciles inventory and invoice ledgers upon reconnection.",
    systemArchitecture:
      "Multi-tenant backend services communicate asynchronously via Kafka event streams with Redis caching for low-latency lookups and PostgreSQL for transactional ACID integrity. Services are containerized with Docker, orchestrated on Kubernetes, and backed by automated test suites and observability pipelines.",
    techStack: [
      "PostgreSQL",
      "Redis",
      "Kafka",
      "JWT Auth",
      "RBAC & TOTP",
      "Docker",
      "Kubernetes",
      "Automated Testing",
      "Cloud Observability",
    ],
    keyFeatures: [
      "Multi-tenant architecture with strict organization and branch data isolation",
      "Offline-first POS billing workflow with conflict-aware offline synchronization",
      "GST-compliant invoicing engine with tax breakdown and audit trail",
      "Batch and expiry inventory management for pharmaceutical stock control",
      "Automated test suite and observability across core transactional flows",
    ],
    securityConsiderations: [
      "Stateless JWT authentication paired with Role-Based Access Control (RBAC)",
      "Time-based One-Time Password (TOTP) two-factor protection for privileged actions",
      "Tenant-scoped authorization checks at service and persistence boundaries",
    ],
    technicalChallenges: [
      "Designing deterministic offline synchronization that prevents stock over-allocation across concurrent POS terminals",
      "Maintaining strict batch/FEFO (First-Expired, First-Out) inventory accuracy under intermittent network conditions",
      "Coordinating asynchronous Kafka event processing with idempotent ledger updates",
    ],
    responsibilities: [
      "System architecture, multi-tenant relational modeling, and event pipeline design",
      "Backend services, offline sync protocol, RBAC/TOTP security implementation",
      "Docker/Kubernetes deployment configuration, automated testing, and observability setup",
    ],
    verifiedOutcomes: [
      "Currently in Active QA / Pre-Deployment verification across billing, inventory, and sync workflows",
      "End-to-end automated testing and containerized Kubernetes orchestration configured prior to production rollout",
    ],
    image: "/how-we-build/enterprise_erp.png",
    imageAlt: "Architecture visualization for the Multi-Tenant Pharmacy ERP and POS platform",
    relatedServices: ["custom-software", "cloud-backend"],
    cardTheme: {
      bg: "bg-[#111111]",
      text: "text-white",
      pillBg: "bg-[#e25822]/15",
      pillText: "text-[#ff9466]",
      buttonBg: "bg-[#e25822]",
      buttonText: "text-white",
    },
  },
  {
    id: "my-horoscope",
    title: "My Horoscope",
    shortTitle: "My Horoscope",
    classification: "Commercial Product",
    status: "Live in Production",
    featuredOnHome: true,
    tagline: "Astronomical ephemeris computation paired with Google Gemini LLM interpretation.",
    summary:
      "A Vedic astrology platform calculating exact planetary positions via Swiss Ephemeris and NASA JPL datasets, paired with a Python FastAPI service and Google Gemini LLM for birth-chart and Dasha guidance.",
    overview:
      "My Horoscope shifts digital astrology from generic Sun-sign blurbs to coordinate-accurate Vedic chart computation. Exact birth date, time, and location coordinates feed into a Swiss Ephemeris computation engine, which supplies grounded astronomical context to the Google Gemini LLM.",
    businessProblem:
      "General-purpose AI chat models hallucinate planetary positions, degrees, and Dasha timing because they cannot compute orbital mechanics natively.",
    engineeringSolution:
      "Separated deterministic computation from language generation: a Python FastAPI engine wraps Swiss Ephemeris (NASA JPL ephemeris data) on GCP Compute Engine to output verified astronomical coordinates, while Next.js renders the interactive chart and conversational Q&A experience.",
    systemArchitecture:
      "Next.js frontend communicates with a Python FastAPI compute and orchestration API hosted on GCP Compute Engine. Ephemeris calculations are computed deterministically via Swiss Ephemeris and injected into structured prompts sent to the Google Gemini LLM API.",
    techStack: [
      "Next.js",
      "Python FastAPI",
      "Google Gemini LLM",
      "Swiss Ephemeris",
      "GCP Compute Engine",
    ],
    keyFeatures: [
      "Exact birth-chart (Kundli) calculation from date, time, and geographic coordinates",
      "Deterministic Swiss Ephemeris astronomical engine preventing LLM math drift",
      "Conversational chart Q&A console, Dasha insights, and Vedic blog hub",
      "Freemium subscription tier structure for extended consultations",
    ],
    securityConsiderations: [
      "Server-side Gemini API key isolation inside Python FastAPI backend",
      "Validated birth-coordinate and query payloads before compute and LLM invocation",
    ],
    technicalChallenges: [
      "Constraining LLM outputs to respect computed planetary degrees, houses, and Dasha periods",
      "Ensuring fast coordinate and chart calculation response times in production",
    ],
    responsibilities: [
      "Full-stack Next.js frontend and responsive dashboard architecture",
      "Python FastAPI backend integration with Swiss Ephemeris and Google Gemini LLM",
      "GCP Compute Engine deployment and production launch",
    ],
    verifiedOutcomes: [
      "Live production web application accessible at myhoroscope.space",
      "Full-stack integration verified across chart generation, Q&A console, blog, and pricing modules",
    ],
    image: "/my-horoscope.png",
    imageAlt: "My Horoscope web application interface showing Vedic birth chart analysis",
    gallery: [
      {
        image: "/horoscope-blog.png",
        title: "Astrology Reads Hub",
        description: "Editorial interface presenting Dasha, transit, and Lagna educational articles.",
      },
      {
        image: "/horoscope-pricing.png",
        title: "Subscription Tiers Interface",
        description: "Pricing layout distinguishing free chart access from extended consultation plans.",
      },
      {
        image: "/horoscope-qa.png",
        title: "Chart Q&A Console",
        description: "Interactive Q&A view grounded in the user's calculated celestial coordinates.",
      },
    ],
    liveUrl: "https://www.myhoroscope.space/",
    relatedServices: ["mvp-development", "ai-automation"],
    cardTheme: {
      bg: "bg-[#0b0f19]",
      text: "text-white",
      pillBg: "bg-white/10",
      pillText: "text-white",
      buttonBg: "bg-[#e25822]",
      buttonText: "text-white",
    },
  },
  {
    id: "aumniverse",
    title: "Aumniverse",
    shortTitle: "Aumniverse",
    classification: "Studio Product",
    status: "Active Development",
    featuredOnHome: true,
    tagline: "Minimalist cross-platform mobile reader preserving classical Indian scriptures.",
    summary:
      "A distraction-free mobile reading application built with React Native and Expo for classical texts including the Bhagavad Gita, Ramayana, and Hanuman Chalisa.",
    overview:
      "Aumniverse pairs warm, editorial mobile typography and custom high-relief bronze iconography with local scripture indexing and reading progress tracking across iOS and Android.",
    businessProblem:
      "Existing scripture reading apps are frequently cluttered with intrusive ads, inconsistent formatting, and poor offline readability.",
    engineeringSolution:
      "Engineered a cross-platform React Native + Expo TypeScript app with pre-structured local scripture bundles, bookmark persistence, custom scroll-selector overlays, and low-clutter reading views.",
    systemArchitecture:
      "Cross-platform React Native client built with Expo and TypeScript, storing structured chapter/verse data locally for instant offline retrieval and lightweight state persistence.",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "iOS & Android",
    ],
    keyFeatures: [
      "Editorial reading interface focused on serif legibility and calm contrast",
      "Local scripture library with reading progress bars and saved state",
      "Interactive scroll-selector navigation modal and custom visual artwork",
      "Offline-capable local data bundling for uninterrupted reading",
    ],
    securityConsiderations: [
      "Minimal local data footprint without invasive tracking permissions",
      "Typed data schemas validating local scripture bundle integrity",
    ],
    technicalChallenges: [
      "Optimizing high-resolution illustrations and bronze icon assets for smooth mobile scrolling",
      "Designing multi-chapter navigation that feels tactile without visual clutter",
    ],
    responsibilities: [
      "Product design direction and custom mobile UI system",
      "React Native + Expo application architecture and TypeScript implementation",
    ],
    verifiedOutcomes: [
      "Interactive mobile application screens implemented across onboarding, library, explore hub, selector scroll, and reader views",
      "Currently in active development toward release packaging",
    ],
    image: "/aumniverse-explore.jpg",
    imageAlt: "Aumniverse mobile app explore hub with scripture cards and artwork",
    gallery: [
      {
        image: "/aumniverse-landing.jpg",
        title: "Onboarding & Landing Screen",
        description: "Minimalist entry flow featuring warm cream tones and editorial typography.",
      },
      {
        image: "/aumniverse-library.jpg",
        title: "Library & Reading Progress",
        description: "Personal library view tracking active chapters and saved scripture collections.",
      },
      {
        image: "/aumniverse-scroll.jpg",
        title: "Scripture Selector Scroll Modal",
        description: "Custom scroll-inspired modal overlay for switching between texts.",
      },
      {
        image: "/aumniverse-reader.jpg",
        title: "Bhagavad Gita Reader View",
        description: "Clean, distraction-free reading layout with subtle section dividers.",
      },
    ],
    relatedServices: ["mobile-app-development"],
    cardTheme: {
      bg: "bg-[#161412]",
      text: "text-white",
      pillBg: "bg-[#ff9466]/15",
      pillText: "text-[#ff9466]",
      buttonBg: "bg-[#e25822]",
      buttonText: "text-white",
    },
  },
  {
    id: "securevote",
    title: "SecureVote",
    shortTitle: "SecureVote",
    classification: "Hackathon Prototype",
    status: "Live Prototype",
    featuredOnHome: true,
    tagline: "Cryptographically hashed ballot casting with stateless JWT auth and live admin tallying.",
    summary:
      "A hackathon-built digital voting prototype combining a streamlined voter interface with stateless JWT authentication, hashed ballot records, duplicate-vote safeguards, and an election oversight dashboard.",
    overview:
      "Built under tight hackathon time constraints, SecureVote explores how web applications can enforce one-vote-per-identity rules and real-time election auditing without exposing voter choices.",
    businessProblem:
      "Ad-hoc online polls and naive voting forms lack identity constraints, duplicate-submission prevention, and transparent audit dashboards.",
    engineeringSolution:
      "Implemented a MERN-stack voting system using stateless JWT authentication, cryptographic ballot hashing, duplicate-vote prevention constraints, and a live administrative monitoring dashboard.",
    systemArchitecture:
      "React.js single-page voter and admin client backed by Node.js/Express REST APIs and MongoDB persistence with stateless JWT verification.",
    techStack: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Stateless JWT",
      "Cryptographic Hashing",
    ],
    keyFeatures: [
      "Stateless JWT voter session verification",
      "One-vote-per-identity enforcement with hashed ballot storage",
      "Real-time Admin Dashboard for election setup and result visibility",
      "Voter FAQ and active election browser",
    ],
    securityConsiderations: [
      "Stateless JWT authentication separating session checks from stored ballot hashes",
      "Server-side duplicate-vote checks preventing repeat submissions",
    ],
    technicalChallenges: [
      "Shipping end-to-end voter flows, admin oversight, and cryptographic hashing within a 36-hour hackathon sprint",
      "Balancing responsive UX with strict duplicate-prevention validation",
    ],
    responsibilities: [
      "Full-stack MERN engineering, JWT auth design, and dashboard UI",
      "Live deployment to Vercel for hackathon demonstration",
    ],
    verifiedOutcomes: [
      "Deployed as an interactive live prototype at voting-system-app.vercel.app",
      "Demonstrates complete voter onboarding, election listing, and admin oversight flows",
    ],
    image: "/voting-hero.png",
    imageAlt: "SecureVote digital voting prototype landing interface",
    gallery: [
      {
        image: "/voting-hero.png",
        title: "Voter Onboarding Landing",
        description: "Primary landing interface introducing active elections and verification flow.",
      },
      {
        image: "/voting-elections.png",
        title: "Ongoing Elections Grid",
        description: "Card interface listing active elections and candidate details.",
      },
      {
        image: "/voting-faq.png",
        title: "Voter FAQ Accordion",
        description: "Structured guidance explaining election security and ballot procedures.",
      },
    ],
    liveUrl: "https://voting-system-app.vercel.app/",
    relatedServices: ["mvp-development", "cloud-backend"],
    cardTheme: {
      bg: "bg-[#0d111a]",
      text: "text-white",
      pillBg: "bg-white/10",
      pillText: "text-white",
      buttonBg: "bg-[#e25822]",
      buttonText: "text-white",
    },
  },
  {
    id: "khetak",
    title: "Khetak Cybersecurity Shield",
    shortTitle: "Khetak Shield",
    classification: "Hackathon Prototype",
    status: "Live Prototype",
    featuredOnHome: false,
    tagline: "Client-side browser extension for real-time content filtering and cyberthreat reporting.",
    summary:
      "A hackathon cybersecurity browser extension prototype that runs client-side TensorFlow.js filtering to blur unsafe visual content and surface one-click threat reporting workflows.",
    overview:
      "Khetak was engineered during a cybersecurity hackathon to protect users on social feeds without shipping raw browsing images to third-party servers.",
    businessProblem:
      "Server-side content scanning introduces latency and privacy exposure, while users lack fast mechanisms to blur unwanted media and report phishing or harassment.",
    engineeringSolution:
      "Built a Chrome WebExtensions plugin executing TensorFlow.js inference locally in the browser alongside Python backend threat lookup endpoints.",
    systemArchitecture:
      "Chrome WebExtensions content script inspects DOM media locally using TensorFlow.js and applies protective blur filters in-browser, paired with a lightweight Python reporting service.",
    techStack: [
      "Chrome WebExtensions API",
      "TensorFlow.js",
      "Python",
      "Client-Side ML",
    ],
    keyFeatures: [
      "Local client-side visual content detection without external image uploads",
      "Automatic CSS blur masking for flagged media elements",
      "One-click reporting workflow linked to cybersecurity reporting portals",
    ],
    securityConsiderations: [
      "On-device TensorFlow.js processing preserves user browsing privacy",
      "Scoped extension permissions limited to active content filtering",
    ],
    technicalChallenges: [
      "Keeping client-side inference lightweight enough to avoid blocking page scrolling",
      "Handling dynamically loaded social feed DOM mutations cleanly",
    ],
    responsibilities: [
      "Extension architecture, DOM observer integration, and web portal deployment",
    ],
    verifiedOutcomes: [
      "Live companion web portal deployed at khetak.vercel.app",
      "Demonstrated real-time client-side filtering and reporting workflow in hackathon judging",
    ],
    image: "/khetak.png",
    imageAlt: "Khetak Cybersecurity Shield interface",
    liveUrl: "https://khetak.vercel.app/",
    relatedServices: ["ai-automation"],
    cardTheme: {
      bg: "bg-[#111111]",
      text: "text-white",
      pillBg: "bg-white/10",
      pillText: "text-white",
      buttonBg: "bg-[#e25822]",
      buttonText: "text-white",
    },
  },
  {
    id: "smartwatts",
    title: "SmartWatts Energy Estimator",
    shortTitle: "SmartWatts",
    classification: "Engineering Prototype",
    status: "Prototype / Reference Architecture",
    featuredOnHome: false,
    tagline: "Software-defined container power estimation using performance counters and Prometheus.",
    summary:
      "An infrastructure telemetry project estimating per-container CPU and DRAM energy draw in Docker and Kubernetes environments using hardware performance counters and PowerAPI.",
    overview:
      "SmartWatts explores software-defined power monitoring for containerized workloads where physical power meters only report whole-host consumption.",
    businessProblem:
      "Cloud and container teams cannot attribute host power draw down to individual microservices without instrumentation.",
    engineeringSolution:
      "Integrated Python PowerAPI telemetry collectors reading processor performance counters and exporting per-container estimates to Prometheus.",
    systemArchitecture:
      "Node-level telemetry collectors inspect hardware performance counters for running Docker/Kubernetes containers and publish structured time-series metrics to Prometheus.",
    techStack: [
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Python",
      "PowerAPI",
    ],
    keyFeatures: [
      "Per-container power estimation without external physical wattmeters",
      "Prometheus metric exposition for container energy monitoring",
      "Container-aware telemetry tagging for Docker and Kubernetes workloads",
    ],
    securityConsiderations: [
      "Read-only hardware counter telemetry separated from application runtime containers",
    ],
    technicalChallenges: [
      "Correlating shared host CPU and memory counters back to individual cgroup/container boundaries",
    ],
    responsibilities: [
      "Telemetry pipeline integration, container setup, and Prometheus metric export",
    ],
    verifiedOutcomes: [
      "Functional software-defined telemetry prototype integrating PowerAPI with Prometheus",
    ],
    image: "/smartwatts.png",
    imageAlt: "SmartWatts container energy telemetry interface",
    relatedServices: ["cloud-backend"],
    cardTheme: {
      bg: "bg-[#111111]",
      text: "text-white",
      pillBg: "bg-white/10",
      pillText: "text-white",
      buttonBg: "bg-[#e25822]",
      buttonText: "text-white",
    },
  },
];

export function getCaseStudyById(id: string): CaseStudyProject | undefined {
  return caseStudies.find((project) => project.id === id);
}
