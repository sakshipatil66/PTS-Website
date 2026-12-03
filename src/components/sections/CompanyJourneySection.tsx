import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Code2,
  Layers,
  Rocket,
} from "lucide-react";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";

const MILESTONES = [
  {
    phase: "Phase 01 · Foundation",
    shortLabel: "01 · 2024 Launch",
    period: "2024 · Pune, India",
    title: "Incorporated at Boulevard Towers, Pune",
    description:
      "Founded by Rahul Pawar and Chetan Pawar to eliminate vendor fragmentation by uniting business setup, branding, software engineering, and growth inside one team.",
    highlight: "Registered Pune Headquarters",
    deliverables: [
      "Boulevard Towers consulting studio opened",
      "Unified legal, brand & engineering leadership",
      "Direct founder-led technical scoping model",
    ],
    icon: Building2,
  },
  {
    phase: "Phase 02 · Architecture",
    shortLabel: "02 · 360° Practice",
    period: "360° Capabilities",
    title: "Unified Multi-Disciplinary Practice",
    description:
      "Expanded from web engineering into an eight-discipline service suite spanning corporate identity, company registration, digital marketing, hiring support, and IT advisory.",
    highlight: "8 Integrated Disciplines",
    deliverables: [
      "Company incorporation & corporate branding workflows",
      "Google & Meta acquisition funnels connected to websites",
      "Hiring, commercial space & banking referral coordination",
    ],
    icon: Layers,
  },
  {
    phase: "Phase 03 · Products",
    shortLabel: "03 · Software Suite",
    period: "Proprietary Platforms",
    title: "Launched CRM, ERP, BIS & LMS Suite",
    description:
      "Built ready-to-deploy business software modules for lead management, inventory and procurement, GST-compliant billing, and enterprise learning workflows.",
    highlight: "4 Enterprise Software Platforms",
    deliverables: [
      "PTS CRM lead & follow-up pipeline workspace",
      "Enterprise ERP & GST Billing & Invoice System (BIS)",
      "Learning Management System (LMS) & OWASP QA standards",
    ],
    icon: Code2,
  },
  {
    phase: "Phase 04 · Ecosystem",
    shortLabel: "04 · Client Ecosystem",
    period: "Active Client Delivery",
    title: "50+ Projects & 30+ Partner Brands",
    description:
      "Delivered production websites, portals, brand systems, and growth infrastructure across real estate, retail e-commerce, hospitality, healthcare, and B2B manufacturing.",
    highlight: "100% Quality & Support Commitment",
    deliverables: [
      "Production flagships for Jewelskart, Zarinova & Shubh Interiors",
      "Real-time Client Portal & SLA support workspace",
      "Continuous security hardening & cloud operations support",
    ],
    icon: Rocket,
  },
];

export default function CompanyJourneySection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = MILESTONES[activeIndex];
  const ActiveIcon = current.icon;
  const progressPct = ((activeIndex + 1) / MILESTONES.length) * 100;

  return (
    <section
      id="company-journey"
      className="bg-midnight-atelier pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-25" />
      <AmbientCyanField />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="08E"
          label="Company Evolution"
          theme="dark"
          rightLabel="2024 Incorporation to Present"
        />

        <SectionHeader
          eyebrow="Heritage & Trajectory"
          title="From Pune Studio to"
          editorialAccent="360° Technology Partner."
          description="Select any phase along our interactive timeline to inspect how Pawar Technology Services built its engineering practice, proprietary software products, and partner ecosystem."
          theme="dark"
          rightSlot={
            <Link to="/about" className="pts-btn-cyan text-sm">
              <span>Read Our Full Story</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        {/* Animated Timeline Progress Rail & Phase Selector */}
        <div className="mb-8 rounded-2xl border border-[#1C3452] bg-[#040A13]/90 p-5 sm:p-7">
          <div className="relative mb-5 h-1.5 w-full overflow-hidden rounded-full bg-[#14283D]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#0077B6] via-[#00D9FF] to-[#35E6FF]"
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
            aria-label="PTS company journey phases"
            className="grid grid-cols-2 gap-2.5 lg:grid-cols-4"
          >
            {MILESTONES.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.phase}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                    selected
                      ? "border-[#00D9FF] bg-[#081322] text-white shadow-[0_0_24px_rgba(0,217,255,0.16)]"
                      : "border-[#14283D] bg-[#07111F]/70 text-[#C5D0DC] hover:border-[#00D9FF]/50 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em]">
                    {item.shortLabel}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      selected ? "bg-[#35E6FF]" : "bg-[#1E3A5F]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Interactive Active Milestone Spotlight */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.phase}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReduced ? 0 : 0.26 }}
              className="mt-6 grid grid-cols-1 gap-6 border-t border-[#14283D] pt-6 lg:grid-cols-[1.35fr_0.95fr]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D9FF]/45 bg-[#081322] text-[#35E6FF]">
                    <ActiveIcon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                      {current.phase} · {current.period}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {current.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#C5D0DC]">
                  {current.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-lg border border-[#00D9FF]/35 bg-[#081322] px-3 py-1.5 font-mono text-xs font-semibold text-[#35E6FF]">
                    {current.highlight}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === 0 ? MILESTONES.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous milestone phase"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E3A5F] bg-[#07111F] text-[#C5D0DC] transition hover:border-[#00D9FF] hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % MILESTONES.length)
                      }
                      aria-label="Next milestone phase"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E3A5F] bg-[#07111F] text-[#C5D0DC] transition hover:border-[#00D9FF] hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#1C3452] bg-[#081322]/90 p-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                  Key Phase Deliverables
                </p>
                <ul className="mt-3 space-y-2.5">
                  {current.deliverables.map((entry) => (
                    <li
                      key={entry}
                      className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#35E6FF]" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Timeline Card Strip */}
        <div className="pts-stage-shell relative grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#1C3452] bg-[#1C3452] md:grid-cols-2 lg:grid-cols-4">
          <ArchitecturalCorners theme="dark" />
          {MILESTONES.map((item, index) => {
            const Icon = item.icon;
            const isSelected = index === activeIndex;
            return (
              <motion.article
                key={item.phase}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF]"
                >
                  <SpotlightFrame
                    theme="dark"
                    tilt
                    className={`group relative flex h-full flex-col justify-between p-6 transition-colors duration-200 sm:p-7 ${
                      isSelected
                        ? "bg-[#081322]"
                        : "bg-[#040A13]/95 hover:bg-[#081322]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300 ${
                        isSelected
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100"
                      }`}
                    />

                    <div>
                      <div className="mb-5 flex items-center justify-between gap-2">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                            isSelected
                              ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                              : "border-[#00D9FF]/35 bg-[#081322] text-[#00D9FF] group-hover:border-[#00D9FF] group-hover:bg-[#00D9FF] group-hover:text-[#071525]"
                          }`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.7} />
                        </span>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                          {item.period}
                        </span>
                      </div>

                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                        {item.phase}
                      </p>
                      <h3 className="pts-card-title mt-1.5 text-[#F7F9FC]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#C5D0DC]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#14283D] pt-4">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                        {item.highlight}
                      </p>
                    </div>
                  </SpotlightFrame>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
