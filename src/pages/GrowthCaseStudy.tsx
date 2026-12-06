import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  MagneticButton,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Target,
  TrendingUp,
} from "lucide-react";
import { growthStories } from "@/data/growthStories";

const GrowthCaseStudy = () => {
  const { slug } = useParams();
  const story = growthStories.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!story) {
    return (
      <Layout>
        <SeoHead
          title="Growth Case Study Not Found | Pawar Technology Services"
          description="The requested growth case study could not be located."
          path={`/growth-results/${slug || ""}`}
          noIndex
        />
        <section className="bg-obsidian-cinema flex min-h-[70vh] items-center justify-center px-5 pt-28 text-center text-white">
          <div className="max-w-lg">
            <p className="pts-eyebrow text-[#00D9FF]">Growth Dossier</p>
            <h1 className="pts-page-title mt-3 text-white">
              Growth Story Not Found
            </h1>
            <p className="mt-3 text-sm leading-7 text-[#C7D2DE]">
              The requested growth case study could not be located. Explore our
              verified acquisition and digital growth results across industries.
            </p>
            <Link to="/growth-results" className="pts-btn-cyan mt-7">
              <ArrowLeft className="h-4 w-4" />
              <span>All Growth Stories</span>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const maxLeads = Math.max(
    ...story.monthlyPerformance.map((item) => item.leads),
    1
  );

  return (
    <Layout>
      <SeoHead
        title={`${story.company} — ${story.focus} | PTS Growth Case Study`}
        description={story.shortDescription}
        path={`/growth-results/${story.slug}`}
      />
      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow={`${story.industry} · Growth Case Study`}
          title={story.company}
          accentTitle={story.focus}
          description={story.shortDescription}
          image="/media/generated/pts-network-environment.jpg"
          imageAlt={`${story.company} digital growth performance`}
          variant="cinematic"
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Growth Results", to: "/growth-results" },
            { label: story.company },
          ]}
          actions={
            <Link to="/growth-results" className="pts-btn-secondary-dark">
              <span>All Growth Stories</span>
              <ArrowUpRight className="h-4 w-4 text-[#35E6FF]" />
            </Link>
          }
        />

        {/* Chapter 01: Challenge & Approach — Charcoal Atelier */}
        <section className="pts-section bg-charcoal-atelier relative overflow-x-clip border-b border-[#14283D] text-[#F7F9FC]">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="01"
              label="Diagnostic & Acquisition Mandate"
              theme="dark"
              rightLabel={story.industry}
            />
            <StaggerGrid className="grid gap-6 md:grid-cols-2">
              {[
                {
                  icon: Target,
                  label: "01 · The Challenge",
                  title: "Diagnosing the growth opportunity.",
                  body: story.challenge,
                },
                {
                  icon: TrendingUp,
                  label: "02 · Our Approach",
                  title: "Building a measurable acquisition strategy.",
                  body: story.approach,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.label} className="h-full">
                    <SpotlightFrame
                      theme="dark"
                      className="pts-surface-charcoal h-full p-7 sm:p-9"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#040A13] text-[#35E6FF]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="pts-eyebrow mt-5 text-[#00D9FF]">
                        {item.label}
                      </p>
                      <h2 className="pts-subsection-title mt-2 text-[#F7F9FC]">
                        {item.title}
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-[#C5D0DC]">
                        {item.body}
                      </p>
                    </SpotlightFrame>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 02: Highlights — Crisp White */}
        <section className="pts-section border-b border-[#D5DEE8] bg-white">
          <div className="pts-container">
            <SectionIndexRail
              chapter="02"
              label="Growth Execution"
              theme="light"
              rightLabel="4 Strategic Levers"
            />
            <SectionHeader
              eyebrow="Growth Strategy"
              title="Key Execution"
              editorialAccent="Levers."
              theme="light"
            />

            <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {story.highlights.map((highlight, index) => (
                <StaggerItem key={highlight.title} className="h-full">
                  <SpotlightFrame
                    theme="light"
                    className="h-full rounded-2xl border border-[#D5DEE8] bg-[#FAFBFD] p-6"
                  >
                    <span className="font-mono text-xs font-bold text-[#0077B6] tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="pts-card-title mt-4 text-[#07111F]">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {highlight.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 03: Performance Charts — Obsidian Cinema */}
        <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-[#F7F9FC]">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="03"
              label="Acquisition Telemetry"
              theme="dark"
              rightLabel="6-Month Velocity"
            />
            <SectionHeader
              eyebrow="Campaign Results"
              title="Performance at a"
              editorialAccent="Glance."
              description={`Snapshot of ${story.company}'s lead volume progression and acquisition source mix.`}
              theme="dark"
            />

            <StaggerGrid className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {story.campaignResults.map((result) => (
                <StaggerItem key={result.label} className="h-full">
                  <article className="pts-glass-dark h-full rounded-xl p-5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#C7D2DE]">{result.label}</span>
                      {result.change && (
                        <span className="font-mono font-semibold text-[#35E6FF] tabular-nums">
                          {result.change}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                      {result.value}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <RevealBlock delay={0.08}>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
              <article className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] shadow-[0_24px_60px_rgba(2,6,14,0.65)]">
                <div className="pts-hairline-cyan h-[2px] w-full" />
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-3 border-b border-[#14283D] pb-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                        Performance Trend
                      </p>
                      <h3 className="pts-card-title mt-1 text-white">
                        Monthly Leads Generated
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#35E6FF]">
                      Last 6 Months
                    </span>
                  </div>

                  <div className="mt-6 flex h-[230px] items-end gap-3 sm:gap-5">
                    {story.monthlyPerformance.map((item) => {
                      const height = (item.leads / maxLeads) * 100;
                      return (
                        <div
                          key={item.month}
                          className="flex h-full flex-1 flex-col justify-end"
                        >
                          <span className="mb-2 text-center font-mono text-xs text-[#35E6FF] tabular-nums">
                            {item.leads}
                          </span>
                          <div
                            style={{ height: `${Math.max(height, 10)}%` }}
                            className="w-full rounded-t-md border border-[#00D9FF]/40 bg-gradient-to-t from-[#0077B6] via-[#00D9FF] to-[#35E6FF] transition-colors hover:brightness-110"
                          />
                          <span className="mt-2.5 text-center font-mono text-xs text-[#C7D2DE]">
                            {item.month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>

              <article className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] shadow-[0_24px_60px_rgba(2,6,14,0.65)]">
                <div className="pts-hairline-cyan h-[2px] w-full" />
                <div className="p-6 sm:p-8">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                    Channel Mix
                  </p>
                  <h3 className="pts-card-title mt-1 text-white">
                    Lead Sources
                  </h3>

                  <div className="mt-6 space-y-5">
                    {story.leadSources.map((item) => (
                      <div key={item.source}>
                        <div className="mb-2 flex items-center justify-between text-xs">
                          <span className="text-[#C7D2DE]">{item.source}</span>
                          <span className="font-mono font-semibold text-white tabular-nums">
                            {item.percentage}%
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-sm bg-[#14283D]">
                          <div
                            style={{ width: `${item.percentage}%` }}
                            className="h-full rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 rounded-xl border border-[#14283D] bg-[#0B1930] p-4">
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#35E6FF]">
                      Primary Mandate
                    </p>
                    <p className="mt-1.5 font-display text-base font-bold text-white">
                      {story.focus}
                    </p>
                  </div>
                </div>
              </article>
            </div>
            </RevealBlock>

            {story.resultNote && (
              <p className="mt-6 rounded-xl border border-[#14283D] bg-[#071525]/85 px-4 py-3 text-xs leading-relaxed text-[#C7D2DE]">
                Note: {story.resultNote}
              </p>
            )}
          </div>
        </section>

        {/* Chapter 04: Sequential Growth Story Navigation — Ivory Editorial */}
        {growthStories.length > 1 && (() => {
          const curIdx = growthStories.findIndex((item) => item.slug === story.slug);
          const prevStory =
            growthStories[(curIdx - 1 + growthStories.length) % growthStories.length];
          const nextStory = growthStories[(curIdx + 1) % growthStories.length];
          return (
            <section className="pts-section bg-ivory-editorial border-b border-[#D5DEE8]">
              <div className="pts-container">
                <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <p className="pts-eyebrow text-[#0077B6]">
                      Navigate Growth Dossiers ({String(curIdx + 1).padStart(2, "0")} /{" "}
                      {String(growthStories.length).padStart(2, "0")})
                    </p>
                    <h2 className="pts-subsection-title mt-1 text-[#07111F]">
                      Continue Exploring Growth Work
                    </h2>
                  </div>
                  <Link
                    to="/growth-results"
                    className="pts-link-underline inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[#0077B6]"
                  >
                    <span>View all growth stories</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <Link
                    to={`/growth-results/${prevStory.slug}`}
                    className="group flex items-center justify-between gap-5 rounded-2xl border border-[#D5DEE8] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#0077B6] hover:shadow-md"
                  >
                    <div>
                      <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Previous Story · {prevStory.industry}</span>
                      </p>
                      <h3 className="pts-card-title mt-1.5 text-[#07111F] group-hover:text-[#0077B6]">
                        {prevStory.company}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">{prevStory.focus}</p>
                    </div>
                  </Link>

                  <Link
                    to={`/growth-results/${nextStory.slug}`}
                    className="group flex items-center justify-between gap-5 rounded-2xl border border-[#D5DEE8] bg-white p-6 text-right transition hover:-translate-y-0.5 hover:border-[#0077B6] hover:shadow-md"
                  >
                    <div className="flex-1">
                      <p className="inline-flex items-center justify-end gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                        <span>Next Story · {nextStory.industry}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </p>
                      <h3 className="pts-card-title mt-1.5 text-[#07111F] group-hover:text-[#0077B6]">
                        {nextStory.company}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">{nextStory.focus}</p>
                    </div>
                  </Link>
                </div>
              </div>
            </section>
          );
        })()}

        {/* Bottom CTA — Obsidian Cinema */}
        <section className="pts-section bg-obsidian-cinema relative overflow-x-clip text-center text-[#F7F9FC]">
          <AmbientCyanField />
          <div className="pts-container relative z-10 max-w-3xl">
            <RevealBlock>
              <p className="pts-eyebrow text-[#00D9FF]">Your Growth Roadmap</p>
              <h2 className="pts-section-title mt-2 text-white">
                Ready to Scale Your{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  Digital Pipeline?
                </span>
              </h2>
              <p className="pts-lead mx-auto mt-3 text-[#C7D2DE]">
                Partner with PTS for measurable demand generation, analytics, and conversion execution.
              </p>
              <div className="mt-7 flex justify-center">
                <MagneticButton>
                  <Link to="/contact" className="pts-btn-cyan">
                    <span>Talk to Our Team</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>
              </div>
            </RevealBlock>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default GrowthCaseStudy;