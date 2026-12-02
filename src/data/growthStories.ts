export interface GrowthStoryHighlight {
  title: string;
  description: string;
}

export interface GrowthCampaignResult {
  label: string;
  value: string;
  change?: string;
}

export interface GrowthMonthlyPoint {
  month: string;
  leads: number;
}

export interface GrowthLeadSource {
  source: string;
  percentage: number;
}

export interface GrowthStory {
  slug: string;
  company: string;
  industry: string;
  focus: string;
  shortDescription: string;
  services: string[];
  challenge: string;
  approach: string;
  highlights: GrowthStoryHighlight[];
  campaignResults: GrowthCampaignResult[];
  monthlyPerformance: GrowthMonthlyPoint[];
  leadSources: GrowthLeadSource[];
  resultNote?: string;
}

export const growthStories: GrowthStory[] = [
  {
    slug: "vistabella-realty-lead-engine",
    company: "Vistabella Realty",
    industry: "Real Estate & Property Advisory",
    focus: "Qualified Buyer Lead Pipeline",
    shortDescription:
      "Structured property showcase paired with high-intent search and social campaigns to increase verified site-visit bookings.",
    services: [
      "Performance Marketing",
      "Property Landing Pages",
      "CRM Lead Routing",
      "WhatsApp Automation",
    ],
    challenge:
      "Generic social inquiries created noisy follow-ups for sales advisors, with buyers dropping off before scheduling on-site property walkthroughs.",
    approach:
      "PTS built dedicated project landing pages with clear floor-plan highlights, paired with geo-targeted Google Search and Meta lead campaigns routed straight into a tracked pipeline.",
    highlights: [
      {
        title: "Geo-Intent Search Capture",
        description:
          "Targeted high-intent residential search terms around key Pune micro-markets.",
      },
      {
        title: "Focused Conversion Landing",
        description:
          "Replaced cluttered PDFs with mobile-first specification cards and instant callback scheduling.",
      },
      {
        title: "Qualification Pre-Screening",
        description:
          "Added budget and configuration selectors to prioritize high-readiness buyers.",
      },
      {
        title: "Source Attribution",
        description:
          "Tracked every site-visit booking back to campaign keyword and ad creative.",
      },
    ],
    campaignResults: [
      { label: "Inbound Leads", value: "842", change: "+31%" },
      { label: "Qualified Prospects", value: "318", change: "+24%" },
      { label: "Site Visits Booked", value: "146", change: "+19%" },
      { label: "Avg Response Time", value: "< 12m", change: "Faster" },
    ],
    monthlyPerformance: [
      { month: "Mar", leads: 92 },
      { month: "Apr", leads: 114 },
      { month: "May", leads: 131 },
      { month: "Jun", leads: 148 },
      { month: "Jul", leads: 169 },
      { month: "Aug", leads: 188 },
    ],
    leadSources: [
      { source: "Google Search Ads", percentage: 46 },
      { source: "Meta Lead Campaigns", percentage: 34 },
      { source: "Organic & Website", percentage: 12 },
      { source: "WhatsApp Direct", percentage: 8 },
    ],
    resultNote:
      "Illustrative 6-month campaign progression model demonstrating PTS attribution structure and multi-channel optimization.",
  },
  {
    slug: "jewelskart-india-digital-commerce",
    company: "Jewelskart India",
    industry: "Fine Jewellery & Retail E-Commerce",
    focus: "Storefront Traffic & Catalog Conversions",
    shortDescription:
      "Unified SEO structure, mobile storefront speed improvements, and retargeting funnels designed for high-consideration jewellery shoppers.",
    services: [
      "E-Commerce Optimization",
      "Technical SEO",
      "Meta Retargeting",
      "Conversion Analytics",
    ],
    challenge:
      "First-time visitors browsing fine jewellery rarely convert on a single visit, making catalog speed and structured retargeting critical.",
    approach:
      "Optimized collection page metadata for organic search while layering dynamic Meta retargeting and fast WhatsApp concierge handoffs.",
    highlights: [
      {
        title: "Collection SEO Hygiene",
        description:
          "Structured product titles, schema markup, and clean URL hierarchy across core jewellery categories.",
      },
      {
        title: "Mobile Catalog Speed",
        description:
          "Reduced image payload weight and stabilized above-the-fold layout rendering.",
      },
      {
        title: "Multi-Touch Retargeting",
        description:
          "Re-engaged collection viewers with curated showcase creatives and certification trust signals.",
      },
      {
        title: "Concierge Checkout Assist",
        description:
          "Connected product pages to guided WhatsApp sizing and purity enquiries.",
      },
    ],
    campaignResults: [
      { label: "Catalog Enquiries", value: "694", change: "+28%" },
      { label: "Repeat Visitors", value: "38%", change: "+14%" },
      { label: "Organic Impressions", value: "42K+", change: "+36%" },
      { label: "Mobile Share", value: "76%", change: "Primary" },
    ],
    monthlyPerformance: [
      { month: "Mar", leads: 74 },
      { month: "Apr", leads: 91 },
      { month: "May", leads: 108 },
      { month: "Jun", leads: 124 },
      { month: "Jul", leads: 141 },
      { month: "Aug", leads: 156 },
    ],
    leadSources: [
      { source: "Meta Retargeting & Ads", percentage: 41 },
      { source: "Organic Search & SEO", percentage: 33 },
      { source: "Google Shopping / Search", percentage: 16 },
      { source: "WhatsApp Direct", percentage: 10 },
    ],
    resultNote:
      "Illustrative performance model highlighting organic search growth combined with retargeted e-commerce conversion pathways.",
  },
  {
    slug: "shubh-interiors-turnkey-pipeline",
    company: "Shubh Interiors",
    industry: "Interior Architecture & Turnkey Design",
    focus: "Residential & Commercial Consultation Bookings",
    shortDescription:
      "Portfolio-driven demand generation connecting completed interior transformations with homeowners and corporate workspace leads.",
    services: [
      "Portfolio Web Design",
      "Local SEO",
      "Meta Lead Generation",
      "Consultation Funnels",
    ],
    challenge:
      "Turnkey interior projects carry high consultation complexity; prospects needed visual proof of execution before booking a design walkthrough.",
    approach:
      "Paired the revamped Shubh Interiors digital portfolio with hyper-local search visibility and curated before/after social creatives.",
    highlights: [
      {
        title: "Project-Led Proof",
        description:
          "Directed campaign clicks straight to categorized residential and office interior showcases.",
      },
      {
        title: "Local Map & Search Reach",
        description:
          "Strengthened Google Business Profile signals for high-intent local renovation queries.",
      },
      {
        title: "Consultation Scope Form",
        description:
          "Captured property size, location, and timeline upfront to streamline designer prep.",
      },
      {
        title: "Creative Split Testing",
        description:
          "Tested walkthrough reels against static architectural photography to lower lead costs.",
      },
    ],
    campaignResults: [
      { label: "Design Enquiries", value: "518", change: "+22%" },
      { label: "Qualified Briefs", value: "214", change: "+18%" },
      { label: "Local Search Calls", value: "162", change: "+27%" },
      { label: "Consultation Rate", value: "41%", change: "Tracked" },
    ],
    monthlyPerformance: [
      { month: "Mar", leads: 58 },
      { month: "Apr", leads: 69 },
      { month: "May", leads: 81 },
      { month: "Jun", leads: 92 },
      { month: "Jul", leads: 104 },
      { month: "Aug", leads: 114 },
    ],
    leadSources: [
      { source: "Meta Creative Campaigns", percentage: 44 },
      { source: "Google Local & Search", percentage: 32 },
      { source: "Portfolio Website", percentage: 16 },
      { source: "WhatsApp Direct", percentage: 8 },
    ],
    resultNote:
      "Illustrative 6-month portfolio demand model demonstrating multi-channel consultation attribution.",
  },
  {
    slug: "delight-properties-acquisition-funnel",
    company: "Delight Properties",
    industry: "Real Estate & Commercial Spaces",
    focus: "Multi-Channel Lead Attribution & Sales Velocity",
    shortDescription:
      "Full-funnel ad acquisition and structured CRM lead tracking built to turn regional property interest into scheduled walkthroughs.",
    services: [
      "Google Search Ads",
      "Meta Lead Ads",
      "Brand Collateral",
      "Pipeline Reporting",
    ],
    challenge:
      "Fragmented broker spreadsheets delayed callbacks on paid leads, eroding conversion momentum on active launches.",
    approach:
      "Centralized ad forms, website enquiries, and WhatsApp outreach under one attribution framework with weekly creative refinement.",
    highlights: [
      {
        title: "Unified Lead Capture",
        description:
          "Consolidated paid search, Meta instant forms, and landing page submissions into a single queue.",
      },
      {
        title: "Audience Segmentation",
        description:
          "Separated investor-oriented messaging from first-home buyer campaigns.",
      },
      {
        title: "Weekly Bid Reallocation",
        description:
          "Shifted budget rapidly toward top-performing ad sets based on qualified call feedback.",
      },
      {
        title: "Clear Executive Reporting",
        description:
          "Delivered transparent weekly channel scorecards linking spend to site-visit volume.",
      },
    ],
    campaignResults: [
      { label: "Total Enquiries", value: "494", change: "+20%" },
      { label: "Qualified Buyers", value: "198", change: "+17%" },
      { label: "Walkthroughs Set", value: "96", change: "+15%" },
      { label: "Channel Clarity", value: "100%", change: "Attributed" },
    ],
    monthlyPerformance: [
      { month: "Mar", leads: 54 },
      { month: "Apr", leads: 66 },
      { month: "May", leads: 77 },
      { month: "Jun", leads: 89 },
      { month: "Jul", leads: 99 },
      { month: "Aug", leads: 109 },
    ],
    leadSources: [
      { source: "Google Ads", percentage: 40 },
      { source: "Meta Ads", percentage: 35 },
      { source: "Organic & Website", percentage: 15 },
      { source: "WhatsApp Direct", percentage: 10 },
    ],
    resultNote:
      "Illustrative acquisition funnel model showing weekly spend optimization and qualified buyer tracking.",
  },
];
