export interface IndustryVertical {
  id: string;
  name: string;
  tagline: string;
  image: string;
  caseStudyClient?: string;
  caseStudyRoute?: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  ptsStack: string[];
  primaryServiceRoute: string;
  primaryServiceLabel: string;
  secondaryRoute: string;
  secondaryLabel: string;
}

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  {
    id: "real-estate",
    name: "Real Estate",
    tagline: "Property Portals · CRM · Lead Engines",
    image: "/media/photos/about/corporate-hq.jpg",
    caseStudyClient: "Vistabella Realty & Delight Properties",
    caseStudyRoute: "/case-studies#delight-properties",
    summary:
      "End-to-end digital infrastructure for developers, brokers, and interior firms — uniting high-converting project showcases, WhatsApp/CRM lead routing, and real estate advisory.",
    challenges: [
      "Disconnected lead spreadsheets losing high-intent property inquiries",
      "Generic brochure websites failing to convert mobile buyers into site visits",
      "Lack of channel attribution across Meta, Google Ads, and broker referrals",
    ],
    solutions: [
      "Custom property showcase portals with project specs and instant callback booking",
      "PTS CRM lead pipelines with automated follow-up reminders and site-visit tracking",
      "Commercial leasing, property marketing, and loan assistance coordination",
    ],
    ptsStack: ["React", "Next.js", "PTS CRM", "Meta & Google Ads", "WhatsApp API"],
    primaryServiceRoute: "/business/real-estate",
    primaryServiceLabel: "Explore Real Estate Practice",
    secondaryRoute: "/products/crm",
    secondaryLabel: "Inspect PTS CRM",
  },
  {
    id: "retail-ecommerce",
    name: "Retail & E-Commerce",
    tagline: "Storefronts · Catalogs · Billing",
    image: "/image/jewelskart.png",
    caseStudyClient: "Jewelskart India & Al Buraak Fashion",
    caseStudyRoute: "/case-studies#jewelskart",
    summary:
      "Conversion-focused digital storefronts, mobile shopping experiences, inventory synchronization, and GST-compliant invoicing built for modern retail brands.",
    challenges: [
      "Slow mobile product pages causing high cart abandonment",
      "Manual billing and stock updates across showroom and online channels",
      "Fragmented visual branding reducing buyer confidence on high-ticket orders",
    ],
    solutions: [
      "Fast React & Node.js storefronts engineered for mobile-first browsing",
      "Integrated GST Billing (BIS) and inventory synchronization via PTS ERP",
      "Corporate brand identity kits, product photography direction, and retargeting funnels",
    ],
    ptsStack: ["React", "TypeScript", "Node.js", "PTS BIS", "OWASP QA"],
    primaryServiceRoute: "/business/website-development",
    primaryServiceLabel: "E-Commerce & Web Engineering",
    secondaryRoute: "/products/billing",
    secondaryLabel: "View Billing Suite",
  },
  {
    id: "hospitality-events",
    name: "Hospitality & Events",
    tagline: "Experiences · Reservations · Brand",
    image: "/image/brand/Baba Reeba Club.png",
    caseStudyClient: "Baba Reeba Club & Zarinova",
    caseStudyRoute: "/case-studies#zarinova",
    summary:
      "Atmospheric digital flagships, event production showcases, direct table/event booking workflows, and social demand generation for hospitality and entertainment brands.",
    challenges: [
      "Outdated event brochures that fail to reflect live experience quality",
      "Manual phone/DM coordination for reservations and private event bookings",
      "Inconsistent local search visibility across city audiences",
    ],
    solutions: [
      "Motion-rich responsive websites highlighting venues, menus, and live events",
      "Streamlined online inquiry and reservation intake directly linked to operations",
      "Local SEO, social growth campaigns, and creative event branding collateral",
    ],
    ptsStack: ["Next.js", "Framer Motion", "Local SEO", "Social Media", "Booking UI"],
    primaryServiceRoute: "/business/branding",
    primaryServiceLabel: "Branding & Digital Presence",
    secondaryRoute: "/products/growth/social-media",
    secondaryLabel: "Social Growth Strategy",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    tagline: "ERP · Procurement · Inventory",
    image: "/media/generated/pts-industrial-mfg.jpg",
    caseStudyClient: "PTS Enterprise ERP & Billing QA",
    caseStudyRoute: "/case-studies#pts-billing-system-audit",
    summary:
      "Operational software modernization for industrial and manufacturing firms — connecting procurement orders, multi-warehouse inventory, dispatch, and GST billing.",
    challenges: [
      "Siloed spreadsheets between shop-floor inventory, procurement, and accounts",
      "Delayed visibility into raw material bottlenecks and dispatch schedules",
      "Manual compliance paperwork and tax reconciliation errors",
    ],
    solutions: [
      "Custom ERP modules tracking procurement, stock levels, and department approvals",
      "Automated GST invoicing, e-way readiness, and vendor ledger reconciliation",
      "Role-based access portals for plant managers, finance, and distributors",
    ],
    ptsStack: ["PTS ERP", "Node.js", "PostgreSQL", "PTS BIS", "Role-Based Access"],
    primaryServiceRoute: "/products/erp",
    primaryServiceLabel: "Explore Enterprise ERP",
    secondaryRoute: "/business/software-development",
    secondaryLabel: "Custom Software Solutions",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    tagline: "Patient Portals · Security · Scheduling",
    image: "/media/generated/pts-healthcare-digital.jpg",
    caseStudyClient: "PTS Security & OWASP Audit Benchmark",
    caseStudyRoute: "/case-studies#pts-crm-security-qa",
    summary:
      "Secure appointment platforms, clinic websites, staff training systems, and privacy-conscious data workflows designed for clinics and health networks.",
    challenges: [
      "Phone-heavy appointment scheduling causing front-desk bottlenecks",
      "Sensitive patient records requiring strict access controls and encrypted transport",
      "Need for structured compliance onboarding across medical & support staff",
    ],
    solutions: [
      "Clean clinic web portals with structured department navigation and slot booking",
      "OWASP-audited APIs, role-based access enforcement, and secure cloud hosting",
      "PTS LMS deployment for internal clinical SOPs and staff certification tracking",
    ],
    ptsStack: ["TypeScript", "OWASP Hardening", "PTS LMS", "Cloud Hosting", "RBAC"],
    primaryServiceRoute: "/it/cybersecurity",
    primaryServiceLabel: "Security & QA Practice",
    secondaryRoute: "/products/lms",
    secondaryLabel: "Explore PTS LMS",
  },
  {
    id: "education",
    name: "Education & EdTech",
    tagline: "LMS · Admissions · Digital Growth",
    image: "/media/generated/pts-edtech-campus.jpg",
    summary:
      "Structured learning management portals, student admission funnels, corporate training platforms, and digital acquisition for academies and institutions.",
    challenges: [
      "Disorganized course materials spread across messaging apps and file drives",
      "Difficulty tracking learner completion, assessments, and certificate issuance",
      "High cost per student enquiry on unoptimized admission ad campaigns",
    ],
    solutions: [
      "PTS LMS supporting structured modules, quizzes, progress tracking, and certificates",
      "Dedicated admission landing pages paired with CRM enquiry follow-up queues",
      "Search and social acquisition calibrated around cohort enrolment cycles",
    ],
    ptsStack: ["PTS LMS", "React", "PTS CRM", "SEO", "Cloud Storage"],
    primaryServiceRoute: "/products/lms",
    primaryServiceLabel: "Explore LMS Platform",
    secondaryRoute: "/products/growth/lead-generation",
    secondaryLabel: "Lead Generation",
  },
  {
    id: "finance-consulting",
    name: "Finance & Advisory",
    tagline: "Compliance · Loan Support · Billing",
    image: "/media/generated/pts-banking-advisory.jpg",
    summary:
      "Digital credibility, incorporation consulting, corporate collateral, and structured client portals for financial advisors, CAs, and business consultancies.",
    challenges: [
      "Manual client document collection and delayed compliance follow-ups",
      "Need for high-trust corporate identity and clear regulatory service breakdown",
      "Time-consuming manual billing and retainer invoicing workflows",
    ],
    solutions: [
      "Secure client portals for project updates, milestones, and request tracking",
      "End-to-end Company Registration (Pvt Ltd, LLP, Proprietorship) & Loan Advisory",
      "Automated recurring retainer billing via PTS Billing & Invoice System",
    ],
    ptsStack: ["Client Portal", "PTS BIS", "Corporate Branding", "HTTPS/Scrypt", "Consulting"],
    primaryServiceRoute: "/business/company-registration",
    primaryServiceLabel: "Company Registration & Advisory",
    secondaryRoute: "/business/loan-support",
    secondaryLabel: "Loan Support Advisory",
  },
  {
    id: "fashion-lifestyle",
    name: "Fashion & Lifestyle",
    tagline: "Lookbooks · Identity · D2C Growth",
    image: "/image/brand/Alburaak Fashion.png",
    caseStudyClient: "Al Buraak Fashion & Kirtinail Studio",
    caseStudyRoute: "/case-studies#al-buraak-fashion",
    summary:
      "Editorial brand identity systems, studio booking apps, lookbook websites, and social commerce growth built for apparel and lifestyle labels.",
    challenges: [
      "Inconsistent visual identity across packaging, social feeds, and website",
      "Friction in booking studio appointments or browsing seasonal lookbooks on mobile",
      "Difficulty standing out in crowded social discovery feeds",
    ],
    solutions: [
      "Complete brand kits covering logo marks, visiting cards, letterheads, and packaging",
      "Responsive lookbook storefronts and instant appointment booking flows",
      "Visual social media strategy and influencer-ready campaign landing pages",
    ],
    ptsStack: ["Brand Identity", "React", "UI/UX Design", "Social Growth", "Mobile Web"],
    primaryServiceRoute: "/business/branding",
    primaryServiceLabel: "Corporate Branding Practice",
    secondaryRoute: "/projects/23",
    secondaryLabel: "View Studio Case",
  },
];
