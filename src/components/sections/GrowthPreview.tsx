import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import {
  AmbientCyanField,
  AnimatedCounterValue,
  ArchitecturalCorners,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
  useRevealOnce,
} from "../common/MotionPrimitives";

const stats = [
  { tag: "Inbound Pipeline", value: "2,500+", label: "Leads Generated", change: "+24%" },
  { tag: "Client Portfolio", value: "35+", label: "Businesses Helped", change: "+12%" },
  { tag: "Sales Impact", value: "450+", label: "Conversions", change: "+18%" },
  { tag: "Media Operations", value: "50+", label: "Campaigns Managed", change: "+21%" },
];

const sourceData = [
  { name: "Google Ads", value: 42 },
  { name: "Meta Ads", value: 31 },
  { name: "Website", value: 17 },
  { name: "WhatsApp", value: 10 },
];

const monthlyData = [
  { month: "Mar", value: 240 },
  { month: "Apr", value: 305 },
  { month: "May", value: 352 },
  { month: "Jun", value: 401 },
  { month: "Jul", value: 468 },
  { month: "Aug", value: 535 },
];

export default function GrowthPreview() {
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(
    monthlyData.length - 1
  );
  const sectionContainerRef = useRef<HTMLDivElement | null>(null);
  const isRevealed = useRevealOnce(sectionContainerRef);

  const maxValue = Math.max(...monthlyData.map((item) => item.value));
  const activeMonth =
    monthlyData[selectedMonthIdx] ?? monthlyData[monthlyData.length - 1];
  const baseValue = monthlyData[0].value;
  const pctVsMar = Math.round(
    ((activeMonth.value - baseValue) / baseValue) * 100
  );

  return (
    <section
      id="growth-preview"
      className="bg-charcoal-atelier pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
    >
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-30" />
      <AmbientCyanField />

      <div ref={sectionContainerRef} className="pts-container relative z-10">
        <SectionIndexRail
          chapter="07C"
          label="Growth Performance"
          theme="dark"
          rightLabel="Acquisition & Revenue Analytics"
        />

        <RevealBlock className="mb-5 flex flex-col gap-3 sm:mb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="pts-section-title text-[#F7F9FC]">
              Growth We&apos;ve{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Delivered.
              </span>
            </h2>

            <p className="pts-lead mt-1.5 text-[#C5D0DC]">
              See how PTS turns search and paid acquisition into structured, trackable pipeline conversions.
            </p>
          </div>

          <Link to="/growth-results" className="pts-btn-secondary-dark text-xs">
            <span>Explore Full Results</span>
            <ArrowRight className="h-4 w-4 text-[#35E6FF]" />
          </Link>
        </RevealBlock>

        {/* Top 4 KPI Tiles with Live Count-Up */}
        <div className="mb-5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {stats.map((item, idx) => (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
              }
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <SpotlightFrame
                theme="dark"
                tilt
                className="pts-glass-dark relative h-full overflow-hidden p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D9FF]/60"
              >
                <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-px opacity-75" />
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C5D0DC]">
                    {item.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#35E6FF] tabular-nums">
                    <TrendingUp className="h-3 w-3" />
                    {item.change}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold leading-none tracking-[-0.025em] text-[#F7F9FC] sm:text-[28px] tabular-nums">
                  <AnimatedCounterValue value={item.value} />
                </h3>

                <p className="mt-1 text-xs text-[#C5D0DC]">{item.label}</p>
              </SpotlightFrame>
            </motion.article>
          ))}
        </div>

        {/* Analytics Split View */}
        <div className="grid gap-4 lg:grid-cols-[1.55fr_0.85fr]">
          <RevealBlock
            direction="left"
            className="pts-glass-dark relative overflow-hidden p-4 sm:p-5"
          >
            <ArchitecturalCorners theme="dark" />
            <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-px opacity-80" />
            <div className="flex flex-col justify-between gap-2.5 border-b border-[#14283D] pb-2.5 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                  Lead Performance
                </p>
                <h3 className="font-display mt-0.5 text-base font-bold tracking-[-0.02em] text-[#F7F9FC] sm:text-lg">
                  Qualified Leads Generated
                </h3>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMonth.month}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="rounded-lg border border-[#14283D] bg-[#040A13]/90 px-3 py-1 font-mono text-xs font-semibold text-[#35E6FF] tabular-nums"
                >
                  {activeMonth.month} · {activeMonth.value} Leads
                  {pctVsMar > 0 ? ` (+${pctVsMar}% vs Mar)` : " (Baseline)"}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative mt-3.5 flex h-[145px] items-end gap-2.5 sm:gap-5">
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-6">
                {[1, 2, 3, 4, 5].map((line) => (
                  <div
                    key={line}
                    className="border-t border-dashed border-[#14283D]"
                  />
                ))}
              </div>

              {monthlyData.map((item, index) => {
                const height = (item.value / maxValue) * 100;
                const isSelected = index === selectedMonthIdx;

                return (
                  <button
                    key={item.month}
                    type="button"
                    onMouseEnter={() => setSelectedMonthIdx(index)}
                    onFocus={() => setSelectedMonthIdx(index)}
                    onClick={() => setSelectedMonthIdx(index)}
                    aria-label={`${item.month}: ${item.value} qualified leads`}
                    aria-pressed={isSelected}
                    className="group relative z-10 flex h-full flex-1 flex-col justify-end text-center focus-visible:outline-none"
                  >
                    <span
                      className={`mb-1.5 text-center font-mono text-xs font-medium transition-colors tabular-nums ${
                        isSelected
                          ? "font-bold text-[#35E6FF]"
                          : "text-[#C5D0DC] group-hover:text-[#35E6FF]"
                      }`}
                    >
                      {item.value}
                    </span>

                    <motion.div
                      initial={{ height: 0 }}
                      animate={
                        isRevealed ? { height: `${height}%` } : { height: 0 }
                      }
                      transition={{
                        duration: 0.75,
                        delay: index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`w-full rounded-t-md border transition-colors duration-200 ${
                        isSelected
                          ? "border-[#35E6FF] bg-gradient-to-t from-[#3478F6] via-[#00D9FF] to-[#35E6FF] shadow-[0_0_24px_rgba(0,217,255,0.28)]"
                          : "border-[#00D9FF]/30 bg-gradient-to-t from-[#3478F6]/70 via-[#00D9FF]/60 to-[#35E6FF]/70 group-hover:border-[#00D9FF]"
                      }`}
                    />

                    <span
                      className={`mt-2 text-center font-mono text-xs transition-colors ${
                        isSelected
                          ? "font-semibold text-[#F7F9FC]"
                          : "text-[#C5D0DC]"
                      }`}
                    >
                      {item.month}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 grid gap-2.5 border-t border-[#14283D] pt-3 sm:grid-cols-3">
              {[
                ["535", "Peak Monthly Leads"],
                ["+123%", "6-Month Trajectory"],
                ["450+", "Tracked Conversions"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#14283D] bg-[#040A13]/90 px-3 py-2"
                >
                  <p className="font-mono text-sm font-bold text-[#35E6FF] tabular-nums sm:text-base">
                    <AnimatedCounterValue value={value} />
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#C5D0DC]">{label}</p>
                </div>
              ))}
            </div>
          </RevealBlock>

          <RevealBlock
            direction="right"
            delay={0.08}
            className="pts-glass-dark relative flex flex-col justify-between overflow-hidden p-4 sm:p-5"
          >
            <ArchitecturalCorners theme="dark" />
            <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-px opacity-80" />
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                    Acquisition
                  </p>
                  <h3 className="font-display mt-0.5 text-base font-bold tracking-[-0.02em] text-[#F7F9FC] sm:text-lg">
                    Lead Sources
                  </h3>
                </div>

                <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#00D9FF]/35 bg-[#040A13]">
                  <BarChart3 className="h-4 w-4 text-[#35E6FF]" strokeWidth={1.8} />
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {sourceData.map((source, index) => (
                  <div key={source.name}>
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#F7F9FC]/90">
                        {source.name}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#35E6FF] tabular-nums">
                        {source.value}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-sm bg-[#040A13]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={
                          isRevealed
                            ? { width: `${source.value}%` }
                            : { width: 0 }
                        }
                        transition={{
                          duration: 0.7,
                          delay: index * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-sm bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3">
              <div className="rounded-xl border border-[#14283D] bg-[#040A13]/90 p-3">
                <div className="flex items-start gap-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-[#00D9FF]/35 bg-[#07111F]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#35E6FF]" />
                  </span>

                  <div>
                    <p className="text-xs font-semibold text-[#F7F9FC]">
                      Google Ads leads acquisition share
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#C5D0DC]">
                      Illustrative reporting view; live dashboards configured per client account.
                    </p>
                  </div>
                </div>
              </div>

              <Link to="/growth-results" className="pts-btn-cyan group mt-2.5 w-full text-xs">
                <span>View Complete Dashboard</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
