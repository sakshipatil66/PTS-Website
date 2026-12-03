import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Layers,
  Megaphone,
  Palette,
  UserRound,
} from "lucide-react";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import BookingModal from "@/components/BookingModal";
import {
  AmbientCyanField,
  ImageReveal,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
} from "../common/MotionPrimitives";

const SERVICES = [
  {
    number: "01",
    title: "Website Development",
    tagline: "Custom web platforms engineered for speed, trust, and conversion.",
    description:
      "We architect responsive corporate websites, e-commerce platforms, and interactive web applications tailored to convert visitors into qualified inquiries.",
    outcomes: [
      "Custom responsive frontend & clean codebase",
      "Technical SEO structure & high-speed delivery",
      "Conversion-focused inquiry & WhatsApp integration",
    ],
    image: MEDIA_PHOTOS.services.websiteDev,
    href: "/business/website-development",
    icon: Code2,
  },
  {
    number: "02",
    title: "Software Development",
    tagline: "Custom CRM, ERP, and automation tailored to your operations.",
    description:
      "Replace disconnected spreadsheets with purpose-built software connecting sales pipelines, billing, inventory, and team workflows under one roof.",
    outcomes: [
      "Custom CRM, ERP & Billing platforms",
      "Automated GST invoicing & workflow rules",
      "Role-based dashboards & live reporting",
    ],
    image: MEDIA_PHOTOS.services.softwareDev,
    href: "/business/software-development",
    icon: BriefcaseBusiness,
  },
  {
    number: "03",
    title: "UI/UX Design",
    tagline: "Human-centric digital interfaces crafted for clarity and elegance.",
    description:
      "Cohesive design systems, high-fidelity wireframes, and refined interaction patterns that make complex business products intuitive on every screen.",
    outcomes: [
      "Design system & component libraries",
      "Interactive prototypes & user journey mapping",
      "Responsive desktop & mobile usability audits",
    ],
    image: MEDIA_PHOTOS.services.uiuxDesign,
    href: "/business/website-development",
    icon: Layers,
  },
  {
    number: "04",
    title: "Digital Marketing",
    tagline: "Targeted search, social, and ad execution built for real leads.",
    description:
      "Performance campaigns across Google Ads, Meta Ads, and organic search focused on turning visibility into measurable customer conversations.",
    outcomes: [
      "Search engine optimization (SEO) & local ranking",
      "Google & Meta performance campaign management",
      "Funnel analytics & lead attribution tracking",
    ],
    image: MEDIA_PHOTOS.services.digitalMarketing,
    href: "/business/digital-marketing",
    icon: Megaphone,
  },
  {
    number: "05",
    title: "Branding Solutions",
    tagline: "Distinctive brand identities that command instant authority.",
    description:
      "Complete visual identities from bespoke logo marks and company profiles to letterheads, packaging, and consistent digital positioning.",
    outcomes: [
      "Logo systems, typography & brand guidelines",
      "Company profiles, pitch decks & stationery",
      "Cohesive identity across print and digital",
    ],
    image: MEDIA_PHOTOS.services.branding,
    href: "/business/branding",
    icon: Palette,
  },
  {
    number: "06",
    title: "Company Registration",
    tagline: "Structured incorporation and compliance guidance for founders.",
    description:
      "End-to-end support covering entity selection, Private Limited, LLP, and Proprietorship registration so founders launch on a compliant foundation.",
    outcomes: [
      "Private Limited, LLP & Proprietorship setup",
      "Statutory documentation & tax registrations",
      "Launch-ready founder advisory support",
    ],
    image: MEDIA_PHOTOS.services.registration,
    href: "/business/company-registration",
    icon: ClipboardList,
  },
  {
    number: "07",
    title: "Hiring Support",
    tagline: "Recruitment workflows connecting organizations with aligned talent.",
    description:
      "Role scoping, candidate sourcing, structured screening, and onboarding coordination designed to help growing teams hire efficiently.",
    outcomes: [
      "Role profiling & talent pipeline sourcing",
      "Candidate screening & interview coordination",
      "Offer rollout & onboarding support",
    ],
    image: MEDIA_PHOTOS.services.hiring,
    href: "/business/support-hiring",
    icon: UserRound,
  },
  {
    number: "08",
    title: "Technology Consulting",
    tagline: "Cloud architecture, DevOps, and security strategy built for scale.",
    description:
      "Practical technical advisory across cloud infrastructure, deployment pipelines, and application security for resilient long-term growth.",
    outcomes: [
      "Cloud infrastructure & migration planning",
      "CI/CD automation & release reliability",
      "Security posture review & hardening",
    ],
    image: MEDIA_PHOTOS.services.devops,
    href: "/it/cloud",
    icon: Compass,
  },
];

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedDetail, setExpandedDetail] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const active = SERVICES[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      id="services"
      className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
    >
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />
      <AmbientCyanField />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="04A"
          label="Services & Capabilities"
          theme="dark"
          rightLabel="Integrated Studio Practice"
        />

        <RevealBlock className="mb-5 flex flex-col gap-3 sm:mb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="pts-section-title text-[#F7F9FC]">
              Integrated Capabilities Built{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Around Your Business.
              </span>
            </h2>

            <p className="pts-lead mt-2 text-[#C5D0DC]">
              Select a capability to inspect deliverables inside one coordinated team in Pune.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/business/real-estate"
              className="pts-btn-secondary-dark text-xs"
            >
              <span>Real Estate &amp; Loan Support</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" />
            </Link>
            <Link to="/services" className="pts-btn-cyan text-xs">
              <span>Full Capability Index</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealBlock>

        {/* Split-Screen Editorial Capability Theater */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-7">
          {/* Mobile Horizontal Switcher */}
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:hidden sm:px-0">
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelected
                      ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                      : "border-[#1E3A5F] bg-[#07111F] text-[#C5D0DC] hover:border-[#00D9FF]/60 hover:text-white"
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? "text-[#071525]" : "text-[#00D9FF]"
                    }`}
                  >
                    {service.number}
                  </span>
                  <span>{service.title}</span>
                </button>
              );
            })}
          </div>

          {/* Tablet 4x2 Capability Switcher */}
          <div className="hidden grid-cols-2 gap-2.5 sm:grid md:grid-cols-4 lg:hidden">
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              const Icon = service.icon;
              return (
                <button
                  key={service.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex min-h-[52px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? "border-[#00D9FF] bg-[#0B192B] text-[#F7F9FC]"
                      : "border-[#1E3A5F] bg-[#07111F] text-[#C5D0DC] hover:border-[#00D9FF]/60 hover:text-white"
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`block font-mono text-xs tabular-nums ${
                        isSelected ? "text-[#35E6FF]" : "text-[#00D9FF]"
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-semibold">
                      {service.title}
                    </span>
                  </div>
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? "text-[#35E6FF]" : "text-[#64748B]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Desktop Left Interactive Capability Ledger */}
          <div
            role="tablist"
            aria-label="PTS services ledger"
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                e.preventDefault();
                setActiveIndex((prev) => (prev + 1) % SERVICES.length);
              } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                e.preventDefault();
                setActiveIndex((prev) =>
                  prev === 0 ? SERVICES.length - 1 : prev - 1
                );
              }
            }}
            className="hidden flex-col justify-between divide-y divide-[#14283D] border-y border-[#14283D] lg:col-span-5 lg:flex"
          >
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              const Icon = service.icon;
              return (
                <button
                  key={service.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveIndex(idx);
                    setExpandedDetail(false);
                  }}
                  className={`group relative flex flex-1 w-full items-center justify-between gap-3 px-4 py-2 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                    isSelected
                      ? "bg-[#0B192B]"
                      : "bg-transparent hover:bg-[#07111F]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeServiceRail"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-1 left-0 w-[3px] rounded-r-full bg-[#00D9FF]"
                    />
                  )}

                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`font-editorial text-lg italic tabular-nums transition-colors ${
                        isSelected
                          ? "text-[#35E6FF]"
                          : "text-[#64748B] group-hover:text-[#00D9FF]"
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="min-w-0">
                      <span
                        className={`block truncate font-display text-sm font-semibold transition-colors sm:text-base ${
                          isSelected
                            ? "text-[#F7F9FC]"
                            : "text-[#C5D0DC] group-hover:text-white"
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 transition-colors ${
                        isSelected
                          ? "text-[#35E6FF]"
                          : "text-[#64748B] group-hover:text-[#00D9FF]"
                      }`}
                      strokeWidth={1.7}
                    />
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isSelected
                          ? "translate-x-0 text-[#35E6FF]"
                          : "-translate-x-1 text-[#35E6FF] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Dynamic Editorial Visual & Deliverables Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="h-full"
              >
                <SpotlightFrame
                  theme="dark"
                  tilt
                  className="pts-glass-dark flex h-full flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="h-[2px] w-full bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-[#3478F6]" />

                    <ImageReveal
                      key={active.image}
                      src={active.image}
                      alt={`${active.title} service by Pawar Technology Services`}
                      aspectClassName="aspect-[16/10] w-full max-h-[395px]"
                      className="bg-[#040A13]"
                      fit="cover"
                      overlayClassName="bg-gradient-to-t from-[#040A13]/45 via-transparent to-transparent"
                      frameAccent
                    />

                    <div className="flex items-center justify-between gap-4 border-y border-[#14283D] bg-[#040A13]/90 px-4 py-3 sm:px-5">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF] tabular-nums">
                          Capability {active.number}
                        </p>
                        <h3 className="mt-0.5 font-display text-lg font-bold text-[#F7F9FC] sm:text-xl">
                          {active.title}
                        </h3>
                      </div>

                      <motion.div
                        initial={{ scale: 0.8, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 360, damping: 22 }}
                        className="hidden h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#00D9FF]/40 bg-[#07111F] text-[#35E6FF] sm:grid"
                      >
                        <ActiveIcon className="h-4 w-4" strokeWidth={1.7} />
                      </motion.div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p className="font-editorial text-sm italic text-[#35E6FF] sm:text-base">
                        {active.tagline}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#C5D0DC] sm:text-sm">
                        {active.description}
                      </p>

                      <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#14283D] pt-3 sm:grid-cols-3">
                        {active.outcomes.map((item, idx) => (
                          <motion.div
                            key={item}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22, delay: idx * 0.06 }}
                            className="flex items-start gap-2"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#35E6FF]" />
                            <span className="text-xs leading-snug text-[#F7F9FC]/90">
                              {item}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      <AnimatePresence initial={false}>
                        {expandedDetail && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 rounded-xl border border-[#1E3A5F] bg-[#040A13]/90 p-3 text-xs text-[#C5D0DC]">
                              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                                Delivery Blueprint · Pune Engineering Desk
                              </p>
                              <p className="mt-1 leading-relaxed">
                                Dedicated sprint cadence with architecture walkthroughs, staging previews, documentation, and direct founder/lead engineer review before launch.
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#14283D] pt-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link to={active.href} className="pts-btn-primary text-xs">
                          <span>Explore {active.title}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setBookingOpen(true)}
                          className="inline-flex min-h-[38px] items-center rounded-lg border border-[#00D9FF]/45 bg-[#071525] px-3 py-1.5 text-xs font-semibold text-[#F7F9FC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                        >
                          Book Consult
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpandedDetail((prev) => !prev)}
                          className="inline-flex min-h-[38px] items-center rounded-lg border border-[#1E3A5F] bg-[#040A13] px-3 py-1.5 text-xs font-semibold text-[#35E6FF] transition hover:border-[#00D9FF]"
                        >
                          {expandedDetail ? "Hide Blueprint" : "Execution Blueprint"}
                        </button>
                      </div>

                      <Link
                        to={`/contact?service=${encodeURIComponent(active.title)}`}
                        className="pts-link-underline text-xs font-semibold text-[#35E6FF]"
                      >
                        <span>Discuss Scope</span>
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </SpotlightFrame>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService={active.title}
      />
    </section>
  );
};

export default ServicesSection;
