import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import realEstateImg from "@/assets/real-estate.png";
import healthcareImg from "@/assets/healthcare.png";
import retailImg from "@/assets/retail-ecommerce.png";
import manufacturingImg from "@/assets/manufacturing.png";
import educationImg from "@/assets/education.png";
import financeImg from "@/assets/finance.png";
import fashionImg from "@/assets/fashion.png";
import mediaImg from "@/assets/digital-marketing.png";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

interface IndustryProductLink {
  label: string;
  href: string;
}

interface IndustryItem {
  id: string;
  code: string;
  name: string;
  icon: string;
  headline: string;
  challenges: string;
  summary: string;
  solutions: string[];
  recommendedProductsAndServices: IndustryProductLink[];
  clients: string;
  route: string;
}

const INDUSTRIES: IndustryItem[] = [
  {
    id: "real-estate",
    code: "01",
    name: "Real Estate",
    icon: realEstateImg,
    headline: "Property showcases, buyer CRM routing & project inquiry funnels.",
    challenges:
      "Developers and brokerages lose qualified buyers when listings lack fast visual navigation, WhatsApp/web leads scatter across spreadsheets, and site-visit follow-ups stall.",
    summary:
      "We help developers, brokerages, and interiors firms present properties with architectural authority while capturing qualified enquiries straight into structured sales workflows.",
    solutions: [
      "Interactive property showcase & project inquiry portals",
      "Automated residential & commercial buyer CRM pipelines",
      "Commercial workspace leasing & loan facilitation support",
    ],
    recommendedProductsAndServices: [
      { label: "PTS CRM Suite", href: "/products/crm" },
      { label: "Real Estate Support", href: "/business/real-estate" },
      { label: "Website Development", href: "/business/website-development" },
    ],
    clients: "Delight Properties · Vistabella Realty · PNG Properties",
    route: "/business/real-estate",
  },
  {
    id: "healthcare",
    code: "02",
    name: "Healthcare",
    icon: healthcareImg,
    headline: "Patient trust portals, clinic scheduling & reliable cloud infrastructure.",
    challenges:
      "Clinics and wellness practices struggle with manual appointment bookings, low local search visibility, and fragmented consultation records.",
    summary:
      "Clean, reassuring digital portals for clinics, fitness studios, and healthcare providers with structured appointment requests and dependable hosting.",
    solutions: [
      "Patient appointment scheduling & consultation intake forms",
      "Local SEO visibility for multi-specialty clinics & studios",
      "Secure cloud hosting & inquiry privacy hardening",
    ],
    recommendedProductsAndServices: [
      { label: "Website Development", href: "/business/website-development" },
      { label: "Cloud & Security", href: "/it/cloud" },
      { label: "Book Appointment Tech", href: "/appointment" },
    ],
    clients: "Sonsurkar Fitness Forever · Healthcare & Wellness Practices",
    route: "/business/website-development",
  },
  {
    id: "education",
    code: "03",
    name: "Education",
    icon: educationImg,
    headline: "Admissions portals, LMS delivery & counselor inquiry tracking.",
    challenges:
      "Institutions and academies often juggle disconnected student admission spreadsheets alongside manual batch coordination and outdated course pages.",
    summary:
      "Modern institutional websites paired with our Learning Management System (LMS) and CRM inquiry tracking so counselors and educators never miss a cohort.",
    solutions: [
      "White-label LMS with video lessons, quizzes & certificates",
      "Counselor lead management & student inquiry CRM",
      "Institutional brand positioning & admissions marketing",
    ],
    recommendedProductsAndServices: [
      { label: "PTS LMS Platform", href: "/products/lms" },
      { label: "PTS CRM Suite", href: "/products/crm" },
      { label: "Digital Marketing", href: "/business/digital-marketing" },
    ],
    clients: "Swami Vivekananda School · Academies & Training Institutes",
    route: "/products/lms",
  },
  {
    id: "ecommerce",
    code: "04",
    name: "E-commerce",
    icon: retailImg,
    headline: "Catalog architecture paired with automated GST billing & retention.",
    challenges:
      "Online retail brands face slow mobile pages, cart abandonment, inconsistent inventory counts, and manual GST invoice reconciliation.",
    summary:
      "Scalable commerce ecosystems integrating responsive storefronts, catalog filters, automated GST invoicing, and acquisition campaigns.",
    solutions: [
      "Mobile-first product catalog & fast checkout engineering",
      "Automated GST invoice generation & payment reconciliation",
      "Google Shopping & Meta performance acquisition funnels",
    ],
    recommendedProductsAndServices: [
      { label: "Billing System (BIS)", href: "/products/billing" },
      { label: "Website Development", href: "/business/website-development" },
      { label: "Digital Marketing", href: "/business/digital-marketing" },
    ],
    clients: "Jewelskart India · Al Buraak Fashion · Rajlaxmi Jewellers",
    route: "/products/billing",
  },
  {
    id: "manufacturing",
    code: "05",
    name: "Manufacturing",
    icon: manufacturingImg,
    headline: "Unified ERP inventory, procurement & B2B buyer portals.",
    challenges:
      "Industrial units rely on disconnected warehouse spreadsheets, delayed purchase approvals, and static company brochures that underperform in B2B RFQs.",
    summary:
      "Connected operational systems linking raw material inventory, purchase orders, HR/payroll workflows, and modern B2B corporate web portals.",
    solutions: [
      "Modular ERP for inventory, warehouse & procurement control",
      "B2B corporate profile websites & tender documentation",
      "Role-based operations dashboards & hiring support",
    ],
    recommendedProductsAndServices: [
      { label: "PTS ERP Suite", href: "/products/erp" },
      { label: "Software Solutions", href: "/business/software-development" },
      { label: "Hiring Support", href: "/business/support-hiring" },
    ],
    clients: "Samarth Bags · Risepac LLP · Industrial Partners",
    route: "/products/erp",
  },
  {
    id: "finance",
    code: "06",
    name: "Finance",
    icon: financeImg,
    headline: "Credible digital authority, compliance readiness & automated billing.",
    challenges:
      "Financial consultants and advisory practices require impeccable institutional credibility, secure lead capture, and structured recurring client invoicing.",
    summary:
      "Security-conscious web portals, company incorporation assistance, GST billing automation, and financial credibility design built for advisory teams.",
    solutions: [
      "Company registration & statutory setup documentation",
      "Automated recurring retainer billing & client ledgers",
      "OWASP-conscious web portals & role-scoped access",
    ],
    recommendedProductsAndServices: [
      { label: "Company Registration", href: "/business/company-registration" },
      { label: "Billing System (BIS)", href: "/products/billing" },
      { label: "Cybersecurity Audit", href: "/it/cybersecurity" },
    ],
    clients: "Pawar Wealth Solutions · Financial Consultants",
    route: "/business/company-registration",
  },
  {
    id: "fashion",
    code: "07",
    name: "Fashion",
    icon: fashionImg,
    headline: "High-trust brand identity, lookbooks & direct commerce.",
    challenges:
      "Apparel and lifestyle labels need distinctive visual identity to stand out while keeping mobile collection pages fast during seasonal drops.",
    summary:
      "End-to-end apparel storefronts, editorial lookbooks, brand guidelines, and paid social campaigns crafted to convert visual discovery into orders.",
    solutions: [
      "Visual brand identity, typography & packaging collateral",
      "Fast seasonal collection & mobile checkout storefronts",
      "Continuous technical support & seasonal drop updates",
    ],
    recommendedProductsAndServices: [
      { label: "Branding & Design", href: "/business/branding" },
      { label: "Website Development", href: "/business/website-development" },
      { label: "Social Media Growth", href: "/products/growth/social-media" },
    ],
    clients: "Celeb Fashion · Al Buraak Fashion · Tiksha's",
    route: "/business/branding",
  },
  {
    id: "media",
    code: "08",
    name: "Media",
    icon: mediaImg,
    headline: "Experiential showcases, content engines & creative brand platforms.",
    challenges:
      "Event producers, hospitality venues, and media brands struggle with sluggish generic templates that dilute atmosphere and fail to capture direct bookings.",
    summary:
      "Motion-led showcase platforms, editorial content strategy, social community engines, and reliable backend engineering for high-visibility media brands.",
    solutions: [
      "Interactive motion showcases & direct event booking flows",
      "Cross-channel social media & content marketing engines",
      "Brand visual systems & continuous platform upkeep",
    ],
    recommendedProductsAndServices: [
      { label: "Content Strategy", href: "/products/growth/content-strategy" },
      { label: "Digital Marketing", href: "/business/digital-marketing" },
      { label: "Case Studies", href: "/case-studies" },
    ],
    clients: "Zarinova Events · Baba Reeba Club · Kirtinail Studio",
    route: "/business/digital-marketing",
  },
];

export default function IndustriesSection() {
  const [selectedId, setSelectedId] = useState<string>(INDUSTRIES[0].id);
  const active = INDUSTRIES.find((i) => i.id === selectedId) ?? INDUSTRIES[0];

  return (
    <section
      id="industries"
      className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
      <AmbientCyanField />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="06A"
          label="Industry Verticals"
          theme="dark"
          rightLabel="8 Specialized Sectors"
        />

        <SectionHeader
          eyebrow="Domain Architecture"
          title="Sector Fluency Across"
          editorialAccent="8 High-Growth Industries."
          description="Select any vertical below to examine domain challenges, tailored PTS digital blueprints, and specialized software & consulting tracks."
          theme="dark"
          rightSlot={
            <Link
              to="/trusted-business-partners"
              className="pts-btn-secondary-dark text-xs"
            >
              <span>Explore Partner Brands</span>
              <ArrowUpRight className="h-4 w-4 text-[#00D9FF]" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Sector Grid Selector */}
          <StaggerGrid
            role="tablist"
            aria-label="PTS industry verticals"
            onKeyDown={(e) => {
              const currentIdx = INDUSTRIES.findIndex((i) => i.id === selectedId);
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                const next = INDUSTRIES[(currentIdx + 1) % INDUSTRIES.length];
                setSelectedId(next.id);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                const prev =
                  INDUSTRIES[
                    (currentIdx - 1 + INDUSTRIES.length) % INDUSTRIES.length
                  ];
                setSelectedId(prev.id);
              }
            }}
            className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2"
          >
            {INDUSTRIES.map((industry) => {
              const isSelected = industry.id === selectedId;
              return (
                <StaggerItem key={industry.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(industry.id)}
                    className={`group relative flex min-h-[82px] w-full items-center gap-3.5 overflow-hidden rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                      isSelected
                        ? "border-[#00D9FF]/80 bg-[#0B192B] shadow-[0_18px_42px_rgba(4,10,19,0.75)]"
                        : "border-[#14283D] bg-[#040A13]/80 hover:border-[#3478F6]/60 hover:bg-[#081322]"
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="pts-hairline-cyan absolute inset-x-0 top-0 h-[2px]"
                      />
                    )}
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border p-2 transition-colors ${
                        isSelected
                          ? "border-[#00D9FF]/50 bg-[#040A13]"
                          : "border-[#14283D] bg-[#0B192B]"
                      }`}
                    >
                      <img
                        src={industry.icon}
                        alt={industry.name}
                        className="pts-img-crisp h-full w-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`block font-mono text-xs font-semibold uppercase tracking-[0.12em] tabular-nums ${
                          isSelected ? "text-[#00D9FF]" : "text-[#35E6FF]"
                        }`}
                      >
                        Sector {industry.code}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-sm font-bold text-[#F7F9FC] sm:text-base">
                        {industry.name}
                      </span>
                    </div>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Active Sector Dossier */}
          <RevealBlock direction="right" delay={0.08} className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <SpotlightFrame
                  theme="dark"
                  className="pts-glass-dark relative flex flex-col justify-between overflow-hidden p-6 sm:p-9"
                >
                  <ArchitecturalCorners theme="dark" />
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#14283D] pb-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#00D9FF]/35 bg-[#040A13] p-2.5">
                          <img
                            src={active.icon}
                            alt={active.name}
                            loading="lazy"
                            decoding="async"
                            className="pts-img-crisp h-full w-full object-contain"
                          />
                        </div>
                        <div>
                          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF] tabular-nums">
                            Vertical {active.code} · Active Dossier
                          </p>
                          <h3 className="font-display text-2xl font-bold text-[#F7F9FC] sm:text-[28px]">
                            {active.name}
                          </h3>
                        </div>
                      </div>

                      <span className="font-editorial text-4xl italic text-[#00D9FF]/25 tabular-nums">
                        {active.code}
                      </span>
                    </div>

                    <p className="mt-5 font-editorial text-xl italic leading-snug text-[#35E6FF]">
                      {active.headline}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#C5D0DC]">
                      {active.summary}
                    </p>

                    {/* Industry Challenge */}
                    <div className="mt-5 rounded-xl border border-[#14283D] bg-[#040A13]/85 p-4 sm:p-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                        Operational Challenge
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#C5D0DC]">
                        {active.challenges}
                      </p>
                    </div>

                    {/* Relevant PTS Solutions */}
                    <div className="mt-5 space-y-2.5 border-t border-[#14283D] pt-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                        Tailored PTS Solutions
                      </p>
                      {active.solutions.map((item) => (
                        <div key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#35E6FF]" />
                          <span className="text-sm leading-relaxed text-[#F7F9FC]/90">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Suitable Products & Services */}
                    <div className="mt-5 border-t border-[#14283D] pt-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C5D0DC]">
                        Recommended Software &amp; Practices
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {active.recommendedProductsAndServices.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E3A5F] bg-[#040A13] px-3.5 py-2 text-xs font-medium text-[#F7F9FC] transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF]"
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight className="h-3 w-3 text-[#00D9FF]" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl border border-[#14283D] bg-[#040A13]/90 px-4 py-3.5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C5D0DC]">
                        Representative Sector Experience
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#35E6FF]">
                        {active.clients}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#14283D] pt-5">
                    <Link
                      to={active.route}
                      className="pts-btn-cyan text-xs"
                    >
                      <span>Explore {active.name} Solution</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    <Link
                      to="/contact"
                      className="pts-link-underline inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5D0DC] transition-colors hover:text-[#35E6FF] whitespace-nowrap"
                    >
                      <span>Enquire for {active.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </SpotlightFrame>
              </motion.article>
            </AnimatePresence>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
