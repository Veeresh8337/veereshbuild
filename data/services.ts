export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface StudioService {
  slug: string;
  inquiryValue: "mvp-sprint" | "custom-software" | "ai-automation" | "mobile-app" | "cloud-backend";
  title: string;
  shortTitle: string;
  tagline: string;
  valueProposition: string;
  metaTitle: string;
  metaDescription: string;
  deliveryModel: string;
  timeline: string;
  timelineNote: string;
  targetAudience: string[];
  problemsSolved: string[];
  deliverables: string[];
  processSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  relatedProjectIds: string[];
  faqs: ServiceFAQ[];
  highlight?: boolean;
  ctaLabel: string;
}

export const studioServices: StudioService[] = [
  {
    slug: "mvp-development",
    inquiryValue: "mvp-sprint",
    title: "MVP & SaaS Product Development",
    shortTitle: "MVP Development",
    tagline: "Ship a focused, production-grade v1 with clean architecture and real user workflows.",
    valueProposition:
      "We help founders turn validated product concepts into live SaaS web applications with authentication, database modeling, payment integrations, and cloud deployment.",
    metaTitle: "MVP & SaaS Development Services",
    metaDescription:
      "Fixed-scope MVP sprints (~21 days subject to approved scope) and SaaS product engineering using Next.js, TypeScript, and PostgreSQL by VeereshBuild.",
    deliveryModel: "Fixed-Scope MVP Sprint",
    timeline: "Approx. 21 Days (Scope-Dependent)",
    timelineNote:
      "Fixed-scope MVP sprints run approximately 21 days subject to approved scope and timely feedback; broader multi-module SaaS builds follow milestone-based scheduling.",
    targetAudience: [
      "Early-stage startup founders validating a SaaS or B2B product",
      "Technical and non-technical builders preparing for pilot customers or investor demos",
      "Teams replacing fragile no-code prototypes with maintainable code",
    ],
    problemsSolved: [
      "Slow agency timelines that burn runway before product validation",
      "Prototype codebases that cannot handle real user accounts, billing, or security",
      "Unclear scoping that leads to endless change requests and missed launches",
    ],
    deliverables: [
      "Scoped product architecture and relational database schema",
      "Responsive Next.js / React frontend and typed API layer",
      "Authentication, role-based access control, and payment gateway setup",
      "Production cloud deployment, CI/CD pipeline, and full source-code ownership",
    ],
    processSteps: [
      {
        step: "01",
        title: "Scope Lock & Architecture",
        detail: "Define core user journeys, lock the v1 boundary, and design the database schema.",
      },
      {
        step: "02",
        title: "Core UI & Data Flows",
        detail: "Build responsive interfaces, auth flows, and primary application workflows.",
      },
      {
        step: "03",
        title: "Integrations & QA",
        detail: "Connect payments, email notifications, validation, and automated checks.",
      },
      {
        step: "04",
        title: "Launch & Handover",
        detail: "Deploy to production with monitoring, environment docs, and clean repository transfer.",
      },
    ],
    relatedProjectIds: ["my-horoscope", "securevote"],
    faqs: [
      {
        question: "What fits inside an approximate 21-day MVP sprint?",
        answer:
          "A focused v1 product with one core user workflow, authentication, database persistence, responsive UI, and essential third-party integrations such as payments or transactional email—subject to the scope agreed during discovery.",
      },
      {
        question: "What happens if our product needs multi-tenant ERP or complex workflows?",
        answer:
          "Larger multi-role or enterprise platforms are scoped into milestone-based phases under our Custom Software or Enterprise engagement models rather than compressed into 21 days.",
      },
      {
        question: "Do we own the source code and infrastructure?",
        answer:
          "Yes. All repositories, cloud configurations, and deployment pipelines are delivered directly to your organization with zero proprietary lock-in.",
      },
    ],
    highlight: false,
    ctaLabel: "Request MVP Discovery Call",
  },
  {
    slug: "custom-software",
    inquiryValue: "custom-software",
    title: "Custom Business Software & ERP Systems",
    shortTitle: "Custom Software",
    tagline: "Replace manual spreadsheets and fragmented tools with resilient internal operations software.",
    valueProposition:
      "We engineer custom client portals, multi-tenant operations dashboards, billing systems, and ERP platforms tailored to how your business actually operates.",
    metaTitle: "Custom Business Software & ERP Engineering",
    metaDescription:
      "Custom client portals, multi-tenant ERP, POS systems, and internal business software engineered in Bengaluru by VeereshBuild.",
    deliveryModel: "Discovery-Scoped or Milestone Delivery",
    timeline: "Determined During Discovery",
    timelineNote:
      "Custom business software timelines are determined during technical discovery based on workflow count, data migration, and integration requirements; enterprise builds follow milestone-based delivery.",
    targetAudience: [
      "Growing SMEs outgrowing spreadsheets, WhatsApp coordination, and manual invoicing",
      "Multi-branch retail, pharmacy, healthcare, and service operations needing unified software",
      "Agencies and consultancies requiring branded client portals",
    ],
    problemsSolved: [
      "Operational bottlenecks across disconnected spreadsheets and chat threads",
      "Lack of audit trails, role permissions, GST compliance, or branch-level visibility",
      "Off-the-shelf SaaS tools that force compromises on core business rules",
    ],
    deliverables: [
      "Workflow discovery blueprint and system architecture documentation",
      "Role-based web portals, operations dashboards, and reporting views",
      "Audit logging, multi-tenant data isolation, and automated test coverage",
      "Deployment runbooks, backup strategy, and staff onboarding walkthroughs",
    ],
    processSteps: [
      {
        step: "01",
        title: "Operational Discovery",
        detail: "Map real team workflows, compliance rules, and edge cases before coding.",
      },
      {
        step: "02",
        title: "Domain & Security Modeling",
        detail: "Design multi-tenant schemas, RBAC permissions, and offline or sync requirements.",
      },
      {
        step: "03",
        title: "Iterative Milestone Builds",
        detail: "Deliver testable modules in scheduled sprints for stakeholder sign-off.",
      },
      {
        step: "04",
        title: "QA & Controlled Rollout",
        detail: "Verify data integrity, performance, and observability prior to live cutover.",
      },
    ],
    relatedProjectIds: ["pharmacy-erp-pos", "securevote"],
    faqs: [
      {
        question: "How is timeline estimated for custom software?",
        answer:
          "During discovery we break your workflows into modules, data migrations, and external integrations, then commit to a realistic milestone schedule.",
      },
      {
        question: "Can you build offline-first or multi-tenant systems?",
        answer:
          "Yes. Our flagship Multi-Tenant Pharmacy ERP & POS architecture includes offline-first POS billing, synchronization pipelines, GST invoicing, and strict tenant isolation.",
      },
      {
        question: "Do you support incremental rollouts alongside existing tools?",
        answer:
          "Yes. We structure migrations and API bridges so teams can transition module by module without halting daily operations.",
      },
    ],
    highlight: true,
    ctaLabel: "Request Custom Software Call",
  },
  {
    slug: "ai-automation",
    inquiryValue: "ai-automation",
    title: "AI Workflow Automation & Agents",
    shortTitle: "AI Automation",
    tagline: "Practical LLM integrations, RAG pipelines, and workflow automations built with guardrails.",
    valueProposition:
      "We integrate structured AI capabilities—document parsing, context-aware assistants, and automated triage—into your existing products and internal systems.",
    metaTitle: "AI Workflow Automation & Agent Engineering",
    metaDescription:
      "Production-grade AI integrations, RAG systems, structured tool calling, and workflow automation built by VeereshBuild.",
    deliveryModel: "Integration-Scoped Delivery",
    timeline: "Based on Integration Complexity",
    timelineNote:
      "AI automation timelines depend on data cleanliness, third-party APIs, evaluation criteria, and human-in-the-loop approval workflows.",
    targetAudience: [
      "Product teams adding reliable LLM features to existing web or mobile apps",
      "Operations teams automating document extraction, support triage, or reporting",
      "Businesses needing strict schema validation and deterministic guardrails around AI",
    ],
    problemsSolved: [
      "Unreliable LLM demos that hallucinate or break JSON contracts in production",
      "Manual PDF, bill, and inquiry processing consuming skilled staff hours",
      "Uncontrolled token costs and missing observability across AI calls",
    ],
    deliverables: [
      "Schema-validated AI pipelines with fallback and error-handling logic",
      "Retrieval-Augmented Generation (RAG) or domain-grounded prompt architecture",
      "Human-in-the-loop review checkpoints for sensitive actions",
      "Latency, token-usage, and failure logging instrumentation",
    ],
    processSteps: [
      {
        step: "01",
        title: "Use-Case Audit",
        detail: "Identify where AI adds measurable leverage versus deterministic automation.",
      },
      {
        step: "02",
        title: "Data & Guardrail Design",
        detail: "Define output schemas, retrieval sources, and approval gates.",
      },
      {
        step: "03",
        title: "Pipeline Engineering",
        detail: "Integrate LLM APIs, queueing, validation, and fallback handling.",
      },
      {
        step: "04",
        title: "Evaluation & Monitoring",
        detail: "Test edge cases, track latency and cost, and deploy safely.",
      },
    ],
    relatedProjectIds: ["my-horoscope", "khetak"],
    faqs: [
      {
        question: "Which LLM providers do you work with?",
        answer:
          "We select the right model for latency, accuracy, and data privacy needs—including Google Gemini, OpenAI, and local client-side TensorFlow.js models where privacy or speed requires it.",
      },
      {
        question: "How do you prevent hallucinations in domain-specific apps?",
        answer:
          "We ground responses in deterministic computation or verified knowledge bases (for example, computing astronomical coordinates via Swiss Ephemeris before generating text with Gemini) and enforce strict schema validation.",
      },
      {
        question: "How long does an AI automation engagement take?",
        answer:
          "Timeline depends on integration complexity—from focused single-workflow integrations to multi-system automation pipelines scoped during discovery.",
      },
    ],
    highlight: false,
    ctaLabel: "Discuss AI Automation",
  },
  {
    slug: "mobile-app-development",
    inquiryValue: "mobile-app",
    title: "Mobile App Development (iOS & Android)",
    shortTitle: "Mobile App Development",
    tagline: "Cross-platform React Native and Flutter applications engineered for smooth UX and offline resilience.",
    valueProposition:
      "We build cross-platform mobile applications with shared codebases, native performance, offline caching, and clean backend synchronization.",
    metaTitle: "Cross-Platform Mobile App Development",
    metaDescription:
      "React Native, Expo, and Flutter mobile app development for iOS and Android startups and businesses by VeereshBuild.",
    deliveryModel: "Discovery-Scoped or Milestone Delivery",
    timeline: "Scope-Dependent (Determined in Discovery)",
    timelineNote:
      "Mobile app timelines depend on screen complexity, offline synchronization, device hardware APIs, and app-store review milestones.",
    targetAudience: [
      "Consumer and content startups launching iOS and Android apps together",
      "Field-operations and B2B teams needing reliable mobile workflows",
      "Founders requiring tight design fidelity and fluid interactions",
    ],
    problemsSolved: [
      "Maintaining two separate native codebases with double the engineering cost",
      "Janky scrolling, slow startup, or broken offline states on real devices",
      "App Store and Play Store submission surprises late in the release cycle",
    ],
    deliverables: [
      "Cross-platform React Native (Expo) or Flutter application codebase",
      "Design-system components, navigation flows, and offline state caching",
      "Backend API integration, push notifications, and auth persistence",
      "Release build configuration for Apple App Store and Google Play Store",
    ],
    processSteps: [
      {
        step: "01",
        title: "UX Flow & Device Spec",
        detail: "Finalize screen states, offline behavior, and platform requirements.",
      },
      {
        step: "02",
        title: "UI System & Navigation",
        detail: "Build accessible, responsive screens and fluid motion patterns.",
      },
      {
        step: "03",
        title: "API & Offline Sync",
        detail: "Wire authentication, local persistence, and background sync.",
      },
      {
        step: "04",
        title: "Device QA & Store Builds",
        detail: "Test across screen sizes and prepare release artifacts.",
      },
    ],
    relatedProjectIds: ["aumniverse"],
    faqs: [
      {
        question: "Do you build with React Native or Flutter?",
        answer:
          "We build primarily with React Native (Expo + TypeScript) and Flutter, choosing the stack that best aligns with your team and web ecosystem.",
      },
      {
        question: "Can the mobile app share logic with our web platform?",
        answer:
          "Yes. When paired with a TypeScript/Next.js stack, shared API contracts, validation schemas, and domain types reduce duplication significantly.",
      },
    ],
    highlight: false,
    ctaLabel: "Request Mobile App Call",
  },
  {
    slug: "cloud-backend",
    inquiryValue: "cloud-backend",
    title: "Cloud Infrastructure, APIs & Backend Engineering",
    shortTitle: "Cloud & Backend",
    tagline: "High-integrity APIs, event-driven pipelines, containerized infrastructure, and observability.",
    valueProposition:
      "We architect secure backend services, multi-tenant PostgreSQL databases, Kafka/Redis pipelines, and Docker/Kubernetes deployments built for production reliability.",
    metaTitle: "Cloud Infrastructure & Backend Engineering",
    metaDescription:
      "Scalable backend APIs, PostgreSQL, Redis, Kafka, Docker, Kubernetes, and observability architecture by VeereshBuild.",
    deliveryModel: "Milestone or Architecture Sprint",
    timeline: "Scope & Architecture Dependent",
    timelineNote:
      "Backend and infrastructure timelines are determined during technical discovery based on throughput, compliance, and migration scope.",
    targetAudience: [
      "Engineering teams needing multi-tenant database or event-driven architecture",
      "Growing products experiencing API bottlenecks, security gaps, or deployment fragility",
      "Startups migrating from prototype backends to containerized cloud infrastructure",
    ],
    problemsSolved: [
      "Single points of failure, slow queries, and unindexed relational bottlenecks",
      "Missing authentication controls, RBAC gaps, or unvalidated webhook endpoints",
      "Zero visibility into production errors, queue lag, or container health",
    ],
    deliverables: [
      "Typed REST or event-driven APIs (Node.js, Python FastAPI)",
      "PostgreSQL schema design, Redis caching, and Kafka message pipelines",
      "JWT, RBAC, and TOTP security implementations with automated tests",
      "Docker, Kubernetes manifests, CI/CD, and observability instrumentation",
    ],
    processSteps: [
      {
        step: "01",
        title: "Architecture & Threat Audit",
        detail: "Assess bottlenecks, data isolation rules, and failure modes.",
      },
      {
        step: "02",
        title: "Data & Security Layer",
        detail: "Implement schemas, indexes, auth, RBAC, and input validation.",
      },
      {
        step: "03",
        title: "Services & Pipelines",
        detail: "Build resilient APIs, background workers, and caching layers.",
      },
      {
        step: "04",
        title: "Containerization & Telemetry",
        detail: "Package with Docker/Kubernetes and configure structured logging & metrics.",
      },
    ],
    relatedProjectIds: ["pharmacy-erp-pos", "smartwatts"],
    faqs: [
      {
        question: "Can you audit and harden an existing backend?",
        answer:
          "Yes. We review schema indexing, authentication/RBAC boundaries, rate limiting, and deployment pipelines before implementing targeted fixes.",
      },
      {
        question: "Do you set up observability and automated tests?",
        answer:
          "Yes. Production backend engagements include automated test suites, structured logging, health checks, and telemetry hooks.",
      },
    ],
    highlight: false,
    ctaLabel: "Request Architecture Call",
  },
];

export function getServiceBySlug(slug: string): StudioService | undefined {
  return studioServices.find((service) => service.slug === slug);
}
