export type CaseStudyFilterCategory =
  | "E-Commerce"
  | "Real Estate & Interiors"
  | "Hospitality & Events"
  | "Enterprise & Security";

export interface VerifiedCaseStudy {
  id: string;
  client: string;
  title: string;
  industry: string;
  category: CaseStudyFilterCategory;
  image: string;
  challenge: string;
  outcome: string;
  clientIntroduction: string;
  solutionImplemented: string;
  strategy: string[];
  technologyUsed: string[];
  tags: string[];
  relatedServices: Array<{ label: string; href: string }>;
  recommendedBookingService: string;
  liveUrl?: string;
  testimonial?: string;
}

export const VERIFIED_CASE_STUDIES: VerifiedCaseStudy[] = [
  {
    id: "jewelskart",
    client: "Jewelskart India",
    title: "High-Trust Fine Jewellery E-Commerce Storefront",
    industry: "Jewellery & Retail",
    category: "E-Commerce",
    image: "/image/jewelskart.png",
    challenge:
      "Jewelskart India needed a fast, trustworthy digital commerce flagship capable of presenting intricate jewellery collections cleanly on mobile devices while guiding shoppers smoothly to purchase.",
    outcome:
      "Delivered a responsive, security-reviewed e-commerce platform with structured category discovery, crisp visual presentation, and streamlined checkout flows.",
    clientIntroduction:
      "Jewelskart India is a consumer jewellery brand expanding direct-to-customer online sales with a focus on product clarity, buyer confidence, and mobile usability.",
    solutionImplemented:
      "PTS engineered a bespoke responsive storefront with optimized product imagery, clear trust indicators, structured catalog navigation, and conversion-focused product detail pages.",
    strategy: [
      "Audited mobile shopper drop-off points across jewellery browsing journeys.",
      "Designed high-contrast product cards and lightweight image delivery pipelines.",
      "Implemented streamlined cart, checkout, and customer support pathways.",
      "Completed pre-launch security and cross-device QA verification.",
    ],
    technologyUsed: ["React", "Node.js", "Tailwind CSS", "OWASP QA"],
    tags: ["E-Commerce", "Website Development", "Branding"],
    relatedServices: [
      { label: "Website & Storefront Development", href: "/business/website-development" },
      { label: "Billing & GST System (BIS)", href: "/products/billing" },
      { label: "Digital Marketing & Growth", href: "/business/digital-marketing" },
    ],
    recommendedBookingService: "Website Development",
    liveUrl: "https://www.jewelskartindia.com/",
    testimonial:
      "Pawar Technology Services translated our collection into a fast, dependable storefront that customers navigate effortlessly on mobile.",
  },
  {
    id: "zarinova",
    client: "Zarinova",
    title: "Interactive Event & Entertainment Booking Platform",
    industry: "Events & Entertainment",
    category: "Hospitality & Events",
    image: "/image/brand/Z.png",
    challenge:
      "Zarinova required a visually distinctive digital presence that captured live event energy while supporting direct booking management and rapid mobile browsing.",
    outcome:
      "Launched a motion-led entertainment showcase paired with direct inquiry and booking capture workflows.",
    clientIntroduction:
      "Zarinova curates live entertainment experiences and event productions, requiring a flagship platform built to convert audience interest into booked engagements.",
    solutionImplemented:
      "PTS built a responsive web experience balancing expressive visual storytelling with structured event detail pages, direct booking forms, and ongoing technical support.",
    strategy: [
      "Structured event showcase architecture around visual momentum and clarity.",
      "Integrated direct booking request flows with instant notification routing.",
      "Tuned motion and asset loading for smooth performance on mobile networks.",
    ],
    technologyUsed: ["Next.js", "Node.js", "PostgreSQL", "Framer Motion"],
    tags: ["Events", "Website Development", "Branding"],
    relatedServices: [
      { label: "Website Development", href: "/business/website-development" },
      { label: "Corporate Branding", href: "/business/branding" },
      { label: "Social Media Growth", href: "/products/growth/social-media" },
    ],
    recommendedBookingService: "Website Development",
    liveUrl: "https://www.zarinova.in/",
    testimonial:
      "The PTS team delivered a platform that reflects our brand atmosphere while making client booking inquiries direct and reliable.",
  },
  {
    id: "shubh-interiors",
    client: "Shubh Interiors",
    title: "Turnkey Interior Design Showcase & Consultation Funnel",
    industry: "Architecture & Interiors",
    category: "Real Estate & Interiors",
    image: "/image/brand/Shubh Interiors.png",
    challenge:
      "Shubh Interiors needed an architectural portfolio platform that clearly communicated residential and commercial turnkey expertise while capturing structured project leads.",
    outcome:
      "Built an editorial portfolio showcase with guided consultation capture, improving lead quality for residential and workspace projects.",
    clientIntroduction:
      "Shubh Interiors delivers bespoke residential and commercial interior transformations, partnering with homeowners and businesses seeking end-to-end execution.",
    solutionImplemented:
      "PTS designed and engineered a clean showcase highlighting project galleries, service verticals, and a structured consultation request workflow.",
    strategy: [
      "Organized portfolio case categories for residential and commercial buyers.",
      "Built responsive gallery layouts preserving architectural framing.",
      "Embedded consultation intake capturing project type, timeline, and scope.",
    ],
    technologyUsed: ["React", "TypeScript", "Tailwind CSS", "Lead Routing"],
    tags: ["Real Estate & Interiors", "Website Development"],
    relatedServices: [
      { label: "Website Development", href: "/business/website-development" },
      { label: "Lead & Sales Generation", href: "/business/lead-sales-generation" },
      { label: "PTS CRM Suite", href: "/products/crm" },
    ],
    recommendedBookingService: "Website Development",
    liveUrl: "https://www.shubhinteriors.com/",
    testimonial:
      "PTS gave our portfolio a refined digital home that communicates our craftsmanship and brings in serious consultation inquiries.",
  },
  {
    id: "baba-reeba-club",
    client: "Baba Reeba Club",
    title: "Hospitality Flagship & Member Experience Platform",
    industry: "Hospitality & Lifestyle",
    category: "Hospitality & Events",
    image: "/image/brand/Baba Reeba Club.png",
    challenge:
      "Baba Reeba Club needed a cohesive online destination uniting dining, nightlife, events, and membership enquiries inside a mobile-ready interface.",
    outcome:
      "Shipped an atmospheric hospitality website with clear event discovery, responsive navigation, and streamlined table and membership inquiry capture.",
    clientIntroduction:
      "Baba Reeba Club is a hospitality destination blending dining, curated social gatherings, and member experiences.",
    solutionImplemented:
      "PTS crafted a visual-first digital flagship featuring clean service sections, responsive event highlights, and frictionless mobile enquiry paths.",
    strategy: [
      "Aligned typography and dark-stage visual framing with hospitality positioning.",
      "Simplified mobile navigation to surface reservations and events within one tap.",
      "Implemented fast-loading media containers and cross-browser QA.",
    ],
    technologyUsed: ["React", "Tailwind CSS", "Responsive UI"],
    tags: ["Hospitality", "Website Development", "Branding"],
    relatedServices: [
      { label: "Corporate Branding", href: "/business/branding" },
      { label: "Website Development", href: "/business/website-development" },
      { label: "Digital Marketing", href: "/business/digital-marketing" },
    ],
    recommendedBookingService: "Branding Solutions",
    liveUrl: "https://www.babareeba.club/",
  },
  {
    id: "delight-properties",
    client: "Delight Properties & Consultant",
    title: "Real Estate Discovery Portal & Buyer Inquiry Routing",
    industry: "Real Estate & Advisory",
    category: "Real Estate & Interiors",
    image: "/image/brand/Delight Properties.png",
    challenge:
      "Delight Properties needed a credible digital property showcase where residential and commercial buyers could evaluate projects and submit structured inquiries.",
    outcome:
      "Deployed a high-clarity real estate showcase connected to structured follow-up workflows for property advisors.",
    clientIntroduction:
      "Delight Properties & Consultant advises homebuyers and commercial investors across verified residential and workspace developments.",
    solutionImplemented:
      "PTS built a conversion-focused property portal with clear project cards, advisory credibility signals, and streamlined inquiry routing.",
    strategy: [
      "Structured property summaries around location, configuration, and buyer intent.",
      "Connected inquiry forms with rapid sales advisor follow-up workflows.",
      "Optimized local SEO structure for regional property search discovery.",
    ],
    technologyUsed: ["React", "Node.js", "SEO Architecture", "CRM Flow"],
    tags: ["Real Estate & Interiors", "Website Development"],
    relatedServices: [
      { label: "Real Estate Support", href: "/business/real-estate" },
      { label: "PTS CRM Suite", href: "/products/crm" },
      { label: "Lead Generation", href: "/products/growth/lead-generation" },
    ],
    recommendedBookingService: "Real Estate & Loan Support",
    testimonial:
      "Working with Pawar Technology Services helped us organize buyer inquiries cleanly and respond faster with better property context.",
  },
  {
    id: "al-buraak-fashion",
    client: "Al Buraak Fashion",
    title: "Apparel Brand Identity & Digital Commerce Experience",
    industry: "Apparel & Fashion",
    category: "E-Commerce",
    image: "/image/brand/Alburaak Fashion.png",
    challenge:
      "Al Buraak Fashion sought an elevated brand presentation and responsive online catalog capable of supporting seasonal apparel collections smoothly.",
    outcome:
      "Delivered a cohesive visual storefront and brand presentation built for mobile fashion shoppers.",
    clientIntroduction:
      "Al Buraak Fashion is a contemporary apparel label showcasing curated seasonal collections to digital-first shoppers.",
    solutionImplemented:
      "PTS created a clean fashion storefront pairing lookbook presentation with clear product categorization and mobile-friendly browsing.",
    strategy: [
      "Established consistent visual styling aligned with apparel brand identity.",
      "Built responsive collection grids for rapid mobile product comparison.",
      "Configured inquiry and order assistance channels for direct buyer support.",
    ],
    technologyUsed: ["React", "Tailwind CSS", "Brand Identity"],
    tags: ["Fashion", "E-Commerce", "Branding", "Website Development"],
    relatedServices: [
      { label: "Corporate Branding", href: "/business/branding" },
      { label: "Website Development", href: "/business/website-development" },
      { label: "Social Media Growth", href: "/products/growth/social-media" },
    ],
    recommendedBookingService: "Branding Solutions",
  },
  {
    id: "pts-crm-security-qa",
    client: "PTS CRM Platform",
    title: "Role-Based Access & OWASP Hardening Audit",
    industry: "Enterprise SaaS",
    category: "Enterprise & Security",
    image: "/image/Security.png",
    challenge:
      "Ensure multi-user CRM pipelines enforce strict session integrity, input sanitization, and zero privilege escalation across sales and admin roles.",
    outcome:
      "Verified OWASP control alignment, signed HTTP-only sessions, scrypt credential hashing, and automated API regression checks.",
    clientIntroduction:
      "PTS CRM is Pawar Technology Services' flagship customer pipeline and lead management platform used across consulting and sales teams.",
    solutionImplemented:
      "Our security and QA engineers conducted structured OWASP ZAP scans, payload fuzzing, and authorization boundary verification across every endpoint.",
    strategy: [
      "Audited authentication cookies, CSRF surface, and session expiration handling.",
      "Enforced Zod schema validation across all lead, note, and timeline routes.",
      "Verified role separation between client portal access and admin controls.",
    ],
    technologyUsed: ["OWASP ZAP", "TypeScript", "Zod", "Scrypt Auth"],
    tags: ["Website Development"],
    relatedServices: [
      { label: "Cybersecurity & QA", href: "/it/cybersecurity" },
      { label: "PTS CRM Suite", href: "/products/crm" },
      { label: "DevOps & CI/CD", href: "/it/devops" },
    ],
    recommendedBookingService: "Technology Consulting",
  },
  {
    id: "pts-billing-system-audit",
    client: "PTS Billing & Invoice System (BIS)",
    title: "GST Ledger Integrity & Payment Reconciliation Audit",
    industry: "FinTech & Billing",
    category: "Enterprise & Security",
    image: "/image/Billing.jpg",
    challenge:
      "Validate GST tax rounding, invoice numbering consistency, and protected financial endpoints under concurrent billing operations.",
    outcome:
      "Hardened tax calculation workflows, deterministic invoice sequence rules, and access-logged export endpoints.",
    clientIntroduction:
      "PTS Billing & Invoice System (BIS) automates GST invoicing, recurring billing schedules, and tax summaries for growing Indian businesses.",
    solutionImplemented:
      "PTS QA and security specialists executed ledger precision testing, permission checks, and transport security hardening across invoicing workflows.",
    strategy: [
      "Verified CGST, SGST, and IGST calculation accuracy across HSN/SAC slabs.",
      "Tested concurrent invoice creation to guarantee sequential ledger integrity.",
      "Applied strict server-side authorization and audit trails on financial exports.",
    ],
    technologyUsed: ["PostgreSQL", "Node.js", "OWASP QA", "TypeScript"],
    tags: ["Website Development"],
    relatedServices: [
      { label: "Billing System (BIS)", href: "/products/billing" },
      { label: "Cybersecurity & QA", href: "/it/cybersecurity" },
      { label: "Custom Software", href: "/business/software-development" },
    ],
    recommendedBookingService: "CRM / ERP / Billing Product",
  },
];
