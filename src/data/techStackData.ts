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
    name: "TypeScript & ES2022",
    symbol: "TS",
    category: "Programming Languages",
    purpose:
      "Strict static typing across UI components, shared domain models, and API contracts to eliminate silent runtime mismatches.",
    usedFor: ["Full-Stack Apps", "API Contracts", "Enterprise Systems"],
  },
  {
    name: "Python",
    symbol: "PY",
    category: "Programming Languages",
    purpose:
      "Clean scripting, backend automation services, security diagnostics, and structured data analysis workflows.",
    usedFor: ["Automation", "Analytics", "Backend Scripts"],
  },
  {
    name: "SQL & Schema Modeling",
    symbol: "SQ",
    category: "Programming Languages",
    purpose:
      "Declarative relational querying, transactional ledger integrity, and indexed multi-tenant reporting views.",
    usedFor: ["ERP Ledgers", "Billing Reports", "CRM Pipelines"],
  },
  {
    name: "React 18",
    symbol: "RX",
    category: "Frontend",
    purpose:
      "Component-driven user interfaces powering responsive web platforms, interactive dashboards, and enterprise portals.",
    usedFor: ["Web Platforms", "Client Portal", "CRM / ERP UI"],
  },
  {
    name: "Next.js",
    symbol: "NX",
    category: "Frontend",
    purpose:
      "SEO-friendly web architecture, fast asset optimization, and structured routing for high-visibility brand flagships.",
    usedFor: ["Marketing Sites", "Event Portals", "SEO Platforms"],
  },
  {
    name: "Tailwind CSS & Motion",
    symbol: "TW",
    category: "Frontend",
    purpose:
      "Design-token styling and accessible motion primitives delivering crisp editorial layouts across mobile and desktop.",
    usedFor: ["Design Systems", "Responsive UI", "Micro-Interactions"],
  },
  {
    name: "Node.js & Express",
    symbol: "ND",
    category: "Backend & APIs",
    purpose:
      "High-throughput REST APIs handling lead pipelines, authentication sessions, GST billing logic, and AI workflows.",
    usedFor: ["REST APIs", "Portal Backends", "Webhooks"],
  },
  {
    name: "Zod Schema Validation",
    symbol: "ZD",
    category: "Backend & APIs",
    purpose:
      "Strict runtime payload parsing and sanitization at every API boundary before business logic executes.",
    usedFor: ["Form Validation", "Admin APIs", "Input Sanitization"],
  },
  {
    name: "Python FastAPI",
    symbol: "PY",
    category: "Backend & APIs",
    purpose:
      "Data processing services, analytics pipelines, and intelligent automation backends where rapid numerical tooling shines.",
    usedFor: ["Analytics", "Automation", "Data Pipelines"],
  },
  {
    name: "PostgreSQL",
    symbol: "PG",
    category: "Databases & Storage",
    purpose:
      "Relational ACID storage for ERP ledgers, structured user roles, booking records, and transactional billing data.",
    usedFor: ["Enterprise ERP", "Billing Ledgers", "Booking Engines"],
  },
  {
    name: "Firebase & Firestore",
    symbol: "FB",
    category: "Databases & Storage",
    purpose:
      "Real-time cloud synchronization and managed storage for rapid MVPs, interactive widgets, and live notifications.",
    usedFor: ["Realtime Apps", "Comment Streams", "MVP Launches"],
  },
  {
    name: "AWS & Cloud Infrastructure",
    symbol: "AW",
    category: "Cloud & DevOps",
    purpose:
      "Scalable virtual compute, object storage, CDN asset caching, and automated backup policies for production workloads.",
    usedFor: ["Cloud Hosting", "Media CDN", "Backups"],
  },
  {
    name: "Docker & CI/CD Pipelines",
    symbol: "DK",
    category: "Cloud & DevOps",
    purpose:
      "Reproducible build environments, automated type/lint checks, and predictable zero-downtime deployment workflows.",
    usedFor: ["CI/CD", "Container Builds", "Release Hygiene"],
  },
  {
    name: "Google Gemini API Integration",
    symbol: "AI",
    category: "AI & Automation",
    purpose:
      "Server-isolated advisory assistants and deterministic CRM lead triage workflows with graceful fallback resilience.",
    usedFor: ["Lead Triage", "Site Advisor", "Summary Drafts"],
  },
  {
    name: "Workflow & Webhook Automation",
    symbol: "WF",
    category: "AI & Automation",
    purpose:
      "Automated enquiry routing, WhatsApp/SMTP handoffs, duplicate booking protection, and milestone timeline notifications.",
    usedFor: ["CRM Routing", "Appointment Alerts", "Lead Capture"],
  },
  {
    name: "OWASP ZAP & Scrypt QA",
    symbol: "OW",
    category: "Cybersecurity & QA",
    purpose:
      "Dynamic vulnerability scanning, salted scrypt password hashing, timing-safe token comparison, and RBAC auditing.",
    usedFor: ["Security Audits", "Auth Hardening", "Pre-Launch QA"],
  },
  {
    name: "Zero-Trust RBAC & TLS 1.3",
    symbol: "ZT",
    category: "Cybersecurity & QA",
    purpose:
      "Role-isolated admin and client portal authentication with HMAC session verification and token revocation lists.",
    usedFor: ["Client Portal", "Admin CRM", "Protected Files"],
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
    title: "PTS CRM Platform",
    description: "Lead pipelines, deal stages, follow-up reminders & team accountability",
    category: "Software Product",
    to: "/products/crm",
    keywords: ["crm", "leads", "sales", "pipeline", "follow-up", "customer"],
  },
  {
    title: "PTS Enterprise ERP",
    description: "Inventory, procurement, HR & department workflow automation",
    category: "Software Product",
    to: "/products/erp",
    keywords: ["erp", "inventory", "procurement", "operations", "warehouse", "manufacturing"],
  },
  {
    title: "Billing & Invoice System (BIS)",
    description: "GST-ready invoicing, recurring billing & payment reconciliation",
    category: "Software Product",
    to: "/products/billing",
    keywords: ["billing", "gst", "invoice", "bis", "tax", "accounting", "receipts"],
  },
  {
    title: "PTS LMS Platform",
    description: "Structured online courses, quizzes, progress tracking & certificates",
    category: "Software Product",
    to: "/products/lms",
    keywords: ["lms", "learning", "courses", "training", "education", "certification"],
  },
  {
    title: "Website & App Development",
    description: "Custom React/Next.js websites, e-commerce stores & mobile apps",
    category: "Business Service",
    to: "/business/website-development",
    keywords: ["website", "web", "ecommerce", "react", "nextjs", "app", "storefront"],
  },
  {
    title: "Custom Software Solutions",
    description: "Tailored internal portals, APIs & business workflow software",
    category: "Business Service",
    to: "/business/software-development",
    keywords: ["software", "custom", "portal", "api", "automation", "dashboard"],
  },
  {
    title: "Company Registration & Legal Setup",
    description: "Private Limited, LLP & Proprietorship incorporation advisory",
    category: "Business Service",
    to: "/business/company-registration",
    keywords: ["registration", "company", "pvt ltd", "llp", "proprietorship", "gst", "startup"],
  },
  {
    title: "Corporate Branding & Identity",
    description: "Logo design, visiting cards, letterheads, ID cards & company profiles",
    category: "Business Service",
    to: "/business/branding",
    keywords: ["branding", "logo", "design", "visiting card", "letterhead", "profile"],
  },
  {
    title: "Digital Marketing & SEO",
    description: "Google Ads, Meta Ads, technical SEO & measurable lead pipelines",
    category: "Business Service",
    to: "/business/digital-marketing",
    keywords: ["marketing", "seo", "ads", "meta", "google", "leads", "growth"],
  },
  {
    title: "Hiring & Recruitment Support",
    description: "Role scoping, candidate sourcing, screening & onboarding support",
    category: "Business Service",
    to: "/business/support-hiring",
    keywords: ["hiring", "hr", "recruitment", "talent", "staffing", "jobs"],
  },
  {
    title: "Real Estate & Commercial Space Support",
    description: "Office renting, commercial space advisory & property marketing",
    category: "Business Service",
    to: "/business/real-estate",
    keywords: ["real estate", "office", "property", "commercial", "renting"],
  },
  {
    title: "Business & Real Estate Loan Support",
    description: "Bank referral coordination, financial documentation & loan advisory",
    category: "Business Service",
    to: "/business/loan-support",
    keywords: ["loan", "finance", "bank", "funding", "advisory"],
  },
  {
    title: "Cloud, DevOps & Cybersecurity",
    description: "AWS deployment, CI/CD pipelines & OWASP security QA audits",
    category: "IT Infrastructure",
    to: "/it/cybersecurity",
    keywords: ["cloud", "devops", "aws", "security", "cybersecurity", "owasp", "qa"],
  },
  {
    title: "Client Portal Workspace",
    description: "Live project tracker, milestone sign-off & priority support tickets",
    category: "Workspace",
    to: "/portal",
    keywords: ["portal", "client", "login", "ticket", "milestone", "account"],
  },
  {
    title: "Client Case Studies & Portfolio",
    description: "Jewelskart, Zarinova, Shubh Interiors, Baba Reeba Club & security audits",
    category: "Portfolio",
    to: "/case-studies",
    keywords: ["case study", "portfolio", "projects", "jewelskart", "zarinova", "shubh"],
  },
  {
    title: "Book Strategy Consultation",
    description: "Schedule an IST discovery session with our Pune engineering desk",
    category: "Contact",
    to: "/appointment",
    keywords: ["appointment", "book", "schedule", "call", "contact", "pune", "consultation"],
  },
];
