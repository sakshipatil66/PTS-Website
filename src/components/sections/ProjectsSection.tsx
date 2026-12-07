import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  RevealBlock,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";
import { handleTablistKeyDown } from "@/lib/validation";

const projects = [
  {
    id: "15",
    image: "/image/jewelskart.png",
    name: "Jewelskart India",
    category: "E-Commerce Platform",
    stack: "React · Node.js · OWASP Audited",
    outcome: "High-trust fine jewellery storefront & curated mobile checkout",
    tagline:
      "A modern jewellery e-commerce platform designed to provide a smooth and engaging online shopping experience.",
    tags: ["Jewellery", "E-Commerce"],
    link: "https://www.jewelskartindia.com/",
  },
  {
    id: "20",
    image: "/image/brand/Shubh Interiors.png",
    name: "Shubh Interiors",
    category: "Architecture & Portfolio",
    stack: "React · Custom UI · Lead Routing",
    outcome: "Turnkey interior showcase built for residential & workspace inquiries",
    tagline:
      "Elegant interior design and renovation showcase crafted to transform modern spaces into stylish, functional environments.",
    tags: ["Interior Design", "Architecture"],
    link: "https://www.shubhinteriors.com/",
  },
  {
    id: "16",
    image: "/image/brand/Baba Reeba Club.png",
    name: "Baba Reeba Club",
    category: "Hospitality Experience",
    stack: "React · Responsive Booking UI",
    outcome: "Cohesive digital flagship showcasing events, dining & membership",
    tagline:
      "A visually engaging hospitality and club website created to showcase services, experiences, and brand atmosphere.",
    tags: ["Hospitality", "Digital Experience"],
    link: "https://www.babareeba.club/",
  },
  {
    id: "6",
    image: "/image/brand/Z.png",
    name: "Zarinova",
    category: "Events & Booking",
    stack: "Next.js · Node.js · PostgreSQL",
    outcome: "Interactive event showcase paired with direct booking management",
    tagline:
      "An animation-rich event and entertainment platform supporting dynamic showcases and direct booking management.",
    tags: ["Events", "Entertainment"],
    link: "https://www.zarinova.in/",
  },
  {
    id: "23",
    image: "/image/brand/Kirti.png",
    name: "Kirtinail Studio",
    category: "Studio Platform",
    stack: "React · Node.js · Booking Flows",
    outcome: "Lookbook catalog and streamlined studio appointment experience",
    tagline:
      "A bespoke beauty studio platform designed to showcase nail art craftsmanship, services, and an elevated client booking experience.",
    tags: ["Beauty Studio", "Web Platform"],
    link: "https://kirtinailstudio.com/",
  },
];

const ProjectsShowcase = () => {
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = projects[activeIdx] ?? projects[0];

  const selectProject = (nextIdx: number) => {
    setDirection(nextIdx >= activeIdx ? 1 : -1);
    setActiveIdx(nextIdx);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % projects.length);
  };

  return (
    <section
      id="selected-portfolio"
      className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
    >
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-25" />
      <AmbientCyanField intensity="subtle" />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="07A"
          label="Selected Portfolio"
          theme="dark"
          rightLabel={`${projects.length} Flagship Launches`}
        />

        {/* Compact Header + Project Navigation Controls */}
        <RevealBlock className="mb-5 flex flex-col gap-3 sm:mb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="pts-section-title text-[#F7F9FC]">
              Ideas{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Brought to Life.
              </span>
            </h2>
            <p className="pts-lead mt-1 text-[#C5D0DC]">
              Explore live digital platforms engineered for clients across commerce, interiors, hospitality, and events.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous featured project"
              className="grid h-11 w-11 place-items-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#C5D0DC] transition-colors hover:border-[#00D9FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured project"
              className="grid h-11 w-11 place-items-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#35E6FF] transition-colors hover:border-[#00D9FF] hover:bg-[#0B1930] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link to="/projects" className="pts-btn-secondary-dark text-xs">
              <span>All Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" />
            </Link>
          </div>
        </RevealBlock>

        {/* Horizontal Interactive Flagship Tabs with Sliding Cyan Pill */}
        <div
          role="tablist"
          aria-label="Selected client projects"
          onKeyDown={handleTablistKeyDown}
          className="no-scrollbar mb-4 flex gap-1.5 overflow-x-auto rounded-xl border border-[#14283D] bg-[#040A13]/90 p-1"
        >
          {projects.map((project, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectProject(idx)}
                className={`relative flex min-h-[44px] sm:min-h-[36px] flex-1 shrink-0 items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] whitespace-nowrap ${
                  isSelected
                    ? "text-[#071525]"
                    : "text-[#C5D0DC] hover:bg-[#0B192B]/80 hover:text-white"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="ptsProjectTabPill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 30 }
                    }
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#35E6FF] to-[#00D9FF]"
                  />
                )}
                <span
                  className={`relative z-10 font-mono text-[11px] font-bold tabular-nums ${
                    isSelected ? "text-[#040A13]" : "text-[#00D9FF]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="relative z-10">{project.name}</span>
              </button>
            );
          })}
        </div>

        {/* Single-Screen Cinematic Project Showcase Card */}
        <div className="pts-stage-shell relative overflow-hidden rounded-2xl border border-[#1C3452] bg-[#071525]">
          <ArchitecturalCorners theme="dark" />
          <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px]" />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={current.id}
              custom={direction}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, x: direction > 0 ? 28 : -28 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReduced
                  ? undefined
                  : { opacity: 0, x: direction > 0 ? -24 : 24 }
              }
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Viewport Showcase with Smooth Curtain & Zoom */}
              <div className="relative border-b border-[#14283D] bg-[#040A13] lg:col-span-7 lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between border-b border-[#14283D] bg-[#081322] px-4 py-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="h-2 w-2 shrink-0 rotate-45 bg-[#00D9FF]" />
                    <span className="truncate font-mono text-xs tracking-wider text-[#C5D0DC]">
                      {current.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#35E6FF] tabular-nums">
                    {String(activeIdx + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")} · Production
                  </span>
                </div>

                <motion.div
                  initial={
                    prefersReduced
                      ? false
                      : { clipPath: "inset(0% 12% 0% 0%)", scale: 1.06 }
                  }
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex h-[235px] w-full items-center justify-center overflow-hidden p-4 sm:h-[295px] lg:h-[335px] lg:p-5"
                >
                  <img
                    src={current.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-20 blur-2xl"
                  />
                  <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />
                  <img
                    src={current.image}
                    alt={`${current.name} live platform preview`}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="pts-img-crisp relative z-10 h-full max-w-full rounded-lg object-contain object-center drop-shadow-[0_18px_40px_rgba(4,10,19,0.75)] transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </motion.div>
              </div>

              {/* Right Narrative, Stack & Outcome Details */}
              <div className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-5 lg:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                      {current.category}
                    </span>
                    <span className="h-px w-5 bg-[#00D9FF]/40" />
                    <span className="font-mono text-xs text-[#C5D0DC]">
                      {current.stack}
                    </span>
                  </div>

                  <h3 className="pts-subsection-title mt-2 text-[#F7F9FC]">
                    {current.name}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#C5D0DC] sm:text-sm">
                    {current.tagline}
                  </p>

                  <div className="mt-3.5 rounded-xl border border-[#14283D] bg-[#040A13]/90 p-3.5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                      Delivered Impact
                    </p>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-[#F7F9FC] sm:text-sm">
                      {current.outcome}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {current.tags.map((tag, idx) => (
                      <motion.span
                        key={tag}
                        initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: 0.08 + idx * 0.05 }}
                        className="rounded-md border border-[#1E3A5F] bg-[#040A13] px-2.5 py-0.5 font-mono text-[11px] text-[#35E6FF]"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#14283D] pt-3.5">
                  <a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pts-btn-cyan text-xs"
                  >
                    <span>View Live Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    to={`/projects/${current.id}`}
                    className="pts-btn-secondary-dark text-xs"
                  >
                    <span>Project Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;
