import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass, Cpu, Layers, TrendingUp } from "lucide-react";
import {
  KineticHeadline,
  RevealBlock,
  SectionIndexRail,
  SplitComparisonSlider,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "../common/MotionPrimitives";

const PILLARS = [
  {
    index: "01",
    title: "Brand Architecture",
    detail:
      "Entity incorporation, positioning strategy, and refined visual identity systems built for lasting authority.",
    href: "/business/branding",
    icon: Layers,
  },
  {
    index: "02",
    title: "Custom Software",
    detail:
      "Websites, CRM pipelines, ERP automation, and GST-ready billing crafted around how your teams operate.",
    href: "/business/software-development",
    icon: Cpu,
  },
  {
    index: "03",
    title: "Digital Growth",
    detail:
      "Search visibility, performance acquisition funnels, and lead tracking calibrated for commercial traction.",
    href: "/business/digital-marketing",
    icon: TrendingUp,
  },
  {
    index: "04",
    title: "Operational Scale",
    detail:
      "Talent hiring pipelines, cloud hardening, and ongoing engineering stewardship under one unified partner.",
    href: "/services",
    icon: Compass,
  },
];

export default function BrandIntroSection() {
  const [viewMode, setViewMode] = useState<"thesis" | "comparison">("thesis");

  return (
    <section
      id="brand-intro"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="bg-ivory-grid pointer-events-none absolute inset-0" />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="02"
          label="The Challenge & Thesis"
          theme="light"
          rightLabel="Integrated Practice Architecture"
        />

        {/* Compact Top Bar Switcher between 4 Integrated Disciplines and Split Comparison */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="pts-eyebrow text-[#0077B6]">
            Unified Execution Model · Camp, Pune
          </span>
          <div
            role="tablist"
            aria-label="Practice thesis or comparison view"
            className="flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-[#D5DEE8] bg-white p-1 shadow-sm"
          >
            {[
              { id: "thesis" as const, label: "4 Integrated Disciplines" },
              { id: "comparison" as const, label: "PTS vs Legacy Slider" },
            ].map((tab) => {
              const selected = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setViewMode(tab.id)}
                  className={`relative min-h-[44px] sm:min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    selected
                      ? "text-[#35E6FF]"
                      : "text-[#475569] hover:text-[#07111F]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="brandIntroModePill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#071525] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === "comparison" ? (
            <motion.div
              key="brand-comparison"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <SplitComparisonSlider />
            </motion.div>
          ) : (
            <motion.div
              key="brand-thesis"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10"
            >
              {/* Left Editorial Manifesto */}
              <div className="lg:col-span-5">
                <RevealBlock direction="left">
                  <KineticHeadline
                    text="Great Ideas Deserve"
                    accentText="Powerful Execution."
                    accentClassName="font-editorial font-normal italic text-[#0077B6]"
                    className="pts-editorial-display text-[#07111F]"
                  />

                  <div className="mt-3.5 h-[2px] w-16 bg-gradient-to-r from-[#00D9FF] to-[#3478F6]" />

                  <p className="pts-lead mt-3.5 text-[#475569]">
                    Most organizations lose momentum managing disconnected
                    vendors for branding, web engineering, business software, and
                    marketing. PTS unites all four inside one accountable team.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3.5">
                    <Link to="/services" className="pts-btn-primary text-xs">
                      <span>Explore 360° Capabilities</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/about"
                      className="pts-link-underline inline-flex min-h-[44px] sm:min-h-[40px] items-center text-xs font-semibold text-[#07111F] transition-colors hover:text-[#3478F6]"
                    >
                      Read Our Philosophy →
                    </Link>
                  </div>
                </RevealBlock>
              </div>

              {/* Right 2x2 Architectural Ledger */}
              <StaggerGrid
                stagger={0.07}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"
              >
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <StaggerItem key={pillar.index}>
                      <SpotlightFrame
                        theme="light"
                        tilt
                        className="pts-surface-light h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#3478F6]/60 hover:shadow-[0_18px_42px_rgba(7,17,31,0.1)]"
                      >
                        <div className="flex h-full flex-col justify-between">
                          <div>
                            <div className="mb-2.5 flex items-center justify-between">
                              <span className="font-editorial text-xl italic text-[#0077B6] tabular-nums">
                                {pillar.index}
                              </span>
                              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] text-[#3478F6] transition-colors group-hover:border-[#07111F] group-hover:bg-[#07111F] group-hover:text-[#35E6FF]">
                                <Icon className="h-4 w-4" strokeWidth={1.7} />
                              </span>
                            </div>

                            <h3 className="pts-card-title text-[#07111F]">
                              {pillar.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                              {pillar.detail}
                            </p>
                          </div>

                          <Link
                            to={pillar.href}
                            className="mt-3 inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 border-t border-[#E2E8F0] pt-2.5 text-xs font-semibold tracking-[0.04em] text-[#07111F] transition-colors group-hover:text-[#3478F6]"
                          >
                            <span>Explore Discipline</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </SpotlightFrame>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
