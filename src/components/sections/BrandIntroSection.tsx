import { Link } from "react-router-dom";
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

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Manifesto */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <RevealBlock direction="left">
              <KineticHeadline
                text="Great Ideas Deserve"
                accentText="Powerful Execution."
                accentClassName="font-editorial font-normal italic text-[#0077B6]"
                className="pts-editorial-display text-[#07111F]"
              />

              <div className="mt-6 h-[2px] w-20 bg-gradient-to-r from-[#00D9FF] to-[#3478F6]" />

              <p className="pts-lead mt-6 text-[#475569]">
                Most organizations lose momentum managing disconnected vendors for
                branding, web engineering, business software, and marketing.
                Pawar Technology Services unites all four disciplines inside one
                accountable team in Pune.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/services" className="pts-btn-primary text-sm">
                  <span>Explore 360° Capabilities</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about"
                  className="pts-link-underline min-h-[44px] text-sm font-semibold text-[#07111F] transition-colors hover:text-[#3478F6]"
                >
                  Read Our Philosophy →
                </Link>
              </div>
            </RevealBlock>
          </div>

          {/* Right Asymmetric Staggered Architectural Ledger */}
          <StaggerGrid
            stagger={0.07}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:pb-6 lg:col-span-7"
          >
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem
                  key={pillar.index}
                  className={index % 2 === 1 ? "sm:translate-y-6" : ""}
                >
                  <SpotlightFrame
                    theme="light"
                    tilt
                    className="pts-surface-light h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#3478F6]/60 hover:shadow-[0_24px_54px_rgba(7,17,31,0.12)]"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="mb-6 flex items-center justify-between">
                          <span className="font-editorial text-3xl italic text-[#0077B6] tabular-nums">
                            {pillar.index}
                          </span>
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] text-[#3478F6] transition-colors group-hover:border-[#07111F] group-hover:bg-[#07111F] group-hover:text-[#35E6FF]">
                            <Icon className="h-5 w-5" strokeWidth={1.7} />
                          </span>
                        </div>

                        <h3 className="pts-card-title text-lg text-[#07111F]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                          {pillar.detail}
                        </p>
                      </div>

                      <Link
                        to={pillar.href}
                        className="mt-7 inline-flex min-h-[44px] items-center gap-2 border-t border-[#E2E8F0] pt-4 text-xs font-semibold tracking-[0.04em] text-[#07111F] transition-colors group-hover:text-[#3478F6]"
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
        </div>

        {/* Interactive Split-Screen Operational Comparison */}
        <RevealBlock delay={0.12} className="mt-14 lg:mt-20">
          <SplitComparisonSlider />
        </RevealBlock>
      </div>
    </section>
  );
}

