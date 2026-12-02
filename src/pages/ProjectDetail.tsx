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
  ShieldCheck,
  Users,
} from "lucide-react";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = PTS_PROJECTS.find((p) => p.id === id);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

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

  return (
    <Layout>
      <SeoHead
        title={`${project.title} — ${project.client} | PTS Portfolio`}
        description={project.description}
        path={`/projects/${project.id}`}
      />
      <SubpageHero
        variant="cinematic"
        eyebrow={`${project.status} Engagement · ${project.client}`}
        title={project.title}
        description={project.description}
        image={project.image || MEDIA_PHOTOS.portfolio.banner}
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
            <ShieldCheck className="h-5 w-5 text-[#00D9FF]" />
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                Discipline
              </p>
              <p className="text-sm font-bold text-white">
                {project.isSecurity ? "Security & QA Audit" : "Production Web Build"}
              </p>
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
                  <ImageReveal
                    src={project.image}
                    alt={project.title}
                    aspectClassName="aspect-[16/9]"
                    imgClassName="object-top"
                    kenBurns
                    overlayClassName="bg-gradient-to-t from-[#071525]/25 via-transparent to-transparent"
                  />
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
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#07111F]">
                    Audit Findings &amp; Remediation Matrix
                  </h2>

                  {project.details.objectives && (
                    <div className="mt-6">
                      <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#475569]">
                        Assessment Objectives
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {project.details.objectives.map((objective) => (
                          <li
                            key={objective}
                            className="flex items-start gap-2.5 text-sm text-[#475569]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                            <span>{objective}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.details.tools && (
                    <div className="mt-8">
                      <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#475569]">
                        Auditing Toolset
                      </h3>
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
                      <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#475569]">
                        Control Verification
                      </h3>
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
                <h3 className="font-display text-lg font-bold text-[#07111F]">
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

              <div className="bg-obsidian-cinema relative overflow-hidden rounded-2xl border border-[#1E3A5F] text-white shadow-[0_24px_64px_rgba(7,21,37,0.28)]">
                <AmbientCyanField />
                <div className="pts-hairline-cyan relative z-10 h-[2px] w-full" />
                <div className="relative z-10 p-7">
                  <h3 className="font-display text-lg font-bold">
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
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default ProjectDetail;