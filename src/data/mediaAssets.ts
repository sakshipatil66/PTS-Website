import ptsCorporateHqDesktop from "@/assets/images/pts_corporate_hq_desktop_1796199302200.jpg";
import ptsCorporateHqMobile from "@/assets/images/pts_corporate_hq_mobile_1796199302626.jpg";

export const HERO_VIDEO = {
  desktopSrc: "/media/videos/hero-engineering-desktop.mp4",
  mobileSrc: "/media/videos/hero-engineering-mobile.mp4",
  poster: "/media/photos/hero/hero-engineering-poster.jpg",
  caption:
    "Pawar Technology Services — Engineering, Business Consulting & Enterprise Platforms",
  buildingDesktopSrc: "",
  buildingMobileSrc: "",
  buildingPoster: ptsCorporateHqDesktop,
  buildingMobilePoster: ptsCorporateHqMobile,
  collaborationSrc: "/media/videos/hero-collaboration-desktop.mp4",
  collaborationMobileSrc: "/media/videos/hero-collaboration-mobile.mp4",
  collaborationPoster: "/media/photos/hero/hero-collaboration-poster.jpg",
  cloudDesktopSrc: "/media/videos/hero-cloud-desktop.mp4",
  cloudMobileSrc: "/media/videos/hero-cloud-mobile.mp4",
  infrastructureDesktopSrc: "/media/videos/hero-infrastructure-desktop.mp4",
  infrastructureMobileSrc: "/media/videos/hero-infrastructure-mobile.mp4",
} as const;

export const PRODUCT_WALKTHROUGH_VIDEOS = {
  crm: {
    src: "/assets/pts/videos/crm-walkthrough.mp4",
    poster: "/media/photos/products/software-code.jpg",
    label: "PTS CRM Platform Walkthrough",
  },
  erp: {
    src: "/assets/pts/videos/erp-walkthrough.mp4",
    poster: "/image/ERP.png",
    label: "PTS Enterprise ERP Walkthrough",
  },
  bs: {
    src: "/assets/pts/videos/billing-walkthrough.mp4",
    poster: "/image/Billing.jpg",
    label: "PTS Billing & Invoice System (BIS) Walkthrough",
  },
} as const;

export const MEDIA_PHOTOS = {
  about: {
    brightOffice: "/media/photos/about/bright-conference.jpg",
    ptsCultureOne: "/assets/pts/company/pts-engineering-desk-1.jpg",
    ptsCultureTwo: "/assets/pts/company/pts-engineering-desk-2.jpg",
    ptsCultureThree: "/media/generated/pts-tower-hero.jpg",
    ptsTeamGroup: "/assets/pts/company/pts-team-group.jpg",
    rahulFounder: "/image/Empol/rahul.png",
  },
  cinematic: {
    conceptualNetwork: "/media/generated/pts-network-environment.jpg",
    conceptualTower: "/media/generated/pts-tower-hero.jpg",
  },
  generated: {
    bankingAdvisory: "/media/generated/pts-banking-advisory.jpg",
    digitalStudio: "/media/generated/pts-digital-studio.jpg",
    edtechCampus: "/media/generated/pts-edtech-campus.jpg",
    growthPipeline: "/media/generated/pts-growth-pipeline.jpg",
    healthcareDigital: "/media/generated/pts-healthcare-digital.jpg",
    industrialMfg: "/media/generated/pts-industrial-mfg.jpg",
  },
  office: {
    careersHub: "/media/photos/office/coworking-collaboration.jpg",
    contactBriefing: "/media/photos/office/meeting-executive.jpg",
    ctaTower: "/media/photos/office/twilight-tower.jpg",
    whyPtsWorkspace: "/media/photos/office/desktop-workstation.jpg",
  },
  portfolio: {
    banner: "/media/photos/portfolio/typing-engineer.jpg",
    boardroom: "/media/photos/about/conference-glass.jpg",
    brandingLogo: "/image/branding/logo-design.png",
    brandingProfile: "/media/photos/services/uiux-design.jpg",
    engineerTesting: "/media/photos/portfolio/hardware-tech.jpg",
    jewelskart: "/image/jewelskart.png",
    vistabellaRealty: "/image/brand/Vistabella Realty.png",
    zarinova: "/image/brand/Z.png",
  },
  products: {
    billingPreview: "/image/Billing.jpg",
    crmPreview: "/image/LMS.jpg",
    erpPreview: "/image/ERP.png",
    lmsPreview: "/media/generated/pts-edtech-campus.jpg",
    mobilePlatform: "/media/photos/products/mobile-platform.jpg",
    startupStudio: "/media/photos/products/open-desks.jpg",
    suiteBanner: "/media/photos/products/software-code.jpg",
  },
  services: {
    branding: "/media/photos/services/uiux-design.jpg",
    cloud: "/media/photos/office/server-infrastructure.jpg",
    consulting: "/media/photos/services/business-consulting.jpg",
    cybersecurity: "/media/photos/services/cybersecurity-ops.jpg",
    devops: "/media/photos/office/server-infrastructure.jpg",
    digitalMarketing: "/media/generated/pts-digital-studio.jpg",
    hiring: "/media/photos/services/hiring-interview.jpg",
    leadGen: "/media/generated/pts-growth-pipeline.jpg",
    loans: "/media/generated/pts-banking-advisory.jpg",
    realEstate: "/media/photos/about/corporate-hq.jpg",
    registration: "/media/photos/services/company-registration.jpg",
    softwareDev: "/media/photos/services/coding-workstation.jpg",
    uiuxDesign: "/media/photos/services/uiux-design.jpg",
    websiteDev: "/media/photos/services/web-engineering.jpg",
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
    image: "/image/Empol/rahul.png",
    bio: "Leads business architecture, strategic consulting, and client delivery oversight across software, web engineering, and 360-degree business transformation in Pune.",
    linkedin: "https://www.linkedin.com/company/pawar-technology-services/",
    isCutout: false,
  },
  {
    id: "chetan-pawar",
    name: "Chetan Pawar",
    designation: "Capital Partner",
    department: "Directors",
    image: "/assets/pts/team/chetan-pawar.jpg",
    bio: "Oversees strategic capital alignment, partner alliances, commercial advisory, and operational expansion for PTS business verticals.",
    linkedin: "https://www.linkedin.com/company/pawar-technology-services/",
    isCutout: false,
  },
  {
    id: "dhanashree-parale",
    name: "Dhanashree Parale",
    designation: "Project & Operations Manager",
    department: "Management",
    image: "/assets/pts/team/dhanashree-parale.png",
    bio: "Coordinates cross-functional delivery sprints, client milestones, and quality handoffs between engineering, design, and advisory teams.",
    isCutout: true,
  },
  {
    id: "samina-begum",
    name: "Samina Begum",
    designation: "HR & Talent Lead",
    department: "Management",
    image: "/assets/pts/team/samina-begum.jpg",
    bio: "Manages talent acquisition, hiring advisory workflows, onboarding operations, and partner recruitment pipelines.",
    isCutout: false,
  },
  {
    id: "faizan-sheikh",
    name: "Faizan Sheikh",
    designation: "Senior Full-Stack Developer",
    department: "Web & Software",
    image: "/assets/pts/team/faizan-sheikh.png",
    bio: "Architects scalable React, Node.js, and database-driven web platforms, custom CRM/ERP modules, and production APIs.",
    isCutout: true,
  },
  {
    id: "kunal-pawar",
    name: "Kunal Pawar",
    designation: "Software & Systems Engineer",
    department: "Web & Software",
    image: "/assets/pts/team/kunal-pawar.png",
    bio: "Builds custom business software integrations, GST billing automation workflows, and backend reliability tooling.",
    isCutout: true,
  },
  {
    id: "swapnil-gunake",
    name: "Swapnil Gunake",
    designation: "Frontend & UI Developer",
    department: "Web & Software",
    image: "/assets/pts/team/swapnil-gunake.png",
    bio: "Crafts responsive web interfaces, interactive brand showcases, and conversion-focused frontend experiences.",
    isCutout: true,
  },
  {
    id: "tushar-goswami",
    name: "Tushar Goswami",
    designation: "Digital Marketing Lead",
    department: "Digital Marketing",
    image: "/assets/pts/team/tushar-goswami.jpg",
    bio: "Drives search visibility, Google & Meta performance campaigns, analytics attribution, and lead pipeline growth.",
    isCutout: false,
  },
];
