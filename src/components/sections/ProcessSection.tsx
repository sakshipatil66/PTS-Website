import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Map,
  PenTool,
  Code,
  Rocket,
  TrendingUp,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ArchitecturalCorners,
  RevealBlock,
  SectionIndexRail,
} from "../common/MotionPrimitives";

interface Stage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: typeof Search;
}

const STAGES: Stage[] = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Business & Requirement Audit",
    description:
      "We evaluate your business model, operational bottlenecks, customer touchpoints, and compliance requirements before writing a single line of code.",
    deliverables: [
      "Stakeholder & workflow discovery",
      "Technical & competitive assessment",
      "Clear project scope definition",
    ],
    icon: Search,
  },
  {
    step: "02",
    title: "Plan",
    subtitle: "Architecture & Roadmap",
    description:
      "Our engineering and business leads map out milestones, software architecture, integration points, and launch timelines with zero guesswork.",
    deliverables: [
      "System architecture blueprint",
      "Milestone schedule & tech stack plan",
      "KPI & conversion alignment",
    ],
    icon: Map,
  },
  {
    step: "03",
    title: "Design",
    subtitle: "UI/UX & Brand Experience",
    description:
      "We craft interactive wireframes, visual systems, and responsive layouts focused on readability, credibility, and effortless customer navigation.",
    deliverables: [
      "High-fidelity interface prototypes",
      "Design system & typography rules",
      "Mobile & desktop usability review",
    ],
    icon: PenTool,
  },
  {
    step: "04",
    title: "Develop",
    subtitle: "Full-Stack Implementation",
    description:
      "Our engineers build modular frontend interfaces, secure backend APIs, cloud databases, and custom CRM/ERP modules with clean maintainability.",
    deliverables: [
      "Clean TypeScript & API implementation",
      "Database schema & workflow wiring",
      "Role-based access & permissions",
    ],
    icon: Code,
  },
  {
    step: "05",
    title: "Test",
    subtitle: "QA, Security & Verification",
    description:
      "Every release undergoes cross-viewport layout verification, TypeScript & lint gate checks, API validation, and security hardening.",
    deliverables: [
      "Cross-browser & mobile QA suite",
      "Auth & API boundary verification",
      "Accessibility & performance tuning",
    ],
    icon: ShieldCheck,
  },
  {
    step: "06",
    title: "Deploy",
    subtitle: "Production Rollout & Training",
    description:
      "Seamless rollout with domain SSL, SEO metadata verification, team onboarding, and health endpoints so day one runs smoothly.",
    deliverables: [
      "Zero-downtime production deployment",
      "Team training & admin documentation",
      "SEO & analytics readiness check",
    ],
    icon: Rocket,
  },
  {
    step: "07",
    title: "Improve",
    subtitle: "Scale & Continuous Optimization",
    description:
      "Dedicated ongoing maintenance, feature iterations, digital marketing growth, and technical assistance as your organization expands.",
    deliverables: [
      "Ongoing updates & uptime care",
      "Growth & campaign alignment",
      "Iterative feature enhancements",
    ],
    icon: TrendingUp,
  },
];

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STAGES[activeIndex];
  const CurrentIcon = current.icon;

  return (
    <section
      id="our-process"
      className="pts-section relative overflow-x-clip border-t border-[#D5DEE8] bg-[#FFFFFF] text-[#07111F]"
    >
      <div className="pts-container">
        <SectionIndexRail
          chapter="03B"
          label="Digital Transformation Journey"
          theme="light"
          rightLabel="Seven-Stage Engineering Methodology"
        />

        <RevealBlock className="mb-5 flex flex-col gap-3 sm:mb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="pts-section-title text-[#07111F]">
              Structured Execution From{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Discover to Improve.
              </span>
            </h2>
          </div>

          <p className="pts-lead max-w-md text-[#475569]">
            A transparent seven-stage workflow engineered for predictable business
            outcomes and zero delivery surprises.
          </p>
        </RevealBlock>

        {/* Architectural Stepped Chapter Tabs */}
        <RevealBlock delay={0.08}>
        <div
          role="tablist"
          aria-label="PTS delivery stages"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIndex((prev) => (prev + 1) % STAGES.length);
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIndex((prev) =>
                prev === 0 ? STAGES.length - 1 : prev - 1
              );
            }
          }}
          className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#D5DEE8] bg-[#D5DEE8] sm:grid-cols-4 lg:grid-cols-7"
        >
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;

            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex flex-col items-start justify-between p-2.5 sm:p-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                  isActive
                    ? "bg-[#040A13] text-[#F7F9FC]"
                    : "bg-[#FAFBFD] text-[#07111F] hover:bg-[#FFFFFF]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-editorial text-lg italic tabular-nums ${
                      isActive ? "text-[#35E6FF]" : "text-[#0077B6]"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-md border transition-colors ${
                      isActive
                        ? "border-[#00D9FF]/40 bg-[#07111F] text-[#35E6FF]"
                        : isCompleted
                        ? "border-[#3478F6]/40 bg-[#FFFFFF] text-[#3478F6]"
                        : "border-[#D5DEE8] bg-[#FFFFFF] text-[#475569] group-hover:text-[#3478F6]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.7} />
                  </span>
                </div>

                <span
                  className={`mt-1.5 block font-display text-sm font-bold ${
                    isActive ? "text-[#F7F9FC]" : "text-[#07111F]"
                  }`}
                >
                  {stage.title}
                </span>
                <span
                  className={`mt-0.5 block truncate w-full text-[11px] leading-snug ${
                    isActive ? "text-[#C5D0DC]" : "text-[#475569]"
                  }`}
                >
                  {stage.subtitle}
                </span>

                {isActive ? (
                  <motion.span
                    layoutId="processActiveBar"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] transition-all duration-300 ${
                      isCompleted
                        ? "bg-[#3478F6]/50"
                        : "bg-transparent group-hover:bg-[#00D9FF]/60"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
        </RevealBlock>

        {/* Contrast Obsidian Stage Detail Briefing */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="bg-obsidian-cinema pts-stage-shell relative overflow-hidden rounded-2xl border border-[#1E3A5F] p-4 text-[#F7F9FC] shadow-[0_28px_72px_rgba(4,10,19,0.28)] sm:p-5"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px pts-hairline-cyan opacity-80" />
            <ArchitecturalCorners theme="dark" />
            <div className="relative z-10 mb-3.5 flex items-center gap-3">
              <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#14283D]">
                <motion.div
                  initial={false}
                  animate={{ width: `${((activeIndex + 1) / STAGES.length) * 100}%` }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-[#3478F6]"
                />
              </div>
              <span className="shrink-0 font-mono text-[11px] font-bold text-[#35E6FF] tabular-nums">
                {current.step} / 0{STAGES.length}
              </span>
            </div>
            <div className="relative z-10 grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-2 flex items-center gap-3">
                  <motion.span
                    initial={{ scale: 0.85, rotate: -6 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D9FF]/40 bg-[#07111F] text-[#35E6FF]"
                  >
                    <CurrentIcon className="h-5 w-5" strokeWidth={1.7} />
                  </motion.span>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#00D9FF] tabular-nums">
                      Stage {current.step} · {current.subtitle}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#F7F9FC] sm:text-2xl">
                      {current.title}
                    </h3>
                  </div>
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-[#C5D0DC]">
                  {current.description}
                </p>
              </div>

              <div className="rounded-xl border border-[#1E3A5F] bg-[#07111F]/90 p-3.5 sm:p-4 lg:col-span-5">
                <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#35E6FF]">
                  Key Deliverables
                </p>
                <ul className="space-y-1.5">
                  {current.deliverables.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.06 }}
                      className="flex items-start gap-2 text-xs font-medium text-[#F7F9FC] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#35E6FF]" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative z-10 mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#14283D] pt-3">
              <span className="font-mono text-xs tracking-[0.06em] text-[#C5D0DC] tabular-nums">
                Stage {activeIndex + 1} of {STAGES.length} · Use arrow keys or controls
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === 0 ? STAGES.length - 1 : prev - 1
                    )
                  }
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#1E3A5F] bg-[#07111F] px-3.5 py-1.5 text-xs font-semibold text-[#C5D0DC] transition-colors hover:border-[#00D9FF] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % STAGES.length)
                  }
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#00D9FF]/50 bg-[#0B192B] px-3.5 py-1.5 text-xs font-semibold text-[#35E6FF] transition-colors hover:bg-[#00D9FF] hover:text-[#071525]"
                >
                  <span>Next Stage</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
