export interface ProjectToolItem {
  category: string;
  tools: string;
}

export interface ProjectRiskItem {
  category: string;
  severity: string;
  status: string;
}

export type ProjectIndustry =
  | "Jewellery & Retail"
  | "Real Estate"
  | "Hospitality & Events"
  | "Interior & Architecture"
  | "Beauty & Lifestyle"
  | "Apparel & Fashion"
  | "Enterprise Security & QA";

export interface ProjectGalleryItem {
  src: string;
  caption: string;
}

export interface ProjectRelatedService {
  label: string;
  to: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: "web" | "cybersecurity";
  industry: ProjectIndustry;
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
  objectives?: string[];
  challenge?: string;
  solution?: string;
  verifiedOutcomes?: string[];
  relatedServices?: ProjectRelatedService[];
  video?: string;
  galleryImages?: ProjectGalleryItem[];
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
    industry: "Jewellery & Retail",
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
    objectives: [
      "Structure fine-jewellery product taxonomy around collections, metal purity, and occasion filters.",
      "Deliver mobile-first product galleries with clear certification indicators and fast media loading.",
      "Integrate streamlined inquiry, cart checkout, and OWASP-hardened session workflows.",
    ],
    challenge:
      "High-value jewellery shoppers hesitated on slower catalog navigation and fragmented enquiry steps that lacked structured collection visibility on mobile devices.",
    solution:
      "Engineered a custom React and Node.js e-commerce flagship backed by clean catalog categorization, responsive product zoom galleries, and verified API security hygiene.",
    verifiedOutcomes: [
      "Live production storefront serving fine-jewellery discovery and direct online orders.",
      "Unified mobile catalog browsing, purity disclosures, and direct customer checkout flows.",
      "Hardened API input validation and responsive navigation verified prior to launch.",
    ],
    relatedServices: [
      { label: "Website & App Development", to: "/business/website-development" },
      { label: "Digital Marketing & SEO", to: "/business/digital-marketing" },
      { label: "Cybersecurity & QA", to: "/it/cybersecurity" },
    ],
    galleryImages: [
      { src: "/image/jewelskart.png", caption: "Jewelskart India Live Storefront Presentation" },
      { src: "/media/photos/services/web-engineering.jpg", caption: "Responsive E-Commerce Engineering Architecture" },
    ],
  },
  {
    id: "20",
    title: "Shubh Interiors Turnkey Showcase",
    client: "Shubh Interiors",
    category: "web",
    industry: "Interior & Architecture",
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
    objectives: [
      "Organize turnkey project galleries across residential, modular, and commercial workspaces.",
      "Pair photography with clean project scope specifications and clear consultation pathways.",
      "Route site-visit and interior design enquiries cleanly to the advisory desk.",
    ],
    challenge:
      "Prospective homeowners and commercial clients had difficulty reviewing past turnkey transformations by room category before requesting an on-site consultation.",
    solution:
      "Built a custom React editorial portfolio pairing fast visual presentation with structured scope sections and lead-routing forms.",
    verifiedOutcomes: [
      "Published responsive interior portfolio categorizing residential and workspace projects.",
      "Streamlined consultation brief capture prior to physical site visits.",
      "Maintained lightweight asset delivery across mobile and desktop viewports.",
    ],
    relatedServices: [
      { label: "Website & App Development", to: "/business/website-development" },
      { label: "Real Estate & Space Support", to: "/business/real-estate" },
      { label: "Corporate Branding", to: "/business/branding" },
    ],
    galleryImages: [
      { src: "/image/brand/Shubh Interiors.png", caption: "Shubh Interiors Brand & Portfolio Identity" },
      { src: "/media/photos/services/uiux-design.jpg", caption: "Editorial Gallery & Consultation Flow Design" },
    ],
  },
  {
    id: "16",
    title: "Baba Reeba Club Hospitality Portal",
    client: "Baba Reeba Club",
    category: "web",
    industry: "Hospitality & Events",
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
    objectives: [
      "Establish a cohesive mobile-accessible destination for club experiences, dining, and events.",
      "Surface direct reservation and membership enquiry actions clearly above the fold.",
      "Deliver consistent venue visual hierarchy across desktop and smartphone browsers.",
    ],
    challenge:
      "Hospitality guests needed one streamlined place to inspect venue highlights, upcoming gatherings, and reservation contacts on mobile.",
    solution:
      "Designed and deployed a responsive React hospitality portal uniting venue storytelling with frictionless reservation and membership enquiry journeys.",
    verifiedOutcomes: [
      "Unified brand flagship in production presenting dining, events, and membership details.",
      "Mobile-first touch targets and direct guest enquiry conversion paths.",
    ],
    relatedServices: [
      { label: "Website & App Development", to: "/business/website-development" },
      { label: "Social Media Growth", to: "/products/growth/social-media" },
    ],
    galleryImages: [
      { src: "/image/brand/Baba Reeba Club.png", caption: "Baba Reeba Club Hospitality Portal" },
      { src: "/media/photos/services/uiux-design.jpg", caption: "Venue Showcase & Mobile Reservation Flow" },
    ],
  },
  {
    id: "6",
    title: "Zarinova Events & Entertainment Platform",
    client: "Zarinova",
    category: "web",
    industry: "Hospitality & Events",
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
    objectives: [
      "Translate live event production energy into a fast motion-driven showcase.",
      "Connect direct event booking enquiries to structured team notifications.",
      "Preserve crisp rendering and responsive speed for high-resolution event media.",
    ],
    challenge:
      "Static brochures failed to communicate live production caliber or route corporate and private event requests cleanly to the booking desk.",
    solution:
      "Engineered a responsive Next.js and Node.js event platform backed by PostgreSQL scheduling data and motion-guided category showcases.",
    verifiedOutcomes: [
      "Unified showcase and direct booking management workflow live at zarinova.in.",
      "Structured corporate and live event enquiry routing with zero manual spreadsheet handoff.",
    ],
    relatedServices: [
      { label: "Website & App Development", to: "/business/website-development" },
      { label: "Corporate Branding", to: "/business/branding" },
    ],
    galleryImages: [
      { src: "/image/brand/Z.png", caption: "Zarinova Events Digital Identity" },
      { src: "/media/photos/portfolio/typing-engineer.jpg", caption: "Next.js & PostgreSQL Booking Integration" },
    ],
  },
  {
    id: "23",
    title: "Kirtinail Studio Booking & Lookbook",
    client: "Kirtinail Studio",
    category: "web",
    industry: "Beauty & Lifestyle",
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
    objectives: [
      "Present treatment menus, service tiers, and visual lookbook galleries clearly on mobile.",
      "Give studio visitors an effortless booking flow from treatment inspection to slot request.",
    ],
    challenge:
      "Clients browsing studio artistry on social channels lacked a structured service menu and direct appointment scheduling interface.",
    solution:
      "Delivered a responsive React studio flagship pairing clean lookbook storytelling with mobile-first service selection and appointment capture.",
    verifiedOutcomes: [
      "Live studio flagship organizing treatment offerings and lookbook imagery cleanly.",
      "Fast 3-week turnaround from design direction to live deployment.",
    ],
    relatedServices: [
      { label: "Website & App Development", to: "/business/website-development" },
      { label: "Social Media Growth", to: "/products/growth/social-media" },
    ],
    galleryImages: [
      { src: "/image/brand/Kirti.png", caption: "Kirtinail Studio Lookbook & Identity" },
    ],
  },
  {
    id: "12",
    title: "Vistabella Realty Discovery Portal",
    client: "Vistabella Realty",
    category: "web",
    industry: "Real Estate",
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
    objectives: [
      "Enable prospective homebuyers to filter residential projects by configuration and locality.",
      "Provide structured unit specification comparisons and direct site-visit booking forms.",
    ],
    challenge:
      "Prospective property buyers needed clearer project-by-project comparison and verified brochure access without chasing scattered PDFs.",
    solution:
      "Built a React & TypeScript property discovery portal with interactive project filtering and buyer consultation capture.",
    verifiedOutcomes: [
      "Centralized urban residential property discovery and structured site-visit intake.",
      "Consistent specification hierarchy across desktop and mobile buyer journeys.",
    ],
    relatedServices: [
      { label: "Real Estate & Space Support", to: "/business/real-estate" },
      { label: "Lead Generation Campaigns", to: "/products/growth/lead-generation" },
    ],
    galleryImages: [
      { src: "/image/brand/Vistabella Realty.png", caption: "Vistabella Realty Discovery Interface" },
      { src: "/media/photos/about/corporate-hq.jpg", caption: "Commercial & Residential Advisory Alignment" },
    ],
  },
  {
    id: "14",
    title: "Delight Properties Growth Showcase",
    client: "Delight Properties",
    category: "web",
    industry: "Real Estate",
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
    objectives: [
      "Standardize property landing pages for Google Search and Meta acquisition traffic.",
      "Connect WhatsApp and form enquiries directly into sales follow-up routing.",
    ],
    challenge:
      "Unstructured social messages and mismatched ad collateral made it difficult to qualify serious site-visit prospects efficiently.",
    solution:
      "Delivered corporate branding alignment, responsive property showcase pages, and CRM-connected lead routing workflows.",
    verifiedOutcomes: [
      "Standardized buyer qualification intake directly tied to campaign landing pages.",
      "Clear property specification summaries ready before scheduled site visits.",
    ],
    relatedServices: [
      { label: "Real Estate & Space Support", to: "/business/real-estate" },
      { label: "Digital Marketing & SEO", to: "/business/digital-marketing" },
    ],
    galleryImages: [
      { src: "/image/brand/Delight Properties.png", caption: "Delight Properties Brand & Campaign System" },
      { src: "/media/photos/services/data-analytics.jpg", caption: "Campaign Attribution & Lead Routing" },
    ],
  },
  {
    id: "18",
    title: "Al Buraak Fashion Brand Flagship",
    client: "Al Buraak Fashion",
    category: "web",
    industry: "Apparel & Fashion",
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
    objectives: [
      "Unify brand marks, packaging visuals, and digital lookbook guidelines.",
      "Create a mobile-responsive apparel catalog with direct retail enquiry touchpoints.",
    ],
    challenge:
      "Expanding from regional retail into online commerce required visual consistency across physical packaging, social creative, and web browsing.",
    solution:
      "Delivered a cohesive brand design system paired with a React mobile catalog and social creative alignment.",
    verifiedOutcomes: [
      "Aligned storefront presentation, print collateral, and digital campaign identity.",
      "Smooth mobile lookbook browsing tailored for direct customer enquiries.",
    ],
    relatedServices: [
      { label: "Corporate Branding", to: "/business/branding" },
      { label: "Website & App Development", to: "/business/website-development" },
    ],
    galleryImages: [
      { src: "/image/brand/Alburaak Fashion.png", caption: "Al Buraak Fashion Visual Identity" },
      { src: "/image/branding/portfolio-company-profile.jpg", caption: "Brand Collateral & Packaging System" },
    ],
  },
  {
    id: "21",
    title: "Rajlaxmi Jewels Heritage Storefront",
    client: "Rajlaxmi Jewels",
    category: "web",
    industry: "Jewellery & Retail",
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
    objectives: [
      "Present heritage jewellery craft in a refined editorial showroom layout.",
      "Improve organic search clarity and direct showroom appointment requests.",
    ],
    challenge:
      "Traditional showroom collections lacked structured online discoverability for festive and bridal jewellery buyers.",
    solution:
      "Engineered a responsive React and Tailwind storefront emphasizing collection photography, category structure, and local SEO hygiene.",
    verifiedOutcomes: [
      "Delivered an accessible digital showroom catalog aligned with brand heritage.",
      "Structured showroom visit enquiry routing across mobile and desktop devices.",
    ],
    relatedServices: [
      { label: "Website & App Development", to: "/business/website-development" },
      { label: "Corporate Branding", to: "/business/branding" },
    ],
    galleryImages: [
      { src: "/image/brand/rajlaxmi_jewels.png", caption: "Rajlaxmi Jewels Digital Showroom" },
      { src: "/image/branding/portfolio-logo-design.jpg", caption: "Heritage Identity & Showcase Layout" },
    ],
  },
  {
    id: "sec-crm-01",
    title: "PTS CRM Security & OWASP QA Audit",
    client: "PTS CRM Security & QA",
    category: "cybersecurity",
    industry: "Enterprise Security & QA",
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
    objectives: [
      "Verify session cookie security, HMAC token verification, and zero privilege escalation across client vs. admin routes.",
      "Validate input sanitization and schema enforcement on all POST/PATCH endpoints.",
      "Audit sensitive lead records against unauthorized enumeration or unauthenticated reads.",
    ],
    challenge:
      "Multi-role CRM pipelines manage sensitive customer contact data and require strict session boundaries, scrypt credential verification, and payload validation.",
    solution:
      "Hardened Express API endpoints with Zod schemas, HMAC timing-safe token validation, and automated OWASP ZAP & RBAC regression checks.",
    verifiedOutcomes: [
      "Enforced strict client vs. admin role boundaries across portal and CRM endpoints.",
      "Verified Zod schema validation and salted scrypt credential hashing across auth flows.",
      "Automated security regression suite embedded into production release checks.",
    ],
    relatedServices: [
      { label: "PTS CRM Platform", to: "/products/crm" },
      { label: "Cybersecurity & QA", to: "/it/cybersecurity" },
    ],
    video: "/assets/pts/videos/crm-walkthrough.mp4",
    galleryImages: [
      { src: "/media/photos/services/cybersecurity-ops.jpg", caption: "OWASP ZAP & RBAC Security Review" },
      { src: "/media/photos/products/software-code.jpg", caption: "PTS CRM Platform Hardening Walkthrough" },
    ],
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
    industry: "Enterprise Security & QA",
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
    objectives: [
      "Confirm deterministic CGST, SGST, and IGST tax computations across multi-rate line items.",
      "Verify immutable invoice numbering sequences and role-restricted void/credit-note actions.",
      "Validate secure PDF generation and audit-log persistence.",
    ],
    challenge:
      "Commercial billing engines must preserve deterministic tax rounding, sequential invoice numbering, and tamper-resistant ledger audit logs under concurrent use.",
    solution:
      "Established automated verification suites testing GST breakdowns, invoice status transitions, authorization guards, and financial export consistency.",
    verifiedOutcomes: [
      "Verified deterministic CGST/SGST/IGST calculation accuracy across multi-line invoices.",
      "Enforced sequential invoice locks and role-restricted state modifications.",
      "Confirmed clean PDF generation and financial export ledger integrity.",
    ],
    relatedServices: [
      { label: "Billing & Invoice System (BIS)", to: "/products/billing" },
      { label: "Custom Software Solutions", to: "/business/software-development" },
    ],
    video: "/assets/pts/videos/billing-walkthrough.mp4",
    galleryImages: [
      { src: "/image/Billing.jpg", caption: "PTS Billing & Invoice System Verification" },
      { src: "/media/photos/services/coding-workstation.jpg", caption: "Automated GST Ledger Assertion Suite" },
    ],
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
