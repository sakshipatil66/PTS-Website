import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  AnimatedCounterValue,
  ImageReveal,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { PTS_PROJECTS, type ProjectIndustry } from "@/data/projectsData";
import { handleTablistKeyDown } from "@/lib/validation";
import {
  ArrowRight,
  ExternalLink,
  FolderKanban,
  Globe,
  PlayCircle,
  ShieldCheck,
  Users,
} from "lucide-react";

const INDUSTRY_FILTERS: Array<"All" | ProjectIndustry> = [
  "All",
  "Jewellery & Retail",
  "Real Estate",
  "Hospitality & Events",
  "Interior & Architecture",
  "Beauty & Lifestyle",
  "Apparel & Fashion",
  "Enterprise Security & QA",
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<"all" | "web" | "cybersecurity">("all");
  const [industryFilter, setIndustryFilter] = useState<"All" | ProjectIndustry>("All");
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects = useMemo(() => {
    return PTS_PROJECTS.filter((project) => {
      const matchesCat = activeFilter === "all" || project.category === activeFilter;
      const matchesIndustry =
        industryFilter === "All" || project.industry === industryFilter;
      return matchesCat && matchesIndustry;
    });
  }, [activeFilter, industryFilter]);

  const jewelskartProject =
    PTS_PROJECTS.find((p) => p.title.toLowerCase().includes("jewelskart")) ||
    PTS_PROJECTS[0];

  const featuredProject =
    industryFilter === "All" && (activeFilter === "all" || activeFilter === "web")
      ? jewelskartProject
      : filteredProjects[0];

  const remainingProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : [];
  const visibleProjects = remainingProjects.slice(0, visibleCount);

  const filters: { key: "all" | "web" | "cybersecurity"; label: string }[] = [
    { key: "all", label: `All Projects (${PTS_PROJECTS.length})` },
    { key: "web", label: "Web Platforms" },
    { key: "cybersecurity", label: "Security & QA Audits" },
  ];

  const stats = [
    {
      value: `${PTS_PROJECTS.length}`,
      label: "Documented Deployments",
      icon: FolderKanban,
    },
    { value: "7", label: "Industry Sectors Served", icon: Globe },
    { value: "9", label: "Web & Digital Launches", icon: Users },
    { value: "100%", label: "Production QA Verified", icon: ShieldCheck },
  ];

  return (
    <Layout>
      <SeoHead
        title="Projects & Portfolio | Pawar Technology Services (PTS)"
        description="Selected web platforms, enterprise portals, e-commerce launches, and cybersecurity QA audits engineered and delivered by Pawar Technology Services."
        path="/projects"
      />

      <SubpageHero
        variant="cinematic"
        tone="electric"
        eyebrow="Selected Work & Portfolio"
        title="Software, Web & Security"
        accentTitle="Deployments"
        description="Real-world platforms engineered, audited, and shipped across real estate, e-commerce, hospitality, enterprise SaaS, and cybersecurity."
        image={MEDIA_PHOTOS.portfolio.banner}
        imageAlt="Technology engineering workspace at Pawar Technology Services"
        highlights={[
          { label: "Deployments", value: `${PTS_PROJECTS.length} Documented Cases` },
          { label: "Industries", value: "7 Active Verticals" },
          { label: "Verification", value: "QA & OWASP Reviewed" },
        ]}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Projects" }]}
        rightSlot={
          <div className="pts-glass-dark rounded-xl p-5">
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
              <ShieldCheck className="h-4 w-4 text-[#00D9FF]" />
              <span>Client Launches &amp; Security QA</span>
            </div>
            <p className="mt-2 text-xs leading-6 text-[#C7D2DE]">
              Filter deployments by technical category or industry vertical to inspect case objectives, stack architecture, and walkthrough media.
            </p>
          </div>
        }
      />

      {/* Chapter 01: Filter & Featured Showcase — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial relative overflow-x-clip">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Production Showcase"
            theme="light"
            rightLabel={`${filteredProjects.length} Active Records`}
          />

          <div className="flex flex-col gap-6 border-b border-[#D5DEE8] pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="pts-eyebrow text-[#0077B6]">Project Directory</p>
              <h2 className="pts-subsection-title mt-1.5 text-[#07111F]">
                Featured Case &amp;{" "}
                <span className="font-editorial italic font-normal text-[#0077B6]">
                  Client Launches
                </span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              onKeyDown={handleTablistKeyDown}
              className="flex w-full flex-wrap items-center gap-1.5 rounded-xl border border-[#D5DEE8] bg-white p-1.5 shadow-sm sm:inline-flex sm:w-auto"
            >
              {filters.map((filter) => {
                const active = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveFilter(filter.key);
                      setVisibleCount(9);
                    }}
                    className={`relative min-h-[44px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
                      active
                        ? "text-[#35E6FF]"
                        : "text-[#475569] hover:text-[#07111F]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectsMainFilterPill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#071525]"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Industry Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by industry"
            onKeyDown={handleTablistKeyDown}
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              Industry:
            </span>
            {INDUSTRY_FILTERS.map((industry) => {
              const active = industryFilter === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setIndustryFilter(industry);
                    setVisibleCount(9);
                  }}
                  className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] sm:min-h-[38px] sm:min-w-0 ${
                    active
                      ? "border-[#0077B6] text-white"
                      : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectsIndustryPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-[7px] bg-[#0077B6]"
                    />
                  )}
                  <span className="relative z-10">{industry}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFilter}-${industryFilter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
            >
              {!featuredProject ? (
                <div className="mt-10 rounded-2xl border border-[#D5DEE8] bg-white p-10 text-center">
                  <p className="font-display text-lg font-bold text-[#07111F]">
                    No projects match that exact category and industry combination.
                  </p>
                  <p className="mt-2 text-sm text-[#475569]">
                    Reset your filters to inspect all {PTS_PROJECTS.length} documented PTS client deployments.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter("all");
                      setIndustryFilter("All");
                    }}
                    className="pts-btn-primary mt-5"
                  >
                    Reset Portfolio Filters
                  </button>
                </div>
              ) : (
                <>
                  {/* Featured Spotlight */}
                  <RevealBlock>
                    <SpotlightFrame
                      theme="light"
                      className="mt-8 rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_18px_48px_rgba(7,21,37,0.06)]"
                    >
                      <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                      <article className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
                        <div className="flex items-center justify-center bg-[#040A13] p-4 sm:p-6">
                          <ImageReveal
                            src={featuredProject.image}
                            alt={featuredProject.title}
                            fit={featuredProject.image.startsWith("/media/") ? "cover" : "contain"}
                            aspectClassName="aspect-[16/10] w-full"
                            className="w-full rounded-xl bg-[#040A13]"
                            imgClassName={
                              featuredProject.image.startsWith("/media/")
                                ? "object-center"
                                : "p-2 sm:p-3"
                            }
                            kenBurns={featuredProject.image.startsWith("/media/")}
                            overlayClassName={
                              featuredProject.image.startsWith("/media/")
                                ? "bg-gradient-to-t from-[#071525]/35 via-transparent to-transparent"
                                : "hidden"
                            }
                          />
                        </div>

                        <div className="flex flex-col justify-between p-7 sm:p-10">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569]">
                              <span className="font-mono text-[#0077B6]">
                                01 · Featured Deployment
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{featuredProject.industry}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono text-[#0077B6] tabular-nums">
                                {featuredProject.timeline}
                              </span>
                            </div>

                            <h3 className="pts-subsection-title mt-3 text-[#07111F]">
                              {featuredProject.title}
                            </h3>

                            <p className="pts-lead mt-3 text-[#475569]">
                              {featuredProject.description}
                            </p>

                            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#E6ECF3] py-4 text-xs">
                              <div>
                                <dt className="font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                                  Client
                                </dt>
                                <dd className="mt-1 font-semibold text-[#07111F]">
                                  {featuredProject.client}
                                </dd>
                              </div>
                              <div>
                                <dt className="font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                                  Delivery Window
                                </dt>
                                <dd className="mt-1 font-mono font-semibold text-[#07111F] tabular-nums">
                                  {featuredProject.timeline}
                                </dd>
                              </div>
                              <div className="col-span-2">
                                <dt className="font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                                  Architecture Stack
                                </dt>
                                <dd className="mt-1 font-medium text-[#475569]">
                                  {featuredProject.technology}
                                </dd>
                              </div>
                            </dl>
                          </div>

                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                              to={`/projects/${featuredProject.id}`}
                              className="pts-btn-cyan !min-h-[44px] !px-5 !text-xs"
                            >
                              <span>View Case Details</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            {featuredProject.link && (
                              <a
                                href={featuredProject.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pts-btn-secondary-light !min-h-[44px] !px-4 !text-xs"
                              >
                                <span>Visit Live Site</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    </SpotlightFrame>
                  </RevealBlock>

                  {/* Remaining Projects Grid */}
                  {remainingProjects.length > 0 && (
                    <div className="mt-16">
                      <SectionHeader
                        theme="light"
                        eyebrow="Full Catalog"
                        title="Client Case"
                        editorialAccent="Engagements"
                        rightSlot={
                          visibleCount < remainingProjects.length && (
                            <button
                              type="button"
                              onClick={() => setVisibleCount(remainingProjects.length)}
                              className="pts-link-underline min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#0077B6]"
                            >
                              Show All ({remainingProjects.length}) →
                            </button>
                          )
                        }
                      />

                      <StaggerGrid
                        key={`${activeFilter}-${industryFilter}-${visibleCount}`}
                        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                      >
                        {visibleProjects.map((project, index) => (
                          <StaggerItem key={project.id} className="h-full">
                            <SpotlightFrame
                              theme="light"
                              className="group flex h-full flex-col justify-between rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_8px_24px_rgba(7,21,37,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0077B6]/70 hover:shadow-[0_20px_48px_rgba(7,21,37,0.08)]"
                            >
                              <div>
                                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E6ECF3] bg-[#040A13]">
                                  <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                    className={`pts-img-crisp h-full w-full transition-transform duration-700 ${
                                      project.image.startsWith("/media/")
                                        ? "object-cover object-center group-hover:scale-[1.04]"
                                        : "object-contain p-2.5 group-hover:scale-[1.02]"
                                    }`}
                                  />
                                  {project.video && (
                                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#040A13]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#35E6FF] backdrop-blur-sm">
                                      <PlayCircle className="h-3.5 w-3.5" />
                                      Walkthrough Video
                                    </span>
                                  )}
                                </div>

                                <div className="p-6">
                                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                                    <span className="font-mono font-bold text-[#0077B6] tabular-nums">
                                      {String(index + 2).padStart(2, "0")}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>{project.industry}</span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono text-[#0077B6] tabular-nums">
                                      {project.timeline}
                                    </span>
                                  </div>

                                  <h3 className="pts-card-title mt-2.5 line-clamp-1 text-[#07111F] transition-colors group-hover:text-[#0077B6]">
                                    {project.title}
                                  </h3>

                                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#475569]">
                                    {project.description}
                                  </p>

                                  <p className="mt-3 text-xs text-[#64748B]">
                                    {project.technology}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center justify-between border-t border-[#E6ECF3] px-6 py-4">
                                <Link
                                  to={`/projects/${project.id}`}
                                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#07111F] transition-colors hover:text-[#0077B6]"
                                >
                                  <span>View Case Study</span>
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </Link>

                                {project.link ? (
                                  <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#0077B6] hover:underline"
                                  >
                                    <span>Live Site</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                ) : (
                                  <span className="font-mono text-xs text-[#64748B]">
                                    {project.status}
                                  </span>
                                )}
                              </div>
                            </SpotlightFrame>
                          </StaggerItem>
                        ))}
                      </StaggerGrid>

                      {visibleCount < remainingProjects.length && (
                        <div className="mt-10 text-center">
                          <button
                            type="button"
                            onClick={() =>
                              setVisibleCount((prev) =>
                                Math.min(prev + 6, remainingProjects.length)
                              )
                            }
                            className="pts-btn-secondary-light"
                          >
                            Load More Projects ({remainingProjects.length - visibleCount} remaining)
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Chapter 02: Portfolio Metrics — Obsidian Cinema */}
      <section className="pts-section-tight bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D] text-white">
        <AmbientCyanField />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Delivery Velocity & Reach"
            theme="dark"
            rightLabel="Aggregated Delivery Record"
          />
          <RevealBlock>
            <div className="pts-glass-dark grid grid-cols-2 divide-y divide-[#14283D] overflow-hidden rounded-2xl md:grid-cols-4 md:divide-x md:divide-y-0">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="px-6 py-8 text-center">
                    <Icon className="mx-auto h-6 w-6 text-[#35E6FF]" />
                    <p className="mt-3 font-mono text-3xl font-extrabold text-white tabular-nums sm:text-4xl">
                      <AnimatedCounterValue value={stat.value} />
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-[#C7D2DE]">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;