import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  ImageReveal,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { PTS_PROJECTS } from "@/data/projectsData";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Code,
  ExternalLink,
  Layers,
  Maximize2,
  PlayCircle,
  ShieldCheck,
  Target,
  Users,
  Wrench,
  X,
} from "lucide-react";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = PTS_PROJECTS.find((p) => p.id === id);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedMediaIdx, setSelectedMediaIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedMediaIdx(0);
    setLightboxOpen(false);
  }, [id]);

  const gallery =
    project && project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project
        ? [{ src: project.image, caption: project.title }]
        : [];
  const galleryLength = gallery.length;

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowRight" && galleryLength > 1) {
        setSelectedMediaIdx((prev) => (prev + 1) % galleryLength);
      } else if (e.key === "ArrowLeft" && galleryLength > 1) {
        setSelectedMediaIdx(
          (prev) => (prev - 1 + galleryLength) % galleryLength
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, galleryLength]);

  if (!project) {
    return (
      <Layout>
        <section className="bg-obsidian-cinema flex min-h-[70vh] items-center justify-center px-5 pt-28 text-center text-white">
          <div className="max-w-lg">
            <p className="pts-eyebrow text-[#00D9FF]">Portfolio Entry</p>
            <h1 className="pts-page-title mt-3 text-white">
              Project Not Found
            </h1>
            <p className="mt-3 text-sm leading-7 text-[#C7D2DE]">
              The requested case entry could not be found. Browse our complete portfolio of production deliveries.
            </p>
            <Link to="/projects" className="pts-btn-cyan mt-7">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Projects</span>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const stackList = project.technology
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const activeMedia = gallery[selectedMediaIdx] || gallery[0];
  const objectives = project.objectives || project.details?.objectives || [];

  return (
    <Layout>
      <SeoHead
        title={`${project.title} — ${project.client} | PTS Portfolio`}
        description={project.description}
        path={`/projects/${project.id}`}
      />
      <SubpageHero
        variant="cinematic"
        eyebrow={`${project.industry} · ${project.status}`}
        title={project.title}
        description={project.description}
        image={
          project.image && project.image.startsWith("/media/")
            ? project.image
            : MEDIA_PHOTOS.portfolio.banner
        }
        imageAlt={project.title}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Projects", to: "/projects" },
          { label: project.title },
        ]}
        actions={
          <>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="pts-btn-cyan"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-secondary-dark"
            >
              <span>Discuss Similar Scope</span>
            </button>
          </>
        }
      />

      {/* Quick Specs Strip — Obsidian Cinema Accent */}
      <section className="overflow-x-clip border-b border-[#14283D] bg-[#071525] py-8 text-white">
        <div className="pts-container grid grid-cols-2 gap-6 md:grid-cols-4">
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-[#00D9FF]" />
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                Timeline
              </p>
              <p className="font-mono text-sm font-bold text-white tabular-nums">
                {project.timeline}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Code className="h-5 w-5 text-[#00D9FF]" />
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                Core Stack
              </p>
              <p className="text-sm font-bold text-white">{stackList[0]}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-[#35E6FF]" />
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                Status
              </p>
              <p className="text-sm font-bold text-white">{project.status}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Layers className="h-5 w-5 text-[#00D9FF]" />
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                Industry
              </p>
              <p className="text-sm font-bold text-white">{project.industry}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial relative overflow-x-clip">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Architecture & Delivery Brief"
            theme="light"
            rightLabel={project.client}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {/* Left 2 Columns */}
            <div className="space-y-8 lg:col-span-2">
              <RevealBlock direction="up">
                <SpotlightFrame
                  theme="light"
                  className="rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_36px_rgba(7,21,37,0.05)]"
                >
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Inspect screenshot fullscreen: ${activeMedia.caption}`}
                    className="group/media relative block w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                  >
                    <ImageReveal
                      src={activeMedia.src}
                      alt={activeMedia.caption}
                      fit={activeMedia.src.startsWith("/media/") ? "cover" : "contain"}
                      aspectClassName="aspect-[16/9]"
                      className="bg-[#040A13]"
                      imgClassName={
                        activeMedia.src.startsWith("/media/")
                          ? "object-center"
                          : "p-3 sm:p-4"
                      }
                      kenBurns={activeMedia.src.startsWith("/media/")}
                      overlayClassName={
                        activeMedia.src.startsWith("/media/")
                          ? "bg-gradient-to-t from-[#071525]/35 via-transparent to-transparent"
                          : "hidden"
                      }
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-lg border border-[#00D9FF]/40 bg-[#040A13]/90 px-3 py-1.5 font-mono text-xs font-semibold text-[#35E6FF] opacity-90 transition group-hover/media:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Fullscreen</span>
                    </span>
                  </button>

                  {gallery.length > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6ECF3] bg-[#FAFBFD] px-6 py-3">
                      <span className="font-mono text-xs font-semibold text-[#475569]">
                        {activeMedia.caption}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {gallery.map((item, idx) => (
                          <button
                            key={item.src + idx}
                            type="button"
                            onClick={() => setSelectedMediaIdx(idx)}
                            className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition ${
                              selectedMediaIdx === idx
                                ? "border-[#0077B6] bg-[#071525] text-[#35E6FF]"
                                : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6]"
                            }`}
                          >
                            View {String(idx + 1).padStart(2, "0")}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-7 sm:p-9">
                    <div className="pts-eyebrow flex items-center gap-2 text-[#0077B6]">
                      <Award className="h-4 w-4" />
                      <span>Project Overview</span>
                    </div>
                    <h2 className="pts-subsection-title mt-2 text-[#07111F]">
                      Delivery Scope &amp; Business Alignment
                    </h2>
                    <p className="pts-lead mt-3 text-[#475569]">
                      {project.description} Delivered on schedule within {project.timeline} for{" "}
                      {project.client}, combining responsive layout engineering, clear user conversion pathways, and production reliability testing.
                    </p>
                  </div>
                </SpotlightFrame>
              </RevealBlock>

              {/* Walkthrough Video Player when available */}
              {project.video && (
                <RevealBlock delay={0.04}>
                  <SpotlightFrame
                    theme="light"
                    className="rounded-2xl border border-[#D5DEE8] bg-white p-7 shadow-[0_10px_28px_rgba(7,21,37,0.04)] sm:p-9"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                      <PlayCircle className="h-4 w-4" />
                      <span>Platform Walkthrough Video</span>
                    </div>
                    <h2 className="pts-card-title mt-2 text-[#07111F]">
                      System Workflow &amp; Control Demonstration
                    </h2>
                    <div className="mt-4 overflow-hidden rounded-xl border border-[#D5DEE8] bg-[#040A13]">
                      <video
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        poster={project.image}
                        className="aspect-video w-full bg-[#040A13] object-contain"
                      >
                        <source src={project.video} type="video/mp4" />
                      </video>
                    </div>
                  </SpotlightFrame>
                </RevealBlock>
              )}

              {/* Challenge, Solution & Verified Outcomes */}
              {(project.challenge || project.solution || objectives.length > 0 || (project.verifiedOutcomes && project.verifiedOutcomes.length > 0)) && (
                <RevealBlock delay={0.06}>
                  <SpotlightFrame
                    theme="light"
                    className="rounded-2xl border border-[#D5DEE8] bg-white p-7 shadow-[0_10px_28px_rgba(7,21,37,0.04)] sm:p-9"
                  >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {project.challenge && (
                        <div className="rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-5">
                          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0077B6]">
                            <Target className="h-4 w-4" />
                            <span>Business Challenge</span>
                          </div>
                          <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                            {project.challenge}
                          </p>
                        </div>
                      )}
                      {project.solution && (
                        <div className="rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-5">
                          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0077B6]">
                            <Wrench className="h-4 w-4" />
                            <span>Engineering Solution</span>
                          </div>
                          <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                            {project.solution}
                          </p>
                        </div>
                      )}
                    </div>

                    {objectives.length > 0 && (
                      <div className="mt-6 border-t border-[#E6ECF3] pt-6">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">
                          Project Objectives
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {objectives.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#475569]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.verifiedOutcomes && project.verifiedOutcomes.length > 0 && (
                      <div className="mt-6 border-t border-[#E6ECF3] pt-6">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                          Verified Delivery Outcomes
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {project.verifiedOutcomes.map((outcome) => (
                            <li
                              key={outcome}
                              className="flex items-start gap-2.5 text-sm font-medium text-[#07111F]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </SpotlightFrame>
                </RevealBlock>
              )}

              <RevealBlock delay={0.08}>
                <SpotlightFrame
                  theme="light"
                  className="rounded-2xl border border-[#D5DEE8] bg-white p-7 shadow-[0_10px_28px_rgba(7,21,37,0.04)] sm:p-9"
                >
                  <h2 className="pts-card-title text-[#07111F]">
                    Engineering Stack &amp; Capabilities
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#475569]">
                    {stackList.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#0077B6] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-[#E6ECF3] pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                      Engagement Disciplines
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#07111F]">
                      {project.tags.map((tag, idx) => (
                        <span key={tag} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-[#0077B6]">
                              ·
                            </span>
                          )}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightFrame>
              </RevealBlock>

              {/* Security Audit Block */}
              {project.isSecurity && project.details && (
                <RevealBlock delay={0.1}>
                  <SpotlightFrame
                    theme="light"
                    className="rounded-2xl border border-[#D5DEE8] bg-white p-7 shadow-[0_10px_28px_rgba(7,21,37,0.04)] sm:p-9"
                  >
                    <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Security &amp; QA Assessment</span>
                    </div>
                    <h2 className="pts-subsection-title mt-2 text-[#07111F]">
                      Audit Findings &amp; Remediation Matrix
                    </h2>

                    {project.details.tools && (
                      <div className="mt-6">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#475569]">
                          Auditing Toolset
                        </p>
                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {project.details.tools.map((tool) => (
                            <div
                              key={tool.category}
                              className="rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-4"
                            >
                              <p className="text-xs font-bold text-[#0077B6]">
                                {tool.category}
                              </p>
                              <p className="mt-1 text-sm font-medium text-[#07111F]">
                                {tool.tools}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.details.riskAssessment && (
                      <div className="mt-8">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#475569]">
                          Control Verification
                        </p>
                        <div className="mt-3 overflow-hidden rounded-xl border border-[#D5DEE8]">
                          {project.details.riskAssessment.map((item) => (
                            <div
                              key={item.category}
                              className="flex items-center justify-between border-b border-[#D5DEE8] px-4 py-3 text-sm last:border-b-0"
                            >
                              <span className="font-medium text-[#07111F]">
                                {item.category}
                              </span>
                              <span className="font-mono text-xs font-semibold text-[#0077B6]">
                                {item.severity} · {item.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </SpotlightFrame>
                </RevealBlock>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <RevealBlock direction="right">
                <div className="rounded-2xl border border-[#D5DEE8] bg-white p-7 shadow-[0_8px_24px_rgba(7,21,37,0.04)]">
                  <h3 className="pts-card-title text-[#07111F]">
                    Engagement Summary
                  </h3>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Users className="mt-0.5 h-4 w-4 text-[#0077B6]" />
                      <div>
                        <dt className="text-xs text-[#64748B]">Client</dt>
                        <dd className="font-semibold text-[#07111F]">
                          {project.client}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Layers className="mt-0.5 h-4 w-4 text-[#0077B6]" />
                      <div>
                        <dt className="text-xs text-[#64748B]">Industry</dt>
                        <dd className="font-semibold text-[#07111F]">
                          {project.industry}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 text-[#0077B6]" />
                      <div>
                        <dt className="text-xs text-[#64748B]">Delivery Window</dt>
                        <dd className="font-mono font-semibold text-[#07111F] tabular-nums">
                          {project.timeline}
                        </dd>
                      </div>
                    </div>
                    <div className="pt-2">
                      <div className="mb-1.5 flex justify-between text-xs">
                        <span className="text-[#475569]">Completion</span>
                        <span className="font-mono font-bold text-[#0077B6] tabular-nums">
                          {project.progress}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-sm bg-[#E6ECF3]">
                        <div
                          className="h-1.5 rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  </dl>
                </div>

                {project.relatedServices && project.relatedServices.length > 0 && (
                  <div className="rounded-2xl border border-[#D5DEE8] bg-white p-7 shadow-[0_8px_24px_rgba(7,21,37,0.04)]">
                    <h3 className="pts-card-title text-[#07111F]">
                      Related PTS Services
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#475569]">
                      Explore the capabilities behind this delivery.
                    </p>
                    <div className="mt-4 space-y-2.5">
                      {project.relatedServices.map((svc) => (
                        <Link
                          key={svc.to}
                          to={svc.to}
                          className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] px-4 py-3 text-xs font-semibold text-[#07111F] transition hover:border-[#0077B6] hover:text-[#0077B6]"
                        >
                          <span>{svc.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#0077B6]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-obsidian-cinema relative overflow-hidden rounded-2xl border border-[#1E3A5F] text-white shadow-[0_24px_64px_rgba(7,21,37,0.28)]">
                  <AmbientCyanField />
                  <div className="pts-hairline-cyan relative z-10 h-[2px] w-full" />
                  <div className="relative z-10 p-7">
                    <h3 className="pts-card-title">
                      Planning a Similar Launch?
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#C7D2DE]">
                      Work directly with our Pune engineering team on scope, timeline, and scalable architecture.
                    </p>
                    <div className="mt-6 flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="pts-btn-cyan w-full justify-center"
                      >
                        <span>Book Strategy Call</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <Link
                        to="/contact#roi"
                        className="pts-btn-secondary-dark w-full justify-center"
                      >
                        <span>Calculate Project ROI</span>
                      </Link>
                      <Link
                        to="/projects"
                        className="pts-btn-secondary-dark w-full justify-center"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>All Projects</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </RevealBlock>
            </aside>
          </div>
          {/* Sequential Previous / Next Project Navigation */}
          {(() => {
            const pIndex = PTS_PROJECTS.findIndex((p) => p.id === project.id);
            const totalP = PTS_PROJECTS.length;
            if (pIndex < 0 || totalP < 2) return null;
            const prevProject = PTS_PROJECTS[(pIndex - 1 + totalP) % totalP];
            const nextProject = PTS_PROJECTS[(pIndex + 1) % totalP];
            return (
              <div className="mt-14 border-t border-[#D5DEE8] pt-10">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                    Navigate Portfolio ({String(pIndex + 1).padStart(2, "0")} / {String(totalP).padStart(2, "0")})
                  </p>
                  <Link
                    to="/projects"
                    className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 text-xs font-bold text-[#07111F] hover:text-[#0077B6]"
                  >
                    <span>All Delivered Projects</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <Link
                    to={`/projects/${prevProject.id}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-[#D5DEE8] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#0077B6] hover:shadow-md"
                  >
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Previous Project</span>
                      </span>
                      <h3 className="pts-card-title mt-1.5 truncate text-[#07111F] group-hover:text-[#0077B6]">
                        {prevProject.title}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-[#475569]">
                        {prevProject.client} · {prevProject.industry}
                      </p>
                    </div>
                  </Link>
                  <Link
                    to={`/projects/${nextProject.id}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-[#D5DEE8] bg-white p-6 text-right transition hover:-translate-y-0.5 hover:border-[#0077B6] hover:shadow-md"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="inline-flex items-center justify-end gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                        <span>Next Project</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <h3 className="pts-card-title mt-1.5 truncate text-[#07111F] group-hover:text-[#0077B6]">
                        {nextProject.title}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-[#475569]">
                        {nextProject.client} · {nextProject.industry}
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />

      {/* Fullscreen Keyboard-Accessible Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot lightbox: ${activeMedia.caption}`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#040A13]/95 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#14283D] px-5 py-3">
              <div>
                <p className="font-mono text-xs font-semibold text-[#35E6FF]">
                  {project.title} · Screenshot {selectedMediaIdx + 1} of{" "}
                  {gallery.length}
                </p>
                <p className="text-xs text-[#C7D2DE]">{activeMedia.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
                className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-white hover:border-[#00D9FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#040A13] p-4">
              <img
                src={activeMedia.src}
                alt={activeMedia.caption}
                className="max-h-[72vh] w-auto rounded-lg object-contain"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center justify-between border-t border-[#14283D] px-5 py-3">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedMediaIdx(
                      (prev) => (prev - 1 + gallery.length) % gallery.length
                    )
                  }
                  className="pts-btn-secondary-dark !min-h-[44px] sm:!min-h-[38px] text-xs"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedMediaIdx((prev) => (prev + 1) % gallery.length)
                  }
                  className="pts-btn-cyan !min-h-[44px] sm:!min-h-[38px] text-xs"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ProjectDetail;