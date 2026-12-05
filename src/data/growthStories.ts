export interface GrowthStory {
  slug: string;
  company: string;
  industry: string;
  focus: string;
  shortDescription: string;
  services: string[];
  challenge: string;
  approach: string;
  highlights: Array<{ title: string; description: string }>;
  campaignResults: Array<{ label: string; value: string; change?: string }>;
  monthlyPerformance: Array<{ month: string; leads: number }>;
  leadSources: Array<{ source: string; percentage: number }>;
  resultNote?: string;
}

export const growthStories: GrowthStory[] = [
  {
    slug: "vistabella-realty-lead-engine",
    company: "Vistabella Realty",
    industry: "Real Estate",
    focus: "Qualified Buyer Lead Engine & Site-Visit Funnel",
    shortDescription:
      "Structured Google Search and Meta lead generation paired with dedicated project landing pages and CRM follow-up routing.",
    services: ["Google Ads", "Meta Ads", "Landing Architecture", "CRM Attribution"],
    challenge:
      "High ad spend was generating broad residential enquiries without budget or location qualification, slowing down sales advisor follow-ups.",
    approach:
      "PTS rebuilt project-specific landing pages, segmented search intent by neighborhood and configuration, and connected lead capture straight into structured advisor queues.",
    highlights: [
      {
        title: "Intent-Segmented Search",
        description:
          "Separated high-intent project keywords from broad informational queries to focus budget on ready buyers.",
      },
      {
        title: "Dedicated Property Funnels",
        description:
          "Replaced generic homepages with focused floor-plan, pricing-band, and site-visit booking landing pages.",
      },
      {
        title: "Instant WhatsApp & CRM Routing",
        description:
          "Tagged every inbound enquiry with campaign source and routed directly to assigned property advisors.",
      },
      {
        title: "Weekly Creative Refresh",
        description:
          "Rotated architectural walkthrough creatives on Meta to prevent audience fatigue and keep CPL steady.",
      },
    ],
    campaignResults: [
      { label: "Qualified Buyer Leads", value: "340+", change: "+38%" },
      { label: "Site Visits Scheduled", value: "94", change: "+29%" },
      { label: "Lead Response Window", value: "<15m", change: "Faster" },
      { label: "Attribution Visibility", value: "100%", change: "Tracked" },
    ],
    monthlyPerformance: [
      { month: "Mar", leads: 38 },
      { month: "Apr", leads: 47 },
      { month: "May", leads: 54 },
      { month: "Jun", leads: 61 },
      { month: "Jul", leads: 68 },
      { month: "Aug", leads: 76 },
    ],
    leadSources: [
      { source: "Google Search Ads", percentage: 46 },
      { source: "Meta Lead Campaigns", percentage: 32 },
      { source: "Organic & Direct Web", percentage: 14 },
      { source: "WhatsApp Direct", percentage: 8 },
    ],
    resultNote:
      "Figures reflect structured campaign tracking telemetry implemented during the 6-month engagement window.",
  },
  {
    slug: "jewelskart-india-digital-commerce",
    company: "Jewelskart India",
    industry: "Jewellery & E-Commerce",
    focus: "Search Discovery & High-Trust Commerce Conversion",
    shortDescription:
      "Full-funnel commerce growth combining mobile storefront speed improvements, technical SEO, and intent-driven product ads.",
    services: ["Technical SEO", "Shopping Feeds", "Meta Remarketing", "CRO"],
    challenge:
      "Shoppers discovering jewellery collections on mobile needed faster catalog browsing and stronger trust signals before completing high-value purchases.",
    approach:
      "PTS paired storefront UX enhancements with structured product schema, high-intent search ads, and dynamic remarketing for returning browsers.",
    highlights: [
      {
        title: "Mobile Catalog Optimization",
        description:
          "Improved product image delivery and category navigation clarity across mobile shopping journeys.",
      },
      {
        title: "Structured Product SEO",
        description:
          "Organized collection titles, metadata, and internal linking for long-tail jewellery search discovery.",
      },
      {
        title: "Dynamic Remarketing Loops",
        description:
          "Re-engaged high-intent product viewers with curated collection carousels and trust messaging.",
      },
      {
        title: "Checkout Friction Audit",
        description:
          "Simplified inquiry and checkout confirmation steps for hesitant first-time online buyers.",
      },
    ],
    campaignResults: [
      { label: "Inbound Store Sessions", value: "1,120+", change: "+44%" },
      { label: "Product Inquiries", value: "285", change: "+31%" },
      { label: "Return Shopper Rate", value: "27%", change: "+11%" },
      { label: "Core Channels Active", value: "4", change: "Unified" },
    ],
    monthlyPerformance: [
      { month: "Mar", leads: 32 },
      { month: "Apr", leads: 39 },
      { month: "May", leads: 45 },
      { month: "Jun", leads: 51 },
      { month: "Jul", leads: 56 },
      { month: "Aug", leads: 62 },
    ],
    leadSources: [
      { source: "Google Shopping & Search", percentage: 41 },
      { source: "Meta Catalog Ads", percentage: 33 },
      { source: "Organic Search", percentage: 18 },
      { source: "WhatsApp Concierge", percentage: 8 },
    ],
    resultNote:
      "Attribution combines product inquiry submissions and assisted storefront checkout events.",
  },
  {
    slug: "shubh-interiors-turnkey-pipeline",
    company: "Shubh Interiors",
    industry: "Interior & Architecture",
    focus: "Turnkey Residential & Commercial Lead Pipeline",
    shortDescription:
      "Editorial portfolio positioning paired with targeted local search and Meta consultation campaigns for turnkey interior projects.",
    services: ["Portfolio UX", "Local SEO", "Meta Ads", "Lead Qualification"],
    challenge:
      "Prospective homeowners and office managers needed clear proof of turnkey execution before booking a design consultation.",
    approach:
      "PTS launched a structured portfolio website showcasing completed spaces and paired it with local Pune search visibility and targeted consultation ads.",
    highlights: [
      {
        title: "Turnkey Portfolio Architecture",
        description:
          "Presented residential and commercial interiors with clear scope, materials, and aesthetic continuity.",
      },
      {
        title: "Scope-First Consultation Form",
        description:
          "Captured property size, location, and desired timeline upfront to improve call readiness.",
      },
      {
        title: "Local Search Authority",
        description:
          "Optimized regional service pages and Google Business presence for turnkey interior queries.",
      },
      {
        title: "Visual Showcase Campaigns",
        description:
          "Deployed real project walkthrough reels across Instagram and Facebook targeting new homeowners.",
      },
    ],
    campaignResults: [
      { label: "Design Consultations", value: "168", change: "+35%" },
      { label: "Commercial Briefs", value: "42", change: "+22%" },
      { label: "Qualified Lead Ratio", value: "64%", change: "+15%" },
      { label: "Primary Geography", value: "Pune", change: "Focused" },
    ],
    monthlyPerformance: [
      { month: "Mar", leads: 18 },
      { month: "Apr", leads: 23 },
      { month: "May", leads: 27 },
      { month: "Jun", leads: 31 },
      { month: "Jul", leads: 33 },
      { month: "Aug", leads: 36 },
    ],
    leadSources: [
      { source: "Meta Visual Campaigns", percentage: 44 },
      { source: "Google Local Search", percentage: 31 },
      { source: "Website Portfolio", percentage: 16 },
      { source: "WhatsApp Direct", percentage: 9 },
    ],
  },
  {
    slug: "delight-properties-acquisition-funnel",
    company: "Delight Properties",
    industry: "Real Estate & Advisory",
    focus: "Multi-Project Inquiry & Advisory Attribution",
    shortDescription:
      "Centralized property inquiry capture across search, social, and advisory referrals to eliminate lost buyer leads.",
    services: ["Search Marketing", "CRM Workflows", "Web Portal", "Analytics"],
    challenge:
      "Managing enquiries across multiple residential developments simultaneously led to uneven follow-ups and limited source reporting.",
    approach:
      "PTS unified property inquiry forms, campaign UTM tagging, and follow-up reminders so advisors prioritized active buyers reliably.",
    highlights: [
      {
        title: "Unified Inquiry Capture",
        description:
          "Consolidated website, ad lead forms, and WhatsApp enquiries into one structured queue.",
      },
      {
        title: "Campaign UTM Discipline",
        description:
          "Tracked exact project and ad-set origin for every incoming buyer inquiry.",
      },
      {
        title: "Follow-Up Cadence",
        description:
          "Structured reminder milestones from initial call through site visit and closure.",
      },
      {
        title: "Regional Keyword Coverage",
        description:
          "Expanded high-intent micro-market search visibility across growing Pune corridors.",
      },
    ],
    campaignResults: [
      { label: "Tracked Property Leads", value: "290+", change: "+33%" },
      { label: "Advisor Follow-Up Rate", value: "96%", change: "+26%" },
      { label: "Active Micro-Markets", value: "6", change: "Expanded" },
      { label: "Pipeline Clarity", value: "End-to-End", change: "CRM Ready" },
    ],
    monthlyPerformance: [
      { month: "Mar", leads: 31 },
      { month: "Apr", leads: 39 },
      { month: "May", leads: 46 },
      { month: "Jun", leads: 52 },
      { month: "Jul", leads: 58 },
      { month: "Aug", leads: 64 },
    ],
    leadSources: [
      { source: "Google Ads", percentage: 45 },
      { source: "Meta Ads", percentage: 29 },
      { source: "Organic Website", percentage: 15 },
      { source: "WhatsApp & Referrals", percentage: 11 },
    ],
  },
];
