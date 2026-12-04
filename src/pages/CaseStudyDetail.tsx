import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import BookingModal from "@/components/BookingModal";
import {
  AmbientCyanField,
  ImageReveal,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";
import { VERIFIED_CASE_STUDIES } from "@/data/caseStudiesData";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Quote,
  ShieldCheck,
  Target,
  Wrench,
} from "lucide-react";

const CaseStudyDetail = () => {
  const { id } = useParams();
  const [bookingOpen, setBookingOpen] = useState(false);

  const studyIndex = VERIFIED_CASE_STUDIES.findIndex((item) => item.id === id);
  const study = studyIndex >= 0 ? VERIFIED_CASE_STUDIES[studyIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [id]);

  if (!study) {
    return (
      <Layout>
        <section className="bg-obsidian-cinema flex min-h-[70vh] items-center justify-center px-5 pt-28 text-center text-white">
          <div className="max-w-lg">
            <p className="pts-eyebrow text-[#00D9FF]">Client Case Dossier</p>
            <h1 className="pts-page-title mt-3 text-white">
              Case Study Not Found
            </h1>
            <p className="mt-3 text-sm leading-7 text-[#C7D2DE]">
              The requested case study could not be located. Browse our full
              library of client deliveries across industries.
            </p>
            <Link to="/case-studies" className="pts-btn-cyan mt-7">
              <ArrowLeft className="h-4 w-4" />
              <span>All Case Studies</span>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const total = VERIFIED_CASE_STUDIES.length;
  const prevStudy =
    VERIFIED_CASE_STUDIES[(studyIndex - 1 + total) % total];
  const nextStudy = VERIFIED_CASE_STUDIES[(studyIndex + 1) % total];
  const isPhotography = study.image.startsWith("/media/");

  return (
    <Layout>
      <SeoHead
        title={`${study.client} Case Study — ${study.title} | Pawar Technology Services`}
        description={`${study.challenge} ${study.outcome}`}
        path={`/case-studies/${study.id}`}
      />

      <SubpageHero
        variant="cinematic"
        tone="electric"
        eyebrow={`${study.industry} · Client Case Study`}
        title={study.client}
        accentTitle={study.category}
        description={study.title}
        image={
          isPhotography ? study.image : MEDIA_PHOTOS.portfolio.boardroom
        }
        imageAlt={`${study.client} case study banner`}
        highlights={[
          { label: "Industry", value: study.industry },
          { label: "Core Stack", value: study.technologyUsed.slice(0, 2).join(" · ") },
          { label: "Practice", value: study.recommendedBookingService },
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Case Studies", to: "/case-studies" },
          { label: study.client },
        ]}
        actions={
          <>
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pts-btn-cyan"
              >
                <span>Visit Live Website</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className={
                study.liveUrl ? "pts-btn-secondary-dark" : "pts-btn-cyan"
              }
            >
              <span>Discuss Similar Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        }
      />

      {/* Quick Engagement Strip */}
      <section className="overflow-x-clip border-b border-[#14283D] bg-[#071525] py-7 text-white">
        <div className="pts-container grid grid-cols-2 gap-6 md:grid-cols-4">
          <div className="flex items-start gap-3">
            <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9EB3CA]">
                Client Partner
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                {study.client}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Target className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9EB3CA]">
                Industry Sector
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                {study.industry}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9EB3CA]">
                Primary Technology
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                {study.technologyUsed.slice(0, 2).join(" · ")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#35E6FF]" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9EB3CA]">
                PTS Practice
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                {study.recommendedBookingService}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Structured Dossier — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial relative overflow-x-clip text-[#07111F]">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-55" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter={String(studyIndex + 1).padStart(2, "0")}
            label="Structured Engagement Dossier"
            theme="light"
            rightLabel={`${study.client} · ${study.category}`}
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Main Narrative */}
            <div className="space-y-8 lg:col-span-8">
              {/* Visual Showcase Frame */}
              <RevealBlock>
                <SpotlightFrame
                  theme="light"
                  className="overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_16px_44px_rgba(7,21,37,0.06)]"
                >
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                  <ImageReveal
                    src={study.image}
                    alt={`${study.client} showcase preview`}
                    fit={isPhotography ? "cover" : "contain"}
                    aspectClassName="aspect-[16/9]"
                    className="bg-[#040A13]"
                    imgClassName={isPhotography ? "" : "p-4 sm:p-6"}
                    overlayClassName={
                      isPhotography
                        ? "bg-gradient-to-t from-[#040A13]/30 via-transparent to-transparent"
                        : "hidden"
                    }
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6ECF3] bg-[#FAFBFD] px-6 py-3.5 text-xs text-[#475569]">
                    <span className="font-mono font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                      Project Visual Showcase · {study.client}
                    </span>
                    <span>{study.tags.join(" · ")}</span>
                  </div>
                </SpotlightFrame>
              </RevealBlock>

              {/* 01 Overview & 02 Challenge */}
              <div className="grid gap-6 md:grid-cols-2">
                <RevealBlock>
                  <article className="h-full rounded-2xl border border-[#D5DEE8] bg-white p-6 shadow-sm sm:p-7">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                      01 · Overview
                    </p>
                    <h2 className="pts-card-title mt-2 text-[#07111F]">
                      Client Background &amp; Context
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[#475569]">
                      {study.clientIntroduction}
                    </p>
                  </article>
                </RevealBlock>

                <RevealBlock delay={0.05}>
                  <article className="h-full rounded-2xl border border-[#D5DEE8] bg-white p-6 shadow-sm sm:p-7">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                      02 · Challenge
                    </p>
                    <h2 className="pts-card-title mt-2 text-[#07111F]">
                      Core Operational Bottleneck
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[#475569]">
                      {study.challenge}
                    </p>
                  </article>
                </RevealBlock>
              </div>

              {/* 03 Solution & 04 Implementation */}
              <RevealBlock>
                <SpotlightFrame
                  theme="light"
                  className="rounded-2xl border border-[#D5DEE8] bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="grid gap-8 border-b border-[#E6ECF3] pb-7 md:grid-cols-12">
                    <div className="md:col-span-12">
                      <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                        <Wrench className="h-4 w-4" />
                        <span>03 · Solution</span>
                      </div>
                      <h2 className="pts-subsection-title mt-2 text-[#07111F]">
                        Architecture &amp; Engineering Direction
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">
                        {study.solutionImplemented}
                      </p>
                    </div>
                  </div>

                  <div className="pt-7">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                      04 · Implementation Steps
                    </p>
                    <ul className="mt-4 space-y-3">
                      {study.strategy.map((step, idx) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 rounded-xl border border-[#E6ECF3] bg-[#FAFBFD] px-4 py-3 text-sm text-[#07111F]"
                        >
                          <span className="mt-0.5 font-mono text-xs font-bold text-[#0077B6] tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-[#E6ECF3] pt-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#475569]">
                        Technology Stack Deployed
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {study.technologyUsed.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] px-3 py-1.5 font-mono text-xs font-semibold text-[#07111F]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightFrame>
              </RevealBlock>

              {/* 05 Results */}
              <RevealBlock>
                <article className="bg-obsidian-cinema relative overflow-hidden rounded-2xl border border-[#1E3A5F] p-6 text-white shadow-[0_24px_64px_rgba(4,10,19,0.22)] sm:p-8">
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[2px]" />
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#35E6FF]">
                    05 · Results &amp; Delivery Outcome
                  </p>
                  <div className="mt-3 flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#00D9FF]" />
                    <p className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                      {study.outcome}
                    </p>
                  </div>

                  {study.testimonial && (
                    <blockquote className="mt-6 rounded-xl border border-[#14283D] bg-[#071525] p-5">
                      <Quote className="h-4 w-4 text-[#00D9FF]" />
                      <p className="mt-2 font-editorial text-base italic leading-relaxed text-[#E2E8F0] sm:text-lg">
                        &ldquo;{study.testimonial}&rdquo;
                      </p>
                      <footer className="mt-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#35E6FF]">
                        — {study.client}
                      </footer>
                    </blockquote>
                  )}
                </article>
              </RevealBlock>
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <RevealBlock direction="right">
                <div className="rounded-2xl border border-[#D5DEE8] bg-white p-6 shadow-sm">
                  <h3 className="font-display text-lg font-bold text-[#07111F]">
                    Related PTS Services
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#475569]">
                    Capabilities aligned with this client delivery.
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {study.relatedServices.map((srv) => (
                      <Link
                        key={srv.href}
                        to={srv.href}
                        className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] px-4 py-3 text-xs font-semibold text-[#07111F] transition hover:border-[#0077B6] hover:text-[#0077B6]"
                      >
                        <span>{srv.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#0077B6]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="bg-obsidian-cinema relative overflow-hidden rounded-2xl border border-[#1E3A5F] p-6 text-white shadow-[0_20px_54px_rgba(7,21,37,0.22)]">
                  <AmbientCyanField intensity="subtle" />
                  <div className="pts-hairline-cyan relative z-10 -mx-6 -mt-6 mb-5 h-[2px]" />
                  <div className="relative z-10">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                      Next Step
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold">
                      Planning a Similar Engagement?
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#C7D2DE]">
                      Speak directly with our Pune engineering and design team
                      about architecture, timeline, and delivery milestones.
                    </p>
                    <div className="mt-5 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="pts-btn-cyan w-full justify-center text-xs"
                      >
                        <span>Book Strategy Call</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      {study.liveUrl && (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pts-btn-secondary-dark w-full justify-center text-xs"
                        >
                          <span>Visit Live Website</span>
                          <ExternalLink className="h-3.5 w-3.5 text-[#35E6FF]" />
                        </a>
                      )}
                      <Link
                        to="/case-studies"
                        className="pts-btn-secondary-dark w-full justify-center text-xs"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>All Case Studies</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </RevealBlock>
            </aside>
          </div>

          {/* Sequential Case Study Navigation */}
          <div className="mt-14 border-t border-[#D5DEE8] pt-10">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                Browse Case Studies ({String(studyIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")})
              </p>
              <Link
                to="/case-studies"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-[#07111F] hover:text-[#0077B6]"
              >
                <span>Back to Case Study Index</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Link
                to={`/case-studies/${prevStudy.id}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#D5DEE8] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#0077B6] hover:shadow-md"
              >
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Previous Case Study</span>
                  </span>
                  <h3 className="mt-1.5 truncate font-display text-lg font-bold text-[#07111F] group-hover:text-[#0077B6]">
                    {prevStudy.client}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#475569]">
                    {prevStudy.title}
                  </p>
                </div>
              </Link>

              <Link
                to={`/case-studies/${nextStudy.id}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#D5DEE8] bg-white p-6 text-right transition hover:-translate-y-0.5 hover:border-[#0077B6] hover:shadow-md"
              >
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center justify-end gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                    <span>Next Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="mt-1.5 truncate font-display text-lg font-bold text-[#07111F] group-hover:text-[#0077B6]">
                    {nextStudy.client}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#475569]">
                    {nextStudy.title}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService={study.recommendedBookingService}
      />
    </Layout>
  );
};

export default CaseStudyDetail;
