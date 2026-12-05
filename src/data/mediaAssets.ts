export const HERO_VIDEO = {
  buildingDesktopSrc: "/media/videos/hero-pts-building-desktop.mp4",
  buildingMobileSrc: "/media/videos/hero-pts-building-mobile.mp4",
  buildingPoster: "/media/photos/hero/hero-pts-building-poster.jpg",
  buildingMobilePoster: "/media/photos/hero/hero-pts-building-mobile-poster.jpg",
  desktopSrc: "/media/videos/hero-engineering-desktop.mp4",
  mobileSrc: "/media/videos/hero-engineering-mobile.mp4",
  poster: "/media/photos/hero/hero-engineering-poster.jpg",
  cloudDesktopSrc: "/media/videos/hero-cloud-desktop.mp4",
  cloudMobileSrc: "/media/videos/hero-cloud-mobile.mp4",
  infrastructureDesktopSrc: "/media/videos/hero-infrastructure-desktop.mp4",
  infrastructureMobileSrc: "/media/videos/hero-infrastructure-mobile.mp4",
  collaborationSrc: "/media/videos/hero-collaboration-desktop.mp4",
  collaborationPoster: "/media/photos/hero/hero-collaboration-poster.jpg",
} as const;

export const PRODUCT_WALKTHROUGH_VIDEOS = {
  crm: {
    src: "/assets/pts/videos/crm-walkthrough.mp4",
    poster: "/image/Cover-Image.jpg",
    label: "PTS CRM · Lead & Pipeline Walkthrough",
  },
  erp: {
    src: "/assets/pts/videos/erp-walkthrough.mp4",
    poster: "/image/ERP.png",
    label: "PTS ERP · Operations & Inventory Walkthrough",
  },
  bs: {
    src: "/assets/pts/videos/billing-walkthrough.mp4",
    poster: "/image/Billing.jpg",
    label: "PTS BIS · GST Billing & Invoicing Walkthrough",
  },
} as const;

export const MEDIA_PHOTOS = {
  about: {
    ptsTeamGroup: "/assets/pts/company/pts-team-group.jpg",
    rahulFounder: "/assets/pts/team/rahul-pawar.jpg",
    ptsCultureOne: "/assets/pts/company/pts-engineering-desk-1.jpg",
    ptsCultureTwo: "/assets/pts/company/pts-engineering-desk-2.jpg",
    ptsCultureThree: "/assets/pts/branding/pts-brand-banner.png",
    brightOffice: "/media/photos/about/bright-conference.jpg",
  },
  office: {
    whyPtsWorkspace: "/media/photos/about/office-workspace.jpg",
    ctaTower: "/media/photos/office/twilight-tower.jpg",
    careersHub: "/media/photos/office/coworking-collaboration.jpg",
    contactBriefing: "/media/photos/office/meeting-executive.jpg",
  },
  services: {
    websiteDev: "/media/photos/services/web-engineering.jpg",
    softwareDev: "/media/photos/services/coding-workstation.jpg",
    uiuxDesign: "/media/photos/services/uiux-design.jpg",
    digitalMarketing: "/media/photos/services/data-analytics.jpg",
    branding: "/image/branding-hero.jpg",
    registration: "/media/photos/services/company-registration.jpg",
    hiring: "/media/photos/services/hiring-interview.jpg",
    devops: "/media/photos/services/cloud-datacenter.jpg",
    cybersecurity: "/media/photos/services/cybersecurity-ops.jpg",
    cloud: "/media/photos/office/server-infrastructure.jpg",
    consulting: "/media/photos/services/business-consulting.jpg",
    loans: "/image/loan-consultation.jpeg",
    realEstate: "/image/real-estate-support.jpg",
    leadGen: "/media/generated/pts-growth-pipeline.jpg",
  },
  products: {
    crmPreview: "/image/Cover-Image.jpg",
    erpPreview: "/image/ERP.png",
    billingPreview: "/image/Billing.jpg",
    lmsPreview: "/image/LMS.jpg",
    suiteBanner: "/media/photos/products/software-code.jpg",
    startupStudio: "/media/photos/products/open-desks.jpg",
    mobilePlatform: "/media/photos/products/mobile-platform.jpg",
  },
  portfolio: {
    banner: "/media/photos/portfolio/hardware-tech.jpg",
    boardroom: "/media/photos/about/conference-glass.jpg",
    jewelskart: "/image/jewelskart.png",
    zarinova: "/image/brand/Z.png",
    vistabellaRealty: "/image/brand/Vistabella Realty.png",
    brandingProfile: "/image/branding/portfolio-company-profile.jpg",
    brandingLogo: "/image/branding/portfolio-logo-design.jpg",
    engineerTesting: "/media/photos/portfolio/typing-engineer.jpg",
  },
  generated: {
    industrialMfg: "/media/generated/pts-industrial-mfg.jpg",
    bankingAdvisory: "/media/generated/pts-banking-advisory.jpg",
    healthcareDigital: "/media/generated/pts-healthcare-digital.jpg",
    digitalStudio: "/media/generated/pts-digital-studio.jpg",
    growthPipeline: "/media/generated/pts-growth-pipeline.jpg",
  },
} as const;

export interface VerifiedTeamMember {
  id: string;
  name: string;
  designation: string;
  department:
    | "Directors"
    | "Management"
    | "Web & Software"
    | "Digital Marketing";
  image: string;
  bio: string;
  linkedin?: string;
  isCutout?: boolean;
}

export const VERIFIED_PTS_TEAM: VerifiedTeamMember[] = [
  {
    id: "rahul-pawar",
    name: "Rahul Pawar",
    designation: "Founder & Managing Director",
    department: "Directors",
    image: "/assets/pts/team/rahul-pawar.jpg",
    bio: "Leads overall business architecture, custom CRM/ERP software engineering, and strategic client delivery at Pawar Technology Services in Pune.",
    linkedin: "https://www.linkedin.com/company/pawar-technology-services/",
    isCutout: false,
  },
  {
    id: "chetan-pawar",
    name: "Chetan Pawar",
    designation: "Co-Founder & Capital Partner",
    department: "Directors",
    image: "/assets/pts/team/chetan-pawar.jpg",
    bio: "Oversees capital planning, strategic business partnerships, commercial setup advisory, and operational expansion across Pune client engagements.",
    linkedin: "https://www.linkedin.com/company/pawar-technology-services/",
    isCutout: false,
  },
  {
    id: "samina-begum",
    name: "Samina Begum",
    designation: "Operations & Delivery Manager",
    department: "Management",
    image: "/assets/pts/team/samina-begum.jpg",
    bio: "Coordinates client milestones, cross-functional sprint schedules, onboarding governance, and day-to-day delivery quality across teams.",
    isCutout: false,
  },
  {
    id: "dhanashree-parale",
    name: "Dhanashree Parale",
    designation: "Project Coordinator & HR Lead",
    department: "Management",
    image: "/assets/pts/team/dhanashree-parale.png",
    bio: "Manages talent coordination, hiring workflows, client communication cadences, and administrative alignment in Camp, Pune.",
    isCutout: true,
  },
  {
    id: "faizan-sheikh",
    name: "Faizan Sheikh",
    designation: "Full-Stack Software Engineer",
    department: "Web & Software",
    image: "/assets/pts/team/faizan-sheikh.png",
    bio: "Engineers responsive React and Node.js web platforms, custom business portals, and scalable API integrations.",
    isCutout: true,
  },
  {
    id: "swapnil-gunake",
    name: "Swapnil Gunake",
    designation: "Senior Web & Systems Developer",
    department: "Web & Software",
    image: "/assets/pts/team/swapnil-gunake.png",
    bio: "Builds modular enterprise interfaces, CRM/ERP workflow modules, and performance-optimized frontend architecture.",
    isCutout: true,
  },
  {
    id: "kunal-pawar",
    name: "Kunal Pawar",
    designation: "Software & QA Engineer",
    department: "Web & Software",
    image: "/assets/pts/team/kunal-pawar.png",
    bio: "Supports application engineering, functional QA verification, billing module testing, and production release stability.",
    isCutout: true,
  },
  {
    id: "tushar-goswami",
    name: "Tushar Goswami",
    designation: "Digital Marketing & Growth Lead",
    department: "Digital Marketing",
    image: "/assets/pts/team/tushar-goswami.jpg",
    bio: "Drives technical SEO, Google & Meta performance campaigns, lead attribution dashboards, and brand growth strategies.",
    isCutout: false,
  },
];
