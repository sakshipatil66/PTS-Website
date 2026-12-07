export type TechCategory =
  | "Programming Languages"
  | "Frontend"
  | "Backend & APIs"
  | "Databases & Storage"
  | "Cloud & DevOps"
  | "AI & Automation"
  | "Cybersecurity & QA";

export interface TechStackItem {
  name: string;
  symbol: string;
  category: TechCategory;
  purpose: string;
  usedFor: string[];
}

export const TECH_STACK_ITEMS: TechStackItem[] = [
  {
    name: "TypeScript",
    symbol: "TS",
    category: "Programming Languages",
    purpose:
      "Provides end-to-end static type safety across client portals, enterprise dashboards, and Express API contracts.",
    usedFor: ["PTS CRM & ERP", "Client Portals", "Admin APIs"],
  },
  {
    name: "JavaScript (ES2024)",
    symbol: "JS",
    category: "Programming Languages",
    purpose:
      "Powers interactive browser workflows, edge utilities, and rapid cross-stack scripting.",
    usedFor: ["Interactive UI", "Analytics Tagging", "Build Tooling"],
  },
  {
    name: "Python",
    symbol: "PY",
    category: "Programming Languages",
    purpose:
      "Drives data processing scripts, security audit helpers, and automated reporting pipelines.",
    usedFor: ["Data Pipelines", "Security Tooling", "Automation"],
  },
  {
    name: "React 18",
    symbol: "RX",
    category: "Frontend",
    purpose:
      "Delivers modular, accessible single-page applications and interactive B2B workspaces with predictable state updates.",
    usedFor: ["PTS CRM UI", "Customer Storefronts", "Admin Console"],
  },
  {
    name: "Next.js",
    symbol: "NX",
    category: "Frontend",
    purpose:
      "Enables fast server-rendered storefronts and SEO-optimized marketing properties where crawlability is critical.",
    usedFor: ["Zarinova Platform", "SEO Portals", "Brand Flagships"],
  },
  {
    name: "Tailwind CSS",
    symbol: "TW",
    category: "Frontend",
    purpose:
      "Enforces consistent spacing tokens, responsive grids, and editorial typography without CSS bloat.",
    usedFor: ["Design Systems", "Mobile-First UI", "Rapid Prototyping"],
  },
  {
    name: "Three.js & Framer Motion",
    symbol: "3D",
    category: "Frontend",
    purpose:
      "Creates GPU-accelerated architectural visualizations and reduced-motion-aware UI transitions.",
    usedFor: ["Architecture Stage", "Interactive Showcases", "Micro-Interactions"],
  },
  {
    name: "Node.js & Express",
    symbol: "ND",
    category: "Backend & APIs",
    purpose:
      "Handles high-concurrency REST APIs, lead capture workflows, session cookies, and transactional integrations.",
    usedFor: ["Portal Backend", "Lead Ingestion", "Webhook Bridges"],
  },
  {
    name: "Zod Schema Validation",
    symbol: "ZD",
    category: "Backend & APIs",
    purpose:
      "Validates inbound payloads and environment contracts cleanly before touching persistence layers.",
    usedFor: ["Form Validation", "API Contracts", "Booking Endpoints"],
  },
  {
    name: "PostgreSQL",
    symbol: "PG",
    category: "Databases & Storage",
    purpose:
      "Stores relational business records including GST invoices, inventory ledgers, and multi-stage CRM pipelines.",
    usedFor: ["ERP Ledgers", "Billing & BIS", "Booking Systems"],
  },
  {
    name: "Firebase Realtime & Storage",
    symbol: "FB",
    category: "Databases & Storage",
    purpose:
      "Supports real-time inquiry synchronization, resume uploads, and client discussion comments where configured.",
    usedFor: ["Lead Sync", "Career Uploads", "Blog Comments"],
  },
  {
    name: "AWS & Cloud Infrastructure",
    symbol: "AWS",
    category: "Cloud & DevOps",
    purpose:
      "Hosts production workloads with TLS termination, automated backups, and regional availability.",
    usedFor: ["Production Hosting", "Object Storage", "SSL & CDN"],
  },
  {
    name: "CI/CD & Container Ops",
    symbol: "CI",
    category: "Cloud & DevOps",
    purpose:
      "Automates linting, typechecking, build verification, and zero-downtime deployment rollouts.",
    usedFor: ["Release Pipelines", "Staging QA", "Uptime Monitoring"],
  },
  {
    name: "Gemini API (@google/genai)",
    symbol: "AI",
    category: "AI & Automation",
    purpose:
      "Powers server-side solution guidance and structured inbound lead triage without exposing credentials client-side.",
    usedFor: ["Solution Navigator", "Lead Triage", "Workflow Assistants"],
  },
  {
    name: "Automated Lead & CRM Flows",
    symbol: "WF",
    category: "AI & Automation",
    purpose:
      "Connects web forms, WhatsApp enquiries, and appointment slots directly into structured sales queues.",
    usedFor: ["Lead Routing", "SLA Alerts", "Client Onboarding"],
  },
  {
    name: "OWASP ZAP & Security QA",
    symbol: "SEC",
    category: "Cybersecurity & QA",
    purpose:
      "Audits web platforms and internal APIs for XSS, CSRF, header hardening, and role-based access enforcement.",
    usedFor: ["PTS CRM Audit", "BIS Hardening", "E-Commerce QA"],
  },
  {
    name: "Scrypt & Signed Sessions",
    symbol: "AUTH",
    category: "Cybersecurity & QA",
    purpose:
      "Protects client and admin portals with salted scrypt password hashing, HMAC session tokens, and audit logs.",
    usedFor: ["Client Portal", "Admin Console", "Access Control"],
  },
];

export interface SiteSearchItem {
  title: string;
  description: string;
  category: string;
  to: string;
  keywords: string[];
}

export const SITE_SEARCH_INDEX: SiteSearchItem[] = [
  {
    title: "PTS CRM Suite",
    description:
      "Lead pipeline management, SLA follow-ups, and unified customer timelines built for sales teams.",
    category: "Software Product",
    to: "/products/crm",
    keywords: ["crm", "leads", "sales", "pipeline", "follow-up", "software"],
  },
  {
    title: "PTS Enterprise ERP",
    description:
      "Connected inventory, warehouse, procurement, HR attendance, payroll, and accounting modules.",
    category: "Software Product",
    to: "/products/erp",
    keywords: ["erp", "inventory", "warehouse", "procurement", "hr", "payroll"],
  },
  {
    title: "Billing & Invoice System (BIS)",
    description:
      "GST-ready automated invoicing, recurring billing schedules, payment links, and tax summaries.",
    category: "Software Product",
    to: "/products/billing",
    keywords: ["billing", "gst", "invoice", "bis", "pos", "tax", "payments"],
  },
  {
    title: "PTS LMS Platform",
    description:
      "Learning management system with structured courses, quizzes, and verified learner certifications.",
    category: "Software Product",
    to: "/products/lms",
    keywords: ["lms", "learning", "education", "courses", "training", "school"],
  },
  {
    title: "Website & App Development",
    description:
      "Custom React, Next.js, and e-commerce storefronts engineered for speed, SEO, and conversion.",
    category: "Business Service",
    to: "/business/website-development",
    keywords: ["website", "web", "ecommerce", "react", "nextjs", "storefront"],
  },
  {
    title: "Custom Software Development",
    description:
      "Bespoke web applications, portals, APIs, and internal automation built around your workflows.",
    category: "Business Service",
    to: "/business/software-development",
    keywords: ["software", "custom", "app", "portal", "api", "automation"],
  },
  {
    title: "Company Registration & Setup",
    description:
      "Private Limited, LLP, and Proprietorship incorporation, compliance documentation, and startup advisory.",
    category: "Business Service",
    to: "/business/company-registration",
    keywords: ["company", "registration", "pvt ltd", "llp", "proprietorship", "incorporation"],
  },
  {
    title: "Corporate Branding & Design",
    description:
      "Logo systems, brand guidelines, visiting cards, letterheads, and executive company profiles.",
    category: "Business Service",
    to: "/business/branding",
    keywords: ["branding", "logo", "design", "ui", "ux", "identity", "profile"],
  },
  {
    title: "Digital Marketing & SEO",
    description:
      "Search engine optimization, Google Ads, Meta Ads, and transparent lead attribution.",
    category: "Business Service",
    to: "/business/digital-marketing",
    keywords: ["marketing", "seo", "google ads", "meta ads", "leads", "growth"],
  },
  {
    title: "Hiring & Recruitment Support",
    description:
      "Structured candidate sourcing, screening workflows, and workforce staffing for growing teams.",
    category: "Business Service",
    to: "/business/support-hiring",
    keywords: ["hiring", "recruitment", "hr", "staffing", "talent", "jobs"],
  },
  {
    title: "Real Estate & Loan Support",
    description:
      "Commercial workspace leasing, property advisory, and business loan consultation in Pune.",
    category: "Business Service",
    to: "/business/real-estate",
    keywords: ["real estate", "property", "office", "loan", "finance", "leasing"],
  },
  {
    title: "Cloud, DevOps & Cybersecurity",
    description:
      "Cloud infrastructure, CI/CD release automation, and OWASP security & QA verification audits.",
    category: "IT Infrastructure",
    to: "/it/cybersecurity",
    keywords: ["cloud", "devops", "aws", "security", "cybersecurity", "owasp", "qa"],
  },
  {
    title: "Client Case Studies",
    description:
      "Detailed delivery dossiers for Jewelskart India, Zarinova, Shubh Interiors, Delight Properties, and more.",
    category: "Portfolio",
    to: "/case-studies",
    keywords: ["case study", "jewelskart", "zarinova", "shubh", "delight", "portfolio"],
  },
  {
    title: "Projects & Deployments",
    description:
      "Browse web launches, client platforms, and enterprise security QA audits shipped by PTS.",
    category: "Portfolio",
    to: "/projects",
    keywords: ["projects", "work", "clients", "deployments", "live sites"],
  },
  {
    title: "Growth Results & Attribution",
    description:
      "Inspect campaign velocity, multi-channel lead sources, and sector acquisition stories.",
    category: "Growth",
    to: "/growth-results",
    keywords: ["growth", "results", "roi", "campaigns", "analytics", "vistabella"],
  },
  {
    title: "Book a Consultation",
    description:
      "Schedule an IST consultation slot with the PTS engineering and business advisory team in Pune.",
    category: "Consultation",
    to: "/appointment",
    keywords: ["appointment", "book", "schedule", "call", "meeting", "pune"],
  },
  {
    title: "Partners & Collaborations",
    description:
      "Technology integration, agency co-delivery, startup advisory, and referral partnerships with PTS.",
    category: "Partnerships",
    to: "/partners",
    keywords: ["partners", "partnership", "collaboration", "referral", "agency", "alliance"],
  },
  {
    title: "Trusted Clients & Brand Wall",
    description:
      "25+ client organizations partnered with PTS across real estate, jewellery, retail, healthcare, and education.",
    category: "Clients",
    to: "/trusted-business-partners",
    keywords: ["trusted clients", "brands", "jewelskart", "zarinova", "client wall"],
  },
  {
    title: "Startup Digital Marketing",
    description:
      "SEO, PPC advertising, content strategy, and funnel attribution structured for scaling startups.",
    category: "Startup Launchpad",
    to: "/products/startup/digital-marketing",
    keywords: ["startup", "digital marketing", "ppc", "seo", "growth", "campaign"],
  },
  {
    title: "Contact & Project Estimator",
    description:
      "Send an inquiry, estimate project scope, or reach our Boulevard Towers, Camp, Pune office.",
    category: "Contact",
    to: "/contact",
    keywords: ["contact", "estimator", "quote", "price", "whatsapp", "email"],
  },
];
