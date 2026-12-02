export interface ProjectToolItem {
  category: string;
  tools: string;
}

export interface ProjectRiskItem {
  category: string;
  severity: string;
  status: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: "web" | "cybersecurity";
  status: string;
  rating: string;
  timeline: string;
  technology: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
  progress: number;
  isSecurity?: boolean;
  details?: {
    objectives?: string[];
    tools?: ProjectToolItem[];
    riskAssessment?: ProjectRiskItem[];
  };
}

export const PTS_PROJECTS: ProjectItem[] = [
  {
    id: "15",
    title: "Jewelskart India E-Commerce Platform",
    client: "Jewelskart India",
    category: "web",
    status: "Live in Production",
    rating: "4.9",
    timeline: "6 Weeks",
    technology: "React, TypeScript, Node.js, REST APIs, OWASP Hardening",
    description:
      "A modern fine-jewellery e-commerce storefront designed to showcase curated collections with high-trust product discovery and smooth mobile checkout.",
    image: "/image/jewelskart.png",
    link: "https://www.jewelskartindia.com/",
    tags: ["E-Commerce", "Jewellery", "Web Platform"],
    progress: 100,
  },
  {
    id: "20",
    title: "Shubh Interiors Turnkey Showcase",
    client: "Shubh Interiors",
    category: "web",
    status: "Live in Production",
    rating: "4.9",
    timeline: "4 Weeks",
    technology: "React, Custom UI, Tailwind CSS, Lead Routing",
    description:
      "Turnkey residential and commercial interior architecture portfolio crafted to present completed spaces and capture qualified consultation briefs.",
    image: "/image/brand/Shubh Interiors.png",
    link: "https://www.shubhinteriors.com/",
    tags: ["Interior Design", "Architecture", "Lead Generation"],
    progress: 100,
  },
  {
    id: "16",
    title: "Baba Reeba Club Hospitality Portal",
    client: "Baba Reeba Club",
    category: "web",
    status: "Live in Production",
    rating: "4.8",
    timeline: "4 Weeks",
    technology: "React, TypeScript, Responsive Booking UI",
    description:
      "An atmospheric hospitality and private club digital flagship showcasing curated dining, live experiences, and direct membership enquiries.",
    image: "/image/brand/Baba Reeba Club.png",
    link: "https://www.babareeba.club/",
    tags: ["Hospitality", "Digital Experience", "Web UI"],
    progress: 100,
  },
  {
    id: "6",
    title: "Zarinova Events & Entertainment Platform",
    client: "Zarinova",
    category: "web",
    status: "Live in Production",
    rating: "4.9",
    timeline: "5 Weeks",
    technology: "Next.js, Node.js, PostgreSQL, Motion UI",
    description:
      "An animation-rich event production and entertainment platform supporting dynamic showcases and direct booking management.",
    image: "/image/brand/Z.png",
    link: "https://www.zarinova.in/",
    tags: ["Events", "Entertainment", "Booking Platform"],
    progress: 100,
  },
  {
    id: "23",
    title: "Kirtinail Studio Booking & Lookbook",
    client: "Kirtinail Studio",
    category: "web",
    status: "Live in Production",
    rating: "4.8",
    timeline: "3 Weeks",
    technology: "React, Node.js, Booking Flows, Mobile UI",
    description:
      "A bespoke beauty studio platform presenting nail art craftsmanship, treatment menus, and a streamlined client appointment workflow.",
    image: "/image/brand/Kirti.png",
    link: "https://kirtinailstudio.com/",
    tags: ["Beauty Studio", "Booking UI", "Web Platform"],
    progress: 100,
  },
  {
    id: "12",
    title: "Vistabella Realty Discovery Portal",
    client: "Vistabella Realty",
    category: "web",
    status: "Live in Production",
    rating: "4.8",
    timeline: "5 Weeks",
    technology: "React, TypeScript, Property Filtering, Lead Capture",
    description:
      "Structured real estate portal built for urban residential property discovery, project comparisons, and buyer site-visit scheduling.",
    image: "/image/brand/Vistabella Realty.png",
    link: "",
    tags: ["Real Estate", "Property Portal", "Lead Funnel"],
    progress: 100,
  },
  {
    id: "14",
    title: "Delight Properties Growth Showcase",
    client: "Delight Properties",
    category: "web",
    status: "Delivered",
    rating: "4.7",
    timeline: "4 Weeks",
    technology: "React, Landing Architecture, CRM Integration",
    description:
      "High-intent real estate showcase connecting paid search and social acquisition campaigns directly with sales follow-up workflows.",
    image: "/image/brand/Delight Properties.png",
    link: "",
    tags: ["Real Estate", "Performance Funnel", "Branding"],
    progress: 100,
  },
  {
    id: "18",
    title: "Al Buraak Fashion Brand Flagship",
    client: "Al Buraak Fashion",
    category: "web",
    status: "Delivered",
    rating: "4.8",
    timeline: "4 Weeks",
    technology: "React, Brand Design System, Mobile Catalog",
    description:
      "Visual brand identity and responsive catalog experience tailored for modern apparel discovery and direct retail enquiries.",
    image: "/image/brand/Alburaak Fashion.png",
    link: "",
    tags: ["Fashion", "Branding", "E-Commerce"],
    progress: 100,
  },
  {
    id: "21",
    title: "Rajlaxmi Jewels Heritage Storefront",
    client: "Rajlaxmi Jewels",
    category: "web",
    status: "Delivered",
    rating: "4.8",
    timeline: "5 Weeks",
    technology: "React, Tailwind CSS, Catalog Showcase, SEO",
    description:
      "Digital showroom presentation designed to elevate heritage jewellery collections and drive verified showroom enquiries.",
    image: "/image/brand/rajlaxmi_jewels.png",
    link: "",
    tags: ["Jewellery", "Brand Showcase", "SEO"],
    progress: 100,
  },
  {
    id: "sec-crm-01",
    title: "PTS CRM Security & OWASP QA Audit",
    client: "PTS CRM Security & QA",
    category: "cybersecurity",
    status: "Hardened",
    rating: "5.0",
    timeline: "2 Weeks",
    technology: "OWASP ZAP, Express.js, Zod Validation, Scrypt Auth",
    description:
      "Comprehensive security assessment, role-based access validation, and API hardening across lead management and client portal endpoints.",
    image: "/media/photos/services/cybersecurity-ops.jpg",
    link: "",
    tags: ["Cybersecurity", "OWASP QA", "API Hardening"],
    progress: 100,
    isSecurity: true,
    details: {
      objectives: [
        "Verify session cookie security, HMAC token verification, and zero privilege escalation across client vs. admin routes.",
        "Validate input sanitization and schema enforcement on all POST/PATCH endpoints.",
        "Audit sensitive lead records against unauthorized enumeration or unauthenticated reads.",
      ],
      tools: [
        { category: "Dynamic Scanning", tools: "OWASP ZAP, Burp Suite" },
        { category: "API & Schema QA", tools: "Zod, TypeScript Strict Mode" },
        { category: "Credential Security", tools: "Node crypto.scrypt + timingSafeEqual" },
        { category: "Transport & Headers", tools: "HTTPS Enforcement, Helmet Policy" },
      ],
      riskAssessment: [
        { category: "Authentication & Session Integrity", severity: "Low Risk", status: "Passed" },
        { category: "Role-Based Access Control (RBAC)", severity: "Low Risk", status: "Enforced" },
        { category: "Input & Payload Validation", severity: "Low Risk", status: "Passed" },
      ],
    },
  },
  {
    id: "sec-bis-02",
    title: "PTS Billing System Security & Integrity Audit",
    client: "PTS Billing System Audit",
    category: "cybersecurity",
    status: "Hardened",
    rating: "4.9",
    timeline: "2 Weeks",
    technology: "Node.js, Automated QA, GST Ledger Verification, HTTPS",
    description:
      "End-to-end reliability and security verification for GST billing calculations, invoice numbering locks, and financial reconciliation workflows.",
    image: "/image/Billing.jpg",
    link: "",
    tags: ["FinTech QA", "Security Audit", "GST Engine"],
    progress: 100,
    isSecurity: true,
    details: {
      objectives: [
        "Confirm deterministic CGST, SGST, and IGST tax computations across multi-rate line items.",
        "Verify immutable invoice numbering sequences and role-restricted void/credit-note actions.",
        "Validate secure PDF generation and audit-log persistence.",
      ],
      tools: [
        { category: "Calculation QA", tools: "Automated Financial Assertion Suite" },
        { category: "API Verification", tools: "Express Auth Middleware + Zod" },
        { category: "Infrastructure", tools: "Encrypted Storage & Audit Trail Logs" },
        { category: "Vulnerability Review", tools: "OWASP Top 10 Checklist" },
      ],
      riskAssessment: [
        { category: "Tax Calculation Accuracy", severity: "Low Risk", status: "Tested" },
        { category: "Invoice Sequence Integrity", severity: "Low Risk", status: "Enforced" },
        { category: "Financial Record Access Control", severity: "Low Risk", status: "Enforced" },
      ],
    },
  },
];
