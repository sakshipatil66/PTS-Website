export interface IndustryVertical {
  id: string;
  name: string;
  tagline: string;
  image: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  ptsStack: string[];
  primaryServiceRoute: string;
  primaryServiceLabel: string;
  secondaryRoute: string;
  secondaryLabel: string;
  caseStudyClient?: string;
  caseStudyRoute?: string;
}

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  {
    id: "real-estate",
    name: "Real Estate",
    tagline: "Property Portals · Buyer CRM",
    image: "/image/brand/Vistabella Realty.png",
    summary:
      "Architectural property showcases, residential and commercial buyer routing, and structured CRM pipelines built for developers and brokerages.",
    challenges: [
      "Property listings scattered across PDFs with slow mobile navigation.",
      "Inbound site-visit inquiries lost between personal phones and spreadsheets.",
      "High cost per qualified site visit without source attribution.",
    ],
    solutions: [
      "Fast project showcase websites with interactive floor & amenity briefs.",
      "Automated CRM lead routing with WhatsApp and call follow-up tracking.",
      "Commercial workspace leasing & loan facilitation advisory.",
    ],
    ptsStack: ["React", "TypeScript", "PTS CRM", "Google & Meta Ads"],
    primaryServiceRoute: "/business/real-estate",
    primaryServiceLabel: "Real Estate Solutions",
    secondaryRoute: "/products/crm",
    secondaryLabel: "Explore PTS CRM",
    caseStudyClient: "Delight Properties & Vistabella Realty",
    caseStudyRoute: "/case-studies/delight-properties",
  },
  {
    id: "retail-ecommerce",
    name: "Retail & E-Commerce",
    tagline: "High-Trust Commerce · GST Billing",
    image: "/image/jewelskart.png",
    summary:
      "Scalable digital storefronts paired with automated GST invoicing, stock synchronization, and performance customer acquisition.",
    challenges: [
      "Sluggish mobile product catalogs reducing buyer checkout completion.",
      "Manual GST billing and reconciliation errors across retail counters.",
      "Unclear attribution between ad spend and high-value orders.",
    ],
    solutions: [
      "Mobile-first e-commerce storefronts with clear trust architecture.",
      "PTS Billing & Invoice System (BIS) for instant GST tax compliance.",
      "Targeted Google Shopping and Meta remarketing funnels.",
    ],
    ptsStack: ["React", "Node.js", "PTS BIS", "OWASP QA"],
    primaryServiceRoute: "/business/website-development",
    primaryServiceLabel: "E-Commerce Engineering",
    secondaryRoute: "/products/billing",
    secondaryLabel: "Explore Billing (BIS)",
    caseStudyClient: "Jewelskart India",
    caseStudyRoute: "/case-studies/jewelskart",
  },
  {
    id: "healthcare",
    name: "Healthcare & Wellness",
    tagline: "Clinic Portals · Secure Intake",
    image: "/media/generated/pts-healthcare-digital.jpg",
    summary:
      "Reassuring digital platforms for clinics, dental studios, and wellness centres with structured patient intake and dependable cloud hosting.",
    challenges: [
      "Manual phone-only appointment scheduling leading to missed bookings.",
      "Low local search visibility across nearby neighborhood queries.",
      "Inconsistent patient inquiry follow-up and record organization.",
    ],
    solutions: [
      "Responsive clinic and wellness portals with streamlined consultation booking.",
      "Local SEO architecture and Google Business optimization.",
      "HTTPS-hardened cloud infrastructure with strict privacy controls.",
    ],
    ptsStack: ["React", "Cloud Hosting", "Local SEO", "SSL Security"],
    primaryServiceRoute: "/business/website-development",
    primaryServiceLabel: "Healthcare Web Systems",
    secondaryRoute: "/it/cloud",
    secondaryLabel: "Cloud Infrastructure",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    tagline: "ERP Workflows · B2B Portals",
    image: "/media/generated/pts-industrial-mfg.jpg",
    summary:
      "Connected operational systems linking raw material inventory, vendor purchase orders, HR payroll, and B2B industrial buyer portals.",
    challenges: [
      "Disconnected factory stock spreadsheets causing procurement delays.",
      "Outdated B2B web presence lacking product spec clarity for distributors.",
      "Manual attendance and monthly payroll reconciliation overhead.",
    ],
    solutions: [
      "Modular PTS ERP connecting inventory, procurement, and finance ledgers.",
      "Corporate B2B websites and downloadable specification profiles.",
      "Workforce recruitment and technical hiring support.",
    ],
    ptsStack: ["PTS ERP", "PostgreSQL", "TypeScript", "Role Access"],
    primaryServiceRoute: "/products/erp",
    primaryServiceLabel: "Explore PTS ERP",
    secondaryRoute: "/business/software-development",
    secondaryLabel: "Custom Software",
  },
  {
    id: "education",
    name: "Education & EdTech",
    tagline: "Admissions · White-Label LMS",
    image: "/image/LMS.jpg",
    summary:
      "Institutional portals paired with our Learning Management System (LMS), student inquiry CRM, and admissions marketing.",
    challenges: [
      "Admission inquiries scattered across manual registers and emails.",
      "Lack of structured online course delivery and learner progress tracking.",
      "Outdated institutional websites failing mobile parent expectations.",
    ],
    solutions: [
      "PTS LMS platform with structured modules, quizzes, and certificates.",
      "Counselor lead management inside PTS CRM for admissions teams.",
      "Modern responsive campus websites and local enrollment campaigns.",
    ],
    ptsStack: ["PTS LMS", "PTS CRM", "React", "Cloud Storage"],
    primaryServiceRoute: "/products/lms",
    primaryServiceLabel: "Explore PTS LMS",
    secondaryRoute: "/business/digital-marketing",
    secondaryLabel: "Admissions Growth",
  },
  {
    id: "finance",
    name: "Finance & Advisory",
    tagline: "Compliance · Incorporation · Billing",
    image: "/media/generated/pts-banking-advisory.jpg",
    summary:
      "Credibility-first digital presence, company registration support, automated recurring retainer billing, and OWASP-hardened client portals.",
    challenges: [
      "Early-stage founders slowed by fragmented incorporation and compliance steps.",
      "Manual retainer invoicing and delayed receivables tracking.",
      "Strict client trust requirements around data security and portal hygiene.",
    ],
    solutions: [
      "Private Limited, LLP, and Proprietorship registration workflows.",
      "Automated recurring invoicing and GST reporting via PTS BIS.",
      "Security-reviewed portals with role-scoped access control.",
    ],
    ptsStack: ["PTS BIS", "OWASP QA", "Node.js", "Compliance"],
    primaryServiceRoute: "/business/company-registration",
    primaryServiceLabel: "Company Registration",
    secondaryRoute: "/it/cybersecurity",
    secondaryLabel: "Security Audits",
  },
  {
    id: "hospitality-events",
    name: "Hospitality & Events",
    tagline: "Experiential UI · Direct Bookings",
    image: "/image/brand/Baba Reeba Club.png",
    summary:
      "Motion-led brand flagships and direct reservation workflows for clubs, entertainment producers, and hospitality venues.",
    challenges: [
      "Generic templates failing to capture venue atmosphere and premium positioning.",
      "Friction-heavy inquiry flows losing event and table reservation leads.",
      "High mobile bounce rates from unoptimized gallery media.",
    ],
    solutions: [
      "Editorial brand showcases with smooth motion and fast asset delivery.",
      "Direct event booking and enquiry workflows linked to CRM follow-ups.",
      "Social media storytelling and event launch campaigns.",
    ],
    ptsStack: ["Next.js", "Framer Motion", "UI/UX Design", "Social Growth"],
    primaryServiceRoute: "/business/branding",
    primaryServiceLabel: "Brand & Experience",
    secondaryRoute: "/case-studies/zarinova",
    secondaryLabel: "View Zarinova Case",
    caseStudyClient: "Zarinova & Baba Reeba Club",
    caseStudyRoute: "/case-studies/zarinova",
  },
  {
    id: "interiors-fashion",
    name: "Interiors & Lifestyle",
    tagline: "Visual Portfolios · Turnkey Leads",
    image: "/image/brand/Shubh Interiors.png",
    summary:
      "Curated lookbooks, corporate identity kits, and conversion-focused portfolio platforms for interior studios and fashion labels.",
    challenges: [
      "Showcasing visual craftsmanship cleanly without sacrificing page speed.",
      "Converting portfolio browsers into qualified consultation bookings.",
      "Maintaining cohesive branding across web, print, and social channels.",
    ],
    solutions: [
      "High-clarity architectural and fashion portfolio storefronts.",
      "End-to-end corporate identity collateral and brand guidelines.",
      "Structured consultation funnels with project scope capture.",
    ],
    ptsStack: ["React", "Tailwind CSS", "Brand Systems", "Meta Ads"],
    primaryServiceRoute: "/business/branding",
    primaryServiceLabel: "Branding & Design",
    secondaryRoute: "/business/digital-marketing",
    secondaryLabel: "Digital Growth",
    caseStudyClient: "Shubh Interiors & Al Buraak Fashion",
    caseStudyRoute: "/case-studies/shubh-interiors",
  },
];
