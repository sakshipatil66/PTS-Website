export type CaseStudyFilterCategory =
  | "E-Commerce"
  | "Real Estate & Interiors"
  | "Hospitality & Events"
  | "Enterprise & Security";

export interface VerifiedCaseStudy {
  id: string;
  client: string;
  title: string;
  category: CaseStudyFilterCategory;
  industry: string;
  image: string;
  challenge: string;
  outcome: string;
  clientIntroduction: string;
  strategy: string[];
  solutionImplemented: string;
  technologyUsed: string[];
  relatedServices: { label: string; href: string }[];
  recommendedBookingService: string;
  tags: string[];
  testimonial?: string;
  liveUrl?: string;
}

export const VERIFIED_CASE_STUDIES: VerifiedCaseStudy[] = [
  {
    id: "jewelskart",
    client: "Jewelskart India",
    title: "High-Trust Jewellery E-Commerce Flagship & Mobile Checkout",
    category: "E-Commerce",
    industry: "Fine Jewellery & Retail E-Commerce",
    image: "/image/jewelskart.png",
    clientIntroduction:
      "Jewelskart India is a growing jewellery retail brand aiming to translate showroom trust into a seamless online browsing and ordering journey.",
    challenge:
      "High-value jewellery buyers hesitated on slow mobile catalog pages and fragmented product enquiry flows that lacked clear certification and collection structure.",
    strategy: [
      "Restructured product taxonomy around collections, metal purity, and occasion filters.",
      "Engineered responsive mobile-first product galleries with crisp zoom and clear trust indicators.",
      "Integrated streamlined inquiry, cart checkout, and OWASP-hardened session handling.",
    ],
    solutionImplemented:
      "Delivered a custom React and Node.js e-commerce storefront backed by clean catalog management, fast asset delivery, and verified security hygiene.",
    outcome:
      "Launched a high-trust fine jewellery storefront enabling smooth mobile discovery and direct customer checkout.",
    technologyUsed: ["React", "TypeScript", "Node.js", "REST API", "OWASP QA"],
    relatedServices: [
      { label: "Website Development", href: "/business/website-development" },
      { label: "Digital Marketing", href: "/business/digital-marketing" },
      { label: "Cybersecurity & QA", href: "/it/cybersecurity" },
    ],
    recommendedBookingService: "Website & App Development",
    tags: ["Website Development", "E-Commerce"],
    testimonial:
      "Pawar Technology Services translated our retail catalogue into a clean, trustworthy online storefront that feels effortless on mobile.",
    liveUrl: "https://www.jewelskartindia.com/",
  },
  {
    id: "zarinova",
    client: "Zarinova",
    title: "Dynamic Event Showcase & Direct Booking Experience",
    category: "Hospitality & Events",
    industry: "Events & Entertainment",
    image: "/image/brand/Z.png",
    clientIntroduction:
      "Zarinova curates live entertainment, corporate events, and experiential productions requiring an energetic digital flagship.",
    challenge:
      "Outdated static brochures failed to convey event production quality or route incoming client event inquiries cleanly to the booking desk.",
    strategy: [
      "Designed a motion-driven visual showcase highlighting event categories and past productions.",
      "Built direct booking inquiry capture connected to automated team notifications.",
      "Optimized core web performance so high-resolution media loads cleanly across devices.",
    ],
    solutionImplemented:
      "Engineered a responsive Next.js and Node.js event platform with interactive service showcases and structured booking workflows.",
    outcome:
      "Unified event showcase and direct booking management in a responsive digital flagship.",
    technologyUsed: ["Next.js", "React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    relatedServices: [
      { label: "Website Development", href: "/business/website-development" },
      { label: "Corporate Branding", href: "/business/branding" },
    ],
    recommendedBookingService: "Website & App Development",
    tags: ["Website Development", "Events", "Branding"],
    testimonial:
      "Our event showcase now reflects the energy of our live productions, and booking enquiries reach our team cleanly without manual friction.",
    liveUrl: "https://www.zarinova.in/",
  },
  {
    id: "shubh-interiors",
    client: "Shubh Interiors",
    title: "Turnkey Interior Design Portfolio & Lead Routing Platform",
    category: "Real Estate & Interiors",
    industry: "Interior Design & Architecture",
    image: "/image/brand/Shubh Interiors.png",
    clientIntroduction:
      "Shubh Interiors specializes in residential and commercial turnkey interior transformations across modern urban spaces.",
    challenge:
      "Prospective homeowners and workspace clients struggled to browse completed turnkey projects by room type or submit structured consultation briefs.",
    strategy: [
      "Organized portfolio galleries by residential, modular, and commercial workspace themes.",
      "Crafted a refined editorial UI pairing photography with project scope specifications.",
      "Added qualified inquiry capture for site visits and design consultations.",
    ],
    solutionImplemented:
      "Built a custom React portfolio website with fast image presentation, structured service breakdowns, and consultation lead routing.",
    outcome:
      "Turnkey interior showcase built for qualified residential and workspace inquiries.",
    technologyUsed: ["React", "Tailwind CSS", "Framer Motion", "Node.js"],
    relatedServices: [
      { label: "Website Development", href: "/business/website-development" },
      { label: "Real Estate Solutions", href: "/business/real-estate" },
    ],
    recommendedBookingService: "Website & App Development",
    tags: ["Website Development", "Real Estate & Interiors", "Branding"],
    testimonial:
      "PTS gave our interior portfolio a calm, structured presentation that helps clients review our turnkey work before booking a site visit.",
    liveUrl: "https://www.shubhinteriors.com/",
  },
  {
    id: "baba-reeba-club",
    client: "Baba Reeba Club",
    title: "Hospitality & Club Experience Digital Flagship",
    category: "Hospitality & Events",
    industry: "Hospitality, Dining & Membership",
    image: "/image/brand/Baba Reeba Club.png",
    clientIntroduction:
      "Baba Reeba Club delivers curated hospitality, dining, and private membership experiences.",
    challenge:
      "Guests needed a unified mobile-accessible destination to explore club offerings, upcoming gatherings, and table or membership inquiries.",
    strategy: [
      "Created an atmospheric visual hierarchy emphasizing hospitality experiences and venue highlights.",
      "Simplified reservation and membership enquiry actions above the fold on mobile.",
      "Ensured consistent typography and brand tone across venue sections.",
    ],
    solutionImplemented:
      "Designed and deployed a responsive React hospitality website integrating brand storytelling with direct guest enquiry journeys.",
    outcome:
      "Cohesive digital flagship showcasing events, dining, and membership inquiries.",
    technologyUsed: ["React", "TypeScript", "Tailwind CSS", "Responsive UI"],
    relatedServices: [
      { label: "Website Development", href: "/business/website-development" },
      { label: "Social Media Growth", href: "/products/growth/social-media" },
    ],
    recommendedBookingService: "Website & App Development",
    tags: ["Website Development", "Hospitality", "Events"],
    liveUrl: "https://www.babareeba.club/",
  },
  {
    id: "delight-properties",
    client: "Delight Properties",
    title: "Real Estate Brand Identity, Property Portal & Lead Acquisition",
    category: "Real Estate & Interiors",
    industry: "Real Estate Advisory",
    image: "/image/brand/Delight Properties.png",
    clientIntroduction:
      "Delight Properties connects residential buyers and commercial investors with vetted property opportunities.",
    challenge:
      "Unstructured social inquiries and inconsistent marketing collateral made it difficult to qualify serious site-visit prospects.",
    strategy: [
      "Standardized property showcase templates with clear location and specification summaries.",
      "Paired Meta & Google search campaigns with focused landing pages.",
      "Implemented WhatsApp and form lead tracking for timely sales follow-ups.",
    ],
    solutionImplemented:
      "Delivered corporate branding alignment, responsive property landing experiences, and performance lead-capture workflows.",
    outcome:
      "Structured buyer discovery pipeline connecting digital campaigns directly with site-visit scheduling.",
    technologyUsed: ["React", "Meta Ads", "Google Ads", "CRM Lead Routing"],
    relatedServices: [
      { label: "Real Estate Support", href: "/business/real-estate" },
      { label: "Lead Generation", href: "/products/growth/lead-generation" },
    ],
    recommendedBookingService: "Digital Marketing & SEO",
    tags: ["Real Estate & Interiors", "Branding", "Website Development"],
    testimonial:
      "With PTS handling our digital showcase and lead structure, prospective buyers arrive at site visits much better informed.",
  },
  {
    id: "al-buraak-fashion",
    client: "Al Buraak Fashion",
    title: "Fashion Brand Identity & Digital Commerce Presence",
    category: "E-Commerce",
    industry: "Apparel & Fashion Retail",
    image: "/image/brand/Alburaak Fashion.png",
    clientIntroduction:
      "Al Buraak Fashion is a contemporary apparel label expanding from regional retail into digital commerce and social storytelling.",
    challenge:
      "The brand required a cohesive visual identity system and responsive catalog experience tailored to mobile-first fashion shoppers.",
    strategy: [
      "Crafted clean corporate brand marks, lookbook layouts, and digital collateral.",
      "Built mobile-optimized product discovery and direct order enquiry touchpoints.",
      "Aligned social media creative templates with storefront aesthetics.",
    ],
    solutionImplemented:
      "Delivered unified branding collateral alongside a responsive web catalog and social growth framework.",
    outcome:
      "Elevated brand consistency across storefront catalog, packaging, and digital campaigns.",
    technologyUsed: ["React", "UI/UX Design", "Brand Identity", "Social Strategy"],
    relatedServices: [
      { label: "Corporate Branding", href: "/business/branding" },
      { label: "Website Development", href: "/business/website-development" },
    ],
    recommendedBookingService: "Corporate Branding & Design",
    tags: ["Fashion", "Branding", "E-Commerce"],
  },
  {
    id: "pts-crm-security-qa",
    client: "PTS CRM Security & QA",
    title: "Enterprise CRM Hardening, Role Verification & OWASP Audit",
    category: "Enterprise & Security",
    industry: "Enterprise SaaS & Security",
    image: "/media/photos/services/cybersecurity-ops.jpg",
    clientIntroduction:
      "Internal security and quality engineering benchmark for the PTS CRM Platform serving sales and consulting teams.",
    challenge:
      "Multi-role lead pipelines store sensitive client contact records and require strict session integrity, input validation, and access control.",
    strategy: [
      "Enforced server-verified authentication boundaries and scrypt password hashing.",
      "Validated all API payloads with strict Zod schemas and parameterized persistence.",
      "Executed automated OWASP ZAP scanning and role-escalation regression checks.",
    ],
    solutionImplemented:
      "Hardened Express API endpoints, session token validation, and role-based portal controls across all CRM workflows.",
    outcome:
      "Verified OWASP security posture across authentication, lead storage, and admin workspace APIs.",
    technologyUsed: ["TypeScript", "Express.js", "Zod", "OWASP ZAP", "Scrypt Auth"],
    relatedServices: [
      { label: "PTS CRM Platform", href: "/products/crm" },
      { label: "Cybersecurity & QA", href: "/it/cybersecurity" },
    ],
    recommendedBookingService: "Cybersecurity & QA",
    tags: ["Website Development"],
  },
  {
    id: "pts-billing-system-audit",
    client: "PTS Billing System Audit",
    title: "GST Billing & Reconciliation Engine Reliability Audit",
    category: "Enterprise & Security",
    industry: "FinTech & Business Software",
    image: "/image/Billing.jpg",
    clientIntroduction:
      "Comprehensive reliability and tax-calculation verification for the PTS Billing & Invoice System (BIS).",
    challenge:
      "Invoicing software must guarantee deterministic GST tax breakdowns, sequential invoice numbering, and tamper-resistant audit trails.",
    strategy: [
      "Verified CGST/SGST/IGST rounding accuracy across multi-line item invoices.",
      "Audited PDF invoice generation, status state transitions, and payment reconciliation logs.",
      "Tested concurrent request safety and export integrity.",
    ],
    solutionImplemented:
      "Established automated verification suites covering tax computation, invoice lifecycle states, and financial export consistency.",
    outcome:
      "Validated GST calculation accuracy and ledger reliability for production billing deployments.",
    technologyUsed: ["TypeScript", "Node.js", "Automated QA", "GST Engine"],
    relatedServices: [
      { label: "Billing & Invoice System", href: "/products/billing" },
      { label: "Custom Software", href: "/business/software-development" },
    ],
    recommendedBookingService: "Custom Software Solutions",
    tags: ["Website Development"],
  },
];
