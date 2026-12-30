export interface DeliveryModel {
  id: string;
  title: string;
  timeline: string;
  summary: string;
  bestFor: string;
  serviceSlug: string;
}

export interface ProcessStage {
  stage: string;
  title: string;
  description: string;
  focusAreas: string[];
  deliverables: string[];
}

export const deliveryModels: DeliveryModel[] = [
  {
    id: "fixed-mvp-sprint",
    title: "Fixed-Scope MVP Sprint",
    timeline: "Approx. 21 Days (Scope-Dependent)",
    summary:
      "Focused v1 web or SaaS launch with locked scope, core user workflow, authentication, database, and deployment—subject to approved scope.",
    bestFor: "Startups validating a new product or onboarding pilot users",
    serviceSlug: "mvp-development",
  },
  {
    id: "custom-business-software",
    title: "Custom Business Software",
    timeline: "Determined During Discovery",
    summary:
      "Tailored internal portals, operations dashboards, and workflow software scoped around your exact business rules and integrations.",
    bestFor: "Growing businesses replacing spreadsheets and manual tools",
    serviceSlug: "custom-software",
  },
  {
    id: "ai-automation",
    title: "AI Workflow Automation",
    timeline: "Based on Integration Complexity",
    summary:
      "Domain-grounded LLM pipelines, document parsing, and agentic automations built with schema validation and human review checkpoints.",
    bestFor: "Product and operations teams automating high-volume workflows",
    serviceSlug: "ai-automation",
  },
  {
    id: "enterprise-software",
    title: "Enterprise & Multi-Tenant Systems",
    timeline: "Milestone-Based Delivery",
    summary:
      "Multi-tenant ERP, POS, distributed event pipelines, and containerized cloud systems delivered in verified architectural milestones.",
    bestFor: "Multi-branch operations and complex regulated platforms",
    serviceSlug: "cloud-backend",
  },
];

export const developmentProcessStages: ProcessStage[] = [
  {
    stage: "Stage 01",
    title: "Discovery, Scoping & System Architecture",
    description:
      "We align on business objectives, lock the delivery model and scope boundary, design relational data models, and establish security and integration boundaries before writing production code.",
    focusAreas: [
      "Requirements Scoping",
      "ERD & Multi-Tenant Modeling",
      "API & Event Contracts",
      "Delivery Milestone Plan",
    ],
    deliverables: [
      "Approved Technical Scope",
      "Database & System Architecture Spec",
    ],
  },
  {
    stage: "Stage 02",
    title: "Interface Design System & User Flows",
    description:
      "Translating complex workflows into clean, accessible, mobile-responsive interfaces with consistent typography, clear hierarchy, and friction-free navigation.",
    focusAreas: [
      "Responsive Design Tokens",
      "WCAG AA Accessibility",
      "Component Architecture",
      "Interactive Prototypes",
    ],
    deliverables: [
      "Accessible UI Component System",
      "Responsive Page & Dashboard Layouts",
    ],
  },
  {
    stage: "Stage 03",
    title: "Full-Stack Product & Mobile Engineering",
    description:
      "Building modular frontend applications (Next.js / React / React Native) and resilient backend services (Node.js / Python FastAPI) with strict TypeScript types and clean separation of concerns.",
    focusAreas: [
      "Next.js App Router",
      "React Native & Expo",
      "Node.js & Python FastAPI",
      "PostgreSQL, Redis & Kafka",
    ],
    deliverables: [
      "Production Application Modules",
      "Typed API & Persistence Layer",
    ],
  },
  {
    stage: "Stage 04",
    title: "Security Hardening, AI Guardrails & Automated QA",
    description:
      "Implementing authentication, RBAC, input validation, rate limiting, schema-checked AI pipelines, and automated tests to ensure predictable behavior under load.",
    focusAreas: [
      "JWT, RBAC & TOTP",
      "Schema Validation",
      "Automated Test Suites",
      "LLM Guardrails & Fallbacks",
    ],
    deliverables: [
      "Security & Validation Audit",
      "Verified QA Test Pass",
    ],
  },
  {
    stage: "Stage 05",
    title: "Production Deployment, Observability & Handover",
    description:
      "Deploying to cloud infrastructure with CI/CD, structured logging, metrics, and clean repository documentation so your team owns the system completely.",
    focusAreas: [
      "Docker & Kubernetes",
      "Vercel / Cloud Infrastructure",
      "Structured Logging & Telemetry",
      "Source Code Handover",
    ],
    deliverables: [
      "Production Deployment",
      "Runbooks & Full Code Ownership",
    ],
  },
];
