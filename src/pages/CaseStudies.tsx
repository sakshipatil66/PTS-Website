import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  CinematicMask,
  MagneticButton,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { VERIFIED_CASE_STUDIES } from "@/data/caseStudiesData";
import { handleTablistKeyDown } from "@/lib/validation";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Layers,
  LayoutGrid,
  List,
  Rocket,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

const CaseStudies = () => {
  const { hash } = useLocation();
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"stack" | "matrix">(() =>
    hash ? "stack" : "matrix"
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState("");

  useEffect(() => {
    if (hash) {
      setViewMode("stack");
      const targetId = hash.replace(/^#/, "");
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        window.scrollTo(0, 0);
      }, 240);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [hash]);

  const stats = [
    { number: "50+", label: "Projects Delivered", icon: Rocket },
    { number: "30+", label: "Client Brands", icon: Users },
    { number: "8", label: "Core Disciplines", icon: Layers },
    { number: "100%", label: "Quality & Support", icon: ShieldCheck },
  ];

  const filters = [
    "All",
    "Website Development",
    "E-Commerce",
    "Branding",
    "Real Estate & Interiors",
    "Events",
    "Hospitality",
    "Fashion",
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCaseStudies = VERIFIED_CASE_STUDIES.filter((study) => {
    const matchesCategory =
      activeFilter === "All" || study.tags.includes(activeFilter);
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      study.client,
      study.title,
      study.industry,
      study.challenge,
      study.outcome,
      ...study.technologyUsed,
      ...study.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const jumpToDossier = (id: string) => {
    setViewMode("stack");
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);
  };

  return (
    <Layout>
      <SeoHead
        title="Case Studies | Pawar Technology Services (PTS)"
        description="Detailed 9-part client case studies from Pawar Technology Services across e-commerce, real estate, hospitality, interiors, and enterprise digital solutions."
        path="/case-studies"
      />

      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow="Client Case Dossiers"
          title="Detailed Client"
          accentTitle="Case Studies."
          description="Explore every stage of our client engagements — from client context and business challenge through PTS strategy, technical stack, project outcomes, and related capabilities."
          image={MEDIA_PHOTOS.portfolio.boardroom}
          imageAlt="Pawar Technology Services client engagements"
          variant="cinematic"
          tone="indigo"
          highlights={[
            { label: "Delivery Scale", value: "50+ Projects Shipped" },
            { label: "Client Portfolio", value: "30+ Active Brands" },
            { label: "Dossier Depth", value: "Overview to Live Site" },
          ]}
          breadcrumbs={[{ label: "Home", to: "/" }, { label: "Case Studies" }]}
          actions={
            <>
              <MagneticButton>
                <a href="#case-study-list" className="pts-btn-cyan">
                  <span>Explore Case Dossiers</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </MagneticButton>
              <Link to="/growth-results" className="pts-btn-secondary-dark">
                <span>View Growth Results</span>
                <ArrowUpRight className="h-4 w-4 text-[#35E6FF]" />
              </Link>
            </>
          }
        />

        {/* Chapter 01: Stats Band on Charcoal Atelier */}
        <section className="bg-charcoal-atelier pts-section-tight relative overflow-x-clip border-b border-[#14283D] text-[#F7F9FC]">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="01"
              label="Delivery Track Record"
              theme="dark"
              rightLabel="Project Outcomes & Deliverables"
            />
            <StaggerGrid className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <StaggerItem key={stat.label} className="h-full">
                    <SpotlightFrame
                      theme="dark"
                      className="pts-surface-charcoal h-full p-6 text-center"
                    >
                      <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl border border-[#1E3A5F] bg-[#040A13] text-[#35E6FF]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="font-display text-3xl font-bold text-[#F7F9FC] tabular-nums sm:text-4xl">
                        {stat.number}
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C5D0DC]">
                        {stat.label}
                      </div>
                    </SpotlightFrame>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 02: Filter + 9-Part Case Study Dossiers */}
        <section
          id="case-study-list"
          className="pts-section bg-ivory-editorial relative scroll-mt-24"
        >
          <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="02"
              label="9-Part Client Dossiers"
              theme="light"
              rightLabel={`${filteredCaseStudies.length} Dossiers Shown`}
            />

            {/* Filter, Search, Client Quick-Jump & View Mode Bar */}
            <div className="mb-8 space-y-4 border-b border-[#D5DEE8] pb-6">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div
                  role="tablist"
                  aria-label="Filter case studies by discipline"
                  onKeyDown={handleTablistKeyDown}
                  className="flex flex-wrap gap-2"
                >
                  {filters.map((filter) => {
                    const active = filter === activeFilter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveFilter(filter)}
                        className={`relative inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] sm:min-h-[40px] sm:min-w-0 ${
                          active
                            ? "border-[#071525] text-[#35E6FF]"
                            : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="caseStudyPageFilterPill"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-[11px] bg-[#071525]"
                          />
                        )}
                        <span className="relative z-10">{filter}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative min-w-0 w-full sm:w-auto sm:min-w-[250px]">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search client or tech..."
                      aria-label="Search case studies"
                      className="min-h-[44px] sm:min-h-[40px] w-full rounded-xl border border-[#D5DEE8] bg-white py-1.5 pl-9 pr-10 text-xs text-[#07111F] placeholder:text-[#64748B] focus:border-[#0077B6] focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear case study search"
                        className="absolute right-0.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-[#64748B] hover:text-[#07111F]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <div
                    role="group"
                    aria-label="Case study layout mode"
                    className="inline-flex rounded-xl border border-[#D5DEE8] bg-white p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode("matrix")}
                      aria-pressed={viewMode === "matrix"}
                      className={`relative inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        viewMode === "matrix"
                          ? "text-[#35E6FF]"
                          : "text-[#475569] hover:text-[#07111F]"
                      }`}
                    >
                      {viewMode === "matrix" && (
                        <motion.span
                          layoutId="caseStudyViewModePill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#071525]"
                        />
                      )}
                      <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">Cards Grid</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("stack")}
                      aria-pressed={viewMode === "stack"}
                      className={`relative inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        viewMode === "stack"
                          ? "text-[#35E6FF]"
                          : "text-[#475569] hover:text-[#07111F]"
                      }`}
                    >
                      {viewMode === "stack" && (
                        <motion.span
                          layoutId="caseStudyViewModePill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#071525]"
                        />
                      )}
                      <List className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">Full Dossiers</span>
                    </button>
                  </div>
                </div>
              </div>

              {filteredCaseStudies.length > 0 && (
                <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pt-1">
                  <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                    Open Case Study:
                  </span>
                  {filteredCaseStudies.map((study, idx) => (
                    <Link
                      key={`jump-${study.id}`}
                      to={`/case-studies/${study.id}`}
                      className="inline-flex min-h-[44px] sm:min-h-[38px] shrink-0 items-center rounded-lg border border-[#D5DEE8] bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#07111F] transition hover:border-[#0077B6] hover:text-[#0077B6] whitespace-nowrap"
                    >
                      {String(idx + 1).padStart(2, "0")} · {study.client}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {filteredCaseStudies.length === 0 ? (
              <div className="rounded-2xl border border-[#D5DEE8] bg-white p-10 text-center">
                <p className="font-display text-lg font-bold text-[#07111F]">
                  No case studies match &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Reset your search keyword or category filter to view all verified PTS dossiers.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("All");
                    setSearchQuery("");
                  }}
                  className="pts-btn-primary mt-4 text-xs"
                >
                  Reset Filters
                </button>
              </div>
            ) : viewMode === "matrix" ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`matrix-${activeFilter}-${normalizedQuery}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                >
                  <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredCaseStudies.map((study, idx) => (
                      <StaggerItem key={`matrix-${study.id}`} className="h-full">
                        <article
                          className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_36px_rgba(7,21,37,0.05)] transition hover:-translate-y-0.5 hover:border-[#0077B6]"
                        >
                          <div>
                            <Link
                              to={`/case-studies/${study.id}`}
                              className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[#D5DEE8] bg-[#040A13]"
                            >
                              <img
                                src={study.image}
                                alt={`${study.client} project preview`}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className={`pts-img-crisp h-full w-full transition-transform duration-500 ${
                                  study.image.startsWith("/media/")
                                    ? "object-cover object-center group-hover:scale-[1.03]"
                                    : "object-contain p-2.5 group-hover:scale-[1.02]"
                                }`}
                              />
                            </Link>

                            <div className="p-5 sm:p-6">
                              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6] tabular-nums">
                                {String(idx + 1).padStart(2, "0")} · {study.industry}
                              </p>
                              <h2 className="pts-card-title mt-1.5 text-[#07111F]">
                                <Link
                                  to={`/case-studies/${study.id}`}
                                  className="transition-colors hover:text-[#0077B6]"
                                >
                                  {study.title}
                                </Link>
                              </h2>
                              <p className="mt-1 text-xs font-semibold text-[#3478F6]">
                                Client: {study.client}
                              </p>
                              <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                                <strong className="text-[#07111F]">Challenge: </strong>
                                {study.challenge}
                              </p>
                              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                                <strong className="text-[#07111F]">Result: </strong>
                                {study.outcome}
                              </p>
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {study.technologyUsed.slice(0, 3).map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded border border-[#D5DEE8] bg-[#FAFBFD] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#07111F]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-[#E6ECF3] bg-[#FAFBFD] px-5 py-3">
                            <Link
                              to={`/case-studies/${study.id}`}
                              className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 text-xs font-bold text-[#07111F] hover:text-[#0077B6]"
                            >
                              <span>Read Case Study</span>
                              <ArrowRight className="h-3.5 w-3.5 text-[#0077B6]" />
                            </Link>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => jumpToDossier(study.id)}
                                className="min-h-[44px] sm:min-h-[40px] text-xs font-semibold text-[#475569] hover:text-[#07111F]"
                              >
                                Full Dossier
                              </button>
                              {study.liveUrl && (
                                <a
                                  href={study.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 text-xs font-semibold text-[#3478F6] hover:underline sm:min-h-[40px] sm:min-w-0 sm:justify-start"
                                >
                                  <span>Live</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </article>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </motion.div>
              </AnimatePresence>
            ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFilter}-${normalizedQuery}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="space-y-8"
              >
              {filteredCaseStudies.map((study, index) => (
                <div key={study.id} id={study.id} className="scroll-mt-28">
                  <SpotlightFrame
                    theme="light"
                    className="rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_18px_48px_rgba(7,21,37,0.06)]"
                  >
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                  <article className="grid grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-[1.15fr_0.85fr]">
                    {/* Left: Client Introduction, Challenge, Strategy, Solution, Tech Stack */}
                    <div className="flex flex-col justify-between space-y-6">
                      <div>
                        <p className="pts-eyebrow text-[#0077B6] tabular-nums">
                          {String(index + 1).padStart(2, "0")} · {study.industry}
                        </p>

                        <h2 className="pts-subsection-title mt-2 text-[#07111F]">
                          {study.title}
                        </h2>
                        <p className="mt-1 text-sm font-semibold text-[#0077B6]">
                          Client: {study.client}
                        </p>

                        <div className="mt-6 space-y-5">
                          <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                              01 · Client Introduction
                            </p>
                            <p className="mt-1.5 text-sm leading-7 text-[#475569]">
                              {study.clientIntroduction}
                            </p>
                          </div>

                          <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                              02 · Business Challenge
                            </p>
                            <p className="mt-1.5 text-sm leading-7 text-[#475569]">
                              {study.challenge}
                            </p>
                          </div>

                          <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                              03 · PTS Strategy
                            </p>
                            <ul className="mt-2 space-y-2">
                              {study.strategy.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-sm text-[#07111F]"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                              04 · Solution Implemented
                            </p>
                            <p className="mt-1.5 text-sm leading-7 text-[#475569]">
                              {study.solutionImplemented}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-[#E6ECF3] pt-5">
                        <div className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#14283D]">
                          <Code2 className="h-3.5 w-3.5 text-[#0077B6]" />
                          <span>05 · Technology Used</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {study.technologyUsed.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[#D5DEE8] bg-[#FAFBFD] px-3 py-1 font-mono text-xs font-semibold text-[#07111F]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Obsidian Dossier Card */}
                    <div className="bg-obsidian-cinema flex flex-col justify-between overflow-hidden rounded-xl border border-[#1E3A5F] text-white">
                      <div className="pts-hairline-cyan h-[2px] w-full" />
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                            06 · Project Visuals
                          </p>
                          <CinematicMask className="mb-5 aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#1E3A5F] bg-[#040A13]">
                            <img
                              src={study.image}
                              alt={`${study.client} project preview`}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className={`pts-img-crisp h-full w-full transition-transform duration-700 ${
                                study.image.startsWith("/media/")
                                  ? "object-cover object-center hover:scale-[1.03]"
                                  : "object-contain p-2 hover:scale-[1.02]"
                              }`}
                            />
                          </CinematicMask>

                          <div className="mb-5 rounded-lg border border-[#14283D] bg-[#0B1930] px-4 py-3.5">
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                              07 · Key Outcomes
                            </p>
                            <p className="mt-1 text-sm font-medium text-white">
                              {study.outcome}
                            </p>
                            {study.testimonial && (
                              <blockquote className="mt-3 border-t border-[#14283D] pt-3 font-editorial text-sm italic leading-relaxed text-[#35E6FF]/90">
                                &ldquo;{study.testimonial}&rdquo;
                              </blockquote>
                            )}
                          </div>

                          <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                            08 · Related PTS Services
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {study.relatedServices.map((srv) => (
                              <Link
                                key={srv.href}
                                to={srv.href}
                                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#14283D] bg-[#0B1930] px-3 py-2 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF]"
                              >
                                <span>{srv.label}</span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" />
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 border-t border-[#14283D] pt-4">
                          <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C7D2DE]">
                            09 · Consultation CTA
                          </p>
                          <div className="flex flex-wrap gap-3">
                            <Link
                              to={`/case-studies/${study.id}`}
                              className="pts-btn-cyan !min-h-[44px] !px-4 !text-xs"
                            >
                              <span>Standalone Case View</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            {study.liveUrl && (
                              <a
                                href={study.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pts-btn-secondary-dark !min-h-[44px] !px-4 !text-xs"
                              >
                                <span>Visit Live Site</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setBookingService(study.recommendedBookingService);
                                setBookingOpen(true);
                              }}
                              className="pts-btn-secondary-dark !min-h-[44px] !px-4 !text-xs"
                            >
                              <span>Book Consult</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                  </SpotlightFrame>
                </div>
              ))}
              </motion.div>
            </AnimatePresence>
            )}
          </div>
        </section>

        {/* Bottom CTA on Obsidian Cinema */}
        <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D] text-white">
          <AmbientCyanField />
          <div className="pts-container relative z-10 text-center">
            <RevealBlock>
              <p className="pts-eyebrow text-[#00D9FF]">Start A Partnership</p>
              <h2 className="pts-section-title mx-auto mt-3 max-w-3xl text-white">
                Ready to Build Your{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  Success Story?
                </span>
              </h2>
              <p className="pts-lead mx-auto mt-3 max-w-2xl text-[#C7D2DE]">
                Let&apos;s discuss how Pawar Technology Services can architect, brand,
                and scale your digital presence.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => setBookingOpen(true)}
                    className="pts-btn-cyan"
                  >
                    <span>Book Free Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </MagneticButton>
                <Link to="/projects" className="pts-btn-secondary-dark">
                  Explore Full Portfolio
                </Link>
              </div>
            </RevealBlock>
          </div>
        </section>

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          defaultService={bookingService}
        />
      </div>
    </Layout>
  );
};

export default CaseStudies;
