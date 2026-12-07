import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  FileText,
  Megaphone,
  Rocket,
  TrendingUp,
} from "lucide-react";
import {
  ArchitecturalCorners,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";

interface GrowthStage {
  step: string;
  label: string;
  headline: string;
  summary: string;
  services: { label: string; href: string }[];
  outcome: string;
  icon: typeof Compass;
}

const GROWTH_STAGES: GrowthStage[] = [
  {
    step: "01",
    label: "Discover",
    headline: "Validate Market Demand & Define Business Architecture",
    summary:
      "Before committing capital, we analyze customer demand, competitive positioning, and digital opportunities to align every technical decision with commercial viability.",
    services: [
      { label: "Market Research", href: "/products/startup/market-research" },
      { label: "Technology Advisory", href: "/services" },
    ],
    outcome: "Clear market thesis & validated digital roadmap",
    icon: Compass,
  },
  {
    step: "02",
    label: "Plan",
    headline: "Structure Revenue Models, Operations & Product Scope",
    summary:
      "Turn ideas into bankable business plans, financial projections, feature specifications, and realistic delivery timelines ready for execution.",
    services: [
      { label: "Business Planning", href: "/products/startup/business-planning" },
      { label: "MVP Scoping", href: "/products/startup/mvp-development" },
    ],
    outcome: "Actionable launch plan & scoped milestone schedule",
    icon: FileText,
  },
  {
    step: "03",
    label: "Establish",
    headline: "Incorporate Your Entity, Identity & Workspace",
    summary:
      "Register your legal entity cleanly, craft memorable corporate branding, and configure commercial space or financing assistance where needed.",
    services: [
      { label: "Company Registration", href: "/business/company-registration" },
      { label: "Corporate Branding", href: "/business/branding" },
      { label: "Real Estate & Loans", href: "/business/real-estate" },
    ],
    outcome: "Incorporated company with unified visual identity",
    icon: Building2,
  },
  {
    step: "04",
    label: "Build",
    headline: "Engineer Your Website, Software & Internal Platforms",
    summary:
      "Develop high-speed websites, custom applications, or configure PTS CRM, ERP, LMS, and Billing platforms tailored to your workflow.",
    services: [
      { label: "Website Development", href: "/business/website-development" },
      { label: "Software Solutions", href: "/business/software-development" },
      { label: "CRM / ERP / BIS Suite", href: "/products" },
    ],
    outcome: "Production digital infrastructure engineered for reliability",
    icon: Code2,
  },
  {
    step: "05",
    label: "Launch",
    headline: "Go Live With Cloud Hardening, QA & Team Onboarding",
    summary:
      "Deploy confidently with security verification, responsive device testing, cloud monitoring, and staff training on every module.",
    services: [
      { label: "Cloud & Infrastructure", href: "/it/cloud" },
      { label: "DevOps & Releases", href: "/it/devops" },
      { label: "Cybersecurity QA", href: "/it/cybersecurity" },
    ],
    outcome: "Resilient, audited production rollout from day one",
    icon: Rocket,
  },
  {
    step: "06",
    label: "Market",
    headline: "Drive Qualified Traffic, Authority & Conversion Funnels",
    summary:
      "Activate search visibility, paid media campaigns, brand storytelling, and structured lead capture connected directly into your CRM.",
    services: [
      { label: "Digital Marketing", href: "/business/digital-marketing" },
      { label: "SEO Optimization", href: "/products/growth/seo-services" },
      { label: "Lead Generation", href: "/business/lead-sales-generation" },
    ],
    outcome: "Predictable inbound leads & stronger search presence",
    icon: Megaphone,
  },
  {
    step: "07",
    label: "Scale",
    headline: "Expand Talent, Automate Operations & Grow Market Share",
    summary:
      "Hire dependable technical and business staff, automate billing & multi-branch workflows, and continuously iterate your product roadmap.",
    services: [
      { label: "Recruitment & Hiring", href: "/business/support-hiring" },
      { label: "Enterprise ERP", href: "/products/erp" },
      { label: "Growth Results", href: "/growth-results" },
    ],
    outcome: "Scalable organization backed by a single 360° partner",
    icon: TrendingUp,
  },
];

export default function GrowthJourneySection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = GROWTH_STAGES[activeIndex];
  const CurrentIcon = current.icon;
  const progressPct = ((activeIndex + 1) / GROWTH_STAGES.length) * 100;

  return (
    <section
      id="growth-journey"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="pointer-events-none absolute inset-0 bg-ivory-grid opacity-50" />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="06B"
          label="Venture Lifecycle"
          theme="light"
          rightLabel="7 Stages · Zero to Scale"
        />

        <SectionHeader
          eyebrow="Startup to Business Growth Journey"
          title="From Initial Idea to"
          editorialAccent="Market Scale."
          description="Follow the seven-stage PTS growth continuum — Discover, Plan, Establish, Build, Launch, Market, and Scale — mapping our engineering and consulting touchpoints at every milestone."
          theme="light"
          rightSlot={
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === 0 ? GROWTH_STAGES.length - 1 : prev - 1
                  )
                }
                aria-label="Previous growth stage"
                className="grid h-11 w-11 place-items-center rounded-lg border border-[#C5D0DC] bg-white text-[#07111F] transition-colors hover:border-[#0077B6] hover:text-[#0077B6]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === GROWTH_STAGES.length - 1 ? 0 : prev + 1
                  )
                }
                aria-label="Next growth stage"
                className="grid h-11 w-11 place-items-center rounded-lg border border-[#07111F] bg-[#040A13] text-[#35E6FF] transition-colors hover:bg-[#3478F6] hover:border-[#3478F6] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          }
        />

        {/* Interactive 7-Stage Connected Hairline Rail */}
        <RevealBlock className="relative mb-3">
          <div className="mb-2.5 hidden h-[3px] w-full overflow-hidden rounded-sm bg-[#DDE5EF] lg:block">
            <motion.div
              className="pts-timeline-flow h-full bg-gradient-to-r from-[#0077B6] via-[#00D9FF] to-[#3478F6]"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </div>

          <div
            role="tablist"
            aria-label="Startup to scale 7-stage timeline"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((prev) => (prev + 1) % GROWTH_STAGES.length);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((prev) =>
                  prev === 0 ? GROWTH_STAGES.length - 1 : prev - 1
                );
              }
            }}
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
          >
            {GROWTH_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isSelected = idx === activeIndex;
              const isPassed = idx < activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex min-h-[62px] flex-col justify-between overflow-hidden rounded-xl border p-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] ${
                    isSelected
                      ? "border-[#00D9FF]/80 bg-[#040A13] text-[#F7F9FC] shadow-[0_18px_40px_rgba(4,10,19,0.22)]"
                      : isPassed
                      ? "border-[#0077B6]/40 bg-white text-[#07111F] hover:border-[#0077B6]"
                      : "border-[#D5DEE8] bg-white/90 text-[#07111F] hover:border-[#3478F6]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="growthRailActiveTop"
                      aria-hidden="true"
                      className="pts-hairline-cyan absolute inset-x-0 top-0 h-[2px]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-editorial text-base italic tabular-nums leading-none ${
                        isSelected
                          ? "text-[#35E6FF]"
                          : isPassed
                          ? "text-[#0077B6]"
                          : "text-[#3478F6]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <Icon
                      className={`h-3.5 w-3.5 ${
                        isSelected ? "text-[#00D9FF]" : "text-[#64748B]"
                      }`}
                    />
                  </div>
                  <p className="mt-1.5 font-display text-xs font-bold sm:text-sm">
                    {stage.label}
                  </p>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Active Stage Architectural Spread */}
        <RevealBlock delay={0.08}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <SpotlightFrame
              theme="light"
              className="pts-surface-light relative overflow-hidden p-4 sm:p-5"
            >
              <ArchitecturalCorners theme="light" />
              <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-start gap-3">
                    <motion.span
                      key={`icon-${current.step}`}
                      initial={prefersReduced ? false : { scale: 0.85, rotate: -6 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#0077B6]/35 bg-[#FAFBFD] text-[#0077B6]"
                    >
                      <CurrentIcon className="h-4.5 w-4.5" />
                    </motion.span>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6] tabular-nums">
                        Stage {current.step} of 07 · {current.label}
                      </p>
                      <h3 className="pts-subsection-title mt-0.5 text-[#07111F]">
                        {current.headline}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#475569]">
                    {current.summary}
                  </p>

                  <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] px-3 py-1.5 text-xs font-semibold text-[#07111F]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#3478F6]" />
                    <span>Milestone Outcome: {current.outcome}</span>
                  </div>
                </div>

                <div className="pts-glass-dark relative overflow-hidden p-4 text-[#F7F9FC] lg:col-span-5">
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                    PTS Capabilities Deployed Here
                  </p>
                  <div className="mt-2.5 space-y-1.5">
                    {current.services.map((srv, idx) => (
                      <motion.div
                        key={srv.href}
                        initial={prefersReduced ? false : { opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: idx * 0.055 }}
                      >
                        <Link
                          to={srv.href}
                          className="group flex min-h-[44px] sm:min-h-0 items-center justify-between rounded-lg border border-[#14283D] bg-[#040A13]/90 px-3.5 py-2 text-xs font-medium text-[#F7F9FC] transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF] sm:text-sm"
                        >
                          <span>{srv.label}</span>
                          <ArrowUpRight className="h-4 w-4 text-[#00D9FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightFrame>
          </motion.div>
        </AnimatePresence>
        </RevealBlock>
      </div>
    </section>
  );
}
