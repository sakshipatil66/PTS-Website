import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  ImageReveal,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  Cloud,
  Code2,
  FileCheck2,
  Landmark,
  Layers,
  Megaphone,
  Palette,
  Plus,
  Search,
  ShieldCheck,
  Terminal,
  Users,
  X,
} from "lucide-react";
import { handleTablistKeyDown } from "@/lib/validation";

const ALL_SERVICES = [
  {
    category: "Engineering",
    badge: "Web & Mobile",
    title: "Website & App Development",
    description:
      "High-performance business websites, web portals, React & Next.js apps, and mobile solutions built for speed and usability.",
    features: [
      "Responsive Website Development",
      "React & Next.js Web Apps",
      "Mobile App Development",
      "API & Payment Integrations",
      "Technical SEO Foundation",
      "Ongoing Maintenance & Support",
    ],
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "REST APIs"],
    outcome:
      "Fast-loading, mobile-ready digital storefronts engineered to convert incoming visitor traffic into qualified enquiries.",
    image: MEDIA_PHOTOS.services.websiteDev,
    href: "/business/website-development",
    icon: Code2,
  },
  {
    category: "Engineering",
    badge: "Custom Software",
    title: "Software Solutions",
    description:
      "Custom CRM pipelines, ERP systems, GST-ready billing platforms, and internal workflow automation engineered for scale.",
    features: [
      "CRM & Pipeline Management",
      "ERP & Inventory Systems",
      "Automated Billing & GST",
      "Custom Internal Tools",
      "Role-Based Access Controls",
      "Team Training & Onboarding",
    ],
    tools: ["TypeScript", "Express.js", "PostgreSQL", "PTS CRM/ERP", "GST Modules", "RBAC"],
    outcome:
      "Replace disconnected spreadsheets with auditable internal portals, automated billing workflows, and centralized reporting.",
    image: MEDIA_PHOTOS.services.softwareDev,
    href: "/business/software-development",
    icon: BriefcaseBusiness,
  },
  {
    category: "Growth & Brand",
    badge: "Brand Identity",
    title: "Corporate Branding",
    description:
      "Cohesive visual identities covering logo architecture, company profiles, stationery kits, and cohesive customer touchpoints.",
    features: [
      "Custom Logo Design",
      "Company Profile Decks",
      "Business & Visiting Cards",
      "Letterheads & Invoice Templates",
      "Employee ID Card Kits",
      "Visual Brand Guidelines",
    ],
    tools: ["Figma", "Adobe Illustrator", "Identity Systems", "Print Collateral", "Pitch Decks"],
    outcome:
      "Present an unmistakable, unified corporate identity across client proposals, office signage, social channels, and web properties.",
    image: MEDIA_PHOTOS.services.branding,
    href: "/business/branding",
    icon: Palette,
  },
  {
    category: "Growth & Brand",
    badge: "Growth Marketing",
    title: "Digital Marketing",
    description:
      "Full-funnel organic SEO, Meta & Google performance campaigns, social content management, and qualified lead reporting.",
    features: [
      "Technical & Local SEO",
      "Google Business Profile Growth",
      "Meta & Google Paid Ads",
      "Social Media Management",
      "Conversion Rate Audits",
      "Monthly Lead Attribution",
    ],
    tools: ["Google Search Console", "Google Ads", "Meta Ads Manager", "GA4", "Schema.org SEO"],
    outcome:
      "Build consistent local and organic visibility paired with transparent acquisition reporting connected straight to sales intake.",
    image: MEDIA_PHOTOS.services.digitalMarketing,
    href: "/business/digital-marketing",
    icon: Megaphone,
  },
  {
    category: "Business Setup",
    badge: "Incorporation",
    title: "Company Registration",
    description:
      "Structured entity formation and documentation assistance for Private Limited, LLP, and Sole Proprietorship launches.",
    features: [
      "Private Limited Incorporation",
      "LLP Setup & Agreements",
      "Sole Proprietorship Registration",
      "Compliance Documentation Prep",
      "Application Filing Assistance",
      "Startup Advisory Checklist",
    ],
    tools: ["MCA Filing Prep", "DSC / DIN Guidance", "MOA & AOA Structuring", "MSME & GST Checklist"],
    outcome:
      "Launch a compliant Indian business entity with organized documentation, founding agreements, and clear post-incorporation steps.",
    image: MEDIA_PHOTOS.services.registration,
    href: "/business/company-registration",
    icon: FileCheck2,
  },
  {
    category: "Business Setup",
    badge: "Talent & HR",
    title: "Hiring Support",
    description:
      "Structured technical and business recruitment from role scoping and candidate sourcing to coordinated interviews and onboarding.",
    features: [
      "Role & JD Definition",
      "Targeted Candidate Sourcing",
      "Technical Resume Screening",
      "Interview Coordination",
      "Offer & Onboarding Support",
      "90-Day Replacement Assurance",
    ],
    tools: ["JD Scoping", "Structured Screening", "Technical Vetting", "Interview Scheduling"],
    outcome:
      "Reduce leadership hiring overhead by receiving pre-screened candidates matched to your team's technical and operational requirements.",
    image: MEDIA_PHOTOS.services.hiring,
    href: "/business/support-hiring",
    icon: Users,
  },
  {
    category: "Business Setup",
    badge: "Commercial Expansion",
    title: "Real Estate & Loan Assistance",
    description:
      "Commercial office sourcing in Pune & beyond paired with business loan eligibility review and bank facilitation support.",
    features: [
      "Commercial Office Search",
      "Workspace Lease Negotiation",
      "Loan Eligibility Assessment",
      "Banking & NBFC Referrals",
      "Financial Documentation Prep",
      "Expansion Planning",
    ],
    tools: ["Pune Commercial Network", "Lease Advisory", "Document Readiness", "Banking Referrals"],
    outcome:
      "Secure operational office space and organized banking referrals without delaying company growth or staffing milestones.",
    image: MEDIA_PHOTOS.services.realEstate,
    href: "/business/real-estate",
    icon: Landmark,
  },
];

const IT_PRACTICES = [
  {
    title: "Cloud Infrastructure",
    description:
      "Architecture design, AWS/GCP migrations, high-availability scaling, and automated backups.",
    href: "/it/cloud",
    icon: Cloud,
    image: MEDIA_PHOTOS.services.cloud,
  },
  {
    title: "DevOps & CI/CD",
    description:
      "Automated release pipelines, container orchestration, infrastructure-as-code, and observability.",
    href: "/it/devops",
    icon: Terminal,
    image: MEDIA_PHOTOS.services.devops,
  },
  {
    title: "Cybersecurity & QA",
    description:
      "OWASP vulnerability audits, penetration testing, API hardening, and compliance readiness.",
    href: "/it/cybersecurity",
    icon: ShieldCheck,
    image: MEDIA_PHOTOS.services.cybersecurity,
  },
];

const DELIVERY_PROCESS = [
  {
    step: "01",
    title: "Discover & Scope",
    description:
      "We align on business objectives, operational constraints, user journeys, and target timelines.",
  },
  {
    step: "02",
    title: "Architect & Design",
    description:
      "Clear information architecture, interactive prototypes, and technical blueprints signed off before build.",
  },
  {
    step: "03",
    title: "Engineer & Verify",
    description:
      "Focused iterative sprints with weekly demos, security reviews, and responsive device testing.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    description:
      "Production rollout, analytics tracking, team onboarding, and continuous post-launch optimization.",
  },
];

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [bundleServices, setBundleServices] = useState<string[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState("");

  const categories = ["All", "Engineering", "Growth & Brand", "Business Setup"];
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleServices = ALL_SERVICES.filter((s) => {
    const matchesCat =
      selectedCategory === "All" || s.category === selectedCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      s.title,
      s.badge,
      s.description,
      s.outcome,
      ...s.features,
      ...s.tools,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const toggleBundleService = (title: string) => {
    setBundleServices((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const openBookingFor = (serviceName = "") => {
    setBookingService(serviceName);
    setBookingOpen(true);
  };

  return (
    <Layout>
      <SeoHead
        title="Services | Pawar Technology Services (PTS)"
        description="Explore PTS 360-degree services: website & mobile development, custom CRM/ERP software, branding, digital marketing, company registration, hiring support, and IT infrastructure."
        path="/services"
      />

      <SubpageHero
        variant="cinematic"
        tone="electric"
        eyebrow="360° Capabilities"
        title="Technology & Business Services"
        accentTitle="Built for Real Growth."
        description="Every technical, creative, and operational capability connected inside one accountable team — eliminating handoff delays between software engineers, designers, marketers, and advisors."
        image={MEDIA_PHOTOS.services.consulting}
        imageAlt="Pawar Technology Services project strategy consulting"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
        highlights={[
          { label: "Business Practices", value: "7 Core Disciplines" },
          { label: "IT & Security", value: "Cloud · DevOps · QA" },
          { label: "Engagement", value: "Fixed Scope or Retainer" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => openBookingFor("")}
              className="pts-btn-cyan"
            >
              <span>Discuss Your Requirement</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a href="#service-directory" className="pts-btn-secondary-dark">
              Browse All Services
            </a>
          </>
        }
        rightSlot={
          <div className="pts-surface-dark p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
              Unified Delivery Desk · Pune
            </p>
            <p className="mt-1.5 font-display text-lg font-bold text-white">
              Custom Scope Bundle Builder
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#C7D2DE]">
              Combine incorporation, branding, custom software, or growth marketing below using{" "}
              <span className="font-semibold text-[#35E6FF]">Add to Scope</span>{" "}
              to generate an integrated project quotation.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-[#14283D] pt-3.5 text-left">
              <div>
                <p className="font-mono text-xs font-bold text-white">Web &amp; App</p>
                <p className="text-[11px] text-[#94A3B8]">React · Next.js</p>
              </div>
              <div>
                <p className="font-mono text-xs font-bold text-[#35E6FF]">CRM / ERP</p>
                <p className="text-[11px] text-[#94A3B8]">GST · RBAC</p>
              </div>
              <div>
                <p className="font-mono text-xs font-bold text-white">Advisory</p>
                <p className="text-[11px] text-[#94A3B8]">Setup · Hiring</p>
              </div>
            </div>
          </div>
        }
      />

      {/* Interactive Service Directory — Ivory Editorial */}
      <section
        id="service-directory"
        className="bg-ivory-editorial pts-section scroll-mt-24 text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Practice Directory"
            theme="light"
            rightLabel="7 Core Disciplines"
          />

          <SectionHeader
            eyebrow="Service Directory"
            title="Everything Your Business"
            editorialAccent="Needs Under One Roof."
            description="Filter by practice area or explore each detailed capability directly."
            theme="light"
            rightSlot={
              <div className="flex flex-col gap-3 sm:items-end">
                <div
                  role="tablist"
                  aria-label="Service categories"
                  onKeyDown={handleTablistKeyDown}
                  className="flex flex-wrap gap-2"
                >
                  {categories.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(cat)}
                        className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] sm:min-h-[40px] sm:min-w-0 ${
                          active
                            ? "border-[#00D9FF] text-[#35E6FF] shadow-sm"
                            : "border-[#D5DEE8] bg-[#FFFFFF] text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="servicesPageCatPill"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-[11px] bg-[#071525]"
                          />
                        )}
                        <span className="relative z-10">{cat}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search capabilities, React, GST..."
                    aria-label="Search PTS services"
                    className="min-h-[44px] sm:min-h-[40px] w-full rounded-xl border border-[#D5DEE8] bg-white py-1.5 pl-9 pr-11 text-sm sm:text-xs text-[#07111F] placeholder:text-[#64748B] focus:border-[#0077B6] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear service search"
                      className="absolute right-0.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-[#64748B] hover:text-[#07111F]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            }
          />

          {visibleServices.length === 0 ? (
            <div className="rounded-2xl border border-[#D5DEE8] bg-white p-10 text-center">
              <p className="font-display text-lg font-bold text-[#07111F]">
                No services match &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="pts-btn-primary mt-4 text-xs"
              >
                Show All 7 Services
              </button>
            </div>
          ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${normalizedQuery}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="space-y-8"
            >
              {visibleServices.map((service, idx) => {
              const Icon = service.icon;
              const isInBundle = bundleServices.includes(service.title);
              return (
                <RevealBlock key={service.title} delay={Math.min(idx * 0.05, 0.2)}>
                <SpotlightFrame
                  theme="light"
                  className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#D5DEE8] bg-[#FFFFFF] shadow-[0_12px_40px_rgba(7,17,31,0.05)] transition hover:border-[#0077B6] lg:grid-cols-12"
                >
                  <div
                    className={`relative flex items-center justify-center border-b border-[#E2E8F0] bg-[#071525] p-3.5 sm:p-5 lg:col-span-5 lg:border-b-0 ${
                      idx % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
                    }`}
                  >
                    <ImageReveal
                      src={service.image}
                      alt={service.title}
                      fit="cover"
                      aspectClassName="aspect-[16/10] w-full rounded-xl"
                      className="bg-[#040A13]"
                      overlayClassName="bg-gradient-to-t from-[#040A13]/40 via-transparent to-transparent"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-between p-6 sm:p-9 lg:col-span-7 ${
                      idx % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                            {service.badge}
                          </span>
                        </div>
                        <span className="font-editorial text-2xl italic text-[#0077B6]/55 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="pts-subsection-title mt-5 text-[#07111F]">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">
                        {service.description}
                      </p>

                      <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#E2E8F0] pt-5 sm:grid-cols-2">
                        {service.features.map((feat) => (
                          <div
                            key={feat}
                            className="flex items-center gap-2.5 text-sm text-[#07111F]"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3478F6]" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-4 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                            Business Outcome
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                            {service.outcome}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                            Technologies &amp; Tools
                          </p>
                          <p className="mt-1 font-mono text-xs leading-relaxed text-[#07111F]">
                            {service.tools.join(" · ")}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] pt-5">
                      <Link
                        to={service.href}
                        className="pts-btn-primary !min-h-[44px] sm:!min-h-[42px] !px-4 !text-xs whitespace-nowrap"
                      >
                        <span>Explore Service</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="pts-btn-secondary-light !min-h-[44px] sm:!min-h-[42px] !px-4 !text-xs whitespace-nowrap"
                      >
                        Request Quote
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBookingFor(service.title)}
                        className="pts-btn-secondary-light !min-h-[44px] sm:!min-h-[42px] !px-4 !text-xs whitespace-nowrap"
                      >
                        Book Call
                      </button>
                      <button
                        type="button"
                        aria-pressed={isInBundle}
                        onClick={() => toggleBundleService(service.title)}
                        className={`inline-flex min-h-[44px] sm:min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap ${
                          isInBundle
                            ? "border-[#0077B6] bg-[#071525] text-[#35E6FF]"
                            : "border-[#D5DEE8] bg-[#FAFBFD] text-[#07111F] hover:border-[#0077B6]"
                        }`}
                      >
                        {isInBundle ? (
                          <Check className="h-3.5 w-3.5 text-[#35E6FF]" />
                        ) : (
                          <Plus className="h-3.5 w-3.5 text-[#0077B6]" />
                        )}
                        <span>{isInBundle ? "In Scope Bundle" : "Add to Scope"}</span>
                      </button>
                    </div>
                  </div>
                </SpotlightFrame>
                </RevealBlock>
              );
            })}
            </motion.div>
          </AnimatePresence>
          )}
        </div>
      </section>

      {/* Specialized IT Practices — Obsidian Cinema */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]">
        <AmbientCyanField />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Infrastructure & Security"
            theme="dark"
            rightLabel="Cloud · DevOps · OWASP"
          />

          <SectionHeader
            eyebrow="IT & Infrastructure"
            title="Cloud, DevOps &"
            editorialAccent="Application Security."
            description="Dedicated engineering practices keeping mission-critical applications fast, audited, and resilient."
            theme="dark"
          />

          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {IT_PRACTICES.map((it) => {
              const Icon = it.icon;
              return (
                <StaggerItem key={it.title} className="h-full">
                <Link
                  to={it.href}
                  className="pts-glass-dark group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-[#00D9FF]/70"
                >
                  <ImageReveal
                    src={it.image}
                    alt={it.title}
                    fit="cover"
                    aspectClassName="aspect-[16/10] w-full"
                    className="border-b border-[#14283D] bg-[#040A13]"
                    overlayClassName="bg-gradient-to-t from-[#040A13]/55 via-transparent to-transparent"
                  />
                  <div className="p-6">
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-[#00D9FF]/35 bg-[#071525] text-[#00D9FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-4 text-white transition-colors group-hover:text-[#35E6FF]">
                      {it.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C7D2DE]">
                      {it.description}
                    </p>
                  </div>
                </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4-Step Execution Model — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Engagement Protocol"
            theme="light"
          />

          <SectionHeader
            eyebrow="Our Engagement Model"
            title="Four Structured Phases"
            editorialAccent="From Brief to Launch."
            theme="light"
            rightSlot={
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBookingFor("")}
                  className="pts-btn-cyan text-sm"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link to="/contact" className="pts-btn-secondary-light text-sm">
                  Estimate Project Scope
                </Link>
              </div>
            }
          />

          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_PROCESS.map((phase) => (
              <StaggerItem key={phase.step}>
              <div
                className="pts-surface-light h-full p-6 transition hover:border-[#0077B6]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#071525] font-editorial text-base italic text-[#35E6FF] tabular-nums">
                  {phase.step}
                </span>
                <h3 className="pts-card-title mt-5 text-[#07111F]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {phase.description}
                </p>
              </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Interactive Multi-Service Scope Bundle Tray */}
      <AnimatePresence>
        {bundleServices.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-[88px] left-1/2 z-50 w-[calc(100vw-1.5rem)] -translate-x-1/2 rounded-2xl border border-[#00D9FF]/50 bg-[#040A13]/95 p-3.5 text-[#F7F9FC] shadow-[0_22px_60px_rgba(4,10,19,0.85)] backdrop-blur-md sm:bottom-[84px] sm:w-[min(92vw,720px)] sm:px-5 lg:bottom-5 lg:left-24 lg:w-[min(62vw,740px)] lg:translate-x-0"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>
                    Custom Scope Bundle · {bundleServices.length} Selected
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-[#C5D0DC]">
                  {bundleServices.join(" + ")}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  to={`/contact?services=${encodeURIComponent(
                    bundleServices.join(", ")
                  )}`}
                  className="pts-btn-cyan !min-h-[44px] sm:!min-h-[38px] !px-4 !text-xs whitespace-nowrap"
                >
                  <span>Build Bundle Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => openBookingFor(bundleServices.join(" + "))}
                  className="pts-btn-secondary-dark !min-h-[44px] sm:!min-h-[38px] !px-3.5 !text-xs whitespace-nowrap"
                >
                  Book Bundle Call
                </button>
                <button
                  type="button"
                  onClick={() => setBundleServices([])}
                  aria-label="Clear scope bundle"
                  className="grid h-11 w-11 sm:h-9 sm:w-9 place-items-center rounded-lg border border-[#1E3A5F] bg-[#07111F] text-[#C5D0DC] hover:border-[#00D9FF] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService={bookingService}
      />
    </Layout>
  );
};

export default Services;