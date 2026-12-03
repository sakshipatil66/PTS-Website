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
  AnimatedTimelineTrack,
  ArchitecturalCorners,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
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
          description="Select any phase along our interactive timeline to inspect how Pawar Technology Services built its engineering practice, software products, and ecosystem."
          theme="dark"
          rightSlot={
            <Link to="/about" className="pts-btn-cyan text-xs">
              <span>Read Our Full Story</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        {/* Single Unified Interactive Timeline Progress Rail + Spotlight Panel */}
        <RevealBlock className="pts-stage-shell relative rounded-2xl border border-[#1C3452] bg-[#040A13]/92 p-4 sm:p-5">
          <ArchitecturalCorners theme="dark" />
          <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />

          <AnimatedTimelineTrack
            steps={MILESTONES.map((m, i) => ({
              code: `CH 0${i + 1}`,
              title: m.shortLabel.replace(/^\d+\s*·\s*/, ""),
              subtitle: m.period,
            }))}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            theme="dark"
            className="mb-3"
          />

          <div
            role="tablist"
            aria-label="PTS company journey phases"
            className="sr-only"
          >
            {MILESTONES.map((item, idx) => (
              <button
                key={item.phase}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>

          {/* Interactive Active Milestone Spotlight */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.phase}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReduced ? 0 : 0.25 }}
              className="mt-3.5 grid grid-cols-1 gap-5 border-t border-[#14283D] pt-4 lg:grid-cols-[1.35fr_0.95fr]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <motion.span
                    initial={{ scale: 0.85, rotate: -6 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D9FF]/45 bg-[#081322] text-[#35E6FF]"
                  >
                    <ActiveIcon className="h-5 w-5" strokeWidth={1.7} />
                  </motion.span>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                      {current.phase} · {current.period}
                    </p>
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      {current.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-6 text-[#C5D0DC]">
                  {current.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-lg border border-[#00D9FF]/35 bg-[#081322] px-3 py-1 font-mono text-xs font-semibold text-[#35E6FF]">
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

              <div className="rounded-xl border border-[#1C3452] bg-[#081322]/90 p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                  Key Phase Deliverables
                </p>
                <ul className="mt-2 space-y-1.5">
                  {current.deliverables.map((entry, idx) => (
                    <motion.li
                      key={entry}
                      initial={prefersReduced ? false : { opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.055 }}
                      className="flex items-start gap-2 text-xs text-[#E2E8F0] sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#35E6FF]" />
                      <span>{entry}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </RevealBlock>
      </div>
    </section>
  );
}
