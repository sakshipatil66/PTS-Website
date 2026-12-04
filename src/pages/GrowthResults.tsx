import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  AnimatedCounterValue,
  MagneticButton,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
  useRevealOnce,
} from "@/components/common/MotionPrimitives";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  LineChart,
  Target,
  TrendingUp,
} from "lucide-react";
import { growthStories } from "@/data/growthStories";

const overallStats = [
  { label: "Total Leads", value: "2,548", change: "+24%" },
  { label: "Qualified Leads", value: "986", change: "+19%" },
  { label: "Conversions", value: "452", change: "+18%" },
  { label: "Active Campaigns", value: "18", change: "+12%" },
];

const monthlyPerformance = [
  { month: "Mar", leads: 240 },
  { month: "Apr", leads: 305 },
  { month: "May", leads: 352 },
  { month: "Jun", leads: 401 },
  { month: "Jul", leads: 468 },
  { month: "Aug", leads: 535 },
];

const overallSources = [
  { name: "Google Ads", percentage: 42 },
  { name: "Meta Ads", percentage: 31 },
  { name: "Organic & Website", percentage: 17 },
  { name: "WhatsApp Direct", percentage: 10 },
];

const GrowthResults = () => {
  const prefersReduced = useReducedMotion();
  const consoleRef = useRef<HTMLDivElement | null>(null);
  const consoleRevealed = useRevealOnce(consoleRef);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(
    monthlyPerformance.length - 1
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const maxLeads = Math.max(...monthlyPerformance.map((item) => item.leads));
  const selectedMonth =
    monthlyPerformance[selectedMonthIdx] ||
    monthlyPerformance[monthlyPerformance.length - 1];

  const process = [
    {
      number: "01",
      icon: Target,
      title: "Reach",
      text: "Position campaigns directly in front of high-intent buyers across search and social.",
    },
    {
      number: "02",
      icon: BarChart3,
      title: "Capture",
      text: "Convert traffic into qualified inbound enquiries with dedicated conversion funnels.",
    },
    {
      number: "03",
      icon: LineChart,
      title: "Measure",
      text: "Track attribution, cost-per-lead, and channel contribution transparently.",
    },
    {
      number: "04",
      icon: TrendingUp,
      title: "Compound",
      text: "Reallocate spend systematically toward the highest-converting segments.",
    },
  ];

  return (
    <Layout>
      <SeoHead
        title="Digital Marketing & Growth Outcomes | Pawar Technology Services (PTS)"
        description="Explore measurable performance marketing, lead attribution frameworks, and client growth stories delivered by Pawar Technology Services."
        path="/growth-results"
      />
      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow="PTS Digital Growth"
          title="Marketing Built for"
          accentTitle="Measurable Growth."
          description="Explore how Pawar Technology Services structures performance marketing, attribution tracking, and multi-channel acquisition around clear campaign accountability."
          image="/media/generated/pts-network-environment.jpg"
          imageAlt="Digital marketing analytics and lead attribution dashboard"
          variant="cinematic"
          tone="emerald"
          highlights={[
            { label: "Attribution", value: "Search, Meta & Direct" },
            { label: "Lead Flow", value: "CRM Connected" },
            { label: "Visibility", value: "Monthly ROI Reporting" },
          ]}
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Growth Results" },
          ]}
          actions={
            <>
              <MagneticButton>
                <a href="#performance" className="pts-btn-cyan">
                  <span>Explore Framework</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </MagneticButton>
              <Link to="/contact" className="pts-btn-secondary-dark">
                <span>Grow With PTS</span>
                <ArrowUpRight className="h-4 w-4 text-[#35E6FF]" />
              </Link>
            </>
          }
        />

        {/* Chapter 01: Performance Process — Ivory Editorial */}
        <section
          id="performance"
          className="pts-section scroll-mt-24 border-b border-[#D5DEE8] bg-white"
        >
          <div className="pts-container">
            <SectionIndexRail
              chapter="01"
              label="Measurement Framework"
              theme="light"
              rightLabel="Attribution & Conversion Funnel"
            />
            <SectionHeader
              eyebrow="Performance Discipline"
              title="We Don't Just Market."
              editorialAccent="We Measure."
              description="Every campaign tracks source attribution, lead qualification ratios, and commercial pipeline impact."
              theme="light"
            />

            <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.number} className="h-full">
                    <SpotlightFrame
                      theme="light"
                      className="h-full rounded-2xl border border-[#D5DEE8] bg-[#FAFBFD] p-6"
                    >
                      <div className="flex items-center justify-between">
                        <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-xs font-bold text-[#0077B6] tabular-nums">
                          {item.number}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold text-[#07111F]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {item.text}
                      </p>
                    </SpotlightFrame>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 02: Consolidated Dashboard — Obsidian Cinema */}
        <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-[#F7F9FC]">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="02"
              label="Telemetry Overview"
              theme="dark"
              rightLabel="Illustrative Benchmark Console"
            />
            <SectionHeader
              eyebrow="Growth Visibility"
              title="Marketing Performance in"
              editorialAccent="One Clear View."
              description="A consolidated overview of campaign lead velocity, multi-channel attribution, and qualification health."
              theme="dark"
            />

            <RevealBlock>
            <div
              ref={consoleRef}
              className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] shadow-[0_28px_72px_rgba(2,6,14,0.75)]"
            >
              <div className="pts-hairline-cyan h-[2px] w-full" />
              <div className="p-5 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-[#14283D] pb-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                      PTS Digital Performance Console
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      Overall Funnel &amp; Lead Telemetry (Illustrative Benchmark)
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#35E6FF]">
                    6-Month Window · Aggregated Model
                  </span>
                </div>

                <StaggerGrid className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {overallStats.map((item) => (
                    <StaggerItem key={item.label}>
                      <article className="h-full rounded-xl border border-[#14283D] bg-[#0B1930] p-4 transition-all hover:-translate-y-0.5 hover:border-[#00D9FF]/50">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-[#C7D2DE]">{item.label}</span>
                          <span className="font-mono font-semibold text-[#35E6FF] tabular-nums">
                            {item.change}
                          </span>
                        </div>
                        <h4 className="mt-3 font-display text-2xl font-bold text-white tabular-nums">
                          <AnimatedCounterValue value={item.value} />
                        </h4>
                      </article>
                    </StaggerItem>
                  ))}
                </StaggerGrid>

                <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
                  <article className="rounded-xl border border-[#14283D] bg-[#0B1930] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                          Lead Velocity
                        </p>
                        <h4 className="mt-1 font-display text-lg font-bold text-white">
                          Monthly Lead Growth
                        </h4>
                      </div>
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={selectedMonth.month}
                          initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="rounded-lg border border-[#00D9FF]/35 bg-[#071525] px-3 py-1 font-mono text-xs text-[#35E6FF] tabular-nums"
                        >
                          {selectedMonth.month}: {selectedMonth.leads} leads
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    <div className="relative mt-6 flex h-[220px] items-end gap-2 sm:gap-5">
                      {monthlyPerformance.map((item, idx) => {
                        const height = (item.leads / maxLeads) * 100;
                        const active = idx === selectedMonthIdx;
                        return (
                          <button
                            key={item.month}
                            type="button"
                            onClick={() => setSelectedMonthIdx(idx)}
                            onMouseEnter={() => setSelectedMonthIdx(idx)}
                            aria-pressed={active}
                            aria-label={`${item.month}: ${item.leads} leads`}
                            className="group flex h-full flex-1 flex-col justify-end rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                          >
                            <span
                              className={`mb-2 text-center font-mono text-xs tabular-nums transition-colors ${
                                active ? "font-bold text-[#35E6FF]" : "text-[#94A3B8] group-hover:text-[#35E6FF]"
                              }`}
                            >
                              {item.leads}
                            </span>
                            <div className="flex w-full flex-1 items-end">
                              <motion.div
                                initial={
                                  prefersReduced ? { height: `${height}%` } : { height: "0%" }
                                }
                                animate={
                                  consoleRevealed || prefersReduced
                                    ? { height: `${height}%` }
                                    : { height: "0%" }
                                }
                                transition={{
                                  duration: 0.7,
                                  delay: idx * 0.06,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className={`w-full rounded-t-md border transition-all ${
                                  active
                                    ? "border-[#35E6FF] bg-gradient-to-t from-[#0077B6] via-[#00D9FF] to-[#35E6FF] shadow-[0_0_20px_rgba(0,217,255,0.28)]"
                                    : "border-[#00D9FF]/30 bg-gradient-to-t from-[#0077B6]/70 via-[#00D9FF]/75 to-[#35E6FF]/85 group-hover:brightness-110"
                                }`}
                              />
                            </div>
                            <span
                              className={`mt-2.5 text-center font-mono text-xs transition-colors ${
                                active ? "font-bold text-white" : "text-[#C7D2DE]"
                              }`}
                            >
                              {item.month}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </article>

                  <article className="rounded-xl border border-[#14283D] bg-[#0B1930] p-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                      Acquisition Channels
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-white">
                      Channel Contribution
                    </h4>

                    <div className="mt-6 space-y-5">
                      {overallSources.map((source, idx) => (
                        <div key={source.name}>
                          <div className="mb-2 flex justify-between text-xs">
                            <span className="text-[#C7D2DE]">{source.name}</span>
                            <span className="font-mono font-semibold text-white tabular-nums">
                              {source.percentage}%
                            </span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-sm bg-[#14283D]">
                            <motion.div
                              initial={
                                prefersReduced
                                  ? { width: `${source.percentage}%` }
                                  : { width: "0%" }
                              }
                              animate={
                                consoleRevealed || prefersReduced
                                  ? { width: `${source.percentage}%` }
                                  : { width: "0%" }
                              }
                              transition={{
                                duration: 0.72,
                                delay: 0.1 + idx * 0.08,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="h-full rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 rounded-xl border border-[#14283D] bg-[#071525] p-4">
                      <p className="text-xs text-[#C7D2DE]">
                        Blended Lead-to-Deal Conversion
                      </p>
                      <div className="mt-2 flex items-end justify-between">
                        <span className="font-display text-3xl font-bold text-white tabular-nums">
                          17.7%
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#35E6FF]">
                          Compounding
                        </span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
            </RevealBlock>
          </div>
        </section>

        {/* Chapter 03: Client Growth Stories — Ivory Editorial */}
        <section className="pts-section bg-ivory-editorial relative">
          <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="03"
              label={`Client Growth Stories (${String(growthStories.length).padStart(2, "0")})`}
              theme="light"
              rightLabel="Sector-Specific Attribution"
            />
            <SectionHeader
              eyebrow="Client Growth Stories"
              title="Digital Marketing"
              editorialAccent="Outcomes."
              description="Deep dives into how PTS structures campaigns across real estate, jewellery, interiors, and consumer brands."
              theme="light"
            />

            <StaggerGrid className="grid gap-6 md:grid-cols-2">
              {growthStories.map((story, index) => (
                <StaggerItem key={story.slug} className="h-full">
                  <SpotlightFrame
                    theme="light"
                    className="group h-full rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_12px_32px_rgba(7,21,37,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0077B6]/70"
                  >
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                  <Link
                    to={`/growth-results/${story.slug}`}
                    className="flex h-full flex-col justify-between p-6 sm:p-8"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                            {story.industry}
                          </p>
                          <h3 className="mt-2 font-display text-2xl font-bold text-[#07111F] group-hover:text-[#0077B6]">
                            {story.company}
                          </h3>
                          <p className="mt-1 text-xs font-semibold text-[#0077B6]">
                            {story.focus}
                          </p>
                        </div>
                        <span className="font-mono text-xs font-bold text-[#0077B6] tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                        {story.shortDescription}
                      </p>

                      <p className="mt-4 font-mono text-xs text-[#64748B]">
                        {story.services.slice(0, 4).join(" · ")}
                      </p>
                    </div>

                    <div>
                      <div className="mt-6 grid grid-cols-2 gap-3">
                        {story.campaignResults.slice(0, 2).map((result) => (
                          <div
                            key={result.label}
                            className="rounded-xl border border-[#E6ECF3] bg-[#FAFBFD] p-4"
                          >
                            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#64748B]">
                              {result.label}
                            </p>
                            <p className="mt-1 font-display text-xl font-bold text-[#07111F] tabular-nums">
                              {result.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#E6ECF3] pt-4 text-xs font-semibold text-[#07111F]">
                        <span>Inspect Full Case Study</span>
                        <ArrowUpRight className="h-4 w-4 text-[#0077B6] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </Link>
                  </SpotlightFrame>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 04: Bottom CTA on Obsidian Cinema */}
        <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="04"
              label="Next Step"
              theme="dark"
              rightLabel="Measurable Demand Generation"
            />
            <RevealBlock>
            <div className="pts-glass-dark grid gap-8 overflow-hidden rounded-2xl lg:grid-cols-[1fr_1fr] lg:items-center">
              <div className="p-7 sm:p-10">
                <p className="pts-eyebrow text-[#00D9FF]">Growth With Purpose</p>
                <h2 className="pts-section-title mt-2 text-white">
                  Turn Marketing Spend Into{" "}
                  <span className="font-editorial italic font-normal text-[#35E6FF]">
                    Pipeline.
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#C7D2DE]">
                  Speak with our team about your customer acquisition goals, funnel
                  bottlenecks, and measurable growth roadmap.
                </p>
                <Link to="/contact" className="pts-btn-cyan mt-6">
                  <span>Start Your Growth Journey</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid gap-3 p-7 sm:grid-cols-2 sm:p-10 lg:pl-0">
                {[
                  "Audience-first targeting",
                  "Dedicated conversion landing pages",
                  "Transparent CRM lead attribution",
                  "Continuous bid & creative optimization",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[#14283D] bg-[#071525]/90 p-4 text-xs leading-relaxed text-[#C7D2DE]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            </RevealBlock>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default GrowthResults;