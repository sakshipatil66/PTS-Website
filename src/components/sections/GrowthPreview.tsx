import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  SectionIndexRail,
  SpotlightFrame,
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

const fadeInUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

export default function GrowthPreview() {
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(
    monthlyData.length - 1
  );
  const maxValue = Math.max(...monthlyData.map((item) => item.value));
  const activeMonth = monthlyData[selectedMonthIdx] ?? monthlyData[monthlyData.length - 1];
  const baseValue = monthlyData[0].value;
  const pctVsMar = Math.round(((activeMonth.value - baseValue) / baseValue) * 100);

  return (
    <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]">
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-30" />
      <AmbientCyanField />

      <motion.div
        className="pts-container relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        variants={staggerContainer}
      >
        <SectionIndexRail
          chapter="08"
          label="Growth Performance"
          theme="dark"
          rightLabel="Acquisition & Revenue Analytics"
        />

        <motion.div
          variants={fadeInUp}
          className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h2 className="pts-section-title text-[#F7F9FC]">
              Growth We&apos;ve{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Delivered.
              </span>
            </h2>

            <p className="pts-lead mt-4 text-[#C5D0DC]">
              From search and paid campaigns to structured lead funnels, see how
              PTS turns marketing activity into measurable business traction.
            </p>
          </div>

          <Link to="/growth-results" className="pts-btn-secondary-dark text-sm">
            <span>Explore Full Results</span>
            <ArrowRight className="h-4 w-4 text-[#35E6FF]" />
          </Link>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {stats.map((item) => (
            <motion.article key={item.label} variants={fadeInUp}>
              <SpotlightFrame
                theme="dark"
                tilt
                className="pts-glass-dark relative h-full overflow-hidden p-6 transition-all duration-300 hover:border-[#00D9FF]/60"
              >
                <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-px opacity-75" />
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#C5D0DC]">
                    {item.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#35E6FF] tabular-nums">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {item.change}
                  </span>
                </div>

                <h3 className="font-display text-[28px] font-bold leading-none tracking-[-0.025em] text-[#F7F9FC] sm:text-[34px] tabular-nums">
                  {item.value}
                </h3>

                <p className="mt-2.5 text-xs text-[#C5D0DC]">{item.label}</p>
              </SpotlightFrame>
            </motion.article>
          ))}
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.55fr_0.85fr]">
          <motion.article
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55 }}
            className="pts-glass-dark relative overflow-hidden p-6 sm:p-7 lg:p-8"
          >
            <ArchitecturalCorners theme="dark" />
            <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-px opacity-80" />
            <div className="flex flex-col justify-between gap-4 border-b border-[#14283D] pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                  Lead Performance
                </p>
                <h3 className="font-display mt-1 text-lg font-bold tracking-[-0.02em] text-[#F7F9FC] sm:text-xl">
                  Qualified Leads Generated
                </h3>
              </div>

              <div className="rounded-lg border border-[#14283D] bg-[#040A13]/90 px-3 py-1.5 font-mono text-xs font-semibold text-[#35E6FF] tabular-nums">
                {activeMonth.month} · {activeMonth.value} Leads
                {pctVsMar > 0 ? ` (+${pctVsMar}% vs Mar)` : " (Baseline)"}
              </div>
            </div>

            <div className="relative mt-7 flex h-[230px] items-end gap-2.5 sm:gap-5">
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-7">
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
                      className={`mb-2 text-center font-mono text-xs font-medium transition-colors tabular-nums ${
                        isSelected
                          ? "text-[#35E6FF] font-bold"
                          : "text-[#C5D0DC] group-hover:text-[#35E6FF]"
                      }`}
                    >
                      {item.value}
                    </span>

                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.75,
                        delay: index * 0.06,
                        ease: "easeOut",
                      }}
                      className={`w-full rounded-t-md border transition-all duration-200 ${
                        isSelected
                          ? "border-[#35E6FF] bg-gradient-to-t from-[#3478F6] via-[#00D9FF] to-[#35E6FF] shadow-[0_0_24px_rgba(0,217,255,0.28)]"
                          : "border-[#00D9FF]/30 bg-gradient-to-t from-[#3478F6]/70 via-[#00D9FF]/60 to-[#35E6FF]/70 group-hover:border-[#00D9FF]"
                      }`}
                    />

                    <span
                      className={`mt-2.5 text-center font-mono text-xs transition-colors ${
                        isSelected ? "text-[#F7F9FC] font-semibold" : "text-[#C5D0DC]"
                      }`}
                    >
                      {item.month}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-3 border-t border-[#14283D] pt-5 sm:grid-cols-3">
              {[
                ["535", "Peak Monthly Leads"],
                ["+123%", "6-Month Trajectory"],
                ["450+", "Tracked Conversions"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#14283D] bg-[#040A13]/90 px-4 py-3.5"
                >
                  <p className="font-mono text-base font-bold text-[#35E6FF] tabular-nums">
                    {value}
                  </p>
                  <p className="mt-1 text-xs text-[#C5D0DC]">{label}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55 }}
            className="pts-glass-dark relative flex flex-col justify-between overflow-hidden p-6 sm:p-7 lg:p-8"
          >
            <ArchitecturalCorners theme="dark" />
            <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-px opacity-80" />
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                    Acquisition
                  </p>
                  <h3 className="font-display mt-1 text-lg font-bold tracking-[-0.02em] text-[#F7F9FC] sm:text-xl">
                    Lead Sources
                  </h3>
                </div>

                <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#00D9FF]/35 bg-[#040A13]">
                  <BarChart3 className="h-4 w-4 text-[#35E6FF]" strokeWidth={1.8} />
                </span>
              </div>

              <div className="mt-7 space-y-5">
                {sourceData.map((source, index) => (
                  <div key={source.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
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
                        whileInView={{ width: `${source.value}%` }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.7,
                          delay: index * 0.07,
                        }}
                        className="h-full rounded-sm bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <div className="rounded-xl border border-[#14283D] bg-[#040A13]/90 p-4">
                <div className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-[#00D9FF]/35 bg-[#07111F]">
                    <CheckCircle2 className="h-4 w-4 text-[#35E6FF]" />
                  </span>

                  <div>
                    <p className="text-xs font-semibold text-[#F7F9FC]">
                      Google Ads leads acquisition share
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#C5D0DC]">
                      Chart reflects an illustrative campaign reporting structure;
                      live client dashboards are configured per account.
                    </p>
                  </div>
                </div>
              </div>

              <Link to="/growth-results" className="pts-btn-cyan group mt-5 w-full text-sm">
                <span>View Complete Dashboard</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.article>
        </div>
      </motion.div>
    </section>
  );
}