export type ProjectIndustry =
  | "Jewellery & Retail"
  | "Real Estate"
  | "Hospitality & Events"
  | "Interior & Architecture"
  | "Beauty & Lifestyle"
  | "Apparel & Fashion"
  | "Enterprise Security & QA";

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: "web" | "cybersecurity";
  industry: ProjectIndustry;
  timeline: string;
  status: string;
  progress: number;
  description: string;
  technology: string;
  image: string;
  link?: string;
  video?: string;
  tags: string[];
  galleryImages?: Array<{ src: string; caption: string }>;
  challenge?: string;
  solution?: string;
  objectives?: string[];
  verifiedOutcomes?: string[];
  relatedServices?: Array<{ label: string; to: string }>;
  isSecurity?: boolean;
  details?: {
    objectives?: string[];
    tools?: Array<{ category: string; tools: string }>;
    riskAssessment?: Array<{
      category: string;
      severity: string;
      status: string;
    }>;
  };
}

export const PTS_PROJECTS: ProjectItem[] = [
  {
    id: "15",
    title: "Jewelskart India — E-Commerce Platform",
    client: "Jewelskart India",
    category: "web",
    industry: "Jewellery & Retail",
    timeline: "6 Weeks",
    status: "Live in Production",
    progress: 100,
    description:
      "A modern fine jewellery e-commerce platform engineered for mobile speed, crisp product storytelling, and seamless online checkout.",
    technology: "React, Node.js, Tailwind CSS, OWASP QA",
    image: "/image/jewelskart.png",
    link: "https://www.jewelskartindia.com/",
    tags: ["E-Commerce", "Jewellery", "Responsive UI"],
    galleryImages: [
      {
        src: "/image/jewelskart.png",
        caption: "Jewelskart India — Production E-Commerce Storefront",
      },
      {
        src: "/media/photos/services/web-engineering.jpg",
        caption: "Responsive Storefront Engineering & QA",
      },
    ],
    challenge:
      "Showcase high-detail jewellery collections with rapid mobile loading and strong buyer trust signals.",
    solution:
      "Engineered a clean responsive catalog, intuitive category filtering, and streamlined mobile checkout journey.",
    objectives: [
      "Deliver mobile-first browsing for curated jewellery lines",
      "Establish high-trust product presentation and inquiry support",
      "Verify pre-launch performance and security hygiene",
    ],
    verifiedOutcomes: [
      "Live production storefront serving nationwide shoppers",
      "Zero layout overflow across mobile, tablet, and desktop breakpoints",
      "Verified HTTPS and clean checkout UX",
    ],
    relatedServices: [
      { label: "Website Development", to: "/business/website-development" },
      { label: "Billing System (BIS)", to: "/products/billing" },
    ],
  },
  {
    id: "20",
    title: "Shubh Interiors — Turnkey Design Portfolio",
    client: "Shubh Interiors",
    category: "web",
    industry: "Interior & Architecture",
    timeline: "4 Weeks",
    status: "Live in Production",
    progress: 100,
    description:
      "Architectural interior design and renovation showcase built to highlight residential and commercial turnkey spaces while capturing structured consultation leads.",
    technology: "React, TypeScript, Tailwind CSS, Lead Routing",
    image: "/image/brand/Shubh Interiors.png",
    link: "https://www.shubhinteriors.com/",
    tags: ["Interior Design", "Architecture", "Lead Capture"],
    galleryImages: [
      {
        src: "/image/brand/Shubh Interiors.png",
        caption: "Shubh Interiors — Brand & Portfolio Showcase",
      },
    ],
    challenge:
      "Present diverse residential and office interior work cohesively while guiding prospects to request consultations.",
    solution:
      "Designed a crisp architectural showcase organized by room and turnkey scope with integrated inquiry capture.",
    objectives: [
      "Highlight turnkey residential and commercial execution capability",
      "Simplify consultation lead submission on mobile devices",
    ],
    verifiedOutcomes: [
      "Live portfolio supporting ongoing client discovery",
      "Structured lead capture aligned with consultation workflows",
    ],
    relatedServices: [
      { label: "Website Development", to: "/business/website-development" },
      { label: "Corporate Branding", to: "/business/branding" },
    ],
  },
  {
    id: "16",
    title: "Baba Reeba Club — Hospitality Experience",
    client: "Baba Reeba Club",
    category: "web",
    industry: "Hospitality & Events",
    timeline: "4 Weeks",
    status: "Live in Production",
    progress: 100,
    description:
      "A visually engaging hospitality and club digital flagship created to showcase events, dining experiences, and venue atmosphere.",
    technology: "React, Tailwind CSS, Responsive Booking UI",
    image: "/image/brand/Baba Reeba Club.png",
    link: "https://www.babareeba.club/",
    tags: ["Hospitality", "Events", "Brand Experience"],
    challenge:
      "Translate in-venue energy into a fast, clear mobile website for event and table enquiries.",
    solution:
      "Built an atmospheric dark-stage web interface with clear event highlights and direct contact routes.",
    objectives: [
      "Showcase venue ambiance, dining, and curated events",
      "Streamline reservation and event enquiry flows",
    ],
    verifiedOutcomes: [
      "Cohesive digital flagship deployed cleanly in production",
      "Mobile-ready navigation for instant guest enquiries",
    ],
    relatedServices: [
      { label: "Corporate Branding", to: "/business/branding" },
      { label: "Digital Marketing", to: "/business/digital-marketing" },
    ],
  },
  {
    id: "6",
    title: "Zarinova — Events & Entertainment Platform",
    client: "Zarinova",
    category: "web",
    industry: "Hospitality & Events",
    timeline: "5 Weeks",
    status: "Live in Production",
    progress: 100,
    description:
      "An animation-rich event and entertainment platform supporting dynamic showcases and direct booking management.",
    technology: "Next.js, Node.js, PostgreSQL, Framer Motion",
    image: "/image/brand/Z.png",
    link: "https://www.zarinova.in/",
    tags: ["Events", "Entertainment", "Booking Platform"],
    challenge:
      "Deliver expressive motion storytelling without degrading load speed on mobile networks.",
    solution:
      "Engineered structured Next.js routes with choreographed motion and direct event booking forms.",
    objectives: [
      "Showcase live productions with smooth interactive motion",
      "Capture direct client booking briefs reliably",
    ],
    verifiedOutcomes: [
      "Live production entertainment platform at zarinova.in",
      "Streamlined event inquiry routing to production coordinators",
    ],
    relatedServices: [
      { label: "Website Development", to: "/business/website-development" },
      { label: "Social Media Growth", to: "/products/growth/social-media" },
    ],
  },
  {
    id: "23",
    title: "Kirtinail Studio — Beauty Studio & Academy",
    client: "Kirtinail Studio",
    category: "web",
    industry: "Beauty & Lifestyle",
    timeline: "3 Weeks",
    status: "Live in Production",
    progress: 100,
    description:
      "A bespoke beauty studio and academy platform designed to showcase nail art craftsmanship, service menus, and streamlined client appointment bookings.",
    technology: "React, Node.js, Tailwind CSS, Booking Flows",
    image: "/image/brand/Kirti.png",
    link: "https://kirtinailstudio.com/",
    tags: ["Beauty Studio", "Academy", "Booking UI"],
    challenge:
      "Present visual nail artistry alongside academy training courses and effortless appointment requests.",
    solution:
      "Created an inviting lookbook-style service showcase with clear booking and academy inquiry entry points.",
    objectives: [
      "Highlight signature nail services and studio academy programs",
      "Provide mobile-friendly booking access for repeat clients",
    ],
    verifiedOutcomes: [
      "Live studio platform supporting salon and academy inquiries",
      "Clear service discovery across mobile and desktop screens",
    ],
    relatedServices: [
      { label: "Website Development", to: "/business/website-development" },
      { label: "Corporate Branding", to: "/business/branding" },
    ],
  },
  {
    id: "12",
    title: "Delight Properties — Real Estate Advisory Portal",
    client: "Delight Properties & Consultant",
    category: "web",
    industry: "Real Estate",
    timeline: "4 Weeks",
    status: "Live in Production",
    progress: 100,
    description:
      "Real estate showcase and buyer consultation platform connecting homebuyers and commercial investors with curated developments.",
    technology: "React, Node.js, SEO Architecture, CRM Flow",
    image: "/image/brand/Delight Properties.png",
    tags: ["Real Estate", "Property Portal", "Lead Gen"],
    challenge:
      "Organize multi-project real estate listings cleanly while routing buyer inquiries to the right advisor.",
    solution:
      "Built a structured property showcase integrated with lead capture and local search visibility.",
    objectives: [
      "Present residential and commercial offerings clearly",
      "Improve response speed on inbound buyer enquiries",
    ],
    verifiedOutcomes: [
      "Structured buyer inquiry capture connected to advisory follow-ups",
      "Clear mobile property exploration experience",
    ],
    relatedServices: [
      { label: "Real Estate Support", to: "/business/real-estate" },
      { label: "PTS CRM Suite", to: "/products/crm" },
    ],
  },
  {
    id: "14",
    title: "Vistabella Realty — Digital Property Flagship",
    client: "Vistabella Realty",
    category: "web",
    industry: "Real Estate",
    timeline: "5 Weeks",
    status: "Live in Production",
    progress: 100,
    description:
      "High-clarity real estate showcase and digital acquisition portal engineered for residential buyer discovery and site-visit scheduling.",
    technology: "React, TypeScript, Tailwind CSS, Performance Ads",
    image: "/image/brand/Vistabella Realty.png",
    tags: ["Real Estate", "Digital Acquisition", "UI/UX"],
    challenge:
      "Turn paid search and social real estate traffic into verified site-visit bookings rather than unorganized cold inquiries.",
    solution:
      "Paired dedicated property landing flows with structured qualification fields and CRM sync.",
    objectives: [
      "Increase landing-page conversion clarity for property buyers",
      "Connect Google & Meta campaign traffic directly to sales queues",
    ],
    verifiedOutcomes: [
      "Dedicated property conversion paths active in production",
      "Clear channel attribution across search and social campaigns",
    ],
    relatedServices: [
      { label: "Lead & Sales Generation", to: "/business/lead-sales-generation" },
      { label: "PTS CRM Suite", to: "/products/crm" },
    ],
  },
  {
    id: "18",
    title: "Al Buraak Fashion — Apparel Lookbook & Store",
    client: "Al Buraak Fashion",
    category: "web",
    industry: "Apparel & Fashion",
    timeline: "4 Weeks",
    status: "Live in Production",
    progress: 100,
    description:
      "Contemporary apparel catalog and brand experience engineered for seasonal collections and mobile-first shopper discovery.",
    technology: "React, Tailwind CSS, Brand Identity",
    image: "/image/brand/Alburaak Fashion.png",
    tags: ["Fashion", "E-Commerce", "Branding"],
    challenge:
      "Present curated seasonal apparel collections cleanly across budget and flagship mobile devices.",
    solution:
      "Built responsive collection galleries with crisp typography and direct shopper support integration.",
    objectives: [
      "Elevate visual brand presentation online",
      "Simplify seasonal catalog browsing on mobile",
    ],
    verifiedOutcomes: [
      "Unified brand and catalog presence shipped on schedule",
      "Responsive layout verified across mobile and desktop viewports",
    ],
    relatedServices: [
      { label: "Corporate Branding", to: "/business/branding" },
      { label: "Website Development", to: "/business/website-development" },
    ],
  },
  {
    id: "21",
    title: "Sonsurkar Fitness Forever — Wellness Digital Hub",
    client: "Sonsurkar Fitness Forever",
    category: "web",
    industry: "Beauty & Lifestyle",
    timeline: "3 Weeks",
    status: "Live in Production",
    progress: 100,
    description:
      "Wellness and fitness studio web presence highlighting coaching programs, membership plans, and direct trial consultation booking.",
    technology: "React, Tailwind CSS, Local SEO",
    image: "/image/brand/Sonsurkar Fitness Forever.png",
    tags: ["Fitness", "Wellness", "Local Growth"],
    challenge:
      "Convert local fitness search interest into structured trial sessions and membership inquiries.",
    solution:
      "Engineered a clean program showcase paired with quick WhatsApp and inquiry form booking.",
    objectives: [
      "Communicate training programs and studio credentials clearly",
      "Drive local trial session bookings from mobile search",
    ],
    verifiedOutcomes: [
      "Fast-loading wellness portal live for local members",
      "Streamlined consultation and trial request capture",
    ],
    relatedServices: [
      { label: "Website Development", to: "/business/website-development" },
      { label: "Digital Marketing", to: "/business/digital-marketing" },
    ],
  },
  {
    id: "sec-crm-01",
    title: "PTS CRM Suite — OWASP Security & QA Audit",
    client: "PTS Enterprise Products",
    category: "cybersecurity",
    industry: "Enterprise Security & QA",
    timeline: "3 Weeks",
    status: "Audit Verified",
    progress: 100,
    description:
      "Comprehensive OWASP security hardening, role-based access control verification, and automated API QA testing for the PTS CRM platform.",
    technology: "OWASP ZAP, TypeScript, Zod, Scrypt, Express",
    image: "/image/Security.png",
    video: "/assets/pts/videos/crm-walkthrough.mp4",
    tags: ["Cybersecurity", "OWASP", "CRM QA"],
    isSecurity: true,
    challenge:
      "Ensure multi-role CRM workflows enforce strict authentication, CSRF/XSS resilience, and zero privilege escalation.",
    solution:
      "Executed automated vulnerability scanning alongside manual authorization boundary verification across all API routes.",
    objectives: [
      "Verify signed session cookies and scrypt password verification",
      "Validate input sanitization across lead, note, and portal endpoints",
      "Confirm security headers and error-leakage suppression",
    ],
    verifiedOutcomes: [
      "Zero critical or high OWASP vulnerabilities remaining",
      "Strict Zod schema validation enforced on every write endpoint",
      "Role-scoped access verified across client and admin portals",
    ],
    details: {
      objectives: [
        "Verify authentication & session cookie security flags",
        "Audit role-based access control across admin and client endpoints",
        "Harden API payloads against injection and malformed input",
      ],
      tools: [
        { category: "DAST Scanning", tools: "OWASP ZAP, HTTP Header Inspector" },
        { category: "Schema & Type QA", tools: "TypeScript Strict, Zod" },
        { category: "Auth Hardening", tools: "Scrypt KDF, HMAC-SHA256 Sessions" },
        { category: "API Verification", tools: "Automated Endpoint Regression Suite" },
      ],
      riskAssessment: [
        { category: "Broken Access Control", severity: "Critical", status: "Mitigated" },
        { category: "Injection & Payload Tampering", severity: "High", status: "Validated" },
        { category: "Session & Credential Handling", severity: "High", status: "Hardened" },
        { category: "Security Misconfiguration", severity: "Medium", status: "Resolved" },
      ],
    },
    relatedServices: [
      { label: "Cybersecurity & QA", to: "/it/cybersecurity" },
      { label: "PTS CRM Suite", to: "/products/crm" },
    ],
  },
  {
    id: "sec-bis-02",
    title: "PTS Billing System (BIS) — Financial & API Audit",
    client: "PTS Enterprise Products",
    category: "cybersecurity",
    industry: "Enterprise Security & QA",
    timeline: "3 Weeks",
    status: "Audit Verified",
    progress: 100,
    description:
      "Security and transactional accuracy verification across GST invoicing calculations, recurring billing schedules, and financial export controls.",
    technology: "OWASP QA, Node.js, PostgreSQL, TypeScript",
    image: "/image/Billing.jpg",
    video: "/assets/pts/videos/billing-walkthrough.mp4",
    tags: ["Cybersecurity", "FinTech QA", "GST Compliance"],
    isSecurity: true,
    challenge:
      "Guarantee deterministic GST invoice totals, sequential numbering, and protected access for finance exports.",
    solution:
      "Audited tax calculation logic, concurrent invoice generation paths, and authorization checks on financial routes.",
    objectives: [
      "Verify CGST, SGST, and IGST rounding accuracy",
      "Confirm audit logging on financial record updates",
      "Validate endpoint protections against unauthorized exports",
    ],
    verifiedOutcomes: [
      "Deterministic GST invoice math verified across test matrices",
      "Protected financial export routes with session verification",
      "Full walkthrough recording documented for client onboarding",
    ],
    details: {
      objectives: [
        "Validate GST slab math and invoice sequence integrity",
        "Audit protected financial export and reconciliation endpoints",
        "Verify resilient handling of malformed webhook and form payloads",
      ],
      tools: [
        { category: "Security Scanning", tools: "OWASP ZAP, TLS/Header Checks" },
        { category: "Ledger Testing", tools: "Automated GST Calculation Matrix" },
        { category: "Access Auditing", tools: "Role Boundary & Token Expiry Tests" },
        { category: "Runtime Safety", tools: "Express Rate Limits & Zod Guards" },
      ],
      riskAssessment: [
        { category: "Unauthorized Ledger Export", severity: "Critical", status: "Mitigated" },
        { category: "GST Calculation Drift", severity: "High", status: "Verified" },
        { category: "Replay & Duplicate Billing", severity: "High", status: "Guarded" },
        { category: "Transport & Cookie Hygiene", severity: "Medium", status: "Resolved" },
      ],
    },
    relatedServices: [
      { label: "Billing System (BIS)", to: "/products/billing" },
      { label: "Cybersecurity & QA", to: "/it/cybersecurity" },
    ],
  },
];
