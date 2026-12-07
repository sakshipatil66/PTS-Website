import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import BookingModal from "@/components/BookingModal";
import {
  CaseStudyFilterCategory,
  VERIFIED_CASE_STUDIES,
  VerifiedCaseStudy,
} from "@/data/caseStudiesData";
import {
  ArchitecturalCorners,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { handleTablistKeyDown } from "@/lib/validation";

const FILTERS: Array<"All" | CaseStudyFilterCategory> = [
  "All",
  "E-Commerce",
  "Real Estate & Interiors",
  "Hospitality & Events",
  "Enterprise & Security",
];

const CaseStudiesSection = () => {
  const [activeFilter, setActiveFilter] = useState<
    "All" | CaseStudyFilterCategory
  >("All");
  const [showAllStudies, setShowAllStudies] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState<VerifiedCaseStudy | null>(
    null
  );
  const [bookingService, setBookingService] = useState<string>("");
  const [bookingOpen, setBookingOpen] = useState(false);

  const allInFilter =
    activeFilter === "All"
      ? VERIFIED_CASE_STUDIES.slice(0, 6)
      : VERIFIED_CASE_STUDIES.filter(
          (study) => study.category === activeFilter
        );

  const visibleStudies =
    activeFilter === "All" && !showAllStudies
      ? allInFilter.slice(0, 3)
      : allInFilter;

  const activePool = allInFilter;
  const selectedModalIndex = selectedStudy
    ? activePool.findIndex((s) => s.id === selectedStudy.id)
    : -1;

  const navigateModal = (delta: number) => {
    if (!selectedStudy || activePool.length === 0) return;
    const baseIdx = selectedModalIndex >= 0 ? selectedModalIndex : 0;
    const nextIdx = (baseIdx + delta + activePool.length) % activePool.length;
    setSelectedStudy(activePool[nextIdx]);
  };

  useEffect(() => {
    if (!selectedStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStudy(null);
      if (e.key === "ArrowRight") {
        e.preventDefault();
        navigateModal(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigateModal(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedStudy, activeFilter]);

  const openConsultationForStudy = (study: VerifiedCaseStudy) => {
    setBookingService(study.recommendedBookingService);
    setSelectedStudy(null);
    setBookingOpen(true);
  };

  return (
    <section
      id="case-studies"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="07B"
          label="Client Case Dossiers"
          theme="light"
          rightLabel="Challenge · Architecture · Outcome"
        />

        <SectionHeader
          eyebrow="Client Case Studies"
          title="Proven Delivery Across"
          editorialAccent="Industries."
          description="Real challenges, engineering stacks, and project outcomes from Pawar Technology Services client engagements."
          theme="light"
          rightSlot={
            <div className="flex flex-wrap items-center gap-2.5">
              <Link to="/case-studies" className="pts-btn-primary text-xs">
                <span>All Case Dossiers</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/blog" className="pts-btn-secondary-light text-xs">
                <span>Insights &amp; Blog</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          }
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter featured case studies"
          onKeyDown={handleTablistKeyDown}
          className="mb-5 flex flex-wrap gap-2 border-b border-[#D5DEE8] pb-3.5"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`relative inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-lg border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] whitespace-nowrap sm:min-h-[38px] sm:min-w-0 ${
                  active
                    ? "border-[#040A13] text-[#35E6FF]"
                    : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="homeCaseFilterPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#040A13]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Case Study Cards Grid (3 Flagship in 1 Row by default, expandable to 6) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFilter}-${showAllStudies}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <StaggerGrid
              key={`${activeFilter}-${showAllStudies}-grid`}
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleStudies.map((study) => (
            <StaggerItem key={study.id}>
              <SpotlightFrame
                theme="light"
                tilt
                className="pts-card-lift group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D5DEE8] bg-[#FFFFFF] shadow-sm transition-colors duration-200 hover:border-[#0077B6]"
              >
                <div className="flex h-full flex-1 flex-col justify-between">
                  <div>
                    <Link
                      to={`/case-studies/${study.id}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[#D5DEE8] bg-[#040A13]"
                    >
                      <img
                        src={study.image}
                        alt={`${study.client} — ${study.title}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`pts-img-crisp h-full w-full transition-transform duration-500 ease-out ${
                          study.image.startsWith("/media/")
                            ? "object-cover object-center group-hover:scale-[1.03]"
                            : "object-contain p-2.5 group-hover:scale-[1.02]"
                        }`}
                      />
                    </Link>

                    <div className="p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                          Client: {study.client}
                        </p>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#475569]">
                          {study.industry}
                        </span>
                      </div>

                      <h3 className="pts-card-title mt-1.5 text-[#07111F]">
                        {study.title}
                      </h3>

                      <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#475569]">
                        <p className="line-clamp-2">
                          <strong className="font-semibold text-[#07111F]">
                            Challenge:{" "}
                          </strong>
                          {study.challenge}
                        </p>
                        <p className="line-clamp-2">
                          <strong className="font-semibold text-[#07111F]">
                            Outcome:{" "}
                          </strong>
                          {study.outcome}
                        </p>
                      </div>

                      <p className="mt-2.5 truncate font-mono text-[11px] font-medium text-[#14283D]">
                        {study.technologyUsed.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3">
                    <Link
                      to={`/case-studies/${study.id}`}
                      className="pts-link-underline inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 text-xs font-semibold text-[#07111F] transition-colors hover:text-[#0077B6] sm:min-h-[38px] sm:min-w-0"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#0077B6]" />
                    </Link>

                    <div className="flex items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedStudy(study)}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-xs font-semibold text-[#475569] hover:text-[#07111F] sm:min-h-[38px] sm:min-w-0"
                      >
                        Quick View
                      </button>

                      {study.liveUrl ? (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 text-xs font-semibold text-[#3478F6] hover:underline whitespace-nowrap sm:min-h-[38px] sm:min-w-0"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openConsultationForStudy(study)}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 text-xs font-semibold text-[#3478F6] hover:underline whitespace-nowrap sm:min-h-[38px] sm:min-w-0"
                        >
                          <span>Consult</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightFrame>
            </StaggerItem>
          ))}
            </StaggerGrid>
          </motion.div>
        </AnimatePresence>

        {/* Toggle Remaining Case Studies */}
        {activeFilter === "All" && allInFilter.length > 3 && (
          <div className="mt-3.5 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllStudies((prev) => !prev)}
              className="pts-btn-secondary-light text-xs"
            >
              <span>
                {showAllStudies
                  ? "Show Top 3 Flagship"
                  : `View All ${allInFilter.length} Case Studies`}
              </span>
              {showAllStudies ? (
                <ChevronUp className="h-4 w-4 text-[#0077B6]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#0077B6]" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Case Dossier Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#040A13]/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedStudy.client} case study dossier`}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="pts-glass-dark relative max-h-[88vh] w-full max-w-3xl overflow-y-auto p-6 text-white sm:p-8"
            >
              <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />
              <ArchitecturalCorners theme="dark" />

              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close case study dossier"
                className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#C5D0DC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#00D9FF]">
                {selectedStudy.industry} · Client: {selectedStudy.client}
              </p>
              <h3 className="pts-subsection-title mt-2 pr-10 text-white">
                {selectedStudy.title}
              </h3>

              <div className="mt-5 aspect-[16/9] overflow-hidden rounded-xl border border-[#14283D] bg-[#040A13]">
                <img
                  src={selectedStudy.image}
                  alt={selectedStudy.title}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`pts-img-crisp h-full w-full ${
                    selectedStudy.image.startsWith("/media/")
                      ? "object-cover object-center"
                      : "object-contain p-2"
                  }`}
                />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#14283D] bg-[#040A13]/85 p-4">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#35E6FF]">
                    Business Challenge
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#C5D0DC]">
                    {selectedStudy.challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-[#14283D] bg-[#040A13]/85 p-4">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#00D9FF]">
                    Project Outcome
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-white">
                    {selectedStudy.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#14283D] bg-[#040A13]/85 p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#00D9FF]">
                  Solution &amp; Strategy
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#C5D0DC]">
                  {selectedStudy.solutionImplemented}
                </p>
                <ul className="mt-3 space-y-2">
                  {selectedStudy.strategy.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2 text-sm text-[#E2E8F0]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#35E6FF]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Code2 className="h-4 w-4 text-[#00D9FF]" />
                {selectedStudy.technologyUsed.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#1E3A5F] bg-[#040A13] px-2.5 py-1 font-mono text-xs text-[#35E6FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#14283D] pt-5">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openConsultationForStudy(selectedStudy)}
                    className="pts-btn-cyan text-xs"
                  >
                    <span>Book Similar Consultation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  {selectedStudy.liveUrl && (
                    <a
                      href={selectedStudy.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pts-btn-secondary-dark text-xs"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" />
                    </a>
                  )}
                </div>

                {activePool.length > 1 && (
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                      {String(selectedModalIndex + 1).padStart(2, "0")} /{" "}
                      {String(activePool.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateModal(-1)}
                      aria-label="Previous case dossier"
                      className="grid h-11 w-11 place-items-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#C5D0DC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateModal(1)}
                      aria-label="Next case dossier"
                      className="grid h-11 w-11 place-items-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#C5D0DC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService={bookingService}
      />
    </section>
  );
};

export default CaseStudiesSection;
